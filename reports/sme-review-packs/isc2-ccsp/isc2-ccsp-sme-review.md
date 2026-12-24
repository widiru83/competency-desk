# SME Offline Review Sheet — ISC2-CCSP (v1.3.0)

- **Generated**: `2026-12-24T06:45:22.371Z`
- **Package Version**: `v1.3.0`
- **Package SHA-256**: `26b56a31034050dc5c484ef52ef3b87236462c07e1d18bc86802c913112589f5`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## ISC2-CCSP-0001 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: An enterprise migrates legacy billing workloads onto IaaS virtual machines and assumes the cloud provider will automatically patch the guest Linux kernel and configure S3 bucket policies. Why is this assumption dangerous under the Cloud Shared Responsibility Model?
- **ID Stem**: Sebuah perusahaan memigrasi beban kerja penagihan lama ke mesin virtual IaaS dan menganggap penyedia cloud otomatis menambal kernel Linux tamu serta mengatur kebijakan bucket S3. Mengapa asumsi ini berbahaya dalam Model Tanggung Jawab Bersama Cloud?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Cloud Security — Shared Responsibility Model | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** IaaS providers forbid modifying host firewall rules. | **ID:** Penyedia IaaS melarang perubahan aturan firewall host.
  - _Rationale EN_: IaaS gives customers full control and responsibility over host firewalls and workload agents.
  - _Rationale ID_: IaaS justru memberi kendali dan tanggung jawab penuh kepada pelanggan atas firewall host dan agen.
- [   ] `opt_1`: **EN:** Cloud providers assume legal liability for all customer data breaches regardless of service model. | **ID:** Penyedia cloud menanggung tanggung jawab hukum seluruh kebocoran data tanpa memandang model layanan.
  - _Rationale EN_: Data governance, classification, and configuration accountability always remain with the cloud customer.
  - _Rationale ID_: Akuntabilitas tata kelola data dan konfigurasi keamanan selalu melekat pada pelanggan cloud.
- [   ] `opt_2`: **EN:** Guest OS vulnerabilities cannot be exploited inside virtualized cloud hypervisor environments. | **ID:** Kerentanan OS tamu tidak dapat dieksploitasi di dalam lingkungan hypervisor cloud tervirtualisasi.
  - _Rationale EN_: Unpatched guest OS software remains fully exploitable over network and application interfaces.
  - _Rationale ID_: Perangkat lunak OS tamu yang belum ditambal tetap rentan dieksploitasi melalui jaringan dan aplikasi.
- [KEY] `opt_3`: **EN:** In IaaS, the customer owns guest OS patching, IAM, and data security. | **ID:** Pada IaaS, pelanggan mengelola tambalan OS tamu, IAM, dan data.
  - _Rationale EN_: Correct: The CSP secures the physical facility, hardware, and hypervisor, while the customer secures guest OS and above.
  - _Rationale ID_: Benar: Penyedia cloud mengamankan fisik dan hypervisor, sedangkan pelanggan mengamankan OS tamu hingga data.

- **Explanation (EN)**: Under the Cloud Shared Responsibility Model, the Cloud Service Provider (CSP) secures the infrastructure "of" the cloud (facilities, physical hosts, hypervisor), whereas in IaaS the customer secures everything "in" the cloud (guest OS, network controls, IAM, applications, and data).
- **Explanation (ID)**: Dalam Cloud Shared Responsibility Model, penyedia cloud mengamankan infrastruktur fisik hingga hypervisor, sedangkan pada IaaS pelanggan wajib mengamankan OS tamu, jaringan virtual, IAM, aplikasi, dan data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0002 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: Following adoption of an enterprise SaaS CRM platform, an IT manager proposes dismantling internal access reviews because "the SaaS vendor handles security." Which responsibility strictly remains with the customer organization?
- **ID Stem**: Setelah mengadopsi platform CRM SaaS perusahaan, seorang manajer TI mengusulkan penghapusan tinjauan akses internal karena "vendor SaaS sudah mengurus keamanan". Tanggung jawab mana yang tetap melekat pada organisasi pelanggan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Cloud Security — SaaS Customer Responsibilities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Data classification, access provisioning, MFA, and sharing governance. | **ID:** Klasifikasi data, provisi akses, MFA, dan tata kelola berbagi.
  - _Rationale EN_: Correct: Customers always retain accountability for identity governance, data sensitivity, and tenant configuration.
  - _Rationale ID_: Benar: Pelanggan selalu memegang akuntabilitas atas tata kelola identitas, sensitivitas data, dan konfigurasi tenant.
- [   ] `opt_1`: **EN:** Replacing failed physical SSDs inside vendor racks. | **ID:** Mengganti SSD fisik yang rusak di rak vendor SaaS.
  - _Rationale EN_: Physical hardware maintenance is entirely the SaaS provider’s responsibility.
  - _Rationale ID_: Pemeliharaan perangkat keras fisik sepenuhnya merupakan tanggung jawab penyedia SaaS.
- [   ] `opt_2`: **EN:** Patching the underlying container orchestration engine hosting the multi-tenant SaaS. | **ID:** Menambal mesin orkestrasi kontainer dasar yang menjalankan SaaS multi-tenant.
  - _Rationale EN_: Platform and runtime patching belong to the SaaS provider.
  - _Rationale ID_: Penambalan platform dan runtime berada di pihak penyedia SaaS.
- [   ] `opt_3`: **EN:** Managing perimeter HVAC cooling and biometric badge gates at the provider’s colocation facility. | **ID:** Mengelola pendingin HVAC dan gerbang lencana biometrik di fasilitas pusat data penyedia.
  - _Rationale EN_: Physical facility security is managed solely by the CSP.
  - _Rationale ID_: Keamanan fasilitas fisik dikelola sepenuhnya oleh penyedia cloud.

- **Explanation (EN)**: Regardless of whether an organization uses IaaS, PaaS, or SaaS, the cloud customer can never outsource accountability for data classification, user access/IAM governance, or endpoint/client security.
- **Explanation (ID)**: Terlepas dari model IaaS, PaaS, maupun SaaS, pelanggan cloud tidak pernah dapat mengalihkan akuntabilitas atas klasifikasi data, tata kelola identitas pengguna, dan konfigurasi berbagi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0003 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: During vendor due diligence for a regulated healthcare cloud platform, a SaaS startup submits a SOC 2 Type I report dated last Tuesday. Why should the security architect still require a SOC 2 Type II report before production onboarding?
- **ID Stem**: Saat uji tuntas vendor untuk platform cloud kesehatan teregulasi, sebuah startup SaaS menyerahkan laporan SOC 2 Tipe I tertanggal Selasa lalu. Mengapa arsitek keamanan tetap harus meminta laporan SOC 2 Tipe II sebelum penggunaan produksi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Assessment and Testing — Third-Party Audit & SOC 2 | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Type I is self-signed by sales without CPA audits. | **ID:** Tipe I ditandatangani sales tanpa audit akuntan publik.
  - _Rationale EN_: Both SOC 2 Type I and Type II are issued by independent licensed CPA/audit firms.
  - _Rationale ID_: Baik SOC 2 Tipe I maupun Tipe II diterbitkan oleh auditor independen berlisensi.
- [KEY] `opt_1`: **EN:** Type I checks design at one date; Type II tests effectiveness over months. | **ID:** Tipe I menguji desain satu tanggal; Tipe II menguji operasi berbulan-bulan.
  - _Rationale EN_: Correct: Only SOC 2 Type II provides independent evidence that controls actually operated consistently over time.
  - _Rationale ID_: Benar: Hanya SOC 2 Tipe II yang memberi bukti independen bahwa kontrol berjalan konsisten sepanjang periode.
- [   ] `opt_2`: **EN:** Type I reports exclusively cover physical cabling while Type II covers software licensing fees. | **ID:** Laporan Tipe I khusus membahas pengkabelan fisik sedangkan Tipe II membahas biaya lisensi perangkat lunak.
  - _Rationale EN_: Both Type I and Type II evaluate Trust Services Criteria; they differ in point-in-time vs period testing.
  - _Rationale ID_: Keduanya menilai Trust Services Criteria; perbedaannya pada pengujian sesaat versus periode berkelanjutan.
- [   ] `opt_3`: **EN:** Type II reports legally transfer all regulatory breach fines from the healthcare customer to the auditor. | **ID:** Laporan Tipe II secara hukum memindahkan seluruh denda kebocoran regulasi dari pelanggan ke auditor.
  - _Rationale EN_: Audit reports provide assurance evidence; they do not transfer statutory liability to CPA firms.
  - _Rationale ID_: Laporan audit memberi keyakinan kontrol, bukan memindahkan tanggung jawab hukum ke firma auditor.

- **Explanation (EN)**: A SOC 2 Type I report attests only to whether controls are suitably designed as of a specific date. A SOC 2 Type II report tests whether those controls operated effectively across an observation window (typically 6–12 months).
- **Explanation (ID)**: Laporan SOC 2 Tipe I hanya menilai kesesuaian desain kontrol pada satu tanggal tertentu, sedangkan SOC 2 Tipe II menguji efektivitas operasional kontrol selama jendela waktu 6–12 bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0004 — governance_risk | L4 (Evaluate / short_case)

- **EN Stem**: An overseas civil litigant serves a subpoena directly on a multinational’s regional IT team demanding cloud email archives hosted in a strict data-protection jurisdiction. What is the proper governance response?
- **ID Stem**: Pihak berperkara perdata di luar negeri mengirimkan surat panggilan langsung ke tim TI regional perusahaan multinasional untuk meminta arsip email cloud yang berada di yurisdiksi dengan hukum privasi ketat. Apa respons tata kelola yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security and Risk Management — Legal, Regulatory, and eDiscovery | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Purge matching email threads overnight to skip discovery. | **ID:** Hapus utas email terkait semalaman demi menghindari eDiscovery.
  - _Rationale EN_: Deleting records after receiving notice of litigation constitutes unlawful spoliation of evidence.
  - _Rationale ID_: Menghapus data setelah menerima pemberitahuan sengketa merupakan perusakan barang bukti yang ilegal.
- [   ] `opt_1`: **EN:** Ask the cloud provider’s Tier-1 support desk to arbitrate international treaty conflicts. | **ID:** Meminta meja dukungan Tier-1 penyedia cloud untuk menengahi konflik perjanjian internasional.
  - _Rationale EN_: CSP support desks cannot make legal determinations for customer-owned data.
  - _Rationale ID_: Dukungan teknis penyedia cloud tidak berwenang mengambil keputusan hukum atas data pelanggan.
- [KEY] `opt_2`: **EN:** Apply an immutable legal hold and escalate to counsel for lawful handling. | **ID:** Terapkan legal hold imutabel dan eskalasikan ke penasihat hukum.
  - _Rationale EN_: Correct: Preserving evidence via legal hold while routing through legal/MLAT prevents spoliation and privacy violations.
  - _Rationale ID_: Benar: Menjaga bukti lewat legal hold sambil menempuh jalur hukum mencegah perusakan bukti maupun pelanggaran privasi.
- [   ] `opt_3`: **EN:** Immediately upload the raw mailbox archives to a public file-sharing link for the foreign attorney. | **ID:** Segera unggah arsip kotak surat mentah ke tautan berbagi berkas publik untuk pengacara asing tersebut.
  - _Rationale EN_: Unilateral public upload breaches confidentiality and cross-border privacy statutes.
  - _Rationale ID_: Unggahan publik sepihak melanggar kerahasiaan dan undang-undang privasi lintas batas.

- **Explanation (EN)**: When cross-border legal discovery conflicts with local privacy/sovereignty laws, the organization must immediately preserve data via Legal Hold (avoiding spoliation) and engage legal counsel to follow recognized international channels (such as MLATs or judicial comity).
- **Explanation (ID)**: Saat permintaan eDiscovery lintas batas berbenturan dengan hukum privasi lokal, organisasi wajib menerapkan Legal Hold agar bukti tidak hilang dan menyerahkan penanganan jalur hukum resmi kepada penasihat hukum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0005 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: Three business units spin up separate AWS, Azure, and GCP accounts without unified risk tolerances, third-party vendor oversight, or executive accountability. Which NIST CSF 2.0 core function specifically addresses this strategic gap?
- **ID Stem**: Tiga unit bisnis membuat akun AWS, Azure, dan GCP terpisah tanpa toleransi risiko terpadu, pengawasan rantai pasok vendor, atau akuntabilitas eksekutif. Fungsi inti NIST CSF 2.0 mana yang secara khusus menangani celah strategis ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Core Functions — Govern (GV) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Recover (RC), tuning backup compression after ransomware. | **ID:** Recover (RC), menyetel kompresi cadangan pasca-ransomware.
  - _Rationale EN_: Recover focuses on post-incident restoration, not enterprise risk strategy and vendor governance.
  - _Rationale ID_: Fungsi Recover berfokus pada pemulihan pasca-insiden, bukan strategi risiko dan tata kelola vendor.
- [   ] `opt_1`: **EN:** Detect (DE), which replaces executive risk appetite with automated intrusion signatures. | **ID:** Detect (DE), yang menggantikan selera risiko eksekutif dengan tanda tangan intrusi otomatis.
  - _Rationale EN_: Detect handles continuous monitoring and anomaly discovery, not governance policy.
  - _Rationale ID_: Fungsi Detect menangani pemantauan berkelanjutan, bukan penetapan kebijakan tata kelola.
- [   ] `opt_2`: **EN:** Respond (RS), which focuses solely on drafting press releases during active DDoS attacks. | **ID:** Respond (RS), yang hanya berfokus menyusun siaran pers selama serangan DDoS berlangsung.
  - _Rationale EN_: Respond executes incident containment and communications, not overarching governance.
  - _Rationale ID_: Fungsi Respond menangani penanggulangan insiden, bukan tata kelola risiko organisasi.
- [KEY] `opt_3`: **EN:** Govern (GV), aligning risk strategy, roles, and supply-chain oversight. | **ID:** Govern (GV), menyelaraskan strategi risiko, peran, dan rantai pasok.
  - _Rationale EN_: Correct: NIST CSF 2.0 introduced Govern (GV) to anchor organizational context, policy, and vendor risk management.
  - _Rationale ID_: Benar: NIST CSF 2.0 menambahkan fungsi Govern (GV) untuk memayungi kebijakan, peran, dan risiko rantai pasok.

- **Explanation (EN)**: NIST CSF 2.0 added the Govern (GV) function alongside Identify, Protect, Detect, Respond, and Recover to ensure cybersecurity risk strategy, roles, policies, and cloud supply-chain risk management guide all technical controls.
- **Explanation (ID)**: NIST CSF 2.0 menambahkan fungsi Govern (GV) mendampingi Identify, Protect, Detect, Respond, dan Recover agar strategi risiko, peran, kebijakan, dan pengawasan rantai pasok cloud mengarahkan seluruh kontrol.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0006 — governance_risk | L4 (Evaluate / analytical)

- **EN Stem**: A financial institution wants to avoid becoming trapped by proprietary cloud APIs and punitive data-egress fees if it needs to switch providers later. Which combined technical and contractual strategy best mitigates vendor lock-in?
- **ID Stem**: Sebuah lembaga keuangan ingin menghindari ketergantungan pada API cloud proprietari dan biaya egress data yang tinggi bila kelak perlu berpindah penyedia. Strategi teknis dan kontraktual mana yang paling efektif memitigasi vendor lock-in?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Cloud Security — Vendor Lock-In and Exit Strategies | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Portable containers and open formats paired with contractual exit SLAs. | **ID:** Kontainer portabel dan format terbuka disertai SLA keluar di kontrak.
  - _Rationale EN_: Correct: Architectural portability plus clear contractual transition terms preserves strategic exit options.
  - _Rationale ID_: Benar: Portabilitas arsitektur ditambah klausul transisi kontrak menjaga opsi keluar tetap realistis.
- [   ] `opt_1`: **EN:** Rewrite all core microservices into the provider’s proprietary undocumented workflow engine. | **ID:** Menulis ulang seluruh layanan mikro inti ke mesin alur kerja proprietari penyedia yang tak terdokumentasi.
  - _Rationale EN_: Proprietary engines maximize lock-in and switching costs.
  - _Rationale ID_: Mesin proprietari justru memaksimalkan ketergantungan dan biaya perpindahan.
- [   ] `opt_2`: **EN:** Sign a ten-year lock-in waiving all data-export help. | **ID:** Teken kontrak sepuluh tahun tanpa hak bantuan ekspor data.
  - _Rationale EN_: Waiving exit assistance eliminates legal and operational leverage during migration.
  - _Rationale ID_: Melepaskan bantuan ekspor menghilangkan daya tawar hukum dan operasional saat migrasi.
- [   ] `opt_3`: **EN:** Store all backups exclusively in proprietary snapshots that only one CSP can mount. | **ID:** Menyimpan seluruh cadangan hanya dalam snapshot proprietari yang cuma bisa dibuka oleh satu penyedia.
  - _Rationale EN_: Vendor-locked snapshot formats prevent cross-cloud restoration.
  - _Rationale ID_: Format snapshot terkunci vendor menghalangi pemulihan lintas penyedia cloud.

- **Explanation (EN)**: Effective cloud exit planning pairs technical portability (OCI containers, standard SQL/Parquet, Infrastructure-as-Code) with contractual exit clauses defining transition support, format guarantees, and predictable egress terms.
- **Explanation (ID)**: Perencanaan keluar cloud yang efektif memadukan portabilitas teknis (kontainer OCI, format terbuka, IaC) dengan klausul kontrak yang menjamin dukungan transisi dan ekspor data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0007 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: When a critical remote-code-execution flaw is disclosed in a popular logging library, a cloud platform team takes four days just to figure out which microservice containers bundle it. Which NIST SP 800-53 Rev. 5 supply-chain practice closes this visibility gap?
- **ID Stem**: Saat celah eksekusi kode jarak jauh kritis diumumkan pada pustaka logging populer, tim platform cloud butuh empat hari hanya untuk melacak kontainer layanan mikro mana yang memakainya. Praktik rantai pasok NIST SP 800-53 Rev. 5 mana yang menutup celah visibilitas ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Supply Chain Risk Management — SR-4 Provenance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wait for annual penetration tests to discover outdated transitive dependencies. | **ID:** Menunggu uji penetrasi tahunan untuk menemukan dependensi transitif yang kedaluwarsa.
  - _Rationale EN_: Annual pentests are far too slow for zero-day dependency response.
  - _Rationale ID_: Uji penetrasi tahunan terlalu lambat untuk merespons kerentanan zero-day.
- [KEY] `opt_1`: **EN:** Require signed SBOMs and automated dependency inventories in CI/CD. | **ID:** Wajibkan SBOM bertanda tangan dan inventaris dependensi di CI/CD.
  - _Rationale EN_: Correct: SBOMs and provenance tracking enable instant impact queries when new CVEs emerge.
  - _Rationale ID_: Benar: SBOM dan pelacakan asal komponen memungkinkan pencarian dampak seketika saat CVE baru muncul.
- [   ] `opt_2`: **EN:** Disable image tags so builds overwrite `:latest`. | **ID:** Matikan tag versi agar semua build menimpa `:latest`.
  - _Rationale EN_: Mutable `:latest` tags worsen traceability and break rollback integrity.
  - _Rationale ID_: Tag `:latest` yang berubah-ubah memperburuk pelacakan versi dan merusak keandalan rollback.
- [   ] `opt_3`: **EN:** Ban all external libraries and ask developers to rewrite TLS cryptography from scratch. | **ID:** Larang seluruh pustaka eksternal dan minta pengembang menulis ulang kriptografi TLS dari nol.
  - _Rationale EN_: Rolling custom cryptography introduces severe vulnerabilities rather than supply-chain resilience.
  - _Rationale ID_: Menulis kriptografi sendiri justru memicu kerentanan berat alih-alih ketahanan rantai pasok.

- **Explanation (EN)**: NIST SP 800-53 Rev. 5 Supply Chain Risk Management (SR) controls promote provenance tracking and Software Bills of Materials (SBOMs) so organizations can immediately pinpoint vulnerable components across cloud workloads.
- **Explanation (ID)**: Kontrol Supply Chain Risk Management (SR) pada NIST SP 800-53 Rev. 5 mendorong pelacakan asal komponen dan SBOM agar organisasi dapat langsung memetakan beban kerja terdampak saat CVE terbit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0008 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: A cloud payment gateway commits to a 99.95% monthly uptime SLA over a 30-day month (43,200 minutes). What is the maximum unscheduled downtime allowed before breaching the SLA?
- **ID Stem**: Sebuah gateway pembayaran cloud berkomitmen pada SLA waktu aktif bulanan 99,95% selama bulan 30 hari (43.200 menit). Berapa batas maksimum downtime tak terjadwal sebelum SLA terlanggar?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Architecture and Engineering — Availability & SLAs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 4.32 minutes | **ID:** 4,32 menit
  - _Rationale EN_: 4.32 minutes corresponds to a 99.99% ("four nines") SLA.
  - _Rationale ID_: 4,32 menit sesuai dengan SLA 99,99% (empat sembilan).
- [   ] `opt_1`: **EN:** 216.0 minutes | **ID:** 216,0 menit
  - _Rationale EN_: 216.0 minutes corresponds to 99.50% availability, off by a factor of 10.
  - _Rationale ID_: 216,0 menit sesuai dengan ketersediaan 99,50%, meleset faktor 10.
- [KEY] `opt_2`: **EN:** 21.6 minutes | **ID:** 21,6 menit
  - _Rationale EN_: Correct: (1 − 0.9995) × 43,200 minutes = 0.0005 × 43,200 = 21.6 minutes.
  - _Rationale ID_: Benar: (1 − 0,9995) × 43.200 menit = 0,0005 × 43.200 = 21,6 menit.
- [   ] `opt_3`: **EN:** 43.2 minutes | **ID:** 43,2 menit
  - _Rationale EN_: 43.2 minutes corresponds to a 99.90% SLA (0.0010 × 43,200), not 99.95%.
  - _Rationale ID_: 43,2 menit sesuai dengan SLA 99,90% (0,0010 × 43.200), bukan 99,95%.

- **Explanation (EN)**: In a 30-day month (43,200 minutes), a 99.95% SLA permits 0.05% (0.0005) downtime: 0.0005 × 43,200 = 21.6 minutes per month.
- **Explanation (ID)**: Dalam bulan 30 hari (43.200 menit), SLA 99,95% menyisakan toleransi downtime 0,05% (0,0005): 0,0005 × 43.200 = 21,6 menit per bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0009 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: An e-commerce cloud storefront valued at $500,000 faces a 30% Exposure Factor per major DDoS outage, with an Annualized Rate of Occurrence (ARO) of 0.40 (once every 2.5 years). What is the Annualized Loss Expectancy (ALE) before safeguards?
- **ID Stem**: Sebuah etalase cloud e-commerce bernilai $500.000 menghadapi Exposure Factor 30% per gangguan DDoS besar, dengan Annualized Rate of Occurrence (ARO) 0,40 (sekali tiap 2,5 tahun). Berapakah Annualized Loss Expectancy (ALE) sebelum kontrol pengaman?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security and Risk Management — Quantitative Risk Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $150,000 per year | **ID:** $150.000 per tahun
  - _Rationale EN_: $150,000 is the Single Loss Expectancy (SLE), omitting the 0.40 ARO multiplier.
  - _Rationale ID_: $150.000 adalah Single Loss Expectancy (SLE), belum dikalikan ARO 0,40.
- [   ] `opt_1`: **EN:** $200,000 per year | **ID:** $200.000 per tahun
  - _Rationale EN_: $200,000 multiplies Asset Value by ARO ($500,000 × 0.40) and ignores the 30% Exposure Factor.
  - _Rationale ID_: $200.000 mengalikan Nilai Aset dengan ARO tanpa memasukkan Exposure Factor 30%.
- [   ] `opt_2`: **EN:** $24k/yr (2x) | **ID:** $24rb/thn (2x)
  - _Rationale EN_: $24,000 misapplies an extra 0.40 factor to $60,000.
  - _Rationale ID_: $24.000 keliru mengalikan faktor 0,40 dua kali.
- [KEY] `opt_3`: **EN:** $60,000 per year | **ID:** $60.000 per tahun
  - _Rationale EN_: Correct: SLE = $500,000 × 0.30 = $150,000; ALE = $150,000 × 0.40 = $60,000/year.
  - _Rationale ID_: Benar: SLE = $500.000 × 0,30 = $150.000; ALE = $150.000 × 0,40 = $60.000/tahun.

- **Explanation (EN)**: First compute Single Loss Expectancy: SLE = $500,000 × 30% = $150,000. Multiplying by ARO (0.40) gives ALE = $60,000/year, justifying safeguards costing less than the expected annual loss reduction.
- **Explanation (ID)**: Hitung dahulu SLE = $500.000 × 30% = $150.000. Dikalikan ARO (0,40) menghasilkan ALE = $60.000/tahun sebagai dasar biaya kontrol pengaman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0010 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: An enterprise retains 200 TB (200,000 GB) of immutable compliance audit logs in Hot object storage at $0.023/GB/month instead of transitioning them to Cold Archive storage at $0.004/GB/month. How much monthly storage spend is saved by automating a lifecycle transition?
- **ID Stem**: Sebuah perusahaan menyimpan 200 TB (200.000 GB) log audit kepatuhan imutabel di penyimpanan objek Hot seharga $0,023/GB/bulan alih-alih memindahkannya ke Cold Archive seharga $0,004/GB/bulan. Berapa penghematan biaya penyimpanan bulanan dari otomatisasi kebijakan siklus hidup tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Audit and Accountability — AU-11 Audit Record Retention | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** $3,800 per month | **ID:** $3.800 per bulan
  - _Rationale EN_: Correct: 200,000 GB × ($0.023 − $0.004) = 200,000 × $0.019 = $3,800/month.
  - _Rationale ID_: Benar: 200.000 GB × ($0,023 − $0,004) = 200.000 × $0,019 = $3.800/bulan.
- [   ] `opt_1`: **EN:** $4,600 per month | **ID:** $4.600 per bulan
  - _Rationale EN_: $4,600 is the full Hot storage cost (200,000 × $0.023) before subtracting Cold Archive cost.
  - _Rationale ID_: $4.600 adalah biaya penuh Hot storage sebelum dikurangi tarif Cold Archive.
- [   ] `opt_2`: **EN:** $800 per month | **ID:** $800 per bulan
  - _Rationale EN_: $800 is the Cold Archive cost (200,000 × $0.004), not the savings.
  - _Rationale ID_: $800 adalah biaya Cold Archive, bukan nilai penghematannya.
- [   ] `opt_3`: **EN:** $380 per month | **ID:** $380 per bulan
  - _Rationale EN_: $380 misplaces a decimal point by a factor of 10.
  - _Rationale ID_: $380 salah menempatkan titik desimal sebesar faktor 10.

- **Explanation (EN)**: Moving 200,000 GB from $0.023/GB ($4,600/mo) to $0.004/GB ($800/mo) saves $3,800/month while preserving immutable compliance retention.
- **Explanation (ID)**: Memindahkan 200.000 GB dari $0,023/GB ($4.600/bln) ke $0,004/GB ($800/bln) menghemat $3.800/bulan sambil tetap menjaga retensi audit imutabel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0011 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: In the ISC2 Cloud Data Lifecycle (`Create -> Store -> Use -> Share -> Archive -> Destroy`), an organization encrypts files at rest in object storage yet leaks customer records when analysts export unmasked spreadsheets externally. Which lifecycle transition lacked controls?
- **ID Stem**: Dalam Siklus Hidup Data Cloud ISC2 (`Create -> Store -> Use -> Share -> Archive -> Destroy`), sebuah organisasi mengenkripsi berkas saat diam di object storage namun membocorkan data saat analis mengekspor spreadsheet tanpa masking ke pihak luar. Transisi siklus hidup mana yang kekurangan kontrol?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Asset Security — Information and Asset Lifecycle | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Create phase, because cloud data should never be classified upon ingestion. | **ID:** Fase Create, karena data cloud tidak boleh diklasifikasikan saat masuk.
  - _Rationale EN_: Classification actually begins at Create, though the unmasked export failure occurred at Use/Share.
  - _Rationale ID_: Klasifikasi dimulai di Create, namun kebocoran ekspor terjadi karena ketiadaan kontrol Use/Share.
- [KEY] `opt_1`: **EN:** Use and Share phases, which require DLP, masking, and DRM/access policies. | **ID:** Fase Use dan Share, yang membutuhkan DLP, masking, serta kebijakan DRM dan akses.
  - _Rationale EN_: Correct: Encryption at rest protects Store, whereas DLP, masking, and sharing policies protect Use and Share.
  - _Rationale ID_: Benar: Enkripsi saat diam melindungi Store, sedangkan DLP, masking, dan kebijakan berbagi melindungi Use dan Share.
- [   ] `opt_2`: **EN:** Destroy phase, because physical drives were not degaussed before cloud provisioning. | **ID:** Fase Destroy, karena cakram fisik belum di-degauss sebelum provisi cloud.
  - _Rationale EN_: The leak occurred during active analyst export, not hardware disposal.
  - _Rationale ID_: Kebocoran terjadi saat ekspor aktif oleh analis, bukan saat pemusnahan perangkat.
- [   ] `opt_3`: **EN:** Archive phase, because cold storage tapes were shipped without padlocks. | **ID:** Fase Archive, karena pita penyimpanan dingin dikirim tanpa gembok.
  - _Rationale EN_: Active spreadsheet exports happen during Use/Share, not cold Archive.
  - _Rationale ID_: Ekspor spreadsheet aktif terjadi pada fase Use/Share, bukan arsip dingin.

- **Explanation (EN)**: Securing the Cloud Data Lifecycle requires phase-specific controls: classification at Create, encryption at Store, masking/RBAC at Use, DLP/DRM at Share, immutable retention at Archive, and crypto-shredding at Destroy.
- **Explanation (ID)**: Pengamanan Siklus Hidup Data Cloud menuntut kontrol tiap fase: klasifikasi (Create), enkripsi (Store), masking/RBAC (Use), DLP/DRM (Share), retensi imutabel (Archive), dan crypto-shredding (Destroy).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0012 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: A defense aerospace contractor must run classified simulation workloads in the cloud but its regulator prohibits sharing physical CPU caches with untrusted external tenants due to side-channel risks. Which cloud deployment option addresses this?
- **ID Stem**: Kontraktor dirgantara pertahanan harus menjalankan simulasi rahasia di cloud, namun regulator melarang berbagi cache CPU fisik dengan penyewa eksternal tak dikenal akibat risiko side-channel. Opsi penyebaran cloud mana yang mengatasi hal ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Architecture and Engineering — Cloud Deployment & Isolation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disabling TLS encryption between application tiers to speed up cache flushes. | **ID:** Menonaktifkan enkripsi TLS antar lapisan aplikasi untuk mempercepat pengosongan cache.
  - _Rationale EN_: Disabling TLS weakens network confidentiality without solving physical CPU co-residency.
  - _Rationale ID_: Menonaktifkan TLS melemahkan kerahasiaan jaringan tanpa menyelesaikan ko-residensi CPU.
- [   ] `opt_1`: **EN:** Running workloads inside public SaaS trial accounts with default settings. | **ID:** Menjalankan beban kerja di akun uji coba SaaS publik dengan pengaturan bawaan.
  - _Rationale EN_: Public SaaS trials are inherently multi-tenant and unsuitable for classified workloads.
  - _Rationale ID_: Uji coba SaaS publik bersifat multi-tenant dan tidak layak untuk beban kerja rahasia.
- [KEY] `opt_2`: **EN:** Dedicated single-tenant hosts or private cloud isolating hardware. | **ID:** Host fisik single-tenant khusus atau private cloud terisolasi.
  - _Rationale EN_: Correct: Dedicated hosts/private cloud eliminate co-resident multi-tenant CPU cache sharing.
  - _Rationale ID_: Benar: Host khusus atau private cloud menghilangkan berbagi cache CPU fisik dengan penyewa lain.
- [   ] `opt_3`: **EN:** Public multi-tenant spot VMs shared across accounts. | **ID:** VM spot multi-tenant publik yang dipakai bersama.
  - _Rationale EN_: Standard multi-tenant spot VMs share physical CPUs and caches with arbitrary tenants.
  - _Rationale ID_: VM spot multi-tenant standar berbagi CPU dan cache fisik dengan penyewa lain.

- **Explanation (EN)**: While modern hypervisors provide strong logical isolation, high-assurance workloads facing strict regulatory or side-channel requirements use dedicated single-tenant hosts or private clouds to eliminate physical hardware co-residency.
- **Explanation (ID)**: Meski hypervisor modern menyediakan isolasi logis kuat, beban kerja dengan syarat regulasi ketat atau risiko side-channel memakai host single-tenant khusus atau private cloud untuk meniadakan berbagi perangkat keras.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0013 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: A cloud engineering team deploys infrastructure changes twenty times daily via Terraform, rendering traditional three-year static security accreditations obsolete within hours. Which NIST SP 800-53 Rev. 5 control practice keeps authorization current?
- **ID Stem**: Tim rekayasa cloud menerapkan perubahan infrastruktur dua puluh kali sehari lewat Terraform, membuat akreditasi keamanan statis tiga tahunan usang dalam hitungan jam. Praktik kontrol NIST SP 800-53 Rev. 5 mana yang menjaga otorisasi tetap mutakhir?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring — CA-7 Continuous Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Banning Infrastructure-as-Code so engineers manually click console settings once every three years. | **ID:** Melarang Infrastructure-as-Code agar insinyur mengklik pengaturan konsol secara manual tiap tiga tahun.
  - _Rationale EN_: Manual console changes increase human error and halt agile delivery.
  - _Rationale ID_: Perubahan konsol manual memperbesar kesalahan manusia dan melumpuhkan pengiriman.
- [   ] `opt_1`: **EN:** Re-submitting identical PDF architecture diagrams from three years ago without scanning. | **ID:** Mengajukan ulang diagram arsitektur PDF identik dari tiga tahun lalu tanpa pemindaian.
  - _Rationale EN_: Outdated PDFs misrepresent live production risk.
  - _Rationale ID_: PDF kedaluwarsa tidak mencerminkan kondisi risiko produksi yang sebenarnya.
- [   ] `opt_2`: **EN:** Exempt Terraform accounts from security assessments. | **ID:** Bebaskan akun Terraform dari penilaian keamanan selamanya.
  - _Rationale EN_: IaC requires automated policy-as-code verification, not permanent exemption.
  - _Rationale ID_: IaC tetap membutuhkan verifikasi policy-as-code otomatis, bukan pengecualian permanen.
- [KEY] `opt_3`: **EN:** Automated Continuous Monitoring (CA-7) feeding real-time control telemetry. | **ID:** Pemantauan Berkelanjutan (CA-7) memasok telemetri kontrol waktu nyata.
  - _Rationale EN_: Correct: CA-7 Continuous Monitoring detects configuration drift and vulnerability changes immediately.
  - _Rationale ID_: Benar: Pemantauan Berkelanjutan (CA-7) mendeteksi pergeseran konfigurasi dan kerentanan seketika.

- **Explanation (EN)**: NIST SP 800-53 Rev. 5 CA-7 (Continuous Monitoring) shifts organizations from point-in-time static authorizations to ongoing visibility of configuration drift, vulnerabilities, and control effectiveness.
- **Explanation (ID)**: NIST SP 800-53 Rev. 5 CA-7 (Continuous Monitoring) menggeser organisasi dari otorisasi statis berkala ke pemantauan berkelanjutan atas pergeseran konfigurasi dan efektivitas kontrol.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0014 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Because cloud customers lack physical access to degauss or shred multi-tenant SSDs, how can an enterprise achieve defensible data destruction (`Destroy` phase) for retired encrypted cloud volumes and backups?
- **ID Stem**: Karena pelanggan cloud tidak memiliki akses fisik untuk men-degauss atau menghancurkan SSD multi-tenant, bagaimana perusahaan mencapai pemusnahan data yang sah (fase `Destroy`) untuk volume dan cadangan cloud terenkripsi yang dipensiunkan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Asset Security & Cryptography — Crypto-Shredding | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Crypto-shredding: securely revoke and destroy the encryption keys. | **ID:** Crypto-shredding: cabut dan musnahkan kunci enkripsi secara aman.
  - _Rationale EN_: Correct: Destroying the sole key material renders strong AES-256 ciphertext permanently unreadable.
  - _Rationale ID_: Benar: Memusnahkan satu-satunya materi kunci membuat ciphertext AES-256 permanen tak dapat dibaca.
- [   ] `opt_1`: **EN:** Rename the storage bucket to `deleted_archive`. | **ID:** Ganti nama bucket menjadi `deleted_archive`.
  - _Rationale EN_: Renaming a bucket leaves all data readable and recoverable.
  - _Rationale ID_: Mengganti nama bucket membiarkan seluruh data tetap dapat dibaca dan dipulihkan.
- [   ] `opt_2`: **EN:** Overwriting the same cloud object once via API while leaving immutable snapshots intact. | **ID:** Menimpa objek cloud sekali lewat API sambil membiarkan snapshot imutabel tetap utuh.
  - _Rationale EN_: Wear-leveling and retained snapshots preserve prior data blocks unless keys are destroyed.
  - _Rationale ID_: Wear-leveling SSD dan snapshot lama tetap menyimpan blok data kecuali kuncinya dimusnahkan.
- [   ] `opt_3`: **EN:** Requesting the CSP to ship physical drives by courier to the customer’s office. | **ID:** Meminta penyedia cloud mengirim cakram fisik lewat kurir ke kantor pelanggan.
  - _Rationale EN_: Multi-tenant cloud providers do not ship shared physical drives to individual tenants.
  - _Rationale ID_: Penyedia cloud multi-tenant tidak mengirimkan cakram fisik bersama kepada masing-masing penyewa.

- **Explanation (EN)**: In multi-tenant cloud environments where physical media destruction is impossible for the tenant, Crypto-Shredding—cryptographically erasing all copies of the encryption keys—ensures retired data and snapshots become permanently unrecoverable.
- **Explanation (ID)**: Di lingkungan cloud multi-tenant di mana pemusnahan media fisik mustahil dilakukan penyewa, Crypto-Shredding—menghapus seluruh salinan kunci enkripsi—membuat data dan snapshot permanen tak dapat dipulihkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0015 — architecture_eng | L4 (Evaluate / analytical)

- **EN Stem**: A central bank directive states that a public cloud provider must never hold customer key material inside the CSP’s own KMS memory, even if served with a foreign government order. Which key-management model satisfies this strict requirement?
- **ID Stem**: Arahan bank sentral menyatakan penyedia cloud publik tidak boleh pernah menyimpan materi kunci nasabah di dalam memori KMS milik penyedia, bahkan jika menerima perintah pemerintah asing. Model pengelolaan kunci mana yang memenuhi syarat ketat ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Architecture and Engineering — Cloud Key Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Base64-encode the master key inside a public README. | **ID:** Sandi Base64 kunci utama di berkas README publik.
  - _Rationale EN_: Base64 is encoding, not encryption, and public repositories expose keys globally.
  - _Rationale ID_: Base64 hanyalah pengkodean, bukan enkripsi, dan repositori publik membocorkan kunci secara global.
- [KEY] `opt_1`: **EN:** HYOK keeping master keys in customer-owned HSMs outside the CSP. | **ID:** HYOK menyimpan kunci utama di HSM milik pelanggan di luar CSP.
  - _Rationale EN_: Correct: HYOK retains key custody entirely outside the CSP’s infrastructure and cryptographic boundary.
  - _Rationale ID_: Benar: HYOK menjaga penguasaan kunci sepenuhnya di luar infrastruktur dan batas kriptografi penyedia cloud.
- [   ] `opt_2`: **EN:** CSP-managed default encryption where the provider generates, stores, and rotates every key. | **ID:** Enkripsi bawaan kelolaan CSP di mana penyedia membuat, menyimpan, dan merotasi seluruh kunci.
  - _Rationale EN_: CSP-managed keys place full key custody inside the provider’s environment.
  - _Rationale ID_: Kunci kelolaan CSP menempatkan penguasaan kunci sepenuhnya di lingkungan penyedia.
- [   ] `opt_3`: **EN:** Storing plaintext AES keys inside application environment variables in the CSP container. | **ID:** Menyimpan kunci AES teks biasa di variabel lingkungan aplikasi pada kontainer CSP.
  - _Rationale EN_: Plaintext keys in container environment variables expose keys to both CSP hosts and app compromise.
  - _Rationale ID_: Kunci teks biasa di variabel lingkungan kontainer memaparkan kunci ke host CSP maupun peretas.

- **Explanation (EN)**: While BYOK imports customer-generated key material into the CSP’s KMS, HYOK (Hold Your Own Key / External Key Store) keeps the root key in a customer-operated HSM outside the cloud provider, preventing the CSP from ever decrypting data independently.
- **Explanation (ID)**: Sementara BYOK mengimpor materi kunci ke KMS milik CSP, HYOK (Hold Your Own Key) menahan kunci akar di HSM milik pelanggan di luar penyedia cloud sehingga CSP tidak pernah dapat mendekripsi data sendiri.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0016 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: Why do cloud storage services use envelope encryption—encrypting objects locally with a Data Encryption Key (DEK) and wrapping only the DEK with a KMS Key Encryption Key (KEK)—instead of sending every gigabyte to KMS?
- **ID Stem**: Mengapa layanan penyimpanan cloud memakai envelope encryption—mengenkripsi objek secara lokal dengan Data Encryption Key (DEK) lalu membungkus DEK memakai Key Encryption Key (KEK) di KMS—alih-alih mengirim tiap gigabita ke KMS?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Communications Protection — SC-12 Cryptographic Key Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It replaces symmetric AES encryption with slower asymmetric RSA for multi-terabyte files. | **ID:** Menggantikan enkripsi simetris AES dengan RSA asimetris yang lebih lambat untuk berkas multi-terabita.
  - _Rationale EN_: DEKs use fast symmetric ciphers like AES-GCM, not RSA on bulk data.
  - _Rationale ID_: DEK memakai sandi simetris cepat seperti AES-GCM, bukan RSA pada data berukuran besar.
- [   ] `opt_1`: **EN:** It eliminates the need for IAM permissions on KMS decrypt API calls. | **ID:** Menghilangkan kebutuhan izin IAM pada panggilan API dekripsi KMS.
  - _Rationale EN_: IAM policies still strictly govern who can call KMS to unwrap the DEK.
  - _Rationale ID_: Kebijakan IAM tetap mengatur ketat siapa yang boleh memanggil KMS untuk membuka DEK.
- [KEY] `opt_2`: **EN:** Avoids KMS network bottlenecks while keeping the KEK centralized. | **ID:** Menghindari kemacetan KMS sambil menjaga KEK tetap terpusat.
  - _Rationale EN_: Correct: Local DEK encryption scales to gigabytes while centralized KEK wrapping preserves HSM security and auditability.
  - _Rationale ID_: Benar: Enkripsi DEK lokal berskala gigabita sedangkan pembungkusan KEK terpusat menjaga keamanan HSM dan audit.
- [   ] `opt_3`: **EN:** Allow objects to decrypt without any cryptographic key. | **ID:** Izinkan dekripsi objek tanpa kunci kriptografi.
  - _Rationale EN_: Decryption still requires unwrapping the DEK via the KEK in KMS.
  - _Rationale ID_: Dekripsi tetap memerlukan pembukaan bungkus DEK melalui KEK di KMS.

- **Explanation (EN)**: Envelope encryption combines high-throughput local symmetric encryption (via DEKs) with centralized KMS/HSM protection (via KEKs), avoiding network latency and KMS payload limits.
- **Explanation (ID)**: Envelope encryption memadukan enkripsi simetris lokal berkecepatan tinggi (DEK) dengan perlindungan terpusat di KMS/HSM (KEK), menghindari latensi jaringan dan batas ukuran payload KMS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0017 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: Why do production cloud IaaS platforms exclusively run Type 1 (bare-metal) hypervisors rather than Type 2 (hosted) hypervisors for multi-tenant virtual machine isolation?
- **ID Stem**: Mengapa platform IaaS cloud produksi secara eksklusif menjalankan hypervisor Tipe 1 (bare-metal) alih-alih hypervisor Tipe 2 (hosted) untuk isolasi mesin virtual multi-tenant?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Architecture and Engineering — Virtualization & Hypervisors | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Type 2 hypervisors cannot execute 64-bit guest operating systems on x86 servers. | **ID:** Hypervisor Tipe 2 tidak dapat menjalankan sistem operasi tamu 64-bit pada server x86.
  - _Rationale EN_: Type 2 hypervisors support 64-bit guests; their weakness is relying on a general-purpose host OS.
  - _Rationale ID_: Hypervisor Tipe 2 mendukung tamu 64-bit; kelemahannya adalah ketergantungan pada OS host umum.
- [   ] `opt_1`: **EN:** Type 1 hypervisors automatically encrypt every application database without customer configuration. | **ID:** Hypervisor Tipe 1 otomatis mengenkripsi setiap basis data aplikasi tanpa konfigurasi pelanggan.
  - _Rationale EN_: Application and database encryption remain separate controls above the hypervisor.
  - _Rationale ID_: Enkripsi aplikasi dan basis data tetap menjadi kontrol terpisah di atas hypervisor.
- [   ] `opt_2`: **EN:** Type 2 hypervisors forbid virtual network interfaces. | **ID:** Hypervisor Tipe 2 melarang antarmuka jaringan virtual.
  - _Rationale EN_: Type 2 hypervisors routinely use virtual networking; they simply lack bare-metal isolation.
  - _Rationale ID_: Hypervisor Tipe 2 tetap memakai jaringan virtual, namun tidak memiliki isolasi bare-metal.
- [KEY] `opt_3`: **EN:** Type 1 runs on bare hardware with a smaller attack surface. | **ID:** Tipe 1 berjalan di perangkat keras dengan permukaan serangan kecil.
  - _Rationale EN_: Correct: Eliminating a general-purpose host OS reduces latency, privilege-escalation paths, and TCB size.
  - _Rationale ID_: Benar: Meniadakan OS host umum memperkecil TCB, latensi, dan jalur eskalasi hak istimewa.

- **Explanation (EN)**: Type 1 (bare-metal) hypervisors execute directly on server hardware without a general-purpose host OS underneath, minimizing the Trusted Computing Base (TCB) and preventing host-OS vulnerabilities from compromising all VMs.
- **Explanation (ID)**: Hypervisor Tipe 1 berjalan langsung di perangkat keras server tanpa OS host umum di bawahnya, sehingga memperkecil Trusted Computing Base (TCB) dan mencegah celah OS host menembus seluruh VM.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0018 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: A security review of a Kubernetes cluster finds payment microservices running as UID 0 (`root`) inside privileged containers with full host Linux capabilities. Because containers share the host kernel, which hardening baseline mitigates container-escape risk?
- **ID Stem**: Tinjauan keamanan klaster Kubernetes menemukan layanan mikro pembayaran berjalan sebagai UID 0 (`root`) di dalam kontainer privileged dengan kapabilitas Linux host penuh. Karena kontainer berbagi kernel host, baseline pengerasan mana yang memitigasi risiko pelarian kontainer?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Communications Protection — SC-39 Process Isolation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Non-root UIDs, dropped capabilities, seccomp, and read-only rootfs. | **ID:** UID non-root, hapus kapabilitas, seccomp, dan rootfs baca-saja.
  - _Rationale EN_: Correct: Least-privilege pod security contexts restrict syscalls and prevent host kernel/filesystem modification.
  - _Rationale ID_: Benar: Konteks keamanan pod hak minimal membatasi syscall dan mencegah modifikasi kernel/sistem berkas host.
- [   ] `opt_1`: **EN:** Mount the host `/var/run/docker.sock` inside every web-facing container for easier debugging. | **ID:** Pasang `/var/run/docker.sock` host di dalam setiap kontainer web agar debugging lebih mudah.
  - _Rationale EN_: Mounting the container runtime socket grants trivial root-equivalent host takeover.
  - _Rationale ID_: Memasang soket runtime kontainer memberi jalan pintas pengambilalihan penuh atas host.
- [   ] `opt_2`: **EN:** Disable Linux namespaces so all pods share one tree. | **ID:** Matikan namespace Linux agar semua pod berbagi proses.
  - _Rationale EN_: Namespaces and cgroups are the foundational isolation mechanisms of containers.
  - _Rationale ID_: Namespace dan cgroup adalah mekanisme isolasi dasar yang memisahkan kontainer.
- [   ] `opt_3`: **EN:** Allow every pod to load arbitrary kernel modules directly from the internet. | **ID:** Izinkan setiap pod memuat modul kernel sembarang langsung dari internet.
  - _Rationale EN_: Loading kernel modules (`CAP_SYS_MODULE`) compromises the shared host kernel immediately.
  - _Rationale ID_: Memuat modul kernel langsung membahayakan seluruh kernel host yang dipakai bersama.

- **Explanation (EN)**: Unlike VMs, containers share the host OS kernel. Enforcing non-root execution, dropping `ALL` unnecessary capabilities, applying restrictive `seccomp`/`AppArmor` profiles, and using read-only root filesystems dramatically reduce container-escape risk.
- **Explanation (ID)**: Berbeda dari VM, kontainer berbagi kernel OS host. Menjalankan proses non-root, menghapus kapabilitas berlebih, memakai profil `seccomp`, dan root filesystem baca-saja menekan risiko pelarian kontainer.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0019 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: A serverless backend uses a single shared IAM execution role with `s3:*` and `dynamodb:*` permissions across forty functions triggered by user-uploaded object keys. What architectural fix aligns with cloud security best practices?
- **ID Stem**: Sebuah backend serverless memakai satu peran eksekusi IAM bersama dengan izin `s3:*` dan `dynamodb:*` untuk empat puluh fungsi yang dipicu nama objek unggahan pengguna. Perbaikan arsitektur apa yang sesuai praktik terbaik keamanan cloud?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — AC-6 Least Privilege | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable CloudWatch/audit logging on serverless invocations to improve cold-start speed. | **ID:** Menonaktifkan pencatatan audit pemanggilan serverless untuk mempercepat waktu cold-start.
  - _Rationale EN_: Disabling invocation logs blinds incident response without meaningful security benefit.
  - _Rationale ID_: Menonaktifkan log pemanggilan membutakan respons insiden keamanan.
- [KEY] `opt_1`: **EN:** Per-function least-privilege roles and strict event validation. | **ID:** Peran hak minimal per fungsi dan validasi payload peristiwa.
  - _Rationale EN_: Correct: Per-function IAM scoping limits blast radius while input validation blocks event-data injection.
  - _Rationale ID_: Benar: Pembatasan IAM per fungsi membatasi dampak ledakan sedangkan validasi input mencegah injeksi payload.
- [   ] `opt_2`: **EN:** Hardcode static database passwords in source files. | **ID:** Tanam kata sandi basis data statis di berkas sumber.
  - _Rationale EN_: Hardcoded credentials in code repositories leak secrets to anyone with read access.
  - _Rationale ID_: Kredensial tertanam di kode sumber membocorkan rahasia ke siapa saja yang mengakses repositori.
- [   ] `opt_3`: **EN:** Grant `iam:PassRole` and `*:*` to every function so deployments never hit permission errors. | **ID:** Memberikan izin `iam:PassRole` dan `*:*` ke setiap fungsi agar rilis tidak pernah gagal izin.
  - _Rationale EN_: Wildcard admin roles turn any single function vulnerability into full cloud account compromise.
  - _Rationale ID_: Peran admin wildcard mengubah celah satu fungsi menjadi pengambilalihan seluruh akun cloud.

- **Explanation (EN)**: In serverless architectures, the CSP manages the host and runtime, while the customer must enforce per-function least-privilege IAM roles, validate untrusted event triggers (e.g., S3 keys, API bodies), and fetch secrets dynamically.
- **Explanation (ID)**: Pada arsitektur serverless, CSP mengelola host dan runtime, sedangkan pelanggan wajib menerapkan peran IAM hak minimal per fungsi, memvalidasi pemicu peristiwa, serta mengambil rahasia secara dinamis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0020 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: Production autoscaling groups exhibit mysterious security-policy discrepancies because engineers SSH into running instances to tweak packages manually. How does adopting Immutable Infrastructure eliminate this drift?
- **ID Stem**: Grup autoscaling produksi menunjukkan perbedaan kebijakan keamanan misterius karena insinyur masuk via SSH ke instans aktif untuk mengubah paket secara manual. Bagaimana adopsi Infrastruktur Imutabel menghilangkan penyimpangan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Configuration Management — CM-2 Baseline Configuration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable autoscaling entirely and run a single manually maintained server for five years. | **ID:** Matikan autoscaling sepenuhnya dan jalankan satu server yang dirawat manual selama lima tahun.
  - _Rationale EN_: A single long-lived manual server maximizes drift and creates a single point of failure.
  - _Rationale ID_: Satu server manual berumur panjang memaksimalkan drift dan menjadi titik kegagalan tunggal.
- [   ] `opt_1`: **EN:** Turn off host firewalls so drift never blocks traffic. | **ID:** Matikan firewall host agar perbedaan tak memblokir.
  - _Rationale EN_: Disabling firewalls removes defense-in-depth rather than fixing configuration drift.
  - _Rationale ID_: Mematikan firewall menghapus pertahanan berlapis tanpa mengatasi drift.
- [KEY] `opt_2`: **EN:** Disable SSH patching and deploy scanned Golden Images via CI/CD. | **ID:** Nonaktifkan tambalan SSH dan rilis Golden Image lewat CI/CD.
  - _Rationale EN_: Correct: Replacing instances from signed Golden Images guarantees identical, auditable baseline state.
  - _Rationale ID_: Benar: Mengganti instans dari Golden Image bertanda tangan menjamin kondisi dasar seragam dan teraudit.
- [   ] `opt_3`: **EN:** Allow all developers shared root SSH keys so manual hotfixes happen faster. | **ID:** Berikan kunci SSH root bersama ke semua pengembang agar perbaikan manual lebih cepat.
  - _Rationale EN_: Shared root SSH keys destroy individual accountability and accelerate configuration drift.
  - _Rationale ID_: Kunci SSH root bersama merusak akuntabilitas individu dan memperparah penyimpangan konfigurasi.

- **Explanation (EN)**: Immutable Infrastructure treats servers as disposable artifacts: changes are made in version-controlled code, baked into hardened Golden Images, scanned, and rolled out by replacing running instances rather than SSH-patching them.
- **Explanation (ID)**: Infrastruktur Imutabel memperlakukan server sebagai artefak sekali pakai: perubahan dilakukan di kode berversi, dipanggang ke Golden Image teruji, lalu mengganti instans lama tanpa SSH manual.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0021 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: Before deploying a cloud-native API, a DevSecOps pipeline must catch (1) SQL injection in source code, (2) vulnerable open-source packages, (3) public S3 buckets in Terraform, and (4) runtime authentication flaws. Which toolset maps accurately to these four checks?
- **ID Stem**: Sebelum merilis API cloud-native, pipeline DevSecOps harus menangkap (1) injeksi SQL di kode sumber, (2) paket open-source rentan, (3) bucket S3 publik di Terraform, dan (4) celah autentikasi saat berjalan. Rangkaian alat mana yang tepat memetakan keempat pemeriksaan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Services Acquisition — SA-11 Developer Testing and Evaluation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** DAST for Terraform files, SAST for live HTTP endpoints, and manual review for all libraries. | **ID:** DAST untuk berkas Terraform, SAST untuk endpoint HTTP aktif, dan tinjauan manual untuk semua pustaka.
  - _Rationale EN_: DAST tests running applications, not static Terraform HCL; SAST analyzes source code, not live HTTP.
  - _Rationale ID_: DAST menguji aplikasi berjalan, bukan Terraform statis; SAST menganalisis kode sumber, bukan HTTP aktif.
- [   ] `opt_1`: **EN:** Antivirus signatures on developer laptops as a complete substitute for all four checks. | **ID:** Tanda tangan antivirus di laptop pengembang sebagai pengganti penuh keempat pemeriksaan tersebut.
  - _Rationale EN_: Endpoint antivirus does not detect SQL injection, vulnerable dependencies, or Terraform misconfigurations.
  - _Rationale ID_: Antivirus endpoint tidak mendeteksi injeksi SQL, dependensi rentan, maupun salah konfigurasi Terraform.
- [   ] `opt_2`: **EN:** Run only DAST in production after customer reports. | **ID:** Jalankan DAST di produksi setelah ada laporan insiden.
  - _Rationale EN_: Waiting until production customer reports violates shift-left DevSecOps principles.
  - _Rationale ID_: Menunggu laporan pelanggan di produksi melanggar prinsip DevSecOps shift-left.
- [KEY] `opt_3`: **EN:** SAST for code, SCA for packages, IaC for Terraform, DAST for runtime. | **ID:** SAST kode, SCA paket, pemindai IaC Terraform, DAST runtime.
  - _Rationale EN_: Correct: Each scanner targets a distinct artifact layer across build, infrastructure, and live execution.
  - _Rationale ID_: Benar: Tiap pemindai menyasar lapisan artefak yang berbeda dari kode, pustaka, infrastruktur, hingga runtime.

- **Explanation (EN)**: Comprehensive CI/CD security layers SAST (static code flaws), SCA (third-party CVEs/licenses), IaC scanning (Terraform/K8s misconfigurations), and DAST (black-box runtime testing against staging).
- **Explanation (ID)**: Keamanan CI/CD berlapis memadukan SAST (celah kode statis), SCA (CVE pustaka pihak ketiga), pemindai IaC (salah konfigurasi Terraform/K8s), dan DAST (uji runtime pada staging).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0022 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Across fifteen AWS and Azure subscriptions, an engineer accidentally opens port 22 to `0.0.0.0/0` and disables default storage encryption on a new bucket. Which cloud security tool continuously detects and alerts on these control-plane misconfigurations?
- **ID Stem**: Di lima belas langganan AWS dan Azure, seorang insinyur tidak sengaja membuka port 22 ke `0.0.0.0/0` dan menonaktifkan enkripsi bawaan pada bucket baru. Alat keamanan cloud mana yang terus mendeteksi dan memperingatkan salah konfigurasi control-plane ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Configuration Management — CM-6 Configuration Settings | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** CSPM continuously auditing cloud APIs against security baselines. | **ID:** CSPM mengaudit API cloud terhadap baseline keamanan secara kontinu.
  - _Rationale EN_: Correct: CSPM monitors control-plane configurations across multi-cloud accounts for drift and policy violations.
  - _Rationale ID_: Benar: CSPM memantau konfigurasi control-plane lintas akun cloud untuk mendeteksi pelanggaran kebijakan.
- [   ] `opt_1`: **EN:** Desktop email spam filters scanning newsletters. | **ID:** Filter spam email desktop pemindai buletin.
  - _Rationale EN_: Email spam filters have no visibility into cloud IAM, security groups, or storage buckets.
  - _Rationale ID_: Filter spam email tidak memiliki visibilitas ke IAM, security group, atau bucket cloud.
- [   ] `opt_2`: **EN:** Static PDF checklists printed and filed once every two years. | **ID:** Daftar periksa PDF statis yang dicetak dan diarsipkan setiap dua tahun sekali.
  - _Rationale EN_: Biennial paper checklists cannot detect real-time cloud configuration drift.
  - _Rationale ID_: Daftar periksa cetak dua tahunan tidak dapat mendeteksi perubahan konfigurasi cloud waktu nyata.
- [   ] `opt_3`: **EN:** A physical uninterruptible power supply (UPS) battery monitor in headquarters. | **ID:** Pemantau baterai catu daya tak terputus (UPS) fisik di kantor pusat.
  - _Rationale EN_: On-premises power monitors do not inspect public cloud API configurations.
  - _Rationale ID_: Pemantau daya listrik lokal tidak memeriksa konfigurasi API cloud publik.

- **Explanation (EN)**: CSPM continuously evaluates cloud control-plane settings (public buckets, open security groups, unencrypted volumes, overly permissive IAM) against compliance benchmarks like NIST SP 800-53 and CIS.
- **Explanation (ID)**: CSPM terus mengevaluasi pengaturan control-plane cloud (bucket publik, grup keamanan terbuka, enkripsi nonaktif, IAM berlebih) terhadap tolok ukur kepatuhan seperti NIST dan CIS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0023 — architecture_eng | L2 (Analyze / conceptual)

- **EN Stem**: An organization’s CSPM dashboard reports 100% compliant cloud control-plane configurations, yet an attacker exploits an application RCE flaw to spawn a cryptomining binary inside a running container. Which capability provides runtime workload visibility and blocking?
- **ID Stem**: Dasbor CSPM organisasi melaporkan konfigurasi control-plane cloud 100% patuh, namun penyerang mengeksploitasi celah RCE aplikasi untuk menjalankan biner penambang kripto di dalam kontainer aktif. Kapabilitas mana yang memberi visibilitas dan pemblokiran runtime beban kerja?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Cloud Security — CSPM and CWPP Architecture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Removing all health checks so compromised containers never restart. | **ID:** Menghapus seluruh pemeriksaan kesehatan agar kontainer terkompromi tidak pernah dimulai ulang.
  - _Rationale EN_: Removing health checks reduces availability without stopping malicious binaries.
  - _Rationale ID_: Menghapus pemeriksaan kesehatan merusak ketersediaan tanpa menghentikan biner berbahaya.
- [KEY] `opt_1`: **EN:** CWPP monitoring host/container processes, memory, and runtime. | **ID:** CWPP memantau proses, memori, dan runtime host/kontainer.
  - _Rationale EN_: Correct: CWPP inspects inside VMs, containers, and serverless workloads to detect/block runtime exploitation.
  - _Rationale ID_: Benar: CWPP memeriksa bagian dalam VM, kontainer, dan serverless untuk mendeteksi serta memblokir eksploitasi runtime.
- [   ] `opt_2`: **EN:** DNS registrar WHOIS lookup checking domain dates. | **ID:** Pencarian WHOIS DNS untuk tanggal perpanjangan domain.
  - _Rationale EN_: WHOIS domain metadata does not monitor container processes or runtime binaries.
  - _Rationale ID_: Metadata WHOIS domain tidak memantau proses kontainer maupun biner saat berjalan.
- [   ] `opt_3`: **EN:** Billing invoice PDF parser checking monthly cloud compute discounts. | **ID:** Pengurai faktur tagihan PDF yang memeriksa diskon komputasi cloud bulanan.
  - _Rationale EN_: Invoice parsing reviews financial charges after the fact, not live process execution.
  - _Rationale ID_: Pengurai faktur hanya meninjau tagihan bulanan, bukan eksekusi proses waktu nyata.

- **Explanation (EN)**: CSPM secures the cloud control plane (API configurations), while CWPP (Cloud Workload Protection Platform) secures the data/compute plane inside VMs, containers, and serverless functions with vulnerability scanning, FIM, and runtime EDR.
- **Explanation (ID)**: CSPM mengamankan control-plane cloud, sedangkan CWPP mengamankan beban kerja di dalam VM, kontainer, dan serverless melalui pemindaian kerentanan, FIM, dan deteksi proses runtime.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0024 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Security telemetry reveals employees are uploading confidential M&A spreadsheets to dozens of unapproved cloud file-sharing apps outside corporate IT’s visibility. Which cloud security control discovers this Shadow IT and enforces SaaS DLP?
- **ID Stem**: Telemetri keamanan mengungkap karyawan mengunggah spreadsheet M&A rahasia ke puluhan aplikasi berbagi berkas cloud tak berizin di luar pantauan TI perusahaan. Kontrol keamanan cloud mana yang menemukan Shadow IT ini dan menegakkan DLP SaaS?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Operations & Cloud — Cloud Access Security Broker (CASB) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Block all HTTPS port 443 traffic company-wide. | **ID:** Blokir seluruh lalu lintas HTTPS port 443 selamanya.
  - _Rationale EN_: Blocking all HTTPS breaks legitimate business operations and web access.
  - _Rationale ID_: Memblokir seluruh HTTPS melumpuhkan operasional bisnis yang sah.
- [   ] `opt_1`: **EN:** Asking employees to self-report personal SaaS accounts once a year by email. | **ID:** Meminta karyawan melaporkan sendiri akun SaaS pribadi setahun sekali melalui email.
  - _Rationale EN_: Annual self-reporting misses unsanctioned uploads and provides zero DLP enforcement.
  - _Rationale ID_: Pelaporan mandiri tahunan tidak mendeteksi unggahan tak sah dan tanpa penegakan DLP.
- [KEY] `opt_2`: **EN:** CASB combining discovery, inline proxy controls, and SaaS DLP. | **ID:** CASB memadukan penemuan, kontrol proksi inline, dan DLP SaaS.
  - _Rationale EN_: Correct: CASB bridges corporate users and cloud SaaS to uncover Shadow IT and enforce DLP/access policies.
  - _Rationale ID_: Benar: CASB menjembatani pengguna dan SaaS cloud untuk mengungkap Shadow IT serta menegakkan kebijakan DLP.
- [   ] `opt_3`: **EN:** Increasing laptop screen-saver lock timeout from five minutes to two hours. | **ID:** Memperpanjang batas waktu kunci penghemat layar laptop dari lima menit menjadi dua jam.
  - _Rationale EN_: Longer screen-lock timeouts weaken endpoint security and do not inspect SaaS uploads.
  - _Rationale ID_: Batas waktu kunci layar yang lebih lama memperlemah endpoint dan tidak memeriksa unggahan SaaS.

- **Explanation (EN)**: A Cloud Access Security Broker (CASB) sits between users and cloud services—using forward/reverse proxies and API integrations to discover Shadow IT, block risky uploads, and enforce DLP.
- **Explanation (ID)**: Cloud Access Security Broker (CASB) berada di antara pengguna dan layanan cloud—memakai proksi dan integrasi API untuk menemukan Shadow IT serta menegakkan DLP pada unggahan SaaS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0025 — architecture_eng | L4 (Evaluate / short_case)

- **EN Stem**: A national clearinghouse requires its cloud payment switch to survive an entire cloud-region outage with an RTO under 5 minutes and an RPO near zero. Why is a cold Backup-and-Restore DR pattern insufficient, and what architecture meets the target?
- **ID Stem**: Sebuah lembaga kliring nasional mewajibkan switch pembayaran cloud-nya bertahan dari gangguan penuh satu wilayah cloud dengan RTO di bawah 5 menit dan RPO mendekati nol. Mengapa pola DR Backup-and-Restore dingin tidak memadai, dan arsitektur apa yang memenuhi target?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning — CP-6, CP-7, and CP-10 Recovery | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ship encrypted USB drives overnight between regional offices as the primary failover plan. | **ID:** Kirim drive USB terenkripsi semalaman antar kantor regional sebagai rencana failover utama.
  - _Rationale EN_: Physical courier shipping violates both the 5-minute RTO and near-zero RPO.
  - _Rationale ID_: Pengiriman fisik lewat kurir jelas melanggar target RTO 5 menit dan RPO mendekati nol.
- [   ] `opt_1`: **EN:** Deploy all servers inside a single Availability Zone to avoid cross-region replication lag. | **ID:** Sebarkan seluruh server di dalam satu Availability Zone untuk menghindari jeda replikasi lintas wilayah.
  - _Rationale EN_: Single-AZ deployment fails completely during a regional outage.
  - _Rationale ID_: Penyebaran satu AZ akan tumbang total saat wilayah cloud mengalami gangguan.
- [   ] `opt_2`: **EN:** Run nightly batch backups once every 24 hours without automated DNS traffic steering. | **ID:** Jalankan cadangan batch malam setiap 24 jam tanpa pengalihan lalu lintas DNS otomatis.
  - _Rationale EN_: 24-hour backups allow up to 24 hours of data loss (RPO), failing near-zero RPO.
  - _Rationale ID_: Cadangan 24 jam berisiko kehilangan data hingga 24 jam, gagal memenuhi RPO mendekati nol.
- [KEY] `opt_3`: **EN:** Backup-Restore takes hours; use Multi-Region Active-Active replication. | **ID:** Backup-Restore butuh berjam-jam; pakai replikasi Multi-Region Active-Active.
  - _Rationale EN_: Correct: Active-Active keeps live compute and replicated state ready across regions for sub-5-minute failover.
  - _Rationale ID_: Benar: Active-Active menjaga komputasi aktif dan replikasi data siap lintas wilayah untuk failover di bawah 5 menit.

- **Explanation (EN)**: Cold Backup-and-Restore has high RTO (hours to provision infrastructure and restore terabytes). Meeting <5-minute RTO and near-zero RPO across regional failures requires Multi-Region Active-Active (or Hot Standby) with automated DNS/traffic failover.
- **Explanation (ID)**: Backup-and-Restore dingin memiliki RTO berjam-jam. Memenuhi RTO <5 menit dan RPO mendekati nol saat satu wilayah tumbang menuntut arsitektur Multi-Region Active-Active dengan failover otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0026 — architecture_eng | L2 (Apply / quantitative)

- **EN Stem**: During peak hours, a cloud commerce database processes 200 transactions per minute averaging $40 each. Upgrading from asynchronous 15-minute snapshot replication (RPO = 15 min) to continuous log shipping (RPO = 1 min) reduces maximum single-outage un-replicated transaction exposure by how much?
- **ID Stem**: Pada jam puncak, basis data perdagangan cloud memproses 200 transaksi per menit dengan rata-rata $40 per transaksi. Meningkatkan replikasi dari snapshot asinkron 15 menit (RPO = 15 menit) ke pengiriman log kontinu (RPO = 1 menit) menurunkan paparan nilai transaksi tak tereplikasi maksimum sebesar berapa?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Operations — Business Continuity RPO & BIA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** $112,000 per outage | **ID:** $112.000 per gangguan
  - _Rationale EN_: Correct: $120,000 exposure at 15-min RPO minus $8,000 exposure at 1-min RPO = $112,000 reduction.
  - _Rationale ID_: Benar: Paparan $120.000 pada RPO 15 menit dikurangi $8.000 pada RPO 1 menit = penurunan $112.000.
- [   ] `opt_1`: **EN:** $120,000 per outage | **ID:** $120.000 per gangguan
  - _Rationale EN_: $120,000 is the total 15-minute exposure without subtracting the remaining 1-minute RPO ($8,000).
  - _Rationale ID_: $120.000 adalah total paparan 15 menit tanpa mengurangi sisa RPO 1 menit ($8.000).
- [   ] `opt_2`: **EN:** $8,000 per outage | **ID:** $8.000 per gangguan
  - _Rationale EN_: $8,000 is the residual exposure at 1-minute RPO, not the exposure reduction.
  - _Rationale ID_: $8.000 adalah sisa paparan pada RPO 1 menit, bukan besarnya penurunan.
- [   ] `opt_3`: **EN:** $128,000 per outage | **ID:** $128.000 per gangguan
  - _Rationale EN_: $128,000 adds the two RPO exposures instead of taking their difference.
  - _Rationale ID_: $128.000 menjumlahkan kedua paparan alih-alih menghitung selisihnya.

- **Explanation (EN)**: At 200 tx/min × $40 = $8,000/min, a 15-minute RPO exposes $120,000 while a 1-minute RPO exposes $8,000—reducing maximum data-loss exposure by $112,000 per regional outage.
- **Explanation (ID)**: Pada laju 200 tx/menit × $40 = $8.000/menit, RPO 15 menit memaparkan $120.000 sedangkan RPO 1 menit hanya $8.000—menurunkan paparan kehilangan data sebesar $112.000 per gangguan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0027 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: An audit reveals three former employees still logged into cloud SaaS dashboards weeks after leaving because each tool maintained local passwords. Which identity architecture eliminates orphaned local accounts?
- **ID Stem**: Sebuah audit mengungkap tiga mantan karyawan masih masuk ke dasbor SaaS cloud berminggu-minggu setelah keluar karena tiap aplikasi memakai kata sandi lokal. Arsitektur identitas mana yang menghilangkan akun lokal yatim tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication — IA-2 & AC-2 Account Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disabling MFA prompts on SaaS logins. | **ID:** Menonaktifkan permintaan MFA pada login SaaS.
  - _Rationale EN_: Disabling MFA weakens authentication security and does not disable local accounts.
  - _Rationale ID_: Menonaktifkan MFA melemahkan keamanan autentikasi tanpa menutup akun lokal.
- [KEY] `opt_1`: **EN:** Federated SSO via SAML 2.0 or OIDC with SCIM deprovisioning. | **ID:** SSO terfederasi via SAML 2.0 atau OIDC dengan SCIM.
  - _Rationale EN_: Correct: Central IdP federation + SCIM deprovisioning revokes sessions and accounts immediately upon HR termination.
  - _Rationale ID_: Benar: Federasi IdP pusat dan SCIM mencabut sesi serta akun seketika saat terminasi SDM.
- [   ] `opt_2`: **EN:** Distributing a shared spreadsheet of local SaaS passwords updated every quarter. | **ID:** Membagikan spreadsheet berisi kata sandi SaaS lokal yang diperbarui setiap kuartal.
  - _Rationale EN_: Quarterly shared spreadsheets worsen credential exposure and leave 90-day offboarding gaps.
  - _Rationale ID_: Spreadsheet bersama per kuartal memperburuk paparan kredensial dan menyisakan celah 90 hari.
- [   ] `opt_3`: **EN:** Extending local password expiration policies from 90 days to 365 days. | **ID:** Memperpanjang masa kedaluwarsa kata sandi lokal dari 90 hari menjadi 365 hari.
  - _Rationale EN_: Longer local password lifetimes keep terminated employees active even longer.
  - _Rationale ID_: Masa berlaku kata sandi lokal yang lebih panjang justru membuat akun mantan pegawai aktif lebih lama.

- **Explanation (EN)**: Federating cloud apps to a central Identity Provider (IdP) using SAML 2.0 or OpenID Connect (OIDC), paired with SCIM automated deprovisioning, ensures immediate access revocation when an employee leaves.
- **Explanation (ID)**: Menghubungkan aplikasi cloud ke Identity Provider (IdP) pusat via SAML 2.0 atau OIDC bersama SCIM memastikan pencabutan akses seketika saat karyawan berhenti.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0028 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A cloud engineering team is building a native mobile app and single-page web client that must authenticate users against the corporate IdP and call REST microservices. Why is OpenID Connect (OIDC) preferred over SAML 2.0 here?
- **ID Stem**: Tim rekayasa cloud sedang membangun aplikasi seluler native dan klien web SPA yang harus mengautentikasi pengguna ke IdP korporat lalu memanggil layanan mikro REST. Mengapa OpenID Connect (OIDC) lebih dipilih dibanding SAML 2.0 di sini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Identity and Access Management — SAML, OAuth 2.0, and OIDC | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Eliminates HTTPS between mobile apps and IdP. | **ID:** Meniadakan HTTPS antara aplikasi seluler dan IdP.
  - _Rationale EN_: OIDC strictly requires TLS/HTTPS to protect tokens in transit.
  - _Rationale ID_: OIDC tetap mewajibkan TLS/HTTPS secara ketat untuk melindungi token saat transit.
- [   ] `opt_1`: **EN:** SAML 2.0 only works on on-premises mainframes and never supports cloud SaaS. | **ID:** SAML 2.0 hanya berjalan di mainframe lokal dan tidak pernah mendukung SaaS cloud.
  - _Rationale EN_: SAML 2.0 is widely used for enterprise browser-based cloud SaaS SSO.
  - _Rationale ID_: SAML 2.0 justru sangat lazim dipakai untuk SSO browser ke SaaS cloud perusahaan.
- [KEY] `opt_2`: **EN:** OIDC uses lightweight JSON/JWT over OAuth 2.0 for mobile and APIs. | **ID:** OIDC memakai JSON/JWT ringan di atas OAuth 2.0 untuk seluler dan API.
  - _Rationale EN_: Correct: OIDC’s REST/JSON design avoids heavy XML parsing and integrates cleanly with OAuth 2.0 API authorization.
  - _Rationale ID_: Benar: Desain REST/JSON pada OIDC menghindari penguraian XML berat dan menyatu dengan otorisasi API OAuth 2.0.
- [   ] `opt_3`: **EN:** SAML 2.0 cannot support cryptographic signatures from an enterprise Identity Provider. | **ID:** SAML 2.0 tidak mendukung tanda tangan kriptografis dari Identity Provider perusahaan.
  - _Rationale EN_: SAML 2.0 does support XML digital signatures; it is simply heavier for mobile/API flows.
  - _Rationale ID_: SAML 2.0 mendukung tanda tangan digital XML, hanya saja lebih berat untuk alur seluler dan API.

- **Explanation (EN)**: While SAML 2.0 excels at enterprise browser SSO using XML assertions, OpenID Connect (OIDC) layers identity verification (JSON Web Tokens) atop OAuth 2.0, making it ideal for mobile apps, SPAs, and RESTful API authorization.
- **Explanation (ID)**: Sementara SAML 2.0 unggul untuk SSO browser perusahaan berbasis XML, OIDC menambahkan lapisan identitas JWT di atas OAuth 2.0 sehingga ideal untuk aplikasi seluler, SPA, dan API REST.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0029 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: Once employees connect to a legacy corporate VPN, they can reach every internal cloud VPC subnet without re-verification, enabling rapid ransomware lateral movement. How does NIST SP 800-207 Zero Trust Architecture redesign this access model?
- **ID Stem**: Begitu karyawan terhubung ke VPN korporat lama, mereka dapat menjangkau seluruh subnet VPC cloud internal tanpa verifikasi ulang, memicu pergerakan lateral ransomware secara cepat. Bagaimana Arsitektur Zero Trust NIST SP 800-207 merancang ulang model akses ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Zero Trust Architecture — Tenets & Logical Components (PDP/PEP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Extend VPN session lifetimes to 30 days so users never face re-authentication prompts. | **ID:** Perpanjang masa sesi VPN menjadi 30 hari agar pengguna tidak pernah diminta autentikasi ulang.
  - _Rationale EN_: Long-lived VPN sessions increase lateral-movement blast radius.
  - _Rationale ID_: Sesi VPN berdurasi panjang memperbesar dampak pergerakan lateral penyerang.
- [   ] `opt_1`: **EN:** Merge all VPCs into one flat `/16` subnet. | **ID:** Gabungkan seluruh VPC ke satu subnet `/16` datar.
  - _Rationale EN_: Flat unsegmented networks violate Zero Trust micro-segmentation.
  - _Rationale ID_: Jaringan datar tanpa segmentasi melanggar prinsip mikro-segmentasi Zero Trust.
- [   ] `opt_2`: **EN:** Trust any packet originating from a corporate office IP address without checking user identity. | **ID:** Percayai setiap paket yang berasal dari alamat IP kantor korporat tanpa memeriksa identitas pengguna.
  - _Rationale EN_: Implicit trust based solely on IP location is the exact anti-pattern Zero Trust replaces.
  - _Rationale ID_: Kepercayaan implisit berdasar lokasi IP adalah pola lama yang digantikan oleh Zero Trust.
- [KEY] `opt_3`: **EN:** Evaluate identity, device posture, and context per session via PDP/PEP. | **ID:** Evaluasi identitas, postur perangkat, dan konteks tiap sesi lewat PDP/PEP.
  - _Rationale EN_: Correct: Zero Trust removes implicit subnet trust and enforces dynamic, per-session least privilege.
  - _Rationale ID_: Benar: Zero Trust menghapus kepercayaan implisit subnet dan menegakkan hak minimal dinamis per sesi.

- **Explanation (EN)**: NIST SP 800-207 states that network location never implies trust. Every access request is dynamically evaluated by the Policy Engine/Policy Decision Point (PDP) using identity, device health, and behavioral context, then enforced by a Policy Enforcement Point (PEP).
- **Explanation (ID)**: NIST SP 800-207 menegaskan lokasi jaringan tidak pernah berarti kepercayaan. Setiap permintaan akses dievaluasi dinamis oleh PDP berdasar identitas serta kesehatan perangkat lalu ditegakkan oleh PEP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0030 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Inside a shared Kubernetes cluster, a compromised public-facing blog pod can open unencrypted TCP connections directly to the internal payment-ledger service. Which Zero Trust network control blocks this east-west lateral path?
- **ID Stem**: Di dalam klaster Kubernetes bersama, pod blog publik yang terkompromi dapat membuka koneksi TCP tanpa enkripsi langsung ke layanan buku besar pembayaran internal. Kontrol jaringan Zero Trust mana yang memblokir jalur lateral east-west ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Zero Trust Deployment Models — Micro-Segmentation & Service Mesh | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Default-deny network policies with service-mesh mTLS workload identity. | **ID:** Kebijakan default-deny dengan identitas beban kerja mTLS service-mesh.
  - _Rationale EN_: Correct: Default-deny policies plus mTLS ensure only explicitly authorized, authenticated services communicate.
  - _Rationale ID_: Benar: Kebijakan default-deny dan mTLS memastikan hanya layanan terautentikasi resmi yang dapat berkomunikasi.
- [   ] `opt_1`: **EN:** Placing a perimeter WAF only in front of the public ingress while leaving pod-to-pod traffic open. | **ID:** Memasang WAF perimeter hanya di depan ingress publik sambil membiarkan lalu lintas antarpod terbuka.
  - _Rationale EN_: Perimeter WAFs inspect north-south ingress, not compromised east-west pod traffic.
  - _Rationale ID_: WAF perimeter hanya memeriksa lalu lintas masuk utara-selatan, bukan pergerakan lateral antarpod.
- [   ] `opt_2`: **EN:** Changing the payment-ledger service port from 8080 to 8081 without authentication. | **ID:** Mengubah port layanan buku besar pembayaran dari 8080 ke 8081 tanpa autentikasi.
  - _Rationale EN_: Port obfuscation is trivially discovered by a local port scan.
  - _Rationale ID_: Mengganti nomor port mudah ditemukan melalui pemindaian port lokal.
- [   ] `opt_3`: **EN:** Grant every pod `cluster-admin` service tokens. | **ID:** Beri setiap pod token layanan `cluster-admin`.
  - _Rationale EN_: Granting `cluster-admin` escalates blast radius to full cluster compromise.
  - _Rationale ID_: Memberikan `cluster-admin` memperparah dampak hingga pengambilalihan seluruh klaster.

- **Explanation (EN)**: Micro-segmentation inside cloud VPCs and Kubernetes clusters combines default-deny network policies with mutual TLS (mTLS) workload identities, ensuring every east-west service call is authenticated, encrypted, and explicitly authorized.
- **Explanation (ID)**: Mikro-segmentasi di VPC dan Kubernetes memadukan kebijakan jaringan default-deny dengan identitas kriptografis mTLS agar setiap komunikasi east-west terautentikasi, terenkripsi, dan diizinkan eksplisit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0031 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A GitHub Actions deployment workflow leaked a long-lived static cloud IAM access key in build logs, giving attackers persistent production access. How should engineers eliminate static deployment keys permanently?
- **ID Stem**: Alur kerja rilis GitHub Actions membocorkan kunci akses IAM cloud statis berumur panjang di log build, memberi penyerang akses produksi permanen. Bagaimana tim rekayasa harus menghapus kunci rilis statis secara permanen?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication — IA-5 Authenticator Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Make all CI/CD build logs publicly readable so external users can spot leaked keys. | **ID:** Jadikan seluruh log build CI/CD terbaca publik agar pihak luar dapat membantu memantau kunci bocor.
  - _Rationale EN_: Public build logs actively expose secrets to attackers.
  - _Rationale ID_: Log build publik justru memaparkan rahasia secara langsung ke penyerang.
- [KEY] `opt_1`: **EN:** OIDC workload federation issuing short-lived STS tokens per run. | **ID:** Federasi identitas OIDC yang menerbitkan token STS berumur pendek.
  - _Rationale EN_: Correct: Ephemeral STS tokens expire in minutes and leave no static credentials to steal.
  - _Rationale ID_: Benar: Token STS sementara kedaluwarsa dalam hitungan menit tanpa menyimpan kredensial statis.
- [   ] `opt_2`: **EN:** Encrypt the static key with ROT13 before pasting it directly into the YAML pipeline file. | **ID:** Enkripsi kunci statis dengan ROT13 sebelum menempelkannya langsung ke berkas YAML pipeline.
  - _Rationale EN_: ROT13 is trivial obfuscation and static keys remain valid indefinitely if decoded.
  - _Rationale ID_: ROT13 hanyalah penyamaran sepele dan kunci statis tetap berlaku terus bila terbaca.
- [   ] `opt_3`: **EN:** Rotate static keys manually once every two years while keeping admin permissions. | **ID:** Rotasi kunci statis secara manual setiap dua tahun sambil mempertahankan izin admin.
  - _Rationale EN_: Biennial manual rotation leaves a massive exposure window after any leak.
  - _Rationale ID_: Rotasi manual dua tahunan menyisakan jendela paparan sangat lebar saat terjadi kebocoran.

- **Explanation (EN)**: Workload Identity Federation via OIDC allows CI/CD runners and cloud workloads to obtain short-lived, scoped STS tokens dynamically—eliminating static long-lived API keys.
- **Explanation (ID)**: Workload Identity Federation via OIDC memungkinkan runner CI/CD memperoleh token STS berumur pendek dan terbatas lingkup secara dinamis sehingga kunci API statis tidak lagi diperlukan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0032 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Twenty-five SREs currently hold permanent `AdministratorAccess` on production cloud accounts 24/7, creating high risk if any laptop is phished. Which Privileged Access Management (PAM) control reduces standing privilege exposure?
- **ID Stem**: Dua puluh lima SRE saat ini memegang peran `AdministratorAccess` permanen di akun cloud produksi 24/7, menciptakan risiko tinggi jika ada laptop terkena phishing. Kontrol PAM mana yang menekan paparan hak istimewa permanen ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — AC-6(2) Non-Privileged Access for Nonsecurity Functions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Removing all read-only permissions so engineers must always log in as root. | **ID:** Menghapus seluruh izin baca-saja agar insinyur selalu masuk sebagai root.
  - _Rationale EN_: Forcing root logins for routine inspection violates least privilege.
  - _Rationale ID_: Memaksa login root untuk inspeksi rutin melanggar prinsip hak minimal.
- [   ] `opt_1`: **EN:** Disable session timeouts on cloud console logins. | **ID:** Matikan batas waktu sesi pada login konsol cloud.
  - _Rationale EN_: Infinite privileged sessions increase hijacking risk.
  - _Rationale ID_: Sesi berhak istimewa tanpa batas waktu memperbesar risiko pembajakan sesi.
- [KEY] `opt_2`: **EN:** Just-In-Time elevation granting time-bound admin roles with MFA. | **ID:** Elevasi Just-In-Time memberi peran admin berbatas waktu dengan MFA.
  - _Rationale EN_: Correct: JIT eliminates standing privileges while preserving rapid incident response with full audit trails.
  - _Rationale ID_: Benar: JIT menghapus hak istimewa permanen sambil menjaga respons insiden cepat dengan jejak audit lengkap.
- [   ] `opt_3`: **EN:** Assigning the root account credentials to a shared Slack channel for emergency convenience. | **ID:** Menaruh kredensial akun root di kanal Slack bersama demi kemudahan darurat.
  - _Rationale EN_: Sharing root credentials destroys accountability and violates basic IAM security.
  - _Rationale ID_: Berbagi kredensial root merusak akuntabilitas dan melanggar prinsip dasar keamanan IAM.

- **Explanation (EN)**: Just-In-Time (JIT) / Zero Standing Privilege (ZSP) keeps daily roles read-only and elevates engineers to administrative permissions only for a short, approved, and logged window.
- **Explanation (ID)**: Just-In-Time (JIT) menjaga peran harian tetap baca-saja dan menaikkan hak admin hanya selama jendela waktu singkat yang disetujui serta tercatat audit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0033 — iam_network | L2 (Apply / analytical)

- **EN Stem**: An isolated private-subnet analytics cluster accesses cloud object storage and KMS through a public NAT gateway, exposing traffic to internet routing and incurring NAT data charges. Which cloud networking feature fixes this?
- **ID Stem**: Sebuah klaster analitik di subnet privat mengakses object storage cloud dan KMS melalui gateway NAT publik, memaparkan lalu lintas ke perutean internet dan memicu biaya data NAT. Fitur jaringan cloud mana yang memperbaiki hal ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Communications Protection — SC-7 Boundary Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assigning public Elastic IP addresses directly to every internal analytics worker node. | **ID:** Memberikan alamat IP publik langsung ke setiap simpul pekerja analitik internal.
  - _Rationale EN_: Assigning public IPs exposes internal compute nodes directly to internet scanning.
  - _Rationale ID_: Memberi IP publik memaparkan simpul komputasi internal langsung ke pemindaian internet.
- [   ] `opt_1`: **EN:** Downgrading storage API calls from HTTPS to unencrypted HTTP to reduce NAT CPU load. | **ID:** Menurunkan panggilan API penyimpanan dari HTTPS ke HTTP tanpa enkripsi untuk mengurangi beban CPU NAT.
  - _Rationale EN_: Removing TLS exposes credentials and data in plaintext.
  - _Rationale ID_: Menghapus TLS memaparkan kredensial dan data dalam bentuk teks biasa.
- [   ] `opt_2`: **EN:** Opening inbound `0.0.0.0/0` on all worker security groups to bypass NAT translation. | **ID:** Membuka akses masuk `0.0.0.0/0` pada seluruh security group pekerja untuk melewati translasi NAT.
  - _Rationale EN_: Opening inbound `0.0.0.0/0` creates severe internet exposure.
  - _Rationale ID_: Membuka akses masuk `0.0.0.0/0` menciptakan paparan internet yang sangat berbahaya.
- [KEY] `opt_3`: **EN:** VPC Private Endpoints keeping storage and KMS traffic on private links. | **ID:** VPC Private Endpoint menjaga lalu lintas di jalur privat CSP.
  - _Rationale EN_: Correct: Private Endpoints / PrivateLink keep traffic off the public internet and eliminate NAT gateway bottlenecks.
  - _Rationale ID_: Benar: Private Endpoint menjaga lalu lintas tetap di jaringan privat penyedia cloud tanpa melewati internet publik.

- **Explanation (EN)**: VPC Gateway/Interface Private Endpoints (PrivateLink) connect private subnets directly to cloud services over the provider’s internal network, improving security posture and avoiding public NAT egress fees.
- **Explanation (ID)**: VPC Private Endpoint menghubungkan subnet privat langsung ke layanan cloud melalui jaringan internal penyedia, meningkatkan keamanan sekaligus memangkas biaya NAT publik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0034 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A cloud-hosted retail API uses L3/L4 network DDoS protection, yet attackers still execute SQL injection and automated credential-stuffing attacks over valid HTTPS port 443 requests. Which edge control addresses these Layer 7 attacks?
- **ID Stem**: Sebuah API ritel di cloud sudah memakai proteksi DDoS jaringan L3/L4, namun penyerang tetap menjalankan injeksi SQL dan credential-stuffing otomatis melalui permintaan HTTPS port 443 yang sah. Kontrol tepi mana yang menangani serangan Layer 7 ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Communication and Network Security — Edge & Web Application Firewalls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Layer 7 WAF inspecting HTTP payloads, headers, and bot rate limits. | **ID:** WAF Layer 7 memeriksa payload HTTP, header, dan batas laju bot.
  - _Rationale EN_: Correct: L7 WAFs inspect decrypted HTTP requests to block OWASP Top 10 payloads and abusive bot traffic.
  - _Rationale ID_: Benar: WAF Layer 7 memeriksa permintaan HTTP terdekripsi untuk memblokir payload OWASP dan serangan bot.
- [   ] `opt_1`: **EN:** Closing TCP port 443 at the network firewall so no customer can reach the API. | **ID:** Menutup port TCP 443 di firewall jaringan agar tidak ada pelanggan yang dapat mengakses API.
  - _Rationale EN_: Blocking port 443 causes a complete self-inflicted outage.
  - _Rationale ID_: Menutup port 443 menyebabkan gangguan layanan total bagi pelanggan sah.
- [   ] `opt_2`: **EN:** Increasing DNS TTL values from 60 seconds to 7 days. | **ID:** Menaikkan nilai TTL DNS dari 60 detik menjadi 7 hari.
  - _Rationale EN_: DNS caching TTL does not inspect or block malicious HTTP application payloads.
  - _Rationale ID_: Nilai TTL cache DNS tidak memeriksa atau memblokir payload aplikasi HTTP berbahaya.
- [   ] `opt_3`: **EN:** Disabling TLS certificates so network firewalls can read raw HTTP traffic faster. | **ID:** Menonaktifkan sertifikat TLS agar firewall jaringan dapat membaca lalu lintas HTTP mentah lebih cepat.
  - _Rationale EN_: Removing HTTPS exposes customer credentials and payment tokens in transit.
  - _Rationale ID_: Menghapus HTTPS memaparkan kredensial dan token pembayaran pelanggan di jaringan.

- **Explanation (EN)**: Defense-in-depth at the cloud edge pairs L3/L4 volumetric DDoS mitigation (stopping SYN/UDP floods) with an L7 WAF (inspecting HTTP requests for SQLi, XSS, and credential-stuffing bots).
- **Explanation (ID)**: Pertahanan berlapis di tepi cloud memadukan mitigasi DDoS volumetrik L3/L4 dengan WAF Layer 7 untuk memeriksa payload HTTP terhadap injeksi SQL, XSS, dan bot credential-stuffing.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0035 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: An enterprise manages forty cloud member accounts, and local account administrators keep disabling centralized audit logging or launching GPUs in unapproved foreign regions. Which control enforces an unbypassable guardrail across all member accounts?
- **ID Stem**: Sebuah perusahaan mengelola empat puluh akun anggota cloud, dan administrator akun lokal terus menonaktifkan pencatatan audit terpusat atau menyalakan GPU di wilayah asing tak berizin. Kontrol mana yang menegakkan pagar pengaman tak dapat dilewati di seluruh akun anggota?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — AC-3 Access Enforcement & Organizational Guardrails | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete all non-production sandbox accounts permanently. | **ID:** Hapus seluruh akun sandbox non-produksi selamanya.
  - _Rationale EN_: Removing sandboxes halts development instead of enforcing clean multi-account guardrails.
  - _Rationale ID_: Menghapus sandbox menghambat pengembangan alih-alih menerapkan pagar pengaman multi-akun.
- [KEY] `opt_1`: **EN:** Organization SCPs denying audit-tampering and unapproved regions. | **ID:** SCP organisasi yang melarang perusakan audit dan wilayah tak berizin.
  - _Rationale EN_: Correct: Explicit `Deny` in an organization SCP overrides any local account IAM administrator policy.
  - _Rationale ID_: Benar: Penolakan eksplisit pada SCP organisasi mengalahkan kebijakan administrator akun lokal mana pun.
- [   ] `opt_2`: **EN:** Sending a polite monthly reminder email asking local admins not to touch audit logs. | **ID:** Mengirim email pengingat bulanan yang sopan agar admin lokal tidak menyentuh log audit.
  - _Rationale EN_: Advisory emails do not prevent accidental or malicious modification by local admins.
  - _Rationale ID_: Email imbauan tidak mencegah perubahan tidak disengaja maupun berbahaya oleh admin lokal.
- [   ] `opt_3`: **EN:** Granting every member account `OrganizationAccountAccessRole` to edit root billing. | **ID:** Memberikan `OrganizationAccountAccessRole` ke setiap akun anggota untuk mengubah tagihan pusat.
  - _Rationale EN_: Granting organization-wide admin access weakens rather than strengthens boundaries.
  - _Rationale ID_: Memberi akses admin organisasi justru melemahkan batas keamanan.

- **Explanation (EN)**: Service Control Policies (SCPs) or Organization Policy constraints define the maximum available permissions for member accounts. Even a local account `Administrator` cannot override an explicit organizational `Deny`.
- **Explanation (ID)**: Service Control Policies (SCP) menetapkan batas izin maksimum bagi akun anggota. Bahkan `Administrator` akun lokal tidak dapat melewati penolakan eksplisit di tingkat organisasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0036 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: A cloud API gateway verifies a valid OAuth 2.0 JWT access token on every request, yet any logged-in user can change `/api/v1/invoices/1042` to `/1043` and download another customer’s invoice. What authorization flaw is occurring?
- **ID Stem**: Sebuah API gateway cloud memverifikasi token akses JWT OAuth 2.0 yang sah pada setiap permintaan, namun pengguna mana pun yang sudah masuk dapat mengubah `/api/v1/invoices/1042` menjadi `/1043` dan mengunduh faktur pelanggan lain. Celah otorisasi apa yang terjadi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — AC-3(7) Role/Attribute-Based Access Enforcement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** DNS cache poisoning redirecting API calls to an unauthenticated staging server. | **ID:** Keracunan cache DNS yang mengalihkan panggilan API ke server staging tanpa autentikasi.
  - _Rationale EN_: The gateway is actively verifying valid JWTs, ruling out unauthenticated DNS hijacking.
  - _Rationale ID_: Gateway secara aktif memverifikasi JWT yang sah, bukan pengalihan DNS tanpa autentikasi.
- [   ] `opt_1`: **EN:** Insufficient JWT RSA key length causing random invoice IDs to collide. | **ID:** Panjang kunci RSA JWT tidak memadai sehingga ID faktur acak saling bertabrakan.
  - _Rationale EN_: RSA key length protects token integrity, not URL path parameter authorization.
  - _Rationale ID_: Panjang kunci RSA melindungi integritas token, bukan otorisasi parameter jalur URL.
- [KEY] `opt_2`: **EN:** Broken Object Level Authorization (BOLA) missing ownership checks. | **ID:** Broken Object Level Authorization (BOLA) tanpa cek kepemilikan.
  - _Rationale EN_: Correct: Token signature validation alone does not verify that the caller owns the requested invoice ID.
  - _Rationale ID_: Benar: Validasi tanda tangan token saja tidak memeriksa apakah pemanggil adalah pemilik ID faktur tersebut.
- [   ] `opt_3`: **EN:** TLS 1.3 cipher mismatch between the mobile browser and load balancer. | **ID:** Ketidakcocokan cipher TLS 1.3 antara peramban seluler dan penyeimbang beban.
  - _Rationale EN_: Transport encryption is functioning; the flaw is missing object-level authorization logic.
  - _Rationale ID_: Enkripsi transport berjalan normal; celahnya ada pada ketiadaan logika otorisasi objek.

- **Explanation (EN)**: Authentication (validating a JWT) is distinct from authorization. APIs must enforce object-level ownership checks (`invoice.owner_id == token.sub`) alongside least-privilege OAuth 2.0 scopes to prevent BOLA/IDOR.
- **Explanation (ID)**: Autentikasi (memvalidasi JWT) berbeda dari otorisasi. API wajib menegakkan pemeriksaan kepemilikan tingkat objek (`invoice.owner_id == token.sub`) bersama cakupan OAuth 2.0 untuk mencegah BOLA.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0037 — iam_network | L4 (Evaluate / analytical)

- **EN Stem**: Cloud administrators currently use SMS OTP and 6-digit TOTP apps, yet an attacker using an Adversary-in-the-Middle (AiTM) reverse-proxy phishing site captures both passwords and OTP codes in real time. Which MFA upgrades defeats AiTM phishing?
- **ID Stem**: Administrator cloud saat ini memakai SMS OTP dan aplikasi TOTP 6 digit, namun penyerang yang memakai situs phishing proksi-balik Adversary-in-the-Middle (AiTM) mencuri kata sandi sekaligus kode OTP seketika. Peningkatan MFA mana yang menggagalkan phishing AiTM?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication — IA-2(6) Phishing-Resistant MFA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switching from 6-digit TOTP codes to 4-digit email verification PINs. | **ID:** Beralih dari kode TOTP 6 digit ke PIN verifikasi email 4 digit.
  - _Rationale EN_: Shorter email PINs are even weaker and still trivially relayed by AiTM proxies.
  - _Rationale ID_: PIN email 4 digit lebih lemah dan tetap mudah diteruskan oleh proksi AiTM.
- [   ] `opt_1`: **EN:** Requiring administrators to enter two different SMS codes back-to-back. | **ID:** Mewajibkan administrator memasukkan dua kode SMS berbeda secara berurutan.
  - _Rationale EN_: AiTM proxies relay multiple SMS codes just as easily as one.
  - _Rationale ID_: Proksi AiTM dapat meneruskan dua kode SMS semudah meneruskan satu kode.
- [   ] `opt_2`: **EN:** Disabling MFA completely and relying solely on 20-character passwords. | **ID:** Menonaktifkan MFA sepenuhnya dan hanya mengandalkan kata sandi 20 karakter.
  - _Rationale EN_: Passwords alone are captured directly by AiTM phishing pages.
  - _Rationale ID_: Kata sandi saja langsung tertangkap oleh halaman phishing AiTM.
- [KEY] `opt_3`: **EN:** FIDO2/WebAuthn hardware keys bound to the authentic IdP origin. | **ID:** Kunci FIDO2/WebAuthn yang terikat kriptografis pada domain IdP asli.
  - _Rationale EN_: Correct: Origin-bound WebAuthn assertions fail automatically when presented on a lookalike phishing domain.
  - _Rationale ID_: Benar: Asersi WebAuthn yang terikat domain asal otomatis gagal saat dijalankan pada domain phishing tiruan.

- **Explanation (EN)**: Unlike SMS or TOTP codes—which users can be tricked into typing into an AiTM reverse proxy—FIDO2/WebAuthn binds cryptographic signatures to the exact TLS origin, providing true phishing-resistant MFA.
- **Explanation (ID)**: Berbeda dari kode SMS atau TOTP yang dapat diteruskan proksi AiTM, FIDO2/WebAuthn mengikat tanda tangan kriptografis pada domain TLS asli sehingga kebal terhadap phishing proksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0038 — iam_network | L2 (Apply / quantitative)

- **EN Stem**: A Zero Trust Policy Decision Point (PDP) serves 60,000 concurrent cloud sessions. If security tightens access-token TTL from 60 minutes (3,600 s) down to 5 minutes (300 s) to accelerate revocation, what steady-state token-refresh rate (requests/sec) must the PDP sustain?
- **ID Stem**: Sebuah Policy Decision Point (PDP) Zero Trust melayani 60.000 sesi cloud bersamaan. Jika tim keamanan memperketat TTL token akses dari 60 menit (3.600 detik) menjadi 5 menit (300 detik) agar pencabutan lebih cepat, berapa laju pembaruan token (permintaan/detik) yang harus ditopang PDP?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Zero Trust Architecture — Policy Engine Scaling & Session Evaluation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 200 requests per second | **ID:** 200 permintaan per detik
  - _Rationale EN_: Correct: 60,000 concurrent sessions / 300 seconds = 200 requests/second.
  - _Rationale ID_: Benar: 60.000 sesi bersamaan / 300 detik = 200 permintaan/detik.
- [   ] `opt_1`: **EN:** 16.7 requests per second | **ID:** 16,7 permintaan per detik
  - _Rationale EN_: 16.7 req/s was the old rate at 60-minute (3,600 s) TTL, before tightening to 5 minutes.
  - _Rationale ID_: 16,7 req/dtk adalah laju lama pada TTL 60 menit, sebelum diperketat menjadi 5 menit.
- [   ] `opt_2`: **EN:** 1,200 requests per second | **ID:** 1.200 permintaan per detik
  - _Rationale EN_: 1,200 divides 60,000 by 50 seconds instead of 300 seconds (5 minutes).
  - _Rationale ID_: 1.200 membagi 60.000 dengan 50 detik, bukan 300 detik (5 menit).
- [   ] `opt_3`: **EN:** 12,000 requests per second | **ID:** 12.000 permintaan per detik
  - _Rationale EN_: 12,000 divides 60,000 by 5 minutes without converting minutes to seconds.
  - _Rationale ID_: 12.000 membagi 60.000 dengan 5 menit tanpa mengonversi menit ke detik.

- **Explanation (EN)**: Dividing 60,000 active sessions by the 300-second (5-minute) TTL yields 200 token-refresh evaluations per second—a 12× jump from the 16.67 req/s at 60-minute TTL.
- **Explanation (ID)**: Membagi 60.000 sesi aktif dengan TTL 300 detik (5 menit) menghasilkan 200 evaluasi pembaruan token per detik—naik 12 kali lipat dari 16,67 req/dtk pada TTL 60 menit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0039 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: An incident responder detects an active cryptominer and data-staging script on a production cloud VM. How should the responder preserve forensic evidence without losing volatile memory or violating multi-tenant boundaries?
- **ID Stem**: Seorang penanggap insiden mendeteksi penambang kripto aktif dan skrip penyiapan data di sebuah VM cloud produksi. Bagaimana penanggap harus menjaga bukti forensik tanpa kehilangan memori volatil atau melanggar batas multi-tenant?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Operations — Cloud Forensics & Evidence Handling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Log into the compromised VM as root and run `apt-get upgrade` before collecting logs. | **ID:** Masuk ke VM terkompromi sebagai root dan jalankan `apt-get upgrade` sebelum mengumpulkan log.
  - _Rationale EN_: Modifying files on a live compromised host contaminates timestamps and overwrites artifacts.
  - _Rationale ID_: Memodifikasi berkas di host terkompromi merusak stempel waktu dan menimpa artefak bukti.
- [KEY] `opt_1`: **EN:** Isolate VM via security groups, capture RAM, and snapshot volumes. | **ID:** Isolasi VM lewat security group, tangkap RAM, dan snapshot volume.
  - _Rationale EN_: Correct: Network quarantine preserves running state for memory acquisition and clean volume snapshots.
  - _Rationale ID_: Benar: Karantina jaringan menjaga kondisi berjalan untuk akuisisi memori dan snapshot volume yang bersih.
- [   ] `opt_2`: **EN:** Immediately terminate and delete the VM instance so the attacker disconnects faster. | **ID:** Segera hentikan dan hapus instans VM agar penyerang terputus lebih cepat.
  - _Rationale EN_: Terminating deletes volatile RAM and ephemeral disks, destroying critical forensic evidence.
  - _Rationale ID_: Menghapus instans melenyapkan RAM volatil dan disk sementara sehingga bukti forensik hilang.
- [   ] `opt_3`: **EN:** Demand raw physical disk imaging of the CSP’s multi-tenant storage array hosting other customers. | **ID:** Menuntut pencitraan disk fisik mentah dari array penyimpanan multi-tenant CSP yang memuat pelanggan lain.
  - _Rationale EN_: Imaging shared multi-tenant arrays violates other tenants’ confidentiality and CSP policy.
  - _Rationale ID_: Mencitra array fisik multi-tenant melanggar kerahasiaan penyewa lain dan kebijakan penyedia.

- **Explanation (EN)**: Cloud forensic best practice avoids immediate instance termination (which wipes volatile RAM) and avoids multi-tenant physical imaging. Instead, quarantine network access, acquire RAM, snapshot volumes to a locked forensic account, and record SHA-256 hashes.
- **Explanation (ID)**: Praktik forensik cloud menghindari penghapusan instans seketika (yang menghapus RAM) maupun pencitraan fisik multi-tenant. Lakukan karantina jaringan, akuisisi RAM, snapshot volume ke akun forensik, dan catat hash SHA-256.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0040 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: During a breach investigation, responders discover the attacker used compromised workload-account admin credentials to disable logging and delete local log buckets. What logging architecture prevents evidence tampering?
- **ID Stem**: Selama investigasi pelanggaran, penanggap mendapati penyerang memakai kredensial admin akun beban kerja yang bocor untuk mematikan pencatatan dan menghapus bucket log lokal. Arsitektur logging apa yang mencegah perusakan bukti ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Audit and Accountability — AU-9 Protection of Audit Information | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Export weekly log archives manually onto a shared developer workstation. | **ID:** Ekspor arsip log mingguan secara manual ke stasiun kerja pengembang bersama.
  - _Rationale EN_: Weekly manual exports miss real-time tampering and lack cryptographic immutability.
  - _Rationale ID_: Ekspor manual mingguan tertinggal dari perusakan seketika dan tanpa jaminan imutabilitas.
- [   ] `opt_1`: **EN:** Turn off cloud API audit trails so attackers have fewer files to read. | **ID:** Matikan jejak audit API cloud agar penyerang memiliki lebih sedikit berkas untuk dibaca.
  - _Rationale EN_: Disabling audit trails blinds detection and violates NIST AU controls.
  - _Rationale ID_: Mematikan jejak audit membutakan deteksi dan melanggar kontrol audit NIST AU.
- [KEY] `opt_2`: **EN:** Stream logs to a separate security account with WORM Object Lock. | **ID:** Alirkan log ke akun keamanan terpisah dengan WORM Object Lock.
  - _Rationale EN_: Correct: Cross-account isolation plus WORM immutability stops compromised workload admins from altering history.
  - _Rationale ID_: Benar: Isolasi lintas akun ditambah imutabilitas WORM mencegah admin akun terkompromi menghapus jejak.
- [   ] `opt_3`: **EN:** Store all audit logs in `/var/log` inside the same production web server VM. | **ID:** Simpan seluruh log audit di `/var/log` di dalam VM server web produksi yang sama.
  - _Rationale EN_: Local logs on compromised VMs are trivially altered or wiped by attackers.
  - _Rationale ID_: Log lokal di VM yang terkompromi sangat mudah diubah atau dihapus oleh penyerang.

- **Explanation (EN)**: Per NIST SP 800-53 AU-9, audit logs must be protected from unauthorized modification or deletion. Shipping cloud telemetry into an isolated security account with WORM (Write-Once-Read-Many) Object Lock preserves forensic integrity.
- **Explanation (ID)**: Menurut NIST SP 800-53 AU-9, log audit wajib dilindungi dari modifikasi atau penghapusan. Mengirim telemetri ke akun keamanan terpisah dengan WORM Object Lock menjaga keutuhan bukti forensik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0041 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: An internal red team plans a penetration test of a company’s cloud-hosted web application. Which activity generally violates Cloud Service Provider acceptable-use rules unless explicitly pre-authorized?
- **ID Stem**: Tim merah internal merencanakan uji penetrasi pada aplikasi web perusahaan yang di-host di cloud. Aktivitas mana yang umumnya melanggar aturan penggunaan wajar penyedia cloud kecuali mendapat izin tertulis sebelumnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Assessment and Testing — Cloud Penetration Testing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Testing the customer’s own staging web API for broken authentication and XSS flaws. | **ID:** Menguji API web staging milik pelanggan sendiri untuk celah autentikasi rusak dan XSS.
  - _Rationale EN_: Testing customer-owned application logic is standard authorized scope.
  - _Rationale ID_: Menguji logika aplikasi milik pelanggan sendiri merupakan cakupan uji yang lazim diizinkan.
- [   ] `opt_1`: **EN:** Reviewing the customer’s own Terraform templates for overly permissive IAM policies. | **ID:** Meninjau templat Terraform milik pelanggan sendiri untuk menemukan kebijakan IAM berlebih.
  - _Rationale EN_: Static IaC security review runs locally and never touches shared CSP infrastructure.
  - _Rationale ID_: Tinjauan statis IaC berjalan lokal dan tidak menyentuh infrastruktur bersama penyedia.
- [   ] `opt_2`: **EN:** Running authenticated SAST scans inside the customer’s private CI/CD runner. | **ID:** Menjalankan pemindaian SAST terautentikasi di dalam runner CI/CD privat milik pelanggan.
  - _Rationale EN_: Internal SAST scanning in CI/CD is entirely within customer control.
  - _Rationale ID_: Pemindaian SAST internal di CI/CD sepenuhnya berada di bawah kendali pelanggan.
- [KEY] `opt_3`: **EN:** Volumetric DoS floods or probing shared CSP control-plane endpoints. | **ID:** Banjir DoS volumetrik atau memindai endpoint control-plane bersama CSP.
  - _Rationale EN_: Correct: Volumetric DoS and testing shared CSP infrastructure affect other tenants and violate CSP terms.
  - _Rationale ID_: Benar: DoS volumetrik dan pengujian infrastruktur bersama CSP berdampak pada penyewa lain.

- **Explanation (EN)**: Cloud penetration testing must stay within customer-owned assets (applications, APIs, VM configurations) and follow CSP policies—prohibiting volumetric DoS attacks, DNS zone walking, or attacking shared hypervisor/control-plane services.
- **Explanation (ID)**: Uji penetrasi cloud harus tetap berada di aset milik pelanggan dan mematuhi aturan CSP—melarang serangan DoS volumetrik atau pengujian langsung pada hypervisor maupun control-plane bersama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0042 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: At 03:00 local time, cloud threat detection flags an IAM access key enumerating S3 buckets and attempting `iam:CreateUser` from an anomalous foreign IP. What automated SOAR playbook action minimizes damage safely?
- **ID Stem**: Pukul 03.00 waktu setempat, deteksi ancaman cloud menandai kunci akses IAM yang mendaftar bucket S3 dan mencoba `iam:CreateUser` dari IP asing mencurigakan. Tindakan playbook SOAR otomatis mana yang meminimalkan dampak secara aman?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Incident Response — IR-4 Incident Handling & Automated Containment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Attach an explicit-deny quarantine policy, revoke sessions, and page SOC. | **ID:** Pasang kebijakan karantina explicit-deny, cabut sesi, dan panggil SOC.
  - _Rationale EN_: Correct: Explicit-deny quarantine halts attacker API calls in seconds while preserving audit evidence.
  - _Rationale ID_: Benar: Karantina explicit-deny menghentikan panggilan API penyerang dalam hitungan detik tanpa menghapus log.
- [   ] `opt_1`: **EN:** Delete the entire cloud account and all customer databases automatically. | **ID:** Hapus seluruh akun cloud beserta seluruh basis data pelanggan secara otomatis.
  - _Rationale EN_: Automated account deletion causes catastrophic business downtime.
  - _Rationale ID_: Penghapusan akun otomatis menimbulkan gangguan bisnis yang fatal.
- [   ] `opt_2`: **EN:** Wait until Monday morning’s weekly operations meeting to review the alert. | **ID:** Tunggu hingga rapat operasional mingguan Senin pagi untuk meninjau peringatan tersebut.
  - _Rationale EN_: Waiting days allows complete data exfiltration and persistence.
  - _Rationale ID_: Menunggu berhari-hari memberi waktu penuh bagi penyerang untuk mencuri data dan menanam akses.
- [   ] `opt_3`: **EN:** Email the suspicious IP address asking whether the access was authorized. | **ID:** Kirim email ke pemilik alamat IP mencurigakan untuk menanyakan apakah akses tersebut sah.
  - _Rationale EN_: Contacting an external attacker tips them off and wastes critical containment seconds.
  - _Rationale ID_: Menghubungi penyerang eksternal hanya memberi tahu mereka dan membuang waktu penanggulangan.

- **Explanation (EN)**: Security Orchestration, Automation, and Response (SOAR) playbooks contain cloud credential compromise in seconds by attaching an explicit `Deny *` policy, revoking STS sessions, and opening a high-priority SOC ticket.
- **Explanation (ID)**: Playbook SOAR menahan kompromi kredensial cloud dalam hitungan detik dengan menempelkan kebijakan `Deny *` eksplisit, mencabut sesi STS aktif, dan memicu tiket SOC prioritas tinggi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0043 — secops_testing | L4 (Evaluate / analytical)

- **EN Stem**: A cloud vulnerability scanner flags 1,200 findings across containers and VMs. Which finding warrants immediate emergency patching ahead of isolated internal low-exposure CVEs?
- **ID Stem**: Pemindai kerentanan cloud menandai 1.200 temuan di seluruh kontainer dan VM. Temuan mana yang paling layak mendapat penambalan darurat segera mendahului CVE internal berpaparan rendah?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Risk Assessment & System Integrity — RA-5 & SI-2 Flaw Remediation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A deprecated documentation typo in an unused README markdown file. | **ID:** Kesalahan ketik dokumentasi usang pada berkas markdown README yang tidak terpakai.
  - _Rationale EN_: Documentation typos pose zero technical exploitation risk.
  - _Rationale ID_: Kesalahan ketik dokumentasi tidak menimbulkan risiko eksploitasi teknis.
- [KEY] `opt_1`: **EN:** Internet-facing API container with exploited RCE and KMS decrypt access. | **ID:** Kontainer API publik dengan RCE aktif dieksploitasi dan akses KMS.
  - _Rationale EN_: Correct: Internet reachability + active exploitation + sensitive KMS reachability creates maximum immediate risk.
  - _Rationale ID_: Benar: Keterjangkauan internet, eksploitasi aktif, dan akses KMS menciptakan risiko segera tertinggi.
- [   ] `opt_2`: **EN:** A medium-severity local-only font-rendering bug inside an offline air-gapped build archive. | **ID:** Bug rendering font tingkat sedang khusus lokal di dalam arsip build luring terisolasi.
  - _Rationale EN_: Offline air-gapped archives have minimal reachability and low immediate exploit risk.
  - _Rationale ID_: Arsip luring terisolasi memiliki keterjangkauan minimal dan risiko eksploitasi rendah.
- [   ] `opt_3`: **EN:** An informational TLS cipher ordering notice on an internal non-production health-check port. | **ID:** Pemberitahuan urutan cipher TLS informasional pada port pengecekan kesehatan non-produksi internal.
  - _Rationale EN_: Informational notices on non-prod health checks carry negligible urgency compared to active RCE.
  - _Rationale ID_: Pemberitahuan informasional non-produksi jauh kalah mendesak dibanding RCE aktif.

- **Explanation (EN)**: Risk-based vulnerability management (aligned with NIST RA-5 and SI-2) prioritizes remediation by combining CVSS severity, active exploitation intelligence, network reachability, and blast-radius privilege.
- **Explanation (ID)**: Manajemen kerentanan berbasis risiko memprioritaskan perbaikan dengan menggabungkan tingkat keparahan, status eksploitasi aktif, paparan jaringan, dan hak istimewa beban kerja.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0044 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: An attacker phishes an engineer’s SSO session, assumes a cross-account IAM role, and exfiltrates 40 GB from a sensitive object bucket. Why did monitoring only VPC Flow Logs fail to reveal who initiated the exfiltration?
- **ID Stem**: Penyerang mem-phishing sesi SSO seorang insinyur, mengambil alih peran IAM lintas akun, dan mengekstrak 40 GB dari bucket objek sensitif. Mengapa pemantauan VPC Flow Logs saja gagal mengungkap siapa pelaku awal eksfiltrasi tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Audit and Accountability — AU-6 Audit Record Review, Analysis, and Reporting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Object storage buckets never generate access logs when accessed via IAM roles. | **ID:** Bucket object storage tidak pernah menghasilkan log akses bila diakses melalui peran IAM.
  - _Rationale EN_: Data-plane audit logging (e.g., S3 Server Access / Data Events) explicitly logs IAM role object reads.
  - _Rationale ID_: Log audit data-plane secara eksplisit mencatat pembacaan objek oleh peran IAM.
- [   ] `opt_1`: **EN:** SSO Identity Providers cannot emit JSON authentication events to external SIEM platforms. | **ID:** Identity Provider SSO tidak dapat mengirim peristiwa autentikasi JSON ke platform SIEM eksternal.
  - _Rationale EN_: Modern IdPs stream structured authentication logs directly to SIEMs.
  - _Rationale ID_: IdP modern mengalirkan log autentikasi terstruktur langsung ke SIEM.
- [KEY] `opt_2`: **EN:** VPC Flow Logs lack identity context; correlate IdP, API, and data logs. | **ID:** VPC Flow Logs tanpa konteks identitas; korelasikan log IdP, API, dan data.
  - _Rationale EN_: Correct: Correlating identity, API control-plane, and object-access logs connects the network spike to the phished user.
  - _Rationale ID_: Benar: Korelasi log identitas, API control-plane, dan akses objek menautkan lonjakan jaringan ke pengguna ter-phishing.
- [   ] `opt_3`: **EN:** VPC Flow Logs automatically delete all records whenever HTTPS traffic exceeds 1 GB. | **ID:** VPC Flow Logs otomatis menghapus seluruh catatan setiap kali lalu lintas HTTPS melebihi 1 GB.
  - _Rationale EN_: Flow logs record large transfers; they simply lack application-layer IAM user and object-key context.
  - _Rationale ID_: Flow log tetap mencatat transfer besar, hanya saja tidak memiliki konteks identitas IAM dan nama objek.

- **Explanation (EN)**: Cloud attacks span identity, control-plane APIs, and data-plane storage. Correlating IdP sign-ins, CloudTrail/Activity logs, storage data events, and VPC Flow Logs inside a SIEM reconstructs the full attack chain.
- **Explanation (ID)**: Serangan cloud melintasi identitas, API control-plane, dan penyimpanan data-plane. Mengorelasikan log IdP, audit API, event data objek, dan VPC Flow Logs di SIEM menyusun utuh rantai serangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0045 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: Ransomware operators increasingly compromise cloud backup consoles to delete snapshots before encrypting production databases. Which operational control ensures clean recovery?
- **ID Stem**: Operator ransomware kian sering membobol konsol cadangan cloud untuk menghapus snapshot sebelum mengenkripsi basis data produksi. Kontrol operasional mana yang menjamin pemulihan bersih?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning — CP-4 Contingency Plan Testing & CP-9 Backups | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Storing backups inside the same writable production subnet so restores run faster. | **ID:** Menyimpan cadangan di dalam subnet produksi yang dapat ditulis ulang agar pemulihan lebih cepat.
  - _Rationale EN_: Writable same-account backups are immediately encrypted or deleted by ransomware.
  - _Rationale ID_: Cadangan yang dapat ditulis di akun sama langsung dienkripsi atau dihapus oleh ransomware.
- [   ] `opt_1`: **EN:** Assuming backups work without ever executing a test restoration. | **ID:** Menganggap cadangan pasti berhasil tanpa pernah menjalankan uji pemulihan.
  - _Rationale EN_: Untested backups frequently fail due to missing KMS keys or corrupted dependencies.
  - _Rationale ID_: Cadangan yang tak pernah diuji kerap gagal pulih akibat kunci KMS hilang atau skema rusak.
- [   ] `opt_2`: **EN:** Keeping a cryptocurrency wallet funded to pay ransomware demands immediately. | **ID:** Menyiapkan dompet mata uang kripto berisi dana untuk langsung membayar tebusan ransomware.
  - _Rationale EN_: Paying ransom does not guarantee decryption and funds criminal operations.
  - _Rationale ID_: Membayar tebusan tidak menjamin pemulihan data dan justru mendanai kejahatan.
- [KEY] `opt_3`: **EN:** Cross-account immutable vaults with MFA-delete and quarterly restore tests. | **ID:** Vault imutabel lintas akun dengan MFA-delete serta uji pulih kuartalan.
  - _Rationale EN_: Correct: Logical air-gapping + immutability prevents backup deletion, while restore drills verify RTO/RPO.
  - _Rationale ID_: Benar: Isolasi lintas akun dan imutabilitas mencegah penghapusan cadangan, sementara uji pulih membuktikan RTO/RPO.

- **Explanation (EN)**: NIST SP 800-53 CP-9 and CP-4 require protecting backup confidentiality/integrity via isolated immutable vaults and regularly testing restoration procedures to verify actual recovery capability.
- **Explanation (ID)**: NIST SP 800-53 CP-9 dan CP-4 mewajibkan perlindungan cadangan melalui vault imutabel terisolasi serta pengujian pemulihan berkala untuk memastikan kesiapan nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0046 — secops_testing | L2 (Evaluate / conceptual)

- **EN Stem**: Before peak holiday traffic, an SRE and security team want empirical proof that an Availability Zone failure triggers automated failover and accurate SOC alerting without cascading outages. Which testing discipline provides this?
- **ID Stem**: Sebelum lonjakan lalu lintas musim liburan, tim SRE dan keamanan menginginkan bukti empiris bahwa kegagalan satu Availability Zone memicu failover otomatis dan peringatan SOC akurat tanpa gangguan berantai. Disiplin pengujian mana yang menyediakan hal ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Respond & Recover — RS.MA & RC.RP Testing and Exercises | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Controlled chaos game-days injecting bounded faults with abort criteria. | **ID:** Chaos game-day terkendali dengan gangguan terbatas dan kriteria henti.
  - _Rationale EN_: Correct: Bounded chaos game-days empirically validate failover and monitoring before real incidents strike.
  - _Rationale ID_: Benar: Chaos game-day terukur menguji keandalan failover dan pemantauan secara empiris sebelum insiden nyata.
- [   ] `opt_1`: **EN:** Pulling random production power cables unannounced without rollback plans. | **ID:** Mencabut kabel daya produksi secara acak tanpa pemberitahuan dan tanpa rencana pemulihan.
  - _Rationale EN_: Unbounded, unannounced destruction causes uncontrolled outages rather than safe validation.
  - _Rationale ID_: Tindakan acak tanpa batas justru memicu gangguan tak terkendali, bukan validasi aman.
- [   ] `opt_2`: **EN:** Replacing all integration tests with static architecture diagrams. | **ID:** Mengganti seluruh uji integrasi dengan diagram arsitektur statis.
  - _Rationale EN_: Diagrams cannot prove runtime failover or alert delivery.
  - _Rationale ID_: Diagram statis tidak mampu membuktikan failover waktu nyata maupun pengiriman peringatan.
- [   ] `opt_3`: **EN:** Disabling monitoring alerts during peak season to prevent false-positive fatigue. | **ID:** Menonaktifkan peringatan pemantauan saat musim puncak untuk mencegah kelelahan alarm palsu.
  - _Rationale EN_: Silencing alerts leaves teams blind during real outages.
  - _Rationale ID_: Mematikan peringatan membuat tim buta saat terjadi gangguan nyata.

- **Explanation (EN)**: Controlled chaos engineering / game-day exercises test steady-state hypotheses by injecting bounded failures (such as AZ blackholing) with strict blast-radius controls, verifying both availability failover and SOC detection.
- **Explanation (ID)**: Latihan chaos engineering terkendali menguji hipotesis ketahanan dengan menyuntikkan gangguan terukur berbatas dampak, memverifikasi failover ketersediaan sekaligus deteksi SOC.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0047 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: An attacker compromises a developer’s local Docker credentials and pushes a modified, unapproved container image directly to the production registry. Which runtime gate blocks the Kubernetes cluster from pulling and running that image?
- **ID Stem**: Penyerang membobol kredensial Docker lokal pengembang dan mendorong citra kontainer modifikasi tak resmi langsung ke registri produksi. Gerbang runtime mana yang mencegah klaster Kubernetes menarik dan menjalankan citra tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Information Integrity — SI-7 Software, Firmware, and Information Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Using `imagePullPolicy: Never` across all worker nodes permanently. | **ID:** Menggunakan `imagePullPolicy: Never` di seluruh simpul pekerja secara permanen.
  - _Rationale EN_: Disabling image pulls prevents legitimate security updates and scaling.
  - _Rationale ID_: Menonaktifkan penarikan citra menghambat pembaruan keamanan dan penskalaan sah.
- [KEY] `opt_1`: **EN:** Admission controller verifying CI/CD image signatures and attestations. | **ID:** Admission controller memverifikasi tanda tangan citra dan atestasi CI/CD.
  - _Rationale EN_: Correct: Policy admission controllers reject any image not signed by the trusted CI/CD pipeline.
  - _Rationale ID_: Benar: Admission controller menolak setiap citra yang tidak ditandatangani oleh pipeline CI/CD tepercaya.
- [   ] `opt_2`: **EN:** Allowing pods to pull any public image from Docker Hub without digest pinning. | **ID:** Mengizinkan pod menarik citra publik apa pun dari Docker Hub tanpa penguncian digest.
  - _Rationale EN_: Unrestricted pulls from public registries increase supply-chain compromise risk.
  - _Rationale ID_: Penarikan bebas dari registri publik memperbesar risiko kompromi rantai pasok.
- [   ] `opt_3`: **EN:** Disabling TLS verification on the container registry endpoint. | **ID:** Menonaktifkan verifikasi TLS pada endpoint registri kontainer.
  - _Rationale EN_: Disabling TLS exposes image pulls to man-in-the-middle tampering.
  - _Rationale ID_: Menonaktifkan TLS memaparkan penarikan citra terhadap manipulasi man-in-the-middle.

- **Explanation (EN)**: Binary Authorization / Admission Controllers verify cryptographic signatures (e.g., Sigstore/Cosign) and vulnerability scan attestations before admitting any container into production Kubernetes clusters.
- **Explanation (ID)**: Admission Controller memverifikasi tanda tangan kriptografis serta atestasi pemindaian kerentanan sebelum mengizinkan kontainer mana pun berjalan di klaster Kubernetes produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0048 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: Even after hardening inbound security groups, a compromised backend worker VM establishes an outbound reverse shell to an attacker’s IP on port 4444 because outbound rules default to `Allow 0.0.0.0/0`. Which control closes this exfiltration channel?
- **ID Stem**: Meski security group masuk sudah diperketat, VM pekerja backend yang terkompromi tetap membuka reverse shell keluar ke IP penyerang di port 4444 karena aturan keluar default-nya `Allow 0.0.0.0/0`. Kontrol mana yang menutup kanal eksfiltrasi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Communications Protection — SC-7(5) Deny by Default / Egress Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increasing VM vCPU count so reverse shells consume a smaller percentage of CPU. | **ID:** Menambah jumlah vCPU VM agar reverse shell memakai persentase CPU lebih kecil.
  - _Rationale EN_: Adding CPU capacity does nothing to block unauthorized outbound C2 connections.
  - _Rationale ID_: Menambah vCPU tidak menghalangi koneksi C2 keluar yang tidak sah.
- [   ] `opt_1`: **EN:** Disabling DNS resolution internally while leaving raw IP outbound access open. | **ID:** Menonaktifkan resolusi DNS internal sambil membiarkan akses keluar IP mentah tetap terbuka.
  - _Rationale EN_: Attackers simply connect directly to hardcoded IP addresses when DNS is off.
  - _Rationale ID_: Penyerang cukup terhubung langsung ke alamat IP mentah jika hanya DNS yang dimatikan.
- [KEY] `opt_2`: **EN:** Default-deny outbound rules paired with an allow-listed egress proxy. | **ID:** Aturan keluar default-deny dipadukan proksi egress daftar-izin.
  - _Rationale EN_: Correct: Egress allow-listing blocks arbitrary C2 ports and unapproved external destinations.
  - _Rationale ID_: Benar: Daftar-izin egress memblokir port C2 sembarang serta tujuan eksternal tak berizin.
- [   ] `opt_3`: **EN:** Opening all inbound TCP ports so the firewall inspects outbound packets symmetrically. | **ID:** Membuka seluruh port TCP masuk agar firewall memeriksa paket keluar secara simetris.
  - _Rationale EN_: Opening inbound ports exposes services to direct attack without restricting egress.
  - _Rationale ID_: Membuka port masuk justru memaparkan layanan ke serangan langsung tanpa membatasi egress.

- **Explanation (EN)**: NIST SP 800-53 SC-7 requires controlling both inbound and outbound boundary traffic. Restricting egress via default-deny rules and domain-inspecting egress proxies stops reverse shells and unauthorized data exfiltration.
- **Explanation (ID)**: NIST SP 800-53 SC-7 mewajibkan pengendalian lalu lintas batas masuk maupun keluar. Pembatasan egress melalui aturan default-deny dan proksi pemantau domain menghentikan reverse shell dan eksfiltrasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0049 — secops_testing | L2 (Apply / quantitative)

- **EN Stem**: A cloud SOC reviews four security incidents with detection delays (start-to-detect) of `10, 14, 12, 24` minutes and containment durations (detect-to-contain) of `20, 30, 26, 44` minutes. What are the SOC’s Mean Time to Detect (MTTD) and Mean Time to Contain (MTTR)?
- **ID Stem**: Tim SOC cloud meninjau empat insiden keamanan dengan jeda deteksi (mulai-ke-deteksi) `10, 14, 12, 24` menit serta durasi penahanan (deteksi-ke-tahan) `20, 30, 26, 44` menit. Berapakah Mean Time to Detect (MTTD) dan Mean Time to Contain (MTTR) SOC tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect & Respond — Continuous Improvement & Response Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** MTTD = 30.0 min and MTTR = 15.0 min | **ID:** MTTD = 30,0 menit dan MTTR = 15,0 menit
  - _Rationale EN_: This swaps the detection and containment averages.
  - _Rationale ID_: Nilai ini menukar rata-rata deteksi dan penahanan.
- [   ] `opt_1`: **EN:** MTTD = 15.0 min and MTTR = 45.0 min | **ID:** MTTD = 15,0 menit dan MTTR = 45,0 menit
  - _Rationale EN_: 45.0 min adds MTTD + MTTR (total dwell time) instead of reporting detect-to-contain MTTR.
  - _Rationale ID_: 45,0 menit menjumlahkan MTTD + MTTR, bukan MTTR deteksi-ke-tahan.
- [   ] `opt_2`: **EN:** MTTD = 13.0 min and MTTR = 28.0 min | **ID:** MTTD = 13,0 menit dan MTTR = 28,0 menit
  - _Rationale EN_: 13.0 and 28.0 are the medians rather than the arithmetic means.
  - _Rationale ID_: 13,0 dan 28,0 adalah nilai median, bukan rata-rata aritmetika.
- [KEY] `opt_3`: **EN:** MTTD = 15.0 min and MTTR = 30.0 min | **ID:** MTTD = 15,0 menit dan MTTR = 30,0 menit
  - _Rationale EN_: Correct: (10+14+12+24)/4 = 15.0 min MTTD; (20+30+26+44)/4 = 30.0 min MTTR.
  - _Rationale ID_: Benar: (10+14+12+24)/4 = 15,0 menit MTTD; (20+30+26+44)/4 = 30,0 menit MTTR.

- **Explanation (EN)**: Summing detection delays (60 min / 4 = 15.0 min MTTD) and containment durations (120 min / 4 = 30.0 min MTTR) gives clear SOC benchmarks for automation improvements.
- **Explanation (ID)**: Menjumlahkan jeda deteksi (60 menit / 4 = 15,0 menit MTTD) dan durasi penahanan (120 menit / 4 = 30,0 menit MTTR) memberi tolok ukur jelas bagi otomatisasi SOC.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-CCSP-0050 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: Six months after an exposed storage bucket incident, the exact same misconfiguration recurs in a new microservice repo because the prior post-mortem only updated a wiki page. How should the team institutionalize the lesson learned?
- **ID Stem**: Enam bulan setelah insiden bucket penyimpanan terbuka, salah konfigurasi persis sama terulang di repositori layanan mikro baru karena post-mortem sebelumnya hanya memperbarui halaman wiki. Bagaimana tim harus melembagakan pembelajaran tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Incident Response — IR-4(1) Automated Incident Handling & Lessons Learned | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Encode Policy-as-Code gates in CI/CD and CSPM auto-remediation. | **ID:** Terapkan gerbang Policy-as-Code di CI/CD dan remediasi otomatis CSPM.
  - _Rationale EN_: Correct: Automated preventive and detective guardrails eliminate human memory as a single point of failure.
  - _Rationale ID_: Benar: Pagar pengaman otomatis di CI/CD dan CSPM menghilangkan ketergantungan pada ingatan manusia.
- [   ] `opt_1`: **EN:** Send a longer PDF post-mortem report and ask engineers to memorize it. | **ID:** Kirim laporan post-mortem PDF yang lebih panjang dan minta insinyur menghafalnya.
  - _Rationale EN_: Manual reading of PDFs does not stop accidental Terraform misconfigurations.
  - _Rationale ID_: Membaca PDF secara manual tidak mencegah kesalahan konfigurasi Terraform.
- [   ] `opt_2`: **EN:** Close future post-mortem meetings without assigning engineering remediation tickets. | **ID:** Tutup rapat post-mortem mendatang tanpa menugaskan tiket perbaikan rekayasa.
  - _Rationale EN_: Skipping actionable engineering follow-ups guarantees repeat incidents.
  - _Rationale ID_: Melewatkan tindak lanjut rekayasa memastikan insiden yang sama terulang.
- [   ] `opt_3`: **EN:** Disable CSPM notifications on new repositories so repeat alerts stay hidden. | **ID:** Nonaktifkan notifikasi CSPM pada repositori baru agar peringatan berulang tidak terlihat.
  - _Rationale EN_: Hiding alerts conceals active exposure rather than preventing it.
  - _Rationale ID_: Menyembunyikan peringatan menutupi paparan aktif tanpa mencegahnya.

- **Explanation (EN)**: Blameless cloud post-mortems drive lasting security maturity when root causes become automated Policy-as-Code gates in CI/CD and CSPM guardrails rather than forgotten wiki notes.
- **Explanation (ID)**: Post-mortem cloud yang efektif mewujudkan ketahanan permanen saat akar masalah diubah menjadi gerbang Policy-as-Code otomatis di CI/CD dan pagar CSPM, bukan sekadar catatan wiki.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

