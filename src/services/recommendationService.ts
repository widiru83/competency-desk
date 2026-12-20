import { getReferenceEntry } from '../data/referenceCatalog';
import type {
  BilingualText,
  DomainResultRecord,
  ExamResultRecord,
  QuestionItem,
  ReferenceCatalogEntry,
} from '../types/domain';

export interface DomainStudyRecommendation {
  domainKey: string;
  domainLabel: BilingualText;
  accuracyPct: number;
  scoredCount: number;
  incorrectCount: number;
  smallSampleCaution: boolean;
  readinessCaveat: BilingualText;
  weakLearningObjectives: string[];
  recommendedReferences: Array<{
    entry: ReferenceCatalogEntry;
    sections: string[];
  }>;
  suggestedPracticeQuestionIds: string[];
  studySequence: BilingualText[];
  reassessmentAction: BilingualText;
}

export function buildPostExamRecommendations(
  result: ExamResultRecord,
  questionMap: Map<string, QuestionItem>
): DomainStudyRecommendation[] {
  const domainEvaluated = result.domainResults
    .slice()
    .sort((a: DomainResultRecord, b: DomainResultRecord) => a.accuracyPct - b.accuracyPct);

  const recommendations: DomainStudyRecommendation[] = [];

  for (const dom of domainEvaluated) {
    const domQuestions = Array.from(questionMap.values()).filter((q) => q.domainKey === dom.domainKey);
    const wrongQuestions = domQuestions.filter((q) => {
      const ans = result.answersSnapshot[q.id] ?? [];
      const keySet = new Set(q.correctOptionIds);
      return ans.length !== keySet.size || !ans.every((a) => keySet.has(a));
    });

    if (wrongQuestions.length === 0 && dom.accuracyPct >= 80) continue;

    const smallSampleCaution = dom.totalItems < 5;
    const weakLos = Array.from(new Set(wrongQuestions.map((q) => q.learningObjective)));

    const refMap = new Map<string, { entry: ReferenceCatalogEntry; sections: Set<string> }>();
    for (const q of wrongQuestions) {
      for (const rm of q.referenceMappings ?? []) {
        const entry = getReferenceEntry(rm.referenceId);
        if (!entry) continue;
        const slot = refMap.get(entry.referenceId) ?? { entry, sections: new Set<string>() };
        if (rm.relevantSection) slot.sections.add(rm.relevantSection);
        refMap.set(entry.referenceId, slot);
      }
    }

    const recommendedReferences = Array.from(refMap.values()).map((r) => ({
      entry: r.entry,
      sections: Array.from(r.sections),
    }));

    const suggestedIds = Array.from(
      new Set([
        ...wrongQuestions.map((q) => q.id),
        ...wrongQuestions.flatMap((q) => q.relatedQuestionIds ?? []),
      ])
    ).slice(0, 6);

    recommendations.push({
      domainKey: dom.domainKey,
      domainLabel: dom.domainLabel,
      accuracyPct: dom.accuracyPct,
      scoredCount: dom.totalItems,
      incorrectCount: wrongQuestions.length,
      smallSampleCaution,
      readinessCaveat: smallSampleCaution
        ? {
            en: `Observed accuracy (${dom.accuracyPct.toFixed(1)}%) across only ${dom.totalItems} item(s). Treat as directional practice feedback rather than an empirical readiness indicator.`,
            id: `Akurasi teramati (${dom.accuracyPct.toFixed(1)}%) berasal dari ${dom.totalItems} soal. Perlakukan sebagai indikasi awal, bukan estimasi kesiapan empiris.`,
          }
        : {
            en: `Observed accuracy (${dom.accuracyPct.toFixed(1)}%) across ${dom.totalItems} scored items indicates targeted remediation priority before attempting higher competency tiers.`,
            id: `Akurasi teramati (${dom.accuracyPct.toFixed(1)}%) pada ${dom.totalItems} soal menunjukkan area prioritas perbaikan sebelum naik tingkat kompetensi.`,
          },
      weakLearningObjectives: weakLos,
      recommendedReferences,
      suggestedPracticeQuestionIds: suggestedIds,
      studySequence: [
        {
          en: `1. Review underlying principles & common misconceptions in ${dom.domainLabel.en} for your missed items (${wrongQuestions.map((w) => w.id).slice(0, 3).join(', ')}).`,
          id: `1. Tinjau prinsip dasar dan miskonsepsi pada ${dom.domainLabel.id} untuk soal keliru (${wrongQuestions.map((w) => w.id).slice(0, 3).join(', ')}).`,
        },
        {
          en: `2. Read ${recommendedReferences.map((r) => `${r.entry.exactTitle} (${r.sections.slice(0, 2).join('; ')})`).slice(0, 2).join(' & ') || dom.domainLabel.en} in the Knowledge Library.`,
          id: `2. Pelajari referensi di Knowledge Library untuk memperdalam konsep ${dom.domainLabel.id}.`,
        },
        {
          en: `3. Run a targeted Domain Focus Study Mode drill covering ${weakLos.length} learning objective(s), then reassess via Weak Domain Training.`,
          id: `3. Jalankan latihan Mode Belajar Fokus Domain lalu evaluasi ulang lewat Weak Domain Training.`,
        },
      ],
      reassessmentAction: {
        en: `Launch Domain Focus Practice (${dom.domainKey})`,
        id: `Mulai Latihan Fokus Domain (${dom.domainKey})`,
      },
    });
  }

  return recommendations;
}
