# Quality Assurance Register — Competency Desk (`v1.9.0`)

- **Gate Tooling**: `scripts/content-validation/validate-all.mjs`, `scripts/academic-audit/run-audit.mjs`, `scripts/academic-audit/export-sme-pack.mjs`, `scripts/academic-audit/import-sme-pack.mjs`, `src/validation/questionValidator.ts`, `tests/academic/pilotPacks.test.ts`, `tests/unit/v105Hardening.test.ts` through `tests/unit/v190Wave10Curated.test.ts`.
- **Structural & Duplicate Metrics (`v1.9.0` across all 218 packs / 10,934 items)**:
  - `structuralErrors`: **`0`**
  - `nearDuplicates` (`>= 0.78` Jaccard 3-gram similarity): **`0`**
  - Pairwise check ceiling transparency (`MAX_SIMILARITY_ITEMS = 600`): emits explicit `similarityCheckTruncated` warning above 600 items.
  - Validated SHA-256 checksums across all 218 `.json.gz`: **`218 / 218 PASS`**
- **Anti-Bias Remediation Results**:
  - Pre-remediation baseline (`v1.0.4`): **54 tracks `>= 30%`** heuristic bias; worst case **`34%`**.
  - Post-remediation (`v1.0.5–v1.9.0`): **`0` tracks `>= 30%`**, worst case **`28%`** (`0` tracks `>= 30%`).
- **Template, Section, Clause & Distractor Boilerplate Accounting**:
  - **74 Deep-Curated Tracks (`3,734` items: `8` Wave 1 + `12` Wave 2 + `12` Wave 3 + `12` Wave 4 + `5` Wave 5 + `5` Wave 6 + `5` Wave 7 + `5` Wave 8 + `5` Wave 9 + `5` Wave 10)**: **`dupSec = 0`**, **`repDec = 0`**, **`dupRP = 0`**, **`maxStemOpener5Count <= 2`** (`1` on all 5 Wave 10 tracks), **`crossReuse = 0`**, **`bleed = 0`**, **`boilerplate = 0`**, **`medianOptionLengthRatio = 0.78..1.10`** (`0.95..1.00` on Wave 10), **`0` outline-domain or unverified `verifiedClause` leaks**, `templateRepetitionWarning = false`, `distractorBoilerplateWarning = false`.
  - **144 Remaining Template Draft Tracks (`7,200` items)**: `templateRepetitionWarning = true`, `dupRefSections = 7,200`, `distBoilerplateTracks = 144` (`632` cross-track reused distractor strings). Remain transparently badged as `Template Draft — refinement in progress` and locked in `Practice Preview`.
- **Reference Coverage Audit (`M-01`)**: Minimum `>= 1` verified primary substantive mapping enforced cleanly without secondary reference padding (`74` catalog refs); `0` outline-domain/unverified strings in `verifiedClause`; `BLUEPRINT_COVERAGE` labels display cleanly capitalized (`Empiricism — ...`).
