export const APP_COMMUNITY_VERSION = '1.0.9';
const CACHE_KEY = 'cd_community_feed_cache_v1';
const SHARED_IDS_KEY = 'cd_shared_score_ids_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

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

export function getCommunityScoreboardEndpoint(): string {
  try {
    const raw = import.meta.env?.VITE_COMMUNITY_SCOREBOARD_ENDPOINT;
    return typeof raw === 'string' ? raw.trim() : '';
  } catch {
    return '';
  }
}

export function neutralizeSheetFormula(value: string): string {
  const cleaned = String(value ?? '')
    .replace(/[\r\n\t]/g, ' ')
    .trim();
  if (!cleaned) return '';
  if (/^[=+\-@]/.test(cleaned)) {
    return `'${cleaned}`;
  }
  return cleaned;
}

export function generateNeutralAlias(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `Learner-${num}`;
}

export function validateCommunityAlias(
  rawAlias: string,
  isAnonymous: boolean
): { valid: boolean; alias: string; error?: { en: string; id: string } } {
  const trimmed = String(rawAlias ?? '')
    .replace(/[\r\n\t]/g, ' ')
    .trim();
  if (isAnonymous) {
    const safeAnon = trimmed && /^Learner-\d{4}$/.test(trimmed) ? trimmed : 'Anonymous';
    return { valid: true, alias: safeAnon };
  }
  if (!trimmed) {
    return {
      valid: false,
      alias: '',
      error: {
        en: 'Enter a public alias (1–24 chars) or switch on Anonymous.',
        id: 'Isi nama alias (1–24 karakter) atau aktifkan mode Anonymous.',
      },
    };
  }
  if (/\S+@\S+\.\S+/i.test(trimmed)) {
    return {
      valid: false,
      alias: '',
      error: {
        en: 'Email addresses are not allowed in public aliases.',
        id: 'Alamat email tidak diperbolehkan pada alias publik.',
      },
    };
  }
  if (/\d{8,}/.test(trimmed.replace(/[\s\-().]/g, ''))) {
    return {
      valid: false,
      alias: '',
      error: {
        en: 'Long numeric IDs (phone/NIK) are blocked from public aliases.',
        id: 'Nomor HP, NIK, atau deretan 8+ digit dilarang demi privasi.',
      },
    };
  }
  if (/(https?:\/\/|www\.)/i.test(trimmed)) {
    return {
      valid: false,
      alias: '',
      error: {
        en: 'URLs are not permitted in public aliases.',
        id: 'Tautan/URL tidak diperbolehkan dalam alias publik.',
      },
    };
  }
  const clamped = trimmed.slice(0, 24);
  return { valid: true, alias: neutralizeSheetFormula(clamped) };
}

export function computeAccuratePct(score: number, totalQuestions: number): number {
  const safeTotal = Math.max(1, Math.floor(totalQuestions));
  const safeScore = Math.max(0, Math.min(safeTotal, Math.floor(score)));
  return Math.round((safeScore / safeTotal) * 1000) / 10;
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
  const safeTotal = Math.max(1, Math.min(500, Math.floor(input.totalQuestions)));
  const safeScore = Math.max(0, Math.min(safeTotal, Math.floor(input.score)));
  const aliasCheck = validateCommunityAlias(input.alias, input.isAnonymous);
  const safeAlias = aliasCheck.valid ? aliasCheck.alias : 'Anonymous';

  return {
    submissionId: neutralizeSheetFormula(input.submissionId).slice(0, 80),
    alias: safeAlias,
    isAnonymous: Boolean(input.isAnonymous),
    trackId: String(input.trackId || '').replace(/[^A-Z0-9-]/gi, '').toUpperCase().slice(0, 40),
    trackTitle: neutralizeSheetFormula(input.trackTitle).slice(0, 100),
    level: input.level,
    mode: neutralizeSheetFormula(input.mode).slice(0, 40),
    score: safeScore,
    totalQuestions: safeTotal,
    accuracyPct: computeAccuratePct(safeScore, safeTotal),
    completedAt: String(input.completedAt || new Date().toISOString()).slice(0, 32),
    appVersion: String(input.appVersion || APP_COMMUNITY_VERSION).slice(0, 20),
    sourceTag: 'self_reported_practice',
  };
}

export function getSharedSubmissionIds(): Set<string> {
  try {
    const raw = localStorage.getItem(SHARED_IDS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

export function markSubmissionShared(submissionId: string): void {
  try {
    const ids = getSharedSubmissionIds();
    ids.add(submissionId);
    localStorage.setItem(SHARED_IDS_KEY, JSON.stringify([...ids].slice(-200)));
  } catch {
    // Ignore storage quota exceptions cleanly
  }
}

function sanitizeFeedItem(raw: unknown): CommunityScoreFeedItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const trackId = String(r.trackId ?? '').replace(/[^A-Z0-9-]/gi, '').toUpperCase().slice(0, 40);
  if (!trackId) return null;
  const totalQuestions = Math.max(1, Math.min(500, Math.floor(Number(r.totalQuestions) || 0)));
  const score = Math.max(0, Math.min(totalQuestions, Math.floor(Number(r.score) || 0)));
  return {
    alias: neutralizeSheetFormula(String(r.alias ?? 'Anonymous')).slice(0, 24) || 'Anonymous',
    isAnonymous: Boolean(r.isAnonymous),
    trackId,
    trackTitle: neutralizeSheetFormula(String(r.trackTitle ?? trackId)).slice(0, 100),
    level: typeof r.level === 'number' || typeof r.level === 'string' ? r.level : 1,
    mode: neutralizeSheetFormula(String(r.mode ?? 'practice')).slice(0, 40),
    score,
    totalQuestions,
    accuracyPct: computeAccuratePct(score, totalQuestions),
    completedAt: String(r.completedAt ?? '').slice(0, 32),
    appVersion: String(r.appVersion ?? '1.0.9').slice(0, 20),
    sourceTag: 'self_reported_practice',
  };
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
    body: JSON.stringify(payload),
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
    localStorage.removeItem(CACHE_KEY);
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

function readCachedFeed(): { items: CommunityScoreFeedItem[]; cachedAt: string } | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { items?: unknown[]; cachedAt?: string };
    if (!Array.isArray(parsed.items) || !parsed.cachedAt) return null;
    const items = parsed.items.map(sanitizeFeedItem).filter((x): x is CommunityScoreFeedItem => x !== null);
    return { items, cachedAt: parsed.cachedAt };
  } catch {
    return null;
  }
}

export async function fetchCommunityScores(
  endpointOverride?: string,
  forceRefresh = false
): Promise<CommunityFeedResponse> {
  const endpoint = (endpointOverride ?? getCommunityScoreboardEndpoint()).trim();
  if (!endpoint) {
    return { configured: false, items: [], cachedAt: null, offlineFallback: false };
  }

  const cached = readCachedFeed();
  if (cached && !forceRefresh) {
    const age = Date.now() - Date.parse(cached.cachedAt);
    if (Number.isFinite(age) && age >= 0 && age < CACHE_TTL_MS) {
      return { configured: true, items: cached.items, cachedAt: cached.cachedAt, offlineFallback: false };
    }
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      configured: true,
      items: cached?.items ?? [],
      cachedAt: cached?.cachedAt ?? null,
      offlineFallback: Boolean(cached),
      error: cached ? undefined : 'Offline without cached feed',
    };
  }

  try {
    const res = await fetch(endpoint, { method: 'GET' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { updatedAt?: string; items?: unknown[] };
    const cleanItems = Array.isArray(data.items)
      ? data.items.map(sanitizeFeedItem).filter((x): x is CommunityScoreFeedItem => x !== null)
      : [];
    const nowIso = data.updatedAt || new Date().toISOString();
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ cachedAt: nowIso, items: cleanItems }));
    } catch {
      // Ignore storage error
    }
    return { configured: true, items: cleanItems, cachedAt: nowIso, offlineFallback: false };
  } catch (err) {
    return {
      configured: true,
      items: cached?.items ?? [],
      cachedAt: cached?.cachedAt ?? null,
      offlineFallback: Boolean(cached),
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
