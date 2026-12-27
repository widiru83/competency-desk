#!/usr/bin/env node
/**
 * Offline-Friendly SME Review Pack Exporter (Sprint 2 Foundation).
 * Outputs strictly offline human-readable CSV, Markdown review sheet, and rubric checklist
 * into `reports/sme-review-packs/<track-slug>/`.
 *
 * Strictly excluded from `public/`, `dist/`, and Service Worker precache.
 * Never auto-imports or auto-approves SME decisions.
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const MANIFEST_PATH = path.join(ROOT, 'public/catalog/package-manifest.json');
const REGISTRY_PATH = path.join(ROOT, 'public/catalog/reference-registry.json');
const OUT_ROOT = path.join(ROOT, 'reports/sme-review-packs');

function parseArgs(argv) {
  const args = { tracks: [], allPilot: false, outDir: OUT_ROOT };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--track' && argv[i + 1]) {
      args.tracks.push(argv[i + 1].trim().toUpperCase());
      i += 1;
    } else if (token.startsWith('--track=')) {
      args.tracks.push(token.slice('--track='.length).trim().toUpperCase());
    } else if (token === '--out' && argv[i + 1]) {
      args.outDir = path.resolve(argv[i + 1]);
      i += 1;
    } else if (token === '--all-pilot') {
      args.allPilot = true;
    }
  }
  return args;
}

function csvEscape(val) {
  const s = String(val ?? '');
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function exportSmePack(trackId, outRoot = OUT_ROOT) {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
  const refMap = new Map((registry.catalog ?? []).map((r) => [r.referenceId, r]));

  const pkg = (manifest.packages ?? []).find((p) => p.trackId.toUpperCase() === trackId.toUpperCase());
  if (!pkg) {
    throw new Error(`Track "${trackId}" not found in public/catalog/package-manifest.json`);
  }

  const packPath = path.join(ROOT, 'public', pkg.downloadPath);
  const gz = fs.readFileSync(packPath);
  const payload = JSON.parse(zlib.gunzipSync(gz).toString('utf8'));
  const questions = payload.questions ?? [];

  const slug = trackId.toLowerCase();
  const trackOutDir = path.join(outRoot, slug);
  fs.mkdirSync(trackOutDir, { recursive: true });

  // 1. CSV review sheet (human + spreadsheet friendly, blank SME decision columns)
  const headers = [
    'track_id',
    'package_version',
    'question_id',
    'domain_key',
    'level',
    'bloom_level',
    'question_type',
    'current_review_status',
    'stem_en',
    'stem_id',
    'correct_option_ids',
    'primary_reference_id',
    'primary_reference_title',
    'relevant_section',
    'verified_clause',
    'substantive_accuracy_ok',
    'en_id_equivalence_ok',
    'distractor_rationale_ok',
    'clause_ref_match_ok',
    'bloom_level_ok',
    'sme_decision',
    'sme_reviewer_id',
    'sme_review_date',
    'sme_notes',
  ];

  const csvRows = [headers.join(',')];
  for (const q of questions) {
    const primMap =
      q.referenceMappings?.find((m) => m.classification === 'primary') ?? q.referenceMappings?.[0];
    const refMeta = primMap ? refMap.get(primMap.referenceId) : undefined;
    csvRows.push(
      [
        q.trackId,
        pkg.version,
        q.id,
        q.domainKey,
        q.level,
        q.bloomLevel,
        q.questionType,
        q.reviewStatus,
        q.stem?.en ?? '',
        q.stem?.id ?? '',
        (q.correctOptionIds ?? []).join(';'),
        primMap?.referenceId ?? '',
        refMeta?.exactTitle ?? q.referenceTitle ?? '',
        primMap?.relevantSection ?? q.referenceSection ?? '',
        primMap?.verifiedClause ?? 'UNVERIFIED',
        '', // substantive_accuracy_ok (Y/N)
        '', // en_id_equivalence_ok (Y/N)
        '', // distractor_rationale_ok (Y/N)
        '', // clause_ref_match_ok (Y/N)
        '', // bloom_level_ok (Y/N)
        '', // sme_decision (APPROVE | REVISE | REJECT)
        '', // sme_reviewer_id
        '', // sme_review_date
        '', // sme_notes
      ]
        .map(csvEscape)
        .join(',')
    );
  }

  const csvPath = path.join(trackOutDir, `${slug}-sme-review.csv`);
  fs.writeFileSync(csvPath, `${csvRows.join('\n')}\n`, 'utf8');

  // 2. Rubric checklist file
  const rubricPath = path.join(trackOutDir, `${slug}-rubric-checklist.md`);
  const rubricContent = `# SME Review Rubric Checklist — ${trackId} (v${pkg.version})

> **Governance Notice**: Offline Sprint 2 SME review template only. All **${questions.length}** items remain \`PENDING_REVIEW\` (\`practice_preview\`) until signed off by an independent Subject Matter Expert. Do NOT commit fabricated reviewer approvals or move packs into \`public/\` or \`dist/\`.

## Review Criteria (Evaluate Per Item)

1. **Substantive Accuracy** (\`substantive_accuracy_ok\`): Technically accurate, unambiguous, no outdated framework rules, accurate math formulas/steps where \`isMath = true\`.
2. **EN / ID Equivalence** (\`en_id_equivalence_ok\`): Indonesian (\`stem.id\`, options, rationales) faithfully preserves technical terminology and nuance of English (\`stem.en\`) without translation drift or length bias.
3. **Distractor Rationale Quality** (\`distractor_rationale_ok\`): Every option (correct and incorrect) explains *why* it is right or a plausible misconception, with zero copy-pasted boilerplate or clue leakage.
4. **Exact Clause & Reference Match** (\`clause_ref_match_ok\`): Mapped reference IDs substantiate the answer; any \`verifiedClause\` / \`verifiedPage\` matches authoritative source or remains marked \`null\` / \`UNVERIFIED\`.
5. **Bloom Level & Cognitive Fit** (\`bloom_level_ok\`): Assigned \`level\` (L1–L5) and \`bloomLevel\` match actual decision complexity.

## Decision Codes

- \`APPROVE\` — Passes all 5 rubric checks with no changes required.
- \`REVISE\` — Valid core concept, requires wording, translation, distractor, or citation fix (specify in \`sme_notes\`).
- \`REJECT\` — Factually flawed, duplicate, ambiguous key, or out-of-scope; quarantine/replace.

## Sign-Off Header (Fill Offline Before Archiving Review Pack)

- **Track ID**: \`${trackId}\`
- **Package Version**: \`v${pkg.version}\`
- **Package SHA-256**: \`${pkg.sha256}\`
- **Total Items in Pack**: \`${questions.length}\`
- **Reviewer Name / ID**: _Pending assignment_
- **Reviewer Credentials / Affiliation**: _Pending assignment_
- **Review Date (ISO 8601)**: _YYYY-MM-DD_
- **Conflict-of-Interest Attestation**: Independent of original item authoring ([ ] Confirmed)
`;
  fs.writeFileSync(rubricPath, rubricContent, 'utf8');

  // 3. Human-readable Markdown Review Sheet
  const mdLines = [
    `# SME Offline Review Sheet — ${trackId} (v${pkg.version})`,
    '',
    `- **Generated**: \`${new Date().toISOString()}\``,
    `- **Package Version**: \`v${pkg.version}\``,
    `- **Package SHA-256**: \`${pkg.sha256}\``,
    `- **Items Count**: \`${questions.length}\``,
    `- **Current Status**: \`PENDING_INDEPENDENT_REVIEW\` (\`practice_preview\`)`,
    '',
    '---',
    '',
  ];

  for (const q of questions) {
    const primMap =
      q.referenceMappings?.find((m) => m.classification === 'primary') ?? q.referenceMappings?.[0];
    const refMeta = primMap ? refMap.get(primMap.referenceId) : undefined;
    mdLines.push(`## ${q.id} — ${q.domainKey} | L${q.level} (${q.bloomLevel} / ${q.questionType})`);
    mdLines.push('');
    mdLines.push(`- **EN Stem**: ${q.stem?.en ?? ''}`);
    mdLines.push(`- **ID Stem**: ${q.stem?.id ?? ''}`);
    mdLines.push(`- **Correct Key(s)**: \`${(q.correctOptionIds ?? []).join(', ')}\``);
    mdLines.push(
      `- **Primary Reference**: \`${primMap?.referenceId ?? 'NONE'}\` — ${refMeta?.exactTitle ?? q.referenceTitle ?? 'N/A'} (Section: ${primMap?.relevantSection ?? q.referenceSection ?? 'N/A'} | Clause: ${primMap?.verifiedClause ?? 'UNVERIFIED'})`
    );
    mdLines.push('');
    mdLines.push('**Options & Distractor Rationales:**');
    for (const opt of q.options ?? []) {
      const marker = (q.correctOptionIds ?? []).includes(opt.id) ? '[KEY]' : '[   ]';
      mdLines.push(`- ${marker} \`${opt.id}\`: **EN:** ${opt.text?.en ?? ''} | **ID:** ${opt.text?.id ?? ''}`);
      mdLines.push(`  - _Rationale EN_: ${opt.distractorRationale?.en ?? ''}`);
      mdLines.push(`  - _Rationale ID_: ${opt.distractorRationale?.id ?? ''}`);
    }
    mdLines.push('');
    mdLines.push(`- **Explanation (EN)**: ${q.explanation?.en ?? ''}`);
    mdLines.push(`- **Explanation (ID)**: ${q.explanation?.id ?? ''}`);
    mdLines.push('');
    mdLines.push(
      `- **SME Decision**: \`[ ] APPROVE  [ ] REVISE  [ ] REJECT\` | **Reviewer ID**: _________ | **Date**: _________`
    );
    mdLines.push('- **SME Rubric Notes**: _None_');
    mdLines.push('');
    mdLines.push('---');
    mdLines.push('');
  }

  const mdPath = path.join(trackOutDir, `${slug}-sme-review.md`);
  fs.writeFileSync(mdPath, `${mdLines.join('\n')}\n`, 'utf8');

  return {
    trackId,
    version: pkg.version,
    itemCount: questions.length,
    csvPath: path.relative(ROOT, csvPath),
    rubricPath: path.relative(ROOT, rubricPath),
    mdPath: path.relative(ROOT, mdPath),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = parseArgs(process.argv.slice(2));
  const PILOT_TRACKS = ['PMP', 'PSM-II', 'CISSP', 'SENIOR-BA', 'STRATEGIC-COMM'];
  const targets = args.allPilot
    ? PILOT_TRACKS
    : args.tracks.length > 0
      ? args.tracks
      : ['PMP', 'PBJ-LKPP-L1', 'PSM-II', 'UU-PDP-DPO'];

  const exported = targets.map((t) => exportSmePack(t, args.outDir));
  console.log(`Exported ${exported.length} SME review packs into reports/sme-review-packs/:`);
  for (const r of exported) {
    console.log(`  - ${r.trackId} (v${r.version}, ${r.itemCount} items): ${r.csvPath}, ${r.mdPath}, ${r.rubricPath}`);
  }
}
