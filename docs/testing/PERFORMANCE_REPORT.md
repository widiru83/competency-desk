# Performance Benchmark Report — Competency Desk (`v1.0.11`)

> Detailed real-browser benchmark measurements (`Chromium` desktop + `390x844` mobile + `WebKit` 10,934-item & `8,501 B` x `100k` IndexedDB suite) are recorded in [`reports/BROWSER_PERFORMANCE_REPORT.md`](../../reports/BROWSER_PERFORMANCE_REPORT.md).

## 1. Current `v1.0.11` Bundle & Asset Footprint (`vite build`)
- **Initial JS Entry (`dist/assets/index-Dw4px3rz.js`)**: `521.45 kB` raw / **`161.04 kB` gzipped** (`< 500 kB` target **MET**).
- **Initial CSS (`dist/assets/index-BgsSYS5s.css`)**: `59.32 kB` raw / `10.20 kB` gzipped.
- **Lazy Chunks**: `ExamSimulatorPage` (`18.97 kB` gz), `HomePage` (`8.56 kB` gz), `DownloadCenterPage` (`7.50 kB` gz), `KnowledgeLibraryPage` (`5.58 kB` gz), `CertificatesPage` (`6.33 kB` gz), `certificateService` (`13.57 kB` gz), `jspdf` (`112.40 kB` gz — loaded only on PDF export).
- **PWA App Shell Precache (`dist/sw.js`)**: `44` entries (`2003.97 KiB`), zero `reports/sme-review-packs/` or `reports/e2e-screenshots/` leakage.
- **Exact Artifact Bytes (`v1.0.11`)**:
  - `dist/`: `12,571,743` bytes (`915` files).
  - `public/question-packs/`: `9,158,166` bytes (`872` files).
  - `218` `.json.gz` corpus: `7,734,902` bytes compressed / `93,643,796` bytes uncompressed.

## 2. Browser IndexedDB Scaling Summary (from `reports/BROWSER_PERFORMANCE_REPORT.md`)
- **Chromium Real `10,934`-Item IndexedDB (`8,576 B/item` mean)**: `3,179.0 ms` bulk ingest | `PMP` `72`-row indexed read `2.1 ms` | `79.09 MB` storage (`10,319.1 MB` quota) | Command Palette `Cmd/Ctrl+K` `5.6 ms` | Knowledge Library search `6.9 ms`.
- **WebKit (Safari Engine) Real `10,934`-Item IndexedDB**: `4,170.6 ms` ingest | `PMP` `72`-row indexed read `1.0 ms` | **`106.85 MB` of `1,000.0 MB` WebKit quota** (driving `BL-017` `>=70%` Download Center storage guard).
- **Chromium Realistic `100,000`-Row Scaling (`8,501 B/record`)**: `1,968.6 ms` chunked write | `12.8 ms` indexed 500-row read | `551.76 MB` storage | `0` errors.
