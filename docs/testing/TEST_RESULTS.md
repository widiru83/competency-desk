# Test Results — Competency Desk (`v1.0.11`)

All results reported below were observed directly from executed commands for `v1.0.11`:

## 1. Content QA, Audit & Package Build
- `pnpm validate:content`: **PASS** — `ALL 218 TRACK PACKS (10934 bilingual items, worst bias 28%) PASSED STRUCTURAL, DUPLICATE & BIAS GATES.`
- `pnpm audit:academic`: **PASS** — `10934 items across 218 tracks | errors=0 | nearDups=0 | dupRefSections=10500 (210 tracks) | distBoilerplateTracks=210 (crossTrackPatterns=749)`.
- **8 Deep-Curated Tracks (`434` items)**: `dupSec=0`, `repDec=0`, `dupRP=0`, `maxStemOpener5Count=1 <= 2`, `bleed=0`, `boilerplate=0`, `0` exam-outline domain leaks in `verifiedClause`, `maxBias <= 28%`.
- `SENIOR-BA` (`50` items): `12` items cleaned of strawman distractors (`SBA-0001`, `0004`, `0022`, `0023`, `0024`, `0030`, `0036`, `0041`, `0043`, `0044`, `0049`, `0050`, each `version: '1.0.1'`).

## 2. Static Checks, Security & Unit/Integration Suite
- `pnpm typecheck` (`tsc --noEmit`): **PASS** (`0` errors)
- `pnpm lint` (`eslint src scripts tests`): **PASS** (`0` errors)
- Expanded `src/` Security Scan: `0` unsafe sinks (`eval`, `new Function`, `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, string-arg timers) and `MISSING_NOOPENER_COUNT: 0` across all `target="_blank"` anchors.
- `pnpm test` (`vitest run`): **11 test files, `44 / 44` tests PASSED**:
  - `tests/academic/pilotPacks.test.ts` (1 test): decompresses and verifies SHA-256 + schema/reference/level integrity across all `218` `.json.gz` packs (`10,934` items).
  - `tests/unit/v1011Hardening.test.ts` (3 tests): verifies `Code.gs` v4 runtime `Config` kill-switch (`AUTO_APPROVE_SCORES`, `ACCEPT_SUBMISSIONS`, `ACCEPT_REVIEWS`), granular `30/20/5` hourly flood caps, throttled cache invalidation, obfuscated email + bare-domain filters (`assessment`/`class`/`v1.0.11` allowed), `SBA-0001` & `CISSP-0001` cleanup, `0` outline-domain `verifiedClause` leaks across `8` curated tracks, `PBJ-LKPP-L1-0001` ID `TPK` parity (`1.0.9`), `PMP-0050` (`1.0.1`), capitalized `BLUEPRINT_COVERAGE`, and modal submit button class.
  - `tests/unit/v1010Consolidated.test.ts` (4 tests), `tests/unit/v108Hardening.test.ts` (5 tests), `tests/unit/v107Hardening.test.ts` (4 tests), `tests/unit/v106Hardening.test.ts` (6 tests), `tests/unit/v105Hardening.test.ts` (5 tests), `tests/unit/highPriorityAudit.test.ts` (3 tests), `tests/unit/examEngine.test.ts` (6 tests), `tests/unit/remediationAndMigration.test.ts` (3 tests), `tests/security/cryptoAndSafety.test.ts` (4 tests).

## 3. Production Build & 4-Browser E2E Tests
- `pnpm build`: **PASS** (`161.04 kB` initial JS gzip, PWA precache `44 entries / 2003.97 KiB`, `dist/` `12,571,743 B`, `ZERO_SME_SCREENSHOT_LEAK`, `ZERO_LEAK_IN_SW`).
- `pnpm test:e2e`: **8 / 8 PASSED** across `chromium`, `firefox`, `webkit`, and `mobile-chrome` (`1.0m`).
