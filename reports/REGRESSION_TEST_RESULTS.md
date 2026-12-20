# Regression Test Results (`v1.0.0-rc.2`)

Every test suite below ran directly against final `v1.0.0-rc.2` source & rebuilt `.json.gz` / `dist/` outputs with **zero failures**:

- **`pnpm validate:content`:** PASS (`PMP` `72`, `PSM-II` `62`, `CISSP` `50`, `SENIOR-BA` `50`, `STRATEGIC-COMM` `50`; `0` errors, `0` near-dups, max heuristic bias `34%` across 12 checks including Absolute Wording).
- **`pnpm build:packs`:** PASS — All 5 packs rebuilt cleanly (`368eb49acf711274...` `PMP`, `8efe803819f9c5c0...` `PSM-II`, `bc659ef6545cfde4...` `CISSP`, `af84dc095b2db28b...` `SENIOR-BA`, `d70378f4e5cf42c0...` `STRATEGIC-COMM`) plus `reference-registry.json` (`27` normalized entries).
- **`pnpm typecheck` (`tsc --noEmit`) & `pnpm lint` (`eslint src scripts tests`):** PASS (`0` errors, `0` warnings).
- **`pnpm test` (`vitest run`):** **4 files, 14/14 tests PASSED** (`749 ms`):
  - `tests/unit/examEngine.test.ts` (`6/6`): 200-track catalog integrity, strict no-borrowing domain quota test, wrong-level & unreviewed pool certificate refusal, exact L1–L5 boundary tests (`34/50` FAIL vs `35/50` PASS, `56/75` vs `57/75`, `79/100` vs `80/100`, `106/125` vs `107/125`, `134/150` vs `135/150`), `35 correct + 15 unanswered` incomplete refusal, PMP `165/205/130` allocation, rule-based weak-domain recommendations with small-sample caution, and Formula Lab baseline checks.
  - `tests/unit/remediationAndMigration.test.ts` (`3/3`): Separated framework editions, rejection of blueprint-only justification, and non-destructive Dexie `v1 → v2` migration preserving user profile & legacy `rc.1` certificates while initializing Knowledge Library tables.
  - `tests/security/cryptoAndSafety.test.ts` (`4/4`): Safe arithmetic injection rejection, prototype pollution stripping, AES-256-GCM encrypted backup export/restore & wrong password rejection, social privacy defaults & offline captions.
  - `tests/academic/pilotPacks.test.ts` (`1/1`): SHA-256 integrity, substantive reference mapping (`284/284`), `0` fake independent reviews, genuine multi-level cognitive diversity, and 10-field quantitative breakdown on all `20` math items across all `.json.gz` packages.
- **`pnpm build`:** PASS (`index-*.js` `325.48 kB` raw / `99.66 kB` gzipped; `58` precache entries).
- **`pnpm test:e2e` (`playwright test`):** **8/8 PASSED (`50.5 s`)** across `chromium`, `firefox`, `webkit`, and `mobile-chrome` (`Pixel 7`), verifying onboarding rejection, Knowledge Library offline notes & reading list, Study Mode 11-field panel, truthful `Level 1 Certificate Assessment Locked` on unreviewed pilot packs, reviewed L1 fixture certification + PDF/PNG export, and AES-256-GCM encrypted backup export.
- **`node tests/performance/browser-benchmark.mjs` (Chromium headless):** Cold load `619.9 ms`, Warm offline reload `19.9 ms`, `9.5 MB` JS heap & `6.4 ms` indexed retrieval up to `100,000` stored Chromium IndexedDB rows.
