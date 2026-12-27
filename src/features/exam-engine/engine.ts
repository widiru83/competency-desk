import { getCatalogTrack } from '../../data/masterCatalog';
import { db } from '../../database/db';
import { generateSecureId, generateUuid, sha256Hex } from '../../security/crypto';
import { normalizeQuestionText } from '../../validation/questionValidator';
import {
  allocateByLargestRemainder,
  isAcademicallyEligibleForCertification,
  validateCertificateEligibilityAtSubmission,
} from '../../services/certificateEligibilityService';
import type {
  CertificateRecord,
  CertificateTheme,
  CompetencyLevel,
  ConfidenceRating,
  DomainResultRecord,
  ExamMode,
  ExamResultRecord,
  ExamSessionRecord,
  QuestionExposureRecord,
  QuestionItem,
  SpacedRepetitionRecord,
} from '../../types/domain';

export interface LevelRule {
  level: CompetencyLevel;
  name: { en: string; id: string };
  recommendedQuestions: number;
  passingThresholdPct: number;
  recommendedMinutes: number;
  cognitiveFocus: { en: string; id: string };
}

export const COMPETENCY_LEVEL_RULES: Record<CompetencyLevel, LevelRule> = {
  1: {
    level: 1,
    name: { en: 'Level 1 — Foundation', id: 'Level 1 — Fondasi' },
    recommendedQuestions: 50,
    passingThresholdPct: 70,
    recommendedMinutes: 75,
    cognitiveFocus: {
      en: 'Remember, Understand, and Basic Application',
      id: 'Mengingat, Memahami, dan Aplikasi Dasar',
    },
  },
  2: {
    level: 2,
    name: { en: 'Level 2 — Practitioner', id: 'Level 2 — Praktisi' },
    recommendedQuestions: 75,
    passingThresholdPct: 75,
    recommendedMinutes: 110,
    cognitiveFocus: {
      en: 'Apply, Interpret, and Solve Routine Scenarios',
      id: 'Menerapkan, Menafsirkan, dan Menyelesaikan Skenario Rutin',
    },
  },
  3: {
    level: 3,
    name: { en: 'Level 3 — Advanced', id: 'Level 3 — Lanjutan' },
    recommendedQuestions: 100,
    passingThresholdPct: 80,
    recommendedMinutes: 150,
    cognitiveFocus: {
      en: 'Analyze, Compare, Evaluate Complex Scenarios',
      id: 'Menganalisis, Membandingkan, dan Mengevaluasi Skenario Kompleks',
    },
  },
  4: {
    level: 4,
    name: { en: 'Level 4 — Professional', id: 'Level 4 — Profesional' },
    recommendedQuestions: 125,
    passingThresholdPct: 85,
    recommendedMinutes: 185,
    cognitiveFocus: {
      en: 'Evaluate, Integrate, Prioritize Under Constraints',
      id: 'Mengevaluasi, Mengintegrasikan, dan Memprioritaskan di Bawah Kendala',
    },
  },
  5: {
    level: 5,
    name: { en: 'Level 5 — Mastery', id: 'Level 5 — Penguasaan (Mastery)' },
    recommendedQuestions: 150,
    passingThresholdPct: 90,
    recommendedMinutes: 225,
    cognitiveFocus: {
      en: 'Synthesize and Exercise Strategic Multidimensional Judgment',
      id: 'Mensintesis dan Mengambil Keputusan Strategis Multidimensi',
    },
  },
};

export function largestRemainderAllocate(total: number, weights: number[]): number[] {
  if (total < 0 || !Number.isInteger(total)) {
    throw new Error('Allocation total must be a non-negative integer');
  }
  if (weights.length === 0) {
    throw new Error('Weights array cannot be empty');
  }
  const weightSum = weights.reduce((a, b) => a + b, 0);
  if (weightSum <= 0) {
    // Equal fallback when official weights are unpublished (e.g., Scrum.org)
    const equal = weights.map(() => 1);
    return largestRemainderAllocate(total, equal);
  }
  const exact = weights.map((w) => (total * w) / weightSum);
  const floors = exact.map((x) => Math.floor(x));
  const rem = total - floors.reduce((a, b) => a + b, 0);
  const order = exact
    .map((x, idx) => ({ idx, frac: x - floors[idx]! }))
    .sort((a, b) => b.frac - a.frac || a.idx - b.idx);
  for (let i = 0; i < rem; i++) {
    floors[order[i]!.idx]! += 1;
  }
  return floors;
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithRng<T>(arr: readonly T[], rng: () => number): T[] {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = tmp;
  }
  return copy;
}

export function createSeed(): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] ?? Date.now();
}

export interface CreateExamConfig {
  trackId: string;
  packageVersion: string;
  mode: ExamMode;
  questionCount: number;
  durationMinutes: number;
  timed: boolean;
  isStudyMode: boolean;
  level?: CompetencyLevel;
  domainFilter?: string;
  learningObjectiveFilter?: string;
  includePretest?: boolean;
  specificQuestionIds?: string[];
  seed?: number;
}

export function selectQuestionsForSession(
  bank: QuestionItem[],
  cfg: CreateExamConfig,
  exposureMap?: Map<string, QuestionExposureRecord>
): { picked: QuestionItem[]; pretestMap: Record<string, boolean>; optionOrderMap: Record<string, string[]> } {
  const track = getCatalogTrack(cfg.trackId);
  if (!track) {
    throw new Error(`Unknown track ${cfg.trackId}`);
  }
  if (bank.length === 0) {
    throw new Error(`No validated questions installed for track ${cfg.trackId}.`);
  }

  const rng = mulberry32(cfg.seed ?? createSeed());
  let candidates = bank.slice();

  if (cfg.specificQuestionIds && cfg.specificQuestionIds.length > 0) {
    const byId = new Map(bank.map((q) => [q.id, q]));
    const uniqueIds = Array.from(new Set(cfg.specificQuestionIds));
    candidates = uniqueIds.map((id) => byId.get(id)).filter((q): q is QuestionItem => Boolean(q));
  } else {
    candidates = candidates.filter(
      (q) => q.publicationState !== 'quarantined' && q.publicationState !== 'superseded'
    );
    if (cfg.domainFilter && cfg.domainFilter !== 'ALL') {
      candidates = candidates.filter((q) => q.domainKey === cfg.domainFilter);
    }
    if (cfg.learningObjectiveFilter && cfg.learningObjectiveFilter !== 'ALL') {
      candidates = candidates.filter((q) => q.learningObjective === cfg.learningObjectiveFilter);
    }
    if (cfg.mode === 'level_assessment' && cfg.level) {
      // Strictly draw ONLY from exclusive cognitive tier matching selected Competency Level
      candidates = candidates.filter((q) => q.level === cfg.level);
    } else if (cfg.mode === 'formula_practice') {
      candidates = candidates.filter((q) => q.isMath);
    } else if (cfg.mode === 'expert_challenge') {
      const hard = candidates.filter((q) => q.level >= 4 || q.questionType === 'expert_judgment');
      candidates = hard.length >= cfg.questionCount ? hard : candidates;
    } else if (cfg.mode === 'unseen_only' && exposureMap) {
      candidates = candidates.filter((q) => !exposureMap.has(q.id));
    }
  }

  if (candidates.length < cfg.questionCount) {
    throw new Error(
      `Insufficient distinct questions (${candidates.length} available, ${cfg.questionCount} requested). Duplicate padding is prohibited.`
    );
  }

  let picked: QuestionItem[] = [];

  if (
    !cfg.specificQuestionIds &&
    (!cfg.domainFilter || cfg.domainFilter === 'ALL') &&
    (cfg.mode === 'official_simulation' || cfg.mode === 'level_assessment')
  ) {
    const domains = track.blueprint.domains;
    const quotas = allocateByLargestRemainder(
      cfg.questionCount,
      domains.map((d) => (d.officialWeightPublished ? d.weightPct : d.weightPct || 1))
    );
    const used = new Set<string>();
    const missingDomains: string[] = [];

    domains.forEach((d, idx) => {
      const req = quotas[idx]!;
      const pool = shuffleWithRng(
        candidates.filter((q) => q.domainKey === d.key && !used.has(q.id)),
        rng
      );
      if (pool.length < req) {
        missingDomains.push(`${d.key} (${pool.length}/${req})`);
      }
      const take = pool.slice(0, req);
      take.forEach((q) => used.add(q.id));
      picked.push(...take);
    });

    if (missingDomains.length > 0) {
      throw new Error(
        `Strict blueprint domain quota unmet without silent cross-domain substitution: ${missingDomains.join(', ')}.`
      );
    }
    picked = shuffleWithRng(picked, rng);
  } else if (
    !cfg.specificQuestionIds &&
    (!cfg.domainFilter || cfg.domainFilter === 'ALL') &&
    cfg.mode === 'custom_exam'
  ) {
    // Non-certified flexible practice draws proportional where possible
    const domains = track.blueprint.domains;
    const quotas = allocateByLargestRemainder(
      cfg.questionCount,
      domains.map((d) => (d.officialWeightPublished ? d.weightPct : d.weightPct || 1))
    );
    const used = new Set<string>();
    domains.forEach((d, idx) => {
      const pool = shuffleWithRng(
        candidates.filter((q) => q.domainKey === d.key && !used.has(q.id)),
        rng
      );
      const take = pool.slice(0, quotas[idx]!);
      take.forEach((q) => used.add(q.id));
      picked.push(...take);
    });
    if (picked.length < cfg.questionCount) {
      const remPool = shuffleWithRng(
        candidates.filter((q) => !used.has(q.id)),
        rng
      );
      picked.push(...remPool.slice(0, cfg.questionCount - picked.length));
    }
    picked = shuffleWithRng(picked, rng);
  } else {
    picked = shuffleWithRng(candidates, rng).slice(0, cfg.questionCount);
  }

  // Verify zero duplicate IDs and zero duplicate normalized stems
  const uniqCheck = new Set(picked.map((q) => q.id));
  const stemCheck = new Set(picked.map((q) => normalizeQuestionText(q.stem.en)));
  if (uniqCheck.size !== picked.length || stemCheck.size !== picked.length) {
    throw new Error('Duplicate or substantively equivalent question detected during session allocation.');
  }

  const pretestMap: Record<string, boolean> = {};
  if (
    cfg.mode === 'official_simulation' &&
    cfg.includePretest &&
    track.blueprint.pretestQuestionCount > 0 &&
    picked.length === track.blueprint.officialQuestionCount
  ) {
    const preIdxs = shuffleWithRng(
      picked.map((_, i) => i),
      rng
    ).slice(0, track.blueprint.pretestQuestionCount);
    for (const idx of preIdxs) {
      pretestMap[picked[idx]!.id] = true;
    }
  }

  const optionOrderMap: Record<string, string[]> = {};
  for (const q of picked) {
    optionOrderMap[q.id] = shuffleWithRng(
      q.options.map((o) => o.id),
      rng
    );
  }

  return { picked, pretestMap, optionOrderMap };
}

export function evaluateQuestionResponse(
  q: QuestionItem,
  selectedOptionIds: string[] | undefined
): { isFullyCorrect: boolean; creditFraction: number; isUnanswered: boolean } {
  const chosen = selectedOptionIds ?? [];
  if (chosen.length === 0) {
    return { isFullyCorrect: false, creditFraction: 0, isUnanswered: true };
  }
  const keySet = new Set(q.correctOptionIds);
  const chosenSet = new Set(chosen);

  if (q.correctOptionIds.length === 1 && q.questionType !== 'multiple_response') {
    const ok = chosenSet.size === 1 && keySet.has(chosen[0]!);
    return { isFullyCorrect: ok, creditFraction: ok ? 1 : 0, isUnanswered: false };
  }

  // Partial credit for multiple response: (# correct chosen - # wrong chosen) / total correct, clamped [0, 1]
  let hits = 0;
  let falsePositives = 0;
  for (const cid of chosenSet) {
    if (keySet.has(cid)) hits++;
    else falsePositives++;
  }
  const rawFraction = (hits - falsePositives) / Math.max(1, keySet.size);
  const creditFraction = Math.max(0, Math.min(1, rawFraction));
  const isFullyCorrect = hits === keySet.size && falsePositives === 0;
  return { isFullyCorrect, creditFraction, isUnanswered: false };
}

export function scoreExamSession(
  session: ExamSessionRecord,
  questionMap: Map<string, QuestionItem>,
  recipientName: string,
  timedOut: boolean
): ExamResultRecord {
  const track = getCatalogTrack(session.trackId);
  if (!track) {
    throw new Error(`Track ${session.trackId} not found`);
  }

  const domMap = new Map<
    string,
    { label: { en: string; id: string }; weightPct: number; total: number; correctCredit: number; timeMs: number }
  >();
  for (const d of track.blueprint.domains) {
    domMap.set(d.key, {
      label: d.label,
      weightPct: d.weightPct,
      total: 0,
      correctCredit: 0,
      timeMs: 0,
    });
  }

  let correctAll = 0;
  let wrongAll = 0;
  let unansweredAll = 0;
  let flaggedCount = 0;
  let scoredQuestions = 0;
  let pretestQuestions = 0;
  let scoredCredit = 0;
  let rawCredit = 0;

  for (const qid of session.questionIds) {
    const q = questionMap.get(qid);
    if (!q) continue;
    const isPretest = Boolean(session.pretestMap[qid]);
    if (isPretest) pretestQuestions++;
    else scoredQuestions++;

    if (session.flags[qid]) flaggedCount++;

    const evalRes = evaluateQuestionResponse(q, session.answers[qid]);
    if (evalRes.isUnanswered) {
      unansweredAll++;
    } else if (evalRes.isFullyCorrect) {
      correctAll++;
    } else {
      wrongAll++;
    }

    rawCredit += evalRes.creditFraction;
    if (!isPretest) {
      scoredCredit += evalRes.creditFraction;
    }

    const dom = domMap.get(q.domainKey) ?? {
      label: { en: q.domainKey, id: q.domainKey },
      weightPct: 0,
      total: 0,
      correctCredit: 0,
      timeMs: 0,
    };
    dom.total += 1;
    dom.correctCredit += evalRes.creditFraction;
    dom.timeMs += session.questionTimesMs[qid] ?? 0;
    domMap.set(q.domainKey, dom);
  }

  const totalQuestions = session.questionIds.length;
  const scoredPct = scoredQuestions > 0 ? (scoredCredit / scoredQuestions) * 100 : 0;
  const rawPct = totalQuestions > 0 ? (rawCredit / totalQuestions) * 100 : 0;

  const resultId = `RES-${generateSecureId(10)}`;
  const domainResults: DomainResultRecord[] = [];
  for (const [domainKey, stats] of domMap.entries()) {
    if (stats.total === 0) continue;
    domainResults.push({
      id: `${resultId}:${domainKey}`,
      resultId,
      trackId: session.trackId,
      domainKey,
      domainLabel: stats.label,
      targetWeightPct: stats.weightPct,
      totalItems: stats.total,
      correctItems: Number(stats.correctCredit.toFixed(2)),
      accuracyPct: Number(((stats.correctCredit / stats.total) * 100).toFixed(2)),
      timeSpentMs: stats.timeMs,
    });
  }

  let passingThresholdPct: number | undefined;
  let passed: boolean | undefined;
  const sessionQuestionsAllEligible =
    session.questionIds.length > 0 &&
    session.questionIds.every((qid) => {
      const q = questionMap.get(qid);
      return Boolean(q && isAcademicallyEligibleForCertification(q));
    });

  if (session.mode === 'level_assessment' && session.level) {
    passingThresholdPct = COMPETENCY_LEVEL_RULES[session.level].passingThresholdPct;
    // Unrounded evaluation against passing threshold AND full answer completion
    passed =
      scoredPct >= passingThresholdPct &&
      unansweredAll === 0 &&
      totalQuestions === COMPETENCY_LEVEL_RULES[session.level].recommendedQuestions;
  } else if (
    session.mode === 'official_simulation' &&
    track.blueprint.passingRuleType === 'OFFICIAL_THRESHOLD' &&
    track.blueprint.officialPassPct !== undefined
  ) {
    passingThresholdPct = track.blueprint.officialPassPct;
    passed = scoredPct >= passingThresholdPct;
  }

  const usedSec = session.timed
    ? Math.max(0, Math.round((session.totalMs - session.remainingMs) / 1000))
    : Math.max(
        0,
        Math.round(
          Object.values(session.questionTimesMs).reduce((a, b) => a + b, 0) / 1000
        )
      );

  const structuralCertEligible =
    session.certificateEligible &&
    !session.isStudyMode &&
    session.timed &&
    session.mode === 'level_assessment' &&
    Boolean(session.level) &&
    unansweredAll === 0 &&
    sessionQuestionsAllEligible &&
    new Set(session.questionIds).size === totalQuestions;

  return {
    resultId,
    sessionId: session.sessionId,
    trackId: session.trackId,
    trackTitleSnapshot: session.trackName,
    recipientNameSnapshot: recipientName,
    packageVersion: session.packageVersion,
    blueprintVersion: track.blueprint.blueprintVersion,
    mode: session.mode,
    level: session.level,
    certificateEligible: structuralCertEligible,
    passed,
    passingThresholdPct,
    totalQuestions,
    scoredQuestions,
    pretestQuestions,
    correctAll,
    scoredCorrect: Number(scoredCredit.toFixed(2)),
    wrongAll,
    unansweredAll,
    ...(session.integrityTelemetry ? { integrityTelemetry: session.integrityTelemetry } : {}),
    flaggedCount,
    scoredPct: Number(scoredPct.toFixed(2)),
    rawPct: Number(rawPct.toFixed(2)),
    durationSecondsUsed: usedSec,
    durationSecondsConfigured: Math.round(session.totalMs / 1000),
    timedOut,
    domainResults,
    answersSnapshot: { ...session.answers },
    confidenceSnapshot: { ...session.confidence },
    completedAt: new Date().toISOString(),
  };
}

export async function persistExamCompletion(
  session: ExamSessionRecord,
  result: ExamResultRecord,
  questionMap: Map<string, QuestionItem>,
  defaultCertTheme: CertificateTheme = 'executive-classic'
): Promise<CertificateRecord | null> {
  const now = new Date().toISOString();
  const track = getCatalogTrack(session.trackId);
  const profiles = await db.userProfile.toArray();
  const activeProfile = profiles[0] ?? null;

  const exactUnroundedPct =
    result.scoredQuestions > 0 ? (result.scoredCorrect / result.scoredQuestions) * 100 : 0;

  const decision = validateCertificateEligibilityAtSubmission({
    session,
    result,
    questionMap,
    profile: activeProfile,
    exactUnroundedPct,
  });

  let issuedCert: CertificateRecord | null = null;
  if (decision.eligible && result.passed && result.level) {
    const year = new Date(result.completedAt).getUTCFullYear();
    const certId = `CD-${year}-${session.trackId}-L${result.level}-${generateSecureId(12)}`;
    const snapshotPayload = JSON.stringify({
      certificateId: certId,
      recipientName: result.recipientNameSnapshot,
      trackId: result.trackId,
      level: result.level,
      scorePct: result.scoredPct,
      examDate: result.completedAt,
      packageVersion: result.packageVersion,
      resultId: result.resultId,
    });
    const localIntegrityHash = await sha256Hex(snapshotPayload);
    issuedCert = {
      certificateId: certId,
      resultId: result.resultId,
      trackId: session.trackId,
      trackCategory: track?.category ?? 'Independent Professional Assessment',
      assessmentTitle: {
        en:
          track?.category === 'Official Certification Preparation'
            ? `${track.name.en} Preparation Assessment`
            : `${track?.name.en ?? session.trackId} Assessment`,
        id:
          track?.category === 'Official Certification Preparation'
            ? `Asesmen Persiapan ${track.name.id}`
            : `Asesmen ${track?.name.id ?? session.trackId}`,
      },
      competencyDomain: track?.groupName.en ?? session.trackId,
      recipientName: result.recipientNameSnapshot,
      level: result.level,
      scorePct: result.scoredPct,
      correctAnswers: Math.round(result.scoredCorrect),
      totalQuestions: result.scoredQuestions,
      examDate: result.completedAt,
      achievementDate: result.completedAt,
      durationSeconds: result.durationSecondsUsed,
      assessmentVersion: result.blueprintVersion,
      packageVersion: result.packageVersion,
      issuerName: 'Widiru Studio',
      productName: 'Competency Desk',
      localIntegrityHash,
      theme: defaultCertTheme,
      assessmentModeVersion: '1.0.0-rc.2',
      validationPolicyVersion: '1.0.0-rc.2-strict',
      createdAt: now,
    };
  }

  await db.transaction(
    'rw',
    [
      db.examSessions,
      db.examResults,
      db.domainResults,
      db.questionExposure,
      db.spacedRepetition,
      db.learningHistory,
      db.certificates,
    ],
    async () => {
      await db.examSessions.put({
        ...session,
        status: 'completed',
        updatedAt: now,
      });
      await db.examResults.put(result);
      if (result.domainResults.length > 0) {
        await db.domainResults.bulkPut(result.domainResults);
      }

      // Update question exposure & SM-2 spaced repetition
      for (const qid of session.questionIds) {
        const q = questionMap.get(qid);
        if (!q) continue;
        const evalRes = evaluateQuestionResponse(q, session.answers[qid]);
        const conf: ConfidenceRating | undefined = session.confidence[qid];
        const prevExp = await db.questionExposure.get(qid);
        const isWrongConfident = !evalRes.isFullyCorrect && conf === 'high';

        await db.questionExposure.put({
          questionId: qid,
          trackId: session.trackId,
          attempts: (prevExp?.attempts ?? 0) + 1,
          firstAttemptCorrect: prevExp ? prevExp.firstAttemptCorrect : evalRes.isFullyCorrect,
          lastAttemptCorrect: evalRes.isFullyCorrect,
          lastConfidence: conf,
          incorrectConfidentCount:
            (prevExp?.incorrectConfidentCount ?? 0) + (isWrongConfident ? 1 : 0),
          lastSeenAt: now,
        });

        // SM-2 lightweight update
        const prevSr = await db.spacedRepetition.get(qid);
        const quality = evalRes.isFullyCorrect ? (conf === 'high' ? 5 : conf === 'medium' ? 4 : 3) : 1;
        let rep = prevSr?.repetition ?? 0;
        let ease = prevSr?.easeFactor ?? 2.5;
        let interval = prevSr?.intervalDays ?? 1;

        if (quality < 3) {
          rep = 0;
          interval = isWrongConfident ? 0.5 : 1;
        } else {
          rep += 1;
          if (rep === 1) interval = 1;
          else if (rep === 2) interval = 6;
          else interval = Math.round(interval * ease);
          ease = Math.max(1.3, ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
        }

        const nextDate = new Date(Date.now() + interval * 86_400_000).toISOString();
        const srRecord: SpacedRepetitionRecord = {
          questionId: qid,
          trackId: session.trackId,
          repetition: rep,
          intervalDays: interval,
          easeFactor: Number(ease.toFixed(2)),
          nextReviewAt: nextDate,
          lastReviewedAt: now,
        };
        await db.spacedRepetition.put(srRecord);
      }

      await db.learningHistory.put({
        eventId: `EVT-${generateUuid()}`,
        trackId: session.trackId,
        type: 'EXAM_COMPLETED',
        title: `${session.trackId} (${result.mode})`,
        detail: `${result.scoredPct.toFixed(1)}% (${result.scoredCorrect}/${result.scoredQuestions})`,
        timestamp: now,
      });

      if (issuedCert) {
        await db.certificates.put(issuedCert);
        await db.learningHistory.put({
          eventId: `EVT-${generateUuid()}`,
          trackId: session.trackId,
          type: 'CERTIFICATE_ISSUED',
          title: `Certificate ${issuedCert.certificateId}`,
          detail: `Level ${issuedCert.level} — ${result.scoredPct.toFixed(1)}%`,
          timestamp: now,
        });
      }
    }
  );

  return issuedCert;
}
