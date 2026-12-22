import React, { useMemo, useState } from 'react';
import { Flag, Copy, Check, ExternalLink, ShieldCheck } from 'lucide-react';
import type { Language, QuestionItem } from '../types/domain';
import {
  buildGitHubIssueUrl,
  buildPiiFreeIssueMarkdown,
  createQuestionIssueInput,
  ISSUE_CATEGORY_LABELS,
  type QuestionIssueCategory,
} from '../utils/issueReport';

interface ReportQuestionButtonProps {
  question: Pick<QuestionItem, 'trackId' | 'id' | 'version'>;
  language: Language;
  packageVersion?: string;
}

export const ReportQuestionButton: React.FC<ReportQuestionButtonProps> = ({
  question,
  language,
  packageVersion,
}) => {
  const [open, setOpen] = useState(false);
  const [category, setCategory] = useState<QuestionIssueCategory>('answer_key');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const reportInput = useMemo(
    () => createQuestionIssueInput(question, language, category, note, packageVersion),
    [question, language, category, note, packageVersion]
  );

  const markdown = useMemo(() => buildPiiFreeIssueMarkdown(reportInput), [reportInput]);
  const githubUrl = useMemo(() => buildGitHubIssueUrl(reportInput), [reportInput]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; template preview stays visible below.
    }
  };

  return (
    <div className="mt-3" data-testid={`report-question-wrapper-${question.id}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        data-testid="report-question-toggle"
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        <Flag className="h-3.5 w-3.5 text-amber-600" />
        {language === 'id' ? 'Laporkan Isu Soal (Tanpa PII)' : 'Report Question Issue (PII-Free)'}
      </button>

      {open && (
        <div
          data-testid="report-question-panel"
          className="mt-2 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-950/70"
        >
          <div className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>
              {language === 'id'
                ? 'Templat laporan ini dibuat 100% lokal tanpa nama pengguna, skor ujian, atau telemetri latar belakang. Tidak ada data terkirim otomatis.'
                : 'Generated locally without your display name, scores, or background telemetry. Nothing is transmitted automatically.'}
            </span>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {language === 'id' ? 'Kategori Isu' : 'Issue Category'}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as QuestionIssueCategory)}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
              >
                {(Object.keys(ISSUE_CATEGORY_LABELS) as QuestionIssueCategory[]).map((key) => (
                  <option key={key} value={key}>
                    {ISSUE_CATEGORY_LABELS[key][language]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {language === 'id' ? 'Catatan Opsional (Jangan isi data pribadi)' : 'Optional Note (Do not enter personal info)'}
              </label>
              <input
                type="text"
                value={note}
                maxLength={400}
                onChange={(e) => setNote(e.target.value)}
                placeholder={language === 'id' ? 'Contoh: Klausul atau angka PPN perlu dicek...' : 'e.g. Clause reference or option B needs check...'}
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          </div>

          <pre
            data-testid="report-question-preview"
            className="max-h-40 overflow-auto rounded-lg border border-slate-200 bg-white p-2.5 font-mono text-[11px] whitespace-pre-wrap text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          >
            {markdown}
          </pre>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopy()}
              data-testid="report-question-copy"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-800"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied
                ? language === 'id'
                  ? 'Templat Tersalin'
                  : 'Copied Template'
                : language === 'id'
                  ? 'Salin Templat Markdown'
                  : 'Copy Markdown Template'}
            </button>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="report-question-github-link"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {language === 'id' ? 'Buka GitHub Issue (Opsional)' : 'Open GitHub Issue (Optional)'}
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
