# Product Roadmap — Competency Desk (Free Web Edition)

- **Phase 0–3 (Architecture, IndexedDB, Offline PWA, Exam Engine & Security)**: Completed in `v1.0.0-rc.1` / `v1.0.0-rc.2`.
- **Release `v1.0.0` – `v1.0.4` (Catalog Scaling, Study Guides & 2026 Track Expansion)**: Expanded master catalog and downloadable `.json.gz` modules from the initial 5 pilots (`284` items) to **`218` tracks / `10,934` bilingual practice items**, added pagination (`DownloadCenter`, `QuestionBank`, `KnowledgeLibrary`), Indonesian domestic standards (`#205–#210`), emerging technology guides (`#201–#204`), ProKanban & global career tracks (`#211–#218`), and aligned PMBOK 8th Edition / July 2026 ECO baseline.
- **Release `v1.0.5` (Standards Remediation, Hardening & Sprint 2 Foundations — Current)**:
  - Remediated 2026 external standards (Terraform `004` vs retired `003`, Perpres `46/2025` + SSKK note, PMK `131/2024` 12% × `11/12` + `PER-11/PJ/2025` Coretax, POJK `13/2021` partial repeal of POJK `18/2016` Art. 20/21/22/24, OWASP GenAI LLM Top 10 `2026`, PMBOK 8 Apr 2026 Errata + Jul 2026 ECO notes).
  - Resolved M-01 single-reference gap (`0` single-reference tracks; min `2` distinct refs/track) and brought worst-case heuristic bias down from `34%` across 54 `>=30%` tracks to **`28%` worst-case (`0` tracks `>=30%`)**.
  - Delivered `M-02` Pre-Exam & Certificate Gallery Practice Preview notices, `BL-012` PII-free Question Issue reporter, and `export:sme-pack` Sprint 2 offline SME review pack exporter (`reports/sme-review-packs/`).
- **Sprint 2 (Human SME Review Wave 1 & Content Depth Remediation — Next)**:
  - Execute independent SME reviews using generated Wave 1 review packs (`PMP`, `PBJ-LKPP-L1`, `PSM-II`, `UU-PDP-DPO`).
  - Replace template repetition flagged in `213` generated tracks (`templateRepetitionWarning = true`) with domain-native authoring before selectively unlocking `assessment_eligible` status.
- **Sprint 3+ (Long-Term 500 Items/Track & Optional Empirical Psychometrics)**: Gradual validated expansion toward the 500-item/track long-term vision without inflating counts prematurely.
