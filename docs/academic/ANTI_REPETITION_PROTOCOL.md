# Anti-Repetition Authoring & Automated Audit Protocol

**Publisher:** Widiru Studio | **Product:** Competency Desk (Free Web Edition)  
**Scope:** Mandatory authoring & QA standard for all question bank rewrites and future track expansions.

## 1. Core Authoring Rules

1. **Small-Batch Craft (No Bulk Recycling)**
   - Rewrite or author at most **1–2 tracks (25–50 items)** per focused batch.
   - Never run template generators that stamp the same scenario skeleton across hundreds of items or multiple tracks.

2. **Pre-Authoring Scenario Diversity Matrix (Mandatory Before Writing)**
   Before writing item prose for a track, define a matrix covering every item in the batch:
   - Distinct `scenarioFamily` per question.
   - Distinct `decisionProblem` (`duplicateDecisionProblems = 0` inside every curated track).
   - Distinct `reasoningPattern` (`duplicateReasoningPatterns = 0` inside every curated track).
   - Varied organizational roles, sectors, and operational scales (e.g., startup, regulated enterprise, public agency, multi-site rollout).
   - Balanced `questionType` distribution (`conceptual`, `analytical`/formula, `situational_judgment`, `complex_case`, `expert_judgment`).
   - Varied distractor error archetypes aligned with [DISCIPLINE_DISTRACTOR_GUIDELINES.md](./DISCIPLINE_DISTRACTOR_GUIDELINES.md).

3. **Stem Opener & Phrase Ceiling**
   - The same normalized 5-word stem opener MUST NOT appear more than **2 times** inside any 50-item pack (`maxStemOpener5Count <= 2`).

4. **Zero Cross-Domain Bleed & Zero Canned Boilerplate**
   - Reject out-of-domain terminology contamination (e.g., `"retail omnichannel commerce"` inside taxation/law tracks).
   - Reject robotic `realWorldApplication` boilerplate (e.g., `"when resolving \"...\" before unverified escalation or scope drift occurs."`) and doubled rationale prefixes (`"Correct: Benar:"` / `"Incorrect: Salah:"`).

5. **Natural Option-Length Balance (No Filler Stuffing)**
   - Write correct keys and distractors at naturally equivalent practitioner detail without filler adjectives or padding words.
   - Track median key-to-distractor length ratio (`medianOptionLengthRatio`) must stay naturally balanced near `0.75–1.25`.

6. **Community Feedback-Driven Prioritization Loop**
   - Use approved low-rating (`1–3` star) rows and specific `questionId` comments in the `Reviews` tab of the unified Community Google Sheet to prioritize the next 1–2 tracks to rewrite.
   - Keep `Community User Reviews` strictly separate from formal `INDEPENDENTLY_REVIEWED` human SME certification eligibility gates.

## 2. Automated Enforcement Gates

`pnpm audit:academic` (`scripts/academic-audit/run-audit.mjs`) and `src/validation/questionValidator.ts` measure:
- `maxStemOpener5Count`
- `duplicateDecisionProblems` & `duplicateReasoningPatterns`
- `crossTrackDistractorReuse`
- `dominantDistractorOpenerPct`
- `crossDomainBleedHits`
- `boilerplateFieldHits`
- `medianOptionLengthRatio`

These checks fail closed on all **8 curated tracks** (`PMP`, `PSM-II`, `CISSP`, `SENIOR-BA`, `STRATEGIC-COMM`, `PBJ-LKPP-L1`, `UU-PDP-DPO`, `TAX-BREVET-AB`) and emit transparent non-blocking telemetry for the 210 remaining template-draft tracks until they are progressively rewritten.
