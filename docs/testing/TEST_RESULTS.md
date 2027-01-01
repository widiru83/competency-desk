# Test Results — Competency Desk (`v1.9.0`)

All results reported below were observed directly from executed commands for `v1.9.0`:

## 1. Content QA, Audit & Package Build
- `pnpm validate:content`: **PASS** — `ALL 218 TRACK PACKS (10934 bilingual items, worst bias 28%) PASSED STRUCTURAL, DUPLICATE & BIAS GATES.`
- `pnpm audit:academic`: **PASS** — `10934 items across 218 tracks | errors=0 | nearDups=0 | dupRefSections=7200 (144 tracks) | distBoilerplateTracks=144 (crossTrackPatterns=632)`.
- **74 Deep-Curated Tracks (`3,734` items)**: `dupSec=0`, `repDec=0`, `dupRP=0`, `maxStemOpener5Count <= 2` (`1` across all 5 Wave 10 tracks), `crossReuse=0`, `bleed=0`, `boilerplate=0`, `0` exam-outline or unverified `verifiedClause` leaks, `maxBias <= 28%` (`26–28%` across all 5 Wave 10 tracks; `Longest EN <= 12`, `Longest ID <= 13`, `Shortest EN <= 13`, `medianOptionLengthRatio=0.95..1.00`).

## 2. Static Checks, Security & Unit/Integration Suite
- `pnpm typecheck` (`tsc --noEmit`): **PASS** (`0` errors)
- `pnpm lint` (`eslint src scripts tests`): **PASS** (`0` errors)
- `pnpm vitest run`: **22 test files, `78 / 78` tests PASSED**:
  - `tests/academic/pilotPacks.test.ts` (1 test): decompresses and verifies SHA-256 + schema/reference/level integrity across all `218` `.json.gz` packs (`10,934` items).
  - `tests/unit/v190Wave10Curated.test.ts` (3 tests): verifies all `74` Deep-Curated tracks (`3,734` items), `144` Template Draft tracks (`7,200` items), `0 / 10,934` promoted, `1` primary ref with `verifiedClause === null` on Wave 10 tracks (`STRAT-PROC`, `CONTRACT-MGMT`, `ENT-INFOSEC`, `IIBA-AAC`, `MS-BA-CERT`), and `<TrackMaturityBadge />` on `STRAT-PROC` vs `GOOGLE-BI`.
  - `tests/unit/v180Wave9Curated.test.ts` (3 tests), `tests/unit/v170Wave8Curated.test.ts` (3 tests), `tests/unit/v160Wave7Curated.test.ts` (3 tests), `tests/unit/v150Wave6Curated.test.ts` (3 tests), `tests/unit/v140Wave5Curated.test.ts` (3 tests), `tests/unit/v130Wave4Curated.test.ts` (3 tests), `tests/unit/v120Wave3Curated.test.ts` (4 tests), `tests/unit/v110Wave2Curated.test.ts` (3 tests), `tests/unit/v1011Hardening.test.ts` (3 tests), `tests/unit/v1010Consolidated.test.ts` (4 tests), `tests/unit/v108Hardening.test.ts` (5 tests), `tests/unit/v107Hardening.test.ts` (4 tests), `tests/unit/v106Hardening.test.ts` (6 tests), `tests/unit/v105Hardening.test.ts` (5 tests), `tests/unit/highPriorityAudit.test.ts` (3 tests), `tests/unit/examEngine.test.ts` (6 tests), `tests/unit/remediationAndMigration.test.ts` (3 tests), `tests/unit/examIntegrity.test.ts` (4 tests), `tests/security/cryptoAndSafety.test.ts` (4 tests), plus existing splash/UI coverage.

## 3. Production Build & 4-Browser E2E Tests
- `pnpm build`: **PASS** (`165.87 kB` initial JS gzip, PWA precache `45 entries / 2523.58 KiB`, `dist/` `17,087,558 B` / `920` files, zero `sme-review-packs` leaks in `dist/` and `dist/sw.js`).
- `pnpm test:e2e`: **12 / 12 PASSED** across `chromium`, `firefox`, `webkit`, and `mobile-chrome` (`1.8m`).
