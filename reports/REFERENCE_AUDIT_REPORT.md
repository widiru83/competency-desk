# Reference Audit Report (`v1.0.6`)

- **Normalized Catalog Entries:** **`67`** in `public/catalog/reference-registry.json`.
- **Per-Track Coverage (`M-01` across 218 tracks):** Minimum distinct `referenceIds` per track = **`2`**, Median = **`2`**, Max = **`14`**, Single-reference tracks = **`0`**.
- **Regex Leak Remediation (`v1.0.6`):** Fixed `/kup/` substring match in `content/question-sources/catalog-pack-builder.mjs` (previously matched inside `Backup` and `XLOOKUP`), eliminating stray `REF-DJP-TAX-HPP-ID` mappings on non-tax tracks (`BASIC-CHIP`, `BLOCKCHAIN`, `CRYPTOGRAPHY`, `ANTIVIRUS-EDR`, `K8S-TERRAFORM-DEVOPS`, `EXCEL-SQL-MODELING`, etc.).
- **Edition, Clause & Access Honesty:**
  - Verified clauses cited strictly from authoritative primary texts (`POJK 13/POJK.03/2021 Pasal 37 huruf c` from `ojk.go.id`; `PMBOK 8th Ed. Apr 2026 Errata` p. 46 Table 2-6 & p. 185 SF from `pmi.org`; `PER-12/PJ/2026` from `pajak.go.id`; `PMK 11/2025`, `PMK 53/2025`, `PP 33/2026`, `Perpres 46/2025` from `bpk.go.id`/`lkpp.go.id`; `OWASP GenAI LLM Top 10 2026` Aug 3, 2026 from `owasp.org`).
  - Restricted publisher texts (`PMBOK 7/8`, `CISSP CBK`, `BABOK v3`) carry legitimate publisher metadata, `RESTRICTED_PURCHASE` tags, and `verifiedClause = null` / `verifiedPage = null` where full clause inspection is restricted.
  - Superseded standards (`REF-PMI-PMBOK-7ED-2021`, `REF-HASHICORP-TF003-2022`, `REF-OWASP-LLM-V2-2025`) remain intact with `supersessionStatus = 'SUPERSEDED'` for audit traceability.
- **Line-Item Question-to-Reference Matrix:** [`QUESTION_REFERENCE_MAPPING.csv`](./QUESTION_REFERENCE_MAPPING.csv) (`10,934` rows across `218` tracks).
