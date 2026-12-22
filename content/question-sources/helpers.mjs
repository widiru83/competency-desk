import { remediateSingleQuestion } from './remediate-item.mjs';

/**
 * Builds a structured QuestionItem from authored bilingual data,
 * rotating option placement deterministically without changing answer semantics
 * so option position distributions stay balanced (~25% each for A/B/C/D).
 */
export function buildQuestion(spec) {
  const {
    id,
    version = '1.0.0',
    trackId,
    domainKey,
    subdomain,
    learningObjective,
    competency,
    level = 1,
    difficulty = 'foundation',
    bloomLevel = 'Apply',
    questionType = 'situational_judgment',
    scenarioFamily,
    decisionProblem,
    reasoningPattern,
    isMath = false,
    stemEn,
    stemId,
    // Array of 4 options: [{ en, id, rationaleEn, rationaleId, isCorrect }]
    choices,
    explanationEn,
    explanationId,
    formula,
    calcEn,
    calcId,
    assumptionsEn,
    assumptionsId,
    refTitle,
    refVersion,
    refSection,
    refUrl,
    rotateSeed = 0,
  } = spec;

  const shift = Math.abs(rotateSeed) % choices.length;
  const rotated = choices.map((_, i) => choices[(i + shift) % choices.length]);

  const options = rotated.map((c, idx) => ({
    id: `opt_${idx}`,
    text: { en: c.en, id: c.id },
    distractorRationale: { en: c.rationaleEn, id: c.rationaleId },
  }));

  const correctOptionIds = rotated
    .map((c, idx) => (c.isCorrect ? `opt_${idx}` : null))
    .filter(Boolean);

  return remediateSingleQuestion({
    id,
    version,
    trackId,
    domainKey,
    subdomain,
    learningObjective,
    competency,
    level,
    difficulty,
    bloomLevel,
    questionType,
    scenarioFamily,
    decisionProblem,
    reasoningPattern,
    isParameterizedVariant: false,
    isMath,
    stem: { en: stemEn, id: stemId },
    options,
    correctOptionIds,
    explanation: { en: explanationEn, id: explanationId },
    ...(formula ? { formula } : {}),
    ...(calcEn && calcId ? { calculationSteps: { en: calcEn, id: calcId } } : {}),
    ...(assumptionsEn && assumptionsId
      ? { assumptions: { en: assumptionsEn, id: assumptionsId } }
      : {}),
    referenceTitle: refTitle,
    referenceVersion: refVersion,
    referenceSection: refSection,
    ...(refUrl ? { referenceUrl: refUrl } : {}),
    authoringStatus: 'AUTHORED',
    reviewStatus: 'PENDING_REVIEW',
    validationStatus: 'STRUCTURALLY_VALIDATED',
  });
}
