# Product Backlog — Competency Desk (`v1.0.6`)

| ID | Work Item | Priority | Status | Notes / Verification |
|---|---|---|---|---|
| `P0-01` | Normalized Reference Catalog & Knowledge Library UI | P0 | **DONE** (`rc.2` / `v1.0.6`) | `67` catalog entries with supersession, clause & access metadata |
| `P0-02` | Strict Competency Tier (`L1–L5`) Locking & Non-Overlapping Counts | P0 | **DONE** (`v1.0.5` verified) | L2 (75), L3 (100), L4 (125), L5 (150) stay locked on 50-item tracks (`v105Hardening.test.ts`) |
| `P0-03` | Centralized Certificate Eligibility Gate (`INDEPENDENTLY_REVIEWED` + unrounded exact cutoffs + 35/15 blank rejection) | P0 | **DONE** (`v1.0.5` verified) | `examEngine.test.ts` + E2E verified; `0/10,934` unlocked |
| `P1-01` | Official Blueprint Simulation No-Borrowing Domain Quota Enforcement | P1 | **DONE** (`v1.0.5` verified) | Throws `Strict blueprint domain quota unmet` cleanly |
| `P1-03` | Real-Browser Chromium (Desktop + Mobile) & WebKit IndexedDB Benchmark | P1 | **DONE** (`v1.0.6` hardened) | Realistic `8.5 kB` `100k` Chromium + `10,934`-item WebKit benchmark in `reports/BROWSER_PERFORMANCE_REPORT.md` |
| `M-01` | Reference Coverage Audit & Tax Regex Leak Elimination | High | **DONE** (`v1.0.6` hardened) | `min = 2`, `median = 2`, `max = 14`, `0` single-ref tracks, `0` `/kup/` false leaks |
| `M-02` | Pre-Exam & Certificate Gallery "Practice Preview / Certificate Locked" Notices | High | **DONE** (`v1.0.5` verified) | Bilingual EN/ID banners tested in `tests/e2e/app.spec.ts` |
| `BL-012` | Manual PII-Free "Report Question Issue" Template + Optional GitHub URL | Medium | **DONE** (`v1.0.5` verified) | Embedded in Study Mode, Post-Exam Review & Question Bank |
| `SP2-01` | Offline SME Review Pack Exporter (`export:sme-pack`) & Human-Gated Importer (`import:sme-pack`) | Sprint 2 Foundation | **DONE** (`v1.0.6`) | Fail-closed `--po-signoff`, AI rejection, backlog JSON, `0` live promotions |
| `SP2-01B` | De-Template Wave 1B Indonesian Tracks (`PBJ-LKPP-L1`, `UU-PDP-DPO`, `TAX-BREVET-AB`) | Sprint 2 Quality | **DONE** (`v1.0.6`) | `repDec=0`, `repOpener=0`, `maxBias <= 28%`, `0` omnichannel bleed |
| `SP2-02` | Execute Independent Human SME Review & Sign-off on Wave 1 Tracks | Sprint 2 Execution | **OPEN** | `0/10,934` reviewed; external SME reviewers not yet assigned |
| `SP2-03` | Replace Template-Generated Scenarios in Remaining `210` Non-Pilot Packs (`templateRepetitionWarning = true`) | Sprint 2 Academic | **OPEN** | Reduced from `213` -> `210`; flagged honestly by `run-audit.mjs` |
| `BL-MKT` | Refresh `landing.html` screenshots in `project-desk-web-publish` to show `Practice Preview` notice | Low (External Repo) | **DEFERRED** | Out of scope for `v1.0.6` code freeze (`project-desk-web-publish` untouched) |
