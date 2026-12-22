# Real Browser Performance Report (`v1.0.6`)

Measured in **headless Chromium** (desktop + `390x844` mobile viewport) AND **headless WebKit** via [`tests/performance/browser-benchmark.mjs`](../tests/performance/browser-benchmark.mjs) against the production `vite preview` build on `darwin arm64`, loading **all `10,934` actual bilingual items across all `218` `.json.gz` packages** (mean record payload: **`8,576 B`** uncompressed) plus **realistic `8,501 B` full bilingual JSON payloads** scaled up to `100,000` records.

*Disclaimer: Synthetic rows (`500..100,000`) measure IndexedDB scalability only and never enter catalog or academic counts.*

## 1. Shell, Package & Real `10,934`-Item Browser Metrics (`v1.0.6`)
- **Cold Startup (`networkidle`, Chromium desktop):** `585.6 ms` | **Mobile Viewport (`390x844`, `domcontentloaded`):** `30.7 ms`
- **Offline Warm Reload (`Service Worker` precached):** `21.4 ms`
- **Initial JS Entry Bundle (`dist/assets/index-*.js`):** `518.37 kB` raw / **`159.96 kB` gzipped** (`+1.05 kB` vs `158.91 kB` `v1.0.5` baseline; strict `< 500 kB` gate PASS)
- **Workbox Precache (`dist/sw.js`):** `40` entries (`1,922.43 KiB`), zero `reports/sme-review-packs/` leakage (`smeInDist = false`, `smeInSw = false`)
- **218 `.json.gz` Pack Corpus Footprint:** `7.38 MiB` compressed / `89.46 MiB` uncompressed (`dist/` total: `11.91 MiB` across `911` files)
- **Chromium Real `10,934`-Item IndexedDB (`8,576 B/item` avg):** `3,179.0 ms` ingest | `count()` `0.3 ms` | `PMP` `72`-row indexed read `2.1 ms` | `79.09 MB` storage used (`10,319.1 MB` quota) | `245.0 MB` used JS heap (`297.9 MB` total)
- **WebKit (Safari Engine) Real `10,934`-Item IndexedDB:** `94.6 ms` cold startup (`domcontentloaded`) | `4,170.6 ms` ingest | `PMP` `72`-row indexed read `1.0 ms` | **`106.85 MB` storage used of `1,000.0 MB` WebKit quota**
- **Latency Breakdown (`route navigation` vs `in-memory interaction`):**
  - First navigation onto lazy-loaded routes right after bulk `10,934`-item IDB ingestion measures `800.0 ms` (`QuestionBankPage`, `domcontentloaded` + IDB read) and `809.8 ms` (`KnowledgeLibraryPage`); Playwright `networkidle` settle adds `< 2 ms` (`801.5 ms` / `810.0 ms`).
  - Once mounted, interactive queries & pagination are sub-10 ms: Download Center settle `1.0 ms`, Mobile `390x844` Download Center render `40.5 ms`, Command Palette (`Cmd/Ctrl+K` `'terraform 004'`) `5.6 ms`, Knowledge Library Reference Search (`'PMBOK'`) `6.9 ms`.

## 2. Chromium Realistic-Payload IndexedDB Scaling Benchmark (`8,501 B/record`, `N = 500..100,000`)
| Row Count | Payload Size / Record | Chunked Write (`1,000`/tx, ms) | Indexed 500-Row Track Read (ms) | Chromium `usedJSHeapSize` (MB) | `navigator.storage` Usage (MB) | Error |
|---:|---:|---:|---:|---:|---:|---|
| `500` | `8,501 B` | `17.3` | `17.2` | `251.8` | `81.97` | `null` |
| `2,500` | `8,501 B` | `46.1` | `12.4` | `263.1` | `91.45` | `null` |
| `10,000` | `8,501 B` | `190.7` | `12.5` | `271.3` | `127.31` | `null` |
| `50,000` | `8,501 B` | `971.7` | `14.2` | `287.1` | `318.75` | `null` |
| `100,000` | `8,501 B` | `1,968.6` | `12.8` | `272.0` | `551.76` | `null` |

> **Mobile & Safari Storage Advisory**: At realistic full bilingual sizes (`~8.5 kB`/item), `100,000` uncompressed records consume `551.76 MB` in IndexedDB on Chromium Desktop (LevelDB/Snappy compression) and more when uncompressed on WebKit/iOS Safari (`1,000 MB` default cap — `10,934` records used `106.85 MB` on WebKit). This empirical result directly validates Competency Desk's **selective on-demand `.json.gz` package installation architecture** rather than auto-ingesting 100k questions on initial load.
