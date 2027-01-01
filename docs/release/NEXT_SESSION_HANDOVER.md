# Next Session Handover — Competency Desk (`v1.9.0` -> Wave 11+ De-Templating & Sprint 2 SME Execution)

1. **Wave 11+ Progressive Replacement Queue (`144` Template Draft Tracks Remaining)**:
   - Waves 1–10 now deliver **`74` Deep-Curated tracks (`3,734` items)** passing `ANTI_REPETITION_PROTOCOL.md` (`dupSec=0`, `repDec=0`, `dupRP=0`, `opener5 <= 2`, `crossReuse=0`, `maxBias <= 28%`).
   - Next batches (`Wave 11` onward) should replace the remaining **`144` Template Draft tracks (`7,200` items)** at **`5–12` tracks per wave** (`DASM`..`DAVSC` legacy retired lower priority; prioritize active high-demand tracks like `GOOGLE-BI`, `GOOGLE-ADA`, `COMMERCIAL-MGMT`, `VENDOR-SUPPLIER`, `IT-PROCUREMENT`, `ENT-BA`, `IT-BA`, `PMO-CONSULTANT`, `PMO-STRATEGIST`, and low-rating `1–3` star `OPEN` items from the Google Sheet `Reviews` tab).
2. **Temporal Statutory Reminder (`PP No. 33 Tahun 2026` Effective Date — January 16, 2027)**:
   - **`PP No. 33 Tahun 2026`** (pelaksanaan UU No. 27/2022 PDP) was promulgated July 16, 2026 and **enters into force January 16, 2027** (Art. 225 6-month transition). Current `v1.9.0` wording (incl. `GRC-0045`, `CONTRACT-MGMT-0043`, `ENT-INFOSEC`, `MS-BA-CERT-0011`, and `UU-PDP-DPO`) notes upcoming entry into force accurately as of Jan 2, 2027; **schedule an update on/after January 16, 2027** across affected questions, study guides, and reference summaries to reflect `"in force since January 16, 2027"` (preserving the separate `Perpres` mandate notice for `Lembaga PDP` under Art. 58(5) & 61).
3. **Distribute All `74` Curated SME Review Packs (`SP2-02`)**:
   - Exported offline CSV/Markdown review sheets & rubrics for curated packs (including all `5` Wave 10 packs: `strat-proc`, `contract-mgmt`, `ent-infosec`, `iiba-aac`, `ms-ba-cert`) are ready in `reports/sme-review-packs/` (excluded from `dist/` and `dist/sw.js`).
   - Import signed human SME returns cleanly using `--po-signoff`:
     `pnpm import:sme-pack -- --track <TRACK_ID> --input <CSV_OR_JSON_PATH> --po-signoff <YYYY-MM-DD:INITIALS>`
4. **Live Google Apps Script (`Version 4`)**:
   - Already active with the `Config` kill-switch tab (`AUTO_APPROVE_SCORES=TRUE`, `ACCEPT_SUBMISSIONS=TRUE`, `ACCEPT_REVIEWS=TRUE`). Only update `Code.gs` if endpoint policy/filters change (client `v1.9.0` sends `appVersion: '1.9.0'`).
5. **External Landing Repo (`project-desk-web-publish`)**:
   - Baseline `d0363e3` remains untouched by `competency-desk` releases (`v1.0.8`–`v1.9.0`).
