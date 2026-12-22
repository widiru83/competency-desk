# Next Session Handover — Competency Desk (`v1.0.6 -> Sprint 2`)

1. **Wave 1 Independent Human SME Review (`SP2-02`)**:
   - Distribute offline review packs already exported in `reports/sme-review-packs/` (`pmp`, `psm-ii`, `pbj-lkpp-l1`, `uu-pdp-dpo`) to credentialed independent human SMEs.
   - When signed CSV/JSON sheets return, validate first with `--dry-run`, then import cleanly via:
     `pnpm import:sme-pack -- --track <TRACK_ID> --input <CSV_OR_JSON_PATH> --po-signoff <YYYY-MM-DD:INITIALS>`
   - Verify any `REVISE`/`REJECT` backlog items emitted to `*-remediation-backlog.json` before re-review.
2. **Template-Repetition Remediation (`SP2-03`)**:
   - Continue native domain rewriting on the `210` remaining template-generated tracks (`templateRepetitionWarning = true`), prioritizing high-demand Indonesian & IT tracks (`BSMR-BANK-RISK`, `K8S-TERRAFORM-DEVOPS`, `KANBAN-PRO-PK1`, `BNSP-PM`, `AWS-SAA-C03`).
3. **Optional Landing Page Screenshot Sync (`BL-MKT`)**:
   - Refresh `landing.html` visuals in `project-desk-web-publish` (`257c8e2`) so previews reflect the `M-02` Pre-Exam Practice Preview notice (`data-testid="pre-exam-preview-notice"`) and `BL-012` Question Issue reporter.
