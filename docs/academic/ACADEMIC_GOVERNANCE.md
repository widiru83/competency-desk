# Academic Governance — Competency Desk (`v1.0.6`)

- **Total Catalog Tracks**: `218` (`10,934` bilingual items across `v1.0.6` `.json.gz` packages).
- **Normalized Reference Registry**: `67` catalog references in `public/catalog/reference-registry.json`, separating `EXAM_BLUEPRINT` vs `BODY_OF_KNOWLEDGE` vs `PUBLIC_STANDARD` vs `PRACTICE_GUIDE`, preserving superseded editions (`REF-PMI-PMBOK-7ED-2021`, `REF-HASHICORP-TF003-2022`, `REF-OWASP-LLM-V2-2025`) with `supersessionStatus: 'SUPERSEDED'` for full auditability, and citing primary-verified legal/technical clauses (`POJK 13/POJK.03/2021 Pasal 37 huruf c`, `PMK 11/2025` jo. `PMK 53/2025`, `PER-12/PJ/2026`, `PP 33/2026`, `OWASP Aug 3 2026`, `PMBOK 8th Ed. Apr 2026 Errata p. 46 & p. 185`).
- **Category Taxonomy**: Every track declares its exact classification (`Official Certification Preparation`, `Professional Certificate Curriculum`, `Independent Professional Assessment`, `Academic Curriculum Assessment`, `Executive Competency Assessment`, `Legacy Certification Learning`, or `Cross-Domain Assessment`).
- **Retired Track Governance**: `DASM`, `DASSM`, `DAC`, `DAVSC` remain labeled `LEGACY_RETIRED` reflecting PMI's retirement notices while preserving study material.
- **Review & Empirical Honesty**:
  - Structurally validated & SHA-256 verified: `10,934 / 10,934` (`0` structural errors, `0` near-duplicates >= `0.78` Jaccard, `0` `/kup/` false reference leaks).
  - Non-templated native scenario tracks: **`8 / 218`** (`PMP`, `PSM-II`, `CISSP`, `SENIOR-BA`, `STRATEGIC-COMM`, plus `v1.0.6` Wave 1B `PBJ-LKPP-L1`, `UU-PDP-DPO`, `TAX-BREVET-AB`).
  - Independently human SME-reviewed: **`0 / 10,934`** (`PENDING_REVIEW` / `practice_preview`).
  - Empirically psychometrically validated: **`0 / 10,934`** (`PENDING_EMPIRICAL_VALIDATION`).
- **Certificate Eligibility Gate (`certificateEligibilityService.ts` + `import-sme-pack.mjs`)**: Strictly requires `INDEPENDENTLY_REVIEWED` across all items, exact tier question counts (`L1=50`, `L2=75`, `L3=100`, `L4=125`, `L5=150`), timed mode, zero unanswered items, exact unrounded passing percentage, and valid local integrity hash. No track is currently unlocked for certified issuance.
