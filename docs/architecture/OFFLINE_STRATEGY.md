# Offline Strategy & Data Synchronization Independence

1. **Zero Network Dependency After Package Install**: All UI chrome, icons, exam logic, safe arithmetic evaluator, SM-2 repetition scheduler, PDF generator (`jspdf` bundled lazily), Canvas PNG/JPG exporters, and offline social caption generator execute 100% locally in-browser.
2. **Modular On-Demand Acquisition**: Users select which learning packages (`question-packs/<track>/questions-v1.0.0.json.gz`) to download and store in IndexedDB, or import compatible `.json` / `.json.gz` files offline.
3. **Session Durability**: Every exam interaction (answer, flag, strike, confidence, remaining timer) persists incrementally in IndexedDB (`examSessions` table) so browser reloads, accidental closes, or offline transitions restore the active session intact.
