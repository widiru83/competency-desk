# Next Session Handover — Competency Desk

1. **Immediate Priority (Phase 4 Expansion)**: Incrementally author batches of 25–50 independent bilingual items per pilot track (`PMP`, `PSM-II`, `CISSP`, `SENIOR-BA`, `STRATEGIC-COMM`) toward 500 items each (`L2–L5` competency tiers will unlock automatically once item counts cross `75`, `100`, `125`, and `150`!). Always gate batches with `pnpm validate:content && pnpm build:packs && pnpm test`.
2. **Phase 6+ Catalog Authoring**: Select next priority tracks from `src/data/masterCatalog.ts` (e.g., `CAPM`, `PRINCE2-FOUNDATION`, `SEC-PLUS`), author distinct bilingual modules under `content/question-sources/`, add them to `build-packs.mjs`, and mark `isPilot: true` / `status: 'AVAILABLE'` in `masterCatalog.ts`.
3. **Never Compromise Independence**: Reject template cloning or longest-option rationale tails; maintain max bias heuristic `<= 35%` and keep `empiricalStatus` honest until field statistics justify upgrading it.
