#!/usr/bin/env node
/**
 * Human-Gated SME Review Pack Importer (Sprint 2 Foundation).
 * Safely imports human-signed SME review decisions (CSV or JSON) for a single track,
 * enforces fail-closed reviewer credential & Product Owner signoff gates, updates
 * eligible questions ONLY when `--po-signoff YYYY-MM-DD:INITIALS` is present and not
 * `--dry-run`, emits a remediation backlog JSON for REVISE/REJECT items, recomputes
 * SHA-256 checksums, and outputs an L1–L5 certificate eligibility diff.
 *
 * ZERO auto-approval. NEVER accepts AI/automated reviewer identifiers.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

const LEVEL_RULES = {
  1: { requiredQuestions: 50, passingThresholdPct: 70 },
  2: { requiredQuestions: 75, passingThresholdPct: 75 },
  3: { requiredQuestions: 100, passingThresholdPct: 80 },
  4: { requiredQuestions: 125, passingThresholdPct: 85 },
  5: { requiredQuestions: 150, passingThresholdPct: 90 },
};

const AI_FORBIDDEN_REGEX =
  /(^|[^a-z])(ai|gemini|codex|antigravity|chatgpt|auto|claude|gpt|llm|self|bot)([^a-z]|$)/i;
const PO_SIGNOFF_REGEX = /^\d{4}-\d{2}-\d{2}:[A-Za-z]{2,10}$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const VALID_DECISIONS = new Set(['APPROVE', 'REVISE', 'REJECT']);

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  if (rows.length === 0) return [];
  const headers = rows[0].map((h) => h.trim());
  const out = [];
  for (let r = 1; r < rows.length; r += 1) {
    const vals = rows[r];
    if (vals.length === 1 && vals[0].trim() === '') continue;
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = (vals[idx] ?? '').trim();
    });
    out.push(obj);
  }
  return out;
}

function normalizeDecisionRecord(raw) {
  const questionId = String(raw.questionId ?? raw.question_id ?? '').trim();
  const decision = String(raw.decision ?? raw.sme_decision ?? '')
    .trim()
    .toUpperCase();
  const reviewerName = String(raw.reviewerName ?? raw.sme_reviewer_name ?? '').trim();
  const reviewerCredential = String(
    raw.reviewerCredential ?? raw.sme_reviewer_credential ?? ''
  ).trim();
  const reviewerId = String(raw.reviewerId ?? raw.sme_reviewer_id ?? '').trim();
  const reviewedDate = String(raw.reviewedDate ?? raw.sme_review_date ?? '').trim();
  const notes = String(raw.notes ?? raw.sme_notes ?? '').trim();

  return {
    questionId,
    decision,
    reviewerName,
    reviewerCredential,
    reviewerId,
    reviewedDate,
    notes,
  };
}

export function evaluateEligibilitySummary(questions, domainsCount = 4) {
  const summary = {};
  for (const lvl of [1, 2, 3, 4, 5]) {
    const req = LEVEL_RULES[lvl].requiredQuestions;
    const tierAuthored = questions.filter(
      (q) =>
        q.level === lvl &&
        q.publicationState !== 'quarantined' &&
        q.publicationState !== 'superseded'
    );
    const tierReviewed = tierAuthored.filter(
      (q) =>
        q.publicationState === 'assessment_eligible' &&
        q.independentReviewStatus === 'INDEPENDENTLY_REVIEWED' &&
        q.reviewStatus === 'INDEPENDENTLY_REVIEWED' &&
        q.structuralStatus !== 'FAIL' &&
        Array.isArray(q.referenceMappings) &&
        q.referenceMappings.length > 0
    );
    const distinctLos = new Set(tierReviewed.map((q) => q.learningObjective));
    const minLo = Math.min(10, domainsCount * 2);
    const eligible = tierReviewed.length >= req && distinctLos.size >= minLo;
    summary[`L${lvl}`] = {
      level: lvl,
      required: req,
      authoredInTier: tierAuthored.length,
      independentlyReviewedInTier: tierReviewed.length,
      eligible,
    };
  }
  return summary;
}

export function parseImportArgs(argv) {
  const args = {
    trackId: '',
    inputPath: '',
    poSignoff: '',
    dryRun: false,
    outDir: '',
    packDir: '',
    manifestPath: '',
  };
  for (let i = 0; i < argv.length; i += 1) {
    const tok = argv[i];
    if (tok === '--track' && argv[i + 1]) {
      args.trackId = argv[i + 1].trim().toUpperCase();
      i += 1;
    } else if (tok.startsWith('--track=')) {
      args.trackId = tok.slice('--track='.length).trim().toUpperCase();
    } else if (tok === '--input' && argv[i + 1]) {
      args.inputPath = path.resolve(argv[i + 1]);
      i += 1;
    } else if (tok.startsWith('--input=')) {
      args.inputPath = path.resolve(tok.slice('--input='.length));
    } else if (tok === '--po-signoff' && argv[i + 1]) {
      args.poSignoff = argv[i + 1].trim();
      i += 1;
    } else if (tok.startsWith('--po-signoff=')) {
      args.poSignoff = tok.slice('--po-signoff='.length).trim();
    } else if (tok === '--dry-run') {
      args.dryRun = true;
    } else if (tok === '--out' && argv[i + 1]) {
      args.outDir = path.resolve(argv[i + 1]);
      i += 1;
    } else if (tok.startsWith('--out=')) {
      args.outDir = path.resolve(tok.slice('--out='.length));
    } else if (tok === '--pack-dir' && argv[i + 1]) {
      args.packDir = path.resolve(argv[i + 1]);
      i += 1;
    } else if (tok === '--manifest' && argv[i + 1]) {
      args.manifestPath = path.resolve(argv[i + 1]);
      i += 1;
    }
  }
  return args;
}

export function runSmeImport(options) {
  const trackId = String(options.trackId ?? '').trim().toUpperCase();
  const inputPath = options.inputPath;
  const poSignoff = String(options.poSignoff ?? '').trim();
  const dryRun = Boolean(options.dryRun);
  const packDir =
    options.packDir || path.join(ROOT, 'public/question-packs', trackId.toLowerCase());
  const manifestPath =
    options.manifestPath || path.join(ROOT, 'public/catalog/package-manifest.json');
  const backlogOutDir =
    options.outDir || path.join(ROOT, 'reports/sme-review-packs', trackId.toLowerCase());

  if (!trackId) {
    throw new Error('FAIL-CLOSED: --track <TRACK_ID> is required.');
  }
  if (!inputPath || !fs.existsSync(inputPath)) {
    throw new Error(`FAIL-CLOSED: Input file not found: ${inputPath || '(missing)'}`);
  }

  // Validate PO signoff strictly on non-dry-run
  if (!dryRun) {
    if (!poSignoff) {
      throw new Error(
        'FAIL-CLOSED: Explicit --po-signoff "<YYYY-MM-DD>:<INITIALS>" is mandatory before promoting any SME review decisions.'
      );
    }
    if (!PO_SIGNOFF_REGEX.test(poSignoff)) {
      throw new Error(
        `FAIL-CLOSED: Invalid --po-signoff format "${poSignoff}". Expected "<YYYY-MM-DD>:<INITIALS>" (e.g., 2026-12-22:WRU).`
      );
    }
  } else if (poSignoff && !PO_SIGNOFF_REGEX.test(poSignoff)) {
    throw new Error(
      `FAIL-CLOSED: Invalid --po-signoff format "${poSignoff}". Expected "<YYYY-MM-DD>:<INITIALS>".`
    );
  }

  // Load and validate SME review input (CSV or JSON)
  const rawContent = fs.readFileSync(inputPath, 'utf8');
  let rawRows = [];
  if (inputPath.toLowerCase().endsWith('.json')) {
    const parsed = JSON.parse(rawContent);
    rawRows = Array.isArray(parsed) ? parsed : (parsed.decisions ?? parsed.items ?? parsed.rows ?? []);
  } else {
    rawRows = parseCsv(rawContent);
  }

  const normalizedRows = rawRows.map(normalizeDecisionRecord);
  const decidedRows = normalizedRows.filter((r) => r.decision !== '' || r.reviewerId !== '');
  if (decidedRows.length === 0) {
    throw new Error('FAIL-CLOSED: No SME decision rows found in input file.');
  }

  for (let i = 0; i < decidedRows.length; i += 1) {
    const row = decidedRows[i];
    if (!row.questionId) {
      throw new Error(`FAIL-CLOSED: Row ${i + 1} is missing questionId.`);
    }
    if (!VALID_DECISIONS.has(row.decision)) {
      throw new Error(
        `FAIL-CLOSED: Row ${i + 1} (${row.questionId}) has invalid decision "${row.decision}". Allowed: APPROVE, REVISE, REJECT.`
      );
    }
    if (!row.reviewerName) {
      throw new Error(
        `FAIL-CLOSED: Row ${i + 1} (${row.questionId}) missing mandatory reviewerName.`
      );
    }
    if (!row.reviewerCredential) {
      throw new Error(
        `FAIL-CLOSED: Row ${i + 1} (${row.questionId}) missing mandatory reviewerCredential.`
      );
    }
    if (!row.reviewedDate || !ISO_DATE_REGEX.test(row.reviewedDate)) {
      throw new Error(
        `FAIL-CLOSED: Row ${i + 1} (${row.questionId}) missing/invalid reviewedDate "${row.reviewedDate}" (expected YYYY-MM-DD).`
      );
    }
    if (!row.reviewerId) {
      throw new Error(
        `FAIL-CLOSED: Row ${i + 1} (${row.questionId}) missing mandatory reviewerId.`
      );
    }
    if (
      AI_FORBIDDEN_REGEX.test(row.reviewerId) ||
      AI_FORBIDDEN_REGEX.test(row.reviewerName)
    ) {
      throw new Error(
        `FAIL-CLOSED: Prohibited automated/AI/self-approval reviewer identifier rejected for ${row.questionId}: reviewerId="${row.reviewerId}", reviewerName="${row.reviewerName}".`
      );
    }
  }

  // Load pack manifest and compressed pack
  const packManifestPath = path.join(packDir, 'manifest.json');
  if (!fs.existsSync(packManifestPath)) {
    throw new Error(`FAIL-CLOSED: Track pack manifest missing: ${packManifestPath}`);
  }
  const packManifest = JSON.parse(fs.readFileSync(packManifestPath, 'utf8'));
  const sha256Before = packManifest.sha256;
  const packFileName = path.basename(packManifest.downloadPath || `questions-v${packManifest.version}.json.gz`);
  const gzPath = path.join(packDir, packFileName);
  if (!fs.existsSync(gzPath)) {
    throw new Error(`FAIL-CLOSED: Pack archive missing: ${gzPath}`);
  }

  const rawJsonStr = zlib.gunzipSync(fs.readFileSync(gzPath)).toString('utf8');
  const packPayload = JSON.parse(rawJsonStr);
  const questions = packPayload.questions ?? [];
  const questionMap = new Map(questions.map((q) => [q.id, q]));

  // Verify every decided questionId exists in the track pack
  for (const row of decidedRows) {
    if (!questionMap.has(row.questionId)) {
      throw new Error(
        `FAIL-CLOSED: Question ID "${row.questionId}" in SME input does not belong to pack ${trackId}.`
      );
    }
  }

  const domainsCount = Object.keys(packManifest.domainDistribution ?? {}).length || 4;
  const eligibilityBefore = evaluateEligibilitySummary(questions, domainsCount);

  const counts = { APPROVE: 0, REVISE: 0, REJECT: 0 };
  const remediationBacklog = [];
  const updatedQuestions = questions.map((q) => ({ ...q }));
  const updatedMap = new Map(updatedQuestions.map((q) => [q.id, q]));

  for (const row of decidedRows) {
    counts[row.decision] += 1;
    const target = updatedMap.get(row.questionId);
    const auditEntry = {
      questionId: row.questionId,
      decision: row.decision,
      reviewerId: row.reviewerId,
      reviewerName: row.reviewerName,
      reviewerCredential: row.reviewerCredential,
      reviewedDate: row.reviewedDate,
      poSignoff: dryRun ? poSignoff || 'DRY_RUN_PENDING_PO_SIGNOFF' : poSignoff,
      notes: row.notes,
    };

    if (row.decision === 'APPROVE') {
      target.reviewStatus = 'INDEPENDENTLY_REVIEWED';
      target.independentReviewStatus = 'INDEPENDENTLY_REVIEWED';
      target.publicationState = 'assessment_eligible';
      target.smeReviewRecord = auditEntry;
    } else {
      // REVISE / REJECT strictly keep certificate gate LOCKED
      target.reviewStatus = 'PENDING_REVIEW';
      target.independentReviewStatus = row.decision === 'REVISE' ? 'REQUIRES_REVISION' : 'QUARANTINED';
      target.publicationState = row.decision === 'REVISE' ? 'practice_preview' : 'quarantined';
      target.smeReviewRecord = auditEntry;
      remediationBacklog.push({
        trackId,
        ...auditEntry,
      });
    }
  }

  const eligibilityAfter = evaluateEligibilitySummary(updatedQuestions, domainsCount);
  const eligibilityDiff = {};
  for (const k of ['L1', 'L2', 'L3', 'L4', 'L5']) {
    eligibilityDiff[k] = {
      beforeReviewed: eligibilityBefore[k].independentlyReviewedInTier,
      afterReviewed: eligibilityAfter[k].independentlyReviewedInTier,
      required: eligibilityAfter[k].required,
      eligibleBefore: eligibilityBefore[k].eligible,
      eligibleAfter: eligibilityAfter[k].eligible,
      unlockedNow: !eligibilityBefore[k].eligible && eligibilityAfter[k].eligible,
    };
  }

  const nextPayload = { ...packPayload, questions: updatedQuestions };
  const nextJsonStr = JSON.stringify(nextPayload);
  const nextGz = zlib.gzipSync(Buffer.from(nextJsonStr, 'utf8'), { level: 9 });
  const nextSha256 = crypto.createHash('sha256').update(nextGz).digest('hex');
  const nextUncompressedSha256 = crypto
    .createHash('sha256')
    .update(Buffer.from(nextJsonStr, 'utf8'))
    .digest('hex');

  const approvedTotal = updatedQuestions.filter(
    (q) => q.reviewStatus === 'INDEPENDENTLY_REVIEWED'
  ).length;
  const nextReviewStatusLabel =
    approvedTotal === updatedQuestions.length
      ? 'INDEPENDENTLY_REVIEWED · PENDING_EMPIRICAL_VALIDATION'
      : approvedTotal > 0
        ? `PARTIALLY_REVIEWED (${approvedTotal}/${updatedQuestions.length}) · PENDING_EMPIRICAL_VALIDATION`
        : packManifest.contentReviewStatus;

  let backlogFile = null;
  if (!dryRun) {
    fs.writeFileSync(gzPath, nextGz);
    packManifest.compressedSizeBytes = nextGz.length;
    packManifest.uncompressedSizeBytes = Buffer.byteLength(nextJsonStr, 'utf8');
    packManifest.sha256 = nextSha256;
    packManifest.uncompressedSha256 = nextUncompressedSha256;
    packManifest.contentReviewStatus = nextReviewStatusLabel;
    packManifest.updateHistory = [
      ...(packManifest.updateHistory ?? []),
      {
        version: packManifest.version,
        date: new Date().toISOString().slice(0, 10),
        summary: `Human SME import (${counts.APPROVE} APPROVE, ${counts.REVISE} REVISE, ${counts.REJECT} REJECT) signed by PO ${poSignoff}.`,
      },
    ];
    fs.writeFileSync(packManifestPath, JSON.stringify(packManifest, null, 2));

    if (fs.existsSync(manifestPath)) {
      const globalManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      const pkgIdx = (globalManifest.packages ?? []).findIndex((p) => p.trackId === trackId);
      if (pkgIdx >= 0) {
        globalManifest.packages[pkgIdx] = packManifest;
        fs.writeFileSync(manifestPath, JSON.stringify(globalManifest, null, 2));
      }
    }

    if (remediationBacklog.length > 0) {
      fs.mkdirSync(backlogOutDir, { recursive: true });
      backlogFile = path.join(backlogOutDir, `${trackId.toLowerCase()}-remediation-backlog.json`);
      fs.writeFileSync(
        backlogFile,
        JSON.stringify(
          {
            trackId,
            generatedAt: new Date().toISOString(),
            poSignoff,
            totalFlagged: remediationBacklog.length,
            items: remediationBacklog,
          },
          null,
          2
        )
      );
    }
  }

  return {
    trackId,
    dryRun,
    poSignoff: poSignoff || null,
    processedCount: decidedRows.length,
    counts,
    approvedTotal,
    totalItems: updatedQuestions.length,
    sha256Before,
    sha256After: nextSha256,
    uncompressedSha256After: nextUncompressedSha256,
    eligibilityDiff,
    remediationBacklog,
    backlogFile,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const args = parseImportArgs(process.argv.slice(2));
    const res = runSmeImport(args);
    console.log(JSON.stringify(res, null, 2));
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}
