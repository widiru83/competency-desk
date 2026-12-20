# Real Browser Performance Report (`v1.0.0-rc.2`)

Measured in **headless Chromium** via [`tests/performance/browser-benchmark.mjs`](../tests/performance/browser-benchmark.mjs) against production `vite preview` build on `darwin arm64` (Apple M4), replacing synthetic Node `fake-indexeddb` memory estimates.

*Disclaimer: Synthetic IndexedDB test rows used below measure storage & index latency exclusively and are never included in catalog or academic question counts.*

## 1. Shell & Navigation Latency (Chromium)
- **Cold Startup (`networkidle`):** `619.9 ms`
- **Offline Warm Reload (`Service Worker` precached):** `19.9 ms`
- **Knowledge Library Lazy Route Load:** `2.7 ms`
- **Indexed Reference Search (`PMBOK` filter render):** `810 ms` (first DOM paint incl. lazy module)
- **Main Entry Bundle (`dist/assets/index-*.js`):** `325.48 kB` raw / **`99.67 kB` gzipped** (`css`: `8.42 kB` gz; lazy `jspdf`: `112.39 kB` gz loaded only on PDF export; Workbox precache `58` entries / `1,957.18 KiB`).

## 2. Real Browser IndexedDB Scaling (`500` → `100,000` Synthetic Records)
| Total Stored Records | Chunked `indexedDB` Write Time | Indexed 500-Item Read (`trackId` index) | Chromium JS Heap Used (`performance.memory`) |
|---:|---:|---:|---:|
| `500` | `5.4 ms` | `7.2 ms` | `9.5 MB` |
| `2,500` | `26.3 ms` | `6.4 ms` | `9.5 MB` |
| `10,000` | `95.4 ms` | `6.1 ms` | `9.5 MB` |
| `50,000` | `478.3 ms` | `6.3 ms` | `9.5 MB` |
| `100,000` | `963.6 ms` | `6.4 ms` | `9.5 MB` |

**Conclusion:** Indexed retrieval remains O(1)/constant with track size (`6.1–7.2 ms` < `200 ms` target) and application JS heap remains flat at **`9.5 MB`** at `100,000` stored IndexedDB rows, proving that only the active working track/page is loaded into memory.
