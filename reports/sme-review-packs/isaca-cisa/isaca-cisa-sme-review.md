# SME Offline Review Sheet — ISACA-CISA (v1.3.0)

- **Generated**: `2026-12-24T06:45:22.343Z`
- **Package Version**: `v1.3.0`
- **Package SHA-256**: `2b3a75c89597983908ea14c6b3c4b00172bcd6161cf668e5ad10fced76da47f1`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## ISACA-CISA-0001 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: An internal audit director at a regional bank can only staff four IT audits next quarter out of twelve business processes in the audit universe. Which factor should carry the greatest weight when ranking engagements for the annual audit plan?
- **ID Stem**: Seorang direktur audit internal di bank regional hanya mampu menugaskan empat audit TI kuartal depan dari dua belas proses bisnis dalam semesta audit. Faktor mana yang paling menentukan saat menyusun peringkat penugasan rencana audit tahunan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk-Based Assurance Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Applications with the largest headcount of daily end users. | **ID:** Aplikasi yang memiliki jumlah pengguna harian terbanyak di perusahaan.
  - _Rationale EN_: User count alone ignores financial materiality, regulatory scope, and control maturity.
  - _Rationale ID_: Jumlah pengguna saja mengabaikan materialitas finansial, kepatuhan, dan kematangan kontrol.
- [KEY] `opt_1`: **EN:** Processes with high business impact and weak or unverified controls. | **ID:** Proses berdampak bisnis tinggi dengan kontrol lemah atau belum teruji.
  - _Rationale EN_: Correct: Risk-based audit planning focuses assurance effort where inherent risk and control gaps create the greatest exposure.
  - _Rationale ID_: Benar: Perencanaan audit berbasis risiko memfokuskan sumber daya pada area dengan dampak bisnis tinggi dan kelemahan kontrol.
- [   ] `opt_2`: **EN:** Departments that have not been audited recently regardless of their materiality. | **ID:** Departemen yang paling lama tidak diaudit tanpa mempertimbangkan tingkat materialitas bisnisnya.
  - _Rationale EN_: Purely rotational scheduling wastes audit capacity on low-risk areas while missing critical exposures.
  - _Rationale ID_: Penjadwalan rotasi murni memboroskan kapasitas audit pada area berisiko rendah.
- [   ] `opt_3`: **EN:** Systems requested by the CIO because they recently completed a smooth software upgrade. | **ID:** Sistem yang diusulkan CIO karena baru saja menyelesaikan pembaruan perangkat lunak dengan lancar.
  - _Rationale EN_: Management preference alone cannot override independent risk-based prioritization.
  - _Rationale ID_: Preferensi manajemen tidak boleh menggantikan prioritas berbasis risiko yang independen.

- **Explanation (EN)**: Risk-based audit planning prioritizes areas where inherent risk, business criticality, and control uncertainty are highest so limited assurance resources reduce organizational blind spots.
- **Explanation (ID)**: Perencanaan audit berbasis risiko memprioritaskan area dengan risiko inheren, kritikalitas bisnis, dan ketidakpastian kontrol tertinggi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0002 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: Before a major ERP go-live, the CISO asks an internal IS auditor to draft the production role-matrix rules and configure segregation-of-duties alerts, then perform the post-implementation audit six months later. How should the auditor respond?
- **ID Stem**: Menjelang peluncuran ERP besar, CISO meminta auditor SI internal menyusun aturan matriks peran produksi dan mengonfigurasi peringatan pemisahan tugas, lalu mengaudit implementasinya enam bulan kemudian. Bagaimana sikap auditor yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Roles, Responsibilities, and Oversight | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Accept the task since internal auditors serve the same firm. | **ID:** Menerima tugas konfigurasi karena auditor internal berada di bawah perusahaan yang sama.
  - _Rationale EN_: Internal employment does not exempt IS auditors from functional independence from IT operations.
  - _Rationale ID_: Status pegawai internal tidak membebaskan auditor dari kewajiban independensi fungsional.
- [   ] `opt_1`: **EN:** Delegate the configuration to an audit intern and sign off on the audit personally. | **ID:** Mendelegasikan konfigurasi kepada auditor magang lalu menandatangani laporan audit secara pribadi.
  - _Rationale EN_: Audit team involvement in operational configuration still compromises the audit function’s objectivity.
  - _Rationale ID_: Keterlibatan tim audit dalam konfigurasi operasional tetap merusak objektivitas fungsi audit.
- [KEY] `opt_2`: **EN:** Decline configuring controls; only advise on control criteria. | **ID:** Tolak konfigurasi kontrol; batasi peran pada saran kriteria kontrol.
  - _Rationale EN_: Correct: Auditors may recommend control objectives, but implementing or operating controls impairs independence for future audits.
  - _Rationale ID_: Benar: Auditor boleh memberi masukan kriteria kontrol, namun merancang atau mengoperasikannya merusak independensi audit.
- [   ] `opt_3`: **EN:** Configure the alerts now and disclose the involvement as a minor footnote later. | **ID:** Mengonfigurasi peringatan sekarang lalu mencantumkan keterlibatan sebagai catatan kaki kecil nanti.
  - _Rationale EN_: A footnote does not cure self-review impairment when auditing one’s own operational configuration.
  - _Rationale ID_: Catatan kaki tidak menghilangkan konflik tinjauan diri saat mengaudit konfigurasi sendiri.

- **Explanation (EN)**: Auditor independence requires freedom from self-review. An IS auditor can advise on control design principles but must not implement controls they will subsequently evaluate.
- **Explanation (ID)**: Independensi auditor menuntut bebas dari tinjauan diri; auditor boleh memberi saran prinsip kontrol tanpa mengimplementasikannya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0003 — governance_risk | L1 (Remember / conceptual)

- **EN Stem**: While reviewing perimeter security, an infrastructure manager refuses to grant the internal IS auditor read-only access to firewall configuration exports, claiming only operations staff may view them. Which document establishes the auditor’s authority to obtain this evidence?
- **ID Stem**: Saat meninjau keamanan perimeter, manajer infrastruktur menolak memberi auditor SI internal akses baca-saja ke ekspor konfigurasi firewall dengan alasan hanya staf operasi yang boleh melihatnya. Dokumen mana yang menetapkan kewenangan auditor memperoleh bukti tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Organizational Context & Oversight | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The annual IT operational budget approved by the Chief Financial Officer. | **ID:** Anggaran operasional TI tahunan yang disetujui oleh Direktur Keuangan.
  - _Rationale EN_: Budget approvals govern spending, not independent audit access authority.
  - _Rationale ID_: Persetujuan anggaran mengatur belanja, bukan kewenangan akses audit independen.
- [   ] `opt_1`: **EN:** The vendor’s standard master service agreement for firewall maintenance. | **ID:** Perjanjian layanan induk standar milik vendor untuk pemeliharaan perangkat firewall.
  - _Rationale EN_: Vendor contracts do not grant internal audit authority over internal infrastructure teams.
  - _Rationale ID_: Kontrak vendor tidak mengatur kewenangan audit internal atas tim infrastruktur.
- [   ] `opt_2`: **EN:** The operations team’s internal standard procedure manual. | **ID:** Manual prosedur operasi standar internal milik tim operasional.
  - _Rationale EN_: Operational SOPs are subordinate to board-level governance mandates.
  - _Rationale ID_: SOP operasional berada di bawah mandat tata kelola tingkat dewan.
- [KEY] `opt_3`: **EN:** The board-approved Audit Charter granting unrestricted access. | **ID:** Piagam Audit resmi dewan yang memberi hak akses tak terbatas.
  - _Rationale EN_: Correct: The Audit Charter formally grants unrestricted access to systems, records, and personnel needed for assurance.
  - _Rationale ID_: Benar: Piagam Audit secara resmi memberi hak akses tak terbatas ke sistem, catatan, dan personel untuk tujuan audit.

- **Explanation (EN)**: An Audit Charter approved by the Board or Audit Committee defines the IS audit function’s purpose, authority, reporting line, and unrestricted access to systems and records.
- **Explanation (ID)**: Piagam Audit yang disetujui Dewan atau Komite Audit menetapkan tujuan, wewenang, jalur pelaporan, dan hak akses penuh auditor.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0004 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: During a payroll system audit, an IS auditor selects 40 employee records to verify whether HR managers digitally signed salary change approvals before payroll ran. What type of audit test is the auditor performing?
- **ID Stem**: Dalam audit sistem penggajian, auditor SI memilih 40 data karyawan untuk memeriksa apakah manajer SDM menandatangani persetujuan perubahan gaji secara digital sebelum penggajian dijalankan. Jenis pengujian audit apa yang dilakukan auditor tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring — Control Testing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Compliance testing to verify consistent authorization control operation. | **ID:** Uji kepatuhan untuk memverifikasi konsistensi kontrol otorisasi.
  - _Rationale EN_: Correct: Checking whether prescribed approval controls functioned as designed is compliance testing.
  - _Rationale ID_: Benar: Memeriksa apakah kontrol persetujuan berjalan sesuai rancangan adalah pengujian kepatuhan.
- [   ] `opt_1`: **EN:** Substantive testing to recalculate net tax deductions across the general ledger. | **ID:** Pengujian substantif untuk menghitung ulang potongan pajak bersih di buku besar.
  - _Rationale EN_: Substantive testing checks dollar/value accuracy of transactions, not control adherence.
  - _Rationale ID_: Pengujian substantif menguji akurasi nilai transaksi, bukan kepatuhan prosedur kontrol.
- [   ] `opt_2`: **EN:** Penetration testing to exploit privilege escalation flaws in the HR database. | **ID:** Pengujian penetrasi untuk mengeksploitasi celah eskalasi hak akses di basis data SDM.
  - _Rationale EN_: Penetration testing simulates technical attacks rather than sampling approval evidence.
  - _Rationale ID_: Pengujian penetrasi menguji celah teknis, bukan pengambilan sampel bukti persetujuan.
- [   ] `opt_3`: **EN:** Walkthrough inquiry without inspecting any documentary system evidence. | **ID:** Wawancara penelusuran awal tanpa memeriksa bukti dokumenter sistem sama sekali.
  - _Rationale EN_: Inspecting 40 digital approval records goes beyond a single walkthrough to test operating effectiveness.
  - _Rationale ID_: Memeriksa 40 catatan persetujuan digital merupakan pengujian efektivitas, bukan sekadar walkthrough.

- **Explanation (EN)**: Compliance tests determine whether controls are operating as designed (e.g., presence of approvals), while substantive tests verify the integrity of actual financial or operational data.
- **Explanation (ID)**: Pengujian kepatuhan memastikan kontrol beroperasi sesuai rancangan, sedangkan pengujian substantif memverifikasi keakuratan data transaksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0005 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: An IS auditor wants to estimate the percentage of production database schema changes over the past year that lacked documented peer-review sign-off. Which sampling method is most appropriate for this compliance objective?
- **ID Stem**: Seorang auditor SI ingin memperkirakan persentase perubahan skema basis data produksi selama setahun terakhir yang tidak memiliki persetujuan tinjauan sejawat terdokumentasi. Metode pengambilan sampel mana yang paling tepat untuk tujuan kepatuhan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Audit Sampling & Evidence Evaluation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Haphazard selection of five recent changes without defining tolerable error. | **ID:** Pemilihan acak lima perubahan terbaru tanpa menetapkan batas kesalahan yang dapat ditoleransi.
  - _Rationale EN_: Unstructured five-item checks lack statistical rigor to estimate population deviation rates.
  - _Rationale ID_: Pemeriksaan lima item tanpa struktur tidak memiliki dasar statistik untuk estimasi populasi.
- [KEY] `opt_1`: **EN:** Attribute sampling to estimate the rate of control deviations in the population. | **ID:** Pengambilan sampel atribut untuk memperkirakan tingkat penyimpangan kontrol dalam populasi.
  - _Rationale EN_: Correct: Attribute sampling measures binary presence or absence of a control attribute (sign-off present vs missing).
  - _Rationale ID_: Benar: Sampel atribut mengukur ada atau tidaknya suatu sifat kontrol (persetujuan ada atau tidak).
- [   ] `opt_2`: **EN:** Monetary unit sampling to project the total financial value of database licenses. | **ID:** Pengambilan sampel unit moneter untuk memproyeksikan total nilai finansial lisensi basis data.
  - _Rationale EN_: Monetary unit sampling is a substantive technique for currency amounts, not binary control deviations.
  - _Rationale ID_: Sampel unit moneter digunakan untuk pengujian substantif nilai uang, bukan penyimpangan kontrol biner.
- [   ] `opt_3`: **EN:** Judgmental sampling limited exclusively to changes performed by one senior DBA. | **ID:** Pengambilan sampel pertimbangan yang hanya dibatasi pada perubahan milik satu DBA senior.
  - _Rationale EN_: Restricting selection to one person cannot support a statistical estimate across the full population.
  - _Rationale ID_: Membatasi sampel pada satu orang tidak dapat mewakili estimasi statistik seluruh populasi.

- **Explanation (EN)**: Attribute sampling is used in compliance testing to estimate the proportion of items in a population that exhibit or lack a specific control characteristic.
- **Explanation (ID)**: Pengambilan sampel atribut digunakan dalam pengujian kepatuhan untuk memperkirakan proporsi penyimpangan kontrol dalam populasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0006 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: Testing quarterly access-review sign-offs across 2,400 accounts, an IS auditor assumes zero expected deviations, applies a 95% confidence factor of 3.0, and sets a 5% tolerable deviation rate. Using the standard attribute formula, what minimum sample size is required?
- **ID Stem**: Saat menguji persetujuan tinjauan akses triwulanan pada 2.400 akun, auditor SI mengasumsikan nol penyimpangan yang diharapkan, menggunakan faktor keyakinan 95% sebesar 3,0, dan menetapkan batas penyimpangan toleransi 5%. Berapakah ukuran sampel minimum yang dibutuhkan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Statistical Sampling & Assurance Confidence | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 120 access-review records | **ID:** 120 catatan tinjauan akses
  - _Rationale EN_: 120 corresponds to a 2.5% tolerable deviation rate (3.0 / 0.025), not 5%.
  - _Rationale ID_: 120 sesuai untuk tingkat toleransi 2,5% (3,0 / 0,025), bukan 5%.
- [   ] `opt_1`: **EN:** 480 access-review records | **ID:** 480 catatan tinjauan akses
  - _Rationale EN_: Dividing 2,400 by 5 confuses population percentage with statistical attribute sample sizing.
  - _Rationale ID_: Membagi 2.400 dengan 5 mencampur persentase populasi dengan rumus sampel atribut.
- [KEY] `opt_2`: **EN:** 60 access-review records | **ID:** 60 catatan tinjauan akses
  - _Rationale EN_: Correct: Sample Size = Confidence Factor (3.0) / Tolerable Deviation Rate (0.05) = 60.
  - _Rationale ID_: Benar: Ukuran Sampel = Faktor Keyakinan (3,0) / Tingkat Penyimpangan Toleransi (0,05) = 60.
- [   ] `opt_3`: **EN:** 15 access-review records | **ID:** 15 catatan tinjauan akses
  - _Rationale EN_: Multiplying 3.0 × 5 yields 15, which drastically under-samples for a 5% tolerable rate.
  - _Rationale ID_: Mengalikan 3,0 × 5 menghasilkan 15, jauh terlalu kecil untuk batas toleransi 5%.

- **Explanation (EN)**: When expected deviations are zero, the minimum attribute sample size is Confidence Factor divided by Tolerable Deviation Rate: 3.0 / 0.05 = 60 items.
- **Explanation (ID)**: Saat ekspektasi penyimpangan nol, ukuran sampel atribut minimum adalah Faktor Keyakinan dibagi Tingkat Penyimpangan Toleransi: 3,0 / 0,05 = 60 item.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0007 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: Performing substantive testing on an ERP procurement ledger with a total recorded book value of $4,500,000, an IS auditor determines a Monetary Unit Sampling (MUS) size of 90 items. What is the resulting sampling interval?
- **ID Stem**: Saat melakukan pengujian substantif pada buku besar pengadaan ERP dengan total nilai buku tercatat $4.500.000, auditor SI menetapkan ukuran Monetary Unit Sampling (MUS) sebanyak 90 item. Berapakah interval sampel yang dihasilkan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Substantive Assurance & Monetary Sampling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $405,000 per sampling interval | **ID:** $405.000 per interval sampel
  - _Rationale EN_: Multiplying by 9% instead of dividing by 90 produces an invalid interval.
  - _Rationale ID_: Mengalikan dengan 9% alih-alih membagi dengan 90 menghasilkan interval keliru.
- [   ] `opt_1`: **EN:** $25,000 per sampling interval | **ID:** $25.000 per interval sampel
  - _Rationale EN_: $25,000 would yield a sample size of 180 items, double the planned sample.
  - _Rationale ID_: $25.000 akan menghasilkan ukuran sampel 180 item, dua kali lipat rencana.
- [   ] `opt_2`: **EN:** $5,000 per sampling interval | **ID:** $5.000 per interval sampel
  - _Rationale EN_: Dividing by 900 instead of 90 misplaces a decimal place.
  - _Rationale ID_: Membagi dengan 900 alih-alih 90 menggeser satu angka desimal.
- [KEY] `opt_3`: **EN:** $50,000 per sampling interval | **ID:** $50.000 per interval sampel
  - _Rationale EN_: Correct: Sampling Interval = $4,500,000 / 90 = $50,000.
  - _Rationale ID_: Benar: Interval Sampel = $4.500.000 / 90 = $50.000.

- **Explanation (EN)**: In Monetary Unit Sampling, dividing the total population book value ($4,500,000) by the required sample size (90) yields a $50,000 selection interval.
- **Explanation (ID)**: Dalam Monetary Unit Sampling, membagi total nilai buku populasi ($4.500.000) dengan ukuran sampel (90) menghasilkan interval $50.000.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0008 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: A payroll SaaS provider submits a SOC 2 Type I report dated March 1 to satisfy your organization’s annual third-party assurance requirement. Why is this report insufficient on its own to prove controls operated effectively throughout the year?
- **ID Stem**: Penyedia SaaS penggajian menyerahkan laporan SOC 2 Type I bertanggal 1 Maret untuk memenuhi kewajiban asurans pihak ketiga tahunan organisasi Anda. Mengapa laporan ini belum cukup untuk membuktikan kontrol beroperasi efektif sepanjang tahun?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Cybersecurity Supply Chain Risk Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Type I checks design at one date, not effectiveness over time. | **ID:** Type I menilai rancangan di satu tanggal, bukan efektivitas berkala.
  - _Rationale EN_: Correct: Only a SOC 2 Type II report tests whether controls operated effectively across a defined observation window.
  - _Rationale ID_: Benar: Hanya laporan SOC 2 Type II yang menguji efektivitas operasi kontrol selama rentang waktu tertentu.
- [   ] `opt_1`: **EN:** Type I reports omit management’s system description and never cover security criteria. | **ID:** Laporan Type I menghilangkan deskripsi sistem manajemen dan tidak pernah mencakup kriteria keamanan.
  - _Rationale EN_: Type I reports do include the system description and trust criteria, just at a single point in time.
  - _Rationale ID_: Laporan Type I tetap memuat deskripsi sistem dan kriteria keamanan, hanya saja pada satu titik waktu.
- [   ] `opt_2`: **EN:** Type I reports are drafted internally without an outside CPA. | **ID:** Laporan Type I disusun secara internal oleh vendor tanpa melibatkan kantor akuntan independen.
  - _Rationale EN_: Both Type I and Type II SOC reports are attested by an independent CPA/auditor; Type III is not required for Period testing.
  - _Rationale ID_: Baik Type I maupun Type II diaudit oleh auditor independen; bedanya terletak pada cakupan periode pengujian.
- [   ] `opt_3`: **EN:** Type I only applies to on-premises hardware vendors and excludes multi-tenant cloud services. | **ID:** Type I hanya berlaku bagi vendor perangkat keras lokal dan tidak mencakup layanan cloud multi-tenant.
  - _Rationale EN_: SOC 2 Type I applies to cloud and service organizations, but only at a specific snapshot date.
  - _Rationale ID_: SOC 2 Type I berlaku untuk organisasi layanan cloud, namun hanya pada satu tanggal cuplikan.

- **Explanation (EN)**: A SOC 2 Type I report evaluates suitability of control design as of a single date. Auditors rely on SOC 2 Type II reports to assess operating effectiveness over 6–12 months.
- **Explanation (ID)**: Laporan SOC 2 Type I menilai kelayakan rancangan pada satu tanggal; auditor membutuhkan SOC 2 Type II untuk menilai efektivitas operasi selama periode berjalan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0009 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: During an IT governance review, an IS auditor discovers that business units independently fund shadow software projects without portfolio oversight, resulting in duplicated platforms and unmanaged data silos. Which governance body should resolve this alignment gap?
- **ID Stem**: Saat meninjau tata kelola TI, auditor SI menemukan unit bisnis mendanai proyek perangkat lunak bayangan secara mandiri tanpa pengawasan portofolio, memicu duplikasi platform dan silo data. Badan tata kelola mana yang semestinya mengatasi kesenjangan penyelarasan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Risk Management Strategy & Oversight | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The database administration team responsible for nightly backup tape rotation. | **ID:** Tim administrasi basis data yang bertanggung jawab atas rotasi cadangan malam hari.
  - _Rationale EN_: DBAs execute technical operations and lack cross-business authority over project funding.
  - _Rationale ID_: DBA menjalankan operasi teknis dan tidak memiliki wewenang lintas unit atas pendanaan proyek.
- [KEY] `opt_1`: **EN:** An executive IT Steering Committee overseeing portfolio alignment. | **ID:** Komite Pengarah TI eksekutif yang mengawasi keselarasan portofolio.
  - _Rationale EN_: Correct: The IT Steering Committee brings business and IT executives together to govern investments and strategic alignment.
  - _Rationale ID_: Benar: Komite Pengarah TI menyatukan pimpinan bisnis dan TI untuk mengatur prioritas investasi dan keselarasan strategis.
- [   ] `opt_2`: **EN:** The service desk queue handling level-two incident tickets. | **ID:** Antrean eskalasi meja layanan yang menangani tiket insiden harian tingkat dua.
  - _Rationale EN_: Service desk teams manage operational incidents, not enterprise investment governance.
  - _Rationale ID_: Meja layanan menangani insiden operasional, bukan tata kelola investasi perusahaan.
- [   ] `opt_3`: **EN:** An external penetration testing vendor hired to scan public web applications. | **ID:** Vendor pengujian penetrasi eksternal yang disewa memindai aplikasi web publik.
  - _Rationale EN_: External testers assess technical vulnerabilities rather than enterprise IT portfolio governance.
  - _Rationale ID_: Penguji eksternal menilai kerentanan teknis, bukan tata kelola portofolio TI perusahaan.

- **Explanation (EN)**: An IT Steering Committee ensures senior business and technology leaders jointly prioritize IT initiatives, manage enterprise risk, and prevent fragmented shadow IT.
- **Explanation (ID)**: Komite Pengarah TI memastikan pimpinan bisnis dan teknologi bersama-sama memprioritaskan inisiatif TI serta mencegah fragmentasi shadow IT.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0010 — governance_risk | L4 (Evaluate / quantitative)

- **EN Stem**: A payment clearing engine has a Maximum Tolerable Downtime (MTD) of 18 hours. Its disaster recovery plan specifies a technical Recovery Time Objective (RTO) of 14 hours, followed by 8 hours of Work Recovery Time (WRT) for ledger reconciliation. What does this gap indicate?
- **ID Stem**: Mesin kliring pembayaran memiliki Maximum Tolerable Downtime (MTD) 18 jam. Rencana pemulihan bencananya menetapkan Recovery Time Objective (RTO) teknis 14 jam, diikuti 8 jam Work Recovery Time (WRT) untuk rekonsiliasi buku besar. Apa arti selisih ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning — Business Impact Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The clearing engine has a 4-hour safety buffer before business impact becomes severe. | **ID:** Mesin kliring masih memiliki penyangga aman 4 jam sebelum dampak bisnis menjadi berat.
  - _Rationale EN_: The 4 hours is a deficit (22h − 18h), not a safety buffer.
  - _Rationale ID_: Selisih 4 jam tersebut adalah defisit keterlambatan, bukan penyangga keamanan.
- [   ] `opt_1`: **EN:** RPO must drop to 4 hours so technical RTO falls to 10 hours. | **ID:** RPO harus diturunkan menjadi 4 jam agar RTO teknis otomatis turun menjadi 10 jam.
  - _Rationale EN_: RPO governs data-loss age, not the technical or business restoration duration.
  - _Rationale ID_: RPO mengatur batas kehilangan data, bukan durasi pemulihan sistem maupun rekonsiliasi.
- [KEY] `opt_2`: **EN:** Combined recovery takes 22 hours, breaching the 18-hour MTD by 4 hours. | **ID:** Pemulihan gabungan memakan 22 jam sehingga melampaui batas MTD 18 jam sebesar 4 jam.
  - _Rationale EN_: Correct: RTO (14h) + WRT (8h) = 22h, which exceeds MTD (18h) and exposes the firm to unacceptable outage impact.
  - _Rationale ID_: Benar: RTO (14 jam) + WRT (8 jam) = 22 jam, melampaui MTD (18 jam) sebesar 4 jam.
- [   ] `opt_3`: **EN:** The plan is compliant because the 14-hour RTO remains below the 18-hour MTD. | **ID:** Rencana sudah patuh karena RTO 14 jam masih berada di bawah batas MTD 18 jam.
  - _Rationale EN_: Ignoring WRT leaves the business unable to resume live operations before MTD expires.
  - _Rationale ID_: Mengabaikan WRT membuat bisnis belum siap beroperasi sebelum MTD habis.

- **Explanation (EN)**: MTD is the total outage duration a process can endure. Because business resumption requires both technical restoration (RTO) and operational validation (WRT), 14 + 8 = 22 hours violates the 18-hour MTD.
- **Explanation (ID)**: MTD adalah total durasi gangguan maksimal. Karena pemulihan penuh mencakup RTO (14 jam) + WRT (8 jam) = 22 jam, batas MTD 18 jam terlampaui.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0011 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: An e-commerce order database processes 1,200 transactions per hour and has an approved Recovery Point Objective (RPO) of 2 hours. During an audit, you find incremental backups actually run every 6 hours with no continuous log shipping. In a worst-case failure, how many transactions could be lost?
- **ID Stem**: Basis data pesanan e-commerce memproses 1.200 transaksi per jam dan memiliki Recovery Point Objective (RPO) 2 jam. Saat audit, Anda menemukan cadangan inkremental ternyata berjalan setiap 6 jam tanpa pengiriman log berkelanjutan. Pada kegagalan terburuk, berapa banyak transaksi yang berisiko hilang?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning — Information System Backup | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Up to 2,400 transactions, remaining fully compliant with the RPO. | **ID:** Hingga 2.400 transaksi, sehingga tetap sepenuhnya patuh terhadap RPO.
  - _Rationale EN_: 2,400 transactions assumes a 2-hour backup interval, which does not exist in production.
  - _Rationale ID_: 2.400 transaksi mengasumsikan cadangan setiap 2 jam, padahal jadwal aktualnya 6 jam.
- [   ] `opt_1`: **EN:** Up to 4,800 transactions, matching the difference between 6 hours and 2 hours. | **ID:** Hingga 4.800 transaksi, sesuai selisih antara 6 jam dan 2 jam.
  - _Rationale EN_: 4,800 is only the excess loss above RPO, not the total worst-case transaction loss.
  - _Rationale ID_: 4.800 hanyalah kelebihan kerugian di atas RPO, bukan total transaksi yang hilang.
- [   ] `opt_2`: **EN:** Zero transactions, because incremental backups always recover up to the exact failure second. | **ID:** Nol transaksi, karena cadangan inkremental selalu memulihkan data hingga detik kegagalan.
  - _Rationale EN_: Scheduled incremental backups only capture changes up to the last completed snapshot.
  - _Rationale ID_: Cadangan inkremental terjadwal hanya menyimpan perubahan hingga titik eksekusi terakhir.
- [KEY] `opt_3`: **EN:** Up to 7,200 transactions, violating the 2,400-transaction RPO threshold. | **ID:** Hingga 7.200 transaksi, melampaui ambang batas RPO sebesar 2.400 transaksi.
  - _Rationale EN_: Correct: 6 hours × 1,200 tx/hour = 7,200 transactions at risk, triple the 2-hour (2,400 tx) RPO.
  - _Rationale ID_: Benar: 6 jam × 1.200 transaksi/jam = 7.200 transaksi berisiko hilang, melampaui RPO 2 jam (2.400 transaksi).

- **Explanation (EN)**: Without continuous transaction log replication, worst-case data loss equals the 6-hour backup interval (6 × 1,200 = 7,200 transactions), breaching the 2-hour RPO (2,400 transactions).
- **Explanation (ID)**: Tanpa replikasi log berkelanjutan, kehilangan data terburuk mencapai interval cadangan 6 jam (7.200 transaksi), melanggar RPO 2 jam.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0012 — governance_risk | L1 (Understand / situational_judgment)

- **EN Stem**: An IT operations lead decides to leave a legacy treasury server unpatched for nine months because patching requires vendor recertification, writing "risk accepted" in an internal ticket. Why should an IS auditor flag this as a governance finding?
- **ID Stem**: Seorang pimpinan operasi TI memutuskan membiarkan server perbendaharaan lawas tanpa patch selama sembilan bulan karena patching butuh sertifikasi ulang vendor, lalu menulis "risiko diterima" di tiket internal. Mengapa auditor SI harus mencatat ini sebagai temuan tata kelola?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment & Ownership Accountability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Risk acceptance requires formal approval from an accountable business owner, not IT staff. | **ID:** Penerimaan risiko memerlukan persetujuan resmi pemilik bisnis yang berwenang, bukan staf TI.
  - _Rationale EN_: Correct: Only management with risk-ownership authority can formally accept residual risk against enterprise appetite.
  - _Rationale ID_: Benar: Hanya manajemen pemilik risiko yang berwenang menerima risiko secara formal sesuai selera risiko.
- [   ] `opt_1`: **EN:** Risk acceptance is prohibited for any system connected to an internal corporate network. | **ID:** Penerimaan risiko dilarang mutlak untuk setiap sistem yang terhubung ke jaringan internal perusahaan.
  - _Rationale EN_: Organizations may accept risks within appetite when properly authorized and documented.
  - _Rationale ID_: Organisasi boleh menerima risiko dalam batas selera risiko bila disetujui secara resmi.
- [   ] `opt_2`: **EN:** Vendor recertification costs automatically transfer all financial liability to the software supplier. | **ID:** Biaya sertifikasi ulang vendor otomatis mengalihkan seluruh tanggung jawab finansial ke pemasok.
  - _Rationale EN_: Delaying patches does not transfer breach liability to the software vendor.
  - _Rationale ID_: Menunda patch tidak mengalihkan tanggung jawab insiden ke pemasok perangkat lunak.
- [   ] `opt_3`: **EN:** IT operations must decommission every legacy server within 30 days of any patch delay. | **ID:** Operasi TI wajib menonaktifkan setiap server lawas dalam 30 hari bila patch tertunda.
  - _Rationale EN_: Compensating controls and formal time-bound exceptions are valid alternatives to immediate decommissioning.
  - _Rationale ID_: Kontrol kompensasi dan pengecualian berbatas waktu adalah alternatif sah selain penonaktifan langsung.

- **Explanation (EN)**: Risk acceptance is a business governance decision. IT staff cannot unilaterally accept high-impact enterprise risks without accountable business-owner sign-off and compensating controls.
- **Explanation (ID)**: Penerimaan risiko adalah keputusan tata kelola bisnis; staf TI tidak boleh menerima risiko tinggi secara sepihak tanpa persetujuan pemilik bisnis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0013 — governance_risk | L2 (Evaluate / conceptual)

- **EN Stem**: Evaluating whether an organization’s disaster recovery backups are encrypted off-site, an IS auditor is offered four items of evidence. Which source provides the highest degree of audit reliability?
- **ID Stem**: Saat mengevaluasi apakah cadangan pemulihan bencana organisasi telah dienkripsi di luar lokasi, auditor SI ditawari empat bukti. Sumber mana yang memiliki tingkat keandalan audit tertinggi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring — Evidence Reliability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** An outdated network diagram drafted two years ago. | **ID:** Diagram jaringan lawas yang dibuat dua tahun lalu saat migrasi cloud awal.
  - _Rationale EN_: Historical design diagrams do not prove current operating effectiveness.
  - _Rationale ID_: Diagram rancangan lama tidak membuktikan efektivitas operasional saat ini.
- [KEY] `opt_1`: **EN:** Direct auditor observation paired with independent cloud vault logs. | **ID:** Observasi langsung auditor bersama log brankas cloud independen.
  - _Rationale EN_: Correct: Direct observation corroborated by independent system logs provides the strongest objective assurance.
  - _Rationale ID_: Benar: Observasi langsung yang dikuatkan log sistem independen memberi keyakinan objektif tertinggi.
- [   ] `opt_2`: **EN:** A signed email from the backup administrator confirming encryption is enabled. | **ID:** Email bertanda tangan dari administrator cadangan yang menyatakan enkripsi sudah aktif.
  - _Rationale EN_: Self-attestation by the control operator is weak without independent technical corroboration.
  - _Rationale ID_: Pernyataan sepihak pelaksana kontrol lemah tanpa verifikasi teknis independen.
- [   ] `opt_3`: **EN:** A summary spreadsheet compiled by the IT manager showing monthly backup success rates. | **ID:** Lembar sebar ringkasan yang disusun manajer TI berisi persentase keberhasilan cadangan bulanan.
  - _Rationale EN_: Internally compiled spreadsheets can be altered or incomplete unless tied back to raw logs.
  - _Rationale ID_: Lembar sebar buatan internal rentan diubah atau tidak lengkap tanpa penelusuran ke log mentah.

- **Explanation (EN)**: Audit evidence reliability increases when obtained directly by the auditor (observation/reperformance) and corroborated by independent third-party or immutable system records.
- **Explanation (ID)**: Keandalan bukti audit tertinggi berasal dari observasi langsung auditor yang dikuatkan catatan sistem independen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0014 — architecture_eng | L1 (Understand / situational_judgment)

- **EN Stem**: Reviewing a core banking modernization project, an IS auditor learns the team deferred designing transaction audit trails and role-based access rules until User Acceptance Testing (UAT). Why is this a significant SDLC control deficiency?
- **ID Stem**: Saat meninjau proyek modernisasi perbankan inti, auditor SI mengetahui tim menunda perancangan jejak audit transaksi dan aturan akses berbasis peran hingga tahap User Acceptance Testing (UAT). Mengapa hal ini merupakan kelemahan kontrol SDLC yang signifikan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Services Acquisition — SDLC Integration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Transaction audit trails are only needed for batch jobs. | **ID:** Jejak audit transaksi hanya diwajibkan untuk pekerjaan batch mainframe, bukan API modern.
  - _Rationale EN_: Modern APIs and banking services equally require complete, tamper-evident audit logging.
  - _Rationale ID_: API perbankan modern sama-sama wajib memiliki jejak audit yang lengkap dan terlindungi.
- [   ] `opt_1`: **EN:** Deferring access rules prevents business analysts from writing functional user stories. | **ID:** Penundaan aturan akses menghalangi analis bisnis menulis cerita pengguna fungsional.
  - _Rationale EN_: The core risk is architectural rework and unmitigated security gaps, not user-story formatting.
  - _Rationale ID_: Risiko utamanya adalah pengerjaan ulang arsitektur dan celah keamanan, bukan format cerita pengguna.
- [KEY] `opt_2`: **EN:** Late retrofitting drives costly rework and residual design flaws. | **ID:** Penambahan belakangan memicu pengerjaan ulang mahal dan cacat desain.
  - _Rationale EN_: Correct: Security and auditability must be embedded during requirements and architecture phases before build.
  - _Rationale ID_: Benar: Keamanan dan keterauditan harus dirancang sejak fase kebutuhan dan arsitektur sebelum pembangunan.
- [   ] `opt_3`: **EN:** UAT environments are legally barred from executing any role-based access test cases. | **ID:** Lingkungan UAT dilarang secara hukum menjalankan skenario uji akses berbasis peran.
  - _Rationale EN_: UAT should test access controls, but those controls must already be designed and built earlier.
  - _Rationale ID_: UAT justru menguji kontrol akses, namun perancangannya harus sudah selesai jauh lebih awal.

- **Explanation (EN)**: Embedding security, privacy, and audit-logging requirements at early SDLC gates avoids expensive architectural rework and prevents launch pressures from forcing control compromises.
- **Explanation (ID)**: Menanamkan kebutuhan keamanan dan jejak audit di gerbang awal SDLC mencegah pengerjaan ulang mahal dan kompromi kontrol saat peluncuran.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0015 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: Three months after a hospital launches a new electronic medical record platform, the IS auditor conducts a Post-Implementation Review (PIR). What is the primary objective of this review?
- **ID Stem**: Tiga bulan setelah rumah sakit meluncurkan platform rekam medis elektronik baru, auditor SI melakukan Post-Implementation Review (PIR). Apa tujuan utama tinjauan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Continuous Improvement & Oversight | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Unit tests run during build before production deployment. | **ID:** Menjalankan uji unit awal pada modul kode sumber sebelum penerapan ke produksi.
  - _Rationale EN_: Unit testing occurs during development before deployment, not months after go-live.
  - _Rationale ID_: Uji unit dilakukan saat pengembangan sebelum penerapan, bukan berbulan-bulan setelah peluncuran.
- [   ] `opt_1`: **EN:** Select the external software vendor and negotiate the original licensing contract. | **ID:** Memilih vendor perangkat lunak eksternal serta menegosiasikan kontrak lisensi awal.
  - _Rationale EN_: Vendor selection happens at project initiation, long before PIR.
  - _Rationale ID_: Pemilihan vendor terjadi di awal proyek, jauh sebelum PIR dilaksanakan.
- [   ] `opt_2`: **EN:** Approve emergency firewall exceptions so developers can debug live patient records. | **ID:** Menyetujui pengecualian firewall darurat agar pengembang dapat men-debug data pasien langsung.
  - _Rationale EN_: Direct developer debugging on live patient data violates segregation and privacy controls.
  - _Rationale ID_: Debugging langsung pengembang pada data pasien produksi melanggar kontrol privasi dan pemisahan tugas.
- [KEY] `opt_3`: **EN:** Assess whether live operations meet business goals, SLAs, and controls. | **ID:** Menilai kesesuaian sistem berjalan dengan tujuan bisnis, SLA, dan kontrol.
  - _Rationale EN_: Correct: A PIR measures actual post-go-live outcomes, user adoption, control adequacy, and realized benefits.
  - _Rationale ID_: Benar: PIR menilai hasil nyata pasca-peluncuran, adopsi pengguna, kecukupan kontrol, dan manfaat bisnis.

- **Explanation (EN)**: A Post-Implementation Review assesses realized business value, operational stability, control effectiveness, and lessons learned after the system has stabilized in production.
- **Explanation (ID)**: Post-Implementation Review menilai realisasi nilai bisnis, stabilitas operasional, efektivitas kontrol, dan pembelajaran setelah sistem berjalan di produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0016 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: Auditing a fintech CI/CD pipeline, you discover that senior backend engineers can approve their own pull requests and trigger direct deployments to production Kubernetes clusters. Which compensating or corrective control best addresses this segregation-of-duties gap?
- **ID Stem**: Saat mengaudit jalur CI/CD fintech, Anda menemukan insinyur backend senior dapat menyetujui pull request mereka sendiri dan memicu penerapan langsung ke klaster Kubernetes produksi. Kontrol mana yang paling tepat mengatasi celah pemisahan tugas ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Separation of Duties | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Enforce peer-reviewed branches and pipeline-only production deploys. | **ID:** Terapkan tinjauan sejawat cabang dan penerapan khusus lewat pipeline.
  - _Rationale EN_: Correct: Removing direct developer deploy rights and requiring independent code review restores SoD.
  - _Rationale ID_: Benar: Menghapus hak penerapan langsung dan mewajibkan tinjauan independen memulihkan pemisahan tugas.
- [   ] `opt_1`: **EN:** Ask senior engineers to sign an annual honor pledge promising careful code reviews. | **ID:** Meminta insinyur senior menandatangani pakta integritas tahunan untuk meninjau kode secara hati-hati.
  - _Rationale EN_: Honor pledges are weak administrative gestures that do not prevent unauthorized code promotion.
  - _Rationale ID_: Pakta integritas tanpa kontrol teknis tidak mencegah penerapan kode tanpa tinjauan.
- [   ] `opt_2`: **EN:** Disable unit tests so deployments finish faster. | **ID:** Menonaktifkan uji unit otomatis agar proses penerapan selesai lebih cepat di jam kerja.
  - _Rationale EN_: Removing automated testing weakens quality and security assurance rather than fixing SoD.
  - _Rationale ID_: Menghapus uji otomatis justru memperlemah jaminan kualitas tanpa menyelesaikan pemisahan tugas.
- [   ] `opt_3`: **EN:** Store production kubeconfig credentials inside the shared engineering wiki for transparency. | **ID:** Menyimpan kredensial kubeconfig produksi di wiki bersama tim rekayasa demi transparansi.
  - _Rationale EN_: Exposing production cluster credentials in a wiki worsens unauthorized access risk.
  - _Rationale ID_: Membuka kredensial klaster produksi di wiki justru memperbesar risiko akses tidak sah.

- **Explanation (EN)**: Effective DevSecOps segregation of duties blocks self-approval on protected branches and restricts production deployment exclusively to authenticated CI/CD service principals.
- **Explanation (ID)**: Pemisahan tugas DevSecOps melarang persetujuan diri sendiri pada cabang terlindungi dan membatasi penerapan produksi hanya melalui pipeline otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0017 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: During a midnight outage, an on-call engineer bypasses the standard Change Advisory Board (CAB) workflow to apply an emergency router configuration fix. What must the IS auditor verify to confirm the emergency change process remained controlled?
- **ID Stem**: Saat gangguan tengah malam, seorang insinyur piket melewati alur standar Change Advisory Board (CAB) untuk menerapkan perbaikan konfigurasi router darurat. Apa yang harus diverifikasi auditor SI untuk memastikan proses perubahan darurat tetap terkendali?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Configuration Management — Configuration Change Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The engineer used a shared generic admin account so no individual name appeared in logs. | **ID:** Insinyur memakai akun admin generik bersama agar tidak ada nama individu di dalam log.
  - _Rationale EN_: Shared accounts destroy individual accountability during high-risk emergency interventions.
  - _Rationale ID_: Akun bersama menghilangkan akuntabilitas individu saat intervensi darurat berisiko tinggi.
- [KEY] `opt_1`: **EN:** Logged change, emergency authorization, and post-implementation review. | **ID:** Perubahan tercatat, otorisasi darurat, dan tinjauan pasca-implementasi.
  - _Rationale EN_: Correct: Emergency changes require expedited authorization, full logging, and formal retrospective CAB/peer review.
  - _Rationale ID_: Benar: Perubahan darurat wajib memiliki otorisasi cepat, pencatatan lengkap, dan tinjauan resmi pasca-implementasi.
- [   ] `opt_2`: **EN:** Wait 72 hours for the next scheduled CAB meeting. | **ID:** Insinyur menunggu 72 jam hingga rapat CAB terjadwal berikutnya sebelum memperbaiki gangguan.
  - _Rationale EN_: Waiting days during a live outage defeats the purpose of an emergency change procedure.
  - _Rationale ID_: Menunggu berhari-hari saat gangguan aktif meniadakan fungsi prosedur perubahan darurat.
- [   ] `opt_3`: **EN:** All emergency change tickets were automatically deleted after service restoration. | **ID:** Seluruh tiket perubahan darurat otomatis dihapus setelah layanan pulih kembali.
  - _Rationale EN_: Deleting emergency tickets destroys the audit trail and hides unauthorized changes.
  - _Rationale ID_: Menghapus tiket darurat menghilangkan jejak audit dan menyembunyikan perubahan tidak sah.

- **Explanation (EN)**: Emergency change controls allow rapid remediation while preserving accountability through logged actions, designated emergency approvers, and mandatory post-implementation review.
- **Explanation (ID)**: Kontrol perubahan darurat memungkinkan pemulihan cepat dengan tetap menjaga akuntabilitas melalui pencatatan, persetujuan darurat, dan tinjauan pasca-implementasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0018 — architecture_eng | L3 (Analyze / quantitative)

- **EN Stem**: Corporate policy requires patching critical-severity CVEs on internet-facing servers within 14 days. An IS auditor inspects 50 exposed web servers affected by a critical vulnerability and finds 42 were patched by Day 14 while 8 remain unpatched at Day 25 without exceptions. What is the SLA compliance rate?
- **ID Stem**: Kebijakan perusahaan mewajibkan penambalan CVE kritis pada server yang terhubung ke internet dalam 14 hari. Auditor SI memeriksa 50 server web terdampak kerentanan kritis dan menemukan 42 telah ditambal pada Hari ke-14, sementara 8 masih belum ditambal hingga Hari ke-25 tanpa pengecualian. Berapakah tingkat kepatuhan SLA?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Information Integrity — Flaw Remediation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 75.0% compliant, after subtracting the 25-day delay from 100%. | **ID:** 75,0% patuh, setelah mengurangi 100% dengan keterlambatan 25 hari.
  - _Rationale EN_: Subtracting calendar days from a percentage mixes incompatible units.
  - _Rationale ID_: Mengurangi persentase dengan jumlah hari kalender mencampur dua satuan yang berbeda.
- [   ] `opt_1`: **EN:** 100.0% compliant, since patching is still actively in progress. | **ID:** 100,0% patuh, karena proses penambalan masih terus berjalan aktif.
  - _Rationale EN_: Active work past Day 14 still constitutes an SLA breach.
  - _Rationale ID_: Pekerjaan yang masih berjalan melewati Hari ke-14 tetap dihitung sebagai pelanggaran SLA.
- [KEY] `opt_2`: **EN:** 84.0% compliant, with 16.0% of exposed servers overdue. | **ID:** 84,0% patuh, dengan 16,0% server terbuka melewati batas waktu.
  - _Rationale EN_: Correct: 42 / 50 = 84.0% compliant; 8 / 50 = 16.0% overdue.
  - _Rationale ID_: Benar: 42 / 50 = 84,0% patuh; 8 / 50 = 16,0% terlambat.
- [   ] `opt_3`: **EN:** 92.0% compliant, because 8 unpatched servers represent half of 16%. | **ID:** 92,0% patuh, karena 8 server belum ditambal bernilai setengah dari 16%.
  - _Rationale EN_: Dividing 8 by 100 instead of 50 understates the overdue rate by half.
  - _Rationale ID_: Membagi 8 dengan 100 alih-alih 50 mengecilkan persentase keterlambatan hingga setengahnya.

- **Explanation (EN)**: Dividing the 42 servers patched within the 14-day SLA by 50 in-scope servers gives 84.0% compliance and highlights 8 unmitigated internet-facing exposures.
- **Explanation (ID)**: Membagi 42 server yang ditambal dalam 14 hari dengan 50 server terdampak menghasilkan kepatuhan 84,0% dan menyoroti 8 server berisiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0019 — architecture_eng | L2 (Apply / conceptual)

- **EN Stem**: Six months after hardening 200 Linux payment servers, an IS auditor finds 35 servers now allow SSH password logins and legacy TLS 1.1 ciphers due to ad hoc troubleshooting. Which control best prevents undetected configuration drift?
- **ID Stem**: Enam bulan setelah pengerasan 200 server pembayaran Linux, auditor SI menemukan 35 server kini mengizinkan login kata sandi SSH dan cipher TLS 1.1 lama akibat perbaikan ad hoc. Kontrol mana yang paling efektif mencegah penyimpangan konfigurasi tak terdeteksi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Configuration Management — Baseline Configuration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Relying on an annual spreadsheet attestation signed by system administrators. | **ID:** Mengandalkan pernyataan lembar sebar tahunan yang ditandatangani administrator sistem.
  - _Rationale EN_: Annual attestations miss months of insecure drift between reviews.
  - _Rationale ID_: Pernyataan tahunan membiarkan penyimpangan berlangsung berbulan-bulan tanpa terdeteksi.
- [   ] `opt_1`: **EN:** Printing server configs into paper binders after install. | **ID:** Mencetak berkas konfigurasi server ke dalam map kertas setelah instalasi awal.
  - _Rationale EN_: Static paper records cannot detect live configuration changes on running servers.
  - _Rationale ID_: Arsip kertas statis tidak mampu mendeteksi perubahan konfigurasi langsung pada server.
- [   ] `opt_2`: **EN:** Prohibiting administrators from ever reading system logs during outages. | **ID:** Melarang administrator membaca log sistem kapan pun terjadi gangguan.
  - _Rationale EN_: Blocking log reading hinders troubleshooting without governing configuration state.
  - _Rationale ID_: Melarang pembacaan log menghambat pemulihan tanpa mengendalikan status konfigurasi.
- [KEY] `opt_3`: **EN:** Continuous baseline scanning with automated configuration drift alerts. | **ID:** Pemindaian baseline berkelanjutan disertai peringatan penyimpangan.
  - _Rationale EN_: Correct: Automated baseline enforcement/monitoring catches unauthorized configuration changes immediately.
  - _Rationale ID_: Benar: Pemantauan otomatis terhadap baseline segera mendeteksi perubahan konfigurasi tidak sah.

- **Explanation (EN)**: Automated configuration management and continuous baseline compliance checks detect drift from hardened benchmarks in near real time.
- **Explanation (ID)**: Manajemen konfigurasi otomatis dan pemeriksaan kepatuhan baseline berkelanjutan mendeteksi penyimpangan standar secara cepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0020 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: An IS auditor discovers orphaned payment lines in a corporate accounting database referencing vendor IDs that no longer exist in the master vendor table. Which architectural control prevents this data integrity defect?
- **ID Stem**: Seorang auditor SI menemukan baris pembayaran yatim di basis data akuntansi perusahaan yang merujuk ID vendor yang sudah tidak ada di tabel induk vendor. Kontrol arsitektur mana yang mencegah cacat integritas data ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Information Integrity — Information Input Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Enforcing database foreign-key referential integrity constraints on linked tables. | **ID:** Menerapkan batasan integritas referensial foreign-key basis data pada tabel yang terhubung.
  - _Rationale EN_: Correct: Foreign-key constraints block deleting parent records or inserting invalid child references at the database layer.
  - _Rationale ID_: Benar: Batasan foreign-key mencegah penghapusan data induk atau penyisipan referensi tidak valid di lapisan basis data.
- [   ] `opt_1`: **EN:** Increasing the database backup retention period from 30 days to 90 days. | **ID:** Memperpanjang masa simpan cadangan basis data dari 30 hari menjadi 90 hari.
  - _Rationale EN_: Longer backup retention aids recovery but does not prevent orphaned writes.
  - _Rationale ID_: Masa simpan cadangan lebih lama membantu pemulihan, tetapi tidak mencegah penulisan data yatim.
- [   ] `opt_2`: **EN:** Compressing nightly database export archives using stronger file encryption. | **ID:** Mengompresi arsip ekspor basis data malam hari memakai enkripsi berkas lebih kuat.
  - _Rationale EN_: Archive encryption protects confidentiality at rest rather than relational integrity.
  - _Rationale ID_: Enkripsi arsip melindungi kerahasiaan data diam, bukan integritas relasional tabel.
- [   ] `opt_3`: **EN:** Allowing finance clerks to manually delete orphaned rows every Friday. | **ID:** Mengizinkan staf keuangan menghapus baris yatim secara manual setiap hari Jumat.
  - _Rationale EN_: Manual Friday cleanup is error-prone and leaves financial reporting corrupted all week.
  - _Rationale ID_: Pembersihan manual tiap Jumat rawan salah dan membuat laporan keuangan rusak sepanjang minggu.

- **Explanation (EN)**: Database-level referential integrity (foreign keys) ensures every child transaction maps to a valid parent entity regardless of application-layer shortcuts.
- **Explanation (ID)**: Integritas referensial di tingkat basis data memastikan setiap transaksi anak merujuk ke entitas induk yang sah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0021 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: Migrating workloads to Infrastructure-as-a-Service (IaaS), an engineering manager tells the IS auditor that OS patching and object-storage bucket permissions are now handled by the cloud provider. How should the auditor evaluate this claim?
- **ID Stem**: Saat memigrasikan beban kerja ke Infrastructure-as-a-Service (IaaS), manajer rekayasa memberi tahu auditor SI bahwa penambalan OS dan izin bucket penyimpanan objek kini ditangani penyedia cloud. Bagaimana auditor menilai klaim tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Protect — Platform Security & Data Security | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Require the cloud provider to assign dedicated engineers to patch the customer’s custom apps. | **ID:** Mewajibkan penyedia cloud menugaskan insinyur khusus untuk menambal aplikasi kustom pelanggan.
  - _Rationale EN_: IaaS contracts do not include vendor management of customer guest OS or applications.
  - _Rationale ID_: Kontrak IaaS tidak mencakup pengelolaan OS tamu atau aplikasi kustom milik pelanggan.
- [KEY] `opt_1`: **EN:** Flag it as a misconception because guest OS patching and data access remain customer duties. | **ID:** Catat sebagai kekeliruan karena penambalan OS tamu dan akses data tetap tanggung jawab pelanggan.
  - _Rationale EN_: Correct: In IaaS, the cloud provider secures the physical/hypervisor layer while the customer secures OS, network, IAM, and data.
  - _Rationale ID_: Benar: Pada model IaaS, penyedia mengamankan fisik dan hypervisor, sedangkan pelanggan mengamankan OS, IAM, dan data.
- [   ] `opt_2`: **EN:** Accept the claim because cloud providers assume full security responsibility across all layers. | **ID:** Menerima klaim karena penyedia cloud menanggung seluruh tanggung jawab keamanan di semua lapisan.
  - _Rationale EN_: Cloud providers never assume customer-side IAM or data configuration duties in IaaS.
  - _Rationale ID_: Penyedia cloud tidak pernah menanggung konfigurasi IAM maupun data pelanggan pada layanan IaaS.
- [   ] `opt_3`: **EN:** Limit the audit solely to reviewing the cloud provider’s physical data center badge logs. | **ID:** Membatasi audit hanya pada pemeriksaan log kartu akses pusat data fisik penyedia cloud.
  - _Rationale EN_: Physical facility logs are covered by the provider’s SOC 2 report; the real risk lies in customer configurations.
  - _Rationale ID_: Log fisik ditinjau melalui laporan SOC 2 penyedia; risiko utama ada pada konfigurasi pelanggan.

- **Explanation (EN)**: Under the IaaS shared responsibility model, the customer owns guest OS patching, firewall/security-group rules, IAM permissions, and storage encryption/access settings.
- **Explanation (ID)**: Dalam model tanggung jawab bersama IaaS, pelanggan tetap bertanggung jawab atas penambalan OS tamu, aturan jaringan, IAM, dan izin penyimpanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0022 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: An IS auditor notes that two senior Database Administrators (DBAs) possess sysadmin rights on the core general ledger database and can also purge local database audit logs. Which compensating control package most effectively mitigates this risk?
- **ID Stem**: Auditor SI mencatat dua Database Administrator (DBA) senior memiliki hak sysadmin pada basis data buku besar inti dan juga dapat menghapus log audit lokal basis data. Paket kontrol kompensasi mana yang paling efektif memitigasi risiko ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Audit and Accountability — Protection of Audit Information | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Grant DBAs read-write access to the application source repository to speed up fixes. | **ID:** Memberi DBA hak baca-tulis ke repositori kode sumber aplikasi agar perbaikan lebih cepat.
  - _Rationale EN_: Combining DBA privileges with source code write access worsens segregation-of-duties violations.
  - _Rationale ID_: Menggabungkan hak DBA dengan akses tulis kode sumber memperparah pelanggaran pemisahan tugas.
- [   ] `opt_1`: **EN:** Allow DBAs to review their own monthly activity reports before submitting them to audit. | **ID:** Mengizinkan DBA meninjau laporan aktivitas bulanannya sendiri sebelum diserahkan ke tim audit.
  - _Rationale EN_: Self-review by the privileged operator provides no independent detective assurance.
  - _Rationale ID_: Tinjauan mandiri oleh pemegang hak istimewa tidak memberi jaminan deteksi independen.
- [KEY] `opt_2`: **EN:** Stream database audit logs in real time to an external SIEM inaccessible to DBAs. | **ID:** Kirim log audit basis data secara real-time ke SIEM eksternal yang tidak dapat diakses DBA.
  - _Rationale EN_: Correct: Independent, tamper-evident logging outside DBA control detects unauthorized direct table edits.
  - _Rationale ID_: Benar: Pencatatan independen di luar kendali DBA mendeteksi manipulasi tabel langsung secara efektif.
- [   ] `opt_3`: **EN:** Rotate DBA passwords every 180 days while keeping logs stored on the same database host. | **ID:** Mengganti kata sandi DBA setiap 180 hari sementara log tetap disimpan di host basis data yang sama.
  - _Rationale EN_: Password rotation does not stop an authorized DBA from altering data and erasing local logs.
  - _Rationale ID_: Rotasi kata sandi tidak mencegah DBA yang sah mengubah data lalu menghapus log lokal.

- **Explanation (EN)**: When DBAs require administrative access, streaming audit events to an external, immutable SIEM managed by an independent security team prevents silent log tampering.
- **Explanation (ID)**: Bila DBA membutuhkan hak administratif, pengiriman log secara real-time ke SIEM eksternal yang dikelola tim keamanan independen mencegah penghapusan jejak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0023 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Auditing a scrum-based digital banking squad, an IS auditor finds no traditional signed Waterfall Requirements Document, though every release links Jira stories, automated security scans, and peer-reviewed pull requests. How should the auditor assess SDLC compliance?
- **ID Stem**: Saat mengaudit skuad perbankan digital berbasis scrum, auditor SI tidak menemukan Dokumen Kebutuhan Waterfall bertanda tangan tradisional, namun tiap rilis menautkan cerita Jira, pemindaian keamanan otomatis, dan pull request tertinjau sejawat. Bagaimana auditor menilai kepatuhan SDLC?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Configuration Management & System Acquisition | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Issue a major finding requiring the squad to halt releases until waterfall binders are written. | **ID:** Menerbitkan temuan besar agar skuad menghentikan rilis hingga dokumen waterfall selesai ditulis.
  - _Rationale EN_: Forcing waterfall artifacts on a controlled agile pipeline adds bureaucracy without improving control.
  - _Rationale ID_: Memaksakan dokumen waterfall pada alur agile terkendali hanya menambah birokrasi tanpa nilai kontrol.
- [   ] `opt_1`: **EN:** Skip testing SDLC controls entirely because agile methodologies are exempt from audit. | **ID:** Melewatkan pengujian kontrol SDLC sepenuhnya karena metodologi agile bebas dari audit.
  - _Rationale EN_: Agile delivery still requires verifiable authorization, testing, and separation controls.
  - _Rationale ID_: Pengiriman agile tetap wajib memiliki bukti otorisasi, pengujian, dan pemisahan tugas yang terverifikasi.
- [   ] `opt_2`: **EN:** Accept verbal assurances from the Scrum Master on testing. | **ID:** Menerima pernyataan lisan Scrum Master bahwa seluruh item Sprint sudah diuji.
  - _Rationale EN_: Verbal claims cannot replace inspecting objective toolchain evidence.
  - _Rationale ID_: Klaim lisan tidak dapat menggantikan pemeriksaan bukti objektif dari sistem kerja.
- [KEY] `opt_3`: **EN:** Trace Jira stories through automated tests and peer-reviewed PRs. | **ID:** Telusuri cerita Jira hingga uji otomatis dan persetujuan PR sejawat.
  - _Rationale EN_: Correct: Immutable digital toolchain artifacts satisfy SDLC governance without requiring waterfall paperwork.
  - _Rationale ID_: Benar: Artefak digital yang saling tertaut di toolchain memenuhi tata kelola SDLC tanpa dokumen waterfall.

- **Explanation (EN)**: IS auditors evaluate control objectives—traceability, peer review, automated testing, and release authorization—using native digital artifacts in modern DevSecOps toolchains.
- **Explanation (ID)**: Auditor SI menilai tujuan kontrol—keterlacakan, tinjauan sejawat, uji otomatis, dan otorisasi rilis—melalui artefak digital asli pada toolchain modern.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0024 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A regional hospital plans to donate 40 decommissioned server hard drives that previously stored patient imaging records after running a standard OS quick-format. What is the primary risk an IS auditor should highlight?
- **ID Stem**: Sebuah rumah sakit regional berencana mendonasikan 40 cakram keras server bekas yang pernah menyimpan citra medis pasien setelah menjalankan format cepat OS standar. Apa risiko utama yang harus disoroti auditor SI?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Media Protection — Media Sanitization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Quick-formatting leaves patient data recoverable by forensic tools. | **ID:** Format cepat menyisakan data pasien yang mudah dipulihkan alat forensik.
  - _Rationale EN_: Correct: Quick format only clears directory pointers; certified wiping, cryptographic erasure, or shredding is required.
  - _Rationale ID_: Benar: Format cepat hanya menghapus penunjuk berkas; dibutuhkan penghapusan tersertifikasi atau penghancuran fisik.
- [   ] `opt_1`: **EN:** Donating drives violates hardware warranty terms on the replacement servers. | **ID:** Mendonasikan cakram melanggar ketentuan garansi perangkat keras pada server pengganti.
  - _Rationale EN_: Warranty terms are minor compared to severe patient data breach and regulatory liability.
  - _Rationale ID_: Ketentuan garansi jauh lebih kecil dibanding risiko kebocoran data medis dan sanksi regulasi.
- [   ] `opt_2`: **EN:** Quick-formatting permanently damages drive firmware and prevents future reuse. | **ID:** Format cepat merusak firmware cakram secara permanen sehingga tidak dapat dipakai lagi.
  - _Rationale EN_: Quick formatting does not harm firmware; the issue is incomplete data sanitization.
  - _Rationale ID_: Format cepat tidak merusak firmware; masalahnya adalah sanitasi data yang tidak tuntas.
- [   ] `opt_3`: **EN:** Patient records expire after 90 days and lose secrecy. | **ID:** Data pasien kedaluwarsa otomatis setelah 90 hari dan tidak lagi bersifat rahasia.
  - _Rationale EN_: Protected health information remains confidential regardless of age.
  - _Rationale ID_: Informasi kesehatan terlindungi tetap bersifat rahasia tanpa batas waktu 90 hari.

- **Explanation (EN)**: Standard OS formatting leaves raw sectors intact. Media holding sensitive data must undergo NIST-aligned sanitization (purge/destroy) with documented verification certificates.
- **Explanation (ID)**: Format cepat OS membiarkan sektor data mentah tetap utuh; media berisi data sensitif wajib disanitasi atau dihancurkan secara tersertifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0025 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: Testing a newly launched customer portal API, an IS auditor observes that any logged-in user with a valid JWT can retrieve another customer’s tax invoice simply by changing the `invoice_id` parameter in the URL. Which architectural control is missing?
- **ID Stem**: Saat menguji API portal pelanggan yang baru diluncurkan, auditor SI mendapati setiap pengguna yang sudah masuk dengan JWT sah dapat mengambil faktur pajak pelanggan lain hanya dengan mengganti parameter `invoice_id` di URL. Kontrol arsitektur mana yang terlewat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Access Enforcement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Shortening the JWT expiration window from 60 minutes to 15 minutes. | **ID:** Mempersingkat masa berlaku token JWT dari 60 menit menjadi 15 menit.
  - _Rationale EN_: Shorter token lifetimes still allow an attacker to enumerate other users’ invoices while logged in.
  - _Rationale ID_: Masa berlaku token yang lebih singkat tetap memungkinkan enumerasi faktur saat sesi aktif.
- [KEY] `opt_1`: **EN:** Object-level authorization checking user ownership of each invoice. | **ID:** Otorisasi tingkat objek yang memeriksa kepemilikan faktur pengguna.
  - _Rationale EN_: Correct: Broken Object Level Authorization (BOLA) occurs when endpoints validate authentication but skip resource ownership checks.
  - _Rationale ID_: Benar: Celah BOLA terjadi saat API memvalidasi token autentikasi namun lupa memeriksa kepemilikan objek.
- [   ] `opt_2`: **EN:** Increasing the TLS certificate key length from 2048-bit to 4096-bit RSA. | **ID:** Menaikkan panjang kunci sertifikat TLS dari 2048-bit menjadi 4096-bit RSA.
  - _Rationale EN_: Transport encryption protects traffic in transit but does not enforce server-side authorization.
  - _Rationale ID_: Enkripsi transport melindungi lalu lintas data, bukan otorisasi hak akses di sisi server.
- [   ] `opt_3`: **EN:** Caching all customer invoice responses on a public edge CDN for faster loading. | **ID:** Menyimpan sementara seluruh respons faktur pelanggan di CDN publik agar lebih cepat.
  - _Rationale EN_: Caching private invoices on a public CDN worsens cross-customer data leakage.
  - _Rationale ID_: Menyimpan faktur pribadi di CDN publik justru memperparah kebocoran data antar pelanggan.

- **Explanation (EN)**: APIs must enforce object-level authorization on every request so an authenticated user can only access records tied to their authorized tenant or account.
- **Explanation (ID)**: API wajib menerapkan otorisasi tingkat objek pada setiap permintaan agar pengguna hanya dapat mengakses data miliknya sendiri.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0026 — architecture_eng | L2 (Evaluate / conceptual)

- **EN Stem**: Reviewing a logistics company’s backup architecture, an IS auditor finds the backup storage appliance is joined to the corporate Active Directory domain and managed with the same domain-admin credentials as production servers. What is the primary resilience risk?
- **ID Stem**: Saat meninjau arsitektur cadangan perusahaan logistik, auditor SI menemukan perangkat penyimpanan cadangan tergabung dalam domain Active Directory perusahaan dan dikelola memakai kredensial domain-admin yang sama dengan server produksi. Apa risiko ketahanan utamanya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Recover — Incident Recovery Plan Execution & Backups | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Domain-joined appliances cannot compress incremental backup blocks. | **ID:** Perangkat yang tergabung ke domain tidak dapat mengompresi blok cadangan inkremental.
  - _Rationale EN_: Deduplication and compression function independently of Active Directory membership.
  - _Rationale ID_: Kompresi dan deduplikasi berjalan terlepas dari status keanggotaan Active Directory.
- [   ] `opt_1`: **EN:** Backup schedules will drift unless NTP runs exclusively on the backup appliance. | **ID:** Jadwal pencadangan akan meleset kecuali NTP hanya dijalankan pada perangkat cadangan.
  - _Rationale EN_: Clock sync is handled enterprise-wide and is unrelated to credential isolation.
  - _Rationale ID_: Sinkronisasi waktu dikelola di tingkat jaringan dan tidak terkait isolasi kredensial.
- [KEY] `opt_2`: **EN:** One domain-admin breach lets attackers encrypt or wipe all backups. | **ID:** Kompromi satu domain-admin membuat penyerang dapat menghapus semua cadangan.
  - _Rationale EN_: Correct: Shared domain authentication lets ransomware wipe backups before encrypting production.
  - _Rationale ID_: Benar: Autentikasi domain yang sama memungkinkan ransomware menghapus cadangan sebelum menyerang produksi.
- [   ] `opt_3`: **EN:** Active Directory integration doubles network bandwidth consumption during nightly backups. | **ID:** Integrasi Active Directory menggandakan konsumsi lebar pita jaringan saat pencadangan malam.
  - _Rationale EN_: Domain membership does not double backup traffic; the critical flaw is shared blast radius.
  - _Rationale ID_: Keanggotaan domain tidak menggandakan lalu lintas cadangan; risikonya adalah perluasan dampak serangan.

- **Explanation (EN)**: Resilient backup architectures isolate backup management from corporate Active Directory and enforce immutable (WORM) retention locks.
- **Explanation (ID)**: Arsitektur cadangan yang tangguh memisahkan manajemen cadangan dari Active Directory korporat serta menerapkan kunci retensi tak dapat diubah (WORM).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0027 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: During a data center audit, an IS auditor observes four Linux administrators logging directly into production payment servers via SSH using a shared `root` password stored in a team spreadsheet. Which remediation best restores accountability?
- **ID Stem**: Dalam audit pusat data, auditor SI melihat empat administrator Linux masuk langsung ke server pembayaran produksi melalui SSH memakai kata sandi `root` bersama yang disimpan di lembar sebar tim. Perbaikan mana yang paling tepat memulihkan akuntabilitas?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication — Non-Repudiation & Privileged Access | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep the shared root password but change it manually once every six months. | **ID:** Pertahankan kata sandi root bersama namun ubah secara manual setiap enam bulan sekali.
  - _Rationale EN_: Rotating a shared password still leaves actions unattributable to any single administrator.
  - _Rationale ID_: Mengganti kata sandi bersama tetap tidak dapat menelusuri siapa pelaku suatu tindakan.
- [   ] `opt_1`: **EN:** Move the team spreadsheet from a shared network folder to an encrypted ZIP file. | **ID:** Memindahkan lembar sebar tim dari folder jaringan bersama ke berkas ZIP terenkripsi.
  - _Rationale EN_: Encrypting a shared spreadsheet does not eliminate shared-account non-repudiation gaps.
  - _Rationale ID_: Mengenkripsi lembar sebar bersama tidak mengatasi hilangnya akuntabilitas akun bersama.
- [   ] `opt_2`: **EN:** Restrict SSH access to business hours while keeping direct root login enabled. | **ID:** Membatasi akses SSH hanya pada jam kerja sambil tetap mengaktifkan login root langsung.
  - _Rationale EN_: Time restrictions fail to establish individual attribution or prevent misuse during business hours.
  - _Rationale ID_: Pembatasan jam kerja tetap tidak memberikan atribusi individu atas tindakan administratif.
- [KEY] `opt_3`: **EN:** Block direct root SSH and require individual PAM vault elevation. | **ID:** Nonaktifkan SSH root langsung; wajibkan eskalasi PAM per individu.
  - _Rationale EN_: Correct: Individual login plus PAM checkout and session logging ties every privileged command to a named person.
  - _Rationale ID_: Benar: Login individu disertai checkout PAM dan perekaman sesi mengaitkan tiap perintah ke orang tertentu.

- **Explanation (EN)**: Disabling direct root login and enforcing individual authentication through a Privileged Access Management (PAM) broker ensures non-repudiation and session auditability.
- **Explanation (ID)**: Menonaktifkan login root langsung dan mewajibkan autentikasi individu melalui PAM memastikan akuntabilitas dan keterauditan sesi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0028 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Sampling 30 employee accounts in an ERP system, an IS auditor discovers six staff members who transferred from Procurement to Marketing two years ago still hold active purchase-order approval rights. What control failure explains this finding?
- **ID Stem**: Saat mengambil sampel 30 akun karyawan di sistem ERP, auditor SI menemukan enam staf yang pindah dari Pengadaan ke Pemasaran dua tahun lalu masih memiliki hak persetujuan pesanan pembelian aktif. Kegagalan kontrol apa yang menjelaskan temuan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Account Management & Least Privilege | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Missing transfer revocations and weak periodic access recertification. | **ID:** Absennya pencabutan mutasi dan lemahnya sertifikasi ulang akses berkala.
  - _Rationale EN_: Correct: Access must be adjusted upon role transfers and verified periodically by business data owners.
  - _Rationale ID_: Benar: Hak akses harus disesuaikan saat mutasi peran dan ditinjau berkala oleh pemilik data bisnis.
- [   ] `opt_1`: **EN:** Password complexity rules were set to 10 characters instead of 14 characters. | **ID:** Aturan kompleksitas kata sandi ditetapkan 10 karakter alih-alih 14 karakter.
  - _Rationale EN_: Password length governs credential guessing, not excess authorization after job transfers.
  - _Rationale ID_: Panjang kata sandi mengatur kekuatan kredensial, bukan kelebihan hak akses pasca-mutasi.
- [   ] `opt_2`: **EN:** Marketing employees were not required to complete annual phishing awareness training. | **ID:** Karyawan Pemasaran belum diwajibkan mengikuti pelatihan kesadaran phishing tahunan.
  - _Rationale EN_: Phishing training does not revoke stale ERP entitlements.
  - _Rationale ID_: Pelatihan phishing tidak mencabut hak akses ERP yang sudah usang.
- [   ] `opt_3`: **EN:** The ERP database lacked transparent data encryption on backup volumes. | **ID:** Basis data ERP belum menggunakan enkripsi data transparan pada volume cadangan.
  - _Rationale EN_: Storage encryption is unrelated to privilege creep across internal departments.
  - _Rationale ID_: Enkripsi penyimpanan tidak berkaitan dengan penumpukan hak akses antar departemen.

- **Explanation (EN)**: Privilege creep occurs when mover processes fail to revoke prior roles and periodic access reviews rubber-stamp or skip entitlement checks.
- **Explanation (ID)**: Penumpukan hak akses terjadi ketika proses mutasi gagal mencabut peran lama dan tinjauan akses berkala tidak berjalan efektif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0029 — iam_network | L2 (Analyze / conceptual)

- **EN Stem**: Investigating a suspected insider privilege abuse incident, an IS auditor finds that firewall timestamps trail Active Directory logs by 14 minutes and local admins can truncate Windows event logs. Which pair of controls resolves both audit weaknesses?
- **ID Stem**: Saat menyelidiki dugaan penyalahgunaan hak akses orang dalam, auditor SI menemukan stempel waktu firewall tertinggal 14 menit dari log Active Directory dan admin lokal dapat menghapus log peristiwa Windows. Pasangan kontrol mana yang mengatasi kedua kelemahan audit tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Audit and Accountability — Time Stamps & Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disabling local event logging on domain controllers to reduce CPU overhead. | **ID:** Menonaktifkan pencatatan peristiwa lokal di pengendali domain demi mengurangi beban CPU.
  - _Rationale EN_: Turning off logging eliminates essential security audit trails.
  - _Rationale ID_: Mematikan pencatatan menghapus jejak audit keamanan yang sangat vital.
- [KEY] `opt_1`: **EN:** Enterprise NTP sync and real-time forwarding to immutable WORM logs. | **ID:** Sinkronisasi NTP korporat dan pengiriman ke log WORM tak terubah.
  - _Rationale EN_: Correct: Authoritative NTP aligns event timelines while WORM/centralized SIEM prevents local log tampering.
  - _Rationale ID_: Benar: NTP menyelaraskan lini masa kejadian dan penyimpanan WORM mencegah penghapusan log lokal.
- [   ] `opt_2`: **EN:** Manual weekly clock adjustments and storing CSV log exports on a shared NAS. | **ID:** Penyesuaian jam manual mingguan serta penyimpanan ekspor log CSV di NAS bersama.
  - _Rationale EN_: Manual clock checks drift quickly and shared NAS folders remain vulnerable to alteration.
  - _Rationale ID_: Penyesuaian jam manual cepat meleset dan folder NAS bersama tetap rentan diubah.
- [   ] `opt_3`: **EN:** Reducing log verbosity to critical errors only so local disk buffers never wrap. | **ID:** Mengurangi detail log hanya pada galat kritis agar buffer disk lokal tidak penuh.
  - _Rationale EN_: Dropping authentication and access events blinds investigations.
  - _Rationale ID_: Menghilangkan pencatatan autentikasi dan akses membuat penyelidikan kehilangan bukti.

- **Explanation (EN)**: Forensic and audit integrity depend on synchronized clocks (NTP) for cross-system correlation and immutable centralized log storage beyond local admin reach.
- **Explanation (ID)**: Integritas audit dan forensik bergantung pada sinkronisasi waktu NTP dan penyimpanan log terpusat yang kebal manipulasi admin lokal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0030 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: A corporate treasury portal currently authenticates wire-transfer approvers using passwords plus SMS one-time passcodes. Following recent SIM-swapping attempts in the region, which authentication upgrade should the IS auditor recommend?
- **ID Stem**: Portal perbendaharaan korporat saat ini mengautentikasi penyetuju transfer dana memakai kata sandi ditambah kode OTP SMS. Menyusul maraknya upaya SIM-swapping di wilayah tersebut, peningkatan autentikasi mana yang sebaiknya direkomendasikan auditor SI?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication — Multi-Factor Authentication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Send the same six-digit numeric OTP to the user’s corporate email inbox instead. | **ID:** Mengirimkan kode OTP enam digit yang sama ke kotak masuk email perusahaan pengguna.
  - _Rationale EN_: Email OTPs remain vulnerable to credential reuse and phishing.
  - _Rationale ID_: OTP melalui email tetap rentan terhadap phishing dan pengambilalihan akun.
- [   ] `opt_1`: **EN:** Add three personal security questions such as mother’s maiden name at login. | **ID:** Menambahkan tiga pertanyaan keamanan pribadi seperti nama gadis ibu saat login.
  - _Rationale EN_: Static knowledge-based questions are easily researched via social engineering.
  - _Rationale ID_: Pertanyaan keamanan statis mudah ditebak atau dicari melalui rekayasa sosial.
- [KEY] `opt_2`: **EN:** Deploy origin-bound FIDO2/WebAuthn hardware tokens for approvers. | **ID:** Terapkan token keras FIDO2/WebAuthn yang terikat ke domain portal.
  - _Rationale EN_: Correct: Cryptographic origin-bound MFA eliminates both SIM-swap interception and adversary-in-the-middle phishing.
  - _Rationale ID_: Benar: MFA kriptografis berbasis domain meniadakan intersepsi SIM-swap maupun phishing perantara.
- [   ] `opt_3`: **EN:** Require users to enter two separate passwords memorized from different character sets. | **ID:** Mewajibkan pengguna memasukkan dua kata sandi terpisah dari himpunan karakter berbeda.
  - _Rationale EN_: Two passwords remain a single knowledge factor and fail true multi-factor separation.
  - _Rationale ID_: Dua kata sandi tetap tergolong satu faktor pengetahuan yang sama.

- **Explanation (EN)**: Phishing-resistant MFA (FIDO2/WebAuthn) binds cryptographic assertions to the legitimate domain, neutralizing SMS interception and credential replay.
- **Explanation (ID)**: MFA tahan phishing (FIDO2/WebAuthn) mengikat bukti kriptografis ke domain asli sehingga kebal terhadap SIM-swap dan phishing.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0031 — iam_network | L2 (Apply / conceptual)

- **EN Stem**: Reviewing internal network topology, an IS auditor discovers that employee office laptops on the corporate Wi-Fi subnet can initiate direct RDP and SMB connections to production database servers. Which control most directly reduces lateral movement risk?
- **ID Stem**: Saat meninjau topologi jaringan internal, auditor SI menemukan laptop karyawan di subnet Wi-Fi kantor dapat membuka koneksi RDP dan SMB langsung ke server basis data produksi. Kontrol mana yang paling langsung menekan risiko pergerakan lateral?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Protect — Network Integrity & Segmentation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable DNS resolution on the corporate Wi-Fi while leaving all IP subnets routable. | **ID:** Menonaktifkan resolusi DNS pada Wi-Fi kantor sementara seluruh subnet IP tetap dapat dirutekan.
  - _Rationale EN_: Attackers and worms scan raw IP ranges directly without needing DNS.
  - _Rationale ID_: Penyerang dan worm dapat memindai rentang IP langsung tanpa bergantung pada DNS.
- [   ] `opt_1`: **EN:** Change the database listening port from 1433 to 1434 without adding firewall filters. | **ID:** Mengganti port layanan basis data dari 1433 ke 1434 tanpa menambahkan penyaringan firewall.
  - _Rationale EN_: Port obfuscation is trivially bypassed by a basic port scan.
  - _Rationale ID_: Mengubah nomor port mudah ditembus oleh pemindaian port sederhana.
- [   ] `opt_2`: **EN:** Increase Wi-Fi WPA2 passphrase rotation frequency to once per quarter. | **ID:** Meningkatkan frekuensi pergantian frasa sandi Wi-Fi WPA2 menjadi sekali setiap kuartal.
  - _Rationale EN_: Wi-Fi passphrase rotation does not isolate compromised internal laptops from production.
  - _Rationale ID_: Pergantian sandi Wi-Fi tidak mengisolasi laptop internal yang sudah terkompromi dari server produksi.
- [KEY] `opt_3`: **EN:** Segment VLANs with default-deny rules blocking direct laptop access. | **ID:** Segmentasi VLAN dengan aturan default-deny yang memblokir akses laptop.
  - _Rationale EN_: Correct: Isolating production databases behind explicit jump-host/PAM policies blocks workstation-borne ransomware.
  - _Rationale ID_: Benar: Mengisolasi basis data produksi di balik kebijakan jump-host/PAM memutus penyebaran ransomware dari laptop.

- **Explanation (EN)**: Network segmentation enforces least-privilege traffic flows, ensuring general user subnets cannot directly reach sensitive database ports.
- **Explanation (ID)**: Segmentasi jaringan menerapkan prinsip hak akses jaringan minimum agar subnet pengguna umum tidak dapat menjangkau server sensitif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0032 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Auditing an insurance claims application, an IS auditor finds that the AES-256 symmetric key used to encrypt customer national IDs is stored in plaintext inside the application’s `config.yaml` file on the same web server. What is the fundamental flaw?
- **ID Stem**: Saat mengaudit aplikasi klaim asuransi, auditor SI menemukan kunci simetris AES-256 untuk mengenkripsi nomor identitas pelanggan disimpan dalam teks biasa di berkas `config.yaml` pada server web yang sama. Apa kelemahan mendasarnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Communications Protection — Cryptographic Key Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Co-locating plaintext keys with the app lets any server breach decrypt all records. | **ID:** Menyimpan kunci teks biasa bersama aplikasi membuat kebocoran server langsung membuka seluruh data.
  - _Rationale EN_: Correct: Keys must be protected in a dedicated KMS/HSM separate from application servers and encrypted data.
  - _Rationale ID_: Benar: Kunci harus disimpan di KMS/HSM terpisah dari server aplikasi dan data terenkripsi.
- [   ] `opt_1`: **EN:** AES-256 is an obsolete symmetric cipher that should be replaced by Base64 encoding. | **ID:** AES-256 adalah sandi simetris usang yang semestinya diganti dengan pengkodean Base64.
  - _Rationale EN_: AES-256 is strong; Base64 is encoding, not encryption.
  - _Rationale ID_: AES-256 tetap kuat; Base64 hanyalah pengkodean, bukan enkripsi.
- [   ] `opt_2`: **EN:** YAML files cannot preserve 256-bit key entropy without corrupting binary bytes. | **ID:** Berkas YAML tidak mampu mempertahankan entropi kunci 256-bit tanpa merusak byte biner.
  - _Rationale EN_: Key encoding in YAML is not the issue; plaintext exposure and lack of key isolation are.
  - _Rationale ID_: Masalahnya bukan format YAML, melainkan paparan kunci teks biasa tanpa isolasi KMS/HSM.
- [   ] `opt_3`: **EN:** Symmetric encryption should never be used for database columns; only RSA-1024 is valid. | **ID:** Enkripsi simetris tidak boleh dipakai untuk kolom basis data; hanya RSA-1024 yang sah.
  - _Rationale EN_: Symmetric AES-256 is standard for bulk/column encryption, whereas RSA-1024 is deprecated.
  - _Rationale ID_: AES-256 adalah standar enkripsi data massal, sedangkan RSA-1024 sudah usang.

- **Explanation (EN)**: Encryption only protects data when keys are isolated from the data and host environment using a Hardware Security Module (HSM) or managed KMS.
- **Explanation (ID)**: Enkripsi hanya efektif bila kunci diisolasi dari data dan lingkungan server menggunakan HSM atau KMS terkelola.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0033 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: An enterprise integrates 35 SaaS applications with a central Identity Provider (IdP) using SAML 2.0 and SCIM provisioning, replacing local application passwords. What primary audit benefit does this architecture deliver during employee offboarding?
- **ID Stem**: Sebuah perusahaan mengintegrasikan 35 aplikasi SaaS ke Penyedia Identitas (IdP) pusat menggunakan SAML 2.0 dan SCIM, menggantikan kata sandi lokal aplikasi. Manfaat audit utama apa yang diberikan arsitektur ini saat proses offboarding karyawan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication — Federated Identity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Federated SSO removes the requirement to perform periodic user access reviews. | **ID:** SSO terfederasi menghapus kewajiban melakukan tinjauan akses pengguna secara berkala.
  - _Rationale EN_: Periodic access reviews remain necessary to verify role appropriateness.
  - _Rationale ID_: Tinjauan akses berkala tetap diperlukan untuk memastikan kesesuaian peran.
- [KEY] `opt_1`: **EN:** Disabling the central IdP revokes access across all federated apps. | **ID:** Menonaktifkan IdP pusat mencabut akses ke semua aplikasi terfederasi.
  - _Rationale EN_: Correct: Centralized IdP revocation eliminates orphaned local accounts across dozens of SaaS tools.
  - _Rationale ID_: Benar: Pencabutan di IdP pusat mencegah akun yatim tertinggal di puluhan aplikasi SaaS.
- [   ] `opt_2`: **EN:** SAML 2.0 eliminates the need for TLS encryption on web application traffic. | **ID:** SAML 2.0 meniadakan kebutuhan enkripsi TLS pada lalu lintas aplikasi web.
  - _Rationale EN_: SAML assertions still require TLS transport protection.
  - _Rationale ID_: Asersi SAML tetap wajib dilindungi enkripsi TLS saat transit.
- [   ] `opt_3`: **EN:** SCIM automatically grants every new hire administrator rights in all 35 applications. | **ID:** SCIM otomatis memberikan hak administrator kepada tiap karyawan baru di 35 aplikasi.
  - _Rationale EN_: SCIM provisions role-mapped least-privilege access, not universal admin rights.
  - _Rationale ID_: SCIM menyalurkan akses berbasis peran minimum, bukan hak admin menyeluruh.

- **Explanation (EN)**: Integrating SaaS platforms with a central IdP via SAML/OIDC and SCIM streamlines offboarding so terminated employees lose access consistently across all connected systems.
- **Explanation (ID)**: Integrasi SaaS ke IdP pusat via SAML/OIDC dan SCIM memastikan karyawan keluar kehilangan akses secara serentak dan konsisten.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0034 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Auditing remote-work controls for a financial services firm, an IS auditor finds corporate laptops use split-tunnel VPNs that send internet traffic directly through home routers without proxy or DLP inspection. What risk does this introduce?
- **ID Stem**: Saat mengaudit kontrol kerja jarak jauh di perusahaan jasa keuangan, auditor SI mendapati laptop korporat memakai VPN split-tunnel yang mengirim lalu lintas internet langsung lewat router rumah tanpa inspeksi proksi atau DLP. Risiko apa yang muncul?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Remote Access | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Split tunneling forces all internal ERP traffic to traverse public unencrypted HTTP. | **ID:** Split tunneling memaksa seluruh lalu lintas ERP internal melewati HTTP publik tak terenkripsi.
  - _Rationale EN_: Internal corporate subnets still traverse the encrypted VPN tunnel in split-tunnel mode.
  - _Rationale ID_: Subnet internal tetap melewati terowongan VPN terenkripsi pada mode split-tunnel.
- [   ] `opt_1`: **EN:** Home routers automatically gain domain-admin rights over the corporate Active Directory. | **ID:** Router rumah otomatis memperoleh hak domain-admin atas Active Directory perusahaan.
  - _Rationale EN_: Home routers do not receive AD domain-admin privileges from split tunneling.
  - _Rationale ID_: Router rumah tidak memperoleh hak domain-admin akibat konfigurasi split tunneling.
- [KEY] `opt_2`: **EN:** Uninspected traffic bridges malware or leaks data past controls. | **ID:** Lalu lintas tanpa inspeksi membawa malware atau membocorkan data.
  - _Rationale EN_: Correct: Bypassing corporate web filtering and DLP turns the endpoint into a bridge between untrusted networks and internal resources.
  - _Rationale ID_: Benar: Melewati filter web dan DLP membuat laptop menjadi jembatan antara internet tak terpercaya dan jaringan internal.
- [   ] `opt_3`: **EN:** Split tunneling prevents laptops from obtaining valid DHCP addresses on home Wi-Fi. | **ID:** Split tunneling mencegah laptop memperoleh alamat DHCP yang sah di Wi-Fi rumah.
  - _Rationale EN_: Split tunneling functions normally with home DHCP; the issue is bypassing security inspection.
  - _Rationale ID_: Split tunneling bekerja normal dengan DHCP rumah; risikonya adalah terlewatnya inspeksi keamanan.

- **Explanation (EN)**: Without a cloud secure web gateway or full-tunnel enforcement, split tunneling leaves remote endpoints exposed to unmonitored internet threats and data exfiltration.
- **Explanation (ID)**: Tanpa gateway web aman di cloud atau full-tunnel, split tunneling membiarkan titik akhir jarak jauh lepas dari pengawasan DLP dan malware.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0035 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Reviewing source-code repositories for a billing integration service, an IS auditor discovers static, non-expiring database passwords hardcoded inside Python scripts committed to Git. Which corrective measure best addresses this vulnerability?
- **ID Stem**: Saat meninjau repositori kode sumber layanan integrasi penagihan, auditor SI menemukan kata sandi basis data statis tanpa kedaluwarsa tertanam langsung di skrip Python pada Git. Langkah perbaikan mana yang paling tepat mengatasi kerentanan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication — Authenticator Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete the password line in the newest commit while leaving Git history intact. | **ID:** Menghapus baris kata sandi pada kommit terbaru sambil membiarkan riwayat Git tetap utuh.
  - _Rationale EN_: Anyone with repository read access can still extract the active password from Git history.
  - _Rationale ID_: Siapa pun yang memiliki akses baca repositori tetap dapat mengambil kata sandi dari riwayat Git.
- [   ] `opt_1`: **EN:** Encode the hardcoded password in hexadecimal so casual readers cannot recognize it. | **ID:** Mengodekan kata sandi tertanam ke format heksadesimal agar tidak mudah dikenali sekilas.
  - _Rationale EN_: Hexadecimal encoding is trivially decoded and offers zero cryptographic protection.
  - _Rationale ID_: Pengkodean heksadesimal sangat mudah dikembalikan dan tidak memberi perlindungan keamanan.
- [   ] `opt_2`: **EN:** Make the Git repository read-only for QA engineers while keeping secrets in code. | **ID:** Mengubah repositori Git menjadi baca-saja bagi insinyur QA sambil membiarkan rahasia di kode.
  - _Rationale EN_: Read-only users can still read and abuse hardcoded production credentials.
  - _Rationale ID_: Pengguna baca-saja tetap dapat membaca dan menyalahgunakan kredensial produksi di dalam kode.
- [KEY] `opt_3`: **EN:** Revoke exposed secrets, migrate to a secrets manager, and enable pre-commit secret scanning. | **ID:** Cabut rahasia yang terpapar, pindahkan ke pengelola rahasia, dan aktifkan pemindaian prakommit.
  - _Rationale EN_: Correct: Exposed Git credentials must be rotated immediately, replaced with dynamic vault/workload identity, and blocked via CI scanning.
  - _Rationale ID_: Benar: Kredensial di Git wajib segera diganti, dipindahkan ke brankas rahasia, dan dicegah lewat pemindaian CI.

- **Explanation (EN)**: Once committed to Git, a secret is compromised. Remediation requires immediate credential rotation, centralized secrets management, and automated secret-detection gates.
- **Explanation (ID)**: Sekali masuk ke Git, kredensial dianggap bocor; perbaikannya menuntut rotasi segera, penggunaan secrets manager, dan pemindaian otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0036 — iam_network | L1 (Remember / conceptual)

- **EN Stem**: An IS auditor finds 28 contractor accounts that have not logged in for over 120 days yet remain enabled in Active Directory because project managers forgot to submit offboarding tickets. Which preventive control best closes this gap?
- **ID Stem**: Auditor SI menemukan 28 akun kontraktor yang tidak pernah masuk selama lebih dari 120 hari namun tetap aktif di Active Directory karena manajer proyek lupa mengirim tiket offboarding. Kontrol preventif mana yang paling efektif menutup celah ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Account Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Set mandatory contract end-dates and auto-disable accounts after 30–60 days of inactivity. | **ID:** Tetapkan tanggal kedaluwarsa kontrak wajib dan nonaktifkan otomatis akun setelah 30–60 hari tidak aktif.
  - _Rationale EN_: Correct: Automated expiration and inactivity rules remove human-forgetfulness risk.
  - _Rationale ID_: Benar: Kedaluwarsa otomatis dan aturan ketidakaktifan menghilangkan ketergantungan pada kelalaian manusia.
- [   ] `opt_1`: **EN:** Allow contractor accounts to remain active indefinitely unless a security breach occurs. | **ID:** Membiarkan akun kontraktor aktif selamanya kecuali terjadi pelanggaran keamanan.
  - _Rationale EN_: Dormant enabled accounts are prime targets for attackers seeking unmonitored footholds.
  - _Rationale ID_: Akun pasif yang tetap aktif menjadi sasaran empuk penyerang untuk masuk tanpa terdeteksi.
- [   ] `opt_2`: **EN:** Send an annual reminder email asking contractors whether they still need access. | **ID:** Mengirim email pengingat tahunan kepada kontraktor untuk menanyakan apakah akses masih diperlukan.
  - _Rationale EN_: Relying on external contractors to self-report unused access is unreliable.
  - _Rationale ID_: Mengandalkan pelaporan sukarela dari kontraktor eksternal tidak dapat diandalkan.
- [   ] `opt_3`: **EN:** Hide inactive accounts from the global email address book while keeping login enabled. | **ID:** Menyembunyikan akun pasif dari buku alamat email global sambil membiarkan login tetap aktif.
  - _Rationale EN_: Hiding directory visibility does not block authentication.
  - _Rationale ID_: Menyembunyikan akun dari daftar email tidak memblokir proses autentikasi.

- **Explanation (EN)**: Temporary and contractor accounts should carry explicit expiration dates backed by automated inactivity suspension policies.
- **Explanation (ID)**: Akun sementara dan kontraktor harus memiliki tanggal berakhir otomatis yang didukung kebijakan penonaktifan akibat ketidakaktifan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0037 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: Inspecting an enterprise perimeter firewall ruleset, an IS auditor discovers three `Permit Any -> Any` rules marked "temporary troubleshooting" from 18 months ago. What should the auditor recommend first?
- **ID Stem**: Saat memeriksa daftar aturan firewall perimeter perusahaan, auditor SI menemukan tiga aturan `Permit Any -> Any` bertanda "troubleshooting sementara" dari 18 bulan lalu. Apa rekomendasi pertama yang tepat dari auditor?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Communications Protection — Boundary Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rename the rule comments from "temporary" to "permanent baseline" to clear the finding. | **ID:** Mengubah komentar aturan dari "sementara" menjadi "baseline permanen" untuk menutup temuan.
  - _Rationale EN_: Relabeling an insecure rule does not mitigate the excessive exposure.
  - _Rationale ID_: Mengganti label komentar tidak menghilangkan risiko paparan jaringan yang terlalu luas.
- [KEY] `opt_1`: **EN:** Analyze hit logs to replace broad rules with least-privilege rules and enforce rule expiry. | **ID:** Analisis log hit untuk mengganti aturan longgar dengan hak minimum serta terapkan masa berlaku aturan.
  - _Rationale EN_: Correct: Reviewing traffic hits safely narrows permissions to required ports/IPs without breaking production.
  - _Rationale ID_: Benar: Menganalisis log lalu lintas membantu mempersempit izin ke port/IP yang sah tanpa mengganggu operasi.
- [   ] `opt_2`: **EN:** Delete all three rules immediately in the middle of peak trading without traffic analysis. | **ID:** Menghapus ketiga aturan tersebut seketika di tengah jam transaksi puncak tanpa analisis lalu lintas.
  - _Rationale EN_: Blindly deleting active rules during peak hours risks an unscheduled production outage.
  - _Rationale ID_: Menghapus aturan aktif tanpa analisis di jam puncak berisiko memutus layanan produksi.
- [   ] `opt_3`: **EN:** Move the three rules to the bottom of the table while keeping them enabled. | **ID:** Memindahkan ketiga aturan ke urutan paling bawah tabel sambil tetap mengaktifkannya.
  - _Rationale EN_: Moving `Permit Any` rules down still permits unmatched malicious traffic.
  - _Rationale ID_: Memindahkan aturan `Permit Any` ke bawah tetap meloloskan lalu lintas berbahaya yang tidak tertangkap di atas.

- **Explanation (EN)**: Overly permissive firewall rules should be analyzed via hit counters, replaced with explicit source/destination/port rules, and governed with mandatory expiration reviews.
- **Explanation (ID)**: Aturan firewall yang terlalu longgar harus dianalisis melalui log hit, dipersempit sesuai prinsip hak minimum, dan diberi batas waktu tinjauan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0038 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: An IS auditor notes that a manufacturing headquarters uses one shared Wi-Fi pre-shared key (PSK) for both engineering laptops and visiting delivery drivers. Which wireless architecture change most effectively resolves this risk?
- **ID Stem**: Seorang auditor SI mencatat kantor pusat manufaktur memakai satu kunci pra-bagi Wi-Fi (PSK) bersama untuk laptop rekayasa maupun pengemudi pengiriman tamu. Perubahan arsitektur nirkabel mana yang paling efektif mengatasi risiko ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Wireless Access | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable MAC address filtering using a manually updated list of visitor phones. | **ID:** Mengaktifkan penyaringan alamat MAC memakai daftar manual ponsel tamu yang berkunjung.
  - _Rationale EN_: MAC addresses are easily spoofed and burdensome to maintain manually.
  - _Rationale ID_: Alamat MAC mudah dipalsukan dan tidak praktis dikelola secara manual.
- [   ] `opt_1`: **EN:** Lower Wi-Fi access point transmit power so signals stop outside the lobby. | **ID:** Menurunkan daya pancar titik akses Wi-Fi agar sinyal berhenti di luar lobi.
  - _Rationale EN_: Lowering power does not segregate visitors already inside the building from internal servers.
  - _Rationale ID_: Menurunkan daya pancar tidak memisahkan tamu di dalam gedung dari server internal.
- [KEY] `opt_2`: **EN:** Deploy 802.1X certificate authentication for corporate devices and isolate guests on a separate VLAN. | **ID:** Terapkan autentikasi sertifikat 802.1X untuk perangkat korporat dan isolasi tamu di VLAN terpisah.
  - _Rationale EN_: Correct: 802.1X ties access to individual device/user identity while guest isolation blocks internal lateral access.
  - _Rationale ID_: Benar: 802.1X mengikat akses ke identitas perangkat/pengguna dan isolasi tamu memblokir akses ke jaringan internal.
- [   ] `opt_3`: **EN:** Hide the Wi-Fi SSID broadcast name while keeping the shared PSK unchanged. | **ID:** Menyembunyikan siaran nama SSID Wi-Fi sambil mempertahankan PSK bersama tanpa perubahan.
  - _Rationale EN_: Hidden SSIDs are trivially discovered in probe frames and offer no real security.
  - _Rationale ID_: SSID tersembunyi mudah ditemukan lewat pemantauan frame nirkabel dan tidak memberi keamanan nyata.

- **Explanation (EN)**: Corporate Wi-Fi requires 802.1X authentication (EAP-TLS) to eliminate shared passphrases, paired with strict VLAN isolation for guest internet traffic.
- **Explanation (ID)**: Wi-Fi korporat memerlukan autentikasi 802.1X untuk menghilangkan sandi bersama, disertai isolasi VLAN ketat bagi jaringan tamu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0039 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: A national payment switch has an approved Recovery Time Objective (RTO) of 2 hours. To trim annual DR expenses, IT proposes replacing the mirrored failover facility with an empty leased building containing only power, cooling, and network drops (a cold site). Why should the IS auditor challenge this proposal?
- **ID Stem**: Sebuah switch pembayaran nasional memiliki Recovery Time Objective (RTO) 2 jam. Untuk memangkas biaya DR tahunan, TI mengusulkan mengganti fasilitas failover cermin dengan gedung sewaan kosong yang hanya memiliki daya, pendingin, dan jalur jaringan (cold site). Mengapa auditor SI harus mengkritisi usulan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning — Alternate Processing Site | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cold sites are prohibited from having electrical generators or raised flooring. | **ID:** Cold site dilarang memiliki generator listrik maupun lantai panggung pusat data.
  - _Rationale EN_: Cold sites actually do include basic facility utilities like power and cooling.
  - _Rationale ID_: Cold site justru memiliki utilitas dasar seperti daya dan pendingin, namun tanpa perangkat TI aktif.
- [   ] `opt_1`: **EN:** Cold sites require zero annual testing because no servers are stored on-site. | **ID:** Cold site tidak memerlukan pengujian tahunan karena tidak ada server di lokasi.
  - _Rationale EN_: All recovery strategies require periodic testing regardless of site type.
  - _Rationale ID_: Semua strategi pemulihan tetap wajib diuji secara berkala terlepas dari jenis lokasinya.
- [   ] `opt_2`: **EN:** A cold site automatically lowers the system’s Recovery Point Objective to zero seconds. | **ID:** Cold site otomatis menurunkan Recovery Point Objective sistem menjadi nol detik.
  - _Rationale EN_: Without live replication, a cold site relies on offline backups and increases data loss.
  - _Rationale ID_: Tanpa replikasi langsung, cold site bergantung pada cadangan luring dan justru memperbesar potensi kehilangan data.
- [KEY] `opt_3`: **EN:** Provisioning hardware and restoring data at a cold site takes days, breaching the 2-hour RTO. | **ID:** Pengadaan perangkat dan pemulihan data di cold site memakan berhari-hari, melanggar RTO 2 jam.
  - _Rationale EN_: Correct: Cold sites lack pre-installed servers and live data replication, making a 2-hour RTO unachievable.
  - _Rationale ID_: Benar: Cold site tidak memiliki server terpasang dan replikasi data langsung sehingga RTO 2 jam mustahil tercapai.

- **Explanation (EN)**: Alternate site selection must align with RTO. A 2-hour RTO requires a hot site or active-active cloud architecture, whereas a cold site suits multi-day or multi-week RTOs.
- **Explanation (ID)**: Pemilihan lokasi cadangan harus selaras dengan RTO; RTO 2 jam membutuhkan hot site atau arsitektur aktif-aktif, bukan cold site.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0040 — secops_testing | L2 (Evaluate / conceptual)

- **EN Stem**: For three consecutive years, a stock brokerage has satisfied its disaster recovery testing policy solely through two-hour conference-room tabletop walkthroughs. Why should an IS auditor recommend progressing to a parallel test?
- **ID Stem**: Selama tiga tahun berturut-turut, sebuah perusahaan pialang saham memenuhi kebijakan uji pemulihan bencana hanya lewat diskusi tabletop dua jam di ruang rapat. Mengapa auditor SI perlu merekomendasikan peningkatan ke pengujian paralel?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning — Contingency Plan Testing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Parallel testing proves backup systems can process live workloads without disrupting production. | **ID:** Pengujian paralel membuktikan sistem cadangan mampu memproses beban kerja nyata tanpa mengganggu produksi.
  - _Rationale EN_: Correct: Parallel tests validate actual technical failover and data integrity safely while production continues running.
  - _Rationale ID_: Benar: Uji paralel memverifikasi kegagalan teknis nyata dan integritas data secara aman saat produksi tetap berjalan.
- [   ] `opt_1`: **EN:** Parallel testing shuts down the primary data center completely to force emergency panic. | **ID:** Pengujian paralel mematikan pusat data utama sepenuhnya untuk memicu kepanikan darurat.
  - _Rationale EN_: Shutting down the primary site describes a full-interruption test, not a parallel test.
  - _Rationale ID_: Mematikan pusat data utama adalah uji interupsi penuh, bukan pengujian paralel.
- [   ] `opt_2`: **EN:** Tabletop walkthroughs are illegal under international financial auditing standards. | **ID:** Diskusi tabletop dilarang keras oleh standar audit keuangan internasional.
  - _Rationale EN_: Tabletop exercises are valid starting points, just insufficient alone to prove technical failover.
  - _Rationale ID_: Uji tabletop sah sebagai langkah awal, namun belum cukup membuktikan pemulihan teknis.
- [   ] `opt_3`: **EN:** Parallel testing eliminates the need to maintain any written recovery runbooks. | **ID:** Pengujian paralel meniadakan kebutuhan memelihara buku panduan pemulihan tertulis.
  - _Rationale EN_: Runbooks remain essential to guide staff during actual recovery execution.
  - _Rationale ID_: Buku panduan pemulihan tetap penting untuk memandu staf saat eksekusi bencana nyata.

- **Explanation (EN)**: While tabletop exercises test communication and role clarity, parallel testing validates that alternate infrastructure and restored data actually function under realistic processing loads.
- **Explanation (ID)**: Diskusi tabletop menguji koordinasi, sedangkan uji paralel membuktikan infrastruktur cadangan dan data pulihan benar-benar berfungsi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0041 — secops_testing | L2 (Apply / quantitative)

- **EN Stem**: A cloud SaaS contract guarantees 99.95% annual availability measured continuously across a 365-day year (525,600 minutes). What is the maximum total downtime allowed before the vendor breaches its SLA?
- **ID Stem**: Kontrak SaaS cloud menjamin ketersediaan tahunan 99,95% yang diukur terus-menerus selama 365 hari (525.600 menit). Berapakah batas maksimum total waktu henti yang diizinkan sebelum vendor melanggar SLA?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning & Service Availability Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 2,628.0 minutes (43.80 hours) | **ID:** 2.628,0 menit (43,80 jam)
  - _Rationale EN_: 2,628 minutes corresponds to 99.5% availability, misplacing a decimal place.
  - _Rationale ID_: 2.628 menit sesuai untuk ketersediaan 99,5%, keliru menggeser satu desimal.
- [KEY] `opt_1`: **EN:** 262.8 minutes (4.38 hours) | **ID:** 262,8 menit (4,38 jam)
  - _Rationale EN_: Correct: (1 − 0.9995) × 525,600 = 0.0005 × 525,600 = 262.8 minutes.
  - _Rationale ID_: Benar: (1 − 0,9995) × 525.600 = 0,0005 × 525.600 = 262,8 menit.
- [   ] `opt_2`: **EN:** 52.6 minutes (0.88 hours) | **ID:** 52,6 menit (0,88 jam)
  - _Rationale EN_: 52.6 minutes corresponds to 99.99% availability, not 99.95%.
  - _Rationale ID_: 52,6 menit sesuai untuk tingkat ketersediaan 99,99%, bukan 99,95%.
- [   ] `opt_3`: **EN:** 525.6 minutes (8.76 hours) | **ID:** 525,6 menit (8,76 jam)
  - _Rationale EN_: 525.6 minutes corresponds to 99.90% availability, double the allowed downtime.
  - _Rationale ID_: 525,6 menit sesuai untuk ketersediaan 99,90%, dua kali lipat batas yang diizinkan.

- **Explanation (EN)**: Multiplying the 0.05% (0.0005) unavailability allowance by 525,600 annual minutes yields 262.8 minutes (4.38 hours) of maximum permitted outage.
- **Explanation (ID)**: Mengalikan toleransi ketidaktersediaan 0,05% (0,0005) dengan 525.600 menit per tahun menghasilkan 262,8 menit (4,38 jam).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0042 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: Suspecting an employee exfiltrated trade secrets from a workstation, an IT manager logs onto the live machine, copies suspicious folders to a USB drive, and reboots it to clear malware. Why does this jeopardize subsequent legal action?
- **ID Stem**: Mencurigai seorang karyawan membocorkan rahasia dagang dari stasiun kerja, manajer TI masuk ke mesin tersebut, menyalin folder mencurigakan ke USB, lalu me-reboot komputer untuk membersihkan malware. Mengapa tindakan ini membahayakan proses hukum berikutnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Containment, Eradication, and Recovery — Evidence Gathering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rebooting clears all BIOS firmware settings and erases the workstation serial number. | **ID:** Reboot menghapus seluruh pengaturan firmware BIOS dan menghilangkan nomor seri komputer.
  - _Rationale EN_: Rebooting wipes volatile RAM and alters disk metadata, not hardware serial numbers.
  - _Rationale ID_: Reboot menghapus memori RAM volatil dan mengubah metadata disk, bukan nomor seri perangkat.
- [   ] `opt_1`: **EN:** Trade secret investigations prohibit collecting any digital evidence from corporate endpoints. | **ID:** Investigasi rahasia dagang melarang pengumpulan bukti digital apa pun dari perangkat korporat.
  - _Rationale EN_: Corporate endpoint evidence is central to insider investigations when collected forensically.
  - _Rationale ID_: Bukti perangkat korporat justru menjadi kunci investigasi bila dikumpulkan sesuai prosedur forensik.
- [KEY] `opt_2`: **EN:** Altering live files and rebooting destroys volatile evidence and breaks chain of custody. | **ID:** Mengubah berkas langsung dan me-reboot merusak bukti volatil serta memutus rantai pengawasan.
  - _Rationale EN_: Correct: Forensic integrity requires bit-level imaging, cryptographic hashing, and documented custody without live modification.
  - _Rationale ID_: Benar: Integritas forensik menuntut pencitraan bit-level, hash kriptografis, dan dokumentasi rantai pengawasan tanpa modifikasi langsung.
- [   ] `opt_3`: **EN:** USB drives automatically re-encrypt copied files using the original employee’s private key. | **ID:** Kandar USB otomatis mengenkripsi ulang berkas salinan memakai kunci pribadi karyawan awal.
  - _Rationale EN_: USB drives do not encrypt copied files with user keys; the issue is evidence contamination.
  - _Rationale ID_: USB tidak mengenkripsi berkas dengan kunci karyawan; masalah utamanya adalah kontaminasi bukti.

- **Explanation (EN)**: Admissible digital forensics relies on preserving volatile memory, taking write-blocked bit-stream images, computing cryptographic hashes, and maintaining an unbroken chain-of-custody log.
- **Explanation (ID)**: Forensik digital yang sah di pengadilan bergantung pada pelestarian RAM, pencitraan bit-stream, hashing kriptografis, dan rantai pengawasan utuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0043 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: A SaaS startup informs an IS auditor that it satisfies its annual penetration-testing obligation by running automated weekly vulnerability scans against external IP addresses. Why is this insufficient?
- **ID Stem**: Sebuah startup SaaS memberi tahu auditor SI bahwa mereka sudah memenuhi kewajiban uji penetrasi tahunan dengan menjalankan pemindaian kerentanan otomatis mingguan terhadap alamat IP eksternal. Mengapa hal ini belum memadai?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring — Penetration Testing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Automated scanners only inspect physical data center locks and ignore network ports. | **ID:** Pemindai otomatis hanya memeriksa kunci fisik pusat data dan mengabaikan port jaringan.
  - _Rationale EN_: Vulnerability scanners do inspect network ports and software versions, just without active exploitation.
  - _Rationale ID_: Pemindai kerentanan memang memeriksa port jaringan dan versi perangkat lunak, tanpa eksploitasi aktif.
- [   ] `opt_1`: **EN:** Weekly scanning is illegal unless performed exclusively by internal helpdesk technicians. | **ID:** Pemindaian mingguan dilarang kecuali dijalankan khusus oleh teknisi meja bantuan internal.
  - _Rationale EN_: Authorized internal or external vulnerability scanning is standard operational hygiene.
  - _Rationale ID_: Pemindaian kerentanan berkala adalah praktik kebersihan operasional standar.
- [   ] `opt_2`: **EN:** Penetration tests require shutting down all firewalls for 48 hours before testing begins. | **ID:** Uji penetrasi mewajibkan penonaktifan seluruh firewall selama 48 jam sebelum pengujian dimulai.
  - _Rationale EN_: Penetration tests evaluate live defenses with firewalls active under agreed Rules of Engagement.
  - _Rationale ID_: Uji penetrasi menguji pertahanan nyata dengan firewall tetap aktif sesuai aturan main.
- [KEY] `opt_3`: **EN:** Scanners flag known signatures without chaining business-logic flaws or testing detection. | **ID:** Pemindai hanya mendeteksi tanda tangan dikenal tanpa merangkai celah logika bisnis maupun menguji deteksi.
  - _Rationale EN_: Correct: Penetration testing evaluates exploitability, lateral movement, and SOC response beyond automated CVE lists.
  - _Rationale ID_: Benar: Uji penetrasi menguji ketercapaian eksploitasi, pergerakan lateral, dan respons SOC di luar daftar CVE otomatis.

- **Explanation (EN)**: Automated scanners catalog known vulnerabilities, whereas penetration testing simulates adversarial tactics—chaining misconfigurations and logic flaws to measure real impact.
- **Explanation (ID)**: Pemindai otomatis mendaftar kerentanan dikenal, sedangkan uji penetrasi mensimulasikan taktik penyerang untuk mengukur dampak nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0044 — secops_testing | L1 (Remember / situational_judgment)

- **EN Stem**: Before an external red team launches an authorized penetration test against a cloud-hosted hospital portal, what governance artifact must be signed by executive management and shared with the cloud/SOC leads?
- **ID Stem**: Sebelum tim merah eksternal meluncurkan uji penetrasi resmi terhadap portal rumah sakit berbasis cloud, artefak tata kelola apa yang harus ditandatangani manajemen eksekutif dan dibagikan ke pimpinan cloud/SOC?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring — Penetration Testing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Formal Rules of Engagement defining scope, test windows, limits, and emergency contacts. | **ID:** Aturan Keterlibatan resmi yang menetapkan ruang lingkup, jendela uji, batasan, dan kontak darurat.
  - _Rationale EN_: Correct: Signed Rules of Engagement provide legal authorization, protect third-party environments, and establish escalation paths.
  - _Rationale ID_: Benar: Rules of Engagement resmi memberi otorisasi hukum, melindungi sistem pihak ketiga, dan menetapkan jalur eskalasi.
- [   ] `opt_1`: **EN:** A verbal agreement during a hallway chat between the pentester and a junior developer. | **ID:** Kesepakatan lisan saat percakapan singkat antara penguji dan seorang pengembang junior.
  - _Rationale EN_: Informal verbal consent lacks legal authority and risks unauthorized system disruption.
  - _Rationale ID_: Persetujuan lisan informal tidak memiliki kekuatan hukum dan berisiko mengganggu sistem.
- [   ] `opt_2`: **EN:** The complete list of patient medical records so testers can verify data confidentiality. | **ID:** Daftar lengkap rekam medis pasien agar penguji dapat memverifikasi kerahasiaan data.
  - _Rationale EN_: Testers never need bulk patient records to demonstrate access flaws.
  - _Rationale ID_: Penguji tidak memerlukan salinan rekam medis pasien untuk membuktikan celah akses.
- [   ] `opt_3`: **EN:** A post-test invoice paid in full prior to defining which IP ranges are in scope. | **ID:** Faktur pasca-uji yang dibayar lunas sebelum menetapkan rentang IP dalam ruang lingkup.
  - _Rationale EN_: Commercial invoicing does not define technical boundaries or authorization.
  - _Rationale ID_: Faktur komersial tidak menetapkan batas teknis maupun otorisasi pengujian.

- **Explanation (EN)**: Signed Rules of Engagement establish legal authorization, explicit IP/domain scope, prohibited denial-of-service actions, and emergency halt contacts.
- **Explanation (ID)**: Rules of Engagement yang ditandatangani menetapkan otorisasi hukum, batas IP/domain, larangan DoS, dan kontak penghentian darurat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0045 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: A hospital SOC detects an active ransomware binary encrypting files on three departmental servers at 09:15. Which action should the incident response lead execute first?
- **ID Stem**: SOC rumah sakit mendeteksi biner ransomware aktif mengenkripsi berkas di tiga server departemen pada pukul 09.15. Tindakan mana yang harus dijalankan pertama kali oleh pimpinan respons insiden?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Containment, Eradication, and Recovery — Containment Strategy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pay the ransom demand immediately using corporate petty cash before assessing backups. | **ID:** Membayar tebusan seketika memakai kas kecil perusahaan sebelum memeriksa cadangan.
  - _Rationale EN_: Paying ransom prematurely ignores recovery options and carries severe legal/compliance risks.
  - _Rationale ID_: Membayar tebusan secara tergesa mengabaikan opsi pemulihan cadangan dan berisiko hukum.
- [KEY] `opt_1`: **EN:** Isolate affected hosts from the network while preserving volatile memory for forensics. | **ID:** Isolasi host terdampak dari jaringan sambil mempertahankan memori volatil untuk forensik.
  - _Rationale EN_: Correct: Network containment stops lateral spread immediately without destroying attack-origin evidence.
  - _Rationale ID_: Benar: Isolasi jaringan menghentikan penyebaran lateral seketika tanpa merusak bukti asal serangan.
- [   ] `opt_2`: **EN:** Immediately wipe and reformat all three servers before notifying the incident commander. | **ID:** Segera menghapus dan memformat ulang ketiga server sebelum memberi tahu komandan insiden.
  - _Rationale EN_: Premature wiping erases root-cause evidence and fails to stop compromised credentials elsewhere.
  - _Rationale ID_: Penghapusan dini menghilangkan bukti akar penyebab dan tidak menghentikan kredensial yang sudah bocor.
- [   ] `opt_3`: **EN:** Wait four hours to observe which additional subnets the malware attempts to encrypt. | **ID:** Menunggu empat jam untuk mengamati subnet tambahan mana yang coba dienkripsi malware.
  - _Rationale EN_: Delaying containment allows catastrophic enterprise-wide encryption.
  - _Rationale ID_: Menunda isolasi membiarkan enkripsi meluas ke seluruh infrastruktur perusahaan.

- **Explanation (EN)**: Per NIST SP 800-61, rapid network containment halts lateral propagation while preserving forensic artifacts needed to identify and close the initial intrusion vector.
- **Explanation (ID)**: Menurut NIST SP 800-61, isolasi jaringan cepat menghentikan penyebaran sembari menjaga bukti forensik untuk menutup celah masuk awal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0046 — secops_testing | L2 (Apply / analytical)

- **EN Stem**: An IS auditor is tasked with detecting potential duplicate vendor payments and split purchase orders across 850,000 annual ERP disbursement records. Which audit technique provides the most comprehensive coverage?
- **ID Stem**: Auditor SI ditugaskan mendeteksi potensi pembayaran vendor ganda dan pemecahan pesanan pembelian di antara 850.000 catatan pencairan ERP tahunan. Teknik audit mana yang memberikan cakupan paling menyeluruh?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Data-Driven Assurance & Anomaly Detection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Interview the accounts payable clerk and accept verbal confirmation that duplicates are blocked. | **ID:** Mewawancarai staf utang usaha dan menerima konfirmasi lisan bahwa duplikasi sudah diblokir.
  - _Rationale EN_: Inquiry alone does not test actual historical disbursement integrity.
  - _Rationale ID_: Wawancara saja tidak menguji integritas transaksi pencairan historis yang sebenarnya.
- [   ] `opt_1`: **EN:** Restrict audit testing to invoices exceeding $1,000,000 while ignoring smaller amounts. | **ID:** Membatasi pengujian audit hanya pada faktur di atas $1.000.000 dan mengabaikan nilai lebih kecil.
  - _Rationale EN_: Split purchase orders deliberately stay below high approval thresholds to evade detection.
  - _Rationale ID_: Pemecahan pesanan pembelian justru sengaja dibuat di bawah ambang batas persetujuan tinggi.
- [KEY] `opt_2`: **EN:** Execute CAATs scripts across the full 850,000-row population to flag anomalies. | **ID:** Jalankan skrip CAATs pada seluruh 850.000 baris populasi untuk menandai anomali.
  - _Rationale EN_: Correct: CAATs test 100% of records deterministically for duplicates, threshold splitting, and unauthorized postings.
  - _Rationale ID_: Benar: CAATs menguji 100% data secara deterministik untuk mendeteksi duplikasi, pemecahan nilai, dan anomali.
- [   ] `opt_3`: **EN:** Print 25 random paper invoices from July and inspect them visually at a desk. | **ID:** Mencetak 25 faktur kertas acak dari bulan Juli lalu memeriksanya secara visual di meja.
  - _Rationale EN_: A tiny manual sample has virtually zero chance of catching scattered duplicate fraud.
  - _Rationale ID_: Sampel manual kecil nyaris mustahil menangkap kecurangan duplikasi yang tersebar.

- **Explanation (EN)**: Computer-Assisted Audit Techniques (CAATs) enable auditors to analyze 100% of high-volume transaction datasets for duplicates, Benford anomalies, and threshold splitting.
- **Explanation (ID)**: CAATs memungkinkan auditor menganalisis 100% data transaksi bervolume tinggi untuk menemukan duplikasi dan pemecahan ambang batas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0047 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Inspecting an on-premises server room housing core hospital systems, an IS auditor observes wet-pipe overhead water sprinklers directly above unshielded server racks and an unlocked emergency exit door. Which risk combination requires immediate remediation?
- **ID Stem**: Saat memeriksa ruang server lokal yang menampung sistem inti rumah sakit, auditor SI melihat penyemprot air pipa basah tepat di atas rak server terbuka dan pintu keluar darurat yang tidak terkunci. Kombinasi risiko mana yang menuntut perbaikan segera?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Physical and Environmental Protection — Access & Fire Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increased network latency caused by water pressure inside ceiling pipes. | **ID:** Peningkatan latensi jaringan akibat tekanan air di dalam pipa langit-langit.
  - _Rationale EN_: Water pipes do not induce packet latency; the hazard is electrical destruction and unauthorized entry.
  - _Rationale ID_: Pipa air tidak memicu latensi jaringan; bahayanya adalah kerusakan perangkat dan akses fisik ilegal.
- [   ] `opt_1`: **EN:** Automatic invalidation of software encryption keys stored inside database tables. | **ID:** Pembatalan otomatis kunci enkripsi perangkat lunak yang tersimpan di dalam tabel basis data.
  - _Rationale EN_: Physical hazards do not invalidate mathematical encryption keys.
  - _Rationale ID_: Bahaya fisik tidak membatalkan kunci enkripsi matematis secara otomatis.
- [   ] `opt_2`: **EN:** Violation of DNSSEC signing intervals on external web servers. | **ID:** Pelanggaran interval penandatanganan DNSSEC pada server web eksternal.
  - _Rationale EN_: DNSSEC signing is a logical network control unrelated to server-room doors or sprinklers.
  - _Rationale ID_: Penandatanganan DNSSEC adalah kontrol jaringan logis yang tidak terkait pintu fisik maupun sprinkler.
- [KEY] `opt_3`: **EN:** Equipment destruction from accidental water discharge and unlogged physical intrusion. | **ID:** Kerusakan perangkat akibat semburan air tak disengaja serta penyusupan fisik tanpa catatan.
  - _Rationale EN_: Correct: Wet-pipe sprinklers risk catastrophic water damage on false triggers, while unlocked exits defeat physical access logs.
  - _Rationale ID_: Benar: Pipa basah berisiko merusak perangkat keras saat pemicu palsu, dan pintu tak terkunci meniadakan kontrol akses fisik.

- **Explanation (EN)**: Data centers require dry-pipe/clean-agent fire suppression to protect electronics and alarmed, access-controlled doors to maintain an auditable physical perimeter.
- **Explanation (ID)**: Pusat data membutuhkan pemadam agen bersih atau pipa kering serta pintu berizin dengan alarm untuk menjaga perimeter fisik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0048 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: Auditing a Security Operations Center (SOC), you find analysts close 4,000 daily low-value informational alerts in bulk without investigation, causing a genuine off-hours domain-admin brute-force alert to go unnoticed for five days. What should the auditor recommend?
- **ID Stem**: Saat mengaudit Security Operations Center (SOC), Anda mendapati analis menutup 4.000 peringatan informasional bernilai rendah secara massal tanpa investigasi, sehingga peringatan brute-force domain-admin di luar jam kerja luput selama lima hari. Apa rekomendasi auditor?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect — Continuous Monitoring & Adverse Event Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Tune SIEM correlation rules to suppress noise and route high-severity alerts with SLAs. | **ID:** Selaraskan aturan korelasi SIEM untuk menekan derau dan arahkan peringatan kritis dengan SLA.
  - _Rationale EN_: Correct: Risk-tiered correlation and SLA-backed triage prevent critical alerts from drowning in informational noise.
  - _Rationale ID_: Benar: Korelasi berbasis risiko dan triase ber-SLA mencegah peringatan kritis tenggelam dalam derau.
- [   ] `opt_1`: **EN:** Disable all SIEM alerting rules for 60 days so analysts can clear old ticket backlogs. | **ID:** Menonaktifkan seluruh aturan peringatan SIEM selama 60 hari agar analis dapat membereskan tunggakan tiket.
  - _Rationale EN_: Turning off SIEM monitoring blinds the organization to active intrusions.
  - _Rationale ID_: Mematikan pemantauan SIEM membuat organisasi buta terhadap penyusupan aktif.
- [   ] `opt_2`: **EN:** Require analysts to manually read every raw firewall packet log in chronological order. | **ID:** Mewajibkan analis membaca setiap log paket firewall mentah secara manual berurutan.
  - _Rationale EN_: Manual raw-packet review is impossible at enterprise scale and worsens fatigue.
  - _Rationale ID_: Membaca log paket mentah secara manual mustahil di skala perusahaan dan memperparah kelelahan.
- [   ] `opt_3`: **EN:** Stop logging failed Active Directory logins so brute-force alerts no longer fire. | **ID:** Menghentikan pencatatan gagal login Active Directory agar peringatan brute-force tidak lagi muncul.
  - _Rationale EN_: Suppressing failed-login telemetry hides real credential attacks.
  - _Rationale ID_: Menghilangkan telemetri gagal login justru menyembunyikan serangan kredensial nyata.

- **Explanation (EN)**: Alert fatigue undermines detective controls. Tuning SIEM rules, prioritizing high-impact correlations, and enforcing triage SLAs restore actionable monitoring.
- **Explanation (ID)**: Kelelahan peringatan melemahkan kontrol detektif; penyelarasan aturan korelasi SIEM dan SLA triase memulihkan efektivitas pemantauan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0049 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: A board audit committee complains that quarterly IT risk reports only list past security incidents after damage has occurred. Which metric serves as a leading Key Risk Indicator (KRI) to warn of rising exposure beforehand?
- **ID Stem**: Komite audit dewan mengeluhkan laporan risiko TI triwulanan hanya mencantumkan insiden keamanan masa lalu setelah kerugian terjadi. Metrik mana yang berfungsi sebagai Key Risk Indicator (KRI) awal untuk memperingatkan kenaikan paparan sebelumnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Monitoring and Review — Key Risk Indicators | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Total square footage of the primary corporate data center facility. | **ID:** Total luas lantai fasilitas pusat data utama milik perusahaan.
  - _Rationale EN_: Facility size is a static physical attribute, not a dynamic risk indicator.
  - _Rationale ID_: Luas fasilitas adalah atribut fisik statis, bukan indikator risiko dinamis.
- [KEY] `opt_1`: **EN:** Percentage of internet-facing servers exceeding the 14-day critical patch SLA. | **ID:** Persentase server terhubung internet yang melewati SLA penambalan kritis 14 hari.
  - _Rationale EN_: Correct: Rising overdue critical patches signal heightened breach likelihood before an exploit occurs.
  - _Rationale ID_: Benar: Kenaikan server kritis yang terlambat ditambal menandakan peningkatan peluang serangan sebelum insiden terjadi.
- [   ] `opt_2`: **EN:** Total legal fees paid last fiscal year after settling a prior data breach. | **ID:** Total biaya hukum yang dibayarkan tahun fiskal lalu setelah menyelesaikan kebocoran data.
  - _Rationale EN_: Historical legal settlements are lagging loss figures, not leading risk signals.
  - _Rationale ID_: Biaya hukum masa lalu adalah angka kerugian historis, bukan indikator risiko awal.
- [   ] `opt_3`: **EN:** Number of new laptops purchased for incoming graduate hires this quarter. | **ID:** Jumlah laptop baru yang dibeli untuk karyawan lulusan baru pada kuartal ini.
  - _Rationale EN_: Hardware procurement volume does not measure control degradation or vulnerability exposure.
  - _Rationale ID_: Volume pengadaan laptop tidak mengukur pelemahan kontrol atau paparan kerentanan.

- **Explanation (EN)**: Effective KRIs track early control degradation—such as overdue critical patches or unreviewed privileged accounts—against predefined escalation thresholds.
- **Explanation (ID)**: KRI yang efektif memantau pelemahan kontrol sejak dini—seperti keterlambatan patch kritis—terhadap ambang batas eskalasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISA-0050 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: Six months after an audit flagged missing MFA on remote VPN logins, IT management submits a newly published MFA policy PDF and asks the IS auditor to close the finding immediately. What should the auditor do before closing it?
- **ID Stem**: Enam bulan setelah audit menandai ketiadaan MFA pada login VPN jarak jauh, manajemen TI menyerahkan PDF kebijakan MFA yang baru diterbitkan dan meminta auditor SI menutup temuan seketika. Apa yang harus dilakukan auditor sebelum menutup temuan tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring — Plan of Action & Milestones | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete the original audit report from the archive once management promises future rollout. | **ID:** Menghapus laporan audit awal dari arsip setelah manajemen berjanji menerapkan di masa depan.
  - _Rationale EN_: Audit records must remain intact and findings stay open until verified.
  - _Rationale ID_: Catatan audit harus tetap utuh dan temuan tetap terbuka sampai terverifikasi.
- [   ] `opt_1`: **EN:** Transfer ownership of the VPN gateway to the internal audit department to enforce MFA. | **ID:** Mengalihkan kepemilikan gateway VPN ke departemen audit internal untuk menegakkan MFA.
  - _Rationale EN_: Internal audit cannot take over operational ownership of IT systems.
  - _Rationale ID_: Audit internal tidak boleh mengambil alih kepemilikan operasional sistem TI.
- [KEY] `opt_2`: **EN:** Re-test live VPN authentication logs and configurations to confirm MFA is enforced. | **ID:** Uji ulang log autentikasi dan konfigurasi VPN langsung guna memastikan MFA benar-benar aktif.
  - _Rationale EN_: Correct: Closing a finding requires objective evidence of operating effectiveness, not merely a written policy.
  - _Rationale ID_: Benar: Menutup temuan membutuhkan bukti objektif efektivitas operasi, bukan sekadar dokumen kebijakan.
- [   ] `opt_3`: **EN:** Close the finding immediately because publishing a policy satisfies management action. | **ID:** Menutup temuan seketika karena penerbitan kebijakan sudah memenuhi tindakan manajemen.
  - _Rationale EN_: Paper policies without technical enforcement leave the vulnerability wide open.
  - _Rationale ID_: Kebijakan tertulis tanpa penerapan teknis membiarkan kerentanan tetap terbuka.

- **Explanation (EN)**: Audit follow-up requires inspecting and re-testing technical configurations and operational logs to confirm remediation actually works in production.
- **Explanation (ID)**: Tindak lanjut audit menuntut pengujian ulang konfigurasi teknis dan log operasional guna memastikan perbaikan berjalan nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

