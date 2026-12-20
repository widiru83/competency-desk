# Data Migration Report (`v1 → v2` IndexedDB Upgrade)

- **Database Engine:** Dexie v4 (`competency_desk_db`) in [`src/database/db.ts`](../src/database/db.ts).
- **Backward Compatibility Policy:** Non-destructive schema upgrade from `version(1)` to `version(2)`:
  - Preserves all 15 `v1` stores (`userProfile`, `applicationSettings`, `installedPackages`, `packageVersions`, `questionBank`, `examSessions`, `examResults`, `domainResults`, `questionExposure`, `spacedRepetition`, `bookmarks`, `learningHistory`, `certificates`, `studyPlans`, `academicAudit`).
  - Adds `publicationState` index on `questionBank`.
  - Adds 4 Knowledge Library stores (`referenceCatalog`, `readingList`, `readingHistory`, `personalNotes`).
  - Tags pre-remediation `v1` certificates in-place with `validationPolicyVersion: '1.0.0-rc.1-legacy'` and an explanatory `legacyNote` while keeping `recipientName`, `scorePct`, `achievementDate`, and `localIntegrityHash` strictly immutable.
- **Backup Compatibility:** [`backupService.ts`](../src/services/backupService.ts) exports `schemaVersion: 2` (plain `.json` & PBKDF2 + AES-256-GCM `.enc.cdbackup`) and restores both `v1` and `v2` backup archives transparently.
- **Automated Verification:** Covered end-to-end in [`tests/unit/remediationAndMigration.test.ts`](../tests/unit/remediationAndMigration.test.ts) (creates real `v1` Dexie DB with existing profile & legacy cert, opens `v2` over it, confirms preservation, integrity hash match, and new Knowledge Library writes).
