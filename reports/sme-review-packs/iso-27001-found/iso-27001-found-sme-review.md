# SME Offline Review Sheet — ISO-27001-FOUND (v1.7.0)

- **Generated**: `2026-12-31T00:42:39.530Z`
- **Package Version**: `v1.7.0`
- **Package SHA-256**: `fff5dfb036f13b59e2304322fc4f7f4507959a115f947531e412e61b7abfcaff`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## ISO-27001-FOUND-0001 — governance_risk | L1 (Remember / conceptual)

- **EN Stem**: A regional media agency finds that an unauthorized user quietly altered next week’s television ad budget spreadsheet while the file remained accessible and uncopied outside the firm. Which core information security property was directly compromised?
- **ID Stem**: Sebuah agensi media regional mendapati pengguna tidak berwenang diam-diam mengubah spreadsheet anggaran iklan televisi minggu depan tanpa menyalin file ke luar maupun mengganggu aksesnya. Properti keamanan informasi inti mana yang langsung terlanggar?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Foundational Security Properties (CIA Triad) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Non-repudiation, because spreadsheet tools do not track version changes across shared drives. | **ID:** Non-repudiasi, karena aplikasi spreadsheet tidak mencatat riwayat versi pada drive bersama.
  - _Rationale EN_: Non-repudiation proves origin and prevents denial of actions; it is not the primary CIA triad property breached here.
  - _Rationale ID_: Non-repudiasi memastikan bukti asal tindakan, bukan properti utama triad CIA yang dilanggar pada kasus perubahan angka ini.
- [KEY] `opt_1`: **EN:** Integrity, because the accuracy and completeness of the budget data changed without authorization. | **ID:** Integritas, karena keakuratan dan kelengkapan data anggaran berubah tanpa otorisasi.
  - _Rationale EN_: Correct: Unauthorized modification of stored data directly violates integrity even when uptime and secrecy stay intact.
  - _Rationale ID_: Benar: Modifikasi data tanpa izin langsung melanggar integritas meskipun ketersediaan dan kerahasiaan tetap terjaga.
- [   ] `opt_2`: **EN:** Availability, because editors had to spend extra time reconciling the modified totals afterward. | **ID:** Ketersediaan, karena tim editor harus meluangkan waktu tambahan memeriksa angka yang berubah.
  - _Rationale EN_: Extra reconciliation effort is an operational consequence, not an availability outage preventing timely access.
  - _Rationale ID_: Upaya rekonsiliasi tambahan merupakan dampak operasional, bukan gangguan ketersediaan akses sistem.
- [   ] `opt_3`: **EN:** Confidentiality, because any unauthorized login to an internal folder implies external data theft. | **ID:** Kerahasiaan, karena setiap akses folder internal tanpa izin berarti pencurian data keluar.
  - _Rationale EN_: Viewing or altering data internally without disclosure affects integrity first; confidentiality concerns unauthorized disclosure.
  - _Rationale ID_: Perubahan tanpa kebocoran data ke pihak luar terutama melanggar integritas, bukan kerahasiaan.

- **Explanation (EN)**: The CIA triad covers Confidentiality (no unauthorized disclosure), Integrity (no unauthorized modification), and Availability (accessible when needed). Quietly changing budget values breaches integrity.
- **Explanation (ID)**: Triad CIA meliputi Kerahasiaan, Integritas, dan Ketersediaan. Perubahan angka anggaran tanpa izin melanggar properti integritas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0002 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: While establishing its ISMS foundation, a biotech research lab reviews newly enacted genomic export rules alongside staff turnover in its IT department. Why does Clause 4.1 call for documenting both factors?
- **ID Stem**: Saat membangun dasar ISMS, laboratorium riset bioteknologi meninjau aturan ekspor genomik terbaru beserta tingginya pergantian staf TI internal. Mengapa Klausul 4.1 meminta dokumentasi kedua faktor tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Establishing Context — Internal and External Factors | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both items must be forwarded to certification bodies for approval before drafting a security policy. | **ID:** Kedua faktor wajib dikirim ke lembaga sertifikasi untuk disetujui sebelum menyusun kebijakan keamanan.
  - _Rationale EN_: External certifiers assess conformity later; internal management determines context issues independently.
  - _Rationale ID_: Lembaga sertifikasi menilai kesesuaian kemudian; manajemen internal menentukan sendiri isu konteksnya.
- [   ] `opt_1`: **EN:** External rules belong inside Annex A technical controls rather than organizational context notes. | **ID:** Aturan eksternal termasuk kontrol teknis Lampiran A, bukan catatan konteks organisasi.
  - _Rationale EN_: Understanding organizational context precedes control selection and guides which obligations apply.
  - _Rationale ID_: Pemahaman konteks mendahului pemilihan kontrol dan mengarahkan kewajiban yang relevan.
- [KEY] `opt_2`: **EN:** They represent external and internal issues that shape risks and security objectives for the ISMS. | **ID:** Keduanya merupakan isu eksternal dan internal yang membentuk risiko serta sasaran keamanan ISMS.
  - _Rationale EN_: Correct: Regulatory shifts are external issues and workforce turnover is an internal issue; together they ground ISMS planning.
  - _Rationale ID_: Benar: Perubahan regulasi adalah isu eksternal dan pergantian staf adalah isu internal yang mendasari perencanaan ISMS.
- [   ] `opt_3`: **EN:** They replace the need to perform asset classification or risk assessment later in planning. | **ID:** Keduanya menggantikan kebutuhan klasifikasi aset maupun penilaian risiko pada tahap perencanaan berikutnya.
  - _Rationale EN_: Context analysis informs risk assessment; it does not substitute for identifying risks or assets.
  - _Rationale ID_: Analisis konteks menjadi masukan penilaian risiko, bukan pengganti identifikasi risiko maupun aset.

- **Explanation (EN)**: Clause 4.1 asks organizations to identify internal issues (skills, tooling, structure) and external issues (regulations, geopolitics, supply markets) that influence whether the ISMS can achieve its intended outcomes.
- **Explanation (ID)**: Klausul 4.1 meminta identifikasi isu internal dan eksternal yang memengaruhi kemampuan ISMS mencapai hasil yang diharapkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0003 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: Before launching an online property-tax portal, a city council’s ISMS coordinator interviews internal clerks but skips citizens, payment processors, and the national privacy authority. What action best satisfies Clause 4.2 expectations?
- **ID Stem**: Sebelum meluncurkan portal pajak properti daring, koordinator ISMS pemerintah kota mewawancarai pegawai internal namun melewatkan warga, pemroses pembayaran, dan otoritas privasi nasional. Langkah mana yang paling memenuhi Klausul 4.2?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Organizational Context & Expectations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Invite every municipal resident to vote on firewall rules before publishing the portal online. | **ID:** Undang seluruh warga kota memilih konfigurasi firewall sebelum portal dipublikasikan secara daring.
  - _Rationale EN_: Capturing citizen privacy expectations differs sharply from delegating technical control design to public votes.
  - _Rationale ID_: Memetakan ekspektasi privasi warga berbeda jauh dari menyerahkan desain kontrol teknis ke pemungutan suara.
- [   ] `opt_1`: **EN:** Limit the register to paid vendors because citizens do not sign bilateral commercial contracts. | **ID:** Batasi daftar hanya pada vendor berbayar karena warga tidak menandatangani kontrak komersial bilateral.
  - _Rationale EN_: Interested parties extend beyond commercial vendors to include citizens, regulators, and statutory bodies.
  - _Rationale ID_: Pihak berkepentingan mencakup warga dan regulator, tidak terbatas pada vendor berbayar.
- [   ] `opt_2`: **EN:** Defer identifying privacy authority duties until the first formal citizen breach complaint arrives. | **ID:** Tunda identifikasi kewajiban otoritas privasi sampai muncul keluhan pelanggaran data pertama dari warga.
  - _Rationale EN_: Reactive compliance leaves statutory obligations unaddressed during design and launch.
  - _Rationale ID_: Pendekatan reaktif mengabaikan kewajiban hukum selama tahap perancangan dan peluncuran portal.
- [KEY] `opt_3`: **EN:** Map all relevant internal and external parties and link their security needs to the ISMS. | **ID:** Catat pihak internal dan eksternal relevan serta petakan kebutuhan keamanan mereka ke ISMS.
  - _Rationale EN_: Correct: Identifying parties alongside their relevant legal, contractual, and service expectations fulfills Clause 4.2.
  - _Rationale ID_: Benar: Mencatat pihak relevan beserta ekspektasi hukum, kontrak, dan layanan memenuhi prinsip Klausul 4.2.

- **Explanation (EN)**: Under Clause 4.2, organizations identify interested parties relevant to the ISMS, determine their security-related requirements, and decide which of those requirements will be addressed through the ISMS.
- **Explanation (ID)**: Berdasarkan Klausul 4.2, organisasi mengidentifikasi pihak berkepentingan relevan, kebutuhan keamanan mereka, serta kewajiban yang ditangani melalui ISMS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0004 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: Drafting its ISMS scope document, a maritime shipping firm includes the digital cargo-manifest platform but proposes excluding the third-party customs gateway that receives live manifests hourly. How should the project team handle this dependency?
- **ID Stem**: Dalam menyusun dokumen ruang lingkup ISMS, perusahaan pelayaran memasukkan platform manifes kargo digital tetapi mengusulkan mengecualikan gateway bea cukai pihak ketiga yang menerima data tiap jam. Bagaimana tim proyek seharusnya menangani ketergantungan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Scope Definition & Interface Dependencies | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Account for the gateway interface and data-flow dependencies inside the scope statement and risk register. | **ID:** Perhitungkan antarmuka gateway serta ketergantungan aliran data di pernyataan ruang lingkup dan daftar risiko.
  - _Rationale EN_: Correct: External interfaces that exchange scoped information must be documented and managed as dependencies within the scope.
  - _Rationale ID_: Benar: Antarmuka eksternal yang bertukar informasi dalam ruang lingkup wajib didokumentasikan dan dikelola risikonya.
- [   ] `opt_1`: **EN:** Remove the gateway from all diagrams so auditors focus strictly on internally owned servers. | **ID:** Hapus gateway dari semua diagram agar fokus tinjauan terbatas pada server milik perusahaan sendiri.
  - _Rationale EN_: Hiding data-sharing interfaces creates blind spots and contradicts transparent scoping under Clause 4.3.
  - _Rationale ID_: Menyembunyikan antarmuka pertukaran data menciptakan titik buta yang bertentangan dengan transparansi Klausul 4.3.
- [   ] `opt_2`: **EN:** Purchase and absorb the entire customs brokerage firm before writing an ISMS scope statement. | **ID:** Akuisisi seluruh perusahaan pialang bea cukai tersebut sebelum menulis pernyataan ruang lingkup ISMS.
  - _Rationale EN_: Organizations manage supplier interfaces through agreements and risk controls, not corporate acquisitions.
  - _Rationale ID_: Ketergantungan pemasok dikelola lewat perjanjian dan kontrol risiko, bukan akuisisi perusahaan.
- [   ] `opt_3`: **EN:** Leave the scope unwritten as verbal team knowledge so changes stay quick during port expansions. | **ID:** Biarkan ruang lingkup tanpa dokumen tertulis agar penyesuaian tetap cepat saat perluasan pelabuhan.
  - _Rationale EN_: Clause 4.3 explicitly requires the ISMS scope to be available as documented information.
  - _Rationale ID_: Klausul 4.3 mewajibkan ruang lingkup ISMS tersedia sebagai informasi terdokumentasi.

- **Explanation (EN)**: An accurate Clause 4.3 scope document considers internal/external issues, interested-party obligations, and interfaces/dependencies with outsourced or partner systems rather than pretending those links do not exist.
- **Explanation (ID)**: Ruang lingkup Klausul 4.3 harus terdokumentasi dan memperhitungkan isu, kewajiban pihak terkait, serta antarmuka dengan sistem mitra atau pihak ketiga.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0005 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: An edtech startup creates a binder of security policies right before pitching a university client, then tells staff no updates are needed for three years. Which Clause 4.4 principle is the startup misunderstanding?
- **ID Stem**: Sebuah startup edtech menyusun map kebijakan keamanan tepat sebelum presentasi ke universitas, lalu menyatakan tidak ada pembaruan selama tiga tahun. Prinsip Klausul 4.4 mana yang disalahpahami startup tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Continuous Management System Processes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Documentation binders automatically satisfy operational security for every three-year business cycle. | **ID:** Map dokumen otomatis memenuhi keamanan operasional untuk setiap siklus bisnis tiga tahun.
  - _Rationale EN_: Static paperwork without lived processes cannot manage changing risks or demonstrate ISMS effectiveness.
  - _Rationale ID_: Dokumen statis tanpa penerapan nyata tidak dapat mengelola perubahan risiko atau membuktikan efektivitas ISMS.
- [KEY] `opt_1`: **EN:** An ISMS requires ongoing operation, maintenance, and continual process improvement. | **ID:** ISMS menuntut operasi, pemeliharaan, dan perbaikan berkelanjutan atas prosesnya.
  - _Rationale EN_: Correct: Clause 4.4 views the ISMS as a living system of processes that evolves alongside threats and business changes.
  - _Rationale ID_: Benar: Klausul 4.4 memandang ISMS sebagai sistem proses hidup yang terus berkembang mengikuti ancaman dan perubahan bisnis.
- [   ] `opt_2`: **EN:** Policies should be printed on laminated posters so employees avoid digital file tampering. | **ID:** Kebijakan sebaiknya dicetak pada poster terlaminasi agar karyawan terhindar dari perubahan file digital.
  - _Rationale EN_: Physical lamination neither keeps policies current nor establishes operational processes.
  - _Rationale ID_: Laminasi fisik tidak menjaga keterbaruan kebijakan maupun membangun proses operasional.
- [   ] `opt_3`: **EN:** Universities must co-author the startup’s internal ISMS processes before signing any subscription. | **ID:** Universitas wajib ikut menyusun proses ISMS internal startup sebelum menandatangani langganan.
  - _Rationale EN_: Customers may specify requirements, but the organization itself establishes and operates its ISMS.
  - _Rationale ID_: Pelanggan boleh menetapkan kebutuhan, namun organisasi sendiri yang menetapkan dan menjalankan ISMS.

- **Explanation (EN)**: Clause 4.4 requires organizations to establish, implement, maintain, and continually improve an ISMS—including the processes needed and their interactions—so security keeps pace with real operations.
- **Explanation (ID)**: Klausul 4.4 mewajibkan organisasi menetapkan, menerapkan, memelihara, dan terus meningkatkan ISMS beserta interaksi antarprosesnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0006 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: A retail bank’s executive committee tells a junior IT administrator to draft, approve, and enforce the bank-wide information security policy without executive sponsorship or dedicated budget. Which Clause 5 requirement is lacking?
- **ID Stem**: Komite eksekutif bank ritel meminta administrator TI junior menyusun, menyetujui, dan menegakkan kebijakan keamanan informasi bank tanpa dukungan eksekutif maupun anggaran khusus. Persyaratan Klausul 5 mana yang belum terpenuhi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Roles, Responsibilities, and Authorities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Requiring the junior administrator to personally purchase endpoint security licenses. | **ID:** Mewajibkan administrator junior membeli sendiri lisensi keamanan endpoint demi kecepatan pengadaan.
  - _Rationale EN_: Ensuring adequate organizational resources rests with top management, not personal spending by staff.
  - _Rationale ID_: Penyediaan sumber daya memadai merupakan tanggung jawab manajemen puncak, bukan biaya pribadi staf.
- [   ] `opt_1`: **EN:** Keeping the security policy secret from branch employees to avoid unnecessary inquiries. | **ID:** Merahasiakan kebijakan keamanan dari pegawai cabang guna menghindari pertanyaan yang tidak perlu.
  - _Rationale EN_: Clause 5 requires the information security policy to be communicated within the organization.
  - _Rationale ID_: Klausul 5 mewajibkan kebijakan keamanan informasi dikomunikasikan kepada pihak dalam organisasi.
- [KEY] `opt_2`: **EN:** Top management leadership setting policy, resources, and clear security roles. | **ID:** Kepemimpinan puncak yang menetapkan kebijakan, sumber daya, serta peran keamanan.
  - _Rationale EN_: Correct: While operational work can be delegated, top management retains accountability for commitment, policy, and resources.
  - _Rationale ID_: Benar: Tugas teknis dapat didelegasikan, tetapi manajemen puncak tetap bertanggung jawab atas kebijakan, komitmen, dan sumber daya.
- [   ] `opt_3`: **EN:** Removing all written role descriptions so junior staff gain agility during branch audits. | **ID:** Menghapus seluruh uraian peran tertulis agar staf junior bekerja lebih lincah saat audit cabang.
  - _Rationale EN_: Clause 5 specifically requires roles, responsibilities, and authorities to be assigned and communicated.
  - _Rationale ID_: Klausul 5 justru mewajibkan peran, tanggung jawab, dan wewenang ditetapkan serta dikomunikasikan.

- **Explanation (EN)**: Under Clause 5, top management demonstrates leadership by aligning policy with business strategy, allocating resources, integrating ISMS rules into processes, and clearly communicating security roles and authorities.
- **Explanation (ID)**: Berdasarkan Klausul 5, manajemen puncak memimpin penyelarasan kebijakan dengan strategi, menyediakan sumber daya, serta mengomunikasikan peran dan wewenang keamanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0007 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: An insurance broker uses a 5×5 risk matrix (score = Likelihood × Impact). Unencrypted partner claims exports score Likelihood 4 and Impact 5 inherently. After selecting encryption and transfer controls recorded in the Statement of Applicability (SoA), residual scores drop to Likelihood 2 and Impact 3. What is the residual risk score and percentage reduction?
- **ID Stem**: Pialang asuransi memakai matriks risiko 5×5 (skor = Kemungkinan × Dampak). Ekspor klaim mitra tanpa enkripsi memiliki skor inheren Kemungkinan 4 dan Dampak 5. Setelah memilih kontrol enkripsi dan transfer yang dicatat pada Statement of Applicability (SoA), skor residu turun menjadi Kemungkinan 2 dan Dampak 3. Berapakah skor risiko residu dan persentase penurunannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Assessment Matrix & Residual Risk Evaluation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Residual score of 6, representing a 30.0% score reduction from 20. | **ID:** Skor residu 6, yang berarti penurunan skor sebesar 30,0% dari 20.
  - _Rationale EN_: 30.0% is the remaining share (6/20), not the percentage reduction achieved by treatment.
  - _Rationale ID_: 30,0% adalah porsi tersisa (6/20), bukan persentase penurunan yang dicapai oleh penanganan.
- [   ] `opt_1`: **EN:** Residual score of 10, representing a 50.0% score reduction from 20. | **ID:** Skor residu 10, yang berarti penurunan skor sebesar 50,0% dari 20.
  - _Rationale EN_: Using 10 ignores that Impact also dropped from 5 to 3 alongside Likelihood falling from 4 to 2.
  - _Rationale ID_: Angka 10 mengabaikan fakta bahwa Dampak juga turun dari 5 ke 3 selain Kemungkinan dari 4 ke 2.
- [   ] `opt_2`: **EN:** Residual score of 5, representing a 75.0% score reduction from 20. | **ID:** Skor residu 5, yang berarti penurunan skor sebesar 75,0% dari 20.
  - _Rationale EN_: Multiplying 2 × 3 equals 6, not summing 2 + 3 = 5; the matrix explicitly multiplies Likelihood by Impact.
  - _Rationale ID_: Perkalian 2 × 3 menghasilkan 6, bukan penjumlahan 2 + 3 = 5 sesuai definisi matriks perkalian.
- [KEY] `opt_3`: **EN:** Residual score of 6, representing a 70.0% score reduction from 20. | **ID:** Skor residu 6, yang berarti penurunan skor sebesar 70,0% dari 20.
  - _Rationale EN_: Correct: 4×5=20 inherent, 2×3=6 residual, and (20−6)/20 = 14/20 = 70.0% reduction.
  - _Rationale ID_: Benar: Risiko inheren 4×5=20, residu 2×3=6, dan penurunan (20−6)/20 = 14/20 = 70,0%.

- **Explanation (EN)**: Clause 6.1 separates risk assessment (identifying, analyzing, and evaluating inherent risks) from risk treatment (selecting controls, verifying residual risk, and justifying inclusions/exclusions in the Statement of Applicability). Here, 20 drops to 6 — a 70.0% reduction.
- **Explanation (ID)**: Klausul 6.1 memisahkan penilaian risiko inheren dari penanganan risiko yang menurunkan skor ke tingkat residu lalu didokumentasikan pada SoA. Skor 20 turun ke 6 berarti berkurang 70,0%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0008 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: A hospital network sets a measurable Clause 6.2 objective to reach at least 90% implementation across its applicable Annex A controls by year-end. Of the 93 controls, 9 are validly justified as not applicable in the SoA, and 63 applicable controls are fully implemented today. What is the current coverage and minimum additional controls required?
- **ID Stem**: Sebuah jaringan rumah sakit menetapkan sasaran terukur Klausul 6.2 untuk mencapai minimal 90% penerapan atas kontrol Lampiran A yang berlaku pada akhir tahun. Dari 93 kontrol, 9 dikecualikan secara sah dalam SoA, dan 63 kontrol yang berlaku telah diterapkan penuh. Berapakah cakupan saat ini dan jumlah tambahan kontrol minimum yang diperlukan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Security Objectives & Performance Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 75.0% current coverage, needing 13 more controls to reach 76 implemented. | **ID:** Cakupan saat ini 75,0%, membutuhkan 13 kontrol lagi untuk mencapai 76 kontrol.
  - _Rationale EN_: Correct: 63 ÷ 84 = 75.0%; 90% of 84 is 75.6, so at least 76 whole controls (13 more) must be completed.
  - _Rationale ID_: Benar: 63 ÷ 84 = 75,0%; 90% dari 84 adalah 75,6 sehingga minimal 76 kontrol utuh (13 tambahan) harus selesai.
- [   ] `opt_1`: **EN:** 67.7% current coverage, needing 21 more controls to reach 84 implemented. | **ID:** Cakupan saat ini 67,7%, membutuhkan 21 kontrol lagi untuk mencapai 84 kontrol.
  - _Rationale EN_: 67.7% wrongly divides by all 93 controls including the 9 excluded ones, distorting progress against applicable scope.
  - _Rationale ID_: Angka 67,7% keliru memakai pembagi 93 kontrol termasuk 9 pengecualian sehingga menyimpangkan ukuran sasaran.
- [   ] `opt_2`: **EN:** 75.0% current coverage, needing 12 more controls to reach 75 implemented. | **ID:** Cakupan saat ini 75,0%, membutuhkan 12 kontrol lagi untuk mencapai 75 kontrol.
  - _Rationale EN_: Rounding down to 75 controls yields 75 / 84 = 89.3%, falling short of the 90% minimum objective.
  - _Rationale ID_: Membulatkan ke bawah menjadi 75 kontrol hanya menghasilkan 89,3%, masih kurang dari target minimal 90%.
- [   ] `opt_3`: **EN:** 77.4% current coverage, needing 11 more controls to reach 74 implemented. | **ID:** Cakupan saat ini 77,4%, membutuhkan 11 kontrol lagi untuk mencapai 74 kontrol.
  - _Rationale EN_: Dividing 72 by 93 or dropping 11 controls does not match the 63-of-84 applicable baseline.
  - _Rationale ID_: Hasil 77,4% dan 74 kontrol tidak sesuai dengan rasio dasar 63 dari 84 kontrol yang berlaku.

- **Explanation (EN)**: Clause 6.2 requires measurable objectives tracked with clear plans and owners. When measuring SoA implementation coverage, exclude justified non-applicable controls from the denominator (84 applicable) and round up whole-control targets (ceil(75.6) = 76).
- **Explanation (ID)**: Klausul 6.2 menuntut sasaran keamanan yang terukur dan terpantau. Cakupan SoA dihitung terhadap 84 kontrol yang berlaku (75,0%) dengan pembulatan ke atas menjadi 76 kontrol.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0009 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: Following a sudden acquisition, a cloud startup merges a new analytics team into its core production tenant overnight without updating its scope, resource plan, or risk matrix. Which 2022 management-system enhancement specifically addresses this gap?
- **ID Stem**: Pasca akuisisi mendadak, startup cloud menggabungkan tim analitik baru ke tenant produksi utama semalam tanpa memperbarui ruang lingkup, rencana sumber daya, maupun matriks risiko. Pembaruan edisi 2022 mana yang secara khusus mengatur celah ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Change Planning & System Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deactivating legacy audit logs temporarily to ease onboarding of acquired engineers. | **ID:** Menonaktifkan sementara log audit lama untuk mempermudah orientasi insinyur dari perusahaan baru.
  - _Rationale EN_: Suspending monitoring increases blind spots precisely when integration risk peaks.
  - _Rationale ID_: Menghentikan pemantauan justru memperbesar titik buta saat risiko integrasi sedang tinggi.
- [KEY] `opt_1`: **EN:** Clause 6.3 change planning with impact review before modifying the ISMS. | **ID:** Perencanaan perubahan Klausul 6.3 disertai tinjauan dampak sebelum mengubah ISMS.
  - _Rationale EN_: Correct: ISO/IEC 27001:2022 added Clause 6.3 so organizations evaluate consequences, resources, and responsibilities before changing the ISMS.
  - _Rationale ID_: Benar: Edisi 2022 menambahkan Klausul 6.3 agar organisasi menilai konsekuensi, sumber daya, dan tanggung jawab sebelum mengubah ISMS.
- [   ] `opt_2`: **EN:** Informal post-merger retrospectives run six months after tenant integration finishes. | **ID:** Retrospektif informal pasca-merger yang dijalankan enam bulan setelah integrasi tenant selesai.
  - _Rationale EN_: Post-hoc chats do not plan changes in advance or safeguard ISMS integrity during transition.
  - _Rationale ID_: Diskusi retrospektif sesudah kejadian tidak merencanakan perubahan sebelumnya atau menjaga integritas ISMS selama transisi.
- [   ] `opt_3`: **EN:** Clear desk rules covering physical visitor sign-in sheets. | **ID:** Aturan meja bersih untuk buku tamu fisik.
  - _Rationale EN_: Physical workspace rules do not address structural changes to an ISMS after an acquisition.
  - _Rationale ID_: Aturan ruang kerja fisik tidak menangani perubahan struktural ISMS akibat akuisisi bisnis.

- **Explanation (EN)**: One notable structural addition in ISO/IEC 27001:2022 is Clause 6.3 (Planning of changes). Whenever the organization determines a need to change the ISMS—such as mergers, major tooling shifts, or scope updates—the change must be carried out in a planned manner.
- **Explanation (ID)**: Salah satu tambahan penting ISO/IEC 27001:2022 adalah Klausul 6.3 (Perencanaan perubahan), yang mewajibkan setiap perubahan terhadap ISMS dilaksanakan secara terencana.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0010 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: At an automotive parts manufacturer, newly hired contractors follow a 2021 backup checklist saved in a personal inbox and cannot explain how their errors affect plant safety data. Which combination of Clause 7 practices fixes both issues?
- **ID Stem**: Di produsen suku cadang otomotif, kontraktor baru mengikuti daftar periksa cadangan tahun 2021 dari kotak masuk pribadi dan tidak paham dampak kesalahan terhadap data keselamatan pabrik. Kombinasi praktik Klausul 7 mana yang memperbaiki kedua masalah tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Awareness, Training, and Documentation Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask contractors to memorize clause numbers without backup drills. | **ID:** Minta kontraktor menghafal nomor klausul tanpa latihan cadangan.
  - _Rationale EN_: Memorizing clause titles builds neither operational competence nor practical awareness.
  - _Rationale ID_: Menghafal nomor klausul tidak membangun kompetensi operasional maupun kesadaran praktik kerja.
- [   ] `opt_1`: **EN:** Replace document numbering with informal chat threads so anyone can overwrite backup instructions. | **ID:** Ganti penomoran dokumen dengan utas obrolan bebas agar siapa saja bisa menimpa instruksi.
  - _Rationale EN_: Uncontrolled edits destroy version integrity and introduce conflicting operational instructions.
  - _Rationale ID_: Perubahan bebas merusak integritas versi dan memicu instruksi kerja yang saling bertentangan.
- [KEY] `opt_2`: **EN:** Control document versions at point of use and brief staff on policy impacts. | **ID:** Kendalikan versi dokumen di lokasi kerja dan beri pengarahan dampak kebijakan.
  - _Rationale EN_: Correct: Controlled documented information removes obsolete copies while awareness helps personnel grasp their contribution and breach consequences.
  - _Rationale ID_: Benar: Kontrol informasi terdokumentasi menyingkirkan salinan usang, sedangkan kesadaran menjelaskan peran dan dampak pelanggaran.
- [   ] `opt_3`: **EN:** Store all procedures strictly inside a locked director folder with no shop-floor access. | **ID:** Simpan seluruh prosedur di folder direktur terkunci tanpa akses bagi staf lantai produksi.
  - _Rationale EN_: Documented information must remain available and suitable for use where operations occur.
  - _Rationale ID_: Informasi terdokumentasi harus tersedia dan siap pakai di tempat pekerjaan berlangsung.

- **Explanation (EN)**: Clause 7 covers Support: determining competence through training/experience, ensuring awareness of the security policy and implications of nonconformity, and controlling documented information for accuracy, version status, and availability.
- **Explanation (ID)**: Klausul 7 mencakup Dukungan: kompetensi, kesadaran kebijakan beserta dampak ketidaksesuaian, dan pengendalian informasi terdokumentasi agar mutakhir dan tersedia.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0011 — governance_risk | L5 (Evaluate / complex_case)

- **EN Stem**: A regional energy-grid operator’s annual executive security meeting lasts 15 minutes, reviews firewall uptime percentages, records no improvement decisions, and omits pending nonconformities, supplier incidents, and shifts in regulatory duties. How should this meeting be restructured to fulfill Clause 9.3?
- **ID Stem**: Rapat keamanan tahunan eksekutif operator jaringan energi berlangsung 15 menit, meninjau persentase uptime firewall, tidak mencatat keputusan perbaikan, serta melewatkan ketidaksesuaian terbuka, insiden pemasok, dan perubahan regulasi. Bagaimana rapat ini perlu ditata ulang agar memenuhi Klausul 9.3?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Management Review Inputs & Continual Decisions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Expand the firewall slide deck to include raw CPU logs while keeping the same attendee list and no minutes. | **ID:** Perluas tayangan firewall dengan log CPU mentah sembari mempertahankan peserta serta ketiadaan notulen.
  - _Rationale EN_: Raw technical logs overwhelm executives without supplying required risk, audit, or compliance inputs, and outcomes must be documented.
  - _Rationale ID_: Log teknis mentah tidak menggantikan masukan risiko/audit/kepatuhan, dan keputusan tetap wajib didokumentasikan.
- [   ] `opt_1`: **EN:** Delegate the review entirely to the helpdesk lead so executive directors stay focused on generation budgets. | **ID:** Delegasikan tinjauan sepenuhnya kepada kepala helpdesk agar direksi tetap fokus pada anggaran pembangkit.
  - _Rationale EN_: Clause 9.3 specifically assigns management review to top management to verify suitability, adequacy, and effectiveness.
  - _Rationale ID_: Klausul 9.3 secara tegas menugaskan tinjauan manajemen kepada manajemen puncak untuk menilai kesesuaian dan efektivitas ISMS.
- [   ] `opt_2`: **EN:** Cancel future formal reviews whenever annual uptime metrics exceed the grid’s 99.9% target threshold. | **ID:** Batalkan tinjauan formal berikutnya setiap kali metrik uptime tahunan melampaui target 99,9% jaringan.
  - _Rationale EN_: Planned-interval reviews remain mandatory regardless of uptime, because security risks extend beyond availability.
  - _Rationale ID_: Tinjauan berkala tetap wajib dilakukan tanpa bergantung pada uptime karena risiko keamanan mencakup lebih dari ketersediaan.
- [KEY] `opt_3`: **EN:** Broaden inputs to trends, audit findings, risks, and context changes, then record improvement and resource decisions. | **ID:** Perluas masukan mencakup tren, hasil audit, risiko, dan perubahan konteks, lalu catat keputusan perbaikan serta sumber daya.
  - _Rationale EN_: Correct: Meaningful management reviews pair comprehensive performance inputs with documented executive decisions on improvements and needed changes.
  - _Rationale ID_: Benar: Tinjauan manajemen yang efektif memadukan masukan kinerja menyeluruh dengan keputusan terdokumentasi soal perbaikan dan perubahan.

- **Explanation (EN)**: Clause 9.3 ensures top management periodically evaluates the ISMS’s continuing suitability, adequacy, and effectiveness using balanced inputs (prior actions, context shifts, KPI trends, nonconformities, audit outputs, feedback, risk assessment status) and produces documented decisions on continual improvement and changes.
- **Explanation (ID)**: Klausul 9.3 memastikan manajemen puncak secara berkala mengevaluasi kecukupan dan efektivitas ISMS dari masukan menyeluruh serta menghasilkan keputusan perbaikan yang terdokumentasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0012 — governance_risk | L5 (Evaluate / expert_judgment)

- **EN Stem**: A fintech leadership team prepares to sign a multi-year SaaS contract for regulatory ledger reporting. The draft terms guarantee uptime but omit shared-responsibility security duties, log export rights, and data-deletion certificates upon termination. Which strategic judgment best protects the bank’s ISMS?
- **ID Stem**: Tim pimpinan fintech bersiap menandatangani kontrak SaaS multitahun untuk pelaporan buku besar regulasi. Draf kontrak menjamin uptime namun belum mengatur pembagian tanggung jawab keamanan, hak ekspor log, maupun sertifikat penghapusan data saat berakhir. Pertimbangan strategis mana yang paling melindungi ISMS?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Supply Chain & External Service Provider Oversight | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Halt signing until acquisition, shared-control, monitoring, and secure exit obligations are written into the contract. | **ID:** Tahan penandatanganan hingga kewajiban akuisisi, kontrol bersama, pemantauan, dan penghentian aman tertuang di kontrak.
  - _Rationale EN_: Correct: Lifecycle cloud control covers selection, clear customer-versus-provider duties, continuous assurance, and verified exit handling.
  - _Rationale ID_: Benar: Kontrol siklus hidup cloud mencakup seleksi, kejelasan tanggung jawab bersama, pemantauan, dan penghentian terverifikasi.
- [   ] `opt_1`: **EN:** Sign promptly because major cloud providers inherit every regulatory penalty owed by their banking clients. | **ID:** Segera tanda tangani karena penyedia cloud besar menanggung seluruh denda regulasi milik klien keuangan.
  - _Rationale EN_: Outsourcing operations does not transfer regulatory accountability away from the regulated institution.
  - _Rationale ID_: Pengalihan operasi ke pihak ketiga tidak memindahkan tanggung jawab regulasi dari institusi keuangan.
- [   ] `opt_2`: **EN:** Accept the contract draft as written and rely on informal vendor emails after go-live to define log access. | **ID:** Terima draf apa adanya dan andalkan email informal pasca peluncuran untuk mengatur akses log.
  - _Rationale EN_: Informal emails lack binding force if an incident, dispute, or vendor lock-in arises later.
  - _Rationale ID_: Email informal tidak mengikat secara hukum ketika terjadi insiden, sengketa, atau penguncian vendor.
- [   ] `opt_3`: **EN:** Skip cloud exit terms entirely whenever a vendor promises to preserve data indefinitely at extra fees. | **ID:** Lewati ketentuan keluar cloud sepenuhnya bila vendor berjanji menyimpan data selamanya dengan biaya tambahan.
  - _Rationale EN_: Indefinite retention increases breach exposure and conflicts with data-deletion and transition needs.
  - _Rationale ID_: Penyimpanan tanpa batas justru memperbesar eksposur kebocoran serta melanggar kebutuhan penghapusan dan transisi.

- **Explanation (EN)**: Cloud services do not eliminate responsibility; organizations establish requirements across the full cloud lifecycle—acquisition, operational use, performance management, and orderly exit—including data return and deletion assurances.
- **Explanation (ID)**: Penggunaan layanan cloud tidak menghapus akuntabilitas; organisasi menetapkan syarat sepanjang siklus hidup akuisisi, penggunaan, pengelolaan, hingga keluar secara aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0013 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: Expanding across two neighboring countries, a telecom carrier discovers one market enforces a 24-hour telecom outage notice while the other requires a 72-hour privacy breach report, and neither appears in its outdated legal register. What response best restores compliance integrity?
- **ID Stem**: Saat berekspansi ke dua negara tetangga, operator telekomunikasi mendapati satu negara mewajibkan laporan gangguan 24 jam dan negara lain laporan kebocoran privasi 72 jam, namun keduanya absen dari daftar hukum yang usang. Respons mana yang paling tepat memulihkan integritas kepatuhan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Legal, Regulatory, and Contractual Obligations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delegate legal tracking exclusively to the customer billing desk after subscriber complaints arise. | **ID:** Delegasikan pemantauan regulasi ke bagian penagihan pelanggan setelah muncul keluhan dari pelanggan.
  - _Rationale EN_: Legal compliance requires proactive specialist coordination across legal, privacy, and operations teams.
  - _Rationale ID_: Kepatuhan hukum menuntut koordinasi proaktif lintas tim hukum, privasi, dan operasional.
- [KEY] `opt_1`: **EN:** Update the legal register with both deadlines, assign owners, and embed them into incident playbooks. | **ID:** Perbarui daftar hukum dengan kedua tenggat, tetapkan penanggung jawab, dan masukkan ke panduan insiden.
  - _Rationale EN_: Correct: Identifying specific obligations, linking accountable owners, and operationalizing timelines keeps compliance actionable.
  - _Rationale ID_: Benar: Memetakan kewajiban spesifik, menunjuk penanggung jawab, dan menerapkannya pada panduan insiden menjaga efektivitas kepatuhan.
- [   ] `opt_2`: **EN:** Apply a single 72-hour window everywhere because matching deadlines simplifies internal ticketing templates. | **ID:** Terapkan satu tenggat 72 jam di semua lokasi karena jadwal seragam menyederhanakan templat tiket internal.
  - _Rationale EN_: Waiting 72 hours violates the stricter 24-hour reporting mandate in the first jurisdiction.
  - _Rationale ID_: Menunggu 72 jam melanggar kewajiban pelaporan 24 jam yang lebih ketat pada yurisdiksi pertama.
- [   ] `opt_3`: **EN:** Store regional statutes in a static spreadsheet without naming owners or setting review cadences. | **ID:** Simpan aturan regional dalam spreadsheet statis tanpa penunjukan pemilik maupun jadwal peninjauan.
  - _Rationale EN_: Unowned, static lists rapidly turn stale and fail to drive operational response during live incidents.
  - _Rationale ID_: Daftar statis tanpa pemilik cepat kedaluwarsa dan gagal menggerakkan respons saat insiden nyata.

- **Explanation (EN)**: Organizations identify and keep current all applicable statutory, regulatory, and contractual requirements—such as privacy, sector reporting windows, and IP rules—assigning owners and integrating deadlines into operational procedures.
- **Explanation (ID)**: Organisasi harus mengidentifikasi dan memutakhirkan seluruh persyaratan hukum, regulasi, serta kontrak, menunjuk pemilik, dan menanamkan tenggatnya ke prosedur operasional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0014 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: A port authority’s briefing explains the move from ISO/IEC 27001:2013 (114 controls across 14 domains) to ISO/IEC 27001:2022’s 4 themes: 37 Organizational, 8 People, 14 Physical, and 34 Technological. What share of the 2022 controls sit in Organizational plus Technological themes combined, and what percentage reduction in total control count occurred from 2013 to 2022?
- **ID Stem**: Materi pengarahan otoritas pelabuhan menjelaskan peralihan dari ISO/IEC 27001:2013 (114 kontrol dalam 14 domain) ke 4 tema ISO/IEC 27001:2022: 37 Organisasional, 8 Sumber Daya Manusia, 14 Fisik, dan 34 Teknologi. Berapakah porsi gabungan tema Organisasional dan Teknologi pada edisi 2022, serta persentase penurunan jumlah total kontrol dari 2013 ke 2022?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Control Taxonomy & Theme Organization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 76.3% combined share, with a 22.6% reduction from 114 to 93 controls. | **ID:** Porsi gabungan 76,3%, dengan penurunan 22,6% dari 114 menjadi 93 kontrol.
  - _Rationale EN_: 22.6% uses 93 as the denominator for the 21-control drop instead of the 2013 baseline of 114.
  - _Rationale ID_: 22,6% memakai pembagi 93 untuk selisih 21 kontrol, bukan basis awal 2013 sebesar 114.
- [   ] `opt_1`: **EN:** 23.7% combined share, with a 21.0% reduction from 114 to 93 controls. | **ID:** Porsi gabungan 23,7%, dengan penurunan 21,0% dari 114 menjadi 93 kontrol.
  - _Rationale EN_: 23.7% reflects People + Physical (22/93), and 21 is the raw control difference, not a percentage.
  - _Rationale ID_: 23,7% adalah porsi SDM + Fisik (22/93), sedangkan 21 adalah selisih jumlah kontrol, bukan persen.
- [KEY] `opt_2`: **EN:** 76.3% combined share, with an 18.4% reduction from 114 to 93 controls. | **ID:** Porsi gabungan 76,3%, dengan penurunan 18,4% dari 114 menjadi 93 kontrol.
  - _Rationale EN_: Correct: (37 + 34) ÷ 93 = 76.3% and (114 − 93) ÷ 114 = 21 ÷ 114 = 18.4% net reduction.
  - _Rationale ID_: Benar: (37 + 34) ÷ 93 = 76,3% dan (114 − 93) ÷ 114 = 21 ÷ 114 = 18,4%.
- [   ] `opt_3`: **EN:** 62.3% combined share, with an 18.4% reduction from 114 to 93 controls. | **ID:** Porsi gabungan 62,3%, dengan penurunan 18,4% dari 114 menjadi 93 kontrol.
  - _Rationale EN_: 62.3% incorrectly divides 71 by the old 2013 total (114) instead of the 2022 total (93).
  - _Rationale ID_: 62,3% keliru membagi 71 dengan total lama 2013 (114), bukan total 2022 (93).

- **Explanation (EN)**: ISO/IEC 27001:2022 streamlines Annex A from 14 domains (114 controls) into 4 intuitive themes totaling 93 controls: Organizational (37), People (8), Physical (14), and Technological (34). Organizational + Technological represent 71/93 (76.3%), and consolidation trimmed total count by 21/114 (18.4%).
- **Explanation (ID)**: ISO/IEC 27001:2022 menyederhanakan Lampiran A dari 14 domain (114 kontrol) menjadi 4 tema berisi 93 kontrol: Organisasional (37), SDM (8), Fisik (14), dan Teknologi (34).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0015 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A fintech mobile wallet team adopts AES-256 to protect customer records yet embeds the decryption key directly inside its shared application source code. Why does this undermine the cryptographic control?
- **ID Stem**: Tim dompet digital fintech memakai AES-256 untuk melindungi data pelanggan namun menyisipkan kunci dekripsi langsung ke dalam kode sumber aplikasi bersama. Mengapa hal ini melemahkan kontrol kriptografi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Key Management Lifecycle & Protected Storage | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** AES-256 works reliably for short passwords while failing on structured database tables. | **ID:** AES-256 bekerja andal untuk kata sandi pendek namun gagal pada tabel basis data terstruktur.
  - _Rationale EN_: AES-256 is well suited for bulk data at rest; the defect lies in poor key storage.
  - _Rationale ID_: AES-256 sangat cocok untuk data besar; cacatnya berada pada penyimpanan kunci yang tidak aman.
- [   ] `opt_1`: **EN:** Hardcoding keys improves regulatory readiness by simplifying disaster recovery documentation. | **ID:** Menanam kunci dalam kode meningkatkan kesiapan regulasi karena menyederhanakan dokumentasi pemulihan.
  - _Rationale EN_: Hardcoded secrets create severe compromise risk and prevent independent key rotation.
  - _Rationale ID_: Kunci tertanam memperbesar risiko kompromi serta menghambat rotasi kunci independen.
- [   ] `opt_2`: **EN:** Cryptographic standards prohibit storing keys inside hardware security modules for mobile apps. | **ID:** Standar kriptografi melarang penyimpanan kunci di modul keamanan perangkat keras untuk aplikasi seluler.
  - _Rationale EN_: Dedicated key vaults and HSMs are recommended best practice for protecting cryptographic keys.
  - _Rationale ID_: Vault kunci khusus atau HSM justru menjadi praktik terbaik untuk melindungi kunci kriptografi.
- [KEY] `opt_3`: **EN:** Sound encryption depends on protected key lifecycle controls separate from code. | **ID:** Enkripsi efektif menuntut kontrol siklus hidup kunci yang terpisah dari kode.
  - _Rationale EN_: Correct: Storing a key beside the software lets anyone reading the code decrypt protected data regardless of cipher strength.
  - _Rationale ID_: Benar: Menyimpan kunci bersama kode memungkinkan siapa pun yang mengakses kode mendekripsi data meski sandinya kuat.

- **Explanation (EN)**: Using strong cryptography requires clear rules on algorithm choice and the entire key lifecycle—generation, protected storage, distribution, rotation, backup, and destruction—never hardcoding keys in application source code.
- **Explanation (ID)**: Penggunaan kriptografi yang kuat menuntut aturan pemilihan algoritma serta pengelolaan siklus hidup kunci yang aman tanpa menanam kunci di kode sumber.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0016 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: An edtech platform’s engineers run feature experiments directly inside the production database server using shared admin accounts, and new code bypasses input-validation checks to meet release dates. What foundational change best lowers this risk?
- **ID Stem**: Insinyur platform edtech menjalankan eksperimen fitur langsung pada server basis data produksi memakai akun admin bersama, dan kode baru melewati pemeriksaan validasi input demi mengejar tenggat. Perubahan dasar mana yang paling efektif menekan risiko ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System Integrity & Development Segregation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Isolate dev, test, and production environments and run secure coding checks. | **ID:** Pisahkan lingkungan dev, uji, dan produksi serta jalankan pemeriksaan kode aman.
  - _Rationale EN_: Correct: Isolating environments prevents accidental live changes, and secure coding catches defects like missing input validation early.
  - _Rationale ID_: Benar: Isolasi lingkungan mencegah perubahan produksi yang tak disengaja, dan kode aman menangkap celah sejak dini.
- [   ] `opt_1`: **EN:** Rename production tables with date suffixes so engineers can tell live records apart from test rows. | **ID:** Ganti nama tabel produksi dengan akhiran tanggal agar insinyur mudah membedakan data uji dan data asli.
  - _Rationale EN_: Naming conventions inside one shared database still expose live student records and outage risk.
  - _Rationale ID_: Konvensi penamaan dalam satu basis data bersama tetap memaparkan data siswa nyata dan risiko gangguan.
- [   ] `opt_2`: **EN:** Postpone input-validation fixes until a security researcher reports an exploit on the public portal. | **ID:** Tunda perbaikan validasi input sampai peneliti keamanan melaporkan celah pada portal publik.
  - _Rationale EN_: Relying on external discovery leaves applications vulnerable to predictable injection and tampering flaws.
  - _Rationale ID_: Menunggu laporan eksternal membiarkan aplikasi rentan terhadap serangan injeksi dan manipulasi.
- [   ] `opt_3`: **EN:** Grant staging testers live production write access. | **ID:** Beri penguji staging akses tulis langsung ke produksi.
  - _Rationale EN_: Broad write access erases environment separation and multiplies human-error blast radius.
  - _Rationale ID_: Akses tulis luas menghapus pemisahan lingkungan dan memperbesar dampak kesalahan manusia.

- **Explanation (EN)**: Separating development, testing, and production environments protects live systems from unauthorized or accidental changes. Pairing separation with secure coding principles (such as input validation and code review) prevents defects before deployment.
- **Explanation (ID)**: Pemisahan lingkungan pengembangan, pengujian, dan produksi yang dipadukan dengan prinsip pengodean aman mencegah perubahan tidak sengaja serta celah keamanan masuk ke sistem produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0017 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: A hospital network gives an external UX agency a sample export of clinic appointments to redesign scheduling screens. The agency needs realistic time slots and clinic codes, not patient names, phone numbers, or diagnosis notes. Which 2022 control concept fits this requirement directly?
- **ID Stem**: Jaringan rumah sakit memberikan sampel ekspor jadwal klinik kepada agensi UX eksternal untuk merancang ulang layar antrean. Agensi hanya butuh slot waktu dan kode klinik yang realistis, bukan nama pasien, nomor telepon, atau catatan diagnosis. Konsep kontrol edisi 2022 mana yang paling tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Data De-identification & Masking | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keeping unmasked patient identifiers intact while relying on a polite email requesting discretion. | **ID:** Membiarkan identitas pasien tetap asli dengan mengandalkan email sopan yang meminta kehati-hatian.
  - _Rationale EN_: Polite requests do not reduce exposure of sensitive fields that the external agency has no need to view.
  - _Rationale ID_: Permintaan sopan tidak mengurangi risiko kebocoran data sensitif yang tidak diperlukan agensi.
- [KEY] `opt_1`: **EN:** Data masking that obscures personal fields while preserving scheduling format. | **ID:** Data masking guna mengaburkan kolom pribadi sambil menjaga format jadwal.
  - _Rationale EN_: Correct: Masking exposes useful structural attributes for design testing without revealing personal health details.
  - _Rationale ID_: Benar: Penyamaran data tetap menyediakan struktur realistis untuk pengujian desain tanpa membuka identitas kesehatan pasien.
- [   ] `opt_2`: **EN:** Web filtering rules that block UX designers from browsing social-media sites on office laptops. | **ID:** Aturan penyaringan web yang memblokir desainer UX membuka media sosial di laptop kantor.
  - _Rationale EN_: Web filtering addresses outbound site access, not stripping sensitive attributes inside exported datasets.
  - _Rationale ID_: Penyaringan web mengatur akses situs luar, bukan menyamarkan kolom sensitif dalam ekspor data.
- [   ] `opt_3`: **EN:** Wrap hallway fiber conduits in armored steel. | **ID:** Bungkus jalur kabel serat optik koridor dengan baja.
  - _Rationale EN_: Cable armoring guards against physical interception rather than excessive data exposure in test exports.
  - _Rationale ID_: Pelindung kabel mencegah penyadapan fisik, bukan paparan data berlebih pada berkas uji.

- **Explanation (EN)**: Data masking was introduced in ISO/IEC 27001:2022 as a dedicated technological control concept. Techniques such as substitution, redaction, tokenization, or anonymization hide sensitive elements when full original values are unnecessary.
- **Explanation (ID)**: Data masking diperkenalkan dalam ISO/IEC 27001:2022 untuk menyamarkan elemen sensitif ketika nilai asli yang utuh tidak dibutuhkan oleh penerima.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0018 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: An insurance broker reports three recent mishaps where underwriters accidentally emailed complete policyholder spreadsheets to wrong external recipients. Which 2022 technological control directly detects and stops sensitive outbound transfers before leaving the organization?
- **ID Stem**: Pialang asuransi melaporkan tiga insiden saat underwriter tak sengaja mengirim spreadsheet penuh data pemegang polis ke penerima eksternal yang salah. Kontrol teknologi edisi 2022 mana yang langsung mendeteksi dan menahan pengiriman keluar data sensitif?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Boundary Protection & Egress Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Double outbound email bandwidth for larger attachments. | **ID:** Gandakan bandwidth email keluar untuk lampiran besar.
  - _Rationale EN_: Extra bandwidth speeds up unintended leaks rather than flagging sensitive policyholder content.
  - _Rationale ID_: Kapasitas tambahan justru mempercepat kebocoran tanpa menyaring konten sensitif pemegang polis.
- [   ] `opt_1`: **EN:** Redundant power generators keeping the mail gateway energized throughout local utility outages. | **ID:** Generator daya cadangan yang menjaga gateway email tetap menyala selama pemadaman listrik lokal.
  - _Rationale EN_: Backup power preserves availability, not confidentiality against misdirected outbound files.
  - _Rationale ID_: Daya cadangan menjaga ketersediaan layanan, bukan mencegah salah kirim berkas rahasia.
- [KEY] `opt_2`: **EN:** Data leakage prevention inspecting outbound channels to alert or block classified data. | **ID:** DLP yang memeriksa saluran keluar untuk memperingatkan atau memblokir data rahasia.
  - _Rationale EN_: Correct: DLP inspects content and classification labels at egress points like email to stop accidental or malicious leaks.
  - _Rationale ID_: Benar: DLP memeriksa konten dan label klasifikasi di titik keluar seperti email untuk mencegah kebocoran sengaja maupun tidak sengaja.
- [   ] `opt_3`: **EN:** Clock synchronization aligning mail-server timestamps within milliseconds of a reference source. | **ID:** Sinkronisasi jam yang menyelaraskan stempel waktu server email dengan sumber referensi.
  - _Rationale EN_: Accurate timestamps assist later investigations but cannot inspect or stop outbound attachments.
  - _Rationale ID_: Waktu yang sinkron membantu investigasi tetapi tidak memeriksa atau menahan lampiran keluar.

- **Explanation (EN)**: Data leakage prevention (DLP) applies automated policies across systems, networks, and endpoints that process, store, or transmit sensitive information—detecting and preventing unauthorized exfiltration or accidental misdirection.
- **Explanation (ID)**: Pencegahan kebocoran data (DLP) menerapkan kebijakan otomatis pada sistem, jaringan, dan endpoint untuk mendeteksi serta menahan perpindahan informasi sensitif yang tidak sah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0019 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: After finishing a casting campaign, a media agency deletes local audition folders from editing desks, yet raw applicant passport scans stay indefinitely inside replicated cloud object buckets and partner transfer links. What principle of information deletion is missing?
- **ID Stem**: Seusai kampanye audisi, agensi media menghapus folder lokal di meja editor, namun pindaian paspor peserta tetap tersimpan tanpa batas di bucket cloud tereplikasi dan tautan mitra. Prinsip penghapusan informasi mana yang terlewat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Data Retention & Erasure Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rename cloud buckets as archives without deleting scans. | **ID:** Ganti nama bucket menjadi arsip tanpa menghapus pindaian.
  - _Rationale EN_: Renaming folders changes neither data retention nor exposure if credentials leak.
  - _Rationale ID_: Mengubah nama folder tidak mengurangi masa simpan maupun risiko saat kredensial bocor.
- [   ] `opt_1`: **EN:** Compressing passport scans into password-protected ZIP archives kept permanently for future marketing. | **ID:** Memadatkan pindaian paspor ke arsip ZIP bersandi dan menyimpannya permanen untuk pemasaran mendatang.
  - _Rationale EN_: Retaining unneeded personal IDs violates deletion duties and enlarges privacy risk.
  - _Rationale ID_: Menyimpan identitas pribadi yang tak lagi diperlukan melanggar prinsip penghapusan dan memperbesar risiko privasi.
- [   ] `opt_2`: **EN:** Relying solely on unpaid interns to manually hunt for duplicate copies whenever desk space fills up. | **ID:** Mengandalkan pekerja magang mencari salinan duplikat secara manual saat ruang disk mulai penuh.
  - _Rationale EN_: Ad-hoc cleanup tied to disk space misses legal retention limits and cloud replicas.
  - _Rationale ID_: Pembersihan mendadak saat disk penuh mengabaikan batas retensi hukum dan salinan cloud.
- [KEY] `opt_3`: **EN:** Delete expired data across active stores, cloud replicas, and vendor links. | **ID:** Hapus data kedaluwarsa di penyimpanan aktif, replika cloud, dan tautan vendor.
  - _Rationale EN_: Correct: Partial local removal leaves sensitive copies exposed; deletion policies should cover cloud replicas, third parties, and backup schedules.
  - _Rationale ID_: Benar: Penghapusan lokal saja meninggalkan salinan sensitif; kebijakan harus mencakup replika cloud, pihak ketiga, dan jadwal cadangan.

- **Explanation (EN)**: Information deletion reduces unnecessary exposure by removing expired information from primary systems, cloud replicas, and third-party transfers according to defined retention periods and legal obligations (using logical expiry on immutable backups where direct erasure is impractical).
- **Explanation (ID)**: Penghapusan informasi menurunkan eksposur risiko dengan memusnahkan data yang habis masa retensinya di sistem utama, replika cloud, dan penyimpanan pihak ketiga.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0020 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: An energy grid utility deploys identical monitoring gateways across 18 substations, yet within months field technicians disable unused-service blocks differently on half the units without tracking changes. Which configuration-management practice addresses this drift?
- **ID Stem**: Utilitas jaringan energi memasang gateway pemantauan identik di 18 gardu, namun dalam beberapa bulan teknisi lapangan menonaktifkan pemblokiran layanan secara berbeda di separuh unit tanpa pencatatan. Praktik manajemen konfigurasi mana yang mengatasi penyimpangan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Baseline Configuration & Drift Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Keep hardened baselines, control changes, and check settings for drift. | **ID:** Jaga baseline aman, kendalikan perubahan, dan cek penyimpangan setelan.
  - _Rationale EN_: Correct: Standard baselines paired with change control and periodic verification detect and remediate configuration drift.
  - _Rationale ID_: Benar: Baseline standar disertai kontrol perubahan dan verifikasi berkala mendeteksi serta memulihkan penyimpangan konfigurasi.
- [   ] `opt_1`: **EN:** Let each technician create personal gateway templates. | **ID:** Izinkan tiap teknisi membuat templat gateway pribadi.
  - _Rationale EN_: Fragmented local templates amplify inconsistency, misconfiguration exposure, and support effort.
  - _Rationale ID_: Templat lokal yang terpecah memperbesar inkonsistensi, risiko salah konfigurasi, dan beban dukungan.
- [   ] `opt_2`: **EN:** Disable remote baseline scans because reading configuration files slightly increases CPU activity. | **ID:** Nonaktifkan pemindaian baseline jarak jauh karena pembacaan file konfigurasi sedikit menaikkan beban CPU.
  - _Rationale EN_: Eliminating visibility hides unauthorized drift until an outage or intrusion occurs.
  - _Rationale ID_: Menghilangkan visibilitas menyembunyikan penyimpangan sampai terjadi gangguan atau intrusi.
- [   ] `opt_3`: **EN:** Print factory setup sheets once during commissioning and store them inside a locked head-office cabinet. | **ID:** Cetak lembar pengaturan pabrik sekali saat instalasi lalu simpan di lemari terkunci kantor pusat.
  - _Rationale EN_: Static archived sheets do not prevent or detect live configuration drift in the field.
  - _Rationale ID_: Lembar cetak statis tidak mencegah maupun mendeteksi penyimpangan konfigurasi aktif di lapangan.

- **Explanation (EN)**: ISO/IEC 27001:2022 emphasizes configuration management: establishing secure baselines for hardware, software, services, and networks, documenting changes, controlling privileges, and regularly checking for drift.
- **Explanation (ID)**: ISO/IEC 27001:2022 menekankan manajemen konfigurasi: menetapkan baseline aman, mendokumentasikan perubahan, membatasi hak ubah, dan memantau penyimpangan secara rutin.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0021 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A city council enables DNS and proxy web filtering after several clerks accidentally clicked disguised links in fake supplier invoices. What is the primary security objective of web filtering in this environment?
- **ID Stem**: Sebuah pemerintah kota mengaktifkan penyaringan web berbasis DNS dan proxy setelah beberapa pegawai tak sengaja mengeklik tautan tersamar pada faktur pemasok palsu. Apa tujuan keamanan utama penyaringan web tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Network Access Filtering & Malware Avoidance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Accelerating large video downloads by bypassing TLS certificate checks on outbound links. | **ID:** Mempercepat unduhan video besar dengan melewati pemeriksaan sertifikat TLS pada tautan keluar.
  - _Rationale EN_: Bypassing TLS validation weakens security and defeats safe inspection.
  - _Rationale ID_: Melewati validasi TLS melemahkan keamanan dan merusak fungsi inspeksi aman.
- [KEY] `opt_1`: **EN:** Curbing exposure to phishing, malware, and risky sites before downloads occur. | **ID:** Menekan paparan situs phishing, malware, dan berisiko sebelum unduhan terjadi.
  - _Rationale EN_: Correct: Blocking known malicious and high-risk external domains cuts off drive-by malware, credential phishing, and C2 callbacks.
  - _Rationale ID_: Benar: Memblokir domain berbahaya dan berisiko tinggi memutus unduhan malware, phishing kredensial, serta koneksi C2.
- [   ] `opt_2`: **EN:** Guaranteeing that internal paper records remain readable during power-grid blackouts. | **ID:** Menjamin dokumen kertas internal tetap terbaca ketika terjadi pemadaman listrik jaringan.
  - _Rationale EN_: Web filtering operates on network traffic and has no bearing on physical paper resilience.
  - _Rationale ID_: Penyaringan web bekerja pada lalu lintas jaringan dan tidak berkaitan dengan ketahanan arsip kertas.
- [   ] `opt_3`: **EN:** Replacing employee password hygiene and multi-factor authentication on email portals. | **ID:** Menggantikan kebersihan kata sandi pegawai serta autentikasi multifaktor pada portal email.
  - _Rationale EN_: Web filtering complements identity and endpoint controls rather than replacing authentication.
  - _Rationale ID_: Penyaringan web melengkapi kontrol identitas dan endpoint, bukan menggantikan autentikasi.

- **Explanation (EN)**: Web filtering reduces exposure to malicious content—phishing pages, exploit kits, illegal or high-risk destinations, and command-and-control sites—as part of defense in depth alongside awareness and endpoint protection.
- **Explanation (ID)**: Penyaringan web mengurangi paparan konten berbahaya seperti phishing, malware, dan server kendali sebagai bagian dari pertahanan berlapis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0022 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: A shipping company’s cargo-tracking system requires a Recovery Point Objective (RPO) of 4 hours and a Recovery Time Objective (RTO) of 4 hours. Currently, snapshots run every 12 hours, and the latest full restore test took 6.5 hours from failure to live traffic. What are the worst-case RPO and RTO gaps?
- **ID Stem**: Sistem pelacakan kargo perusahaan pelayaran menargetkan Recovery Point Objective (RPO) 4 jam dan Recovery Time Objective (RTO) 4 jam. Saat ini cadangan berjalan tiap 12 jam, dan uji pemulihan penuh terakhir memakan waktu 6,5 jam hingga layanan aktif kembali. Berapakah kesenjangan RPO terburuk dan RTO sistem tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning — Backup, Redundancy, RPO & RTO | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** RPO gap of 2.0 hours and RTO gap of 2.5 hours. | **ID:** Kesenjangan RPO 2,0 jam dan kesenjangan RTO 2,5 jam.
  - _Rationale EN_: Using a 6-hour average interval understates worst-case exposure, which occurs right before the 12-hour mark.
  - _Rationale ID_: Memakai rata-rata 6 jam mengecilkan risiko terburuk yang terjadi tepat sebelum jadwal cadangan ke-12.
- [   ] `opt_1`: **EN:** Zero RPO gap because backups succeed automatically, and a 2.5-hour RTO gap. | **ID:** Kesenjangan RPO nol karena cadangan berhasil otomatis, dan kesenjangan RTO 2,5 jam.
  - _Rationale EN_: Successful jobs occurring every 12 hours still lose up to 12 hours of recent transactions, violating a 4-hour RPO.
  - _Rationale ID_: Cadangan yang sukses tiap 12 jam tetap berpotensi menghilangkan hingga 12 jam transaksi, melanggar RPO 4 jam.
- [KEY] `opt_2`: **EN:** RPO gap of 8.0 hours and RTO gap of 2.5 hours. | **ID:** Kesenjangan RPO 8,0 jam dan kesenjangan RTO 2,5 jam.
  - _Rationale EN_: Correct: 12h interval minus 4h target leaves an 8.0h data-loss gap; 6.5h restore minus 4h target leaves a 2.5h downtime gap.
  - _Rationale ID_: Benar: Interval 12 jam dikurangi target 4 jam menghasilkan celah RPO 8,0 jam; pulih 6,5 jam dikurangi 4 jam menghasilkan celah RTO 2,5 jam.
- [   ] `opt_3`: **EN:** RPO gap of 2.5 hours and RTO gap of 8.0 hours. | **ID:** Kesenjangan RPO 2,5 jam dan kesenjangan RTO 8,0 jam.
  - _Rationale EN_: This reverses the definitions of RPO (data age / backup interval) and RTO (downtime / restoration duration).
  - _Rationale ID_: Pilihan ini membalik definisi RPO (umur data/interval cadangan) dan RTO (lama gangguan/pemulihan).

- **Explanation (EN)**: Redundancy and tested backups must match business targets. Backup frequency drives worst-case RPO (12h − 4h = 8.0h gap), while end-to-end restoration speed drives RTO (6.5h − 4h = 2.5h gap). Both require architecture or scheduling improvements.
- **Explanation (ID)**: Redundansi dan uji cadangan harus selaras target bisnis. Frekuensi cadangan menentukan RPO terburuk (celah 8,0 jam), sedangkan kecepatan pemulihan menentukan RTO (celah 2,5 jam).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0023 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: A regional telecom carrier connects lobby guest Wi-Fi, employee laptops, billing databases, and core network-management consoles onto one flat VLAN so technicians avoid firewall tickets. Why should architects prioritize segregating these groups?
- **ID Stem**: Operator telekomunikasi regional menyatukan Wi-Fi tamu lobi, laptop karyawan, basis data penagihan, dan konsol manajemen inti pada satu VLAN datar agar teknisi tak perlu tiket firewall. Mengapa arsitek perlu memprioritaskan segregasi kelompok ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Boundary Protection & Network Segregation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Splitting VLANs automatically encrypts unpatched billing software without applying server updates. | **ID:** Pemisahan VLAN otomatis mengenkripsi perangkat lunak penagihan usang tanpa perlu pembaruan server.
  - _Rationale EN_: Network segregation limits reachability rather than encrypting application payloads or patching flaws.
  - _Rationale ID_: Segregasi jaringan membatasi keterjangkauan, bukan mengenkripsi data aplikasi atau menambal celah.
- [   ] `opt_1`: **EN:** Separate zones eliminate the need to assign unique user credentials to billing administrators. | **ID:** Zona terpisah meniadakan kebutuhan kredensial pengguna unik bagi administrator penagihan.
  - _Rationale EN_: Defense in depth pairs network isolation with strong individual authentication and least privilege.
  - _Rationale ID_: Pertahanan berlapis memadukan isolasi jaringan dengan autentikasi individual dan hak akses minimum.
- [   ] `opt_2`: **EN:** Network segmentation exists mainly to prevent guest users from printing spreadsheets on lobby printers. | **ID:** Segmentasi jaringan bertujuan terutama mencegah tamu mencetak spreadsheet di printer lobi.
  - _Rationale EN_: While guest printers may sit isolated, the central goal is protecting critical information systems from unauthorized access.
  - _Rationale ID_: Meski printer tamu bisa diisolasi, tujuan utama adalah melindungi sistem informasi kritis dari akses tak sah.
- [KEY] `opt_3`: **EN:** Trust-zone isolation restricts lateral movement so one guest or laptop compromise cannot reach core systems. | **ID:** Isolasi zona kepercayaan membatasi gerak lateral sehingga kompromi tamu atau laptop tidak menjangkau sistem inti.
  - _Rationale EN_: Correct: Grouping services by security level and restricting inter-zone traffic contains breaches and protects sensitive core assets.
  - _Rationale ID_: Benar: Pengelompokan berdasarkan tingkat keamanan beserta penyaringan antar-zona menahan dampak insiden dan melindungi aset inti.

- **Explanation (EN)**: Segregating networks separates groups of information services, users, and systems based on risk and trust—shrinking attack surfaces, containing malware propagation, and enforcing least-privilege traffic flows.
- **Explanation (ID)**: Segregasi jaringan memisahkan layanan, pengguna, dan sistem sesuai tingkat risiko guna memperkecil permukaan serangan serta mencegah pergerakan lateral.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0024 — architecture_eng | L2 (Apply / conceptual)

- **EN Stem**: Inspecting a new biotech facility, the security officer notices unbadged delivery couriers walk straight past unlocked server racks beneath exposed overhead fiber trunks. Which set of Annex A physical controls addresses these exposures?
- **ID Stem**: Saat meninjau fasilitas bioteknologi baru, petugas keamanan mendapati kurir tanpa kartu akses berjalan tepat di samping rak server terbuka di bawah jalur kabel serat optik yang terekspos. Rangkaian kontrol fisik Lampiran A mana yang menangani paparan tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Physical Access, Siting & Transmission Cabling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Clear perimeters, escorted badge entry, locked racks, and protected cabling. | **ID:** Perimeter jelas, masuk berkartu didampingi, rak terkunci, dan kabel terlindungi.
  - _Rationale EN_: Correct: Layered physical barriers protect against tailgating, direct hardware theft, eavesdropping, and accidental cable cuts.
  - _Rationale ID_: Benar: Lapisan penghalang fisik mencegah akses tanpa izin, pencurian perangkat, penyadapan, maupun kerusakan kabel tak disengaja.
- [   ] `opt_1`: **EN:** Stronger complex-password prompts on employee laptops inside the administrative front reception. | **ID:** Aturan kata sandi yang lebih rumit pada laptop karyawan di meja resepsionis depan.
  - _Rationale EN_: Logical passwords cannot stop a visitor from unplugging servers or tapping exposed fiber.
  - _Rationale ID_: Kata sandi logis tidak mencegah pengunjung mencabut kabel server atau menyadap serat optik terbuka.
- [   ] `opt_2`: **EN:** Install a welcome sign near the unlocked server racks. | **ID:** Pasang papan sambutan dekat rak server terbuka.
  - _Rationale EN_: Passive signage lacks enforcement or deterrence without physical locks and entry controls.
  - _Rationale ID_: Papan imbauan pasif tidak menegakkan akses tanpa kunci fisik maupun pengawasan pintu masuk.
- [   ] `opt_3`: **EN:** Leaving overhead fiber loose in corridors so repair crews finish splicing faster during outages. | **ID:** Membiarkan kabel serat optik terbuka di lorong agar teknisi lebih cepat menyambung saat gangguan.
  - _Rationale EN_: Unprotected cabling raises risk of intentional interception and accidental mechanical damage.
  - _Rationale ID_: Kabel yang tidak terlindungi meningkatkan risiko penyadapan sengaja maupun kerusakan fisik.

- **Explanation (EN)**: ISO/IEC 27001:2022’s Physical theme (14 controls) layers security perimeters, physical entry access, securing offices/facilities, equipment siting, supporting utilities, and power/data cabling protection.
- **Explanation (ID)**: Tema Fisik ISO/IEC 27001:2022 (14 kontrol) melapisi perimeter keamanan, kontrol masuk, pengamanan ruang kerja, penempatan perangkat, utilitas pendukung, dan perlindungan kabel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0025 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: At a bustling retail bank branch, loan officers leave signed mortgage folders face-up on open desks and keep credit-scoring monitors unlocked while stepping away to greet walk-in clients. Which practical measure best enforces clear desk and clear screen expectations?
- **ID Stem**: Di cabang bank ritel yang ramai, petugas kredit meninggalkan map hipotek bertanda tangan terbuka di meja dan layar skor kredit menyala tanpa kunci saat melayani nasabah lain. Langkah praktis mana yang paling tepat menegakkan kebijakan meja bersih dan layar bersih?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Session Lock & Unattended Workspace Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace drawers with open desk trays so branch managers visually spot missing folders quicker. | **ID:** Ganti laci dengan baki meja terbuka agar manajer cabang lebih cepat melihat map yang kurang.
  - _Rationale EN_: Open trays keep confidential loan documents exposed to casual viewing and theft.
  - _Rationale ID_: Baki terbuka justru memaparkan dokumen kredit rahasia pada pandangan bebas dan pencurian.
- [KEY] `opt_1`: **EN:** Lock unattended paper folders and set short automatic screen-lock timeouts. | **ID:** Kunci berkas kertas saat ditinggalkan dan atur kunci layar otomatis singkat.
  - _Rationale EN_: Correct: Physical lockaway removes unattended paper exposure, while short inactivity locks shield open digital sessions.
  - _Rationale ID_: Benar: Penyimpanan terkunci melindungi dokumen fisik, sedangkan kunci layar otomatis singkat mengamankan sesi digital aktif.
- [   ] `opt_2`: **EN:** Dim branch lobby lighting across customer counters. | **ID:** Redupkan lampu lobi di sekitar meja layanan nasabah.
  - _Rationale EN_: Dimming lights harms customer safety and does not prevent unauthorized access to active sessions.
  - _Rationale ID_: Meremangkan lampu mengganggu kenyamanan dan keselamatan tanpa mencegah akses ke sesi aktif.
- [   ] `opt_3`: **EN:** Disable password prompts after screensavers so returning officers resume loan entry instantaneously. | **ID:** Matikan permintaan kata sandi setelah screensaver agar petugas kembali bekerja lebih cepat.
  - _Rationale EN_: Screensavers without re-authentication offer zero protection against shoulder surfing or misuse.
  - _Rationale ID_: Screensaver tanpa autentikasi ulang tidak melindungi sesi dari penyalahgunaan orang lain.

- **Explanation (EN)**: Clear desk rules secure paper documents and removable media inside locked storage when unattended; clear screen rules enforce manual locking on departure plus automatic idle timeouts to prevent unauthorized viewing or actions.
- **Explanation (ID)**: Aturan meja bersih menyimpan dokumen fisik dan media lepas di tempat terkunci; aturan layar bersih menerapkan penguncian manual serta batas waktu otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0026 — architecture_eng | L5 (Synthesize / complex_case)

- **EN Stem**: An automotive parts supplier commissions an external software studio to write diagnostic firmware for braking sensors. The studio pushes compiled binaries straight into staging without disclosing libraries, allowing security reviews, or agreeing on vulnerability patch windows. How should the supplier redesign outsourced development controls?
- **ID Stem**: Pemasok suku cadang otomotif menugaskan studio eksternal menulis firmware diagnostik sensor rem. Studio mengunggah biner terkompilasi langsung ke staging tanpa daftar pustaka, izin tinjauan keamanan, maupun tenggat perbaikan kerentanan. Bagaimana pemasok harus merancang ulang kontrol pengembangan alih daya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Supply Chain & Outsourced Development Security | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask the external studio to self-certify security compliance via an informal quarterly slide summary. | **ID:** Minta studio eksternal menyatakan sendiri kepatuhan keamanannya melalui ringkasan presentasi kuartalan.
  - _Rationale EN_: Unverified self-attestations miss hidden vulnerabilities and malicious or outdated third-party packages.
  - _Rationale ID_: Pernyataan sepihak tanpa verifikasi melewatkan kerentanan tersembunyi serta pustaka pihak ketiga yang usang.
- [   ] `opt_1`: **EN:** Move external staging directly into factory production lines to cut duplicate hardware testing costs. | **ID:** Hubungkan staging eksternal langsung ke lini produksi pabrik guna memangkas biaya uji perangkat keras ganda.
  - _Rationale EN_: Removing isolation between external builds and production magnifies tampering and outage impact.
  - _Rationale ID_: Menghapus isolasi antara hasil vendor dan produksi memperbesar risiko sabotase serta gangguan operasional.
- [KEY] `opt_2`: **EN:** Mandate contractual security specs, SBOM disclosure, independent testing gates, and remediation SLAs before acceptance. | **ID:** Tetapkan syarat keamanan kontraktual, transparansi SBOM, gerbang uji independen, dan SLA perbaikan sebelum serah terima.
  - _Rationale EN_: Correct: Outsourced engineering needs clear security criteria, supply-chain visibility, verified testing, and binding patch duties prior to release.
  - _Rationale ID_: Benar: Pengembangan alih daya membutuhkan kriteria keamanan jelas, visibilitas pustaka, pengujian terverifikasi, serta kewajiban perbaikan sebelum rilis.
- [   ] `opt_3`: **EN:** Accept compiled binaries without inspection provided the studio carries basic commercial liability insurance. | **ID:** Terima biner terkompilasi tanpa inspeksi asalkan studio memiliki asuransi tanggung jawab komersial dasar.
  - _Rationale EN_: Insurance softens financial loss afterward but fails to verify safe firmware or prevent recalls.
  - _Rationale ID_: Asuransi meringankan kerugian finansial belakangan namun tidak memastikan keamanan firmware atau mencegah penarikan produk.

- **Explanation (EN)**: When software or firmware development is outsourced, organizations retain oversight by specifying security requirements up front, tracking third-party components, verifying code and binaries via acceptance testing, and establishing patch and licensing agreements.
- **Explanation (ID)**: Pada pengembangan perangkat lunak alih daya, organisasi tetap mengawasi lewat spesifikasi keamanan awal, inventaris komponen, uji penerimaan independen, dan kontrak perbaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0027 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: Before giving temporary billing staff access to electronic health records, why does the ISO/IEC 27001:2022 People theme pair background screening with signed employment terms, awareness briefings, and a disciplinary process?
- **ID Stem**: Sebelum memberi staf penagihan sementara akses ke rekam medis elektronik, mengapa tema SDM ISO/IEC 27001:2022 memadukan penyaringan latar belakang dengan perjanjian kerja, pengarahan kesadaran, dan proses disipliner?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Personnel Security & Workforce Screening | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** To replace firewall rules and database encryption with signed human-resources paperwork. | **ID:** Untuk menggantikan aturan firewall dan enkripsi basis data dengan dokumen administrasi kepegawaian.
  - _Rationale EN_: People controls complement technological safeguards; they cannot substitute for technical defenses.
  - _Rationale ID_: Kontrol SDM melengkapi perlindungan teknologi, bukan menggantikan pertahanan teknis.
- [   ] `opt_1`: **EN:** To collect invasive personal data beyond what local labor and privacy statutes allow. | **ID:** Untuk mengumpulkan data pribadi secara berlebihan melampaui izin hukum ketenagakerjaan dan privasi.
  - _Rationale EN_: Screening must stay proportionate to role risk and comply with applicable laws and regulations.
  - _Rationale ID_: Penyaringan harus proporsional terhadap risiko jabatan dan patuh pada hukum yang berlaku.
- [   ] `opt_2`: **EN:** To guarantee zero human mistakes across busy hospital shifts after onboarding week concludes. | **ID:** Untuk menjamin tidak ada kesalahan manusia sepanjang jadwal shift rumah sakit usai pekan orientasi.
  - _Rationale EN_: Human error cannot be driven to zero; controls reduce likelihood and reinforce consistent response.
  - _Rationale ID_: Kesalahan manusia tidak dapat dinolkan; kontrol menekan peluang terjadinya dan memastikan respons konsisten.
- [KEY] `opt_3`: **EN:** Verify suitability, clarify duties, build awareness, and handle breaches fairly. | **ID:** Uji kelayakan, jelaskan tugas, bangun kesadaran, dan tindak pelanggaran secara adil.
  - _Rationale EN_: Correct: Combined pre- and during-employment controls align people risks proportionally with the sensitivity of assigned roles.
  - _Rationale ID_: Benar: Kontrol sebelum dan selama bekerja menyelaraskan risiko manusia secara proporsional dengan sensitivitas peran.

- **Explanation (EN)**: ISO/IEC 27001:2022’s People theme contains 8 controls covering screening, terms and conditions of employment, awareness/education/training, disciplinary processes, post-employment duties, confidentiality agreements, remote working, and event reporting.
- **Explanation (ID)**: Tema SDM ISO/IEC 27001:2022 terdiri atas 8 kontrol yang mencakup penyaringan, syarat kerja, kesadaran, proses disipliner, pasca-kerja, kerahasiaan, kerja jarak jauh, dan pelaporan kejadian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0028 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A biotech lab invites an external genomics consultant back to review proprietary vaccine trials. Legal finds the consultant’s previous non-disclosure agreement expired two years ago and contained no post-engagement confidentiality clause. What should happen before sharing trial datasets?
- **ID Stem**: Laboratorium bioteknologi mengundang kembali konsultan genomik eksternal untuk meninjau uji vaksin rahasia. Tim hukum mendapati perjanjian kerahasiaan lamanya kedaluwarsa dua tahun lalu tanpa klausul pasca-penugasan. Apa yang harus dilakukan sebelum membagikan data uji?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Third-Party Personnel Agreements & Confidentiality | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Sign a current NDA with scope and post-engagement terms before sharing data. | **ID:** Tanda tangani NDA terbaru berisi cakupan dan syarat pasca-tugas sebelum berbagi.
  - _Rationale EN_: Correct: Binding, current confidentiality obligations aligned with trial sensitivity must precede any disclosure.
  - _Rationale ID_: Benar: Kewajiban kerahasiaan yang mengikat dan mutakhir harus ditandatangani sebelum data sensitif dibagikan.
- [   ] `opt_1`: **EN:** Email trial spreadsheets now and request a signed NDA during next quarter’s invoicing cycle. | **ID:** Kirim spreadsheet uji coba sekarang lalu minta NDA ditandatangani saat penagihan kuartal depan.
  - _Rationale EN_: Sharing sensitive data before signing removes legal protection during the exposure window.
  - _Rationale ID_: Membagikan data sebelum penandatanganan menghilangkan perlindungan hukum selama masa paparan.
- [   ] `opt_2`: **EN:** Reuse the expired contract verbatim because prior trust implies perpetual secrecy automatically. | **ID:** Gunakan kembali kontrak kedaluwarsa karena kepercayaan lama otomatis menjamin kerahasiaan selamanya.
  - _Rationale EN_: Expired agreements without survival clauses leave obligations unenforceable or ambiguous.
  - _Rationale ID_: Kontrak yang sudah berakhir tanpa klausul keberlanjutan menyisakan celah hukum.
- [   ] `opt_3`: **EN:** Rely on verbal reminders at project kickoff instead. | **ID:** Cukup beri pengingat lisan saat pembukaan proyek.
  - _Rationale EN_: Verbal reminders lack verifiable terms and evidentiary weight compared with signed agreements.
  - _Rationale ID_: Pengingat lisan tidak memiliki ketentuan terukur maupun kekuatan bukti seperti perjanjian tertulis.

- **Explanation (EN)**: Confidentiality or non-disclosure agreements reflect the organization’s protection needs, must be signed before access to sensitive information, remain enforceable after engagement ends, and undergo regular review as conditions change.
- **Explanation (ID)**: Perjanjian kerahasiaan (NDA) mencerminkan kebutuhan perlindungan organisasi, wajib ditandatangani sebelum akses diberikan, tetap berlaku setelah penugasan selesai, dan ditinjau berkala.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0029 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A media agency lets campaign editors work from coffee shops and shared coworking spaces using agency laptops lacking full-disk encryption, screen privacy filters, or encrypted VPN tunnels. Which bundle of safeguards best addresses remote-working risk?
- **ID Stem**: Agensi media mengizinkan editor kampanye bekerja dari kafe dan ruang kerja bersama memakai laptop perusahaan tanpa enkripsi disk penuh, filter privasi layar, maupun terowongan VPN terenkripsi. Paket pengamanan mana yang paling efektif mengatasi risiko kerja jarak jauh?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Remote Access & Endpoint Safeguards | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Collect monthly signed receipts listing cafe names instead of hardening corporate laptop settings. | **ID:** Kumpulkan catatan bulanan nama kafe tanpa memperkuat pengaturan keamanan laptop perusahaan.
  - _Rationale EN_: Location logs do not prevent interception or unauthorized reading of local files.
  - _Rationale ID_: Catatan lokasi tidak mencegah penyadapan atau pembacaan file lokal saat perangkat hilang.
- [KEY] `opt_1`: **EN:** Use disk encryption, MFA with encrypted remote access, and privacy filters. | **ID:** Pakai enkripsi disk, MFA dengan akses terenkripsi, dan filter privasi layar.
  - _Rationale EN_: Correct: Combined device, network, identity, and visual safeguards protect data outside controlled office perimeters.
  - _Rationale ID_: Benar: Kombinasi perlindungan perangkat, jaringan, identitas, dan visual menjaga data di luar kantor.
- [   ] `opt_2`: **EN:** Ban remote editors from charging laptops near public outlets while skipping encryption and MFA. | **ID:** Larang editor jarak jauh mengisi daya di stopkontak umum tanpa menambahkan enkripsi maupun MFA.
  - _Rationale EN_: Outlet bans miss far larger theft, interception, and credential-compromise risks.
  - _Rationale ID_: Larangan stopkontak mengabaikan risiko pencurian perangkat, penyadapan jaringan, dan kompromi kredensial.
- [   ] `opt_3`: **EN:** Ask staff to sit against cafe walls on open Wi-Fi. | **ID:** Minta staf duduk dekat dinding saat memakai Wi-Fi terbuka.
  - _Rationale EN_: Wall seating may curb shoulder surfing but leaves unencrypted Wi-Fi traffic and stolen drives exposed.
  - _Rationale ID_: Duduk dekat dinding tidak melindungi lalu lintas Wi-Fi tak terenkripsi atau risiko laptop hilang.

- **Explanation (EN)**: Remote working controls protect data processed outside office perimeters—combining endpoint disk encryption, authenticated VPN/zero-trust access, MFA, patched devices, physical care against theft, and visual privacy practices.
- **Explanation (ID)**: Kontrol kerja jarak jauh melindungi data di luar gedung kantor melalui enkripsi disk, akses jarak jauh terenkripsi, MFA, perawatan perangkat, dan perlindungan privasi visual.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0030 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Nine months after transferring from finance operations to marketing analytics at a cloud startup, an employee discovers they can still approve vendor payouts in the billing portal alongside their new analytics dashboards. What identity-lifecycle weakness caused this?
- **ID Stem**: Sembilan bulan setelah pindah dari operasi keuangan ke analitik pemasaran di startup cloud, seorang karyawan mendapati ia masih bisa menyetujui pembayaran vendor di portal penagihan di samping dasbor analitik barunya. Kelemahan siklus hidup identitas mana yang menyebabkan hal ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Account Management & Access Reviews | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Shorten idle timeouts on the analytics dashboard. | **ID:** Perpendek batas waktu diam pada dasbor analitik.
  - _Rationale EN_: Idle session timeouts do not revoke standing backend authorization on legacy portals.
  - _Rationale ID_: Batas waktu sesi diam tidak mencabut otorisasi permanen pada portal keuangan lama.
- [   ] `opt_1`: **EN:** Requiring line-manager sign-off before adding new employees to shared team collaboration spaces. | **ID:** Mewajibkan persetujuan manajer sebelum menambahkan karyawan baru ke ruang kolaborasi tim.
  - _Rationale EN_: Pre-approval strengthens onboarding; the defect here occurred when old roles remained unrevoked.
  - _Rationale ID_: Persetujuan awal memperkuat onboarding; kelemahan di sini adalah peran lama yang belum dicabut.
- [KEY] `opt_2`: **EN:** Missing mover access updates and periodic reviews letting old rights linger. | **ID:** Tidak adanya pembaruan akses mutasi dan tinjauan berkala atas hak lama.
  - _Rationale EN_: Correct: Prompt revocation of obsolete permissions during internal role transfers prevents privilege creep and separation-of-duties conflicts.
  - _Rationale ID_: Benar: Pencabutan izin lama saat mutasi internal mencegah penumpukan hak akses (privilege creep) serta konflik pemisahan tugas.
- [   ] `opt_3`: **EN:** Overly frequent user-access reviews removing essential analytics roles every quarter. | **ID:** Tinjauan akses yang terlalu sering sehingga menghapus peran analitik penting setiap kuartal.
  - _Rationale EN_: Excessive retention of legacy billing rights indicates missing or ineffective reviews, not overly frequent ones.
  - _Rationale ID_: Bertahannya hak penagihan lama menandakan tinjauan tidak berjalan efektif, bukan terlalu sering.

- **Explanation (EN)**: Effective identity lifecycle management covers joiners (approved least-privilege provisioning), movers (removing old role access when changing jobs), and leavers (prompt deprovisioning), reinforced by periodic access reviews.
- **Explanation (ID)**: Pengelolaan siklus hidup identitas mencakup pendaftaran sesuai kebutuhan minimum, pencabutan hak lama saat mutasi (mover), pencabutan cepat saat berhenti (leaver), serta tinjauan berkala.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0031 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Three infrastructure engineers at an energy grid operator read daily email and browse vendor forums while permanently signed in to a shared domain-administrator account to save switching logins. Which control approach best reduces privileged-account risk?
- **ID Stem**: Tiga insinyur infrastruktur operator energi membaca email harian dan menjelajah forum vendor sembari terus masuk ke akun domain-administrator bersama agar tidak perlu berganti login. Pendekatan kontrol mana yang paling tepat menekan risiko akses istimewa?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Least Privilege & Privileged Account Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep the shared account active while requiring engineers to update a sticky note with current passwords. | **ID:** Pertahankan akun bersama aktif dengan catatan tempel berisi kata sandi terkini di ruang server.
  - _Rationale EN_: Shared passwords destroy individual accountability, and physical notes expose master credentials.
  - _Rationale ID_: Kata sandi bersama merusak akuntabilitas individu dan catatan fisik memaparkan kredensial utama.
- [   ] `opt_1`: **EN:** Rotate the shared admin password every two years. | **ID:** Ganti sandi admin bersama setiap dua tahun sekali.
  - _Rationale EN_: Infrequent rotation without MFA or individual logging leaves high-privilege compromises undetected.
  - _Rationale ID_: Rotasi jarang tanpa MFA dan log membuat penyalahgunaan hak istimewa sulit dideteksi.
- [   ] `opt_2`: **EN:** Restrict internet browsing solely on weekends while keeping domain-admin logins persistent on weekdays. | **ID:** Batasi penjelajahan web di akhir pekan sembari mempertahankan sesi domain-admin aktif sepanjang hari kerja.
  - _Rationale EN_: Most phishing and browsing exposure occurs during active weekday work hours.
  - _Rationale ID_: Sebagian besar paparan phishing justru terjadi pada jam kerja aktif hari biasa.
- [KEY] `opt_3`: **EN:** Use named accounts, separate admin roles, add MFA, and grant access just-in-time. | **ID:** Pakai akun unik, pisahkan peran admin, aktifkan MFA, dan beri akses sementara.
  - _Rationale EN_: Correct: Individual accountability, role separation, strong MFA, and temporary elevation curb malware blast radius and trace admin actions.
  - _Rationale ID_: Benar: Akuntabilitas individu, pemisahan peran, MFA kuat, serta elevasi sementara membatasi dampak malware dan melacak aksi admin.

- **Explanation (EN)**: Privileged access rights—such as admin, root, or superuser roles—must be restricted and closely managed: unique named identities, separation from routine email/browsing accounts, strong authentication, just-in-time approval, and audit logging.
- **Explanation (ID)**: Hak akses istimewa harus dibatasi ketat melalui identitas unik per orang, pemisahan dari akun kerja harian, autentikasi kuat, elevasi sementara, dan pencatatan audit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0032 — iam_network | L1 (Remember / conceptual)

- **EN Stem**: An edtech helpdesk assigns every new tutor the same predictable starter password sent via unencrypted group chat and forgets to prompt a change at first sign-in. Which core principle of authentication-information management is violated?
- **ID Stem**: Helpdesk edtech memberi setiap tutor baru kata sandi awal yang sama lewat obrolan grup tanpa enkripsi serta tidak meminta penggantian saat masuk pertama. Prinsip inti pengelolaan informasi autentikasi mana yang dilanggar?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Authenticator Management & Initial Allocation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Initial secrets must be unique, delivered safely, and changed on first login. | **ID:** Sandi awal harus unik, dikirim aman, dan wajib diubah saat masuk pertama.
  - _Rationale EN_: Correct: Shared predictable starter credentials sent in group channels expose accounts immediately before tutors take ownership.
  - _Rationale ID_: Benar: Kredensial awal bersama yang dikirim di grup terbuka langsung memaparkan akun sebelum dipakai tutor.
- [   ] `opt_1`: **EN:** Passwords should be posted inside onboarding wikis so tutors avoid forgetting login codes. | **ID:** Kata sandi sebaiknya ditulis di wiki orientasi agar tutor tidak lupa kode masuk mereka.
  - _Rationale EN_: Publishing credentials on shared wikis makes accounts trivially accessible to anyone viewing the page.
  - _Rationale ID_: Memasang kredensial di wiki bersama membuat akun mudah diakses siapa pun yang melihat halaman.
- [   ] `opt_2`: **EN:** Reusing identical temporary passwords prevents support staff from handling lockouts effectively. | **ID:** Penggunaan ulang sandi sementara yang sama mencegah tim dukungan menangani penguncian akun.
  - _Rationale EN_: Reusing identical secrets causes account-takeover exposure; unique reset tokens streamline recovery safely.
  - _Rationale ID_: Sandi sementara seragam membuka risiko pengambilalihan akun; tautan reset unik jauh lebih aman.
- [   ] `opt_3`: **EN:** Authentication secrecy matters for IT servers rather than student-facing tutoring portals. | **ID:** Kerahasiaan autentikasi penting bagi server TI saja, bukan portal bimbingan belajar siswa.
  - _Rationale EN_: Student portals hold personal records and require strict credential handling too.
  - _Rationale ID_: Portal siswa menyimpan data pribadi sehingga tetap menuntut pengelolaan kredensial yang ketat.

- **Explanation (EN)**: Managing authentication information includes unique temporary secret allocation, secure delivery channels, mandatory change at first login, strong user-side secrecy, and modern protections such as MFA.
- **Explanation (ID)**: Pengelolaan informasi autentikasi mencakup pemberian kredensial awal yang unik, pengiriman aman, perubahan wajib saat login pertama, penjagaan kerahasiaan, dan MFA.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0033 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A port authority discovers harbor crews bought 22 cellular tablets and subscribed to an unapproved file-sync app outside IT records, leaving them unpatched with no assigned custodian. What foundational action restores asset governance?
- **ID Stem**: Otoritas pelabuhan mendapati kru dermaga membeli 22 tablet seluler dan berlangganan aplikasi sinkronisasi file tanpa persetujuan di luar catatan TI, tanpa pembaruan maupun penanggung jawab. Tindakan dasar mana yang memulihkan tata kelola aset?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Asset Inventory, Ownership & Acceptable Use | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Allow verbal approval for personal tablet apps. | **ID:** Cukup beri izin lisan untuk aplikasi pribadi di tablet.
  - _Rationale EN_: Uncontrolled personal software widens attack surfaces and breaches documented usage rules.
  - _Rationale ID_: Aplikasi pribadi tak terkendali memperluas permukaan serangan dan menyimpang dari aturan terdokumentasi.
- [KEY] `opt_1`: **EN:** Log devices and SaaS in the inventory, name owners, and apply acceptable-use rules. | **ID:** Catat perangkat dan SaaS di inventaris, tunjuk pemilik, dan terapkan aturan pakai.
  - _Rationale EN_: Correct: Complete inventories with accountable owners enable patching, classification, acceptable-use compliance, and safe retirement.
  - _Rationale ID_: Benar: Inventaris lengkap dengan pemilik jelas memungkinkan penambalan, klasifikasi, kepatuhan penggunaan, dan pemusnahan aman.
- [   ] `opt_2`: **EN:** Leave unregistered tablets off the inventory so total patching compliance percentages appear higher. | **ID:** Biarkan tablet tak terdaftar di luar inventaris agar persentase kepatuhan pembaruan tampak lebih tinggi.
  - _Rationale EN_: Excluding unmanaged assets distorts metrics while leaving real port exposure unaddressed.
  - _Rationale ID_: Mengabaikan aset tak terkelola memanipulasi angka metrik sambil membiarkan celah keamanan nyata.
- [   ] `opt_3`: **EN:** Assign collective ownership to every dock shift. | **ID:** Beri kepemilikan kolektif kepada setiap shift dermaga.
  - _Rationale EN_: Collective vague ownership blurs accountability when updates, loss reports, or reviews arise.
  - _Rationale ID_: Kepemilikan kolektif tanpa penanggung jawab jelas mengaburkan akuntabilitas saat terjadi kehilangan atau pembaruan.

- **Explanation (EN)**: Maintaining an accurate inventory of information and associated assets—paired with designated owners and clear acceptable-use rules—ensures every device, dataset, and cloud service receives appropriate protection throughout its lifecycle.
- **Explanation (ID)**: Inventaris informasi dan aset yang akurat disertai pemilik jelas serta kebijakan penggunaan yang dapat diterima memastikan setiap perangkat dan layanan SaaS terlindungi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0034 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: An insurance broker defines Public, Internal, and Confidential tiers in its handbook, yet outbound PDFs and email drafts carry no visual tags or metadata markers. Why is labeling paired directly with classification?
- **ID Stem**: Pialang asuransi menetapkan tingkat Publik, Internal, dan Rahasia dalam buku panduan, tetapi PDF dan draf email keluar tidak memiliki penanda visual maupun metadata. Mengapa pelabelan dipasangkan langsung dengan klasifikasi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Information Categorization & Security Marking | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Public files require the heaviest labels and strictest access approvals across the brokerage. | **ID:** Berkas Publik membutuhkan label terberat serta persetujuan akses paling ketat di perusahaan.
  - _Rationale EN_: Public information needs integrity oversight where relevant, not maximum confidentiality controls.
  - _Rationale ID_: Informasi Publik membutuhkan keutuhan jika relevan, bukan kontrol kerahasiaan tertinggi.
- [   ] `opt_1`: **EN:** Creating ten overlapping tier labels ensures interns classify casual memos more accurately. | **ID:** Membuat sepuluh tingkat label tumpang tindih membuat staf magang mengklasifikasikan memo lebih akurat.
  - _Rationale EN_: Excessively complex schemes confuse staff and drive inconsistent classification decisions.
  - _Rationale ID_: Skema yang terlalu rumit membingungkan staf dan memicu inkonsistensi pelabelan.
- [KEY] `opt_2`: **EN:** Labels mark each tier so staff and tools apply matching handling rules. | **ID:** Label menandai tingkat data agar staf dan alat menerapkan kontrol yang sesuai.
  - _Rationale EN_: Correct: Classification sets the rules, while visible or metadata labels make those rules recognizable during daily handling and DLP checks.
  - _Rationale ID_: Benar: Klasifikasi menetapkan aturan, sementara label visual atau metadata membuatnya dikenali saat dipakai sehari-hari dan diperiksa DLP.
- [   ] `opt_3`: **EN:** Labeling automatically encrypts paper printouts stored in unlocked office binders. | **ID:** Pelabelan secara otomatis mengenkripsi dokumen cetak yang tersimpan di map kantor terbuka.
  - _Rationale EN_: Labels guide proper storage and access; they do not encrypt physical paper.
  - _Rationale ID_: Label mengarahkan cara penyimpanan yang tepat, bukan mengenkripsi kertas fisik.

- **Explanation (EN)**: Classification categorizes information by legal obligation, value, criticality, and sensitivity; labeling operationalizes the scheme via headers, footers, watermarks, or metadata tags so humans and tools enforce matching controls.
- **Explanation (ID)**: Klasifikasi mengelompokkan informasi menurut nilai, sensitivitas, dan kewajiban hukum; pelabelan menerapkan skema itu lewat tanda visual atau metadata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0035 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Engineers at an automotive parts firm regularly exchange confidential brake-caliper CAD drawings with subcontractors using free consumer messaging apps and unencrypted email attachments. Which measure best enforces safe information transfer?
- **ID Stem**: Insinyur di perusahaan suku cadang otomotif rutin bertukar gambar CAD kaliper rem rahasia dengan subkontraktor lewat aplikasi pesan konsumen gratis dan lampiran email tanpa enkripsi. Langkah mana yang paling tepat menegakkan transfer informasi aman?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Protected Transmission & Channel Security | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rename CAD files to generic invoice titles so casual observers overlook drawing extensions. | **ID:** Ubah nama file CAD menjadi judul faktur umum agar orang lain mengabaikan ekstensi gambar.
  - _Rationale EN_: Security by obscurity fails against interception or misdirected file delivery.
  - _Rationale ID_: Menyamarkan nama file tidak mencegah penyadapan ataupun salah kirim kepada penerima keliru.
- [   ] `opt_1`: **EN:** Split drawings into smaller unencrypted emails. | **ID:** Pecah gambar ke email kecil tanpa enkripsi.
  - _Rationale EN_: Splitting unencrypted payloads neither protects confidentiality nor reduces interception exposure.
  - _Rationale ID_: Memecah pesan tak terenkripsi tidak melindungi kerahasiaan maupun mengurangi risiko penyadapan.
- [   ] `opt_2`: **EN:** Ask subcontractors to delete consumer-app chats voluntarily once annual manufacturing audits end. | **ID:** Minta subkontraktor menghapus obrolan aplikasi konsumen secara sukarela seusai audit tahunan.
  - _Rationale EN_: Relying on voluntary post-hoc deletion exposes CAD designs on unmanaged consumer cloud servers.
  - _Rationale ID_: Penghapusan sukarela membiarkan desain CAD tersimpan di server aplikasi konsumen yang tak terkelola.
- [KEY] `opt_3`: **EN:** Use encrypted portals, verify recipients, and sign mutual transfer terms. | **ID:** Pakai portal terenkripsi, verifikasi penerima, dan sepakati syarat transfer.
  - _Rationale EN_: Correct: Approved channels, encryption in transit, recipient verification, and mutual handling terms shield blueprints end to end.
  - _Rationale ID_: Benar: Saluran resmi terenkripsi, verifikasi penerima, dan perjanjian penanganan bersama melindungi gambar CAD selama pengiriman.

- **Explanation (EN)**: Information transfer rules cover electronic, verbal, and physical exchanges—requiring approved encrypted transport, identity verification of senders/receivers, retention control, and clear agreements on handling responsibilities.
- **Explanation (ID)**: Aturan transfer informasi melindungi pertukaran elektronik, lisan, dan fisik melalui jalur terenkripsi resmi, verifikasi penerima, serta perjanjian tanggung jawab penanganan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0036 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: A shipping fleet reports two malware scares after crew members inserted personal USB drives found at overseas terminals into bridge workstation computers to print cargo lists. Which layered response best protects endpoints and removable media?
- **ID Stem**: Armada pelayaran melaporkan dua insiden malware setelah kru mencolokkan flash drive USB pribadi dari terminal luar negeri ke komputer anjungan untuk mencetak daftar kargo. Respons berlapis mana yang paling efektif melindungi endpoint dan media lepas?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Media Access Restriction & Endpoint Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Block unapproved USB ports, scan encrypted media, and brief shipboard crews. | **ID:** Blokir port USB asing, pindai media terenkripsi, dan latih kru kapal.
  - _Rationale EN_: Correct: Blocking unknown devices, scanning authorized encrypted transfers, and briefing crews break the malware and data-theft path.
  - _Rationale ID_: Benar: Memblokir perangkat asing, memindai media terenkripsi resmi, serta melatih kru memutus jalur masuk malware dan pencurian data.
- [   ] `opt_1`: **EN:** Encourage crews to format foreign USB drives directly on bridge PCs right before printing lists. | **ID:** Anjurkan kru memformat flash drive asing langsung di komputer anjungan sebelum mencetak daftar.
  - _Rationale EN_: Inserting an unknown drive into a live bridge workstation can trigger malicious payloads before formatting begins.
  - _Rationale ID_: Menancapkan USB asing ke PC anjungan langsung memicu muatan berbahaya sebelum proses format berjalan.
- [   ] `opt_2`: **EN:** Distribute colorful branded stickers reminding crews to label personal USB sticks before shifts. | **ID:** Bagikan stiker berwarna untuk mengingatkan kru memberi label pada USB pribadi sebelum bertugas.
  - _Rationale EN_: Stickers neither block infected media nor prevent sensitive manifests from leaving vessels unencrypted.
  - _Rationale ID_: Stiker tidak memblokir media terinfeksi maupun mencegah manifes sensitif dibawa keluar tanpa enkripsi.
- [   ] `opt_3`: **EN:** Pause bridge antivirus to speed manifest printing. | **ID:** Jeda antivirus anjungan agar cetak manifes lebih cepat.
  - _Rationale EN_: Turning off endpoint defense removes critical malware detection on safety-sensitive bridge hosts.
  - _Rationale ID_: Mematikan pertahanan endpoint menghilangkan deteksi malware penting pada komputer anjungan kapal.

- **Explanation (EN)**: Protecting user endpoint devices and removable media combines technical restrictions (disabling unnecessary USB mass storage, mandatory encryption, malware scanning) with clear rules on authorized media transfer and physical care.
- **Explanation (ID)**: Perlindungan endpoint dan media lepas memadukan pembatasan teknis (blokir USB liar, enkripsi wajib, pemindaian malware) dengan prosedur pemakaian media resmi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0037 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: During a telecom breach review, investigators discover core switches, identity servers, and firewalls run unauthenticated local clocks drifting up to 17 minutes apart, while legacy remote-management protocols stay exposed internally. Why do clock synchronization and network-service security belong together in remediation?
- **ID Stem**: Saat meninjau insiden telekomunikasi, investigator mendapati switch inti, server identitas, dan firewall memakai jam lokal tak terautentikasi yang melenceng hingga 17 menit, sementara protokol manajemen lama masih terbuka di jaringan internal. Mengapa sinkronisasi jam dan keamanan layanan jaringan harus ditangani bersama?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Time Stamps & Network Service Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disabling firewalls between management and user networks stops clock-drift alerts during shift changes. | **ID:** Menonaktifkan firewall antara jaringan manajemen dan pengguna menghentikan peringatan selisih waktu.
  - _Rationale EN_: Removing network controls worsens exposure without synchronizing clocks across devices.
  - _Rationale ID_: Menghapus firewall memperparah eksposur tanpa menyelaraskan jam antar perangkat.
- [KEY] `opt_1`: **EN:** Authenticated NTP aligns forensic logs while hardening removes weak protocols. | **ID:** NTP terautentikasi menyelaraskan log forensik dan menutup protokol lemah.
  - _Rationale EN_: Correct: Consistent trusted time lets SIEM correlate events and validate tokens, while secure network service baselines cut attack paths.
  - _Rationale ID_: Benar: Waktu tepercaya yang seragam memungkinkan korelasi SIEM dan validasi token, sementara pengamanan layanan menutup jalur serangan.
- [   ] `opt_2`: **EN:** Adjust server clocks manually once every quarter. | **ID:** Setel jam server secara manual setiap kuartal.
  - _Rationale EN_: Manual quarterly clock tweaks drift quickly and do nothing to encrypt or remove legacy protocols.
  - _Rationale ID_: Penyetelan manual cepat bergeser kembali dan tidak mengamankan protokol manajemen usang.
- [   ] `opt_3`: **EN:** Using public untrusted NTP pools over unauthenticated traffic removes spoofing risk on telecom switches. | **ID:** Memakai pool NTP publik tanpa autentikasi menghilangkan risiko pemalsuan waktu pada switch telekomunikasi.
  - _Rationale EN_: Unauthenticated external time sources can be spoofed or disrupted; reliable authenticated internal strata are preferred.
  - _Rationale ID_: Sumber waktu publik tak terautentikasi rentan dipalsukan; gunakan sumber waktu tepercaya yang terautentikasi.

- **Explanation (EN)**: Synchronizing clocks across systems to approved, authenticated time sources ensures accurate log correlation, certificate/token checks, and audit evidence. Defining security requirements for network services ensures only hardened, authorized protocols operate.
- **Explanation (ID)**: Sinkronisasi jam ke sumber waktu terautentikasi memastikan korelasi log, validasi token/sertifikat, serta keutuhan bukti, sementara pengamanan layanan jaringan menutup protokol berisiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0038 — iam_network | L5 (Evaluate / expert_judgment)

- **EN Stem**: A retail bank plans to auction 60 decommissioned branch laptops after running a quick file delete and simultaneously closes a contractor team’s project without tracking unreturned access badges or MFA tokens. Which decision protects confidentiality across both lifecycle endings?
- **ID Stem**: Bank ritel berencana melelang 60 laptop cabang pensiun setelah menghapus file secara cepat, sembari menutup proyek kontraktor tanpa melacak kartu akses dan token MFA yang belum kembali. Keputusan mana yang melindungi kerahasiaan pada kedua akhir siklus hidup tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Media Sanitization & Termination Asset Return | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Let departing contractors mail badges back whenever convenient while leaving door access active for 60 days. | **ID:** Biarkan kontraktor mengirim kartu akses saat sempat dengan akses pintu tetap aktif selama 60 hari.
  - _Rationale EN_: Active unreturned credentials invite unauthorized physical entry long after contracts end.
  - _Rationale ID_: Kredensial aktif yang tak dikembalikan membuka celah masuk fisik tanpa izin setelah kontrak berakhir.
- [   ] `opt_1`: **EN:** Donate un-wiped drives to local schools after securing verbal assurances that recipients avoid inspecting data. | **ID:** Donasikan drive belum terhapus ke sekolah lokal dengan janji lisan agar penerima tidak memeriksa data.
  - _Rationale EN_: Verbal promises provide zero assurance against accidental or deliberate recovery of customer data.
  - _Rationale ID_: Janji lisan tidak memberi jaminan terhadap pemulihan data nasabah secara sengaja maupun tak sengaja.
- [KEY] `opt_2`: **EN:** Track full asset returns at offboarding and sanitize or destroy retired SSDs with documented verification before resale. | **ID:** Lacak pengembalian seluruh aset saat berhenti dan sanitasi atau musnahkan SSD pensiun dengan bukti verifikasi sebelum dijual.
  - _Rationale EN_: Correct: Verified return closes physical/credential paths, and NIST-aligned sanitization or destruction eliminates recoverable banking data.
  - _Rationale ID_: Benar: Bukti pengembalian menutup akses fisik/kredensial, sementara sanitasi atau pemusnahan terverifikasi menghapus sisa data perbankan.
- [   ] `opt_3`: **EN:** Proceed with auction sales after emptying recycle bins because modern SSDs erase deleted files instantaneously. | **ID:** Lanjutkan lelang setelah mengosongkan recycle bin karena SSD modern menghapus file secara instan.
  - _Rationale EN_: Quick deletes leave recoverable sectors intact; SSD wear-leveling demands dedicated sanitization or physical destruction.
  - _Rationale ID_: Hapus cepat menyisakan data yang bisa dipulihkan; SSD membutuhkan sanitasi khusus atau penghancuran fisik.

- **Explanation (EN)**: Secure lifecycle closure requires returning all organizational assets (hardware, tokens, badges, keys, manuals) upon termination or contract end, plus verified sanitization (cryptographic erase/purge) or physical destruction before media reuse or disposal.
- **Explanation (ID)**: Penutupan siklus hidup yang aman mewajibkan pengembalian seluruh aset saat kontrak/kerja berakhir serta sanitasi terverifikasi atau penghancuran fisik media sebelum dijual atau dibuang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0039 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: An automotive supplier owns a neat set of risk policies from planning meetings, yet daily server patching and vendor firewall edits happen informally with no acceptance criteria or change records. Which Clause 8.1 purpose is being missed?
- **ID Stem**: Pemasok otomotif memiliki kebijakan risiko rapi hasil rapat perencanaan, namun penambalan server harian dan perubahan firewall vendor dilakukan informal tanpa kriteria penerimaan maupun catatan. Tujuan Klausul 8.1 mana yang terlewat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Operational Execution & Process Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replacing executive management reviews with daily hallway updates from network technicians. | **ID:** Mengganti tinjauan manajemen eksekutif dengan laporan lisan harian dari teknisi jaringan.
  - _Rationale EN_: Management reviews belong to Clause 9.3 and are distinct from Clause 8.1 operational execution.
  - _Rationale ID_: Tinjauan manajemen berada pada Klausul 9.3 dan terpisah dari kendali operasional Klausul 8.1.
- [   ] `opt_1`: **EN:** Publishing confidential risk scores publicly so outside competitors benchmark patch speed. | **ID:** Mempublikasikan skor risiko rahasia ke umum agar pesaing dapat membandingkan kecepatan tambalan.
  - _Rationale EN_: Clause 8.1 protects operational control internally rather than disclosing sensitive risk metrics publicly.
  - _Rationale ID_: Klausul 8.1 fokus pada pengendalian proses internal, bukan membuka skor risiko sensitif ke publik.
- [   ] `opt_2`: **EN:** Eliminating change records whenever vendors verbally assure engineers an edit feels minor. | **ID:** Menghapus catatan perubahan setiap kali vendor menyatakan lisan bahwa perubahan bersifat kecil.
  - _Rationale EN_: Clause 8.1 requires controlling planned changes and retaining documented evidence that processes ran as intended.
  - _Rationale ID_: Klausul 8.1 menuntut pengendalian perubahan terencana dan bukti terdokumentasi bahwa proses berjalan sesuai rencana.
- [KEY] `opt_3`: **EN:** Set clear criteria, run planned controls consistently, and keep execution records. | **ID:** Tetapkan kriteria jelas, jalankan kontrol konsisten, dan simpan bukti operasi.
  - _Rationale EN_: Correct: Clause 8.1 turns documented plans into disciplined, repeatable execution covering internal and outsourced processes.
  - _Rationale ID_: Benar: Klausul 8.1 mengubah rencana terdokumentasi menjadi pelaksanaan disiplin yang dapat diulang, termasuk proses alih daya.

- **Explanation (EN)**: Clause 8.1 (Operational planning and control) ensures the processes needed to meet security requirements and implement risk treatment actions are planned, executed under clear criteria, controlled when changing, overseen when outsourced, and evidenced through records.
- **Explanation (ID)**: Klausul 8.1 memastikan proses pemenuhan persyaratan keamanan dan penanganan risiko dijalankan dengan kriteria jelas, perubahan terkendali, pengawasan alih daya, dan bukti memadai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0040 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: A city council’s security dashboard displays "1,420,000 firewall blocks this month" with no target threshold, no explanation of how blocks are counted, and nobody assigned to analyze trends. What Clause 9.1 redesign turns this figure into meaningful evaluation?
- **ID Stem**: Dasbor keamanan pemerintah kota menampilkan "1.420.000 pemblokiran firewall bulan ini" tanpa ambang target, penjelasan cara hitung, maupun analis yang ditugaskan membaca tren. Penataan ulang Klausul 9.1 mana yang mengubah angka itu menjadi evaluasi bermakna?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Performance Measurement & Continuous Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Specify what to measure, valid methods, cadence, and accountable reviewers. | **ID:** Tetapkan metrik, metode valid, jadwal analisis, serta peninjau bertanggung jawab.
  - _Rationale EN_: Correct: Meaningful evaluation compares reproducible metrics over time against objectives, linking directly to someone who interprets results.
  - _Rationale ID_: Benar: Evaluasi bermakna membandingkan metrik konsisten terhadap sasaran dan menunjuk pihak yang menafsirkan hasilnya.
- [   ] `opt_1`: **EN:** Increase font size on the firewall counter so executives feel reassured by high blocking totals. | **ID:** Perbesar ukuran huruf angka pemblokiran agar pimpinan merasa yakin dengan tingginya total blokir.
  - _Rationale EN_: Raw block volume alone measures noise, not control effectiveness or risk reduction.
  - _Rationale ID_: Volume blokir mentah hanya menunjukkan kebisingan lalu lintas, bukan efektivitas kontrol.
- [   ] `opt_2`: **EN:** Purge monthly counts right after printing slides. | **ID:** Hapus data bulanan segera setelah cetak presentasi.
  - _Rationale EN_: Removing historical data prevents trend analysis and violates documented-evidence expectations.
  - _Rationale ID_: Menghapus data historis menghilangkan analisis tren dan bukti kinerja terdokumentasi.
- [   ] `opt_3`: **EN:** Switch metrics every week so stakeholders view fresh charts without baseline comparisons. | **ID:** Ganti indikator setiap minggu agar pimpinan melihat grafik baru tanpa perbandingan baseline.
  - _Rationale EN_: Constantly changing definitions break comparability required for valid Clause 9.1 analysis.
  - _Rationale ID_: Mengubah definisi terus-menerus merusak keterbandingan data yang dibutuhkan pada Klausul 9.1.

- **Explanation (EN)**: Clause 9.1 specifies five essentials for performance evaluation: what to monitor/measure, methods for valid and comparable results, when monitoring happens, who performs it, and when/who analyzes and evaluates the results.
- **Explanation (ID)**: Klausul 9.1 menuntut penetapan apa yang diukur, metode yang valid, waktu pelaksanaan, pelaksana pengukuran, serta siapa dan kapan hasil dianalisis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0041 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: A new manager at an insurance broker asks why the company schedules internal ISMS audits before inviting an external certification body. What best explains the core purpose of internal auditing under Clause 9.2?
- **ID Stem**: Manajer baru di pialang asuransi bertanya mengapa perusahaan menjadwalkan audit ISMS internal sebelum mengundang lembaga sertifikasi eksternal. Penjelasan mana yang paling tepat mengenai tujuan inti audit internal pada Klausul 9.2?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Assurance & Internal Review Function | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace external certification surveillance permanently once internal staff finish a first checklist. | **ID:** Menggantikan audit pengawasan eksternal selamanya setelah staf internal menyelesaikan daftar periksa pertama.
  - _Rationale EN_: Internal audits complement—rather than abolish—third-party certification audits if certified.
  - _Rationale ID_: Audit internal melengkapi, bukan menghapus, kewajiban audit sertifikasi pihak ketiga.
- [KEY] `opt_1`: **EN:** Provide objective feedback confirming the ISMS conforms to requirements and operates effectively. | **ID:** Memberi umpan balik objektif guna memastikan ISMS sesuai persyaratan dan berjalan efektif.
  - _Rationale EN_: Correct: Independent internal audits test conformity and real-world effectiveness so gaps are addressed early.
  - _Rationale ID_: Benar: Audit internal independen menguji kesesuaian dan efektivitas nyata sehingga celah dapat diperbaiki sejak dini.
- [   ] `opt_2`: **EN:** Assign personal fines to staff members whenever administrative errors appear in backup folders. | **ID:** Menjatuhkan denda pribadi kepada staf setiap kali ditemukan kekeliruan administrasi folder cadangan.
  - _Rationale EN_: Internal audits inspect system conformity and process effectiveness, not individual punishment.
  - _Rationale ID_: Audit internal memeriksa kesesuaian sistem dan efektivitas proses, bukan menghukum individu.
- [   ] `opt_3`: **EN:** Allow system administrators to self-approve their own firewall controls for faster sign-off. | **ID:** Mengizinkan administrator sistem menyetujui sendiri kontrol firewallnya demi tanda tangan lebih cepat.
  - _Rationale EN_: Objectivity and impartiality forbid auditors from auditing their own operational work.
  - _Rationale ID_: Objektivitas dan ketidakberpihakan melarang auditor memeriksa hasil pekerjaannya sendiri.

- **Explanation (EN)**: Under Clause 9.2, internal audits occur at planned intervals using impartial reviewers to confirm the ISMS conforms to internal and ISO/IEC 27001 requirements and is effectively implemented and maintained.
- **Explanation (ID)**: Berdasarkan Klausul 9.2, audit internal berkala oleh pihak independen memastikan ISMS sesuai persyaratan internal dan standar serta diterapkan secara efektif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0042 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: An edtech provider passes its annual review with zero major findings and meets its current MFA target. Leadership asks if improvement work can pause until a breach occurs. Which Clause 10.1 response aligns with ISO/IEC 27001:2022?
- **ID Stem**: Penyedia edtech lulus tinjauan tahunan tanpa temuan mayor dan mencapai target MFA saat ini. Pimpinan bertanya apakah upaya perbaikan boleh berhenti sampai ada insiden. Respons Klausul 10.1 mana yang selaras dengan ISO/IEC 27001:2022?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Continuous Improvement Cycle | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Retire monitoring dashboards so teams avoid spotting minor inefficiencies worth optimizing. | **ID:** Pensiunkan dasbor pemantauan agar tim tidak terganggu inefisiensi kecil yang perlu dioptimalkan.
  - _Rationale EN_: Removing visibility undermines both Clause 9.1 evaluation and Clause 10.1 improvement opportunities.
  - _Rationale ID_: Menghapus visibilitas melemahkan evaluasi Klausul 9.1 sekaligus peluang perbaikan Klausul 10.1.
- [   ] `opt_1`: **EN:** Treat continual improvement strictly as a synonym for correcting broken passwords after tickets. | **ID:** Anggap perbaikan berkelanjutan sebatas istilah lain untuk mereset kata sandi rusak setelah tiket masuk.
  - _Rationale EN_: Day-to-day password resets are routine operations, not strategic system-level improvement.
  - _Rationale ID_: Reset kata sandi rutin adalah operasi harian, bukan peningkatan strategis sistem manajemen.
- [KEY] `opt_2`: **EN:** Keep improving ISMS effectiveness as threats, tooling, and learner needs shift. | **ID:** Terus tingkatkan efektivitas ISMS seiring berubahnya ancaman dan kebutuhan.
  - _Rationale EN_: Correct: Continual improvement strengthens the system proactively rather than reacting solely to failures or incidents.
  - _Rationale ID_: Benar: Perbaikan berkelanjutan memperkuat sistem secara proaktif, bukan sekadar bereaksi sesudah insiden.
- [   ] `opt_3`: **EN:** Freeze security budgets for two years because zero findings imply permanent immunity. | **ID:** Bekukan anggaran keamanan selama dua tahun karena nol temuan berarti kekebalan permanen.
  - _Rationale EN_: Threats and software stacks evolve constantly, making stagnant defenses vulnerable over time.
  - _Rationale ID_: Ancaman dan teknologi terus berubah sehingga pertahanan yang stagnan cepat menjadi rentan.

- **Explanation (EN)**: Clause 10.1 requires continually improving the suitability, adequacy, and effectiveness of the ISMS—using review outputs, emerging threat trends, metrics, and user feedback proactively rather than waiting for failures.
- **Explanation (ID)**: Klausul 10.1 mewajibkan peningkatan berkelanjutan atas kesesuaian, kecukupan, dan efektivitas ISMS secara proaktif berdasarkan tren ancaman, metrik, dan umpan balik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0043 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: Three times in one quarter, a hospital IT team closes tickets for publicly readable image buckets simply by toggling the permission flag back to private. Why does Clause 10.2 consider this incomplete?
- **ID Stem**: Tiga kali dalam satu kuartal, tim TI rumah sakit menutup tiket bucket gambar yang terbuka ke publik hanya dengan mengembalikan setelan menjadi privat. Mengapa Klausul 10.2 menganggap tindakan tersebut belum lengkap?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Post-Incident Root Cause & Recurrence Prevention | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Closing cloud tickets requires waiting six months before locking any publicly exposed bucket. | **ID:** Penutupan tiket cloud mewajibkan penundaan enam bulan sebelum mengunci bucket yang terbuka.
  - _Rationale EN_: Immediate correction must happen right away to stop ongoing exposure, followed by root-cause work.
  - _Rationale ID_: Koreksi langsung wajib segera dijalankan guna menghentikan paparan, dilanjutkan analisis akar masalah.
- [   ] `opt_1`: **EN:** Keep public buckets if filenames use internal codes. | **ID:** Biarkan bucket publik jika nama file memakai kode internal.
  - _Rationale EN_: Obscure file names do not protect sensitive medical images on publicly exposed storage.
  - _Rationale ID_: Penamaan internal tidak melindungi citra medis sensitif pada penyimpanan publik.
- [   ] `opt_2`: **EN:** Clause 10.2 applies strictly to printed policy binders rather than automated cloud configurations. | **ID:** Klausul 10.2 berlaku semata pada map kebijakan cetak, bukan konfigurasi cloud otomatis.
  - _Rationale EN_: Nonconformity and corrective action apply to every ISMS process and technical control.
  - _Rationale ID_: Ketidaksesuaian dan tindakan korektif berlaku bagi seluruh proses dan kontrol teknis ISMS.
- [KEY] `opt_3`: **EN:** Re-locking fixes the symptom while skipping root cause and template fixes. | **ID:** Mengunci ulang hanya koreksi gejala tanpa akar masalah dan perbaikan templat.
  - _Rationale EN_: Correct: Clause 10.2 demands both immediate containment/correction and corrective action removing root causes to stop recurrence.
  - _Rationale ID_: Benar: Klausul 10.2 menuntut koreksi cepat sekaligus tindakan korektif terhadap akar masalah agar kejadian serupa tidak terulang.

- **Explanation (EN)**: Under Clause 10.2, reacting to a nonconformity includes two distinct steps: (1) immediate correction to control and fix the symptom, and (2) corrective action—investigating root causes, checking if similar issues exist elsewhere, implementing fixes, and verifying effectiveness.
- **Explanation (ID)**: Berdasarkan Klausul 10.2, penanganan ketidaksesuaian mencakup koreksi langsung untuk menahan dampak serta tindakan korektif guna menghapus akar masalah agar tidak terulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0044 — secops_testing | L2 (Apply / conceptual)

- **EN Stem**: A fintech desk observes three items: (1) a single mistyped login attempt, (2) confirmed unauthorized transfer of customer data via an API flaw, and (3) a discovered unpatched web portal bug not yet exploited. Which pairing accurately classifies them?
- **ID Stem**: Tim fintech mengamati tiga hal: (1) satu salah ketik login, (2) perpindahan data pelanggan tanpa izin lewat celah API yang terkonfirmasi, dan (3) bug portal web belum tertambal yang belum dieksploitasi. Pengelompokan mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Events, Weaknesses, and Incident Definitions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** (1) Event, (2) Security incident, and (3) Information security weakness. | **ID:** (1) Kejadian, (2) Insiden keamanan, dan (3) Kelemahan keamanan informasi.
  - _Rationale EN_: Correct: Routine changes are events, confirmed harmful compromises are incidents, and exploitable flaws awaiting remediation are weaknesses.
  - _Rationale ID_: Benar: Perubahan rutin adalah event, kompromi berdampak nyata adalah insiden, dan celah yang belum dieksploitasi adalah kelemahan.
- [   ] `opt_1`: **EN:** (1) Incident, (2) Security weakness, and (3) Routine operational event. | **ID:** (1) Insiden, (2) Kelemahan keamanan, dan (3) Kejadian operasional rutin.
  - _Rationale EN_: A single mistyped password is not a confirmed incident, and active data theft exceeds a weakness.
  - _Rationale ID_: Satu salah ketik sandi bukan insiden, sementara pencurian data aktif melampaui status kelemahan.
- [   ] `opt_2`: **EN:** (1) Weakness, (2) Event, and (3) Information security incident. | **ID:** (1) Kelemahan, (2) Kejadian, dan (3) Insiden keamanan informasi.
  - _Rationale EN_: Confirmed unauthorized customer-data exfiltration constitutes an incident, not a benign event.
  - _Rationale ID_: Eksfiltrasi data pelanggan yang terkonfirmasi adalah insiden, bukan kejadian biasa.
- [   ] `opt_3`: **EN:** All three represent identical major incidents requiring immediate public press releases. | **ID:** Ketiganya adalah insiden mayor identik yang langsung memerlukan siaran pers publik.
  - _Rationale EN_: Treating normal typos and unexploited bugs as major breaches wastes response capacity and misleads management.
  - _Rationale ID_: Menyamakan salah ketik dan bug belum dieksploitasi dengan pelanggaran mayor menguras energi respons.

- **Explanation (EN)**: Clear terminology sharpens triage: events are observable occurrences (many benign), weaknesses are vulnerabilities or flawed settings that could be exploited, and incidents are unwanted/unexpected events likely to harm business operations or security.
- **Explanation (ID)**: Istilah yang jelas menajamkan triase: event adalah kejadian teramati, kelemahan adalah celah yang berpotensi disalahgunakan, dan insiden adalah kejadian berdampak negatif bagi keamanan atau operasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0045 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: After spotting unauthorized manifest edits on a port terminal, a junior technician immediately reboots the PC, drags suspect files onto a personal laptop without hashes, and skips documenting who handled the drive. What key evidence-collection safeguard was violated?
- **ID Stem**: Setelah menemukan perubahan manifes tanpa izin pada terminal pelabuhan, teknisi junior langsung me-restart PC, menyalin file ke laptop pribadi tanpa hash, dan tidak mencatat siapa yang memegang drive. Pengamanan bukti kunci mana yang dilanggar?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Evidence Gathering & Chain of Custody | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Focusing evidence rules strictly on damaged paper invoices while overlooking digital workstations. | **ID:** Memfokuskan aturan bukti semata pada faktur kertas rusak sambil mengabaikan komputer kerja digital.
  - _Rationale EN_: Digital artifacts require strict preservation and custody procedures just like physical items.
  - _Rationale ID_: Artefak digital membutuhkan prosedur pelestarian dan rantai penguasaan seketat bukti fisik.
- [KEY] `opt_1`: **EN:** Protect volatile data, make hashed forensic copies, and log chain of custody. | **ID:** Amankan data volatil, buat salinan ber-hash, dan catat rantai bukti.
  - _Rationale EN_: Correct: Rebooting wipes memory evidence, unhashed copies lose integrity proof, and unlogged handling breaks evidentiary admissibility.
  - _Rationale ID_: Benar: Restart menghapus bukti memori, salinan tanpa hash menghilangkan keutuhan, dan tanpa catatan serah terima merusak keabsahan bukti.
- [   ] `opt_2`: **EN:** Reinstall the OS promptly to keep the PC tidy. | **ID:** Pasang ulang OS segera agar PC terlihat rapi.
  - _Rationale EN_: Reinstalling wipes filesystem artifacts and destroys critical forensic indicators.
  - _Rationale ID_: Pemasangan ulang menghapus artefak sistem berkas dan merusak indikator forensik penting.
- [   ] `opt_3`: **EN:** Forwarding unverified suspect files over open group chat so multiple clerks offer quick opinions. | **ID:** Mengirim file tersangka tanpa verifikasi lewat obrolan grup terbuka agar banyak staf memberi opini.
  - _Rationale EN_: Broad distribution risks tampering, leaks sensitive manifests, and breaks custody tracking.
  - _Rationale ID_: Penyebaran luas berisiko mengubah data, membocorkan manifes, dan memutus rantai penguasaan.

- **Explanation (EN)**: Collecting credible evidence requires documented procedures covering volatile data preservation, write-protected acquisition, cryptographic hashes, sealed storage, and an unbroken chain-of-custody log.
- **Explanation (ID)**: Pengumpulan bukti tepercaya menuntut prosedur pelestarian data volatil, akuisisi aman ber-hash kriptografis, penyimpanan terlindungi, dan log rantai penguasaan yang utuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0046 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: A telecom operator pays for five external threat feeds but merely archives daily IP lists unread, failing to brief leadership on regional phishing campaigns or update firewall rules. How does ISO/IEC 27001:2022 frame effective threat intelligence?
- **ID Stem**: Operator telekomunikasi membayar lima umpan ancaman eksternal tetapi hanya mengarsipkan daftar IP harian tanpa dibaca, tidak memberi pengarahan phishing ke pimpinan maupun memperbarui firewall. Bagaimana ISO/IEC 27001:2022 membingkai intelijen ancaman yang efektif?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Threat Intelligence Analysis & Sharing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Sharing threat briefs strictly with external PR teams while isolating IT operations from warnings. | **ID:** Membagikan ringkasan ancaman hanya kepada tim humas sembari menjauhkan operasi TI dari peringatan.
  - _Rationale EN_: Defensive teams need timely tactical and operational threat indicators to adjust controls.
  - _Rationale ID_: Tim pertahanan membutuhkan indikator ancaman taktis dan operasional tepat waktu untuk menyesuaikan kontrol.
- [   ] `opt_1`: **EN:** Discontinuing internal vulnerability scans because external feeds already enumerate every internal flaw. | **ID:** Menghentikan pemindaian kerentanan internal karena umpan eksternal sudah memetakan seluruh celah internal.
  - _Rationale EN_: External threat intel complements—never replaces—knowing your own internal exposure and patches.
  - _Rationale ID_: Intelijen eksternal melengkapi, bukan menggantikan, pemindaian kerentanan aset internal.
- [KEY] `opt_2`: **EN:** Collecting and analyzing relevant threat information to produce actionable insights for risk and defensive choices. | **ID:** Mengumpulkan dan menganalisis info ancaman relevan menjadi wawasan terapan bagi keputusan risiko dan pertahanan.
  - _Rationale EN_: Correct: Raw feeds become intelligence once contextualized, validated, and applied across leadership planning, patching, and detection.
  - _Rationale ID_: Benar: Umpan mentah menjadi intelijen setelah dianalisis kontekstual dan diterapkan pada perencanaan, penambalan, serta deteksi.
- [   ] `opt_3`: **EN:** Buying the highest possible count of uncurated feeds so compliance checklists look impressive. | **ID:** Membeli sebanyak mungkin umpan tak terkurasi agar daftar periksa kepatuhan terlihat mengesankan.
  - _Rationale EN_: Uncurated volume adds alert fatigue without improving security posture or decisions.
  - _Rationale ID_: Volume mentah berlebih menambah kelelahan analis tanpa meningkatkan kualitas pertahanan.

- **Explanation (EN)**: Added in ISO/IEC 27001:2022, threat intelligence requires gathering and analyzing threat data (strategic, tactical, operational) relevant to the organization’s sector and stack, then turning insights into concrete mitigation actions.
- **Explanation (ID)**: Ditambahkan pada ISO/IEC 27001:2022, intelijen ancaman menuntut pengumpulan dan analisis data ancaman yang relevan guna menghasilkan keputusan mitigasi nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0047 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: A weekly vulnerability scan at a cloud startup flags 45 items, including a critical, actively exploited bug on the public customer-login gateway and 20 low-severity warnings on an isolated internal label printer. How should the team prioritize remediation?
- **ID Stem**: Pemindaian kerentanan mingguan di startup cloud menandai 45 temuan, termasuk celah kritis yang aktif dieksploitasi pada gateway login publik dan 20 peringatan ringan di printer label internal terisolasi. Bagaimana tim sebaiknya memprioritaskan perbaikan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Vulnerability Scanning & Risk-Based Flaw Remediation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Patch findings alphabetically by server hostname. | **ID:** Tambal temuan sesuai urutan abjad nama server.
  - _Rationale EN_: Alphabetical triage wastes urgent time on low-risk devices while active exploits stay open.
  - _Rationale ID_: Urutan abjad membuang waktu berharga pada perangkat berisiko rendah saat celah aktif masih terbuka.
- [   ] `opt_1`: **EN:** Patch all 20 printer warnings first to cut the open finding counter nearly in half by Friday. | **ID:** Tambal seluruh 20 peringatan printer terlebih dahulu agar jumlah temuan terbuka turun hampir separuh.
  - _Rationale EN_: Chasing raw ticket counts ignores severity and internet exposure of the critical login service.
  - _Rationale ID_: Mengejar jumlah tiket mengabaikan tingkat keparahan dan paparan internet pada layanan login kritis.
- [   ] `opt_2`: **EN:** Suppress the critical login alert until the next quarterly product-feature release window opens. | **ID:** Sembunyikan peringatan login kritis sampai jendela rilis fitur produk kuartal berikutnya terbuka.
  - _Rationale EN_: Deferring an actively exploited public flaw for months exposes customer accounts to compromise.
  - _Rationale ID_: Menunda perbaikan celah publik yang aktif dieksploitasi memaparkan akun pelanggan pada kompromi.
- [KEY] `opt_3`: **EN:** Patch the exposed login gateway first, with interim blocks while testing. | **ID:** Tambal gateway login publik dulu disertai blokir sementara selama uji coba.
  - _Rationale EN_: Correct: Exposure, active exploitation, and asset criticality drive priority, paired with compensating mitigation when immediate reboot waits.
  - _Rationale ID_: Benar: Paparan publik, eksploitasi aktif, dan kekritisan aset menentukan prioritas disertai mitigasi sementara.

- **Explanation (EN)**: Technical vulnerability management requires maintaining an accurate asset list, scanning regularly, evaluating exploitability and exposure (not raw counts), remediating within risk-aligned timelines, and deploying interim protections when vendor patches lag.
- **Explanation (ID)**: Manajemen kerentanan teknis memadukan inventaris aset, pemindaian rutin, prioritas berdasarkan risiko dan paparan, SLA tambalan, serta mitigasi sementara.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0048 — secops_testing | L4 (Evaluate / analytical)

- **EN Stem**: During campaign launch nights, a media agency’s egress link carries a sustained peak of 680 Gbps over an 800 Gbps circuit. Its capacity policy requires at least 25% reserve headroom to absorb bursts safely. What is current utilization, the overshoot above safe capacity, and the utilization if upgraded to 1,000 Gbps?
- **ID Stem**: Pada malam peluncuran kampanye, tautan keluar agensi media menanggung puncak berkelanjutan 680 Gbps pada jalur 800 Gbps. Kebijakan kapasitas menuntut ruang cadangan minimal 25% guna menyerap lonjakan dengan aman. Berapakah utilisasi saat ini, kelebihan di atas batas aman, dan utilisasi jika ditingkatkan ke 1.000 Gbps?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System Capacity Planning & Availability Headroom | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 85.0% current utilization, 80 Gbps over safe ceiling, dropping to 68.0% at 1,000 Gbps. | **ID:** Utilisasi 85,0%, kelebihan 80 Gbps di atas batas aman, turun menjadi 68,0% pada 1.000 Gbps.
  - _Rationale EN_: Correct: 680/800 = 85.0%; 75% of 800 = 600 Gbps (80 Gbps overshoot); 680/1,000 = 68.0% leaving 32.0% headroom.
  - _Rationale ID_: Benar: 680/800 = 85,0%; 75% dari 800 = 600 Gbps (kelebihan 80 Gbps); 680/1.000 = 68,0% dengan cadangan 32,0%.
- [   ] `opt_1`: **EN:** 85.0% current utilization, 120 Gbps over safe ceiling, dropping to 68.0% at 1,000 Gbps. | **ID:** Utilisasi 85,0%, kelebihan 120 Gbps di atas batas aman, turun menjadi 68,0% pada 1.000 Gbps.
  - _Rationale EN_: 120 Gbps is simply remaining free bandwidth (800 − 680), not the overshoot above the 600 Gbps threshold.
  - _Rationale ID_: 120 Gbps adalah sisa kapasitas bebas (800 − 680), bukan kelebihan di atas batas aman 600 Gbps.
- [   ] `opt_2`: **EN:** 75.0% current utilization, 80 Gbps over safe ceiling, dropping to 60.0% at 1,000 Gbps. | **ID:** Utilisasi 75,0%, kelebihan 80 Gbps di atas batas aman, turun menjadi 60,0% pada 1.000 Gbps.
  - _Rationale EN_: 680 ÷ 800 equals 85.0%, not 75.0%, and 680 ÷ 1,000 equals 68.0%, not 60.0%.
  - _Rationale ID_: 680 ÷ 800 sama dengan 85,0%, bukan 75,0%, dan 680 ÷ 1.000 sama dengan 68,0%, bukan 60,0%.
- [   ] `opt_3`: **EN:** 85.0% current utilization, 80 Gbps over safe ceiling, meeting policy exactly at 850 Gbps. | **ID:** Utilisasi 85,0%, kelebihan 80 Gbps di atas batas aman, pas memenuhi kebijakan pada 850 Gbps.
  - _Rationale EN_: 850 Gbps leaves 170/850 = 20.0% headroom, below the required 25.0% (minimum needed is 680/0.75 = 906.7 Gbps).
  - _Rationale ID_: 850 Gbps hanya menyisakan ruang 20,0%, kurang dari syarat 25,0% (minimum 680/0,75 = 906,7 Gbps).

- **Explanation (EN)**: Capacity management monitors resource demand and forecasts growth to prevent availability failures. Here, 680/800 = 85.0% leaves only 15% headroom (80 Gbps past the 600 Gbps safe mark); moving to 1,000 Gbps lowers utilization to 68.0% and restores 32% reserve headroom.
- **Explanation (ID)**: Manajemen kapasitas memantau pemakaian dan merencanakan ekspansi demi menjaga ketersediaan. Puncak 680/800 (85,0%) melampaui batas aman 600 Gbps sebesar 80 Gbps; peningkatan ke 1.000 Gbps menurunkan beban menjadi 68,0%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0049 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: A retail bank keeps authentication logs locally on each web server where server admins can overwrite files, and security staff inspect logs only after receiving fraud complaints. Which combined change addresses both logging integrity and the 2022 monitoring-activities concept?
- **ID Stem**: Bank ritel menyimpan log autentikasi lokal pada tiap server web yang bisa ditimpa admin server, dan tim keamanan baru memeriksa log sesudah ada keluhan penipuan. Perubahan gabungan mana yang mengatasi keutuhan log sekaligus konsep aktivitas pemantauan edisi 2022?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Audit Log Protection & Continuous Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Print monthly summaries of successful logins while skipping real-time anomaly correlation rules. | **ID:** Cetak ringkasan bulanan login sukses tanpa menjalankan aturan korelasi anomali waktu nyata.
  - _Rationale EN_: Delayed paper summaries miss live intrusions and overlook suspicious off-hours behavior.
  - _Rationale ID_: Ringkasan cetak bulanan terlambat menangkap intrusi aktif serta melewatkan anomali waktu nyata.
- [KEY] `opt_1`: **EN:** Send logs to append-only central storage and alert actively on anomalies. | **ID:** Kirim log ke pusat append-only terpisah dan aktifkan peringatan anomali.
  - _Rationale EN_: Correct: Immutable central forwarding protects log tampering, while continuous monitoring catches suspicious patterns early.
  - _Rationale ID_: Benar: Pengiriman ke penyimpanan pusat tak dapat diubah melindungi keutuhan log, sementara pemantauan aktif mendeteksi anomali lebih awal.
- [   ] `opt_2`: **EN:** Zip local logs weekly on the same web server disk. | **ID:** Kompres log lokal mingguan pada disk server yang sama.
  - _Rationale EN_: Local admins can still tamper with archives on the same host, and zero active detection occurs.
  - _Rationale ID_: Admin lokal tetap dapat memanipulasi arsip pada host yang sama, dan deteksi dini tidak berjalan.
- [   ] `opt_3`: **EN:** Drop failed-login events to save archive space. | **ID:** Hentikan pencatatan login gagal demi hemat ruang.
  - _Rationale EN_: Failed logins reveal brute-force and credential-stuffing attacks essential to early detection.
  - _Rationale ID_: Percobaan login gagal mengungkap serangan brute-force yang penting bagi deteksi dini.

- **Explanation (EN)**: Effective detection separates two complementary practices: tamper-protected logging of relevant events (forwarded centrally with restricted rights) and active monitoring of networks, systems, and applications for unusual patterns.
- **Explanation (ID)**: Deteksi efektif memadukan dua praktik: pencatatan log terlindungi dari manipulasi di pusat terpisah serta pemantauan aktif jaringan dan sistem atas perilaku anomali.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-FOUND-0050 — secops_testing | L5 (Synthesize / complex_case)

- **EN Stem**: An energy-grid control center runs basic antivirus on corporate laptops, but domain-joined network backups sit writable from the same admin credentials, and engineers have never rehearsed rebuilding identity or dispatch systems after ransomware. Which integrated strategy combines malware defense with 2022 ICT readiness for business continuity?
- **ID Stem**: Pusat kendali jaringan energi memasang antivirus dasar di laptop korporat, tetapi cadangan jaringan masih dapat ditulis memakai kredensial admin yang sama, dan tim belum pernah melatih pembangunan ulang sistem identitas atau dispatch pasca ransomware. Strategi terpadu mana yang memadukan pertahanan malware dengan kesiapan TIK untuk keberlanjutan bisnis edisi 2022?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Malware Recovery & ICT Continuity Readiness | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Draft a recovery manual stored solely inside the primary dispatch portal without offline copies or tests. | **ID:** Susun panduan pemulihan yang disimpan di portal dispatch utama saja tanpa salinan luring maupun uji coba.
  - _Rationale EN_: If ransomware locks the dispatch portal, an online-only recovery guide becomes unreachable.
  - _Rationale ID_: Bila ransomware mengunci portal utama, panduan yang hanya daring tidak dapat diakses.
- [   ] `opt_1`: **EN:** Accept untested vendor claims of instant cloud failover because service contracts promise high uptime. | **ID:** Terima klaim vendor tanpa uji soal failover cloud instan karena kontrak layanan menjanjikan uptime tinggi.
  - _Rationale EN_: Contractual uptime does not prove ICT systems actually meet recovery targets during destructive disruptions.
  - _Rationale ID_: Janji uptime kontrak tidak membuktikan sistem TIK benar-benar siap pulih saat terjadi gangguan besar.
- [KEY] `opt_2`: **EN:** Layer behavioral malware defense, awareness, immutable offline backups, and regularly tested ICT recovery playbooks. | **ID:** Lapisi pertahanan malware berbasis perilaku, kesadaran staf, cadangan luring tak berubah, dan latihan rutin pemulihan TIK.
  - _Rationale EN_: Correct: Prevention lowers infection risk while immutable isolated recovery and realistic drills ensure ICT meets continuity objectives.
  - _Rationale ID_: Benar: Pencegahan menekan peluang infeksi, sementara cadangan terisolasi dan latihan nyata memastikan TIK memenuhi target keberlanjutan.
- [   ] `opt_3`: **EN:** Rely on one legacy signature antivirus product and keep writable backups online for quicker copying. | **ID:** Andalkan satu produk antivirus tanda tangan lama dan biarkan cadangan tetap daring serta dapat ditulis demi salin cepat.
  - _Rationale EN_: Ransomware routinely evades basic signatures and encrypts writable domain-connected backup shares.
  - _Rationale ID_: Ransomware sering melewati deteksi tanda tangan dasar dan mengenkripsi cadangan daring yang dapat ditulis.

- **Explanation (EN)**: Destructive malware like ransomware highlights why protection against malware (detection, patching, least privilege, awareness) must connect seamlessly to ICT readiness for business continuity (isolated immutable backups, clear recovery sequencing, and recurring live tests).
- **Explanation (ID)**: Malware perusak seperti ransomware menunjukkan pentingnya memadukan pertahanan malware berlapis dengan kesiapan TIK keberlanjutan bisnis melalui cadangan terisolasi dan latihan pemulihan rutin.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

