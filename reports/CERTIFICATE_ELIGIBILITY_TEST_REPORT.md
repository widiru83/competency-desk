# Certificate Eligibility Test Report (`v1.0.0-rc.2`)

Verified through [`src/services/certificateEligibilityService.ts`](../src/services/certificateEligibilityService.ts) and automated regression tests in [`tests/unit/examEngine.test.ts`](../tests/unit/examEngine.test.ts) & [`tests/e2e/app.spec.ts`](../tests/e2e/app.spec.ts):

| Scenario Tested | Expected Result | Observed Result | Status |
|---|---|---|---|
| Level 1 (`34/50` = `68.0%`, all answered, eligible pool) | Fail — No Certificate | `passed = false`, `null` cert | PASS |
| Level 1 (`35/50` = `70.0%`, all answered, eligible pool) | Pass — Certificate Issued & SHA-256 Verified | `passed = true`, valid `CD-YYYY-PMP-L1-...` | PASS |
| Level 1 Incomplete (`35` correct + `15` unanswered = `70.0%`) | Score calculated, Certificate REFUSED | `scoredPct = 70`, `certificateEligible = false`, `null` cert | PASS |
| Level 2 (`56/75` FAIL vs `57/75` PASS) | Reject at 56, Issue at 57 | Exact boundary enforced | PASS |
| Level 3 (`79/100` FAIL vs `80/100` PASS) | Reject at 79, Issue at 80 | Exact boundary enforced | PASS |
| Level 4 (`106/125` FAIL vs `107/125` PASS) | Reject at 106, Issue at 107 | Exact boundary enforced | PASS |
| Level 5 (`134/150` FAIL vs `135/150` PASS) | Reject at 134, Issue at 135 | Exact boundary enforced | PASS |
| Unreviewed Pool (`practice_preview` / `PENDING_REVIEW`, `50/50`) | Locked in UI & Refused at Submission | Level locked in UI, `null` cert | PASS |
| Insufficient Domain Quota (`16/17` People with excess Process) | Reject session creation cleanly (no borrowing) | Throws `Strict blueprint domain quota unmet` | PASS |
| Profile Rename After Certificate Issuance | Past certificate snapshot & hash preserved | Snapshot unchanged, `verifyCertificateIntegrity === true` | PASS |

All certificates remain internal Widiru Studio Certificates of Achievement with mandatory non-accreditation disclaimers and local device-only hash integrity verification.
