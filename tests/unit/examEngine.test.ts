import { beforeEach, describe, expect, it } from 'vitest';
import { MASTER_CATALOG, MASTER_CATALOG_MAP } from '../../src/data/masterCatalog';
import { FORMULA_LAB_ITEMS } from '../../src/data/formulaLabData';
import { db } from '../../src/database/db';
import {
  COMPETENCY_LEVEL_RULES,
  evaluateQuestionResponse,
  largestRemainderAllocate,
  persistExamCompletion,
  scoreExamSession,
  selectQuestionsForSession,
} from '../../src/features/exam-engine/engine';
import { verifyCertificateIntegrity } from '../../src/services/certificateService';
import {
  evaluateLevelPoolEligibility,
  evaluateOfficialBlueprintCompliance,
  validateCertificateEligibilityAtSubmission,
} from '../../src/services/certificateEligibilityService';
import { buildPostExamRecommendations } from '../../src/services/recommendationService';
import type { CompetencyLevel, ExamSessionRecord, QuestionItem, UserProfile } from '../../src/types/domain';

function makeCertifiedPmpBank(
  countsByDomain: Record<string, number>,
  level: CompetencyLevel = 1,
  eligibleForCert = true
): QuestionItem[] {
  const out: QuestionItem[] = [];
  let seq = 1;
  for (const [domainKey, count] of Object.entries(countsByDomain)) {
    for (let i = 0; i < count; i++) {
      const id = `ELG-L${level}-${String(seq++).padStart(4, '0')}`;
      out.push({
        id,
        version: '1.0.0',
        trackId: 'PMP',
        domainKey,
        subdomain: `${domainKey} Sub`,
        learningObjective: `LO-${domainKey}-${i % 12}`,
        competency: `${domainKey} Competency`,
        level,
        difficulty: level === 1 ? 'foundation' : level === 2 ? 'practitioner' : level === 3 ? 'advanced' : level === 4 ? 'professional' : 'mastery',
        bloomLevel: level === 1 ? 'Understand' : level === 2 ? 'Apply' : level === 3 ? 'Analyze' : level === 4 ? 'Evaluate' : 'Synthesize',
        questionType: 'situational_judgment',
        scenarioFamily: `fam-${id}`,
        decisionProblem: `prob-${id}`,
        reasoningPattern: `pat-${id}`,
        isParameterizedVariant: false,
        isMath: false,
        stem: {
          en: `Certified PMP Level ${level} ${domainKey} scenario ${id}`,
          id: `Skenario PMP Level ${level} ${domainKey} ${id}`,
        },
        options: [
          { id: 'opt_1', text: { en: 'Option A', id: 'Opsi A' }, distractorRationale: { en: 'Ok', id: 'Ok' } },
          { id: 'opt_2', text: { en: 'Option B', id: 'Opsi B' }, distractorRationale: { en: 'Wrong timing', id: 'Salah urutan' } },
          { id: 'opt_3', text: { en: 'Option C', id: 'Opsi C' }, distractorRationale: { en: 'Wrong authority', id: 'Wewenang keliru' } },
          { id: 'opt_4', text: { en: 'Option D', id: 'Opsi D' }, distractorRationale: { en: 'Avoidance', id: 'Menghindar' } },
        ],
        correctOptionIds: ['opt_1'],
        explanation: { en: 'Explanation', id: 'Penjelasan' },
        referenceTitle: 'PMI PMBOK Guide — Seventh Edition',
        referenceVersion: '7th Edition',
        referenceSection: domainKey,
        referenceMappings: [
          {
            referenceId: 'REF-PMI-PMBOK-7ED-2021',
            classification: 'primary',
            sourceRole: 'SUBSTANTIVE_JUSTIFICATION',
            relevantChapter: domainKey,
            relevantSection: domainKey,
            verifiedClause: null,
            verifiedPage: null,
            supportedClaim: { en: 'Supported', id: 'Didukung' },
            relevanceExplanation: { en: 'Substantive basis', id: 'Dasar substantif' },
            learningObjectiveAlignment: `LO-${domainKey}-${i % 12}`,
          },
        ],
        authoringStatus: 'AUTHORED',
        reviewStatus: eligibleForCert ? 'INDEPENDENTLY_REVIEWED' : 'PENDING_REVIEW',
        validationStatus: 'STRUCTURALLY_VALIDATED',
        publicationState: eligibleForCert ? 'assessment_eligible' : 'practice_preview',
        structuralStatus: 'PASS',
        independentReviewStatus: eligibleForCert ? 'INDEPENDENTLY_REVIEWED' : 'PENDING_INDEPENDENT_REVIEW',
        empiricalValidationStatus: 'PENDING_EMPIRICAL_VALIDATION',
      });
    }
  }
  return out;
}

const TEST_PROFILE: UserProfile = {
  profileId: 'prof-test-1',
  displayName: 'Widi Raspito Utomo',
  currentRole: 'Program Lead',
  targetRole: 'Executive',
  preferredLanguage: 'en',
  learningInterests: [],
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('Master Catalog & Blueprints', () => {
  it('contains all 218 distinct learning tracks (core 200 + 4 emerging tech + 6 Indonesian domestic + 8 Kanban Pro & global market tracks) with unique IDs and verified blueprint distributions', () => {
    expect(MASTER_CATALOG.length).toBe(218);
    expect(new Set(MASTER_CATALOG.map((t) => t.trackId)).size).toBe(218);
    expect(MASTER_CATALOG_MAP.has('BASIC-CHIP')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('BLOCKCHAIN')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('CRYPTOGRAPHY')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('ANTIVIRUS-EDR')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('PBJ-LKPP-L1')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('UU-PDP-DPO')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('BNSP-PM')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('BSMR-BANK-RISK')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('TAX-BREVET-AB')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('BNSP-K3-HSE')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('KANBAN-PRO-PK1')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('AWS-SAA-C03')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('AZURE-AZ-104')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('K8S-TERRAFORM-DEVOPS')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('EXCEL-SQL-MODELING')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('PROMPT-AI-WORKPLACE')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('UIUX-PRODUCT-DESIGN')).toBe(true);
    expect(MASTER_CATALOG_MAP.has('DIGITAL-MKT-ANALYTICS')).toBe(true);
    expect(MASTER_CATALOG_MAP.get('AWS-SAA-C03')?.blueprint.domains.map((d) => d.weightPct)).toEqual([30, 26, 24, 20]);
    expect(MASTER_CATALOG_MAP.get('PMP')?.blueprint.domains.map((d) => d.weightPct)).toEqual([33, 41, 26]);
    expect(MASTER_CATALOG_MAP.get('PgMP')?.blueprint.domains.map((d) => d.weightPct)).toEqual([15, 44, 11, 16, 14]);
    expect(MASTER_CATALOG_MAP.get('PMI-CP')?.blueprint.domains.map((d) => d.weightPct)).toEqual([50, 30, 15, 5]);
    expect(MASTER_CATALOG_MAP.get('PMI-CPMAI')?.blueprint.domains.map((d) => d.weightPct)).toEqual([15, 26, 26, 16, 17]);
    expect(MASTER_CATALOG_MAP.get('PRINCE2-FOUNDATION')?.blueprint.domains.map((d) => d.weightPct)).toEqual([3, 8, 14, 60, 15]);
    expect(MASTER_CATALOG_MAP.get('PRINCE2-PRACTITIONER')?.blueprint.domains.map((d) => d.weightPct)).toEqual([10, 9, 51, 30]);
    expect(MASTER_CATALOG_MAP.get('PSM-II')?.blueprint.domains.every((d) => !d.officialWeightPublished)).toBe(true);
    expect(MASTER_CATALOG_MAP.get('DASM')?.status).toBe('LEGACY_RETIRED');
  });
});

describe('Blueprint Integrity, Level Eligibility & Strict Certificate Boundaries', () => {
  beforeEach(async () => {
    await db.delete();
    await db.open();
    await db.userProfile.put(TEST_PROFILE);
  });

  it('prohibits silent cross-domain borrowing on official_simulation and level_assessment', () => {
    // People is missing 1 item (has 16 instead of 17 at L1); Process has excess 30 -> MUST NOT borrow!
    const bank = makeCertifiedPmpBank({ People: 16, Process: 30, 'Business Environment': 13 }, 1, true);
    expect(() =>
      selectQuestionsForSession(bank, {
        trackId: 'PMP',
        packageVersion: '1.0.0',
        mode: 'level_assessment',
        level: 1,
        questionCount: 50,
        durationMinutes: 75,
        timed: true,
        isStudyMode: false,
      })
    ).toThrow(/Strict blueprint domain quota unmet/);

    const offComp = evaluateOfficialBlueprintCompliance('PMP', bank);
    expect(offComp.compliant).toBe(false);
    expect(offComp.blockers.length).toBeGreaterThan(0);
  });

  it('rejects wrong-level questions and unreviewed practice_preview pools from level certification', () => {
    const quotas = largestRemainderAllocate(50, [33, 41, 26]); // [17, 20, 13]
    const unreviewedBank = makeCertifiedPmpBank(
      { People: quotas[0]!, Process: quotas[1]!, 'Business Environment': quotas[2]! },
      1,
      false // PENDING_REVIEW
    );

    const elig = evaluateLevelPoolEligibility('PMP', 1, unreviewedBank);
    expect(elig.compliant).toBe(false);
    expect(elig.reviewedAndEligibleInTierTotal).toBe(0);

    // Even if answered 50/50 correctly, persistExamCompletion MUST NOT issue a certificate on PENDING_REVIEW pool
    const qMap = new Map(unreviewedBank.map((q) => [q.id, q]));
    const answers = Object.fromEntries(unreviewedBank.map((q) => [q.id, ['opt_1']]));
    const session: ExamSessionRecord = {
      sessionId: 'S-UNREV',
      trackId: 'PMP',
      trackName: { en: 'PMP', id: 'PMP' },
      packageVersion: '1.0.0',
      mode: 'level_assessment',
      level: 1,
      timed: true,
      certificateEligible: true,
      isStudyMode: false,
      includePretest: false,
      domainFilter: 'ALL',
      questionIds: unreviewedBank.map((q) => q.id),
      optionOrderMap: {},
      pretestMap: {},
      answers,
      confidence: {},
      flags: {},
      strikes: {},
      questionTimesMs: {},
      currentIndex: 0,
      totalMs: 4_500_000,
      remainingMs: 1_000_000,
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      paused: false,
      status: 'active',
    };
    const res = scoreExamSession(session, qMap, TEST_PROFILE.displayName, false);
    expect(res.scoredPct).toBe(100);
    expect(res.certificateEligible).toBe(false);
  });

  it('verifies exact L1–L5 passing boundaries (34/50 FAIL vs 35/50 PASS, 56/75 vs 57/75, 79/100 vs 80/100, 106/125 vs 107/125, 134/150 vs 135/150)', async () => {
    const cases: Array<{ level: CompetencyLevel; total: number; failCorrect: number; passCorrect: number }> = [
      { level: 1, total: 50, failCorrect: 34, passCorrect: 35 },
      { level: 2, total: 75, failCorrect: 56, passCorrect: 57 },
      { level: 3, total: 100, failCorrect: 79, passCorrect: 80 },
      { level: 4, total: 125, failCorrect: 106, passCorrect: 107 },
      { level: 5, total: 150, failCorrect: 134, passCorrect: 135 },
    ];

    for (const c of cases) {
      const q = largestRemainderAllocate(c.total, [33, 41, 26]);
      const bank = makeCertifiedPmpBank(
        { People: q[0]!, Process: q[1]!, 'Business Environment': q[2]! },
        c.level,
        true
      );
      const qMap = new Map(bank.map((x) => [x.id, x]));

      const makeSession = (correctCount: number, leaveUnanswered = 0): ExamSessionRecord => {
        const answers: Record<string, string[]> = {};
        bank.forEach((item, idx) => {
          if (idx < correctCount) answers[item.id] = ['opt_1'];
          else if (idx < bank.length - leaveUnanswered) answers[item.id] = ['opt_2'];
        });
        return {
          sessionId: `S-L${c.level}-${correctCount}-${leaveUnanswered}`,
          trackId: 'PMP',
          trackName: { en: 'PMP', id: 'PMP' },
          packageVersion: '1.0.0',
          mode: 'level_assessment',
          level: c.level,
          timed: true,
          certificateEligible: true,
          isStudyMode: false,
          includePretest: false,
          domainFilter: 'ALL',
          questionIds: bank.map((x) => x.id),
          optionOrderMap: {},
          pretestMap: {},
          answers,
          confidence: {},
          flags: {},
          strikes: {},
          questionTimesMs: {},
          currentIndex: 0,
          totalMs: COMPETENCY_LEVEL_RULES[c.level].recommendedMinutes * 60_000,
          remainingMs: 600_000,
          startedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          paused: false,
          status: 'active',
        };
      };

      // Fail boundary
      const sFail = makeSession(c.failCorrect);
      const rFail = scoreExamSession(sFail, qMap, TEST_PROFILE.displayName, false);
      expect(rFail.passed).toBe(false);
      expect(await persistExamCompletion(sFail, rFail, qMap)).toBeNull();

      // Pass boundary (all answered)
      const sPass = makeSession(c.passCorrect);
      const rPass = scoreExamSession(sPass, qMap, TEST_PROFILE.displayName, false);
      expect(rPass.passed).toBe(true);
      const issued = await persistExamCompletion(sPass, rPass, qMap);
      expect(issued).not.toBeNull();
      expect(await verifyCertificateIntegrity(issued!)).toBe(true);
    }

    // Specific Phase G test: 35 correct + 15 unanswered at L1 -> score calculated, certificate REFUSED!
    const q1 = largestRemainderAllocate(50, [33, 41, 26]);
    const l1Bank = makeCertifiedPmpBank(
      { People: q1[0]!, Process: q1[1]!, 'Business Environment': q1[2]! },
      1,
      true
    );
    const l1Map = new Map(l1Bank.map((x) => [x.id, x]));
    const incAnswers: Record<string, string[]> = {};
    l1Bank.slice(0, 35).forEach((item) => {
      incAnswers[item.id] = ['opt_1'];
    });
    const sInc: ExamSessionRecord = {
      sessionId: 'S-L1-INCOMPLETE',
      trackId: 'PMP',
      trackName: { en: 'PMP', id: 'PMP' },
      packageVersion: '1.0.0',
      mode: 'level_assessment',
      level: 1,
      timed: true,
      certificateEligible: true,
      isStudyMode: false,
      includePretest: false,
      domainFilter: 'ALL',
      questionIds: l1Bank.map((x) => x.id),
      optionOrderMap: {},
      pretestMap: {},
      answers: incAnswers,
      confidence: {},
      flags: {},
      strikes: {},
      questionTimesMs: {},
      currentIndex: 0,
      totalMs: 4_500_000,
      remainingMs: 600_000,
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      paused: false,
      status: 'active',
    };
    const rInc = scoreExamSession(sInc, l1Map, TEST_PROFILE.displayName, false);
    expect(rInc.scoredPct).toBe(70);
    expect(rInc.unansweredAll).toBe(15);
    expect(rInc.certificateEligible).toBe(false);
    expect(await persistExamCompletion(sInc, rInc, l1Map)).toBeNull();
    const dec = validateCertificateEligibilityAtSubmission({
      session: sInc,
      result: rInc,
      questionMap: l1Map,
      profile: TEST_PROFILE,
      exactUnroundedPct: 70,
    });
    expect(dec.eligible).toBe(false);
    expect(dec.reasons.some((x) => /15 unanswered/.test(x))).toBe(true);
  });

  it('allocates 500 PMP items as 165/205/130 and builds personalized weak-domain recommendations', () => {
    expect(largestRemainderAllocate(500, [33, 41, 26])).toEqual([165, 205, 130]);

    const partial = evaluateQuestionResponse(
      { ...makeCertifiedPmpBank({ People: 1 }, 1, true)[0]!, questionType: 'multiple_response', correctOptionIds: ['opt_1', 'opt_2'] },
      ['opt_1']
    );
    expect(partial.creditFraction).toBe(0.5);

    const bank = makeCertifiedPmpBank({ People: 3, Process: 6, 'Business Environment': 3 }, 1, true);
    const qMap = new Map(bank.map((x) => [x.id, x]));
    const answers = Object.fromEntries(
      bank.map((q) => [q.id, q.domainKey === 'People' ? ['opt_2'] : ['opt_1']])
    );
    const session: ExamSessionRecord = {
      sessionId: 'S-REC',
      trackId: 'PMP',
      trackName: { en: 'PMP', id: 'PMP' },
      packageVersion: '1.0.0',
      mode: 'custom_exam',
      timed: false,
      certificateEligible: false,
      isStudyMode: false,
      includePretest: false,
      domainFilter: 'ALL',
      questionIds: bank.map((q) => q.id),
      optionOrderMap: {},
      pretestMap: {},
      answers,
      confidence: {},
      flags: {},
      strikes: {},
      questionTimesMs: {},
      currentIndex: 0,
      totalMs: 0,
      remainingMs: 0,
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      paused: false,
      status: 'active',
    };
    const res = scoreExamSession(session, qMap, TEST_PROFILE.displayName, false);
    const recs = buildPostExamRecommendations(res, qMap);
    expect(recs.length).toBe(1);
    expect(recs[0]?.domainKey).toBe('People');
    expect(recs[0]?.smallSampleCaution).toBe(true); // 3 items < 5
    expect(recs[0]?.recommendedReferences.length).toBeGreaterThan(0);
  });

  it('verifies all Formula Lab worked baseline outputs mathematically', () => {
    for (const item of FORMULA_LAB_ITEMS) {
      expect(item.compute(item.workedExample.inputs).formatted).toBe(item.workedExample.expectedOutput);
    }
  });
});
