# Academic Validation Report (`v1.0.0-rc.2`)

| Track | Stored Items | Unique Normalized Stems (EN/ID) | Substantive Ref Mapped | Complete Pedagogy + Misconceptions | Math Breakdown (20 Items) | Independently Reviewed | Eligible for Certified Exam | Preview Practice Only | Quarantined | Empirical Status |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `PMP` | 72 | 72 / 72 | 72 (100%) | 72 (100%) | 12 / 12 | 0 | 0 | 72 | 0 | `PENDING_EMPIRICAL_VALIDATION` |
| `PSM-II` | 62 | 62 / 62 | 62 (100%) | 62 (100%) | 1 / 1 | 0 | 0 | 62 | 0 | `PENDING_EMPIRICAL_VALIDATION` |
| `CISSP` | 50 | 50 / 50 | 50 (100%) | 50 (100%) | 1 / 1 | 0 | 0 | 50 | 0 | `PENDING_EMPIRICAL_VALIDATION` |
| `SENIOR-BA` | 50 | 50 / 50 | 50 (100%) | 50 (100%) | 4 / 4 | 0 | 0 | 50 | 0 | `PENDING_EMPIRICAL_VALIDATION` |
| `STRATEGIC-COMM` | 50 | 50 / 50 | 50 (100%) | 50 (100%) | 2 / 2 | 0 | 0 | 50 | 0 | `PENDING_EMPIRICAL_VALIDATION` |
| **TOTAL** | **284** | **284 / 284** | **284** | **284** | **20 / 20** | **0** | **0** | **284** | **0** | **PENDING** |

- **Representative Before/After Corrections Applied Across Pilot Tracks:**
  - *Reference Ambiguity & Blueprint-Only Citation (PMP/CISSP/SENIOR-BA/STRATEGIC-COMM):* Prior items referenced `"PMBOK Guide (7th/8th Ed.)"` or mixed `"NIST SP 800-115 & ISC2 CISSP"`; remediated to distinct catalog entries separating `REF-PMI-PMBOK-7ED-2021`, `REF-PMI-PROCESS-PG-2022`, `REF-PMI-PMP-ECO-2026`, `REF-ISC2-CISSP-OUTLINE-2024`, `REF-NIST-GENERAL-800`, etc., with `verifiedPage: null` on restricted commercial publications.
  - *Cognitive Tier Correction (All 5 Tracks):* `helpers.mjs` previously defaulted all 284 questions to `level: 1`. Re-audited per item against authored Bloom levels & scenario complexity so `L1=82, L2=113, L3=61, L4=24, L5=4` accurately reflect cognitive demand.
  - *Quantitative Assumptions & Breakdown (`19` math items):* Added explicit currency/time unit invariance assumptions and 10-field `mathBreakdown` (`PMP-0020..0063`, `PSM2-0003`, `CISSP-0001`, `SBA-0015..0040`, `SCOM-0042..0043`).
  - *Blueprint Domain Key Mismatch (`PSM-II`, `CISSP`, `SENIOR-BA`, `STRATEGIC-COMM`):* Synchronized `build-packs.mjs` `blueprint.json` emission directly from `MASTER_CATALOG_MAP` so pack domain keys align 100% with question domain keys.
