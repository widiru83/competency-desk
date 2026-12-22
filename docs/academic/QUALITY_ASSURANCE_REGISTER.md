# Quality Assurance Register — Competency Desk (`v1.0.6`)

- **Gate Tooling**: `scripts/content-validation/validate-all.mjs`, `scripts/academic-audit/run-audit.mjs`, `scripts/academic-audit/export-sme-pack.mjs`, `scripts/academic-audit/import-sme-pack.mjs`, `src/validation/questionValidator.ts`, `tests/academic/pilotPacks.test.ts`, `tests/unit/v105Hardening.test.ts`, `tests/unit/v106Hardening.test.ts`.
- **Structural & Duplicate Metrics (`v1.0.6` across all 218 packs / 10,934 items)**:
  - `structuralErrors`: **`0`**
  - `nearDuplicates` (`>= 0.78` Jaccard 3-gram similarity): **`0`**
  - Pairwise check ceiling transparency (`MAX_SIMILARITY_ITEMS = 600`): emits explicit `similarityCheckTruncated` warning above 600 items (verified in `v106Hardening.test.ts`).
  - Validated SHA-256 checksums across all 218 `.json.gz`: **`218 / 218 PASS`**
- **Anti-Bias Remediation Results**:
  - Pre-remediation baseline (`v1.0.4`): **54 tracks `>= 30%`** heuristic bias; worst case **`34%`**.
  - Post-remediation (`v1.0.5` & `v1.0.6`): **`0` tracks `>= 30%`**, worst case **`28%`** (`CISSP 28%`, `SENIOR-BA 28%`, `UU-PDP-DPO 28%`, `PSM-II 27.87%`, `PMP 27.78%`, `PBJ-LKPP-L1 26%`, `TAX-BREVET-AB 26%`, remaining tracks `26%`).
- **Template-Repetition Warnings (`templateRepetitionWarning` — Honest Academic Accounting)**:
  - **8 Non-Templated Tracks (`PMP`, `PSM-II`, `CISSP`, `SENIOR-BA`, `STRATEGIC-COMM`, plus `v1.0.6` Wave 1B `PBJ-LKPP-L1`, `UU-PDP-DPO`, `TAX-BREVET-AB`)**: **`0` repeated decision problems**, **`0` repeated stem openers**, **`templateRepetitionWarning = false`**, zero domain bleed (`0` `"retail omnichannel"` strings in `TAX-BREVET-AB`).
  - **210 Generated Non-Pilot Tracks**: `templateRepetitionWarning = true` (`repDec = 37–41`, `repOpener = 15`). Remain strictly in `Practice Preview` (`PENDING_REVIEW`) with Certificate Issuance locked until Sprint 2+ domain-native rewriting & SME review.
- **Reference Coverage Audit (`M-01`)**: `min = 2`, `median = 2`, `max = 14`, `0` single-reference tracks across all `218` packs, zero `/kup/` substring tax-reference false leaks.
