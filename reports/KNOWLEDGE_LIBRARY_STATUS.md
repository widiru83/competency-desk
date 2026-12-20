# Knowledge Library Status (`v1.0.0-rc.2`)

Implemented as a primary navigation workspace ([`src/pages/KnowledgeLibraryPage.tsx`](../src/pages/KnowledgeLibraryPage.tsx), route `/knowledge-library`):
- **Catalog Exploration:** Search across `27` normalized authoritative references with facet filters for Examination Track, Academic Level, Organization, Framework, Publication Year, and Access (`Free Public Resources` vs. `Restricted / Member Copy`).
- **Offline Educational Content:** Offline bilingual summaries, access limitations, license notes, and bidirectional navigation to mapped locally installed questions without redistributing copyrighted full texts.
- **Local IndexedDB Personalization:** Persistent `readingList` (Save Bookmark, Mark as Read), `readingHistory` (View / Save / Read audit trail), and `personalNotes` shared seamlessly with Study Mode and Post-Exam Review via [`QuestionLearningPanel.tsx`](../src/components/QuestionLearningPanel.tsx).
- **Verified E2E & Offline:** Tested offline after Service Worker `ready` in Playwright across Chromium, Firefox, WebKit, and Mobile Chrome.
