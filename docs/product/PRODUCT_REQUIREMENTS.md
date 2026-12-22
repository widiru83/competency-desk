# Product Requirements — Competency Desk (Free Web Edition)

- **Product Name**: Competency Desk (`v1.0.5` Baseline Target)
- **Tagline**: Learn. Practice. Master.
- **Publisher**: Widiru Studio (Product Owner: Widi Raspito Utomo)
- **Edition Strategy**: Free Web Edition — offline-first, local-first, privacy-first PWA (`IDR 0 / USD 0` mandatory publisher OPEX). Enterprise features remain strictly separated for future standalone development.

## Functional & Integrity Requirements
1. **Zero-Login Local Ownership**: Requires only a non-blank local learner display name stored in IndexedDB (`competency_desk_db`); no account creation, OAuth, cloud sync, or telemetry.
2. **218-Track Master Catalog & Compressed Offline Packages**:
   - Tracks `001–218` organized into 21+ domain groups (core certifications, cybersecurity, BA, risk, procurement, data, AI, academic IT/Business degrees, executive tracks, emerging tech `#201–#204`, Indonesian domestic standards `#205–#210`, and ProKanban/cloud/analytics global tracks `#211–#218`).
   - Lazy `.json.gz` downloads verified with SHA-256 checksums and transactional IndexedDB installation.
3. **Exam Engine & Blueprint Compliance (`P0-02`, `P0-03`, `P1-01`)**:
   - Enforces Hamilton Largest Remainder allocation without silent cross-domain borrowing in Official Blueprint Simulation and Competency Level Assessments (`L1: 50 / 70%`, `L2: 75 / 75%`, `L3: 100 / 80%`, `L4: 125 / 85%`, `L5: 150 / 90%`).
   - Pre-exam Practice Preview / Certificate Locked bilingual notice (`M-02`) on unreviewed tracks; strict certificate eligibility validation at submission.
4. **Learning Experience, Knowledge Library & Issue Reporting (`BL-012`)**:
   - Complete 11-field Study & Review panel, `67`-entry normalized reference catalog (`public/catalog/reference-registry.json`), personal bookmarks/notes/reading lists in IndexedDB, Formula Lab, Case Study Lab, and manually triggered PII-free Question Issue Reporting (`ReportQuestionButton`).
5. **Security & Encrypted Backup Safeguards**:
   - Zero `eval()`, `new Function()`, or unsafe `innerHTML`; deterministic RPN math parser; Web Crypto AES-256-GCM optional `.enc.cdbackup` export with explicit bilingual warnings for passphrase loss, single-device storage, and internal non-accredited certificates.
