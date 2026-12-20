# Competency Desk — Technical Architecture

## 1. Architectural Separation of Concerns

Competency Desk enforces strict boundaries between:
1. **Application Engine** (`src/features/exam-engine/`, `src/features/learning-engine/`) — pure TypeScript scoring, Hamilton allocation, spaced repetition, and session state machine.
2. **Local Persistence Layer** (`src/database/db.ts`) — versioned Dexie.js IndexedDB database with transactional writes and recovery.
3. **Catalog & Blueprint Governance** (`public/catalog/master-catalog.json`, `src/data/catalog/`) — 200 tracks with verified categories, status tags, and blueprints.
4. **Modular Content Packages** (`public/question-packs/<trackId>/`) — gzipped question banks (`.json.gz`), manifests with SHA-256 checksums, and reference registries.
5. **Academic QA Pipeline** (`src/validation/`, `scripts/content-validation/`) — structural validation, normalized stem/n-gram duplicate detection, and automated answer-bias heuristics (always A/B/C/D, longest/shortest, governance/escalation keywords).
6. **Presentation Layer** (`src/pages/`, `src/components/`, `src/layouts/`) — accessible WCAG 2.2 AA React UI with light/dark/system themes and EN/ID i18n.

## 2. Static Hosting & Base Path Portability

- Vite `base` is configurable via `VITE_BASE_PATH` (default `/competency-desk/` for GitHub Pages `https://widiru83.github.io/competency-desk/`).
- React Router uses `HashRouter` or `BrowserRouter` with `basename` + `404.html` SPA fallback for GitHub Pages direct navigation and refresh recovery.
- All `catalog/` and `question-packs/` fetches resolve relative to `import.meta.env.BASE_URL`.

## 3. Performance Budget & Lazy Loading

- Route-based `React.lazy()` code splitting across all major views.
- Heavy export libraries (`jspdf`, `qrcode`) loaded dynamically only when exporting PDFs/QRs.
- Question banks are never bundled into the main JS chunk; only requested packages are decompressed via `fflate` and indexed into IndexedDB.
- Long question lists use pagination/windowed rendering to support up to 100,000 stored questions without memory exhaustion.
