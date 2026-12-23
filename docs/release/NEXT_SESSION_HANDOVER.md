# Next Session Handover — Competency Desk (`v1.0.10` -> Sprint 2 SME & Feedback Execution)

1. **Distribute Wave 1 + All `8` Curated SME Review Packs (`SP2-02`)**:
   - Fresh `v1.0.10` CSV/Markdown review sheets & rubrics for all `8` Deep-Curated tracks (`pmp`, `psm-ii`, `cissp`, `senior-ba`, `strategic-comm`, `pbj-lkpp-l1`, `uu-pdp-dpo`, `tax-brevet-ab`) are ready in `reports/sme-review-packs/`.
   - Import signed human SME returns cleanly using `--po-signoff`:
     `pnpm import:sme-pack -- --track <TRACK_ID> --input <CSV_OR_JSON_PATH> --po-signoff <YYYY-MM-DD:INITIALS>`
2. **Solo-Founder Community Feedback Loop (`Reviews` Tab in Google Sheet)**:
   - Filter approved/pending low-rating (`1–3` star) `OPEN` rows in the `Reviews` tab of `Competency-Desk-Community-Scoreboard`.
   - Export/paste specific `trackId` + `questionId` comments into Gemini PM to queue focused 1–2 track rewrite batches per [ANTI_REPETITION_PROTOCOL.md](../academic/ANTI_REPETITION_PROTOCOL.md), then mark `resolutionStatus = FIXED_IN_VERSION`.
3. **Sprint 2 Template Draft Refinement (`SP2-03` — `210` Tracks)**:
   - Progressively replace `templateRepetitionWarning=true` / `distractorBoilerplateWarning=true` (`10,500` items across `210` tracks) in small 1–2 track batches following `DISCIPLINE_DISTRACTOR_GUIDELINES.md` and `ANTI_REPETITION_PROTOCOL.md`.
4. **Optional Landing Page Refresh (`BL-MKT`)**:
   - `project-desk-web-publish` (`landing.html`) remains untouched; optionally refresh screenshots later to showcase mobile-responsive UI, unified Community Hub (`Skor + Ulasan`), progressive Download Center cards, and Practice Preview badges.
