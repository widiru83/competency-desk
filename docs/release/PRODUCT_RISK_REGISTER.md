# Product Risk Register — Competency Desk (`v1.0.5`)

| ID | Risk | Severity | Mitigation | Current Status |
|---|---|---|---|---|
| `R-01` | Template/bias defects inherited from legacy HTML simulator | Critical | Ground-up TypeScript validator + 12-rule bias suite (`max = 28%` in `v1.0.5`, down from `88.7%` legacy / `34%` `v1.0.4`) + 3-gram Jaccard (`0` near-dups) | Mitigated (Monitored on non-pilot packs) |
| `R-02` | Repetitive scenario frames across `213` generated non-pilot packs | High | `run-audit.mjs` now logs explicit `templateRepetitionWarning` (`213/218`); all items locked in `Practice Preview` (`PENDING_REVIEW`) + Sprint 2 SME exporter ready | Active — Documented & Gated |
| `R-03` | Premature certificate issuance before independent SME sign-off | Critical | `certificateEligibilityService.ts` hard-locks certificates unless every item is `INDEPENDENTLY_REVIEWED` & `L1–L5` quotas met; `M-02` pre-exam warning added | Mitigated & Tested |
| `R-04` | Browser storage eviction or forgotten encrypted backup passphrase | High | Persistent storage request, storage quota monitor, explicit EN/ID passphrase-loss & single-device warnings in `SettingsGuidePage.tsx` | Mitigated via UX Safeguards |
| `R-05` | External standard obsolescence (e.g., Terraform `003`, PMK `131/2024`, POJK `13/2021`, OWASP `2026`, PMBOK `8`) | High | Remediated in `v1.0.5` across `referenceCatalog.ts`, `formulaLabData.ts`, `studyMaterials.ts`, and `.json.gz` packs with `SUPERSEDED` audit records | Mitigated for `v1.0.5` |
| `R-06` | `landing.html` screenshot drift after `M-02` pre-exam banner addition | Low | Flagged in Product Owner report for optional `project-desk-web-publish` follow-up refresh after release | Deferred / Documented |
