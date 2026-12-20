# Test Results — Competency Desk `v1.0.0-rc.1`

All results reported below were observed directly from executed commands after final source changes:

## 1. Content QA & Pack Build (`pnpm validate:content && pnpm build:packs`)
- `PMP`: `72` items · `0` structural errors · `0` near-duplicates · max heuristic bias `27.78%` · SHA-256 verified (`70,864 B` gz / `247,180 B` raw)
- `PSM-II`: `62` items · `0` structural errors · `0` near-duplicates · max heuristic bias `31.15%` · SHA-256 verified (`57,030 B` gz / `209,417 B` raw)
- `CISSP`: `50` items · `0` structural errors · `0` near-duplicates · max heuristic bias `32%` · SHA-256 verified (`48,377 B` gz / `167,855 B` raw)
- `SENIOR-BA`: `50` items · `0` structural errors · `0` near-duplicates · max heuristic bias `34%` · SHA-256 verified (`47,199 B` gz / `162,042 B` raw)
- `STRATEGIC-COMM`: `50` items · `0` structural errors · `0` near-duplicates · max heuristic bias `32%` · SHA-256 verified (`47,677 B` gz / `162,061 B` raw)
- **Pilot Authored Total**: `284` independent bilingual pairs (`0` errors, `0` duplicates, all 11 bias strategies `<= 34%`).

## 2. Static Checks & Unit / Integration / Security Tests
- `pnpm typecheck` (`tsc --noEmit`): **PASS** (`0` errors)
- `pnpm lint` (`eslint src scripts tests`): **PASS** (`0` warnings/errors)
- `pnpm test` (`vitest run`): **3 test files, 12/12 tests PASSED**:
  - `tests/academic/pilotPacks.test.ts` (1 test): decompresses all 5 built `.json.gz` archives, verifies SHA-256 integrity and structural/bias QA gates.
  - `tests/unit/examEngine.test.ts` (7 tests): 200-track uniqueness, verified blueprint weights (`PMP`, `PgMP`, `PMI-CP`, `PMI-CPMAI`, `PRINCE2`, `PSM-II`, `DASM` legacy flag), mandatory PMP 500-item `33/41/26 -> 165/205/130` reconciliation (`500/500`), duplicate padding prohibition, unrounded passing boundary (`69%` fails `>=70%`), pretest exclusion, immutable certificate snapshots across profile renames, and Formula Lab baseline calculation verification.
  - `tests/security/cryptoAndSafety.test.ts` (4 tests): safe arithmetic parser injection rejection, prototype pollution stripping in `safeJsonParse`, PBKDF2 + AES-256-GCM encrypted `.enc.cdbackup` round-trip & wrong-password rejection, social privacy defaults & offline captions.

## 3. Cross-Browser & Offline E2E Tests (`pnpm test:e2e`)
- Executed against production `vite preview` build across **4 browser projects**: `chromium`, `firefox`, `webkit`, and `mobile-chrome` (`Pixel 7`).
- **8/8 PASSED** (`53.7s`):
  1. Onboarding whitespace rejection & profile persistence, live EN/ID toggle, `.json.gz` download + SHA-256 check, Level 1 session launch, built-in safe calculator, keyboard answer/flag, full reload resume recovery, exam submission & domain breakdown, and `context.setOffline(true)` reload verification.
  2. Full 50-question `PSM-II` Level 1 pass flow -> Certificate of Achievement issuance -> `Local Integrity SHA-256 Verified` -> Certificate PNG & A4 PDF downloads -> Social Media Card PNG download -> Formula Lab & Case Study Lab smoke checks -> Encrypted `.enc.cdbackup` download.
