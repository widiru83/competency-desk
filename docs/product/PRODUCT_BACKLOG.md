# Product Backlog — Competency Desk (`v1.0.11`)

| ID | Work Item | Priority | Status | Notes / Verification |
|---|---|---|---|---|
| `P0-01` | Normalized Reference Catalog & Knowledge Library UI | P0 | **DONE** (`rc.2` / `v1.0.11`) | `67` catalog entries with supersession, clause & access metadata |
| `P0-02` | Strict Competency Tier (`L1–L5`) Locking & Non-Overlapping Counts | P0 | **DONE** (`v1.0.5` verified) | L2 (75), L3 (100), L4 (125), L5 (150) stay locked on 50-item tracks (`v105Hardening.test.ts`) |
| `P0-03` | Centralized Certificate Eligibility Gate (`INDEPENDENTLY_REVIEWED` + unrounded exact cutoffs + 35/15 blank rejection) | P0 | **DONE** (`v1.0.5` verified) | `examEngine.test.ts` + E2E verified; `0/10,934` unlocked |
| `P1-01` | Official Blueprint Simulation No-Borrowing Domain Quota Enforcement | P1 | **DONE** (`v1.0.5` verified) | Throws `Strict blueprint domain quota unmet` cleanly |
| `P1-03` | Real-Browser Chromium (Desktop + Mobile) & WebKit IndexedDB Benchmark | P1 | **DONE** (`v1.0.6` hardened) | Realistic `8.5 kB` `100k` Chromium + `10,934`-item WebKit benchmark in `reports/BROWSER_PERFORMANCE_REPORT.md` |
| `M-01` | Reference Coverage Audit & Cross-Standard `relevantSection` Cleanup | High | **DONE** (`v1.0.8–v1.0.11` 8 curated) | `dupRefSections=0` & `0` outline-domain `verifiedClause` leaks across `8` curated tracks (`434` items); `210` template tracks flagged |
| `M-02` | Pre-Exam & Certificate Gallery "Practice Preview / Certificate Locked" Notices | High | **DONE** (`v1.0.5` verified) | Bilingual EN/ID banners tested in `tests/e2e/app.spec.ts` |
| `BL-012` | Manual PII-Free "Report Question Issue" Template + Optional GitHub URL | Medium | **DONE** (`v1.0.5` verified) | Embedded in Study Mode, Post-Exam Review & Question Bank |
| `BL-017` | Download Center WebKit / Low-Quota Storage Budget Guard | High | **DONE** (`v1.0.7` verified) | Displays usage %, quota MB, raw size estimate & confirmation guard above 20 packs |
| `BL-018` | Post-Download UX Guidance (`Mulai Latihan` CTA + Readiness Banner) | High | **DONE** (`v1.0.8–v1.0.10`) | Inline card CTA, collapsible `Detail Teknis Paket`, compact `Kelola`, sticky batch bar, bulk confirm |
| `BL-019` | Quality-Maturity Badges & Discipline Distractor Archetypes (`8` vs `210`) | High | **DONE** (`v1.0.8–v1.0.11`) | `DISCIPLINE_DISTRACTOR_GUIDELINES.md`, `ANTI_REPETITION_PROTOCOL.md`, `<TrackMaturityBadge />` |
| `BL-020` | Opt-In Unified Community Hub (`Submissions` + `Reviews`, `Code.gs` v4) | High | **DONE** (`v1.0.10–v1.0.11`) | Zero PII, obfuscated email + domain filters, `Config` kill-switch, `30/20/5` caps, UU PDP consent |
| `BL-021` | Targeted `v1.0.11` Hardening (`SBA-0001..0050` strawmen, `CISSP` clauses, `docs/` sync) | High | **DONE** (`v1.0.11`) | `12` `SENIOR-BA` items cleaned, `0` outline `verifiedClause` leaks, all `12` outdated docs synced |
| `SP2-01` | Offline SME Review Pack Exporter (`export:sme-pack`) & Human-Gated Importer (`import:sme-pack`) | Sprint 2 Foundation | **DONE** (`v1.0.6`) | Fail-closed `--po-signoff`, AI rejection, backlog JSON, `0` live promotions |
| `SP2-01B` | De-Template Wave 1B Indonesian Tracks (`PBJ-LKPP-L1`, `UU-PDP-DPO`, `TAX-BREVET-AB`) | Sprint 2 Quality | **DONE** (`v1.0.8`) | `dupSec=0`, `repDec=0`, `repOpener=0`, `maxBias <= 28%`, 4 surgical fixes applied |
| `SP2-02` | Execute Independent Human SME Review & Sign-off on Wave 1 Tracks | Sprint 2 Execution | **OPEN** | `0/10,934` reviewed; refreshed review packs exported for all `8` curated tracks |
| `SP2-03` | Replace Template-Generated Scenarios & Distractor Boilerplate in `210` Draft Packs | Sprint 2 Academic | **OPEN** | `210` tracks (`10,500` items) transparently labeled `Template Draft` |
| `BL-MKT` | Refresh `landing.html` screenshots in `project-desk-web-publish` | Low (External Repo) | **INDEPENDENT (`d0363e3`)** | External landing repo untouched during `v1.0.8`–`v1.0.11` competency-desk releases |
