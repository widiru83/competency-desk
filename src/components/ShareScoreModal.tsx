import React, { useMemo, useState } from 'react';
import { Share2, ShieldAlert, CheckCircle2, X, WifiOff } from 'lucide-react';
import { useAppStore } from '../stores/appStore';
import {
  buildShareScorePayload,
  generateNeutralAlias,
  getCommunityScoreboardEndpoint,
  getSharedSubmissionIds,
  submitCommunityScore,
  validateCommunityAlias,
} from '../utils/communityScoreboard';

export interface ShareScoreTarget {
  submissionId: string;
  trackId: string;
  trackTitle: string;
  level: number | string;
  mode: string;
  score: number;
  totalQuestions: number;
  completedAt: string;
}

interface ShareScoreModalProps {
  open: boolean;
  onClose: () => void;
  entry: ShareScoreTarget;
  endpointOverride?: string;
  onShared?: (submissionId: string) => void;
}

export const ShareScoreModal: React.FC<ShareScoreModalProps> = ({
  open,
  onClose,
  entry,
  endpointOverride,
  onShared,
}) => {
  const { settings, isOnline } = useAppStore();
  const lang = settings.language;

  const endpoint = (endpointOverride ?? getCommunityScoreboardEndpoint()).trim();
  const alreadyShared = getSharedSubmissionIds().has(entry.submissionId);

  const [isAnonymous, setIsAnonymous] = useState(true);
  const [anonPreset] = useState(() => generateNeutralAlias());
  const [useGeneratedLearnerAlias, setUseGeneratedLearnerAlias] = useState(false);
  const [customAlias, setCustomAlias] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const activeAliasInput = isAnonymous ? (useGeneratedLearnerAlias ? anonPreset : 'Anonymous') : customAlias;
  const aliasValidation = validateCommunityAlias(activeAliasInput, isAnonymous);

  const previewPayload = useMemo(
    () =>
      buildShareScorePayload({
        ...entry,
        alias: activeAliasInput,
        isAnonymous,
      }),
    [entry, activeAliasInput, isAnonymous]
  );

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (!consentChecked || !aliasValidation.valid) return;
    setSubmitting(true);
    try {
      const res = await submitCommunityScore(previewPayload, endpoint);
      setFeedback({ kind: res.ok ? 'ok' : 'err', text: res.message[lang] });
      if (res.ok) {
        onShared?.(entry.submissionId);
      }
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : String(err),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-slate-950/70 px-3 py-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-score-title"
      onClick={onClose}
    >
      <div className="mx-auto flex min-h-full w-full max-w-xl flex-col">
        <div
          className="my-auto w-full rounded-xl border border-slate-200 border-t-[3px] border-t-[#78be20] bg-white p-4 shadow-2xl sm:p-6 dark:border-slate-800 dark:bg-[#0f1715]"
          onClick={(e) => e.stopPropagation()}
        >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-900 uppercase dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200">
              Self-Reported Practice Score
            </span>
            <h2 id="share-score-title" className="mt-1.5 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <Share2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
              {lang === 'id' ? 'Bagikan Skor ke Komunitas (Opsional)' : 'Share Score to Community (Opt-In)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share score modal"
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!endpoint && (
          <div
            data-testid="scoreboard-unconfigured-notice"
            className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
          >
            {lang === 'id'
              ? 'Feed komunitas belum diaktifkan oleh pengelola — konfigurasi menunggu aktivasi Google Sheet. Data ujian lokal Anda tetap tersimpan offline.'
              : 'Community feed is not activated yet by the maintainer — awaiting Google Sheet activation. Your local exam history remains safe offline.'}
          </div>
        )}

        {endpoint && !isOnline && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            <WifiOff className="h-4 w-4 shrink-0" />
            <span>
              {lang === 'id'
                ? 'Membutuhkan koneksi internet untuk mengirim skor ke papan komunitas.'
                : 'Internet connection is required to share scores publicly.'}
            </span>
          </div>
        )}

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4 text-xs">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
            <label className="flex cursor-pointer items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="h-4 w-4 rounded accent-emerald-700"
              />
              {lang === 'id' ? 'Tampilkan sebagai Anonymous' : 'Post as Anonymous'}
            </label>

            {isAnonymous ? (
              <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-600 dark:text-slate-400">
                <label className="inline-flex cursor-pointer items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={useGeneratedLearnerAlias}
                    onChange={(e) => setUseGeneratedLearnerAlias(e.target.checked)}
                    className="h-3.5 w-3.5 rounded accent-emerald-700"
                  />
                  {lang === 'id' ? `Gunakan alias acak (${anonPreset})` : `Use random neutral alias (${anonPreset})`}
                </label>
              </div>
            ) : (
              <div className="mt-2.5">
                <label htmlFor="share-custom-alias" className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                  {lang === 'id' ? 'Alias Publik (Maks 24 Karakter)' : 'Public Alias (Max 24 Characters)'}
                </label>
                <input
                  id="share-custom-alias"
                  type="text"
                  maxLength={24}
                  value={customAlias}
                  onChange={(e) => setCustomAlias(e.target.value)}
                  placeholder="e.g. Budi-PM / JakartaDev"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                {!aliasValidation.valid && aliasValidation.error && (
                  <p role="alert" className="mt-1 font-semibold text-red-600 dark:text-red-400">
                    {aliasValidation.error[lang]}
                  </p>
                )}
              </div>
            )}

            <p className="mt-2 flex items-start gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
              <span>
                {lang === 'id'
                  ? 'Jangan masukkan email, nomor HP, NIK, atau nama asli orang lain.'
                  : 'Never enter email addresses, phone numbers, national IDs (NIK), or other people’s real names.'}
              </span>
            </p>
          </div>

          <div>
            <div className="mb-1 font-semibold text-slate-700 dark:text-slate-200">
              {lang === 'id' ? 'Pratinjau Data yang Dikirim (Tanpa PII / Tanpa Detail Jawaban):' : 'Live Payload Preview (Zero PII / Zero Answer Breakdown):'}
            </div>
            <pre
              data-testid="share-payload-preview"
              className="max-h-40 overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-3 font-mono text-[11px] text-emerald-300 dark:border-slate-800"
            >
              {JSON.stringify(previewPayload, null, 2)}
            </pre>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-slate-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-slate-200">
            <input
              type="checkbox"
              data-testid="share-consent-checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded accent-emerald-700"
            />
            <span className="leading-relaxed">
              {lang === 'id'
                ? 'Saya sadar dan menyetujui bahwa ringkasan skor latihan & alias ini akan dikirim ke layanan eksternal Google Sheet milik pengelola untuk ditampilkan secara publik di Papan Skor Komunitas (sesuai prinsip persetujuan eksplisit UU PDP).'
                : 'I explicitly consent that this practice score summary and chosen alias will be transmitted to the maintainer’s external Google Sheet and displayed publicly on the Community Scoreboard.'}
            </span>
          </label>

          {feedback && (
            <div
              role="status"
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2.5 font-medium ${
                feedback.kind === 'ok'
                  ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-200'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{feedback.text}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
            <span className="text-[11px] text-slate-500">
              {alreadyShared
                ? lang === 'id'
                  ? 'Status lokal: Skor sesi ini sudah pernah dikirim.'
                  : 'Local status: This attempt was already submitted.'
                : lang === 'id'
                  ? 'Otomatis berstatus APPROVED & tampil di beranda publik.'
                  : 'Auto-APPROVED for immediate public scoreboard listing.'}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 px-3.5 py-2 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {lang === 'id' ? 'Tutup' : 'Close'}
              </button>
              <button
                type="submit"
                data-testid="share-submit-btn"
                disabled={!endpoint || !isOnline || !consentChecked || !aliasValidation.valid || submitting}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 font-bold text-white hover:bg-emerald-800 disabled:opacity-50"
              >
                <Share2 className="h-3.5 w-3.5" />
                {submitting
                  ? lang === 'id'
                    ? 'Mengirim...'
                    : 'Submitting...'
                  : lang === 'id'
                    ? 'Kirim Skor ke Komunitas'
                    : 'Submit Public Score'}
              </button>
            </div>
          </div>
        </form>
        </div>
      </div>
    </div>
  );
};
