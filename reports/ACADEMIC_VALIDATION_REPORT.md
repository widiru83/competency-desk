# Academic Validation Report (`v1.0.5` Baseline — 218 Tracks / 10,934 Items)

> **Governance Distinction**: Structural validation & anti-bias heuristics (`10,934 / 10,934 PASS`) are strictly separated from **Independent Human SME Review (`0 / 10,934`)** and **Empirical Psychometrics (`0 / 10,934 PENDING_EMPIRICAL_VALIDATION`)**.

## 1. Five Pilot Tracks + Ecosystem Totals (`v1.0.5`)

| Scope / Track | Stored Items | Unique Normalized Stems | Substantive Ref Mapped | Independently Reviewed | Eligible for Certified Exam | Preview Practice Only | Quarantined | Worst Heuristic Bias | Template Repetition Warning |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `PMP` | 72 | 72 / 72 | 72 (100%) | 0 | 0 | 72 | 0 | 27.78% (`Longest ID`) | `false` (`repDec=0`, `repOpen=0`) |
| `PSM-II` | 62 | 62 / 62 | 62 (100%) | 0 | 0 | 62 | 0 | 27.87% (`Longest EN`) | `false` (`repDec=0`, `repOpen=0`) |
| `CISSP` | 50 | 50 / 50 | 50 (100%) | 0 | 0 | 50 | 0 | 28.00% (`Longest EN`) | `false` (`repDec=0`, `repOpen=0`) |
| `SENIOR-BA` | 50 | 50 / 50 | 50 (100%) | 0 | 0 | 50 | 0 | 28.00% (`Kw: Escalate`) | `false` (`repDec=0`, `repOpen=0`) |
| `STRATEGIC-COMM` | 50 | 50 / 50 | 50 (100%) | 0 | 0 | 50 | 0 | 26.00% (`Always A/C/D`) | `false` (`repDec=0`, `repOpen=0`) |
| **Non-Pilot Catalog (`213` Tracks)** | **10,650** | **10,650 / 10,650** | **10,650 (100%)** | **0** | **0** | **10,650** | **0** | **26.00%** (`Always A–D`) | **`true`** (`repDec=37–41`, `repOpen=15`) |
| **ALL 218 TRACKS TOTAL** | **10,934** | **10,934 / 10,934** | **10,934 (100%)** | **0** | **0** | **10,934** | **0** | **28.00%** (`0` tracks `>=30%`) | **`213 / 218`** flagged |

## 2. Anti-Bias Remediation (`v1.0.4 -> v1.0.5`)
- **Pre-remediation (`v1.0.4`)**: `54` tracks scored `>= 30%` bias (worst `34%` on `SENIOR-BA`, `GCCC-SCMP`, `CPO`).
- **Post-remediation (`v1.0.5`)**: **`0` tracks `>= 30%`**, worst case **`28.00%`** (`0` structural errors, `0` near-duplicates at Jaccard 3-gram `>= 0.78`).

## 3. Manual Semantic Spot-Check Log (Top 10 Highest-Bias Tracks + All 5 Pilot Tracks)
- **5 Pilot Tracks (`PMP`, `PSM-II`, `CISSP`, `SENIOR-BA`, `STRATEGIC-COMM`)**: Spot-checked 3 items each (`first`, `middle`, `last` per pack). Scenario framing is distinct per item, option lengths stay balanced (`e.g. CISSP-0001: 16 vs avg 17 chars`, `CISSP-0026: 89 vs avg 78`, `PMP-0001: 98 vs avg 106`), and distractors target concrete methodology/timing errors.
- **Top Generated Tracks Spot-Checked (`BNSP-PM`, `BSMR-BANK-RISK`, `TAX-BREVET-AB`, `BNSP-K3-HSE`, `KANBAN-PRO-PK1`, `AWS-SAA-C03`)**: Items carry valid 2026 standards (PMK `131/2024`, Perpres `46/2025`, POJK `13/2021` note, Terraform `004`) and `<= 26%` bias, **HOWEVER** spot inspection confirms structural template repetition (`"When balancing cost, timeline, and compliance across..."`), intra-track concept recycling (`e.g. BSMR-BANK-RISK-0026` vs `0050`), and occasional mismatched domain/industry wording (`e.g. retail omnichannel` frame in `TAX-BREVET-AB`). These are flagged honestly by `templateRepetitionWarning = true` and locked in `Practice Preview` (`PENDING_REVIEW`) until Sprint 2 SME review & native rewriting.
