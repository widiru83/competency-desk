# Test Results — Competency Desk (`v1.4.0`)

All results reported below were observed directly from executed commands for `v1.4.0`:

## 1. Content QA, Audit & Package Build
- `pnpm validate:content`: **PASS** — `ALL 218 TRACK PACKS (10934 bilingual items, worst bias 28%) PASSED STRUCTURAL, DUPLICATE & BIAS GATES.`
- `pnpm audit:academic`: **PASS** — `10934 items across 218 tracks | errors=0 | nearDups=0 | dupRefSections=8450 (169 tracks) | distBoilerplateTracks=169 (crossTrackPatterns=692)`.
- **49 Deep-Curated Tracks (`2,484` items)**: `dupSec=0`, `repDec=0`, `dupRP=0`, `maxStemOpener5Count <= 2` (`1` across all 5 Wave 5 tracks), `crossReuse=0`, `bleed=0`, `boilerplate=0`, `0` exam-outline or unverified `verifiedClause` leaks, `maxBias <= 28%`.

## 2. Static Checks, Security & Unit/Integration Suite
- `pnpm typecheck` (`tsc --noEmit`): **PASS** (`0` errors)
- `pnpm lint` (`eslint src scripts tests`): **PASS** (`0` errors)
- `pnpm vitest run`: **16 test files, `61 / 61` tests PASSED**:
  - `tests/academic/pilotPacks.test.ts` (1 test): decompresses and verifies SHA-256 + schema/reference/level integrity across all `218` `.json.gz` packs (`10,934` items).
  - `tests/unit/v140Wave5Curated.test.ts` (3 tests): verifies all `49` Deep-Curated tracks (`2,484` items), `169` Template Draft tracks (`8,450` items), `0 / 10,934` promoted, `1` primary ref with `verifiedClause === null` on Wave 5 tracks (`PgMP`, `PfMP`, `PMI-SP`, `PMI-PBA`, `ISACA-CRISC`), and `<TrackMaturityBadge />` on `PgMP` vs `PMI-CP`.
  - `tests/unit/v130Wave4Curated.test.ts` (3 tests), `tests/unit/v120Wave3Curated.test.ts` (4 tests), `tests/unit/v110Wave2Curated.test.ts` (3 tests), `tests/unit/v1011Hardening.test.ts` (3 tests), `tests/unit/v1010Consolidated.test.ts` (4 tests), `tests/unit/v108Hardening.test.ts` (5 tests), `tests/unit/v107Hardening.test.ts` (4 tests), `tests/unit/v106Hardening.test.ts` (6 tests), `tests/unit/v105Hardening.test.ts` (5 tests), `tests/unit/highPriorityAudit.test.ts` (3 tests), `tests/unit/examEngine.test.ts` (6 tests), `tests/unit/remediationAndMigration.test.ts` (3 tests), `tests/unit/examIntegrity.test.ts` (4 tests), `tests/security/cryptoAndSafety.test.ts` (4 tests).

## 3. Production Build & 4-Browser E2E Tests
- `pnpm build`: **PASS** (`164.42 kB` initial JS gzip, PWA precache `44 entries / 2024.24 KiB`, `dist/` `14,954,889 B` / `916` files, zero `sme-review-packs` leaks in `dist/` and `dist/sw.js`).
- `pnpm test:e2e`: **8 / 8 PASSED** across `chromium`, `firefox`, `webkit`, and `mobile-chrome` (`1.1m`).
