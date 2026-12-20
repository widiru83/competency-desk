# Reference Audit Report (`v1.0.0-rc.2`)

- **Normalized Reference Catalog Size:** `27` distinct, separated entries in [`src/data/referenceCatalog.ts`](../src/data/referenceCatalog.ts) & [`public/catalog/reference-registry.json`](../public/catalog/reference-registry.json).
- **Access & Role Separation:**
  - `EXAM_BLUEPRINT` (`4` entries): `REF-PMI-PMP-ECO-2026`, `REF-SCRUM-PSM2-COMP`, `REF-ISC2-CISSP-OUTLINE-2024`, `REF-IIBA-CBAP-OUTLINE`, `REF-GCCC-SCMP-HB` (5 outlines/handbooks mapped cleanly as `BLUEPRINT_COVERAGE` supplementary only — never used alone to justify answer correctness).
  - `PUBLIC_FREE` resources (`19` entries): Free official URLs verified against Scrum.org (`Scrum Guide 2020`, `EBM Guide 2024`, `Kanban Guide 2021`, `Nexus Guide 2021`), `NIST SP 800-*`, `OWASP`, `IETF RFC`, `OMG BPMN 2.0.2`, `AMEC Barcelona Principles 3.0`, `AMEC IEF`, `IABC Global Standard`, `W3C WCAG 2.2`, `PMI Code of Ethics`, `ISC2 Code of Ethics`.
  - `RESTRICTED_PURCHASE` (`8` entries): `PMBOK Guide 7th Ed.`, `PMI Process Groups Practice Guide`, `PMI Agile Practice Guide`, `PMI BRM`, `PMI Risk`, `PMI WBS 3rd Ed.`, `Official ISC2 CISSP CBK 6th Ed.`, `IIBA BABOK v3`, `IIBA Agile Extension v2`, `ISO/IEC/IEEE 29148:2018` — clearly flagged as restricted publisher editions with `verifiedPage: null` and legitimate free companion alternatives linked where available.
- **Line-Item Question-to-Reference Matrix:** [`QUESTION_REFERENCE_MAPPING.csv`](./QUESTION_REFERENCE_MAPPING.csv) (`284` rows, 100% valid mappings).
