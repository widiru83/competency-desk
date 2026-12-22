# Discipline-Specific Distractor Guidelines — Competency Desk

> **Purpose**: Standardize psychometric distractor authoring and SME review across all **218 tracks** in Competency Desk. Every incorrect option (`distractor`) must reflect an authentic practitioner misconception, boundary confusion, or near-miss analytical mistake within that specific discipline — **never** cartoonish extremes (`"do nothing"`, `"bypass all rules"`, `"ignore completely"`), filler-word length padding, or generic cross-domain templates.

---

## 1. Universal Authoring Rules (All 6 Discipline Clusters)

1. **Plausibility Under Exam Pressure**: Every distractor should sound defensible to a partially prepared practitioner who confuses two adjacent rules, overlooks one constraint in the stem, or misapplies a formula.
2. **Balanced Natural Syntax & Length**: Write correct options and distractors using parallel grammatical structures (imperative verb + object + condition) and natural length parity without injecting filler words (`altogether`, `voluntarily`, `innocently`).
3. **Specificity of Misconception**: Each distractor must map directly to a concrete `distractorRationale` (EN & ID) explaining *why* that misconception fails against the cited standard/clause.
4. **Zero Cross-Track Boilerplate**: Do not reuse identical canned distractor phrases (e.g., `"transfer full accountability for..."` or `"maximize isolated department output..."`) across unrelated tracks.

---

## 2. Discipline Cluster Archetypes

### Cluster A — Project, Program, PMO, Agile & Scrum
*(PMP, CAPM, PgMP, PfMP, PMI-ACP/RMP/SP/PBA/CP/CPMAI, PSM I–III, PSPO I–III, PSD, SPS, PSK, PAL, PRINCE2, ProKanban PK I, BNSP-PM)*
- **Command-and-Control vs Servant Leadership**: Premature top-down mandate, punishing variance before root-cause analysis, or confusing Product Owner backlog authority with Scrum Master coaching.
- **Predictive vs Adaptive Misapplication**: Freezing emergent discovery into deterministic long-horizon schedules, bypassing Change Control Board (CCB) on baselined scope, or treating Sprint Backlog as unchangeable when Sprint Goal coherence changes.
- **Premature Escalation vs Structured Resolution**: Escalating interpersonal friction directly to executives before facilitating team dialogue or sponsor impact framing.
- **Metric & Formula Inversions**: Inverting `CPI` (`EV/AC` vs `AC/EV`), `SPI` (`EV/PV`), `TCPI` numerator/denominator, confusing *Throughput* vs *Work Item Age*, or optimizing individual utilization (`100%`) over flow/WIP limits.

### Cluster B — Cybersecurity, Cloud, Networking & DevOps
*(ISC2 CISSP/CCSP/SSCP/CC, CompTIA Security+/CySA+, ISACA CISM/CISA/CRISC, ISO 27001, AWS SAA-C03, Azure AZ-104, K8s & Terraform 004, Antivirus/EDR)*
- **Control Layer Mismatch**: Relying on network perimeter controls when application-layer auth/input validation is broken, or citing ISO/IEC 27001 certification where binding legal transfer safeguards are required.
- **Fail-Open vs Fail-Closed Errors**: Treating soft warning logs or partial token verification as safe fallback behavior during auth/TLS failure.
- **Least-Privilege & Separation Gaps**: Over-permissive wildcard IAM policies, shared admin tokens, or skipping MFA phishing-resistance (`FIDO2` vs SMS OTP).
- **Resilience & State-Drift Traps**: Confusing `RTO` (recovery duration) with `RPO` (maximum tolerable data-loss window), or mistaking Terraform declarative state refresh (`terraform refresh`/`state`) for imperative configuration management.

### Cluster C — Law, Government Procurement, Privacy, Tax, Banking Risk & HSE
*(PBJ-LKPP-L1, UU-PDP-DPO, TAX-BREVET-AB, BSMR-BANK-RISK, BNSP-K3-HSE, Corporate Governance, Public Procurement)*
- **Statutory Threshold & Scope Errors**: Applying obsolete caps (e.g., old Rp 200M limit instead of **Perpres 46/2025** Rp 400M direct construction procurement ceiling), omitting Village/APB Desa coverage (`Pasal 64A–64C`), or collapsing `Perpres` vs `PP` implementing mandates (`UU PDP Pasal 58(5)` vs `PP 33/2026`).
- **Tax Base (`DPP`), Rate & Forum Traps**: Multiplying `12%` flat rate directly on non-luxury goods without `11/12 DPP nilai lain` (**PMK 131/2024**), charging PPN on crypto asset deliveries instead of **PPMSE/miner services** (**PMK 50/2025 & PMK 53/2025**), using delta amendments under **PER-12/PJ/2026** replace scheme, or petitioning Tax Court (`Banding`) directly without `DJP Keberatan`.
- **Role Duty & Regulatory Confusion**: Conflating `Data Controller` accountability with `Data Processor` contractual boundaries, bypassing `72-hour` (`3×24 jam`) breach notification, or reversing the `Hierarchy of Controls` (putting PPE ahead of Elimination/Engineering controls in K3).

### Cluster D — Data, Analytics, AI, LLMs & Financial Modeling
*(Data Science, ML/Deep Learning, LLM/Agentic AI, Data Governance/CDMP, Excel & SQL Modeling, Prompt AI & Copilot, PL-300, Big Data)*
- **Statistical & Causal Traps**: Mistaking observational correlation for causal uplift, optimizing accuracy on imbalanced classes instead of Precision/Recall/`F1`, or evaluating p-values without checking statistical power/effect size.
- **Data Leakage & RAG Grounding Failures**: Scaling features across train+test splits before CV, deploying ungrounded LLM generation on enterprise policy queries, or omitting prompt-injection isolation/output sanitization (**OWASP GenAI LLM Top 10 2026**).
- **SQL & Join Fan-Out Errors**: Filtering left-joined nullable columns inside `WHERE` (silently turning `LEFT JOIN` into `INNER JOIN`), double-counting totals across 1-to-many grain joins, or hardcoding relative cell references across Excel lookup models.

### Cluster E — Business Analysis, Communication, Leadership, Marketing & UX
*(IIBA CBAP/CCBA/ECBA/AAC, SENIOR-BA, GCCC CMP/SCMP, STRATEGIC-COMM, Digital Marketing SEO/GA4, UI/UX & WCAG 2.2, Executive C-Suite)*
- **Solutioning Before Elicitation**: Proposing a complete architecture rewrite or vendor tool before tracing root-cause business objectives and workflow bottlenecks (`BABOK` Strategy Analysis).
- **Output vs Outcome & Vanity-Metric Confusion**: Reporting press impressions or pageviews (`outputs`) as proof of stakeholder trust or revenue behavior change (`outcomes` per **AMEC IEF / Barcelona Principles 3.0**), or mistaking **last-click** attribution for incremental conversion lift.
- **Accessibility & Stakeholder Misrouting**: Treating visual color cues alone as sufficient without semantic `ARIA`/keyboard focus contrast (**WCAG 2.2 AA**), or using one-way broadcast messaging in high-anxiety two-way symmetrical crises.

### Cluster F — Academic Disciplines (Bachelor / Master / Doctoral IT & Management)
*(Computer Science, Information Systems, Software Engineering, MBA/DBA, Management Science, Finance, Operations)*
- **Research Design & Methodology Confusion**: Confusing *construct validity* with *internal reliability* (`Cronbach alpha`), cross-sectional correlation with longitudinal causality, or qualitative saturation sampling with probabilistic hypothesis testing.
- **Economic & Corporate Finance Traps**: Including sunk costs in incremental `NPV`/`IRR` cash flows, confusing accounting depreciation shields with cash EBITDA, or ignoring multi-stage agency/governance incentives.
