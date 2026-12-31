# Next Session Handover — Competency Desk (`v1.7.0` -> Wave 9+ De-Templating & Sprint 2 SME Execution)

1. **Wave 9+ Progressive Replacement Queue (`154` Template Draft Tracks Remaining)**:
   - Waves 1–8 now deliver **`64` Deep-Curated tracks (`3,234` items)** passing `ANTI_REPETITION_PROTOCOL.md` (`dupSec=0`, `repDec=0`, `dupRP=0`, `crossReuse=0`, `maxBias <= 28%`).
   - Next batches (`Wave 9` onward) should replace the remaining **`154` Template Draft tracks (`7,700` items)** at **`5–12` tracks per wave** (`DASM`..`DAVSC` legacy retired lower priority; prioritize active high-demand tracks like `IIBA-CCBA`, `PMO-PRACTITIONER`, `ERM`, `GRC`, `PROC-FUND`, `STRAT-PROC`, `CONTRACT-MGMT`, `ENT-INFOSEC`, `IIBA-AAC`, `MS-BA-CERT`, `GOOGLE-BI`, `GOOGLE-ADA`, and low-rating `1–3` star `OPEN` items from the Google Sheet `Reviews` tab).
2. **Temporal Statutory Reminder (`PP No. 33 Tahun 2026` Effective Date — January 16, 2027)**:
   - **`PP No. 33 Tahun 2026`** (pelaksanaan UU No. 27/2022 PDP) was promulgated July 16, 2026 and **enters into force January 16, 2027** (Art. 225 6-month transition). Current `v1.7.0` wording still notes upcoming entry into force accurately; **schedule an update on/after January 16, 2027** across `UU-PDP-DPO` questions/study guides/reference summaries to reflect `"in force since January 16, 2027"` (preserving the separate `Perpres` mandate notice for `Lembaga PDP` under Art. 58(5) & 61).
3. **Distribute All `64` Curated SME Review Packs (`SP2-02`)**:
   - Exported offline CSV/Markdown review sheets & rubrics for curated packs (including all `5` Wave 8 packs: `isc2-sscp`, `iso-27001-found`, `iso-27001-li`, `cybersec-mgr`, `iiba-ecba`) are ready in `reports/sme-review-packs/` (excluded from `dist/` and `dist/sw.js`).
   - Import signed human SME returns cleanly using `--po-signoff`:
     `pnpm import:sme-pack -- --track <TRACK_ID> --input <CSV_OR_JSON_PATH> --po-signoff <YYYY-MM-DD:INITIALS>`
4. **Live Google Apps Script (`Version 4`)**:
   - Already active with the `Config` kill-switch tab (`AUTO_APPROVE_SCORES=TRUE`, `ACCEPT_SUBMISSIONS=TRUE`, `ACCEPT_REVIEWS=TRUE`). Only update `Code.gs` if endpoint policy/filters change (client `v1.7.0` sends `appVersion: '1.7.0'`).
5. **External Landing Repo (`project-desk-web-publish`)**:
   - Baseline `d0363e3` remains untouched by `competency-desk` releases (`v1.0.8`–`v1.7.0`).
