# Test Results — Competency Desk (`v1.1.0`)

All results reported below were observed directly from executed commands for `v1.1.0`:

## 1. Content QA, Audit & Package Build
- `pnpm validate:content`: **PASS** — `ALL 218 TRACK PACKS (10934 bilingual items, worst bias 28%) PASSED STRUCTURAL, DUPLICATE & BIAS GATES.`
- `pnpm audit:academic`: **PASS** — `10934 items across 218 tracks | errors=0 | nearDups=0 | dupRefSections=9900 (198 tracks) | distBoilerplateTracks=198 (crossTrackPatterns=740)`.
- **20 Deep-Curated Tracks (`1,034` items)**: `dupSec=0`, `repDec=0`, `dupRP=0`, `maxStemOpener5Count <= 2`, `crossReuse=0`, `bleed=0`, `boilerplate=0`, `0` exam-outline or unverified NIST/OWASP/BABOK `verifiedClause` leaks, `maxBias <= 28%`.

## 2. Static Checks, Security & Unit/Integration Suite
- `pnpm typecheck` (`tsc --noEmit`): **PASS** (`0` errors)
- `pnpm lint` (`eslint src scripts tests`): **PASS** (`0` errors)
- Expanded `src/` Security Scan: `0` unsafe sinks (`eval`, `new Function`, `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`) and `missingNoopener: 0` across all `target="_blank"` anchors.
- `pnpm test` (`vitest run`): **12 test files, `47 / 47` tests PASSED**:
  - `tests/academic/pilotPacks.test.ts` (1 test): decompresses and verifies SHA-256 + schema/reference/level integrity across all `218` `.json.gz` packs (`10,934` items).
  - `tests/unit/v110Wave2Curated.test.ts` (3 tests): verifies all `20` Deep-Curated tracks (`1,034` items), `198` Template Draft tracks (`9,900` items), `REF-MS-PL300-LEARN` & zero `REF-IIBA-BABOK-V3` in `MS-PL-300`, `verifiedClause === null` for synthesized NIST CSF 2.0 / Crypto / AI RMF / OWASP ASVS-API labels, `0` Terraform `003` hits in `K8S-TERRAFORM-DEVOPS`, and `<TrackMaturityBadge />` on `KANBAN-PRO-PK1` vs `AZURE-AZ-104`.
  - `tests/unit/v1011Hardening.test.ts` (3 tests), `tests/unit/v1010Consolidated.test.ts` (4 tests), `tests/unit/v108Hardening.test.ts` (5 tests), `tests/unit/v107Hardening.test.ts` (4 tests), `tests/unit/v106Hardening.test.ts` (6 tests), `tests/unit/v105Hardening.test.ts` (5 tests), `tests/unit/highPriorityAudit.test.ts` (3 tests), `tests/unit/examEngine.test.ts` (6 tests), `tests/unit/remediationAndMigration.test.ts` (3 tests), `tests/security/cryptoAndSafety.test.ts` (4 tests).

## 3. Production Build & 4-Browser E2E Tests
- `pnpm build`: **PASS** (`161.48 kB` initial JS gzip, PWA precache `44 entries / 2006.26 KiB`, `dist/` `13,297,259 B`, `ZERO_SME_SCREENSHOT_LEAK`, `ZERO_LEAK_IN_SW`).
- `pnpm test:e2e`: **8 / 8 PASSED** across `chromium`, `firefox`, `webkit`, and `mobile-chrome` (`1.1m`).
