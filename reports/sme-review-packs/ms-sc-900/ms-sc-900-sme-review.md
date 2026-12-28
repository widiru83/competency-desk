# SME Offline Review Sheet — MS-SC-900 (v1.5.0)

- **Generated**: `2026-12-28T22:20:52.829Z`
- **Package Version**: `v1.5.0`
- **Package SHA-256**: `101c629b4c58f34c2537b7dd4991f8850a8af7b5c5394d61f3659ae25bbc693a`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## MS-SC-900-0001 — governance_risk | L1 (Remember / conceptual)

- **EN Stem**: When briefing executives on Microsoft’s Zero Trust security model, which three guiding principles define every access and architecture decision?
- **ID Stem**: Saat memberikan pengarahan kepada eksekutif mengenai model keamanan Zero Trust Microsoft, tiga prinsip panduan mana yang mendefinisikan setiap keputusan akses dan arsitektur?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Core Zero Trust Tenets and Guiding Principles | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Encrypt public web pages, share service accounts, and skip device compliance checks. | **ID:** Enkripsi halaman web publik, bagikan akun layanan, dan lewati pemeriksaan kepatuhan perangkat.
  - _Rationale EN_: Skipping device posture checks and sharing accounts violates explicit verification and accountability.
  - _Rationale ID_: Melewati pemeriksaan perangkat dan berbagi akun melanggar verifikasi eksplisit serta akuntabilitas.
- [KEY] `opt_1`: **EN:** Verify explicitly, use least-privilege access, and assume breach. | **ID:** Verifikasi secara eksplisit, gunakan hak akses paling minimal, dan asumsikan telah terjadi peretasan.
  - _Rationale EN_: Correct: Those three principles form the core foundation of Microsoft Zero Trust and NIST SP 800-207.
  - _Rationale ID_: Benar: Ketiga prinsip tersebut merupakan fondasi utama Zero Trust Microsoft dan NIST SP 800-207.
- [   ] `opt_2`: **EN:** Trust VPN traffic, grant standing admin rights, block SaaS. | **ID:** Percayai trafik VPN, beri hak admin permanen, blokir SaaS.
  - _Rationale EN_: Implicitly trusting VPN traffic and standing admin rights directly contradicts Zero Trust.
  - _Rationale ID_: Memercayai lalu lintas VPN secara otomatis dan memberi hak admin permanen bertentangan dengan Zero Trust.
- [   ] `opt_3`: **EN:** Rely on perimeter firewalls, rotate passwords monthly, and disable cloud telemetry. | **ID:** Andalkan firewall perimeter, rotasi kata sandi bulanan, dan matikan telemetri cloud.
  - _Rationale EN_: Perimeter-only trust and disabling telemetry violate explicit verification and assume-breach visibility.
  - _Rationale ID_: Kepercayaan berbasis perimeter dan mematikan telemetri melanggar verifikasi eksplisit serta visibilitas asumsi peretasan.

- **Explanation (EN)**: Zero Trust replaces implicit network trust with three rules: always verify explicitly using all available signals, enforce least-privilege access (JIT/JEA), and assume breach by segmenting and monitoring.
- **Explanation (ID)**: Zero Trust menggantikan kepercayaan jaringan implisit dengan tiga prinsip: verifikasi eksplisit, hak akses paling minimal, dan asumsi bahwa pelanggaran dapat terjadi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0002 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: An organization migrates email and file collaboration from on-premises servers to Microsoft 365 (SaaS). Which security responsibilities remain solely with the customer?
- **ID Stem**: Sebuah organisasi memigrasikan email dan kolaborasi file dari server lokal ke Microsoft 365 (SaaS). Tanggung jawab keamanan mana yang tetap sepenuhnya berada di pihak pelanggan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Shared Responsibility in the Cloud | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Underlying SaaS application source-code patching and regional host OS updates. | **ID:** Penambalan kode sumber aplikasi SaaS dan pembaruan sistem operasi host regional.
  - _Rationale EN_: In SaaS, the provider maintains the application runtime and underlying operating system.
  - _Rationale ID_: Dalam SaaS, penyedia layanan bertanggung jawab memelihara aplikasi serta sistem operasi dasarnya.
- [   ] `opt_1`: **EN:** Backup generator maintenance and physical hard-drive destruction at cloud facilities. | **ID:** Pemeliharaan generator cadangan dan penghancuran cakram keras fisik di fasilitas cloud.
  - _Rationale EN_: Facility power and physical media sanitization are provider obligations.
  - _Rationale ID_: Daya fasilitas dan pemusnahan media fisik merupakan kewajiban penyedia cloud.
- [KEY] `opt_2`: **EN:** Data classification, endpoint security, and user account and identity governance. | **ID:** Klasifikasi data, keamanan endpoint, serta tata kelola akun dan identitas pengguna.
  - _Rationale EN_: Correct: In SaaS, PaaS, and IaaS alike, the customer always owns data, devices, accounts, and identities.
  - _Rationale ID_: Benar: Baik di SaaS, PaaS, maupun IaaS, pelanggan selalu bertanggung jawab atas data, perangkat, dan identitas.
- [   ] `opt_3`: **EN:** Physical data-center perimeter guards, server rack cabling, and hypervisor patching. | **ID:** Penjagaan fisik pusat data, perkabelan rak server, dan penambalan hypervisor.
  - _Rationale EN_: Physical security, hardware, and hypervisor management belong to the cloud provider in SaaS.
  - _Rationale ID_: Keamanan fisik, perangkat keras, dan hypervisor sepenuhnya dikelola penyedia cloud pada model SaaS.

- **Explanation (EN)**: Under the Cloud Shared Responsibility Model, moving from On-Premises toward SaaS shifts physical, host, OS, and app maintenance to Microsoft, while data, endpoints, and identities always stay with the customer.
- **Explanation (ID)**: Dalam Model Tanggung Jawab Bersama, pergeseran ke SaaS menyerahkan infrastruktur dan aplikasi ke Microsoft, tetapi data, perangkat, dan identitas tetap menjadi tanggung jawab pelanggan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0003 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: In Microsoft Purview Compliance Manager, an organization holds 14,400 achieved points out of 20,000 total available points. If the security team completes two customer improvement actions worth 900 points and 700 points respectively, what is the new Compliance Score percentage?
- **ID Stem**: Di Microsoft Purview Compliance Manager, sebuah organisasi memiliki 14.400 poin tercapai dari total 20.000 poin tersedia. Jika tim keamanan menuntaskan dua tindakan perbaikan pelanggan masing-masing bernilai 900 poin dan 700 poin, berapa persentase Compliance Score yang baru?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Purview Compliance Manager and Compliance Score | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 72% because customer actions only count toward a separate unverified score. | **ID:** 72% karena tindakan pelanggan hanya dihitung pada skor terpisah yang belum terverifikasi.
  - _Rationale EN_: 72% (14,400 / 20,000) is the starting score before completing the 1,600 points of actions.
  - _Rationale ID_: 72% (14.400 / 20.000) adalah skor awal sebelum menyelesaikan tambahan 1.600 poin.
- [   ] `opt_1`: **EN:** 88% by adding 16 percentage points directly onto the initial baseline. | **ID:** 88% dengan menambahkan 16 poin persentase langsung ke baseline awal.
  - _Rationale EN_: 1,600 / 20,000 equals an 8-percentage-point gain, not 16.
  - _Rationale ID_: 1.600 / 20.000 setara kenaikan 8 poin persentase, bukan 16.
- [   ] `opt_2`: **EN:** 76% after weighting customer-managed actions at half value. | **ID:** 76% setelah membobot tindakan yang dikelola pelanggan setengah nilai.
  - _Rationale EN_: Completed improvement actions add their full assigned points directly to the numerator.
  - _Rationale ID_: Tindakan perbaikan yang selesai menambahkan poin penuhnya ke pembilang skor.
- [KEY] `opt_3`: **EN:** 80% (16,000 achieved points divided by 20,000 total points). | **ID:** 80% (16.000 poin tercapai dibagi 20.000 total poin).
  - _Rationale EN_: Correct: (14,400 + 900 + 700) / 20,000 = 16,000 / 20,000 = 80%.
  - _Rationale ID_: Benar: (14.400 + 900 + 700) / 20.000 = 16.000 / 20.000 = 80%.

- **Explanation (EN)**: Starting achieved points = 14,400. Adding 900 + 700 = 1,600 yields 16,000 achieved points. Compliance Score = (16,000 / 20,000) × 100% = 80%.
- **Explanation (ID)**: Poin awal = 14.400. Ditambah 900 + 700 = 1.600 menghasilkan 16.000 poin. Compliance Score = (16.000 / 20.000) × 100% = 80%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0004 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: Legal counsel needs merger spreadsheets to remain encrypted and restricted to internal executives even if a file is downloaded locally or forwarded outside SharePoint. Which Microsoft Purview capability enforces this persistent protection?
- **ID Stem**: Tim hukum membutuhkan agar spreadsheet merger tetap terenkripsi dan terbatas hanya untuk eksekutif internal meskipun file diunduh secara lokal atau diteruskan ke luar SharePoint. Kapabilitas Microsoft Purview mana yang menegakkan perlindungan persisten ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Purview Information Protection — Sensitivity Labels | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Microsoft Purview sensitivity labels with embedded encryption and rights. | **ID:** Label sensitivitas Microsoft Purview dengan enkripsi dan hak akses.
  - _Rationale EN_: Correct: Sensitivity labels travel with the file across devices and email, enforcing encryption and rights management.
  - _Rationale ID_: Benar: Label sensitivitas melekat pada file ke mana pun berpindah dan menegakkan enkripsi serta hak akses.
- [   ] `opt_1`: **EN:** Azure DDoS Protection Standard applied to the corporate SharePoint public IP address. | **ID:** Azure DDoS Protection Standard yang diterapkan pada alamat IP publik SharePoint perusahaan.
  - _Rationale EN_: DDoS protection defends network availability, not document-level encryption after download.
  - _Rationale ID_: Perlindungan DDoS menjaga ketersediaan jaringan, bukan enkripsi dokumen setelah diunduh.
- [   ] `opt_2`: **EN:** Microsoft Sentinel workbooks visualizing monthly SharePoint document download counts. | **ID:** Workbook Microsoft Sentinel yang memvisualisasikan jumlah unduhan dokumen SharePoint bulanan.
  - _Rationale EN_: Sentinel workbooks display telemetry; they do not encrypt or restrict downloaded files.
  - _Rationale ID_: Workbook Sentinel hanya menampilkan telemetri, tidak mengenkripsi atau membatasi file unduhan.
- [   ] `opt_3`: **EN:** NSG rules blocking outbound ping from executive laptops. | **ID:** Aturan NSG yang memblokir ping keluar dari laptop eksekutif.
  - _Rationale EN_: NSG rules govern Azure subnet traffic and cannot enforce rights inside downloaded Office files.
  - _Rationale ID_: Aturan NSG mengatur lalu lintas subnet Azure, bukan hak akses di dalam file Office.

- **Explanation (EN)**: Microsoft Purview sensitivity labels embed classification metadata, watermarks/headers, and Rights Management encryption inside the file itself so access controls persist outside Microsoft 365.
- **Explanation (ID)**: Label sensitivitas Microsoft Purview menanamkan metadata klasifikasi, tanda air, dan enkripsi langsung ke dalam file agar kendali akses tetap berlaku di luar Microsoft 365.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0005 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: Customer support agents occasionally paste customer credit card numbers into external Microsoft Teams chats and outgoing emails. Which Microsoft Purview control detects and blocks those transmissions in real time while educating users via policy tips?
- **ID Stem**: Agen dukungan pelanggan terkadang menempelkan nomor kartu kredit nasabah ke obrolan Microsoft Teams eksternal dan email keluar. Kontrol Microsoft Purview mana yang mendeteksi dan memblokir pengiriman tersebut secara waktu nyata sekaligus memberi tip kebijakan kepada pengguna?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Purview Data Loss Prevention (DLP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Purview eDiscovery Standard run manually at the end of each fiscal year. | **ID:** Microsoft Purview eDiscovery Standard yang dijalankan manual setiap akhir tahun buku.
  - _Rationale EN_: eDiscovery is an after-the-fact legal search tool, not a real-time preventive blocker.
  - _Rationale ID_: eDiscovery adalah alat pencarian hukum pascakejadian, bukan pemblokir preventif waktu nyata.
- [KEY] `opt_1`: **EN:** Microsoft Purview DLP policies configured with sensitive info types. | **ID:** Kebijakan DLP Microsoft Purview dengan tipe informasi sensitif.
  - _Rationale EN_: Correct: Purview DLP inspects content in motion across Teams, Exchange, and SharePoint, blocking leaks and showing policy tips.
  - _Rationale ID_: Benar: Purview DLP memeriksa konten secara waktu nyata di Teams, Exchange, dan SharePoint untuk memblokir kebocoran dan menampilkan tip.
- [   ] `opt_2`: **EN:** Microsoft Entra Self-Service Password Reset (SSPR) enabled for support agents. | **ID:** Microsoft Entra Self-Service Password Reset (SSPR) yang diaktifkan bagi agen dukungan.
  - _Rationale EN_: SSPR lets users reset forgotten passwords and does not inspect chat or email payloads.
  - _Rationale ID_: SSPR berfungsi untuk reset kata sandi mandiri, bukan memeriksa isi pesan atau email.
- [   ] `opt_3`: **EN:** Azure Bastion deployed inside the support virtual network. | **ID:** Azure Bastion yang dipasang di dalam jaringan virtual dukungan.
  - _Rationale EN_: Azure Bastion secures RDP/SSH administration to VMs, not Teams chat content.
  - _Rationale ID_: Azure Bastion mengamankan akses RDP/SSH ke VM, bukan pesan obrolan Teams.

- **Explanation (EN)**: Microsoft Purview DLP monitors Exchange, SharePoint, OneDrive, Teams, and Windows endpoints for sensitive information types (like credit cards or national IDs) and blocks or warns before exfiltration.
- **Explanation (ID)**: Microsoft Purview DLP memantau Exchange, SharePoint, OneDrive, Teams, dan endpoint untuk mendeteksi tipe data sensitif serta memblokir atau memperingatkan sebelum data keluar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0006 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: An HR system logs an employee’s resignation notice, and within 48 hours the employee downloads unusually large SharePoint folders and copies files to a removable drive. Which Microsoft Purview solution correlates these signals while preserving initial user privacy?
- **ID Stem**: Sistem SDM mencatat pengunduran diri seorang karyawan, dan dalam 48 jam karyawan tersebut mengunduh folder SharePoint dalam jumlah besar serta menyalinnya ke drive eksternal. Solusi Microsoft Purview mana yang mengorelasikan sinyal ini sekaligus menjaga privasi awal pengguna?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Purview Insider Risk Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Entra ID Smart Lockout configured on the corporate tenant. | **ID:** Microsoft Entra ID Smart Lockout yang dikonfigurasi pada tenant korporat.
  - _Rationale EN_: Smart Lockout blocks brute-force password guessing, not post-resignation data downloads.
  - _Rationale ID_: Smart Lockout menahan serangan tebak kata sandi, bukan unduhan data pasca-pengunduran diri.
- [   ] `opt_1`: **EN:** Service Trust Portal audit reports downloaded from Microsoft’s compliance site. | **ID:** Laporan audit Service Trust Portal yang diunduh dari situs kepatuhan Microsoft.
  - _Rationale EN_: Service Trust Portal hosts Microsoft’s own independent audit reports, not internal employee alerts.
  - _Rationale ID_: Service Trust Portal berisi laporan audit independen milik Microsoft, bukan peringatan aktivitas karyawan.
- [KEY] `opt_2`: **EN:** Microsoft Purview Insider Risk Management with pseudonymized alerts. | **ID:** Microsoft Purview Insider Risk Management dengan peringatan samaran.
  - _Rationale EN_: Correct: Insider Risk Management correlates HR triggers with file exfiltration telemetry and masks usernames by default.
  - _Rationale ID_: Benar: Insider Risk Management mengorelasikan pemicu SDM dengan telemetri eksfiltrasi file dan menyamarkan identitas awal.
- [   ] `opt_3`: **EN:** Azure Firewall Premium TLS inspection on outbound web browsing. | **ID:** Inspeksi TLS Azure Firewall Premium pada penjelajahan web keluar.
  - _Rationale EN_: Azure Firewall does not correlate HR resignation events with SharePoint and USB file copying.
  - _Rationale ID_: Azure Firewall tidak mengorelasikan data pengunduran diri SDM dengan penyalinan file USB.

- **Explanation (EN)**: Microsoft Purview Insider Risk Management uses privacy-first indicators (anonymized by default) to correlate HR resignation/performance events with unusual data downloads, USB writes, or email forwarding.
- **Explanation (ID)**: Microsoft Purview Insider Risk Management memakai indikator berorientasi privasi untuk mengorelasikan sinyal SDM seperti pengunduran diri dengan pola pengunduhan atau penyalinan data tidak wajar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0007 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: A finance mailbox is simultaneously scoped to a 3-year delete-only policy and a 7-year retain-then-delete policy in Microsoft Purview. According to Purview retention precedence rules, what happens to an email in year four?
- **ID Stem**: Sebuah kotak surat keuangan sekaligus terkena kebijakan hapus-saja 3 tahun dan kebijakan simpan-lalu-hapus 7 tahun di Microsoft Purview. Menurut aturan prioritas retensi Purview, apa yang terjadi pada email di tahun keempat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Purview Data Lifecycle Management — Principles of Retention | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The email is permanently purged at year three because shorter deletion rules execute first. | **ID:** Email dihapus permanen pada tahun ketiga karena aturan hapus yang lebih pendek berjalan lebih dulu.
  - _Rationale EN_: Purview protects against premature data loss by never letting deletion override active retention.
  - _Rationale ID_: Purview mencegah kehilangan data prematur dengan tidak pernah membiarkan penghapusan mengalahkan retensi aktif.
- [   ] `opt_1`: **EN:** Both policies cancel out, leaving no lifecycle rule. | **ID:** Kedua kebijakan saling meniadakan tanpa aturan simpan.
  - _Rationale EN_: Conflicting policies resolve deterministically via retention-wins precedence, not cancellation.
  - _Rationale ID_: Konflik kebijakan diselesaikan secara deterministik melalui aturan prioritas retensi, bukan saling membatalkan.
- [   ] `opt_2`: **EN:** The mailbox owner receives an automatic prompt to manually choose which policy applies. | **ID:** Pemilik kotak surat menerima perintah otomatis untuk memilih sendiri kebijakan mana yang berlaku.
  - _Rationale EN_: End users cannot override corporate compliance retention precedence.
  - _Rationale ID_: Pengguna akhir tidak dapat mengesampingkan aturan prioritas retensi kepatuhan perusahaan.
- [KEY] `opt_3`: **EN:** Retained; retention overrides deletion and longest duration wins. | **ID:** Dipertahankan; retensi mengalahkan hapus dan durasi terlama menang.
  - _Rationale EN_: Correct: Purview principles guarantee retention takes precedence over deletion, and longest retention period governs.
  - _Rationale ID_: Benar: Aturan prioritas Purview memastikan retensi mengalahkan penghapusan dan masa simpan terlama yang berlaku.

- **Explanation (EN)**: Microsoft Purview Data Lifecycle Management follows four precedence rules—chief among them: (1) Retention wins over deletion, and (2) Longest retention period wins.
- **Explanation (ID)**: Manajemen Siklus Hidup Data Microsoft Purview menerapkan aturan prioritas: retensi selalu mengalahkan penghapusan, dan periode retensi terlama yang berlaku.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0008 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: During major litigation, legal counsel needs to track custodians, send automated legal hold notices, and redact sensitive attachments inside Microsoft 365 before export. Which Purview tier provides these capabilities?
- **ID Stem**: Saat menghadapi litigasi besar, tim hukum perlu melacak kustodian, mengirim pemberitahuan penahanan hukum otomatis, dan menyunting lampiran sensitif di dalam Microsoft 365 sebelum ekspor. Tingkat Purview mana yang menyediakan kapabilitas tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Purview eDiscovery Solutions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Microsoft Purview eDiscovery (Premium) with custodian and review sets. | **ID:** Microsoft Purview eDiscovery (Premium) dengan alur kustodian.
  - _Rationale EN_: Correct: eDiscovery (Premium) adds custodian management, hold notifications, analytics, and redaction.
  - _Rationale ID_: Benar: eDiscovery (Premium) menambahkan manajemen kustodian, notifikasi penahanan, analitik, dan penyuntingan.
- [   ] `opt_1`: **EN:** Microsoft Purview Content Search alone without case management or custodian tracking. | **ID:** Microsoft Purview Content Search saja tanpa manajemen kasus atau pelacakan kustodian.
  - _Rationale EN_: Content Search performs basic keyword exports without legal hold notifications or review-set redaction.
  - _Rationale ID_: Content Search hanya melakukan pencarian dasar tanpa notifikasi penahanan hukum maupun penyuntingan.
- [   ] `opt_2`: **EN:** Azure Resource Locks placed on virtual machine network interface cards. | **ID:** Azure Resource Locks yang dipasang pada kartu antarmuka jaringan mesin virtual.
  - _Rationale EN_: Resource Locks prevent accidental Azure infrastructure deletion, not legal discovery.
  - _Rationale ID_: Resource Locks mencegah penghapusan sumber daya Azure, bukan untuk penemuan hukum dokumen.
- [   ] `opt_3`: **EN:** Microsoft Defender for Cloud Apps shadow IT discovery dashboard. | **ID:** Dasbor penemuan shadow IT pada Microsoft Defender for Cloud Apps.
  - _Rationale EN_: Defender for Cloud Apps discovers unsanctioned SaaS usage rather than managing legal cases.
  - _Rationale ID_: Defender for Cloud Apps mendeteksi SaaS tidak resmi, bukan mengelola kasus hukum.

- **Explanation (EN)**: While Content Search and eDiscovery (Standard) cover basic search, hold, and export, eDiscovery (Premium) provides end-to-end custodian management, legal hold notices, and in-place review/redaction.
- **Explanation (ID)**: eDiscovery (Premium) memperluas pencarian dasar dengan manajemen kustodian, notifikasi penahanan hukum, analitik, serta penyuntingan dokumen sebelum ekspor.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0009 — governance_risk | L1 (Remember / conceptual)

- **EN Stem**: Where can an organization download Microsoft’s independent ISO 27001, SOC 2 Type II, and FedRAMP audit reports to support its own cloud vendor risk assessment?
- **ID Stem**: Di mana sebuah organisasi dapat mengunduh laporan audit independen ISO 27001, SOC 2 Type II, dan FedRAMP milik Microsoft untuk mendukung penilaian risiko vendor cloud-nya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Service Trust Portal and Trust Center | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Sentinel hunting query library. | **ID:** Pustaka kueri perburuan ancaman Microsoft Sentinel.
  - _Rationale EN_: Sentinel hunting queries are used by SOC analysts to search security logs.
  - _Rationale ID_: Kueri Sentinel digunakan analis SOC untuk menelusuri log ancaman.
- [KEY] `opt_1`: **EN:** The Microsoft Service Trust Portal. | **ID:** Microsoft Service Trust Portal.
  - _Rationale EN_: Correct: Service Trust Portal is Microsoft’s official repository for independent audit reports and compliance whitepapers.
  - _Rationale ID_: Benar: Service Trust Portal adalah repositori resmi Microsoft untuk laporan audit independen dan dokumen kepatuhan.
- [   ] `opt_2`: **EN:** Azure Bastion session logs. | **ID:** Log sesi Azure Bastion.
  - _Rationale EN_: Azure Bastion logs record customer VM administrative sessions, not Microsoft’s third-party audits.
  - _Rationale ID_: Log Azure Bastion mencatat sesi admin VM pelanggan, bukan laporan audit Microsoft.
- [   ] `opt_3`: **EN:** Microsoft Entra ID Smart Lockout settings. | **ID:** Pengaturan Microsoft Entra ID Smart Lockout.
  - _Rationale EN_: Smart Lockout configures brute-force sign-in protection.
  - _Rationale ID_: Smart Lockout mengatur perlindungan terhadap percobaan masuk brute-force.

- **Explanation (EN)**: The Microsoft Service Trust Portal (servicetrust.microsoft.com) publishes Microsoft’s independent audit reports (SOC, ISO, PCI DSS), security assessments, and regional compliance whitepapers.
- **Explanation (ID)**: Microsoft Service Trust Portal memublikasikan laporan audit independen Microsoft (SOC, ISO, PCI DSS) serta panduan kepatuhan regional bagi pelanggan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0010 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: According to Microsoft’s enterprise privacy commitments, how does Microsoft treat customer data stored in commercial cloud services like Microsoft 365 and Azure?
- **ID Stem**: Menurut komitmen privasi perusahaan Microsoft, bagaimana Microsoft memperlakukan data pelanggan yang tersimpan di layanan cloud komersial seperti Microsoft 365 dan Azure?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Privacy Principles and Data Ownership | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Data is published to Service Trust Portal after 90 days. | **ID:** Data dipublikasikan ke Service Trust Portal setelah 90 hari.
  - _Rationale EN_: Service Trust Portal publishes Microsoft audit reports, never customer tenant data.
  - _Rationale ID_: Service Trust Portal hanya memuat laporan audit Microsoft, bukan data pelanggan.
- [   ] `opt_1`: **EN:** Microsoft grants law enforcement direct unlogged access to customer encryption keys by default. | **ID:** Microsoft memberi penegak hukum akses langsung tanpa log ke kunci enkripsi pelanggan secara bawaan.
  - _Rationale EN_: Microsoft’s privacy commitments emphasize legal due process, transparency, and customer-controlled keys.
  - _Rationale ID_: Komitmen privasi Microsoft menegaskan proses hukum yang sah, transparansi, dan kontrol kunci oleh pelanggan.
- [KEY] `opt_2`: **EN:** Customers own their data; Microsoft never uses it for advertising. | **ID:** Pelanggan memiliki data; Microsoft tidak memakainya untuk iklan.
  - _Rationale EN_: Correct: Microsoft acts as a data processor under customer control and does not mine enterprise data for ads.
  - _Rationale ID_: Benar: Microsoft bertindak sebagai pemroses data di bawah kendali pelanggan dan tidak menambang data perusahaan untuk iklan.
- [   ] `opt_3`: **EN:** Microsoft claims co-ownership of all uploaded documents to train public consumer ad profiles. | **ID:** Microsoft mengklaim kepemilikan bersama atas dokumen unggahan untuk melatih profil iklan konsumen.
  - _Rationale EN_: Commercial cloud agreements explicitly prohibit using customer data for advertising.
  - _Rationale ID_: Perjanjian cloud komersial secara tegas melarang penggunaan data pelanggan untuk periklanan.

- **Explanation (EN)**: Microsoft’s six privacy principles emphasize user control, transparency, security, strong legal protections, no content-based targeting, and clear benefits to the customer.
- **Explanation (ID)**: Prinsip privasi Microsoft menegaskan kendali pelanggan penuh, transparansi, keamanan kuat, serta larangan penggunaan data komersial untuk iklan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0011 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: A regulated brokerage must detect potential insider-trading chatter and workplace harassment across Microsoft Teams and Exchange emails for compliance reviewer triage. Which Microsoft Purview solution fits this requirement?
- **ID Stem**: Sebuah perusahaan pialang teregulasi harus mendeteksi potensi pembicaraan perdagangan orang dalam dan pelecehan kerja di pesan Teams serta email Exchange untuk ditinjau tim kepatuhan. Solusi Microsoft Purview mana yang sesuai?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Purview Communication Compliance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Azure Key Vault access policies restricting TLS certificate renewals. | **ID:** Kebijakan akses Azure Key Vault yang membatasi pembaruan sertifikat TLS.
  - _Rationale EN_: Key Vault secures cryptographic keys and secrets, not employee chat behavior.
  - _Rationale ID_: Key Vault mengamankan kunci dan rahasia kriptografi, bukan memantau kepatuhan pesan karyawan.
- [   ] `opt_1`: **EN:** Microsoft Defender for Endpoint attack surface reduction rules. | **ID:** Aturan pengurangan permukaan serangan pada Microsoft Defender for Endpoint.
  - _Rationale EN_: Defender for Endpoint blocks malicious binaries and scripts on devices, not Teams conduct policy.
  - _Rationale ID_: Defender for Endpoint memblokir skrip berbahaya di perangkat, bukan memeriksa kepatuhan bahasa pesan.
- [   ] `opt_2`: **EN:** Microsoft Entra Privileged Identity Management access reviews. | **ID:** Tinjauan akses pada Microsoft Entra Privileged Identity Management.
  - _Rationale EN_: PIM access reviews govern admin role memberships, not message content.
  - _Rationale ID_: Tinjauan akses PIM mengelola keanggotaan peran admin, bukan isi pesan komunikasi.
- [KEY] `opt_3`: **EN:** Microsoft Purview Communication Compliance with conduct classifiers. | **ID:** Microsoft Purview Communication Compliance dengan pengklasifikasi etik.
  - _Rationale EN_: Correct: Communication Compliance identifies code-of-conduct, regulatory, and harassment violations in messages.
  - _Rationale ID_: Benar: Communication Compliance mendeteksi pelanggaran kode etik, regulasi keuangan, dan pelecehan dalam komunikasi.

- **Explanation (EN)**: Microsoft Purview Communication Compliance helps regulated industries and HR teams detect inappropriate messages, conflict-of-interest statements, and regulatory breaches with role-based review workflows.
- **Explanation (ID)**: Microsoft Purview Communication Compliance membantu industri teregulasi dan SDM mendeteksi pesan tidak pantas, benturan kepentingan, serta pelanggaran regulasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0012 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: How does NIST CSF 2.0 organize cybersecurity risk strategy, policy, and organizational roles across cloud and hybrid programs?
- **ID Stem**: Bagaimana NIST CSF 2.0 mengorganisasikan strategi risiko keamanan siber, kebijakan, dan peran organisasi di program cloud maupun hibrida?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Core Functions — Govern (GV) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Under the Govern (GV) function guiding the other five functions. | **ID:** Di bawah fungsi Govern (GV) yang mengarahkan lima fungsi lainnya.
  - _Rationale EN_: Correct: NIST CSF 2.0 introduced Govern (GV) as the overarching function for strategy, policy, roles, and oversight.
  - _Rationale ID_: Benar: NIST CSF 2.0 menambahkan fungsi Govern (GV) sebagai pengarah strategi, kebijakan, peran, dan pengawasan.
- [   ] `opt_1`: **EN:** Inside Recover (RC) after a major cloud outage. | **ID:** Di dalam fungsi Recover (RC) pascagangguan cloud.
  - _Rationale EN_: Recover focuses on restoring operations after incidents, not overarching governance strategy.
  - _Rationale ID_: Fungsi Recover berfokus pada pemulihan pascainsiden, bukan strategi tata kelola menyeluruh.
- [   ] `opt_2`: **EN:** Exclusively within technical firewall rule tables managed by network administrators. | **ID:** Secara eksklusif di dalam tabel aturan firewall teknis yang dikelola administrator jaringan.
  - _Rationale EN_: Governance spans executive oversight, policies, and risk tolerance—far beyond firewall rules.
  - _Rationale ID_: Tata kelola mencakup pengawasan eksekutif, kebijakan, dan selera risiko, jauh lebih luas dari aturan firewall.
- [   ] `opt_3`: **EN:** By delegating all organizational policy decisions to third-party penetration testers. | **ID:** Dengan mendelegasikan seluruh keputusan kebijakan organisasi kepada penguji penetrasi pihak ketiga.
  - _Rationale EN_: External testers assess controls; enterprise leadership retains governance accountability.
  - _Rationale ID_: Penguji eksternal menilai kontrol, sedangkan pimpinan perusahaan tetap memegang akuntabilitas tata kelola.

- **Explanation (EN)**: NIST CSF 2.0 added the Govern (GV) function to establish organizational context, risk management strategy, roles, policies, and supply-chain oversight across the other five functions.
- **Explanation (ID)**: NIST CSF 2.0 menambahkan fungsi Govern (GV) untuk menetapkan konteks organisasi, strategi risiko, peran, kebijakan, dan pengawasan rantai pasok.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0013 — governance_risk | L1 (Remember / conceptual)

- **EN Stem**: Besides Identities and Networks, which four technology pillars complete Microsoft’s six-pillar Zero Trust architecture?
- **ID Stem**: Selain Identitas dan Jaringan, empat pilar teknologi mana yang melengkapi arsitektur Zero Trust enam pilar Microsoft?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Zero Trust Logical Components and Six-Pillar Coverage | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Backups, Invoices, Passwords, and Audits. | **ID:** Cadangan, Faktur, Kata Sandi, dan Audit.
  - _Rationale EN_: These mixed operational items do not match the six official Zero Trust architecture pillars.
  - _Rationale ID_: Daftar campuran tersebut tidak sesuai dengan enam pilar resmi arsitektur Zero Trust.
- [KEY] `opt_1`: **EN:** Endpoints, Applications, Data, and Infrastructure. | **ID:** Endpoint, Aplikasi, Data, dan Infrastruktur.
  - _Rationale EN_: Correct: The six pillars are Identities, Endpoints, Applications, Data, Infrastructure, and Networks.
  - _Rationale ID_: Benar: Keenam pilar tersebut adalah Identitas, Endpoint, Aplikasi, Data, Infrastruktur, dan Jaringan.
- [   ] `opt_2`: **EN:** Procurement, Marketing, Payroll, and Facilities. | **ID:** Pengadaan, Pemasaran, Penggajian, dan Fasilitas.
  - _Rationale EN_: Those are business departments, not the six technical Zero Trust pillars.
  - _Rationale ID_: Itu adalah departemen bisnis, bukan enam pilar teknis Zero Trust.
- [   ] `opt_3`: **EN:** Printers, Cables, Monitors, and Keyboards. | **ID:** Printer, Kabel, Monitor, dan Papan Ketik.
  - _Rationale EN_: Peripheral hardware items do not represent the six Zero Trust security domains.
  - _Rationale ID_: Perangkat keras periferal bukan merupakan pilar domain keamanan Zero Trust.

- **Explanation (EN)**: Microsoft’s Zero Trust model integrates telemetry and policy enforcement across six pillars: Identities, Endpoints, Applications, Data, Infrastructure, and Networks.
- **Explanation (ID)**: Model Zero Trust Microsoft menyatukan telemetri dan penegakan kebijakan di enam pilar: Identitas, Endpoint, Aplikasi, Data, Infrastruktur, dan Jaringan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0014 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: In a Defense-in-Depth cloud architecture, why do security teams combine perimeter DDoS filtering, subnet NSGs, VM endpoint protection, and storage encryption?
- **ID Stem**: Dalam arsitektur cloud Defense-in-Depth, mengapa tim keamanan menggabungkan penyaringan DDoS perimeter, NSG subnet, proteksi endpoint VM, dan enkripsi penyimpanan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Defense-in-Depth Security Strategy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Encryption requires an Azure DDoS plan attached first. | **ID:** Enkripsi butuh paket Azure DDoS terpasang lebih dulu.
  - _Rationale EN_: Storage encryption operates independently of DDoS filtering.
  - _Rationale ID_: Enkripsi penyimpanan bekerja secara independen dari penyaringan DDoS.
- [   ] `opt_1`: **EN:** Combining layers eliminates the need to ever patch operating systems or manage identities. | **ID:** Menggabungkan lapisan menghapus kebutuhan menambal sistem operasi atau mengelola identitas.
  - _Rationale EN_: Compute patching and identity governance are essential layers within Defense-in-Depth.
  - _Rationale ID_: Penambalan sistem dan tata kelola identitas justru merupakan bagian penting dari Defense-in-Depth.
- [KEY] `opt_2`: **EN:** Layered controls contain breaches if any single defense fails. | **ID:** Kontrol berlapis membatasi dampak jika satu pertahanan gagal.
  - _Rationale EN_: Correct: Each layer protects against different attack vectors so no single control failure exposes the crown-jewel data.
  - _Rationale ID_: Benar: Setiap lapisan menahan vektor serangan berbeda sehingga kegagalan satu kontrol tidak langsung membuka data utama.
- [   ] `opt_3`: **EN:** Azure requires at least four security products to be billed before activating virtual machines. | **ID:** Azure mewajibkan minimal empat produk keamanan ditagihkan sebelum mesin virtual dapat diaktifkan.
  - _Rationale EN_: Defense-in-Depth is a security engineering principle, not a billing prerequisite.
  - _Rationale ID_: Defense-in-Depth adalah prinsip rekayasa keamanan, bukan syarat penagihan Azure.

- **Explanation (EN)**: Defense-in-Depth protects confidentiality, integrity, and availability through seven concentric layers—Physical, Identity & Access, Perimeter, Network, Compute, Application, and Data.
- **Explanation (ID)**: Defense-in-Depth melindungi kerahasiaan, integritas, dan ketersediaan melalui tujuh lapisan pertahanan berlapis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0015 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Security posture scans flag 15 Azure virtual machines with public IP addresses exposing RDP (3389) and SSH (22) to the internet. Which Azure PaaS service removes those public VM IPs while preserving browser-based admin access?
- **ID Stem**: Pemindaian postur keamanan menandai 15 mesin virtual Azure yang memiliki alamat IP publik dengan port RDP (3389) dan SSH (22) terbuka ke internet. Layanan PaaS Azure mana yang menghapus IP publik VM tersebut sambil tetap memberi akses admin lewat peramban?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Azure Bastion — Secure Remote VM Connectivity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Azure DDoS IP Protection attached directly to each VM public network interface. | **ID:** Azure DDoS IP Protection yang dipasang langsung ke setiap antarmuka jaringan publik VM.
  - _Rationale EN_: DDoS protection mitigates volumetric floods; it does not close exposed RDP/SSH management ports.
  - _Rationale ID_: Perlindungan DDoS menahan banjir trafik, bukan menutup port manajemen RDP/SSH yang terbuka.
- [   ] `opt_1`: **EN:** Microsoft Purview Information Protection applied to the VM operating system disk. | **ID:** Microsoft Purview Information Protection yang diterapkan pada disk sistem operasi VM.
  - _Rationale EN_: Purview Information Protection labels documents and emails, not VM network management.
  - _Rationale ID_: Purview Information Protection melabeli dokumen dan email, bukan mengelola akses jaringan VM.
- [   ] `opt_2`: **EN:** Azure Key Vault storing VM public IP addresses. | **ID:** Azure Key Vault penyimpan alamat IP publik VM.
  - _Rationale EN_: Storing an IP string in Key Vault does not close port 3389/22 on the internet.
  - _Rationale ID_: Menyimpan alamat IP di Key Vault tidak menutup port 3389/22 yang terbuka ke internet.
- [KEY] `opt_3`: **EN:** Azure Bastion providing TLS-encrypted portal RDP and SSH access. | **ID:** Azure Bastion untuk akses RDP dan SSH terenkripsi lewat portal.
  - _Rationale EN_: Correct: Azure Bastion brokers RDP/SSH over HTTPS (443) in the Azure portal so VMs need no public IPs.
  - _Rationale ID_: Benar: Azure Bastion menjembatani RDP/SSH melalui HTTPS (443) di portal Azure sehingga VM tidak memerlukan IP publik.

- **Explanation (EN)**: Azure Bastion is a fully managed PaaS service provisioned inside your virtual network that provides secure RDP/SSH over TLS (port 443) directly from the Azure portal without public VM IPs.
- **Explanation (ID)**: Azure Bastion adalah layanan PaaS terkelola yang menyediakan akses RDP/SSH aman melalui TLS (port 443) langsung dari portal Azure tanpa mengekspos IP publik VM.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0016 — architecture_eng | L2 (Analyze / conceptual)

- **EN Stem**: An e-commerce web application hosted behind an Azure Application Gateway faces repeated SQL injection and cross-site scripting (XSS) probes on port 443. Why is a subnet Network Security Group (NSG) insufficient, and which control is required?
- **ID Stem**: Aplikasi web e-commerce di balik Azure Application Gateway menghadapi serangan injeksi SQL dan cross-site scripting (XSS) berulang pada port 443. Mengapa Network Security Group (NSG) subnet tidak memadai, dan kontrol mana yang dibutuhkan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Azure Network Security — NSG, Azure Firewall, and WAF | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** NSGs filter Layer 3/4 only; WAF is needed for Layer 7 HTTP checks. | **ID:** NSG hanya menyaring Layer 3/4; WAF dibutuhkan untuk inspeksi HTTP Layer 7.
  - _Rationale EN_: Correct: Port 443 traffic passes NSG L3/L4 rules, whereas WAF inspects HTTP bodies/URIs against OWASP Top 10 exploits.
  - _Rationale ID_: Benar: Trafik port 443 lolos aturan L3/L4 NSG, sedangkan WAF memeriksa muatan HTTP terhadap serangan OWASP.
- [   ] `opt_1`: **EN:** NSGs filter outbound only; DDoS Protection blocks SQLi. | **ID:** NSG hanya menyaring keluar; DDoS Protection memblokir SQLi.
  - _Rationale EN_: NSGs filter both inbound and outbound L3/L4 traffic, and DDoS Protection does not inspect SQLi payloads.
  - _Rationale ID_: NSG menyaring trafik masuk dan keluar L3/L4, sedangkan DDoS Protection tidak memeriksa payload injeksi SQL.
- [   ] `opt_2`: **EN:** NSGs block all HTTPS port 443 traffic by default; Azure Bastion is required for web customers. | **ID:** NSG memblokir seluruh lalu lintas HTTPS port 443 secara bawaan; Azure Bastion diperlukan bagi pelanggan web.
  - _Rationale EN_: Azure Bastion is for admin RDP/SSH, not public e-commerce web traffic.
  - _Rationale ID_: Azure Bastion ditujukan bagi akses admin RDP/SSH, bukan lalu lintas pelanggan e-commerce.
- [   ] `opt_3`: **EN:** NSGs lack TLS decryption; Microsoft Purview DLP must be attached to the Application Gateway. | **ID:** NSG tidak memiliki dekripsi TLS; Microsoft Purview DLP harus dipasang pada Application Gateway.
  - _Rationale EN_: Purview DLP governs M365/endpoint data sharing, not inbound OWASP web-app attacks.
  - _Rationale ID_: Purview DLP mengatur berbagi data M365/endpoint, bukan menahan serangan web OWASP.

- **Explanation (EN)**: NSGs provide stateful Layer 3/4 packet filtering (5-tuple: source/dest IP, port, protocol). Protecting web apps against Layer 7 OWASP attacks like SQLi and XSS requires Azure Web Application Firewall (WAF).
- **Explanation (ID)**: NSG melakukan penyaringan paket Layer 3/4 (IP, port, protokol), sedangkan perlindungan aplikasi web terhadap serangan Layer 7 seperti SQLi dan XSS membutuhkan Azure WAF.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0017 — architecture_eng | L2 (Apply / quantitative)

- **EN Stem**: A subscription in Microsoft Defender for Cloud currently has 27.0 achieved points out of 50.0 maximum points (54%). If the team enables MFA (+6.0 points) and restricts management ports (+4.5 points), what is the new Secure Score percentage?
- **ID Stem**: Sebuah langganan di Microsoft Defender for Cloud saat ini memiliki 27,0 poin tercapai dari maksimum 50,0 poin (54%). Jika tim mengaktifkan MFA (+6,0 poin) dan membatasi port manajemen (+4,5 poin), berapa persentase Secure Score yang baru?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Defender for Cloud — Secure Score Calculation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 81% by dividing 37.5 points against a 46.3 adjusted denominator. | **ID:** 81% dengan membagi 37,5 poin terhadap penyebut yang disesuaikan menjadi 46,3.
  - _Rationale EN_: The maximum score denominator remains 50.0 when no new resource types are added.
  - _Rationale ID_: Penyebut skor maksimum tetap 50,0 jika tidak ada penambahan jenis sumber daya baru.
- [KEY] `opt_1`: **EN:** 75% (37.5 achieved points out of 50.0 maximum points). | **ID:** 75% (37,5 poin tercapai dari maksimum 50,0 poin).
  - _Rationale EN_: Correct: (27.0 + 6.0 + 4.5) / 50.0 = 37.5 / 50.0 = 75%.
  - _Rationale ID_: Benar: (27,0 + 6,0 + 4,5) / 50,0 = 37,5 / 50,0 = 75%.
- [   ] `opt_2`: **EN:** 64.5% by adding 10.5 to the initial 54%. | **ID:** 64,5% dengan menambah 10,5 ke skor awal 54%.
  - _Rationale EN_: 10.5 points out of 50.0 equals a 21% increase, not 10.5%.
  - _Rationale ID_: 10,5 poin dari total 50,0 setara kenaikan 21%, bukan 10,5%.
- [   ] `opt_3`: **EN:** 66% after including only the MFA recommendation and ignoring port hardening. | **ID:** 66% setelah hanya menghitung rekomendasi MFA dan mengabaikan pembatasan port.
  - _Rationale EN_: Both controls were remediated (+6.0 and +4.5), raising the score to 75%.
  - _Rationale ID_: Kedua kontrol telah diperbaiki (+6,0 dan +4,5) sehingga skor naik menjadi 75%.

- **Explanation (EN)**: New achieved points = 27.0 + 6.0 + 4.5 = 37.5. Dividing by 50.0 maximum points gives 37.5 / 50.0 = 75%.
- **Explanation (ID)**: Total poin baru = 27,0 + 6,0 + 4,5 = 37,5. Dibagi maksimum 50,0 poin menghasilkan 37,5 / 50,0 = 75%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0018 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: In Microsoft Defender for Cloud, how do Cloud Security Posture Management (CSPM) capabilities differ from Defender Workload Protection plans?
- **ID Stem**: Di Microsoft Defender for Cloud, bagaimana kapabilitas Cloud Security Posture Management (CSPM) berbeda dari paket Defender Workload Protection?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Defender for Cloud — CSPM and Workload Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** CSPM works only for on-premises laptops, while Workload Protection works only for SharePoint. | **ID:** CSPM hanya bekerja untuk laptop lokal, sedangkan Workload Protection hanya untuk SharePoint.
  - _Rationale EN_: Defender for Cloud covers multi-cloud and hybrid infrastructure (Azure, AWS, GCP, and Arc servers).
  - _Rationale ID_: Defender for Cloud mencakup infrastruktur multi-cloud dan hibrida, bukan hanya laptop atau SharePoint.
- [   ] `opt_1`: **EN:** CSPM automatically deletes non-compliant VMs, while Workload Protection backs them up. | **ID:** CSPM otomatis menghapus VM yang tidak patuh, sedangkan Workload Protection mencadangkannya.
  - _Rationale EN_: CSPM surfaces prioritized recommendations rather than deleting production virtual machines.
  - _Rationale ID_: CSPM memberikan rekomendasi perbaikan prioritas, bukan menghapus mesin virtual produksi secara otomatis.
- [KEY] `opt_2`: **EN:** CSPM checks posture and Secure Score; Workload Protection detects active threats. | **ID:** CSPM menilai postur dan Secure Score; Workload Protection mendeteksi ancaman aktif.
  - _Rationale EN_: Correct: CSPM focuses on preventive posture hardening and compliance; Workload Protection adds runtime threat detection.
  - _Rationale ID_: Benar: CSPM berfokus pada penguatan postur preventif; Workload Protection menambahkan deteksi ancaman aktif pada beban kerja.
- [   ] `opt_3`: **EN:** CSPM replaces Azure Firewall; Workload Protection replaces Entra ID. | **ID:** CSPM mengganti Azure Firewall; Workload Protection mengganti Entra ID.
  - _Rationale EN_: Defender for Cloud monitors posture and threats; it does not replace network firewalls or identity providers.
  - _Rationale ID_: Defender for Cloud memantau postur dan ancaman, bukan menggantikan firewall jaringan maupun penyedia identitas.

- **Explanation (EN)**: Microsoft Defender for Cloud delivers two core pillars: CSPM (hardening, attack path analysis, Secure Score) and Cloud Workload Protection (threat detection for VMs, containers, storage, and databases).
- **Explanation (ID)**: Microsoft Defender for Cloud memadukan dua pilar utama: CSPM untuk penguatan postur dan Workload Protection untuk deteksi ancaman aktif pada sumber daya cloud.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0019 — architecture_eng | L1 (Remember / conceptual)

- **EN Stem**: Which Azure service provides centralized, hardware-backed storage and access control for application secrets, cryptographic keys, and TLS certificates?
- **ID Stem**: Layanan Azure mana yang menyediakan penyimpanan terpusat berbasis perangkat keras dan kendali akses untuk rahasia aplikasi, kunci kriptografi, serta sertifikat TLS?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Azure Key Vault — Keys, Secrets, and Certificates | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Azure DDoS. | **ID:** Azure DDoS.
  - _Rationale EN_: Azure DDoS Protection mitigates volumetric network attacks.
  - _Rationale ID_: Azure DDoS Protection memitigasi serangan banjir jaringan volumetrik.
- [   ] `opt_1`: **EN:** Microsoft Purview eDiscovery. | **ID:** Microsoft Purview eDiscovery.
  - _Rationale EN_: eDiscovery supports legal search and hold in Microsoft 365.
  - _Rationale ID_: eDiscovery digunakan untuk pencarian dan penahanan dokumen hukum di Microsoft 365.
- [   ] `opt_2`: **EN:** Azure Network Watcher. | **ID:** Azure Network Watcher.
  - _Rationale EN_: Network Watcher provides network topology diagnostics and packet capture.
  - _Rationale ID_: Network Watcher menyediakan diagnostik topologi jaringan dan penangkapan paket.
- [KEY] `opt_3`: **EN:** Azure Key Vault. | **ID:** Azure Key Vault.
  - _Rationale EN_: Correct: Azure Key Vault manages keys, secrets, and certificates with RBAC and audit logging.
  - _Rationale ID_: Benar: Azure Key Vault mengelola kunci, rahasia, dan sertifikat dengan RBAC dan pencatatan audit.

- **Explanation (EN)**: Azure Key Vault eliminates hardcoded credentials by centralizing keys, secrets (such as API tokens and connection strings), and SSL/TLS certificates behind Entra ID authentication and RBAC.
- **Explanation (ID)**: Azure Key Vault menghilangkan kredensial tertanam dengan memusatkan kunci, rahasia, dan sertifikat TLS di balik autentikasi Entra ID dan RBAC.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0020 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: Beyond Azure’s always-on default infrastructure DDoS defense, what primary advantage does enabling Azure DDoS Network Protection provide for a high-traffic retail virtual network?
- **ID Stem**: Di luar pertahanan DDoS infrastruktur bawaan Azure, keunggulan utama apa yang diberikan pengaktifan Azure DDoS Network Protection bagi jaringan virtual ritel bertrafik tinggi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Azure DDoS Protection Capabilities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Adaptive traffic tuning, attack telemetry, and DDoS Rapid Response support. | **ID:** Penyetelan trafik adaptif, telemetri serangan, dan dukungan DDoS Rapid Response.
  - _Rationale EN_: Correct: Paid DDoS Protection tiers tailor mitigation thresholds to your VNet traffic and provide rapid-response engineering.
  - _Rationale ID_: Benar: Paket DDoS Protection berbayar menyesuaikan ambang mitigasi dengan profil trafik VNet dan memberi dukungan ahli.
- [   ] `opt_1`: **EN:** Automatic phishing-link rewriting in M365 employee email. | **ID:** Penulisan ulang tautan phishing di email M365 karyawan.
  - _Rationale EN_: Email link rewriting is a Defender for Office 365 Safe Links feature, not DDoS Protection.
  - _Rationale ID_: Penulisan ulang tautan email adalah fitur Safe Links di Defender for Office 365, bukan DDoS Protection.
- [   ] `opt_2`: **EN:** Hardware-backed storage of database connection strings and X.509 certificates. | **ID:** Penyimpanan berbasis perangkat keras untuk string koneksi basis data dan sertifikat X.509.
  - _Rationale EN_: Secrets and certificates belong in Azure Key Vault.
  - _Rationale ID_: Penyimpanan rahasia dan sertifikat adalah fungsi Azure Key Vault.
- [   ] `opt_3`: **EN:** Automated SQL query parameterization inside custom web application source code. | **ID:** Pembuatan parameter kueri SQL otomatis di dalam kode sumber aplikasi web kustom.
  - _Rationale EN_: DDoS Protection operates at the network edge and does not rewrite application SQL code.
  - _Rationale ID_: DDoS Protection bekerja di tepi jaringan dan tidak mengubah kode SQL aplikasi.

- **Explanation (EN)**: Azure DDoS Protection (Network Protection / IP Protection) enhances default platform defense with application-specific traffic baselines, Defender/Sentinel telemetry, cost protection, and Rapid Response.
- **Explanation (ID)**: Azure DDoS Protection meningkatkan pertahanan bawaan dengan baseline trafik adaptif, telemetri serangan, perlindungan biaya skala, dan akses tim Rapid Response.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0021 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: An auditor asks how Azure protects sensitive customer records while they are actively being processed in CPU memory versus while stored in Azure Blob Storage. Which pairing accurately maps these two encryption states?
- **ID Stem**: Seorang auditor menanyakan bagaimana Azure melindungi data nasabah sensitif saat sedang diproses di memori CPU dibandingkan saat disimpan di Azure Blob Storage. Pasangan mana yang memetakan kedua status enkripsi ini dengan tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Data Encryption at Rest, in Transit, and in Use | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Azure Firewall for data in use, and Entra SSPR for data at rest. | **ID:** Azure Firewall untuk data saat digunakan, dan Entra SSPR untuk data simpanan.
  - _Rationale EN_: Firewall filters network traffic and SSPR resets passwords; neither encrypts memory or storage.
  - _Rationale ID_: Firewall menyaring lalu lintas jaringan dan SSPR mereset kata sandi, bukan mengenkripsi memori atau penyimpanan.
- [KEY] `opt_1`: **EN:** Confidential Computing for data in use, and SSE for data at rest. | **ID:** Confidential Computing untuk data aktif, dan SSE untuk data simpanan.
  - _Rationale EN_: Correct: Confidential Computing isolates in-memory processing in hardware enclaves, while SSE encrypts stored blobs at rest.
  - _Rationale ID_: Benar: Confidential Computing melindungi pemrosesan di memori, sedangkan SSE mengenkripsi data yang tersimpan di disk.
- [   ] `opt_2`: **EN:** TLS 1.3 for data at rest on disk, and NSG rules for data in use inside CPU registers. | **ID:** TLS 1.3 untuk data simpanan di disk, dan aturan NSG untuk data saat diproses di register CPU.
  - _Rationale EN_: TLS encrypts data in transit across networks, and NSGs filter packets rather than encrypting CPU memory.
  - _Rationale ID_: TLS mengenkripsi data saat transit di jaringan, sedangkan NSG menyaring paket dan bukan memori CPU.
- [   ] `opt_3`: **EN:** Azure Bastion for data at rest, and Microsoft Purview eDiscovery for data in transit. | **ID:** Azure Bastion untuk data simpanan, dan Microsoft Purview eDiscovery untuk data saat transit.
  - _Rationale EN_: Neither Bastion nor eDiscovery is a storage or network-transit encryption mechanism.
  - _Rationale ID_: Baik Bastion maupun eDiscovery bukan mekanisme enkripsi penyimpanan atau transit jaringan.

- **Explanation (EN)**: Cloud data protection spans three states: at rest (Azure Storage Service Encryption, SQL TDE), in transit (TLS 1.2/1.3, VPN/ExpressRoute IPsec), and in use (Azure Confidential Computing hardware enclaves).
- **Explanation (ID)**: Perlindungan data cloud mencakup tiga kondisi: at rest (SSE, TDE), in transit (TLS, IPsec), dan in use (Azure Confidential Computing).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0022 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: A European bank needs to block engineers from provisioning Azure resources outside EU regions and prevent anyone—including subscription owners—from accidentally deleting the production Key Vault. Which two Azure governance controls achieve this?
- **ID Stem**: Sebuah bank di Eropa perlu memblokir insinyur agar tidak membuat sumber daya Azure di luar wilayah UE serta mencegah siapa pun—termasuk pemilik langganan—menghapus Key Vault produksi secara tidak sengaja. Dua kontrol tata kelola Azure mana yang mencapai tujuan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Azure Policy and Resource Locks Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Entra SSPR for region compliance and Azure WAF for subscription deletion locks. | **ID:** Microsoft Entra SSPR untuk kepatuhan wilayah dan Azure WAF untuk kunci penghapusan langganan.
  - _Rationale EN_: SSPR resets user passwords and WAF inspects HTTP traffic.
  - _Rationale ID_: SSPR untuk reset kata sandi pengguna dan WAF untuk inspeksi lalu lintas HTTP.
- [   ] `opt_1`: **EN:** Purview labels for regions and DDoS locks for Key Vault. | **ID:** Label Purview untuk wilayah dan kunci DDoS pada Key Vault.
  - _Rationale EN_: Sensitivity labels apply to files/emails and DDoS Protection protects network availability.
  - _Rationale ID_: Label sensitivitas berlaku pada file/email dan DDoS Protection melindungi ketersediaan jaringan.
- [KEY] `opt_2`: **EN:** Azure Policy for allowed regions and a CanNotDelete Resource Lock. | **ID:** Azure Policy untuk batas wilayah dan Resource Lock CanNotDelete.
  - _Rationale EN_: Correct: Azure Policy blocks non-compliant region deployments, while a Delete lock blocks accidental resource deletion.
  - _Rationale ID_: Benar: Azure Policy memblokir pembuatan sumber daya di luar wilayah, sedangkan Delete lock mencegah penghapusan tidak sengaja.
- [   ] `opt_3`: **EN:** Azure Bastion for region restrictions and Microsoft Sentinel for Key Vault deletion blocking. | **ID:** Azure Bastion untuk pembatasan wilayah dan Microsoft Sentinel untuk memblokir penghapusan Key Vault.
  - _Rationale EN_: Bastion brokers VM connections and Sentinel monitors logs; neither enforces region policies or resource locks.
  - _Rationale ID_: Bastion menjembatani koneksi VM dan Sentinel memantau log, bukan menegakkan pembatasan wilayah atau kunci penghapusan.

- **Explanation (EN)**: Azure Policy evaluates resource properties against organizational rules (e.g., allowed regions, mandatory tags), while Resource Locks prevent accidental deletion or modification even by RBAC Owners.
- **Explanation (ID)**: Azure Policy menegakkan aturan properti sumber daya (seperti wilayah yang diizinkan), sedangkan Resource Lock mencegah penghapusan tidak sengaja bahkan oleh pemilik RBAC.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0023 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: An enterprise hub-and-spoke Azure network needs a centrally managed stateful firewall to restrict outbound VM traffic to approved FQDNs and automatically block connections to known malicious IPs via Microsoft Threat Intelligence. Which service fulfills this role?
- **ID Stem**: Jaringan Azure hub-and-spoke perusahaan membutuhkan firewall stateful terpusat untuk membatasi trafik keluar VM hanya ke FQDN resmi dan otomatis memblokir koneksi ke IP berbahaya berdasarkan Microsoft Threat Intelligence. Layanan mana yang memenuhi peran ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Azure Firewall Features and Hub-Spoke Topology | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Basic Network Security Groups configured solely with IPv4 CIDR ranges. | **ID:** Network Security Group dasar yang dikonfigurasi hanya dengan rentang CIDR IPv4.
  - _Rationale EN_: Standard NSGs cannot filter arbitrary outbound FQDNs or apply live threat-intelligence feeds.
  - _Rationale ID_: NSG standar tidak mendukung penyaringan FQDN keluar secara dinamis maupun umpan intelijen ancaman.
- [   ] `opt_1`: **EN:** Microsoft Purview Data Lifecycle retention policies. | **ID:** Kebijakan retensi Microsoft Purview Data Lifecycle.
  - _Rationale EN_: Purview retention policies manage document lifecycle, not VNet egress traffic.
  - _Rationale ID_: Kebijakan retensi Purview mengatur siklus hidup dokumen, bukan lalu lintas keluar VNet.
- [   ] `opt_2`: **EN:** Microsoft Entra ID Password Hash Synchronization. | **ID:** Microsoft Entra ID Password Hash Synchronization.
  - _Rationale EN_: Password Hash Sync synchronizes on-prem password hashes to Entra ID for authentication.
  - _Rationale ID_: Password Hash Sync menyinkronkan hash kata sandi lokal ke Entra ID untuk autentikasi.
- [KEY] `opt_3`: **EN:** Azure Firewall deployed in the central hub virtual network. | **ID:** Azure Firewall yang dipasang di jaringan virtual hub terpusat.
  - _Rationale EN_: Correct: Azure Firewall supports FQDN application rules, network rules, and threat-intelligence-based filtering.
  - _Rationale ID_: Benar: Azure Firewall mendukung aturan aplikasi berbasis FQDN, aturan jaringan, dan penyaringan intelijen ancaman.

- **Explanation (EN)**: Azure Firewall is a managed, high-availability stateful firewall service offering L3–L7 filtering, FQDN application rules, SNAT/DNAT, and built-in threat-intelligence alerts/blocks.
- **Explanation (ID)**: Azure Firewall adalah layanan firewall stateful terkelola yang menyediakan penyaringan L3–L7, aturan FQDN, serta pemblokiran berbasis intelijen ancaman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0024 — architecture_eng | L2 (Analyze / conceptual)

- **EN Stem**: According to NIST SP 800-207 Zero Trust Architecture, how should access decisions be enforced when a user or workload requests an internal application resource?
- **ID Stem**: Menurut Arsitektur Zero Trust NIST SP 800-207, bagaimana keputusan akses harus ditegakkan ketika pengguna atau beban kerja meminta akses ke sumber daya aplikasi internal?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Logical Components — Policy Decision Point and Policy Enforcement Point | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Evaluate policy per session at a PDP and enforce at a PEP. | **ID:** Evaluasi kebijakan per sesi di PDP dan tegakkan di PEP.
  - _Rationale EN_: Correct: Zero Trust grants least-privilege access per session based on dynamic identity, device, and context signals.
  - _Rationale ID_: Benar: Zero Trust memberikan akses minimal per sesi berdasarkan evaluasi dinamis identitas, perangkat, dan konteks.
- [   ] `opt_1`: **EN:** Grant blanket access to the entire corporate subnet once a user connects to office Wi-Fi. | **ID:** Berikan akses menyeluruh ke seluruh subnet korporat begitu pengguna terhubung ke Wi-Fi kantor.
  - _Rationale EN_: Location-based implicit trust violates the core tenet of NIST SP 800-207.
  - _Rationale ID_: Kepercayaan implisit berbasis lokasi jaringan melanggar prinsip dasar NIST SP 800-207.
- [   ] `opt_2`: **EN:** Skip encryption between internal microservices to reduce CPU load inside the data center. | **ID:** Lewati enkripsi antar-layanan mikro internal untuk mengurangi beban CPU di dalam pusat data.
  - _Rationale EN_: Zero Trust assumes breach and requires authenticated, encrypted communication even internally.
  - _Rationale ID_: Zero Trust mengasumsikan peretasan dan menuntut komunikasi terenkripsi serta terautentikasi di jaringan internal.
- [   ] `opt_3`: **EN:** Disable gateway logging so policy checks finish faster. | **ID:** Matikan log gateway agar evaluasi kebijakan lebih cepat.
  - _Rationale EN_: NIST SP 800-207 requires continuous monitoring and telemetry to feed risk-based policy decisions.
  - _Rationale ID_: NIST SP 800-207 mewajibkan pemantauan berkelanjutan untuk memberi masukan pada evaluasi risiko.

- **Explanation (EN)**: NIST SP 800-207 defines the logical separation between the control plane (Policy Engine / Policy Administrator as PDP) and data plane (Policy Enforcement Point) to authorize every session explicitly.
- **Explanation (ID)**: NIST SP 800-207 memisahkan bidang kendali (PDP) dan bidang data (PEP) agar setiap sesi dan permintaan sumber daya diverifikasi secara eksplisit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0025 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: A hybrid enterprise operates Windows and Linux servers across Azure, AWS, and on-premises data centers and wants unified Defender for Cloud recommendations across all of them. Which capability enables this unified control plane?
- **ID Stem**: Sebuah perusahaan hibrida menjalankan server Windows dan Linux di Azure, AWS, serta pusat data lokal dan menginginkan rekomendasi Defender for Cloud yang seragam. Kapabilitas mana yang menyediakan bidang kendali terpadu ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Hybrid and Multi-Cloud Security with Azure Arc and Defender for Cloud | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Entra Self-Service Password Reset configured for AWS root accounts. | **ID:** Microsoft Entra Self-Service Password Reset yang dikonfigurasi untuk akun root AWS.
  - _Rationale EN_: Entra SSPR resets Entra user passwords and does not onboard hybrid servers into Defender for Cloud.
  - _Rationale ID_: Entra SSPR mereset kata sandi pengguna Entra, bukan menghubungkan server hibrida ke Defender for Cloud.
- [KEY] `opt_1`: **EN:** Azure Arc projecting hybrid servers into Azure Resource Manager. | **ID:** Azure Arc yang mendaftarkan server hibrida ke Resource Manager.
  - _Rationale EN_: Correct: Azure Arc extends Azure management, Policy, and Defender for Cloud to non-Azure servers.
  - _Rationale ID_: Benar: Azure Arc memperluas manajemen Azure, Policy, dan Defender for Cloud ke server di luar Azure.
- [   ] `opt_2`: **EN:** Azure Bastion installed on each on-premises data-center rack switch. | **ID:** Azure Bastion yang dipasang pada setiap sakelar rak pusat data lokal.
  - _Rationale EN_: Azure Bastion is an Azure VNet PaaS service, not a multi-cloud server onboarding agent.
  - _Rationale ID_: Azure Bastion adalah layanan PaaS VNet Azure, bukan agen manajemen server multi-cloud.
- [   ] `opt_3`: **EN:** Microsoft Purview Communication Compliance enabled for Linux sysadmins. | **ID:** Microsoft Purview Communication Compliance yang diaktifkan bagi admin Linux.
  - _Rationale EN_: Communication Compliance monitors messaging conduct, not server security posture.
  - _Rationale ID_: Communication Compliance memantau kepatuhan pesan, bukan postur keamanan server.

- **Explanation (EN)**: Azure Arc connects servers, Kubernetes clusters, and data services running outside Azure into Azure Resource Manager, enabling unified Azure Policy and Defender for Cloud protection.
- **Explanation (ID)**: Azure Arc menghubungkan server dan klaster di luar Azure ke Azure Resource Manager sehingga dapat dilindungi secara seragam oleh Azure Policy dan Defender for Cloud.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0026 — architecture_eng | L2 (Apply / quantitative)

- **EN Stem**: An enterprise runs 240 production virtual machines across three Azure subscriptions. Defender for Servers Plan 2 is enabled on 165 VMs, while 15 VMs are slated for immediate decommissioning next week. Excluding the 15 retiring VMs, what percentage of active production VMs remain unprotected?
- **ID Stem**: Sebuah perusahaan menjalankan 240 mesin virtual produksi di tiga langganan Azure. Defender for Servers Plan 2 aktif pada 165 VM, sementara 15 VM akan dinonaktifkan minggu depan. Di luar 15 VM yang pensiun tersebut, berapa persen VM produksi aktif yang masih belum terlindungi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Defender for Servers — Coverage and Onboarding | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 25.00% (60 unprotected VMs divided by 240 total VMs). | **ID:** 25,00% (60 VM belum terlindungi dibagi 240 total VM).
  - _Rationale EN_: Using 60 in the numerator while keeping 240 in the denominator mixes excluded and included bases.
  - _Rationale ID_: Memakai pembilang 60 tetapi penyebut 240 mencampur basis perhitungan yang berbeda.
- [   ] `opt_1`: **EN:** 73.33% (165 protected VMs divided by 225 active VMs). | **ID:** 73,33% (165 VM terlindungi dibagi 225 VM aktif).
  - _Rationale EN_: 73.33% is the protected coverage percentage, whereas the question asks for the unprotected percentage.
  - _Rationale ID_: 73,33% adalah persentase yang sudah terlindungi, bukan yang belum terlindungi.
- [KEY] `opt_2`: **EN:** 26.67% (60 unprotected active VMs out of 225 active VMs). | **ID:** 26,67% (60 VM aktif belum terlindungi dari total 225 VM aktif).
  - _Rationale EN_: Correct: Active VMs = 240 - 15 = 225; Unprotected = 225 - 165 = 60; 60 / 225 = 26.67%.
  - _Rationale ID_: Benar: VM aktif = 240 - 15 = 225; Belum terlindungi = 225 - 165 = 60; 60 / 225 = 26,67%.
- [   ] `opt_3`: **EN:** 31.25% (75 unprotected VMs divided by all 240 VMs). | **ID:** 31,25% (75 VM belum terlindungi dibagi seluruh 240 VM).
  - _Rationale EN_: 31.25% fails to exclude the 15 retiring VMs as specified.
  - _Rationale ID_: 31,25% tidak mengeluarkan 15 VM yang akan dinonaktifkan sesuai skenario.

- **Explanation (EN)**: Active in-scope VMs = 240 - 15 = 225. Unprotected active VMs = 225 - 165 = 60. Unprotected share = 60 / 225 = 26.67%.
- **Explanation (ID)**: VM aktif = 240 - 15 = 225. VM aktif belum terlindungi = 225 - 165 = 60. Persentase belum terlindungi = 60 / 225 = 26,67%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0027 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A user signs in to the Azure portal with a FIDO2 passkey, and Role-Based Access Control (RBAC) then permits them to read—but not delete—virtual machines. Which pairing correctly names those two steps?
- **ID Stem**: Seorang pengguna masuk ke portal Azure memakai passkey FIDO2, lalu Role-Based Access Control (RBAC) mengizinkannya membaca—tetapi tidak menghapus—mesin virtual. Pasangan mana yang menamai kedua langkah tersebut dengan tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Identity Concepts — Authentication, Authorization, and Accounting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Passkey verification is authorization, and RBAC permission enforcement is accounting. | **ID:** Verifikasi passkey adalah otorisasi, dan penegakan izin RBAC adalah akuntansi.
  - _Rationale EN_: Passkeys prove identity (authentication), and RBAC enforces permissions (authorization), not audit logging.
  - _Rationale ID_: Passkey membuktikan identitas (autentikasi) dan RBAC menegakkan izin (otorisasi), bukan pencatatan log.
- [   ] `opt_1`: **EN:** Passkey verification is federation, and RBAC permission enforcement is encryption. | **ID:** Verifikasi passkey adalah federasi, dan penegakan izin RBAC adalah enkripsi.
  - _Rationale EN_: Neither passkey sign-in nor RBAC permission checks represent encryption.
  - _Rationale ID_: Baik masuk dengan passkey maupun pemeriksaan RBAC bukanlah proses enkripsi.
- [   ] `opt_2`: **EN:** Both passkey verification and RBAC enforcement are forms of network segmentation. | **ID:** Baik verifikasi passkey maupun penegakan RBAC merupakan bentuk segmentasi jaringan.
  - _Rationale EN_: Identity verification and RBAC belong to identity and access control, not network packet segmentation.
  - _Rationale ID_: Verifikasi identitas dan RBAC adalah kontrol identitas, bukan segmentasi paket jaringan.
- [KEY] `opt_3`: **EN:** Passkey sign-in is authentication; RBAC enforcement is authorization. | **ID:** Verifikasi passkey adalah autentikasi; penegakan RBAC adalah otorisasi.
  - _Rationale EN_: Correct: Authentication establishes identity; authorization grants or restricts resource actions.
  - _Rationale ID_: Benar: Autentikasi membuktikan identitas; otorisasi menentukan hak akses terhadap sumber daya.

- **Explanation (EN)**: In the AAA model, Authentication verifies who the subject is (passkey, MFA), Authorization determines what they are permitted to do (RBAC), and Accounting records what they did (audit logs).
- **Explanation (ID)**: Dalam model AAA, Autentikasi memverifikasi siapa subjeknya, Otorisasi menentukan hak aksesnya (RBAC), dan Akuntansi mencatat aktivitasnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0028 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: An enterprise syncing on-premises Active Directory to Microsoft Entra ID wants employees to keep signing in to Microsoft 365 even if on-premises domain controllers lose internet connectivity. Which authentication method supports this resilience?
- **ID Stem**: Sebuah perusahaan yang menyinkronkan Active Directory lokal ke Microsoft Entra ID ingin karyawan tetap bisa masuk ke Microsoft 365 meski pengendali domain lokal kehilangan koneksi internet. Metode autentikasi mana yang mendukung ketahanan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Entra ID Hybrid Identity — PHS, PTA, and Federation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Password Hash Synchronization (PHS) in Microsoft Entra Connect. | **ID:** Password Hash Synchronization (PHS) pada Microsoft Entra Connect.
  - _Rationale EN_: Correct: PHS stores a hash-of-a-hash in Entra ID, allowing cloud sign-ins to continue during on-prem outages.
  - _Rationale ID_: Benar: PHS menyimpan hash kata sandi di Entra ID sehingga proses masuk cloud tetap berjalan saat server lokal padam.
- [   ] `opt_1`: **EN:** Pass-through Authentication (PTA) with no cloud fallback. | **ID:** Pass-through Authentication (PTA) tanpa cadangan cloud.
  - _Rationale EN_: PTA requires live on-premises agents to validate passwords against local AD; if local AD is unreachable, sign-in fails.
  - _Rationale ID_: PTA membutuhkan agen lokal aktif untuk memvalidasi kata sandi ke AD lokal sehingga gagal jika koneksi lokal putus.
- [   ] `opt_2`: **EN:** On-premises AD FS federation hosted solely inside headquarters. | **ID:** Federasi AD FS lokal yang dihosting semata-mata di kantor pusat.
  - _Rationale EN_: On-prem AD FS depends on headquarters availability unless replicated in the cloud.
  - _Rationale ID_: AD FS lokal bergantung pada ketersediaan kantor pusat jika tidak direplikasi di cloud.
- [   ] `opt_3`: **EN:** Disabling Entra Connect synchronization and creating separate manual cloud passwords. | **ID:** Mematikan sinkronisasi Entra Connect dan membuat kata sandi cloud terpisah secara manual.
  - _Rationale EN_: Separate unmanaged cloud passwords break single sign-on and increase helpdesk lockout burden.
  - _Rationale ID_: Kata sandi terpisah merusak single sign-on dan memperberat pengelolaan akun.

- **Explanation (EN)**: Password Hash Synchronization (PHS) is Microsoft’s recommended default hybrid authentication option because Entra ID authenticates users directly in the cloud even when on-premises infrastructure is offline.
- **Explanation (ID)**: Password Hash Synchronization (PHS) menjadi pilihan utama karena Entra ID dapat mengautentikasi pengguna langsung di cloud meski infrastruktur lokal terputus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0029 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A finance director requires that employees accessing the cloud ERP outside corporate offices must sign in using both MFA and an Intune-marked compliant device. Which Microsoft Entra ID feature enforces this policy?
- **ID Stem**: Seorang direktur keuangan mewajibkan karyawan yang mengakses ERP cloud dari luar kantor harus masuk menggunakan MFA sekaligus perangkat yang dinyatakan patuh oleh Intune. Fitur Microsoft Entra ID mana yang menegakkan kebijakan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Entra Conditional Access | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Purview Retention Labels applied to finance spreadsheets. | **ID:** Label Retensi Microsoft Purview yang diterapkan pada spreadsheet keuangan.
  - _Rationale EN_: Retention labels govern document storage duration, not ERP sign-in conditions.
  - _Rationale ID_: Label retensi mengatur lama penyimpanan dokumen, bukan syarat masuk ke ERP.
- [KEY] `opt_1`: **EN:** Microsoft Entra Conditional Access checking location, MFA, and device. | **ID:** Entra Conditional Access yang memeriksa lokasi, MFA, dan perangkat.
  - _Rationale EN_: Correct: Conditional Access is the Zero Trust policy engine combining user, location, device, and risk signals.
  - _Rationale ID_: Benar: Conditional Access adalah mesin kebijakan Zero Trust yang memadukan sinyal pengguna, lokasi, perangkat, dan risiko.
- [   ] `opt_2`: **EN:** Microsoft Entra Self-Service Password Reset (SSPR) security questions. | **ID:** Pertanyaan keamanan Microsoft Entra Self-Service Password Reset (SSPR).
  - _Rationale EN_: SSPR handles forgotten password recovery, not runtime device compliance gating.
  - _Rationale ID_: SSPR menangani pemulihan kata sandi lupa, bukan pemeriksaan kepatuhan perangkat saat masuk.
- [   ] `opt_3`: **EN:** Azure Resource Locks applied to the ERP subscription resource group. | **ID:** Azure Resource Locks yang dipasang pada grup sumber daya langganan ERP.
  - _Rationale EN_: Resource Locks prevent resource deletion in Azure Portal, not user sign-in filtering.
  - _Rationale ID_: Resource Locks mencegah penghapusan sumber daya Azure, bukan menyaring proses masuk pengguna.

- **Explanation (EN)**: Microsoft Entra Conditional Access acts as an if-then Zero Trust engine: evaluating signals (user/group, IP location, device state, app, sign-in risk) to grant, step up, or block access.
- **Explanation (ID)**: Microsoft Entra Conditional Access bekerja sebagai mesin kebijakan if-then Zero Trust yang menilai sinyal pengguna, lokasi, dan kepatuhan perangkat sebelum memberi akses.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0030 — iam_network | L1 (Remember / conceptual)

- **EN Stem**: Which set lists the three native passwordless authentication methods supported in Microsoft Entra ID?
- **ID Stem**: Kelompok mana yang memuat tiga metode autentikasi tanpa kata sandi (passwordless) bawaan yang didukung di Microsoft Entra ID?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Passwordless Authentication Options in Microsoft Entra ID | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Azure Bastion tokens, NSG rules, and Key Vault connection strings. | **ID:** Token Azure Bastion, aturan NSG, dan string koneksi Key Vault.
  - _Rationale EN_: These are Azure infrastructure components, not end-user passwordless sign-in methods.
  - _Rationale ID_: Komponen tersebut adalah layanan infrastruktur Azure, bukan metode masuk pengguna tanpa kata sandi.
- [   ] `opt_1`: **EN:** Email magic links, Base64 cookies, and shared domain admin passwords. | **ID:** Tautan ajaib email, cookie Base64, dan kata sandi admin domain bersama.
  - _Rationale EN_: Shared passwords and Base64 cookies are insecure and not Microsoft Entra passwordless options.
  - _Rationale ID_: Kata sandi bersama dan cookie Base64 tidak aman serta bukan opsi passwordless Entra.
- [KEY] `opt_2`: **EN:** Windows Hello for Business, Microsoft Authenticator, and FIDO2 security keys. | **ID:** Windows Hello for Business, Microsoft Authenticator, dan kunci keamanan FIDO2.
  - _Rationale EN_: Correct: All three replace typed passwords with cryptographic or biometric device-bound credentials.
  - _Rationale ID_: Benar: Ketiganya menggantikan kata sandi ketik dengan kredensial kriptografis atau biometrik terikat perangkat.
- [   ] `opt_3`: **EN:** SMS one-time codes, security questions, and 8-character static PINs. | **ID:** Kode sekali pakai SMS, pertanyaan keamanan, dan PIN statis 8 karakter.
  - _Rationale EN_: SMS codes and security questions are weak or legacy secondary factors, not Entra passwordless methods.
  - _Rationale ID_: Kode SMS dan pertanyaan keamanan adalah faktor lama yang lemah, bukan metode passwordless Entra.

- **Explanation (EN)**: Microsoft Entra ID supports passwordless sign-in via Windows Hello for Business (biometric/PIN TPM-backed), Microsoft Authenticator phone sign-in, and FIDO2/WebAuthn security keys.
- **Explanation (ID)**: Microsoft Entra ID mendukung autentikasi tanpa kata sandi melalui Windows Hello for Business, Microsoft Authenticator, dan kunci keamanan FIDO2.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0031 — iam_network | L2 (Apply / quantitative)

- **EN Stem**: Prior to enforcing Multi-Factor Authentication, a 5,000-user Microsoft Entra tenant averaged 40 compromised accounts per quarter from password spray. After mandating MFA, compromised accounts dropped by 92.5%. How many compromised accounts per quarter remain?
- **ID Stem**: Sebelum mewajibkan Multi-Factor Authentication, tenant Microsoft Entra beranggotakan 5.000 pengguna rata-rata mengalami 40 akun diretas per kuartal akibat password spray. Setelah MFA diwajibkan, peretasan akun turun 92,5%. Berapa akun diretas per kuartal yang tersisa?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Multi-Factor Authentication Effectiveness and Identity Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 37 compromised accounts per quarter (subtracting 3 from 40). | **ID:** 37 akun diretas per kuartal (mengurangi 3 dari 40).
  - _Rationale EN_: 37 is the number of prevented compromises (92.5% of 40), not the remaining compromises.
  - _Rationale ID_: 37 adalah jumlah peretasan yang berhasil dicegah (92,5% dari 40), bukan sisa yang terjadi.
- [   ] `opt_1`: **EN:** 8 compromised accounts per quarter (assuming an 80% reduction). | **ID:** 8 akun diretas per kuartal (mengasumsikan penurunan 80%).
  - _Rationale EN_: 8 corresponds to an 80% reduction rather than 92.5%.
  - _Rationale ID_: Angka 8 mencerminkan penurunan 80%, bukan 92,5%.
- [   ] `opt_2`: **EN:** 0.3 compromised accounts per quarter (dividing 3 by 10). | **ID:** 0,3 akun diretas per kuartal (membagi 3 dengan 10).
  - _Rationale EN_: 7.5% of 40 equals 3.0, not 0.3 (which would be 0.75%).
  - _Rationale ID_: 7,5% dari 40 sama dengan 3,0, bukan 0,3.
- [KEY] `opt_3`: **EN:** 3 compromised accounts per quarter (down from 40). | **ID:** 3 akun diretas per kuartal (turun dari 40 akun).
  - _Rationale EN_: Correct: 40 × (1 - 0.925) = 40 × 0.075 = 3 accounts per quarter.
  - _Rationale ID_: Benar: 40 × (1 - 0,925) = 40 × 0,075 = 3 akun per kuartal.

- **Explanation (EN)**: Prevented compromises = 40 × 92.5% = 37. Remaining compromises = 40 - 37 = 3 accounts per quarter.
- **Explanation (ID)**: Peretasan yang dicegah = 40 × 92,5% = 37. Sisa peretasan = 40 - 37 = 3 akun per kuartal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0032 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: An audit finds 12 IT staff hold permanent active Global Administrator roles in Microsoft Entra ID even during weekends and vacations. Which Entra capability enforces time-bound Just-in-Time elevation with justification and approval?
- **ID Stem**: Audit menemukan 12 staf TI memegang peran Global Administrator aktif secara permanen di Microsoft Entra ID termasuk saat akhir pekan dan cuti. Kapabilitas Entra mana yang menegakkan elevasi Just-in-Time berbatas waktu dengan justifikasi dan persetujuan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Entra Privileged Identity Management (PIM) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Microsoft Entra PIM with eligible Just-in-Time role assignments. | **ID:** Microsoft Entra PIM dengan penetapan peran eligible Just-in-Time.
  - _Rationale EN_: Correct: PIM provides JIT time-limited activation, MFA prompts, business justification, and optional manager approval.
  - _Rationale ID_: Benar: PIM menyediakan aktivasi JIT berbatas waktu, kewajiban MFA, alasan bisnis, dan opsi persetujuan manajer.
- [   ] `opt_1`: **EN:** Microsoft Entra Self-Service Password Reset (SSPR) for admin accounts. | **ID:** Microsoft Entra Self-Service Password Reset (SSPR) untuk akun admin.
  - _Rationale EN_: SSPR recovers forgotten passwords; it does not convert standing admin roles into JIT eligibility.
  - _Rationale ID_: SSPR memulihkan kata sandi lupa, bukan mengubah hak admin permanen menjadi JIT.
- [   ] `opt_2`: **EN:** Azure DDoS IP Protection on the admin workstation network. | **ID:** Azure DDoS IP Protection pada jaringan stasiun kerja admin.
  - _Rationale EN_: DDoS Protection filters volumetric network floods, not Entra RBAC role activation.
  - _Rationale ID_: DDoS Protection menyaring banjir jaringan, bukan mengatur aktivasi peran RBAC Entra.
- [   ] `opt_3`: **EN:** Microsoft Purview eDiscovery Standard on Global Admin mailboxes. | **ID:** Microsoft Purview eDiscovery Standard pada kotak surat Global Admin.
  - _Rationale EN_: eDiscovery searches mailbox content for legal cases rather than managing privileged roles.
  - _Rationale ID_: eDiscovery menelusuri isi kotak surat untuk kasus hukum, bukan mengelola peran admin.

- **Explanation (EN)**: Microsoft Entra PIM minimizes standing privilege exposure by making admins "eligible" and requiring time-bound activation (e.g., 2 hours) with MFA, justification, and audit history.
- **Explanation (ID)**: Microsoft Entra PIM menekan risiko hak istimewa permanen dengan menjadikan peran berstatus eligible yang hanya aktif sementara saat dibutuhkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0033 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: Microsoft Entra ID Protection detects an employee’s corporate password in a dark-web credential dump, while another employee triggers an anonymous Tor IP sign-in anomaly. How does ID Protection classify these two risk signals?
- **ID Stem**: Microsoft Entra ID Protection mendeteksi kata sandi korporat seorang karyawan muncul di kebocoran kredensial dark web, sementara karyawan lain memicu anomali masuk dari IP Tor anonim. Bagaimana ID Protection mengklasifikasikan kedua sinyal risiko ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Entra ID Protection — User Risk and Sign-In Risk | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both events require disabling Microsoft Entra Connect Password Hash Synchronization. | **ID:** Kedua peristiwa mewajibkan penonaktifan Microsoft Entra Connect Password Hash Synchronization.
  - _Rationale EN_: PHS actually enables leaked-credential detection; disabling it would remove that visibility.
  - _Rationale ID_: PHS justru membantu deteksi kredensial bocor; mematikannya akan menghilangkan visibilitas tersebut.
- [KEY] `opt_1`: **EN:** Leaked credentials trigger User Risk; Tor logins trigger Sign-in Risk. | **ID:** Kredensial bocor memicu User Risk; akses Tor memicu Sign-in Risk.
  - _Rationale EN_: Correct: User Risk reflects account compromise (remediated by password change); Sign-in Risk reflects session risk (remediated by MFA).
  - _Rationale ID_: Benar: User Risk menandakan akun terpapar (diatasi dengan ganti sandi); Sign-in Risk menandakan sesi mencurigakan (diatasi dengan MFA).
- [   ] `opt_2`: **EN:** Both events are classified exclusively as Azure Key Vault certificate expirations. | **ID:** Kedua peristiwa diklasifikasikan semata-mata sebagai kedaluwarsa sertifikat Azure Key Vault.
  - _Rationale EN_: Neither leaked user credentials nor Tor sign-ins are Key Vault certificate events.
  - _Rationale ID_: Kredensial bocor dan akses Tor bukan merupakan peristiwa sertifikat Key Vault.
- [   ] `opt_3`: **EN:** Anonymous Tor logins indicate User Risk, while leaked credentials indicate NSG misconfiguration. | **ID:** Masuk lewat Tor menunjukkan User Risk, sedangkan kredensial bocor menunjukkan salah konfigurasi NSG.
  - _Rationale EN_: Tor sign-in is a session-level Sign-in Risk, and leaked credentials are a User Risk, not an NSG issue.
  - _Rationale ID_: Masuk lewat Tor adalah Sign-in Risk tingkat sesi, dan kredensial bocor adalah User Risk, bukan masalah NSG.

- **Explanation (EN)**: Entra ID Protection separates User Risk (identity compromise signals like leaked credentials, remediated by secure password reset) from Sign-in Risk (session anomalies like Tor/impossible travel, remediated by MFA).
- **Explanation (ID)**: Entra ID Protection memisahkan User Risk (indikasi kompromi akun seperti sandi bocor) dari Sign-in Risk (anomali sesi masuk seperti IP anonim).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0034 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: External B2B vendor accounts frequently keep access to confidential Microsoft Teams channels months after consulting projects end. Which Microsoft Entra ID Governance feature automates periodic recertification and auto-removal of unconfirmed guests?
- **ID Stem**: Akun vendor B2B eksternal sering tetap memiliki akses ke kanal Microsoft Teams rahasia berbulan-bulan setelah proyek konsultasi selesai. Fitur Microsoft Entra ID Governance mana yang mengotomatiskan sertifikasi ulang berkala dan pencabutan otomatis tamu yang tidak dikonfirmasi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Entra ID Governance — Access Reviews | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Azure Bastion session idle timeouts on management VMs. | **ID:** Batas waktu diam sesi Azure Bastion pada VM manajemen.
  - _Rationale EN_: Bastion idle timeouts disconnect admin VM tabs, not Teams guest memberships.
  - _Rationale ID_: Batas waktu Bastion memutus sesi VM admin, bukan mengelola keanggotaan Teams.
- [   ] `opt_1`: **EN:** Azure DDoS Protection logging for external partner IP addresses. | **ID:** Pencatatan Azure DDoS Protection untuk alamat IP mitra eksternal.
  - _Rationale EN_: DDoS logs track volumetric traffic rather than group entitlement recertification.
  - _Rationale ID_: Log DDoS mencatat trafik jaringan, bukan sertifikasi ulang hak akses grup.
- [KEY] `opt_2`: **EN:** Microsoft Entra Access Reviews for quarterly guest recertification. | **ID:** Microsoft Entra Access Reviews untuk sertifikasi ulang tamu kuartalan.
  - _Rationale EN_: Correct: Access Reviews prompt project owners to approve or deny continuing guest access and automatically remove unapproved users.
  - _Rationale ID_: Benar: Access Reviews meminta pemilik proyek menyetujui atau mencabut akses tamu dan otomatis menghapus yang tidak dikonfirmasi.
- [   ] `opt_3`: **EN:** Microsoft Entra Smart Lockout extending failed-login wait timers. | **ID:** Microsoft Entra Smart Lockout yang memperpanjang waktu tunggu gagal masuk.
  - _Rationale EN_: Smart Lockout defends against password brute-forcing, not stale B2B guest memberships.
  - _Rationale ID_: Smart Lockout menahan serangan brute-force, bukan meninjau keanggotaan tamu B2B yang usang.

- **Explanation (EN)**: Microsoft Entra Access Reviews enforce least privilege over time by scheduling recurring reviews for groups, apps, privileged roles, and B2B guest accounts.
- **Explanation (ID)**: Microsoft Entra Access Reviews menjaga prinsip least privilege secara berkelanjutan dengan meninjau ulang keanggotaan grup, aplikasi, peran admin, dan akun tamu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0035 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: How does Microsoft Entra Smart Lockout protect legitimate employees when attackers run distributed password-spray attacks against corporate accounts?
- **ID Stem**: Bagaimana Microsoft Entra Smart Lockout melindungi karyawan yang sah ketika penyerang menjalankan serangan password-spray terdistribusi terhadap akun perusahaan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Entra Smart Lockout and SSPR | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It permanently deletes the employee’s Microsoft Entra account after three failed attempts. | **ID:** Ia menghapus akun Microsoft Entra karyawan secara permanen setelah tiga kali gagal masuk.
  - _Rationale EN_: Deleting accounts after three bad guesses would create a trivial denial-of-service vulnerability.
  - _Rationale ID_: Menghapus akun setelah tiga kesalahan justru membuka celah gangguan layanan yang mudah disalahgunakan.
- [   ] `opt_1`: **EN:** It disables MFA prompts globally for 24 hours whenever brute-force traffic is detected. | **ID:** Ia menonaktifkan perintah MFA secara global selama 24 jam saat serangan brute-force terdeteksi.
  - _Rationale EN_: Disabling MFA during an attack would hand attackers easier access.
  - _Rationale ID_: Mematikan MFA saat serangan berlangsung justru mempermudah penyerang.
- [   ] `opt_2`: **EN:** It emails the employee’s current plaintext password to their personal recovery address. | **ID:** Ia mengirimkan kata sandi teks biasa karyawan saat ini ke alamat email pemulihan pribadi.
  - _Rationale EN_: Entra ID never stores or emails plaintext passwords.
  - _Rationale ID_: Entra ID tidak pernah menyimpan maupun mengirim kata sandi dalam bentuk teks biasa.
- [KEY] `opt_3`: **EN:** Locks unfamiliar attacker IPs while keeping trusted user logins open. | **ID:** Mengunci IP penyerang asing sambil menjaga akses pengguna tepercaya.
  - _Rationale EN_: Correct: Smart Lockout tracks bad attempts separately for unfamiliar vs. familiar locations to prevent denial-of-service lockouts.
  - _Rationale ID_: Benar: Smart Lockout memisahkan penghitung gagal masuk dari lokasi asing dan lokasi tepercaya agar pengguna sah tidak terkunci.

- **Explanation (EN)**: Microsoft Entra Smart Lockout locks out bad actors from unfamiliar IP/device contexts while letting legitimate users sign in from familiar locations without disruption.
- **Explanation (ID)**: Microsoft Entra Smart Lockout memblokir penyerang dari lokasi asing tanpa mengunci pengguna sah yang masuk dari lokasi atau perangkat yang dikenal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0036 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A multi-cloud security team discovers that service principals and human admins across Azure, AWS, and GCP use less than 5% of their assigned permissions. Which Microsoft Entra solution quantifies this Permission Creep Index and right-sizes unused permissions?
- **ID Stem**: Tim keamanan multi-cloud menemukan bahwa service principal dan admin di Azure, AWS, serta GCP hanya memakai kurang dari 5% izin yang diberikan. Solusi Microsoft Entra mana yang mengukur Permission Creep Index dan memangkas izin tak terpakai tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Entra Permissions Management (CIEM) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Microsoft Entra Permissions Management (CIEM). | **ID:** Microsoft Entra Permissions Management (CIEM).
  - _Rationale EN_: Correct: Entra Permissions Management provides cross-cloud visibility, Permission Creep Index scoring, and automated remediation.
  - _Rationale ID_: Benar: Entra Permissions Management memberi visibilitas lintas-cloud, skor Permission Creep Index, dan pemangkasan izin otomatis.
- [   ] `opt_1`: **EN:** Microsoft Purview Communication Compliance. | **ID:** Microsoft Purview Communication Compliance.
  - _Rationale EN_: Communication Compliance inspects employee messaging conduct, not multi-cloud IAM entitlements.
  - _Rationale ID_: Communication Compliance memeriksa kepatuhan pesan karyawan, bukan hak akses IAM multi-cloud.
- [   ] `opt_2`: **EN:** Azure Bastion Standard SKU. | **ID:** Azure Bastion SKU Standar.
  - _Rationale EN_: Azure Bastion provides browser-based RDP/SSH access to Azure VMs.
  - _Rationale ID_: Azure Bastion menyediakan akses RDP/SSH ke VM Azure melalui peramban.
- [   ] `opt_3`: **EN:** Microsoft Defender for Office 365 Safe Attachments. | **ID:** Microsoft Defender for Office 365 Safe Attachments.
  - _Rationale EN_: Safe Attachments detonate suspicious email attachments in a sandbox.
  - _Rationale ID_: Safe Attachments memeriksa lampiran email mencurigakan di sandbox.

- **Explanation (EN)**: Microsoft Entra Permissions Management (a Cloud Infrastructure Entitlement Management / CIEM solution) discovers unused permissions across Azure, AWS, and GCP and enforces least privilege.
- **Explanation (ID)**: Microsoft Entra Permissions Management (CIEM) mendeteksi izin berlebih yang tidak terpakai di Azure, AWS, dan GCP untuk menegakkan prinsip least privilege.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0037 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A healthcare network wants visiting physicians to prove their active medical license and employment status digitally during onboarding without uploading passport scans to a central database. Which Microsoft Entra service supports this verifiable credential model?
- **ID Stem**: Sebuah jaringan rumah sakit ingin dokter tamu membuktikan status lisensi medis dan kepegawaian aktif secara digital saat orientasi tanpa mengunggah pindaian paspor ke basis data terpusat. Layanan Microsoft Entra mana yang mendukung model kredensial terverifikasi ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Entra Verified ID and Decentralized Identity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Purview Data Loss Prevention endpoint rules. | **ID:** Aturan endpoint Microsoft Purview Data Loss Prevention.
  - _Rationale EN_: Purview DLP prevents sensitive file exfiltration rather than issuing verifiable credentials.
  - _Rationale ID_: Purview DLP mencegah kebocoran file sensitif, bukan menerbitkan kredensial terverifikasi.
- [KEY] `opt_1`: **EN:** Microsoft Entra Verified ID for decentralized verifiable credentials. | **ID:** Microsoft Entra Verified ID untuk kredensial terverifikasi desentralisasi.
  - _Rationale EN_: Correct: Verified ID enables privacy-preserving credential verification based on open DID/VC standards.
  - _Rationale ID_: Benar: Verified ID memungkinkan verifikasi kredensial yang menjaga privasi berdasarkan standar terbuka.
- [   ] `opt_2`: **EN:** Azure Firewall Premium IDPS signature rules. | **ID:** Aturan tanda tangan IDPS Azure Firewall Premium.
  - _Rationale EN_: Firewall IDPS inspects network packets, not decentralized identity credentials.
  - _Rationale ID_: IDPS Firewall memeriksa paket jaringan, bukan kredensial identitas terdesentralisasi.
- [   ] `opt_3`: **EN:** Microsoft Sentinel SOAR Logic App playbooks. | **ID:** Playbook Logic App SOAR Microsoft Sentinel.
  - _Rationale EN_: Sentinel playbooks automate security incident response, not physician onboarding credentials.
  - _Rationale ID_: Playbook Sentinel mengotomatiskan respons insiden keamanan, bukan verifikasi lisensi dokter.

- **Explanation (EN)**: Microsoft Entra Verified ID allows issuers, holders, and verifiers to exchange cryptographically signed verifiable credentials without duplicating sensitive identity documents.
- **Explanation (ID)**: Microsoft Entra Verified ID memungkinkan penerbit, pemegang, dan pemverifikasi bertukar kredensial bertanda tangan kriptografis tanpa menumpuk salinan dokumen sensitif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0038 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: Under NIST SP 800-207, why does an employee sitting inside corporate headquarters on wired Ethernet still undergo the same identity and device-health verification as a remote user?
- **ID Stem**: Berdasarkan NIST SP 800-207, mengapa karyawan yang berada di kantor pusat melalui Ethernet kabel tetap menjalani verifikasi identitas dan kesehatan perangkat yang sama seperti pengguna jarak jauh?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Tenets of Zero Trust — No Implicit Location Trust | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Entra ID automatically blocks all internal office IP addresses unless MFA fails. | **ID:** Microsoft Entra ID otomatis memblokir seluruh alamat IP kantor internal kecuali MFA gagal.
  - _Rationale EN_: Entra ID enforces Conditional Access policies consistently rather than blocking office IPs by default.
  - _Rationale ID_: Entra ID menerapkan Conditional Access secara konsisten, bukan memblokir IP kantor secara bawaan.
- [   ] `opt_1`: **EN:** Remote users have higher security privileges than headquarters employees. | **ID:** Pengguna jarak jauh memiliki hak akses keamanan lebih tinggi daripada karyawan kantor pusat.
  - _Rationale EN_: Privileges depend on role and least-privilege policy, not remote vs. office status.
  - _Rationale ID_: Hak akses bergantung pada peran dan least privilege, bukan status kerja jarak jauh.
- [KEY] `opt_2`: **EN:** Zero Trust grants no implicit trust based on physical or network location. | **ID:** Zero Trust tidak memberikan kepercayaan implisit berdasarkan lokasi fisik atau jaringan.
  - _Rationale EN_: Correct: Physical office presence does not guarantee a device is uncompromised or a user session is legitimate.
  - _Rationale ID_: Benar: Kehadiran di jaringan kantor tidak menjamin perangkat bersih atau sesi pengguna sah.
- [   ] `opt_3`: **EN:** Corporate wired Ethernet switches cannot support TLS encryption protocols. | **ID:** Sakelar Ethernet kabel korporat tidak mendukung protokol enkripsi TLS.
  - _Rationale EN_: Ethernet switches transparently carry TLS; the reason is Zero Trust policy, not switch capability.
  - _Rationale ID_: Sakelar Ethernet mendukung lalu lintas TLS; alasannya adalah prinsip kebijakan Zero Trust.

- **Explanation (EN)**: NIST SP 800-207 Tenet 4 & 5 establish that physical or network location does not imply trust; every access request must be authenticated, authorized, and posture-checked.
- **Explanation (ID)**: NIST SP 800-207 menegaskan bahwa lokasi fisik atau jaringan tidak menciptakan kepercayaan; setiap permintaan akses harus diautentikasi dan diperiksa.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0039 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: In Microsoft Sentinel, which component provides Security Orchestration, Automation, and Response (SOAR) by running automated containment workflows such as disabling a compromised user account?
- **ID Stem**: Di Microsoft Sentinel, komponen mana yang menyediakan Security Orchestration, Automation, and Response (SOAR) dengan menjalankan alur kerja penanggulangan otomatis seperti menonaktifkan akun pengguna yang diretas?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Sentinel — SIEM and SOAR Playbooks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Sentinel Workbooks used solely for executive PDF chart exports. | **ID:** Workbook Microsoft Sentinel yang hanya dipakai untuk ekspor grafik PDF eksekutif.
  - _Rationale EN_: Workbooks provide interactive dashboards and visualization, not automated account containment.
  - _Rationale ID_: Workbook berfungsi untuk visualisasi dasbor interaktif, bukan penanggulangan akun otomatis.
- [   ] `opt_1`: **EN:** Microsoft Purview Retention Policies applied to archived email mailboxes. | **ID:** Kebijakan Retensi Microsoft Purview yang diterapkan pada kotak surat arsip.
  - _Rationale EN_: Purview retention manages mailbox data lifecycle, not Sentinel SOAR automation.
  - _Rationale ID_: Retensi Purview mengelola siklus hidup data kotak surat, bukan otomasi SOAR Sentinel.
- [   ] `opt_2`: **EN:** Azure Bastion diagnostic logs stored inside a storage account. | **ID:** Log diagnostik Azure Bastion yang disimpan di dalam akun penyimpanan.
  - _Rationale EN_: Diagnostic logs are passive telemetry inputs, not automated response workflows.
  - _Rationale ID_: Log diagnostik hanyalah telemetri pasif, bukan alur kerja respons otomatis.
- [KEY] `opt_3`: **EN:** Microsoft Sentinel Playbooks built on Azure Logic Apps. | **ID:** Playbook Microsoft Sentinel yang dibangun di atas Azure Logic Apps.
  - _Rationale EN_: Correct: Playbooks execute automated SOAR response actions when triggered by analytics rules or incidents.
  - _Rationale ID_: Benar: Playbook menjalankan tindakan respons SOAR otomatis saat dipicu oleh aturan analitik atau insiden.

- **Explanation (EN)**: Microsoft Sentinel combines cloud-native SIEM (Data Connectors, Analytics Rules, Hunting, Workbooks) with SOAR (Playbooks powered by Azure Logic Apps) to automate triage and containment.
- **Explanation (ID)**: Microsoft Sentinel memadukan SIEM (konektor data, aturan analitik, workbook) dengan SOAR (playbook berbasis Azure Logic Apps) untuk mengotomatiskan respons insiden.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0040 — secops_testing | L2 (Apply / quantitative)

- **EN Stem**: Before deploying Microsoft Sentinel SOAR playbooks, manual triage of phishing alerts averaged 45 minutes per incident. After automation, 80% of alerts resolve in 3 minutes via playbook, while the remaining 20% still require 35 minutes of analyst investigation. What is the new weighted average MTTR?
- **ID Stem**: Sebelum menerapkan playbook SOAR Microsoft Sentinel, triase manual peringatan phishing rata-rata memakan waktu 45 menit per insiden. Setelah otomasi, 80% peringatan selesai dalam 3 menit lewat playbook, sedangkan 20% sisanya tetap membutuhkan 35 menit investigasi analis. Berapa rata-rata tertimbang MTTR yang baru?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Sentinel — Security Orchestration and Automation Efficiency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 9.4 minutes per incident (2.4 min automated plus 7.0 min manual). | **ID:** 9,4 menit per insiden (2,4 menit otomatis plus 7,0 menit manual).
  - _Rationale EN_: Correct: (0.80 × 3) + (0.20 × 35) = 2.4 + 7.0 = 9.4 minutes.
  - _Rationale ID_: Benar: (0,80 × 3) + (0,20 × 35) = 2,4 + 7,0 = 9,4 menit.
- [   ] `opt_1`: **EN:** 19.0 minutes per incident by taking the simple average of 3 and 35 minutes. | **ID:** 19,0 menit per insiden dengan mengambil rata-rata sederhana dari 3 dan 35 menit.
  - _Rationale EN_: A simple average assumes a 50/50 split rather than the 80/20 automated-to-manual ratio.
  - _Rationale ID_: Rata-rata sederhana mengasumsikan proporsi 50/50, bukan 80/20.
- [   ] `opt_2`: **EN:** 12.4 minutes per incident by using the old 45-minute baseline for the manual 20%. | **ID:** 12,4 menit per insiden dengan memakai baseline lama 45 menit untuk porsi manual 20%.
  - _Rationale EN_: 0.80 × 3 + 0.20 × 45 = 11.4, and the scenario specifies 35 minutes for the manual share.
  - _Rationale ID_: Skenario menetapkan 35 menit untuk porsi manual 20%, bukan 45 menit.
- [   ] `opt_3`: **EN:** 3.0 minutes per incident because automated playbooks eliminate all analyst time. | **ID:** 3,0 menit per insiden karena playbook otomatis menghapus seluruh waktu analis.
  - _Rationale EN_: 20% of complex alerts still take 35 minutes of human investigation.
  - _Rationale ID_: 20% peringatan kompleks masih memerlukan 35 menit investigasi manusia.

- **Explanation (EN)**: Weighted MTTR = (0.80 × 3 min) + (0.20 × 35 min) = 2.4 + 7.0 = 9.4 minutes, a 79.1% reduction from the 45-minute manual baseline.
- **Explanation (ID)**: MTTR tertimbang = (0,80 × 3 menit) + (0,20 × 35 menit) = 2,4 + 7,0 = 9,4 menit, turun 79,1% dari baseline 45 menit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0041 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: An attacker sends a malicious email attachment, executes PowerShell on a laptop, pivots to on-premises Active Directory, and accesses SharePoint. Which Microsoft suite automatically correlates all four stages into one unified incident?
- **ID Stem**: Seorang penyerang mengirim lampiran email berbahaya, menjalankan PowerShell di laptop, melompat ke Active Directory lokal, lalu mengakses SharePoint. Rangkaian solusi Microsoft mana yang otomatis mengorelasikan keempat tahap tersebut menjadi satu insiden terpadu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Defender XDR Overview | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Entra Self-Service Password Reset (SSPR) audit reports. | **ID:** Laporan audit Microsoft Entra Self-Service Password Reset (SSPR).
  - _Rationale EN_: SSPR logs record password resets, not PowerShell execution or email attachments.
  - _Rationale ID_: Log SSPR hanya mencatat reset kata sandi, bukan eksekusi PowerShell atau lampiran email.
- [KEY] `opt_1`: **EN:** Microsoft Defender XDR uniting Office 365, Endpoint, Identity, and Cloud Apps telemetry. | **ID:** Microsoft Defender XDR yang menyatukan telemetri Office 365, Endpoint, Identity, dan Cloud Apps.
  - _Rationale EN_: Correct: Defender XDR stitches cross-domain alerts across email, devices, identity, and SaaS into a single attack story.
  - _Rationale ID_: Benar: Defender XDR menggabungkan peringatan lintas domain email, perangkat, identitas, dan SaaS menjadi satu alur insiden.
- [   ] `opt_2`: **EN:** Microsoft Purview Data Lifecycle retention tags applied to SharePoint. | **ID:** Tag retensi Microsoft Purview Data Lifecycle yang diterapkan di SharePoint.
  - _Rationale EN_: Purview retention tags manage document archival, not cross-domain threat correlation.
  - _Rationale ID_: Tag retensi Purview mengatur pengarsipan dokumen, bukan korelasi ancaman lintas domain.
- [   ] `opt_3`: **EN:** Azure Resource Locks configured on the corporate virtual network. | **ID:** Azure Resource Locks yang dikonfigurasi pada jaringan virtual korporat.
  - _Rationale EN_: Resource Locks block infrastructure deletion, not multi-stage cyberattack correlation.
  - _Rationale ID_: Resource Locks mencegah penghapusan sumber daya, bukan mengorelasikan serangan siber.

- **Explanation (EN)**: Microsoft Defender XDR delivers unified cross-domain prevention, detection, and automated remediation across emails/collaboration, endpoints, identities, and cloud apps.
- **Explanation (ID)**: Microsoft Defender XDR menyatukan deteksi dan respons otomatis lintas domain email, endpoint, identitas, dan aplikasi cloud dalam satu portal insiden.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0042 — secops_testing | L1 (Remember / conceptual)

- **EN Stem**: Which Microsoft Defender for Office 365 feature checks URLs at the exact moment a user clicks them inside an email or Teams message to block links weaponized after delivery?
- **ID Stem**: Fitur Microsoft Defender for Office 365 mana yang memeriksa URL tepat pada saat pengguna mengekliknya di dalam email atau pesan Teams untuk memblokir tautan yang dipersenjatai setelah terkirim?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Defender for Office 365 — Safe Links and Safe Attachments | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Entra Privileged Identity Management. | **ID:** Microsoft Entra Privileged Identity Management.
  - _Rationale EN_: PIM manages Just-in-Time admin role activation.
  - _Rationale ID_: PIM mengelola aktivasi peran admin Just-in-Time.
- [   ] `opt_1`: **EN:** Azure Key Vault certificate auto-rotation. | **ID:** Rotasi otomatis sertifikat Azure Key Vault.
  - _Rationale EN_: Key Vault manages cryptographic certificates and secrets.
  - _Rationale ID_: Key Vault mengelola sertifikat kriptografi dan rahasia aplikasi.
- [KEY] `opt_2`: **EN:** Safe Links time-of-click URL scanning. | **ID:** Pemindaian URL saat klik melalui Safe Links.
  - _Rationale EN_: Correct: Safe Links rewrites and re-evaluates URLs at click time even if the destination turned malicious post-delivery.
  - _Rationale ID_: Benar: Safe Links memeriksa ulang URL tepat saat diklik meskipun situs tujuan baru menjadi berbahaya setelah email tiba.
- [   ] `opt_3`: **EN:** Azure Bastion TLS session proxying. | **ID:** Proksi sesi TLS Azure Bastion.
  - _Rationale EN_: Azure Bastion secures admin VM access, not email/Teams URL clicks.
  - _Rationale ID_: Azure Bastion mengamankan akses admin VM, bukan tautan email atau Teams.

- **Explanation (EN)**: Defender for Office 365 combines Safe Links (time-of-click URL protection across Office, email, and Teams) with Safe Attachments (sandbox detonation for unknown files).
- **Explanation (ID)**: Defender for Office 365 memadukan Safe Links (pemeriksaan URL saat diklik) dan Safe Attachments (detonasi lampiran di sandbox).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0043 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: A security team wants to block Office applications from spawning child PowerShell processes while also enabling automated endpoint isolation if ransomware behavior is detected. Which Defender for Endpoint capabilities deliver these two controls?
- **ID Stem**: Tim keamanan ingin memblokir aplikasi Office agar tidak menjalankan proses PowerShell turunan sekaligus mengaktifkan isolasi endpoint otomatis jika perilaku ransomware terdeteksi. Kapabilitas Defender for Endpoint mana yang menyediakan kedua kontrol ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Defender for Endpoint Capabilities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Microsoft Purview eDiscovery paired with Azure DDoS Network Protection. | **ID:** Microsoft Purview eDiscovery yang dipadukan dengan Azure DDoS Network Protection.
  - _Rationale EN_: eDiscovery and DDoS Protection do not block Office child processes or isolate laptops.
  - _Rationale ID_: eDiscovery dan DDoS Protection tidak memblokir proses Office maupun mengisolasi laptop.
- [   ] `opt_1`: **EN:** Microsoft Entra Connect Pass-through Authentication paired with NSG flow logs. | **ID:** Microsoft Entra Connect Pass-through Authentication yang dipadukan dengan log aliran NSG.
  - _Rationale EN_: PTA and NSG flow logs do not perform endpoint behavior blocking or host isolation.
  - _Rationale ID_: PTA dan log NSG tidak memblokir perilaku proses di endpoint maupun mengisolasi perangkat.
- [   ] `opt_2`: **EN:** Service Trust Portal compliance reports paired with Azure Resource Locks. | **ID:** Laporan kepatuhan Service Trust Portal yang dipadukan dengan Azure Resource Locks.
  - _Rationale EN_: Neither Service Trust reports nor Resource Locks provide endpoint threat prevention or EDR.
  - _Rationale ID_: Laporan Service Trust dan Resource Locks tidak menyediakan proteksi endpoint atau EDR.
- [KEY] `opt_3`: **EN:** Attack Surface Reduction (ASR) rules paired with automated EDR. | **ID:** Aturan Attack Surface Reduction (ASR) dipadukan dengan EDR otomatis.
  - _Rationale EN_: Correct: ASR rules block risky behaviors like Office-to-PowerShell spawning, while EDR/AIR isolates compromised hosts.
  - _Rationale ID_: Benar: Aturan ASR memblokir perilaku berisiko seperti Office memicu PowerShell, sedangkan EDR mengisolasi host terinfeksi.

- **Explanation (EN)**: Microsoft Defender for Endpoint layers preventive Attack Surface Reduction (ASR) rules with behavioral EDR and Automated Investigation & Remediation (AIR) to contain endpoint threats rapidly.
- **Explanation (ID)**: Microsoft Defender for Endpoint memadukan aturan preventif Attack Surface Reduction (ASR) dengan EDR dan isolasi otomatis untuk menahan ancaman di perangkat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0044 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: A hybrid enterprise still relies on on-premises Active Directory Domain Controllers and wants to detect Pass-the-Hash, Kerberoasting, and Golden Ticket attacks in real time. Which Microsoft Defender component monitors Domain Controller signals?
- **ID Stem**: Sebuah perusahaan hibrida masih mengandalkan Domain Controller Active Directory lokal dan ingin mendeteksi serangan Pass-the-Hash, Kerberoasting, serta Golden Ticket secara waktu nyata. Komponen Microsoft Defender mana yang memantau sinyal Domain Controller?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Defender for Identity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Microsoft Defender for Identity sensors installed on Domain Controllers. | **ID:** Sensor Microsoft Defender for Identity yang dipasang pada Domain Controller.
  - _Rationale EN_: Correct: Defender for Identity analyzes AD authentication traffic and events to catch lateral movement and credential abuse.
  - _Rationale ID_: Benar: Defender for Identity menganalisis lalu lintas dan peristiwa AD untuk menangkap pergerakan lateral serta pencurian tiket.
- [   ] `opt_1`: **EN:** Microsoft Defender for Office 365 Safe Attachments. | **ID:** Microsoft Defender for Office 365 Safe Attachments.
  - _Rationale EN_: Safe Attachments scans email and SharePoint files, not on-prem AD Kerberos tickets.
  - _Rationale ID_: Safe Attachments memindai file email dan SharePoint, bukan tiket Kerberos AD lokal.
- [   ] `opt_2`: **EN:** Azure Web Application Firewall (WAF) on Application Gateway. | **ID:** Azure Web Application Firewall (WAF) pada Application Gateway.
  - _Rationale EN_: WAF inspects public HTTP/HTTPS web traffic, not internal AD domain controllers.
  - _Rationale ID_: WAF memeriksa lalu lintas web HTTP/HTTPS, bukan Domain Controller AD internal.
- [   ] `opt_3`: **EN:** Microsoft Purview Sensitivity Labels for Word documents. | **ID:** Label Sensitivitas Microsoft Purview untuk dokumen Word.
  - _Rationale EN_: Sensitivity labels classify and encrypt files rather than detecting Kerberoasting.
  - _Rationale ID_: Label sensitivitas mengklasifikasikan file, bukan mendeteksi serangan Kerberoasting.

- **Explanation (EN)**: Microsoft Defender for Identity protects hybrid environments by monitoring on-premises Active Directory Domain Controllers and AD FS for reconnaissance, compromised credentials, and lateral movement.
- **Explanation (ID)**: Microsoft Defender for Identity melindungi lingkungan hibrida dengan memantau Domain Controller AD lokal dari pengintaian, penyalahgunaan kredensial, dan pergerakan lateral.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0045 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: An IT security team wants to analyze firewall proxy logs to uncover unsanctioned file-sharing apps used by staff and block file downloads from unmanaged browsers inside sanctioned SaaS apps. Which Microsoft solution provides this CASB capability?
- **ID Stem**: Tim keamanan TI ingin menganalisis log proxy firewall untuk menemukan aplikasi berbagi file tidak resmi yang dipakai staf sekaligus memblokir unduhan file dari peramban tak terkelola di aplikasi SaaS resmi. Solusi Microsoft mana yang menyediakan kapabilitas CASB ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Defender for Cloud Apps (CASB) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Azure Key Vault secret versioning. | **ID:** Pembuatan versi rahasia Azure Key Vault.
  - _Rationale EN_: Key Vault versions cryptographic secrets rather than governing SaaS file downloads.
  - _Rationale ID_: Key Vault mengelola versi rahasia kriptografi, bukan mengendalikan unduhan SaaS.
- [KEY] `opt_1`: **EN:** Microsoft Defender for Cloud Apps with Shadow IT discovery and session policies. | **ID:** Microsoft Defender for Cloud Apps dengan penemuan Shadow IT dan kebijakan sesi.
  - _Rationale EN_: Correct: Defender for Cloud Apps acts as a Cloud Access Security Broker (CASB) for SaaS discovery and session control.
  - _Rationale ID_: Benar: Defender for Cloud Apps bertindak sebagai CASB untuk mendeteksi SaaS tidak resmi dan mengendalikan sesi unduhan.
- [   ] `opt_2`: **EN:** Azure Bastion paired with Network Security Groups. | **ID:** Azure Bastion yang dipadukan dengan Network Security Groups.
  - _Rationale EN_: Bastion and NSGs manage Azure VM access and subnet traffic, not SaaS Shadow IT.
  - _Rationale ID_: Bastion dan NSG mengatur akses VM Azure, bukan aplikasi SaaS Shadow IT.
- [   ] `opt_3`: **EN:** Microsoft Entra Self-Service Password Reset (SSPR). | **ID:** Microsoft Entra Self-Service Password Reset (SSPR).
  - _Rationale EN_: SSPR resets forgotten passwords and lacks CASB log analytics or session proxies.
  - _Rationale ID_: SSPR untuk reset kata sandi mandiri dan tidak memiliki analitik log CASB.

- **Explanation (EN)**: Microsoft Defender for Cloud Apps is Microsoft’s CASB, discovering Shadow IT across 31,000+ cloud apps, assessing app risk scores, and enforcing real-time Conditional Access App Control session policies.
- **Explanation (ID)**: Microsoft Defender for Cloud Apps adalah CASB Microsoft yang menemukan Shadow IT, menilai skor risiko aplikasi cloud, dan menegakkan kebijakan sesi waktu nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0046 — secops_testing | L2 (Apply / quantitative)

- **EN Stem**: A SOC connects 40 GB/day of third-party firewall logs and 15 GB/day of free Microsoft 365 Audit logs into Microsoft Sentinel. Over a 30-day month, how many gigabytes of billable third-party log data are ingested?
- **ID Stem**: Sebuah SOC menghubungkan 40 GB/hari log firewall pihak ketiga dan 15 GB/hari log Audit Microsoft 365 gratis ke Microsoft Sentinel. Selama bulan 30 hari, berapa gigabita data log pihak ketiga berbayar yang masuk?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Sentinel — Data Connectors and Free Ingestion Sources | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 450 GB per month (counting only the 15 GB/day Microsoft 365 Audit stream). | **ID:** 450 GB per bulan (hanya menghitung aliran Audit Microsoft 365 15 GB/hari).
  - _Rationale EN_: 450 GB measures the free M365 stream rather than the billable firewall logs.
  - _Rationale ID_: 450 GB adalah volume aliran M365 gratis, bukan log firewall berbayar.
- [   ] `opt_1`: **EN:** 750 GB per month (subtracting 15 GB/day from 40 GB/day before multiplying by 30). | **ID:** 750 GB per bulan (mengurangi 15 GB/hari dari 40 GB/hari sebelum dikalikan 30).
  - _Rationale EN_: Free M365 ingestion does not deduct credits from billable third-party firewall GBs.
  - _Rationale ID_: Log M365 gratis tidak mengurangi volume tagihan log firewall pihak ketiga.
- [KEY] `opt_2`: **EN:** 1,200 GB per month (40 GB/day × 30 days, excluding free M365 logs). | **ID:** 1.200 GB per bulan (40 GB/hari × 30 hari, di luar log M365 gratis).
  - _Rationale EN_: Correct: Only the 40 GB/day third-party firewall stream is billable: 40 × 30 = 1,200 GB.
  - _Rationale ID_: Benar: Hanya aliran firewall pihak ketiga 40 GB/hari yang berbayar: 40 × 30 = 1.200 GB.
- [   ] `opt_3`: **EN:** 1,650 GB per month (combining both the 40 GB and 15 GB streams over 30 days). | **ID:** 1.650 GB per bulan (menggabungkan aliran 40 GB dan 15 GB selama 30 hari).
  - _Rationale EN_: 1,650 GB erroneously bills the 15 GB/day free Microsoft 365 Audit connector.
  - _Rationale ID_: 1.650 GB keliru menghitung konektor Audit M365 gratis sebesar 15 GB/hari sebagai berbayar.

- **Explanation (EN)**: Microsoft Sentinel includes free ingestion for M365 Audit logs, Azure Activity, and Defender XDR alerts. Billable ingestion = 40 GB/day × 30 days = 1,200 GB/month.
- **Explanation (ID)**: Microsoft Sentinel menggratiskan asupan log Audit M365 dan Aktivitas Azure. Volume berbayar = 40 GB/hari × 30 hari = 1.200 GB/bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0047 — secops_testing | L2 (Analyze / conceptual)

- **EN Stem**: When a SOC analyst writes custom Kusto Query Language (KQL) queries to proactively search raw logs for stealthy attacker techniques that have not yet triggered any automated alerts, which Microsoft Sentinel feature are they using?
- **ID Stem**: Ketika analis SOC menulis kueri Kusto Query Language (KQL) khusus untuk secara proaktif menelusuri log mentah guna mencari teknik penyerang tersembunyi yang belum memicu peringatan otomatis, fitur Microsoft Sentinel mana yang mereka gunakan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Sentinel — Proactive Threat Hunting with KQL | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Azure Resource Locks on Log Analytics workspaces. | **ID:** Azure Resource Locks pada ruang kerja Log Analytics.
  - _Rationale EN_: Resource Locks protect workspaces from deletion rather than running KQL threat hunts.
  - _Rationale ID_: Resource Locks melindungi ruang kerja dari penghapusan, bukan menjalankan perburuan ancaman KQL.
- [   ] `opt_1`: **EN:** Microsoft Purview Sensitivity Label auto-labeling. | **ID:** Pelabelan otomatis Label Sensitivitas Microsoft Purview.
  - _Rationale EN_: Auto-labeling classifies documents and emails, not SOC KQL hunting.
  - _Rationale ID_: Pelabelan otomatis mengklasifikasikan dokumen dan email, bukan perburuan log SOC.
- [   ] `opt_2`: **EN:** Microsoft Entra Smart Lockout threshold tuning. | **ID:** Penyetelan ambang Microsoft Entra Smart Lockout.
  - _Rationale EN_: Smart Lockout adjusts failed-login lockouts rather than querying Sentinel logs.
  - _Rationale ID_: Smart Lockout mengatur batas kunci gagal masuk, bukan menelusuri log Sentinel.
- [KEY] `opt_3`: **EN:** Microsoft Sentinel Threat Hunting queries and notebooks. | **ID:** Kueri Threat Hunting dan notebook pada Microsoft Sentinel.
  - _Rationale EN_: Correct: Threat Hunting empowers analysts to proactively hypothesize and query logs for undetected threats.
  - _Rationale ID_: Benar: Threat Hunting memungkinkan analis berhipotesis secara proaktif dan menelusuri log untuk ancaman yang belum terdeteksi.

- **Explanation (EN)**: Microsoft Sentinel Threat Hunting provides built-in and custom KQL queries, bookmarks, and livestreaming so analysts can proactively hunt for attacker TTPs before incidents fire.
- **Explanation (ID)**: Microsoft Sentinel Threat Hunting menyediakan kueri KQL bawaan maupun kustom serta bookmark bagi analis untuk memburu teknik penyerang secara proaktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0048 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: In a NIST CSF 2.0 alignment review, how do Microsoft Sentinel’s continuous log anomaly detection and automated SOAR containment playbooks map to the framework’s core functions?
- **ID Stem**: Dalam tinjauan penyelarasan NIST CSF 2.0, bagaimana deteksi anomali log berkelanjutan Microsoft Sentinel dan playbook penanggulangan SOAR otomatis dipetakan ke fungsi inti kerangka kerja tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE) and Respond (RS) Core Functions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Anomaly detection maps to Detect (DE); containment maps to Respond (RS). | **ID:** Deteksi anomali ke Detect (DE); penanggulangan ke Respond (RS).
  - _Rationale EN_: Correct: Detect (DE) covers timely discovery of cybersecurity events; Respond (RS) covers taking action on detected incidents.
  - _Rationale ID_: Benar: Detect (DE) mencakup penemuan dini peristiwa siber, sedangkan Respond (RS) mencakup tindakan penanggulangan insiden.
- [   ] `opt_1`: **EN:** Both continuous detection and automated containment map solely to Govern (GV). | **ID:** Baik deteksi berkelanjutan maupun penanggulangan otomatis hanya dipetakan ke Govern (GV).
  - _Rationale EN_: Govern sets policy and oversight; operational monitoring and containment belong to Detect and Respond.
  - _Rationale ID_: Govern mengatur kebijakan dan pengawasan; pemantauan dan penanggulangan operasional masuk ke Detect dan Respond.
- [   ] `opt_2`: **EN:** Anomaly detection maps to Recover (RC), while SOAR containment maps to Identify (ID). | **ID:** Deteksi anomali dipetakan ke Recover (RC), sedangkan penanggulangan SOAR ke Identify (ID).
  - _Rationale EN_: Recover restores assets post-incident and Identify inventories assets/risks.
  - _Rationale ID_: Recover memulihkan aset pascainsiden dan Identify menginventarisasi aset serta risiko.
- [   ] `opt_3`: **EN:** Neither SIEM detection nor SOAR playbooks align with any NIST CSF 2.0 category. | **ID:** Baik deteksi SIEM maupun playbook SOAR tidak selaras dengan kategori NIST CSF 2.0 mana pun.
  - _Rationale EN_: SIEM and SOAR directly operationalize DE.CM/DE.AE and RS.MI within NIST CSF 2.0.
  - _Rationale ID_: SIEM dan SOAR secara langsung mewujudkan fungsi DE dan RS dalam NIST CSF 2.0.

- **Explanation (EN)**: NIST CSF 2.0 organizes SecOps into Detect (DE.CM Continuous Monitoring, DE.AE Adverse Event Analysis) and Respond (RS.MA Incident Management, RS.MI Mitigation).
- **Explanation (ID)**: NIST CSF 2.0 memetakan operasi keamanan ke Detect (pemantauan dan analisis kejadian) serta Respond (manajemen insiden dan mitigasi).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0049 — secops_testing | L4 (Evaluate / short_case)

- **EN Stem**: At 02:15 AM, ransomware operators compromise a finance workstation and begin lateral SMB reconnaissance toward a domain controller. How does Microsoft Defender XDR automatic attack disruption limit damage before a human analyst intervenes?
- **ID Stem**: Pada pukul 02.15 dini hari, pelaku ransomware meretas stasiun kerja keuangan dan mulai melakukan pengintaian SMB lateral menuju pengendali domain. Bagaimana disrupsi serangan otomatis Microsoft Defender XDR membatasi kerusakan sebelum analis manusia turun tangan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Microsoft Defender XDR — Automatic Attack Disruption | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It removes all sensitivity labels from finance spreadsheets to speed up recovery. | **ID:** Ia menghapus seluruh label sensitivitas dari spreadsheet keuangan untuk mempercepat pemulihan.
  - _Rationale EN_: Stripping sensitivity labels weakens data protection and does not stop lateral movement.
  - _Rationale ID_: Menghapus label sensitivitas justru melemahkan perlindungan data dan tidak menahan serangan.
- [KEY] `opt_1`: **EN:** It isolates the infected host and disables the hijacked account automatically. | **ID:** Ia mengisolasi host terinfeksi dan menonaktifkan akun dibajak otomatis.
  - _Rationale EN_: Correct: Defender XDR uses high-confidence cross-signal correlation to contain hosts and accounts automatically.
  - _Rationale ID_: Benar: Defender XDR memakai korelasi lintas sinyal berkeyakinan tinggi untuk mengisolasi host dan menonaktifkan akun secara otomatis.
- [   ] `opt_2`: **EN:** It schedules a quarterly Compliance Manager reminder for the next board meeting. | **ID:** Ia menjadwalkan pengingat Compliance Manager kuartalan untuk rapat dewan berikutnya.
  - _Rationale EN_: Compliance reminders do not stop active 2:15 AM ransomware lateral movement.
  - _Rationale ID_: Pengingat kepatuhan tidak menghentikan pergerakan lateral ransomware yang sedang berlangsung.
- [   ] `opt_3`: **EN:** It asks the attacker to complete a Self-Service Password Reset security question. | **ID:** Ia meminta penyerang menjawab pertanyaan keamanan Self-Service Password Reset.
  - _Rationale EN_: SSPR is not an active ransomware containment mechanism.
  - _Rationale ID_: SSPR bukan mekanisme penanggulangan serangan ransomware aktif.

- **Explanation (EN)**: Automatic attack disruption in Microsoft Defender XDR automatically contains in-progress attacks (such as human-operated ransomware) by isolating endpoints and disabling compromised Entra/AD accounts.
- **Explanation (ID)**: Disrupsi serangan otomatis di Microsoft Defender XDR langsung menahan serangan yang sedang berjalan dengan mengisolasi endpoint dan menonaktifkan akun terkompromi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-SC-900-0050 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Which operational practice directly reflects the Zero Trust "Assume Breach" principle inside a cloud security operations program?
- **ID Stem**: Praktik operasional mana yang secara langsung mencerminkan prinsip Zero Trust "Assume Breach" (Asumsikan Peretasan) di dalam program operasi keamanan cloud?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Assume Breach Operations — Segmentation, Encryption, and Telemetry | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Granting every developer subscription Owner rights so incident fixes never wait for approvals. | **ID:** Memberikan hak Owner langganan ke semua pengembang agar perbaikan insiden tidak menunggu persetujuan.
  - _Rationale EN_: Blanket Owner privileges maximize blast radius when any developer account is compromised.
  - _Rationale ID_: Hak Owner menyeluruh justru memperbesar radius ledakan jika satu akun pengembang diretas.
- [   ] `opt_1`: **EN:** Turning off endpoint EDR agents on production servers to avoid false-positive alerts. | **ID:** Mematikan agen EDR endpoint pada server produksi guna menghindari peringatan positif palsu.
  - _Rationale EN_: Disabling EDR blinds the SOC to active post-breach execution.
  - _Rationale ID_: Mematikan EDR membutakan SOC terhadap eksekusi berbahaya pasca-penyusupan.
- [KEY] `opt_2`: **EN:** Segmenting workloads, encrypting traffic, and analyzing telemetry continuously. | **ID:** Segmentasi beban kerja, enkripsi trafik, dan analisis telemetri terus-menerus.
  - _Rationale EN_: Correct: Assuming breach means designing for containment (segmentation), confidentiality (encryption), and rapid detection (telemetry).
  - _Rationale ID_: Benar: Mengasumsikan peretasan berarti membatasi dampak lewat segmentasi, menjaga enkripsi internal, serta mempercepat deteksi lewat telemetri.
- [   ] `opt_3`: **EN:** Disabling internal logging because the perimeter firewall blocks all external attackers. | **ID:** Mematikan pencatatan log internal karena firewall perimeter memblokir semua penyerang luar.
  - _Rationale EN_: Assuming the perimeter can never be breached is the exact opposite of Assume Breach.
  - _Rationale ID_: Menganggap perimeter tidak dapat ditembus justru bertentangan langsung dengan prinsip Assume Breach.

- **Explanation (EN)**: Under Zero Trust "Assume Breach", teams minimize blast radius by segmenting access by user/device/app, verifying end-to-end encryption, and leveraging SIEM/XDR analytics to detect and disrupt threats fast.
- **Explanation (ID)**: Prinsip "Assume Breach" pada Zero Trust menuntut pembatasan dampak lewat segmentasi, enkripsi menyeluruh, serta analitik SIEM/XDR untuk deteksi dan disrupsi cepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

