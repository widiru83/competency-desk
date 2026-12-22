# Certificate Eligibility Test Report (`v1.0.5`)

Verified in [`src/services/certificateEligibilityService.ts`](../src/services/certificateEligibilityService.ts), [`tests/unit/examEngine.test.ts`](../tests/unit/examEngine.test.ts), [`tests/unit/v105Hardening.test.ts`](../tests/unit/v105Hardening.test.ts), and [`tests/e2e/app.spec.ts`](../tests/e2e/app.spec.ts):

| Scenario Tested | Expected Result | Observed Result | Status |
|---|---|---|---|
| Level 1 (`34/50` = `68.0%`, all answered, reviewed pool) | Fail — No Certificate | `passed = false`, `null` cert | PASS |
| Level 1 (`35/50` = `70.0%`, all answered, reviewed pool) | Pass — Certificate Issued & SHA-256 Verified | `passed = true`, valid `CD-YYYY-PMP-L1-...` | PASS |
| Level 1 Incomplete (`35` correct + `15` unanswered = `70.0%`) | Score calculated, Certificate REFUSED | `scoredPct = 70`, `certificateEligible = false`, `null` cert | PASS |
| Level 2 (`56/75` FAIL vs `57/75` PASS) | Reject at 56, Issue at 57 | Exact boundary enforced | PASS |
| Level 3 (`79/100` FAIL vs `80/100` PASS) | Reject at 79, Issue at 80 | Exact boundary enforced | PASS |
| Level 4 (`106/125` FAIL vs `107/125` PASS) | Reject at 106, Issue at 107 | Exact boundary enforced | PASS |
| Level 5 (`134/150` FAIL vs `135/150` PASS) | Reject at 134, Issue at 135 | Exact boundary enforced | PASS |
| `P0-02`: 50-question track tested against L2/L3/L4/L5 (`75/100/125/150`) | Locked (insufficient tier pool) | All L2–L5 `compliant = false` | PASS |
| Live `v1.0.5` `PENDING_REVIEW` (`218` tracks / `10,934` items) | Strictly locked via `INDEPENDENTLY_REVIEWED` gate | `certificateEligible = false`, `null` cert | PASS |
