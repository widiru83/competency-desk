import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { REFERENCE_CATALOG } from '../../src/data/referenceCatalog.ts';
import { MASTER_CATALOG } from '../../src/data/masterCatalog.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const REPORTS = path.join(ROOT, 'reports');
const DOCS_ACAD = path.join(ROOT, 'docs/academic');
fs.mkdirSync(REPORTS, { recursive: true });
fs.mkdirSync(DOCS_ACAD, { recursive: true });

const refMap = new Map(REFERENCE_CATALOG.map((r) => [r.referenceId, r]));
const trackMetaMap = new Map(MASTER_CATALOG.map((t) => [t.trackId, t]));
const auditLatest = JSON.parse(fs.readFileSync(path.join(REPORTS, 'academic-audit-latest.json'), 'utf8'));
const auditMap = new Map((auditLatest.tracks ?? []).map((t) => [t.trackId, t]));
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
const curriculumCoverageRows = [
  'number,track_id,group_code,track_name_en,provider,category,status,is_pilot,domain_count,official_question_count,blueprint_version,blueprint_verification_status',
];
const questionBankProgressRows = [
  'track_id,package_version,stored_questions,target_questions,pct_of_target,l1_count,l2_count,l3_count,l4_count,l5_count,distinct_refs,max_bias_pct,near_duplicates,template_rep_warning,independently_reviewed,empirically_validated,publication_state',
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

  const tMeta = trackMetaMap.get(pkg.trackId);
  const tAudit = auditMap.get(pkg.trackId);
  const distinctRefs = new Set();
  for (const q of qs) {
    for (const m of q.referenceMappings ?? []) {
      if (m.referenceId) distinctRefs.add(m.referenceId);
    }
  }
  if (tMeta) {
    curriculumCoverageRows.push(
      [
        tMeta.number,
        tMeta.trackId,
        tMeta.groupCode,
        tMeta.name.en,
        tMeta.provider,
        tMeta.category,
        tMeta.status,
        tMeta.isPilot,
        tMeta.blueprint.domains.length,
        tMeta.blueprint.officialQuestionCount,
        tMeta.blueprint.blueprintVersion,
        tMeta.blueprint.verificationStatus,
      ]
        .map(csvEscape)
        .join(',')
    );
  }
  questionBankProgressRows.push(
    [
      pkg.trackId,
      pkg.version,
      qs.length,
      500,
      Number(((qs.length / 500) * 100).toFixed(1)),
      qs.filter((q) => q.level === 1).length,
      qs.filter((q) => q.level === 2).length,
      qs.filter((q) => q.level === 3).length,
      qs.filter((q) => q.level === 4).length,
      qs.filter((q) => q.level === 5).length,
      distinctRefs.size,
      tAudit?.maxBiasPct ?? '',
      tAudit?.nearDuplicateCount ?? 0,
      Boolean(tAudit?.templateRepetitionWarning),
      qs.filter((q) => q.independentReviewStatus === 'INDEPENDENTLY_REVIEWED').length,
      qs.filter((q) => q.empiricalValidationStatus === 'EMPIRICALLY_VALIDATED').length,
      'practice_preview',
    ]
      .map(csvEscape)
      .join(',')
  );
}

fs.writeFileSync(path.join(REPORTS, 'QUESTION_REFERENCE_MAPPING.csv'), refMappingRows.join('\n') + '\n');
fs.writeFileSync(path.join(REPORTS, 'COMPETENCY_LEVEL_MATRIX.csv'), levelMatrixRows.join('\n') + '\n');
fs.writeFileSync(path.join(REPORTS, 'BLUEPRINT_COMPLIANCE_MATRIX.csv'), blueprintMatrixRows.join('\n') + '\n');
fs.writeFileSync(path.join(REPORTS, 'QUESTION_QUALITY_AUDIT.csv'), qualityAuditRows.join('\n') + '\n');
fs.writeFileSync(path.join(DOCS_ACAD, 'CURRICULUM_COVERAGE_MATRIX.csv'), curriculumCoverageRows.join('\n') + '\n');
fs.writeFileSync(path.join(DOCS_ACAD, 'QUESTION_BANK_PROGRESS.csv'), questionBankProgressRows.join('\n') + '\n');
console.log('Generated all 4 CSV audit matrices in reports/ and 2 canonical PM CSVs in docs/academic/.');
