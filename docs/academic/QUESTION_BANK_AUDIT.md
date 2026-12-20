# Question Bank Audit — Legacy HTML Reference Simulator

**Audit Target:** `/Users/widiru/Downloads/multi_certification_exam_simulator_32_tracks_x_500_unique_bilingual_questions.html`  
**Audit Date:** 2026-12-20  
**Auditor:** Competency Desk Engineering & Academic QA Team  
**Disposition:** Functional CBT UX patterns preserved as reference; **academic generator, scoring/blueprint defects, and unsafe `Function()` calculator rejected and NOT migrated.**

## Empirical Findings from Source Inspection

1. **Cartesian Scenario Combinator Defect (`generateScenarioQuestion`, lines 1474–1566)**
   - Generates 13,914 scenario items across 32 tracks by combining 5 small arrays (`INDUSTRIES` 12 × `DELIVERABLES` 10 × `STAKEHOLDERS` 8 × `CONSTRAINTS` 8 × `FRAMINGS` 4 = 30,720 tuples) and prepending `[${uid}]` to make stems string-unique.
   - Every generated scenario shares the **exact same correct-answer template** (*"Conduct an evidence-based impact analysis with the [stakeholder] across value, risk, and [domain], then process changes via formal governance"*) and the **exact same 3 distractor templates** (*Ignore*, *Act unilaterally*, *Lower quality*).
   - **Length / Tone Bias:** The correct option is systematically longer and more formally worded than distractors (~88.7% heuristic accuracy when selecting the longest option).

2. **Cross-Certification Math Contamination (`generateMathQuestion`, lines 1299–1469)**
   - Injects 10 PMP/PM quantitative formulas (EVM, PERT, EMV, Communication Channels, CPM/Float, FPIF PTA, ROI/BCR, Velocity, Monte Carlo buffer, PRINCE2 cost tolerance) into unrelated tracks such as Scrum.org, AIPMO, and PMI-PBA.
   - `makeMathOptions` (line 1290) pads duplicate numeric values using `${correctLabel} (${pad++})` (observed 314 artificially padded items in prior audit).

3. **Unverified / Incorrect Blueprint Claims (`CERTS`, lines 873–1148)**
   - `PgMP`: Listed weights `11 / 44 / 11 / 16 / 18` vs verified `15 / 44 / 11 / 16 / 14`.
   - `PMI-CP`: Listed uniform `25 / 25 / 25 / 25` vs verified `50 / 30 / 15 / 5`.
   - `PMI-CPMAI`: Listed `20 / 25 / 20 / 20 / 15` vs verified `15 / 26 / 26 / 16 / 17`.
   - `PRINCE2 Foundation`: Listed `60 / 15 / 13 / 9 / 3` vs verified `3 / 8 / 14 / 60 / 15` (and misordered/misnamed domains).
   - `PRINCE2 Practitioner`: Listed 3 domains `45 / 30 / 25` vs verified 4 domains `10 / 9 / 51 / 30`.
   - `Scrum.org`: Fabricated domain weights `35% / 30% / 35%` even though Scrum.org does not publish official domain percentage weights.

4. **Security & Architecture Limitations**
   - Calculator (`line 2383`) uses `Function("use strict"; return (...))()` dynamic code evaluation.
   - Entire 16,000-item synthetic bank is regenerated in main-thread RAM and persisted in `localStorage` without schema versioning, IndexedDB, PWA offline caching, or modular packages.

## Preserved Reference Features (Re-engineered Cleanly)

- Drift-proof deadline-based countdown timer (`deadlineMs - Date.now()`) with pause/resume
- Real-time pace indicator (`s/Q` actual vs target)
- Hamilton Largest Remainder domain apportionment (`largestRemainderAllocate`)
- Option strike-through (`S` / context menu), Question Flagging (`F`), Keyboard navigation (`A-D`/`1-4`, `N`/`ArrowRight`, `P`/`ArrowLeft`)
- Exam Mode vs Study Mode & Pretest item exclusion with separate scored vs raw percentages
- Instant EN/ID bilingual switching preserving stable option IDs
