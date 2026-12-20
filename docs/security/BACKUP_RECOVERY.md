# Backup, Restore & Database Recovery

- **Plaintext Snapshot**: `.json` export includes `userProfile`, `applicationSettings`, `examResults`, `domainResults`, `questionExposure`, `spacedRepetition`, `bookmarks`, `learningHistory`, `certificates`, and `studyPlans`.
- **Encrypted Snapshot (`.enc.cdbackup`)**: Uses Web Crypto PBKDF2-HMAC-SHA-256 (250,000 iterations, random 16-byte salt) + AES-256-GCM (random 12-byte IV). Passwords are never saved or cached in IndexedDB or localStorage.
- **Safe Import**: All imported JSON is processed through `safeJsonParse` (prototype-pollution key stripping + file size guard) before transactional `db.transaction('rw', ...)` merge or replace.
- **Transactional Package Protection**: Removing a question package never deletes `examResults`, `learningHistory`, or `certificates`.
