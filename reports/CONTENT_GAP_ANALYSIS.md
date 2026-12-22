# Content Gap Analysis (`v1.0.6` — 218 Tracks / 10,934 Items)

Derived directly from [`COMPETENCY_LEVEL_MATRIX.csv`](./COMPETENCY_LEVEL_MATRIX.csv), [`BLUEPRINT_COMPLIANCE_MATRIX.csv`](./BLUEPRINT_COMPLIANCE_MATRIX.csv), and `academic-audit-latest.json`:

## 1. Non-Templated Authoring Tracks (`8`) Summary (Long-Term Target: `500` / Track)
| Track | Stored Items | L1 Gap (Req 50) | L2 Gap (Req 75) | L3 Gap (Req 100) | L4 Gap (Req 125) | L5 Gap (Req 150) | Remaining SME Review Backlog |
|---|---:|---:|---:|---:|---:|---:|---:|
| `PMP` | 72 | 34 (`16` L1) | 49 (`26` L2) | 82 (`18` L3) | 116 (`9` L4) | 147 (`3` L5) | **72 / 72** |
| `PSM-II` | 62 | 33 (`17` L1) | 55 (`20` L2) | 82 (`18` L3) | 118 (`7` L4) | 150 (`0` L5) | **62 / 62** |
| `CISSP` | 50 | 29 (`21` L1) | 54 (`21` L2) | 94 (`6` L3) | 123 (`2` L4) | 150 (`0` L5) | **50 / 50** |
| `SENIOR-BA` | 50 | 37 (`13` L1) | 52 (`23` L2) | 89 (`11` L3) | 122 (`3` L4) | 150 (`0` L5) | **50 / 50** |
| `STRATEGIC-COMM` | 50 | 35 (`15` L1) | 52 (`23` L2) | 92 (`8` L3) | 122 (`3` L4) | 149 (`1` L5) | **50 / 50** |
| `PBJ-LKPP-L1` *(Wave 1B Rewrite)* | 50 | 35 (`15` L1) | 55 (`20` L2) | 89 (`11` L3) | 121 (`4` L4) | 150 (`0` L5) | **50 / 50** |
| `UU-PDP-DPO` *(Wave 1B Rewrite)* | 50 | 34 (`16` L1) | 54 (`21` L2) | 87 (`13` L3) | 125 (`0` L4) | 150 (`0` L5) | **50 / 50** |
| `TAX-BREVET-AB` *(De-Templated)* | 50 | 33 (`17` L1) | 55 (`20` L2) | 89 (`11` L3) | 123 (`2` L4) | 150 (`0` L5) | **50 / 50** |

## 2. Full 218-Track Ecosystem Gap
- **Authored Offline Practice Pool:** `10,934` / `109,000` long-term (`218 × 500`) = `10.03%` toward 500/track target.
- **Independent Human SME Review:** `0 / 10,934` (`100%` pending review; Wave 1A + 1B CSV/MD packs regenerated in `reports/sme-review-packs/` for `PMP`, `PBJ-LKPP-L1`, `PSM-II`, `UU-PDP-DPO`, plus companion human-gated CLI importer `pnpm import:sme-pack`).
- **Template Quality Gap:** Reduced from `213` to **`210`** remaining non-pilot packs carrying `templateRepetitionWarning = true` (`repDec = 37–41`, `repOpener = 15`); all remain in `Practice Preview` (`PENDING_REVIEW`) until domain-native rewriting & SME sign-off.
