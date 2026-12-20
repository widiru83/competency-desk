# Test Strategy — Competency Desk

Multi-layer verification strategy:
1. **Static & Content Gates**: `pnpm validate:content` + `pnpm build:packs` + `pnpm audit:academic` + `tsc --noEmit` + `eslint src scripts tests`.
2. **Unit, Integration & Security Tests (`Vitest` + `fake-indexeddb`)**: Catalog completeness, PMP 500-item `33/41/26` allocation regression, duplicate prohibition, scoring boundary precision (`69%` fail vs `>=70%`), pretest exclusion, Formula Lab math verification, safe arithmetic injection rejection, prototype pollution stripping, AES-256-GCM backup encryption/restoration, immutable certificate integrity, SHA-256 verification of all built `.json.gz` files.
3. **End-to-End Cross-Browser & Offline Tests (`Playwright`)**: Executed against `vite preview` across Chromium, Firefox, WebKit, and Mobile Pixel 7 viewports testing onboarding, bilingual switch, package download, active session reload recovery, built-in calculator, submission & breakdown, and `context.setOffline(true)` launch.
4. **Performance Benchmarks**: Node/IndexedDB synthetic scaling benchmarks (`500` to `100,000` items) and production Vite gzipped bundle measurements.
