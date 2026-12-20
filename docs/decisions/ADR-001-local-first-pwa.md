# ADR-001: Local-First IndexedDB + Modular Gzipped Packages Architecture

- **Date:** 2026-12-20
- **Status:** Accepted

## Context
Competency Desk must operate 100% offline as a Free Web Edition PWA on static hosting (GitHub Pages) with zero mandatory OPEX, while supporting up to 200 tracks and 100,000 bilingual questions without bloating the initial JS bundle (<500 KB compressed).

## Decision
1. Use **Dexie.js (IndexedDB)** as the sole local relational-style persistence layer (avoiding SQLite WASM / OPFS complexity).
2. Store question banks outside the JS bundle as gzip-compressed JSON packages (`public/question-packs/<trackId>/questions-v<ver>.json.gz`) verified by SHA-256 and decompressed on demand using `fflate`.
3. Separate application state (Zustand for transient UI/active exam state) from durable learning history and question banks (Dexie transactions).
