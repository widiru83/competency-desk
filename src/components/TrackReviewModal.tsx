import React, { useEffect, useMemo, useState } from 'react';
import { Star, X, MessageSquare, WifiOff, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '../stores/appStore';
import {
  buildTrackReviewPayload,
  fetchCommunityHubData,
  generateNeutralAlias,
  getCommunityScoreboardEndpoint,
  REVIEW_CATEGORIES,
  submitTrackReview,
  validateCommunityAlias,
  validateCommunityComment,
  type CommunityReviewItem,
  type ReviewCategory,
} from '../utils/communityScoreboard';

export interface TrackReviewTarget {
  trackId: string;
  trackTitle: string;
  questionId?: string;
}

interface TrackReviewModalProps {
  open: boolean;
  onClose: () => void;
  target: TrackReviewTarget | null;
  endpointOverride?: string;
  initialView?: 'write' | 'list';
}

const CATEGORY_LABELS: Record<ReviewCategory, { en: string; id: string }> = {
  ACCURACY: { en: 'Accuracy', id: 'Akurasi' },
  DISTRACTOR: { en: 'Distractors', id: 'Pengecoh' },
  LANGUAGE: { en: 'EN/ID Language', id: 'Bahasa EN/ID' },
  UX: { en: 'UX / Layout', id: 'Tampilan / UX' },
  GENERAL: { en: 'General', id: 'Umum' },
};

export const TrackReviewModal: React.FC<TrackReviewModalProps> = ({
  open,
  onClose,
  target,
  endpointOverride,
  initialView = 'write',
}) => {
  const lang = useAppStore((s) => s.settings.language);
  const [viewTab, setViewTab] = useState<'write' | 'list'>(initialView);
  const [rating, setRating] = useState<number>(5);
  const [category, setCategory] = useState<ReviewCategory>('GENERAL');
  const [questionId, setQuestionId] = useState('');
  const [comment, setComment] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [customAlias, setCustomAlias] = useState('');
  const [neutralAlias] = useState(() => generateNeutralAlias());
  const [consentChecked, setConsentChecked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [approvedReviews, setApprovedReviews] = useState<CommunityReviewItem[]>([]);

  const endpoint = (endpointOverride ?? getCommunityScoreboardEndpoint()).trim();
  const isOnline = typeof navigator === 'undefined' ? true : navigator.onLine;

  useEffect(() => {
    if (!open || !target) return;
    setViewTab(initialView);
    setQuestionId(target.questionId || '');
    setCategory(target.questionId ? 'ACCURACY' : 'GENERAL');
    setConsentChecked(false);
    setFeedback(null);
    setComment('');
    if (endpoint) {
      void fetchCommunityHubData(endpoint, false).then((hub) => {
        setApprovedReviews(hub.reviews.filter((r) => r.trackId === target.trackId));
      });
    } else {
      setApprovedReviews([]);
    }
  }, [open, target, initialView, endpoint]);

  const aliasValidation = useMemo(
    () => validateCommunityAlias(isAnonymous ? neutralAlias : customAlias, isAnonymous),
    [isAnonymous, neutralAlias, customAlias]
  );

  const commentValidation = useMemo(() => validateCommunityComment(comment), [comment]);

  const previewPayload = useMemo(() => {
    if (!target) return null;
    return buildTrackReviewPayload({
      alias: isAnonymous ? neutralAlias : customAlias,
      isAnonymous,
      trackId: target.trackId,
      trackTitle: target.trackTitle,
      questionId,
      rating,
      category,
      comment: comment || 'Great structure and clear explanations.',
    });
  }, [target, isAnonymous, neutralAlias, customAlias, questionId, rating, category, comment]);

  if (!open || !target || !previewPayload) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentChecked || !aliasValidation.valid || !commentValidation.valid) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await submitTrackReview(previewPayload, endpoint);
      setFeedback({ kind: res.ok ? 'ok' : 'err', text: res.message[lang] });
      if (res.ok) setComment('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-slate-950/70 px-3 py-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="track-review-title"
      data-testid="track-review-modal"
      onClick={onClose}
    >
      <div className="mx-auto flex min-h-full w-full max-w-xl flex-col">
        <div
          className="my-auto w-full rounded-xl border border-slate-200 border-t-[3px] border-t-[#78be20] bg-white p-4 shadow-2xl sm:p-6 dark:border-slate-800 dark:bg-[#0f1715]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center rounded-full border border-sky-300 bg-sky-50 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-sky-900 uppercase dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-200">
                {lang === 'id'
                  ? 'Ulasan Komunitas · Bukan Validasi Pakar/SME'
                  : 'Community User Review · Not SME Validation'}
              </span>
              <h2 id="track-review-title" className="mt-1.5 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <MessageSquare className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                {target.trackId} — {lang === 'id' ? 'Rating & Ulasan Topik' : 'Topic Rating & Review'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close track review modal"
              className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mb-4 flex gap-1 rounded-lg border border-slate-200 p-1 text-xs dark:border-slate-700">
            <button
              type="button"
              onClick={() => setViewTab('write')}
              className={`flex-1 rounded-md px-3 py-1.5 font-semibold transition ${
                viewTab === 'write'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {lang === 'id' ? 'Tulis Ulasan' : 'Write Review'}
            </button>
            <button
              type="button"
              onClick={() => setViewTab('list')}
              className={`flex-1 rounded-md px-3 py-1.5 font-semibold transition ${
                viewTab === 'list'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {lang === 'id' ? `Ulasan Disetujui (${approvedReviews.length})` : `Approved Reviews (${approvedReviews.length})`}
            </button>
          </div>

          {viewTab === 'list' ? (
            <div className="max-h-96 space-y-2.5 overflow-y-auto text-xs">
              {approvedReviews.length === 0 ? (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  {lang === 'id'
                    ? 'Belum ada ulasan komunitas terverifikasi untuk jalur ini.'
                    : 'No approved community reviews for this track yet.'}
                </div>
              ) : (
                approvedReviews.map((rev, idx) => (
                  <div
                    key={`${rev.alias}-${rev.createdAt}-${idx}`}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                        <span className="text-amber-500">{'★'.repeat(rev.rating)}</span>
                        <span>{rev.alias}</span>
                        <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {CATEGORY_LABELS[rev.category][lang]}
                        </span>
                        {rev.questionId && (
                          <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                            {rev.questionId}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-500">{rev.createdAt.slice(0, 10)}</span>
                    </div>
                    <p className="mt-1.5 text-slate-700 dark:text-slate-300">{rev.comment}</p>
                    {rev.resolutionStatus && rev.resolutionStatus !== 'OPEN' && (
                      <div className="mt-1.5 inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                        {rev.resolutionStatus}
                        {rev.resolvedNote ? ` · ${rev.resolvedNote}` : ''}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          ) : (
            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5 text-xs">
              {!endpoint && (
                <div
                  data-testid="review-unconfigured-notice"
                  className="rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                >
                  {lang === 'id'
                    ? 'Ulasan komunitas belum diaktifkan oleh pengelola — menunggu aktivasi endpoint Google Sheet.'
                    : 'Community reviews are not activated yet by the maintainer — awaiting Google Sheet endpoint activation.'}
                </div>
              )}

              {endpoint && !isOnline && (
                <div className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                  <WifiOff className="h-4 w-4 shrink-0" />
                  <span>
                    {lang === 'id'
                      ? 'Membutuhkan koneksi internet untuk mengirim ulasan.'
                      : 'Internet connection is required to submit a review.'}
                  </span>
                </div>
              )}

              <div>
                <span className="mb-1.5 block font-semibold text-slate-800 dark:text-slate-100">
                  {lang === 'id' ? 'Rating Bintang (1–5) *' : 'Star Rating (1–5) *'}
                </span>
                <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Star rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      data-testid={`review-star-${star}`}
                      role="radio"
                      aria-checked={rating === star}
                      aria-label={`${star} star${star > 1 ? 's' : ''}`}
                      onClick={() => setRating(star)}
                      className="rounded-lg p-1.5 transition hover:bg-amber-50 dark:hover:bg-slate-800"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= rating ? 'fill-amber-400 text-amber-500' : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 font-bold text-slate-700 dark:text-slate-200">{rating}/5</span>
                </div>
              </div>

              <div>
                <span className="mb-1.5 block font-semibold text-slate-800 dark:text-slate-100">
                  {lang === 'id' ? 'Kategori Masukan' : 'Feedback Category'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {REVIEW_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      data-testid={`review-cat-${cat}`}
                      onClick={() => setCategory(cat)}
                      className={`rounded-full border px-2.5 py-1 font-semibold transition ${
                        category === cat
                          ? 'border-emerald-700 bg-emerald-700 text-white'
                          : 'border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {CATEGORY_LABELS[cat][lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="review-question-id" className="mb-1 block font-semibold text-slate-700 dark:text-slate-200">
                    {lang === 'id' ? 'ID Soal (Opsional)' : 'Question ID (Optional)'}
                  </label>
                  <input
                    id="review-question-id"
                    data-testid="review-question-id-input"
                    type="text"
                    maxLength={50}
                    value={questionId}
                    onChange={(e) => setQuestionId(e.target.value.toUpperCase())}
                    placeholder="e.g. PMP-0050"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="mb-1 flex items-center gap-2 font-semibold text-slate-700 dark:text-slate-200">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="h-3.5 w-3.5 rounded accent-emerald-700"
                    />
                    {lang === 'id' ? 'Anonim' : 'Post as Anonymous'} ({neutralAlias})
                  </label>
                  {!isAnonymous && (
                    <input
                      type="text"
                      maxLength={24}
                      value={customAlias}
                      onChange={(e) => setCustomAlias(e.target.value)}
                      placeholder={lang === 'id' ? 'Alias maks 24 karakter' : 'Alias (max 24 chars)'}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                    />
                  )}
                  {!aliasValidation.valid && (
                    <p className="mt-1 font-semibold text-red-600">{aliasValidation.reason}</p>
                  )}
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between font-semibold text-slate-800 dark:text-slate-100">
                  <label htmlFor="review-comment-input">
                    {lang === 'id' ? 'Komentar (5–500 karakter) *' : 'Comment (5–500 chars) *'}
                  </label>
                  <span className="tnum text-slate-500">{comment.length}/500</span>
                </div>
                <textarea
                  id="review-comment-input"
                  data-testid="review-comment-input"
                  rows={3}
                  maxLength={500}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={
                    lang === 'id'
                      ? 'Tuliskan masukan konstruktif tentang kejelasan soal, pengecoh, atau terjemahan (tanpa email/HP/NIK)...'
                      : 'Share constructive feedback on clarity, distractors, or translation (no email/phone/URLs)...'
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
                />
                {comment.length > 0 && !commentValidation.valid && (
                  <p className="mt-1 font-semibold text-red-600">{commentValidation.reason}</p>
                )}
              </div>

              <div>
                <div className="mb-1 font-semibold text-slate-700 dark:text-slate-200">
                  {lang === 'id' ? 'Pratinjau Data yang Dikirim (Tanpa PII):' : 'Live Payload Preview (Zero PII):'}
                </div>
                <pre
                  data-testid="review-payload-preview"
                  className="max-h-32 overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-2.5 font-mono text-[10px] text-emerald-300 dark:border-slate-800"
                >
                  {JSON.stringify(previewPayload, null, 2)}
                </pre>
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-slate-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-slate-200">
                <input
                  type="checkbox"
                  data-testid="review-consent-checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded accent-emerald-700"
                />
                <span className="leading-relaxed">
                  {lang === 'id'
                    ? 'Saya setuju rating bintang, komentar, dan alias ini dikirim ke Google Sheet pengelola (masuk antrean moderasi PENDING) untuk membantu perbaikan mutu soal.'
                    : 'I explicitly consent that this rating, comment, and alias will be transmitted to the maintainer’s Google Sheet (PENDING moderation queue) to improve question quality.'}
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
                  {lang === 'id'
                    ? 'Masuk antrean moderasi PENDING sebelum tampil.'
                    : 'Enters PENDING moderation queue before public listing.'}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border border-slate-300 px-3.5 py-2 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
                  >
                    {lang === 'id' ? 'Tutup' : 'Close'}
                  </button>
                  <button
                    type="submit"
                    data-testid="review-submit-btn"
                    disabled={
                      !endpoint ||
                      !isOnline ||
                      !consentChecked ||
                      !aliasValidation.valid ||
                      !commentValidation.valid ||
                      submitting
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 font-bold text-white hover:bg-emerald-800 disabled:opacity-50"
                  >
                    <Star className="h-3.5 w-3.5" />
                    {submitting
                      ? lang === 'id'
                        ? 'Mengirim...'
                        : 'Submitting...'
                      : lang === 'id'
                        ? 'Kirim Ulasan'
                        : 'Submit Review'}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
