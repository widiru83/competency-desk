# SME Offline Review Sheet — CISSP (v1.0.10)

- **Generated**: `2026-12-23T12:31:43.280Z`
- **Package Version**: `v1.0.10`
- **Package SHA-256**: `40973be767b97d94493c3188ecc81a8037c14c51b730d57c1fdc79f8a91a3c42`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## CISSP-0001 — Security & Risk Mgmt | L2 (Apply / analytical)

- **EN Stem**: An enterprise application server cluster has an Asset Value (AV) of $400,000. A ransomware threat carries an Exposure Factor (EF) of 35% and an Annualized Rate of Occurrence (ARO) of 0.25 (once every 4 years). What is the Annualized Loss Expectancy (ALE) before safeguards?
- **ID Stem**: Sebuah kluster server aplikasi perusahaan memiliki Asset Value (AV) sebesar $400.000. Ancaman ransomware memiliki Exposure Factor (EF) 35% dan Annualized Rate of Occurrence (ARO) 0,25 (sekali tiap 4 tahun). Berapa Annualized Loss Expectancy (ALE) sebelum pengendalian?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Domain 1 — Security and Risk Management | Clause: Domain 1 — Security and Risk Management)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $560,000 per year | **ID:** $560.000 per tahun
  - _Rationale EN_: Divides SLE by 0.25 instead of multiplying by 0.25.
  - _Rationale ID_: Membagi SLE dengan 0,25 alih-alih mengalikan.
- [KEY] `opt_1`: **EN:** $35,000 per year | **ID:** $35.000 per tahun
  - _Rationale EN_: Correct: SLE = 400,000 × 0.35 = $140,000; ALE = 140,000 × 0.25 = $35,000.
  - _Rationale ID_: Benar: SLE = 400.000 × 0,35 = $140.000; ALE = 140.000 × 0,25 = $35.000.
- [   ] `opt_2`: **EN:** $140,000 per year | **ID:** $140.000 per tahun
  - _Rationale EN_: $140,000 is the Single Loss Expectancy (SLE), forgetting to multiply by ARO = 0.25.
  - _Rationale ID_: $140.000 adalah Single Loss Expectancy (SLE), belum dikalikan ARO 0,25.
- [   ] `opt_3`: **EN:** $100,000 per year | **ID:** $100.000 per tahun
  - _Rationale EN_: Multiplies AV × ARO ($400k × 0.25) while omitting Exposure Factor 35%.
  - _Rationale ID_: Mengalikan AV × ARO tanpa memperhitungkan Exposure Factor 35%.

- **Explanation (EN)**: Single Loss Expectancy (SLE) = Asset Value × Exposure Factor = $400,000 × 0.35 = $140,000. Annualized Loss Expectancy (ALE) = SLE × ARO = $140,000 × 0.25 = $35,000/year.
- **Explanation (ID)**: SLE = $400.000 × 0,35 = $140.000. ALE = SLE × ARO = $140.000 × 0,25 = $35.000/tahun.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0002 — Security & Risk Mgmt | L1 (Understand / conceptual)

- **EN Stem**: After a board audit, a CISO conducts vendor security assessments, reviews statutory privacy requirements, and drafts an updated encryption standard, then ensures teams actually patch critical servers and enforce MFA daily. Which pairing accurately maps these activities?
- **ID Stem**: Setelah audit dewan, seorang CISO melakukan penilaian keamanan vendor, meninjau aturan privasi wajib, dan menyusun standar enkripsi baru, lalu memastikan tim benar-benar menambal server kritis dan menerapkan MFA setiap hari. Pasangan mana yang paling tepat memetakan aktivitas ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 1 — Legal, Regulatory, and Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both activities represent Pure Risk Transference under contract law. | **ID:** Kedua aktivitas tersebut merupakan Transfer Risiko Murni menurut hukum kontrak.
  - _Rationale EN_: Risk transference shifts financial liability to insurers/third parties, not internal patching.
  - _Rationale ID_: Transfer risiko memindahkan tanggung jawab finansial, bukan penambalan internal.
- [   ] `opt_1`: **EN:** Neither applies unless a security breach has already been litigated. | **ID:** Keduanya tidak berlaku kecuali pelanggaran keamanan sudah digugat di pengadilan.
  - _Rationale EN_: Due Care and Due Diligence are proactive governance duties before incidents occur.
  - _Rationale ID_: Due Care dan Due Diligence merupakan kewajiban tata kelola proaktif sebelum insiden.
- [KEY] `opt_2`: **EN:** Assessing risks and standards = Due Diligence; executing patching and MFA operations = Due Care. | **ID:** Menilai risiko dan standar = Due Diligence; menjalankan penambalan dan operasi MFA = Due Care.
  - _Rationale EN_: Correct: Due Diligence is prudent investigation/planning; Due Care is practicing reasonable protective action.
  - _Rationale ID_: Benar: Due Diligence adalah investigasi/perencanaan cermat; Due Care adalah tindakan perlindungan nyata.
- [   ] `opt_3`: **EN:** Patching critical servers = Due Diligence; reviewing vendor risk reports = Due Care. | **ID:** Menambal server kritis = Due Diligence; meninjau laporan risiko vendor = Due Care.
  - _Rationale EN_: Reverses the definitions of Due Care and Due Diligence.
  - _Rationale ID_: Membalik definisi Due Care dan Due Diligence.

- **Explanation (EN)**: In CISSP governance, Due Diligence ("do the homework") means researching risks, standards, and compliance obligations; Due Care ("do the right thing") means taking reasonable action to protect assets.
- **Explanation (ID)**: Due Diligence berarti meneliti risiko dan kepatuhan secara cermat, sedangkan Due Care berarti mengambil tindakan perlindungan wajar secara konsisten.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0003 — Security & Risk Mgmt | L3 (Analyze / situational_judgment)

- **EN Stem**: A financial institution plans to integrate a third-party analytics SDK into its core mobile banking app. Which governance control best mitigates hidden transitive library vulnerabilities in the supply chain?
- **ID Stem**: Sebuah lembaga keuangan berencana mengintegrasikan SDK analitik pihak ketiga ke dalam aplikasi mobile banking intinya. Kontrol tata kelola mana yang paling tepat memitigasi kerentanan pustaka transitif tersembunyi di rantai pasok?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-GENERAL-800` — NIST Computer Security Resource Center (SP 800 Series: 800-34, 800-38D, 800-40, 800-41, 800-92, 800-115, 800-128, 800-161, 800-162) (Section: Domain 1 — Supply Chain Risk Management | Clause: Domain 1 — Supply Chain Risk Management)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Accept a generic verbal assurance from the vendor account manager that no open-source code was used. | **ID:** Menerima jaminan lisan umum dari manajer akun vendor bahwa tidak ada kode open-source yang dipakai.
  - _Rationale EN_: Verbal claims lack verifiable supply-chain evidence.
  - _Rationale ID_: Klaim lisan tidak memberikan bukti rantai pasok yang dapat diverifikasi.
- [   ] `opt_1`: **EN:** Disable TLS certificate pinning in the mobile app so the SDK loads dependencies dynamically at runtime. | **ID:** Menonaktifkan TLS certificate pinning di aplikasi agar SDK memuat dependensi secara dinamis saat runtime.
  - _Rationale EN_: Dynamic unverified dependency loading worsens supply-chain hijack risk.
  - _Rationale ID_: Memuat dependensi dinamis tanpa verifikasi memperparah risiko pembajakan.
- [   ] `opt_2`: **EN:** Grant the analytics SDK full unrestricted read access to customer biometric keystores. | **ID:** Memberikan akses baca penuh tanpa batas kepada SDK analitik ke penyimpanan kunci biometrik pelanggan.
  - _Rationale EN_: Violates least privilege and data minimization.
  - _Rationale ID_: Melanggar prinsip hak akses paling minimal dan minimasi data.
- [KEY] `opt_3`: **EN:** Require a verified Software Bill of Materials (SBOM), automated SCA vulnerability scanning in CI/CD, and signed package verification. | **ID:** Mewajibkan Software Bill of Materials (SBOM) terverifikasi, pemindaian kerentanan SCA otomatis di CI/CD, dan verifikasi tanda tangan paket.
  - _Rationale EN_: Correct: SBOM + SCA + artifact signing directly establishes supply-chain visibility per NIST SSDF/CSF.
  - _Rationale ID_: Benar: SBOM, pemindaian SCA, dan verifikasi tanda tangan paket memberi visibilitas rantai pasok perangkat lunak.

- **Explanation (EN)**: Modern Software Supply Chain Risk Management (NIST SP 800-161 / SSDF) relies on SBOM transparency, automated dependency scanning, and cryptographic integrity checks.
- **Explanation (ID)**: Manajemen risiko rantai pasok perangkat lunak mengandalkan SBOM, pemindaian dependensi otomatis, dan verifikasi integritas kriptografis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0004 — Security & Risk Mgmt | L2 (Apply / analytical)

- **EN Stem**: A Business Impact Analysis (BIA) establishes that an electronic clearing system has a Maximum Tolerable Downtime (MTD/MTPD) of 4 hours, a Recovery Time Objective (RTO) of 2 hours, and a Recovery Point Objective (RPO) of 15 minutes. Which strategy satisfies BOTH objectives?
- **ID Stem**: Business Impact Analysis (BIA) menetapkan bahwa sistem kliring elektronik memiliki Maximum Tolerable Downtime (MTD) 4 jam, Recovery Time Objective (RTO) 2 jam, dan Recovery Point Objective (RPO) 15 menit. Strategi mana yang memenuhi KEDUA target tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-GENERAL-800` — NIST Computer Security Resource Center (SP 800 Series: 800-34, 800-38D, 800-40, 800-41, 800-92, 800-115, 800-128, 800-161, 800-162) (Section: Domain 1 — Business Continuity & BIA | Clause: Domain 1 — Business Continuity & BIA)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Warm/hot standby site with asynchronous database log shipping every 5 minutes and automated failover tested under 90 minutes. | **ID:** Situs siaga warm/hot dengan pengiriman log basis data asinkron tiap 5 menit dan failover otomatis teruji di bawah 90 menit.
  - _Rationale EN_: Correct: 5-minute log shipping meets RPO <= 15m; 90-minute failover meets RTO <= 2h (< 4h MTD).
  - _Rationale ID_: Benar: Replikasi log 5 menit memenuhi RPO <= 15 menit; failover 90 menit memenuhi RTO <= 2 jam.
- [   ] `opt_1`: **EN:** Nightly tape backups shipped off-site every morning paired with a cold standby contract (48-hour hardware provisioning). | **ID:** Pencadangan pita malam hari dikirim ke luar lokasi setiap pagi dengan kontrak cold standby (penyediaan 48 jam).
  - _Rationale EN_: Fails both RPO (up to 24h data loss) and RTO (48h >> 2h).
  - _Rationale ID_: Gagal di keduanya: kehilangan data hingga 24 jam dan pemulihan 48 jam.
- [   ] `opt_2`: **EN:** Hourly database snapshots copied to local rack storage inside the same server room. | **ID:** Snapshot basis data per jam ke penyimpanan lokal di dalam ruang server yang sama.
  - _Rationale EN_: Hourly snapshots exceed 15-minute RPO and lack site-level resilience.
  - _Rationale ID_: Interval per jam melanggar RPO 15 menit dan tidak tahan bencana lokasi.
- [   ] `opt_3`: **EN:** Continuous real-time synchronous replication with a 6-hour manual DNS cutover procedure. | **ID:** Replikasi sinkron real-time berkelanjutan dengan prosedur cutover DNS manual selama 6 jam.
  - _Rationale EN_: 6-hour cutover breaches both RTO (2h) and MTD (4h).
  - _Rationale ID_: Cutover 6 jam melanggar RTO (2 jam) dan bahkan melampaui MTD (4 jam).

- **Explanation (EN)**: RPO defines maximum acceptable data loss (requiring backups/replication <= 15m), while RTO defines maximum recovery duration (<= 2h, safely inside 4h MTD).
- **Explanation (ID)**: RPO menentukan batas kehilangan data maksimal (<= 15 menit), sedangkan RTO menentukan waktu pemulihan maksimal (<= 2 jam, di bawah MTD 4 jam).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0005 — Security & Risk Mgmt | L1 (Understand / conceptual)

- **EN Stem**: After implementing MFA and network segmentation, a residual risk of $18,000/year remains on a legacy manufacturing controller because patching would void vendor safety certification. Who has the authority to formally sign off on accepting this residual risk?
- **ID Stem**: Setelah menerapkan MFA dan segmentasi jaringan, masih tersisa risiko residu $18.000/tahun pada pengendali manufaktur lama karena penambalan membatalkan sertifikasi keselamatan vendor. Siapa yang berwenang menandatangani penerimaan risiko residu tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-37R2` — NIST SP 800-37 Rev. 2: Risk Management Framework for Information Systems and Organizations (Section: Domain 1 — Risk Management Roles & Risk Acceptance | Clause: Domain 1 — Risk Management Roles & Risk Acceptance)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The firewall administrator configuring the network ACL. | **ID:** Administrator firewall yang mengonfigurasi ACL jaringan.
  - _Rationale EN_: System administrators implement technical controls, not govern business risk appetite.
  - _Rationale ID_: Administrator menerapkan kontrol teknis, bukan menentukan selera risiko bisnis.
- [KEY] `opt_1`: **EN:** Senior business management / designated Risk Executive (Authorizing Official) accountable for the business unit. | **ID:** Manajemen senior bisnis / Eksekutif Risiko (Authorizing Official) yang bertanggung jawab atas unit bisnis tersebut.
  - _Rationale EN_: Correct: Risk acceptance is a business leadership decision, never solely a technical IT choice.
  - _Rationale ID_: Benar: Penerimaan risiko adalah kewenangan pimpinan bisnis/Authorizing Official, bukan staf teknis semata.
- [   ] `opt_2`: **EN:** The junior SOC analyst who flagged the vulnerability in the scanner report. | **ID:** Analis SOC junior yang menemukan kerentanan dalam laporan pemindaian.
  - _Rationale EN_: SOC analysts identify and escalate risks; they cannot accept enterprise liability.
  - _Rationale ID_: Analis SOC mengidentifikasi risiko, bukan menandatangani penerimaan tanggung jawab perusahaan.
- [   ] `opt_3`: **EN:** The external penetration testing consultant after completing the engagement. | **ID:** Konsultan uji penetrasi eksternal setelah menyelesaikan kontrak pengujian.
  - _Rationale EN_: External testers report findings; they hold no organizational risk ownership.
  - _Rationale ID_: Penguji eksternal hanya melaporkan temuan dan tidak memiliki kewenangan bisnis.

- **Explanation (EN)**: In CISSP and NIST RMF, security professionals advise and implement controls, while senior business executives / Authorizing Officials formally accept residual risk.
- **Explanation (ID)**: Dalam tata kelola CISSP dan NIST RMF, praktisi keamanan menganalisis dan menerapkan kontrol, sementara pimpinan bisnis berwenang menerima risiko residu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0006 — Security & Risk Mgmt | L1 (Remember / conceptual)

- **EN Stem**: An organization publishes: (1) "Sensitive customer data must be protected in transit," and (2) "All external web APIs must use TLS 1.3 with AEAD cipher suites." How are these two documents classified respectively?
- **ID Stem**: Sebuah organisasi menerbitkan: (1) "Data pelanggan sensitif wajib dilindungi saat transmisi," dan (2) "Seluruh API web eksternal wajib menggunakan TLS 1.3 dengan cipher suite AEAD." Bagaimana klasifikasi kedua dokumen tersebut secara berurutan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 1 — Security Policies, Standards, Procedures, and Guidelines | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** (1) Procedure and (2) Baseline Guideline. | **ID:** (1) Prosedur dan (2) Pedoman Dasar.
  - _Rationale EN_: Neither is a numbered step-by-step operational runbook.
  - _Rationale ID_: Keduanya bukan panduan langkah operasional terperinci.
- [   ] `opt_1`: **EN:** (1) Baseline and (2) Advisory Notice. | **ID:** (1) Baseline dan (2) Pemberitahuan Imbauan.
  - _Rationale EN_: TLS 1.3 mandate is a binding Standard, not an optional advisory.
  - _Rationale ID_: Kewajiban TLS 1.3 adalah Standar mengikat, bukan imbauan.
- [KEY] `opt_2`: **EN:** (1) Security Policy and (2) Security Standard. | **ID:** (1) Kebijakan Keamanan (Policy) dan (2) Standar Keamanan (Standard).
  - _Rationale EN_: Correct: Policies set high-level mandatory intent; Standards specify mandatory technical requirements.
  - _Rationale ID_: Benar: Policy menyatakan prinsip wajib tingkat tinggi; Standard menetapkan spesifikasi teknis wajib.
- [   ] `opt_3`: **EN:** (1) Guideline and (2) Step-by-Step Procedure. | **ID:** (1) Pedoman (Guideline) dan (2) Prosedur Langkah demi Langkah (Procedure).
  - _Rationale EN_: Guidelines are optional recommendations ("should"), whereas both statements here are mandatory ("must").
  - _Rationale ID_: Guideline bersifat anjuran opsional, sedangkan kedua pernyataan di atas bersifat wajib.

- **Explanation (EN)**: Governance hierarchy: Policy (senior management strategic mandate) -> Standard (mandatory specific technology/metrics) -> Baseline (minimum uniform config) -> Procedure (step-by-step instructions) -> Guideline (recommended best practice).
- **Explanation (ID)**: Hierarki tata kelola: Policy (mandat strategis) -> Standard (spesifikasi teknis wajib) -> Baseline (konfigurasi minimum) -> Procedure (langkah rinci) -> Guideline (anjuran opsional).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0007 — Security & Risk Mgmt | L4 (Evaluate / situational_judgment)

- **EN Stem**: A security engineer discovers a critical unpatched flaw in a municipal water-treatment controller that risks public contamination, but the plant director orders the engineer to keep it quiet for six months until budget cycle renewal. Under the ISC2 Code of Ethics Canons, which principle takes highest precedence?
- **ID Stem**: Seorang insinyur keamanan menemukan celah kritis yang belum ditambal pada pengendali instalasi pengolahan air kota yang mengancam keselamatan publik, namun direktur pabrik memerintahkan untuk merahasiakannya enam bulan hingga anggaran baru. Menurut Kanon Kode Etik ISC2, prinsip mana yang menempati prioritas tertinggi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-ETHICS` — ISC2 Code of Ethics (Section: Domain 1 — Professional Ethics | Clause: Domain 1 — Professional Ethics)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Provide diligent and competent service to principals by obeying the plant director’s six-month silence order. | **ID:** Memberikan layanan patuh kepada atasan dengan menaati perintah diam enam bulan dari direktur pabrik.
  - _Rationale EN_: Canon 3 (service to principals) never overrides Canon 1 (protect society and public safety).
  - _Rationale ID_: Kanon 3 tidak pernah mengalahkan Kanon 1 terkait keselamatan masyarakat dan infrastruktur kritis.
- [   ] `opt_1`: **EN:** Advance and protect the profession by publishing full exploit details on social media immediately. | **ID:** Memajukan profesi dengan langsung memublikasikan detail eksploitasi penuh di media sosial.
  - _Rationale EN_: Publishing active exploit details against critical water infrastructure endangers society.
  - _Rationale ID_: Membuka detail eksploitasi infrastruktur air justru membahayakan publik.
- [   ] `opt_2`: **EN:** Act honorably by resigning silently without notifying governance or safety oversight. | **ID:** Bertindak terhormat dengan mengundurkan diri diam-diam tanpa melapor ke tata kelola atau pengawas keselamatan.
  - _Rationale EN_: Walking away silently leaves public water infrastructure exposed.
  - _Rationale ID_: Mengundurkan diri diam-diam membiarkan infrastruktur publik tetap terancam.
- [KEY] `opt_3`: **EN:** Protect society, the common good, necessary public trust and confidence, and the infrastructure. | **ID:** Melindungi masyarakat, kepentingan umum, kepercayaan publik yang esensial, serta infrastruktur.
  - _Rationale EN_: Correct: Canon 1 is first and supreme over service to principals/employers (Canon 3).
  - _Rationale ID_: Benar: Kanon 1 menempati urutan tertinggi di atas loyalitas kepada pemberi kerja.

- **Explanation (EN)**: The four ISC2 Code of Ethics Canons are strictly ordered: 1) Protect society/public/infrastructure; 2) Act honorably, honestly, justly, responsibly, and legally; 3) Provide diligent and competent service to principals; 4) Advance and protect the profession.
- **Explanation (ID)**: Empat Kanon Etika ISC2 berurutan prioritas: 1) Melindungi masyarakat dan infrastruktur; 2) Bertindak jujur dan sah; 3) Melayani prinsipal secara kompeten; 4) Memajukan profesi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0008 — Security & Risk Mgmt | L2 (Apply / situational_judgment)

- **EN Stem**: A retail coffee chain’s new loyalty app requests users’ national ID numbers, birthdates, and continuous background GPS location solely to send birthday drink coupons. Under privacy-by-design (ISO/IEC 27701 / GDPR), which principle is violated?
- **ID Stem**: Aplikasi loyalitas kedai kopi meminta nomor KTP, tanggal lahir, dan lokasi GPS latar belakang terus-menerus hanya untuk mengirim kupon ulang tahun. Menurut prinsip privacy-by-design (ISO/IEC 27701 / GDPR), prinsip mana yang dilanggar?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 1 — Privacy & Data Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Data minimization and purpose limitation under privacy-by-design. | **ID:** Minimasi data dan pembatasan tujuan sesuai prinsip privacy-by-design.
  - _Rationale EN_: Correct: Only minimal attributes required for the stated legitimate purpose should be collected.
  - _Rationale ID_: Benar: Hanya data minimal yang relevan dengan tujuan sah yang boleh dikumpulkan.
- [   ] `opt_1`: **EN:** Non-repudiation—because coupons lack asymmetric digital signatures. | **ID:** Non-repudiation—karena kupon tidak memakai tanda tangan digital asimetris.
  - _Rationale EN_: Unrelated to over-collection of sensitive PII.
  - _Rationale ID_: Tidak berkaitan dengan pengumpulan data pribadi berlebih.
- [   ] `opt_2`: **EN:** Availability—because background GPS increases server uptime. | **ID:** Availability—karena pelacakan GPS latar belakang meningkatkan ketersediaan server.
  - _Rationale EN_: Availability pertains to uptime, not excessive PII gathering.
  - _Rationale ID_: Availability berkaitan dengan keteraksesan sistem, bukan pengumpulan PII.
- [   ] `opt_3`: **EN:** Separation of Duties—because marketing and IT share the same mobile app. | **ID:** Separation of Duties—karena tim pemasaran dan TI memakai aplikasi yang sama.
  - _Rationale EN_: Not a separation-of-duties issue.
  - _Rationale ID_: Bukan masalah pemisahan tugas hak akses.

- **Explanation (EN)**: Privacy frameworks (GDPR Art. 5, ISO/IEC 27701) mandate Purpose Limitation and Data Minimization—collecting only adequate, relevant, and strictly necessary PII.
- **Explanation (ID)**: Kerangka privasi seperti GDPR dan ISO/IEC 27701 mewajibkan Pembatasan Tujuan dan Minimasi Data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0009 — Asset Security | L1 (Understand / conceptual)

- **EN Stem**: An enterprise launches a new payroll analytics warehouse. Who is accountable for assigning the sensitivity classification level (e.g., Confidential vs. Internal) and approving who may access employee salary tables?
- **ID Stem**: Perusahaan meluncurkan gudang analitik penggajian baru. Siapa yang bertanggung jawab menetapkan tingkat klasifikasi sensitivitas (mis. Rahasia vs. Internal) serta menyetujui siapa yang boleh mengakses tabel gaji karyawan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 2 — Asset Security: Information Ownership | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The cloud hosting provider under shared infrastructure responsibility. | **ID:** Penyedia hosting cloud berdasarkan model tanggung jawab bersama infrastruktur.
  - _Rationale EN_: Under cloud shared responsibility, the customer always retains data classification and ownership.
  - _Rationale ID_: Dalam model tanggung jawab bersama cloud, klasifikasi data tetap berada di tangan pelanggan.
- [KEY] `opt_1`: **EN:** The Data Owner (senior HR/Payroll executive) rather than IT. | **ID:** Data Owner (eksekutif senior HR/Penggajian) alih-alih divisi TI.
  - _Rationale EN_: Correct: Data Owners determine classification and access criteria; Custodians implement technical controls.
  - _Rationale ID_: Benar: Data Owner menentukan klasifikasi dan izin bisnis; Custodian menerapkan kontrol teknis.
- [   ] `opt_2`: **EN:** The Database Administrator (Data Custodian), because they manage SQL tables and daily backups. | **ID:** Administrator Basis Data (Data Custodian), karena mereka mengelola tabel SQL dan pencadangan harian.
  - _Rationale EN_: DBAs are Custodians who enforce owner policy, not classification owners.
  - _Rationale ID_: DBA adalah Custodian pelaksana kontrol teknis, bukan penentu klasifikasi bisnis.
- [   ] `opt_3`: **EN:** The SOC Tier-1 analyst monitoring database login alerts. | **ID:** Analis SOC Tier-1 yang memantau peringatan login basis data.
  - _Rationale EN_: SOC analysts monitor threats rather than owning payroll governance.
  - _Rationale ID_: Analis SOC memantau ancaman, bukan pemilik tata kelola data gaji.

- **Explanation (EN)**: The Data Owner (business executive) classifies assets and approves access rules; the Data Custodian (IT/DBA) implements backups, encryption, and permissions per owner policy.
- **Explanation (ID)**: Data Owner menetapkan klasifikasi dan aturan akses; Data Custodian (TI) menjalankan pengamanan teknis seperti enkripsi dan backup sesuai kebijakan pemilik data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0010 — Asset Security | L2 (Apply / situational_judgment)

- **EN Stem**: A hospital is decommissioning 80 NVMe solid-state drives (SSDs) that stored sensitive patient diagnostics. Why is a simple single-pass file overwrite insufficient if drives are leaving hospital custody, and what NIST SP 800-88 method applies?
- **ID Stem**: Sebuah rumah sakit mempensiunkan 80 drive SSD NVMe yang menyimpan data diagnostik pasien sensitif. Mengapa penimpaan berkas biasa tidak memadai jika drive keluar dari pengawasan rumah sakit, dan metode NIST SP 800-88 mana yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-88R1` — NIST SP 800-88 Rev. 1: Guidelines for Media Sanitization (Section: Domain 2 — Media Sanitization | Clause: Domain 2 — Media Sanitization)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Degaussing the NVMe SSDs with a strong magnetic wand erases NAND flash charges. | **ID:** Melakukan degaussing pada SSD NVMe dengan medan magnet kuat menghapus muatan flash NAND.
  - _Rationale EN_: Degaussing works on magnetic HDD/tapes, NOT solid-state flash memory.
  - _Rationale ID_: Degaussing hanya efektif untuk media magnetik seperti HDD/pita, bukan memori flash SSD.
- [   ] `opt_1`: **EN:** Deleting the patient folder and emptying the OS trash bin satisfies HIPAA disposal rules. | **ID:** Menghapus folder pasien dan mengosongkan tempat sampah OS sudah memenuhi aturan pemusnahan.
  - _Rationale EN_: OS deletion leaves raw blocks recoverable.
  - _Rationale ID_: Penghapusan tingkat OS menyisakan blok data mentah yang mudah dipulihkan.
- [KEY] `opt_2`: **EN:** Cryptographic Erase (Purge) or physical shredding/disintegration (Destroy) on NVMe flash. | **ID:** Cryptographic Erase (Purge) atau penghancuran fisik (Destroy) pada flash NVMe.
  - _Rationale EN_: Correct: NIST SP 800-88 notes standard overwrites miss remapped flash blocks; Purge (Crypto Erase/NVMe Sanitize) or Destroy is required.
  - _Rationale ID_: Benar: Wear-leveling SSD membuat penimpaan biasa melewatkan blok tersembunyi; diperlukan Purge atau Destroy.
- [   ] `opt_3`: **EN:** Quick-formatting the NTFS partition three times guarantees 100% unrecoverability across all flash cells. | **ID:** Melakukan quick-format partisi NTFS tiga kali menjamin 100% data tidak dapat dipulihkan dari sel flash.
  - _Rationale EN_: Quick format only clears filesystem pointers, leaving user data intact.
  - _Rationale ID_: Quick format hanya menghapus penunjuk sistem berkas, bukan data sebenarnya.

- **Explanation (EN)**: Per NIST SP 800-88 Rev. 1, SSD wear-leveling prevents logical overwrites from touching all physical flash blocks, and degaussing has zero effect on flash. Use Purge (Cryptographic Erase / Sanitize) or Destroy (shredding/incineration).
- **Explanation (ID)**: Menurut NIST SP 800-88, degaussing tidak mempan pada SSD dan penimpaan biasa melewatkan blok wear-leveling; gunakan Purge (Cryptographic Erase/Sanitize) atau Destroy fisik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0011 — Asset Security | L1 (Understand / conceptual)

- **EN Stem**: An enterprise already enforces AES-256 disk encryption and TLS 1.3 network encryption, but compliance requires protecting sensitive PII while it is actively decrypted and processed inside multi-tenant cloud RAM. Which control addresses this state?
- **ID Stem**: Sebuah perusahaan sudah menerapkan enkripsi disk AES-256 dan enkripsi jaringan TLS 1.3, tetapi kepatuhan mewajibkan perlindungan PII sensitif saat didekripsi dan diproses aktif di dalam RAM cloud multi-tenant. Kontrol mana yang melindungi fase ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 2 — Protecting Data States | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Upgrading TLS 1.2 to TLS 1.3 on external load balancers. | **ID:** Meningkatkan TLS 1.2 ke TLS 1.3 pada load balancer eksternal.
  - _Rationale EN_: TLS protects Data in Transit, not Data in Use inside RAM.
  - _Rationale ID_: TLS melindungi Data in Transit, bukan data yang sedang diproses di memori.
- [   ] `opt_1`: **EN:** Enabling full-disk BitLocker encryption on cold backup volumes. | **ID:** Mengaktifkan enkripsi disk penuh pada volume cadangan dingin.
  - _Rationale EN_: Full-disk encryption protects Data at Rest, not active unencrypted RAM.
  - _Rationale ID_: Enkripsi disk penuh melindungi Data at Rest, bukan memori aktif.
- [   ] `opt_2`: **EN:** Adding SHA-256 checksums to exported CSV archive files. | **ID:** Menambahkan checksum SHA-256 pada berkas arsip CSV yang diekspor.
  - _Rationale EN_: Hashing checks integrity, not RAM confidentiality.
  - _Rationale ID_: Hash memeriksa integritas, bukan kerahasiaan data di RAM.
- [KEY] `opt_3`: **EN:** Hardware-encrypted confidential computing enclaves (Data in Use). | **ID:** Enklave confidential computing berenkripsi perangkat keras (Data in Use).
  - _Rationale EN_: Correct: Hardware TEEs/memory encryption protect Data in Use during active execution.
  - _Rationale ID_: Benar: TEE perangkat keras melindungi Data in Use saat diproses di memori RAM.

- **Explanation (EN)**: Data security spans three states: Data at Rest (storage encryption), Data in Transit (TLS/IPsec), and Data in Use (memory encryption / Confidential Computing TEEs / homomorphic techniques).
- **Explanation (ID)**: Perlindungan data mencakup tiga kondisi: Data at Rest, Data in Transit, dan Data in Use (dilindungi melalui TEE / enkripsi memori).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0012 — Asset Security | L3 (Analyze / situational_judgment)

- **EN Stem**: An e-commerce company wants downstream reporting and loyalty microservices to reference customer payment cards without storing real Primary Account Numbers (PANs) or holding cryptographic decryption keys. Which technique best achieves this?
- **ID Stem**: Sebuah perusahaan e-commerce ingin layanan pelaporan dan loyalitas hilir dapat merujuk kartu pembayaran pelanggan tanpa menyimpan nomor kartu asli (PAN) maupun memegang kunci dekripsi kriptografis. Teknik mana yang paling tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 2 — Data Security Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Tokenization backed by an isolated centralized token vault. | **ID:** Tokenisasi dengan dukungan vault token terpusat yang terisolasi.
  - _Rationale EN_: Correct: Tokens have zero mathematical relationship to PANs and require no local decryption keys.
  - _Rationale ID_: Benar: Token tidak memiliki hubungan matematis dengan PAN asli dan meminimalkan cakupan PCI DSS.
- [   ] `opt_1`: **EN:** Base64 encoding the PAN inside JSON logs across all microservices. | **ID:** Melakukan encoding Base64 pada nomor PAN di seluruh log JSON layanan mikro.
  - _Rationale EN_: Base64 is trivial reversible encoding, providing zero confidentiality.
  - _Rationale ID_: Base64 hanyalah encoding yang mudah dibalik, bukan pengamanan data.
- [   ] `opt_2`: **EN:** Distributing a shared AES decryption key to every reporting microservice. | **ID:** Membagikan kunci dekripsi AES bersama ke seluruh layanan mikro pelaporan.
  - _Rationale EN_: Distributing PANs and keys keeps every reporting server inside full PCI DSS scope.
  - _Rationale ID_: Membagikan kunci dan data terenkripsi membuat seluruh layanan tetap masuk ruang lingkup audit penuh.
- [   ] `opt_3`: **EN:** Hashing the PAN with unsalted MD5 without a vault. | **ID:** Melakukan hash nomor PAN dengan MD5 tanpa salt dan tanpa vault.
  - _Rationale EN_: Unsalted MD5 of 16-digit PANs is vulnerable to brute-force/rainbow tables and irreversible for billing.
  - _Rationale ID_: MD5 tanpa salt rentan diserang dan tidak dapat dipakai untuk penagihan ulang.

- **Explanation (EN)**: Tokenization replaces sensitive identifiers (like PANs) with non-mathematically derived tokens stored in a centralized vault, drastically reducing downstream compliance scope.
- **Explanation (ID)**: Tokenisasi mengganti data sensitif dengan token acak yang dipetakan di vault terpusat, sehingga sistem hilir tidak menyimpan data sensitif maupun kunci enkripsi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0013 — Asset Security | L2 (Apply / situational_judgment)

- **EN Stem**: Automated lifecycle rules are scheduled to purge 5-year-old corporate emails tonight, but legal counsel notifies Security that several targeted accounts are subject to an active regulatory investigation (Legal Hold). What must happen immediately?
- **ID Stem**: Aturan siklus hidup otomatis dijadwalkan menghapus permanen email perusahaan berusia 5 tahun malam ini, namun penasihat hukum memberitahu Keamanan bahwa beberapa akun terkait sedang dalam investigasi regulasi aktif (Legal Hold). Apa yang harus segera dilakukan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 2 — Data Retention and Destruction | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wait until the next annual compliance review to update retention scripts. | **ID:** Menunggu hingga tinjauan kepatuhan tahunan berikutnya untuk memperbarui skrip retensi.
  - _Rationale EN_: Waiting allows tonight’s automated purge to destroy evidence.
  - _Rationale ID_: Menunggu membuat skrip malam ini langsung menghapus bukti.
- [KEY] `opt_1`: **EN:** Suspend automated deletion immediately for records under Legal Hold and preserve tamper-evident logs. | **ID:** Segera menangguhkan penghapusan otomatis bagi data dalam Legal Hold dan menjaga log anti-manipulasi.
  - _Rationale EN_: Correct: Legal holds override routine retention purges to prevent spoliation of evidence.
  - _Rationale ID_: Benar: Legal Hold menangguhkan jadwal penghapusan rutin untuk mencegah hilangnya barang bukti hukum.
- [   ] `opt_2`: **EN:** Allow the 5-year retention purge to proceed because written data-minimization policies override legal notices. | **ID:** Membiarkan penghapusan otomatis berjalan karena kebijakan minimasi data mengalahkan pemberitahuan hukum.
  - _Rationale EN_: Destroying records under active investigation constitutes spoliation/obstruction.
  - _Rationale ID_: Menghapus catatan yang sedang diselidiki melanggar hukum pembuktian.
- [   ] `opt_3`: **EN:** Export the emails to an unencrypted personal USB drive and wipe the mail server. | **ID:** Mengekspor email ke USB pribadi tanpa enkripsi lalu membersihkan server email.
  - _Rationale EN_: Breaks chain of custody and exposes sensitive records.
  - _Rationale ID_: Merusak rantai bukti dan membahayakan kerahasiaan data.

- **Explanation (EN)**: While data retention schedules enforce timely disposal of unneeded records, an active Legal Hold takes legal precedence and must immediately freeze destruction of relevant data.
- **Explanation (ID)**: Meski retensi membatasi penyimpanan data usang, Legal Hold yang aktif wajib langsung menghentikan penghapusan otomatis atas data terkait.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0014 — Security Arch & Eng | L1 (Understand / conceptual)

- **EN Stem**: An engineering team proposes encrypting sensitive database payloads using AES-256-ECB because it requires no Initialization Vector (IV). Why should security architecture reject ECB and mandate AES-256-GCM instead?
- **ID Stem**: Sebuah tim rekayasa mengusulkan enkripsi payload basis data sensitif memakai AES-256-ECB karena tidak memerlukan Initialization Vector (IV). Mengapa arsitektur keamanan harus menolak ECB dan mewajibkan AES-256-GCM?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-GENERAL-800` — NIST Computer Security Resource Center (SP 800 Series: 800-34, 800-38D, 800-40, 800-41, 800-92, 800-115, 800-128, 800-161, 800-162) (Section: Domain 3 — Cryptography | Clause: Domain 3 — Cryptography)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** AES-GCM requires sharing the private encryption key publicly with all clients. | **ID:** AES-GCM mewajibkan kunci enkripsi dibagikan secara publik ke semua klien.
  - _Rationale EN_: AES-GCM is symmetric authenticated encryption—keys remain strictly secret.
  - _Rationale ID_: AES-GCM adalah enkripsi simetris terautentikasi; kunci tetap rahasia.
- [   ] `opt_1`: **EN:** ECB cannot encrypt messages longer than 16 bytes. | **ID:** ECB tidak dapat mengenkripsi pesan yang lebih panjang dari 16 byte.
  - _Rationale EN_: ECB processes multi-block messages independently; that independence is precisely what leaks patterns.
  - _Rationale ID_: ECB justru memproses banyak blok secara terpisah sehingga membocorkan pola.
- [KEY] `opt_2`: **EN:** ECB leaks plaintext block patterns and lacks integrity; AES-GCM provides AEAD. | **ID:** ECB membocorkan pola blok plaintext tanpa integritas; AES-GCM memberi AEAD.
  - _Rationale EN_: Correct: ECB fails semantic security; AES-GCM prevents both pattern leakage and silent ciphertext tampering.
  - _Rationale ID_: Benar: ECB membocorkan pola blok dan rentan manipulasi; AES-GCM menjamin kerahasiaan dan integritas.
- [   ] `opt_3`: **EN:** ECB uses 56-bit DES keys internally instead of 256-bit keys. | **ID:** ECB memakai kunci DES 56-bit secara internal alih-alih kunci 256-bit.
  - _Rationale EN_: AES-256-ECB still uses 256-bit keys; the weakness is deterministic block mapping.
  - _Rationale ID_: AES-256-ECB tetap memakai kunci 256-bit; kelemahannya adalah pemetaan blok deterministik.

- **Explanation (EN)**: Electronic Codebook (ECB) maps identical 128-bit plaintext blocks to identical ciphertext blocks, exposing structure. Modern architectures require Authenticated Encryption with Associated Data (AEAD) such as AES-GCM or ChaCha20-Poly1305 with unique nonces.
- **Explanation (ID)**: Mode ECB menghasilkan ciphertext identik untuk blok plaintext yang sama sehingga membocorkan pola. Gunakan mode AEAD seperti AES-GCM dengan nonce unik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0015 — Security Arch & Eng | L1 (Remember / conceptual)

- **EN Stem**: A defense intelligence system strictly prioritizes confidentiality so Secret-level users cannot read Top Secret files and cannot copy Secret data down into Unclassified folders. Which formal security model enforces these two rules?
- **ID Stem**: Sebuah sistem intelijen pertahanan memprioritaskan kerahasiaan ketat sehingga pengguna level Secret tidak dapat membaca berkas Top Secret dan tidak dapat menyalin data Secret ke folder Unclassified. Model keamanan formal mana yang menegakkan dua aturan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 3 — Security Architecture Models | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Biba Integrity Model (No Read Down; No Write Up). | **ID:** Model Integritas Biba (No Read Down; No Write Up).
  - _Rationale EN_: Biba protects integrity against untrusted lower-tier inputs, not confidentiality.
  - _Rationale ID_: Biba melindungi integritas data dari masukan tingkat rendah, bukan kerahasiaan.
- [   ] `opt_1`: **EN:** Clark-Wilson Model using well-formed transactions exclusively. | **ID:** Model Clark-Wilson yang hanya memakai transaksi terstruktur.
  - _Rationale EN_: Clark-Wilson addresses commercial data integrity and separation of duties.
  - _Rationale ID_: Clark-Wilson berfokus pada integritas transaksi komersial dan pemisahan tugas.
- [   ] `opt_2`: **EN:** Brewer-Nash (Chinese Wall) dynamic conflict-of-interest model. | **ID:** Model Brewer-Nash (Chinese Wall) untuk konflik kepentingan dinamis.
  - _Rationale EN_: Chinese Wall prevents consultant access across competing client datasets.
  - _Rationale ID_: Chinese Wall mencegah konflik kepentingan antar klien kompetitor.
- [KEY] `opt_3`: **EN:** Bell-LaPadula Confidentiality Model (No Read Up, No Write Down). | **ID:** Model Kerahasiaan Bell-LaPadula (No Read Up, No Write Down).
  - _Rationale EN_: Correct: Bell-LaPadula prevents unauthorized upward disclosure and downward leaks.
  - _Rationale ID_: Benar: Bell-LaPadula mencegah pembacaan ke atas dan penulisan ke tingkat klasifikasi lebih rendah.

- **Explanation (EN)**: Bell-LaPadula focuses on confidentiality: subjects cannot read objects at higher sensitivity (No Read Up) and cannot write down to lower sensitivity (No Write Down).
- **Explanation (ID)**: Model Bell-LaPadula berfokus pada kerahasiaan dengan aturan No Read Up dan No Write Down.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0016 — Security Arch & Eng | L2 (Apply / situational_judgment)

- **EN Stem**: Once employees connect via corporate VPN, they can reach every internal finance and HR server without further verification because the network trusts internal IPs. Which architectural shift aligns with NIST SP 800-207 Zero Trust?
- **ID Stem**: Begitu karyawan terhubung melalui VPN perusahaan, mereka dapat mengakses seluruh server keuangan dan HR internal tanpa verifikasi ulang karena jaringan memercayai IP internal. Perubahan arsitektur mana yang selaras dengan Zero Trust NIST SP 800-207?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Domain 3 — Zero Trust Architecture | Clause: Domain 3 — Zero Trust Architecture)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Authenticate and authorize every session dynamically via identity and posture. | **ID:** Autentikasi dan otorisasi tiap sesi secara dinamis berdasar identitas dan postur.
  - _Rationale EN_: Correct: Zero Trust enforces explicit per-session verification and least-privilege access regardless of network perimeter.
  - _Rationale ID_: Benar: Zero Trust mewajibkan verifikasi eksplisit per sesi dan hak akses minimal terlepas dari lokasi jaringan.
- [   ] `opt_1`: **EN:** Extend VPN session timeouts to 30 days so users reconnect less often. | **ID:** Memperpanjang batas waktu sesi VPN menjadi 30 hari agar pengguna jarang terputus.
  - _Rationale EN_: Long-lived implicit VPN sessions expand attacker dwell time.
  - _Rationale ID_: Sesi VPN panjang memperbesar peluang pergerakan lateral penyerang.
- [   ] `opt_2`: **EN:** Keep the flat internal subnet and simply block ICMP ping packets. | **ID:** Mempertahankan subnet internal datar dan hanya memblokir paket ping ICMP.
  - _Rationale EN_: Blocking ping provides negligible protection against lateral movement.
  - _Rationale ID_: Memblokir ping tidak mencegah pergerakan lateral di jaringan datar.
- [   ] `opt_3`: **EN:** Move all HR databases onto public HTTP without authentication behind obscurity URLs. | **ID:** Memindahkan seluruh basis data HR ke HTTP publik tanpa autentikasi di balik URL tersembunyi.
  - _Rationale EN_: Security by obscurity on unauthenticated public HTTP is severely insecure.
  - _Rationale ID_: Keamanan berdasar penyembunyian URL sangat tidak aman.

- **Explanation (EN)**: Zero Trust (NIST SP 800-207) removes implicit network-zone trust: every resource access requires dynamic policy evaluation of identity, device posture, and minimal scope.
- **Explanation (ID)**: Zero Trust menghapus kepercayaan otomatis berdasarkan lokasi jaringan dan mewajibkan verifikasi identitas serta kondisi perangkat pada setiap akses.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0017 — Security Arch & Eng | L2 (Apply / conceptual)

- **EN Stem**: A code audit reveals a web service stores user passwords using raw SHA-256 without salts. Why is this vulnerable even though SHA-256 is collision-resistant, and what should replace it?
- **ID Stem**: Audit kode menemukan layanan web menyimpan kata sandi pengguna dengan SHA-256 mentah tanpa salt. Mengapa hal ini rentan meskipun SHA-256 tahan tabrakan, dan apa penggantinya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-63B` — NIST SP 800-63B: Digital Identity Guidelines — Authentication and Lifecycle Management (Section: Domain 3 — Password Hashing & KDFs | Clause: Domain 3 — Password Hashing & KDFs)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Store passwords in plaintext inside an encrypted ZIP archive instead. | **ID:** Menyimpan kata sandi dalam bentuk teks biasa di dalam arsip ZIP terenkripsi.
  - _Rationale EN_: Plaintext credential storage violates fundamental authentication security.
  - _Rationale ID_: Menyimpan kata sandi teks biasa melanggar prinsip dasar keamanan.
- [KEY] `opt_1`: **EN:** Unsalted fast hashes enable GPU cracking; migrate to salted Argon2id. | **ID:** Hash cepat tanpa salt rentan cracking GPU; beralih ke Argon2id bersalt.
  - _Rationale EN_: Correct: Password storage requires unique salts plus intentionally slow, memory-hard KDFs.
  - _Rationale ID_: Benar: Penyimpanan sandi membutuhkan salt unik serta fungsi derivasi kunci yang lambat dan boros memori seperti Argon2id.
- [   ] `opt_2`: **EN:** SHA-256 is reversible via Base64 decoding; replace with AES-ECB encryption. | **ID:** SHA-256 dapat dibalik dengan dekode Base64; ganti dengan enkripsi AES-ECB.
  - _Rationale EN_: SHA-256 is one-way (not reversible), and passwords should be hashed with KDFs, not ECB.
  - _Rationale ID_: SHA-256 bersifat satu arah, dan sandi tidak seharusnya disimpan dengan AES-ECB.
- [   ] `opt_3`: **EN:** Adding a single global hardcoded pepper while keeping raw SHA-256 defeats GPU brute-forcing. | **ID:** Menambahkan satu nilai tetap global sambil tetap memakai SHA-256 cepat sudah menghentikan serangan GPU.
  - _Rationale EN_: Fast hashes remain vulnerable to massive GPU brute-force once the database/secret leaks.
  - _Rationale ID_: Hash cepat tetap rentan brute-force GPU kecepatan tinggi.

- **Explanation (EN)**: General-purpose hashes like SHA-256 are designed to be fast. Password storage requires unique salts (preventing precomputed tables) and slow, memory-hard KDFs like Argon2id.
- **Explanation (ID)**: Hash cepat seperti SHA-256 rentan brute-force GPU; penyimpanan kata sandi wajib memakai salt unik dan KDF lambat tahan GPU seperti Argon2id.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0018 — Security Arch & Eng | L1 (Understand / conceptual)

- **EN Stem**: An occupied enterprise server facility houses high-density electrical racks and occasional on-site technicians. Which fire suppression system extinguishes electrical fires safely without harming equipment or asphyxiating personnel?
- **ID Stem**: Sebuah fasilitas server perusahaan yang terkadang memiliki teknisi di dalam ruangan menampung rak listrik kepadatan tinggi. Sistem pemadam kebakaran mana yang aman bagi perangkat elektronik sekaligus tidak mencekik personel?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 3 — Physical & Environmental Security | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Standard always-charged wet-pipe water sprinklers above energized high-voltage racks. | **ID:** Sprinkler pipa air basah standar yang selalu bertekanan di atas rak tegangan tinggi aktif.
  - _Rationale EN_: Wet-pipe leaks or premature triggers short-circuit live servers.
  - _Rationale ID_: Kebocoran pipa basah berisiko merusak perangkat listrik aktif.
- [   ] `opt_1`: **EN:** Dry-chemical Class D metal powder spread across server intake fans. | **ID:** Bubuk kimia kering Kelas D yang disemprotkan ke kipas masuk server.
  - _Rationale EN_: Class D is for combustible metals and heavily corrodes/clogs electronics.
  - _Rationale ID_: Kelas D khusus logam mudah terbakar dan merusak komponen elektronik.
- [KEY] `opt_2`: **EN:** Clean-agent gaseous fire suppression paired with pre-action detection. | **ID:** Pemadam gas agen bersih yang dipadukan deteksi pra-aksi.
  - _Rationale EN_: Correct: Clean agents suppress fires safely in occupied electronic spaces without conductive water damage or fatal CO2 asphyxiation.
  - _Rationale ID_: Benar: Agen bersih aman bagi elektronik dan aman bagi manusia di ruangan berpenghuni dibanding CO2 atau air langsung.
- [   ] `opt_3`: **EN:** Total-flooding carbon dioxide (CO2) discharge in occupied technician aisles. | **ID:** Pelepasan karbon dioksida (CO2) penuh di lorong ruangan yang berpenghuni teknisi.
  - _Rationale EN_: CO2 displaces oxygen to lethal levels and endangers human life in occupied spaces.
  - _Rationale ID_: CO2 mengusir oksigen ke level fatal sehingga berbahaya bagi nyawa personel.

- **Explanation (EN)**: Human life safety always takes top priority in physical security. Clean agents safely extinguish Class C electrical fires in occupied rooms without water corrosion or CO2 suffocation.
- **Explanation (ID)**: Keselamatan jiwa selalu menjadi prioritas utama; agen bersih memadamkan api listrik dengan aman tanpa merusak server atau membahayakan teknisi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0019 — Security Arch & Eng | L1 (Understand / conceptual)

- **EN Stem**: An organization deploys custom virtual machines on an Infrastructure-as-a-Service (IaaS) cloud platform. Who is responsible for patching the guest operating system and configuring virtual firewall rules?
- **ID Stem**: Sebuah organisasi menjalankan mesin virtual kustom di platform cloud Infrastructure-as-a-Service (IaaS). Siapa yang bertanggung jawab menambal sistem operasi tamu (guest OS) dan mengonfigurasi aturan firewall virtual?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 3 — Cloud Security Architecture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Cloud Service Provider automatically patches all customer virtual machine kernels and guest apps. | **ID:** Penyedia Layanan Cloud otomatis menambal seluruh kernel mesin virtual dan aplikasi pelanggan.
  - _Rationale EN_: OS management belongs to the provider in PaaS/SaaS, not IaaS.
  - _Rationale ID_: Pengelolaan OS oleh penyedia berlaku pada PaaS/SaaS, bukan IaaS.
- [   ] `opt_1`: **EN:** Neither party—virtual machines inside cloud VPCs are immune to OS CVEs. | **ID:** Tidak ada pihak yang bertanggung jawab—mesin virtual di dalam VPC kebal terhadap kerentanan OS.
  - _Rationale EN_: Unpatched VMs remain fully vulnerable.
  - _Rationale ID_: VM yang tidak ditambal tetap rentan dieksploitasi.
- [   ] `opt_2`: **EN:** The hardware OEM vendor directly accesses tenant VMs to apply patches. | **ID:** Vendor pabrikan perangkat keras langsung mengakses VM penyewa untuk memasang tambalan.
  - _Rationale EN_: OEMs have no tenant OS access.
  - _Rationale ID_: Pabrikan perangkat keras tidak memiliki akses ke OS penyewa.
- [KEY] `opt_3`: **EN:** The Cloud Customer owns guest OS patching and virtual firewall configuration. | **ID:** Pelanggan Cloud bertanggung jawab atas patch OS tamu dan firewall virtual.
  - _Rationale EN_: Correct: In IaaS, guest OS patching, application security, and security groups belong to the customer.
  - _Rationale ID_: Benar: Pada model IaaS, penambalan OS tamu, aplikasi, dan aturan grup keamanan adalah tanggung jawab pelanggan.

- **Explanation (EN)**: Under the Cloud Shared Responsibility Model, the customer always owns Data, Endpoints, and IAM, and in IaaS also manages Guest OS patching, middleware, and virtual network controls.
- **Explanation (ID)**: Dalam model tanggung jawab bersama cloud, pada layanan IaaS pelanggan bertanggung jawab atas data, IAM, konfigurasi jaringan virtual, aplikasi, serta penambalan Guest OS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0020 — Security Arch & Eng | L2 (Apply / situational_judgment)

- **EN Stem**: An organization wants web clients to verify TLS certificate revocation status rapidly without leaking user browsing history to the Certificate Authority’s responder or downloading huge multi-megabyte Certificate Revocation Lists (CRLs). Which mechanism solves this?
- **ID Stem**: Organisasi ingin klien web memverifikasi status pencabutan sertifikat TLS secara cepat tanpa membocorkan riwayat penelusuran pengguna ke server CA atau mengunduh daftar CRL berukuran besar. Mekanisme mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: Domain 3 — PKI and Certificate Lifecycle | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** OCSP Stapling attached by the web server during TLS handshakes. | **ID:** OCSP Stapling yang dilampirkan server web saat handshake TLS.
  - _Rationale EN_: Correct: OCSP Stapling reduces client latency, eliminates CRL bloat, and preserves client privacy.
  - _Rationale ID_: Benar: OCSP Stapling memangkas latensi, menghindari CRL besar, dan menjaga privasi klien.
- [   ] `opt_1`: **EN:** Self-signing all external TLS certificates with 20-year expiration windows. | **ID:** Menandatangani sendiri semua sertifikat TLS eksternal dengan masa berlaku 20 tahun.
  - _Rationale EN_: Self-signed 20-year certificates bypass public trust and worsen key-compromise exposure.
  - _Rationale ID_: Sertifikat self-signed 20 tahun tidak tepercaya secara publik dan berisiko tinggi.
- [   ] `opt_2`: **EN:** Disabling certificate validation checks inside client web browsers. | **ID:** Menonaktifkan pemeriksaan validasi sertifikat di peramban web klien.
  - _Rationale EN_: Disabling validation enables Man-in-the-Middle attacks.
  - _Rationale ID_: Menonaktifkan validasi membuka celah serangan Man-in-the-Middle.
- [   ] `opt_3`: **EN:** Publishing private TLS keys on DNS TXT records for fast client checks. | **ID:** Memublikasikan kunci privat TLS pada catatan DNS TXT untuk pemeriksaan cepat.
  - _Rationale EN_: Exposing private keys completely destroys TLS security.
  - _Rationale ID_: Membuka kunci privat menghancurkan keamanan TLS sepenuhnya.

- **Explanation (EN)**: OCSP Stapling improves upon CRLs (large downloads, stale caches) and direct OCSP (privacy leak & CA latency) by letting the server staple a fresh CA-signed status response to the TLS handshake.
- **Explanation (ID)**: OCSP Stapling mengatasi kelemahan CRL yang besar dan OCSP langsung yang lambat dengan melampirkan bukti status pencabutan bertanda tangan CA langsung di handshake TLS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0021 — Comm & Network Sec | L2 (Apply / situational_judgment)

- **EN Stem**: An architecture review flags that an internet-facing reverse proxy in the DMZ holds direct network connectivity on port 5432 to the internal PostgreSQL customer database. What defensive change should be mandated?
- **ID Stem**: Tinjauan arsitektur menemukan bahwa reverse proxy di DMZ yang menghadap internet memiliki koneksi langsung pada port 5432 ke basis data pelanggan PostgreSQL internal. Perubahan defensif mana yang wajib diterapkan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-GENERAL-800` — NIST Computer Security Resource Center (SP 800 Series: 800-34, 800-38D, 800-40, 800-41, 800-92, 800-115, 800-128, 800-161, 800-162) (Section: Domain 4 — Secure Network Architecture | Clause: Domain 4 — Secure Network Architecture)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable ICMP echo replies between the DMZ and database subnet for easier troubleshooting. | **ID:** Mengaktifkan balasan ping ICMP antara DMZ dan subnet basis data demi kemudahan pemecahan masalah.
  - _Rationale EN_: Does not restrict database port 5432 access.
  - _Rationale ID_: Tidak membatasi akses port basis data.
- [KEY] `opt_1`: **EN:** Block direct DMZ-to-DB access and route traffic via an authenticated API tier. | **ID:** Blokir akses langsung DMZ ke DB dan arahkan trafik lewat lapisan API terautentikasi.
  - _Rationale EN_: Correct: Prevents lateral pivot directly from a compromised DMZ host to sensitive backend data.
  - _Rationale ID_: Benar: Mencegah pergerakan lateral langsung dari server DMZ yang kompromi menuju basis data sensitif.
- [   ] `opt_2`: **EN:** Change the PostgreSQL listening port from 5432 to 55432 while keeping direct DMZ access open. | **ID:** Mengubah port PostgreSQL dari 5432 ke 55432 sambil membiarkan akses langsung dari DMZ tetap terbuka.
  - _Rationale EN_: Port obfuscation stops zero real attackers.
  - _Rationale ID_: Sekadar mengganti nomor port tidak menghentikan penyerang.
- [   ] `opt_3`: **EN:** Move the PostgreSQL database server directly into the DMZ alongside the reverse proxy. | **ID:** Memindahkan server basis data PostgreSQL langsung ke dalam DMZ bersama reverse proxy.
  - _Rationale EN_: Increases attack surface drastically by placing sensitive PII in the DMZ.
  - _Rationale ID_: Menempatkan basis data di DMZ memperbesar permukaan serangan secara drastis.

- **Explanation (EN)**: Layered network segmentation prohibits direct DMZ-to-database paths; traffic must pass through validated application tiers and stateful/next-gen firewall policies.
- **Explanation (ID)**: Segmentasi jaringan berlapis melarang jalur langsung dari DMZ ke basis data; akses wajib melewati lapisan aplikasi terotentikasi dan firewall ketat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0022 — Comm & Network Sec | L1 (Understand / conceptual)

- **EN Stem**: Attackers are sending phishing emails spoofing your organization’s exact "@company.example" domain. You already published an SPF record, yet spoofed emails still land in recipients’ inboxes. Which combination provides cryptographic integrity and instructs receivers to block spoofed messages?
- **ID Stem**: Penyerang mengirim email phishing dengan memalsukan domain persis "@company.example" milik organisasi Anda. Anda sudah menerbitkan catatan SPF, namun email palsu tetap masuk kotak masuk penerima. Kombinasi mana yang memberi integritas kriptografis dan menginstruksikan penerima memblokir email palsu?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: Domain 4 — Secure Communications | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enabling POP3 plaintext authentication on employee mailboxes. | **ID:** Mengaktifkan autentikasi POP3 teks biasa pada kotak surat karyawan.
  - _Rationale EN_: Worsens credential interception and does nothing against outbound domain spoofing.
  - _Rationale ID_: Memperburuk pencurian kredensial dan tidak mencegah pemalsuan domain.
- [   ] `opt_1`: **EN:** Publishing internal RFC 1918 private IPs inside DNS MX records. | **ID:** Memublikasikan IP privat RFC 1918 internal pada catatan DNS MX.
  - _Rationale EN_: Breaks public mail delivery and leaks internal addressing.
  - _Rationale ID_: Merusak penerimaan email publik dan membocorkan skema IP internal.
- [KEY] `opt_2`: **EN:** DKIM cryptographic signing paired with a DMARC policy aligned and enforced at p=reject. | **ID:** Penandatanganan kriptografis DKIM dipadukan kebijakan DMARC yang selaras dan ditegakkan pada p=reject.
  - _Rationale EN_: Correct: DMARC verifies SPF/DKIM alignment with the visible From header and instructs receivers to reject forged mail.
  - _Rationale ID_: Benar: DMARC memverifikasi keselarasan SPF/DKIM dengan header pengirim dan memerintahkan penolakan email palsu.
- [   ] `opt_3`: **EN:** Setting DMARC to p=none without configuring DKIM keys. | **ID:** Mengatur DMARC pada p=none tanpa mengonfigurasi kunci DKIM.
  - _Rationale EN_: p=none is monitor-only and does not block spoofed messages.
  - _Rationale ID_: p=none hanya memantau dan tidak memblokir pengiriman palsu.

- **Explanation (EN)**: SPF alone validates the hidden envelope MAIL FROM domain, not the visible Header From. Pairing SPF + DKIM with DMARC (p=quarantine or p=reject) enforces header alignment and blocks spoofing.
- **Explanation (ID)**: SPF saja tidak memeriksa header pengirim yang dilihat pengguna; kombinasi SPF + DKIM + DMARC (p=reject) memverifikasi keselarasan dan memblokir pemalsuan domain.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0023 — Comm & Network Sec | L1 (Remember / conceptual)

- **EN Stem**: An enterprise connects two branch office firewalls over the public internet using a site-to-site IPsec VPN behind NAT routers, requiring confidentiality of both payload and internal private IP headers. Which configuration meets these needs?
- **ID Stem**: Perusahaan menghubungkan dua firewall kantor cabang melalui internet publik memakai VPN IPsec site-to-site di balik router NAT, dengan syarat kerahasiaan payload maupun header IP privat internal. Konfigurasi mana yang memenuhi syarat ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: Domain 4 — Secure Network Channels | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** AH (Authentication Header) in Transport Mode. | **ID:** AH (Authentication Header) dalam Transport Mode.
  - _Rationale EN_: AH provides integrity/authentication only (no encryption) and breaks across NAT.
  - _Rationale ID_: AH tidak mengenkripsi data dan tidak kompatibel dengan NAT.
- [   ] `opt_1`: **EN:** ESP in Transport Mode without NAT-T. | **ID:** ESP dalam Transport Mode tanpa NAT-T.
  - _Rationale EN_: Transport mode leaves the original IP header unencrypted (for host-to-host, not gateway-to-gateway).
  - _Rationale ID_: Transport mode tidak mengenkripsi header IP asli dan kurang cocok untuk gateway-ke-gateway.
- [   ] `opt_2`: **EN:** PPTP with MS-CHAPv1 over unencrypted GRE. | **ID:** PPTP dengan MS-CHAPv1 di atas GRE tanpa enkripsi.
  - _Rationale EN_: PPTP/MS-CHAPv1 is cryptographically broken and deprecated.
  - _Rationale ID_: PPTP dan MS-CHAPv1 sudah usang dan rentan secara kriptografis.
- [KEY] `opt_3`: **EN:** ESP (Encapsulating Security Payload) in Tunnel Mode with NAT-T. | **ID:** ESP (Encapsulating Security Payload) dalam Tunnel Mode dengan NAT-T.
  - _Rationale EN_: Correct: ESP provides confidentiality (unlike AH) and Tunnel Mode encapsulates/encrypts the entire original IP header.
  - _Rationale ID_: Benar: ESP menyediakan enkripsi kerahasiaan (berbeda dengan AH) dan Tunnel Mode melindungi seluruh paket IP asli.

- **Explanation (EN)**: For site-to-site gateway VPNs, IPsec ESP in Tunnel Mode encrypts and authenticates the entire inner packet (hiding internal IPs) and supports NAT Traversal (UDP 4500).
- **Explanation (ID)**: Untuk VPN site-to-site antar gateway, IPsec ESP Tunnel Mode mengenkripsi seluruh paket IP dalam serta mendukung NAT Traversal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0024 — Comm & Network Sec | L2 (Apply / situational_judgment)

- **EN Stem**: An enterprise office network currently uses a single shared WPA2 Pre-Shared Key (PSK) across 300 employees, forcing IT to change passwords on every printer whenever an employee leaves. Which upgrade resolves this securely?
- **ID Stem**: Jaringan Wi-Fi kantor saat ini memakai satu kata sandi bersama WPA2-PSK untuk 300 karyawan sehingga TI harus mengganti sandi di setiap printer tiap kali ada karyawan berhenti. Pembaruan mana yang menyelesaikan masalah ini secara aman?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 4 — Wireless Security | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Deploy WPA3-Enterprise using IEEE 802.1X, EAP-TLS certificates, and instant per-user revocation. | **ID:** Terapkan WPA3-Enterprise dengan sertifikat IEEE 802.1X dan EAP-TLS.
  - _Rationale EN_: Correct: Individual per-user/device credentials allow instant single-user revocation without touching shared keys.
  - _Rationale ID_: Benar: Kredensial individual memungkinkan pencabutan akses per pengguna secara instan tanpa mengganti sandi massal.
- [   ] `opt_1`: **EN:** Hide the Wi-Fi SSID broadcast name and keep the shared WPA2-PSK password. | **ID:** Menyembunyikan siaran nama SSID Wi-Fi dan tetap memakai kata sandi bersama WPA2-PSK.
  - _Rationale EN_: Hidden SSIDs still appear in probe frames and do not eliminate shared-password sprawl.
  - _Rationale ID_: Menyembunyikan SSID mudah diendus dan tidak menyelesaikan masalah sandi bersama.
- [   ] `opt_2`: **EN:** Switch to WEP 128-bit static keys paired with MAC address filtering. | **ID:** Beralih ke kunci statis WEP 128-bit disertai penyaringan alamat MAC.
  - _Rationale EN_: WEP is trivially crackable in seconds and MAC addresses are easily spoofed.
  - _Rationale ID_: WEP mudah dibobol dalam hitungan detik dan alamat MAC mudah dipalsukan.
- [   ] `opt_3`: **EN:** Make the office Wi-Fi open without encryption and rely only on browser HTTPS. | **ID:** Membuka Wi-Fi kantor tanpa enkripsi dan hanya mengandalkan HTTPS peramban.
  - _Rationale EN_: Open Wi-Fi exposes non-HTTPS metadata, ARP/rogue-AP attacks, and local traffic.
  - _Rationale ID_: Wi-Fi terbuka memaparkan metadata dan serangan ARP/rogue AP lokal.

- **Explanation (EN)**: WPA3-Enterprise with 802.1X and EAP-TLS authenticates each user/device uniquely via a RADIUS server, enabling granular revocation and protecting against offline dictionary attacks.
- **Explanation (ID)**: WPA3-Enterprise dengan 802.1X dan EAP-TLS mengautentikasi tiap pengguna/perangkat secara unik melalui RADIUS sehingga pencabutan akses dapat dilakukan per individu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0025 — Comm & Network Sec | L3 (Analyze / situational_judgment)

- **EN Stem**: A public citizen services portal experiences a 40 Gbps volumetric UDP reflection flood alongside targeted HTTP GET requests exhausting backend database connections—saturating the 10 Gbps office ISP link. Why are on-premise firewall rules alone insufficient, and what architecture mitigates this?
- **ID Stem**: Portal layanan publik mengalami banjir UDP 40 Gbps sekaligus banjir HTTP GET yang menghabiskan koneksi basis data—mengisi penuh jalur ISP kantor 10 Gbps. Mengapa aturan firewall lokal saja tidak cukup, dan arsitektur apa yang efektif memitigasinya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-GENERAL-800` — NIST Computer Security Resource Center (SP 800 Series: 800-34, 800-38D, 800-40, 800-41, 800-92, 800-115, 800-128, 800-161, 800-162) (Section: Domain 4 — Availability & DDoS Defense | Clause: Domain 4 — Availability & DDoS Defense)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Turn off TLS encryption on the portal to reduce CPU usage during the attack. | **ID:** Mematikan enkripsi TLS di portal untuk mengurangi beban CPU saat serangan.
  - _Rationale EN_: Disabling TLS exposes user credentials in plaintext.
  - _Rationale ID_: Mematikan TLS membocorkan kredensial pengguna secara terbuka.
- [KEY] `opt_1`: **EN:** Cloud Anycast DDoS scrubbing/CDN combined with WAF rate-limiting. | **ID:** Scrubbing DDoS Anycast/CDN cloud dipadukan pembatasan laju WAF.
  - _Rationale EN_: Correct: Volumetric floods must be absorbed upstream at distributed scrubbing centers before reaching the 10 Gbps ingress.
  - _Rationale ID_: Benar: Banjir trafik besar harus diserap di pusat scrubbing cloud hulu sebelum menyumbat jalur 10 Gbps.
- [   ] `opt_2`: **EN:** Configure a deny-any rule for UDP on the internal on-premise firewall. | **ID:** Menambahkan aturan tolak UDP pada firewall internal kantor.
  - _Rationale EN_: Dropping packets inside the office still leaves the 10 Gbps ISP pipe completely saturated upstream.
  - _Rationale ID_: Membuang paket di firewall lokal tidak membebaskan jalur ISP 10 Gbps yang sudah penuh.
- [   ] `opt_3`: **EN:** Double the number of backend database read-replicas inside the saturated office LAN. | **ID:** Menggandakan jumlah replika basis data di dalam LAN kantor yang jalurnya penuh.
  - _Rationale EN_: Adding internal DB servers does not unblock the saturated 10 Gbps external ISP link.
  - _Rationale ID_: Menambah server DB internal tidak mengatasi jalur internet luar yang penuh.

- **Explanation (EN)**: On-premise firewalls cannot stop links from filling upstream. Distributed cloud Anycast scrubbing absorbs volumetric floods while CDN caching and WAF rate-limiting protect L7 origin capacity.
- **Explanation (ID)**: Firewall lokal tidak dapat mencegah jalur ISP penuh dari luar; scrubbing Anycast cloud dan WAF menyerap serangan di hulu sebelum mencapai infrastruktur internal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0026 — Comm & Network Sec | L2 (Apply / situational_judgment)

- **EN Stem**: An organization relies heavily on a strong perimeter firewall inspecting North-South internet traffic, but once an attacker compromises one employee workstation, they scan and pivot freely across internal servers. Which defensive control closes this gap?
- **ID Stem**: Sebuah organisasi mengandalkan firewall perimeter kuat untuk trafik North-South internet, tetapi ketika satu laptop karyawan terkompromi, penyerang bebas memindai dan berpindah lintas server internal. Kontrol defensif mana yang menutup celah ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Domain 4 — Network Segmentation | Clause: Domain 4 — Network Segmentation)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enabling Telnet management interfaces on internal switches for faster response. | **ID:** Mengaktifkan antarmuka manajemen Telnet di switch internal demi respons lebih cepat.
  - _Rationale EN_: Plaintext Telnet increases lateral credential theft risk.
  - _Rationale ID_: Telnet teks biasa memperbesar risiko pencurian kredensial admin.
- [   ] `opt_1`: **EN:** Assigning static local administrator passwords shared across all employee laptops. | **ID:** Memberikan kata sandi administrator lokal statis yang sama di seluruh laptop karyawan.
  - _Rationale EN_: Shared local admin passwords dramatically accelerate lateral movement.
  - _Rationale ID_: Sandi admin lokal yang sama justru mempercepat penyebaran serangan lateral.
- [KEY] `opt_2`: **EN:** Enforce internal East-West microsegmentation, host firewalls, and workload mTLS policies. | **ID:** Mikrosegmentasi internal East-West, firewall host, dan mTLS antar layanan.
  - _Rationale EN_: Correct: Limits internal lateral movement and enforces least-privilege workload communication.
  - _Rationale ID_: Benar: Membatasi pergerakan lateral internal dan mewajibkan komunikasi antar layanan dengan hak minimal.
- [   ] `opt_3`: **EN:** Adding a second identical perimeter firewall in front of the ISP router. | **ID:** Menambahkan firewall perimeter kedua yang identik di depan router ISP.
  - _Rationale EN_: Extra North-South perimeter boxes do not inspect internal East-West lateral traffic.
  - _Rationale ID_: Menambah firewall di perimeter luar tidak menyaring lalu lintas lateral internal.

- **Explanation (EN)**: Perimeter-only defense ("castle-and-moat") fails against lateral movement. East-West microsegmentation, host firewalls, and mTLS contain breaches to minimal blast radii.
- **Explanation (ID)**: Pertahanan perimeter saja gagal menahan pergerakan lateral; mikrosegmentasi East-West dan mTLS membatasi dampak penyusupan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0027 — IAM | L4 (Evaluate / situational_judgment)

- **EN Stem**: Several finance executives bypassed SMS one-time passwords (OTPs) and push-notification MFA after being tricked by a real-time Adversary-in-the-Middle (AitM) reverse-proxy phishing page. Which authentication upgrade provides phishing-resistant protection?
- **ID Stem**: Beberapa eksekutif keuangan terjebak halaman phishing reverse-proxy Adversary-in-the-Middle (AitM) yang mencuri kata sandi sekaligus kode OTP SMS dan push notification MFA. Peningkatan autentikasi mana yang tahan terhadap phishing semacam ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-63B` — NIST SP 800-63B: Digital Identity Guidelines — Authentication and Lifecycle Management (Section: Domain 5 — Multifactor Authentication | Clause: Domain 5 — Multifactor Authentication)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increasing SMS OTP length from 6 digits to 8 digits. | **ID:** Memperpanjang kode OTP SMS dari 6 digit menjadi 8 digit.
  - _Rationale EN_: Real-time AitM proxies relay 8-digit OTPs just as easily as 6-digit ones.
  - _Rationale ID_: Proxy AitM real-time meneruskan OTP 8 digit semudah OTP 6 digit.
- [   ] `opt_1`: **EN:** Adding three knowledge-based security questions ("mother’s maiden name") after login. | **ID:** Menambahkan tiga pertanyaan keamanan berbasis pengetahuan setelah login.
  - _Rationale EN_: KBA questions are weak, easily guessed/phished, and discouraged by NIST SP 800-63B.
  - _Rationale ID_: Pertanyaan pengetahuan lemah dan tidak dianjurkan oleh NIST SP 800-63B.
- [   ] `opt_2`: **EN:** Disabling MFA for executives and relying on IP geofencing alone. | **ID:** Menonaktifkan MFA bagi eksekutif dan hanya mengandalkan pembatasan lokasi IP.
  - _Rationale EN_: Weakens authentication assurance drastically.
  - _Rationale ID_: Menurunkan ketahanan autentikasi secara drastis.
- [KEY] `opt_3`: **EN:** Origin-bound FIDO2 / WebAuthn security keys or passkeys. | **ID:** Kunci keamanan FIDO2 / WebAuthn atau passkey terikat domain.
  - _Rationale EN_: Correct: WebAuthn origin binding prevents assertions from validating on spoofed AitM proxy domains.
  - _Rationale ID_: Benar: Pengikatan domain asal pada FIDO2/WebAuthn menggagalkan serangan proxy AitM.

- **Explanation (EN)**: FIDO2/WebAuthn authenticators sign challenges bound directly to the browser’s verified origin domain, rendering AitM proxy phishing ineffective.
- **Explanation (ID)**: FIDO2/WebAuthn menandatangani tantangan yang terikat langsung ke domain resmi sehingga proxy phishing AitM tidak dapat meneruskannya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0028 — IAM | L1 (Understand / conceptual)

- **EN Stem**: A mobile application team uses plain OAuth 2.0 without OpenID Connect (OIDC) and assumes possession of an OAuth Access Token proves the user’s verified identity across backends. Why is this risky, and what protocol layer solves authentication properly?
- **ID Stem**: Sebuah tim aplikasi seluler memakai OAuth 2.0 murni tanpa OpenID Connect (OIDC) dan menganggap kepemilikan Access Token OAuth sudah membuktikan identitas pengguna lintas backend. Mengapa hal ini berisiko, dan protokol mana yang menangani autentikasi dengan benar?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: Domain 5 — Identity Federation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** OAuth 2.0 delegates authorization only; layer OpenID Connect ID Tokens. | **ID:** OAuth 2.0 hanya delegasi otorisasi; tambahkan ID Token OpenID Connect.
  - _Rationale EN_: Correct: Confusing OAuth authorization tokens with authentication opens confused-deputy flaws; OIDC provides signed ID tokens.
  - _Rationale ID_: Benar: OAuth 2.0 untuk otorisasi, sedangkan OIDC menyediakan ID Token bertanda tangan untuk autentikasi.
- [   ] `opt_1`: **EN:** OAuth 2.0 encrypts every password inside URL query parameters by default. | **ID:** OAuth 2.0 otomatis mengenkripsi setiap kata sandi di parameter query URL.
  - _Rationale EN_: Putting secrets or tokens in query strings leaks them in server/browser logs.
  - _Rationale ID_: Menaruh token di parameter URL justru membocorkannya di log.
- [   ] `opt_2`: **EN:** Replace OAuth 2.0 with Kerberos v4 over public internet links. | **ID:** Mengganti OAuth 2.0 dengan Kerberos v4 di jalur internet publik.
  - _Rationale EN_: Kerberos v4 is deprecated and suited to internal AD realms, not internet mobile federation.
  - _Rationale ID_: Kerberos v4 sudah usang dan tidak dirancang untuk federasi seluler internet.
- [   ] `opt_3`: **EN:** Share one static API secret key across every mobile user device. | **ID:** Membagikan satu kunci rahasia API statis yang sama ke seluruh perangkat pengguna.
  - _Rationale EN_: Shared client secrets in mobile binaries are easily extracted.
  - _Rationale ID_: Kunci rahasia bersama di aplikasi seluler mudah diekstrak.

- **Explanation (EN)**: OAuth 2.0 delegates authorization ("what can this app access"), whereas OpenID Connect (OIDC) sits atop OAuth 2.0 to deliver standardized, signed JWT ID Tokens for authentication ("who is this user").
- **Explanation (ID)**: OAuth 2.0 mengatur delegasi otorisasi, sedangkan OpenID Connect (OIDC) menambahkan lapisan autentikasi standar berbasis ID Token.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0029 — IAM | L2 (Apply / situational_judgment)

- **EN Stem**: A hospital EHR must restrict clinicians so they can edit patient charts ONLY if (1) the clinician is assigned to that ward, (2) the access occurs during an active scheduled shift, and (3) the request originates from an encrypted hospital tablet. Which access control model expresses this most cleanly without role explosion?
- **ID Stem**: Sistem rekam medis rumah sakit harus membatasi dokter agar hanya dapat menyunting berkas pasien JIKA (1) bertugas di bangsal terkait, (2) akses dilakukan selama jam jaga aktif, dan (3) berasal dari tablet terenkripsi rumah sakit. Model kontrol akses mana yang paling tepat tanpa ledakan jumlah peran?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-GENERAL-800` — NIST Computer Security Resource Center (SP 800 Series: 800-34, 800-38D, 800-40, 800-41, 800-92, 800-115, 800-128, 800-161, 800-162) (Section: Domain 5 — Access Control Models | Clause: Domain 5 — Access Control Models)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Lattice Mandatory Access Control (MAC) using Top Secret military labels only. | **ID:** Mandatory Access Control (MAC) hanya dengan label klasifikasi militer Top Secret.
  - _Rationale EN_: Static MAC labels alone do not model shift hours or device posture.
  - _Rationale ID_: Label MAC statis tidak memodelkan jam shift dan kesehatan perangkat.
- [KEY] `opt_1`: **EN:** Attribute-Based Access Control (ABAC) evaluating user, device, and time attributes. | **ID:** Attribute-Based Access Control (ABAC) yang menilai atribut pengguna, perangkat, dan waktu.
  - _Rationale EN_: Correct: ABAC natively handles contextual environmental and relationship attributes without creating thousands of static roles.
  - _Rationale ID_: Benar: ABAC mengevaluasi konteks perangkat, waktu, dan relasi secara dinamis tanpa ledakan peran.
- [   ] `opt_2`: **EN:** Discretionary Access Control (DAC)—allowing any clinician to share chart permissions ad hoc. | **ID:** Discretionary Access Control (DAC)—mengizinkan dokter mana pun membagikan izin berkas secara bebas.
  - _Rationale EN_: DAC cannot centrally enforce shift-time or managed-device compliance constraints.
  - _Rationale ID_: DAC tidak mampu menegakkan kebijakan konteks jadwal dan perangkat secara terpusat.
- [   ] `opt_3`: **EN:** Static Role-Based Access Control (RBAC) creating separate roles for every ward-shift-device combination. | **ID:** Role-Based Access Control (RBAC) statis dengan membuat peran terpisah untuk setiap kombinasi bangsal-shift-perangkat.
  - _Rationale EN_: Causes severe role explosion and administrative sprawl.
  - _Rationale ID_: Memicu ledakan jumlah peran yang sulit dipelihara.

- **Explanation (EN)**: ABAC evaluates fine-grained attributes across Subject (ward assignment), Resource (patient ward), Action (edit), and Environment (active shift, managed device posture).
- **Explanation (ID)**: ABAC menilai atribut subjek, sumber daya, tindakan, dan lingkungan secara dinamis sehingga mampu menegakkan kontrol kontekstual tanpa ribuan peran statis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0030 — IAM | L3 (Analyze / situational_judgment)

- **EN Stem**: An internal audit discovers 12 platform engineers use permanent Domain Admin accounts for routine daily email, web browsing, and production administration. Which remediation best aligns with least privilege?
- **ID Stem**: Audit internal menemukan 12 insinyur platform menggunakan akun Domain Admin permanen untuk aktivitas harian seperti email, penjelajahan web, sekaligus administrasi produksi. Perbaikan mana yang paling sesuai prinsip least privilege?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Domain 5 — Privileged Access Management | Clause: Domain 5 — Privileged Access Management)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Have all 12 engineers share one single anonymous "root" password stored in a shared text file. | **ID:** Meminta ke-12 insinyur berbagi satu kata sandi "root" anonim di berkas teks bersama.
  - _Rationale EN_: Shared accounts destroy individual accountability and non-repudiation.
  - _Rationale ID_: Akun bersama menghilangkan akuntabilitas individu dan non-repudiation.
- [   ] `opt_1`: **EN:** Disable audit logging for Domain Admins so administrative tasks run faster. | **ID:** Menonaktifkan log audit untuk Domain Admin agar tugas administratif berjalan lebih cepat.
  - _Rationale EN_: Disabling privileged audit logs blinds incident detection.
  - _Rationale ID_: Mematikan log audit akun istimewa menghilangkan jejak deteksi insiden.
- [KEY] `opt_2`: **EN:** Separate daily accounts and enforce Just-In-Time PAM elevation. | **ID:** Pisahkan akun harian dan terapkan elevasi PAM Just-In-Time.
  - _Rationale EN_: Correct: Eliminates standing admin risk during web/email phishing while logging privileged changes.
  - _Rationale ID_: Benar: Menghilangkan risiko akun admin permanen saat aktivitas harian serta mencatat sesi hak istimewa.
- [   ] `opt_3`: **EN:** Keep permanent Domain Admin accounts active on daily laptops but require 24-character passwords rotated yearly. | **ID:** Mempertahankan akun Domain Admin permanen di laptop harian tetapi mewajibkan kata sandi 24 karakter yang diganti tahunan.
  - _Rationale EN_: Standing privileges on email/browsing sessions still allow malware or token theft to hijack the domain.
  - _Rationale ID_: Hak admin aktif saat membuka email tetap rentan pembajakan sesi/malware.

- **Explanation (EN)**: Least privilege and PAM eliminate standing privileged accounts—separating daily user accounts from timeboxed, audited Just-In-Time (JIT) administrative elevation.
- **Explanation (ID)**: Prinsip least privilege dan PAM memisahkan akun kerja harian dari akun administratif serta menerapkan elevasi Just-In-Time yang diaudit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0031 — IAM | L2 (Apply / situational_judgment)

- **EN Stem**: An access review uncovers 27 former contractors whose SaaS and VPN accounts remained active months after contract end because manual IT offboarding emails were missed. Which control fixes the root cause?
- **ID Stem**: Tinjauan akses menemukan 27 mantan kontraktor yang akun SaaS dan VPN-nya tetap aktif berbulan-bulan setelah kontrak berakhir karena email offboarding manual ke TI terlewat. Kontrol mana yang mengatasi akar masalah?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 5 — Identity and Access Provisioning Lifecycle | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask managers to remember sending manual chat messages to IT on Fridays. | **ID:** Meminta manajer mengingat untuk mengirim pesan chat manual ke TI setiap hari Jumat.
  - _Rationale EN_: Manual reminders remain error-prone and allow multi-day exposure.
  - _Rationale ID_: Pengingat manual tetap rawan terlewat.
- [   ] `opt_1`: **EN:** Delete contractor accounts only after a suspicious login alert fires. | **ID:** Menghapus akun kontraktor hanya setelah muncul peringatan login mencurigakan.
  - _Rationale EN_: Reactive cleanup happens after potential unauthorized access.
  - _Rationale ID_: Penghapusan reaktif terlambat mencegah penyalahgunaan.
- [   ] `opt_2`: **EN:** Issue generic shared contractor credentials so individual accounts aren’t created. | **ID:** Memberikan kredensial bersama generik bagi kontraktor agar tidak perlu membuat akun individu.
  - _Rationale EN_: Shared accounts destroy accountability and complicate revocation.
  - _Rationale ID_: Akun bersama menghilangkan akuntabilitas individu.
- [KEY] `opt_3`: **EN:** Enforce automated HR-to-IdP SCIM deprovisioning paired with periodic access reviews. | **ID:** Deprovisioning SCIM otomatis dari HR ke IdP dan tinjauan akses berkala.
  - _Rationale EN_: Correct: Event-driven HR-to-IdP automation revokes access immediately upon termination.
  - _Rationale ID_: Benar: Otomasi dari sistem sumber HR ke IdP mencabut akses secara seketika saat kontrak berakhir.

- **Explanation (EN)**: Preventing orphaned accounts requires authoritative HR-driven lifecycle automation (Joiner-Mover-Leaver via SCIM/SSO) backed by periodic entitlement reviews.
- **Explanation (ID)**: Pencegahan akun yatim (orphan accounts) membutuhkan otomasi siklus identitas dari sistem HR ke IdP serta tinjauan hak akses berkala.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0032 — IAM | L1 (Understand / conceptual)

- **EN Stem**: When benchmarking two fingerprint biometric devices for a secure vault, Vendor X reports a Crossover Error Rate (CER) of 0.8%, while Vendor Y reports a CER of 2.4%. Assuming equal reliability and liveness detection, which device offers higher overall biometric accuracy?
- **ID Stem**: Saat membandingkan dua pemindai sidik jari biometrik untuk brankas aman, Vendor X melaporkan Crossover Error Rate (CER) 0,8%, sedangkan Vendor Y melaporkan CER 2,4%. Dengan asumsi keandalan dan deteksi keaslian setara, perangkat mana yang lebih akurat secara keseluruhan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 5 — Biometric Access Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Vendor X, because a lower Crossover Error Rate means higher accuracy. | **ID:** Vendor X, karena Crossover Error Rate lebih rendah berarti lebih akurat.
  - _Rationale EN_: Correct: Lower CER means fewer total false accepts and false rejects at the balanced operating point.
  - _Rationale ID_: Benar: CER lebih rendah berarti tingkat kesalahan penerimaan dan penolakan palsu lebih kecil.
- [   ] `opt_1`: **EN:** Vendor Y, because a higher CER means stricter rejection of unauthorized users. | **ID:** Vendor Y, karena CER lebih tinggi berarti penolakan lebih ketat terhadap pengguna tak sah.
  - _Rationale EN_: Higher CER indicates higher error rates in both false acceptance and false rejection.
  - _Rationale ID_: CER lebih tinggi menandakan tingkat kesalahan lebih besar.
- [   ] `opt_2`: **EN:** Both are identical because CER measures physical scanner casing durability. | **ID:** Keduanya identik karena CER mengukur ketahanan fisik casing pemindai.
  - _Rationale EN_: CER measures recognition error intersection, not hardware durability.
  - _Rationale ID_: CER mengukur titik temu kesalahan pengenalan biometrik, bukan kekuatan fisik.
- [   ] `opt_3`: **EN:** Vendor Y, because 2.4% indicates 97.6% faster enrollment speed. | **ID:** Vendor Y, karena 2,4% menandakan kecepatan pendaftaran 97,6% lebih tinggi.
  - _Rationale EN_: CER has nothing to do with enrollment speed.
  - _Rationale ID_: CER tidak berkaitan dengan kecepatan pendaftaran.

- **Explanation (EN)**: Crossover Error Rate (CER), or Equal Error Rate (EER), is the point where False Acceptance Rate (FAR) equals False Rejection Rate (FRR). A lower CER indicates a more accurate biometric system.
- **Explanation (ID)**: CER adalah titik temu ketika False Acceptance Rate (FAR) sama dengan False Rejection Rate (FRR); semakin rendah CER, semakin akurat sistem biometrik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0033 — IAM | L2 (Apply / situational_judgment)

- **EN Stem**: An audit of an ERP treasury workflow reveals that a single accounts-payable specialist can both register new vendor bank accounts and approve final wire transfers up to $100,000. Which control must be implemented?
- **ID Stem**: Audit alur kerja perbendaharaan ERP mengungkap bahwa satu spesialis utang usaha dapat mendaftarkan rekening bank vendor baru sekaligus menyetujui transfer dana hingga $100.000. Kontrol mana yang wajib diterapkan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 5 — Separation of Duties | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Allow the specialist to use two different browser tabs under the same login. | **ID:** Mengizinkan spesialis memakai dua tab peramban berbeda dengan login yang sama.
  - _Rationale EN_: Same individual retains both conflicting permissions.
  - _Rationale ID_: Individu yang sama tetap memegang dua kewenangan bertentangan.
- [KEY] `opt_1`: **EN:** Separation of Duties across vendor setup and payment release. | **ID:** Separation of Duties antara registrasi vendor dan pencairan dana.
  - _Rationale EN_: Correct: Prevents one person from executing end-to-end fictitious vendor fraud.
  - _Rationale ID_: Benar: Mencegah satu individu melakukan kecurangan vendor fiktif dari hulu ke hilir.
- [   ] `opt_2`: **EN:** Increase the specialist’s single-person approval limit to $500,000 for efficiency. | **ID:** Menaikkan batas persetujuan tunggal spesialis tersebut menjadi $500.000 demi efisiensi.
  - _Rationale EN_: Worsens fraud exposure drastically.
  - _Rationale ID_: Memperbesar risiko kecurangan finansial secara drastis.
- [   ] `opt_3`: **EN:** Replace audit logs with monthly manual screenshots submitted by the same specialist. | **ID:** Mengganti log audit dengan tangkapan layar bulanan yang dikirim oleh spesialis yang sama.
  - _Rationale EN_: Self-reported screenshots can be altered easily.
  - _Rationale ID_: Tangkapan layar buatan pelaku mudah dimanipulasi.

- **Explanation (EN)**: Separation of Duties (SoD) divides high-risk workflows across multiple roles so no single insider can initiate, approve, and conceal fraudulent transactions.
- **Explanation (ID)**: Separation of Duties membagi langkah transaksi berisiko tinggi ke peran berbeda agar tidak ada satu orang pun yang bisa membuat, menyetujui, dan menutupi kecurangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0034 — Security Assessment | L1 (Understand / conceptual)

- **EN Stem**: A compliance manager claims "we ran an automated authenticated vulnerability scanner last week and saw zero Critical CVEs, so no attacker can breach our payroll API." Why is this assumption flawed?
- **ID Stem**: Seorang manajer kepatuhan menyatakan "kami sudah menjalankan pemindai kerentanan otomatis terautentikasi minggu lalu dan hasilnya nol CVE Kritis, jadi penyerang mustahil membobol API penggajian kami." Mengapa asumsi ini keliru?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-GENERAL-800` — NIST Computer Security Resource Center (SP 800 Series: 800-34, 800-38D, 800-40, 800-41, 800-92, 800-115, 800-128, 800-161, 800-162) (Section: Domain 6 — Security Assessment and Testing | Clause: Domain 6 — Security Assessment and Testing)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Vulnerability scanners automatically fix all discovered software flaws without human approval. | **ID:** Pemindai kerentanan otomatis memperbaiki seluruh celah perangkat lunak tanpa persetujuan manusia.
  - _Rationale EN_: Scanners report findings; they do not automatically patch application logic.
  - _Rationale ID_: Pemindai hanya melaporkan temuan, tidak menambal logika aplikasi otomatis.
- [   ] `opt_1`: **EN:** Zero Critical CVEs guarantees zero-day attacks cannot exist. | **ID:** Nol CVE Kritis menjamin serangan zero-day tidak mungkin terjadi.
  - _Rationale EN_: Zero-days and custom business-logic IDORs have no prior CVE signatures.
  - _Rationale ID_: Zero-day dan cacat logika bisnis kustom belum memiliki tanda tangan CVE.
- [KEY] `opt_2`: **EN:** Scanners miss logic flaws and chained paths; pentesting validates exploitability. | **ID:** Pemindai melewatkan cacat logika dan rantai celah; pentest menguji eksploitasi nyata.
  - _Rationale EN_: Correct: VA scanning and penetration testing serve complementary purposes.
  - _Rationale ID_: Benar: Pemindaian kerentanan dan uji penetrasi memiliki cakupan saling melengkapi.
- [   ] `opt_3`: **EN:** Authenticated scanners cannot detect missing OS patches on Linux servers. | **ID:** Pemindai terautentikasi tidak mampu mendeteksi tambalan OS yang hilang di server Linux.
  - _Rationale EN_: Authenticated scanners are actually strong at OS package/patch detection.
  - _Rationale ID_: Pemindai terautentikasi justru kuat mendeteksi versi paket OS.

- **Explanation (EN)**: Vulnerability scanning catalogs known exposures broadly, whereas authorized penetration testing (with strict Rules of Engagement) tests whether logic flaws, misconfigurations, and multi-step chains yield unauthorized access.
- **Explanation (ID)**: Pemindaian kerentanan menginventarisasi eksposur yang dikenal, sedangkan uji penetrasi berizin menguji apakah cacat logika dan rantai kelemahan dapat ditembus secara nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0035 — Security Assessment | L2 (Apply / situational_judgment)

- **EN Stem**: Before an external security firm begins a black-box penetration test against your production web application hosted in a shared cloud environment, which governance artifact MUST be signed first?
- **ID Stem**: Sebelum firma keamanan eksternal memulai uji penetrasi black-box terhadap aplikasi web produksi Anda di lingkungan cloud bersama, artefak tata kelola mana yang WAJIB ditandatangani terlebih dahulu?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-GENERAL-800` — NIST Computer Security Resource Center (SP 800 Series: 800-34, 800-38D, 800-40, 800-41, 800-92, 800-115, 800-128, 800-161, 800-162) (Section: Domain 6 — Penetration Testing Rules of Engagement | Clause: Domain 6 — Penetration Testing Rules of Engagement)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** An unapproved Slack confirmation from a junior frontend developer. | **ID:** Konfirmasi Slack informal dari pengembang frontend junior.
  - _Rationale EN_: Junior developers lack legal authority to authorize external penetration tests.
  - _Rationale ID_: Pengembang junior tidak berwenang mengizinkan uji penetrasi eksternal.
- [   ] `opt_1`: **EN:** An agreement that testers may attack adjacent third-party cloud tenants to test isolation. | **ID:** Kesepakatan bahwa penguji boleh menyerang penyewa cloud pihak ketiga lain untuk menguji isolasi.
  - _Rationale EN_: Attacking unrelated third-party tenants is illegal and violates cloud acceptable-use policies.
  - _Rationale ID_: Menyerang penyewa pihak ketiga lain melanggar hukum dan kebijakan penyedia cloud.
- [   ] `opt_2`: **EN:** A post-test invoice signed after testing completes. | **ID:** Faktur pembayaran yang ditandatangani setelah pengujian selesai.
  - _Rationale EN_: Authorization must precede any testing activity.
  - _Rationale ID_: Otorisasi wajib ada sebelum pengujian dimulai.
- [KEY] `opt_3`: **EN:** Signed executive authorization and Rules of Engagement (RoE). | **ID:** Otorisasi eksekutif tertulis dan Rules of Engagement (RoE).
  - _Rationale EN_: Correct: Unauthorized testing risks legal liability and production outages without clear boundaries.
  - _Rationale ID_: Benar: Pengujian tanpa otorisasi tertulis dan batas RoE berisiko hukum serta gangguan layanan.

- **Explanation (EN)**: Per NIST SP 800-115, formal written authorization and clear Rules of Engagement (in-scope targets, excluded systems, DoS prohibitions, escalation contacts) are mandatory prior to testing.
- **Explanation (ID)**: Menurut NIST SP 800-115, otorisasi tertulis dan Rules of Engagement wajib ditandatangani sebelum uji penetrasi dimulai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0036 — Security Assessment | L1 (Understand / conceptual)

- **EN Stem**: A SaaS payroll vendor provides a SOC 2 Type I attestation report to pass your annual vendor audit. Why does your security assurance team request a SOC 2 Type II report instead?
- **ID Stem**: Vendor SaaS penggajian menyerahkan laporan atestasi SOC 2 Type I untuk audit vendor tahunan Anda. Mengapa tim jaminan keamanan Anda meminta laporan SOC 2 Type II?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 6 — Independent Audits & Attestations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Type I checks point-in-time design; Type II tests sustained operating effectiveness. | **ID:** Type I menilai desain sesaat; Type II menguji efektivitas operasi berkelanjutan.
  - _Rationale EN_: Correct: Type II proves continuous operational adherence, not just point-in-time design.
  - _Rationale ID_: Benar: Type II membuktikan konsistensi pelaksanaan kontrol sepanjang periode waktu.
- [   ] `opt_1`: **EN:** SOC 2 Type II covers physical hardware while Type I covers only software. | **ID:** SOC 2 Type II mencakup perangkat keras fisik sedangkan Type I hanya perangkat lunak.
  - _Rationale EN_: Both cover Trust Services Criteria; the distinction is point-in-time design vs period operating effectiveness.
  - _Rationale ID_: Keduanya mencakup Trust Services Criteria; perbedaannya adalah titik waktu vs periode operasi.
- [   ] `opt_2`: **EN:** SOC 2 Type I is issued by the vendor’s internal marketing team without an independent CPA. | **ID:** SOC 2 Type I diterbitkan oleh tim pemasaran internal vendor tanpa akuntan independen.
  - _Rationale EN_: Both Type I and Type II are issued by independent auditors under AICPA standards.
  - _Rationale ID_: Baik Type I maupun Type II diaudit oleh auditor independen.
- [   ] `opt_3`: **EN:** SOC 2 Type II grants your company root access to inspect the vendor’s source code. | **ID:** SOC 2 Type II memberi perusahaan Anda akses root ke kode sumber vendor.
  - _Rationale EN_: SOC 2 is an independent attestation report, not source-code access.
  - _Rationale ID_: SOC 2 adalah laporan atestasi independen, bukan akses langsung ke kode sumber.

- **Explanation (EN)**: AICPA SOC 2 Type I evaluates whether controls are suitably designed at a specific date; Type II evaluates both design and sustained operating effectiveness across an audit window.
- **Explanation (ID)**: SOC 2 Type I menilai kelayakan rancangan kontrol pada satu tanggal, sedangkan Type II menguji efektivitas operasional kontrol selama periode audit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0037 — Security Assessment | L2 (Apply / conceptual)

- **EN Stem**: An AppSec team runs Static Application Security Testing (SAST) on every pull request, yet missed a critical missing HTTP security header and broken session-cookie flag in the deployed staging environment. Which complementary testing type catches runtime environment issues?
- **ID Stem**: Tim AppSec menjalankan Static Application Security Testing (SAST) pada setiap pull request, tetapi melewatkan ketiadaan header keamanan HTTP dan bendera cookie sesi yang salah di lingkungan staging berjalan. Jenis pengujian pelengkap mana yang menangkap masalah runtime ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SSDF-218` — NIST SP 800-218: Secure Software Development Framework (SSDF) v1.1 (Section: Domain 6 — Security Testing Techniques | Clause: Domain 6 — Security Testing Techniques)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replacing HTTPS with HTTP so headers are easier to read in plain text. | **ID:** Mengganti HTTPS dengan HTTP agar header lebih mudah dibaca dalam teks biasa.
  - _Rationale EN_: Removing TLS degrades security.
  - _Rationale ID_: Menghapus TLS menurunkan keamanan.
- [KEY] `opt_1`: **EN:** Dynamic Application Security Testing (DAST) against the running app. | **ID:** Dynamic Application Security Testing (DAST) pada aplikasi berjalan.
  - _Rationale EN_: Correct: DAST tests deployed runtime behavior, headers, auth flows, and server configs invisible in static code alone.
  - _Rationale ID_: Benar: DAST menguji perilaku aplikasi berjalan termasuk header, cookie, dan konfigurasi server.
- [   ] `opt_2`: **EN:** Running SAST twice on the exact same static source files. | **ID:** Menjalankan SAST dua kali pada berkas sumber statis yang sama persis.
  - _Rationale EN_: Repeating static scans still misses deployment server configuration.
  - _Rationale ID_: Mengulang SAST tetap melewatkan konfigurasi server saat berjalan.
- [   ] `opt_3`: **EN:** Performing physical penetration testing on the corporate parking gate. | **ID:** Melakukan uji penetrasi fisik pada gerbang parkir kantor.
  - _Rationale EN_: Unrelated to HTTP header and cookie runtime behavior.
  - _Rationale ID_: Tidak berkaitan dengan konfigurasi HTTP aplikasi.

- **Explanation (EN)**: SAST (white-box) detects code-level patterns early before execution; DAST (black-box) tests running applications and discovers server/runtime/session configuration defects.
- **Explanation (ID)**: SAST memeriksa kode secara statis sebelum dijalankan, sementara DAST menguji aplikasi aktif guna mendeteksi celah konfigurasi server, header, dan sesi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0038 — Security Assessment | L1 (Understand / situational_judgment)

- **EN Stem**: During a forensic security audit, analysts cannot reconstruct the sequence of lateral events because firewall logs are 9 minutes ahead of Active Directory logs and database logs use local non-UTC clocks. What foundational logging control is missing?
- **ID Stem**: Saat audit forensik keamanan, analis gagal merekonstruksi urutan kejadian lateral karena log firewall lebih cepat 9 menit dibanding log Active Directory dan log basis data memakai zona waktu lokal tanpa UTC. Kontrol logging mendasar apa yang hilang?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-GENERAL-800` — NIST Computer Security Resource Center (SP 800 Series: 800-34, 800-38D, 800-40, 800-41, 800-92, 800-115, 800-128, 800-161, 800-162) (Section: Domain 6 — Log Management & Audit Trails | Clause: Domain 6 — Log Management & Audit Trails)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Storing log files exclusively in local server /tmp directories. | **ID:** Menyimpan berkas log hanya di direktori /tmp lokal masing-masing server.
  - _Rationale EN_: Local /tmp files are volatile and easily altered by intruders.
  - _Rationale ID_: Direktori /tmp bersifat sementara dan mudah dimanipulasi penyusup.
- [   ] `opt_1`: **EN:** Turning off debug and authentication failure events to shrink log volume. | **ID:** Mematikan pencatatan kegagalan autentikasi untuk memperkecil ukuran log.
  - _Rationale EN_: Authentication failures are primary indicators of brute-force and lateral intrusion.
  - _Rationale ID_: Log kegagalan autentikasi adalah indikator utama deteksi serangan.
- [KEY] `opt_2`: **EN:** Authenticated NTP time synchronization standardized to UTC. | **ID:** Sinkronisasi waktu NTP terautentikasi dengan standar UTC.
  - _Rationale EN_: Correct: Reliable forensic correlation depends on synchronized UTC timestamps.
  - _Rationale ID_: Benar: Korelasi forensik yang akurat bergantung pada keseragaman waktu NTP dan standar UTC.
- [   ] `opt_3`: **EN:** Deleting old logs weekly so analysts only inspect the current day. | **ID:** Menghapus log lama setiap minggu agar analis hanya memeriksa hari berjalan.
  - _Rationale EN_: Destroys forensic retention history.
  - _Rationale ID_: Menghapus riwayat bukti forensik.

- **Explanation (EN)**: Per NIST SP 800-92, centralized log management requires synchronized clocks via secure NTP and consistent UTC formatting to establish defensible timelines.
- **Explanation (ID)**: Sesuai NIST SP 800-92, manajemen log terpusat menuntut sinkronisasi jam NTP aman dan standar UTC agar kronologi insiden dapat dipertanggungjawabkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0039 — Security Assessment | L1 (Understand / conceptual)

- **EN Stem**: An engineering team builds a custom network protocol parser in C++ and wants an automated testing method capable of feeding millions of malformed, unexpected, and boundary-violating byte sequences to uncover crashes or memory leaks. Which technique fits best?
- **ID Stem**: Sebuah tim rekayasa membangun parser protokol jaringan kustom dengan C++ dan menginginkan metode uji otomatis yang memasukkan jutaan urutan byte cacat, tak terduga, dan melampaui batas untuk menemukan crash atau kebocoran memori. Teknik mana yang paling sesuai?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 6 — Software & Interface Testing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Social engineering phishing simulations targeting helpdesk staff. | **ID:** Simulasi phishing rekayasa sosial terhadap staf helpdesk.
  - _Rationale EN_: Tests human awareness, not C++ protocol parsers.
  - _Rationale ID_: Menguji kesadaran manusia, bukan parser protokol C++.
- [   ] `opt_1`: **EN:** Tabletop disaster recovery exercises for payroll staff. | **ID:** Latihan tabletop pemulihan bencana untuk staf penggajian.
  - _Rationale EN_: Tests BCP coordination, not software input validation.
  - _Rationale ID_: Menguji koordinasi BCP, bukan validasi input parser.
- [   ] `opt_2`: **EN:** Manual policy compliance checklist review of HR forms. | **ID:** Peninjauan daftar periksa kepatuhan manual formulir HR.
  - _Rationale EN_: Administrative review cannot uncover C++ memory crashes.
  - _Rationale ID_: Tinjauan administratif tidak mendeteksi bug memori C++.
- [KEY] `opt_3`: **EN:** Fuzz testing (fuzzing) with malformed protocol inputs. | **ID:** Fuzz testing (fuzzing) dengan input protokol cacat.
  - _Rationale EN_: Correct: Fuzzing specifically excels at exposing parser crashes and memory-safety bugs.
  - _Rationale ID_: Benar: Fuzzing sangat efektif menemukan celah parser dan kerentanan memori pada kode natif.

- **Explanation (EN)**: Fuzzing (mutation-based or generation-based) feeds malformed/unexpected inputs into interfaces and parsers to catch buffer overflows, unhandled exceptions, and denial-of-service crashes.
- **Explanation (ID)**: Fuzz testing mengirimkan input cacat atau acak berulang kali untuk menemukan crash, buffer overflow, dan kegagalan penanganan kesalahan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0040 — Security Operations | L2 (Apply / situational_judgment)

- **EN Stem**: A SOC analyst confirms an active credential-stealing malware beacon on a critical file server. The IT infrastructure lead proposes wiping and re-imaging the server immediately within 10 minutes. What should the Incident Commander instruct first?
- **ID Stem**: Seorang analis SOC mengonfirmasi adanya suar malware pencuri kredensial aktif di server berkas kritis. Pimpinan infrastruktur TI mengusulkan memformat ulang server segera dalam 10 menit. Apa yang harus diinstruksikan Komandan Insiden terlebih dahulu?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Domain 7 — Incident Response | Clause: Domain 7 — Incident Response)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Network-isolate the affected host and capture volatile RAM/disk forensics before re-imaging. | **ID:** Isolasi jaringan host dan ambil bukti forensik RAM/disk sebelum format ulang.
  - _Rationale EN_: Correct: Immediate wiping destroys volatile memory artifacts and prevents identifying initial entry vector and lateral scope.
  - _Rationale ID_: Benar: Pemformatan langsung menghancurkan bukti memori volatil dan menyembunyikan jalur masuk penyerang.
- [   ] `opt_1`: **EN:** Wipe and re-image immediately without isolating or capturing memory so uptime resumes fastest. | **ID:** Memformat dan membangun ulang segera tanpa isolasi atau pengambilan memori agar uptime pulih tercepat.
  - _Rationale EN_: Leaves the root attack vector unpatched, allowing instant re-infection.
  - _Rationale ID_: Membiarkan celah masuk awal tetap terbuka sehingga server mudah terinfeksi kembali.
- [   ] `opt_2`: **EN:** Leave the server fully connected to the corporate LAN for two weeks to observe attacker habits silently. | **ID:** Membiarkan server tetap terhubung penuh ke LAN perusahaan selama dua minggu untuk mengamati kebiasaan penyerang.
  - _Rationale EN_: Uncontained active malware risks catastrophic ransomware spread.
  - _Rationale ID_: Membiarkan malware aktif tanpa isolasi berisiko memicu penyebaran ransomware.
- [   ] `opt_3`: **EN:** Power off the server by pulling the wall plug before capturing memory. | **ID:** Mematikan paksa server dengan mencabut kabel listrik sebelum mengambil data memori.
  - _Rationale EN_: Hard power-off wipes volatile RAM evidence (encryption keys, running processes, network sockets).
  - _Rationale ID_: Memutus listrik paksa menghapus bukti penting di RAM volatil.

- **Explanation (EN)**: Per NIST SP 800-61, Incident Response follows Preparation -> Detection & Analysis -> Containment, Eradication & Recovery -> Post-Incident Activity. Network isolation preserves volatile RAM evidence while stopping lateral spread.
- **Explanation (ID)**: Sesuai NIST SP 800-61, isolasi jaringan (Containment) dan pengamanan bukti forensik dilakukan sebelum Eradication/re-imaging agar akar serangan terungkap.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0041 — Security Operations | L1 (Remember / conceptual)

- **EN Stem**: When conducting live forensic acquisition on a compromised Linux server in accordance with RFC 3227 (Order of Volatility), which evidence source should be collected BEFORE imaging the persistent NVMe disk?
- **ID Stem**: Saat melakukan akuisisi forensik langsung pada server Linux yang terkompromi sesuai RFC 3227 (Order of Volatility), sumber bukti mana yang harus dikumpulkan SEBELUM membuat citra disk NVMe persisten?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: Domain 7 — Digital Forensics & Evidence Collection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Historical immutable WORM compliance archives from two years ago. | **ID:** Arsip kepatuhan WORM permanen dari dua tahun lalu.
  - _Rationale EN_: WORM archives are immutable and least volatile.
  - _Rationale ID_: Arsip WORM bersifat tetap dan tidak mudah hilang.
- [KEY] `opt_1`: **EN:** RAM, active sockets, and running process tables. | **ID:** RAM, koneksi jaringan aktif, dan tabel proses berjalan.
  - _Rationale EN_: Correct: RAM and live kernel state evaporate immediately on reboot or delay, whereas disk data persists.
  - _Rationale ID_: Benar: RAM dan status proses langsung hilang saat restart, sedangkan data disk bersifat persisten.
- [   ] `opt_2`: **EN:** Off-site cold tape backups stored in an external bank vault. | **ID:** Cadangan pita dingin di luar lokasi yang tersimpan di brankas bank eksternal.
  - _Rationale EN_: Cold archival tapes are among the least volatile artifacts.
  - _Rationale ID_: Arsip pita dingin merupakan artefak paling tidak volatil.
- [   ] `opt_3`: **EN:** Printed server rack asset inventory stickers. | **ID:** Stiker cetak inventaris aset rak server.
  - _Rationale EN_: Physical labels are static and non-volatile.
  - _Rationale ID_: Label fisik bersifat statis dan permanen.

- **Explanation (EN)**: RFC 3227 requires collecting the most ephemeral artifacts first: CPU registers/cache -> RAM & active kernel tables -> temporary/swap -> local disks -> remote monitoring -> archival media.
- **Explanation (ID)**: RFC 3227 mewajibkan pengumpulan bukti yang paling cepat hilang lebih dulu: register/cache -> RAM & proses aktif -> disk lokal -> arsip jarak jauh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0042 — Security Operations | L1 (Understand / conceptual)

- **EN Stem**: A database server runs a Full backup on Sunday night. On Thursday morning, the primary storage array fails. Compared to Daily Incremental backups, what is the primary operational advantage of Daily Differential backups during restoration?
- **ID Stem**: Sebuah server basis data menjalankan pencadangan Penuh (Full) pada Minggu malam. Pada Kamis pagi array penyimpanan gagal. Dibandingkan pencadangan Incremental harian, apa keunggulan operasional utama pencadangan Differential harian saat pemulihan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 7 — Backup and Recovery Operations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Differential backups reset the archive bit every single night. | **ID:** Pencadangan Differential mengatur ulang archive bit setiap malam.
  - _Rationale EN_: Full and Incremental clear the archive bit; Differential leaves it set.
  - _Rationale ID_: Incremental membersihkan archive bit, sedangkan Differential membiarkannya tetap aktif.
- [   ] `opt_1`: **EN:** Differential backups eliminate the need for a Sunday Full backup entirely. | **ID:** Pencadangan Differential meniadakan kebutuhan Full backup hari Minggu sama sekali.
  - _Rationale EN_: Differential always depends on a baseline Full backup.
  - _Rationale ID_: Differential tetap bergantung pada Full backup dasar.
- [KEY] `opt_2`: **EN:** Faster restoration needing only Sunday Full plus Wednesday Differential. | **ID:** Pemulihan lebih cepat karena hanya butuh Full Minggu dan Differential Rabu.
  - _Rationale EN_: Correct: Differential accumulates changes since the last Full backup, needing only Full + latest Diff (vs Full + Mon + Tue + Wed for Incremental).
  - _Rationale ID_: Benar: Differential merangkum perubahan sejak Full terakhir sehingga cukup memulihkan Full + satu Differential terakhir.
- [   ] `opt_3`: **EN:** Differential backups consume less total backup storage by Wednesday than Incremental backups. | **ID:** Pencadangan Differential memakai ruang penyimpanan lebih kecil pada hari Rabu dibanding Incremental.
  - _Rationale EN_: Differential backups grow larger each day and consume more storage than Incrementals.
  - _Rationale ID_: Differential membesar setiap hari dan memakai ruang lebih besar daripada Incremental.

- **Explanation (EN)**: Incremental backs up changes since the last backup of any type (fast backup, slower restore of Full + all daily incrementals). Differential backs up all changes since the last Full (larger daily backup, faster restore of Full + latest Differential).
- **Explanation (ID)**: Differential mencadangkan seluruh perubahan sejak Full terakhir sehingga pemulihan lebih cepat (hanya butuh 2 set: Full + Differential terakhir), meski kapasitas backup harian lebih besar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0043 — Security Operations | L3 (Analyze / situational_judgment)

- **EN Stem**: Patch Tuesday drops two CVEs: CVE-A (CVSS 9.8) affects an air-gapped lab printer with no external connectivity, while CVE-B (CVSS 8.6) affects your internet-facing VPN gateway and has confirmed active exploitation in the wild (CISA KEV). Which should operations remediate first?
- **ID Stem**: Rilis patch bulanan memunculkan dua kerentanan: CVE-A (CVSS 9,8) pada printer laboratorium air-gapped tanpa koneksi luar, sedangkan CVE-B (CVSS 8,6) pada gateway VPN yang menghadap internet dan sudah aktif dieksploitasi di lapangan (CISA KEV). Mana yang harus ditambal terlebih dahulu?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-GENERAL-800` — NIST Computer Security Resource Center (SP 800 Series: 800-34, 800-38D, 800-40, 800-41, 800-92, 800-115, 800-128, 800-161, 800-162) (Section: Domain 7 — Patch and Vulnerability Management | Clause: Domain 7 — Patch and Vulnerability Management)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** CVE-A strictly because 9.8 is numerically higher than 8.6 regardless of network isolation. | **ID:** CVE-A semata karena angka 9,8 lebih tinggi dari 8,6 tanpa memandang isolasi jaringan.
  - _Rationale EN_: Blind CVSS sorting wastes urgent patching windows on air-gapped low-risk endpoints.
  - _Rationale ID_: Mengurutkan skor CVSS mentah tanpa konteks paparan mengabaikan risiko paling mendesak.
- [   ] `opt_1`: **EN:** Defer both patches until the quarterly scheduled maintenance window 90 days away. | **ID:** Menunda kedua tambalan hingga jadwal pemeliharaan kuartalan 90 hari mendatang.
  - _Rationale EN_: Actively exploited perimeter VPN flaws demand emergency patching.
  - _Rationale ID_: Celah VPN perimeter yang aktif dieksploitasi membutuhkan penanganan darurat.
- [   ] `opt_2`: **EN:** Disable VPN gateway logging temporarily so scanners stop flagging CVE-B. | **ID:** Mematikan pencatatan log gateway VPN sementara agar pemindai berhenti melaporkan CVE-B.
  - _Rationale EN_: Hiding alerts does not remediate the vulnerability.
  - _Rationale ID_: Menyembunyikan peringatan tidak memperbaiki kerentanan.
- [KEY] `opt_3`: **EN:** CVE-B first due to external exposure and active exploitation. | **ID:** CVE-B lebih dulu karena paparan internet dan eksploitasi aktif.
  - _Rationale EN_: Correct: Risk-based vulnerability management weighs threat activity and asset exposure, not raw CVSS base score alone.
  - _Rationale ID_: Benar: Manajemen kerentanan berbasis risiko mempertimbangkan keterpaparan aset dan eksploitasi aktif, bukan skor CVSS mentah semata.

- **Explanation (EN)**: Risk-based vulnerability management pairs CVSS severity with Exploit Prediction (EPSS), Known Exploited Vulnerabilities (KEV), and internet exposure to patch the highest real-world risk first.
- **Explanation (ID)**: Manajemen kerentanan berbasis risiko menggabungkan tingkat keparahan dengan keterpaparan jaringan dan status eksploitasi aktif untuk menentukan prioritas tambalan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0044 — Security Operations | L2 (Apply / situational_judgment)

- **EN Stem**: SOC analysts face 18,000 daily alerts—96% false positives from un-tuned IDS signatures—causing genuine lateral-movement alerts to sit unread for days. What is the appropriate operational remediation?
- **ID Stem**: Analis SOC menghadapi 18.000 peringatan harian—96% positif palsu dari aturan IDS yang belum disetel—sehingga peringatan pergerakan lateral nyata tertimbun berhari-hari. Perbaikan operasional mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 7 — Logging, Monitoring & SOC Operations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Tune SIEM/IDS rules, correlate multi-signal detections, and automate triage. | **ID:** Setel ulang aturan SIEM/IDS, korelasikan sinyal ganda, dan otomatisasi triase.
  - _Rationale EN_: Correct: High-fidelity detection engineering eliminates noise while preserving true threat visibility.
  - _Rationale ID_: Benar: Penyetelan deteksi dan korelasi menurunkan kebisingan positif palsu tanpa membutakan deteksi ancaman.
- [   ] `opt_1`: **EN:** Turn off IDS alerting globally during business hours so analysts only review night traffic. | **ID:** Mematikan peringatan IDS secara global pada jam kerja agar analis hanya memeriksa trafik malam.
  - _Rationale EN_: Blinding business-hour detections leaves massive gaps.
  - _Rationale ID_: Mematikan deteksi di jam kerja menciptakan titik buta besar.
- [   ] `opt_2`: **EN:** Auto-close every unread alert older than 2 hours as "False Positive" without inspection. | **ID:** Menutup otomatis setiap peringatan yang belum dibaca lebih dari 2 jam sebagai "Positif Palsu" tanpa pemeriksaan.
  - _Rationale EN_: Discards genuine security incidents silently.
  - _Rationale ID_: Membuang insiden keamanan nyata secara diam-diam.
- [   ] `opt_3`: **EN:** Forward raw un-parsed firewall logs directly to every employee’s personal inbox. | **ID:** Meneruskan log firewall mentah langsung ke kotak masuk pribadi setiap karyawan.
  - _Rationale EN_: Overloads non-security staff and leaks network metadata.
  - _Rationale ID_: Membebani karyawan umum dan membocorkan metadata jaringan.

- **Explanation (EN)**: Combatting SOC alert fatigue requires iterative detection engineering—tuning noisy signatures, correlating high-confidence behavioral sequences, and using SOAR enrichment.
- **Explanation (ID)**: Mengatasi kelelahan peringatan SOC dilakukan melalui penyetelan aturan deteksi, korelasi perilaku berkeyakinan tinggi, dan otomasi triase SOAR.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0045 — Security Operations | L1 (Understand / conceptual)

- **EN Stem**: An engineer makes an emergency firewall rule change directly on a production appliance at 2 a.m. without opening a ticket, accidentally exposing an administrative port to the internet. Which operational control ensures such unauthorized configuration drift is promptly detected?
- **ID Stem**: Seorang insinyur mengubah aturan firewall langsung di perangkat produksi pukul 02.00 tanpa tiket perubahan sehingga tanpa sengaja membuka port admin ke internet. Kontrol operasional mana yang memastikan penyimpangan konfigurasi tak berizin ini segera terdeteksi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-GENERAL-800` — NIST Computer Security Resource Center (SP 800 Series: 800-34, 800-38D, 800-40, 800-41, 800-92, 800-115, 800-128, 800-161, 800-162) (Section: Domain 7 — Change & Configuration Management | Clause: Domain 7 — Change & Configuration Management)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Removing change tickets completely for emergency maintenance. | **ID:** Menghapus tiket perubahan sepenuhnya untuk pemeliharaan darurat.
  - _Rationale EN_: Emergency changes still require retroactive ticket documentation and post-change review.
  - _Rationale ID_: Perubahan darurat tetap wajib didokumentasikan secara retroaktif dan ditinjau ulang.
- [KEY] `opt_1`: **EN:** Continuous automated configuration drift monitoring against baselines. | **ID:** Pemantauan penyimpangan konfigurasi otomatis berkelanjutan terhadap baseline.
  - _Rationale EN_: Correct: Continuous baseline monitoring catches unauthorized out-of-band drift rapidly.
  - _Rationale ID_: Benar: Pemantauan baseline otomatis mendeteksi perubahan di luar prosedur resmi dengan cepat.
- [   ] `opt_2`: **EN:** Annual manual spreadsheet reviews of firewall policies. | **ID:** Peninjauan spreadsheet manual tahunan atas kebijakan firewall.
  - _Rationale EN_: Annual reviews leave unauthorized exposures open for up to 12 months.
  - _Rationale ID_: Tinjauan tahunan membiarkan celah terbuka hingga setahun.
- [   ] `opt_3`: **EN:** Deleting all administrative SSH logs after emergency changes. | **ID:** Menghapus seluruh log SSH administratif setelah perubahan darurat.
  - _Rationale EN_: Destroys change attribution and auditability.
  - _Rationale ID_: Menghilangkan jejak atribusi dan audit.

- **Explanation (EN)**: Change management paired with automated configuration drift detection (and retrospective emergency change audits) prevents silent security regressions.
- **Explanation (ID)**: Manajemen perubahan yang dipadukan deteksi penyimpangan konfigurasi otomatis mencegah melemahnya keamanan produksi akibat perubahan tanpa izin.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0046 — Software Dev Sec | L2 (Apply / conceptual)

- **EN Stem**: A code audit finds an API endpoint concatenating raw user search input directly into a SQL string (`"SELECT * FROM users WHERE name = '" + input + "'"`). Which defensive coding control provides the strongest primary defense against SQL Injection?
- **ID Stem**: Audit kode menemukan endpoint API yang menggabungkan langsung input pencarian pengguna ke dalam string SQL. Kontrol pengkodean defensif mana yang memberikan perlindungan primer terkuat terhadap SQL Injection?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Domain 8 — Secure Coding Controls | Clause: Domain 8 — Secure Coding Controls)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hiding database error stack traces while keeping string concatenation intact. | **ID:** Menyembunyikan pesan galat basis data sambil mempertahankan penggabungan string mentah.
  - _Rationale EN_: Hiding errors only blocks verbose SQLi while blind/time-based SQLi still succeeds.
  - _Rationale ID_: Menyembunyikan pesan galat tidak menghentikan blind SQL injection.
- [   ] `opt_1`: **EN:** Granting the web app database connection pool full DBA superuser privileges. | **ID:** Memberikan hak istimewa superuser DBA penuh pada koneksi basis data aplikasi web.
  - _Rationale EN_: Violates least privilege and worsens blast radius if compromised.
  - _Rationale ID_: Melanggar least privilege dan memperparah dampak bila terjadi kebocoran.
- [KEY] `opt_2`: **EN:** Use parameterized queries (prepared statements) to structurally separate SQL syntax from user data. | **ID:** Parameterized queries (prepared statements) pemisah perintah dan data.
  - _Rationale EN_: Correct: Prepared statements structurally prevent user input from altering SQL command parsing.
  - _Rationale ID_: Benar: Prepared statements memisahkan data dari struktur perintah SQL secara mendasar.
- [   ] `opt_3`: **EN:** Checking for the word "DROP" in client-side JavaScript validation only. | **ID:** Memeriksa kata "DROP" hanya pada validasi JavaScript di sisi klien.
  - _Rationale EN_: Client-side checks are trivially bypassed with curl/Burp, and blocklists miss countless SQLi payloads.
  - _Rationale ID_: Validasi sisi klien mudah dilewati dan daftar blokir kata kunci tidak efektif.

- **Explanation (EN)**: Per OWASP SQL Injection Prevention guidance, parameterized queries (prepared statements) are the primary structural defense, reinforced by least-privilege DB accounts.
- **Explanation (ID)**: Menurut panduan OWASP, parameterized queries (prepared statements) adalah pertahanan struktural utama terhadap SQL Injection, didukung hak akses DB minimal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0047 — Software Dev Sec | L1 (Understand / conceptual)

- **EN Stem**: During an architecture threat-modeling workshop using STRIDE, an architect flags that an unauthenticated microservice trusts unsigned JSON payloads in transit and lacks immutable audit logs of state changes. Which two STRIDE categories are directly implicated?
- **ID Stem**: Dalam lokakarya pemodelan ancaman menggunakan STRIDE, seorang arsitek menyoroti bahwa layanan mikro yang tidak terautentikasi memercayai payload JSON tanpa tanda tangan serta tidak memiliki log audit perubahan status yang tetap. Dua kategori STRIDE mana yang langsung terkait?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Domain 8 — Threat Modeling in SDLC | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Denial of Service and Physical Theft. | **ID:** Denial of Service dan Pencurian Fisik.
  - _Rationale EN_: Physical theft is not a STRIDE letter, and DoS is not the described defect.
  - _Rationale ID_: Pencurian fisik bukan elemen STRIDE dan bukan cacat yang dijelaskan.
- [   ] `opt_1`: **EN:** Information Disclosure and Degaussing. | **ID:** Information Disclosure dan Degaussing.
  - _Rationale EN_: Degaussing is media sanitization, not a STRIDE threat.
  - _Rationale ID_: Degaussing adalah pemusnahan media, bukan ancaman STRIDE.
- [   ] `opt_2`: **EN:** Spoofing and Cross-Site Scripting exclusively. | **ID:** Spoofing dan Cross-Site Scripting semata.
  - _Rationale EN_: XSS is a web vulnerability class rather than the STRIDE taxonomy pairing here.
  - _Rationale ID_: XSS adalah jenis kerentanan web, bukan pasangan kategori STRIDE pada kasus ini.
- [KEY] `opt_3`: **EN:** Tampering and Repudiation. | **ID:** Tampering dan Repudiation.
  - _Rationale EN_: Correct: Unsigned data enables Tampering; missing audit logs enable Repudiation.
  - _Rationale ID_: Benar: Data tanpa integritas berisiko Tampering, dan ketiadaan log audit berisiko Repudiation.

- **Explanation (EN)**: STRIDE maps six threat categories to security properties: Spoofing (Authentication), Tampering (Integrity), Repudiation (Non-repudiation), Information Disclosure (Confidentiality), Denial of Service (Availability), Elevation of Privilege (Authorization).
- **Explanation (ID)**: STRIDE memetakan enam ancaman terhadap properti keamanan: Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, dan Elevation of Privilege.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0048 — Software Dev Sec | L2 (Apply / situational_judgment)

- **EN Stem**: A developer accidentally pushes a production cloud API secret into a Git repository branch and then deletes the line in a follow-up commit. What two actions MUST occur?
- **ID Stem**: Seorang pengembang tidak sengaja mengirim kunci rahasia API cloud produksi ke cabang repositori Git lalu menghapus baris tersebut pada commit berikutnya. Dua tindakan apa yang WAJIB dilakukan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SSDF-218` — NIST SP 800-218: Secure Software Development Framework (SSDF) v1.1 (Section: Domain 8 — Secure DevSecOps Pipelines | Clause: Domain 8 — Secure DevSecOps Pipelines)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Rotate the exposed API key immediately and enforce CI secret scanning. | **ID:** Segera rotasi kunci API terekspos dan terapkan pemindaian rahasia CI.
  - _Rationale EN_: Correct: Simply deleting a line in a new commit leaves the key readable in Git history; rotation + automated secret prevention are mandatory.
  - _Rationale ID_: Benar: Menghapus baris pada commit baru tidak menghapus kunci dari riwayat Git; rotasi segera dan pencegahan otomatis wajib dilakukan.
- [   ] `opt_1`: **EN:** Assume the subsequent deletion commit erased the secret permanently and keep the original API key active. | **ID:** Menganggap commit penghapusan berikutnya sudah melenyapkan rahasia secara permanen dan membiarkan kunci API awal tetap aktif.
  - _Rationale EN_: Git history preserves every prior commit permanently unless rewritten, and clones/caches may already hold it.
  - _Rationale ID_: Riwayat Git menyimpan commit sebelumnya sehingga kunci tetap dapat dibaca.
- [   ] `opt_2`: **EN:** Base64-encode the API key inside the Git repository so secret scanners skip it. | **ID:** Melakukan encoding Base64 pada kunci API di repositori Git agar lolos dari pemindai.
  - _Rationale EN_: Obfuscation does not protect committed secrets.
  - _Rationale ID_: Obfuscasi Base64 tidak melindungi rahasia di repositori.
- [   ] `opt_3`: **EN:** Disable Git version history across the engineering team. | **ID:** Menonaktifkan riwayat versi Git di seluruh tim rekayasa.
  - _Rationale EN_: Disabling version control destroys software engineering integrity.
  - _Rationale ID_: Mematikan kontrol versi merusak tata kelola rekayasa perangkat lunak.

- **Explanation (EN)**: Once a secret enters Git history, consider it compromised: immediately revoke and rotate it, purge history if required, and prevent future leaks with pre-commit hooks, CI secret scanning, and runtime Vault/KMS injection.
- **Explanation (ID)**: Begitu kredensial masuk ke riwayat Git, anggap sudah bocor: segera cabut/rotasi kunci dan terapkan pemindaian rahasia otomatis serta Vault.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0049 — Software Dev Sec | L3 (Analyze / situational_judgment)

- **EN Stem**: A security test shows that any logged-in user can view another customer’s confidential tax receipt simply by changing the URL ID in `GET /api/receipts/4821` to `GET /api/receipts/4822`. Which flaw is this and how is it fixed?
- **ID Stem**: Pengujian keamanan menunjukkan pengguna yang sudah login dapat melihat bukti pajak rahasia pelanggan lain hanya dengan mengganti ID di URL `GET /api/receipts/4821` menjadi `GET /api/receipts/4822`. Celah apakah ini dan bagaimana perbaikannya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Domain 8 — API Authorization Controls | Clause: Domain 8 — API Authorization Controls)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Weak Password Policy—resolved by adding special characters to user passwords. | **ID:** Kebijakan Kata Sandi Lemah—diselesaikan dengan menambah simbol pada kata sandi pengguna.
  - _Rationale EN_: Password complexity does not prevent authenticated horizontal privilege abuse.
  - _Rationale ID_: Kompleksitas sandi tidak mencegah penyalahgunaan hak akses horizontal.
- [KEY] `opt_1`: **EN:** Broken Object Level Authorization (BOLA); enforce server-side ownership checks. | **ID:** Broken Object Level Authorization (BOLA); terapkan cek kepemilikan di server.
  - _Rationale EN_: Correct: Authentication ("who are you") is insufficient without per-object authorization ("do you own receipt 4822?").
  - _Rationale ID_: Benar: Autentikasi saja tidak cukup tanpa otorisasi kepemilikan objek di sisi server pada setiap permintaan.
- [   ] `opt_2`: **EN:** Cross-Site Request Forgery—resolved by changing GET to POST only without ownership checks. | **ID:** Cross-Site Request Forgery—diselesaikan dengan mengganti GET menjadi POST tanpa cek kepemilikan.
  - _Rationale EN_: Changing HTTP verb does not enforce object authorization.
  - _Rationale ID_: Mengganti metode HTTP tidak memvalidasi kepemilikan data.
- [   ] `opt_3`: **EN:** Buffer Overflow—resolved by switching from JSON to XML payloads. | **ID:** Buffer Overflow—diselesaikan dengan beralih dari payload JSON ke XML.
  - _Rationale EN_: Unrelated to object authorization.
  - _Rationale ID_: Tidak terkait otorisasi objek API.

- **Explanation (EN)**: OWASP API Security Top 10 ranks Broken Object Level Authorization (BOLA/IDOR) #1. Every API endpoint accepting a resource ID must enforce server-side tenant/owner authorization.
- **Explanation (ID)**: BOLA/IDOR adalah risiko #1 pada OWASP API Top 10. Setiap endpoint yang menerima ID objek wajib memverifikasi hak kepemilikan di sisi server.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CISSP-0050 — Software Dev Sec | L2 (Apply / situational_judgment)

- **EN Stem**: To debug reporting glitches faster, developers regularly restore full unmasked backups of the production customer PII database onto local staging VMs and development laptops. What defensive rule should Security enforce?
- **ID Stem**: Agar cepat menelusuri bug pelaporan, pengembang rutin memulihkan salinan penuh basis data PII pelanggan produksi tanpa penyamaran ke VM staging dan laptop pengembangan. Aturan defensif mana yang harus ditegakkan Keamanan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Domain 8 — Separation of Environments & Test Data | Clause: Domain 8 — Separation of Environments & Test Data)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable production database backups altogether so developers cannot copy them. | **ID:** Menonaktifkan seluruh pencadangan basis data produksi agar pengembang tidak bisa menyalinnya.
  - _Rationale EN_: Disabling backups destroys business continuity and disaster recovery.
  - _Rationale ID_: Mematikan backup menghancurkan kesiapan pemulihan bencana.
- [   ] `opt_1`: **EN:** Share production root database credentials with QA interns so staging stays identical. | **ID:** Membagikan kredensial root basis data produksi ke peserta magang QA agar staging identik.
  - _Rationale EN_: Breaks environment separation and least privilege.
  - _Rationale ID_: Melanggar pemisahan lingkungan dan prinsip hak minimal.
- [KEY] `opt_2`: **EN:** Ban raw production PII in dev/test and use synthetic or masked datasets. | **ID:** Larang PII produksi mentah di dev/test dan gunakan data sintetis/samaran.
  - _Rationale EN_: Correct: Non-production environments carry weaker controls and broader access, making raw PII copies a major leak vector.
  - _Rationale ID_: Benar: Lingkungan dev/staging memiliki kontrol lebih longgar sehingga penyalinan PII mentah berisiko bocor tinggi.
- [   ] `opt_3`: **EN:** Permit raw production PII on developer laptops provided screensavers lock after 30 minutes. | **ID:** Mengizinkan PII produksi mentah di laptop pengembang asalkan screensaver terkunci setelah 30 menit.
  - _Rationale EN_: Screensaver timers do not prevent malware, backup leaks, or unauthorized PII access.
  - _Rationale ID_: Kunci layar tidak mencegah kebocoran data sensitif pada lingkungan pengembangan.

- **Explanation (EN)**: Non-production environments (Dev/Test/Staging) typically lack production monitoring and access strictness; synthetic or irreversibly anonymized datasets preserve testing fidelity without exposing real customer PII.
- **Explanation (ID)**: Lingkungan non-produksi harus menggunakan data sintetis atau data yang dianonimkan secara permanen agar PII pelanggan nyata tidak bocor.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

