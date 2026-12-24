# Next Session Handover — Competency Desk (`v1.1.0` -> Wave 3 De-Templating & Sprint 2 SME Execution)

1. **Wave 3+ Progressive Replacement Queue (`198` Template Draft Tracks Remaining)**:
   - Wave 1 (`8` tracks, `434` items) and Wave 2 (`12` tracks, `600` items) now deliver **`20` Deep-Curated tracks (`1,034` items)** passing `ANTI_REPETITION_PROTOCOL.md` (`dupSec=0`, `repDec=0`, `dupRP=0`, `crossReuse=0`, `maxBias <= 28%`).
   - Next batches (`Wave 3` onward) should replace the remaining **`198` Template Draft tracks (`9,900` items)** at **`4–6` tracks per wave** (authoring sequentially/in controlled subagent batches + re-running `audit:academic` + updating `HAND_AUTHORED_PACKS`, `CURATED_TRACKS`, and `DEEP_CURATED_TRACK_IDS`), prioritizing high-demand tracks and low-rating (`1–3` star `OPEN`) items from the Google Sheet `Reviews` tab.
2. **Temporal Statutory Reminder (`PP No. 33 Tahun 2026` Effective Date — January 16, 2027)**:
   - **`PP No. 33 Tahun 2026`** (pelaksanaan UU No. 27/2022 PDP) was promulgated July 16, 2026 and **enters into force January 16, 2027** (Art. 225 6-month transition). Current `v1.1.0` wording still notes upcoming entry into force accurately; **schedule an update on/after January 16, 2027** across `UU-PDP-DPO` questions/study guides/reference summaries to reflect `"in force since January 16, 2027"` (preserving the separate `Perpres` mandate notice for `Lembaga PDP` under Art. 58(5) & 61).
3. **Distribute All `20` Curated SME Review Packs (`SP2-02`)**:
   - Refreshed `v1.1.0` CSV/Markdown review sheets & rubrics for all `20` curated packs (`pmp` through `ms-pl-300`) are ready in `reports/sme-review-packs/` (excluded from `dist/` and `dist/sw.js`).
   - Import signed human SME returns cleanly using `--po-signoff`:
     `pnpm import:sme-pack -- --track <TRACK_ID> --input <CSV_OR_JSON_PATH> --po-signoff <YYYY-MM-DD:INITIALS>`
4. **Live Google Apps Script (`Version 4`)**:
   - Already active with the `Config` kill-switch tab (`AUTO_APPROVE_SCORES=TRUE`, `ACCEPT_SUBMISSIONS=TRUE`, `ACCEPT_REVIEWS=TRUE`). Only update `Code.gs` if endpoint policy/filters change (client `v1.1.0` already sends `appVersion: '1.1.0'`).
5. **External Landing Repo (`project-desk-web-publish`)**:
   - Baseline `d0363e3` remains untouched by `competency-desk` releases (`v1.0.8` `d86dfcb`, `v1.0.9` `301e22b`, `v1.0.10` `8d029cf`, `v1.0.11` `57b519b`, `v1.1.0`).
