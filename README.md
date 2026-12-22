# Competency Desk — Free Web Edition

**Learn. Practice. Master.**  
Published by **Widiru Studio** · Product Owner: **Widi Raspito Utomo**

Competency Desk is an offline-first, local-first, privacy-first Progressive Web Application (PWA) for professional certification preparation, academic curriculum assessment, executive competency benchmarking, quantitative formula practice, and case-study decision training.

## Core Principles

- **Free Web Edition**: All available learning tracks, exam modes, analytics, certificates, and social achievement cards are 100% free with zero subscriptions, zero ads, and zero login.
- **Offline-First & Local-First**: Powered by IndexedDB (Dexie.js), Service Worker + Workbox Cache Storage, and modular gzipped question packages (`public/question-packs/*.json.gz`).
- **Zero Mandatory Publisher OPEX**: Static hosting compatible (GitHub Pages at `/competency-desk/` or configurable `VITE_BASE_PATH`), with optional zero-cost opt-in Community Scoreboard via Google Apps Script (`VITE_COMMUNITY_SCOREBOARD_ENDPOINT`).
- **Privacy-First**: Single-user passwordless local profile stored strictly in IndexedDB. No telemetry, no tracking, no automatic server transmission (public score sharing occurs only upon explicit user consent).
- **Academic Integrity**: Strict separation between software engine, blueprints, academic content, and empirical validation. Unreviewed or incomplete banks are explicitly labeled `In Development` / `Pending Empirical Validation`.

## Project Structure

- `src/app/` — App shell, router, error boundaries, bootstrap
- `src/components/` — Reusable UI primitives, accessible charts, modals
- `src/layouts/` — Navigation sidebar, topbar, responsive mobile drawer
- `src/pages/` — Top-level route views (Home, Catalogs, Exam Simulator, Labs, Matrix, Analytics, Certificates, Download Center, Academic Audit, Settings, User Guide)
- `src/features/` — Domain-isolated feature modules
- `src/database/` — Versioned Dexie.js IndexedDB schema & transactional stores
- `src/services/` — Package manager, Web Crypto integrity, backup/restore, PDF/PNG exports
- `src/workers/` — Web Worker for non-blocking package validation and duplicate/bias QA
- `src/i18n/` — Complete English (`en`) and Indonesian (`id`) translations
- `public/catalog/` — Master 218-track catalog & 67-entry normalized reference registry
- `public/question-packs/` — Gzipped modular question packages + manifests + blueprints
- `scripts/` — Automated content validation, pack building, and academic audit scripts
- `tests/` — Unit, integration, academic QA, security, performance, and Playwright E2E tests
- `docs/` — Product, architecture, academic, decision, testing, and release documentation

## Commands

```bash
pnpm install
pnpm dev                # Local dev server
pnpm typecheck          # Strict TypeScript check
pnpm lint               # ESLint
pnpm test               # Vitest unit, integration & academic tests
pnpm validate:content   # Structural, duplicate & answer-bias QA across question packs
pnpm build:packs        # Build compressed .json.gz packs & SHA-256 manifests
pnpm audit:academic     # Academic repetition & bias audit report
pnpm export:sme-pack    # Export offline SME review CSV/MD sheets to reports/sme-review-packs/
pnpm build              # Production static build (dist/)
pnpm test:e2e           # Playwright cross-browser & offline PWA tests
```
