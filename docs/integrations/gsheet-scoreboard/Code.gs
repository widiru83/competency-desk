/**
 * Competency Desk — Opt-In Community Scoreboard Backend (Google Apps Script)
 * Publisher: Widiru Studio | Zero-OPEX Serverless Moderation Queue
 *
 * Security & Privacy Properties:
 * - Zero PII collected (no email, phone, NIK, IP logging, or profile IDs).
 * - Incoming submissions passing server validation are automatically set to `APPROVED`
 *   (status column C retains `PENDING` / `APPROVED` / `REJECTED` dropdown for post-moderation).
 * - `doGet` returns ONLY `APPROVED` rows (never exposing `submissionId` or `moderatorNote`).
 * - Protects against CSV/Sheet formula injection (`=`, `+`, `-`, `@`, tab, CR).
 * - Includes LockService mutex, submissionId deduplication, and hourly rate cap.
 */

const SHEET_NAME = 'Submissions';
const CACHE_KEY_APPROVED = 'cd_approved_feed_v1';
const CACHE_TTL_SECONDS = 300;
const MAX_FEED_RETURN = 200;
const MAX_SUBMISSIONS_PER_HOUR = 100;

const HEADERS = [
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

const PROFANITY_BLOCKLIST = ['spam', 'scam', 'casino', 'judol', 'slot88', 'porn'];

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

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  return sheet;
}

function setupScoreboardSheet() {
  const sheet = getOrCreateSheet();
  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  if (firstRow[0] !== 'submissionId') {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#0d261e').setFontColor('#ffffff');
  }
  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['PENDING', 'APPROVED', 'REJECTED'], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange('C2:C2000').setDataValidation(rule);
}

function isDisallowedAlias(alias) {
  const clean = String(alias || '').trim();
  if (!clean || clean.length > 24) return true;
  if (/\S+@\S+\.\S+/i.test(clean)) return true;
  if (/\d{8,}/.test(clean.replace(/[\s\-().]/g, ''))) return true;
  if (/(https?:\/\/|www\.)/i.test(clean)) return true;
  const low = clean.toLowerCase();
  return PROFANITY_BLOCKLIST.some((w) => low.includes(w));
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, status: 'INVALID_BODY', error: 'Empty request payload' });
    }
    const payload = JSON.parse(e.postData.contents);

    const submissionId = neutralizeFormula(payload.submissionId || '').slice(0, 80);
    const trackId = String(payload.trackId || '').trim().toUpperCase();
    const isAnonymous = Boolean(payload.isAnonymous);
    const rawAlias = isAnonymous ? (payload.alias && /^Learner-\d{4}$/.test(String(payload.alias)) ? String(payload.alias) : 'Anonymous') : String(payload.alias || '');
    const alias = neutralizeFormula(rawAlias).slice(0, 24);
    const trackTitle = neutralizeFormula(payload.trackTitle || trackId).slice(0, 100);
    const mode = neutralizeFormula(payload.mode || 'practice').slice(0, 40);
    const level = neutralizeFormula(payload.level || 1).slice(0, 16);
    const totalQuestions = Math.floor(Number(payload.totalQuestions));
    const score = Math.floor(Number(payload.score));
    const completedAt = neutralizeFormula(payload.completedAt || new Date().toISOString()).slice(0, 32);
    const appVersion = neutralizeFormula(payload.appVersion || '1.0.8').slice(0, 20);
    const sourceTag = 'self_reported_practice';

    if (!submissionId) {
      return jsonResponse({ ok: false, status: 'INVALID_SUBMISSION_ID', error: 'Missing submissionId' });
    }
    if (!/^[A-Z0-9-]{2,40}$/.test(trackId)) {
      return jsonResponse({ ok: false, status: 'INVALID_TRACK', error: 'Invalid trackId format' });
    }
    if (!Number.isFinite(totalQuestions) || totalQuestions < 1 || totalQuestions > 500) {
      return jsonResponse({ ok: false, status: 'INVALID_TOTAL', error: 'totalQuestions must be 1..500' });
    }
    if (!Number.isFinite(score) || score < 0 || score > totalQuestions) {
      return jsonResponse({ ok: false, status: 'INVALID_SCORE', error: 'score out of range' });
    }
    if (!isAnonymous && isDisallowedAlias(alias.replace(/^'/, ''))) {
      return jsonResponse({ ok: false, status: 'INVALID_ALIAS', error: 'Alias rejected (PII/URL/profanity/length)' });
    }

    const sheet = getOrCreateSheet();
    const lastRow = sheet.getLastRow();

    // Check hourly rate brake & duplicate submissionId
    if (lastRow >= 2) {
      const oneHourAgoMs = Date.now() - 3600 * 1000;
      const checkStart = Math.max(2, lastRow - 500);
      const recent = sheet.getRange(checkStart, 1, lastRow - checkStart + 1, 2).getValues();
      let hourCount = 0;
      for (let i = 0; i < recent.length; i++) {
        if (String(recent[i][0]) === submissionId) {
          return jsonResponse({ ok: true, status: 'APPROVED', submissionId, deduplicated: true });
        }
        const ts = Date.parse(String(recent[i][1]));
        if (Number.isFinite(ts) && ts >= oneHourAgoMs) hourCount++;
      }
      if (hourCount >= MAX_SUBMISSIONS_PER_HOUR) {
        return jsonResponse({ ok: false, status: 'RATE_LIMITED', error: 'Hourly community queue cap reached' });
      }
    }

    const accuracyPct = Math.round((score / totalQuestions) * 1000) / 10;
    const receivedAt = new Date().toISOString();

    sheet.appendRow([
      submissionId,
      receivedAt,
      'APPROVED',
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
      sourceTag,
      '',
    ]);

    try {
      CacheService.getScriptCache().remove(CACHE_KEY_APPROVED);
    } catch (_) {}

    return jsonResponse({ ok: true, status: 'APPROVED', submissionId });
  } catch (err) {
    return jsonResponse({ ok: false, status: 'SERVER_ERROR', error: String(err && err.message ? err.message : err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

function doGet() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get(CACHE_KEY_APPROVED);
  if (cached) {
    return ContentService.createTextOutput(cached).setMimeType(ContentService.MimeType.JSON);
  }

  const sheet = getOrCreateSheet();
  const lastRow = sheet.getLastRow();
  const items = [];

  if (lastRow >= 2) {
    const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    for (let i = rows.length - 1; i >= 0 && items.length < MAX_FEED_RETURN; i--) {
      const r = rows[i];
      if (String(r[2]).trim().toUpperCase() !== 'APPROVED') continue;
      items.push({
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
        appVersion: String(r[13] || '1.0.8'),
        sourceTag: 'self_reported_practice',
      });
    }
  }

  const payloadStr = JSON.stringify({
    updatedAt: new Date().toISOString(),
    totalApproved: items.length,
    items,
  });
  cache.put(CACHE_KEY_APPROVED, payloadStr, CACHE_TTL_SECONDS);
  return ContentService.createTextOutput(payloadStr).setMimeType(ContentService.MimeType.JSON);
}
