# Academic Validation Report (`v1.0.7` — 218 Tracks / 10,934 Items)

> **Governance Distinction**: Structural validation & anti-bias heuristics (`10,934 / 10,934 PASS`) are strictly separated from **Independent Human SME Review (`0 / 10,934`)** and **Empirical Psychometrics (`0 / 10,934 PENDING_EMPIRICAL_VALIDATION`)**.

## 1. Non-Templated Authoring Tracks (`8`) + Generated Tracks (`210`) = `218` Tracks (`v1.0.7`)

| Scope / Track | Stored Items | Unique Normalized Stems | Substantive Ref Mapped | Duplicate `relevantSection` Cross-Ref | Independently Reviewed | Eligible for Certified Exam | Preview Practice Only | Worst Heuristic Bias | Template Repetition Warning |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `PMP` | 72 | 72 / 72 | 72 (100%) | 33 | 0 | 0 | 72 | 27.78% (`Longest ID` / `Governance`) | `false` (`repDec=0`, `repOpen=0`) |
| `PSM-II` | 62 | 62 / 62 | 62 (100%) | 20 | 0 | 0 | 62 | 27.87% (`Longest EN`) | `false` (`repDec=0`, `repOpen=0`) |
| `CISSP` | 50 | 50 / 50 | 50 (100%) | 5 | 0 | 0 | 50 | 28.00% (`Longest EN`) | `false` (`repDec=0`, `repOpen=0`) |
| `SENIOR-BA` | 50 | 50 / 50 | 50 (100%) | 4 | 0 | 0 | 50 | 28.00% (`Kw: Escalate`) | `false` (`repDec=0`, `repOpen=0`) |
| `STRATEGIC-COMM` | 50 | 50 / 50 | 50 (100%) | 15 | 0 | 0 | 50 | 26.00% (`Always A/C/D`) | `false` (`repDec=0`, `repOpen=0`) |
| `PBJ-LKPP-L1` *(Wave 1B Cleanup `v1.0.7`)* | 50 | 50 / 50 | 50 (100%) | **0** | 0 | 0 | 50 | 26.00% (`Always A/D`) | **`false`** (`repDec=0`, `repOpen=0`) |
| `UU-PDP-DPO` *(Wave 1B Cleanup `v1.0.7`)* | 50 | 50 / 50 | 50 (100%) | **0** | 0 | 0 | 50 | 28.00% (`Kw: Escalate`) | **`false`** (`repDec=0`, `repOpen=0`) |
| `TAX-BREVET-AB` *(Cleanup `v1.0.7`)* | 50 | 50 / 50 | 50 (100%) | **0** | 0 | 0 | 50 | 26.00% (`Always A/D`) | **`false`** (`repDec=0`, `repOpen=0`) |
| **Remaining Tracks (`215` w/ `dupSec > 0`, `210` templated)** | **10,500** | **10,500 / 10,500** | **10,500 (100%)** | **10,577** *(all 215 tracks)* | **0** | **0** | **10,500** | **26.00%** (`Always A–D`) | **`210 / 218`** flagged (`8` clean) |
| **ALL 218 TRACKS TOTAL** | **10,934** | **10,934 / 10,934** | **10,934 (100%)** | **10,577** (`215` tracks) | **0** | **0** | **10,934** | **28.00%** (`0` tracks `>=30%`) | **`210 / 218`** flagged (`8` clean) |

## 2. `v1.0.7` Academic Quality Integrity Cleanup & 2026 Regulatory Closures
- **Eliminated Reference Padding (`0` Copied Cross-Standard `relevantSection` Strings in Wave 1B + Tax)**: Updated `questionValidator.ts` so `1` verified primary substantive reference is valid (removing artificial multi-reference pressure). Removed all `REF-CIPS-ISO20400` padding from `PBJ-LKPP-L1`, all `REF-AACSB-EXEC-CORP` padding from `TAX-BREVET-AB`, and non-technical `REF-NIST-SP800-53R5` padding from `UU-PDP-DPO` (retaining `REF-NIST-SP800-53R5` only on technical security control items with its own `AC-3/AC-6 Access Enforcement & SC-28 Protection of Information at Rest (NIST SP 800-53 Rev. 5)` section label). Added `duplicateReferenceSectionCount` across `218` tracks in `audit:academic` (`10,577` items across `215` tracks remain for future Waves).
- **Removed Cartoonish & Filler Distractors (`PBJ-LKPP-L1`, `UU-PDP-DPO`, `TAX-BREVET-AB`)**: Replaced cartoonish distractors (`PBJ-LKPP-L1-0001` `opt_3`, `PBJ-LKPP-L1-0021` `opt_2`, `PBJ-LKPP-L1-0046` `opt_1`/`opt_2`, `UU-PDP-DPO-0046` `opt_0`/`opt_1`/`opt_2`) and filler words (`altogether`, `voluntarily`, `innocently`, `cleanly`, `outright`) with realistic practitioner misconceptions; explicitly included `"Daftar Hitam"` in `PBJ-LKPP-L1-0046` Indonesian option text; calibrated full **L1–L5** & Bloom distributions (`PBJ-LKPP-L1`: `14/17/8/5/6`; `UU-PDP-DPO`: `10/18/12/6/4`; `TAX-BREVET-AB`: `14/27/3/5/1`).
- **2026 Regulatory & Errata Precision Closures**:
  - **`PMK 50/2025` + `PMK 53/2025`**: Clarified in `REF-DJP-TAX-HPP-ID`, `MAT-TAX-BREVET`, `tax-ppn-pph23`, and `TAX-BREVET-AB-0028` that effective Aug 1, 2025, crypto asset deliveries likened to securities are VAT-exempt (Final PPh 22: `0.21%` domestic PAKD / `1%` foreign PPMSE), whereas `PPMSE` platform facilitation and `miner` verification services remain VAT-taxable.
  - **`PP No. 33 Tahun 2026` Temporal Precision**: Standardized `UU-PDP-DPO-0001`, `UU-PDP-DPO-0047`, `REF-UU-PDP-27-2022`, and `MAT-UU-PDP` to state promulgated **July 16, 2026 (225 articles), entering into force January 16, 2027** per 6-month Art. 225 transition; removed unverified `"12 chapters"` / `"12 bab"` count.
  - **`POJK 13/POJK.03/2021 Pasal 37`**: Verbatim JDIH PDF snippet for sub-letter `(c)` / `"huruf c"` was unavailable offline; removed unverified sub-letter suffix across `REF-OJK-POJK18-RISK` and tests, citing `Pasal 37` cleanly.
  - **PMBOK 8th Ed. April 2026 Errata (`pp. 40, 46, 157, 170, 185`)**: Checked p. 40 Fig. 2-14 (`Quality management plan` output), p. 157 (`contingent response strategies` definition), and p. 170 Sec. 5 (`Relative Size Estimation` removal) across all 72 `PMP` items, `formulaLabData.ts`, and `studyMaterials.ts`. Confirmed `0` affected defects; documented verified Errata notes in `REF-PMI-PMBOK-8ED-2025` and `MAT-PMBOK8-PMP`.
- **WebKit / Low-Quota Storage Budget Guard (`BL-017`)**: Added live quota percentage, visible raw MB calculation, bulk-install confirmation threshold (`> 20` packs or quota overrun), and bilingual `[data-testid="storage-budget-warning"]` alert in `DownloadCenterPage.tsx` when usage `>= 70%`, quota `<= 1,200 MB` (WebKit/mobile), or visible raw size exceeds remaining quota.
