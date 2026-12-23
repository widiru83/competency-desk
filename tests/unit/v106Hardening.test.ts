import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { db } from '../../src/database/db';
import { MASTER_CATALOG_MAP } from '../../src/data/masterCatalog';
import { REFERENCE_CATALOG_MAP } from '../../src/data/referenceCatalog';
import { FORMULA_LAB_ITEMS } from '../../src/data/formulaLabData';
import { STUDY_MATERIALS } from '../../src/data/studyMaterials';
import { importLocalPackageBytes } from '../../src/services/packageManager';
import { auditQuestionBank } from '../../src/validation/questionValidator';
import type { QuestionItem } from '../../src/types/domain';
// @ts-expect-error ESM CLI script
import { runSmeImport } from '../../scripts/academic-audit/import-sme-pack.mjs';

const ROOT = path.resolve(process.cwd());
const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

function buildMockPackFixture(trackId = 'PMP', total = 52) {
  const tmp = makeTempDir('cd-sme-fixture-');
  const packDir = path.join(tmp, 'question-packs', trackId.toLowerCase());
  const catalogDir = path.join(tmp, 'catalog');
  fs.mkdirSync(packDir, { recursive: true });
  fs.mkdirSync(catalogDir, { recursive: true });

  const domains = ['People', 'Process', 'Business Environment'];
  const questions: QuestionItem[] = [];
  for (let i = 1; i <= total; i += 1) {
    const id = `${trackId}-MOCK-${String(i).padStart(4, '0')}`;
    const dk = domains[i % domains.length]!;
    questions.push({
      id,
      version: '1.0.6',
      trackId,
      domainKey: dk,
      subdomain: `${dk} Sub`,
      learningObjective: `${trackId}-LO-${i}`,
      competency: `${dk} Comp`,
      level: 1,
      difficulty: 'foundation',
      bloomLevel: 'Understand',
      questionType: 'conceptual',
      scenarioFamily: `fam-${i}`,
      decisionProblem: `prob-${i}`,
      reasoningPattern: `pat-${i}`,
      isParameterizedVariant: false,
      isMath: false,
      stem: { en: `Mock scenario ${i}?`, id: `Skenario tiruan ${i}?` },
      options: [
        { id: 'opt_1', text: { en: 'Answer A', id: 'Jawaban A' }, distractorRationale: { en: 'Correct.', id: 'Benar.' } },
        { id: 'opt_2', text: { en: 'Option B', id: 'Opsi B' }, distractorRationale: { en: 'Distractor.', id: 'Salah.' } },
        { id: 'opt_3', text: { en: 'Option C', id: 'Opsi C' }, distractorRationale: { en: 'Distractor.', id: 'Salah.' } },
        { id: 'opt_4', text: { en: 'Option D', id: 'Opsi D' }, distractorRationale: { en: 'Distractor.', id: 'Salah.' } },
      ],
      correctOptionIds: ['opt_1'],
      explanation: { en: 'Expl', id: 'Penj' },
      referenceTitle: 'PMI PMBOK Guide — Eighth Edition',
      referenceVersion: '8th Edition',
      referenceSection: dk,
      referenceMappings: [
        {
          referenceId: 'REF-PMI-PMBOK-8ED-2025',
          classification: 'primary',
          sourceRole: 'SUBSTANTIVE_JUSTIFICATION',
          relevantChapter: dk,
          relevantSection: dk,
          verifiedClause: null,
          verifiedPage: null,
          supportedClaim: { en: 'Claim', id: 'Klaim' },
          relevanceExplanation: { en: 'Relevance', id: 'Relevansi' },
          learningObjectiveAlignment: `${trackId}-LO-${i}`,
        },
      ],
      authoringStatus: 'AUTHORED',
      reviewStatus: 'PENDING_REVIEW',
      validationStatus: 'STRUCTURALLY_VALIDATED',
      publicationState: 'practice_preview',
      structuralStatus: 'PASS',
      independentReviewStatus: 'PENDING_INDEPENDENT_REVIEW',
      empiricalValidationStatus: 'PENDING_EMPIRICAL_VALIDATION',
    });
  }

  const jsonStr = JSON.stringify({ packageId: `pkg-${trackId.toLowerCase()}`, trackId, version: '1.0.6', questions });
  const gzBuf = zlib.gzipSync(Buffer.from(jsonStr, 'utf8'), { level: 9 });
  const sha256 = crypto.createHash('sha256').update(gzBuf).digest('hex');
  const uncompressedSha256 = crypto.createHash('sha256').update(Buffer.from(jsonStr, 'utf8')).digest('hex');
  fs.writeFileSync(path.join(packDir, 'questions-v1.0.6.json.gz'), gzBuf);

  const manifest = {
    packageId: `pkg-${trackId.toLowerCase()}`,
    trackId,
    version: '1.0.6',
    publishedAt: '2026-12-22T00:00:00.000Z',
    blueprintVersion: 'MOCK-2026',
    effectiveDate: '2026-12-22',
    learningObjectivesCount: total,
    domainDistribution: { People: 18, Process: 17, 'Business Environment': 17 },
    availableQuestionCount: total,
    validatedQuestionCount: total,
    countByDifficulty: { foundation: total, practitioner: 0, advanced: 0, professional: 0, mastery: 0 },
    countByType: { conceptual: total, situational_judgment: 0, complex_case: 0, analytical: 0, expert_judgment: 0 },
    countByLevel: { '1': total, '2': 0, '3': 0, '4': 0, '5': 0 },
    compressedSizeBytes: gzBuf.length,
    uncompressedSizeBytes: Buffer.byteLength(jsonStr, 'utf8'),
    sha256,
    uncompressedSha256,
    requiredAppVersion: '1.0.0-rc.2',
    contentReviewStatus: 'PREVIEW_PRACTICE_ONLY · PENDING_INDEPENDENT_REVIEW',
    languages: ['en', 'id'],
    downloadPath: `question-packs/${trackId.toLowerCase()}/questions-v1.0.6.json.gz`,
    updateHistory: [],
  };
  fs.writeFileSync(path.join(packDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
  const globalManifestPath = path.join(catalogDir, 'package-manifest.json');
  fs.writeFileSync(globalManifestPath, JSON.stringify({ catalogVersion: '1.0.6', packages: [manifest] }, null, 2));

  return { tmp, packDir, globalManifestPath, manifest, questions };
}

describe('v1.0.6 Regulatory Precision, Wave 1B De-Templating, SME Importer & Hardening', () => {
  beforeEach(async () => {
    await db.delete();
    await db.open();
  });

  afterEach(() => {
    while (tempDirs.length > 0) {
      const dir = tempDirs.pop();
      if (dir && fs.existsSync(dir)) {
        fs.rmSync(dir, { recursive: true, force: true });
      }
    }
  });

  it('validates 2026 regulatory citations cleanly (OWASP Aug 3 2026, POJK 13/2021 Pasal 37, PMK 11/2025 & PMK 50/2025, PER-12/PJ/2026, PMBOK 8 Errata)', () => {
    const owasp2026 = REFERENCE_CATALOG_MAP.get('REF-OWASP-LLM-2026');
    expect(owasp2026?.effectiveDate).toBe('2026-08-03');
    expect(owasp2026?.version).toContain('Aug 3, 2026');
    expect(owasp2026?.officialUrl).toContain('owasp-genai-llm-top-10-2026');
    expect(REFERENCE_CATALOG_MAP.get('REF-OWASP-LLM-V2-2025')?.supersessionStatus).toBe('SUPERSEDED');

    const pojk = REFERENCE_CATALOG_MAP.get('REF-OJK-POJK18-RISK');
    expect(pojk?.frameworkEdition).not.toContain('37(c)');
    expect(pojk?.accessNote.en).toContain('Pasal 37');
    expect(pojk?.accessNote.id).toContain('Pasal 37');
    expect(pojk?.accessNote.id).not.toContain('huruf c');
    expect(pojk?.accessNote.en).toContain('POJK 13/POJK.03/2021');

    const taxRef = REFERENCE_CATALOG_MAP.get('REF-DJP-TAX-HPP-ID');
    expect(taxRef?.exactTitle).toContain('PMK 11/2025');
    expect(taxRef?.exactTitle).toContain('PMK 50/2025');
    expect(taxRef?.exactTitle).toContain('PMK 53/2025');
    expect(taxRef?.exactTitle).toContain('PER-12/PJ/2026');

    const taxFormula = FORMULA_LAB_ITEMS.find((f) => f.id === 'tax-ppn-pph23');
    expect(taxFormula?.applicability.en).toContain('PER-12/PJ/2026');
    expect(taxFormula?.definition.en).toContain('PMK 11/2025');

    const pmbok8 = REFERENCE_CATALOG_MAP.get('REF-PMI-PMBOK-8ED-2025');
    expect(pmbok8?.accessNote.en).toContain('Table 2-6');
    expect(pmbok8?.accessNote.en).toContain('p. 185');
    expect(REFERENCE_CATALOG_MAP.get('REF-PMI-PMBOK-7ED-2021')?.supersessionStatus).toBe('SUPERSEDED');

    const pdpRef = REFERENCE_CATALOG_MAP.get('REF-UU-PDP-27-2022');
    expect(pdpRef?.exactTitle).toContain('PP No. 33 Tahun 2026');
    expect(pdpRef?.accessNote.en).toContain('Jan 16, 2027');

    const taxMat = STUDY_MATERIALS.find((m) => m.id === 'MAT-TAX-BREVET');
    expect(JSON.stringify(taxMat)).toContain('PER-12/PJ/2026');
  });

  it('confirms Wave 1B PBJ-LKPP-L1, UU-PDP-DPO & TAX-BREVET-AB packs are non-templated (repDec=0, repOpener=0, bias<30%, zero bleed)', () => {
    const audit = JSON.parse(fs.readFileSync(path.join(ROOT, 'reports/academic-audit-latest.json'), 'utf8')) as {
      tracks: Array<{
        trackId: string;
        repeatedDecisionProblems: number;
        repeatedStemOpeners: number;
        templateRepetitionWarning: boolean;
        maxBiasPct: number;
      }>;
    };

    for (const slug of ['pbj-lkpp-l1', 'uu-pdp-dpo', 'tax-brevet-ab']) {
      const gzPath = path.join(ROOT, 'public/question-packs', slug, 'questions-v1.0.10.json.gz');
      expect(fs.existsSync(gzPath)).toBe(true);
      const payload = JSON.parse(zlib.gunzipSync(fs.readFileSync(gzPath)).toString('utf8')) as {
        trackId: string;
        questions: QuestionItem[];
      };
      expect(payload.questions).toHaveLength(50);
      expect(payload.questions.every((q) => q.reviewStatus === 'PENDING_REVIEW')).toBe(true);

      const report = auditQuestionBank(payload.trackId, payload.questions);
      expect(report.structuralErrors).toHaveLength(0);
      expect(report.nearDuplicates).toHaveLength(0);
      expect(report.maxBiasPct).toBeLessThan(30);
      expect(Math.max(...report.biasResults.map((b) => b.accuracyPct))).toBeLessThan(30);

      const auditTrack = audit.tracks.find((t) => t.trackId === payload.trackId)!;
      expect(auditTrack.repeatedDecisionProblems).toBe(0);
      expect(auditTrack.repeatedStemOpeners).toBe(0);
      expect(auditTrack.templateRepetitionWarning).toBe(false);
      expect(auditTrack.maxBiasPct).toBeLessThan(30);

      if (slug === 'tax-brevet-ab') {
        expect(JSON.stringify(payload.questions).toLowerCase()).not.toContain('retail omnichannel');
      }
    }
  });

  it('import-sme-pack.mjs: supports --dry-run, rejects missing metadata, AI reviewer IDs & missing PO signoff, and handles APPROVE/REVISE/REJECT cleanly in tmp fixtures', () => {
    const fx = buildMockPackFixture('PMP', 52);
    const outDir = makeTempDir('cd-sme-out-');

    // 1. --dry-run leaves fixture manifest untouched
    const dryJsonPath = path.join(fx.tmp, 'dry.json');
    fs.writeFileSync(
      dryJsonPath,
      JSON.stringify([
        {
          questionId: 'PMP-MOCK-0001',
          decision: 'APPROVE',
          reviewerId: 'SME-ID-001',
          reviewerName: 'Dr. Budi Santoso',
          reviewerCredential: 'PMP #112233, Ph.D.',
          reviewedDate: '2026-12-22',
          notes: 'Accurate',
        },
      ])
    );
    const dryRes = runSmeImport({
      trackId: 'PMP',
      inputPath: dryJsonPath,
      dryRun: true,
      packDir: fx.packDir,
      manifestPath: fx.globalManifestPath,
      outDir,
    });
    expect(dryRes.dryRun).toBe(true);
    expect(dryRes.counts.APPROVE).toBe(1);
    expect(JSON.parse(fs.readFileSync(path.join(fx.packDir, 'manifest.json'), 'utf8')).sha256).toBe(fx.manifest.sha256);

    // 2. Rejects missing reviewerCredential
    const missingCredPath = path.join(fx.tmp, 'missing-cred.json');
    fs.writeFileSync(
      missingCredPath,
      JSON.stringify([
        {
          questionId: 'PMP-MOCK-0001',
          decision: 'APPROVE',
          reviewerId: 'SME-01',
          reviewerName: 'Dr. Budi Santoso',
          reviewerCredential: '',
          reviewedDate: '2026-12-22',
        },
      ])
    );
    expect(() =>
      runSmeImport({
        trackId: 'PMP',
        inputPath: missingCredPath,
        poSignoff: '2026-12-22:WRU',
        packDir: fx.packDir,
        manifestPath: fx.globalManifestPath,
        outDir,
      })
    ).toThrow(/reviewerCredential/i);

    // 3. Rejects AI / self-approval reviewerId & reviewerName
    const aiReviewerPath = path.join(fx.tmp, 'ai-reviewer.json');
    fs.writeFileSync(
      aiReviewerPath,
      JSON.stringify([
        {
          questionId: 'PMP-MOCK-0001',
          decision: 'APPROVE',
          reviewerId: 'gemini-pro-auto',
          reviewerName: 'Agent Review',
          reviewerCredential: 'Automated',
          reviewedDate: '2026-12-22',
        },
      ])
    );
    expect(() =>
      runSmeImport({
        trackId: 'PMP',
        inputPath: aiReviewerPath,
        poSignoff: '2026-12-22:WRU',
        packDir: fx.packDir,
        manifestPath: fx.globalManifestPath,
        outDir,
      })
    ).toThrow(/AI\/self-approval|Prohibited/i);

    // 4. Rejects missing --po-signoff when dryRun is false
    expect(() =>
      runSmeImport({
        trackId: 'PMP',
        inputPath: dryJsonPath,
        dryRun: false,
        packDir: fx.packDir,
        manifestPath: fx.globalManifestPath,
        outDir,
      })
    ).toThrow(/--po-signoff/i);

    // 5. Full CSV import with 50 APPROVE + 1 REVISE + 1 REJECT unlocks L1 in fixture & emits backlog JSON
    const csvLines = [
      'question_id,sme_decision,sme_reviewer_id,sme_reviewer_name,sme_reviewer_credential,sme_review_date,sme_notes',
    ];
    for (let i = 1; i <= 52; i += 1) {
      const qid = `PMP-MOCK-${String(i).padStart(4, '0')}`;
      const dec = i === 51 ? 'REVISE' : i === 52 ? 'REJECT' : 'APPROVE';
      csvLines.push(
        `${qid},${dec},SME-HUMAN-77,"Ir. Ratna Wijaya, PMP","PMP #88901, PMI-ACP",2026-12-22,"Reviewed item ${i}"`
      );
    }
    const csvPath = path.join(fx.tmp, 'signed-review.csv');
    fs.writeFileSync(csvPath, csvLines.join('\n'));

    const applyRes = runSmeImport({
      trackId: 'PMP',
      inputPath: csvPath,
      poSignoff: '2026-12-22:WRU',
      dryRun: false,
      packDir: fx.packDir,
      manifestPath: fx.globalManifestPath,
      outDir,
    });
    expect(applyRes.counts).toEqual({ APPROVE: 50, REVISE: 1, REJECT: 1 });
    expect(applyRes.sha256After).not.toBe(fx.manifest.sha256);
    expect(applyRes.eligibilityDiff.L1.eligibleBefore).toBe(false);
    expect(applyRes.eligibilityDiff.L1.eligibleAfter).toBe(true);
    expect(applyRes.eligibilityDiff.L1.unlockedNow).toBe(true);
    expect(applyRes.backlogFile && fs.existsSync(applyRes.backlogFile)).toBe(true);
  });

  it('confirms 0/10,934 live items in public/question-packs/ are promoted out of PENDING_REVIEW', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/catalog/package-manifest.json'), 'utf8')) as {
      packages: Array<{ trackId: string; version: string; downloadPath: string }>;
    };
    expect(manifest.packages).toHaveLength(218);
    expect(manifest.packages.every((p) => p.version === '1.0.10')).toBe(true);

    let total = 0;
    let approved = 0;
    for (const pkg of manifest.packages) {
      const payload = JSON.parse(
        zlib.gunzipSync(fs.readFileSync(path.join(ROOT, 'public', pkg.downloadPath))).toString('utf8')
      ) as { questions: QuestionItem[] };
      total += payload.questions.length;
      approved += payload.questions.filter((q) => q.reviewStatus === 'INDEPENDENTLY_REVIEWED').length;
    }
    expect(total).toBe(10934);
    expect(approved).toBe(0);
  });

  it('flags similarityCheckTruncated warning when a bank exceeds 600 items', () => {
    const base = buildMockPackFixture('PMP', 1).questions[0]!;
    const bigBank: QuestionItem[] = Array.from({ length: 605 }, (_, idx) => ({
      ...base,
      id: `BIG-${idx}`,
      learningObjective: `LO-${idx}`,
      scenarioFamily: `fam-${idx}`,
      decisionProblem: `prob-${idx}`,
      stem: { en: `Unique question stem #${idx} about governance`, id: `Soal unik #${idx} tentang tata kelola` },
    }));
    const rep = auditQuestionBank('PMP', bigBank);
    expect(rep.similarityCheckTruncated).toBe(true);
    expect(rep.similarityCheckCapWarning).toContain('600');
  });

  it('preserves user profile, notes, bookmarks & certificates cleanly across v1.0.5 -> v1.0.6 package upgrade', async () => {
    await db.userProfile.put({
      profileId: 'local-user',
      displayName: 'Widi Raspito Utomo',
      currentRole: 'PO',
      targetRole: 'Executive',
      preferredLanguage: 'id',
      learningInterests: ['PBJ-LKPP-L1'],
      createdAt: '2026-12-20T00:00:00.000Z',
      updatedAt: '2026-12-22T00:00:00.000Z',
    });
    await db.bookmarks.put({
      questionId: 'PBJ-LKPP-L1-0001',
      trackId: 'PBJ-LKPP-L1',
      note: 'Review Perpres 46/2025 Pasal 64A',
      createdAt: '2026-12-22T00:00:00.000Z',
    });
    const oldManifest = JSON.parse(
      fs.readFileSync(path.join(ROOT, 'public/question-packs/pbj-lkpp-l1/manifest.json'), 'utf8')
    );
    await db.installedPackages.put({
      packageId: 'pkg-pbj-lkpp-l1',
      trackId: 'PBJ-LKPP-L1',
      version: '1.0.5',
      status: 'installed',
      sha256: 'v105-old-hash',
      installedAt: '2026-12-22T00:00:00.000Z',
      questionCount: 50,
      sizeBytes: 12000,
      manifest: { ...oldManifest, version: '1.0.5' },
    });
    await db.certificates.put({
      certificateId: 'CD-2026-MOCK-LEGACY',
      resultId: 'res-old',
      trackId: 'PMP',
      trackCategory: 'Official Certification Preparation',
      assessmentTitle: { en: 'PMP L1', id: 'PMP L1' },
      competencyDomain: 'PMI',
      recipientName: 'Widi Raspito Utomo',
      level: 1,
      scorePct: 84,
      correctAnswers: 42,
      totalQuestions: 50,
      examDate: '2026-12-20T00:00:00.000Z',
      achievementDate: '2026-12-20T00:00:00.000Z',
      durationSeconds: 1400,
      assessmentVersion: 'ECO-2026-07',
      packageVersion: '1.0.5',
      issuerName: 'Widiru Studio',
      productName: 'Competency Desk',
      localIntegrityHash: 'v105-cert-hash',
      theme: 'executive-classic',
      createdAt: '2026-12-20T00:00:00.000Z',
    });

    const v1010PackBytes = fs.readFileSync(
      path.join(ROOT, 'public/question-packs/pbj-lkpp-l1/questions-v1.0.10.json.gz')
    );
    const meta = MASTER_CATALOG_MAP.get('PBJ-LKPP-L1')!;
    expect(meta.trackId).toBe('PBJ-LKPP-L1');
    const res = await importLocalPackageBytes(
      'questions-v1.0.10.json.gz',
      new Uint8Array(v1010PackBytes)
    );
    expect(res.version).toBe('1.0.10');
    expect(res.questionCount).toBe(50);

    const profile = await db.userProfile.get('local-user');
    const bookmark = await db.bookmarks.get('PBJ-LKPP-L1-0001');
    const cert = await db.certificates.get('CD-2026-MOCK-LEGACY');
    expect(profile?.displayName).toBe('Widi Raspito Utomo');
    expect(bookmark?.note).toBe('Review Perpres 46/2025 Pasal 64A');
    expect(cert?.packageVersion).toBe('1.0.5');
    expect((await db.installedPackages.get('pkg-pbj-lkpp-l1'))?.version).toBe('1.0.10');
  });
});
