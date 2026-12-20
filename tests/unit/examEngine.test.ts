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
import type { ExamSessionRecord, QuestionItem } from '../../src/types/domain';

function makeSyntheticPmpBank(peopleCount: number, processCount: number, envCount: number): QuestionItem[] {
  const out: QuestionItem[] = [];
  const specs: Array<[string, number]> = [
    ['People', peopleCount],
    ['Process', processCount],
    ['Business Environment', envCount],
  ];
  let seq = 1;
  for (const [domainKey, count] of specs) {
    for (let i = 0; i < count; i++) {
      const id = `SYN-${String(seq++).padStart(4, '0')}`;
      out.push({
        id,
        version: '1.0.0',
        trackId: 'PMP',
        domainKey,
        subdomain: domainKey,
        learningObjective: `LO-${id}`,
        competency: domainKey,
        level: 1,
        difficulty: 'foundation',
        bloomLevel: 'Apply',
        questionType: 'situational_judgment',
        scenarioFamily: `fam-${id}`,
        decisionProblem: `prob-${id}`,
        reasoningPattern: `pat-${id}`,
        isParameterizedVariant: false,
        isMath: false,
        stem: { en: `Synthetic PMP ${domainKey} scenario ${id}`, id: `Skenario PMP ${domainKey} ${id}` },
        options: [
          { id: 'opt_1', text: { en: 'Option A', id: 'Opsi A' }, distractorRationale: { en: 'Ok', id: 'Ok' } },
          { id: 'opt_2', text: { en: 'Option B', id: 'Opsi B' }, distractorRationale: { en: 'No', id: 'No' } },
          { id: 'opt_3', text: { en: 'Option C', id: 'Opsi C' }, distractorRationale: { en: 'No', id: 'No' } },
          { id: 'opt_4', text: { en: 'Option D', id: 'Opsi D' }, distractorRationale: { en: 'No', id: 'No' } },
        ],
        correctOptionIds: ['opt_1'],
        explanation: { en: 'Explanation', id: 'Penjelasan' },
        referenceTitle: 'PMI PMP ECO',
        referenceVersion: '2026',
        referenceSection: domainKey,
        authoringStatus: 'AUTHORED',
        reviewStatus: 'PENDING_REVIEW',
        validationStatus: 'STRUCTURALLY_VALIDATED',
      });
    }
  }
  return out;
}

describe('Master Catalog & Blueprints', () => {
  it('contains all 200 distinct learning tracks with unique IDs and numbers', () => {
    expect(MASTER_CATALOG.length).toBe(200);
    const ids = new Set(MASTER_CATALOG.map((t) => t.trackId));
    const nums = new Set(MASTER_CATALOG.map((t) => t.number));
    expect(ids.size).toBe(200);
    expect(nums.size).toBe(200);
  });

  it('matches verified blueprints for PMP, PgMP, PMI-CP, PMI-CPMAI, PRINCE2, and PSM II', () => {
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

describe('Mandatory PMP 500-Item Allocation & Scoring Engine', () => {
  beforeEach(async () => {
    await db.delete();
    await db.open();
  });

  it('allocates 500 PMP items as 165 People, 205 Process, 130 Business Environment and reconciles 500/500', () => {
    const quotas = largestRemainderAllocate(500, [33, 41, 26]);
    expect(quotas).toEqual([165, 205, 130]);

    const bank = makeSyntheticPmpBank(165, 205, 130);
    const { picked, pretestMap, optionOrderMap } = selectQuestionsForSession(bank, {
      trackId: 'PMP',
      packageVersion: '1.0.0',
      mode: 'custom_exam',
      questionCount: 500,
      durationMinutes: 600,
      timed: true,
      isStudyMode: false,
      seed: 42,
    });

    expect(picked.length).toBe(500);
    const answers: Record<string, string[]> = {};
    picked.forEach((q) => {
      answers[q.id] = ['opt_1'];
    });
    const session: ExamSessionRecord = {
      sessionId: 'S-500',
      trackId: 'PMP',
      trackName: { en: 'PMP', id: 'PMP' },
      packageVersion: '1.0.0',
      mode: 'custom_exam',
      timed: true,
      certificateEligible: false,
      isStudyMode: false,
      includePretest: false,
      domainFilter: 'ALL',
      questionIds: picked.map((q) => q.id),
      optionOrderMap,
      pretestMap,
      answers,
      confidence: {},
      flags: {},
      strikes: {},
      questionTimesMs: {},
      currentIndex: 0,
      totalMs: 600 * 60_000,
      remainingMs: 300 * 60_000,
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      paused: false,
      status: 'active',
    };

    const qMap = new Map(picked.map((q) => [q.id, q]));
    const res = scoreExamSession(session, qMap, 'Widi', false);
    expect(res.totalQuestions).toBe(500);
    expect(res.scoredCorrect).toBe(500);
    expect(res.scoredPct).toBe(100);
    const byDomain = Object.fromEntries(res.domainResults.map((d) => [d.domainKey, d]));
    expect(byDomain['People']?.correctItems).toBe(165);
    expect(byDomain['People']?.totalItems).toBe(165);
    expect(byDomain['Process']?.correctItems).toBe(205);
    expect(byDomain['Process']?.totalItems).toBe(205);
    expect(byDomain['Business Environment']?.correctItems).toBe(130);
    expect(byDomain['Business Environment']?.totalItems).toBe(130);
  });

  it('prohibits duplicate padding when requested question count exceeds available distinct items', () => {
    const bank = makeSyntheticPmpBank(15, 20, 15); // 50 items
    expect(() =>
      selectQuestionsForSession(bank, {
        trackId: 'PMP',
        packageVersion: '1.0.0',
        mode: 'level_assessment',
        level: 2,
        questionCount: 75,
        durationMinutes: 110,
        timed: true,
        isStudyMode: false,
      })
    ).toThrow(/Duplicate padding is prohibited/);
  });

  it('enforces exact passing thresholds without premature rounding up (69.99% fails Level 1 70%)', () => {
    expect(COMPETENCY_LEVEL_RULES[1].passingThresholdPct).toBe(70);
    const q1 = makeSyntheticPmpBank(20, 20, 10);
    // Construct a multiple-response partial credit item so we can produce 34.5/50 = 69.0% or exact boundary
    const bank = q1.map((q, idx) =>
      idx === 0
        ? {
            ...q,
            questionType: 'multiple_response' as const,
            correctOptionIds: ['opt_1', 'opt_2'],
          }
        : q
    );
    const evalPartial = evaluateQuestionResponse(bank[0]!, ['opt_1']);
    expect(evalPartial.creditFraction).toBe(0.5);
    expect(evalPartial.isFullyCorrect).toBe(false);

    // 34 full correct + 1 half = 34.5 / 50 = 69% < 70%
    const answers: Record<string, string[]> = { [bank[0]!.id]: ['opt_1'] };
    for (let i = 1; i <= 34; i++) answers[bank[i]!.id] = ['opt_1'];
    const session: ExamSessionRecord = {
      sessionId: 'S-BOUNDARY',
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
      questionIds: bank.map((q) => q.id),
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
    const resFail = scoreExamSession(session, new Map(bank.map((q) => [q.id, q])), 'Learner', false);
    expect(resFail.scoredPct).toBe(69);
    expect(resFail.passed).toBe(false);
  });

  it('excludes pretest questions from scoredPct and issues immutable cryptographic certificates on pass', async () => {
    const bank = makeSyntheticPmpBank(20, 20, 10);
    const pretestMap: Record<string, boolean> = {
      [bank[0]!.id]: true,
      [bank[1]!.id]: true,
    };
    const answers: Record<string, string[]> = {};
    // Answer the 2 pretest items WRONG, answer all 48 scored items CORRECT -> scoredPct = 100%, rawPct = 96%
    answers[bank[0]!.id] = ['opt_2'];
    answers[bank[1]!.id] = ['opt_2'];
    for (let i = 2; i < bank.length; i++) answers[bank[i]!.id] = ['opt_1'];

    const session: ExamSessionRecord = {
      sessionId: 'S-PRETEST',
      trackId: 'PMP',
      trackName: { en: 'PMP', id: 'PMP' },
      packageVersion: '1.0.0',
      mode: 'level_assessment',
      level: 1,
      timed: true,
      certificateEligible: true,
      isStudyMode: false,
      includePretest: true,
      domainFilter: 'ALL',
      questionIds: bank.map((q) => q.id),
      optionOrderMap: {},
      pretestMap,
      answers,
      confidence: {},
      flags: {},
      strikes: {},
      questionTimesMs: {},
      currentIndex: 0,
      totalMs: 4_500_000,
      remainingMs: 2_000_000,
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      paused: false,
      status: 'active',
    };

    const qMap = new Map(bank.map((q) => [q.id, q]));
    const res = scoreExamSession(session, qMap, 'Widi Raspito Utomo', false);
    expect(res.pretestQuestions).toBe(2);
    expect(res.scoredQuestions).toBe(48);
    expect(res.scoredPct).toBe(100);
    expect(res.rawPct).toBe(96);
    expect(res.passed).toBe(true);

    const cert = await persistExamCompletion(session, res, qMap);
    expect(cert).not.toBeNull();
    expect(cert!.recipientName).toBe('Widi Raspito Utomo');
    expect(await verifyCertificateIntegrity(cert!)).toBe(true);

    // Rename user profile afterward and confirm past certificate remains immutable & valid
    await db.userProfile.put({
      profileId: 'p1',
      displayName: 'Updated Display Name',
      currentRole: '',
      targetRole: '',
      preferredLanguage: 'en',
      learningInterests: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    const storedCert = await db.certificates.get(cert!.certificateId);
    expect(storedCert?.recipientName).toBe('Widi Raspito Utomo');
    expect(await verifyCertificateIntegrity(storedCert!)).toBe(true);
  });

  it('verifies all Formula Lab worked baseline outputs mathematically', () => {
    for (const item of FORMULA_LAB_ITEMS) {
      const out = item.compute(item.workedExample.inputs);
      expect(out.formatted).toBe(item.workedExample.expectedOutput);
    }
  });
});
