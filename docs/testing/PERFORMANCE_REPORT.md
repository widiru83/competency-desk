# Performance Benchmark Report — Competency Desk `v1.0.0-rc.1`

## Reference Environment
- **Runtime**: Node `v26.15.0` (IndexedDB synthetic suite via `fake-indexeddb`) + Vite `6.4.6` production build + Playwright `1.66.1` (`chromium`, `firefox`, `webkit`, `mobile-chrome`)
- **Hardware / OS**: `darwin arm64` (Apple M4)

## 1. Bundle & Asset Size (Measured from `vite build`)
- **Main JS Entry (`dist/assets/index-*.js`)**: `323.33 KB` raw / **`99.23 KB` gzipped** (Target `< 500 KB` compressed: **MET**)
- **Shared Core Chunks Loaded Eagerly**: `vendor` `18.62 KB` gz + `storage` `38.03 KB` gz + `icons` `5.73 KB` gz + CSS `8.21 KB` gz ≈ **`~170 KB` compressed** initial interactive shell.
- **Lazy Route / Feature Modules**: `ExamSimulatorPage` (`13.30 KB` gz), `CertificatesPage` (`5.76 KB` gz), `certificateService` (`13.57 KB` gz), `jspdf` (`112.40 KB` gz — loaded only when clicking PDF export).
- **PWA App Shell Precache (`workbox`)**: `55` entries (`1,788.38 KiB` uncompressed precache total, `< 3 MB` target **MET**); `.json.gz` question packs remain excluded from initial JS bundle and downloaded on demand (`~47–71 KB` gzipped per track).

## 2. IndexedDB Synthetic Scaling Benchmark (`tests/performance/run-perf-benchmark.mjs`)
*Disclaimer: Synthetic items are used solely for database throughput measurement and are excluded from catalog/academic counts.*

| Synthetic Bank Size | Bulk Write (`bulkPut`) | Indexed Read (`trackId`) | Node Heap Used |
|---:|---:|---:|---:|
| 500 items | `16.7 ms` | `5.8 ms` | `14.1 MB` |
| 2,500 items | `67.8 ms` | `22.0 ms` | `32.6 MB` |
| 10,000 items | `287.0 ms` | `77.4 ms` | `115.4 MB` |
| 50,000 items | `2,301.3 ms` | `417.0 ms` | `384.6 MB` |
| 100,000 items | `6,354.7 ms` | `854.5 ms` | `869.1 MB` |

Note: On an individual installed track (`50–500` items), indexed IndexedDB retrieval completes in **`5.8 ms`** — well below the `200 ms` target. For banks approaching 50k–100k items in browser storage, batched pagination/cursor streaming is recommended over loading 100k objects into a single array.
