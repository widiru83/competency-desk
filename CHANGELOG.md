# Changelog — Competency Desk

## [1.0.6] — 2026-12-22 (2026 Standards Polish, Wave 1B De-Templating, Human-Gated SME Importer & Benchmark Hardening)
### Added & Remediated
- **Wave 1B + Indonesian Tax De-Templating:** Rewrote `#205 PBJ-LKPP-L1` (50 items), `#206 UU-PDP-DPO` (50 items), and `#209 TAX-BREVET-AB` (50 items) into authentic, scenario-rich non-templated items (`repDec = 0`, `repOpener = 0`, `templateRepetitionWarning = false`, heuristic bias `<= 28%`, `0` `"retail omnichannel"` domain bleed), bringing non-templated native tracks to `8 / 218`.
- **2026 External Standards & Citation Precision:**
  - Verified and added **`PER-12/PJ/2026`** (eff. Oct 1, 2026 replacing delta with full-replace SPT Masa PPN Pembetulan in Coretax) and **`PMK 11/2025`** (jo. **`PMK 53/2025`** removing crypto asset VAT) to `REF-DJP-TAX-HPP-ID`, `formulaLabData.ts`, `studyMaterials.ts`, and `tax-brevet-ab.mjs`.
  - Corrected `REF-OWASP-LLM-2026` release date to verified **`August 3, 2026`** (`2026-08-03`).
  - Verified **`POJK 13/POJK.03/2021 Pasal 37 huruf c`** verbatim from `ojk.go.id` repealing Articles 20, 21, 22, and 24 of `POJK 18/POJK.03/2016`.
  - Updated `REF-UU-PDP-27-2022` with enacted **`PP No. 33 Tahun 2026`** (Jul 16, 2026; transition ending Jan 16, 2027).
  - Checked **PMBOK® Guide 8th Ed. April 2026 Errata** (Page 46 Table 2-6 Scope Creep/Stability formulas & Page 185 Section 5 Start-to-Finish) across all 72 PMP questions, formulas & Study Guides (`0` errors in codebase; documented in `REF-PMI-PMBOK-8ED-2025`).
  - Fixed `/kup/` word-boundary regex in `catalog-pack-builder.mjs` eliminating stray `REF-DJP-TAX-HPP-ID` references on non-tax tracks (`0` leaks across all `218` packs).
- **Human-Gated SME Review Import Pipeline (`pnpm import:sme-pack`):** Built fail-closed CLI importer rejecting missing reviewer credentials/dates, blocking AI/self-approval reviewer strings, requiring `--po-signoff YYYY-MM-DD:INITIALS`, emitting `REVISE`/`REJECT` remediation backlogs, recomputing SHA-256 checksums, and computing L1–L5 eligibility diffs (`0/10,934` live items promoted).
- **Security, Similarity-Cap & Realistic Benchmark Hardening:** Added `similarityCheckTruncated` warning above `MAX_SIMILARITY_ITEMS = 600` (`questionValidator.ts`), expanded `src/` security scan (`0` unsafe sinks), and upgraded `tests/performance/browser-benchmark.mjs` to test full `~8.5 kB` payloads up to `100,000` records plus `390x844` mobile and WebKit IndexedDB (`106.85 MB` / `1,000 MB` quota at `10,934` records).

## [1.0.5] — 2026-12-22 (Standards Remediation, Quality Hardening & Sprint 2 Foundations)
### Added & Remediated
- **2026 External Standards Alignment (`v1.0.5`):** Upgraded HashiCorp Terraform Associate `003` -> `004` (`eff. Jan 8, 2026`, `003` kept `SUPERSEDED`), updated `#205 PBJ-LKPP-L1` (`Perpres No. 46 Tahun 2025` + `1‰` SSKK calculation base note), `#209 TAX-BREVET-AB` (`PMK 131/2024` `12% × 11/12` vs `12%` PPnBM & `PER-11/PJ/2025` Coretax), `#208 BSMR-BANK-RISK` (`POJK 13/POJK.03/2021` Art. 37(c) partial repeal note for `POJK 18/2016`), `#216 PROMPT-AI-WORKPLACE` (`OWASP GenAI LLM Top 10 2026`, `2025` kept `SUPERSEDED`), and `#001 PMP` (`PMBOK® 8th Ed.` Apr 2026 Errata + Jul 2026 ECO notes).
- **Anti-Bias & Reference Coverage (`M-01`):** Reduced `>= 30%` heuristic bias tracks from `54` (`v1.0.4`, worst `34%`) down to **`0`** (worst **`28.00%`** across all `218` packs / `10,934` items) and raised minimum distinct `referenceIds` per track to **`2`** (`min=2, median=2, max=14, singleRef=0`) across `67` catalog references.
- **UX Transparency & Privacy Safeguards (`M-02`, `BL-012`):** Added bilingual **Practice Preview — Independent SME Review Pending (Certificate Locked)** notices in Exam Simulator setup and locked Certificate Gallery, explicit passphrase-loss/single-device/non-accredited warnings in Settings, and manual PII-free Question Issue Reporting (`ReportQuestionButton`) across Study Mode, Post-Exam Review & Question Bank.
- **Sprint 2 SME Foundations:** Added `pnpm export:sme-pack` generating CSV, Markdown review sheets & rubrics in `reports/sme-review-packs/` (Wave 1: `PMP`, `PBJ-LKPP-L1`, `PSM-II`, `UU-PDP-DPO`), strictly excluded from `dist/` and Service Worker precache.
- **Template-Repetition Accounting & Real `10,934`-Item Benchmark:** Extended `audit:academic` with non-destructive stem/decision repetition warnings (`213/218` generated tracks flagged honestly) and verified Chromium real IndexedDB ingestion of all `10,934` items (`3,282.2 ms`, `244.6 MB` heap, `6.0 ms` Command Palette search).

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
