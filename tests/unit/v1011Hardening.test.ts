import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { describe, it, expect } from 'vitest';
import { formatReferenceLabel } from '../../src/data/referenceCatalog';
import { auditQuestionBank } from '../../src/validation/questionValidator';

const ROOT = path.resolve(__dirname, '../..');

function readPack(slug: string) {
  const gzPath = path.join(ROOT, 'public/question-packs', slug, 'questions-v1.0.11.json.gz');
  return JSON.parse(zlib.gunzipSync(fs.readFileSync(gzPath)).toString('utf8'));
}

function createGasRuntime() {
  const code = fs.readFileSync(path.join(ROOT, 'docs/integrations/gsheet-scoreboard/Code.gs'), 'utf8');
  const sheets = new Map<string, { name: string; rows: unknown[][] }>();
  const cacheStore = new Map<string, string>();

  function makeSheetObj(name: string) {
    if (!sheets.has(name)) {
      sheets.set(name, { name, rows: [] });
    }
    const entry = sheets.get(name)!;
    return {
      getLastRow: () => entry.rows.length,
      setFrozenRows: () => {},
      appendRow: (row: unknown[]) => {
        entry.rows.push([...row]);
      },
      getRange: (startRow: number, startCol: number, numRows: number, numCols: number) => ({
        getValues: () => {
          const out: unknown[][] = [];
          for (let r = startRow - 1; r < startRow - 1 + numRows; r++) {
            const srcRow = entry.rows[r] || [];
            const sliced: unknown[] = [];
            for (let c = startCol - 1; c < startCol - 1 + numCols; c++) {
              sliced.push(srcRow[c] ?? '');
            }
            out.push(sliced);
          }
          return out;
        },
        setValues: (vals: unknown[][]) => {
          for (let i = 0; i < vals.length; i++) {
            const rowIdx = startRow - 1 + i;
            if (!entry.rows[rowIdx]) entry.rows[rowIdx] = [];
            for (let j = 0; j < vals[i]!.length; j++) {
              entry.rows[rowIdx]![startCol - 1 + j] = vals[i]![j];
            }
          }
        },
        setFontWeight: function () {
          return this;
        },
        setBackground: function () {
          return this;
        },
        setFontColor: function () {
          return this;
        },
        setDataValidation: () => {},
      }),
    };
  }

  const sandbox: Record<string, unknown> = {
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({
        getSheetByName: (name: string) => (sheets.has(name) ? makeSheetObj(name) : null),
        insertSheet: (name: string) => makeSheetObj(name),
      }),
      newDataValidation: () => ({
        requireValueInList: function () {
          return this;
        },
        setAllowInvalid: function () {
          return this;
        },
        build: () => ({}),
      }),
    },
    LockService: {
      getScriptLock: () => ({
        waitLock: () => {},
        releaseLock: () => {},
      }),
    },
    CacheService: {
      getScriptCache: () => ({
        get: (k: string) => cacheStore.get(k) ?? null,
        put: (k: string, v: string) => cacheStore.set(k, v),
        remove: (k: string) => cacheStore.delete(k),
      }),
    },
    ContentService: {
      MimeType: { JSON: 'application/json' },
      createTextOutput: (txt: string) => ({
        text: txt,
        setMimeType: () => ({ getContent: () => txt }),
      }),
    },
    Date,
    Math,
    JSON,
    Number,
    String,
    Boolean,
    Array,
    Object,
    RegExp,
  };

  const context = vm.createContext(sandbox);
  vm.runInContext(code, context);
  return { context, sheets, cacheStore };
}

describe('v1.0.11 Targeted Hardening: Code.gs Kill-Switch/Anti-Spam, SBA/CISSP Cleanup & UI Polish', () => {
  it('hardens Code.gs with obfuscated email + bare-domain filters, formula neutralization, and keeps technical text allowed', () => {
    const { context } = createGasRuntime();
    const hasDisallowed = context.hasDisallowedText as (s: string) => boolean;
    const neutralize = context.neutralizeFormula as (s: string) => string;

    // Rejects obfuscated emails & bare domains & spaced phones & abuse words
    expect(hasDisallowed('contact user [at] gmail [dot] com please')).toBe(true);
    expect(hasDisallowed('reach nama (at) company.co.id')).toBe(true);
    expect(hasDisallowed('send info at bar dot org')).toBe(true);
    expect(hasDisallowed('visit promo-site.com or wa.me/628123')).toBe(true);
    expect(hasDisallowed('join t.me or evil.co.id')).toBe(true);
    expect(hasDisallowed('call 0812 3456 7890 now')).toBe(true);
    expect(hasDisallowed('slot88 promo terbaik')).toBe(true);

    // Allows legitimate technical comments including "assessment", "class", version numbers, and "at" in prose
    expect(hasDisallowed('Excellent assessment question for PMBOK 8th Ed. v1.0.11 coverage.')).toBe(false);
    expect(hasDisallowed('Check pass cutoff 70% at class diagram review.')).toBe(false);
    expect(hasDisallowed('Compare Next.js app behavior with local IndexedDB flow.')).toBe(false);

    // Formula neutralization
    expect(neutralize('=CMD()')).toBe("'=CMD()");
    expect(neutralize('+123')).toBe("'+123");
    expect(neutralize('-10')).toBe("'-10");
    expect(neutralize('@SUM(A1)')).toBe("'@SUM(A1)");
  });

  it('executes Config tab runtime kill-switches, granular 30/20/5 rate limits, and throttled cache invalidation in Code.gs', () => {
    const { context, sheets, cacheStore } = createGasRuntime();
    const setup = context.setupScoreboardSheet as () => void;
    const doPost = context.doPost as (e: { postData: { contents: string } }) => { getContent: () => string };
    const doGet = context.doGet as (e?: unknown) => { getContent: () => string };

    setup();
    expect(sheets.has('Submissions')).toBe(true);
    expect(sheets.has('Reviews')).toBe(true);
    expect(sheets.has('Config')).toBe(true);

    // 1. Default auto-APPROVED submission works and primes/throttles cache
    const res1 = JSON.parse(
      doPost({
        postData: {
          contents: JSON.stringify({
            type: 'score',
            submissionId: 'sub-1',
            trackId: 'PMP',
            alias: 'Budi',
            isAnonymous: false,
            score: 40,
            totalQuestions: 50,
          }),
        },
      }).getContent()
    );
    expect(res1.status).toBe('APPROVED');
    expect(cacheStore.has('cd_hub_last_invalidation_ms')).toBe(true);

    // 2. Per-alias hourly limit (MAX_PER_ALIAS_PER_HOUR = 5): 6th submission from same alias rejects
    for (let i = 2; i <= 5; i++) {
      const okRes = JSON.parse(
        doPost({
          postData: {
            contents: JSON.stringify({
              type: 'score',
              submissionId: `sub-${i}`,
              trackId: 'PMP',
              alias: 'Budi',
              isAnonymous: false,
              score: 40,
              totalQuestions: 50,
            }),
          },
        }).getContent()
      );
      expect(okRes.status).toBe('APPROVED');
    }
    const rateLimited = JSON.parse(
      doPost({
        postData: {
          contents: JSON.stringify({
            type: 'score',
            submissionId: 'sub-6',
            trackId: 'PMP',
            alias: 'Budi',
            isAnonymous: false,
            score: 40,
            totalQuestions: 50,
          }),
        },
      }).getContent()
    );
    expect(rateLimited.status).toBe('RATE_LIMITED');

    // 3. Toggle AUTO_APPROVE_SCORES = FALSE (after config cache expiry) -> routes to PENDING
    const cfgRows = sheets.get('Config')!.rows;
    cfgRows[1]![1] = 'FALSE';
    cacheStore.delete('cd_hub_config_v1');
    const pendingRes = JSON.parse(
      doPost({
        postData: {
          contents: JSON.stringify({
            type: 'score',
            submissionId: 'sub-pending',
            trackId: 'CISSP',
            alias: 'Siti',
            isAnonymous: false,
            score: 35,
            totalQuestions: 50,
          }),
        },
      }).getContent()
    );
    expect(pendingRes.status).toBe('PENDING');

    const feed = JSON.parse(doGet().getContent());
    expect(feed.scores.some((s: { alias: string }) => s.alias === 'Siti')).toBe(false);

    // 4. Toggle ACCEPT_SUBMISSIONS = FALSE & ACCEPT_REVIEWS = FALSE -> kill-switches pause intake
    cfgRows[2]![1] = 'FALSE';
    cfgRows[3]![1] = 'FALSE';
    cacheStore.delete('cd_hub_config_v1');
    const pausedScore = JSON.parse(
      doPost({
        postData: {
          contents: JSON.stringify({
            type: 'score',
            submissionId: 'sub-paused',
            trackId: 'CISSP',
            alias: 'Ani',
            isAnonymous: false,
            score: 35,
            totalQuestions: 50,
          }),
        },
      }).getContent()
    );
    const pausedReview = JSON.parse(
      doPost({
        postData: {
          contents: JSON.stringify({
            type: 'review',
            reviewId: 'rev-paused',
            trackId: 'PMP',
            rating: 5,
            category: 'GENERAL',
            comment: 'Great questions for PMP prep.',
            alias: 'Ani',
            isAnonymous: false,
          }),
        },
      }).getContent()
    );
    expect(pausedScore.status).toBe('PAUSED_BY_ADMIN');
    expect(pausedReview.status).toBe('PAUSED_BY_ADMIN');
  });

  it('verifies SBA-0001 distractor cleanup, CISSP-0001 verifiedClause fix, zero domain leaks across 8 curated packs, and UI polish', () => {
    const sbaPack = readPack('senior-ba');
    const sbaQa = auditQuestionBank('SENIOR-BA', sbaPack.questions);
    expect(sbaQa.structuralErrors).toHaveLength(0);
    expect(sbaQa.nearDuplicates).toHaveLength(0);
    expect(sbaQa.maxBiasPct).toBeLessThan(30);
    expect(sbaQa.duplicateReferenceSectionCount).toBe(0);
    expect(sbaQa.boilerplateFieldHits).toBe(0);

    const sba1 = sbaPack.questions.find((q: { id: string }) => q.id === 'SBA-0001');
    expect(sba1.version).toBe('1.0.1');
    const sba1Text = JSON.stringify(sba1.options);
    expect(sba1Text).not.toContain('Skipping stakeholder analysis completely');
    expect(sba1Text).not.toContain('Freezing the requirements repository for 12 months');

    const cisspPack = readPack('cissp');
    const cissp1 = cisspPack.questions.find((q: { id: string }) => q.id === 'CISSP-0001');
    const nistMap = cissp1.referenceMappings.find(
      (m: { referenceId: string }) => m.referenceId === 'REF-NIST-SP800-30R1'
    );
    expect(nistMap.verifiedClause).toBeNull();

    // Verify 0 exam-outline domain leaks inside verifiedClause across ALL 8 curated tracks
    for (const slug of [
      'pmp',
      'psm-ii',
      'cissp',
      'senior-ba',
      'strategic-comm',
      'pbj-lkpp-l1',
      'uu-pdp-dpo',
      'tax-brevet-ab',
    ]) {
      const pack = readPack(slug);
      for (const q of pack.questions) {
        for (const m of q.referenceMappings || []) {
          if (m.verifiedClause) {
            expect(m.verifiedClause).not.toMatch(
              /^(Domain\s+\d+|People Domain|Process Domain|Business Environment Domain)\b/i
            );
          }
        }
      }
    }

    const pbjPack = readPack('pbj-lkpp-l1');
    const pbj1 = pbjPack.questions.find((q: { id: string }) => q.id === 'PBJ-LKPP-L1-0001');
    expect(pbj1.version).toBe('1.0.9');
    expect(pbj1.options[3].distractorRationale.id).toContain('TPK');

    const pmpPack = readPack('pmp');
    const pmp50 = pmpPack.questions.find((q: { id: string }) => q.id === 'PMP-0050');
    expect(pmp50.version).toBe('1.0.1');

    const psmPack = readPack('psm-ii');
    const psm1 = psmPack.questions.find((q: { id: string }) => q.id === 'PSM2-0001');
    const bpMap = psm1.referenceMappings.find((m: { sourceRole: string }) => m.sourceRole === 'BLUEPRINT_COVERAGE');
    expect(bpMap.relevantSection.startsWith('Empiricism —')).toBe(true);
    expect(formatReferenceLabel('empiricism — Transparency & Definition of Done')).toBe(
      'Empiricism — Transparency & Definition of Done'
    );

    const examPageSrc = fs.readFileSync(path.join(ROOT, 'src/pages/ExamSimulatorPage.tsx'), 'utf8');
    expect(examPageSrc).not.toContain(
      'onClick={() => void finalizeExam(activeSession, false)}\n                  className="rounded-xl bg-emerald-700'
    );
  });
});
