# Reference Audit Report (`v1.0.5`)

- **Normalized Catalog Entries:** **`67`** in `public/catalog/reference-registry.json`.
- **Per-Track Coverage (`M-01` across 218 tracks):** Minimum distinct `referenceIds` per track = **`2`**, Median = **`2`**, Max = **`14`**, Single-reference tracks = **`0`** (remediated from `85` single-ref tracks in `v1.0.4`).
- **Edition & Access Honesty:**
  - Restricted publisher texts (`PMBOK 7/8`, `CISSP CBK`, `BABOK v3`) carry legitimate publisher metadata, `RESTRICTED_PURCHASE` tags, and `verifiedClause = null` / `verifiedPage = null` (or `UNVERIFIED` in exports) where direct clause inspection is unavailable offline.
  - Superseded standards (`REF-PMI-PMBOK-7ED-2021`, `REF-HASHICORP-TF003-2022`, `REF-OWASP-LLM-V2-2025`) remain intact with `supersessionStatus = 'SUPERSEDED'` for audit traceability.
- **Line-Item Question-to-Reference Matrix:** [`QUESTION_REFERENCE_MAPPING.csv`](./QUESTION_REFERENCE_MAPPING.csv) (`10,934` rows across `218` tracks).
