# Changelog — Competency Desk

## [1.0.0-rc.2] — 2026-12-20 (Pre-Expansion Quality Remediation)
### Added & Remediated
- **Normalized Reference Catalog (`src/data/referenceCatalog.ts` & `public/catalog/reference-registry.json`):** 27 separated authoritative references with explicit editions (`PMBOK 7th Ed.`, `PMI Process Groups Practice Guide`, `PMP July 2026 ECO`, etc.), `PUBLIC_FREE` vs. `RESTRICTED_PURCHASE` access tags, and `EXAM_BLUEPRINT` vs. `SUBSTANTIVE_JUSTIFICATION` separation (zero fabricated DOIs/ISBNs/pages).
- **284-Item Individual Academic Audit (`content/question-sources/remediate-item.mjs`):** Added multi-reference mappings, complete 11-element educational explanations & distractor-derived common misconceptions, 10-field quantitative `mathBreakdown` across all 20 math items, and honest Bloom/complexity cognitive leveling (`L1=82, L2=113, L3=61, L4=24, L5=4`).
- **Complete Question Learning Experience & Knowledge Library:** Built `QuestionLearningPanel` (Study Mode, Post-Exam Review & Question Bank) and `/knowledge-library` (`KnowledgeLibraryPage`) with offline faceted search, Reading List, Reading History, and Personal Notes synced with Dexie `v2`.
- **Dexie v2 Non-Destructive Schema Migration:** Preserves all existing `v1` user records and immutably tags legacy `rc.1` certificates without alteration.
- **Strict Blueprint, Competency Level & Certificate Eligibility Gates:** Implemented `certificateEligibilityService.ts` enforcing exclusive cognitive tier pools, zero cross-domain quota borrowing, independent review requirements, full-completion checks (refusing `35/50` with `15` unanswered), and exact unrounded passing boundaries across L1–L5.
- **Offline Rule-Based Learning Recommendations:** Added `recommendationService.ts` generating domain-specific study sequences, curated references, and small-sample caution notes post-exam.
- **Real Browser Performance & Regression Proof:** Verified `9.5 MB` Chromium JS heap & `6.4 ms` indexed retrieval at `N=100,000` synthetic IndexedDB rows (`19.9 ms` offline warm reload), `14/14` Vitest tests, and `8/8` Playwright tests across `chromium`, `firefox`, `webkit`, and `mobile-chrome`.

## [1.0.0-rc.1] — 2026-12-20
- Initial Free Web Edition PWA release on `main` / `feat/web-edition` (commit `2c7d215`).
