# Next Session Handover — Competency Desk (`v1.0.11` -> Sprint 2 SME & Feedback Execution)

1. **Manual PO Action — Activate `Code.gs` Version 4 on Apps Script (No Repo Secret Exposure)**:
   - Open your existing `Competency-Desk-Community-Scoreboard` spreadsheet → **Extensions → Apps Script**.
   - Replace `Code.gs` with the updated script from [`docs/integrations/gsheet-scoreboard/Code.gs`](../integrations/gsheet-scoreboard/Code.gs), save (`Cmd/Ctrl + S`), and run **`setupScoreboardSheet`** once to initialize the new **`Config`** runtime kill-switch tab (`AUTO_APPROVE_SCORES=TRUE`, `ACCEPT_SUBMISSIONS=TRUE`, `ACCEPT_REVIEWS=TRUE`).
   - Click **Deploy → Manage deployments → Edit (pencil) → Version: New version (`Version 4`) → Deploy** so the exact same live Web App URL receives the kill-switch and tightened anti-spam rules.
2. **Temporal Statutory Reminder (`PP No. 33 Tahun 2026` Effective Date — January 16, 2027)**:
   - **`PP No. 33 Tahun 2026`** (pelaksanaan UU No. 27/2022 PDP) was promulgated July 16, 2026 and **enters into force January 16, 2027** (Art. 225 6-month transition). Current `v1.0.11` wording still notes upcoming entry into force accurately; **schedule an update on/after January 16, 2027** across `UU-PDP-DPO` questions/study guides/reference summaries to reflect `"in force since January 16, 2027"` (preserving the separate `Perpres` mandate notice for `Lembaga PDP` under Art. 58(5) & 61).
3. **Distribute Wave 1 + All `8` Curated SME Review Packs (`SP2-02`)**:
   - Refreshed `v1.0.11` CSV/Markdown review sheets & rubrics for Wave 1 packs (`pmp`, `psm-ii`, `pbj-lkpp-l1`, `uu-pdp-dpo`) are ready in `reports/sme-review-packs/` (excluded from `dist/` and `dist/sw.js`).
   - Import signed human SME returns cleanly using `--po-signoff`:
     `pnpm import:sme-pack -- --track <TRACK_ID> --input <CSV_OR_JSON_PATH> --po-signoff <YYYY-MM-DD:INITIALS>`
4. **Solo-Founder Community Feedback Loop (`Reviews` Tab) & Template Draft Refinements (`SP2-03`)**:
   - Filter low-rating (`1–3` star) `OPEN` rows in `Reviews`, batch rewrites at `1–2` tracks per session per [ANTI_REPETITION_PROTOCOL.md](../academic/ANTI_REPETITION_PROTOCOL.md), and progressively replace the `210` `Template Draft` tracks (`10,500` items).
5. **External Landing Repo (`project-desk-web-publish`)**:
   - Baseline `d0363e3` remains untouched by `competency-desk` releases (`v1.0.8` `d86dfcb`, `v1.0.9` `301e22b`, `v1.0.10` `8d029cf`, `v1.0.11`).
