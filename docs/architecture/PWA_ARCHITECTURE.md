# PWA Architecture & Offline Strategy

- **Installability**: Standard Web App Manifest (`dist/manifest.webmanifest`) served under `/competency-desk/` (configurable Vite `base`), original SVG + 192x192 & 512x512 PNG icons under `public/icons/`.
- **Service Worker & Precaching**: `vite-plugin-pwa` (Workbox `generateSW`, `navigateFallback: 'index.html'`, `cleanupOutdatedCaches: true`) precaches the app shell (`index.html`, split JS chunks, CSS, icons) cleanly while excluding `.json.gz` packs from mandatory install-time precache so initial bundle size remains compact and modular packages install explicitly into IndexedDB.
- **SPA Routing**: React Router `<HashRouter>` + `public/404.html` preserves route state seamlessly on GitHub Pages subdirectories and offline reloads.
- **Cross-Tab Conflict Guard**: `BroadcastChannel('competency-desk-tab-sync')` alerts the user cleanly when multiple tabs open concurrently to avoid conflicting IndexedDB exam writes.
