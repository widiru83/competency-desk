# Academic Validation Report (`v1.0.6` — 218 Tracks / 10,934 Items)

> **Governance Distinction**: Structural validation & anti-bias heuristics (`10,934 / 10,934 PASS`) are strictly separated from **Independent Human SME Review (`0 / 10,934`)** and **Empirical Psychometrics (`0 / 10,934 PENDING_EMPIRICAL_VALIDATION`)**.

## 1. Non-Templated Authoring Tracks (`8`) + Generated Tracks (`210`) = `218` Tracks (`v1.0.6`)

| Scope / Track | Stored Items | Unique Normalized Stems | Substantive Ref Mapped | Independently Reviewed | Eligible for Certified Exam | Preview Practice Only | Quarantined | Worst Heuristic Bias | Template Repetition Warning |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `PMP` | 72 | 72 / 72 | 72 (100%) | 0 | 0 | 72 | 0 | 27.78% (`Longest ID` / `Governance`) | `false` (`repDec=0`, `repOpen=0`) |
| `PSM-II` | 62 | 62 / 62 | 62 (100%) | 0 | 0 | 62 | 0 | 27.87% (`Longest EN`) | `false` (`repDec=0`, `repOpen=0`) |
| `CISSP` | 50 | 50 / 50 | 50 (100%) | 0 | 0 | 50 | 0 | 28.00% (`Longest EN`) | `false` (`repDec=0`, `repOpen=0`) |
| `SENIOR-BA` | 50 | 50 / 50 | 50 (100%) | 0 | 0 | 50 | 0 | 28.00% (`Kw: Escalate`) | `false` (`repDec=0`, `repOpen=0`) |
| `STRATEGIC-COMM` | 50 | 50 / 50 | 50 (100%) | 0 | 0 | 50 | 0 | 26.00% (`Always A/C/D`) | `false` (`repDec=0`, `repOpen=0`) |
| `PBJ-LKPP-L1` *(Wave 1B Rewrite `v1.0.6`)* | 50 | 50 / 50 | 50 (100%) | 0 | 0 | 50 | 0 | 26.00% (`Always A/D`) | **`false`** (`repDec=0`, `repOpen=0`) |
| `UU-PDP-DPO` *(Wave 1B Rewrite `v1.0.6`)* | 50 | 50 / 50 | 50 (100%) | 0 | 0 | 50 | 0 | 28.00% (`Shortest EN` / `Kw: Escalate`) | **`false`** (`repDec=0`, `repOpen=0`) |
| `TAX-BREVET-AB` *(De-Templated `v1.0.6`)* | 50 | 50 / 50 | 50 (100%) | 0 | 0 | 50 | 0 | 26.00% (`Always A/D`) | **`false`** (`repDec=0`, `repOpen=0`) |
| **Remaining Generated Tracks (`210`)** | **10,500** | **10,500 / 10,500** | **10,500 (100%)** | **0** | **0** | **10,500** | **0** | **26.00%** (`Always A–D`) | **`true`** (`repDec=37–41`, `repOpen=15`) |
| **ALL 218 TRACKS TOTAL** | **10,934** | **10,934 / 10,934** | **10,934 (100%)** | **0** | **0** | **10,934** | **0** | **28.00%** (`0` tracks `>=30%`) | **`210 / 218`** flagged (`8` clean) |

## 2. `v1.0.6` De-Templating & 2026 Precision Upgrades
- **Wave 1B + Indonesian Tax (`PBJ-LKPP-L1`, `UU-PDP-DPO`, `TAX-BREVET-AB`)**: Replaced all 150 template-derived records with 150 domain-native, scenario-rich bilingual items grounded in Perpres `16/2018` / `12/2021` / **`46/2025`** (`Pasal 64A–64C`, `Rp 400M` direct construction cap, `E-Marketplace` removing `Toko Daring`), **UU No. 27/2022 + PP No. 33/2026** (`Jan 16, 2027` transition), and **UU HPP + PMK `131/2024` + PMK `11/2025` (jo. PMK `53/2025`) + PER-11/PJ/2025 jo. PER-12/PJ/2026** (`0` `"retail omnichannel"` bleed remaining).
- **PMBOK 8th Ed. April 2026 Errata Audit**: Inspected Page 46 Table 2-6 (`Scope Creep (%)` & `Requirements Stability (%)`) and Page 185 Section 5 (`Start-to-finish (SF)` successor-predecessor definition) across all 72 PMP items, `formulaLabData.ts`, and `studyMaterials.ts`. Confirmed zero affected formulas or SF relationship errors in active code/content (`PMP-0022` uses lowercase `"from Start to Finish"` meaning project initiation to completion); documented Errata notes in `REF-PMI-PMBOK-8ED-2025` and `MAT-PMBOK8-PMP`.
- **Large-Bank Guard (`questionValidator.ts`)**: Added `similarityCheckTruncated` / `similarityCheckCapWarning` above `MAX_SIMILARITY_ITEMS = 600` so pairwise Jaccard 3-gram capping never creates an undisclosed blind spot as future tracks scale toward `500+` items.
