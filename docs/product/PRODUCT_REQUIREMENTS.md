# Product Requirements — Competency Desk (Free Web Edition, `v1.1.0`)

- **Product Name**: Competency Desk (`v1.1.0` Wave 2 Curated Expansion Release; builds on `v1.0.8` `d86dfcb`, `v1.0.9` `301e22b`, `v1.0.10` `8d029cf`, `v1.0.11` `57b519b`)
- **Tagline**: Learn. Practice. Master.
- **Publisher**: Widiru Studio (Product Owner: Widi Raspito Utomo)
- **Edition Strategy**: Free Web Edition — offline-first, local-first, privacy-first PWA (`IDR 0 / USD 0` mandatory publisher OPEX). Enterprise features remain strictly separated for future standalone development.

## Functional & Integrity Requirements
1. **Zero-Login Local Ownership**: Requires only a non-blank local learner display name stored in IndexedDB (`competency_desk_db`); no account creation, OAuth, cloud sync, ads, or hidden telemetry.
2. **218-Track Master Catalog & Compressed Offline Packages**:
   - Tracks `001–218` across 21+ groups (core certifications, cybersecurity, BA, risk, procurement, data, AI, academic IT/Business, executive, `#201–#204` emerging tech, `#205–#210` Indonesian domestic standards, `#211–#218` ProKanban/cloud/analytics global tracks).
   - Lazy `.json.gz` downloads with SHA-256 verification, WebKit/low-quota storage guard (`BL-017`), post-download next-step guidance (`Mulai Latihan` / `Mode Belajar`), collapsible `Detail Teknis Paket`, compact `Kelola` menu, bulk-install confirmation, and sticky batch action bar.
3. **Exam Engine & Blueprint Compliance (`P0-02`, `P0-03`, `P1-01`)**:
   - Enforces Hamilton Largest Remainder allocation without silent cross-domain borrowing in Official Blueprint Simulation and Competency Level Assessments (`L1: 50 / 70%`, `L2: 75 / 75%`, `L3: 100 / 80%`, `L4: 125 / 85%`, `L5: 150 / 90%`).
   - Pre-exam `Practice Preview — Certificate Locked` bilingual notices (`M-02`), neutral/amber `Akhiri Ujian` toolbar & confirmation controls, and strict certificate eligibility gate (`INDEPENDENTLY_REVIEWED`).
4. **Learning Experience, Knowledge Library & Quality Transparency**:
   - Complete 11-field Study & Review panel with normalized reference edition metadata (`68` entries in `public/catalog/reference-registry.json`, capitalized blueprint domain labels, `0` exam-outline/unverified `verifiedClause` leaks), personal bookmarks/notes/reading lists in IndexedDB, Formula Lab with search-result scroll/highlight, Case Study Lab, manually triggered PII-free Question Issue Reporting (`BL-012`), and explicit `Kurasi Mendalam` (`20`) vs `Draft Template` (`198`) maturity badges (`BL-019`).
5. **Opt-In Unified Community Hub (`ADR-009` — Scores + Star/Comment Reviews)**:
   - Explicit user-initiated action only with unchecked-by-default UU PDP consent box; backed by a single isolated Google Sheet + Apps Script Web App (`Config` runtime kill-switch tab, granular `30/20/5` hourly flood caps, obfuscated email + bare-domain filters, formula neutralization).
6. **Security & Encrypted Backup Safeguards**:
   - Zero `eval()`, `new Function()`, or unsafe `innerHTML`; zero `target="_blank"` missing `rel="noopener"`; deterministic RPN math parser; Web Crypto AES-256-GCM optional `.enc.cdbackup` export with explicit bilingual passphrase-loss and single-device warnings.
