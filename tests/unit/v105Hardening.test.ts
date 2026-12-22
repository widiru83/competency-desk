import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import { db } from '../../src/database/db';
import { MASTER_CATALOG_MAP } from '../../src/data/masterCatalog';
import { REFERENCE_CATALOG_MAP } from '../../src/data/referenceCatalog';
import { STUDY_MATERIALS } from '../../src/data/studyMaterials';
import { FORMULA_LAB_ITEMS } from '../../src/data/formulaLabData';
import {
  COMPETENCY_LEVEL_RULES,
  largestRemainderAllocate,
  selectQuestionsForSession,
} from '../../src/features/exam-engine/engine';
import { evaluateLevelPoolEligibility } from '../../src/services/certificateEligibilityService';
import { importLocalPackageBytes } from '../../src/services/packageManager';
import { evaluateArithmeticExpression } from '../../src/security/safeArithmetic';
import { buildGitHubIssueUrl, buildPiiFreeIssueMarkdown } from '../../src/utils/issueReport';
import type { CompetencyLevel, QuestionItem } from '../../src/types/domain';

function makeReviewedTrackQuestions(trackId: string, countsByDomain: Record<string, number>, level: CompetencyLevel): QuestionItem[] {
  const items: QuestionItem[] = [];
  let seq = 1;
  for (const [domainKey, count] of Object.entries(countsByDomain)) {
    for (let i = 0; i < count; i += 1) {
      const id = `${trackId}-T-${String(seq++).padStart(4, '0')}`;
      items.push({
        id,
        version: '1.0.5',
        trackId,
        domainKey,
        subdomain: `${domainKey} Core`,
        learningObjective: `${trackId}-LO-${seq}`,
        competency: `${domainKey} Core`,
        level,
        difficulty: level === 1 ? 'foundation' : level === 2 ? 'practitioner' : 'advanced',
        bloomLevel: level === 1 ? 'Understand' : 'Analyze',
        questionType: 'situational_judgment',
        scenarioFamily: `fam-${seq}`,
        decisionProblem: `prob-${seq}`,
        reasoningPattern: `pat-${seq}`,
        isParameterizedVariant: false,
        isMath: false,
        stem: { en: `Test scenario ${id}`, id: `Skenario uji ${id}` },
        options: [
          { id: 'opt_1', text: { en: 'Option A', id: 'Opsi A' }, distractorRationale: { en: 'Correct.', id: 'Benar.' } },
          { id: 'opt_2', text: { en: 'Option B', id: 'Opsi B' }, distractorRationale: { en: 'Distractor.', id: 'Salah.' } },
          { id: 'opt_3', text: { en: 'Option C', id: 'Opsi C' }, distractorRationale: { en: 'Distractor.', id: 'Salah.' } },
          { id: 'opt_4', text: { en: 'Option D', id: 'Opsi D' }, distractorRationale: { en: 'Distractor.', id: 'Salah.' } },
        ],
        correctOptionIds: ['opt_1'],
        explanation: { en: `Explanation for ${id}`, id: `Penjelasan untuk ${id}` },
        referenceTitle: 'PMI PMBOK Guide — Eighth Edition',
        referenceVersion: '8th Edition (Nov 2025 / Apr 2026 Errata)',
        referenceSection: domainKey,
        referenceMappings: [
          {
            referenceId: 'REF-PMI-PMBOK-8ED-2025',
            classification: 'primary',
            sourceRole: 'SUBSTANTIVE_JUSTIFICATION',
            relevantChapter: domainKey,
            relevantSection: domainKey,
            verifiedClause: null,
            verifiedPage: null,
            supportedClaim: { en: 'Domain claim', id: 'Klaim domain' },
            relevanceExplanation: { en: 'Directly supports answer.', id: 'Langsung mendukung jawaban.' },
            learningObjectiveAlignment: `${trackId}-LO-${seq}`,
          },
        ],
        authoringStatus: 'AUTHORED',
        reviewStatus: 'INDEPENDENTLY_REVIEWED',
        validationStatus: 'STRUCTURALLY_VALIDATED',
        publicationState: 'assessment_eligible',
        structuralStatus: 'PASS',
        independentReviewStatus: 'INDEPENDENTLY_REVIEWED',
        empiricalValidationStatus: 'PENDING_EMPIRICAL_VALIDATION',
      });
    }
  }
  return items;
}

describe('v1.0.5 Standards Remediation, Security & Hardening Gates', () => {
  beforeEach(async () => {
    await db.delete();
    await db.open();
  });

  it('P0-02: keeps L2 (75), L3 (100), L4 (125), and L5 (150) strictly locked on 50-question tracks even if reviewed', () => {
    const q1 = largestRemainderAllocate(50, [33, 41, 26]);
    const fiftyL1 = makeReviewedTrackQuestions('PMP', { People: q1[0]!, Process: q1[1]!, 'Business Environment': q1[2]! }, 1);
    const fiftyL2 = makeReviewedTrackQuestions('PMP', { People: q1[0]!, Process: q1[1]!, 'Business Environment': q1[2]! }, 2);

    // Even L2 questions capped at 50 items MUST NOT unlock L2–L5 (strict tier count requirements 75/100/125/150)
    const combined50 = fiftyL1.slice(0, 25).concat(fiftyL2.slice(25, 50));
    expect(evaluateLevelPoolEligibility('PMP', 2, combined50).compliant).toBe(false);
    expect(evaluateLevelPoolEligibility('PMP', 3, combined50).compliant).toBe(false);
    expect(evaluateLevelPoolEligibility('PMP', 4, combined50).compliant).toBe(false);
    expect(evaluateLevelPoolEligibility('PMP', 5, combined50).compliant).toBe(false);
    expect(COMPETENCY_LEVEL_RULES[2].recommendedQuestions).toBe(75);
    expect(COMPETENCY_LEVEL_RULES[3].recommendedQuestions).toBe(100);
    expect(COMPETENCY_LEVEL_RULES[4].recommendedQuestions).toBe(125);
    expect(COMPETENCY_LEVEL_RULES[5].recommendedQuestions).toBe(150);

    // P1-01: Official Simulation blocks silent domain redistribution when any domain quota is unmet (even when aggregate pool = 50)
    const imbalanced50 = makeReviewedTrackQuestions('PMP', { People: 10, Process: 30, 'Business Environment': 10 }, 1);
    expect(() =>
      selectQuestionsForSession(imbalanced50, {
        trackId: 'PMP',
        packageVersion: '1.0.5',
        mode: 'official_simulation',
        questionCount: 50,
        durationMinutes: 75,
        timed: true,
        isStudyMode: false,
      })
    ).toThrow(/Strict blueprint domain quota unmet/);

    expect(() =>
      selectQuestionsForSession(fiftyL1, {
        trackId: 'PMP',
        packageVersion: '1.0.5',
        mode: 'official_simulation',
        questionCount: 180,
        durationMinutes: 240,
        timed: true,
        isStudyMode: false,
      })
    ).toThrow(/Insufficient distinct questions/);
  });

  it('Security & Safe Calculator: zero eval/new Function/dangerouslySetInnerHTML in src/ and safe divide-by-zero / malformed handling', () => {
    const srcRoot = path.resolve(process.cwd(), 'src');
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
      }
    };
    walk(srcRoot);

    for (const file of files) {
      const text = fs.readFileSync(file, 'utf8');
      // Strip single-line comments & block comments so safety docstrings do not false-positive
      const codeOnly = text.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
      expect(codeOnly, `eval() found in ${file}`).not.toMatch(/\beval\s*\(/);
      expect(codeOnly, `new Function() found in ${file}`).not.toMatch(/\bnew\s+Function\s*\(/);
      expect(codeOnly, `dangerouslySetInnerHTML found in ${file}`).not.toMatch(/dangerouslySetInnerHTML/);
    }

    expect(evaluateArithmeticExpression('(1200 + 800) / 4')).toBe(500);
    expect(() => evaluateArithmeticExpression('100 / 0')).toThrow(/Division by zero/);
    expect(() => evaluateArithmeticExpression('alert(1)')).toThrow(/Unsupported characters/);
  });

  it('2026 External Standards: Terraform 004 / 003 superseded, Perpres 46/2025, PMK 131/2024, POJK 13/2021, OWASP LLM 2026, PMBOK 8 Apr 2026 Errata', () => {
    expect(REFERENCE_CATALOG_MAP.get('REF-CNCF-CKA-TF')?.exactTitle).toMatch(/004/i);
    expect(REFERENCE_CATALOG_MAP.get('REF-CNCF-CKA-TF')?.supersessionStatus).toBe('CURRENT');
    expect(REFERENCE_CATALOG_MAP.get('REF-HASHICORP-TF003-2022')?.supersessionStatus).toBe('SUPERSEDED');

    expect(REFERENCE_CATALOG_MAP.get('REF-OWASP-LLM-2026')?.supersessionStatus).toBe('CURRENT');
    expect(REFERENCE_CATALOG_MAP.get('REF-OWASP-LLM-V2-2025')?.supersessionStatus).toBe('SUPERSEDED');

    expect(REFERENCE_CATALOG_MAP.get('REF-LKPP-PBJ-ID')?.exactTitle).toMatch(/Perpres No\. 46 Tahun 2025/i);
    expect(REFERENCE_CATALOG_MAP.get('REF-DJP-TAX-HPP-ID')?.exactTitle).toMatch(/PMK No\. 131 Tahun 2024/i);
    expect(REFERENCE_CATALOG_MAP.get('REF-OJK-POJK18-RISK')?.accessNote.en).toMatch(/POJK 13\/POJK\.03\/2021/);
    expect(REFERENCE_CATALOG_MAP.get('REF-PMI-PMBOK-8ED-2025')?.version).toMatch(/Apr 2026 Errata/i);
    expect(REFERENCE_CATALOG_MAP.get('REF-PMI-PMBOK-7ED-2021')?.supersessionStatus).toBe('SUPERSEDED');
    expect(MASTER_CATALOG_MAP.get('K8S-TERRAFORM-DEVOPS')?.packageVersion).toBe('1.0.5');
    expect(MASTER_CATALOG_MAP.get('PROMPT-AI-WORKPLACE')?.packageVersion).toBe('1.0.5');

    const taxFormula = FORMULA_LAB_ITEMS.find((f) => f.id === 'tax-ppn-pph23');
    expect(taxFormula?.definition.en).toMatch(/PMK 131\/2024/i);
    expect(taxFormula?.definition.en).toMatch(/11\/12/);
    expect(taxFormula?.compute({ dpp: 100, ppnRatePct: 11, ppnMasukan: 4, jasaDpp: 50 }).value).toBeCloseTo(7, 5);
    const pbjFormula = FORMULA_LAB_ITEMS.find((f) => f.id === 'pbj-lkpp-bond-fine');
    expect(pbjFormula?.definition.en).toMatch(/Perpres 46\/2025/i);
    expect(pbjFormula?.applicability.en).toMatch(/SSKK/i);
    expect(STUDY_MATERIALS.some((m) => m.id === 'MAT-K8S-TF' && /004/.test(m.overview.en))).toBe(true);
  });

  it('v1.0.4 -> v1.0.5 Upgrade Preservation: preserves profile, bookmarks, personal notes, exam history & legacy certificates cleanly', async () => {
    await db.userProfile.put({
      profileId: 'local-u1',
      displayName: 'Widi Raspito Utomo',
      currentRole: 'PO',
      targetRole: 'Executive',
      preferredLanguage: 'id',
      learningInterests: ['PMP'],
      createdAt: '2026-12-20T00:00:00Z',
      updatedAt: '2026-12-21T00:00:00Z',
    });
    await db.bookmarks.put({ questionId: 'PMP-0001', trackId: 'PMP', note: 'Saved in v1.0.4', createdAt: '2026-12-21T00:00:00Z' });
    await db.personalNotes.put({
      noteId: 'q:PMP-0001',
      targetType: 'question',
      targetId: 'PMP-0001',
      content: 'Personal mnemonic v1.0.4',
      updatedAt: '2026-12-21T00:00:00Z',
    });
    await db.certificates.put({
      certificateId: 'CD-2026-PMP-L1-V104TEST',
      resultId: 'RES-V104',
      trackId: 'PMP',
      trackCategory: 'Official Certification Preparation',
      assessmentTitle: { en: 'PMP L1', id: 'PMP L1' },
      competencyDomain: 'PMI',
      recipientName: 'Widi Raspito Utomo',
      level: 1,
      scorePct: 80,
      correctAnswers: 40,
      totalQuestions: 50,
      examDate: '2026-12-21T00:00:00Z',
      achievementDate: '2026-12-21T00:00:00Z',
      durationSeconds: 1500,
      assessmentVersion: 'ECO-2026-07',
      packageVersion: '1.0.4',
      issuerName: 'Widiru Studio',
      productName: 'Competency Desk',
      localIntegrityHash: 'v104hash',
      theme: 'executive-classic',
      createdAt: '2026-12-21T00:00:00Z',
    });

    // Install v1.0.5 PMP pack over v1.0.4 data
    const qs = makeReviewedTrackQuestions('PMP', { People: 2, Process: 2, 'Business Environment': 1 }, 1);
    const payload = { packageId: 'pkg-pmp', trackId: 'PMP', version: '1.0.5', blueprintVersion: 'ECO-2026-07', questions: qs };
    const installed = await importLocalPackageBytes('pmp-v1.0.5.json', new TextEncoder().encode(JSON.stringify(payload)));
    expect(installed.version).toBe('1.0.5');

    // Verify all user artifacts survived intact
    expect((await db.userProfile.get('local-u1'))?.displayName).toBe('Widi Raspito Utomo');
    expect((await db.bookmarks.get('PMP-0001'))?.note).toBe('Saved in v1.0.4');
    expect((await db.personalNotes.get('q:PMP-0001'))?.content).toBe('Personal mnemonic v1.0.4');
    expect((await db.certificates.get('CD-2026-PMP-L1-V104TEST'))?.packageVersion).toBe('1.0.4');
  });

  it('BL-012 Report Issue generates strictly PII-free Markdown template & GitHub URL, and SME pack exporter keeps PENDING_REVIEW intact', () => {
    const md = buildPiiFreeIssueMarkdown({
      trackId: 'TAX-BREVET-AB',
      questionId: 'TAX-0012',
      packageVersion: '1.0.5',
      language: 'id',
      category: 'calculation',
      note: 'Check PMK 131/2024 effective rate wording.',
    });
    expect(md).toContain('`TAX-BREVET-AB`');
    expect(md).toContain('`TAX-0012`');
    expect(md).toContain('`1.0.5`');
    expect(md).toContain('`id`');
    expect(md).not.toMatch(/Widi|displayName|scorePct|examResults/i);

    const gh = buildGitHubIssueUrl({
      trackId: 'TAX-BREVET-AB',
      questionId: 'TAX-0012',
      packageVersion: '1.0.5',
      language: 'en',
      category: 'reference_citation',
    });
    expect(gh.startsWith('https://github.com/widiru83/competency-desk/issues/new?')).toBe(true);

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cd-sme-test-'));
    try {
      const stdout = execFileSync(
        'node',
        ['scripts/academic-audit/export-sme-pack.mjs', '--track', 'PMP', '--out', tmpDir],
        { cwd: process.cwd(), encoding: 'utf8' }
      );
      expect(stdout).toContain('PMP (v1.0.5, 72 items)');
      const csv = fs.readFileSync(path.join(tmpDir, 'pmp', 'pmp-sme-review.csv'), 'utf8');
      expect(csv).toContain('PENDING_REVIEW');
      expect(csv).toContain('sme_decision,sme_reviewer_id,sme_review_date');
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
