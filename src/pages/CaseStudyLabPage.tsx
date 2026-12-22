import React, { useState } from 'react';
import { FileSpreadsheet, RotateCcw, CheckCircle2 } from 'lucide-react';
import {
  CASE_STUDIES,
  DIMENSION_LABELS,
  type CaseDecisionOption,
  type DecisionDimension,
} from '../data/caseStudiesData';
import { db } from '../database/db';
import { generateUuid } from '../security/crypto';
import { useAppStore } from '../stores/appStore';

export const CaseStudyLabPage: React.FC = () => {
  const { settings } = useAppStore();
  const lang = settings.language;

  const [selectedCaseId, setSelectedCaseId] = useState(CASE_STUDIES[0]!.id);
  const [stageId, setStageId] = useState<string | null>(CASE_STUDIES[0]!.initialStageId);
  const [history, setHistory] = useState<CaseDecisionOption[]>([]);
  const [scores, setScores] = useState<Record<DecisionDimension, number>>(() =>
    Object.fromEntries(Object.keys(DIMENSION_LABELS).map((k) => [k, 50])) as Record<DecisionDimension, number>
  );

  const activeCase = CASE_STUDIES.find((c) => c.id === selectedCaseId) ?? CASE_STUDIES[0]!;
  const currentStage = stageId ? activeCase.stages[stageId] : null;

  const resetCase = (caseId: string) => {
    const next = CASE_STUDIES.find((c) => c.id === caseId) ?? CASE_STUDIES[0]!;
    setSelectedCaseId(next.id);
    setStageId(next.initialStageId);
    setHistory([]);
    setScores(
      Object.fromEntries(Object.keys(DIMENSION_LABELS).map((k) => [k, 50])) as Record<DecisionDimension, number>
    );
  };

  const chooseOption = async (opt: CaseDecisionOption) => {
    const nextScores = { ...scores };
    (Object.entries(opt.dimensionImpacts) as Array<[DecisionDimension, number]>).forEach(([dim, delta]) => {
      nextScores[dim] = Math.max(0, Math.min(100, (nextScores[dim] ?? 50) + delta));
    });
    setScores(nextScores);
    setHistory((prev) => [...prev, opt]);
    setStageId(opt.nextStageId);

    if (!opt.nextStageId) {
      await db.learningHistory.put({
        eventId: `EVT-${generateUuid()}`,
        trackId: activeCase.trackTags[0] ?? 'CASE',
        type: 'CASE_COMPLETED',
        title: activeCase.title[lang],
        detail: `${history.length + 1} stage decisions evaluated`,
        timestamp: new Date().toISOString(),
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <FileSpreadsheet className="h-6 w-6 text-emerald-700" />
          Case Study Lab
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {lang === 'id'
            ? 'Skenario bercabang multi-tahap dengan evaluasi konsekuensi di 11 dimensi bisnis, risiko, kepatuhan, dan etika.'
            : 'Interactive multi-stage branching cases evaluating executive trade-offs across 11 governance and operational dimensions.'}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {CASE_STUDIES.map((cs) => (
            <button
              key={cs.id}
              type="button"
              onClick={() => resetCase(cs.id)}
              className={`rounded-xl border px-4 py-2 text-left text-xs font-semibold transition ${
                cs.id === activeCase.id
                  ? 'border-emerald-700 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100'
                  : 'border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-300'
              }`}
            >
              {cs.title[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Scenario Panel */}
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-bold text-emerald-700 uppercase dark:text-emerald-400">
              {activeCase.sector[lang]} · {activeCase.trackTags.join(', ')}
            </div>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{activeCase.title[lang]}</h2>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{activeCase.authorityNote[lang]}</p>
            <p className="mt-1 font-mono text-xs text-slate-500">{activeCase.financialContext[lang]}</p>

            {currentStage ? (
              <div className="mt-5 space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {currentStage.title[lang]}
                </h3>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {currentStage.briefing[lang]}
                </p>

                <ul className="space-y-1.5 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800">
                  {currentStage.dataPoints.map((dp, i) => (
                    <li key={i} className="font-medium text-slate-700 dark:text-slate-200">
                      • {dp[lang]}
                    </li>
                  ))}
                </ul>

                <div className="space-y-2.5 pt-2">
                  {currentStage.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => void chooseOption(opt)}
                      className="block w-full rounded-xl border border-slate-300 p-4 text-left text-sm font-medium text-slate-900 transition hover:border-emerald-600 hover:bg-emerald-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-emerald-950/40"
                    >
                      {opt.label[lang]}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="text-base font-bold">Case Debrief Complete</span>
                </div>
                {history.map((h, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-700">
                    <div className="font-bold text-slate-900 dark:text-white">
                      Decision {i + 1}: {h.label[lang]}
                    </div>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{h.rationale[lang]}</p>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => resetCase(activeCase.id)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay Scenario Branch
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 11-Dimension Impact Meter */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
            Executive Impact Scorecard
          </h3>
          <div className="space-y-2.5">
            {(Object.keys(DIMENSION_LABELS) as DecisionDimension[]).map((dim) => {
              const val = scores[dim] ?? 50;
              return (
                <div key={dim} className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span>{DIMENSION_LABELS[dim][lang]}</span>
                    <span className="tnum font-bold">{val}/100</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className={`h-full transition-all ${val >= 65 ? 'bg-emerald-600' : val >= 40 ? 'bg-emerald-600' : 'bg-red-600'}`}
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
};
