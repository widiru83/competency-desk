import { getCatalogTrack } from '../data/masterCatalog';
import { REFERENCE_CATALOG_MAP } from '../data/referenceCatalog';
import { normalizeQuestionText } from '../validation/questionValidator';
import type {
  CompetencyLevel,
  ExamResultRecord,
  ExamSessionRecord,
  QuestionItem,
  UserProfile,
} from '../types/domain';

export interface LevelRuleSpec {
  level: CompetencyLevel;
  name: { en: string; id: string };
  requiredQuestions: number;
  passingThresholdPct: number;
  recommendedMinutes: number;
  poolPolicy: 'EXCLUSIVE_COGNITIVE_TIER';
  cognitiveFocus: { en: string; id: string };
}

export const STRICT_LEVEL_RULES: Record<CompetencyLevel, LevelRuleSpec> = {
  1: {
    level: 1,
    name: { en: 'Level 1 — Foundation', id: 'Level 1 — Fondasi' },
    requiredQuestions: 50,
    passingThresholdPct: 70,
    recommendedMinutes: 75,
    poolPolicy: 'EXCLUSIVE_COGNITIVE_TIER',
    cognitiveFocus: {
      en: 'Understanding, terminology, fundamental principles & basic interpretation (Level 1 exclusive pool)',
      id: 'Pemahaman, terminologi, prinsip dasar & interpretasi dasar (pool eksklusif Level 1)',
    },
  },
  2: {
    level: 2,
    name: { en: 'Level 2 — Practitioner', id: 'Level 2 — Praktisi' },
    requiredQuestions: 75,
    passingThresholdPct: 75,
    recommendedMinutes: 110,
    poolPolicy: 'EXCLUSIVE_COGNITIVE_TIER',
    cognitiveFocus: {
      en: 'Application of established methods & practical decision making (Level 2 exclusive pool)',
      id: 'Penerapan metode baku & pengambilan keputusan praktis (pool eksklusif Level 2)',
    },
  },
  3: {
    level: 3,
    name: { en: 'Level 3 — Advanced', id: 'Level 3 — Lanjut' },
    requiredQuestions: 100,
    passingThresholdPct: 80,
    recommendedMinutes: 145,
    poolPolicy: 'EXCLUSIVE_COGNITIVE_TIER',
    cognitiveFocus: {
      en: 'Complex analysis, competing requirements, dependencies & diagnosis (Level 3 exclusive pool)',
      id: 'Analisis kompleks, kebutuhan bersaing, dependensi & diagnosis masalah (pool eksklusif Level 3)',
    },
  },
  4: {
    level: 4,
    name: { en: 'Level 4 — Professional', id: 'Level 4 — Profesional' },
    requiredQuestions: 125,
    passingThresholdPct: 85,
    recommendedMinutes: 180,
    poolPolicy: 'EXCLUSIVE_COGNITIVE_TIER',
    cognitiveFocus: {
      en: 'Evaluation, prioritization, governance trade-offs & strategy (Level 4 exclusive pool)',
      id: 'Evaluasi, prioritas, kompromi tata kelola & strategi (pool eksklusif Level 4)',
    },
  },
  5: {
    level: 5,
    name: { en: 'Level 5 — Mastery', id: 'Level 5 — Penguasaan' },
    requiredQuestions: 150,
    passingThresholdPct: 90,
    recommendedMinutes: 215,
    poolPolicy: 'EXCLUSIVE_COGNITIVE_TIER',
    cognitiveFocus: {
      en: 'Cross-domain integration, ambiguity, complex judgment & justification (Level 5 exclusive pool)',
      id: 'Integrasi lintas domain, ambiguitas, penilaian kompleks & justifikasi keputusan (pool eksklusif Level 5)',
    },
  },
};

export function allocateByLargestRemainder(total: number, weights: number[]): number[] {
  if (total <= 0 || weights.length === 0) return weights.map(() => 0);
  const weightSum = weights.reduce((acc, w) => acc + Math.max(0, w), 0);
  const safeWeights = weightSum <= 0 ? weights.map(() => 1) : weights.map((w) => Math.max(0, w));
  const safeSum = safeWeights.reduce((acc, w) => acc + w, 0);

  const exact = safeWeights.map((w) => (total * w) / safeSum);
  const floors = exact.map((e) => Math.floor(e));
  const remainder = total - floors.reduce((a, b) => a + b, 0);
  const order = exact
    .map((e, idx) => ({ idx, frac: e - floors[idx]! }))
    .sort((a, b) => b.frac - a.frac);

  for (let i = 0; i < remainder; i++) {
    const pick = order[i % order.length];
    if (pick) floors[pick.idx] = (floors[pick.idx] ?? 0) + 1;
  }
  return floors;
}

export function hasSubstantiveReference(q: QuestionItem): boolean {
  if (!Array.isArray(q.referenceMappings) || q.referenceMappings.length === 0) return false;
  return q.referenceMappings.some(
    (m) =>
      m.sourceRole !== 'BLUEPRINT_COVERAGE' &&
      REFERENCE_CATALOG_MAP.has(m.referenceId) &&
      Boolean(m.relevantSection?.trim())
  );
}

export function isAcademicallyEligibleForCertification(q: QuestionItem): boolean {
  return (
    q.publicationState === 'assessment_eligible' &&
    q.independentReviewStatus === 'INDEPENDENTLY_REVIEWED' &&
    q.reviewStatus === 'INDEPENDENTLY_REVIEWED' &&
    q.structuralStatus !== 'FAIL' &&
    hasSubstantiveReference(q)
  );
}

export interface BlueprintComplianceStatus {
  trackId: string;
  mode: 'official_simulation' | 'level_assessment';
  level?: CompetencyLevel;
  requiredTotal: number;
  eligibleTotal: number;
  authoredInTierTotal: number;
  reviewedAndEligibleInTierTotal: number;
  compliant: boolean;
  missingByDomain: Array<{
    domainKey: string;
    label: string;
    requiredCount: number;
    availableCount: number;
    missingCount: number;
  }>;
  blockers: string[];
}

export function evaluateOfficialBlueprintCompliance(
  trackId: string,
  bank: QuestionItem[]
): BlueprintComplianceStatus {
  const track = getCatalogTrack(trackId);
  if (!track) {
    return {
      trackId,
      mode: 'official_simulation',
      requiredTotal: 0,
      eligibleTotal: 0,
      authoredInTierTotal: 0,
      reviewedAndEligibleInTierTotal: 0,
      compliant: false,
      missingByDomain: [],
      blockers: [`Unknown track ${trackId}`],
    };
  }

  const bp = track.blueprint;
  const activePool = bank.filter(
    (q) => q.trackId === trackId && q.publicationState !== 'quarantined' && q.publicationState !== 'superseded'
  );
  const quotas = allocateByLargestRemainder(
    bp.officialQuestionCount,
    bp.domains.map((d) => (d.officialWeightPublished ? d.weightPct : d.weightPct || 1))
  );

  const missingByDomain = bp.domains.map((d, idx) => {
    const req = quotas[idx] ?? 0;
    const avail = activePool.filter((q) => q.domainKey === d.key && hasSubstantiveReference(q)).length;
    return {
      domainKey: d.key,
      label: d.label.en,
      requiredCount: req,
      availableCount: avail,
      missingCount: Math.max(0, req - avail),
    };
  });

  const blockers: string[] = [];
  if (activePool.length < bp.officialQuestionCount) {
    blockers.push(
      `Insufficient items for full ${bp.officialQuestionCount}-question simulation (${activePool.length} available; missing ${bp.officialQuestionCount - activePool.length}).`
    );
  }
  for (const dm of missingByDomain) {
    if (dm.missingCount > 0) {
      blockers.push(`${dm.domainKey}: ${dm.availableCount}/${dm.requiredCount} required (missing ${dm.missingCount}).`);
    }
  }
  const reviewedCount = activePool.filter(isAcademicallyEligibleForCertification).length;
  if (reviewedCount < bp.officialQuestionCount) {
    blockers.push(
      `Academic review backlog: ${reviewedCount}/${bp.officialQuestionCount} items have completed independent SME review.`
    );
  }

  return {
    trackId,
    mode: 'official_simulation',
    requiredTotal: bp.officialQuestionCount,
    eligibleTotal: activePool.length,
    authoredInTierTotal: activePool.length,
    reviewedAndEligibleInTierTotal: reviewedCount,
    compliant: missingByDomain.every((m) => m.missingCount === 0) && activePool.length >= bp.officialQuestionCount,
    missingByDomain,
    blockers,
  };
}

export function evaluateLevelPoolEligibility(
  trackId: string,
  level: CompetencyLevel,
  bank: QuestionItem[]
): BlueprintComplianceStatus {
  const track = getCatalogTrack(trackId);
  const rule = STRICT_LEVEL_RULES[level];
  if (!track) {
    return {
      trackId,
      mode: 'level_assessment',
      level,
      requiredTotal: rule.requiredQuestions,
      eligibleTotal: 0,
      authoredInTierTotal: 0,
      reviewedAndEligibleInTierTotal: 0,
      compliant: false,
      missingByDomain: [],
      blockers: [`Unknown track ${trackId}`],
    };
  }

  // Exclusive cognitive tier pool: only items genuinely audited at this level with valid references & non-quarantined state
  const tierAuthored = bank.filter(
    (q) =>
      q.trackId === trackId &&
      q.level === level &&
      q.publicationState !== 'quarantined' &&
      q.publicationState !== 'superseded' &&
      hasSubstantiveReference(q)
  );
  const tierCertifiedEligible = tierAuthored.filter(isAcademicallyEligibleForCertification);

  const quotas = allocateByLargestRemainder(
    rule.requiredQuestions,
    track.blueprint.domains.map((d) => (d.officialWeightPublished ? d.weightPct : d.weightPct || 1))
  );

  const missingByDomain = track.blueprint.domains.map((d, idx) => {
    const req = quotas[idx] ?? 0;
    const avail = tierCertifiedEligible.filter((q) => q.domainKey === d.key).length;
    return {
      domainKey: d.key,
      label: d.label.en,
      requiredCount: req,
      availableCount: avail,
      missingCount: Math.max(0, req - avail),
    };
  });

  const blockers: string[] = [];
  if (tierAuthored.length < rule.requiredQuestions) {
    blockers.push(
      `Level ${level} requires ${rule.requiredQuestions} exclusive Level-${level} items; ${tierAuthored.length} authored (missing ${rule.requiredQuestions - tierAuthored.length}).`
    );
  }
  if (tierCertifiedEligible.length < rule.requiredQuestions) {
    blockers.push(
      `Independent SME review required for certificate eligibility: ${tierCertifiedEligible.length}/${rule.requiredQuestions} Level-${level} items independently reviewed.`
    );
  }
  const distinctLos = new Set(tierCertifiedEligible.map((q) => q.learningObjective));
  if (distinctLos.size < Math.min(10, track.blueprint.domains.length * 2)) {
    blockers.push(
      `Insufficient distinct learning objectives covered among reviewed Level-${level} items (${distinctLos.size}).`
    );
  }

  return {
    trackId,
    mode: 'level_assessment',
    level,
    requiredTotal: rule.requiredQuestions,
    eligibleTotal: tierCertifiedEligible.length,
    authoredInTierTotal: tierAuthored.length,
    reviewedAndEligibleInTierTotal: tierCertifiedEligible.length,
    compliant:
      blockers.length === 0 &&
      tierCertifiedEligible.length >= rule.requiredQuestions &&
      missingByDomain.every((m) => m.missingCount === 0),
    missingByDomain,
    blockers,
  };
}

export interface CertificateEligibilityDecision {
  eligible: boolean;
  reasons: string[];
  exactUnroundedPct: number;
  requiredThresholdPct: number;
}

export function validateCertificateEligibilityAtSubmission(params: {
  session: ExamSessionRecord;
  result: ExamResultRecord;
  questionMap: Map<string, QuestionItem>;
  profile: UserProfile | null;
  exactUnroundedPct: number;
}): CertificateEligibilityDecision {
  const { session, result, questionMap, profile, exactUnroundedPct } = params;
  const reasons: string[] = [];

  if (!profile || profile.displayName.trim().replace(/\s+/g, '').length < 2) {
    reasons.push('Missing valid local learner profile display name.');
  }
  if (!result.recipientNameSnapshot || result.recipientNameSnapshot.trim().replace(/\s+/g, '').length < 2) {
    reasons.push('Recipient name snapshot missing.');
  }
  if (session.status !== 'active' && session.status !== 'completed') {
    reasons.push(`Invalid session status: ${session.status}.`);
  }
  if (session.mode !== 'level_assessment' || session.isStudyMode) {
    reasons.push('Certificates apply strictly to closed-book Level Assessments, never Study or Practice modes.');
  }
  if (!session.timed) {
    reasons.push('Timed execution is mandatory for certificate eligibility.');
  }
  if (!session.certificateEligible) {
    reasons.push('Session was started in Preview Practice / non-certificate mode.');
  }
  if (!session.level || !STRICT_LEVEL_RULES[session.level]) {
    reasons.push('Missing competency assessment level (L1–L5).');
    return { eligible: false, reasons, exactUnroundedPct, requiredThresholdPct: 100 };
  }

  const rule = STRICT_LEVEL_RULES[session.level];

  if (session.questionIds.length !== rule.requiredQuestions) {
    reasons.push(
      `Exact Level ${session.level} item count (${rule.requiredQuestions}) required; received ${session.questionIds.length}.`
    );
  }
  if (result.scoredQuestions !== rule.requiredQuestions) {
    reasons.push(`All ${rule.requiredQuestions} Level ${session.level} items must be scored (no pretest substitutions).`);
  }
  if (result.unansweredAll > 0) {
    reasons.push(`All required questions must be answered (${result.unansweredAll} unanswered).`);
  }
  if (new Set(session.questionIds).size !== session.questionIds.length) {
    reasons.push('Duplicate question IDs detected.');
  }
  if (!session.packageVersion) {
    reasons.push('Missing package version lock.');
  }

  const stemSet = new Set<string>();
  const track = getCatalogTrack(session.trackId);
  const domainCounts = new Map<string, number>();

  for (const qid of session.questionIds) {
    const q = questionMap.get(qid);
    if (!q) {
      reasons.push(`Question ${qid} missing from validated bank (unauthorized substitution check).`);
      continue;
    }
    if (q.trackId !== session.trackId) {
      reasons.push(`Cross-track contamination detected: ${qid} belongs to ${q.trackId}.`);
    }
    if (q.level !== session.level) {
      reasons.push(`Cognitive level mismatch: ${qid} is Level ${q.level}, expected Level ${session.level}.`);
    }
    if (!isAcademicallyEligibleForCertification(q)) {
      reasons.push(`Question ${qid} is not assessment_eligible / independently reviewed.`);
    }
    const norm = normalizeQuestionText(q.stem.en);
    if (stemSet.has(norm)) {
      reasons.push(`Substantively duplicate stem detected at ${qid}.`);
    }
    stemSet.add(norm);
    domainCounts.set(q.domainKey, (domainCounts.get(q.domainKey) ?? 0) + 1);
  }

  if (track) {
    const expectedQuotas = allocateByLargestRemainder(
      rule.requiredQuestions,
      track.blueprint.domains.map((d) => (d.officialWeightPublished ? d.weightPct : d.weightPct || 1))
    );
    track.blueprint.domains.forEach((d, i) => {
      const actual = domainCounts.get(d.key) ?? 0;
      const expected = expectedQuotas[i] ?? 0;
      if (actual !== expected) {
        reasons.push(`Domain quota mismatch for ${d.key}: expected ${expected}, got ${actual}.`);
      }
    });
  }

  // Exact unrounded score comparison against internal threshold
  if (exactUnroundedPct < rule.passingThresholdPct) {
    reasons.push(
      `Unrounded score (${exactUnroundedPct.toFixed(4)}%) below passing threshold (${rule.passingThresholdPct}%).`
    );
  }

  return {
    eligible: reasons.length === 0,
    reasons,
    exactUnroundedPct,
    requiredThresholdPct: rule.passingThresholdPct,
  };
}
