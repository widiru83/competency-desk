# Quality Assurance Register — Competency Desk (`v1.0.11`)

- **Gate Tooling**: `scripts/content-validation/validate-all.mjs`, `scripts/academic-audit/run-audit.mjs`, `scripts/academic-audit/export-sme-pack.mjs`, `scripts/academic-audit/import-sme-pack.mjs`, `src/validation/questionValidator.ts`, `tests/academic/pilotPacks.test.ts`, `tests/unit/v105Hardening.test.ts`, `tests/unit/v106Hardening.test.ts`, `tests/unit/v107Hardening.test.ts`, `tests/unit/v108Hardening.test.ts`, `tests/unit/v1010Consolidated.test.ts`, `tests/unit/v1011Hardening.test.ts`.
- **Structural & Duplicate Metrics (`v1.0.11` across all 218 packs / 10,934 items)**:
  - `structuralErrors`: **`0`**
  - `nearDuplicates` (`>= 0.78` Jaccard 3-gram similarity): **`0`**
  - Pairwise check ceiling transparency (`MAX_SIMILARITY_ITEMS = 600`): emits explicit `similarityCheckTruncated` warning above 600 items.
  - Validated SHA-256 checksums across all 218 `.json.gz`: **`218 / 218 PASS`**
- **Anti-Bias Remediation Results**:
  - Pre-remediation baseline (`v1.0.4`): **54 tracks `>= 30%`** heuristic bias; worst case **`34%`**.
  - Post-remediation (`v1.0.5–v1.0.11`): **`0` tracks `>= 30%`**, worst case **`28%`** (`CISSP 28%`, `SENIOR-BA 28%`, `UU-PDP-DPO 28%`, `PSM-II 27.87%`, `PMP 27.78%`, `PBJ-LKPP-L1 26%`, `STRATEGIC-COMM 26%`, `TAX-BREVET-AB 26%`, remaining tracks `26%`).
- **Template, Section, Clause & Distractor Boilerplate Accounting**:
  - **8 Curated Tracks (`PMP`, `PSM-II`, `CISSP`, `SENIOR-BA`, `STRATEGIC-COMM`, `PBJ-LKPP-L1`, `UU-PDP-DPO`, `TAX-BREVET-AB`)**: **`dupSec = 0`**, **`repDec = 0`**, **`dupRP = 0`**, **`maxStemOpener5Count = 1 <= 2`**, **`crossReuse = 0`**, **`bleed = 0`**, **`boilerplate = 0`**, **`medianOptionLengthRatio = 0.94..1.10`**, **`0` outline-domain leaks in `verifiedClause`**, `templateRepetitionWarning = false`, `distractorBoilerplateWarning = false`.
  - **210 Generated Template Draft Tracks**: `templateRepetitionWarning = true` (`repDec = 37–41`, `repOpener = 15`), `dupRefSections = 10,500`, `distBoilerplateTracks = 210` (`749` cross-track reused distractor strings). Remain transparently badged as `Template Draft — refinement in progress` and locked in `Practice Preview`.
- **Reference Coverage Audit (`M-01`)**: Minimum `>= 1` verified primary substantive mapping enforced cleanly without secondary reference padding; `0` outline-domain strings leaked into non-outline `verifiedClause`; `BLUEPRINT_COVERAGE` labels display cleanly capitalized (`Empiricism — ...`).
