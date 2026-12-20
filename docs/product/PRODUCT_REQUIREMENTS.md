# Product Requirements — Competency Desk (Free Web Edition)

- **Product Name**: Competency Desk (`v1.0.0-rc.1`)
- **Tagline**: Learn. Practice. Master.
- **Publisher**: Widiru Studio (Product Owner: Widi Raspito Utomo)
- **Edition Strategy**: Free Web Edition — merges Community and Professional capabilities into a single permanently free, ad-free, passwordless offline-first PWA (`IDR 0 / USD 0` mandatory publisher OPEX). Enterprise features remain strictly out of scope on a separate future roadmap.

## Core Functional Mandates
1. **Passwordless Local Onboarding**: Requires only a user display name (validated non-blank in IndexedDB); zero logins, passwords, emails, or external telemetry.
2. **200-Track Master Catalog & Modular Packages**:
   - All 200 planned certification, professional, academic IT/Business, and executive tracks defined cleanly with category labels and blueprint verification notes.
   - Question packs load lazily via gzipped JSON (`.json.gz`) verified with SHA-256 checksums and committed transactionally into IndexedDB.
3. **Exam Engine**:
   - Official Blueprint Simulation (with verified weights, pretest exclusion, and Hamilton Largest Remainder domain allocation), Competency Level Assessments (L1–L5), Study Mode (instant rationale), Custom, Weak-Domain, Retake Incorrect, Unseen Only, Formula Practice.
   - Drift-proof timer, pause curtain, question navigator, confidence calibration, option strikethrough, built-in safe calculator (no `eval`/`Function`), refresh session recovery.
4. **Learning Intelligence, Case Studies, Formulas & Competency Matrix**:
   - Offline SM-2 spaced repetition, 2×2 confidence calibration matrix highlighting high-confidence misconceptions, interactive branching Case Study Lab, verified Formula Lab, 19-role Competency Matrix with SVG radar & gap table.
5. **Certificates & Social Cards**:
   - Free local Certificates of Achievement (5 themes, 5 non-color-reliant emblems L1–L5, A4 Landscape/Portrait PDF & PNG export, Web Crypto `CD-...` ID & SHA-256 snapshot integrity, mandatory non-accreditation disclaimer).
   - Local Canvas Social Achievement Cards (1080×1080, 1080×1350, 1080×1920, 1200×627), conservative privacy toggles, offline EN/ID caption generator.
