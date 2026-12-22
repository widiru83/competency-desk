# Regression Test Results (`v1.0.5`)

All verification gates ran against final `v1.0.5` source code, `.json.gz` packages, and production `dist/` artifacts with **zero failures**:

- **`pnpm validate:content`:** PASS — All `218` tracks (`10,934` bilingual items), `structuralErrors = 0`, `nearDuplicates = 0`, valid SHA-256 checksums across all `218` `.json.gz` files, worst heuristic bias **`28%`** (`0` tracks `>= 30%`, well below `< 35%`).
- **`pnpm audit:academic`:** PASS — `errors = 0`, `nearDups = 0`; honestly reports `213` template-repetition warnings (`repDec = 37–41`, `repOpener = 15`) on generated non-pilot packs and `0` warnings on all `5` hand-authored pilot tracks.
- **`pnpm typecheck` (`tsc --noEmit`) & `pnpm lint` (`eslint src scripts tests`):** PASS (`0` errors, `0` warnings).
- **`pnpm test` (`vitest run`):** **5 test files, 19/19 tests PASSED**:
  - `tests/unit/examEngine.test.ts` (`6/6`): catalog taxonomy (`218` tracks), strict no-borrowing quotas, unreviewed pool refusal, exact `L1–L5` passing boundaries (`34/50` FAIL vs `35/50` PASS, `56/75`, `79/100`, `106/125`, `134/150`), and `35 correct + 15 unanswered` incomplete refusal.
  - `tests/unit/v105Hardening.test.ts` (`5/5`): `P0-02` L2–L5 lock on 50-item tracks, `P1-01` official simulation quota refusal, `src/` zero `eval`/`new Function`/`dangerouslySetInnerHTML` + `evaluateArithmeticExpression` safety, all 6 external 2026 standards & `PMK 131/2024` math, `v1.0.4 -> v1.0.5` profile/bookmark/note/certificate preservation, `BL-012` PII-free issue markdown/URL, and `export-sme-pack.mjs` verification.
  - `tests/unit/remediationAndMigration.test.ts` (`3/3`): edition separation, blueprint-only rejection, `v1 -> v2` Dexie migration.
  - `tests/security/cryptoAndSafety.test.ts` (`4/4`): RPN safety, prototype-pollution protection, AES-256-GCM encryption/decryption & wrong-password rejection, social privacy defaults.
  - `tests/academic/pilotPacks.test.ts` (`1/1`): SHA-256, cognitive tier integrity, substantive reference mapping, and zero fabricated reviews across all `218` `.json.gz` packs (`10,934` items).
- **`pnpm test:e2e` (`playwright test --reporter=list`):** **8/8 PASSED** across Chromium, Firefox, WebKit, and Mobile Chrome (including `M-02` Pre-Exam Practice Preview banner, Certificate Gallery lock notice, Settings privacy/backup warnings, and `BL-012` PII-free issue reporting).
- **`node tests/performance/browser-benchmark.mjs`:** Real Chromium IndexedDB ingestion & queries across all `10,934` actual records (`3,282.2 ms` ingest, `6.0 ms` Command Palette multi-word search, `244.6 MB` JS heap).
