# Academic Validation Report (`v1.0.10` — 218 Tracks / 10,934 Items)

> **Governance Distinction**: Structural validation & anti-repetition heuristics (`10,934 / 10,934 PASS`) are strictly separated from **Independent Human SME Review (`0 / 10,934`)**, **Empirical Psychometrics (`0 / 10,934 PENDING_EMPIRICAL_VALIDATION`)**, and **Community User Reviews** (`TrackReviewModal`).

## 1. Deep-Curated Tracks (`8`) + Template Draft Tracks (`210`) = `218` Tracks (`v1.0.10`)

| Scope / Track | Stored Items | Unique Normalized Stems | Duplicate `relevantSection` Cross-Ref | Cross-Track Reused Distractors | Independently Reviewed | Eligible for Certified Exam | Worst Heuristic Bias | Template Repetition Warning |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| `PMP` *(Pilot Cleanup `v1.0.8`)* | 72 | 72 / 72 | **0** | **0** | 0 | 0 | 27.78% (`Longest ID` / `Governance`) | `false` (`repDec=0`, `repOpen=0`) |
| `PSM-II` *(Pilot Cleanup `v1.0.8`)* | 62 | 62 / 62 | **0** | **0** | 0 | 0 | 27.87% (`Longest EN`) | `false` (`repDec=0`, `repOpen=0`) |
| `CISSP` *(Pilot Cleanup `v1.0.8`)* | 50 | 50 / 50 | **0** | **0** | 0 | 0 | 28.00% (`Longest EN`) | `false` (`repDec=0`, `repOpen=0`) |
| `SENIOR-BA` *(Pilot Cleanup `v1.0.8`)* | 50 | 50 / 50 | **0** | **0** | 0 | 0 | 28.00% (`Kw: Escalate`) | `false` (`repDec=0`, `repOpen=0`) |
| `STRATEGIC-COMM` *(Pilot Cleanup `v1.0.8`)* | 50 | 50 / 50 | **0** | **0** | 0 | 0 | 26.00% (`Always A/C/D`) | `false` (`repDec=0`, `repOpen=0`) |
| `PBJ-LKPP-L1` *(Wave 1B + `v1.0.8` Polish)* | 50 | 50 / 50 | **0** | **0** | 0 | 0 | 26.00% (`Always A/D`) | `false` (`repDec=0`, `repOpen=0`) |
| `UU-PDP-DPO` *(Wave 1B + `v1.0.8` Polish)* | 50 | 50 / 50 | **0** | **0** | 0 | 0 | 28.00% (`Kw: Escalate`) | `false` (`repDec=0`, `repOpen=0`) |
| `TAX-BREVET-AB` *(Cleanup + `v1.0.8` Polish)* | 50 | 50 / 50 | **0** | **0** | 0 | 0 | 26.00% (`Always A/D`) | `false` (`repDec=0`, `repOpen=0`) |
| **Remaining Template Drafts (`210`)** | **10,500** | **10,500 / 10,500** | **10,500** *(50/track)* | **Flagged** (`749` unique cross-track patterns) | **0** | **0** | **26.00%** (`Always A–D`) | **`true`** (`repDec=37–41`, `repOpen=15`, `distBoilerplate=true`) |
| **ALL 218 TRACKS TOTAL** | **10,934** | **10,934 / 10,934** | **10,500** (`210` tracks) | `210` flagged (`8` clean) | **0** | **0** | **28.00%** (`0` tracks `>=30%`) | **`210 / 218`** flagged (`8` clean) |

## 2. `v1.0.8` Discipline Distractor Upgrade, Pilot Section Cleanup & Transparency
- **Eliminated Pilot `dupRefSections` (`77 -> 0` items)**: Updated `content/question-sources/remediate-item.mjs` so secondary framework references receive their own accurate section labels instead of duplicating the primary clause section (`PMP`: `33->0`, `PSM-II`: `20->0`, `STRATEGIC-COMM`: `15->0`, `CISSP`: `5->0`, `SENIOR-BA`: `4->0`).
- **Removed Generic `realWorldApplication` & Cartoonish Distractor Boilerplate across `8` Curated Tracks (`434` items)**: Replaced robotic `"before unverified escalation or scope drift occurs"` phrasing with discipline-specific application notes and eliminated `"do nothing"` / `"ignore"` / `"fabricate"` options across `PMP`, `PSM-II`, `SENIOR-BA`, `STRATEGIC-COMM`, `PBJ-LKPP-L1`, `UU-PDP-DPO`, and `TAX-BREVET-AB`.
- **Formal Guidelines & UI Transparency**: Published `docs/academic/DISCIPLINE_DISTRACTOR_GUIDELINES.md`, added cross-track distractor boilerplate telemetry to `scripts/academic-audit/run-audit.mjs`, and added bilingual quality-maturity badges (`Kurasi Mendalam — Practice Preview` vs `Draft Template — penyempurnaan bertahap`) across Catalog, Download Center, and Exam Simulator.
- **Applied `v1.0.7` Surgical Fixes**: Corrected `PBJ-LKPP-L1-0021` (`Perpres 16/2018 Art. 26(5)` & `Art. 33(3)(b)`), `PBJ-LKPP-L1-0001` (`district Pokja Pemilihan`), `PBJ-LKPP-L1-0046` (`mengusulkan Sanksi Daftar Hitam` / `Pasal 78 ayat (5)`), `UU-PDP-DPO-0046` (`Perpres Art. 58(5)/61` vs `PP 33/2026` effective `Jan 16, 2027`), and `TAX-BREVET-AB-0028` (`PMK 50/2025 dan PMK 53/2025`).
- **`v1.0.9 / v1.0.10` Anti-Repetition & PMP Crisis Distractor Hardening**: Replaced cartoonish crisis distractors in `PMP-0050` plus extreme distractors in `PMP-0014`, `PMP-0034`, `PMP-0039`, `PMP-0046`, and `PMP-0055`. Published `docs/academic/ANTI_REPETITION_PROTOCOL.md` enforcing `maxStemOpener5Count <= 2` (currently `1` across all 8 curated tracks), `duplicateDecisionProblems = 0`, `duplicateReasoningPatterns = 0`, `crossDomainBleedHits = 0`, `boilerplateFieldHits = 0`, and balanced `medianOptionLengthRatio` (`0.94–1.10`) across all `8` curated tracks.
