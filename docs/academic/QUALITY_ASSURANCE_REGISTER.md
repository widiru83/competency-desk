# Quality Assurance Register — Competency Desk (`v1.1.0`)

- **Gate Tooling**: `scripts/content-validation/validate-all.mjs`, `scripts/academic-audit/run-audit.mjs`, `scripts/academic-audit/export-sme-pack.mjs`, `scripts/academic-audit/import-sme-pack.mjs`, `src/validation/questionValidator.ts`, `tests/academic/pilotPacks.test.ts`, `tests/unit/v105Hardening.test.ts` through `tests/unit/v110Wave2Curated.test.ts`.
- **Structural & Duplicate Metrics (`v1.1.0` across all 218 packs / 10,934 items)**:
  - `structuralErrors`: **`0`**
  - `nearDuplicates` (`>= 0.78` Jaccard 3-gram similarity): **`0`**
  - Pairwise check ceiling transparency (`MAX_SIMILARITY_ITEMS = 600`): emits explicit `similarityCheckTruncated` warning above 600 items.
  - Validated SHA-256 checksums across all 218 `.json.gz`: **`218 / 218 PASS`**
- **Anti-Bias Remediation Results**:
  - Pre-remediation baseline (`v1.0.4`): **54 tracks `>= 30%`** heuristic bias; worst case **`34%`**.
  - Post-remediation (`v1.0.5–v1.1.0`): **`0` tracks `>= 30%`**, worst case **`28%`** (`CISSP`, `SENIOR-BA`, `UU-PDP-DPO`, `PSM-I`, `CAPM`, `BNSP-PM`, `BSMR-BANK-RISK`, `PROMPT-AI-WORKPLACE`, `COMPTIA-SEC-PLUS` at `28%`, `PSM-II 27.87%`, `PMP 27.78%`, remaining curated & template packs `26%`).
- **Template, Section, Clause & Distractor Boilerplate Accounting**:
  - **20 Deep-Curated Tracks (`1,034` items: `8` Wave 1 + `12` Wave 2)**: **`dupSec = 0`**, **`repDec = 0`**, **`dupRP = 0`**, **`maxStemOpener5Count <= 2`** (`1`–`2`), **`crossReuse = 0`**, **`bleed = 0`**, **`boilerplate = 0`**, **`medianOptionLengthRatio = 0.82..1.10`**, **`0` outline-domain or unverified NIST/OWASP leaks in `verifiedClause`**, `templateRepetitionWarning = false`, `distractorBoilerplateWarning = false`.
  - **198 Remaining Template Draft Tracks (`9,900` items)**: `templateRepetitionWarning = true` (`repDec = 37–41`, `repOpener = 15`), `dupRefSections = 9,900`, `distBoilerplateTracks = 198` (`740` cross-track reused distractor strings). Remain transparently badged as `Template Draft — refinement in progress` and locked in `Practice Preview`.
- **Reference Coverage Audit (`M-01`)**: Minimum `>= 1` verified primary substantive mapping enforced cleanly without secondary reference padding (`68` catalog refs incl. `REF-MS-PL300-LEARN`); `0` outline-domain/unverified strings in `verifiedClause`; `BLUEPRINT_COVERAGE` labels display cleanly capitalized (`Empiricism — ...`).
