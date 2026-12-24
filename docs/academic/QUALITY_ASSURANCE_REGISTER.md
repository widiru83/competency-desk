# Quality Assurance Register — Competency Desk (`v1.2.0`)

- **Gate Tooling**: `scripts/content-validation/validate-all.mjs`, `scripts/academic-audit/run-audit.mjs`, `scripts/academic-audit/export-sme-pack.mjs`, `scripts/academic-audit/import-sme-pack.mjs`, `src/validation/questionValidator.ts`, `tests/academic/pilotPacks.test.ts`, `tests/unit/v105Hardening.test.ts` through `tests/unit/v120Wave3Curated.test.ts`.
- **Structural & Duplicate Metrics (`v1.2.0` across all 218 packs / 10,934 items)**:
  - `structuralErrors`: **`0`**
  - `nearDuplicates` (`>= 0.78` Jaccard 3-gram similarity): **`0`**
  - Pairwise check ceiling transparency (`MAX_SIMILARITY_ITEMS = 600`): emits explicit `similarityCheckTruncated` warning above 600 items.
  - Validated SHA-256 checksums across all 218 `.json.gz`: **`218 / 218 PASS`**
- **Anti-Bias Remediation Results**:
  - Pre-remediation baseline (`v1.0.4`): **54 tracks `>= 30%`** heuristic bias; worst case **`34%`**.
  - Post-remediation (`v1.0.5–v1.2.0`): **`0` tracks `>= 30%`**, worst case **`28%`** (`0` tracks `>= 30%`).
- **Template, Section, Clause & Distractor Boilerplate Accounting**:
  - **32 Deep-Curated Tracks (`1,634` items: `8` Wave 1 + `12` Wave 2 + `12` Wave 3)**: **`dupSec = 0`**, **`repDec = 0`**, **`dupRP = 0`**, **`maxStemOpener5Count <= 2`** (`1` on all 12 Wave 3 tracks), **`crossReuse = 0`**, **`bleed = 0`**, **`boilerplate = 0`**, **`medianOptionLengthRatio = 0.82..1.10`**, **`0` outline-domain or unverified `verifiedClause` leaks**, `templateRepetitionWarning = false`, `distractorBoilerplateWarning = false`.
  - **186 Remaining Template Draft Tracks (`9,300` items)**: `templateRepetitionWarning = true`, `dupRefSections = 9,300`, `distBoilerplateTracks = 186` (`692` cross-track reused distractor strings). Remain transparently badged as `Template Draft — refinement in progress` and locked in `Practice Preview`.
- **Reference Coverage Audit (`M-01`)**: Minimum `>= 1` verified primary substantive mapping enforced cleanly without secondary reference padding (`74` catalog refs incl. `+6` Wave 3 entries); `0` outline-domain/unverified strings in `verifiedClause`; `BLUEPRINT_COVERAGE` labels display cleanly capitalized (`Empiricism — ...`).
