import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, History as HistoryIcon, AlertTriangle, RefreshCw, Share2 } from 'lucide-react';
import { db } from '../database/db';
import { PaginationControls } from '../components/PaginationControls';
import { ShareScoreModal, type ShareScoreTarget } from '../components/ShareScoreModal';
import { getSharedSubmissionIds } from '../utils/communityScoreboard';
import { useAppStore } from '../stores/appStore';
import type {
  ExamResultRecord,
  LearningHistoryEvent,
  QuestionExposureRecord,
  SpacedRepetitionRecord,
} from '../types/domain';

export const AnalyticsHistoryPage: React.FC<{ view: 'analytics' | 'history' }> = ({ view }) => {
  const { settings } = useAppStore();
  const lang = settings.language;
  const navigate = useNavigate();

  const [results, setResults] = useState<ExamResultRecord[]>([]);
  const [exposures, setExposures] = useState<QuestionExposureRecord[]>([]);
  const [srQueue, setSrQueue] = useState<SpacedRepetitionRecord[]>([]);
  const [events, setEvents] = useState<LearningHistoryEvent[]>([]);
  const [attemptPage, setAttemptPage] = useState(1);
  const [attemptPageSize, setAttemptPageSize] = useState(15);
  const [eventPage, setEventPage] = useState(1);
  const [eventPageSize, setEventPageSize] = useState(15);
  const [shareTarget, setShareTarget] = useState<ShareScoreTarget | null>(null);
  const [sharedIds, setSharedIds] = useState<Set<string>>(() => getSharedSubmissionIds());

  useEffect(() => {
    void (async () => {
      const [r, ex, sr, ev] = await Promise.all([
        db.examResults.orderBy('completedAt').reverse().toArray(),
        db.questionExposure.toArray(),
        db.spacedRepetition.toArray(),
        db.learningHistory.orderBy('timestamp').reverse().toArray(),
      ]);
      setResults(r);
      setExposures(ex);
      setSrQueue(sr);
      setEvents(ev);
    })();
  }, []);

  const calibration = useMemo(() => {
    const counts = {
      correctConfident: 0,
      correctUncertain: 0,
      incorrectUncertain: 0,
      incorrectConfident: 0,
    };
    results.forEach((res) => {
      Object.entries(res.answersSnapshot).forEach(([qid]) => {
        const exp = exposures.find((e) => e.questionId === qid);
        if (!exp) return;
        const ok = exp.lastAttemptCorrect;
        const conf = res.confidenceSnapshot[qid];
        const isHighOrMed = conf === 'high' || conf === 'medium';
        if (ok && isHighOrMed) counts.correctConfident++;
        else if (ok) counts.correctUncertain++;
        else if (conf === 'high') counts.incorrectConfident++;
        else counts.incorrectUncertain++;
      });
    });
    return counts;
  }, [results, exposures]);

  const dueSpacedItems = useMemo(() => {
    const nowIso = new Date().toISOString();
    return srQueue.filter((s) => s.nextReviewAt <= nowIso);
  }, [srQueue]);

  if (view === 'history') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
            <HistoryIcon className="h-6 w-6 text-emerald-700 dark:text-emerald-400" />
            {lang === 'id' ? 'Riwayat Belajar & Jejak Ujian' : 'Learning History & Activity Log'}
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Stored locally in IndexedDB · {results.length} completed assessments · {events.length} timeline events
          </p>
        </div>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-base font-bold">Assessment Attempts</h2>
          {results.length === 0 ? (
            <p className="text-xs text-slate-500">No completed assessment attempts recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 text-slate-500 uppercase dark:border-slate-800">
                  <tr>
                    <th className="py-2 pr-3">Date</th>
                    <th className="py-2 pr-3">Track</th>
                    <th className="py-2 pr-3">Mode</th>
                    <th className="py-2 pr-3">Score</th>
                    <th className="py-2 pr-3">Outcome</th>
                    <th className="py-2 pr-3 text-right">{lang === 'id' ? 'Komunitas' : 'Community'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {results.slice((attemptPage - 1) * attemptPageSize, attemptPage * attemptPageSize).map((r) => {
                    const isShared = sharedIds.has(r.resultId);
                    return (
                      <tr key={r.resultId}>
                        <td className="py-2.5 pr-3 text-slate-500">{r.completedAt.slice(0, 16).replace('T', ' ')}</td>
                        <td className="py-2.5 pr-3 font-bold">{r.trackId}</td>
                        <td className="py-2.5 pr-3">{r.mode.replace(/_/g, ' ')}</td>
                        <td className="tnum py-2.5 pr-3 font-bold">
                          {r.scoredPct.toFixed(1)}% ({r.scoredCorrect}/{r.scoredQuestions})
                        </td>
                        <td className="py-2.5 pr-3">
                          {r.certificateEligible ? (r.passed ? 'Passed' : 'Not Passed') : 'Practice'}
                        </td>
                        <td className="py-2.5 pr-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            {isShared && (
                              <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                                {lang === 'id' ? 'Sudah dikirim' : 'Shared'}
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                setShareTarget({
                                  submissionId: r.resultId,
                                  trackId: r.trackId,
                                  trackTitle: r.trackTitleSnapshot?.[lang] || r.trackId,
                                  level: r.level ?? 1,
                                  mode: r.mode,
                                  score: r.scoredCorrect,
                                  totalQuestions: r.scoredQuestions,
                                  completedAt: r.completedAt,
                                })
                              }
                              className="inline-flex items-center gap-1 rounded border border-slate-300 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-emerald-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                              <Share2 className="h-3 w-3 text-emerald-700 dark:text-emerald-400" />
                              {lang === 'id' ? 'Bagikan' : 'Share'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          {results.length > attemptPageSize && (
            <div className="mt-3">
              <PaginationControls
                totalItems={results.length}
                page={attemptPage}
                pageSize={attemptPageSize}
                pageSizeOptions={[10, 15, 30, 50]}
                onPageChange={setAttemptPage}
                onPageSizeChange={(sz) => {
                  setAttemptPageSize(sz);
                  setAttemptPage(1);
                }}
                lang={lang}
                itemLabel={{ en: 'attempts', id: 'sesi' }}
              />
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-base font-bold">Local Activity Audit Log</h2>
          <ul className="divide-y divide-slate-100 text-xs dark:divide-slate-800">
            {events.slice((eventPage - 1) * eventPageSize, eventPage * eventPageSize).map((ev) => (
              <li key={ev.eventId} className="flex items-center justify-between py-2">
                <div>
                  <span className="font-semibold">{ev.title}</span>
                  <span className="ml-2 text-slate-500">{ev.detail}</span>
                </div>
                <span className="text-slate-400">{ev.timestamp.slice(0, 10)}</span>
              </li>
            ))}
          </ul>
          {events.length > eventPageSize && (
            <div className="mt-3">
              <PaginationControls
                totalItems={events.length}
                page={eventPage}
                pageSize={eventPageSize}
                pageSizeOptions={[15, 30, 60]}
                onPageChange={setEventPage}
                onPageSizeChange={(sz) => {
                  setEventPageSize(sz);
                  setEventPage(1);
                }}
                lang={lang}
                itemLabel={{ en: 'events', id: 'aktivitas' }}
              />
            </div>
          )}
        </section>

        {shareTarget && (
          <ShareScoreModal
            open={Boolean(shareTarget)}
            onClose={() => setShareTarget(null)}
            entry={shareTarget}
            onShared={(id) => setSharedIds(new Set([...sharedIds, id]))}
          />
        )}
      </div>
    );
  }

  const totalAttempts = results.length;
  const avgScore =
    totalAttempts > 0 ? results.reduce((s, r) => s + r.scoredPct, 0) / totalAttempts : 0;
  const firstAttemptOk = exposures.filter((e) => e.firstAttemptCorrect).length;
  const firstAttemptPct = exposures.length > 0 ? (firstAttemptOk / exposures.length) * 100 : 0;
  const misconceptionItems = exposures.filter((e) => e.incorrectConfidentCount > 0);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <BarChart3 className="h-6 w-6 text-emerald-700 dark:text-emerald-400" />
          {lang === 'id' ? 'Analitik Performa & Kecerdasan Belajar' : 'Performance Analytics & Learning Intelligence'}
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          {lang === 'id'
            ? 'Algoritma lokal transparan tanpa AI berbayar: akurasi percobaan pertama, kalibrasi keyakinan 2×2, dan pengulangan SM-2.'
            : 'Transparent rule-based local analytics: first-attempt accuracy, 2×2 confidence calibration, and SM-2 spaced repetition.'}
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
            <div className="text-xs text-slate-500">Average Exam Score</div>
            <div className="tnum text-2xl font-bold text-emerald-700 dark:text-emerald-400">{avgScore.toFixed(1)}%</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
            <div className="text-xs text-slate-500">First-Attempt Accuracy</div>
            <div className="tnum text-2xl font-bold text-emerald-700 dark:text-emerald-400">{firstAttemptPct.toFixed(1)}%</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
            <div className="text-xs text-slate-500">Unique Questions Seen</div>
            <div className="tnum text-2xl font-bold">{exposures.length}</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
            <div className="text-xs text-slate-500">SM-2 Reviews Due</div>
            <div className="tnum text-2xl font-bold text-amber-600">{dueSpacedItems.length}</div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Confidence Calibration 2x2 Matrix */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-base font-bold">2×2 Confidence Calibration Matrix</h2>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950/40">
              <div className="font-bold text-emerald-900 dark:text-emerald-200">1. Correct & Confident</div>
              <div className="tnum mt-1 text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                {calibration.correctConfident}
              </div>
              <div className="text-[11px] text-emerald-800 dark:text-emerald-300">Verified conceptual mastery</div>
            </div>
            <div className="rounded-xl bg-sky-50 p-4 dark:bg-sky-950/40">
              <div className="font-bold text-sky-900 dark:text-sky-200">2. Correct but Uncertain</div>
              <div className="tnum mt-1 text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                {calibration.correctUncertain}
              </div>
              <div className="text-[11px] text-sky-800 dark:text-sky-300">Fragile recall; schedule reinforcement</div>
            </div>
            <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950/40">
              <div className="font-bold text-amber-900 dark:text-amber-200">3. Incorrect & Uncertain</div>
              <div className="tnum mt-1 text-2xl font-bold text-amber-700 dark:text-amber-400">
                {calibration.incorrectUncertain}
              </div>
              <div className="text-[11px] text-amber-800 dark:text-amber-300">Recognized knowledge gap</div>
            </div>
            <div className="rounded-xl border border-red-300 bg-red-50 p-4 dark:border-red-800 dark:bg-red-950/40">
              <div className="flex items-center gap-1 font-bold text-red-900 dark:text-red-200">
                <AlertTriangle className="h-3.5 w-3.5" />
                4. Incorrect & High Confidence
              </div>
              <div className="tnum mt-1 text-2xl font-bold text-red-700 dark:text-red-400">
                {misconceptionItems.length}
              </div>
              <div className="text-[11px] text-red-800 dark:text-red-300">
                Highest remediation priority (misconceptions)
              </div>
            </div>
          </div>
        </section>

        {/* Score Trend SVG & Spaced Repetition Action */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="mb-3 text-base font-bold">Historical Score Trend</h2>
            {results.length === 0 ? (
              <p className="text-xs text-slate-500">Complete assessments to plot accuracy progression.</p>
            ) : (
              <div className="flex h-36 items-end gap-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                {results
                  .slice(0, 12)
                  .reverse()
                  .map((r) => (
                    <div key={r.resultId} className="flex flex-1 flex-col items-center gap-1">
                      <span className="tnum text-[10px] font-bold">{Math.round(r.scoredPct)}%</span>
                      <div
                        className={`w-full rounded-t-md ${r.scoredPct >= 75 ? 'bg-emerald-600' : 'bg-teal-600'}`}
                        style={{ height: `${Math.max(8, r.scoredPct)}%` }}
                      />
                      <span className="truncate text-[9px] text-slate-500">{r.trackId}</span>
                    </div>
                  ))}
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-800">
            <div>
              <div className="font-bold">Targeted Remediation</div>
              <div className="text-slate-500">
                Retake incorrect & misconception items immediately
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/exam-simulator?mode=retake_incorrect')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 font-semibold text-white hover:bg-emerald-800"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Train Now
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
