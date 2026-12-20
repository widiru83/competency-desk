# Known Limitations & Honest Readiness Scope

1. **Pilot Question Quantities vs. 200-Track Target**: `v1.0.0-rc.1` delivers 5 live pilot packages (`PMP`: 72, `PSM-II`: 62, `CISSP`: 50, `SENIOR-BA`: 50, `STRATEGIC-COMM`: 50; total 284 bilingual pairs). Tracks `001–200` outside these 5 pilots carry full blueprints and governance classifications in `IN_DEVELOPMENT` status until authored and audited.
2. **Competency Levels L2–L5 on Pilot Packs**: Levels requiring 75–150 distinct items are intentionally disabled cleanly until those pilot packs expand to >=75 / >=100 / >=125 / >=150 questions, rather than padding with duplicate or parameterized variants.
3. **Empirical Psychometric Validation**: All pilot items are structurally verified and bias-tested (`<=35%` across 11 heuristics), and carry status `PENDING_EMPIRICAL_VALIDATION` until real-world candidate response samples enable item difficulty/discrimination/DIF calibration.
4. **Offline Content Protection**: Client-side offline question banks cached in browser IndexedDB cannot physically prevent technical extraction on a user's own device; future Enterprise edition commercial protections belong server-side outside the Free Web Edition.
5. **Local Certificate Verification**: Certificate SHA-256 hashes verify local snapshot integrity on the issuing device and are not backed by an external third-party accreditation registry.
