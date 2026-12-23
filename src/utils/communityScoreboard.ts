export const APP_COMMUNITY_VERSION = '1.0.11';
const CACHE_KEY_SCORES = 'cd_community_feed_cache_v1';
const CACHE_KEY_HUB = 'cd_community_hub_cache_v2';
const SHARED_IDS_KEY = 'cd_shared_score_ids_v1';
const SHARED_REVIEW_IDS_KEY = 'cd_shared_review_ids_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

export const REVIEW_CATEGORIES = ['ACCURACY', 'DISTRACTOR', 'LANGUAGE', 'UX', 'GENERAL'] as const;
export type ReviewCategory = (typeof REVIEW_CATEGORIES)[number];

export interface CommunityScoreSubmission {
  submissionId: string;
  alias: string;
  isAnonymous: boolean;
  trackId: string;
  trackTitle: string;
  level: number | string;
  mode: string;
  score: number;
  totalQuestions: number;
  accuracyPct: number;
  completedAt: string;
  appVersion: string;
  sourceTag: 'self_reported_practice';
}

export interface CommunityScoreFeedItem {
  alias: string;
  isAnonymous: boolean;
  trackId: string;
  trackTitle: string;
  level: number | string;
  mode: string;
  score: number;
  totalQuestions: number;
  accuracyPct: number;
  completedAt: string;
  appVersion: string;
  sourceTag: 'self_reported_practice';
}

export interface CommunityFeedResponse {
  configured: boolean;
  items: CommunityScoreFeedItem[];
  cachedAt: string | null;
  offlineFallback: boolean;
  error?: string;
}

export interface CommunityReviewSubmission {
  type: 'review';
  reviewId: string;
  alias: string;
  isAnonymous: boolean;
  trackId: string;
  trackTitle: string;
  questionId: string;
  rating: number;
  category: ReviewCategory;
  comment: string;
  createdAt: string;
  appVersion: string;
  sourceTag: 'community_user_review';
}

export interface CommunityReviewItem {
  alias: string;
  isAnonymous: boolean;
  trackId: string;
  trackTitle: string;
  questionId: string;
  rating: number;
  category: ReviewCategory;
  comment: string;
  createdAt: string;
  appVersion: string;
  sourceTag: 'community_user_review';
  resolutionStatus?: string;
  resolvedNote?: string;
}

export interface TrackRatingSummary {
  avgRating: number;
  count: number;
  distribution?: Record<string, number>;
}

export interface CommunityHubFeedResponse {
  configured: boolean;
  scores: CommunityScoreFeedItem[];
  reviews: CommunityReviewItem[];
  ratingSummaries: Record<string, TrackRatingSummary>;
  cachedAt: string | null;
  offlineFallback: boolean;
  error?: string;
}

export function getCommunityScoreboardEndpoint(): string {
  try {
    const raw = import.meta.env?.VITE_COMMUNITY_SCOREBOARD_ENDPOINT;
    return typeof raw === 'string' ? raw.trim() : '';
  } catch {
    return '';
  }
}

export function neutralizeSheetFormula(value: string): string {
  const s = String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim();
  if (!s) return '';
  return /^[=+\-@]/.test(s) ? `'${s}` : s;
}

const EMAIL_RE = /\S+@\S+\.\S+/i;
const PHONE_OR_NIK_RE = /\d{8,}/;
const URL_RE = /(https?:\/\/|www\.)/i;

export function containsDisallowedPiiOrUrl(text: string): boolean {
  if (EMAIL_RE.test(text)) return true;
  if (PHONE_OR_NIK_RE.test(text.replace(/[\s\-().]/g, ''))) return true;
  if (URL_RE.test(text)) return true;
  return false;
}

export function validateCommunityAlias(
  rawAlias: string,
  isAnonymous: boolean
): { valid: boolean; alias: string; reason?: string; error?: { en: string; id: string } } {
  if (isAnonymous) {
    const cleaned = rawAlias.trim();
    return {
      valid: true,
      alias: /^Learner-\d{4}$/.test(cleaned) ? cleaned : 'Anonymous',
    };
  }
  const cleaned = rawAlias.replace(/[\r\n\t]+/g, ' ').trim();
  if (!cleaned) {
    const en = 'Alias cannot be empty when not Anonymous.';
    const id = 'Alias tidak boleh kosong jika tidak menggunakan mode Anonim.';
    return { valid: false, alias: '', reason: en, error: { en, id } };
  }
  if (EMAIL_RE.test(cleaned)) {
    const en = 'Do not include email addresses in public alias.';
    const id = 'Jangan memasukkan alamat email ke dalam alias publik.';
    return { valid: false, alias: '', reason: en, error: { en, id } };
  }
  if (PHONE_OR_NIK_RE.test(cleaned.replace(/[\s\-().]/g, ''))) {
    const en = 'Do not include phone numbers or ID numbers.';
    const id = 'Jangan memasukkan nomor HP atau NIK ke dalam alias publik.';
    return { valid: false, alias: '', reason: en, error: { en, id } };
  }
  if (URL_RE.test(cleaned)) {
    const en = 'URLs are not allowed in public alias.';
    const id = 'Tautan / URL tidak diperbolehkan di dalam alias publik.';
    return { valid: false, alias: '', reason: en, error: { en, id } };
  }
  const clamped = cleaned.slice(0, 24);
  return { valid: true, alias: neutralizeSheetFormula(clamped) };
}

export function validateCommunityComment(
  rawComment: string
): { valid: boolean; comment: string; reason?: string } {
  const cleaned = rawComment.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (cleaned.length < 5) {
    return { valid: false, comment: cleaned, reason: 'Comment must be at least 5 characters.' };
  }
  if (cleaned.length > 500) {
    return { valid: false, comment: cleaned.slice(0, 500), reason: 'Comment cannot exceed 500 characters.' };
  }
  if (EMAIL_RE.test(cleaned)) {
    return { valid: false, comment: cleaned, reason: 'Do not include email addresses in public comments.' };
  }
  if (PHONE_OR_NIK_RE.test(cleaned.replace(/[\s\-().]/g, ''))) {
    return { valid: false, comment: cleaned, reason: 'Do not include phone numbers or NIK/ID digits.' };
  }
  if (URL_RE.test(cleaned)) {
    return { valid: false, comment: cleaned, reason: 'Links / URLs are not allowed in public comments.' };
  }
  return { valid: true, comment: neutralizeSheetFormula(cleaned) };
}

export function generateNeutralAlias(): string {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `Learner-${n}`;
}

export function computeAccuratePct(score: number, totalQuestions: number): number {
  if (!Number.isFinite(totalQuestions) || totalQuestions <= 0) return 0;
  const clampedScore = Math.max(0, Math.min(totalQuestions, Number.isFinite(score) ? score : 0));
  return Math.round((clampedScore / totalQuestions) * 1000) / 10;
}

export function getSharedSubmissionIds(): Set<string> {
  try {
    const raw = localStorage.getItem(SHARED_IDS_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

function markSubmissionShared(submissionId: string): void {
  try {
    const set = getSharedSubmissionIds();
    set.add(submissionId);
    localStorage.setItem(SHARED_IDS_KEY, JSON.stringify([...set].slice(-200)));
  } catch {
    // Ignore storage quota errors
  }
}

export function getSharedReviewIds(): Set<string> {
  try {
    const raw = localStorage.getItem(SHARED_REVIEW_IDS_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

function markReviewShared(reviewId: string): void {
  try {
    const set = getSharedReviewIds();
    set.add(reviewId);
    localStorage.setItem(SHARED_REVIEW_IDS_KEY, JSON.stringify([...set].slice(-200)));
  } catch {
    // Ignore storage errors
  }
}

export function buildShareScorePayload(input: {
  submissionId: string;
  alias: string;
  isAnonymous: boolean;
  trackId: string;
  trackTitle: string;
  level: number | string;
  mode: string;
  score: number;
  totalQuestions: number;
  completedAt: string;
  appVersion?: string;
}): CommunityScoreSubmission {
  const safeTotal = Math.max(1, Math.floor(Number(input.totalQuestions) || 1));
  const safeScore = Math.max(0, Math.min(safeTotal, Math.floor(Number(input.score) || 0)));
  const checkedAlias = validateCommunityAlias(input.alias, input.isAnonymous);

  return {
    submissionId: neutralizeSheetFormula(input.submissionId).slice(0, 80),
    alias: checkedAlias.valid ? checkedAlias.alias : 'Anonymous',
    isAnonymous: Boolean(input.isAnonymous),
    trackId: String(input.trackId || '').trim().toUpperCase().slice(0, 40),
    trackTitle: neutralizeSheetFormula(input.trackTitle || input.trackId).slice(0, 100),
    level: input.level,
    mode: neutralizeSheetFormula(input.mode || 'practice').slice(0, 40),
    score: safeScore,
    totalQuestions: safeTotal,
    accuracyPct: computeAccuratePct(safeScore, safeTotal),
    completedAt: String(input.completedAt || new Date().toISOString()).slice(0, 32),
    appVersion: neutralizeSheetFormula(input.appVersion || APP_COMMUNITY_VERSION).slice(0, 20),
    sourceTag: 'self_reported_practice',
  };
}

export function buildTrackReviewPayload(input: {
  reviewId?: string;
  alias: string;
  isAnonymous: boolean;
  trackId: string;
  trackTitle: string;
  questionId?: string;
  rating: number;
  category: ReviewCategory;
  comment: string;
  createdAt?: string;
  appVersion?: string;
}): CommunityReviewSubmission {
  const checkedAlias = validateCommunityAlias(input.alias, input.isAnonymous);
  const checkedComment = validateCommunityComment(input.comment);
  const rawQid = String(input.questionId || '').trim().toUpperCase();
  const safeQid = /^[A-Z0-9-]{3,50}$/.test(rawQid) ? rawQid : '';
  const rawRating = Math.round(Number(input.rating) || 5);
  const safeRating = Math.max(1, Math.min(5, rawRating));
  const safeCat: ReviewCategory = REVIEW_CATEGORIES.includes(input.category) ? input.category : 'GENERAL';

  return {
    type: 'review',
    reviewId: neutralizeSheetFormula(
      input.reviewId || `rev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    ).slice(0, 80),
    alias: checkedAlias.valid ? checkedAlias.alias : 'Anonymous',
    isAnonymous: Boolean(input.isAnonymous),
    trackId: String(input.trackId || '').trim().toUpperCase().slice(0, 40),
    trackTitle: neutralizeSheetFormula(input.trackTitle || input.trackId).slice(0, 100),
    questionId: safeQid,
    rating: safeRating,
    category: safeCat,
    comment: checkedComment.comment.slice(0, 500),
    createdAt: String(input.createdAt || new Date().toISOString()).slice(0, 32),
    appVersion: neutralizeSheetFormula(input.appVersion || APP_COMMUNITY_VERSION).slice(0, 20),
    sourceTag: 'community_user_review',
  };
}

function sanitizeFeedItem(raw: unknown): CommunityScoreFeedItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const totalQuestions = Math.max(1, Math.floor(Number(r.totalQuestions) || 1));
  const score = Math.max(0, Math.min(totalQuestions, Math.floor(Number(r.score) || 0)));
  const trackId = String(r.trackId ?? '').trim();
  if (!trackId) return null;
  return {
    alias: String(r.alias ?? 'Anonymous').slice(0, 24),
    isAnonymous: Boolean(r.isAnonymous),
    trackId: trackId.slice(0, 40),
    trackTitle: String(r.trackTitle ?? trackId).slice(0, 100),
    level: typeof r.level === 'number' || typeof r.level === 'string' ? r.level : 1,
    mode: String(r.mode ?? 'practice').slice(0, 40),
    score,
    totalQuestions,
    accuracyPct: computeAccuratePct(score, totalQuestions),
    completedAt: String(r.completedAt ?? '').slice(0, 32),
    appVersion: String(r.appVersion ?? APP_COMMUNITY_VERSION).slice(0, 20),
    sourceTag: 'self_reported_practice',
  };
}

function sanitizeReviewItem(raw: unknown): CommunityReviewItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const trackId = String(r.trackId ?? '').trim();
  const comment = String(r.comment ?? '').trim();
  if (!trackId || !comment) return null;
  const rating = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5)));
  const rawCat = String(r.category ?? 'GENERAL').toUpperCase() as ReviewCategory;
  const category: ReviewCategory = REVIEW_CATEGORIES.includes(rawCat) ? rawCat : 'GENERAL';
  return {
    alias: String(r.alias ?? 'Anonymous').slice(0, 24),
    isAnonymous: Boolean(r.isAnonymous),
    trackId: trackId.slice(0, 40),
    trackTitle: String(r.trackTitle ?? trackId).slice(0, 100),
    questionId: String(r.questionId ?? '').slice(0, 50),
    rating,
    category,
    comment: comment.slice(0, 500),
    createdAt: String(r.createdAt ?? '').slice(0, 32),
    appVersion: String(r.appVersion ?? APP_COMMUNITY_VERSION).slice(0, 20),
    sourceTag: 'community_user_review',
    resolutionStatus: typeof r.resolutionStatus === 'string' ? r.resolutionStatus.slice(0, 40) : undefined,
    resolvedNote: typeof r.resolvedNote === 'string' ? r.resolvedNote.slice(0, 120) : undefined,
  };
}

function buildRatingSummariesFromReviews(reviews: CommunityReviewItem[]): Record<string, TrackRatingSummary> {
  const map: Record<string, TrackRatingSummary> = {};
  const acc = new Map<string, { sum: number; count: number; dist: Record<string, number> }>();
  for (const rev of reviews) {
    const cur = acc.get(rev.trackId) ?? { sum: 0, count: 0, dist: { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 } };
    cur.sum += rev.rating;
    cur.count += 1;
    const key = String(rev.rating);
    cur.dist[key] = (cur.dist[key] || 0) + 1;
    acc.set(rev.trackId, cur);
  }
  for (const [tid, v] of acc.entries()) {
    map[tid] = {
      avgRating: Math.round((v.sum / v.count) * 10) / 10,
      count: v.count,
      distribution: v.dist,
    };
  }
  return map;
}

export async function submitCommunityScore(
  payload: CommunityScoreSubmission,
  endpointOverride?: string
): Promise<{ ok: boolean; status: string; message: { en: string; id: string } }> {
  const endpoint = (endpointOverride ?? getCommunityScoreboardEndpoint()).trim();
  if (!endpoint) {
    return {
      ok: false,
      status: 'UNCONFIGURED',
      message: {
        en: 'Community feed is not activated yet by the maintainer (awaiting Google Sheet endpoint configuration).',
        id: 'Feed komunitas belum diaktifkan oleh pengelola — konfigurasi menunggu aktivasi Google Sheet.',
      },
    };
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      ok: false,
      status: 'OFFLINE',
      message: {
        en: 'Internet connection is required to submit a score publicly.',
        id: 'Membutuhkan koneksi internet untuk mengirim skor ke papan komunitas.',
      },
    };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ type: 'score', ...payload }),
  });
  if (!res.ok) {
    return {
      ok: false,
      status: `HTTP_${res.status}`,
      message: {
        en: `Score submission failed (HTTP ${res.status}). Local exam history remains safe.`,
        id: `Gagal mengirim skor (HTTP ${res.status}). Riwayat ujian lokal Anda tetap aman.`,
      },
    };
  }
  let parsed: { ok?: boolean; status?: string; error?: string } = {};
  try {
    parsed = (await res.json()) as { ok?: boolean; status?: string; error?: string };
  } catch {
    parsed = { ok: true, status: 'APPROVED' };
  }
  if (parsed.ok === false) {
    return {
      ok: false,
      status: parsed.status || 'REJECTED',
      message: {
        en: parsed.error || 'Submission rejected by server validation.',
        id: parsed.error || 'Kiriman ditolak oleh validasi server.',
      },
    };
  }
  markSubmissionShared(payload.submissionId);
  try {
    localStorage.removeItem(CACHE_KEY_SCORES);
    localStorage.removeItem(CACHE_KEY_HUB);
  } catch {
    // Ignore storage error
  }
  const finalStatus = parsed.status || 'APPROVED';
  return {
    ok: true,
    status: finalStatus,
    message:
      finalStatus === 'PENDING'
        ? {
            en: 'Submitted cleanly! Your score enters the moderation queue (PENDING → APPROVED) before appearing publicly.',
            id: 'Berhasil dikirim! Skor Anda masuk antrean moderasi (PENDING → APPROVED) sebelum tampil di beranda publik.',
          }
        : {
            en: 'Submitted cleanly! Your score is now APPROVED and listed on the public Community Scoreboard.',
            id: 'Berhasil dikirim! Skor Anda langsung berstatus APPROVED dan tampil di Papan Skor Komunitas.',
          },
  };
}

export async function submitTrackReview(
  payload: CommunityReviewSubmission,
  endpointOverride?: string
): Promise<{ ok: boolean; status: string; message: { en: string; id: string } }> {
  const endpoint = (endpointOverride ?? getCommunityScoreboardEndpoint()).trim();
  if (!endpoint) {
    return {
      ok: false,
      status: 'UNCONFIGURED',
      message: {
        en: 'Community reviews are not activated yet by the maintainer (awaiting Google Sheet configuration).',
        id: 'Ulasan komunitas belum diaktifkan oleh pengelola — menunggu aktivasi endpoint Google Sheet.',
      },
    };
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      ok: false,
      status: 'OFFLINE',
      message: {
        en: 'Internet connection is required to submit a review.',
        id: 'Membutuhkan koneksi internet untuk mengirim ulasan.',
      },
    };
  }
  const commentCheck = validateCommunityComment(payload.comment);
  if (!commentCheck.valid) {
    return {
      ok: false,
      status: 'INVALID_COMMENT',
      message: { en: commentCheck.reason || 'Invalid comment.', id: commentCheck.reason || 'Komentar tidak valid.' },
    };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    return {
      ok: false,
      status: `HTTP_${res.status}`,
      message: {
        en: `Review submission failed (HTTP ${res.status}).`,
        id: `Gagal mengirim ulasan (HTTP ${res.status}).`,
      },
    };
  }
  let parsed: { ok?: boolean; status?: string; error?: string } = {};
  try {
    parsed = (await res.json()) as { ok?: boolean; status?: string; error?: string };
  } catch {
    parsed = { ok: true, status: 'PENDING' };
  }
  if (parsed.ok === false) {
    return {
      ok: false,
      status: parsed.status || 'REJECTED',
      message: {
        en: parsed.error || 'Review rejected by server validation.',
        id: parsed.error || 'Ulasan ditolak oleh validasi server.',
      },
    };
  }
  markReviewShared(payload.reviewId);
  const finalStatus = parsed.status || 'PENDING';
  return {
    ok: true,
    status: finalStatus,
    message:
      finalStatus === 'APPROVED'
        ? {
            en: 'Thank you! Your review is now live in Community Reviews.',
            id: 'Terima kasih! Ulasan Anda sudah tampil di Ulasan Komunitas.',
          }
        : {
            en: 'Thank you! Your rating & comment entered the PENDING moderation queue to help improve question quality.',
            id: 'Terima kasih! Rating & komentar Anda masuk antrean moderasi PENDING untuk membantu peningkatan mutu soal.',
          },
  };
}

function readCachedHub(): {
  scores: CommunityScoreFeedItem[];
  reviews: CommunityReviewItem[];
  ratingSummaries: Record<string, TrackRatingSummary>;
  cachedAt: string;
} | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY_HUB);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      scores?: unknown[];
      reviews?: unknown[];
      ratingSummaries?: Record<string, TrackRatingSummary>;
      cachedAt?: string;
    };
    if (!parsed.cachedAt) return null;
    const scores = Array.isArray(parsed.scores)
      ? parsed.scores.map(sanitizeFeedItem).filter((x): x is CommunityScoreFeedItem => x !== null)
      : [];
    const reviews = Array.isArray(parsed.reviews)
      ? parsed.reviews.map(sanitizeReviewItem).filter((x): x is CommunityReviewItem => x !== null)
      : [];
    const ratingSummaries = parsed.ratingSummaries || buildRatingSummariesFromReviews(reviews);
    return { scores, reviews, ratingSummaries, cachedAt: parsed.cachedAt };
  } catch {
    return null;
  }
}

export async function fetchCommunityHubData(
  endpointOverride?: string,
  forceRefresh = false
): Promise<CommunityHubFeedResponse> {
  const endpoint = (endpointOverride ?? getCommunityScoreboardEndpoint()).trim();
  if (!endpoint) {
    return {
      configured: false,
      scores: [],
      reviews: [],
      ratingSummaries: {},
      cachedAt: null,
      offlineFallback: false,
    };
  }

  const cached = readCachedHub();
  if (cached && !forceRefresh) {
    const age = Date.now() - Date.parse(cached.cachedAt);
    if (Number.isFinite(age) && age >= 0 && age < CACHE_TTL_MS) {
      return {
        configured: true,
        scores: cached.scores,
        reviews: cached.reviews,
        ratingSummaries: cached.ratingSummaries,
        cachedAt: cached.cachedAt,
        offlineFallback: false,
      };
    }
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      configured: true,
      scores: cached?.scores ?? [],
      reviews: cached?.reviews ?? [],
      ratingSummaries: cached?.ratingSummaries ?? {},
      cachedAt: cached?.cachedAt ?? null,
      offlineFallback: Boolean(cached),
      error: cached ? undefined : 'Offline without cached feed',
    };
  }

  try {
    const res = await fetch(endpoint, { method: 'GET' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as {
      updatedAt?: string;
      items?: unknown[];
      scores?: unknown[];
      reviews?: unknown[];
      ratingSummaries?: Record<string, TrackRatingSummary>;
    };
    const rawScores = Array.isArray(data.scores) ? data.scores : Array.isArray(data.items) ? data.items : [];
    const scores = rawScores.map(sanitizeFeedItem).filter((x): x is CommunityScoreFeedItem => x !== null);
    const reviews = Array.isArray(data.reviews)
      ? data.reviews.map(sanitizeReviewItem).filter((x): x is CommunityReviewItem => x !== null)
      : [];
    const ratingSummaries =
      data.ratingSummaries && typeof data.ratingSummaries === 'object'
        ? data.ratingSummaries
        : buildRatingSummariesFromReviews(reviews);
    const nowIso = data.updatedAt || new Date().toISOString();
    try {
      localStorage.setItem(
        CACHE_KEY_HUB,
        JSON.stringify({ cachedAt: nowIso, scores, reviews, ratingSummaries })
      );
      localStorage.setItem(CACHE_KEY_SCORES, JSON.stringify({ cachedAt: nowIso, items: scores }));
    } catch {
      // Ignore storage error
    }
    return {
      configured: true,
      scores,
      reviews,
      ratingSummaries,
      cachedAt: nowIso,
      offlineFallback: false,
    };
  } catch (err) {
    return {
      configured: true,
      scores: cached?.scores ?? [],
      reviews: cached?.reviews ?? [],
      ratingSummaries: cached?.ratingSummaries ?? {},
      cachedAt: cached?.cachedAt ?? null,
      offlineFallback: Boolean(cached),
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function fetchCommunityScores(
  endpointOverride?: string,
  forceRefresh = false
): Promise<CommunityFeedResponse> {
  const hub = await fetchCommunityHubData(endpointOverride, forceRefresh);
  return {
    configured: hub.configured,
    items: hub.scores,
    cachedAt: hub.cachedAt,
    offlineFallback: hub.offlineFallback,
    error: hub.error,
  };
}
