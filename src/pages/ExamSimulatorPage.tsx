import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Play,
  Pause,
  Flag,
  Calculator as CalcIcon,
  Award,
  Clock,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Printer,
  AlertTriangle,
  Download,
  EyeOff,
  Share2,
  Star,
  ShieldCheck,
  ShieldAlert,
} from 'lucide-react';
import { db } from '../database/db';
import { MASTER_CATALOG_MAP } from '../data/masterCatalog';
import {
  COMPETENCY_LEVEL_RULES,
  evaluateQuestionResponse,
  largestRemainderAllocate,
  persistExamCompletion,
  scoreExamSession,
  selectQuestionsForSession,
} from '../features/exam-engine/engine';
import { downloadAndInstallPackage, fetchAvailablePackageIndex } from '../services/packageManager';
import {
  evaluateLevelPoolEligibility,
  evaluateOfficialBlueprintCompliance,
  validateCertificateEligibilityAtSubmission,
} from '../services/certificateEligibilityService';
import { buildPostExamRecommendations } from '../services/recommendationService';
import { QuestionLearningPanel } from '../components/QuestionLearningPanel';
import { ReportQuestionButton } from '../components/ReportQuestionButton';
import { ShareScoreModal } from '../components/ShareScoreModal';
import { TrackRatingBadge } from '../components/TrackRatingBadge';
import { TrackReviewModal, type TrackReviewTarget } from '../components/TrackReviewModal';
import { fetchCommunityHubData, type TrackRatingSummary } from '../utils/communityScoreboard';
import { TrackMaturityBadge } from '../components/TrackMaturityBadge';
import { evaluateArithmeticExpression } from '../security/safeArithmetic';
import { generateUuid } from '../security/crypto';
import {
  buildExamWatermarkText,
  createEmptyIntegrityTelemetry,
  getIntegrityWarningMessage,
  incrementIntegrityTelemetry,
  summarizeIntegrityStatus,
  useExamIntegrityGuard,
  type IntegrityEventType,
} from '../security/examIntegrity';
import { useAppStore } from '../stores/appStore';
import { getT } from '../i18n/translations';
import type {
  CertificateRecord,
  CompetencyLevel,
  ConfidenceRating,
  ExamMode,
  ExamResultRecord,
  ExamSessionRecord,
  QuestionExposureRecord,
  QuestionItem,
} from '../types/domain';

type Stage = 'setup' | 'active' | 'results';
type ReviewFilter = 'all' | 'incorrect' | 'misconceptions' | 'flagged' | 'unanswered';

export const ExamSimulatorPage: React.FC = () => {
  const { profile, settings, installedPackIds, refreshInstalledPackages } = useAppStore();
  const lang = settings.language;
  const t = getT(lang);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [stage, setStage] = useState<Stage>('setup');
  const [trackId, setTrackId] = useState<string>(searchParams.get('track') || installedPackIds[0] || 'PMP');
  const [mode, setMode] = useState<ExamMode>(
    (searchParams.get('mode') as ExamMode) ||
      (searchParams.get('specific') ? 'custom_exam' : 'quick_practice')
  );
  const [level, setLevel] = useState<CompetencyLevel>(1);
  const [specificQuestionIds, setSpecificQuestionIds] = useState<string[]>(() =>
    (searchParams.get('specific') || '').split(',').map((s) => s.trim()).filter(Boolean)
  );
  const [timed, setTimed] = useState(true);
  const [questionCount, setQuestionCount] = useState(25);
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [domainFilter, setDomainFilter] = useState('ALL');
  const [includePretest, setIncludePretest] = useState(false);

  const [bank, setBank] = useState<QuestionItem[]>([]);
  const [exposures, setExposures] = useState<Map<string, QuestionExposureRecord>>(new Map());
  const [savedSession, setSavedSession] = useState<ExamSessionRecord | null>(null);
  const [activeSession, setActiveSession] = useState<ExamSessionRecord | null>(null);
  const [questionMap, setQuestionMap] = useState<Map<string, QuestionItem>>(new Map());
  const [result, setResult] = useState<ExamResultRecord | null>(null);
  const [issuedCert, setIssuedCert] = useState<CertificateRecord | null>(null);
  const [certBlockReasons, setCertBlockReasons] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [installing, setInstalling] = useState(false);

  // Active controls
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcInput, setCalcInput] = useState('');
  const [calcOutput, setCalcOutput] = useState('');
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [reviewTarget, setReviewTarget] = useState<TrackReviewTarget | null>(null);
  const [ratingSummaries, setRatingSummaries] = useState<Record<string, TrackRatingSummary>>({});
  const [integrityBanner, setIntegrityBanner] = useState<string | null>(null);

  useEffect(() => {
    void fetchCommunityHubData(undefined, false).then((hub) => {
      if (hub.configured) setRatingSummaries(hub.ratingSummaries);
    });
  }, []);

  const lastTickRef = useRef<number>(Date.now());
  const submittingRef = useRef<boolean>(false);

  // Load installed track bank + exposures + check active saved session
  const loadTrackData = async (tid: string) => {
    const [qs, expRows, activeList] = await Promise.all([
      db.questionBank.where('trackId').equals(tid).toArray(),
      db.questionExposure.where('trackId').equals(tid).toArray(),
      db.examSessions.where('status').equals('active').toArray(),
    ]);
    setBank(qs);
    setExposures(new Map(expRows.map((e) => [e.questionId, e])));
    const resumeId = searchParams.get('resume');
    const matching =
      (resumeId ? activeList.find((s) => s.sessionId === resumeId) : activeList.find((s) => s.trackId === tid)) ??
      activeList[0] ??
      null;
    setSavedSession(matching);

    // Sync default question count & duration cleanly to available count
    if (mode === 'level_assessment') {
      const rule = COMPETENCY_LEVEL_RULES[level];
      setQuestionCount(rule.recommendedQuestions);
      setDurationMinutes(rule.recommendedMinutes);
    } else if (qs.length > 0 && questionCount > qs.length) {
      setQuestionCount(Math.min(25, qs.length));
    }
  };

  useEffect(() => {
    const paramTrack = searchParams.get('track');
    const paramMode = searchParams.get('mode') as ExamMode | null;
    const paramSpecific = searchParams.get('specific');
    if (paramTrack && paramTrack !== trackId) setTrackId(paramTrack);
    if (paramMode && paramMode !== mode) setMode(paramMode);
    if (paramSpecific) {
      setSpecificQuestionIds(
        paramSpecific.split(',').map((s) => s.trim()).filter(Boolean)
      );
    }
  }, [searchParams]);

  useEffect(() => {
    void loadTrackData(trackId);
  }, [trackId, installedPackIds.length]);

  useEffect(() => {
    if (mode === 'level_assessment') {
      const rule = COMPETENCY_LEVEL_RULES[level];
      setQuestionCount(rule.recommendedQuestions);
      setDurationMinutes(rule.recommendedMinutes);
      setTimed(true);
    } else if (mode === 'official_simulation') {
      const bp = MASTER_CATALOG_MAP.get(trackId)?.blueprint;
      if (bp) {
        setQuestionCount(Math.min(bank.length || bp.officialQuestionCount, bp.officialQuestionCount));
        setDurationMinutes(bp.officialDurationMinutes);
        setTimed(true);
      }
    } else if (mode === 'full_bank') {
      setQuestionCount(Math.max(1, bank.length));
    } else if (mode === 'study_mode') {
      setTimed(false);
    }
  }, [mode, level, trackId, bank.length]);

  // Drift-proof active timer & per-question clock
  useEffect(() => {
    if (stage !== 'active' || !activeSession || activeSession.paused) return;
    lastTickRef.current = Date.now();
    const id = window.setInterval(() => {
      const now = Date.now();
      const delta = Math.max(0, Math.min(3000, now - lastTickRef.current));
      lastTickRef.current = now;

      setActiveSession((prev) => {
        if (!prev || prev.paused || prev.status !== 'active') return prev;
        const qid = prev.questionIds[prev.currentIndex];
        const nextTimes = { ...prev.questionTimesMs };
        if (qid) nextTimes[qid] = (nextTimes[qid] ?? 0) + delta;

        const nextRemaining = prev.timed ? Math.max(0, prev.remainingMs - delta) : prev.remainingMs;
        const updated: ExamSessionRecord = {
          ...prev,
          remainingMs: nextRemaining,
          questionTimesMs: nextTimes,
          updatedAt: new Date().toISOString(),
        };
        void db.examSessions.put(updated);
        if (prev.timed && nextRemaining <= 0 && !submittingRef.current) {
          void finalizeExam(updated, true);
        }
        return updated;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [stage, activeSession?.sessionId, activeSession?.paused]);

  const track = MASTER_CATALOG_MAP.get(trackId);
  const officialCompliance = useMemo(
    () => evaluateOfficialBlueprintCompliance(trackId, bank),
    [trackId, bank]
  );
  const levelEligibilityMap = useMemo(() => {
    const rec: Partial<Record<CompetencyLevel, ReturnType<typeof evaluateLevelPoolEligibility>>> = {};
    ([1, 2, 3, 4, 5] as CompetencyLevel[]).forEach((lvl) => {
      rec[lvl] = evaluateLevelPoolEligibility(trackId, lvl, bank);
    });
    return rec as Record<CompetencyLevel, ReturnType<typeof evaluateLevelPoolEligibility>>;
  }, [trackId, bank]);

  const filteredCandidateCount = useMemo(() => {
    if (specificQuestionIds.length > 0) {
      return bank.filter((q) => specificQuestionIds.includes(q.id)).length;
    }
    let list = domainFilter === 'ALL' ? bank : bank.filter((q) => q.domainKey === domainFilter);
    if (mode === 'level_assessment') {
      list = list.filter((q) => q.level === level);
    }
    if (mode === 'retake_incorrect') list = list.filter((q) => exposures.get(q.id)?.lastAttemptCorrect === false);
    if (mode === 'unseen_only') list = list.filter((q) => !exposures.has(q.id));
    if (mode === 'formula_practice') list = list.filter((q) => q.isMath || Boolean(q.formula));
    return list.length;
  }, [bank, domainFilter, mode, level, exposures, specificQuestionIds]);

  const domainPreview = useMemo(() => {
    if (!track) return [];
    const targetCount = Math.min(questionCount, Math.max(1, filteredCandidateCount));
    const weights = track.blueprint.domains.map((d) => (d.officialWeightPublished ? d.weightPct : d.weightPct || 1));
    const quotas = largestRemainderAllocate(targetCount, weights);
    return track.blueprint.domains.map((d, idx) => ({
      domain: d.label[lang],
      pct: d.weightPct,
      allocated: quotas[idx] ?? 0,
    }));
  }, [track, questionCount, filteredCandidateCount, lang]);

  const handleInstallPilotNow = async () => {
    setInstalling(true);
    setError('');
    try {
      const idx = await fetchAvailablePackageIndex();
      const target = idx.packages.find((p) => p.trackId === trackId);
      if (!target) throw new Error(`No downloadable package available yet for ${trackId}`);
      await downloadAndInstallPackage(target);
      await refreshInstalledPackages();
      await loadTrackData(trackId);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setInstalling(false);
    }
  };

  const handleStartExam = async (overrideIds?: string[], overrideMode?: ExamMode) => {
    setError('');
    try {
      const targetMode = overrideMode ?? mode;
      const useIds = overrideIds ?? (specificQuestionIds.length > 0 ? specificQuestionIds : undefined);
      const finalCount = useIds
        ? useIds.length
        : targetMode === 'full_bank'
          ? filteredCandidateCount
          : questionCount;
      if (finalCount <= 0) throw new Error('No matching questions available for this filter.');
      const seed = Math.floor(Date.now() % 1_000_000_000);
      const { picked, pretestMap, optionOrderMap } = selectQuestionsForSession(
        bank,
        {
          trackId,
          packageVersion: track?.packageVersion ?? '1.0.0',
          mode: targetMode,
          timed: overrideMode === 'study_mode' ? false : timed,
          isStudyMode: targetMode === 'study_mode',
          questionCount: finalCount,
          durationMinutes,
          level: targetMode === 'level_assessment' ? level : undefined,
          domainFilter,
          includePretest,
          specificQuestionIds: useIds,
          seed,
        },
        exposures
      );

      const nowIso = new Date().toISOString();
      const lvlCheck = targetMode === 'level_assessment' ? levelEligibilityMap[level] : undefined;
      const session: ExamSessionRecord = {
        sessionId: `EXM-${generateUuid()}`,
        trackId,
        trackName: track?.name ?? { en: trackId, id: trackId },
        packageVersion: track?.packageVersion ?? '1.0.0',
        mode: targetMode,
        timed: overrideMode === 'study_mode' ? false : timed,
        level: targetMode === 'level_assessment' ? level : undefined,
        certificateEligible: Boolean(
          targetMode === 'level_assessment' &&
            domainFilter === 'ALL' &&
            timed &&
            lvlCheck?.compliant &&
            !useIds
        ),
        isStudyMode: targetMode === 'study_mode',
        includePretest,
        domainFilter,
        questionIds: picked.map((q) => q.id),
        optionOrderMap,
        pretestMap,
        answers: {},
        confidence: {},
        flags: {},
        strikes: {},
        questionTimesMs: {},
        currentIndex: 0,
        totalMs: (overrideMode === 'study_mode' ? false : timed) ? durationMinutes * 60_000 : 0,
        remainingMs: (overrideMode === 'study_mode' ? false : timed) ? durationMinutes * 60_000 : 0,
        startedAt: nowIso,
        updatedAt: nowIso,
        paused: false,
        status: 'active',
        integrityTelemetry: createEmptyIntegrityTelemetry(),
      };

      await db.examSessions.put(session);
      setQuestionMap(new Map(picked.map((q) => [q.id, q])));
      setActiveSession(session);
      setSavedSession(session);
      setSpecificQuestionIds([]);
      submittingRef.current = false;
      setStage('active');
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };

  const handleResumeSession = async (session: ExamSessionRecord) => {
    const qs = await db.questionBank.where('id').anyOf(session.questionIds).toArray();
    if (qs.length < session.questionIds.length) {
      setError('Some questions from this saved session were removed cleanly; start a fresh session.');
      return;
    }
    setQuestionMap(new Map(qs.map((q) => [q.id, q])));
    setActiveSession({ ...session, paused: false });
    submittingRef.current = false;
    setStage('active');
  };

  const handleDiscardSaved = async () => {
    if (!savedSession) return;
    await db.examSessions.update(savedSession.sessionId, { status: 'abandoned', updatedAt: new Date().toISOString() });
    setSavedSession(null);
  };

  const updateSession = (updater: (prev: ExamSessionRecord) => ExamSessionRecord) => {
    setActiveSession((prev) => {
      if (!prev) return prev;
      const next = { ...updater(prev), updatedAt: new Date().toISOString() };
      void db.examSessions.put(next);
      return next;
    });
  };

  const finalizeExam = async (sessionSnap: ExamSessionRecord, timedOut = false) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setConfirmSubmitOpen(false);
    const recipient = profile?.displayName || 'Learner';
    const scored = scoreExamSession(sessionSnap, questionMap, recipient, timedOut);
    const exactPct =
      scored.scoredQuestions > 0 ? (scored.scoredCorrect / scored.scoredQuestions) * 100 : 0;
    const gate = validateCertificateEligibilityAtSubmission({
      session: sessionSnap,
      result: scored,
      questionMap,
      profile,
      exactUnroundedPct: exactPct,
    });
    const cert = await persistExamCompletion(sessionSnap, scored, questionMap);
    setCertBlockReasons(cert ? [] : gate.reasons);
    setResult(scored);
    setIssuedCert(cert);
    setSavedSession(null);
    setStage('results');
  };

  // Current active question
  const currentQ = activeSession ? questionMap.get(activeSession.questionIds[activeSession.currentIndex]!) : undefined;

  const handleIntegrityViolation = useCallback(
    (eventType: IntegrityEventType) => {
      setIntegrityBanner(getIntegrityWarningMessage(eventType, lang));
      setActiveSession((prev) => {
        if (!prev) return prev;
        const next: ExamSessionRecord = {
          ...prev,
          integrityTelemetry: incrementIntegrityTelemetry(prev.integrityTelemetry, eventType),
          updatedAt: new Date().toISOString(),
        };
        void db.examSessions.put(next);
        return next;
      });
    },
    [lang]
  );

  useExamIntegrityGuard({
    active: stage === 'active' && Boolean(activeSession) && !activeSession?.paused,
    onViolation: handleIntegrityViolation,
  });

  // Keyboard shortcuts during active exam
  useEffect(() => {
    if (stage !== 'active' || !activeSession || activeSession.paused || !currentQ) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      const order = activeSession.optionOrderMap[currentQ.id] ?? currentQ.options.map((o) => o.id);
      const keyMap: Record<string, number> = { a: 0, '1': 0, b: 1, '2': 1, c: 2, '3': 2, d: 3, '4': 3 };
      const k = e.key.toLowerCase();
      if (k in keyMap && order[keyMap[k]!]) {
        const oid = order[keyMap[k]!]!;
        updateSession((prev) => ({
          ...prev,
          answers: { ...prev.answers, [currentQ.id]: [oid] },
        }));
      } else if (k === 'n' || e.key === 'ArrowRight') {
        updateSession((prev) => ({
          ...prev,
          currentIndex: Math.min(prev.questionIds.length - 1, prev.currentIndex + 1),
        }));
      } else if (k === 'p' || e.key === 'ArrowLeft') {
        updateSession((prev) => ({
          ...prev,
          currentIndex: Math.max(0, prev.currentIndex - 1),
        }));
      } else if (k === 'f') {
        updateSession((prev) => ({
          ...prev,
          flags: { ...prev.flags, [currentQ.id]: !prev.flags[currentQ.id] },
        }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stage, activeSession?.paused, currentQ?.id]);

  // =================== STAGE: SETUP ===================
  if (stage === 'setup') {
    const allTrackChoices = Array.from(new Set([...installedPackIds, ...Array.from(MASTER_CATALOG_MAP.keys())]));

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t.exam.setupTitle}</h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {lang === 'id'
              ? 'Semua sesi disimpan otomatis di IndexedDB tiap detik dan terlindung dari duplikasi soal.'
              : 'All sessions auto-save to IndexedDB and strictly prevent duplicate item padding.'}
          </p>

          {savedSession && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950/40">
              <div className="text-xs">
                <div className="font-bold text-amber-950 dark:text-amber-100">
                  {t.exam.resumeSession}: {savedSession.trackId} ({savedSession.mode.replace(/_/g, ' ')})
                </div>
                <div className="text-amber-800 dark:text-amber-300">
                  {Object.keys(savedSession.answers).length}/{savedSession.questionIds.length} answered · Updated{' '}
                  {savedSession.updatedAt.slice(11, 19)}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => void handleResumeSession(savedSession)}
                  className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-800"
                >
                  {t.exam.resume}
                </button>
                <button
                  type="button"
                  onClick={() => void handleDiscardSaved()}
                  className="rounded-lg border border-amber-400 px-3 py-1.5 text-xs font-semibold text-amber-900 dark:text-amber-200"
                >
                  {t.exam.discardSession}
                </button>
              </div>
            </div>
          )}

          {error && (
            <div role="alert" className="mt-4 rounded-xl border border-red-300 bg-red-50 p-3 text-xs font-semibold text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200">
              {error}
            </div>
          )}

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {/* Left config column */}
            <div className="space-y-4 lg:col-span-2">
              <div>
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="exam-track-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Track / Package
                  </label>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <TrackRatingBadge
                      trackId={trackId}
                      summary={ratingSummaries[trackId]}
                      lang={lang}
                      onClick={() =>
                        setReviewTarget({
                          trackId,
                          trackTitle: MASTER_CATALOG_MAP.get(trackId)?.name[lang] ?? trackId,
                        })
                      }
                    />
                    <TrackMaturityBadge trackId={trackId} lang={lang} />
                  </div>
                </div>
                <select
                  id="exam-track-select"
                  value={trackId}
                  onChange={(e) => {
                    setTrackId(e.target.value);
                    setDomainFilter('ALL');
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold dark:border-slate-700 dark:bg-slate-950"
                >
                  {allTrackChoices.map((tid) => (
                    <option key={tid} value={tid}>
                      {tid} — {MASTER_CATALOG_MAP.get(tid)?.name[lang] ?? tid}{' '}
                      {installedPackIds.includes(tid) ? '(Installed)' : '(Not Installed)'}
                    </option>
                  ))}
                </select>
              </div>

              {bank.length === 0 ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-emerald-950/40">
                  <h2 className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                    {trackId} Package Not Yet Installed Offline
                  </h2>
                  <p className="mt-1 text-xs text-emerald-800 dark:text-emerald-300">
                    Install the compressed `.json.gz` package into IndexedDB (~50 KB) to launch assessments offline.
                  </p>
                  <button
                    type="button"
                    disabled={installing}
                    onClick={() => void handleInstallPilotNow()}
                    className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
                  >
                    <Download className="h-4 w-4" />
                    {installing ? 'Installing...' : `Download & Install ${trackId} Now`}
                  </button>
                </div>
              ) : (
                <>
                  {/* Mode pills */}
                  <div>
                    <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Assessment Mode
                    </span>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {(
                        [
                          ['level_assessment', t.exam.levelMode],
                          ['official_simulation', t.exam.officialSimMode],
                          ['study_mode', t.exam.studyMode],
                          ['quick_practice', 'Quick Practice'],
                          ['custom_exam', 'Custom Exam'],
                          ['weak_domain_training', 'Weak Domain Training'],
                          ['retake_incorrect', 'Retake Incorrect'],
                          ['unseen_only', 'Unseen Only'],
                          ['full_bank', `Full Bank (${bank.length})`],
                        ] as Array<[ExamMode, string]>
                      ).map(([mKey, mLabel]) => (
                        <button
                          key={mKey}
                          type="button"
                          onClick={() => setMode(mKey)}
                          className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                            mode === mKey
                              ? 'border-emerald-700 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/70 dark:text-emerald-100'
                              : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800'
                          }`}
                        >
                          {mLabel}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Level Assessment Picker (L1..L5) */}
                  {mode === 'level_assessment' && (
                    <div className="space-y-2 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-800 uppercase dark:text-slate-200">
                          Competency Level Tiers (Exclusive Cognitive Pools)
                        </span>
                        <span className="text-[11px] text-slate-500">Total installed pack: {bank.length} Qs</span>
                      </div>
                      <div className="grid gap-2 sm:grid-cols-5">
                        {([1, 2, 3, 4, 5] as CompetencyLevel[]).map((lvl) => {
                          const rule = COMPETENCY_LEVEL_RULES[lvl];
                          const elig = levelEligibilityMap[lvl];
                          const disabled = !elig.compliant;
                          return (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => setLevel(lvl)}
                              className={`rounded-xl border p-2.5 text-left text-xs transition ${
                                level === lvl
                                  ? 'border-emerald-700 bg-emerald-700 text-white'
                                  : disabled
                                    ? 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                                    : 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-700'
                              }`}
                            >
                              <div className="font-bold">Level {lvl}</div>
                              <div className="text-[11px]">{rule.recommendedQuestions} Qs · ≥{rule.passingThresholdPct}%</div>
                              <div className="mt-0.5 text-[10px] opacity-85">
                                {elig.authoredInTierTotal}/{rule.recommendedQuestions} authored · {elig.reviewedAndEligibleInTierTotal} reviewed
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      {!levelEligibilityMap[level].compliant && (
                        <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-[11px] text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                          <div className="font-bold">
                            Level {level} Certificate Assessment Locked (Strict Eligibility Gate)
                          </div>
                          <ul className="mt-1 list-disc pl-4">
                            {levelEligibilityMap[level].blockers.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => {
                              setMode('custom_exam');
                              setQuestionCount(Math.min(25, bank.length));
                            }}
                            className="mt-2 rounded-lg bg-amber-700 px-3 py-1 font-semibold text-white hover:bg-amber-800"
                          >
                            Switch to Preview Practice Mode (Uncertified)
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {mode === 'official_simulation' && !officialCompliance.compliant && (
                    <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                      <div className="font-bold">
                        Official Blueprint Simulation Unavailable (Domain Quotas Unmet Without Redistribution)
                      </div>
                      <ul className="mt-1 list-disc pl-4 text-[11px]">
                        {officialCompliance.blockers.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('custom_exam');
                          setQuestionCount(Math.min(30, bank.length));
                        }}
                        className="mt-2 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        Practice Proportionally in Custom Preview ({Math.min(30, bank.length)} Qs)
                      </button>
                    </div>
                  )}

                  {/* Count / Duration / Filter controls */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {t.exam.questionCount} (max {filteredCandidateCount})
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={Math.max(1, filteredCandidateCount)}
                        disabled={mode === 'level_assessment' || mode === 'full_bank'}
                        value={questionCount}
                        onChange={(e) => setQuestionCount(Math.max(1, Math.min(filteredCandidateCount, Number(e.target.value))))}
                        className="tnum w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {t.exam.durationMinutes}
                      </label>
                      <input
                        type="number"
                        min={5}
                        max={360}
                        disabled={!timed}
                        value={durationMinutes}
                        onChange={(e) => setDurationMinutes(Math.max(1, Number(e.target.value)))}
                        className="tnum w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        {t.exam.domainFilter}
                      </label>
                      <select
                        value={domainFilter}
                        onChange={(e) => setDomainFilter(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                      >
                        <option value="ALL">{t.exam.allDomains}</option>
                        {track?.blueprint.domains.map((d) => (
                          <option key={d.key} value={d.key}>
                            {d.label[lang]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <label className="inline-flex items-center gap-2 font-medium">
                      <input
                        type="checkbox"
                        checked={timed}
                        onChange={(e) => setTimed(e.target.checked)}
                        className="h-4 w-4 rounded"
                      />
                      {t.exam.timed}
                    </label>
                    {track && track.blueprint.pretestQuestionCount > 0 && (
                      <label className="inline-flex items-center gap-2 font-medium">
                        <input
                          type="checkbox"
                          checked={includePretest}
                          onChange={(e) => setIncludePretest(e.target.checked)}
                          className="h-4 w-4 rounded"
                        />
                        {t.exam.includePretest}
                      </label>
                    )}
                  </div>

                  {bank.some((q) => q.reviewStatus !== 'INDEPENDENTLY_REVIEWED') && (
                    <div
                      data-testid="pre-exam-preview-notice"
                      className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                    >
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        <div>
                          <div className="font-bold">
                            {lang === 'id'
                              ? 'Practice Preview — Tinjauan SME Independen Tertunda (Sertifikat Terkunci)'
                              : 'Practice Preview — Independent SME Review Pending (Certificate Locked)'}
                          </div>
                          <p className="mt-1 text-[11px] leading-relaxed">
                            {lang === 'id'
                              ? `Track ${trackId} saat ini berstatus Practice Preview (${bank.filter((q) => q.reviewStatus === 'INDEPENDENTLY_REVIEWED').length}/${bank.length} soal ditinjau SME independen). Latihan dan simulasi belajar berjalan penuh secara offline, namun penerbitan sertifikat tetap terkunci sampai tinjauan SME independen selesai.`
                              : `${trackId} is currently in Practice Preview (${bank.filter((q) => q.reviewStatus === 'INDEPENDENTLY_REVIEWED').length}/${bank.length} items independently SME-reviewed). Offline study and practice run normally, while certificate issuance remains strictly locked until independent SME review is complete.`}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={
                      filteredCandidateCount === 0 ||
                      (specificQuestionIds.length === 0 && questionCount > filteredCandidateCount) ||
                      (mode === 'official_simulation' && !officialCompliance.compliant) ||
                      (mode === 'level_assessment' && !levelEligibilityMap[level].compliant)
                    }
                    onClick={() => void handleStartExam()}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800 disabled:opacity-50"
                  >
                    <Play className="h-4 w-4" />
                    {t.exam.startExam} ({specificQuestionIds.length > 0 ? specificQuestionIds.length : mode === 'full_bank' ? filteredCandidateCount : questionCount} Qs)
                  </button>
                </>
              )}
            </div>

            {/* Right Hamilton Preview panel */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
              <h3 className="text-xs font-bold text-slate-700 uppercase dark:text-slate-300">
                Blueprint & Allocation Preview
              </h3>
              <p className="mt-1 text-[11px] text-slate-500">
                Hamilton Largest Remainder domain quota across {track?.blueprint.blueprintVersion}:
              </p>
              <ul className="mt-3 space-y-2 text-xs">
                {domainPreview.map((dp) => (
                  <li key={dp.domain} className="flex items-center justify-between gap-2 border-b border-slate-200 pb-1.5 dark:border-slate-800">
                    <span className="truncate">{dp.domain}</span>
                    <span className="tnum shrink-0 font-bold text-emerald-700 dark:text-emerald-400">
                      ~{dp.allocated} Qs ({dp.pct > 0 ? `${dp.pct}%` : 'equal'})
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] text-slate-500">
                {track?.blueprint.officialPassNote[lang]}
              </p>
            </div>
          </div>
        </div>
        <TrackReviewModal
          open={Boolean(reviewTarget)}
          onClose={() => setReviewTarget(null)}
          target={reviewTarget}
        />
      </div>
    );
  }

  // =================== STAGE: ACTIVE EXAM ===================
  if (stage === 'active' && activeSession && currentQ) {
    const orderedIds = activeSession.optionOrderMap[currentQ.id] ?? currentQ.options.map((o) => o.id);
    const chosenIds = activeSession.answers[currentQ.id] ?? [];
    const currentConfidence = activeSession.confidence[currentQ.id];
    const currentFlag = Boolean(activeSession.flags[currentQ.id]);
    const currentStrikes = activeSession.strikes[currentQ.id] ?? {};
    const showStudyRationale = activeSession.isStudyMode && chosenIds.length > 0;

    const totalSec = Math.floor(activeSession.remainingMs / 1000);
    const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const ss = String(totalSec % 60).padStart(2, '0');

    const answeredCount = activeSession.questionIds.filter((id) => (activeSession.answers[id]?.length ?? 0) > 0).length;
    const elapsedTotalMs = Object.values(activeSession.questionTimesMs).reduce((a, b) => a + b, 0);
    const secPerQ = Math.round(elapsedTotalMs / 1000 / Math.max(1, answeredCount || 1));
    const targetSecPerQ = activeSession.timed
      ? Math.round(activeSession.totalMs / 1000 / activeSession.questionIds.length)
      : 90;

    return (
      <div className="space-y-4">
        {/* Top CBT Exam Header */}
        <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-emerald-900 px-2.5 py-1 text-xs font-bold text-white">
              {activeSession.trackId}
            </span>
            <span className="tnum text-sm font-bold">
              Q {activeSession.currentIndex + 1} / {activeSession.questionIds.length}
            </span>
            <span className="hidden text-xs text-slate-500 sm:inline">
              {t.exam.paceActual}: {secPerQ}s/Q ({t.exam.paceTarget}: {targetSecPerQ}s/Q)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeSession.timed && (
              <span
                className={`tnum inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-sm font-bold ${
                  totalSec < 120
                    ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                    : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
                }`}
              >
                <Clock className="h-4 w-4" />
                {mm}:{ss}
              </span>
            )}

            <button
              type="button"
              onClick={() => updateSession((p) => ({ ...p, paused: !p.paused }))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold dark:border-slate-700"
            >
              {activeSession.paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {activeSession.paused ? t.exam.resume : t.exam.pause}
            </button>

            <button
              type="button"
              onClick={() => setCalcOpen(!calcOpen)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold dark:border-slate-700"
            >
              <CalcIcon className="h-3.5 w-3.5" />
              {t.exam.calculator}
            </button>

            <span
              data-testid="exam-integrity-badge"
              className={`hidden items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold md:inline-flex ${
                summarizeIntegrityStatus(activeSession.integrityTelemetry, lang).clean
                  ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
              }`}
            >
              {summarizeIntegrityStatus(activeSession.integrityTelemetry, lang).clean ? (
                <ShieldCheck className="h-3.5 w-3.5" />
              ) : (
                <ShieldAlert className="h-3.5 w-3.5" />
              )}
              {summarizeIntegrityStatus(activeSession.integrityTelemetry, lang).label}
            </span>

            <button
              type="button"
              data-testid="finish-exam-btn"
              onClick={() => setConfirmSubmitOpen(true)}
              className="rounded-lg border border-amber-500/70 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-900/50"
            >
              {t.exam.submit}
            </button>
          </div>
        </div>

        {/* Built-in Safe Calculator Drawer */}
        {calcOpen && (
          <div className="rounded-2xl border border-slate-300 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2">
              <CalcIcon className="h-4 w-4 text-emerald-600" />
              <input
                type="text"
                value={calcInput}
                onChange={(e) => setCalcInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    try {
                      setCalcOutput(String(evaluateArithmeticExpression(calcInput)));
                    } catch (err) {
                      setCalcOutput(err instanceof Error ? err.message : 'Invalid');
                    }
                  }
                }}
                placeholder="e.g. (180000 / 200000) * 100"
                className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
              />
              <button
                type="button"
                onClick={() => {
                  try {
                    setCalcOutput(String(evaluateArithmeticExpression(calcInput)));
                  } catch (err) {
                    setCalcOutput(err instanceof Error ? err.message : 'Invalid');
                  }
                }}
                className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white"
              >
                = Compute
              </button>
              <span className="tnum font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
                {calcOutput}
              </span>
            </div>
          </div>
        )}

        {/* Integrity Alert Banner */}
        {integrityBanner && (
          <div
            role="alert"
            data-testid="exam-integrity-alert"
            className="flex items-center justify-between gap-3 rounded-xl border border-amber-400 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-950 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-100"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
              {integrityBanner}
            </span>
            <button
              type="button"
              onClick={() => setIntegrityBanner(null)}
              className="rounded-md border border-amber-300 px-2 py-0.5 text-[11px] hover:bg-amber-100 dark:border-amber-700"
            >
              OK
            </button>
          </div>
        )}

        {/* Pause privacy curtain */}
        {activeSession.paused ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white py-20 text-center dark:border-slate-800 dark:bg-slate-900">
            <EyeOff className="mb-3 h-10 w-10 text-slate-400" />
            <h2 className="text-lg font-bold">Assessment Paused</h2>
            <p className="mt-1 text-xs text-slate-500">Question text is hidden while the timer is paused.</p>
            <button
              type="button"
              onClick={() => updateSession((p) => ({ ...p, paused: false }))}
              className="mt-4 rounded-xl bg-emerald-700 px-5 py-2 text-sm font-semibold text-white"
            >
              {t.exam.resume}
            </button>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-4">
            {/* Main Question Panel */}
            <div className="space-y-4 lg:col-span-3">
              <div className="exam-protected-surface relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div
                  aria-hidden="true"
                  data-testid="exam-session-watermark"
                  className="pointer-events-none absolute inset-0 flex select-none flex-wrap items-center justify-around gap-10 overflow-hidden opacity-[0.035] dark:opacity-[0.05]"
                  style={{ transform: 'rotate(-18deg)' }}
                >
                  {Array.from({ length: 6 }).map((_, wIdx) => (
                    <span key={wIdx} className="whitespace-nowrap font-mono text-xs font-bold tracking-widest text-slate-900 dark:text-slate-100">
                      {buildExamWatermarkText(profile?.displayName || 'Learner', activeSession.sessionId, activeSession.startedAt)}
                    </span>
                  ))}
                </div>
                <div className="relative z-10 mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {currentQ.domainKey} · {currentQ.bloomLevel} · {currentQ.id}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateSession((p) => ({
                        ...p,
                        flags: { ...p.flags, [currentQ.id]: !p.flags[currentQ.id] },
                      }))
                    }
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-semibold ${
                      currentFlag
                        ? 'border-amber-500 bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                        : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" />
                    {currentFlag ? t.exam.flagged : t.exam.flag}
                  </button>
                </div>

                {/* Stem */}
                <p
                  className="leading-relaxed font-medium text-slate-900 dark:text-slate-100"
                  style={{ fontSize: 'calc(1rem * var(--q-font-scale, 1))' }}
                >
                  {currentQ.stem[lang]}
                </p>

                {/* Confidence pre-calibration */}
                <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-slate-800/60">
                  <span className="font-semibold text-slate-600 dark:text-slate-300">
                    {t.exam.confidenceLabel}
                  </span>
                  {(['guessing', 'low', 'medium', 'high'] as ConfidenceRating[]).map((cf) => (
                    <button
                      key={cf}
                      type="button"
                      onClick={() =>
                        updateSession((p) => ({
                          ...p,
                          confidence: { ...p.confidence, [currentQ.id]: cf },
                        }))
                      }
                      className={`rounded-md px-2.5 py-1 font-semibold transition ${
                        currentConfidence === cf
                          ? 'bg-emerald-700 text-white'
                          : 'bg-white text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {t.exam.confidenceLevels[cf]}
                    </button>
                  ))}
                </div>

                {/* Options */}
                <div className="mt-4 space-y-2.5">
                  {orderedIds.map((oid, idx) => {
                    const opt = currentQ.options.find((o) => o.id === oid);
                    if (!opt) return null;
                    const letter = String.fromCharCode(65 + idx);
                    const isSelected = chosenIds.includes(oid);
                    const isStruck = Boolean(currentStrikes[oid]);
                    const isKey = currentQ.correctOptionIds.includes(oid);

                    return (
                      <div key={oid} className="flex items-stretch gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (currentQ.questionType === 'multiple_response' && currentQ.correctOptionIds.length > 1) {
                              const next = isSelected
                                ? chosenIds.filter((x) => x !== oid)
                                : [...chosenIds, oid];
                              updateSession((p) => ({
                                ...p,
                                answers: { ...p.answers, [currentQ.id]: next },
                              }));
                            } else {
                              updateSession((p) => ({
                                ...p,
                                answers: { ...p.answers, [currentQ.id]: [oid] },
                              }));
                            }
                          }}
                          className={`flex flex-1 items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${
                            showStudyRationale && isKey
                              ? 'border-emerald-600 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/40'
                              : showStudyRationale && isSelected && !isKey
                                ? 'border-red-500 bg-red-50 dark:border-red-600 dark:bg-red-950/40'
                                : isSelected
                                  ? 'border-emerald-700 bg-emerald-50 ring-1 ring-emerald-700 dark:border-emerald-400 dark:bg-emerald-950/60'
                                  : 'border-slate-200 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-500'
                          }`}
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                              isSelected
                                ? 'bg-emerald-700 text-white'
                                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {letter}
                          </span>
                          <div className="flex-1">
                            <div className={isStruck ? 'text-slate-400 line-through' : 'text-slate-900 dark:text-slate-100'}>
                              {opt.text[lang]}
                            </div>
                            {showStudyRationale && (
                              <div className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                                {opt.distractorRationale[lang]}
                              </div>
                            )}
                          </div>
                        </button>

                        <button
                          type="button"
                          title={t.exam.strike}
                          aria-label={`Strike out option ${letter}`}
                          onClick={() =>
                            updateSession((p) => ({
                              ...p,
                              strikes: {
                                ...p.strikes,
                                [currentQ.id]: { ...p.strikes[currentQ.id], [oid]: !isStruck },
                              },
                            }))
                          }
                          className={`rounded-xl border px-2.5 text-xs font-semibold ${
                            isStruck
                              ? 'border-slate-400 bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-white'
                              : 'border-slate-200 text-slate-400 hover:text-slate-700 dark:border-slate-800'
                          }`}
                        >
                          <span className="line-through">S</span>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Complete Learning Experience Panel in Study Mode */}
                {showStudyRationale && (
                  <QuestionLearningPanel
                    question={currentQ}
                    onPracticeRelated={(ids) => void handleStartExam(ids, 'study_mode')}
                  />
                )}
                {activeSession.mode === 'study_mode' && (
                  <ReportQuestionButton question={currentQ} language={lang} />
                )}

                {/* Prev / Next Footer */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={activeSession.currentIndex === 0}
                    onClick={() => updateSession((p) => ({ ...p, currentIndex: Math.max(0, p.currentIndex - 1) }))}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold disabled:opacity-40 dark:border-slate-700"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    {t.exam.previous}
                  </button>
                  <button
                    type="button"
                    disabled={activeSession.currentIndex >= activeSession.questionIds.length - 1}
                    onClick={() =>
                      updateSession((p) => ({
                        ...p,
                        currentIndex: Math.min(p.questionIds.length - 1, p.currentIndex + 1),
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40"
                  >
                    {t.exam.next}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Question Navigator Grid */}
            <aside className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-xs font-bold text-slate-700 uppercase dark:text-slate-300">
                {t.exam.navigator} ({answeredCount}/{activeSession.questionIds.length})
              </h3>
              <div className="mt-3 grid grid-cols-5 gap-1.5">
                {activeSession.questionIds.map((qid, idx) => {
                  const isCurr = idx === activeSession.currentIndex;
                  const isAns = (activeSession.answers[qid]?.length ?? 0) > 0;
                  const isFlg = Boolean(activeSession.flags[qid]);
                  return (
                    <button
                      key={qid}
                      type="button"
                      onClick={() => updateSession((p) => ({ ...p, currentIndex: idx }))}
                      className={`tnum relative rounded-lg py-1.5 text-xs font-bold transition ${
                        isCurr
                          ? 'bg-emerald-700 text-white ring-2 ring-emerald-400'
                          : isAns
                            ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {idx + 1}
                      {isFlg && (
                        <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-amber-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {/* Submit confirmation modal */}
        {confirmSubmitOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-slate-950/60 p-3 sm:p-4" role="dialog" aria-modal="true">
            <div className="mx-auto flex min-h-full w-full max-w-md flex-col">
              <div className="my-auto w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6 dark:border-slate-700 dark:bg-slate-900">
              <h2 className="text-base font-bold">{t.exam.confirmSubmitTitle}</h2>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                Answered {answeredCount} of {activeSession.questionIds.length} items. Unanswered items score 0.
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold dark:border-slate-700"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="button"
                  onClick={() => void finalizeExam(activeSession, false)}
                  className="rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700 dark:bg-amber-700 dark:hover:bg-amber-600"
                >
                  {t.exam.submit}
                </button>
              </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =================== STAGE: RESULTS ===================
  if (stage === 'results' && result) {
    const reviewItems = Array.from(questionMap.values()).filter((q) => {
      const ev = evaluateQuestionResponse(q, result.answersSnapshot[q.id]);
      const conf = result.confidenceSnapshot[q.id];
      if (reviewFilter === 'incorrect') return !ev.isFullyCorrect;
      if (reviewFilter === 'misconceptions') return !ev.isFullyCorrect && conf === 'high';
      if (reviewFilter === 'flagged') return Boolean(activeSession?.flags[q.id]);
      if (reviewFilter === 'unanswered') return ev.isUnanswered;
      return true;
    });

    const incorrectIds = Array.from(questionMap.values())
      .filter((q) => !evaluateQuestionResponse(q, result.answersSnapshot[q.id]).isFullyCorrect)
      .map((q) => q.id);

    return (
      <div className="space-y-6">
        {/* Certificate Awarded Banner */}
        {issuedCert && (
          <div className="rounded-2xl border-2 border-emerald-500 bg-gradient-to-r from-emerald-900 to-emerald-950 p-6 text-white shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Award className="mt-1 h-8 w-8 text-amber-300" />
                <div>
                  <div className="text-xs font-bold tracking-wider text-emerald-300 uppercase">
                    Level {issuedCert.level} Certificate Issued
                  </div>
                  <h2 className="text-xl font-bold">Congratulations, {issuedCert.recipientName}!</h2>
                  <p className="text-xs text-slate-200">
                    {issuedCert.assessmentTitle[lang]} · Certificate ID:{' '}
                    <span className="font-mono font-bold">{issuedCert.certificateId}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/certificates?cert=${encodeURIComponent(issuedCert.certificateId)}`)}
                className="rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
              >
                Preview Certificate & Social Card →
              </button>
            </div>
          </div>
        )}

        {/* Score Overview */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {result.trackTitleSnapshot[lang]} — Results
              </h1>
              <p className="text-xs text-slate-500">
                Completed {result.completedAt.slice(0, 10)} · {Math.round(result.durationSecondsUsed / 60)}m{' '}
                {result.durationSecondsUsed % 60}s used
                {result.pretestQuestions > 0 && ` · ${result.pretestQuestions} pretest items excluded from scored %`}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 print:hidden">
              {incorrectIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMode('retake_incorrect');
                    setStage('setup');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-700 px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retake Incorrect ({incorrectIds.length})
                </button>
              )}
              <button
                type="button"
                data-testid="open-share-score-modal"
                onClick={() => setShareModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
              >
                <Share2 className="h-3.5 w-3.5" />
                {lang === 'id' ? 'Bagikan Skor ke Publik' : 'Share Score Publicly'}
              </button>
              <button
                type="button"
                data-testid="open-track-review-modal"
                onClick={() =>
                  setReviewTarget({
                    trackId: result.trackId,
                    trackTitle: result.trackTitleSnapshot[lang],
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
              >
                <Star className="h-3.5 w-3.5" />
                {lang === 'id' ? 'Beri Rating & Komentar' : 'Rate & Review'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold dark:border-slate-700"
              >
                <Printer className="h-3.5 w-3.5" />
                Print Report
              </button>
              <button
                type="button"
                onClick={() => setStage('setup')}
                className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white"
              >
                New Session
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <div className="text-xs text-slate-500">Scored Accuracy</div>
              <div className="tnum text-3xl font-bold text-emerald-700 dark:text-emerald-400">
                {result.scoredPct.toFixed(1)}%
              </div>
              <div className="text-xs text-slate-500">
                {result.scoredCorrect}/{result.scoredQuestions} scored
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <div className="text-xs text-slate-500">Raw Total</div>
              <div className="tnum text-2xl font-bold">{result.rawPct.toFixed(1)}%</div>
              <div className="text-xs text-slate-500">
                {result.correctAll}/{result.totalQuestions} all items
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <div className="text-xs text-slate-500">Wrong / Unanswered</div>
              <div className="tnum text-2xl font-bold text-red-600">
                {result.wrongAll} / {result.unansweredAll}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <div className="text-xs text-slate-500">Assessment Rule</div>
              <div className="text-sm font-bold">
                {result.certificateEligible
                  ? result.passed
                    ? `PASSED (≥${result.passingThresholdPct}%)`
                    : `Below ${result.passingThresholdPct}%`
                  : 'Practice Score'}
              </div>
              <div
                data-testid="result-integrity-summary"
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 dark:text-slate-300"
              >
                {summarizeIntegrityStatus(result.integrityTelemetry, lang).clean ? (
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <ShieldAlert className="h-3.5 w-3.5 text-amber-600" />
                )}
                {summarizeIntegrityStatus(result.integrityTelemetry, lang).label}
              </div>
            </div>
          </div>

          {/* Domain Breakdown */}
          <div className="mt-6 space-y-2">
            <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">Domain Performance Breakdown</h2>
            {result.domainResults.map((d) => (
              <div key={d.id} className="space-y-1 text-xs">
                <div className="flex justify-between font-medium">
                  <span>{d.domainLabel[lang]}</span>
                  <span className="tnum font-bold">
                    {d.accuracyPct.toFixed(1)}% ({d.correctItems}/{d.totalItems})
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full ${d.accuracyPct >= 75 ? 'bg-emerald-600' : d.accuracyPct >= 50 ? 'bg-amber-500' : 'bg-red-600'}`}
                    style={{ width: `${Math.min(100, d.accuracyPct)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {!issuedCert && result.mode === 'level_assessment' && certBlockReasons.length > 0 && (
            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              <div className="font-bold">Certificate Not Issued — Eligibility Verification Log</div>
              <ul className="mt-1 list-disc pl-4">
                {certBlockReasons.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Personalized Weak-Domain Study Recommendations (Rule-Based Offline Engine) */}
        {buildPostExamRecommendations(result, questionMap).length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-3 text-base font-bold text-slate-900 dark:text-white">
              {lang === 'id'
                ? 'Rekomendasi Belajar Terarah Berdasarkan Kinerja Anda'
                : 'Personalized Study Recommendations (Evidence-Based Rules)'}
            </h2>
            <div className="space-y-4">
              {buildPostExamRecommendations(result, questionMap).map((rec) => (
                <div
                  key={rec.domainKey}
                  className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-bold text-slate-900 dark:text-white">
                      {rec.domainLabel[lang]} — {rec.accuracyPct.toFixed(1)}% ({rec.incorrectCount} incorrect / {rec.scoredCount} scored)
                    </div>
                    {rec.smallSampleCaution && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
                        Small Sample Caution (&lt;5 Qs)
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{rec.readinessCaveat[lang]}</p>
                  <div className="mt-2 space-y-1 text-slate-700 dark:text-slate-200">
                    {rec.studySequence.map((step, i) => (
                      <div key={i}>{step[lang]}</div>
                    ))}
                  </div>
                  {rec.weakLearningObjectives.length > 0 && (
                    <div className="mt-2 text-[11px] text-slate-500">
                      <strong>LOs to Strengthen:</strong> {rec.weakLearningObjectives.join(' · ')}
                    </div>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDomainFilter(rec.domainKey);
                        setMode('domain_focus');
                        setStage('setup');
                      }}
                      className="rounded-lg bg-emerald-700 px-3 py-1.5 font-semibold text-white"
                    >
                      {rec.reassessmentAction[lang]}
                    </button>
                    {rec.suggestedPracticeQuestionIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() => void handleStartExam(rec.suggestedPracticeQuestionIds, 'study_mode')}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 font-semibold dark:border-slate-700"
                      >
                        Drill Related Items ({rec.suggestedPracticeQuestionIds.length} Qs)
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Detailed Question Review */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold">Item-by-Item Review ({reviewItems.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['all', 'All'],
                  ['incorrect', 'Incorrect'],
                  ['misconceptions', 'High-Confidence Errors'],
                  ['flagged', 'Flagged'],
                  ['unanswered', 'Unanswered'],
                ] as Array<[ReviewFilter, string]>
              ).map(([fk, fl]) => (
                <button
                  key={fk}
                  type="button"
                  onClick={() => setReviewFilter(fk)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                    reviewFilter === fk ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {fl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {reviewItems.map((q) => {
              const ev = evaluateQuestionResponse(q, result.answersSnapshot[q.id]);
              const chosen = result.answersSnapshot[q.id] ?? [];
              const conf = result.confidenceSnapshot[q.id];
              const isMisconception = !ev.isFullyCorrect && conf === 'high';
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono font-bold">
                      {q.id} · {q.domainKey}
                    </span>
                    <div className="flex items-center gap-2">
                      {isMisconception && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 font-semibold text-red-800 dark:bg-red-950 dark:text-red-300">
                          <AlertTriangle className="h-3 w-3" />
                          Misconception Priority
                        </span>
                      )}
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-semibold ${
                          ev.isFullyCorrect
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                        }`}
                      >
                        {ev.isFullyCorrect ? 'Correct' : ev.isUnanswered ? 'Unanswered' : 'Incorrect'}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{q.stem[lang]}</p>
                  <div className="mt-2 space-y-1">
                    {q.options.map((opt) => {
                      const isCorrect = q.correctOptionIds.includes(opt.id);
                      const isChosen = chosen.includes(opt.id);
                      return (
                        <div
                          key={opt.id}
                          className={`rounded-lg px-3 py-1.5 ${
                            isCorrect
                              ? 'bg-emerald-50 font-semibold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                              : isChosen
                                ? 'bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-200'
                                : 'text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {isCorrect ? '✓ ' : isChosen ? '✗ ' : '• '}
                          {opt.text[lang]}
                        </div>
                      );
                    })}
                  </div>
                  <QuestionLearningPanel
                    question={q}
                    onPracticeRelated={(ids) => void handleStartExam(ids, 'study_mode')}
                  />
                  <ReportQuestionButton question={q} language={lang} />
                </div>
              );
            })}
          </div>
        </section>

        <ShareScoreModal
          open={shareModalOpen}
          onClose={() => setShareModalOpen(false)}
          entry={{
            submissionId: result.resultId,
            trackId: result.trackId,
            trackTitle: result.trackTitleSnapshot[lang],
            level: result.level ?? 1,
            mode: result.mode,
            score: result.scoredCorrect,
            totalQuestions: result.scoredQuestions,
            completedAt: result.completedAt,
          }}
        />
        <TrackReviewModal
          open={Boolean(reviewTarget)}
          onClose={() => setReviewTarget(null)}
          target={reviewTarget}
        />
      </div>
    );
  }

  return null;
};
