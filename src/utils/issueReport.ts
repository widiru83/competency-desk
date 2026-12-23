import type { Language, QuestionItem } from '../types/domain';

export type QuestionIssueCategory =
  | 'answer_key'
  | 'reference_citation'
  | 'translation'
  | 'calculation'
  | 'clarity_typo';

export const ISSUE_CATEGORY_LABELS: Record<QuestionIssueCategory, { en: string; id: string }> = {
  answer_key: {
    en: 'Answer Key / Technical Accuracy',
    id: 'Kunci Jawaban / Akurasi Teknis',
  },
  reference_citation: {
    en: 'Official Reference / Clause Citation',
    id: 'Referensi Resmi / Sitasi Klausul',
  },
  translation: {
    en: 'EN / ID Translation Equivalence',
    id: 'Kesepadanan Terjemahan EN / ID',
  },
  calculation: {
    en: 'Formula / Calculation Step',
    id: 'Rumus / Langkah Perhitungan',
  },
  clarity_typo: {
    en: 'Wording Clarity / Typo',
    id: 'Kejelasan Redaksi / Salah Ketik',
  },
};

export interface QuestionIssueReportInput {
  trackId: string;
  questionId: string;
  packageVersion: string;
  language: Language;
  category: QuestionIssueCategory;
  note?: string;
}

/**
 * Generates a strictly PII-free Markdown issue report template for manual user submission.
 * Never includes learner display name, exam scores, history, session IDs, or device identifiers.
 */
export function buildPiiFreeIssueMarkdown(input: QuestionIssueReportInput): string {
  const sanitizedNote = (input.note ?? '').trim().slice(0, 800);
  const catLabel = ISSUE_CATEGORY_LABELS[input.category].en;
  return [
    '### Competency Desk — Question Quality Report (PII-Free)',
    '',
    `- **Track ID**: \`${input.trackId}\``,
    `- **Question ID**: \`${input.questionId}\``,
    `- **Package Version**: \`${input.packageVersion}\``,
    `- **Active Language**: \`${input.language}\``,
    `- **Issue Category**: ${catLabel}`,
    '',
    '#### Observation / Suggested Correction',
    sanitizedNote || '_Describe the factual, reference, calculation, or translation issue here (do not include personal data)._',
    '',
    '---',
    '_Generated locally offline. No learner profile, score, or history data was included._',
  ].join('\n');
}

export function buildGitHubIssueUrl(
  input: QuestionIssueReportInput,
  repoSlug = 'widiru83/competency-desk'
): string {
  const title = `[Question Issue] ${input.questionId} (${input.trackId} v${input.packageVersion}) - ${ISSUE_CATEGORY_LABELS[input.category].en}`;
  const body = buildPiiFreeIssueMarkdown(input);
  return `https://github.com/${repoSlug}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

export function createQuestionIssueInput(
  q: Pick<QuestionItem, 'trackId' | 'id' | 'version'>,
  language: Language,
  category: QuestionIssueCategory,
  note?: string,
  packageVersion?: string
): QuestionIssueReportInput {
  return {
    trackId: q.trackId,
    questionId: q.id,
    packageVersion: packageVersion || q.version || '1.0.11',
    language,
    category,
    note,
  };
}
