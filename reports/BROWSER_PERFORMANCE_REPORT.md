# Real Browser Performance Report (`v1.0.5`)

Measured in **headless Chromium** via [`tests/performance/browser-benchmark.mjs`](../tests/performance/browser-benchmark.mjs) against the production `vite preview` build on `darwin arm64`, loading **all `10,934` actual bilingual items across all `218` `.json.gz` packages** into real browser IndexedDB plus scaling synthetic rows up to `100,000`.

*Disclaimer: Synthetic rows (`500..100,000`) measure IndexedDB scalability only and never enter catalog or academic counts.*

## 1. Shell, Package & Real `10,934`-Item Browser Metrics (`v1.0.5`)
- **Cold Startup (`networkidle`):** `670.9 ms`
- **Offline Warm Reload (`Service Worker` precached):** `19.3 ms`
- **Initial JS Entry Bundle (`dist/assets/index-*.js`):** `516.00 kB` raw / **`158.91 kB` gzipped** (`+2.23 kB` vs `156.68 kB` `v1.0.4` baseline; strict `< 500 kB` gate PASS)
- **Workbox Precache (`dist/sw.js`):** `40` entries (`1,919.90 KiB`), zero `reports/sme-review-packs/` leakage
- **218 `.json.gz` Pack Corpus Footprint:** `7,632,009 B` (`7.28 MiB`) compressed / `93,811,171 B` (`89.47 MiB`) uncompressed
- **Total `dist/` Size:** `12,304,475 B` (`11.73 MiB`)
- **Real `10,934`-Item IndexedDB Ingestion:** `3,282.2 ms` (`count()` query `1.1 ms`, `PMP` `72`-row indexed read `2.2 ms`)
- **Storage Estimate (`navigator.storage.estimate()`):** `79.21 MB` used of `10,319.2 MB` quota
- **Chromium JS Heap (`performance.memory`):** `244.6 MB` used / `299.9 MB` total (contrasting sharply with the legacy Node `fake-indexeddb` `869.1 MB` artifact)
- **Download Center `#1 -> #218` Pagination Latency:** `838.6 ms`
- **Command Palette (`Cmd/Ctrl+K`) Multi-Word Search (`terraform 004`):** `6.0 ms`
- **Question Bank (`PMP` `72/72` with `10,934` stored in DB):** `799.9 ms`
- **Knowledge Library Reference Search (`PMBOK` across `67` entries):** `5.0 ms` (`816.9 ms` initial route + tab mount)

## 2. Chromium IndexedDB Scaling Benchmark (`N = 500..100,000`)
| Row Count | Chunked Write (ms) | Indexed 500-Row Track Read (ms) | Chromium `usedJSHeapSize` (MB) |
|---:|---:|---:|---:|
| `500` | `11.7` | `12.6` | `257.4` |
| `2,500` | `28.3` | `7.1` | `258.5` |
| `10,000` | `94.3` | `6.3` | `262.3` |
| `50,000` | `486.3` | `6.3` | `263.9` |
| `100,000` | `989.2` | `6.4` | `256.5` |
