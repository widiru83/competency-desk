# Risk Register — Competency Desk Free Web Edition (`v1.1.0`)

> Synchronized with [`PRODUCT_RISK_REGISTER.md`](./PRODUCT_RISK_REGISTER.md).

| ID | Risk | Severity | Mitigation | Status |
| :--- | :--- | :--- | :--- | :--- |
| `R-01` | Template/bias defects from legacy HTML simulator | Critical | Ground-up TypeScript engine; automated 12-rule bias (`max = 28%`) + n-gram duplicate (`0`) + anti-repetition protocol (`ANTI_REPETITION_PROTOCOL.md`) | Mitigated on `20` curated; monitored on `198` |
| `R-02` | Academic scope gap & template repetition in `198` non-curated packs | High | Honest `Draft Template` UI badges, `templateRepetitionWarning` & `distractorBoilerplateWarning`, strict Certificate Gate lock (`0 / 10,934` reviewed) | Active / Transparently Disclosed |
| `R-03` | Browser storage eviction, WebKit `~1 GB` cap, or lost backup passphrase | High | Persistent storage request, Download Center WebKit storage budget guard (`>=70%` / `BL-017`), encrypted `.enc.cdbackup`, explicit EN/ID warnings | Mitigated |
| `R-04` | GitHub Pages subdirectory path breakage (`/competency-desk/`) | High | Configurable `VITE_BASE_PATH`, relative `BASE_URL` fetches, SW precache verified offline in 4-browser E2E | Mitigated |
| `R-05` | Unauthorized certification endorsement claims or statutory drift | Critical | Non-affiliation disclaimers, `2026` standards updated (`PP 33/2026` eff. `Jan 16, 2027` handover note, `PMK 11/50/53/2025`, `PER-12/PJ/2026`, `PMBOK 8`, `Terraform 004`) | Mitigated |
| `R-06` | Public Community Hub spam, PII/domain leakage, or formula injection | High | Unchecked UU PDP consent, runtime `Config` kill-switch tab (`AUTO_APPROVE_SCORES`, `ACCEPT_SUBMISSIONS`, `ACCEPT_REVIEWS`), granular `30/20/5` hourly caps, throttled cache invalidation, obfuscated email + bare-domain filters, `' ` formula prefix | Mitigated (`Code.gs` v4 ready for PO deploy) |
| `R-07` | Bundle bloat (`>500 kB`) or SME pack / screenshot exposure in `dist/` | Medium | External `.json.gz` packs, lazy routes (`< 200 kB` initial JS gz), `reports/sme-review-packs/` & `reports/e2e-screenshots/` verified absent from `dist/` and `dist/sw.js` | Mitigated |
