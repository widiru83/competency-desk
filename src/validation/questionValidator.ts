import { getCatalogTrack } from '../data/masterCatalog';
import { REFERENCE_CATALOG_MAP } from '../data/referenceCatalog';
import type { QuestionItem } from '../types/domain';

export interface StructuralError {
  questionId: string;
  field: string;
  message: string;
}

export interface SimilarityPair {
  idA: string;
  idB: string;
  similarity: number;
  language: 'en' | 'id';
}

export interface BiasStrategyResult {
  strategy: string;
  correctCount: number;
  totalEvaluated: number;
  accuracyPct: number;
  warning: boolean;
}

export interface QuestionBankAuditReport {
  trackId: string;
  totalItems: number;
  uniqueNormalizedEnStems: number;
  uniqueNormalizedIdStems: number;
  structuralErrors: StructuralError[];
  exactDuplicates: Array<{ idA: string; idB: string; language: 'en' | 'id' }>;
  nearDuplicates: SimilarityPair[];
  biasResults: BiasStrategyResult[];
  maxBiasPct: number;
  passed: boolean;
  empiricalStatus: 'PENDING_EMPIRICAL_VALIDATION';
  independentlyReviewedCount?: number;
  substantiveRefMappedCount?: number;
  similarityCheckTruncated?: boolean;
  similarityCheckCapWarning?: string;
  duplicateReferenceSectionCount?: number;
  maxStemOpener5Count?: number;
  duplicateDecisionProblems?: number;
  duplicateReasoningPatterns?: number;
  crossDomainBleedHits?: number;
  boilerplateFieldHits?: number;
  medianOptionLengthRatio?: number;
}

export function normalizeQuestionText(text: string): string {
  return text
    .replace(/^\[[A-Z0-9-]+\]\s*/i, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildNgrams(normalized: string, n = 3): Set<string> {
  const words = normalized.split(' ').filter(Boolean);
  const grams = new Set<string>();
  if (words.length < n) {
    grams.add(normalized);
    return grams;
  }
  for (let i = 0; i <= words.length - n; i++) {
    grams.add(words.slice(i, i + n).join(' '));
  }
  return grams;
}

export function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 && b.size === 0) return 1;
  let intersection = 0;
  for (const item of a) {
    if (b.has(item)) intersection++;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

export function validateQuestionStructure(q: QuestionItem): StructuralError[] {
  const errs: StructuralError[] = [];
  const push = (field: string, message: string) =>
    errs.push({ questionId: q.id || 'UNKNOWN', field, message });

  if (!q.id?.trim()) push('id', 'Missing unique question id');
  if (!q.trackId?.trim()) push('trackId', 'Missing trackId');
  const track = getCatalogTrack(q.trackId);
  if (track) {
    const validDomains = new Set(track.blueprint.domains.map((d) => d.key));
    if (!validDomains.has(q.domainKey)) {
      push('domainKey', `Domain "${q.domainKey}" not found in track ${q.trackId} blueprint`);
    }
  }
  if (!q.stem?.en?.trim() || !q.stem?.id?.trim()) {
    push('stem', 'Incomplete bilingual stem (en/id required)');
  }
  if (!q.explanation?.en?.trim() || !q.explanation?.id?.trim()) {
    push('explanation', 'Incomplete bilingual explanation');
  }
  if (!q.learningObjective?.trim()) push('learningObjective', 'Missing learningObjective');
  if (!q.scenarioFamily?.trim()) push('scenarioFamily', 'Missing scenarioFamily');
  if (!q.decisionProblem?.trim()) push('decisionProblem', 'Missing decisionProblem');
  if (!q.reasoningPattern?.trim()) push('reasoningPattern', 'Missing reasoningPattern');
  if (!q.referenceTitle?.trim() || !q.referenceSection?.trim()) {
    push('reference', 'Missing referenceTitle or referenceSection');
  }

  if (!Array.isArray(q.options) || q.options.length < 4) {
    push('options', 'At least 4 options are required');
  } else {
    const optIds = new Set<string>();
    const enTexts = new Set<string>();
    const idTexts = new Set<string>();
    for (const opt of q.options) {
      if (!opt.id) push('options.id', 'Option missing id');
      if (optIds.has(opt.id)) push('options.id', `Duplicate option id ${opt.id}`);
      optIds.add(opt.id);
      if (!opt.text?.en?.trim() || !opt.text?.id?.trim()) {
        push(`options.${opt.id}`, 'Incomplete bilingual option text');
      }
      const normEn = normalizeQuestionText(opt.text?.en ?? '');
      const normId = normalizeQuestionText(opt.text?.id ?? '');
      if (enTexts.has(normEn)) push(`options.${opt.id}`, 'Duplicate English option text');
      if (idTexts.has(normId)) push(`options.${opt.id}`, 'Duplicate Indonesian option text');
      enTexts.add(normEn);
      idTexts.add(normId);
      if (!opt.distractorRationale?.en?.trim() || !opt.distractorRationale?.id?.trim()) {
        push(`options.${opt.id}.distractorRationale`, 'Missing bilingual rationale for option');
      }
    }
    if (!Array.isArray(q.correctOptionIds) || q.correctOptionIds.length === 0) {
      push('correctOptionIds', 'Missing correctOptionIds');
    } else {
      for (const cid of q.correctOptionIds) {
        if (!optIds.has(cid)) push('correctOptionIds', `Key "${cid}" not in options`);
      }
    }
  }

  // Bilingual length parity sanity check (detect severely untranslated/truncated text)
  const enLen = (q.stem?.en ?? '').trim().length;
  const idLen = (q.stem?.id ?? '').trim().length;
  if (enLen > 20 && idLen > 0 && (idLen / enLen > 2.8 || enLen / idLen > 2.8)) {
    push('stem', 'Severe EN/ID stem length mismatch (>2.8x)');
  }

  // Enforce at least 1 verified primary/substantive reference mapping (no minimum multi-ref padding)
  if (!Array.isArray(q.referenceMappings) || q.referenceMappings.length === 0) {
    push('referenceMappings', 'At least 1 verified primary/substantive reference mapping is required');
  } else {
    const hasSubstantive = q.referenceMappings.some((m) => m.sourceRole !== 'BLUEPRINT_COVERAGE');
    if (!hasSubstantive) {
      push('referenceMappings', 'Cannot rely solely on EXAM_BLUEPRINT without substantive reference');
    }
    for (const rm of q.referenceMappings) {
      if (!REFERENCE_CATALOG_MAP.has(rm.referenceId)) {
        push('referenceMappings', `Unknown referenceId "${rm.referenceId}"`);
      }
    }
  }

  return errs;
}

export function auditQuestionBank(
  trackId: string,
  items: QuestionItem[],
  options?: { nearDuplicateThreshold?: number; biasWarningThresholdPct?: number }
): QuestionBankAuditReport {
  const nearThreshold = options?.nearDuplicateThreshold ?? 0.78;
  const biasWarningPct = options?.biasWarningThresholdPct ?? 35;

  const structuralErrors: StructuralError[] = [];
  const seenIds = new Set<string>();
  const enMap = new Map<string, string>();
  const idMap = new Map<string, string>();
  const exactDuplicates: Array<{ idA: string; idB: string; language: 'en' | 'id' }> = [];
  const enGrams: Array<{ id: string; grams: Set<string> }> = [];
  const idGrams: Array<{ id: string; grams: Set<string> }> = [];

  for (const item of items) {
    if (seenIds.has(item.id)) {
      structuralErrors.push({
        questionId: item.id,
        field: 'id',
        message: `Duplicate question id "${item.id}"`,
      });
    }
    seenIds.add(item.id);
    structuralErrors.push(...validateQuestionStructure(item));

    const normEn = normalizeQuestionText(item.stem?.en ?? '');
    const normId = normalizeQuestionText(item.stem?.id ?? '');

    if (enMap.has(normEn)) {
      exactDuplicates.push({ idA: enMap.get(normEn)!, idB: item.id, language: 'en' });
    } else {
      enMap.set(normEn, item.id);
    }

    if (idMap.has(normId)) {
      exactDuplicates.push({ idA: idMap.get(normId)!, idB: item.id, language: 'id' });
    } else {
      idMap.set(normId, item.id);
    }

    enGrams.push({ id: item.id, grams: buildNgrams(normEn, 3) });
    idGrams.push({ id: item.id, grams: buildNgrams(normId, 3) });
  }

  const nearDuplicates: SimilarityPair[] = [];
  const MAX_SIMILARITY_ITEMS = 600;
  const similarityCheckTruncated = items.length > MAX_SIMILARITY_ITEMS;
  const similarityCheckCapWarning = similarityCheckTruncated
    ? `Pairwise 3-gram similarity cap reached (${MAX_SIMILARITY_ITEMS} of ${items.length} items checked); run chunked cross-pair audit beyond 600 items.`
    : undefined;
  const maxPairsCheck = Math.min(items.length, MAX_SIMILARITY_ITEMS);
  for (let i = 0; i < maxPairsCheck; i++) {
    for (let j = i + 1; j < maxPairsCheck; j++) {
      const simEn = jaccardSimilarity(enGrams[i]!.grams, enGrams[j]!.grams);
      if (simEn >= nearThreshold) {
        nearDuplicates.push({
          idA: enGrams[i]!.id,
          idB: enGrams[j]!.id,
          similarity: Number(simEn.toFixed(3)),
          language: 'en',
        });
      }
      const simId = jaccardSimilarity(idGrams[i]!.grams, idGrams[j]!.grams);
      if (simId >= nearThreshold) {
        nearDuplicates.push({
          idA: idGrams[i]!.id,
          idB: idGrams[j]!.id,
          similarity: Number(simId.toFixed(3)),
          language: 'id',
        });
      }
    }
  }

  // Answer bias tests on 4-option single-answer items
  const single4 = items.filter(
    (q) => q.options.length === 4 && q.correctOptionIds.length === 1 && q.questionType !== 'multiple_response'
  );
  const totalEval = single4.length;
  const strategies: Array<{ name: string; pick: (q: QuestionItem) => number }> = [
    { name: 'Always A', pick: () => 0 },
    { name: 'Always B', pick: () => 1 },
    { name: 'Always C', pick: () => 2 },
    { name: 'Always D', pick: () => 3 },
    {
      name: 'Longest EN option',
      pick: (q) =>
        q.options.reduce(
          (best, opt, idx, arr) =>
            opt.text.en.length > arr[best]!.text.en.length ? idx : best,
          0
        ),
    },
    {
      name: 'Longest ID option',
      pick: (q) =>
        q.options.reduce(
          (best, opt, idx, arr) =>
            opt.text.id.length > arr[best]!.text.id.length ? idx : best,
          0
        ),
    },
    {
      name: 'Shortest EN option',
      pick: (q) =>
        q.options.reduce(
          (best, opt, idx, arr) =>
            opt.text.en.length < arr[best]!.text.en.length ? idx : best,
          0
        ),
    },
    {
      name: 'Keyword: Escalate',
      pick: (q) => {
        const idx = q.options.findIndex((o) => /escalat|eskalasi/i.test(o.text.en + ' ' + o.text.id));
        return idx >= 0 ? idx : 0;
      },
    },
    {
      name: 'Keyword: Stakeholder Consult',
      pick: (q) => {
        const idx = q.options.findIndex((o) =>
          /stakeholder|consult|pemangku kepentingan|konsultasi/i.test(o.text.en + ' ' + o.text.id)
        );
        return idx >= 0 ? idx : 0;
      },
    },
    {
      name: 'Keyword: Formal Governance',
      pick: (q) => {
        const idx = q.options.findIndex((o) =>
          /governance|change control|tata kelola|pengendalian perubahan/i.test(o.text.en + ' ' + o.text.id)
        );
        return idx >= 0 ? idx : 0;
      },
    },
    {
      name: 'Keyword: Impact Analysis',
      pick: (q) => {
        const idx = q.options.findIndex((o) =>
          /impact analysis|analisis dampak/i.test(o.text.en + ' ' + o.text.id)
        );
        return idx >= 0 ? idx : 0;
      },
    },
    {
      name: 'Keyword: Absolute Wording (Always/Never)',
      pick: (q) => {
        const idx = q.options.findIndex((o) =>
          /\b(always|never|only|exclusively|selalu|tidak pernah)\b/i.test(o.text.en + ' ' + o.text.id)
        );
        return idx >= 0 ? idx : 0;
      },
    },
  ];

  const biasResults: BiasStrategyResult[] = strategies.map((st) => {
    let correctCount = 0;
    for (const q of single4) {
      const idx = st.pick(q);
      const chosen = q.options[idx];
      if (chosen && chosen.id === q.correctOptionIds[0]) {
        correctCount++;
      }
    }
    const accuracyPct = totalEval > 0 ? Number(((correctCount / totalEval) * 100).toFixed(2)) : 0;
    return {
      strategy: st.name,
      correctCount,
      totalEvaluated: totalEval,
      accuracyPct,
      warning: totalEval >= 20 && accuracyPct > biasWarningPct,
    };
  });

  const maxBiasPct = biasResults.reduce((m, r) => Math.max(m, r.accuracyPct), 0);

  // Anti-repetition telemetry
  const opener5Counts = new Map<string, number>();
  const decisionCounts = new Map<string, number>();
  const reasoningCounts = new Map<string, number>();
  let crossDomainBleedHits = 0;
  let boilerplateFieldHits = 0;
  const lenRatios: number[] = [];
  const taxLawBleedRegex = /\b(retail omnichannel commerce)\b/i;
  const boilerplateRegex = /before unverified escalation or scope drift occurs/i;

  for (const q of items) {
    const op5 = normalizeQuestionText(q.stem?.en ?? '').split(' ').slice(0, 5).join(' ');
    if (op5) opener5Counts.set(op5, (opener5Counts.get(op5) ?? 0) + 1);
    const dec = normalizeQuestionText(q.decisionProblem ?? '');
    if (dec) decisionCounts.set(dec, (decisionCounts.get(dec) ?? 0) + 1);
    const rp = normalizeQuestionText(q.reasoningPattern ?? '');
    if (rp) reasoningCounts.set(rp, (reasoningCounts.get(rp) ?? 0) + 1);

    const blob = `${q.stem?.en ?? ''} ${q.explanation?.en ?? ''} ${q.realWorldApplication?.en ?? ''}`;
    if (taxLawBleedRegex.test(blob)) crossDomainBleedHits++;
    if (boilerplateRegex.test(blob)) boilerplateFieldHits++;

    const keyOpt = q.options.find((o) => q.correctOptionIds.includes(o.id));
    const distLens = q.options
      .filter((o) => !q.correctOptionIds.includes(o.id))
      .map((o) => (o.text?.en ?? '').length)
      .sort((a, b) => a - b);
    if (keyOpt && distLens.length > 0) {
      const mid = Math.floor(distLens.length / 2);
      const med = distLens.length % 2 ? distLens[mid]! : (distLens[mid - 1]! + distLens[mid]!) / 2;
      if (med > 0) lenRatios.push((keyOpt.text?.en ?? '').length / med);
    }
  }
  lenRatios.sort((a, b) => a - b);
  const midRatio = lenRatios.length
    ? lenRatios.length % 2
      ? lenRatios[Math.floor(lenRatios.length / 2)]!
      : (lenRatios[lenRatios.length / 2 - 1]! + lenRatios[lenRatios.length / 2]!) / 2
    : 1;
  const maxStemOpener5Count = Math.max(0, ...opener5Counts.values());
  const duplicateDecisionProblems = [...decisionCounts.values()].filter((c) => c > 1).reduce((s, c) => s + (c - 1), 0);
  const duplicateReasoningPatterns = [...reasoningCounts.values()].filter((c) => c > 1).reduce((s, c) => s + (c - 1), 0);

  const passed =
    structuralErrors.length === 0 &&
    exactDuplicates.length === 0 &&
    nearDuplicates.length === 0 &&
    !biasResults.some((b) => b.warning);

  return {
    trackId,
    totalItems: items.length,
    uniqueNormalizedEnStems: enMap.size,
    uniqueNormalizedIdStems: idMap.size,
    structuralErrors,
    exactDuplicates,
    nearDuplicates,
    biasResults,
    maxBiasPct,
    passed,
    empiricalStatus: 'PENDING_EMPIRICAL_VALIDATION',
    independentlyReviewedCount: items.filter((q) => q.independentReviewStatus === 'INDEPENDENTLY_REVIEWED').length,
    substantiveRefMappedCount: items.filter((q) =>
      Boolean(q.referenceMappings?.some((m) => m.sourceRole !== 'BLUEPRINT_COVERAGE'))
    ).length,
    similarityCheckTruncated,
    similarityCheckCapWarning,
    duplicateReferenceSectionCount: items.filter((q) => {
      const seen = new Map<string, string>();
      for (const m of q.referenceMappings ?? []) {
        const sec = (m.relevantSection ?? '').trim().toLowerCase();
        if (!sec) continue;
        const prev = seen.get(sec);
        if (prev && prev !== m.referenceId) return true;
        seen.set(sec, m.referenceId);
      }
      return false;
    }).length,
    maxStemOpener5Count,
    duplicateDecisionProblems,
    duplicateReasoningPatterns,
    crossDomainBleedHits,
    boilerplateFieldHits,
    medianOptionLengthRatio: Number(midRatio.toFixed(2)),
  };
}
