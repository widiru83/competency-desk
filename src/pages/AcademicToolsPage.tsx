import React, { useEffect, useState } from 'react';
import { BookMarked, ShieldAlert, CheckCircle2, AlertTriangle } from 'lucide-react';
import { db } from '../database/db';
import { auditQuestionBank, type QuestionBankAuditReport } from '../validation/questionValidator';
import { useAppStore } from '../stores/appStore';

interface ReferenceEntry {
  title: string;
  version: string;
  section: string;
  url: string | null;
  verificationStatus: string;
  trackId: string;
}

export const AcademicToolsPage: React.FC<{ view: 'references' | 'audit' }> = ({ view }) => {
  const { settings, installedPackIds } = useAppStore();
  const lang = settings.language;

  const [refs, setRefs] = useState<ReferenceEntry[]>([]);
  const [audits, setAudits] = useState<QuestionBankAuditReport[]>([]);
  const [essayPromptIdx, setEssayPromptIdx] = useState(0);
  const [essayText, setEssayText] = useState('');
  const [rubricChecked, setRubricChecked] = useState<Record<number, boolean>>({});

  const ESSAY_PROMPTS = [
    {
      title: 'PMP / Program Governance Essay Defense',
      prompt:
        'A critical vendor delivers 3 weeks late with an informal feature substitution requested by a mid-level manager. Outline your formal governance, Integrated Change Control, contract review, and stakeholder communication response.',
      rubric: [
        'Stops unapproved scope substitution and documents variance in Issue/Change Log',
        'Assesses contractual SLA terms and cost/schedule/risk baseline impacts',
        'Engages Change Control Board (CCB) & sponsor within explicit authority thresholds',
        'Communicates factual impact and mitigation options transparently to stakeholders',
      ],
    },
    {
      title: 'CISSP / Oral Defense: Zero-Trust Ransomware Containment',
      prompt:
        'EDR flags lateral SMB credential dumping across 12 workstations outside maintenance hours. Defend the prioritization order across isolation, forensic evidence preservation, identity revocation, and breach notification.',
      rubric: [
        'Prioritizes network containment and krbtgt/session credential revocation without destroying volatile forensics',
        'Follows NIST SP 800-61 incident response lifecycle and chain-of-custody discipline',
        'Validates clean immutable backups prior to phased restoration',
        'Coordinates legal/compliance disclosure timelines objectively',
      ],
    },
  ];

  useEffect(() => {
    void (async () => {
      if (view === 'references') {
        try {
          const base = import.meta.env.BASE_URL || '/';
          const cleanBase = base.endsWith('/') ? base : `${base}/`;
          const res = await fetch(`${cleanBase}catalog/reference-registry.json`);
          if (res.ok) {
            const data = (await res.json()) as {
              questionLinkedReferences?: ReferenceEntry[];
              references?: ReferenceEntry[];
            };
            setRefs(data.questionLinkedReferences ?? data.references ?? []);
          }
        } catch {
          // Offline fallback
        }
      } else {
        const reports: QuestionBankAuditReport[] = [];
        for (const tid of installedPackIds) {
          const qs = await db.questionBank.where('trackId').equals(tid).toArray();
        reports.push(auditQuestionBank(tid, qs));
        }
        setAudits(reports);
      }
    })();
  }, [view, installedPackIds]);

  if (view === 'references') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
            <BookMarked className="h-6 w-6 text-emerald-700" />
            {lang === 'id' ? 'Registri Referensi Akademik & Standar' : 'Academic Reference Registry'}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {lang === 'id'
              ? 'Sumber otoritatif yang diverifikasi untuk merancang blueprint dan soal di Competency Desk.'
              : 'Authoritative frameworks, examination content outlines, and standards mapped across tracks.'}
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-slate-500 uppercase dark:border-slate-800">
              <tr>
                <th className="py-2 pr-3">Track</th>
                <th className="py-2 pr-3">Reference Title</th>
                <th className="py-2 pr-3">Version</th>
                <th className="py-2 pr-3">Section</th>
                <th className="py-2 pr-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {refs.map((r, i) => (
                <tr key={`${r.trackId}-${i}`}>
                  <td className="py-2.5 pr-3 font-mono font-bold text-emerald-700 dark:text-emerald-400">{r.trackId}</td>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">{r.title}</td>
                  <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">{r.version}</td>
                  <td className="py-2.5 pr-3 text-slate-500">{r.section}</td>
                  <td className="py-2.5 pr-3">
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {r.verificationStatus}
                    </span>
                  </td>
                </tr>
              ))}
              {refs.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-500">
                    Reference registry unavailable offline before initial fetch.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  const activeEssay = ESSAY_PROMPTS[essayPromptIdx]!;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <ShieldAlert className="h-6 w-6 text-emerald-700" />
          {lang === 'id' ? 'Workspace QA Akademik & Rubrik Esai/Lisan' : 'Academic QA & Rubric Workspace'}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {lang === 'id'
            ? 'Menjalankan pemeriksaan struktural, duplikasi 3-gram, dan 11 uji bias jawaban langsung atas bank soal IndexedDB yang terpasang.'
            : 'Runs live structural validation, 3-gram duplicate scans, and 11 automated answer-bias strategies against locally installed banks.'}
        </p>
      </div>

      {/* Live Local Audits */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Live Local Question Bank Audits ({audits.length} Installed)
        </h2>
        {audits.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            Install one or more packages from the Download Center to inspect live structural & bias QA metrics here.
          </div>
        ) : (
          audits.map((rep) => (
            <div
              key={rep.trackId}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-base font-bold text-slate-900 dark:text-white">{rep.trackId}</span>
                  <span className="ml-3 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                    {rep.empiricalStatus}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {rep.structuralErrors.length === 0 && rep.nearDuplicates.length === 0 ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                  )}
                  Max Bias Heuristic: {rep.maxBiasPct}% (Warning threshold &gt; 35%)
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800">
                  <div className="text-slate-500">Authored Records</div>
                  <div className="tnum font-bold">{rep.totalItems}</div>
                </div>
                <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800">
                  <div className="text-slate-500">Unique Stems (EN)</div>
                  <div className="tnum font-bold">{rep.uniqueNormalizedEnStems}</div>
                </div>
                <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800">
                  <div className="text-slate-500">Unique Stems (ID)</div>
                  <div className="tnum font-bold">{rep.uniqueNormalizedIdStems}</div>
                </div>
                <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800">
                  <div className="text-slate-500">Structural Errors</div>
                  <div className="tnum font-bold">{rep.structuralErrors.length}</div>
                </div>
              </div>
            </div>
          ))
        )}
      </section>

      {/* Essay & Oral Self-Rubric Practice */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Essay & Oral Defense Self-Rubric Practice
          </h2>
          <select
            value={essayPromptIdx}
            onChange={(e) => {
              setEssayPromptIdx(Number(e.target.value));
              setEssayText('');
              setRubricChecked({});
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
          >
            {ESSAY_PROMPTS.map((p, idx) => (
              <option key={p.title} value={idx}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        <p className="mb-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-100">
          {activeEssay.prompt}
        </p>

        <textarea
          rows={5}
          value={essayText}
          onChange={(e) => setEssayText(e.target.value)}
          placeholder="Draft your structured executive or oral defense argument offline..."
          className="mb-4 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
        />

        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-700 uppercase dark:text-slate-300">
            Self-Assessment Criterion Checklist ({Object.values(rubricChecked).filter(Boolean).length}/{activeEssay.rubric.length})
          </div>
          {activeEssay.rubric.map((crit, idx) => (
            <label key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={Boolean(rubricChecked[idx])}
                onChange={() => setRubricChecked((p) => ({ ...p, [idx]: !p[idx] }))}
                className="mt-0.5 h-4 w-4 rounded"
              />
              <span>{crit}</span>
            </label>
          ))}
        </div>
      </section>
    </div>
  );
};
