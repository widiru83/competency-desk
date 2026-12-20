# Risk Register — Competency Desk Free Web Edition

| ID | Risk | Severity | Mitigation | Status |
| :--- | :--- | :--- | :--- | :--- |
| R-01 | Inheriting template/bias defects from legacy HTML simulator | Critical | Independent ground-up TypeScript engine; automated bias + n-gram duplicate QA gates | Mitigated |
| R-02 | Academic scope gap (2,500 pilot / 100,000 long-term target vs authored items) | High | Honest `In Development` labeling, strict validation counts, disallow unvalidated/padded exams | Active / Monitored |
| R-03 | Browser storage eviction losing user history | High | Request `navigator.storage.persist()`, quota monitor, one-click encrypted `.cdbackup` export | Mitigated |
| R-04 | GitHub Pages subdirectory path breakage (`/competency-desk/`) | High | Configurable `VITE_BASE_PATH`, relative `BASE_URL` fetches, SW scope tested in E2E | Mitigated |
| R-05 | Unauthorized certification endorsement claims | Critical | Explicit independent-assessment disclaimers on UI, certificates, and social cards; zero provider logos | Mitigated |
| R-06 | Large JSON bundle bloating initial load >500 KB | Medium | External gzipped packages under `public/question-packs/`, lazy routes, dynamic PDF/QR imports | Mitigated |
