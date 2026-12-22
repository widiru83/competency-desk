# Product Backlog — Competency Desk (`v1.0.5`)

| ID | Work Item | Priority | Status | Notes / Verification |
|---|---|---|---|---|
| `P0-01` | Normalized Reference Catalog & Knowledge Library UI | P0 | **DONE** (`rc.2` / `v1.0.5`) | `67` catalog entries with supersession & access metadata |
| `P0-02` | Strict Competency Tier (`L1–L5`) Locking & Non-Overlapping Counts | P0 | **DONE** (`v1.0.5` verified) | L2 (75), L3 (100), L4 (125), L5 (150) stay locked on 50-item tracks (`v105Hardening.test.ts`) |
| `P0-03` | Centralized Certificate Eligibility Gate (`INDEPENDENTLY_REVIEWED` + unrounded exact cutoffs + 35/15 blank rejection) | P0 | **DONE** (`v1.0.5` verified) | `examEngine.test.ts` + E2E verified; `0/10,934` unlocked |
| `P1-01` | Official Blueprint Simulation No-Borrowing Domain Quota Enforcement | P1 | **DONE** (`v1.0.5` verified) | Throws `Strict blueprint domain quota unmet` cleanly |
| `P1-03` | Real-Browser Chromium Benchmark Across Full `10,934`-Item IndexedDB Corpus | P1 | **DONE** (`v1.0.5` verified) | Logged in `reports/BROWSER_PERFORMANCE_REPORT.md` |
| `M-01` | Reference Coverage Audit (Eliminate Single/Generic Ref Tracks) | High | **DONE** (`v1.0.5`) | `min = 2`, `median = 2`, `max = 14`, `0` single-ref tracks |
| `M-02` | Pre-Exam & Certificate Gallery "Practice Preview / Certificate Locked" Notices | High | **DONE** (`v1.0.5`) | Bilingual EN/ID banners tested in `tests/e2e/app.spec.ts` |
| `BL-012` | Manual PII-Free "Report Question Issue" Template + Optional GitHub URL | Medium | **DONE** (`v1.0.5`) | Embedded in Study Mode, Post-Exam Review & Question Bank |
| `SP2-01` | Offline SME Review Pack Exporter CLI (`pnpm export:sme-pack`) & Wave 1 Packs | Sprint 2 Foundation | **DONE** (`v1.0.5`) | Generated for `PMP`, `PBJ-LKPP-L1`, `PSM-II`, `UU-PDP-DPO`; excluded from `dist/` |
| `SP2-02` | Execute Independent Human SME Review & Sign-off on Wave 1 Tracks | Sprint 2 Execution | **OPEN** | `0/10,934` reviewed; external SME reviewers not yet assigned |
| `SP2-03` | Replace Template-Generated Scenarios in `213` Non-Pilot Packs (`templateRepetitionWarning = true`) | Sprint 2 Academic | **OPEN** | Flagged honestly by `run-audit.mjs` & semantic spot check (`repDec = 37–41`) |
| `BL-MKT` | Refresh `landing.html` screenshots in `project-desk-web-publish` to show `Practice Preview` notice | Low (External Repo) | **DEFERRED** | Out of scope for `v1.0.5` code freeze (`project-desk-web-publish` untouched) |
