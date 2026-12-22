# Data Migration & Package Upgrade Report (`v1 -> v2` & `v1.0.5 -> v1.0.6`)

- **Database Engine:** Dexie v4 (`competency_desk_db`) in [`src/database/db.ts`](../src/database/db.ts).
- **Backward Compatibility Policy:** Non-destructive upgrade preserving `userProfile`, `bookmarks`, `personalNotes`, `readingList`, `examSessions`, `examResults`, `domainResults`, `learningHistory`, and historical `certificates` across `v1 -> v2` schema upgrades and `v1.0.4 -> v1.0.5 -> v1.0.6` package updates.
- **Automated Verification (`tests/unit/remediationAndMigration.test.ts`, `v105Hardening.test.ts` & `v106Hardening.test.ts`):**
  1. `v1 -> v2` IndexedDB upgrade retains `userProfile.displayName` and stamps `validationPolicyVersion = '1.0.0-rc.1-legacy'` on pre-existing certificates without invalidating their `localIntegrityHash`.
  2. `v1.0.5 -> v1.0.6` package update (`PBJ-LKPP-L1`, `UU-PDP-DPO`, `TAX-BREVET-AB`, and all `218` packs) transactionally replaces `questionBank` rows while preserving `bookmarks`, `personalNotes`, `userProfile`, and prior `v1.0.4` / `v1.0.5` historical certificates intact (`v106Hardening.test.ts`).
  3. Transactional `importLocalPackageBytes` and `downloadAndInstallPackage` verify SHA-256 checksums before committing any IndexedDB package update.
