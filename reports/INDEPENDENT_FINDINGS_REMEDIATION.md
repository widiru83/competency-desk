# Independent Findings & Remediation Status (`v1.0.5`)

| Tracked Finding | Origin / Audit | Remediation Status in `v1.0.5` | Evidence |
|---|---|---|---|
| Legacy HTML 88.7% longest-ID bias & 772 duplicate texts | Pre-PWA Audit | **RESOLVED** (`0` near-dups; worst bias `28%` across 218 packs) | `validate:content`, `run-audit.mjs` |
| `v1.0.4` 54 tracks `>=30%` bias (worst `34%`) | `v1.0.5` Audit | **RESOLVED** (`0` tracks `>=30%`; `SENIOR-BA` `34% -> 28%`, all generated `26%`) | `reports/academic-audit-latest.json` |
| Single-reference tracks (`M-01`: 85 tracks with 1 ref) | `v1.0.5` Audit | **RESOLVED** (`min = 2`, `median = 2`, `max = 14`, `0` single-ref tracks) | `catalog/reference-registry.json` (`67` entries) |
| 2026 Standards Drift (TF `003`, Perpres `46/2025`, PMK `131/2024`, POJK `13/2021`, OWASP `2026`, PMBOK 8 Errata) | `v1.0.5` Directive | **RESOLVED** across `referenceCatalog.ts`, `formulaLabData.ts`, `studyMaterials.ts` & `.json.gz` packs (`SUPERSEDED` preserved) | `tests/unit/v105Hardening.test.ts` |
| Missing Pre-Exam Practice Preview Notice (`M-02`) | `v1.0.5` Directive | **RESOLVED** (`pre-exam-preview-notice` + locked Certificate Gallery notice) | `tests/e2e/app.spec.ts` |
| Backup Passphrase / Single-Device / Non-Accredited Warnings | `v1.0.5` Directive | **RESOLVED** (`privacy-backup-safeguards` EN/ID banner) | `SettingsGuidePage.tsx` |
| PII-Free Manual Question Issue Reporting (`BL-012`) | `v1.0.5` Directive | **RESOLVED** (`ReportQuestionButton` in Study, Review & Question Bank) | `src/utils/issueReport.ts` |
| Sprint 2 Offline SME Review Packs | `v1.0.5` Directive | **FOUNDATION READY** (`PMP`, `PBJ-LKPP-L1`, `PSM-II`, `UU-PDP-DPO` exported in `reports/sme-review-packs/`, excluded from `dist/`) | `export-sme-pack.mjs` |
| Template Repetition in `213` Non-Pilot Generated Packs | `v1.0.5` Spot-Check | **FLAGGED OPEN** (`templateRepetitionWarning = true`; kept in `Practice Preview` pending SME & rewrite) | `run-audit.mjs`, `ACADEMIC_VALIDATION_REPORT.md` |
