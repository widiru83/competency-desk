# Regression Test Results (`v1.0.6`)

Verification gates executed against final `v1.0.6` source code, `.json.gz` packages, and production `dist/` artifacts:

- **`pnpm validate:content`:** PASS — All `218` tracks (`10,934` bilingual items), `structuralErrors = 0`, `nearDuplicates = 0`, valid SHA-256 checksums across all `218` `.json.gz` files, worst heuristic bias **`28%`** (`0` tracks `>= 30%`, well below `< 35%`).
- **`pnpm audit:academic`:** PASS — `errors = 0`, `nearDups = 0`; **`8` non-templated tracks clean (`repDec=0`, `repOpener=0`, `templateRepetitionWarning=false`)** covering the `5` original pilot tracks plus Wave 1B `PBJ-LKPP-L1`, `UU-PDP-DPO`, and `TAX-BREVET-AB`; `210` remaining generated tracks flagged honestly with `templateRepetitionWarning = true`.
- **`pnpm typecheck` (`tsc --noEmit`) & `pnpm lint` (`eslint src scripts tests`):** PASS (`0` errors, `0` warnings).
- **`pnpm test` (`vitest run`):** **6 test files, 25/25 tests PASSED**:
  - `tests/unit/examEngine.test.ts` (`6/6`)
  - `tests/unit/v105Hardening.test.ts` (`5/5`)
  - `tests/unit/v106Hardening.test.ts` (`6/6`): 2026 citations (`OWASP Aug 3 2026`, `POJK 13/2021` `Pasal 37 huruf c`, `PMK 11/2025`, `PMK 53/2025`, `PER-12/PJ/2026`, `PMBOK 8` Errata p. 46 & p. 185, `PP 33/2026`), `PBJ-LKPP-L1` / `UU-PDP-DPO` / `TAX-BREVET-AB` `repDec=0` & `repOpener=0` & `bias<30%` & zero `"retail omnichannel"` bleed, `import-sme-pack.mjs` dry-run/fail-closed metadata/AI-rejection/`--po-signoff`/L1-diff checks strictly inside tmp fixtures, confirmation `0/10,934` live items promoted out of `PENDING_REVIEW`, `MAX_SIMILARITY_ITEMS = 600` truncation warning at `N=605`, and `v1.0.5 -> v1.0.6` user data preservation.
  - `tests/unit/remediationAndMigration.test.ts` (`3/3`)
  - `tests/security/cryptoAndSafety.test.ts` (`4/4`)
  - `tests/academic/pilotPacks.test.ts` (`1/1`)
- **`pnpm test:e2e` (`playwright test --reporter=list`):** **8/8 PASSED** across Chromium, Firefox, WebKit, and Mobile Chrome.
- **`node tests/performance/browser-benchmark.mjs`:** Chromium desktop + `390x844` mobile + WebKit IndexedDB ingestion across `10,934` actual records (`8,576 B` avg; `3,179 ms` Chromium / `4,170.6 ms` WebKit; `245.0 MB` Chromium heap) + realistic `8,501 B` scaling up to `100,000` records (`1,968.6 ms` write, `12.8 ms` 500-row read, `272.0 MB` heap, `551.76 MB` disk, `errorNote = null`).
