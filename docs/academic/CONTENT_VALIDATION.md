# Content Validation Pipeline

Automated checks implemented in `src/validation/questionValidator.ts` and `scripts/content-validation/validate-all.mjs`:
1. **Structural Validation**: Unique IDs, complete bilingual stems/options/distractor rationales/explanations, verified domain mappings, valid answer keys, and explicit reference citations.
2. **Duplicate Detection**: ID stripping + Unicode punctuation normalization + exact stem equality + 3-gram Jaccard similarity (`>= 0.78` flagged cleanly).
3. **11 Automated Answer-Bias Heuristics**: `Always A`, `Always B`, `Always C`, `Always D`, `Longest EN`, `Longest ID`, `Shortest EN`, `Kw: Escalate`, `Kw: Stakeholder`, `Kw: Governance`, `Kw: Impact Analysis` (engineering warning threshold: `> 35%`).
