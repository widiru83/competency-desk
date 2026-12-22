# Independent Findings & Remediation Status (`v1.0.6`)

| Tracked Finding | Origin / Audit | Remediation Status in `v1.0.6` | Evidence |
|---|---|---|---|
| Legacy HTML 88.7% longest-ID bias & 772 duplicate texts | Pre-PWA Audit | **RESOLVED** (`0` near-dups; worst bias `28%` across 218 packs) | `validate:content`, `run-audit.mjs` |
| `v1.0.4` 54 tracks `>=30%` bias (worst `34%`) | `v1.0.5` Audit | **RESOLVED** (`0` tracks `>=30%`; max bias `28.00%`) | `reports/academic-audit-latest.json` |
| Wave 1B `PBJ-LKPP-L1`, `UU-PDP-DPO` & `TAX-BREVET-AB` templating + omnichannel bleed | `v1.0.5` PM Audit | **RESOLVED** (`repDec=0`, `repOpen=0`, bias `<=28%`, `0` `"retail omnichannel"` bleed) | `v106Hardening.test.ts`, `run-audit.mjs` |
| 2026 Citation Precision (`PER-12/PJ/2026`, `PMK 11/2025`, `PMK 53/2025`, `OWASP Aug 3 2026`, `POJK 13/2021` `Pasal 37 huruf c`, `PMBOK 8` Errata p. 46 & p. 185, `PP 33/2026`) | `v1.0.6` Directive | **RESOLVED** via primary official source verification (`ojk.go.id`, `pajak.go.id`, `bpk.go.id`, `owasp.org`, `pmi.org`, `lkpp.go.id`) | `referenceCatalog.ts`, `formulaLabData.ts`, `v106Hardening.test.ts` |
| Stray `REF-DJP-TAX-HPP-ID` substring match on `/kup/` inside `Backup` & `XLOOKUP` | `v1.0.6` Audit | **RESOLVED** via `\b` word boundaries in `catalog-pack-builder.mjs` (`0` tax ref leaks across non-tax tracks) | Rebuilt 218 packs, 10-track audit |
| Single-reference tracks (`M-01`: 85 tracks with 1 ref) | `v1.0.5` Audit | **RESOLVED** (`min = 2`, `median = 2`, `max = 14`, `0` single-ref tracks) | `catalog/reference-registry.json` (`67` entries) |
| Missing Human-Gated SME Review Pack Importer (Sprint 2) | `v1.0.6` Directive | **RESOLVED** (`pnpm import:sme-pack` fail-closed `--po-signoff`, AI rejection, backlog JSON, `0` live promotions) | `scripts/academic-audit/import-sme-pack.mjs`, `v106Hardening.test.ts` |
| 100k Benchmark Stripped-Stub Payload & WebKit Gap | `v1.0.6` Directive | **RESOLVED** (`8,501 B/record` realistic payload up to `100,000` + `390x844` mobile + live WebKit metrics) | `tests/performance/browser-benchmark.mjs` |
| `MAX_SIMILARITY_ITEMS = 600` Silent Cap Blind Spot | `v1.0.6` Directive | **RESOLVED** (`similarityCheckTruncated` warning flag tested at `N=605`) | `src/validation/questionValidator.ts`, `v106Hardening.test.ts` |
| Remaining `210` Template-Generated Non-Pilot Packs | `v1.0.6` Audit | **FLAGGED OPEN** (`templateRepetitionWarning = true`; kept in `Practice Preview` pending Sprint 2+ native rewrite & SME review) | `run-audit.mjs`, `ACADEMIC_VALIDATION_REPORT.md` |
