# Next Session Handover — Competency Desk (`v1.0.8` -> Sprint 2 SME Execution)

1. **Distribute Wave 1 + All `8` Curated SME Review Packs (`SP2-02`)**:
   - Fresh `v1.0.8` CSV/Markdown review sheets & rubrics for all `8` Deep-Curated tracks (`pmp`, `psm-ii`, `cissp`, `senior-ba`, `strategic-comm`, `pbj-lkpp-l1`, `uu-pdp-dpo`, `tax-brevet-ab`) are ready in `reports/sme-review-packs/`.
   - Import signed human SME returns cleanly using `--po-signoff`:
     `pnpm import:sme-pack -- --track <TRACK_ID> --input <CSV_OR_JSON_PATH> --po-signoff <YYYY-MM-DD:INITIALS>`
2. **Optional Activation of Opt-In Community Scoreboard (`VITE_COMMUNITY_SCOREBOARD_ENDPOINT`)**:
   - Follow the Indonesian setup guide in `docs/integrations/gsheet-scoreboard/SETUP_GSHEET_SCOREBOARD.md` using `Code.gs` on a dedicated Google Sheet, save the Web App URL into GitHub repo Actions Variable `VITE_COMMUNITY_SCOREBOARD_ENDPOINT`, and re-run `Deploy Competency Desk to GitHub Pages`.
3. **Sprint 2 Template Draft Refinement (`SP2-03` — `210` Tracks)**:
   - Progressively replace `templateRepetitionWarning=true` / `distractorBoilerplateWarning=true` (`10,500` items across `210` tracks) using `docs/academic/DISCIPLINE_DISTRACTOR_GUIDELINES.md`.
4. **Optional Landing Page Refresh (`BL-MKT`)**:
   - `project-desk-web-publish` (`landing.html`) remains untouched; optionally refresh screenshots later to reflect Sencha green UI, post-download `Mulai Latihan` flow, quality-maturity badges, and opt-in Community Scoreboard.
