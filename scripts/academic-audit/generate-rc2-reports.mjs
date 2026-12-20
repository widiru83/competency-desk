import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { REFERENCE_CATALOG } from '../../src/data/referenceCatalog.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const REPORTS = path.join(ROOT, 'reports');
fs.mkdirSync(REPORTS, { recursive: true });

const refMap = new Map(REFERENCE_CATALOG.map((r) => [r.referenceId, r]));
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/catalog/package-manifest.json'), 'utf8'));

function csvEscape(val) {
  const s = String(val ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const refMappingRows = [
  'track_id,question_id,primary_reference_id,primary_title,primary_access,blueprint_reference_id,relevant_chapter,relevant_section,verified_clause,verified_page,independent_review_status',
];
const levelMatrixRows = [
  'track_id,level,required_questions,passing_threshold_pct,authored_in_tier,independently_reviewed,eligible_for_certification,missing_for_tier,remaining_review_backlog,pool_policy',
];
const blueprintMatrixRows = [
  'track_id,blueprint_version,official_question_count,available_questions,domain_key,official_weight_pct,required_domain_quota,available_domain_count,missing_domain_count,passing_rule',
];
const qualityAuditRows = [
  'track_id,question_id,bloom_level,question_type,assigned_level,difficulty,is_math,has_substantive_ref,has_concept_and_misconceptions,structural_status,content_alignment,independent_review,empirical_validation,publication_state',
];

const LEVEL_REQ = { 1: 50, 2: 75, 3: 100, 4: 125, 5: 150 };
const LEVEL_PASS = { 1: 70, 2: 75, 3: 80, 4: 85, 5: 90 };

function largestRemainder(total, weights) {
  const sum = weights.reduce((a, b) => a + Math.max(0, b), 0);
  const safe = sum <= 0 ? weights.map(() => 1) : weights.map((w) => Math.max(0, w));
  const safeSum = safe.reduce((a, b) => a + b, 0);
  const exact = safe.map((w) => (total * w) / safeSum);
  const floors = exact.map((e) => Math.floor(e));
  const rem = total - floors.reduce((a, b) => a + b, 0);
  const order = exact.map((e, i) => ({ i, f: e - floors[i] })).sort((a, b) => b.f - a.f);
  for (let k = 0; k < rem; k++) floors[order[k % order.length].i] += 1;
  return floors;
}

for (const pkg of manifest.packages) {
  const slug = pkg.trackId.toLowerCase();
  const gz = fs.readFileSync(path.join(ROOT, 'public', pkg.downloadPath));
  const payload = JSON.parse(zlib.gunzipSync(gz).toString('utf8'));
  const bp = JSON.parse(fs.readFileSync(path.join(ROOT, `public/question-packs/${slug}/blueprint.json`), 'utf8'));
  const qs = payload.questions;

  for (const q of qs) {
    const prim = q.referenceMappings?.find((m) => m.classification === 'primary');
    const supp = q.referenceMappings?.find((m) => m.sourceRole === 'BLUEPRINT_COVERAGE');
    const refEntry = prim ? refMap.get(prim.referenceId) : null;
    refMappingRows.push(
      [
        q.trackId,
        q.id,
        prim?.referenceId || '',
        refEntry?.exactTitle || '',
        refEntry?.accessClassification || '',
        supp?.referenceId || '',
        prim?.relevantChapter || '',
        prim?.relevantSection || '',
        prim?.verifiedClause || 'NULL',
        prim?.verifiedPage || 'NULL',
        q.independentReviewStatus,
      ]
        .map(csvEscape)
        .join(',')
    );

    const hasSubRef = Boolean(q.referenceMappings?.some((m) => m.sourceRole !== 'BLUEPRINT_COVERAGE'));
    const hasPed = Boolean(q.underlyingConcept?.en && q.commonMisconceptions?.en);
    qualityAuditRows.push(
      [
        q.trackId,
        q.id,
        q.bloomLevel,
        q.questionType,
        q.level,
        q.difficulty,
        Boolean(q.isMath),
        hasSubRef,
        hasPed,
        q.structuralStatus || 'PASS',
        q.contentAlignmentStatus || 'REVIEWED_INTERNAL',
        q.independentReviewStatus || 'PENDING_INDEPENDENT_REVIEW',
        q.empiricalValidationStatus || 'PENDING_EMPIRICAL_VALIDATION',
        q.publicationState || 'practice_preview',
      ]
        .map(csvEscape)
        .join(',')
    );
  }

  for (const lvl of [1, 2, 3, 4, 5]) {
    const inTier = qs.filter((q) => q.level === lvl);
    const rev = inTier.filter((q) => q.independentReviewStatus === 'INDEPENDENTLY_REVIEWED').length;
    const req = LEVEL_REQ[lvl];
    levelMatrixRows.push(
      [
        pkg.trackId,
        `L${lvl}`,
        req,
        LEVEL_PASS[lvl],
        inTier.length,
        rev,
        false,
        Math.max(0, req - inTier.length),
        inTier.length - rev,
        'EXCLUSIVE_COGNITIVE_TIER',
      ]
        .map(csvEscape)
        .join(',')
    );
  }

  const weights = bp.domains.map((d) => (d.weightPct > 0 ? d.weightPct : 1));
  const quotas = largestRemainder(bp.officialQuestionCount, weights);
  bp.domains.forEach((d, idx) => {
    const avail = qs.filter((q) => q.domainKey === d.key).length;
    const req = quotas[idx];
    blueprintMatrixRows.push(
      [
        pkg.trackId,
        bp.blueprintVersion,
        bp.officialQuestionCount,
        qs.length,
        d.key,
        d.weightPct,
        req,
        avail,
        Math.max(0, req - avail),
        bp.officialPassPct ? `Official Practice Threshold ${bp.officialPassPct}%` : 'Scaled / Internal',
      ]
        .map(csvEscape)
        .join(',')
    );
  });
}

fs.writeFileSync(path.join(REPORTS, 'QUESTION_REFERENCE_MAPPING.csv'), refMappingRows.join('\n') + '\n');
fs.writeFileSync(path.join(REPORTS, 'COMPETENCY_LEVEL_MATRIX.csv'), levelMatrixRows.join('\n') + '\n');
fs.writeFileSync(path.join(REPORTS, 'BLUEPRINT_COMPLIANCE_MATRIX.csv'), blueprintMatrixRows.join('\n') + '\n');
fs.writeFileSync(path.join(REPORTS, 'QUESTION_QUALITY_AUDIT.csv'), qualityAuditRows.join('\n') + '\n');
console.log('Generated all 4 CSV audit matrices in reports/.');
