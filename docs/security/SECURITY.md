# Security & Privacy Architecture

## Privacy-First Guarantees
- **Zero Telemetry & Zero Network Exfiltration:** No analytics SDKs, no tracking pixels, no background telemetry, and no server calls for user records.
- **Single-User Passwordless Profile:** Stored strictly in local IndexedDB. Users can edit, export, or delete all local data at any time.
- **Social Sharing Privacy Defaults:** Optional full name, score, date, and certificate ID toggles on social achievement cards; no automatic social posting.

## Application Security Controls
- **No `eval()` or `new Function()`:** Formula calculator and quantitative checks use a deterministic recursive-descent arithmetic parser.
- **No `dangerouslySetInnerHTML` on untrusted data:** All question stems, options, and imported JSON are rendered as React text nodes and validated against strict TypeScript/runtime schemas.
- **Safe JSON & Package Import:** File size caps (max 25 MB compressed / 50 MB JSON), strict schema validation, prototype-pollution key filtering (`__proto__`, `constructor`, `prototype`), and SHA-256 checksum verification via `crypto.subtle.digest`.
- **Encrypted Backups:** Optional passphrase-protected backups using Web Crypto API (`PBKDF2` with 250,000 SHA-256 iterations + `AES-256-GCM` authenticated encryption). Passwords are never persisted.
- **CSP Meta Policy:** Restricts `script-src 'self'` and `object-src 'none'`.

## Known Offline Content Limitation
As documented in Product Governance, any educational package delivered to an offline client browser can be inspected locally by the device owner. The Free Web Edition makes all content freely accessible and does not rely on security-by-obscurity or client-side DRM.
