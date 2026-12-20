# Local Database Schema (IndexedDB / Dexie.js)

Database Name: `competency_desk_db`  
Current Schema Version: `1`

## Object Stores & Indexes

| Store | Primary Key | Secondary Indexes | Purpose |
| :--- | :--- | :--- | :--- |
| `userProfile` | `profileId` | `updatedAt` | Single-user passwordless local profile |
| `applicationSettings` | `key` | — | Theme, language, font scale, sound/motion prefs |
| `certificationCatalog` | `trackId` | `category, groupCode, status` | Cached 200-track metadata |
| `installedPackages` | `packageId` | `trackId, version, status` | Installed pack state & SHA-256 checksum |
| `packageVersions` | `id` | `packageId, version` | Version history for rollback |
| `questionBank` | `id` | `trackId, domainKey, level, difficulty, questionType, scenarioFamily` | Indexed bilingual questions |
| `questionReferences` | `refId` | `trackId, verificationStatus` | Verified academic/standard citations |
| `examSessions` | `sessionId` | `trackId, status, startedAt` | Active & paused exam sessions (recovery-safe) |
| `examResults` | `resultId` | `trackId, mode, level, completedAt` | Completed exam summary & immutable snapshot |
| `domainResults` | `id` | `resultId, trackId, domainKey` | Per-domain accuracy & time metrics |
| `questionExposure` | `questionId` | `trackId, lastSeenAt, incorrectConfidentCount` | Exposure, first-attempt & confidence calibration |
| `spacedRepetition` | `questionId` | `trackId, nextReviewAt` | SM-2 style offline retention scheduling |
| `bookmarks` | `questionId` | `trackId, createdAt` | User-bookmarked items |
| `learningHistory` | `eventId` | `trackId, timestamp, type` | Audit trail of sessions & milestones |
| `certificates` | `certificateId` | `trackId, level, issuedAt` | Immutable local Certificate of Achievement records |
| `studyPlans` | `planId` | `targetRole, updatedAt` | Competency roadmap & learning goals |
| `academicAudit` | `auditId` | `trackId, auditedAt` | Local QA validation reports |

## Durability & Cross-Tab Concurrency

- All package installs/upgrades run inside `db.transaction('rw', ...)` so working packs are never deleted before replacement validation succeeds.
- Active exam sessions pin `packageVersion` and write checkpoints on every answer/flag/navigation event.
- `BroadcastChannel('competency-desk-sync')` detects concurrent active tabs and warns before conflicting exam mutations.
- `navigator.storage.persist()` requested optionally with quota monitoring via `navigator.storage.estimate()`.
