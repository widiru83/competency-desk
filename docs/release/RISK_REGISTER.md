# Risk Register — Competency Desk Free Web Edition (`v1.0.5`)

> Synchronized with `PRODUCT_RISK_REGISTER.md`.

| ID | Risk | Severity | Mitigation | Status |
| :--- | :--- | :--- | :--- | :--- |
| `R-01` | Template/bias defects from legacy HTML simulator | Critical | Ground-up TypeScript engine; automated 12-rule bias (`max = 28%`) + n-gram duplicate (`0`) QA gates | Mitigated |
| `R-02` | Academic scope gap & template repetition in `213` non-pilot packs | High | Honest `Practice Preview` labeling, `templateRepetitionWarning` audit tracking, strict Certificate Gate lock (`0/10,934` reviewed) | Active / Monitored |
| `R-03` | Browser storage eviction or lost backup passphrase | High | Persistent storage request, quota monitor, encrypted `.enc.cdbackup`, explicit EN/ID warnings in Settings | Mitigated |
| `R-04` | GitHub Pages subdirectory path breakage (`/competency-desk/`) | High | Configurable `VITE_BASE_PATH`, relative `BASE_URL` fetches, SW precache tested in E2E | Mitigated |
| `R-05` | Unauthorized certification endorsement claims | Critical | Explicit non-affiliation disclaimers on UI, locked Certificates page, exported PDFs/social cards | Mitigated |
| `R-06` | Bundle bloat (`>500 kB`) or review pack exposure | Medium | External `.json.gz` packs, lazy routes, `158.91 kB` gz entry, `reports/sme-review-packs/` isolated from `dist/` | Mitigated |
