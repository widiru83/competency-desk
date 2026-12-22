# Next Session Handover — Competency Desk (`v1.0.7` Candidate -> Release Approval)

1. **Pending Product Owner / Product Manager Release Gate (`v1.0.7`)**:
   - Branch `feat/v107-wave1b-quality-cleanup` is committed locally ONLY (`0` pushes to `main` or `gh-pages`; live site remains on `v1.0.6` commit `adf769c`).
   - Review the `6` sample cleaned JSON items (`PBJ-LKPP-L1-0001`, `0021`, `0046`; `UU-PDP-DPO-0046`; `TAX-BREVET-AB-0001` & `0028`) and WebKit Storage Budget Guard (`BL-017`) before authorizing merge/deploy.
2. **Wave 1 Independent Human SME Review (`SP2-02`)**:
   - Distribute refreshed offline review packs in `reports/sme-review-packs/` (`pmp`, `psm-ii`, `pbj-lkpp-l1`, `uu-pdp-dpo`, plus optional `tax-brevet-ab`) to credentialed independent human SMEs.
   - Import signed CSV/JSON sheets only with explicit PO signoff (`pnpm import:sme-pack -- --track <TRACK_ID> --input <CSV_OR_JSON_PATH> --po-signoff <YYYY-MM-DD:INITIALS>`).
3. **Future Wave Cleanup (`SP2-03` & Cross-Track `dupRefSections`)**:
   - Clean secondary `duplicateReferenceSectionCount` across the remaining `215` tracks (`10,577` items, including Wave 1A/pilot minor counts: `PMP=33`, `PSM-II=20`, `CISSP=5`, `SENIOR-BA=4`) and rewrite the `210` template-flagged tracks natively.
4. **Optional Landing Page Screenshot Sync (`BL-MKT`)**:
   - `project-desk-web-publish` (`257c8e2`) remains unmodified; optionally refresh screenshots later to reflect `Practice Preview`, `Report Question Issue`, and `Storage Budget Notice`.
