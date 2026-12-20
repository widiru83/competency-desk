# Content Authoring Guide

1. **Zero Cartesian / Template Cloning**: Changing stakeholder names, currencies, industries, or dates does NOT create an independent academic item. Every item must address a distinct decision problem and reasoning pattern.
2. **Balanced Options**: All 4 choices must be plausible professional actions written at comparable detail and word length in both English and Indonesian. Never leak correct answers through rationale tails or consistent "Longest option" patterns.
3. **Distractor Pedagogy**: Every incorrect option must map to a realistic misconception (timing error, skipped change-control authority, confusion between risk and issue, output vs. outcome).
4. **Automated Gate**: Run `pnpm validate:content` and `pnpm build:packs`. Zero structural errors, zero 3-gram near-duplicates (>=0.78 Jaccard), and all 11 answer-bias strategies <= 35% are enforced before packaging.
