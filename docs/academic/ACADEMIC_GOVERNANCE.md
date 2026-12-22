# Academic Governance — Competency Desk (`v1.0.5`)

- **Total Catalog Tracks**: `218` (`10,934` bilingual items across `v1.0.5` `.json.gz` packages).
- **Normalized Reference Registry**: `67` catalog references in `public/catalog/reference-registry.json`, separating `EXAM_BLUEPRINT` vs `BODY_OF_KNOWLEDGE` vs `PUBLIC_STANDARD` vs `PRACTICE_GUIDE`, preserving superseded editions (`REF-PMI-PMBOK-7ED-2021`, `REF-HASHICORP-TF003-2022`, `REF-OWASP-LLM-V2-2025`) with `supersessionStatus: 'SUPERSEDED'` for full auditability.
- **Category Taxonomy**: Every track declares its exact classification (`Official Certification Preparation`, `Professional Certificate Curriculum`, `Independent Professional Assessment`, `Academic Curriculum Assessment`, `Executive Competency Assessment`, `Legacy Certification Learning`, or `Cross-Domain Assessment`).
- **Retired Track Governance**: `DASM`, `DASSM`, `DAC`, `DAVSC` remain labeled `LEGACY_RETIRED` reflecting PMI's retirement notices while preserving study material.
- **Review & Empirical Honesty**:
  - Structurally validated & SHA-256 verified: `10,934 / 10,934` (`0` structural errors, `0` near-duplicates >= `0.78` Jaccard).
  - Independently human SME-reviewed: **`0 / 10,934`** (`PENDING_REVIEW` / `practice_preview`).
  - Empirically psychometrically validated: **`0 / 10,934`** (`PENDING_EMPIRICAL_VALIDATION`).
- **Certificate Eligibility Gate (`certificateEligibilityService.ts`)**: Strictly requires `INDEPENDENTLY_REVIEWED` across all items, exact tier question counts (`L1=50`, `L2=75`, `L3=100`, `L4=125`, `L5=150`), timed mode, zero unanswered items, exact unrounded passing percentage, and valid local integrity hash. No track is currently unlocked for certified issuance.
