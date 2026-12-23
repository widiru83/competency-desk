# Release Readiness Assessment (`v1.0.11`)

- **Baseline & Rollback**: Builds on `v1.0.10` (`8d029cf`, Run ID `51336061432`); prior checkpoints `v1.0.8` (`d86dfcb`), `v1.0.9` (`301e22b`). External `project-desk-web-publish` (`d0363e3`) untouched.
- **Engineering & Security Hardening**: **RELEASE READY** — `pnpm validate:content`, `pnpm audit:academic`, `pnpm typecheck`, `pnpm lint`, ALL Vitest suites (including `Code.gs` v4 kill-switch/anti-spam & `SBA-0001`/`CISSP-0001` tests), expanded `src/` security scan (`0` unsafe sinks, `0` missing `rel="noopener"`), `vite build` (`0` leaks in `dist/` and `dist/sw.js`), and local 4-browser Playwright E2E PASS with zero errors.
- **Academic & Review Transparency**: **`PRACTICE_PREVIEW`** across all `218` tracks (`10,934` items; `8` deep-curated tracks / `210` transparently badged `Template Draft` tracks; `0 / 10,934` SME reviewed; `0 / 10,934` empirical psychometrics). Certificate Eligibility Gate remains strictly locked (`INDEPENDENTLY_REVIEWED`).
- **Apps Script Version 4 Activation Note**: `docs/integrations/gsheet-scoreboard/Code.gs` is hardened in the repo; PO manually pastes it into Apps Script, runs `setupScoreboardSheet()` once to create the `Config` kill-switch tab, and deploys Version 4 on the existing endpoint URL.
- **Mandatory Publisher OPEX**: `IDR 0 / USD 0`.
