# SME Offline Review Sheet — COMPTIA-SEC-PLUS (v1.1.0)

- **Generated**: `2026-12-23T23:56:30.528Z`
- **Package Version**: `v1.1.0`
- **Package SHA-256**: `2dd34fd1da1e948d0e3ee44d44b3615748b074b5d39e37cc117564661c19e9c3`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## COMPTIA-SEC-PLUS-0001 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: A regional pharmacy network disputes an electronic opioid prescription order, claiming a physician never authorized it. Which security mechanism specifically establishes non-repudiation for the signed order?
- **ID Stem**: Sebuah jaringan apotek regional menyengketakan pesanan resep opioid elektronik dengan klaim dokter tidak pernah menyetujuinya. Mekanisme keamanan mana yang secara spesifik menegakkan non-repudiation atas pesanan tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: GV.RM & PR.DS — Data Security and Cryptographic Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Appending a SHA-256 checksum inside the TLS transport header before database archival. | **ID:** Menambahkan checksum SHA-256 di dalam header transpor TLS sebelum pengarsipan basis data.
  - _Rationale EN_: A plain hash checks integrity against accidental corruption but does not prove who generated the record.
  - _Rationale ID_: Hash biasa memeriksa keutuhan dari kerusakan acak namun tidak membuktikan siapa pembuat dokumen.
- [   ] `opt_1`: **EN:** Enforcing disk-level Transparent Data Encryption across the pharmacy archive cluster. | **ID:** Menerapkan Transparent Data Encryption tingkat disk pada kluster arsip apotek.
  - _Rationale EN_: Storage encryption protects data at rest from physical theft without tying records to an individual signer.
  - _Rationale ID_: Enkripsi penyimpanan melindungi data diam dari pencurian fisik tanpa mengikat catatan ke penandatangan.
- [KEY] `opt_2`: **EN:** Signing the prescription digest with the physician private key plus an immutable log. | **ID:** Menandatangani hash resep memakai kunci privat dokter disertai log audit tahan-ubah.
  - _Rationale EN_: Correct: Digital signatures backed by a private key and tamper-evident audit trail prevent the signer from credibly denying authorship.
  - _Rationale ID_: Benar: Tanda tangan digital berbasis kunci privat dan log audit tahan-ubah mencegah penandatangan menyangkal keaslian transaksi.
- [   ] `opt_3`: **EN:** Encrypting the payload using a shared AES-256 symmetric session key distributed to both clinics. | **ID:** Mengenkripsi muatan data memakai kunci sesi simetris AES-256 bersama yang dibagikan kepada kedua klinik.
  - _Rationale EN_: Symmetric encryption provides confidentiality, but any party holding the shared key could forge the record.
  - _Rationale ID_: Enkripsi simetris menjaga kerahasiaan, tetapi siapa pun pemegang kunci bersama dapat membuat catatan tersebut.

- **Explanation (EN)**: Non-repudiation guarantees that a party cannot deny signing or sending a transaction. Only asymmetric digital signatures (plus PKI identity binding and tamper-evident logging) bind origin to a sole private key holder.
- **Explanation (ID)**: Non-repudiation memastikan pengirim tidak dapat menyangkal otorisasi transaksi. Tanda tangan digital asimetris yang terikat PKI serta log audit memastikan keterlacakan ke pemegang kunci privat tunggal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0002 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: After deploying WAF rules and MFA, an e-commerce retailer still faces potential $8M regulatory fines from catastrophic payment breach scenarios. Management buys a dedicated cyber liability policy and outsources card tokenization to a PCI-DSS Level 1 processor. Which risk treatment strategy is primarily demonstrated?
- **ID Stem**: Setelah memasang WAF dan MFA, peritel niaga elektronik masih menghadapi potensi denda regulasi $8 juta dari skenario kebocoran pembayaran. Manajemen membeli polis asuransi siber khusus dan mengalihkan tokenisasi kartu ke pemroses PCI-DSS Level 1. Strategi penanganan risiko mana yang terutama diterapkan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.RM-03 — Risk Management Response and Treatment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Risk avoidance by shutting down online checkout operations entirely. | **ID:** Penghindaran risiko dengan menghentikan seluruh operasi pembayaran daring.
  - _Rationale EN_: Avoidance eliminates the risky activity altogether; the retailer continues processing online payments via a partner.
  - _Rationale ID_: Penghindaran menghentikan aktivitas berisiko sepenuhnya; peritel tetap menjalankan pembayaran daring lewat mitra.
- [   ] `opt_1`: **EN:** Risk acceptance with zero financial offset or external contract. | **ID:** Penerimaan risiko tanpa kompensasi finansial maupun kontrak eksternal.
  - _Rationale EN_: Risk acceptance retains the loss internally without transferring exposure through insurance or vendor contracts.
  - _Rationale ID_: Penerimaan risiko menanggung sendiri potensi kerugian tanpa asuransi maupun pengalihan kontrak.
- [   ] `opt_2`: **EN:** Technical risk mitigation focused solely on lowering exploit likelihood. | **ID:** Mitigasi risiko teknis yang berfokus semata menurunkan peluang eksploitasi.
  - _Rationale EN_: WAF and MFA were earlier mitigations; buying insurance and outsourcing card vaulting specifically address residual impact via transfer.
  - _Rationale ID_: WAF dan MFA adalah mitigasi awal; pembelian polis dan alih daya vault kartu merupakan pemindahan dampak sisa.
- [KEY] `opt_3`: **EN:** Risk transference of residual financial and processing liability. | **ID:** Transfer risiko atas sisa liabilitas finansial dan pemrosesan.
  - _Rationale EN_: Correct: Cyber insurance and contractual outsourcing to a specialized processor shift financial and operational liability to third parties.
  - _Rationale ID_: Benar: Asuransi siber dan alih daya kontraktual ke pemroses terspesialisasi memindahkan beban liabilitas ke pihak ketiga.

- **Explanation (EN)**: Risk transference shifts the financial burden or execution liability of residual risk to an insurer or qualified third-party processor through contractual agreements.
- **Explanation (ID)**: Transfer risiko memindahkan beban finansial atau tanggung jawab eksekusi atas risiko sisa kepada perusahaan asuransi atau pihak ketiga yang kompeten melalui kontrak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0003 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: An audit reveals an old warehouse scanner bridge still exposes unencrypted Telnet on the corporate VLAN and vendor firmware patches ended five years ago. Because an updated barcode API already replaces its function, the security lead powers off and removes the bridge permanently. How is this action categorized?
- **ID Stem**: Audit menemukan jembatan pemindai gudang lama masih membuka Telnet tanpa enkripsi di VLAN korporat dan pembaruan firmware vendor berhenti lima tahun lalu. Karena API kode batang baru sudah menggantikan fungsinya, pimpinan keamanan mematikan dan mencabut jembatan itu secara permanen. Bagaimana tindakan ini dikategorikan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: ID.RA-06 — Risk Responses Prioritized and Executed | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Risk avoidance by retiring the unpatchable bridge completely. | **ID:** Penghindaran risiko dengan memensiunkan jembatan usang sepenuhnya.
  - _Rationale EN_: Correct: Permanently decommissioning the vulnerable asset removes the exposure entirely rather than managing it.
  - _Rationale ID_: Benar: Menonaktifkan aset rentan secara permanen menghilangkan paparan risiko secara menyeluruh.
- [   ] `opt_1`: **EN:** Risk mitigation via network ACL filtering on TCP port 23 across branch routers. | **ID:** Mitigasi risiko melalui penyaringan ACL jaringan pada port TCP 23 di router cabang.
  - _Rationale EN_: ACL filtering leaves the Telnet daemon running as a reduced risk; here the service was retired outright.
  - _Rationale ID_: Penyaringan ACL masih menyisakan layanan Telnet aktif; pada kasus ini perangkat dimatikan total.
- [   ] `opt_2`: **EN:** Compensating control implementation for end-of-life hardware. | **ID:** Penerapan kontrol kompensasi untuk perangkat keras akhir masa pakai.
  - _Rationale EN_: Compensating controls offset an unpatchable system that must remain operational, whereas this unit was retired.
  - _Rationale ID_: Kontrol kompensasi digunakan bila sistem usang tetap harus beroperasi, bukan ketika sistem sudah dihapus.
- [   ] `opt_3`: **EN:** Residual risk acceptance signed off by warehouse operations. | **ID:** Penerimaan risiko sisa yang ditandatangani oleh operasional gudang.
  - _Rationale EN_: Acceptance leaves the vulnerability active within tolerance instead of eliminating the component.
  - _Rationale ID_: Penerimaan membiarkan kerentanan tetap ada dalam batas toleransi, bukan menghapus komponen.

- **Explanation (EN)**: Risk avoidance stops the activity or retires the vulnerable asset completely so the associated threat can no longer materialize.
- **Explanation (ID)**: Penghindaran risiko menghentikan aktivitas atau memensiunkan aset rentan sepenuhnya sehingga ancaman terkait tidak lagi dapat terjadi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0004 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: An ERP database server carries an Asset Value (AV) of $320,000. A credential-stuffing breach has an Exposure Factor (EF) of 40% and an Annualized Rate of Occurrence (ARO) of 0.50. Deploying a hardware-backed SSO gateway costs $45,000 annually and lowers ARO to 0.10 while EF remains 40%. What is the net annual financial benefit of deploying the gateway?
- **ID Stem**: Server basis data ERP memiliki Asset Value (AV) $320.000. Insiden credential stuffing memiliki Exposure Factor (EF) 40% dan Annualized Rate of Occurrence (ARO) 0,50. Pemasangan gateway SSO berbasis perangkat keras berbiaya $45.000 per tahun dan menurunkan ARO menjadi 0,10 dengan EF tetap 40%. Berapa manfaat finansial bersih tahunan dari pemasangan gateway tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: ID.RA-05 — Threat, Vulnerability, Likelihood and Impact Economics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** -$32,200 annual net loss | **ID:** Rugi bersih tahunan -$32.200
  - _Rationale EN_: Confuses single-incident SLE or miscalculates ALE(after) as $51,200 instead of $12,800.
  - _Rationale ID_: Salah menghitung ALE akhir atau mencampuradukkan SLE dengan biaya tahunan.
- [KEY] `opt_1`: **EN:** $6,200 net annual savings | **ID:** Penghematan bersih tahunan $6.200
  - _Rationale EN_: Correct: SLE = $128,000; ALE(before) = $64,000; ALE(after) = $12,800; Net Benefit = $64,000 - $12,800 - $45,000 = $6,200.
  - _Rationale ID_: Benar: SLE = $128.000; ALE awal = $64.000; ALE akhir = $12.800; Manfaat bersih = $64.000 - $12.800 - $45.000 = $6.200.
- [   ] `opt_2`: **EN:** $51,200 net annual savings | **ID:** Penghematan bersih tahunan $51.200
  - _Rationale EN_: $51,200 is the gross ALE reduction ($64,000 - $12,800) before subtracting the $45,000 annual gateway cost.
  - _Rationale ID_: $51.200 adalah penurunan ALE kotor sebelum dikurangi biaya tahunan gateway sebesar $45.000.
- [   ] `opt_3`: **EN:** $19,000 net annual savings | **ID:** Penghematan bersih tahunan $19.000
  - _Rationale EN_: Subtracts the $45,000 control cost directly from ALE(before) = $64,000 while ignoring remaining ALE(after) = $12,800.
  - _Rationale ID_: Mengurangi biaya kontrol $45.000 langsung dari ALE awal $64.000 tanpa menghitung sisa ALE akhir $12.800.

- **Explanation (EN)**: SLE = $320,000 × 0.40 = $128,000. Prior ALE = $128,000 × 0.50 = $64,000. Post-control ALE = $128,000 × 0.10 = $12,800. Net annual benefit = $64,000 − $12,800 − $45,000 = $6,200.
- **Explanation (ID)**: SLE = $320.000 × 0,40 = $128.000. ALE awal = $128.000 × 0,50 = $64.000. ALE setelah kontrol = $128.000 × 0,10 = $12.800. Manfaat bersih = $64.000 − $12.800 − $45.000 = $6.200.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0005 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: A logistics billing database requires RTO <= 60 minutes, RPO <= 15 minutes, and MTTR <= 45 minutes. A storage controller fails at 14:20, service resumes at 15:02, and the latest intact replication checkpoint was committed at 13:58. Which continuity objective was violated and by what margin?
- **ID Stem**: Basis data penagihan logistik mensyaratkan RTO <= 60 menit, RPO <= 15 menit, dan MTTR <= 45 menit. Pengendali penyimpanan gagal pada 14:20, layanan pulih pada 15:02, dan titik replikasi utuh terakhir tercatat pada 13:58. Sasaran kontinuitas mana yang dilanggar dan berapa selisihnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: RC.RP-02 & ID.RA — Recovery Point and Time Objectives | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** MTTR failed by 19 minutes due to total elapsed time from 13:58 to 15:02. | **ID:** MTTR gagal sebesar 19 menit akibat total waktu dari 13:58 hingga 15:02.
  - _Rationale EN_: MTTR measures repair time from failure at 14:20 to recovery at 15:02 (42 min <= 45 min), not from the 13:58 backup.
  - _Rationale ID_: MTTR dihitung sejak kegagalan pukul 14:20 hingga pulih 15:02 (42 menit <= 45 menit), bukan sejak cadangan 13:58.
- [   ] `opt_1`: **EN:** All three continuity metrics passed because downtime stayed under one hour. | **ID:** Ketiga metrik kontinuitas terpenuhi karena waktu henti di bawah satu jam.
  - _Rationale EN_: Passing downtime targets does not excuse losing 22 minutes of un-replicated transactions past the 15-minute RPO.
  - _Rationale ID_: Memenuhi batas waktu henti tidak menggugurkan pelanggaran kehilangan data 22 menit yang melampaui RPO 15 menit.
- [KEY] `opt_2`: **EN:** RPO failed by 7 minutes because 22 minutes of transactions were lost. | **ID:** RPO gagal sebesar 7 menit karena 22 menit data transaksi hilang.
  - _Rationale EN_: Correct: Outage duration (14:20 to 15:02 = 42 min) satisfies RTO 60 min and MTTR 45 min, but data loss (13:58 to 14:20 = 22 min) exceeds RPO 15 min by 7 minutes.
  - _Rationale ID_: Benar: Durasi henti 42 menit memenuhi RTO 60 menit dan MTTR 45 menit, namun kehilangan data 22 menit melampaui RPO 15 menit sebesar 7 menit.
- [   ] `opt_3`: **EN:** RTO failed by 4 minutes while RPO remained within the 15-minute ceiling. | **ID:** RTO gagal sebesar 4 menit sementara RPO tetap berada di bawah batas 15 menit.
  - _Rationale EN_: Restoration took 42 minutes (14:20 to 15:02), which is 18 minutes faster than the 60-minute RTO target.
  - _Rationale ID_: Pemulihan memakan waktu 42 menit, yakni 18 menit lebih cepat daripada target RTO 60 menit.

- **Explanation (EN)**: Actual outage/repair duration = 15:02 − 14:20 = 42 minutes (meets RTO 60 min and MTTR 45 min). Actual data loss window = 14:20 − 13:58 = 22 minutes, breaching the 15-minute RPO by 7 minutes.
- **Explanation (ID)**: Durasi henti/perbaikan = 15:02 − 14:20 = 42 menit (memenuhi RTO 60 menit dan MTTR 45 menit). Jendela kehilangan data = 14:20 − 13:58 = 22 menit, melampaui RPO 15 menit sebanyak 7 menit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0006 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: Telemetry across a firewall HA pair records a Mean Time Between Failures (MTBF) of 796 hours and a Mean Time To Repair (MTTR) of 4 hours. What is the observed operational availability of the service?
- **ID Stem**: Telemetri pada pasangan firewall HA mencatat Mean Time Between Failures (MTBF) sebesar 796 jam dan Mean Time To Repair (MTTR) sebesar 4 jam. Berapa tingkat ketersediaan operasional layanan tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.IR — Technology Infrastructure Resilience Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 99.00% availability | **ID:** Ketersediaan 99,00%
  - _Rationale EN_: Doubles the 4-hour MTTR penalty or uses an 800-hour denominator with 8 hours downtime.
  - _Rationale ID_: Menggandakan penalti MTTR 4 jam atau mengasumsikan 8 jam henti pada siklus 800 jam.
- [   ] `opt_1`: **EN:** 99.75% availability | **ID:** Ketersediaan 99,75%
  - _Rationale EN_: Halves the MTTR to 2 hours when dividing against the 800-hour cycle.
  - _Rationale ID_: Membagi dua nilai MTTR menjadi 2 jam saat membandingkan dengan total siklus 800 jam.
- [   ] `opt_2`: **EN:** 99.49% using 4 / 796 subtraction | **ID:** 99,49% menggunakan pengurangan 4 / 796
  - _Rationale EN_: Computes 1 − (4 / 796) = 99.497%, omitting MTTR from the total operational cycle denominator.
  - _Rationale ID_: Menghitung 1 − (4 / 796) dengan mengabaikan MTTR dari penyebut total waktu siklus.
- [KEY] `opt_3`: **EN:** 99.50% availability | **ID:** Ketersediaan 99,50%
  - _Rationale EN_: Correct: Availability = 796 / (796 + 4) = 796 / 800 = 0.995 = 99.50%.
  - _Rationale ID_: Benar: Ketersediaan = 796 / (796 + 4) = 796 / 800 = 0,995 = 99,50%.

- **Explanation (EN)**: System Availability = MTBF / (MTBF + MTTR) = 796 / (796 + 4) = 796 / 800 = 99.50%.
- **Explanation (ID)**: Ketersediaan Sistem = MTBF / (MTBF + MTTR) = 796 / (796 + 4) = 796 / 800 = 99,50%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0007 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: Before migrating employee payroll records to a SaaS vendor, the compliance lead asks for independent attestation proving access controls and encryption operated consistently across the past 12 months rather than on a single audit day. Which report meets this requirement?
- **ID Stem**: Sebelum memindahkan data penggajian karyawan ke vendor SaaS, pimpinan kepatuhan meminta atestasi independen yang membuktikan kontrol akses dan enkripsi berjalan konsisten sepanjang 12 bulan terakhir, bukan hanya satu hari audit. Laporan mana yang memenuhi syarat ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.SC-07 — Supplier Risk Monitoring and Independent Assessment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** A clean SOC 2 Type II report covering Trust Services Criteria over the 12-month period. | **ID:** Laporan SOC 2 Type II bersih yang mencakup Trust Services Criteria selama periode 12 bulan.
  - _Rationale EN_: Correct: SOC 2 Type II evaluates both control design and operating effectiveness across a defined audit window.
  - _Rationale ID_: Benar: SOC 2 Type II menguji desain kontrol sekaligus efektivitas operasional sepanjang rentang waktu audit.
- [   ] `opt_1`: **EN:** A SOC 2 Type I report confirming control suitability as of the quarter-end date. | **ID:** Laporan SOC 2 Type I yang mengonfirmasi kesesuaian desain kontrol pada tanggal akhir kuartal.
  - _Rationale EN_: SOC 2 Type I attests only to control design at a specific point in time, not continuous operation.
  - _Rationale ID_: SOC 2 Type I hanya menilai rancangan kontrol pada satu titik tanggal, bukan konsistensi operasi.
- [   ] `opt_2`: **EN:** A vendor-signed self-assessment questionnaire paired with a standard mutual NDA. | **ID:** Kuesioner penilaian mandiri yang ditandatangani vendor beserta NDA timbal balik standar.
  - _Rationale EN_: Self-attestations lack independent CPA verification, and an NDA governs confidentiality rather than control testing.
  - _Rationale ID_: Penilaian mandiri tidak memiliki verifikasi auditor independen, sementara NDA hanya mengatur kerahasiaan informasi.
- [   ] `opt_3`: **EN:** An uptime SLA commitment promising 99.95% monthly portal availability credits. | **ID:** Komitmen SLA ketersediaan bulanan sebesar 99,95% beserta klausul kompensasi.
  - _Rationale EN_: An SLA sets commercial uptime remedies and does not independently verify security control execution.
  - _Rationale ID_: SLA hanya mengatur target ketersediaan dan kompensasi komersial tanpa memverifikasi kontrol keamanan.

- **Explanation (EN)**: SOC 2 Type II reports examine both the suitability of control design and actual operating effectiveness over an extended period (typically 6–12 months), whereas Type I inspects design at a single point in time.
- **Explanation (ID)**: Laporan SOC 2 Type II menguji rancangan kontrol maupun efektivitas operasionalnya selama rentang waktu tertentu (umumnya 6–12 bulan), berbeda dari Type I yang hanya meninjau satu titik waktu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0008 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: Two partner healthcare clearinghouses are establishing a dedicated site-to-site VPN tunnel to exchange claims batches. Which document specifically defines the technical encryption parameters, firewall rules, and security contact duties for that shared link?
- **ID Stem**: Dua lembaga kliring kesehatan mitra membangun terowongan VPN site-to-site khusus untuk bertukar berkas klaim. Dokumen mana yang secara khusus menetapkan parameter enkripsi teknis, aturan firewall, dan tanggung jawab kontak keamanan pada jalur bersama tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.SC-05 — Third-Party Interconnection Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Service Level Agreement (SLA) specifying helpdesk ticket response windows only. | **ID:** Service Level Agreement (SLA) yang hanya memuat batas waktu respons tiket bantuan.
  - _Rationale EN_: An SLA sets availability and response performance metrics without detailing cryptographic tunnel controls.
  - _Rationale ID_: SLA hanya mengatur metrik waktu respons dan ketersediaan tanpa merinci kontrol kriptografi jaringan.
- [KEY] `opt_1`: **EN:** Interconnection Security Agreement (ISA) paired with an overarching MOU. | **ID:** Interconnection Security Agreement (ISA) yang dipadukan dengan MOU payung.
  - _Rationale EN_: Correct: An ISA documents the exact technical security architecture, ports, encryption, and operational duties of interconnected systems.
  - _Rationale ID_: Benar: ISA merinci arsitektur keamanan teknis, port, enkripsi, dan kewajiban operasional antarsistem yang terhubung.
- [   ] `opt_2`: **EN:** Non-Disclosure Agreement (NDA) restricting marketing use of patient statistics. | **ID:** Non-Disclosure Agreement (NDA) yang membatasi penggunaan komersial statistik pasien.
  - _Rationale EN_: An NDA restricts unauthorized disclosure of confidential data but does not govern technical VPN or firewall settings.
  - _Rationale ID_: NDA membatasi pengungkapan informasi rahasia tetapi tidak mengatur konfigurasi teknis VPN maupun firewall.
- [   ] `opt_3`: **EN:** Statement of Work (SOW) listing consulting milestones and hourly billing rates. | **ID:** Statement of Work (SOW) yang merinci tonggak pekerjaan konsultasi dan tarif jam.
  - _Rationale EN_: A SOW covers project deliverables and payment schedules rather than ongoing link-level technical security baselines.
  - _Rationale ID_: SOW berfokus pada jadwal serah terima proyek dan biaya jasa, bukan standar teknis pengamanan koneksi.

- **Explanation (EN)**: Per NIST SP 800-47, an Interconnection Security Agreement (ISA) defines technical security controls, data flow boundaries, and incident notification responsibilities between interconnected organizations, complemented by a business-level MOU.
- **Explanation (ID)**: Berdasarkan NIST SP 800-47, ISA menetapkan kontrol keamanan teknis, batasan aliran data, dan prosedur notifikasi insiden untuk koneksi antarorganisasi, mendampingi MOU di tingkat manajemen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0009 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: Click-rate metrics from quarterly phishing drills dropped slightly, yet finance clerks still hesitate to flag suspicious invoices for fear of HR reprimands, delaying SOC visibility by hours. How should the security awareness lead redesign the program?
- **ID Stem**: Angka klik simulasi phishing triwulanan turun tipis, namun staf keuangan masih ragu melaporkan faktur mencurigakan karena takut teguran HR, sehingga visibilitas SOC tertunda berjam-jam. Bagaimana pemimpin edukasi keamanan sebaiknya merancang ulang program ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: CIS Control 14 — Security Awareness and Skills Training | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace interactive role-based drills with an annual 80-page PDF policy sign-off. | **ID:** Ganti simulasi interaktif berbasis peran dengan tanda tangan dokumen kebijakan PDF 80 halaman tahunan.
  - _Rationale EN_: Passive annual reading fails to build behavioral recognition of real-time social engineering lures.
  - _Rationale ID_: Membaca dokumen kebijakan setahun sekali tidak melatih kewaspadaan praktis terhadap rekayasa sosial harian.
- [   ] `opt_1`: **EN:** Stop phishing simulations completely and rely solely on endpoint antivirus signatures. | **ID:** Hentikan simulasi phishing sepenuhnya dan andalkan hanya tanda tangan antivirus endpoint.
  - _Rationale EN_: Antivirus signatures do not stop credential-harvesting links where no malicious binary touches disk.
  - _Rationale ID_: Antivirus berbasis signature tidak menahan tautan pencurian kredensial yang tidak menjatuhkan berkas berbahaya ke disk.
- [KEY] `opt_2`: **EN:** Add one-click reporting, reward early flags, and add DMARC and FIDO2. | **ID:** Tambahkan lapor satu-klik, apresiasi laporan dini, serta DMARC dan FIDO2.
  - _Rationale EN_: Correct: Reducing reporting friction, removing punitive fear, and adding technical phishing-resistant controls raise detection speed and resilience.
  - _Rationale ID_: Benar: Mempermudah pelaporan tanpa hukuman serta memadukan kontrol teknis DMARC dan FIDO2 mempercepat deteksi dan ketahanan.
- [   ] `opt_3`: **EN:** Double the punitive suspension penalties for any employee clicking a simulated phishing lure. | **ID:** Gandakan sanksi skorsing kepegawaian bagi karyawan yang mengeklik tautan simulasi phishing.
  - _Rationale EN_: Harsher punishment discourages prompt reporting of real phishing incidents, worsening SOC blind spots.
  - _Rationale ID_: Hukuman yang lebih keras justru membuat karyawan menyembunyikan klik yang telanjur terjadi dan menunda pelaporan ke SOC.

- **Explanation (EN)**: Mature security awareness programs measure mean time to report alongside click rates, encourage non-punitive reporting via integrated mail buttons, and layer technical safeguards (DMARC, FIDO2 MFA).
- **Explanation (ID)**: Program kesadaran keamanan yang matang memantau kecepatan pelaporan selain rasio klik, mendorong pelaporan tanpa rasa takut, dan melapisinya dengan proteksi teknis seperti DMARC serta FIDO2.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0010 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: During a healthcare data inventory review, a senior VP decides which patient datasets qualify as Restricted PII and approves who may view them, while a cloud database engineer configures KMS key rotation and nightly encrypted backups. Which role assignment reflects standard data governance?
- **ID Stem**: Dalam tinjauan inventaris data kesehatan, seorang VP menentukan dataset pasien mana yang masuk kategori Restricted PII dan menyetujui hak aksesnya, sementara insinyur basis data cloud mengatur rotasi kunci KMS dan pencadangan terenkripsi harian. Pembagian peran mana yang tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: CIS Control 3 — Data Ownership and Classification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The database engineer acts as Data Owner because they hold root database keys. | **ID:** Insinyur basis data bertindak sebagai Data Owner karena memegang kunci root basis data.
  - _Rationale EN_: Holding administrative credentials makes someone a technical custodian, not the business authority deciding data sensitivity.
  - _Rationale ID_: Memegang akses administratif menjadikan seseorang custodian teknis, bukan pemilik keputusan bisnis atas klasifikasi data.
- [   ] `opt_1`: **EN:** The VP serves as Data Processor while the engineer serves as external Data Controller. | **ID:** VP berperan sebagai Data Processor sementara insinyur menjadi Data Controller eksternal.
  - _Rationale EN_: Controller and Processor are legal entity distinctions under privacy statutes rather than internal owner/custodian duties.
  - _Rationale ID_: Controller dan Processor adalah status entitas hukum privasi, bukan pembagian peran internal pemilik dan pengelola teknis.
- [   ] `opt_2`: **EN:** Both individuals act jointly as Data Custodians under SOC 2 segregation duties. | **ID:** Keduanya bertindak bersama sebagai Data Custodian menurut pemisahan tugas SOC 2.
  - _Rationale EN_: Segregation of duties requires distinct policy ownership from technical administration rather than merging both into custody.
  - _Rationale ID_: Pemisahan tugas justru membedakan otoritas kebijakan dari eksekutor teknis, bukan menggabungkan keduanya sebagai custodian.
- [KEY] `opt_3`: **EN:** The VP acts as Data Owner; the database engineer serves as Data Custodian. | **ID:** VP bertindak sebagai Data Owner; insinyur basis data bertugas sebagai Data Custodian.
  - _Rationale EN_: Correct: Business executives own classification and access authorization; IT engineers serve as custodians executing technical protection.
  - _Rationale ID_: Benar: Pimpinan bisnis menetapkan klasifikasi dan izin akses, sedangkan tim teknis menjadi custodian yang menjalankan pengamanan sistem.

- **Explanation (EN)**: A Data Owner is a senior business accountable party who classifies assets and approves access criteria; a Data Custodian is the technical operator implementing backups, encryption, and permissions.
- **Explanation (ID)**: Data Owner adalah pimpinan bisnis yang menetapkan klasifikasi dan kebijakan akses data, sedangkan Data Custodian adalah pelaksana teknis yang mengelola enkripsi, hak akses sistem, dan pencadangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0011 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: Analytics teams need to count repeat purchases per credit card across a cloud data lake without exposing Primary Account Numbers (PANs) or placing the analytics warehouse inside PCI-DSS scope. Which data protection technique best supports deterministic cohort joins while removing sensitive values?
- **ID Stem**: Tim analitik perlu menghitung pembelian berulang per kartu kredit di data lake cloud tanpa memaparkan Primary Account Number (PAN) maupun memasukkan gudang analitik ke cakupan PCI-DSS. Teknik perlindungan data mana yang paling mendukung penggabungan kohort deterministik sekaligus menyingkirkan nilai sensitif?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.DS-01 — Privacy Engineering and Data Desensitization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Deterministic tokenization backed by an isolated vault. | **ID:** Tokenisasi deterministik dengan brankas terisolasi.
  - _Rationale EN_: Correct: Deterministic tokens preserve referential join consistency without mathematical reversibility or raw PAN exposure in the lake.
  - _Rationale ID_: Benar: Token deterministik mempertahankan konsistensi penggabungan relasional tanpa keterbalikan matematis maupun keberadaan PAN asli di data lake.
- [   ] `opt_1`: **EN:** Full-disk encryption on the analytics cluster storage volumes. | **ID:** Enkripsi seluruh disk pada volume penyimpanan kluster analitik.
  - _Rationale EN_: Disk encryption still leaves plaintext PANs visible to every SQL analyst querying the warehouse and keeps it in PCI scope.
  - _Rationale ID_: Enkripsi disk tetap menampilkan PAN asli kepada analis yang menjalankan kueri SQL dan mempertahankan cakupan PCI.
- [   ] `opt_2`: **EN:** Dynamic UI masking applied exclusively inside BI chart tooltips. | **ID:** Penyamaran UI dinamis yang hanya diterapkan pada tooltip grafik BI.
  - _Rationale EN_: Presentation-layer masking leaves raw sensitive card numbers stored inside underlying data lake tables.
  - _Rationale ID_: Penyamaran di tingkat tampilan masih menyimpan nomor kartu asli di tabel dasar data lake.
- [   ] `opt_3`: **EN:** Unsalted MD5 hashing of the 16-digit PAN directly inside ETL scripts. | **ID:** Hashing MD5 tanpa salt atas 16 digit PAN langsung di skrip ETL.
  - _Rationale EN_: PAN keyspaces are small enough to reverse rapidly via rainbow tables or brute force if unsalted.
  - _Rationale ID_: Ruang kombinasi nomor kartu cukup sempit sehingga hash tanpa salt mudah dibalik menggunakan brute force.

- **Explanation (EN)**: Tokenization swaps sensitive elements like PANs for non-sensitive surrogate tokens stored separately in a hardened vault, reducing compliance scope while supporting relational joins.
- **Explanation (ID)**: Tokenisasi mengganti elemen sensitif seperti PAN dengan token pengganti yang dipetakan di brankas terpisah, sehingga mengurangi cakupan audit kepatuhan sambil menjaga relasi analitik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0012 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: A pharmaceutical bottling line relies on a proprietary Windows Embedded controller whose vendor no longer issues security patches and whose FDA validation forbids modifying the OS binary. How should the security architect treat this constraint?
- **ID Stem**: Lini pembotolan farmasi memakai pengendali Windows Embedded milik vendor yang tidak lagi merilis patch keamanan dan validasi FDA melarang modifikasi biner OS. Bagaimana arsitek keamanan menangani batasan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.IR-01 & PR.PS — Compensating Controls for Operational Technology | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mark the controller low-severity in the asset register because it sits behind corporate NAT. | **ID:** Tandai pengendali sebagai berisiko rendah di daftar aset karena berada di balik NAT korporat.
  - _Rationale EN_: NAT does not stop lateral movement from compromised corporate endpoints inside the internal network.
  - _Rationale ID_: NAT tidak menghentikan pergerakan lateral dari endpoint korporat yang terkompromi di dalam jaringan internal.
- [KEY] `opt_1`: **EN:** Isolate the controller in a dedicated OT VLAN with strict protocol-aware firewall rules as compensating controls. | **ID:** Isolasikan pengendali ke VLAN OT khusus dengan aturan firewall sadar-protokol yang ketat sebagai kontrol kompensasi.
  - _Rationale EN_: Correct: Compensating network segmentation and strict allowlisting lower exposure when native patching is infeasible.
  - _Rationale ID_: Benar: Segmentasi jaringan kompensasi dan daftar putih ketat menurunkan risiko saat penambalan asli tidak memungkinkan.
- [   ] `opt_2`: **EN:** Force an unsupported third-party kernel patch during overnight shift maintenance. | **ID:** Paksakan patch kernel pihak ketiga yang tidak didukung saat pemeliharaan giliran malam.
  - _Rationale EN_: Applying unvalidated patches violates FDA equipment validation and risks halting or bricking production controllers.
  - _Rationale ID_: Memasang patch tak teruji melanggar validasi regulasi alat dan berisiko merusak kendali produksi.
- [   ] `opt_3`: **EN:** Deploy an automated cloud EDR kernel driver onto the legacy embedded host. | **ID:** Pasang driver kernel EDR cloud otomatis pada host tertanam lawas tersebut.
  - _Rationale EN_: Modern EDR kernel agents generally do not support unsupported embedded OS releases and modify validated binaries.
  - _Rationale ID_: Agen EDR modern umumnya tidak kompatibel dengan OS tertanam usang dan mengubah biner yang telah divalidasi.

- **Explanation (EN)**: When primary controls like OS patching are blocked by regulatory validation or EOL constraints, compensating controls such as OT microsegmentation, jump hosts, and protocol inspection mitigate exploit paths.
- **Explanation (ID)**: Ketika kontrol utama seperti patching terhalang regulasi atau akhir dukungan, kontrol kompensasi seperti segmentasi OT, bastion terisolasi, dan inspeksi protokol menekan jalur eksploitasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0013 — governance_risk | L5 (Evaluate / complex_case)

- **EN Stem**: At 02:00 UTC, an active zero-day exploit targets the public VPN concentrator. An on-call engineer drafts an emergency ACL mitigation and asks to push it immediately without waiting for Tuesday Change Advisory Board (CAB) review. Which governance workflow preserves both speed and accountability?
- **ID Stem**: Pukul 02:00 UTC, eksploit zero-day aktif menyasar konsentrator VPN publik. Insinyur jaga menyusun mitigasi ACL darurat dan meminta izin langsung menerapkannya tanpa menunggu rapat CAB hari Selasa. Alur tata kelola mana yang menjaga kecepatan sekaligus akuntabilitas?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.PS-01 — Configuration and Change Management Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Defer any ACL changes until the scheduled Tuesday afternoon CAB meeting to avoid exception paperwork. | **ID:** Tunda seluruh perubahan ACL hingga rapat CAB rutin Selasa sore untuk menghindari dokumen pengecualian.
  - _Rationale EN_: Waiting days during active exploitation exposes the perimeter to full network compromise.
  - _Rationale ID_: Menunggu beberapa hari saat eksploitasi aktif membuka jaringan perimeter terhadap pengambilalihan penuh.
- [   ] `opt_1`: **EN:** Disable change management controls permanently on perimeter firewalls so engineers can edit rules ad hoc. | **ID:** Matikan kontrol manajemen perubahan secara permanen pada firewall perimeter agar insinyur leluasa mengubah aturan.
  - _Rationale EN_: Removing change tracking permanently creates unreviewed misconfigurations and compliance failures.
  - _Rationale ID_: Menghapus manajemen perubahan secara permanen memicu kesalahan konfigurasi tanpa tinjauan dan temuan kepatuhan.
- [KEY] `opt_2`: **EN:** Use Emergency CAB dual-person sign-off, deploy, then complete post-change audit review. | **ID:** Gunakan jalur Emergency CAB dua pihak, terapkan, lalu lengkapi tinjauan pasca-perubahan.
  - _Rationale EN_: Correct: Emergency change procedures permit rapid response while preserving peer verification and mandatory retroactive CAB audit.
  - _Rationale ID_: Benar: Prosedur perubahan darurat memungkinkan respons cepat tanpa mengorbankan verifikasi sejawat dan audit retroaktif CAB.
- [   ] `opt_3`: **EN:** Allow the author to self-approve and erase change tickets afterward to keep audit logs concise. | **ID:** Izinkan pembuat perubahan menyetujui sendiri dan menghapus tiket sesudahnya agar log audit ringkas.
  - _Rationale EN_: Self-approval breaks separation of duties and removing change records destroys forensic and compliance traceability.
  - _Rationale ID_: Persetujuan mandiri melanggar pemisahan tugas dan penghapusan catatan merusak jejak audit.

- **Explanation (EN)**: Mature change governance uses an Emergency Change Advisory Board (ECAB) fast-track with two-person validation, rollback plans, and mandatory post-implementation review.
- **Explanation (ID)**: Tata kelola perubahan yang matang menyediakan jalur Emergency CAB dengan validasi dua pihak, rencana rollback, dan evaluasi wajib pasca-implementasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0014 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: An enterprise architect maps NIST SP 800-207 Zero Trust Architecture components for a hybrid workforce. Which architectural pairing accurately distinguishes the Control Plane decision components from the Data Plane inline gateway?
- **ID Stem**: Seorang arsitek perusahaan memetakan komponen Zero Trust Architecture NIST SP 800-207 untuk tenaga kerja hibrida. Pasangan arsitektur mana yang tepat membedakan komponen keputusan Control Plane dari gerbang jalur data Data Plane?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: NIST SP 800-207 — Zero Trust Logical Architecture Planes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** PEP runs in the Control Plane while SIEM logs form the Data Plane. | **ID:** PEP berjalan di Control Plane sedangkan log SIEM membentuk Data Plane.
  - _Rationale EN_: The PEP directly intercepts user-to-resource traffic on the Data Plane, and SIEM serves as an external signal feed.
  - _Rationale ID_: PEP berada langsung di jalur lalu lintas Data Plane, sedangkan SIEM adalah sumber sinyal pendukung.
- [   ] `opt_1`: **EN:** BGP routing tables form the Policy Engine while DNS servers execute Policy Enforcement. | **ID:** Tabel perutean BGP membentuk Policy Engine sedangkan server DNS menjalankan Policy Enforcement.
  - _Rationale EN_: Standard BGP and DNS lack dynamic per-session identity, device posture, and continuous trust scoring.
  - _Rationale ID_: BGP dan DNS standar tidak memiliki evaluasi identitas per sesi maupun postur perangkat secara dinamis.
- [   ] `opt_2`: **EN:** All Zero Trust components run on a single perimeter NAT appliance without identity feeds. | **ID:** Seluruh komponen Zero Trust berjalan pada satu perangkat NAT perimeter tanpa sinyal identitas.
  - _Rationale EN_: Zero Trust explicitly decouples policy evaluation from legacy perimeter-only trust zones and depends on identity/device signals.
  - _Rationale ID_: Zero Trust memisahkan evaluasi kebijakan dari model perimeter tunggal dan bergantung pada sinyal identitas serta perangkat.
- [KEY] `opt_3`: **EN:** PE and PA reside in the Control Plane; PEP enforces traffic in the Data Plane. | **ID:** PE dan PA berada di Control Plane; PEP menegakkan trafik di Data Plane.
  - _Rationale EN_: Correct: PE evaluates trust signals and PA configures session tokens on the Control Plane, while the PEP terminates or forwards Data Plane traffic.
  - _Rationale ID_: Benar: PE menilai sinyal kepercayaan dan PA mengatur sesi di Control Plane, sementara PEP meneruskan atau memblokir paket di Data Plane.

- **Explanation (EN)**: NIST SP 800-207 defines a logical split between the Control Plane (Policy Engine + Policy Administrator making continuous trust decisions) and Data Plane (Policy Enforcement Point mediating access paths).
- **Explanation (ID)**: NIST SP 800-207 memisahkan Control Plane (Policy Engine dan Policy Administrator yang memutus izin berbasis risiko) dari Data Plane (Policy Enforcement Point yang mengawal jalur data).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0015 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Once an attacker compromises a single internal web front-end VM, flat VLAN routing lets them probe SMB and SSH across 40 neighboring HR and finance VMs on the same /22 subnet. Perimeter firewalls never see this internal traffic. Which control directly blocks this lateral pivoting?
- **ID Stem**: Begitu penyerang menguasai satu VM web internal, perutean VLAN datar membiarkan mereka memindai SMB dan SSH ke 40 VM HR dan keuangan di subnet /22 yang sama. Firewall perimeter tidak melihat lalu lintas internal ini. Kontrol mana yang langsung memblokir pergerakan lateral ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: CIS Control 12 — Network Infrastructure and Microsegmentation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Workload microsegmentation with explicit east-west allowlists. | **ID:** Mikrosegmentasi beban kerja dengan daftar putih timur-barat.
  - _Rationale EN_: Correct: Microsegmentation applies granular host or hypervisor policies per workload, blocking unauthorized peer-to-peer ports.
  - _Rationale ID_: Benar: Mikrosegmentasi menerapkan kebijakan granular di tingkat host atau hypervisor sehingga port antar-VM yang tidak sah diblokir.
- [   ] `opt_1`: **EN:** Upgrading the north-south internet edge firewall throughput from 10 Gbps to 40 Gbps. | **ID:** Meningkatkan kapasitas firewall tepi utara-selatan dari 10 Gbps menjadi 40 Gbps.
  - _Rationale EN_: Edge firewall capacity addresses external ingress/egress and cannot filter traffic staying inside the internal /22 subnet.
  - _Rationale ID_: Kapasitas firewall tepi hanya menangani lalu lintas keluar-masuk internet, bukan komunikasi antar-VM di subnet internal.
- [   ] `opt_2`: **EN:** Enabling split-tunneling on remote-access VPN client profiles. | **ID:** Mengaktifkan split-tunneling pada profil VPN jarak jauh.
  - _Rationale EN_: Split-tunneling alters remote client routing and does not isolate server-to-server ports inside the data center.
  - _Rationale ID_: Split-tunneling mengatur rute klien jarak jauh dan tidak membatasi port antarserver di pusat data.
- [   ] `opt_3`: **EN:** Deploying an external DNS sinkhole on the public authoritative nameserver. | **ID:** Memasang DNS sinkhole eksternal pada nameserver otoritatif publik.
  - _Rationale EN_: DNS sinkholing handles malicious domain lookups rather than lateral IP/port connections inside a data center subnet.
  - _Rationale ID_: DNS sinkhole menangani resolusi domain berbahaya, bukan koneksi IP langsung antarmesin di subnet lokal.

- **Explanation (EN)**: Microsegmentation restricts east-west traffic between workloads on the same subnet using software-defined or host-based firewalls tied to workload identity rather than broad VLAN trust.
- **Explanation (ID)**: Mikrosegmentasi membatasi lalu lintas timur-barat antar-beban kerja dalam subnet yang sama menggunakan firewall berbasis host atau SDN berbasiskan identitas layanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0016 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: An architect reviews a proposed customer portal topology where both the TLS reverse proxy and the PostgreSQL customer database sit together inside the internet-facing screened subnet (DMZ) for easier troubleshooting. What architectural revision is essential?
- **ID Stem**: Seorang arsitek meninjau usulan topologi portal pelanggan di mana reverse proxy TLS dan basis data PostgreSQL pelanggan diletakkan bersama di dalam screened subnet (DMZ) yang menghadap internet agar mudah dipelihara. Revisi arsitektur mana yang wajib dilakukan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.IR-01 — Screened Subnet and Tiered Boundary Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable TLS termination on the reverse proxy so the database inspects raw HTTP headers directly. | **ID:** Matikan terminasi TLS pada reverse proxy agar basis data memeriksa header HTTP mentah secara langsung.
  - _Rationale EN_: Databases do not parse HTTP TLS traffic and moving plaintext inward increases sniffing exposure.
  - _Rationale ID_: Basis data tidak memproses header HTTP dan melepas TLS justru membuka lalu lintas teks polos.
- [KEY] `opt_1`: **EN:** Move PostgreSQL to an isolated internal tier reachable only via port 5432 from apps. | **ID:** Pindahkan PostgreSQL ke zona internal terisolasi yang hanya diakses aplikasi lewat port 5432.
  - _Rationale EN_: Correct: Placing databases in the screened subnet exposes sensitive records directly if a public web proxy is compromised.
  - _Rationale ID_: Benar: Menaruh basis data di DMZ langsung memaparkan data sensitif apabila proxy publik berhasil ditembus.
- [   ] `opt_2`: **EN:** Keep both servers in the screened subnet and rely on complex PostgreSQL passwords alone. | **ID:** Pertahankan kedua server di screened subnet dan andalkan kata sandi PostgreSQL yang kompleks.
  - _Rationale EN_: Password strength alone violates defense-in-depth when a compromised DMZ host has direct local reachability to the database.
  - _Rationale ID_: Kekuatan kata sandi saja melanggar pertahanan berlapis saat host DMZ terkompromi memiliki akses lokal langsung ke basis data.
- [   ] `opt_3`: **EN:** Place the reverse proxy inside the internal database subnet. | **ID:** Letakkan reverse proxy di dalam subnet basis data internal.
  - _Rationale EN_: Exposing internal database subnets to inbound internet traffic removes perimeter isolation entirely.
  - _Rationale ID_: Membuka subnet basis data internal ke lalu lintas internet langsung menghilangkan isolasi perimeter.

- **Explanation (EN)**: A screened subnet (DMZ) hosts only public-facing intermediaries (reverse proxies, mail relays). Backend application and database tiers must remain behind an internal firewall enforcing least-privilege ports.
- **Explanation (ID)**: Screened subnet (DMZ) hanya menampung perantara publik seperti reverse proxy. Lapisan aplikasi dan basis data harus tetap berada di zona internal di balik firewall kedua.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0017 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: Mobile banking users experience slow TLS handshakes because browsers repeatedly fetch a 14 MB Certificate Revocation List (CRL) or stall waiting on live CA lookups that also expose client IPs to the CA. Which PKI configuration resolves both bottlenecks cleanly?
- **ID Stem**: Pengguna mobile banking mengalami jabat tangan TLS lambat karena peramban berulang kali mengunduh CRL berukuran 14 MB atau tersendat menunggu kueri OCSP langsung yang juga memaparkan IP klien ke CA. Konfigurasi PKI mana yang menuntaskan kedua hambatan tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: PKI Certificate Validation — CRL vs OCSP Stapling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable certificate revocation checking globally inside the mobile banking SDK. | **ID:** Matikan pemeriksaan pencabutan sertifikat secara menyeluruh di dalam SDK mobile banking.
  - _Rationale EN_: Ignoring revocation status lets attackers abuse stolen compromised certificates indefinitely.
  - _Rationale ID_: Mengabaikan status pencabutan memungkinkan penyerang memakai sertifikat curian secara terus-menerus.
- [   ] `opt_1`: **EN:** Replicate the entire 14 MB CRL file onto every mobile client via hourly push notifications. | **ID:** Replikasi seluruh berkas CRL 14 MB ke setiap ponsel klien lewat notifikasi push setiap jam.
  - _Rationale EN_: Pushing multi-megabyte CRLs hourly wastes mobile bandwidth and battery compared with compact stapled OCSP proofs.
  - _Rationale ID_: Mengirim CRL beberapa megabita tiap jam memboroskan kuota dan baterai dibandingkan bukti OCSP stapling yang ringkas.
- [KEY] `opt_2`: **EN:** Configure OCSP stapling on the web servers so signed status assertions ride inside the TLS handshake. | **ID:** Aktifkan OCSP stapling pada server web agar bukti status bertanda tangan dikirim langsung di dalam jabat tangan TLS.
  - _Rationale EN_: Correct: The server periodically fetches and caches the CA-signed OCSP response and staples it to the handshake, preserving client privacy and speed.
  - _Rationale ID_: Benar: Server menyimpan sementara respons OCSP bertanda tangan CA dan melampirkannya saat jabat tangan, menjaga kecepatan dan privasi klien.
- [   ] `opt_3`: **EN:** Shorten leaf certificate lifetimes to 10 years so browsers never query revocation lists. | **ID:** Perpanjang masa berlaku sertifikat daun menjadi 10 tahun agar peramban tidak memeriksa pencabutan.
  - _Rationale EN_: Longer certificate validity increases compromise risk and violates browser CAB Forum lifetime limits.
  - _Rationale ID_: Masa berlaku panjang memperbesar risiko kunci bocor dan melanggar batas validitas standar industri.

- **Explanation (EN)**: OCSP stapling eliminates both multi-megabyte CRL downloads and real-time browser-to-CA round trips by having the TLS server attach a fresh, CA-signed OCSP response.
- **Explanation (ID)**: OCSP stapling menghilangkan kebutuhan mengunduh CRL besar maupun kueri langsung peramban ke CA dengan melampirkan respons OCSP bertanda tangan CA langsung dari server TLS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0018 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: An internal DevOps team requests automated ACME certificate issuance every hour for Kubernetes ingress pods, while security policy requires safeguarding the enterprise Root CA private key against ransomware. Which PKI hierarchy balances automation and root protection?
- **ID Stem**: Tim DevOps internal meminta penerbitan sertifikat ACME otomatis tiap jam untuk pod ingress Kubernetes, sementara kebijakan keamanan mewajibkan perlindungan kunci privat Root CA perusahaan dari ransomware. Hierarki PKI mana yang menyeimbangkan otomasi dan proteksi root?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: PKI Hierarchy — Offline Root and Subordinate Issuing CAs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Expose the Root CA directly to the Kubernetes cluster API to avoid intermediate chain validation. | **ID:** Hubungkan Root CA langsung ke API kluster Kubernetes agar terhindar dari validasi rantai menengah.
  - _Rationale EN_: Putting the Root CA online risks catastrophic compromise requiring re-deployment of trust stores across every enterprise device.
  - _Rationale ID_: Menghubungkan Root CA langsung ke jaringan berisiko kompromi total yang memaksa penggantian trust store di seluruh perangkat.
- [   ] `opt_1`: **EN:** Issue self-signed wildcard certificates per pod without any enterprise CA hierarchy. | **ID:** Terbitkan sertifikat wildcard self-signed per pod tanpa hierarki CA perusahaan.
  - _Rationale EN_: Self-signed wildcard certificates lack centralized revocation, auditability, and trusted chain verification.
  - _Rationale ID_: Sertifikat self-signed tidak memiliki pencabutan terpusat, keterlacakan audit, maupun rantai kepercayaan.
- [   ] `opt_2`: **EN:** Copy the Root CA private key onto every worker node so pods sign locally without network calls. | **ID:** Salin kunci privat Root CA ke setiap node pekerja agar pod menandatangani sertifikat secara lokal.
  - _Rationale EN_: Distributing the Root private key across worker nodes destroys key custody and guarantees full PKI compromise upon a single node breach.
  - _Rationale ID_: Menyebarkan kunci privat Root ke banyak node menghancurkan keamanan kunci dan memicu kebocoran PKI menyeluruh.
- [KEY] `opt_3`: **EN:** Keep the Root CA air-gapped offline and delegate ACME issuance to an Intermediate CA. | **ID:** Simpan Root CA luring terisolasi dan delegasikan penerbitan ACME ke Intermediate CA.
  - _Rationale EN_: Correct: Offline Root CA architecture shields the master trust anchor while allowing online Intermediate CAs to automate workload issuance.
  - _Rationale ID_: Benar: Root CA luring melindungi jangkar kepercayaan utama sementara Intermediate CA daring melayani otomasi sertifikat.

- **Explanation (EN)**: A two-tier (or three-tier) PKI keeps the Root CA offline and air-gapped; online Intermediate/Issuing CAs sign leaf certificates and can be revoked/replaced without rebuilding global root trust stores.
- **Explanation (ID)**: PKI bertingkat menjaga Root CA tetap luring di brankas terisolasi, sementara Intermediate CA daring menangani penerbitan otomatis dan dapat dicabut bila terjadi insiden.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0019 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: Intelligence reports warn that adversaries are archiving encrypted HTTPS traffic today hoping to decrypt it later ("harvest now, decrypt later") if they ever steal a web server RSA private key. Why does enforcing TLS 1.3 with ECDHE defeat retrospective decryption from a leaked server private key?
- **ID Stem**: Laporan intelijen memperingatkan penyerang mengarsipkan lalu lintas HTTPS terenkripsi hari ini untuk didekripsi kelak jika berhasil mencuri kunci privat RSA server. Mengapa penerapan TLS 1.3 dengan ECDHE menggagalkan dekripsi retrospektif dari kebocoran kunci privat server?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: RFC 8446 — TLS 1.3 Ephemeral Key Exchange & Forward Secrecy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Ephemeral ECDHE creates unique session keys discarded at close. | **ID:** ECDHE efemeral membuat kunci sesi unik yang dibuang saat selesai.
  - _Rationale EN_: Correct: Because the static server key only authenticates the handshake rather than deriving the session secret, past traffic stays unreadable.
  - _Rationale ID_: Benar: Kunci jangka panjang server hanya mengautentikasi jabat tangan tanpa menurunkan kunci sesi, sehingga rekaman lama tetap aman.
- [   ] `opt_1`: **EN:** TLS 1.3 transmits the symmetric key inside an unencrypted ClientHello extension. | **ID:** TLS 1.3 mengirimkan kunci simetris di dalam ekstensi ClientHello tanpa enkripsi.
  - _Rationale EN_: Transmitting keys in plaintext would make passive interception trivial; ECDHE performs cryptographic key agreement.
  - _Rationale ID_: Mengirim kunci secara terbuka justru memudahkan penyadapan pasif; ECDHE melakukan kesepakatan kunci kriptografis.
- [   ] `opt_2`: **EN:** SHA-256 replaces symmetric encryption so no keys cross the wire. | **ID:** SHA-256 menggantikan enkripsi simetris tanpa kunci di jaringan.
  - _Rationale EN_: SHA-256 is a one-way hash function for integrity, not a confidentiality cipher.
  - _Rationale ID_: SHA-256 adalah fungsi hash satu arah untuk integritas, bukan sandi kerahasiaan data.
- [   ] `opt_3`: **EN:** TLS 1.3 stores every historical session key inside the browser OCSP response cache. | **ID:** TLS 1.3 menyimpan seluruh kunci sesi historis di dalam cache respons OCSP peramban.
  - _Rationale EN_: OCSP caches hold certificate revocation status, never ephemeral session keys.
  - _Rationale ID_: Cache OCSP hanya menyimpan status sertifikat, bukan kunci sesi efemeral.

- **Explanation (EN)**: Perfect Forward Secrecy (PFS) via ephemeral (EC)DHE ensures compromise of a server long-term private key cannot decrypt past recorded sessions because each session key is independently negotiated and destroyed.
- **Explanation (ID)**: Perfect Forward Secrecy (PFS) melalui ECDHE efemeral memastikan kebocoran kunci privat server di masa depan tidak dapat membuka rekaman sesi lampau karena kunci sesi dibuat unik lalu dihapus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0020 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: An API gateway architect replaces legacy AES-CBC encryption after penetration testers demonstrated ciphertext tampering via a padding oracle flaw. Which cryptographic primitive directly delivers both confidentiality and built-in ciphertext integrity verification?
- **ID Stem**: Arsitek gateway API mengganti enkripsi AES-CBC lama setelah penguji penetrasi membuktikan manipulasi ciphertext melalui celah padding oracle. Primitif kriptografi mana yang secara langsung menghadirkan kerahasiaan sekaligus verifikasi integritas ciphertext bawaan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: NIST SP 800-38D — Galois/Counter Mode (AES-GCM) AEAD | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Base64 URL-safe encoding combined with TLS compression. | **ID:** Pengodean Base64 aman-URL yang digabungkan dengan kompresi TLS.
  - _Rationale EN_: Base64 is reversible encoding rather than cryptography, and TLS compression introduces CRIME-style side-channel leaks.
  - _Rationale ID_: Base64 hanyalah pengodean yang mudah dibalik, sementara kompresi TLS membuka celah serangan sisi.
- [KEY] `opt_1`: **EN:** AES-256-GCM authenticated encryption with associated data (AEAD). | **ID:** Enkripsi terautentikasi AES-256-GCM dengan data terkait (AEAD).
  - _Rationale EN_: Correct: Galois/Counter Mode combines CTR stream encryption with an authentication tag protecting ciphertext and headers from tampering.
  - _Rationale ID_: Benar: Mode GCM memadukan enkripsi CTR dan tag autentikasi yang langsung mendeteksi modifikasi ciphertext maupun header.
- [   ] `opt_2`: **EN:** AES-256-ECB deterministic block encryption without initialization vectors. | **ID:** Enkripsi blok deterministik AES-256-ECB tanpa initialization vector.
  - _Rationale EN_: ECB leaks plaintext patterns across identical blocks and includes zero integrity authentication.
  - _Rationale ID_: ECB membocorkan pola teks asli pada blok yang identik dan tidak memiliki autentikasi integritas.
- [   ] `opt_3`: **EN:** Standalone SHA-512 digest computation appended to plaintext JSON. | **ID:** Perhitungan digest SHA-512 tunggal yang ditempelkan pada JSON teks polos.
  - _Rationale EN_: SHA-512 alone provides integrity checking without encrypting payload confidentiality, and without a secret key anyone can recompute it.
  - _Rationale ID_: SHA-512 tanpa enkripsi tidak menjaga kerahasiaan payload dan dapat dihitung ulang siapa saja tanpa kunci rahasia.

- **Explanation (EN)**: AEAD modes such as AES-256-GCM or ChaCha20-Poly1305 protect confidentiality and verify authenticity/integrity simultaneously, eliminating padding oracle and unauthenticated malleability attacks.
- **Explanation (ID)**: Mode AEAD seperti AES-256-GCM melindungi kerahasiaan sekaligus keaslian/integritas ciphertext dalam satu mekanisme sehingga meniadakan serangan padding oracle.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0021 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: A cloud media platform stores 800 TB of medical imaging encrypted with Data Encryption Keys (DEKs) and must rotate master keys annually per NIST SP 800-57 without halting live clinical uploads. How does envelope encryption achieve zero-downtime key rotation?
- **ID Stem**: Platform media cloud menyimpan 800 TB citra medis terenkripsi dengan Data Encryption Key (DEK) dan wajib merotasi kunci utama tiap tahun sesuai NIST SP 800-57 tanpa menghentikan unggahan klinis. Bagaimana envelope encryption mencapai rotasi kunci tanpa waktu henti?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: NIST SP 800-57 Part 1 — Key Wrapping and Cryptoperiod Rotation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Download all 800 TB to local workstation memory to re-encrypt every file with a single RSA-2048 key. | **ID:** Unduh seluruh 800 TB ke memori workstation lokal untuk mengenkripsi ulang setiap berkas dengan satu kunci RSA-2048.
  - _Rationale EN_: Asymmetric RSA cannot directly encrypt bulk multi-gigabyte media efficiently and pulling 800 TB locally breaks availability.
  - _Rationale ID_: RSA asimetris tidak efisien untuk berkas besar dan memindahkan 800 TB secara lokal menghentikan layanan.
- [   ] `opt_1`: **EN:** Delete the previous KEK immediately before re-wrapping any existing DEK ciphertext. | **ID:** Hapus KEK lama seketika sebelum membungkus ulang ciphertext DEK yang sudah ada.
  - _Rationale EN_: Destroying the prior KEK before re-wrapping renders all historical medical imaging permanently unreadable.
  - _Rationale ID_: Menghapus KEK lama sebelum pembungkusan ulang membuat seluruh arsip citra medis tidak bisa dibaca permanen.
- [KEY] `opt_2`: **EN:** Rotate the master Key Encryption Key (KEK) in KMS and re-wrap only the small stored DEK metadata. | **ID:** Rotasi Key Encryption Key (KEK) utama di KMS dan bungkus ulang hanya metadata DEK yang berukuran kecil.
  - _Rationale EN_: Correct: Re-wrapping DEK envelopes takes milliseconds per object without decrypting and re-encrypting 800 TB of bulk imaging.
  - _Rationale ID_: Benar: Membungkus ulang amplop DEK jauh lebih cepat tanpa harus mendekripsi dan mengenkripsi ulang 800 TB berkas.
- [   ] `opt_3`: **EN:** Hardcode a static AES master key inside container environment variables to avoid rotation. | **ID:** Tanam kunci utama AES statis di variabel lingkungan kontainer agar tidak perlu rotasi.
  - _Rationale EN_: Hardcoding static keys violates key lifecycle hygiene and exposes all encrypted objects upon container inspection.
  - _Rationale ID_: Menanam kunci statis melanggar siklus hidup kunci dan memaparkan seluruh objek jika kontainer diperiksa.

- **Explanation (EN)**: Envelope encryption encrypts bulk data with fast symmetric DEKs and wraps those DEKs with KMS-managed KEKs, allowing swift key rotation and strict HSM custody.
- **Explanation (ID)**: Envelope encryption mengenkripsi data besar dengan DEK simetris lalu melindungi DEK tersebut memakai KEK di KMS, sehingga rotasi kunci berlangsung cepat dan terkendali.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0022 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: A fintech company needs two hardware security controls: (1) binding corporate laptop BitLocker keys to un-tampered UEFI boot measurements, and (2) offloading 15,000 TLS/signing operations per second inside a FIPS 140-3 Level 3 tamper-responsive cluster. Which pairing fits these distinct needs?
- **ID Stem**: Perusahaan fintech membutuhkan dua kontrol keamanan perangkat keras: (1) mengikat kunci BitLocker laptop korporat ke hasil ukur boot UEFI yang utuh, dan (2) menangani 15.000 operasi penandatanganan/TLS per detik pada kluster FIPS 140-3 Level 3 tahan-rusak. Pasangan mana yang paling sesuai?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Hardware Root of Trust — TPM Measured Boot vs FIPS 140-3 HSM | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Install a PCIe TPM 1.2 chip in each laptop to process 15,000 clustered payment signatures per second. | **ID:** Pasang chip TPM 1.2 pada tiap laptop untuk memproses 15.000 tanda tangan pembayaran terkluster per detik.
  - _Rationale EN_: TPM chips are low-throughput endpoint chips bound to one motherboard and cannot serve clustered enterprise signing loads.
  - _Rationale ID_: Chip TPM berkapasitas rendah dan terikat satu papan induk sehingga tidak mampu melayani kluster penandatanganan enterprise.
- [   ] `opt_1`: **EN:** Deploy a centralized network HSM inside each employee backpack to unlock offline laptop UEFI boot. | **ID:** Berikan HSM jaringan terpusat di tas setiap karyawan untuk membuka boot UEFI laptop secara luring.
  - _Rationale EN_: Network HSMs serve data-center workloads over secure networks and are impractical as local laptop boot-sealing chips.
  - _Rationale ID_: HSM jaringan ditujukan bagi beban kerja pusat data melalui jaringan dan tidak praktis untuk penguncian boot laptop luring.
- [   ] `opt_2`: **EN:** Store both laptop recovery keys and CA root keys inside plain USB flash drives formatted as FAT32. | **ID:** Simpan kunci pemulihan laptop maupun kunci root CA di dalam diska lepas USB berformat FAT32.
  - _Rationale EN_: Unprotected USB drives lack tamper-response zeroization, PCR boot binding, and hardware cryptographic acceleration.
  - _Rationale ID_: Diska lepas biasa tidak memiliki penghapusan otomatis anti-rusak, pengukuran boot PCR, maupun akselerasi perangkat keras.
- [KEY] `opt_3`: **EN:** TPM 2.0 on corporate laptops for measured boot; dedicated network HSM cluster for high-TPS CA/TLS signing. | **ID:** TPM 2.0 pada laptop korporat untuk measured boot; kluster HSM jaringan khusus untuk penandatanganan CA/TLS berkecepatan tinggi.
  - _Rationale EN_: Correct: TPM seals disk keys to local PCR boot state, whereas network HSMs deliver clustered FIPS Level 3 cryptographic acceleration.
  - _Rationale ID_: Benar: TPM mengunci kunci disk ke status boot PCR lokal, sementara HSM jaringan memberi akselerasi kriptografi terkluster FIPS Level 3.

- **Explanation (EN)**: TPM 2.0 provides motherboard-anchored Root of Trust for Storage/Reporting on endpoints (measured boot, BitLocker); HSMs are specialized network or PCIe appliances built for high-performance, multi-tenant FIPS-validated key operations.
- **Explanation (ID)**: TPM 2.0 menyediakan akar kepercayaan lokal pada endpoint (measured boot dan BitLocker), sedangkan HSM adalah perangkat keras terpusat berperforma tinggi untuk manajemen kunci berskala enterprise.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0023 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Cloud auditors discover an S3 bucket with public read ACLs after a developer logged into the AWS Console to troubleshoot an outage and bypassed Terraform code review. What pipeline architecture prevents this configuration drift going forward?
- **ID Stem**: Auditor cloud menemukan bucket S3 berizin baca publik setelah pengembang masuk ke AWS Console untuk mengatasi gangguan dan melewati tinjauan kode Terraform. Arsitektur alur kerja mana yang mencegah penyimpangan konfigurasi ini ke depan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Infrastructure-as-Code Policy Checks & Configuration Drift Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Restrict console writes, gate Terraform PRs via policy-as-code, and alert on drift. | **ID:** Batasi tulis konsol, saring PR Terraform lewat policy-as-code, dan pantau drift.
  - _Rationale EN_: Correct: Blocking ad-hoc console edits while gating IaC merges via automated policy scanners stops public-exposure drift.
  - _Rationale ID_: Benar: Membatasi suntingan konsol langsung sembari menyaring PR Terraform dengan pemindai kebijakan mencegah celah paparan publik.
- [   ] `opt_1`: **EN:** Grant all developers AdministratorAccess in the console so hotfixes finish without Terraform delays. | **ID:** Berikan izin AdministratorAccess di konsol kepada semua pengembang agar perbaikan cepat tanpa menunggu Terraform.
  - _Rationale EN_: Broad console admin privileges accelerate untracked configuration drift and widen blast radius.
  - _Rationale ID_: Hak admin konsol yang luas mempercepat penyimpangan tak terlacak dan memperbesar dampak kompromi.
- [   ] `opt_2`: **EN:** Store Terraform state files unencrypted in a public Git branch so any engineer can inspect secrets. | **ID:** Simpan berkas state Terraform tanpa enkripsi di cabang Git publik agar mudah diperiksa insinyur.
  - _Rationale EN_: Terraform state often embeds sensitive metadata and keys and must be encrypted in restricted remote backends.
  - _Rationale ID_: State Terraform kerap memuat metadata sensitif sehingga wajib dienkripsi pada backend jarak jauh yang terbatas.
- [   ] `opt_3`: **EN:** Run annual manual screenshot reviews of S3 permissions instead of automated CI checks. | **ID:** Lakukan peninjauan tangkapan layar izin S3 secara manual setahun sekali menggantikan pemeriksaan CI otomatis.
  - _Rationale EN_: Annual manual checks leave public data exposures undetected for months.
  - _Rationale ID_: Tinjauan manual tahunan membiarkan kebocoran bucket publik terbuka selama berbulan-bulan.

- **Explanation (EN)**: Secure Cloud IaC pairs policy-as-code validation in CI/CD with immutable deployment practices (removing manual production console mutations) and continuous drift detection.
- **Explanation (ID)**: Keamanan IaC memadukan validasi policy-as-code di CI/CD, prinsip infrastruktur imutabel yang membatasi perubahan manual di konsol, serta deteksi drift berkelanjutan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0024 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: A container vulnerability audit flags a Node.js microservice pod running with `privileged: true`, UID 0 (root), and a full Ubuntu base image containing curl and bash. If an attacker exploits a remote code execution bug in the app, which hardening set most effectively blocks container breakout?
- **ID Stem**: Audit kerentanan kontainer menandai pod microservice Node.js yang berjalan dengan `privileged: true`, UID 0 (root), serta citra dasar Ubuntu lengkap berisi curl dan bash. Jika penyerang mengeksploitasi RCE di aplikasi, paket penguatan mana yang paling efektif menghambat breakout kontainer?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Container Runtime Least Privilege & Syscall Hardening | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable AppArmor and SELinux labels on worker nodes to avoid permission-denied warnings. | **ID:** Matikan label AppArmor dan SELinux pada node pekerja untuk menghindari peringatan akses ditolak.
  - _Rationale EN_: Disabling mandatory kernel access controls removes an important containment barrier against syscall abuse.
  - _Rationale ID_: Mematikan AppArmor dan SELinux menghilangkan lapisan pembatas kernel terhadap penyalahgunaan syscall.
- [KEY] `opt_1`: **EN:** Enforce non-root UID, read-only rootfs, seccomp profiles, and a distroless image. | **ID:** Wajibkan UID non-root, rootfs baca-saja, profil seccomp, serta citra distroless.
  - _Rationale EN_: Correct: Removing privileged host access, restricting syscalls via seccomp, and stripping shells severely limit post-RCE escalation.
  - _Rationale ID_: Benar: Mencabut mode privileged, membatasi syscall dengan seccomp, dan membuang shell memangkas jalur eskalasi pasca-RCE.
- [   ] `opt_2`: **EN:** Keep `privileged: true` so the container kernel debugger can trace exploit attempts in real time. | **ID:** Pertahankan `privileged: true` agar debugger kernel kontainer dapat melacak percobaan eksploit seketika.
  - _Rationale EN_: Privileged mode grants near-host root capabilities and disables critical namespace isolation boundaries.
  - _Rationale ID_: Mode privileged memberi kapabilitas setara host root dan melemahkan batas isolasi namespace.
- [   ] `opt_3`: **EN:** Mount the host `/var/run/docker.sock` inside the container. | **ID:** Mount soket `/var/run/docker.sock` ke dalam kontainer.
  - _Rationale EN_: Exposing the host container socket allows any compromised pod to spawn privileged host-mounted containers immediately.
  - _Rationale ID_: Memaparkan soket kontainer host memungkinkan pod terkompromi langsung meluncurkan kontainer berhak akses host.

- **Explanation (EN)**: Container defense-in-depth relies on least-privilege runtime contexts (`allowPrivilegeEscalation: false`, non-root UID, dropped capabilities, read-only root filesystem, seccomp/AppArmor) and minimal distroless images.
- **Explanation (ID)**: Pertahanan berlapis kontainer mewajibkan eksekusi non-root, pencabutan mode privileged, sistem berkas baca-saja, profil seccomp/AppArmor, dan citra minimal tanpa utilitas shell.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0025 — architecture_eng | L5 (Evaluate / complex_case)

- **EN Stem**: A B2B insurer exposes `/api/v1/policies/{policyId}` over HTTPS. Even with TLS 1.3 and an API key, an authenticated partner scripts sequential `policyId` guesses to pull rival brokers records. Which combined defense remedies both transport trust and this authorization flaw?
- **ID Stem**: Perusahaan asuransi B2B membuka endpoint `/api/v1/policies/{policyId}` melalui HTTPS. Meski memakai TLS 1.3 dan API key, mitra terautentikasi melakukan skrip tebak `policyId` berurutan untuk menarik data pialang saingan. Kombinasi pertahanan mana yang memperbaiki kepercayaan transpor sekaligus celah otorisasi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: API1 BOLA & ASVS V4 — Object-Level Access Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cache all policy responses on an unauthenticated public CDN edge. | **ID:** Simpan semua respons polis di node CDN publik tanpa autentikasi.
  - _Rationale EN_: Caching tenant-specific PII on public shared CDN nodes risks cross-tenant data leakage.
  - _Rationale ID_: Menyimpan data sensitif per tenant di CDN publik berisiko membocorkan data antar-mitra.
- [   ] `opt_1`: **EN:** Replace HTTP GET requests with HTTP POST requests so `policyId` moves from the URL into the body. | **ID:** Ganti permintaan HTTP GET menjadi HTTP POST agar `policyId` berpindah dari URL ke isi body.
  - _Rationale EN_: Moving an object ID into a POST body offers zero access control enforcement against authenticated callers.
  - _Rationale ID_: Memindahkan ID ke body POST tidak memberikan penegakan otorisasi sama sekali terhadap pemanggil terautentikasi.
- [KEY] `opt_2`: **EN:** Validate tenant ownership (BOLA defense), JSON schemas, and mTLS with scoped OAuth. | **ID:** Validasi kepemilikan tenant (cegah BOLA), skema JSON, serta mTLS dengan cakupan OAuth.
  - _Rationale EN_: Correct: Validating object ownership against the authenticated caller tenant stops BOLA, while mTLS and schema checks harden partner identity and inputs.
  - _Rationale ID_: Benar: Memeriksa kepemilikan objek terhadap tenant pemanggil menghentikan BOLA, sedangkan mTLS dan validasi skema memperkuat identitas serta masukan.
- [   ] `opt_3`: **EN:** Switch sequential integer IDs to Base64-encoded strings without changing backend authorization logic. | **ID:** Ubah angka ID berurutan menjadi string terkode Base64 tanpa mengubah logika otorisasi backend.
  - _Rationale EN_: Base64 encoding is trivial to decode and security-by-obscurity does not stop unauthorized object retrieval.
  - _Rationale ID_: Base64 mudah dikembalikan dan penyamaran ID tanpa validasi hak milik tetap rentan diakses pihak tak berhak.

- **Explanation (EN)**: OWASP API1 (Broken Object Level Authorization) requires explicit server-side validation that the authenticated subject owns or is authorized for the requested resource ID, reinforced by mTLS and strict input schema validation.
- **Explanation (ID)**: OWASP API1 (BOLA) mewajibkan validasi kepemilikan objek di sisi server terhadap identitas pemanggil, diperkuat dengan mTLS dan validasi skema masukan yang ketat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0026 — architecture_eng | L5 (Evaluate / complex_case)

- **EN Stem**: During a 180 Gbps UDP reflection DDoS attack, edge routers saturate completely, locking network engineers out of SSH management sessions that share the same public production uplink. Which long-term architectural design keeps administration reachable and absorbs future floods?
- **ID Stem**: Saat serangan DDoS refleksi UDP 180 Gbps, router tepi jenuh total hingga memutus sesi manajemen SSH insinyur jaringan yang berbagi jalur uplink produksi publik. Rancangan arsitektur jangka panjang mana yang menjaga akses administrasi sekaligus menyerap banjir trafik berikutnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Anycast DDoS Scrubbing & Out-of-Band Management Plane Isolation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move SSH administration from TCP port 22 to TCP port 2222 on the same saturated public uplink. | **ID:** Pindahkan port manajemen SSH dari TCP 22 ke TCP 2222 pada uplink publik jenuh yang sama.
  - _Rationale EN_: Changing port numbers does nothing when the underlying physical circuit is saturated by volumetric UDP packets.
  - _Rationale ID_: Mengganti nomor port tidak mengatasi kejenuhan jalur fisik akibat banjir paket UDP.
- [   ] `opt_1`: **EN:** Enable Telnet fallback on the public WAN interface so engineers bypass SSH handshake timeouts. | **ID:** Aktifkan cadangan Telnet pada antarmuka WAN publik agar insinyur melewati timeout jabat tangan SSH.
  - _Rationale EN_: Exposing unencrypted Telnet on the WAN adds severe credential interception risk while still sharing the congested link.
  - _Rationale ID_: Membuka Telnet tanpa enkripsi di WAN menambah risiko penyadapan kredensial dan tetap melewati jalur yang macet.
- [   ] `opt_2`: **EN:** Configure the edge firewall to respond with ICMP unreachable packets to every spoofed UDP packet. | **ID:** Atur firewall tepi agar membalas ICMP unreachable ke setiap paket UDP palsu yang masuk.
  - _Rationale EN_: Generating outbound error responses amplifies egress saturation and wastes firewall CPU cycles.
  - _Rationale ID_: Membalas setiap paket palsu justru memperburuk beban CPU firewall dan kejenuhan jalur keluar.
- [KEY] `opt_3`: **EN:** Use upstream Anycast scrubbing plus an isolated out-of-band (OOB) management plane. | **ID:** Pakai scrubbing Anycast di hulu serta jalur manajemen out-of-band (OOB) terisolasi.
  - _Rationale EN_: Correct: Upstream scrubbing disperses volumetric load before local links saturate, and an OOB plane keeps management independent of production congestion.
  - _Rationale ID_: Benar: Scrubbing Anycast di hulu menyebar beban sebelum jalur lokal jenuh, dan jalur OOB menjaga kendali admin tetap terpisah.

- **Explanation (EN)**: Resilient edge design pairs upstream Anycast DDoS scrubbing with an out-of-band (OOB) management network accessed solely via hardened jump hosts so production outages never sever administrative control.
- **Explanation (ID)**: Arsitektur tepi yang tangguh memadukan scrubbing DDoS Anycast di hulu dengan jaringan manajemen out-of-band terpisah agar gangguan jalur produksi tidak memutus akses kendali.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0027 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A portal asks users for a 14-character passphrase, followed by answering two personal security questions, and finally entering a static 6-digit PIN memorized during onboarding. Does this flow satisfy Multi-Factor Authentication (MFA), and why?
- **ID Stem**: Sebuah portal meminta pengguna memasukkan frasa sandi 14 karakter, menjawab dua pertanyaan keamanan pribadi, lalu mengetikkan PIN statis 6 digit yang dihafal saat pendaftaran. Apakah alur ini memenuhi Multi-Factor Authentication (MFA), dan mengapa?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.AA-03 — Multi-Factor Authentication Factor Independence | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** No, because passphrase, security answers, and memorized PIN all belong to the single knowledge category. | **ID:** Tidak, karena frasa sandi, jawaban keamanan, dan PIN hafalan semuanya masuk satu kategori pengetahuan (something you know).
  - _Rationale EN_: Correct: Multiple checks within the same factor category constitute multi-step single-factor authentication rather than true MFA.
  - _Rationale ID_: Benar: Beberapa langkah dalam kategori faktor yang sama tetap terhitung autentikasi satu faktor bertahap, bukan MFA sejati.
- [   ] `opt_1`: **EN:** Yes, because three sequential prompts exceed the minimum two-factor threshold. | **ID:** Ya, karena tiga pertanyaan berurutan telah melampaui ambang minimal dua faktor.
  - _Rationale EN_: Factor count depends on distinct categories (knowledge, possession, inherence), not the number of prompts.
  - _Rationale ID_: MFA ditentukan oleh perbedaan kategori faktor, bukan sekadar banyaknya kolom isian berurutan.
- [   ] `opt_2`: **EN:** Yes, because a numeric PIN acts as a possession factor separate from an alphanumeric password. | **ID:** Ya, karena PIN angka berfungsi sebagai faktor kepemilikan yang terpisah dari kata sandi alfanumerik.
  - _Rationale EN_: A memorized PIN is still "something you know" unless bound to a physical smartcard or hardware token.
  - _Rationale ID_: PIN hafalan tetap merupakan faktor pengetahuan selama tidak terikat pada kartu pintar atau token fisik.
- [   ] `opt_3`: **EN:** No, because MFA strictly requires biometric iris scanning combined with GPS geofencing. | **ID:** Tidak, karena MFA secara mutlak mewajibkan pemindaian iris biometrik bersama geofencing GPS.
  - _Rationale EN_: MFA can combine any two distinct categories (e.g., password + hardware token); biometrics and GPS are not mandatory.
  - _Rationale ID_: MFA dapat memadukan dua kategori berbeda apa pun (misalnya sandi + token fisik) tanpa mewajibkan iris atau GPS.

- **Explanation (EN)**: NIST SP 800-63B defines MFA as requiring two or more independent authentication factor categories: something you know (knowledge), something you have (possession), or something you are (inherence).
- **Explanation (ID)**: NIST SP 800-63B mendefinisikan MFA sebagai kombinasi minimal dua kategori faktor yang berbeda: pengetahuan (know), kepemilikan (have), atau inheren/biometrik (are).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0028 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Attackers bypass SMS OTP and 6-digit TOTP authenticator apps by luring staff onto an adversary-in-the-middle (AiTM) reverse proxy (`corp-login-help.com`) that relays credentials and captures session cookies. Which MFA upgrade cryptographically defeats this relay attack?
- **ID Stem**: Penyerang menembus SMS OTP dan aplikasi TOTP 6 digit dengan memancing staf ke proksi balik adversary-in-the-middle (`corp-login-help.com`) yang meneruskan kredensial dan mencuri cookie sesi. Peningkatan MFA mana yang secara kriptografis menggagalkan serangan relay ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Phishing-Resistant Origin-Bound Credentials (WebAuthn) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Requiring users to rotate passwords every 30 days with 4-character complexity rules. | **ID:** Mewajibkan pengguna mengganti kata sandi tiap 30 hari dengan aturan kompleksitas 4 jenis karakter.
  - _Rationale EN_: Frequent password rotation does not block real-time credential and cookie theft on an AiTM proxy.
  - _Rationale ID_: Pergantian kata sandi berkala tidak menahan pencurian kredensial dan cookie secara langsung melalui proksi AiTM.
- [KEY] `opt_1`: **EN:** FIDO2/WebAuthn hardware keys enforcing origin-bound challenges. | **ID:** Kunci perangkat keras FIDO2/WebAuthn dengan tantangan terikat-domain.
  - _Rationale EN_: Correct: The authenticator verifies the genuine relying-party origin and refuses to sign assertions for spoofed AiTM domains.
  - _Rationale ID_: Benar: Autentikator memeriksa domain asli secara kriptografis sehingga menolak menandatangani tantangan untuk domain AiTM palsu.
- [   ] `opt_2`: **EN:** Enabling single-tap mobile push approvals without number matching. | **ID:** Mengaktifkan notifikasi push ponsel sekali ketuk tanpa cocok angka.
  - _Rationale EN_: Simple push approvals remain vulnerable to MFA fatigue bombing and real-time AiTM proxy relays.
  - _Rationale ID_: Notifikasi push sederhana tetap rentan terhadap serangan kelelahan MFA dan penerusan proksi AiTM.
- [   ] `opt_3`: **EN:** Switching from 6-digit TOTP codes to 8-digit TOTP codes cycling every 30 seconds. | **ID:** Mengganti kode TOTP 6 digit menjadi 8 digit dengan siklus tiap 30 detik.
  - _Rationale EN_: An AiTM reverse proxy captures and replays 8-digit TOTP codes within milliseconds just as easily as 6-digit codes.
  - _Rationale ID_: Proksi AiTM dapat meneruskan kode TOTP 8 digit dalam hitungan milidetik sama mudahnya seperti kode 6 digit.

- **Explanation (EN)**: FIDO2/WebAuthn provides phishing-resistant MFA because public-key signatures are bound directly to the browser-verified relying-party domain, causing AiTM lookalike proxies to fail validation.
- **Explanation (ID)**: FIDO2/WebAuthn bersifat tahan-phishing karena tanda tangan kunci publik terikat langsung pada domain asli terverifikasi peramban, sehingga domain proksi tiruan otomatis ditolak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0029 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A product team builds a native iOS/Android mobile banking app that needs lightweight JSON-based user authentication alongside scoped REST API delegation. Why should the identity architect specify OpenID Connect (OIDC) rather than pure OAuth 2.0 alone?
- **ID Stem**: Tim produk membangun aplikasi mobile banking iOS/Android yang memerlukan autentikasi pengguna berbasis JSON ringan sekaligus delegasi cakupan REST API. Mengapa arsitek identitas harus menetapkan OpenID Connect (OIDC) alih-alih hanya OAuth 2.0 murni?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: OAuth 2.0 Authorization Framework vs OpenID Connect Identity Layer | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** OIDC removes HTTPS by encoding Base64 passwords inside URLs. | **ID:** OIDC melepas HTTPS dan menyandikan sandi Base64 di URL.
  - _Rationale EN_: OIDC strictly depends on TLS/HTTPS security and never sends Base64 passwords in query strings.
  - _Rationale ID_: OIDC mutlak bergantung pada keamanan TLS/HTTPS dan tidak pernah mengirim kata sandi Base64 melalui URL.
- [   ] `opt_1`: **EN:** OAuth 2.0 cannot revoke refresh tokens unless a SAML 2.0 Identity Provider signs every REST API call. | **ID:** OAuth 2.0 tidak bisa mencabut refresh token kecuali Penyedia Identitas SAML 2.0 menandatangani setiap panggilan REST API.
  - _Rationale EN_: OAuth 2.0 supports token revocation endpoints natively without requiring SAML 2.0 XML signing per API request.
  - _Rationale ID_: OAuth 2.0 memiliki mekanisme pencabutan token tersendiri tanpa memerlukan tanda tangan XML SAML pada tiap permintaan API.
- [KEY] `opt_2`: **EN:** OAuth 2.0 delegates API authorization; OIDC adds a signed JWT ID Token for identity. | **ID:** OAuth 2.0 mendelegasikan otorisasi API; OIDC menambah ID Token JWT untuk identitas.
  - _Rationale EN_: Correct: OAuth 2.0 grants scoped access tokens without standardizing user identity claims; OIDC supplies the authenticated ID Token.
  - _Rationale ID_: Benar: OAuth 2.0 memberikan access token berizin tanpa standar bukti identitas; OIDC menyediakan ID Token untuk autentikasi.
- [   ] `opt_3`: **EN:** OAuth 2.0 uses heavyweight XML SOAP envelopes whereas OIDC switches the mobile client to RADIUS UDP packets. | **ID:** OAuth 2.0 memakai amplop XML SOAP yang berat sedangkan OIDC mengubah klien seluler ke paket UDP RADIUS.
  - _Rationale EN_: SAML 2.0 uses XML assertions; both OAuth 2.0 and OIDC use lightweight JSON/HTTPS flows, not RADIUS.
  - _Rationale ID_: SAML 2.0 memakai XML, sementara OAuth 2.0 maupun OIDC sama-sama menggunakan JSON/HTTPS yang ringan.

- **Explanation (EN)**: OAuth 2.0 is an authorization framework issuing access tokens for APIs. OpenID Connect (OIDC) builds directly on OAuth 2.0 by introducing a signed JSON Web Token (ID Token) and `/userinfo` endpoint for authentication.
- **Explanation (ID)**: OAuth 2.0 adalah kerangka otorisasi delegasi API, sedangkan OpenID Connect (OIDC) melapisinya dengan ID Token JWT bertanda tangan untuk autentikasi pengguna modern di web dan seluler.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0030 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: After routine server maintenance on an on-premises SAML 2.0 Identity Provider (IdP), remote employees fail SSO login into a cloud CRM Service Provider (SP) with `Assertion condition NotBefore validation failed`. Certificate thumbprints match on both sides. What root cause should the IAM analyst inspect first?
- **ID Stem**: Setelah pemeliharaan rutin pada SAML 2.0 Identity Provider (IdP) lokal, karyawan jarak jauh gagal masuk SSO ke Service Provider (SP) CRM cloud dengan galat `Assertion condition NotBefore validation failed`. Thumbprint sertifikat sudah cocok di kedua sisi. Akar masalah mana yang harus diperiksa analis IAM lebih dulu?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SAML 2.0 Assertion Validity Conditions & Time Synchronization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Missing SPF TXT record on the corporate DNS zone for outbound SMTP relays. | **ID:** Hilangnya catatan DNS SPF TXT pada zona korporat untuk relay SMTP keluar.
  - _Rationale EN_: SPF records validate email sender authorization and have no role in browser SAML 2.0 XML assertions.
  - _Rationale ID_: Catatan SPF memvalidasi pengirim email dan tidak memengaruhi validasi XML SAML 2.0.
- [   ] `opt_1`: **EN:** RADIUS UDP port 1812 blocked between employee home routers and the corporate switch. | **ID:** Port UDP RADIUS 1812 terblokir antara router rumah karyawan dan switch kantor.
  - _Rationale EN_: Browser SAML SSO relies on HTTPS redirects/POST bindings, not remote RADIUS UDP port 1812 traffic.
  - _Rationale ID_: SAML SSO berbasis peramban berjalan di atas HTTPS, bukan lalu lintas UDP RADIUS dari jaringan rumah.
- [   ] `opt_2`: **EN:** Lack of AES-256-GCM symmetric keys inside the SP public X.509 signing certificate. | **ID:** Tidak adanya kunci simetris AES-256-GCM di dalam sertifikat penandatangan X.509 milik SP.
  - _Rationale EN_: X.509 certificates carry asymmetric public keys for XML signatures, not symmetric AES keys.
  - _Rationale ID_: Sertifikat X.509 memuat kunci publik asimetris untuk tanda tangan XML, bukan kunci simetris AES.
- [KEY] `opt_3`: **EN:** NTP clock drift between the IdP and SP exceeding the SAML timestamp skew tolerance. | **ID:** Selisih waktu NTP antara IdP dan SP melampaui batas toleransi waktu penegasan SAML.
  - _Rationale EN_: Correct: If the IdP clock runs ahead of the SP clock beyond allowed skew, the SP rejects assertions whose `NotBefore` timestamp appears in the future.
  - _Rationale ID_: Benar: Bila jam IdP lebih cepat dari SP melebihi toleransi, SP menolak asersi karena stempel `NotBefore` terbaca masih di masa depan.

- **Explanation (EN)**: SAML 2.0 relies on tight time synchronization (NTP) to enforce `NotBefore` and `NotOnOrAfter` replay windows; unsynchronized IdP clocks trigger `NotBefore` validation rejections.
- **Explanation (ID)**: SAML 2.0 bergantung pada sinkronisasi waktu NTP yang akurat untuk menegakkan jendela `NotBefore` dan `NotOnOrAfter`; jam IdP yang melenceng menyebabkan penolakan asersi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0031 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A regional bank wants loan underwriters to approve transfers only when: (a) their job title is Senior Underwriter, (b) the laptop passes MDM disk encryption checks, (c) login originates inside domestic branch IP ranges, and (d) time falls between 07:00 and 19:00 local time. Which authorization model prevents role explosion while evaluating all four conditions?
- **ID Stem**: Bank regional ingin analis kredit hanya dapat menyetujui transfer jika: (a) jabatannya Senior Underwriter, (b) laptop lolos pemeriksaan enkripsi disk MDM, (c) login berasal dari IP cabang domestik, dan (d) waktu login pukul 07:00–19:00 setempat. Model otorisasi mana yang mencegah ledakan peran sekaligus mengevaluasi keempat syarat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.AA-05 — Attribute-Based Access Control Policy Enforcement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Attribute-Based Access Control (ABAC) combining subject, device, and environmental policies. | **ID:** Attribute-Based Access Control (ABAC) yang menggabungkan atribut subjek, perangkat, dan lingkungan.
  - _Rationale EN_: Correct: ABAC natively evaluates user attributes alongside dynamic context (MDM posture, IP geofence, time window) in unified rules.
  - _Rationale ID_: Benar: ABAC mengevaluasi atribut pengguna bersama konteks dinamis seperti status MDM, IP, dan jam kerja secara langsung.
- [   ] `opt_1`: **EN:** Pure Role-Based Access Control (RBAC) creating separate static roles per branch, hour, and device state. | **ID:** Role-Based Access Control (RBAC) murni dengan membuat peran statis terpisah per cabang, jam, dan status perangkat.
  - _Rationale EN_: Encoding transient context like device health and hourly windows into static RBAC roles triggers unmanageable role explosion.
  - _Rationale ID_: Memasukkan konteks dinamis ke dalam peran statis RBAC menyebabkan ledakan jumlah peran yang sulit dikelola.
- [   ] `opt_2`: **EN:** Discretionary Access Control (DAC) letting each underwriter edit folder ACL permissions freely. | **ID:** Discretionary Access Control (DAC) yang membiarkan tiap analis mengubah ACL folder secara bebas.
  - _Rationale EN_: DAC delegates permission control to resource owners rather than enforcing central conditional environmental policies.
  - _Rationale ID_: DAC menyerahkan hak akses ke pemilik berkas, bukan menegakkan kebijakan kondisional terpusat.
- [   ] `opt_3`: **EN:** Time-of-check Rule-Based routing without validating user job attributes or MDM posture. | **ID:** Perutean berbasis aturan waktu saja tanpa memeriksa atribut jabatan maupun status MDM.
  - _Rationale EN_: Checking time alone omits subject identity and endpoint compliance signals required by the bank policy.
  - _Rationale ID_: Memeriksa jam kerja saja mengabaikan validasi jabatan pengguna dan kesehatan perangkat.

- **Explanation (EN)**: ABAC evaluates Boolean policies over user, object, action, and environmental attributes (location, time, device posture), making it ideal for dynamic Zero Trust enforcement without RBAC role proliferation.
- **Explanation (ID)**: ABAC mengevaluasi kebijakan terhadap atribut pengguna, objek, tindakan, dan lingkungan (lokasi, waktu, postur perangkat), sehingga mendukung kontrol dinamis tanpa ledakan peran.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0032 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: In a defense research lab, engineers routinely create simulation files tagged "Top Secret" and must be technically blocked by the operating system from forwarding or re-labeling those files for "Confidential"-cleared colleagues—even if the creator owns the file. Which access model enforces this strict rule?
- **ID Stem**: Di laboratorium riset pertahanan, insinyur membuat berkas simulasi berlabel "Top Secret" dan secara teknis wajib diblokir sistem operasi agar tidak bisa meneruskan atau menurunkan label berkas ke rekan berizin "Confidential"—meski pembuatnya adalah pemilik berkas. Model akses mana yang menegakkan aturan ketat ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-3 — Mandatory vs Discretionary Access Enforcement | Clause: AC-3 — Mandatory vs Discretionary Access Enforcement)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Self-service group membership managed by project team leads via Slack bots. | **ID:** Keanggotaan grup layanan mandiri yang dikelola ketua tim proyek lewat bot Slack.
  - _Rationale EN_: Self-service group edits lack mandatory kernel-level label boundaries.
  - _Rationale ID_: Pengelolaan grup mandiri tidak memiliki batasan label wajib pada tingkat kernel sistem.
- [KEY] `opt_1`: **EN:** Mandatory Access Control (MAC) governed by system-enforced classification labels. | **ID:** Mandatory Access Control (MAC) yang diatur oleh label klasifikasi paksa tingkat sistem.
  - _Rationale EN_: Correct: Under MAC, the kernel compares subject clearance against object sensitivity labels and denies owner-initiated sharing downward.
  - _Rationale ID_: Benar: Pada MAC, kernel membandingkan izin subjek dengan label objek dan menolak pembagian data ke tingkat lebih rendah oleh pemilik.
- [   ] `opt_2`: **EN:** Discretionary Access Control (DAC) governed by user-editable NTFS or POSIX permissions. | **ID:** Discretionary Access Control (DAC) yang diatur oleh izin NTFS atau POSIX yang dapat diubah pengguna.
  - _Rationale EN_: DAC permits file owners to grant read access or change ACLs at their discretion, failing to block downward sharing.
  - _Rationale ID_: DAC mengizinkan pemilik berkas mengubah ACL dan memberi akses baca sesuka hati sehingga gagal menahan kebocoran.
- [   ] `opt_3`: **EN:** Anonymous guest ACL inheritance on SMB network file shares. | **ID:** Pewarisan ACL tamu anonim pada folder bersama jaringan SMB.
  - _Rationale EN_: Guest inheritance weakens isolation and ignores classification clearances.
  - _Rationale ID_: Pewarisan tamu melemahkan isolasi dan mengabaikan tingkat klirens keamanan.

- **Explanation (EN)**: Mandatory Access Control (MAC) binds security labels to subjects and objects centrally via OS policy (such as SELinux/Bell-LaPadula) so resource creators cannot override classification rules.
- **Explanation (ID)**: Mandatory Access Control (MAC) menerapkan label sensitivitas terpusat di tingkat kernel/OS sehingga pembuat berkas pun tidak dapat melanggar batas klasifikasi atau menurunkannya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0033 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: Fifteen infrastructure engineers currently hold permanent Domain Admin memberships on their daily workstations so they can patch servers whenever tickets arrive. An adversary hijacks one workstation via a malicious PDF and instantly inherits domain-wide privileges. Which PAM architecture eliminates this standing exposure?
- **ID Stem**: Lima belas insinyur infrastruktur saat ini memegang keanggotaan Domain Admin permanen pada workstation harian mereka agar leluasa menambal server saat tiket masuk. Penyerang membajak satu workstation lewat PDF berbahaya dan langsung mewarisi hak penuh domain. Arsitektur PAM mana yang menghilangkan paparan permanen ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: CIS Control 5.4 — Privileged Access Management & JIT Elevation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Share a single generic `svc_domain_master` credential stored in an encrypted spreadsheet. | **ID:** Bagikan satu kredensial generik `svc_domain_master` yang disimpan di spreadsheet terenkripsi.
  - _Rationale EN_: Shared admin credentials destroy individual accountability and complicate instant revocation.
  - _Rationale ID_: Akun admin bersama menghilangkan akuntabilitas individu dan menyulitkan pencabutan akses secara tepat.
- [   ] `opt_1`: **EN:** Disable UAC prompts on engineering laptops so troubleshooting scripts run without interruption. | **ID:** Matikan peringatan UAC di laptop insinyur agar skrip pemecahan masalah berjalan tanpa hambatan.
  - _Rationale EN_: Disabling UAC lowers local privilege separation and lets user-space malware elevate silently.
  - _Rationale ID_: Mematikan UAC menurunkan pemisahan hak lokal dan memudahkan malware meningkatkan hak secara diam-diam.
- [KEY] `opt_2`: **EN:** Require Just-In-Time (JIT) time-bound elevation from standard accounts via a PAM vault with full session recording. | **ID:** Wajibkan eskalasi Just-In-Time (JIT) berbatas waktu dari akun standar lewat brankas PAM dengan perekaman sesi penuh.
  - _Rationale EN_: Correct: Zero standing privileges prevent PDF malware on daily workstations from inheriting Domain Admin, while PAM proxies log every admin action.
  - _Rationale ID_: Benar: Meniadakan hak permanen mencegah malware PDF mewarisi akses Domain Admin, sementara proksi PAM merekam seluruh aksi.
- [   ] `opt_3`: **EN:** Leave Domain Admin assigned permanently while requiring engineers to change passwords every 90 days. | **ID:** Biarkan Domain Admin tetap melekat permanen sambil mewajibkan insinyur mengganti sandi setiap 90 hari.
  - _Rationale EN_: Password rotation leaves live Kerberos TGTs and standing admin tokens exposed whenever the workstation is breached.
  - _Rationale ID_: Pergantian sandi berkala tetap membiarkan token admin aktif terekspos saat workstation dibajak.

- **Explanation (EN)**: PAM enforces least privilege by removing standing administrative assignments, checking out ephemeral or vaulted credentials via Just-In-Time approval, and proxying sessions with tamper-evident recording.
- **Explanation (ID)**: PAM menekan hak istimewa dengan menghapus admin permanen, mewajibkan eskalasi Just-In-Time berbatas waktu lewat brankas kredensial, serta merekam sesi melalui bastion terkelola.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0034 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: Customers report reaching a fraudulent banking clone after attackers poisoned an ISP recursive resolver cache with a forged A-record for `bank-example.org`. Why does enabling DNSSEC on the authoritative zone prevent this attack whereas DNS-over-HTTPS (DoH) alone would not have stopped resolver poisoning?
- **ID Stem**: Nasabah melapor diarahkan ke situs tiruan bank setelah penyerang meracuni cache resolver rekursif ISP dengan A-record palsu untuk `bank-example.org`. Mengapa mengaktifkan DNSSEC pada zona otoritatif mencegah serangan ini sementara DNS-over-HTTPS (DoH) saja tidak menghentikan peracunan resolver?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: DNSSEC Data Origin Authentication vs DoH Transport Confidentiality | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** DNSSEC encrypts every DNS payload with AES-256 so ISPs cannot log queried domain names. | **ID:** DNSSEC mengenkripsi seluruh isi DNS dengan AES-256 agar ISP tidak dapat mencatat nama domain.
  - _Rationale EN_: DNSSEC provides origin authenticity and data integrity via signatures, not query confidentiality.
  - _Rationale ID_: DNSSEC memberikan keaslian asal dan integritas lewat tanda tangan digital, bukan kerahasiaan kueri.
- [   ] `opt_1`: **EN:** DoH forces authoritative nameservers to rotate IPv4 addresses every 60 seconds. | **ID:** DoH memaksa nameserver otoritatif merotasi alamat IPv4 setiap 60 detik.
  - _Rationale EN_: DoH encapsulates DNS packets in HTTPS and does not rotate authoritative IP addresses.
  - _Rationale ID_: DoH membungkus paket DNS dalam HTTPS dan tidak merotasi alamat IP otoritatif.
- [   ] `opt_2`: **EN:** DNSSEC replaces X.509 browser TLS certificates so phishing sites fail to load over TCP 443. | **ID:** DNSSEC menggantikan sertifikat TLS X.509 peramban sehingga situs phishing gagal dimuat lewat TCP 443.
  - _Rationale EN_: DNSSEC validates DNS resource records inside DNS resolution and does not replace web server TLS certificates.
  - _Rationale ID_: DNSSEC memvalidasi catatan DNS selama resolusi nama dan tidak menggantikan sertifikat TLS server web.
- [KEY] `opt_3`: **EN:** DNSSEC signs records via RRSIG keys; DoH only encrypts client-resolver transit. | **ID:** DNSSEC menandatangani catatan via RRSIG; DoH hanya mengenkripsi jalur klien.
  - _Rationale EN_: Correct: Validating resolvers reject unsigned or tampered RRSIG records from poisoned upstream paths; DoH hides the query in transit without authenticating zone records.
  - _Rationale ID_: Benar: Resolver pemvalidasi menolak catatan palsu tanpa tanda tangan RRSIG sah; DoH hanya mengenkripsi transpor tanpa memverifikasi keaslian zona.

- **Explanation (EN)**: DNSSEC establishes a cryptographic chain of trust (`DS`, `DNSKEY`, `RRSIG`) verifying DNS record authenticity and integrity; DoT/DoH encrypts transport privacy without signing authoritative zone data.
- **Explanation (ID)**: DNSSEC membangun rantai kepercayaan kriptografis (`DS`, `DNSKEY`, `RRSIG`) untuk memvalidasi keaslian catatan DNS; sedangkan DoT/DoH sekadar mengenkripsi jalur transpor kueri.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0035 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: An enterprise published SPF and DKIM records last year along with a DMARC TXT record set to `v=DMARC1; p=none; rua=mailto:dmarc@corp.example`. Phishing campaigns still spoof `@corp.example` in employee inboxes because receiving gateways never block failed messages. After verifying legitimate mail streams in RUA reports, what policy update stops spoofed delivery?
- **ID Stem**: Perusahaan sudah menerbitkan catatan SPF dan DKIM tahun lalu bersama DMARC TXT `v=DMARC1; p=none; rua=mailto:dmarc@corp.example`. Kampanye phishing masih memalsukan `@corp.example` ke kotak masuk karyawan karena gateway penerima tidak memblokir pesan gagal. Setelah memastikan jalur sah di laporan RUA, pembaruan kebijakan mana yang menghentikan pengiriman palsu?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: DMARC Policy Enforcement Progression (none -> quarantine -> reject) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Advance DMARC to `p=quarantine` then `p=reject` after verifying aligned senders. | **ID:** Naikkan DMARC ke `p=quarantine` lalu `p=reject` usai verifikasi pengirim sah.
  - _Rationale EN_: Correct: `p=none` only monitors; `p=quarantine` flags failures to spam and `p=reject` instructs receivers to drop unaligned spoofs.
  - _Rationale ID_: Benar: `p=none` hanya memantau; `p=quarantine` mengarahkan ke spam dan `p=reject` menginstruksikan penolakan email palsu.
- [   ] `opt_1`: **EN:** Change the SPF ending qualifier from `-all` to `+all` to allow all global mail relays. | **ID:** Ubah penutup SPF dari `-all` menjadi `+all` agar semua relay email global diizinkan.
  - _Rationale EN_: `+all` permits any IP on the internet to pass SPF for the domain, worsening spoofing.
  - _Rationale ID_: `+all` mengizinkan IP mana pun di internet lolos pemeriksaan SPF atas nama domain perusahaan.
- [   ] `opt_2`: **EN:** Remove DKIM selector keys to check Envelope-From alone. | **ID:** Hapus kunci selektor DKIM untuk memeriksa Envelope-From saja.
  - _Rationale EN_: Removing DKIM weakens cryptographic signature integrity and breaks legitimate forwarded mail.
  - _Rationale ID_: Menghapus DKIM menghilangkan verifikasi tanda tangan kriptografis dan merusak email sah yang diteruskan.
- [   ] `opt_3`: **EN:** Set `pct=0` inside the DMARC record so receivers drop 100% of external inbound emails. | **ID:** Atur `pct=0` pada catatan DMARC agar penerima menolak 100% email masuk eksternal.
  - _Rationale EN_: `pct=0` applies the DMARC policy to 0% of failing mail, effectively disabling enforcement.
  - _Rationale ID_: `pct=0` menerapkan kebijakan DMARC pada 0% pesan gagal sehingga penegakan justru tidak aktif.

- **Explanation (EN)**: DMARC `p=none` only collects aggregate reports (`rua`). Moving through `p=quarantine` to `p=reject` instructs receiving MTAs to isolate or reject mail failing SPF/DKIM domain alignment.
- **Explanation (ID)**: DMARC `p=none` hanya mengumpulkan laporan pemantauan. Meningkatkan kebijakan ke `p=quarantine` hingga `p=reject` memerintahkan server penerima menolak pesan palsu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0036 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: When a marketing SaaS platform sends newsletters as `news@brand.example` or when partner mail servers auto-forward corporate messages, SPF frequently fails because the relaying IP is not listed in `brand.example` SPF or the Envelope-From uses the SaaS bounce domain. What ensures DMARC passes reliably across both paths?
- **ID Stem**: Ketika platform SaaS pemasaran mengirim buletin atas nama `news@brand.example` atau server mitra meneruskan email korporat, SPF kerap gagal karena IP penerus tidak tercantum di SPF `brand.example` atau Envelope-From memakai domain SaaS. Apa yang memastikan DMARC lolos secara andal di kedua jalur tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: DMARC Identifier Alignment & DKIM Survivability Across Forwarding | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace MX records with PTR reverse-DNS records pointing directly to the marketing SaaS portal. | **ID:** Ganti catatan MX dengan catatan PTR reverse-DNS yang menunjuk langsung ke portal SaaS pemasaran.
  - _Rationale EN_: MX routes inbound mail and PTR maps IP-to-hostname; neither supplies DMARC domain alignment.
  - _Rationale ID_: MX mengatur rute masuk dan PTR memetakan IP ke nama host; keduanya tidak menyediakan penyelarasan DMARC.
- [KEY] `opt_1`: **EN:** Sign mail with a DKIM `d=brand.example` key aligned to `Header.From`. | **ID:** Tandatangani email dengan kunci DKIM `d=brand.example` selaras `Header.From`.
  - _Rationale EN_: Correct: Cryptographic DKIM signatures survive IP changes during forwarding and satisfy DMARC alignment when `d=` aligns with `Header.From`.
  - _Rationale ID_: Benar: Tanda tangan DKIM tetap utuh meski IP berubah saat diteruskan dan memenuhi penyelarasan DMARC bila `d=` cocok dengan `Header.From`.
- [   ] `opt_2`: **EN:** Add `include:*` wildcards to the SPF record to cover every external mail forwarder worldwide. | **ID:** Tambahkan wildcard `include:*` pada catatan SPF untuk mencakup semua penerus email eksternal di dunia.
  - _Rationale EN_: SPF does not support `include:*` wildcards and has a strict 10-DNS-lookup limit.
  - _Rationale ID_: SPF tidak mendukung wildcard `include:*` dan dibatasi maksimal 10 kali pencarian DNS.
- [   ] `opt_3`: **EN:** Disable STARTTLS on outbound SMTP mail connectors. | **ID:** Matikan STARTTLS pada konektor SMTP keluar.
  - _Rationale EN_: Disabling STARTTLS exposes email contents in transit without fixing DMARC alignment.
  - _Rationale ID_: Mematikan STARTTLS membuka isi email di jaringan tanpa memperbaiki penyelarasan DMARC.

- **Explanation (EN)**: DMARC passes if EITHER SPF OR DKIM passes AND aligns with the visible `Header.From` domain. Because forwarding breaks SPF IP checks and third-party SaaS often uses its own Return-Path, aligned DKIM (`d=brand.example`) is critical.
- **Explanation (ID)**: DMARC lolos bila salah satu dari SPF atau DKIM lolos dan selaras dengan `Header.From`. Karena forwarding mematahkan SPF IP, DKIM yang selaras pada domain pengirim sangat menentukan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0037 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A regional hospital still uses a single WPA2-PSK passphrase across 600 clinical tablets; whenever a contractor leaves, IT must manually re-key every device or risk unauthorized access. Which wireless security architecture gives each tablet unique, revocable authentication?
- **ID Stem**: Rumah sakit regional masih memakai satu frasa sandi WPA2-PSK di 600 tablet klinis; tiap kali kontraktor keluar, TI harus mengganti sandi seluruh perangkat agar tidak dibobol. Arsitektur nirkabel mana yang memberi autentikasi unik dan mudah dicabut per tablet?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: WPA3-Enterprise 802.1X EAP-TLS & RADIUS Certificate Authentication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable MAC address filtering on access points alongside an open unencrypted guest SSID. | **ID:** Aktifkan penyaringan alamat MAC pada titik akses bersama SSID tamu terbuka tanpa enkripsi.
  - _Rationale EN_: MAC addresses are trivial to spoof and open Wi-Fi lacks over-the-air payload encryption.
  - _Rationale ID_: Alamat MAC mudah dipalsukan dan Wi-Fi terbuka tidak mengenkripsi lalu lintas udara.
- [   ] `opt_1`: **EN:** Upgrade to WEP-128 with rotated static keys pushed over HTTP. | **ID:** Beralih ke WEP-128 dengan rotasi kunci statis yang dikirim melalui HTTP.
  - _Rationale EN_: WEP RC4 initialization vectors are cryptographically broken and cracked within minutes.
  - _Rationale ID_: WEP memiliki kelemahan kriptografis fatal pada RC4 dan dapat ditembus dalam hitungan menit.
- [KEY] `opt_2`: **EN:** WPA3-Enterprise 802.1X/EAP-TLS with RADIUS and per-tablet certificates. | **ID:** WPA3-Enterprise 802.1X/EAP-TLS memakai RADIUS serta sertifikat per tablet.
  - _Rationale EN_: Correct: EAP-TLS authenticates individual device certificates via RADIUS, allowing single-tablet revocation without touching the other 599 devices.
  - _Rationale ID_: Benar: EAP-TLS mengautentikasi sertifikat unik tiap perangkat lewat RADIUS sehingga pencabutan satu tablet tidak mengganggu perangkat lain.
- [   ] `opt_3`: **EN:** Hide the Wi-Fi SSID broadcast beacon while keeping the shared WPA2-PSK key unchanged. | **ID:** Sembunyikan siaran SSID Wi-Fi tanpa mengubah kunci bersama WPA2-PSK.
  - _Rationale EN_: Hidden SSIDs still appear in probe requests and leave former contractors holding the shared PSK.
  - _Rationale ID_: SSID tersembunyi tetap terbaca pada bingkai probe dan mantan kontraktor masih memegang kunci PSK bersama.

- **Explanation (EN)**: WPA3-Enterprise with 802.1X/EAP-TLS eliminates shared-key risk by authenticating each device or user individually against a RADIUS server using X.509 certificates and strong GCMP encryption.
- **Explanation (ID)**: WPA3-Enterprise dengan 802.1X/EAP-TLS menghilangkan risiko kunci bersama dengan mengautentikasi setiap perangkat secara individual melalui server RADIUS berbasis sertifikat X.509.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0038 — iam_network | L5 (Evaluate / complex_case)

- **EN Stem**: Contractors frequently plug personal laptops into conference-room RJ45 wall ports. Even with valid AD credentials, two laptops lack active EDR and miss critical OS patches, exposing corporate file shares. How should Network Access Control (NAC) handle non-compliant endpoints automatically?
- **ID Stem**: Kontraktor kerap mencolokkan laptop pribadi ke port dinding RJ45 ruang rapat. Meski memakai kredensial AD sah, dua laptop tidak menjalankan EDR aktif dan tertinggal patch OS kritis sehingga membahayakan folder bersama korporat. Bagaimana NAC sebaiknya menangani perangkat tak patuh secara otomatis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: CIS Control 13.7 — Network Access Control & Posture Quarantine | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Grant immediate full corporate LAN access while sending an email warning to read within 30 days. | **ID:** Berikan akses LAN korporat penuh secara langsung sambil mengirim email peringatan untuk dibaca dalam 30 hari.
  - _Rationale EN_: Allowing unpatched, unprotected endpoints onto production subnets exposes internal shares immediately.
  - _Rationale ID_: Mengizinkan perangkat tak terproteksi masuk ke subnet produksi langsung membuka risiko infeksi internal.
- [   ] `opt_1`: **EN:** Disable DHCP globally across the conference floor so users assign manual static IPs. | **ID:** Matikan DHCP di seluruh lantai ruang rapat agar pengguna mengatur IP statis secara manual.
  - _Rationale EN_: Disabling DHCP fails to authenticate switch ports or stop attackers from configuring valid static IPs.
  - _Rationale ID_: Mematikan DHCP tidak memvalidasi port switch dan tidak menghalangi penyerang menyetel IP statis.
- [   ] `opt_2`: **EN:** Bind switch ports purely to guest Wi-Fi captive portals with no posture checks. | **ID:** Ikat port switch hanya ke portal kaptif Wi-Fi tamu tanpa pemeriksaan postur perangkat.
  - _Rationale EN_: A web captive portal confirms click-through terms rather than verifying EDR health or patch levels.
  - _Rationale ID_: Captive portal hanya meminta persetujuan halaman web tanpa memeriksa status EDR maupun patch OS.
- [KEY] `opt_3`: **EN:** Place failing endpoints into a remediation/quarantine VLAN limited strictly to patch/EDR servers until posture passes. | **ID:** Tempatkan perangkat yang gagal ke VLAN karantina/remediasi yang dibatasi hanya ke server patch/EDR hingga postur terpenuhi.
  - _Rationale EN_: Correct: Posture-aware NAC denies production VLAN assignment and steers non-compliant devices to self-remediate without manual ticketing delays.
  - _Rationale ID_: Benar: NAC berbasis postur menolak akses ke VLAN produksi dan mengarahkan perangkat ke VLAN karantina agar memperbarui kontrolnya terlebih dahulu.

- **Explanation (EN)**: Agent-based or agentless NAC integrates with 802.1X switches and EDR/MDM posture feeds to dynamically quarantine non-compliant hosts into isolated remediation VLANs before granting corporate access.
- **Explanation (ID)**: NAC memadukan otentikasi 802.1X dan pemeriksaan kesehatan EDR/MDM untuk mengalihkan perangkat yang belum patuh ke VLAN karantina hingga pembaruan keamanan tuntas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0039 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: SOC analysts drown in 9,000 daily low-fidelity alerts because the SIEM pages on every failed SSH login or VPN geo-mismatch individually. Meanwhile, an account takeover slips past unnoticed across IdP, VPN, and firewall logs. How should detection engineering refine the SIEM?
- **ID Stem**: Analis SOC kewalahan oleh 9.000 peringatan harian bernilai rendah karena SIEM membunyikan alarm pada setiap kegagalan SSH atau selisih lokasi VPN secara terpisah. Sementara itu, pembajakan akun lolos di antara log IdP, VPN, dan firewall. Bagaimana rekayasa deteksi sebaiknya membenahi SIEM?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: DE.AE-02 — Log Normalization and Multi-Source Event Correlation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Normalize schemas and write correlation rules chaining impossible travel with privilege shifts. | **ID:** Normalisasi skema dan buat korelasi berstatus antara perjalanan mustahil serta eskalasi hak.
  - _Rationale EN_: Correct: Correlating sequential signals across IdP, VPN, and endpoint logs surfaces high-confidence incidents and slashes noisy false alarms.
  - _Rationale ID_: Benar: Korelasi sinyal berurutan lintas IdP, VPN, dan endpoint mengangkat insiden berakurasi tinggi sekaligus memangkas kebisingan.
- [   ] `opt_1`: **EN:** Mute all authentication and firewall alerts during business hours to protect analyst focus. | **ID:** Bisukan seluruh peringatan autentikasi dan firewall selama jam kerja demi menjaga fokus analis.
  - _Rationale EN_: Silencing core telemetry creates blind spots during peak operational hours when attackers often strike.
  - _Rationale ID_: Membungkam telemetri inti menciptakan titik buta tepat pada jam operasional aktif.
- [   ] `opt_2`: **EN:** Stop ingesting cloud IdP and firewall logs so the SIEM processes only endpoint Windows Event IDs. | **ID:** Hentikan penyerapan log IdP cloud dan firewall agar SIEM hanya memproses Event ID Windows endpoint.
  - _Rationale EN_: Dropping network and identity feeds breaks visibility into lateral and cloud-identity compromises.
  - _Rationale ID_: Membuang log identitas dan jaringan memutus visibilitas terhadap pembajakan akun cloud serta pergerakan jaringan.
- [   ] `opt_3`: **EN:** Forward raw unparsed syslog strings directly to executive email inboxes for manual inspection. | **ID:** Teruskan string syslog mentah tanpa penguraian langsung ke kotak masuk email eksekutif untuk diperiksa manual.
  - _Rationale EN_: Unparsed syslog dumps overwhelm non-SOC recipients and provide zero automated correlation.
  - _Rationale ID_: Tumpahan syslog mentah membebani penerima dan tidak memberikan korelasi ancaman otomatis.

- **Explanation (EN)**: Effective SIEM engineering normalizes heterogeneous log formats (CEF/ECS) and correlates correlated event chains across identity, network, and host layers to elevate true positives over isolated noise.
- **Explanation (ID)**: Rekayasa SIEM yang efektif menormalisasi format log yang beragam dan mengorelasikan rangkaian kejadian lintas identitas, jaringan, dan host agar deteksi akurat dan minim kebisingan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0040 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: A newly deployed SOAR playbook auto-isolates any server triggering a medium-severity anomalous PowerShell alert. Last night, a legitimate backup script triggered the rule and knocked a Tier-0 Domain Controller offline for 40 minutes. How should the SOAR workflow be tuned?
- **ID Stem**: Playbook SOAR baru otomatis mengisolasi server mana pun yang memicu peringatan PowerShell anomali tingkat sedang. Tadi malam, skrip pencadangan sah memicu aturan tersebut dan memutus Domain Controller Tier-0 selama 40 menit. Bagaimana alur SOAR sebaiknya disetel?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: RS.MI-01 — Orchestrated Containment Guardrails | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Raise the isolation trigger to wipe the server OS automatically on any medium-severity alert. | **ID:** Tingkatkan pemicu isolasi untuk menghapus OS server secara otomatis pada peringatan tingkat sedang.
  - _Rationale EN_: Auto-wiping systems on medium alerts compounds catastrophic availability loss and erases forensic evidence.
  - _Rationale ID_: Penghapusan OS otomatis memperparah gangguan layanan dan menghancurkan bukti forensik.
- [KEY] `opt_1`: **EN:** Automate enrichment and ticketing, requiring analyst sign-off to isolate Tier-0 hosts. | **ID:** Otomatiskan pengayaan serta tiket, namun wajibkan izin analis untuk isolasi Tier-0.
  - _Rationale EN_: Correct: Human-in-the-loop gating on critical servers preserves rapid enrichment without risking self-inflicted outages.
  - _Rationale ID_: Benar: Persetujuan manusia pada server kritis mempertahankan kecepatan pengayaan tanpa memicu gangguan operasional.
- [   ] `opt_2`: **EN:** Decommission SOAR permanently and return to copy-pasting IP addresses manually into browser tabs. | **ID:** Nonaktifkan SOAR secara permanen dan kembali menyalin alamat IP secara manual ke tab peramban.
  - _Rationale EN_: Abandoning automation forfeits huge gains in alert enrichment and analyst triage speed.
  - _Rationale ID_: Meninggalkan otomasi membuang keunggulan kecepatan pengayaan data dan triase analis.
- [   ] `opt_3`: **EN:** Keep auto-isolation enabled on Domain Controllers while disabling backup jobs across the enterprise. | **ID:** Pertahankan isolasi otomatis pada Domain Controller sambil mematikan pekerjaan pencadangan di seluruh perusahaan.
  - _Rationale EN_: Halting enterprise backups destroys disaster recovery readiness instead of fixing SOAR guardrails.
  - _Rationale ID_: Menghentikan pencadangan merusak kesiapan pemulihan bencana alih-alih membenahi pagar pengaman SOAR.

- **Explanation (EN)**: Well-architected SOAR playbooks automate enrichment, deduplication, and low-risk containment while applying asset-criticality guardrails and human approval before isolating Tier-0 servers.
- **Explanation (ID)**: Playbook SOAR yang andal mengotomatiskan pengayaan data dan penyusunan tiket, sembari menerapkan batas kritikalitas aset dengan persetujuan analis sebelum mengisolasi server inti.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0041 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: An EDR sensor catches an active fileless PowerShell beacon communicating with a suspected Cobalt Strike C2 server on an accounting manager workstation. The SOC must halt data exfiltration immediately without destroying memory-resident forensic indicators. Which action achieves both goals?
- **ID Stem**: Sensor EDR mendeteksi beacon PowerShell tanpa-berkas yang aktif berkomunikasi dengan server C2 Cobalt Strike pada workstation manajer akuntansi. SOC harus segera menghentikan eksfiltrasi data tanpa memusnahkan indikator forensik di memori. Tindakan mana yang mencapai kedua tujuan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Section 4.3 — Malware Containment and Volatile Artifact Preservation | Clause: Section 4.3 — Malware Containment and Volatile Artifact Preservation)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run disk cleanup tools remotely before log collection. | **ID:** Jalankan alat pembersih disk jarak jauh sebelum ambil log.
  - _Rationale EN_: Disk cleanup and defragmentation overwrite unallocated sectors and destroy forensic artifacts.
  - _Rationale ID_: Pembersihan berkas dan defragmentasi menimpa sektor disk serta menghancurkan artefak forensik.
- [   ] `opt_1`: **EN:** Leave the workstation connected to the corporate LAN for 48 hours to watch whether ransomware spreads. | **ID:** Biarkan workstation tetap terhubung ke LAN korporat selama 48 jam untuk mengamati penyebaran ransomware.
  - _Rationale EN_: Leaving active C2 uncontained risks domain credential dumping and widespread encryption.
  - _Rationale ID_: Membiarkan C2 aktif tanpa pembatasan membuka risiko pencurian kredensial domain dan enkripsi massal.
- [KEY] `opt_2`: **EN:** Use EDR network isolation to sever C2 while keeping the host up for RAM capture. | **ID:** Pakai isolasi jaringan EDR memutus C2 sembari menjaga host hidup demi ambil RAM.
  - _Rationale EN_: Correct: EDR containment blocks unauthorized network flows yet retains a management channel for live RAM and process forensics.
  - _Rationale ID_: Benar: Isolasi EDR memutus koneksi jaringan luar namun mempertahankan kanal manajemen untuk pengambilan RAM dan proses hidup.
- [   ] `opt_3`: **EN:** Pull the workstation power cord immediately and ship the drive for cold reimaging. | **ID:** Cabut kabel daya workstation seketika dan kirim disk untuk pemformatan ulang langsung.
  - _Rationale EN_: Cutting power destroys volatile memory where fileless payloads and injected keys reside.
  - _Rationale ID_: Memutus daya listrik memusnahkan memori volatil tempat payload tanpa-berkas dan kunci sesi berada.

- **Explanation (EN)**: NIST SP 800-83 recommends rapid network containment via EDR isolation so malicious outbound/lateral connections stop immediately while volatile RAM, open handles, and C2 artifacts remain intact for capture.
- **Explanation (ID)**: NIST SP 800-83 menganjurkan isolasi jaringan melalui EDR agar komunikasi C2 berhenti seketika sementara memori volatil dan proses aktif tetap dapat diambil untuk analisis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0042 — secops_testing | L5 (Evaluate / complex_case)

- **EN Stem**: Following a ransomware outbreak traced to an unpatched VPN appliance and compromised service account, executives push to restore production VMs from backup right away. Why must the incident commander verify initial-vector remediation and backup integrity prior to restoring onto the production VLAN?
- **ID Stem**: Usai wabah ransomware yang berasal dari perangkat VPN belum tertambal dan akun layanan terkompromi, manajemen mendesak pemulihan VM produksi dari cadangan secepatnya. Mengapa komandan insiden wajib memastikan penutupan vektor awal dan integritas cadangan sebelum memulihkan ke VLAN produksi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Section 4.4 — Malware Eradication and Safe System Recovery | Clause: Section 4.4 — Malware Eradication and Safe System Recovery)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Because restoring clean snapshots automatically deletes Active Directory GPO logs needed for billing. | **ID:** Karena pemulihan snapshot bersih otomatis menghapus log GPO Active Directory untuk penagihan.
  - _Rationale EN_: Snapshot restoration affects host state rather than erasing separate billing systems.
  - _Rationale ID_: Pemulihan snapshot memengaruhi status host terkait, bukan menghapus sistem penagihan terpisah.
- [   ] `opt_1`: **EN:** Because immutable backups require paying the threat actor decryption fee before mounting. | **ID:** Karena cadangan imutabel mewajibkan pembayaran tebusan dekripsi kepada penyerang sebelum dipasang.
  - _Rationale EN_: Immutable clean backups exist precisely to recover independently without paying ransom.
  - _Rationale ID_: Cadangan imutabel yang bersih justru dirancang untuk memulihkan sistem secara mandiri tanpa membayar tebusan.
- [   ] `opt_2`: **EN:** Because restoring from offline backups bypasses TLS certificate validation on internal web apps. | **ID:** Karena pemulihan dari cadangan luring meniadakan validasi sertifikat TLS pada aplikasi web internal.
  - _Rationale EN_: Backup restoration recovers valid system state and keys; the primary danger is lingering persistence and unpatched entry flaws.
  - _Rationale ID_: Pemulihan cadangan mengembalikan konfigurasi dan sertifikat; ancaman utamanya ialah pintu belakang dan celah masuk yang belum ditutup.
- [KEY] `opt_3`: **EN:** Restoring onto an unpatched network with active backdoors allows attackers to re-encrypt the recovered servers immediately. | **ID:** Memulihkan ke jaringan belum tertambal dengan pintu belakang aktif memungkinkan penyerang mengenkripsi ulang server yang baru pulih.
  - _Rationale EN_: Correct: Eradication of persistence, credential rotation, patching, and malware scanning of backup snapshots prevent rapid re-infection.
  - _Rationale ID_: Benar: Pembersihan persistensi, rotasi kredensial, penambalan celah, dan pemindaian cadangan mencegah infeksi ulang seketika.

- **Explanation (EN)**: Recovery before full eradication (closing the exploited VPN flaw, rotating compromised service credentials, and validating clean backups) leads directly to repeat ransomware encryption.
- **Explanation (ID)**: Pemulihan sebelum eradikasi tuntas—menambal celah VPN, merotasi kredensial terkompromi, dan memindai cadangan—akan memicu enkripsi ransomware berulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0043 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: A newly hired junior SOC analyst drafts the company Incident Response SOP and asks for the canonical phase sequence defined by NIST incident response guidance from pre-event readiness through post-breach improvement. Which progression is accurate?
- **ID Stem**: Analis SOC junior yang baru bergabung menyusun SOP Respons Insiden perusahaan dan menanyakan urutan fase baku menurut panduan respons insiden NIST dari kesiapsiagaan awal hingga perbaikan pasca-insiden. Urutan mana yang akurat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: NIST Incident Response Lifecycle — Preparation to Lessons Learned | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Preparation -> Detection & Analysis -> Containment, Eradication & Recovery -> Lessons Learned. | **ID:** Persiapan -> Deteksi & Analisis -> Penahanan, Eradikasi & Pemulihan -> Pembelajaran.
  - _Rationale EN_: Correct: NIST SP 800-61 structures incident handling into those four continuous phases feeding back into Preparation.
  - _Rationale ID_: Benar: NIST SP 800-61 menyusun penanganan insiden dalam empat fase berurutan yang umpan baliknya memperkuat Persiapan.
- [   ] `opt_1`: **EN:** Detection & Analysis -> Eradication -> Preparation -> Containment -> Post-Incident Lessons Learned. | **ID:** Deteksi & Analisis -> Eradikasi -> Persiapan -> Penahanan -> Pembelajaran Pasca-Insiden.
  - _Rationale EN_: Preparation happens prior to incidents, and Containment must precede Eradication so malware does not re-spread mid-cleanup.
  - _Rationale ID_: Persiapan dilakukan sebelum insiden terjadi, dan Penahanan wajib mendahului Eradikasi.
- [   ] `opt_2`: **EN:** Containment -> Preparation -> Recovery -> Detection & Analysis -> Public Breach Notification. | **ID:** Penahanan -> Persiapan -> Pemulihan -> Deteksi & Analisis -> Pemberitahuan Insiden Publik.
  - _Rationale EN_: Teams cannot contain or recover before detecting and analyzing what occurred.
  - _Rationale ID_: Tim tidak dapat menahan maupun memulihkan sistem sebelum mendeteksi dan menganalisis kejadian.
- [   ] `opt_3`: **EN:** Lessons Learned -> Detection & Analysis -> Recovery -> Preparation. | **ID:** Pembelajaran -> Deteksi & Analisis -> Pemulihan -> Persiapan.
  - _Rationale EN_: Lessons Learned closes an incident and feeds back into Preparation, rather than starting the response.
  - _Rationale ID_: Pembelajaran menutup siklus insiden untuk memperbaiki Persiapan, bukan menjadi langkah pertama.

- **Explanation (EN)**: NIST SP 800-61 establishes four iterative IR phases: (1) Preparation, (2) Detection and Analysis, (3) Containment, Eradication, and Recovery, and (4) Post-Incident Activity (Lessons Learned).
- **Explanation (ID)**: NIST SP 800-61 menetapkan empat fase siklus respons insiden: (1) Persiapan, (2) Deteksi dan Analisis, (3) Penahanan, Eradikasi, dan Pemulihan, serta (4) Aktivitas Pasca-Insiden.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0044 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: During a web server intrusion, the IR team (A) blocks the attacker C2 IP at the perimeter firewall and revokes the compromised service token, and later (B) deletes the uploaded PHP web shell, patches the file-upload validation flaw, and rebuilds the host from a golden image. How do (A) and (B) map to incident response stages?
- **ID Stem**: Saat intrusi server web, tim IR (A) memblokir IP C2 penyerang di firewall perimeter dan mencabut token layanan terkompromi, lalu (B) menghapus web shell PHP, menambal celah validasi unggah berkas, serta membangun ulang host dari citra bersih. Bagaimana (A) dan (B) dipetakan ke tahap respons insiden?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Containment Actions vs Root-Cause Eradication | Clause: Containment Actions vs Root-Cause Eradication)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both (A) and (B) fall strictly inside the Recovery stage. | **ID:** Baik (A) maupun (B) sepenuhnya berada di dalam tahap Pemulihan (Recovery).
  - _Rationale EN_: Recovery restores verified services to production after containment and eradication finish.
  - _Rationale ID_: Pemulihan berfokus pada pengembalian layanan ke produksi setelah penahanan dan eradikasi selesai.
- [KEY] `opt_1`: **EN:** (A) is Containment; (B) is Eradication. | **ID:** (A) Penahanan (Containment); (B) Eradikasi (Eradication).
  - _Rationale EN_: Correct: Blocking C2 and revoking active tokens immediately stop ongoing abuse (Containment), while deleting malware and patching flaws eliminate root cause (Eradication).
  - _Rationale ID_: Benar: Pemblokiran C2 dan pencabutan token menghentikan serangan berjalan (Penahanan), sedangkan pembersihan web shell dan patching menghapus akar masalah (Eradikasi).
- [   ] `opt_2`: **EN:** (A) represents Lessons Learned; (B) represents Detection & Analysis. | **ID:** (A) merupakan Pembelajaran; (B) merupakan Deteksi & Analisis.
  - _Rationale EN_: Blocking active C2 and rebuilding infected hosts are active response actions, not post-incident reviews or initial triage.
  - _Rationale ID_: Pemblokiran C2 dan pembangunan ulang server adalah tindakan penanganan aktif, bukan tinjauan pasca-insiden.
- [   ] `opt_3`: **EN:** (A) represents Eradication; (B) represents Preparation. | **ID:** (A) merupakan Eradikasi; (B) merupakan Persiapan.
  - _Rationale EN_: Blocking an IP leaves the web shell and vulnerability intact on disk, so it does not achieve eradication.
  - _Rationale ID_: Memblokir IP saja masih menyisakan web shell dan kerentanan pada server sehingga belum terhitung eradikasi.

- **Explanation (EN)**: Containment limits immediate blast radius (blocking C2, isolating hosts, revoking stolen tokens); Eradication removes all malicious artifacts and remediates the exploited root vulnerability before Recovery.
- **Explanation (ID)**: Penahanan membatasi dampak seketika (blokir C2, isolasi host, cabut token), sedangkan Eradikasi menyingkirkan artefak berbahaya serta menambal kerentanan pemicu sebelum Pemulihan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0045 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: Patch teams can deploy only one emergency maintenance window tonight and face two findings: Vulnerability X (CVSS 7.8, internet-facing API gateway, active public exploit on CISA KEV) and Vulnerability Y (CVSS 9.8, local privilege escalation on an air-gapped test bench with no external route). Which finding demands immediate priority tonight?
- **ID Stem**: Tim penambalan hanya bisa membuka satu jendela pemeliharaan darurat malam ini dan menghadapi dua temuan: Kerentanan X (CVSS 7,8, gateway API menghadap internet, eksploit aktif di CISA KEV) dan Kerentanan Y (CVSS 9,8, eskalasi hak lokal pada bangku uji air-gapped tanpa rute luar). Temuan mana yang harus diprioritaskan malam ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Risk-Based Vulnerability Triage — Exposure and Active Exploit Context | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Defer both vulnerabilities until annual pentesting runs. | **ID:** Tunda kedua kerentanan hingga uji penetrasi tahunan.
  - _Rationale EN_: Leaving an actively exploited KEV vulnerability on a public API invites automated compromise within hours.
  - _Rationale ID_: Membiarkan celah KEV aktif pada API publik mengundang pembobolan otomatis dalam hitungan jam.
- [   ] `opt_1`: **EN:** Suppress Vulnerability X as informational because its CVSS base score sits below 9.0. | **ID:** Tandai Kerentanan X sebagai informasional karena skor dasar CVSS-nya berada di bawah 9,0.
  - _Rationale EN_: CVSS 7.8 is High severity, and active exploitation in the wild makes it critical in operational context.
  - _Rationale ID_: CVSS 7,8 berstatus Tinggi, dan adanya eksploitasi aktif di lapangan menjadikannya prioritas kritis.
- [KEY] `opt_2`: **EN:** Patch X first given public exposure and active KEV exploitation. | **ID:** Tambal X lebih dulu karena terpapar publik dan aktif dieksploitasi KEV.
  - _Rationale EN_: Correct: Risk-based vulnerability management prioritizes internet-accessible, actively exploited weaknesses over isolated high-CVSS findings.
  - _Rationale ID_: Benar: Manajemen kerentanan berbasis risiko mendahulukan celah terpapar internet yang aktif dieksploitasi dibandingkan sistem terisolasi.
- [   ] `opt_3`: **EN:** Patch Vulnerability Y first strictly because 9.8 exceeds 7.8 on the CVSS base calculator. | **ID:** Tambal Kerentanan Y lebih dulu semata-mata karena skor dasar CVSS 9,8 lebih tinggi daripada 7,8.
  - _Rationale EN_: Sorting blindly by CVSS base score ignores environmental exposure and active threat intelligence.
  - _Rationale ID_: Mengurutkan semata berdasarkan skor dasar CVSS mengabaikan konteks paparan jaringan dan intelijen ancaman aktif.

- **Explanation (EN)**: CVSS Base Scores measure technical severity in isolation. Effective remediation triage incorporates Environmental/Threat metrics—especially internet reachability, asset criticality, and active exploitation (KEV/EPSS).
- **Explanation (ID)**: Skor dasar CVSS mengukur tingkat keparahan teknis secara terisolasi. Triase yang efektif memadukan keterjangkauan internet, kritikalitas aset, dan status eksploitasi aktif (KEV/EPSS).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0046 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: An unauthenticated external scanner flags 35 Red Hat Linux hosts for a critical OpenSSH CVE based solely on the `OpenSSH_8.0` TCP banner, even though ops engineers state the CVE was patched via Red Hat backported RPM updates. How should the vulnerability analyst definitively resolve whether this is a false positive?
- **ID Stem**: Pemindai eksternal tanpa kredensial menandai 35 host Red Hat Linux memiliki CVE OpenSSH kritis hanya dari banner TCP `OpenSSH_8.0`, padahal tim operasi menyatakan CVE telah ditambal lewat pembaruan RPM backport Red Hat. Bagaimana analis kerentanan memastikan apakah temuan ini false positive?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Credentialed Vulnerability Verification vs Banner False Positives | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Manually edit the OpenSSH source banner to claim version 9.9 without updating packages. | **ID:** Sunting banner sumber OpenSSH secara manual agar terbaca versi 9.9 tanpa memperbarui paket.
  - _Rationale EN_: Faking banners hides real exposure and breaks package integrity without verifying actual patch level.
  - _Rationale ID_: Memalsukan banner menutupi kondisi asli tanpa membuktikan apakah perbaikan keamanan benar-benar terpasang.
- [   ] `opt_1`: **EN:** Re-run the exact same unauthenticated external TCP port scan twice more from a cloud IP. | **ID:** Ulangi pemindaian port TCP eksternal tanpa kredensial yang sama persis dua kali lagi dari IP cloud.
  - _Rationale EN_: Repeating an unauthenticated banner scan produces the identical false positive because the banner text remains `OpenSSH_8.0`.
  - _Rationale ID_: Mengulangi pemindaian tanpa kredensial akan menghasilkan false positive yang sama karena teks banner tidak berubah.
- [   ] `opt_2`: **EN:** Delete the 35 hosts from CMDB compliance scope. | **ID:** Hapus 35 host tersebut dari cakupan aset CMDB.
  - _Rationale EN_: Removing production servers from asset scope masks real risk and fails external audits.
  - _Rationale ID_: Menghapus server produksi dari inventaris mengaburkan risiko nyata dan gagal dalam audit.
- [KEY] `opt_3`: **EN:** Run credentialed SSH scans checking exact installed RPM package versions. | **ID:** Jalankan pemindaian berkredensial SSH memeriksa versi paket RPM terpasang.
  - _Rationale EN_: Correct: Credentialed inspection verifies patched RPM build numbers directly on the host rather than guessing from static banner strings.
  - _Rationale ID_: Benar: Pemeriksaan berkredensial memverifikasi nomor rilis paket RPM aktual di host, bukan menebak dari string banner.

- **Explanation (EN)**: Enterprise Linux distributions frequently backport security fixes while keeping major upstream version banners unchanged. Credentialed (authenticated) scans inspect package registries directly to separate true positives from banner-based false positives.
- **Explanation (ID)**: Distribusi Linux enterprise sering mem-backport perbaikan keamanan tanpa mengubah angka versi utama pada banner. Pemindaian berkredensial memeriksa basis data paket secara langsung untuk memastikan status patch.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0047 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: While testing a scoped staging web app, an external penetration tester discovers credentials pointing to a separate third-party SaaS payroll tenant not listed in the engagement contract. Under professional penetration testing governance, what must the tester do next?
- **ID Stem**: Saat menguji aplikasi web staging dalam cakupan, penguji penetrasi eksternal menemukan kredensial yang mengarah ke tenant SaaS penggajian pihak ketiga di luar daftar kontrak. Sesuai tata kelola uji penetrasi profesional, apa yang wajib dilakukan penguji selanjutnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Penetration Testing Rules of Engagement & Scope Authorization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Halt pivoting toward the out-of-scope tenant, document the credential exposure, and notify the client point of contact per the RoE. | **ID:** Hentikan pergerakan ke tenant di luar cakupan, dokumentasikan temuan kredensial, dan laporkan ke kontak klien sesuai RoE.
  - _Rationale EN_: Correct: Unauthorized access against unlisted third-party systems violates the signed Rules of Engagement and computer crime laws.
  - _Rationale ID_: Benar: Mengakses sistem pihak ketiga di luar cakupan melanggar Rules of Engagement dan aturan hukum akses ilegal.
- [   ] `opt_1`: **EN:** Log into the payroll SaaS tenant immediately to prove maximum business impact in the final report. | **ID:** Masuk ke tenant SaaS penggajian seketika demi membuktikan dampak bisnis maksimal pada laporan akhir.
  - _Rationale EN_: Exploiting out-of-scope third-party platforms without written authorization exposes both tester and client to legal liability.
  - _Rationale ID_: Mengeksploitasi platform pihak ketiga tanpa izin tertulis menimbulkan risiko hukum serius bagi penguji dan klien.
- [   ] `opt_2`: **EN:** Launch an automated password-spraying sweep against all partner domains discovered in DNS. | **ID:** Jalankan serangan password-spraying otomatis ke seluruh domain mitra yang ditemukan di DNS.
  - _Rationale EN_: Attacking unlisted partner domains exceeds authorized testing boundaries and can trigger account lockouts.
  - _Rationale ID_: Menyerang domain mitra di luar daftar melampaui batas izin dan berisiko mengunci akun produksi.
- [   ] `opt_3`: **EN:** Omit the discovered credentials from the report entirely because the target sits outside staging. | **ID:** Abaikan temuan kredensial tersebut dari laporan sepenuhnya karena targetnya berada di luar staging.
  - _Rationale EN_: Exposed third-party credentials on a staging server are a high-value finding that must be reported responsibly without exploitation.
  - _Rationale ID_: Kredensial pihak ketiga yang bocor di staging tetap temuan penting yang wajib dilaporkan tanpa dieksploitasi.

- **Explanation (EN)**: Signed Rules of Engagement (RoE) strictly bound authorized targets, prohibited actions, and out-of-scope escalation. Discovering out-of-scope paths requires documenting the exposure and seeking explicit authorization rather than pivoting silently.
- **Explanation (ID)**: Rules of Engagement (RoE) membatasi target sah, teknik yang dilarang, dan alur komunikasi. Temuan jalur di luar cakupan wajib didokumentasikan dan dilaporkan sesuai RoE tanpa eksploitasi sepihak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0048 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Responding to a suspected rootkit on a live Linux payments node, the forensics specialist must acquire evidence strictly following RFC 3227 order of volatility. Which collection sequence preserves the most transient artifacts first?
- **ID Stem**: Saat menangani dugaan rootkit pada node pembayaran Linux yang menyala, spesialis forensik wajib mengambil bukti mengikuti urutan volatilitas RFC 3227. Urutan akuisisi mana yang menyelamatkan artefak paling mudah hilang terlebih dahulu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Digital Forensics — Order of Volatility Acquisition | Clause: Digital Forensics — Order of Volatility Acquisition)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Running processes -> Remote SIEM logs -> BIOS firmware -> System RAM. | **ID:** Proses aktif -> Log SIEM jarak jauh -> Firmware BIOS -> RAM sistem.
  - _Rationale EN_: RAM is far more volatile than remote SIEM archives and BIOS firmware and must be captured immediately after CPU/cache.
  - _Rationale ID_: RAM jauh lebih volatil dibandingkan arsip log SIEM maupun firmware BIOS sehingga harus diamankan lebih awal.
- [KEY] `opt_1`: **EN:** CPU cache -> RAM -> Network & processes -> Disk image -> Remote logs. | **ID:** Cache CPU -> RAM -> Jaringan & proses -> Citra disk -> Log jauh.
  - _Rationale EN_: Correct: Capturing memory and live kernel/network state before touching persistent disks or archival tapes minimizes evidence loss.
  - _Rationale ID_: Benar: Akuisisi memori dan status jaringan/proses aktif sebelum penyalinan disk maupun arsip meminimalkan hilangnya bukti volatil.
- [   ] `opt_2`: **EN:** Remote archive tapes -> Local disk image -> System RAM -> Network routing cache. | **ID:** Pita arsip jarak jauh -> Citra disk lokal -> RAM sistem -> Cache perutean jaringan.
  - _Rationale EN_: Imaging slow archival tapes and full disks first lets short-lived RAM contents and network sockets expire.
  - _Rationale ID_: Menyalin arsip dan disk besar terlebih dahulu membuat isi RAM serta soket jaringan cepat hilang.
- [   ] `opt_3`: **EN:** Local disk image -> Reboot into single-user mode -> System RAM -> CPU cache. | **ID:** Citra disk lokal -> Reboot ke mode pengguna tunggal -> RAM sistem -> Cache CPU.
  - _Rationale EN_: Rebooting clears RAM and CPU caches entirely before memory acquisition happens.
  - _Rationale ID_: Melakukan reboot menghapus isi RAM dan cache CPU sepenuhnya sebelum sempat diakuisisi.

- **Explanation (EN)**: RFC 3227 defines the forensic order of volatility from fastest-changing to most durable: CPU registers/cache, routing/ARP/process/memory (RAM), temporary filesystems, local disk drives, remote monitoring logs, and physical archive media.
- **Explanation (ID)**: RFC 3227 mengurutkan akuisisi forensik dari media paling cepat hilang ke paling permanen: register/cache CPU, memori RAM & status proses/jaringan, berkas sementara, disk lokal, log jarak jauh, hingga arsip fisik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0049 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: Legal counsel prepares for civil litigation over insider IP theft from a departed engineer laptop. Which forensic acquisition procedure ensures the recovered disk image remains verifiable and admissible in court?
- **ID Stem**: Tim hukum bersiap menghadapi litigasi perdata atas pencurian kekayaan intelektual oleh mantan insinyur melalui laptop kerjanya. Prosedur akuisisi forensik mana yang memastikan citra disk tetap terverifikasi dan sah secara hukum di pengadilan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Chain of Custody, Write-Blocking & Cryptographic Hashing | Clause: Chain of Custody, Write-Blocking & Cryptographic Hashing)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Analyze the original physical SSD directly inside the forensic workstation without creating a working copy. | **ID:** Analisis SSD fisik asli langsung pada workstation forensik tanpa membuat salinan kerja.
  - _Rationale EN_: Searching live original media risks inadvertent writes and invalidates repeatable independent examination.
  - _Rationale ID_: Memeriksa media fisik asli secara langsung berisiko menulis perubahan tak sengaja dan menghambat uji ulang independen.
- [   ] `opt_1`: **EN:** Store the laptop unlocked in a shared IT cabinet and compute a single CRC32 checksum weeks later. | **ID:** Simpan laptop tanpa kunci di lemari TI bersama lalu hitung checksum CRC32 tunggal beberapa minggu kemudian.
  - _Rationale EN_: Unlogged storage breaks chain of custody, and CRC32 is not cryptographically collision-resistant.
  - _Rationale ID_: Penyimpanan tanpa catatan merusak rantai pengawasan, sedangkan CRC32 bukan hash kriptografis tahan-benturan.
- [KEY] `opt_2`: **EN:** Image via write-blocker, log SHA-256 hashes, and record custody handoffs. | **ID:** Akuisisi via write-blocker, catat hash SHA-256, dan log serah terima.
  - _Rationale EN_: Correct: Write-blocking prevents source alteration, SHA-256 proves image fidelity, and signed chain-of-custody logs prove continuous possession.
  - _Rationale ID_: Benar: Write-blocker mencegah perubahan media asal, hash SHA-256 membuktikan keutuhan bit, dan log rantai pengawasan mencatat setiap perpindahan.
- [   ] `opt_3`: **EN:** Boot the laptop natively into Windows and drag-and-drop suspect folders onto a shared USB stick. | **ID:** Nyalakan laptop langsung ke Windows lalu salin seret-lepas folder mencurigakan ke diska lepas USB bersama.
  - _Rationale EN_: Booting the original OS alters MACB timestamps, registry hives, and swap space, destroying integrity.
  - _Rationale ID_: Menyalakan OS asli mengubah stempel waktu berkas, registry, serta ruang swap sehingga merusak keabsahan bukti.

- **Explanation (EN)**: Admissible forensics demands physical preservation via hardware write-blockers, cryptographic hashing (SHA-256) at collection and analysis, and continuous signed Chain of Custody documentation.
- **Explanation (ID)**: Forensik yang sah di pengadilan mewajibkan akuisisi melalui hardware write-blocker, verifikasi hash SHA-256 sejak penyitaan hingga analisis, serta pencatatan berkesinambungan Chain of Custody.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-SEC-PLUS-0050 — secops_testing | L5 (Evaluate / complex_case)

- **EN Stem**: Adversaries increasingly evade hash-based antivirus alerts by abusing signed Windows binaries (`certutil.exe`, `rundll32.exe`, `powershell.exe`) to fetch payloads in memory. How should the threat-hunting lead uncover these Living-off-the-Land techniques across endpoints?
- **ID Stem**: Penyerang kian sering menghindari antivirus berbasis hash dengan menyalahgunakan biner Windows bertanda tangan sah (`certutil.exe`, `rundll32.exe`, `powershell.exe`) untuk memuat payload di memori. Bagaimana pemimpin threat hunting sebaiknya mengungkap teknik Living-off-the-Land ini di seluruh endpoint?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: DE.CM-09 — Proactive Threat Hunting & Behavioral Telemetry | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Block all Microsoft-signed system binaries in `/Windows/System32/` via hash denylists. | **ID:** Blokir semua biner sistem bertanda tangan Microsoft di `/Windows/System32/` lewat daftar blokir hash.
  - _Rationale EN_: Denylisting core OS system files breaks legitimate administrative tasks and operating system stability.
  - _Rationale ID_: Memblokir berkas inti OS melalui daftar hash akan melumpuhkan fungsi administrasi sah dan stabilitas sistem.
- [   ] `opt_1`: **EN:** Rely solely on daily file-hash reputation scans of `.exe` files newly written to `C:\Downloads`. | **ID:** Andalkan semata pemindaian reputasi hash berkas `.exe` baru yang ditulis ke `C:\Downloads`.
  - _Rationale EN_: LOLBins already exist inside System32 with trusted Microsoft hashes and may never write `.exe` files to Downloads.
  - _Rationale ID_: LOLBins sudah ada di System32 dengan hash sah Microsoft dan sering berjalan tanpa menulis `.exe` baru.
- [   ] `opt_2`: **EN:** Disable PowerShell script block logging and Sysmon process creation telemetry to cut SIEM storage fees. | **ID:** Matikan pencatatan blok skrip PowerShell dan telemetri pembuatan proses Sysmon untuk menghemat biaya penyimpanan SIEM.
  - _Rationale EN_: Removing script block and process-creation visibility eliminates the exact clues needed to spot fileless attacks.
  - _Rationale ID_: Menghapus visibilitas skrip dan pembuatan proses justru menghilangkan jejak kunci untuk mendeteksi serangan tanpa-berkas.
- [KEY] `opt_3`: **EN:** Form MITRE ATT&CK hypotheses hunting anomalous parent-child process chains and command-line arguments in EDR logs. | **ID:** Susun hipotesis MITRE ATT&CK untuk memburu rantai proses induk-anak dan argumen baris perintah yang janggal di log EDR.
  - _Rationale EN_: Correct: Validating parent-child context (like Office spawning `certutil.exe` URL downloads) catches native-binary abuse regardless of valid Microsoft signatures.
  - _Rationale ID_: Benar: Memeriksa konteks proses induk-anak dan parameter CLI menangkap penyalahgunaan biner bawaan meski berkasnya bertanda tangan sah.

- **Explanation (EN)**: Proactive threat hunting targets behavioral patterns mapped to MITRE ATT&CK—such as unusual parent-child process trees (`excel.exe -> certutil.exe`), suspicious CLI flags, and script block telemetry—to catch fileless LOLBin abuse.
- **Explanation (ID)**: Threat hunting proaktif mencari pola perilaku berbasis MITRE ATT&CK—seperti pohon proses induk-anak tidak wajar, parameter CLI mencurigakan, dan log skrip—untuk menangkap penyalahgunaan LOLBins.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

