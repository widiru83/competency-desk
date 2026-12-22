# Quality Assurance Register — Competency Desk (`v1.0.5`)

- **Gate Tooling**: `scripts/content-validation/validate-all.mjs`, `scripts/academic-audit/run-audit.mjs`, `src/validation/questionValidator.ts`, `tests/academic/pilotPacks.test.ts`, `tests/unit/v105Hardening.test.ts`.
- **Structural & Duplicate Metrics (`v1.0.5` across all 218 packs / 10,934 items)**:
  - `structuralErrors`: **`0`**
  - `nearDuplicates` (`>= 0.78` Jaccard 3-gram similarity): **`0`**
  - Validated SHA-256 checksums across all 218 `.json.gz`: **`218 / 218 PASS`**
- **Anti-Bias Remediation Results**:
  - Pre-remediation baseline (`v1.0.4`): **54 tracks `>= 30%`** heuristic bias; worst case **`34%`** (`SENIOR-BA`, `GCCC-SCMP`, `CPO`).
  - Post-remediation (`v1.0.5`): **`0` tracks `>= 30%`**, worst case **`28%`** (`CISSP 28%` Longest EN, `SENIOR-BA 28%` Kw: Escalate, `PSM-II 27.87%` Longest EN, `PMP 27.78%` Longest ID, remaining `214` tracks `26%`).
- **Template-Repetition Warnings (`templateRepetitionWarning` — Honest Academic Accounting)**:
  - **5 Pilot Tracks (`PMP`, `PSM-II`, `CISSP`, `SENIOR-BA`, `STRATEGIC-COMM`)**: `0` repeated decision problems, `0` repeated stem openers, `templateRepetitionWarning = false`. Manual semantic spot-check confirms genuine scenario diversity, balanced option word lengths, and distinct distractors.
  - **213 Generated Non-Pilot Tracks**: `templateRepetitionWarning = true` (`repDec = 37–41`, `repOpener = 15`). Manual semantic spot-check confirms shared scenario opener frames (`"When balancing cost, timeline, and compliance..."`) and intra-track concept recycling (`e.g. BSMR-BANK-RISK-0026` vs `0050`, generic sector frame on `TAX-BREVET-AB`). These tracks remain strictly in `Practice Preview` (`PENDING_REVIEW`) with Certificate Issuance locked until Sprint 2+ domain-native rewriting & SME review.
- **Reference Coverage Audit (`M-01`)**: `min = 2`, `median = 2`, `max = 14`, `0` single-reference tracks across all `218` packs.
