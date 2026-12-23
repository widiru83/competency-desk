/**
 * Competency Desk — Unified Community Hub Backend (Google Apps Script v4)
 * Publisher: Widiru Studio | Zero-OPEX Serverless Storage, Kill-Switch & Moderation Queue
 *
 * Three tabs inside ONE isolated Google Sheet:
 * 1. `Submissions`: Practice Scoreboard (`APPROVED` when Config.AUTO_APPROVE_SCORES === TRUE; else `PENDING`).
 * 2. `Reviews`: Per-topic 1-5 Star Ratings & Comments (`PENDING` moderation queue + `OPEN` workflow).
 * 3. `Config`: Runtime kill-switch & feature controls (read via CacheService 60s TTL; zero rebuild required).
 *
 * Security & Privacy Properties:
 * - Zero PII collected (no email, phone, NIK, IP logging, or local profile IDs).
 * - Rejects standard + obfuscated emails (`[at]`/`(at)`/`at...dot`), 8+ digit phone/NIK patterns,
 *   URLs/shortlinks (`wa.me`, `t.me`, `bit.ly`, `tinyurl`), bare domains (`.com`, `.id`, etc.), and abuse words.
 * - Neutralizes CSV/Spreadsheet formula injection (`=`, `+`, `-`, `@`, tab, CR).
 * - Granular hourly flood caps (`30` scores/hr, `20` reviews/hr, `5` submissions per alias/hr) + LockService mutex.
 * - Throttled cache invalidation (max once per 60s) on `cd_community_hub_v2`.
 * - `doGet` exposes ONLY `APPROVED` rows (never exposing IDs or `moderatorNote`).
 */

const SHEET_SUBMISSIONS = 'Submissions';
const SHEET_REVIEWS = 'Reviews';
const SHEET_CONFIG = 'Config';

const CACHE_KEY_HUB = 'cd_community_hub_v2';
const CACHE_KEY_CONFIG = 'cd_hub_config_v1';
const CACHE_KEY_LAST_INVALIDATION = 'cd_hub_last_invalidation_ms';

const CACHE_TTL_SECONDS = 300;
const CONFIG_TTL_SECONDS = 60;
const CACHE_INVALIDATION_COOLDOWN_MS = 60 * 1000;

const MAX_FEED_RETURN = 200;
const MAX_SCORES_PER_HOUR = 30;
const MAX_REVIEWS_PER_HOUR = 20;
const MAX_PER_ALIAS_PER_HOUR = 5;
const RECENT_SCAN_ROWS = 500;

const SUBMISSION_HEADERS = [
  'submissionId',
  'receivedAt',
  'status',
  'alias',
  'isAnonymous',
  'trackId',
  'trackTitle',
  'level',
  'mode',
  'score',
  'totalQuestions',
  'accuracyPct',
  'completedAt',
  'appVersion',
  'sourceTag',
  'moderatorNote',
];

const REVIEW_HEADERS = [
  'reviewId',
  'receivedAt',
  'status',
  'trackId',
  'trackTitle',
  'questionId',
  'rating',
  'category',
  'comment',
  'alias',
  'isAnonymous',
  'appVersion',
  'sourceTag',
  'moderatorNote',
  'resolutionStatus',
  'resolvedNote',
];

const CONFIG_HEADERS = ['key', 'value', 'description'];
const DEFAULT_CONFIG_ROWS = [
  ['AUTO_APPROVE_SCORES', 'TRUE', 'Set FALSE to route new Submissions into PENDING review queue instead of auto-APPROVED'],
  ['ACCEPT_SUBMISSIONS', 'TRUE', 'Runtime kill-switch: set FALSE to pause all new score POST requests within ~60s'],
  ['ACCEPT_REVIEWS', 'TRUE', 'Runtime kill-switch: set FALSE to pause all new rating/comment POST requests within ~60s'],
];

const VALID_CATEGORIES = ['ACCURACY', 'DISTRACTOR', 'LANGUAGE', 'UX', 'GENERAL'];
const ABUSE_WORD_REGEX =
  /\b(spam|scam|casino|judol|gacor|slot88|porn|bokep|anjing|bangsat|kontol|memek|tolol|goblok|fuck|shit|bitch|asshole|cunt|whore)\b/i;

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function neutralizeFormula(val) {
  const s = String(val === null || val === undefined ? '' : val)
    .replace(/[\r\n\t]/g, ' ')
    .trim();
  if (!s) return '';
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function getOrCreateSheet(name) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  return sheet;
}

function ensureSheetHeadersAndValidation(sheet, headers, statusRange, extraValidation) {
  const firstRow = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  if (firstRow[0] !== headers[0]) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#0d261e').setFontColor('#ffffff');
  }
  if (statusRange) {
    const statusRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['PENDING', 'APPROVED', 'REJECTED'], true)
      .setAllowInvalid(false)
      .build();
    sheet.getRange(statusRange).setDataValidation(statusRule);
  }
  if (extraValidation) {
    extraValidation(sheet);
  }
}

function ensureConfigTab() {
  const cfgSheet = getOrCreateSheet(SHEET_CONFIG);
  ensureSheetHeadersAndValidation(cfgSheet, CONFIG_HEADERS, null);
  const lastRow = cfgSheet.getLastRow();
  const existingKeys = {};
  if (lastRow >= 2) {
    const rows = cfgSheet.getRange(2, 1, lastRow - 1, 3).getValues();
    for (let i = 0; i < rows.length; i++) {
      const k = String(rows[i][0] || '').trim().toUpperCase();
      if (k) existingKeys[k] = true;
    }
  }
  for (let i = 0; i < DEFAULT_CONFIG_ROWS.length; i++) {
    const def = DEFAULT_CONFIG_ROWS[i];
    if (!existingKeys[def[0]]) {
      cfgSheet.appendRow(def);
    }
  }
  return cfgSheet;
}

function setupScoreboardSheet() {
  const subSheet = getOrCreateSheet(SHEET_SUBMISSIONS);
  ensureSheetHeadersAndValidation(subSheet, SUBMISSION_HEADERS, 'C2:C2000');

  const revSheet = getOrCreateSheet(SHEET_REVIEWS);
  ensureSheetHeadersAndValidation(revSheet, REVIEW_HEADERS, 'C2:C2000', function (s) {
    const resRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['OPEN', 'FIXED_IN_VERSION', 'WONTFIX'], true)
      .setAllowInvalid(false)
      .build();
    s.getRange('O2:O2000').setDataValidation(resRule);
  });

  ensureConfigTab();
}

function parseBooleanConfig(raw, fallback) {
  if (raw === true || raw === false) return raw;
  const norm = String(raw === null || raw === undefined ? '' : raw).trim().toUpperCase();
  if (norm === 'FALSE' || norm === '0' || norm === 'NO' || norm === 'OFF') return false;
  if (norm === 'TRUE' || norm === '1' || norm === 'YES' || norm === 'ON') return true;
  return fallback;
}

function getHubConfig() {
  const cache = CacheService.getScriptCache();
  try {
    const cached = cache.get(CACHE_KEY_CONFIG);
    if (cached) return JSON.parse(cached);
  } catch (_) {}

  const cfg = {
    autoApproveScores: true,
    acceptSubmissions: true,
    acceptReviews: true,
  };

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_CONFIG);
    if (sheet && sheet.getLastRow() >= 2) {
      const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues();
      for (let i = 0; i < rows.length; i++) {
        const k = String(rows[i][0] || '').trim().toUpperCase();
        const v = rows[i][1];
        if (k === 'AUTO_APPROVE_SCORES') cfg.autoApproveScores = parseBooleanConfig(v, true);
        if (k === 'ACCEPT_SUBMISSIONS') cfg.acceptSubmissions = parseBooleanConfig(v, true);
        if (k === 'ACCEPT_REVIEWS') cfg.acceptReviews = parseBooleanConfig(v, true);
      }
    }
    cache.put(CACHE_KEY_CONFIG, JSON.stringify(cfg), CONFIG_TTL_SECONDS);
  } catch (_) {}

  return cfg;
}

function hasDisallowedText(text) {
  const clean = String(text || '').trim();
  if (!clean) return true;
  // Standard email check
  if (/\S+@\S+\.\S+/i.test(clean)) return true;
  // Obfuscated email check: user [at] domain [dot] com / user (at) domain.id / user at domain dot org
  if (
    /[a-z0-9._%+-]+\s*(?:\[\s*at\s*\]|\(\s*at\s*\)|\{\s*at\s*\}|\bat\b)\s*[a-z0-9-]+(?:\s*(?:\[\s*dot\s*\]|\(\s*dot\s*\)|\{\s*dot\s*\}|\bdot\b|\.)\s*[a-z0-9-]{2,})+/i.test(
      clean
    )
  ) {
    return true;
  }
  // Spaced / punctuated 8+ digit phone numbers or national IDs
  if (/\d{8,}/.test(clean.replace(/[\s\-()./+]/g, ''))) return true;
  // Full URLs & common messaging/shortlink domains (including bare t.me / wa.me / bit.ly)
  if (/(https?:\/\/|www\.|\bwa\.me\b|\bt\.me\b|\bbit\.ly\b|\btinyurl\.com\b)/i.test(clean)) return true;
  // Bare domain tokens (avoids decimals/version numbers via leading alpha segment + common TLDs)
  if (
    /\b[a-z0-9][a-z0-9-]{1,}\.(?:com|id|co\.id|or\.id|ac\.id|go\.id|net|org|io|xyz|info|biz|me|ly|gg|app|dev|site|online)\b/i.test(
      clean
    )
  ) {
    return true;
  }
  return ABUSE_WORD_REGEX.test(clean);
}

function isDisallowedAlias(alias) {
  const clean = String(alias || '').trim();
  if (!clean || clean.length > 24) return true;
  return hasDisallowedText(clean);
}

function checkHourlyRateLimits(sheet, aliasColIndex, cleanAlias, maxTabPerHour) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return { exceeded: false, tabCount: 0, aliasCount: 0 };
  const oneHourAgoMs = Date.now() - 3600 * 1000;
  const checkStart = Math.max(2, lastRow - RECENT_SCAN_ROWS);
  const numCols = Math.max(2, aliasColIndex);
  const recent = sheet.getRange(checkStart, 1, lastRow - checkStart + 1, numCols).getValues();
  let tabCount = 0;
  let aliasCount = 0;
  const targetAlias = String(cleanAlias || '').replace(/^'/, '').trim().toLowerCase();

  for (let i = 0; i < recent.length; i++) {
    const ts = Date.parse(String(recent[i][1]));
    if (!Number.isFinite(ts) || ts < oneHourAgoMs) continue;
    tabCount++;
    const rowAlias = String(recent[i][aliasColIndex - 1] || '').replace(/^'/, '').trim().toLowerCase();
    if (targetAlias && rowAlias === targetAlias) {
      aliasCount++;
    }
  }

  return {
    exceeded: tabCount >= maxTabPerHour || aliasCount >= MAX_PER_ALIAS_PER_HOUR,
    tabCount: tabCount,
    aliasCount: aliasCount,
  };
}

function checkDuplicateId(sheet, idVal) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  const checkStart = Math.max(2, lastRow - RECENT_SCAN_ROWS);
  const recent = sheet.getRange(checkStart, 1, lastRow - checkStart + 1, 1).getValues();
  for (let i = 0; i < recent.length; i++) {
    if (String(recent[i][0]) === idVal) return true;
  }
  return false;
}

function maybeInvalidateHubCache() {
  try {
    const cache = CacheService.getScriptCache();
    const now = Date.now();
    const lastMs = Number(cache.get(CACHE_KEY_LAST_INVALIDATION) || 0);
    if (!Number.isFinite(lastMs) || now - lastMs >= CACHE_INVALIDATION_COOLDOWN_MS) {
      cache.remove(CACHE_KEY_HUB);
      cache.put(CACHE_KEY_LAST_INVALIDATION, String(now), CONFIG_TTL_SECONDS);
      return true;
    }
  } catch (_) {}
  return false;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, status: 'INVALID_BODY', error: 'Empty request payload' });
    }
    const payload = JSON.parse(e.postData.contents);
    const reqType = String(payload.type || (payload.reviewId ? 'review' : 'score')).toLowerCase();

    const cfg = getHubConfig();
    if (reqType === 'review' && !cfg.acceptReviews) {
      return jsonResponse({ ok: false, status: 'PAUSED_BY_ADMIN', error: 'Review intake is temporarily paused.' });
    }
    if (reqType !== 'review' && !cfg.acceptSubmissions) {
      return jsonResponse({ ok: false, status: 'PAUSED_BY_ADMIN', error: 'Scoreboard intake is temporarily paused.' });
    }

    const trackId = String(payload.trackId || '').trim().toUpperCase();
    if (!/^[A-Z0-9-]{2,40}$/.test(trackId)) {
      return jsonResponse({ ok: false, status: 'INVALID_TRACK', error: 'Invalid trackId format' });
    }

    const isAnonymous = Boolean(payload.isAnonymous);
    const rawAlias = isAnonymous
      ? payload.alias && /^Learner-\d{4}$/.test(String(payload.alias))
        ? String(payload.alias)
        : 'Anonymous'
      : String(payload.alias || '');
    const alias = neutralizeFormula(rawAlias).slice(0, 24);
    if (!isAnonymous && isDisallowedAlias(alias.replace(/^'/, ''))) {
      return jsonResponse({ ok: false, status: 'INVALID_ALIAS', error: 'Alias rejected (PII/URL/abuse/length)' });
    }

    const trackTitle = neutralizeFormula(payload.trackTitle || trackId).slice(0, 100);
    const appVersion = neutralizeFormula(payload.appVersion || '1.0.11').slice(0, 20);
    const receivedAt = new Date().toISOString();

    if (reqType === 'review') {
      const revSheet = getOrCreateSheet(SHEET_REVIEWS);
      // Reviews col 10 is alias
      const revRates = checkHourlyRateLimits(revSheet, 10, alias, MAX_REVIEWS_PER_HOUR);
      if (revRates.exceeded) {
        return jsonResponse({ ok: false, status: 'RATE_LIMITED', error: 'Review hourly flood or alias cap reached' });
      }

      const reviewId = neutralizeFormula(payload.reviewId || '').slice(0, 80);
      if (!reviewId) {
        return jsonResponse({ ok: false, status: 'INVALID_REVIEW_ID', error: 'Missing reviewId' });
      }
      if (checkDuplicateId(revSheet, reviewId)) {
        return jsonResponse({ ok: true, status: 'PENDING', reviewId: reviewId, deduplicated: true });
      }

      const rating = Math.round(Number(payload.rating));
      if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
        return jsonResponse({ ok: false, status: 'INVALID_RATING', error: 'rating must be 1..5' });
      }

      const rawCategory = String(payload.category || 'GENERAL').trim().toUpperCase();
      const category = VALID_CATEGORIES.indexOf(rawCategory) !== -1 ? rawCategory : 'GENERAL';

      const rawQid = String(payload.questionId || '').trim().toUpperCase();
      if (rawQid && !/^[A-Z0-9-]{3,50}$/.test(rawQid)) {
        return jsonResponse({ ok: false, status: 'INVALID_QUESTION_ID', error: 'Invalid questionId format' });
      }

      const rawComment = String(payload.comment || '').replace(/[\r\n\t]+/g, ' ').trim();
      if (rawComment.length < 5 || rawComment.length > 500 || hasDisallowedText(rawComment)) {
        return jsonResponse({ ok: false, status: 'INVALID_COMMENT', error: 'Comment rejected (length/PII/URL/abuse)' });
      }
      const comment = neutralizeFormula(rawComment).slice(0, 500);

      revSheet.appendRow([
        reviewId,
        receivedAt,
        'PENDING',
        trackId,
        trackTitle,
        neutralizeFormula(rawQid),
        rating,
        category,
        comment,
        alias,
        isAnonymous,
        appVersion,
        'community_user_review',
        '',
        'OPEN',
        '',
      ]);

      return jsonResponse({ ok: true, status: 'PENDING', reviewId: reviewId });
    }

    const subSheet = getOrCreateSheet(SHEET_SUBMISSIONS);
    // Submissions col 4 is alias
    const subRates = checkHourlyRateLimits(subSheet, 4, alias, MAX_SCORES_PER_HOUR);
    if (subRates.exceeded) {
      return jsonResponse({ ok: false, status: 'RATE_LIMITED', error: 'Scoreboard hourly flood or alias cap reached' });
    }

    const submissionId = neutralizeFormula(payload.submissionId || '').slice(0, 80);
    if (!submissionId) {
      return jsonResponse({ ok: false, status: 'INVALID_SUBMISSION_ID', error: 'Missing submissionId' });
    }
    const targetSubStatus = cfg.autoApproveScores ? 'APPROVED' : 'PENDING';
    if (checkDuplicateId(subSheet, submissionId)) {
      return jsonResponse({ ok: true, status: targetSubStatus, submissionId: submissionId, deduplicated: true });
    }

    const totalQuestions = Math.floor(Number(payload.totalQuestions));
    const score = Math.floor(Number(payload.score));
    if (!Number.isFinite(totalQuestions) || totalQuestions < 1 || totalQuestions > 500) {
      return jsonResponse({ ok: false, status: 'INVALID_TOTAL', error: 'totalQuestions must be 1..500' });
    }
    if (!Number.isFinite(score) || score < 0 || score > totalQuestions) {
      return jsonResponse({ ok: false, status: 'INVALID_SCORE', error: 'score out of range' });
    }

    const mode = neutralizeFormula(payload.mode || 'practice').slice(0, 40);
    const level = neutralizeFormula(payload.level || 1).slice(0, 16);
    const completedAt = neutralizeFormula(payload.completedAt || receivedAt).slice(0, 32);
    const accuracyPct = Math.round((score / totalQuestions) * 1000) / 10;

    subSheet.appendRow([
      submissionId,
      receivedAt,
      targetSubStatus,
      alias,
      isAnonymous,
      trackId,
      trackTitle,
      level,
      mode,
      score,
      totalQuestions,
      accuracyPct,
      completedAt,
      appVersion,
      'self_reported_practice',
      '',
    ]);

    if (targetSubStatus === 'APPROVED') {
      maybeInvalidateHubCache();
    }

    return jsonResponse({ ok: true, status: targetSubStatus, submissionId: submissionId });
  } catch (err) {
    return jsonResponse({ ok: false, status: 'SERVER_ERROR', error: String(err && err.message ? err.message : err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

function readApprovedData() {
  const subSheet = getOrCreateSheet(SHEET_SUBMISSIONS);
  const subLast = subSheet.getLastRow();
  const scores = [];
  if (subLast >= 2) {
    const rows = subSheet.getRange(2, 1, subLast - 1, SUBMISSION_HEADERS.length).getValues();
    for (let i = rows.length - 1; i >= 0 && scores.length < MAX_FEED_RETURN; i--) {
      const r = rows[i];
      if (String(r[2]).trim().toUpperCase() !== 'APPROVED') continue;
      scores.push({
        alias: String(r[3] || 'Anonymous'),
        isAnonymous: Boolean(r[4]),
        trackId: String(r[5] || ''),
        trackTitle: String(r[6] || ''),
        level: r[7],
        mode: String(r[8] || 'practice'),
        score: Number(r[9]) || 0,
        totalQuestions: Number(r[10]) || 1,
        accuracyPct: Number(r[11]) || 0,
        completedAt: String(r[12] || ''),
        appVersion: String(r[13] || '1.0.11'),
        sourceTag: 'self_reported_practice',
      });
    }
  }

  const revSheet = getOrCreateSheet(SHEET_REVIEWS);
  const revLast = revSheet.getLastRow();
  const reviews = [];
  const summaryAcc = {};
  if (revLast >= 2) {
    const rRows = revSheet.getRange(2, 1, revLast - 1, REVIEW_HEADERS.length).getValues();
    for (let i = rRows.length - 1; i >= 0; i--) {
      const r = rRows[i];
      if (String(r[2]).trim().toUpperCase() !== 'APPROVED') continue;
      const tid = String(r[3] || '');
      const rating = Math.max(1, Math.min(5, Math.round(Number(r[6]) || 5)));
      if (!summaryAcc[tid]) {
        summaryAcc[tid] = { sum: 0, count: 0, distribution: { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 } };
      }
      summaryAcc[tid].sum += rating;
      summaryAcc[tid].count += 1;
      summaryAcc[tid].distribution[String(rating)] = (summaryAcc[tid].distribution[String(rating)] || 0) + 1;

      if (reviews.length < MAX_FEED_RETURN) {
        reviews.push({
          alias: String(r[9] || 'Anonymous'),
          isAnonymous: Boolean(r[10]),
          trackId: tid,
          trackTitle: String(r[4] || tid),
          questionId: String(r[5] || ''),
          rating: rating,
          category: String(r[7] || 'GENERAL'),
          comment: String(r[8] || ''),
          createdAt: String(r[1] || ''),
          appVersion: String(r[11] || '1.0.11'),
          sourceTag: 'community_user_review',
          resolutionStatus: String(r[14] || 'OPEN'),
          resolvedNote: String(r[15] || ''),
        });
      }
    }
  }

  const ratingSummaries = {};
  Object.keys(summaryAcc).forEach(function (tid) {
    const v = summaryAcc[tid];
    ratingSummaries[tid] = {
      avgRating: Math.round((v.sum / v.count) * 10) / 10,
      count: v.count,
      distribution: v.distribution,
    };
  });

  return {
    updatedAt: new Date().toISOString(),
    totalApproved: scores.length,
    items: scores,
    scores: scores,
    reviews: reviews,
    ratingSummaries: ratingSummaries,
  };
}

function doGet(e) {
  const cache = CacheService.getScriptCache();
  let hubDataStr = cache.get(CACHE_KEY_HUB);
  if (!hubDataStr) {
    hubDataStr = JSON.stringify(readApprovedData());
    cache.put(CACHE_KEY_HUB, hubDataStr, CACHE_TTL_SECONDS);
  }

  const typeParam = e && e.parameter && e.parameter.type ? String(e.parameter.type).toLowerCase() : '';
  const trackParam = e && e.parameter && e.parameter.trackId ? String(e.parameter.trackId).trim().toUpperCase() : '';

  if (!typeParam && !trackParam) {
    return ContentService.createTextOutput(hubDataStr).setMimeType(ContentService.MimeType.JSON);
  }

  const hub = JSON.parse(hubDataStr);
  if (typeParam === 'scores') {
    const filteredScores = trackParam
      ? hub.scores.filter(function (s) { return s.trackId === trackParam; })
      : hub.scores;
    return jsonResponse({ updatedAt: hub.updatedAt, totalApproved: filteredScores.length, items: filteredScores, scores: filteredScores });
  }
  if (typeParam === 'reviews') {
    const filteredReviews = trackParam
      ? hub.reviews.filter(function (r) { return r.trackId === trackParam; })
      : hub.reviews;
    return jsonResponse({ updatedAt: hub.updatedAt, reviews: filteredReviews, ratingSummaries: hub.ratingSummaries });
  }
  if (typeParam === 'summary') {
    return jsonResponse({ updatedAt: hub.updatedAt, ratingSummaries: hub.ratingSummaries });
  }
  return ContentService.createTextOutput(hubDataStr).setMimeType(ContentService.MimeType.JSON);
}
