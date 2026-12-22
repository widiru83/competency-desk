# Data Migration & Package Upgrade Report (`v1 -> v2` & `v1.0.4 -> v1.0.5`)

- **Database Engine:** Dexie v4 (`competency_desk_db`) in [`src/database/db.ts`](../src/database/db.ts).
- **Backward Compatibility Policy:** Non-destructive upgrade preserving `userProfile`, `bookmarks`, `personalNotes`, `readingList`, `examSessions`, `examResults`, `domainResults`, `learningHistory`, and historical `certificates` across both `v1 -> v2` schema upgrades and `v1.0.4 -> v1.0.5` package updates.
- **Automated Verification (`tests/unit/remediationAndMigration.test.ts` & `tests/unit/v105Hardening.test.ts`):**
  1. `v1 -> v2` IndexedDB upgrade retains `userProfile.displayName` and stamps `validationPolicyVersion = '1.0.0-rc.1-legacy'` on pre-existing certificates without invalidating their `localIntegrityHash`.
  2. `v1.0.4 -> v1.0.5` package update transactionally replaces `questionBank` rows for the upgraded track while keeping `bookmarks`, `personalNotes`, `userProfile`, and `v1.0.4` historical certificates intact.
  3. Transactional `importLocalPackageBytes` and `downloadAndInstallPackage` reject corrupted `.json.gz` checksums before mutating IndexedDB stores.
