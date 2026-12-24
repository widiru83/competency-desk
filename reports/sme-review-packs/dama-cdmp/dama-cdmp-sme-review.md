# SME Offline Review Sheet — DAMA-CDMP (v1.3.0)

- **Generated**: `2026-12-24T06:45:22.367Z`
- **Package Version**: `v1.3.0`
- **Package SHA-256**: `9a473fa240ce24663dc5bfb8605ab0c31358f1e5538d494ec37fc5ed3d819f51`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## DAMA-CDMP-0001 — governance | L1 (Understand / conceptual)

- **EN Stem**: A Jakarta telecommunications firm asks its lead database administrator to define the official business formula for monthly customer churn. According to DAMA-DMBOK2, why should a Business Data Steward own this decision instead?
- **ID Stem**: Sebuah perusahaan telekomunikasi di Jakarta meminta administrator basis data utama menetapkan rumus bisnis resmi untuk churn pelanggan bulanan. Menurut DAMA-DMBOK2, mengapa Business Data Steward yang seharusnya memegang keputusan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Roles and Responsibilities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Custodians only govern unstructured documents while stewards exclusively manage relational warehouse tables. | **ID:** Kustodian hanya mengatur dokumen tak terstruktur sedangkan steward khusus mengelola tabel gudang relasional.
  - _Rationale EN_: Stewardship and custodianship apply across both structured and unstructured enterprise data assets.
  - _Rationale ID_: Peran steward dan kustodian berlaku pada seluruh aset data terstruktur maupun tidak terstruktur.
- [KEY] `opt_1`: **EN:** Business stewards own semantics and quality rules; custodians manage infrastructure. | **ID:** Business steward memegang semantik dan aturan mutu; kustodian mengelola infrastruktur.
  - _Rationale EN_: Correct: DAMA-DMBOK2 separates business accountability for meaning and rules (steward) from technical implementation (custodian).
  - _Rationale ID_: Benar: DAMA-DMBOK2 memisahkan akuntabilitas bisnis atas makna dan aturan (steward) dari pengelolaan teknis (kustodian).
- [   ] `opt_2`: **EN:** DBAs cannot read production schemas or view customer counts. | **ID:** DBA dilarang membaca skema produksi atau melihat jumlah pelanggan.
  - _Rationale EN_: DBAs administer schemas and backups; they simply should not unilaterally define business semantics.
  - _Rationale ID_: DBA tetap mengelola skema dan pencadangan, hanya saja tidak berwenang menetapkan semantik bisnis sepihak.
- [   ] `opt_3`: **EN:** Business stewards directly tune SQL indexes and allocate cloud storage volumes for analytics. | **ID:** Business steward secara langsung menyetel indeks SQL dan mengalokasikan volume penyimpanan cloud analitik.
  - _Rationale EN_: Index tuning and storage allocation are technical custodian responsibilities, not business stewardship tasks.
  - _Rationale ID_: Penyetelan indeks dan alokasi penyimpanan merupakan tugas kustodian teknis, bukan peran business steward.

- **Explanation (EN)**: In DAMA-DMBOK2, Business Data Stewards represent business units and are accountable for data definitions, quality thresholds, and usage rules, while Data Custodians handle technical administration, backups, and security controls.
- **Explanation (ID)**: Dalam DAMA-DMBOK2, Business Data Steward mewakili unit bisnis untuk menetapkan definisi, ambang mutu, dan aturan pakai, sementara Data Custodian menangani administrasi teknis dan pencadangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0002 — governance | L2 (Apply / situational_judgment)

- **EN Stem**: Finance reports 42,000 active merchants while Sales reports 48,500 because Sales counts trial accounts and Finance counts only billed accounts. What governance artifact resolves this recurring board-reporting discrepancy?
- **ID Stem**: Divisi Keuangan melaporkan 42.000 merchant aktif sedangkan Penjualan melaporkan 48.500 karena Penjualan menghitung akun uji coba dan Keuangan hanya menghitung akun tertagih. Artefak tata kelola mana yang menyelesaikan selisih laporan direksi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Metadata Management & Data Governance — Business Glossary | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** An automated ETL retry script that refreshes the Sales dashboard every fifteen minutes. | **ID:** Skrip coba-ulang ETL otomatis yang menyegarkan dasbor Penjualan setiap lima belas menit.
  - _Rationale EN_: Refresh frequency does not fix conflicting business definitions of what qualifies as active.
  - _Rationale ID_: Frekuensi penyegaran tidak memperbaiki perbedaan definisi bisnis tentang status akun aktif.
- [   ] `opt_1`: **EN:** A network firewall policy isolating the Finance data mart from Sales analysts. | **ID:** Kebijakan firewall jaringan yang mengisolasi data mart Keuangan dari analis Penjualan.
  - _Rationale EN_: Network isolation prevents collaboration rather than reconciling shared enterprise terminology.
  - _Rationale ID_: Isolasi jaringan menghambat kolaborasi alih-alih menyelaraskan terminologi perusahaan bersama.
- [KEY] `opt_2`: **EN:** A steward-approved Business Glossary entry defining Active Merchant and its formula. | **ID:** Entri Business Glossary disetujui steward yang menetapkan definisi serta rumus Merchant Aktif.
  - _Rationale EN_: Correct: A governed Business Glossary standardizes business terms, scope, and ownership across domains.
  - _Rationale ID_: Benar: Business Glossary yang terkelola menyelaraskan istilah bisnis, cakupan, dan pemilik data lintas domain.
- [   ] `opt_3`: **EN:** A physical ER diagram listing foreign-key constraints between billing and CRM tables. | **ID:** Diagram ER fisik yang mencantumkan batasan foreign-key antara tabel penagihan dan tabel CRM.
  - _Rationale EN_: Physical ER diagrams document table joins, not agreed business semantics for executive KPIs.
  - _Rationale ID_: Diagram ER fisik mendokumentasikan relasi tabel, bukan kesepakatan semantik bisnis untuk KPI.

- **Explanation (EN)**: A Business Glossary provides an enterprise-wide, steward-approved vocabulary linking business terms to authoritative data sources and calculation rules, eliminating conflicting KPI interpretations.
- **Explanation (ID)**: Business Glossary menyediakan kosakata resmi lintas perusahaan yang disetujui steward dan terhubung ke sumber data otoritatif sehingga perbedaan tafsir KPI hilang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0003 — governance | L4 (Evaluate / short_case)

- **EN Stem**: An Indonesian conglomerate operating banking, logistics, and e-commerce subsidiaries found that a purely centralized committee stalled schema approvals for weeks, while uncoordinated local teams duplicated customer identifiers. Which operating model balances enterprise alignment with domain speed?
- **ID Stem**: Sebuah konglomerasi Indonesia yang menjalankan unit perbankan, logistik, dan e-commerce mendapati komite terpusat memperlambat persetujuan skema berminggu-minggu, sementara tim lokal tanpa koordinasi menggandakan pengenal pelanggan. Model operasi mana yang menyeimbangkan keselarasan korporat dan kecepatan domain?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Operating Framework Models | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Decentralized governance where each subsidiary invents independent privacy and identifier formats. | **ID:** Tata kelola terdesentralisasi di mana tiap anak usaha membuat format privasi dan pengenal sendiri.
  - _Rationale EN_: Pure decentralization worsens cross-subsidiary duplication and regulatory inconsistency.
  - _Rationale ID_: Desentralisasi penuh memperparah duplikasi lintas unit dan inkonsistensi kepatuhan regulasi.
- [   ] `opt_1`: **EN:** Centralized command requiring every minor column rename to await quarterly executive board votes. | **ID:** Komando terpusat yang mewajibkan setiap perubahan nama kolom menunggu pemungutan suara direksi kuartalan.
  - _Rationale EN_: Quarterly board votes for minor schema edits recreate the exact delivery bottleneck described.
  - _Rationale ID_: Pemungutan suara direksi kuartalan untuk perubahan kecil mengulang kemacetan pengiriman yang sudah terjadi.
- [   ] `opt_2`: **EN:** Ad-hoc governance via informal Slack threads between engineers. | **ID:** Tata kelola ad-hoc lewat obrolan Slack informal antarinsinyur.
  - _Rationale EN_: Informal chats lack enforceable decision rights, auditability, and cross-unit accountability.
  - _Rationale ID_: Obrolan informal tidak memiliki hak keputusan resmi, jejak audit, maupun akuntabilitas lintas unit.
- [KEY] `opt_3`: **EN:** Federated governance pairing a central Data Council with domain-embedded stewards. | **ID:** Tata kelola terfederasi memadukan Data Council pusat dengan steward di tiap domain.
  - _Rationale EN_: Correct: Federated governance sets core interoperability and compliance standards centrally while delegating execution to domains.
  - _Rationale ID_: Benar: Tata kelola terfederasi menetapkan standar inti secara terpusat namun mendelegasikan eksekusi ke domain.

- **Explanation (EN)**: DAMA-DMBOK2 highlights the Federated Governance model for large diversified enterprises: a central council defines core policies, shared identifiers, and compliance guardrails, while domain stewards execute day-to-day governance.
- **Explanation (ID)**: DAMA-DMBOK2 merekomendasikan model Tata Kelola Terfederasi untuk perusahaan besar beragam: dewan pusat menetapkan kebijakan inti dan standar pengenal, sedangkan steward domain mengeksekusi operasional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0004 — governance | L1 (Remember / conceptual)

- **EN Stem**: Within a DAMA-DMBOK2 governance hierarchy, what is the primary mandate of the Enterprise Data Governance Council (DGC)?
- **ID Stem**: Dalam hierarki tata kelola DAMA-DMBOK2, apakah mandat utama Enterprise Data Governance Council (DGC)?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Organization and Councils | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Ratifying enterprise data policies, arbitrating disputes, and sponsoring priorities. | **ID:** Mengesahkan kebijakan data korporat, menengahi sengketa, dan mensponsori prioritas.
  - _Rationale EN_: Correct: The DGC is the senior decision-making body for policy, dispute escalation, and funding alignment.
  - _Rationale ID_: Benar: DGC adalah badan pengambil keputusan senior untuk kebijakan, eskalasi sengketa, dan arah prioritas.
- [   ] `opt_1`: **EN:** Writing daily Python transformation scripts and monitoring Apache Airflow worker logs. | **ID:** Menulis skrip transformasi Python harian dan memantau log worker Apache Airflow.
  - _Rationale EN_: Pipeline coding and log monitoring are operational data engineering tasks, not council duties.
  - _Rationale ID_: Penulisan pipeline dan pemantauan log merupakan tugas rekayasa data operasional, bukan fungsi dewan.
- [   ] `opt_2`: **EN:** Replacing external financial auditors during statutory annual tax filings. | **ID:** Menggantikan auditor keuangan eksternal selama pelaporan pajak tahunan resmi.
  - _Rationale EN_: The DGC supports compliance readiness but does not replace statutory financial auditors.
  - _Rationale ID_: DGC mendukung kesiapan kepatuhan, tetapi tidak menggantikan peran auditor keuangan eksternal.
- [   ] `opt_3`: **EN:** Approving individual employee password resets and laptop hardware replacements. | **ID:** Menyetujui pengaturan ulang kata sandi karyawan dan penggantian perangkat keras laptop.
  - _Rationale EN_: Endpoint support and password resets belong to IT helpdesk operations.
  - _Rationale ID_: Dukungan perangkat dan pengaturan ulang kata sandi berada di ranah layanan IT helpdesk.

- **Explanation (EN)**: The Data Governance Council (DGC) provides executive oversight: approving policies and standards, arbitrating cross-departmental conflicts, and aligning data initiatives with business strategy.
- **Explanation (ID)**: Data Governance Council (DGC) menjalankan pengawasan eksekutif: mengesahkan kebijakan dan standar, menengahi konflik lintas departemen, serta menyelaraskan inisiatif data dengan strategi bisnis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0005 — governance | L3 (Analyze / analytical)

- **EN Stem**: A newly formed Data Governance Office has budget to onboard only three datasets into formal stewardship this quarter. Which criterion best identifies Critical Data Elements (CDEs) for immediate inclusion?
- **ID Stem**: Kantor Tata Kelola Data yang baru dibentuk hanya memiliki anggaran untuk memasukkan tiga dataset ke pengawasan formal kuartal ini. Kriteria mana yang paling tepat mengidentifikasi Critical Data Elements (CDE) untuk prioritas awal?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Data Valuation & Critical Data Elements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Number of distinct colors used in executive presentation slides referencing the dataset. | **ID:** Jumlah warna berbeda yang digunakan pada salindia presentasi eksekutif terkait dataset tersebut.
  - _Rationale EN_: Presentation styling has no bearing on enterprise data materiality or governance priority.
  - _Rationale ID_: Gaya visual salindia tidak berkaitan dengan materialitas data atau prioritas tata kelola.
- [KEY] `opt_1`: **EN:** High regulatory exposure, direct revenue impact, and measurable cost of poor quality. | **ID:** Paparan regulasi tinggi, dampak pendapatan langsung, serta biaya mutu buruk terukur.
  - _Rationale EN_: Correct: Risk, financial impact, and quality cost determine which data assets are truly critical.
  - _Rationale ID_: Benar: Risiko regulasi, dampak finansial, dan biaya kualitas buruk menentukan aset data paling kritis.
- [   ] `opt_2`: **EN:** Total megabytes consumed on disk regardless of whether any report reads the table. | **ID:** Total megabita yang terpakai di disk tanpa mempedulikan apakah tabel tersebut dipakai laporan.
  - _Rationale EN_: Storage volume alone does not measure business criticality or risk; large log tables may have low value.
  - _Rationale ID_: Volume penyimpanan saja tidak mengukur kekritisan bisnis; tabel log besar belum tentu bernilai tinggi.
- [   ] `opt_3`: **EN:** Alphabetical ordering of schema names inside the legacy enterprise resource planning database. | **ID:** Urutan alfabetis nama skema di dalam basis data perencanaan sumber daya perusahaan lama.
  - _Rationale EN_: Alphabetical order is arbitrary and ignores business risk and value.
  - _Rationale ID_: Urutan alfabetis bersifat acak dan mengabaikan risiko maupun nilai bisnis.

- **Explanation (EN)**: DAMA-DMBOK2 recommends scoping governance around Critical Data Elements (CDEs) driven by business value, regulatory compliance obligations, and the operational cost of defects.
- **Explanation (ID)**: DAMA-DMBOK2 menyarankan pemfokusan tata kelola pada Critical Data Elements (CDE) berdasarkan nilai bisnis, kewajiban regulasi, dan biaya operasional akibat cacat data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0006 — governance | L1 (Understand / conceptual)

- **EN Stem**: While drafting a corporate Data Protection Policy for board approval, an analyst inserts specific TLS cipher suites and Python library versions into the policy text. Why does DAMA-DMBOK2 advise keeping those details in Standards instead?
- **ID Stem**: Saat menyusun Kebijakan Perlindungan Data korporat untuk persetujuan direksi, seorang analis memasukkan daftar cipher TLS spesifik dan versi pustaka Python ke dalam teks kebijakan. Mengapa DAMA-DMBOK2 menyarankan detail tersebut ditaruh di Standar?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Policies, Standards, and Procedures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Policies cannot legally reference encryption concepts in regulated financial institutions. | **ID:** Kebijakan secara hukum dilarang menyebut konsep enkripsi di lembaga keuangan teregulasi.
  - _Rationale EN_: Policies routinely mandate encryption of sensitive data; they just avoid brittle version numbers.
  - _Rationale ID_: Kebijakan lazim mewajibkan enkripsi data sensitif, cukup tanpa mengunci nomor versi perangkat lunak.
- [   ] `opt_1`: **EN:** Technical standards automatically generate SQL migrations without any human review. | **ID:** Standar teknis secara otomatis menghasilkan migrasi SQL tanpa memerlukan tinjauan manusia.
  - _Rationale EN_: Standards are governance documents, not automated code generators.
  - _Rationale ID_: Standar adalah dokumen tata kelola, bukan generator kode migrasi otomatis.
- [KEY] `opt_2`: **EN:** Policies state enduring intent while Standards set evolving technical specifications. | **ID:** Kebijakan menyatakan maksud jangka panjang, sedangkan Standar merinci spesifikasi teknis.
  - _Rationale EN_: Correct: Separating stable policies from evolving standards prevents frequent board re-approvals for technical updates.
  - _Rationale ID_: Benar: Memisahkan kebijakan stabil dari standar teknis mencegah persetujuan ulang direksi tiap ada pembaruan teknis.
- [   ] `opt_3`: **EN:** Standards are optional suggestions that engineering teams may ignore during production releases. | **ID:** Standar hanyalah saran opsional yang boleh diabaikan tim rekayasa saat rilis produksi.
  - _Rationale EN_: Standards are mandatory specifications supporting policy compliance, not optional tips.
  - _Rationale ID_: Standar bersifat wajib untuk memenuhi kebijakan, bukan sekadar saran opsional.

- **Explanation (EN)**: A sound governance hierarchy separates enduring Policies ("what must be achieved"), measurable Standards ("specific technologies/thresholds"), and operational Procedures ("step-by-step execution").
- **Explanation (ID)**: Hierarki tata kelola yang baik memisahkan Kebijakan yang bertahan lama, Standar teknis yang terukur, dan Prosedur operasional langkah demi langkah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0007 — governance | L2 (Apply / situational_judgment)

- **EN Stem**: An enterprise data governance lead must demonstrate to external auditors that dataset classification, least-privilege access reviews, and PII processing notices follow a recognized control catalog. Which NIST SP 800-53 Rev. 5 approach supports this?
- **ID Stem**: Pimpinan tata kelola data perusahaan harus membuktikan kepada auditor eksternal bahwa klasifikasi dataset, tinjauan akses hak minimal, dan pemberitahuan pemrosesan PII mengikuti katalog kontrol resmi. Pendekatan NIST SP 800-53 Rev. 5 mana yang mendukung hal ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Control Families — AC, AU, and PT | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disabling audit logs to save storage during compliance checks. | **ID:** Mematikan log audit untuk menghemat ruang saat pemeriksaan kepatuhan.
  - _Rationale EN_: Disabling audit logs violates AU control requirements and destroys accountability.
  - _Rationale ID_: Menonaktifkan log audit melanggar persyaratan kontrol AU dan menghilangkan jejak akuntabilitas.
- [   ] `opt_1`: **EN:** Granting every analytics intern permanent read-write access to raw payroll schemas. | **ID:** Memberikan akses baca-tulis permanen kepada seluruh peserta magang analitik ke skema gaji mentah.
  - _Rationale EN_: Unrestricted access violates least-privilege principles under Access Control (AC).
  - _Rationale ID_: Akses tanpa batas melanggar prinsip hak minimal dalam keluarga kontrol Access Control (AC).
- [   ] `opt_2`: **EN:** Replacing written data retention schedules with verbal agreements between department managers. | **ID:** Mengganti jadwal retensi data tertulis dengan kesepakatan lisan antarmanajer departemen.
  - _Rationale EN_: Auditable controls require formal, documented policies and verifiable implementation evidence.
  - _Rationale ID_: Kontrol yang dapat diaudit menuntut kebijakan tertulis serta bukti implementasi yang dapat diverifikasi.
- [KEY] `opt_3`: **EN:** Map governance controls to AC, AU, and PT families with assessment evidence. | **ID:** Petakan kontrol tata kelola ke keluarga AC, AU, dan PT dengan bukti penilaian.
  - _Rationale EN_: Correct: Access Control (AC), Audit (AU), and PII Processing and Transparency (PT) directly cover these governance duties.
  - _Rationale ID_: Benar: Keluarga kontrol AC, AU, dan PT (PII Processing and Transparency) mencakup tata kelola akses, audit, dan privasi.

- **Explanation (EN)**: NIST SP 800-53 Rev. 5 integrates security and privacy controls, allowing data governance teams to map classification, access reviews, and privacy notices directly to AC, AU, and PT families.
- **Explanation (ID)**: NIST SP 800-53 Rev. 5 memadukan kontrol keamanan dan privasi sehingga tim tata kelola data dapat memetakan klasifikasi, tinjauan akses, dan pemberitahuan privasi ke keluarga kontrol AC, AU, dan PT.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0008 — governance | L2 (Apply / situational_judgment)

- **EN Stem**: Product squads repeatedly launch new microservices before Data Governance reviews occur, causing costly schema rework post-launch. How should the Data Governance Office redesign its engagement workflow?
- **ID Stem**: Skuad produk berulang kali meluncurkan layanan mikro baru sebelum tinjauan Tata Kelola Data dilakukan, sehingga memicu perbaikan skema yang mahal pasca-rilis. Bagaimana Data Governance Office sebaiknya merancang ulang alur kerjanya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Implementation & Cultural Adoption | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Embed automated metadata, classification, and schema checks into CI/CD gates. | **ID:** Tanamkan pemeriksaan metadata, klasifikasi, dan skema otomatis di gerbang CI/CD.
  - _Rationale EN_: Correct: Shifting governance left into existing delivery pipelines catches issues early with minimal friction.
  - _Rationale ID_: Benar: Menggeser tata kelola ke awal jalur pengiriman menangkap masalah lebih dini dengan hambatan minimal.
- [   ] `opt_1`: **EN:** Schedule manual spreadsheet audits six months after each microservice enters production. | **ID:** Menjadwalkan audit spreadsheet manual enam bulan setelah setiap layanan mikro masuk ke produksi.
  - _Rationale EN_: Post-hoc audits six months later guarantee expensive rework and ongoing non-compliance.
  - _Rationale ID_: Audit manual enam bulan setelah rilis justru memastikan pengerjaan ulang yang mahal.
- [   ] `opt_2`: **EN:** Freeze all releases until legacy tables are rewritten. | **ID:** Bekukan seluruh rilis sampai semua tabel lama ditulis ulang.
  - _Rationale EN_: Halting all business delivery destroys organizational buy-in for data governance.
  - _Rationale ID_: Menghentikan seluruh rilis bisnis merusak dukungan organisasi terhadap program tata kelola data.
- [   ] `opt_3`: **EN:** Ask developers to email database screenshots to the Chief Data Officer every Friday. | **ID:** Meminta pengembang mengirim tangkapan layar basis data melalui email ke Chief Data Officer tiap Jumat.
  - _Rationale EN_: Manual screenshot emails do not scale and provide no automated schema enforcement.
  - _Rationale ID_: Pengiriman tangkapan layar manual tidak berskala dan tidak menegakkan kontrak skema otomatis.

- **Explanation (EN)**: DAMA-DMBOK2 emphasizes embedding governance into existing SDLC and CI/CD workflows so data classification, glossary registration, and schema checks happen naturally before deployment.
- **Explanation (ID)**: DAMA-DMBOK2 menekankan penyisipan tata kelola ke alur SDLC dan CI/CD agar klasifikasi, registrasi glosarium, dan pemeriksaan skema terjadi otomatis sebelum rilis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0009 — governance | L3 (Analyze / analytical)

- **EN Stem**: Every month-end, missing store codes from a point-of-sale application break automated financial consolidation, yet the source team refuses to prioritize fixes. What governance mechanism formally establishes producer accountability?
- **ID Stem**: Setiap akhir bulan, kode toko yang kosong dari aplikasi kasir menggagalkan konsolidasi keuangan otomatis, namun tim sumber menolak memprioritaskan perbaikan. Mekanisme tata kelola mana yang secara resmi menetapkan akuntabilitas produsen data?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance & Data Quality — Service Level Agreements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increasing warehouse compute cluster size so failed consolidation jobs crash faster. | **ID:** Memperbesar ukuran klaster komputasi gudang data agar pekerjaan konsolidasi yang gagal berhenti lebih cepat.
  - _Rationale EN_: Adding compute capacity does not resolve missing source attributes or unclear ownership.
  - _Rationale ID_: Menambah kapasitas komputasi tidak mengatasi atribut sumber yang kosong atau kejelasan kepemilikan.
- [KEY] `opt_1`: **EN:** A Data Sharing Agreement defining completeness SLAs and escalation timelines. | **ID:** Data Sharing Agreement yang menetapkan SLA kelengkapan dan batas waktu eskalasi.
  - _Rationale EN_: Correct: Data Sharing Agreements / Data Contracts bind producers to agreed quality SLAs and remediation paths.
  - _Rationale ID_: Benar: Data Sharing Agreement mengikat produsen data pada SLA mutu yang disepakati dan jalur eskalasi.
- [   ] `opt_2`: **EN:** An ad-hoc spreadsheet macro written by Finance analysts to guess missing store codes. | **ID:** Makro spreadsheet ad-hoc buatan analis Keuangan untuk menebak kode toko yang kosong.
  - _Rationale EN_: Downstream guesswork masks source defects and introduces audit errors in financial reporting.
  - _Rationale ID_: Tebakan di hilir menyembunyikan cacat sumber dan memicu kesalahan audit laporan keuangan.
- [   ] `opt_3`: **EN:** Free-text notes entered manually by cashiers. | **ID:** Catatan teks bebas yang diketik manual oleh kasir.
  - _Rationale EN_: Free-text notes do not enforce structured store codes or bind engineering remediation.
  - _Rationale ID_: Kolom teks bebas tidak menegakkan kode toko terstruktur maupun komitmen perbaikan tim sumber.

- **Explanation (EN)**: Data Sharing Agreements (or Data Contracts) formalize expectations between data producers and consumers, defining completeness thresholds, validation checks, and escalation SLAs.
- **Explanation (ID)**: Data Sharing Agreement memformalkan kesepakatan antara produsen dan konsumen data, mencakup ambang kelengkapan, validasi, serta SLA eskalasi perbaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0010 — governance | L2 (Apply / conceptual)

- **EN Stem**: Three regional logistics applications store country values differently ("ID", "IDN", and "Indonesia"), causing shipment routing failures. Which governance practice prevents this drift?
- **ID Stem**: Tiga aplikasi logistik regional menyimpan nilai negara secara berbeda ("ID", "IDN", dan "Indonesia"), sehingga memicu kegagalan perutean pengiriman. Praktik tata kelola mana yang mencegah penyimpangan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Reference and Master Data — Reference Data Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Converting all country fields into unstructured binary blobs inside the data lake. | **ID:** Mengubah seluruh kolom negara menjadi blob biner tak terstruktur di dalam data lake.
  - _Rationale EN_: Opaque binary blobs destroy queryability and validation of reference codes.
  - _Rationale ID_: Blob biner menghilangkan kemampuan kueri dan validasi atas kode referensi.
- [   ] `opt_1`: **EN:** Deleting historical shipment records whenever an external ISO code list updates. | **ID:** Menghapus riwayat pengiriman historis setiap kali daftar kode ISO eksternal diperbarui.
  - _Rationale EN_: Historical records must be preserved with effective-dated crosswalks, not deleted.
  - _Rationale ID_: Riwayat historis harus dipertahankan dengan pemetaan bertanggal efektif, bukan dihapus.
- [KEY] `opt_2`: **EN:** Centrally govern ISO 3166 code sets and maintain versioned crosswalks. | **ID:** Kelola himpunan kode ISO 3166 terpusat serta pelihara crosswalk berversi.
  - _Rationale EN_: Correct: Reference Data Management standardizes external code sets and maps legacy values via governed crosswalks.
  - _Rationale ID_: Benar: Reference Data Management menstandarkan kode eksternal dan memetakan nilai lama lewat crosswalk terkelola.
- [   ] `opt_3`: **EN:** Allow each microservice to invent custom country codes. | **ID:** Izinkan tiap layanan mikro membuat kode negara sendiri.
  - _Rationale EN_: Custom abbreviations perpetuate fragmentation and integration failures.
  - _Rationale ID_: Singkatan buatan sendiri melanggengkan fragmentasi dan kegagalan integrasi.

- **Explanation (EN)**: Reference Data Management establishes authoritative code sets (such as ISO 3166 and ISO 4217), version control, and stewarded crosswalks so disparate systems interoperate reliably.
- **Explanation (ID)**: Reference Data Management menetapkan himpunan kode otoritatif (seperti ISO 3166), kontrol versi, dan crosswalk terkelola agar sistem berbeda dapat saling terhubung andal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0011 — governance | L4 (Evaluate / analytical)

- **EN Stem**: After one year, a Data Governance Office reports only the number of committee meetings held, prompting the CFO to question its budget. Which metric set best demonstrates tangible governance effectiveness?
- **ID Stem**: Setelah satu tahun, Data Governance Office hanya melaporkan jumlah rapat komite yang digelar sehingga CFO mempertanyakan anggarannya. Kumpulan metrik mana yang paling tepat membuktikan efektivitas tata kelola secara nyata?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Total slide count in quarterly governance decks. | **ID:** Total jumlah salindia pada paparan kuartalan.
  - _Rationale EN_: Activity counts like slides and invites do not measure data quality, risk, or adoption.
  - _Rationale ID_: Hitungan aktivitas seperti salindia dan undangan tidak mengukur mutu data, risiko, maupun adopsi.
- [   ] `opt_1`: **EN:** Raw gigabytes ingested per night into uncatalogued staging buckets without schema checks. | **ID:** Gigabita mentah yang masuk tiap malam ke bucket staging tanpa katalog dan pemeriksaan skema.
  - _Rationale EN_: Uncontrolled ingestion volume without cataloging increases data swamp risk rather than governance value.
  - _Rationale ID_: Volume ingesti tanpa katalog justru memperbesar risiko data swamp alih-alih nilai tata kelola.
- [   ] `opt_2`: **EN:** Number of ad-hoc SQL queries run directly against production transactional databases. | **ID:** Jumlah kueri SQL ad-hoc yang dijalankan langsung ke basis data transaksional produksi.
  - _Rationale EN_: Direct ad-hoc production querying often signals governance gaps, not maturity.
  - _Rationale ID_: Kueri ad-hoc langsung ke produksi sering menandakan celah tata kelola, bukan kematangan.
- [KEY] `opt_3`: **EN:** CDE glossary coverage, policy compliance rate, and incident resolution time. | **ID:** Cakupan glosarium CDE, tingkat kepatuhan kebijakan, dan waktu perbaikan insiden.
  - _Rationale EN_: Correct: Outcome and adoption metrics link governance directly to risk reduction and operational reliability.
  - _Rationale ID_: Benar: Metrik adopsi dan hasil menghubungkan tata kelola langsung ke penurunan risiko dan keandalan operasi.

- **Explanation (EN)**: DAMA-DMBOK2 recommends measuring governance through value, effectiveness, and sustainability metrics—such as CDE coverage, policy adherence, and defect resolution speed—rather than meeting counts.
- **Explanation (ID)**: DAMA-DMBOK2 menyarankan pengukuran tata kelola lewat metrik nilai, efektivitas, dan keberlanjutan—seperti cakupan CDE, kepatuhan kebijakan, dan kecepatan perbaikan cacat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0012 — governance | L4 (Evaluate / situational_judgment)

- **EN Stem**: A fintech lending team plans to train a credit-approval model using postal codes and device brands as proxy features, which disproportionately rejects applicants from rural provinces. What ethical governance action is required before deployment?
- **ID Stem**: Tim pinjaman fintech berencana melatih model persetujuan kredit memakai kode pos dan merek perangkat sebagai fitur proksi, yang secara tidak proporsional menolak pemohon dari provinsi pedesaan. Tindakan tata kelola etis apa yang wajib dilakukan sebelum rilis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Handling Ethics — Bias and Transparency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Run disparate-impact bias testing, drop proxies, and document explainability. | **ID:** Jalankan uji bias dampak, hapus fitur proksi, dan dokumentasikan keterjelasan.
  - _Rationale EN_: Correct: DAMA-DMBOK2 Data Ethics requires fairness testing, proxy review, and transparent decision accountability.
  - _Rationale ID_: Benar: Etika Data DAMA-DMBOK2 menuntut uji keadilan, peninjauan fitur proksi, dan akuntabilitas keputusan.
- [   ] `opt_1`: **EN:** Hide model feature weights from compliance teams so proprietary scoring logic stays secret. | **ID:** Sembunyikan bobot fitur model dari tim kepatuhan agar logika penilaian tetap rahasia.
  - _Rationale EN_: Concealing logic from internal compliance undermines accountability and regulatory auditability.
  - _Rationale ID_: Menyembunyikan logika dari tim kepatuhan merusak akuntabilitas dan kemampuan audit regulasi.
- [   ] `opt_2`: **EN:** Deploy now and wait for customer bias complaints. | **ID:** Luncurkan sekarang dan tunggu keluhan bias nasabah.
  - _Rationale EN_: Waiting for harm and complaints violates proactive ethical risk management.
  - _Rationale ID_: Menunggu kerugian dan keluhan nasabah melanggar prinsip manajemen risiko etis yang proaktif.
- [   ] `opt_3`: **EN:** Retrain the model exclusively on rejected applications to increase approval variance. | **ID:** Latih ulang model hanya memakai aplikasi yang ditolak untuk memperbesar variasi persetujuan.
  - _Rationale EN_: Training only on rejected cases introduces severe selection bias rather than fairness.
  - _Rationale ID_: Melatih hanya pada kasus ditolak menciptakan bias seleksi berat alih-alih keadilan.

- **Explanation (EN)**: DAMA-DMBOK2 emphasizes Data Ethics: organizations must evaluate data provenance, proxy variables, and algorithmic fairness so automated decisions remain lawful, explainable, and non-discriminatory.
- **Explanation (ID)**: DAMA-DMBOK2 menekankan Etika Data: organisasi wajib menguji asal-usul data, variabel proksi, dan keadilan algoritmik agar keputusan otomatis tetap sah, dapat dijelaskan, dan bebas diskriminasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0013 — governance | L2 (Apply / quantitative)

- **EN Stem**: An enterprise tracks Critical Data Elements (CDEs) across four domains: Finance (36/40 stewarded), Customer (28/35 stewarded), Supply Chain (18/25 stewarded), and HR (14/20 stewarded). What is the overall CDE stewardship coverage percentage?
- **ID Stem**: Sebuah perusahaan melacak Critical Data Elements (CDE) di empat domain: Keuangan (36/40 terkelola), Pelanggan (28/35 terkelola), Rantai Pasok (18/25 terkelola), dan SDM (14/20 terkelola). Berapakah persentase cakupan stewardship CDE keseluruhan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Metrics & Reporting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 75.0% (90) | **ID:** 75,0% (90)
  - _Rationale EN_: 75.0% corresponds to 90/120 rather than 96/120.
  - _Rationale ID_: 75,0% sesuai dengan 90/120, bukan 96/120.
- [KEY] `opt_1`: **EN:** 80.0% | **ID:** 80,0%
  - _Rationale EN_: Correct: 96 stewarded CDEs divided by 120 total CDEs equals 80.0%.
  - _Rationale ID_: Benar: 96 CDE terkelola dibagi total 120 CDE menghasilkan 80,0%.
- [   ] `opt_2`: **EN:** 78.0% | **ID:** 78,0%
  - _Rationale EN_: 78.0% miscalculates the unweighted or rounded domain ratios.
  - _Rationale ID_: 78,0% keliru menghitung rasio domain tanpa pembobotan jumlah CDE.
- [   ] `opt_3`: **EN:** 83.3% | **ID:** 83,3%
  - _Rationale EN_: 83.3% (100/120) overstates the actual 96 stewarded CDEs.
  - _Rationale ID_: 83,3% (100/120) melebih-lebihkan jumlah riil 96 CDE terkelola.

- **Explanation (EN)**: Summing across all four domains gives 96 stewarded CDEs out of 120 total CDEs, yielding 96 / 120 = 80.0% overall stewardship coverage.
- **Explanation (ID)**: Menjumlahkan keempat domain menghasilkan 96 CDE terkelola dari total 120 CDE, sehingga cakupan stewardship keseluruhan adalah 96 / 120 = 80,0%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0014 — architecture | L1 (Remember / conceptual)

- **EN Stem**: During a core banking modernization, architects want business stakeholders to validate core entities like Customer, Account, and Loan without getting distracted by VARCHAR lengths or partitioning keys. Which modeling level should they present first?
- **ID Stem**: Dalam modernisasi perbankan inti, arsitek ingin pemangku kepentingan bisnis memvalidasi entitas utama seperti Nasabah, Rekening, dan Pinjaman tanpa terganggu oleh panjang VARCHAR atau kunci partisi. Tingkat pemodelan mana yang harus disajikan lebih dulu?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Modeling and Design — Conceptual, Logical, and Physical Models | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Network topology diagram showing VLAN subnets and firewall port allocations. | **ID:** Diagram topologi jaringan yang menampilkan subnet VLAN serta alokasi port firewall.
  - _Rationale EN_: Network topology does not model business data entities or relationships.
  - _Rationale ID_: Topologi jaringan tidak memodelkan entitas data bisnis maupun relasinya.
- [   ] `opt_1`: **EN:** Binary serialization schema detailing Protobuf field wire tags for RPC payloads. | **ID:** Skema serialisasi biner yang merinci tag wire kolom Protobuf untuk payload RPC.
  - _Rationale EN_: Wire-level serialization formats are low-level transport artifacts, not conceptual business models.
  - _Rationale ID_: Format serialisasi tingkat wire adalah artefak transport rendah, bukan model konsep bisnis.
- [KEY] `opt_2`: **EN:** Conceptual Data Model capturing subject areas, entities, and business relations. | **ID:** Conceptual Data Model yang memuat area subjek, entitas, serta relasi bisnis.
  - _Rationale EN_: Correct: Conceptual models focus on business concepts and relationships independent of technical implementation.
  - _Rationale ID_: Benar: Conceptual Data Model berfokus pada konsep dan relasi bisnis tanpa detail implementasi teknis.
- [   ] `opt_3`: **EN:** Physical Data Model specifying tablespaces, B-tree indexes, and vendor-specific column storage types. | **ID:** Physical Data Model yang merinci tablespace, indeks B-tree, serta tipe penyimpanan kolom spesifik vendor.
  - _Rationale EN_: Physical models introduce DBMS-specific tuning details that overwhelm business validation.
  - _Rationale ID_: Physical Data Model memuat detail penyetelan DBMS yang menyulitkan validasi pemangku kepentingan bisnis.

- **Explanation (EN)**: DAMA-DMBOK2 defines three progressive modeling levels: Conceptual (business entities and scope), Logical (technology-agnostic attributes, keys, normalization), and Physical (DBMS-specific tables, types, indexes, partitions).
- **Explanation (ID)**: DAMA-DMBOK2 membagi tiga tingkat model data: Konseptual (entitas dan cakupan bisnis), Logis (atribut, kunci, normalisasi bebas vendor), dan Fisik (tabel, tipe data, indeks, dan partisi spesifik DBMS).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0015 — architecture | L1 (Understand / analytical)

- **EN Stem**: An e-commerce analytics team queries a 14-table 3NF replica for daily revenue dashboards, causing 40-second BI timeouts. Why does migrating that reporting layer to a Dimensional Star Schema improve analytical usability and query speed?
- **ID Stem**: Tim analitik e-commerce menjalankan kueri dasbor pendapatan harian pada replika 3NF berisi 14 tabel sehingga memicu timeout BI 40 detik. Mengapa memindahkan lapisan pelaporan ke Dimensional Star Schema meningkatkan kecepatan kueri dan kemudahan analisis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Modeling and Design — Relational vs. Dimensional Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Star schemas eliminate primary keys on dimension tables. | **ID:** Star schema menghapus primary key pada tabel dimensi.
  - _Rationale EN_: Dimension tables still require surrogate primary keys to join cleanly with fact tables.
  - _Rationale ID_: Tabel dimensi tetap memerlukan surrogate primary key agar bergabung bersih dengan tabel fakta.
- [   ] `opt_1`: **EN:** Star schemas convert all relational tables into unstructured JSON text files without schemas. | **ID:** Star schema mengubah seluruh tabel relasional menjadi berkas teks JSON tak terstruktur tanpa skema.
  - _Rationale EN_: Dimensional Star Schemas are highly structured relational designs, not schemaless JSON.
  - _Rationale ID_: Dimensional Star Schema adalah desain relasional terstruktur, bukan berkas JSON tanpa skema.
- [   ] `opt_2`: **EN:** Star schemas forbid historical date dimensions so only today’s transactions are stored. | **ID:** Star schema melarang dimensi tanggal historis sehingga hanya transaksi hari ini yang disimpan.
  - _Rationale EN_: Date/time dimensions are foundational to Star Schemas for historical trend analysis.
  - _Rationale ID_: Dimensi tanggal justru menjadi fondasi utama Star Schema untuk analisis tren historis.
- [KEY] `opt_3`: **EN:** Star schemas flatten attributes around numeric facts, reducing query join depth. | **ID:** Star schema meratakan atribut di sekitar tabel fakta sehingga memangkas jumlah join.
  - _Rationale EN_: Correct: Denormalized dimensions and central facts minimize join hops and simplify BI slicing.
  - _Rationale ID_: Benar: Dimensi terdenormalisasi di sekitar tabel fakta meminimalkan jumlah join dan memudahkan pengirisan BI.

- **Explanation (EN)**: 3NF optimizes transactional integrity and write efficiency by removing redundancy, while Kimball Dimensional Star Schemas denormalize attributes into intuitive Dimensions surrounding Fact tables for rapid BI aggregation.
- **Explanation (ID)**: 3NF mengoptimalkan integritas transaksi dengan menghapus redundansi, sedangkan Dimensional Star Schema mendenormalisasi atribut ke tabel Dimensi di sekitar tabel Fakta untuk agregasi BI yang cepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0016 — architecture | L4 (Evaluate / analytical)

- **EN Stem**: A retail data architect is considering splitting a flat `Dim_Product` table (containing Category, Subcategory, and Brand) into separate normalized sub-dimension tables. What trade-off characterizes this Snowflake Schema choice?
- **ID Stem**: Seorang arsitek data ritel mempertimbangkan memecah tabel `Dim_Product` datar (berisi Kategori, Subkategori, dan Merek) menjadi beberapa tabel sub-dimensi ternormalisasi. Pertukaran apa yang menjadi ciri pilihan Snowflake Schema ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Warehousing and BI — Star vs. Snowflake Schemas | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Cuts dimension redundancy and eases hierarchy updates at the cost of extra joins. | **ID:** Mengurangi redundansi dimensi dan memudahkan pembaruan hierarki dengan tambahan join.
  - _Rationale EN_: Correct: Snowflaking normalizes out hierarchies, trading query simplicity for reduced redundancy.
  - _Rationale ID_: Benar: Snowflake menormalisasi hierarki dimensi, menukar kesederhanaan join dengan pengurangan redundansi.
- [   ] `opt_1`: **EN:** Doubles fact-table row counts because every category level must duplicate sales transactions. | **ID:** Menggandakan jumlah baris tabel fakta karena setiap tingkat kategori harus menduplikasi transaksi penjualan.
  - _Rationale EN_: Snowflaking normalizes dimensions; it does not duplicate rows in the fact table.
  - _Rationale ID_: Snowflake menormalisasi tabel dimensi, bukan menduplikasi baris pada tabel fakta.
- [   ] `opt_2`: **EN:** Eliminates surrogate keys across every dimension table. | **ID:** Menghilangkan surrogate key di seluruh tabel dimensi.
  - _Rationale EN_: Snowflake schemas actually rely on additional foreign/surrogate keys to link sub-dimensions.
  - _Rationale ID_: Snowflake schema justru memerlukan tambahan foreign/surrogate key untuk menautkan sub-dimensi.
- [   ] `opt_3`: **EN:** Automatically converts batch warehouses into real-time streaming message brokers. | **ID:** Secara otomatis mengubah gudang data batch menjadi broker pesan streaming waktu nyata.
  - _Rationale EN_: Schema normalization style does not transform batch storage into a streaming broker.
  - _Rationale ID_: Bentuk normalisasi skema tidak mengubah gudang data batch menjadi broker pesan streaming.

- **Explanation (EN)**: In a Snowflake Schema, dimension hierarchies are normalized into related tables. This saves storage and centralizes hierarchy updates, but requires more joins than a flat Star Schema.
- **Explanation (ID)**: Pada Snowflake Schema, hierarki dimensi dinormalisasi menjadi beberapa tabel terkait. Ini menghemat ruang dan memusatkan pembaruan hierarki, namun menambah jumlah join dibanding Star Schema.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0017 — architecture | L1 (Understand / conceptual)

- **EN Stem**: A conglomerate integrating five acquired ERP systems adopts Data Vault 2.0 for its enterprise integration layer so teams can load entities in parallel without breaking historical auditability. How do Hubs, Links, and Satellites divide responsibilities?
- **ID Stem**: Sebuah konglomerasi yang mengintegrasikan lima sistem ERP hasil akuisisi mengadopsi Data Vault 2.0 untuk lapisan integrasi agar tim dapat memuat entitas secara paralel tanpa merusak jejak audit historis. Bagaimana Hub, Link, dan Satellite membagi peran?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Warehousing and BI — Data Vault Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Links replace all foreign keys with unstructured text arrays to bypass referential checks. | **ID:** Link menggantikan seluruh foreign key dengan larik teks tak terstruktur untuk melewati pemeriksaan referensial.
  - _Rationale EN_: Links are structured many-to-many associative tables referencing Hub hash keys.
  - _Rationale ID_: Link adalah tabel asosiatif terstruktur yang mereferensikan hash key dari Hub.
- [KEY] `opt_1`: **EN:** Hubs hold business keys, Links store relations, and Satellites track history. | **ID:** Hub menyimpan business key, Link merekam relasi, dan Satellite melacak riwayat.
  - _Rationale EN_: Correct: That exact separation enables agile, insert-only, parallel loading and full auditability.
  - _Rationale ID_: Benar: Pemisahan tersebut memungkinkan pemuatan paralel insert-only yang lincah dan penuh jejak audit.
- [   ] `opt_2`: **EN:** Hubs store BI dashboards, Links hold CSVs, and Satellites keep logins. | **ID:** Hub menyimpan dasbor BI, Link menampung CSV, dan Satellite menyimpan login.
  - _Rationale EN_: Data Vault is a relational integration model, not a dashboard, file dump, or credential store.
  - _Rationale ID_: Data Vault adalah model integrasi relasional, bukan penyimpanan dasbor, berkas mentah, atau kredensial.
- [   ] `opt_3`: **EN:** Satellites store primary business keys while Hubs overwrite historical changes in place. | **ID:** Satellite menyimpan business key utama sementara Hub menimpa perubahan historis secara langsung.
  - _Rationale EN_: Hubs hold business keys and Data Vault is insert-only; Satellites track historical attribute changes.
  - _Rationale ID_: Hub menyimpan business key dan Data Vault bersifat insert-only; Satellite melacak riwayat atribut.

- **Explanation (EN)**: Data Vault 2.0 isolates core business keys in Hubs, associations in Links, and time-varying descriptive attributes in Satellites—supporting parallel ingestion, schema evolution, and complete historical lineage.
- **Explanation (ID)**: Data Vault 2.0 memisahkan business key inti di Hub, asosiasi di Link, serta atribut deskriptif bersejarah di Satellite sehingga mendukung ingesti paralel dan evolusi skema.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0018 — architecture | L2 (Apply / situational_judgment)

- **EN Stem**: When a corporate client relocates from Jakarta to Surabaya mid-year, tax auditors require Q1 invoices to remain attributed to Jakarta while Q3 invoices reflect Surabaya. Which Slowly Changing Dimension (SCD) strategy satisfies this requirement?
- **ID Stem**: Ketika klien korporat pindah dari Jakarta ke Surabaya di pertengahan tahun, auditor pajak mewajibkan faktur Q1 tetap tercatat di Jakarta sedangkan faktur Q3 mencerminkan Surabaya. Strategi Slowly Changing Dimension (SCD) mana yang memenuhi kebutuhan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Warehousing and BI — Slowly Changing Dimensions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** SCD Type 0: reject all address updates permanently after initial customer onboarding. | **ID:** SCD Tipe 0: tolak seluruh pembaruan alamat secara permanen setelah pendaftaran awal pelanggan.
  - _Rationale EN_: SCD Type 0 prevents recording the legitimate Q3 move to Surabaya.
  - _Rationale ID_: SCD Tipe 0 mencegah pencatatan kepindahan sah ke Surabaya pada kuartal ketiga.
- [   ] `opt_1`: **EN:** SCD Type 4: delete Q1 fact rows whenever a customer changes province. | **ID:** SCD Tipe 4: hapus baris fakta Q1 setiap kali pelanggan berpindah provinsi.
  - _Rationale EN_: Deleting fact rows destroys financial history; SCD Type 4 uses a separate history table, not deletion.
  - _Rationale ID_: Menghapus baris fakta merusak riwayat keuangan; SCD Tipe 4 memakai tabel riwayat terpisah, bukan penghapusan.
- [KEY] `opt_2`: **EN:** SCD Type 2: insert a new dimension row with effective start/end dates and a current-record flag. | **ID:** SCD Tipe 2: sisipkan baris dimensi baru dengan tanggal efektif mulai/akhir serta penanda baris aktif.
  - _Rationale EN_: Correct: SCD Type 2 preserves full historical point-in-time attribution via versioned rows.
  - _Rationale ID_: Benar: SCD Tipe 2 menjaga akurasi historis titik-waktu melalui baris berversi.
- [   ] `opt_3`: **EN:** SCD Type 1: overwrite Jakarta with Surabaya directly on the existing customer dimension row. | **ID:** SCD Tipe 1: timpa Jakarta dengan Surabaya langsung pada baris dimensi pelanggan yang ada.
  - _Rationale EN_: SCD Type 1 destroys history, retroactively misattributing Q1 invoices to Surabaya.
  - _Rationale ID_: SCD Tipe 1 menghapus riwayat sehingga faktur Q1 ikut tercatat di Surabaya secara keliru.

- **Explanation (EN)**: SCD Type 2 tracks historical dimension changes by expiring the previous version (`effective_end_date`, `is_current = false`) and inserting a new row with a new surrogate key, preserving point-in-time fact attribution.
- **Explanation (ID)**: SCD Tipe 2 melacak perubahan dimensi historis dengan menutup masa berlaku baris lama dan menyisipkan baris baru ber-surrogate key baru agar atribusi fakta tetap akurat sesuai waktunya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0019 — architecture | L4 (Evaluate / short_case)

- **EN Stem**: A regional bank needs a single Golden Record of Customer for regulatory reporting and analytics within six months, but cannot modify three legacy core systems to read/write directly from a central MDM hub. Which MDM architecture style fits best?
- **ID Stem**: Sebuah bank regional membutuhkan satu Golden Record Nasabah untuk pelaporan regulasi dan analitik dalam enam bulan, namun belum dapat mengubah tiga sistem inti lama agar membaca/menulis langsung ke hub MDM pusat. Gaya arsitektur MDM mana yang paling sesuai?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Reference and Master Data — MDM Architecture Approaches | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Centralized Transaction style: force all legacy cores to retire immediately and write only to MDM. | **ID:** Gaya Transaksional Terpusat: memaksa seluruh sistem inti langsung pensiun dan menulis hanya ke MDM.
  - _Rationale EN_: Immediate source retirement violates the constraint that legacy cores cannot be modified within six months.
  - _Rationale ID_: Memensiunkan sistem inti seketika melanggar batasan bahwa sistem lama belum dapat diubah dalam enam bulan.
- [   ] `opt_1`: **EN:** Uncontrolled Peer-to-Peer style: allow every application to overwrite every other database directly. | **ID:** Gaya Peer-to-Peer tak terkendali: mengizinkan setiap aplikasi menimpa basis data lain secara langsung.
  - _Rationale EN_: Uncontrolled point-to-point overwrites create race conditions and data corruption.
  - _Rationale ID_: Penimpaan titik-ke-titik tanpa kendali memicu konflik pembaruan dan kerusakan data.
- [   ] `opt_2`: **EN:** Registry-only style with no merged attributes stored anywhere for regulatory reporting. | **ID:** Gaya Registry murni tanpa menyimpan atribut gabungan di mana pun untuk pelaporan regulasi.
  - _Rationale EN_: A pure Registry only stores cross-reference IDs, requiring real-time federation that slows heavy regulatory reporting.
  - _Rationale ID_: Registry murni hanya menyimpan indeks ID silang sehingga menyulitkan pelaporan regulasi berskala besar.
- [KEY] `opt_3`: **EN:** Consolidation style: match and merge sources into a downstream Golden Record. | **ID:** Gaya Konsolidasi: cocokkan dan gabungkan sumber ke Golden Record di hilir.
  - _Rationale EN_: Correct: Consolidation style delivers a trusted Golden Record for analytics/reporting with zero source-system disruption.
  - _Rationale ID_: Benar: Gaya Konsolidasi menghasilkan Golden Record tepercaya untuk analitik tanpa mengganggu penulisan sistem sumber.

- **Explanation (EN)**: DAMA-DMBOK2 outlines four MDM styles: Registry (links only), Consolidation (downstream Golden Record for analytics), Coexistence (syncs Golden Record back to sources), and Centralized/Transaction (authors directly in MDM).
- **Explanation (ID)**: DAMA-DMBOK2 merinci empat gaya MDM: Registry, Consolidation (Golden Record hilir untuk analitik), Coexistence (sinkronisasi balik ke sumber), dan Centralized/Transaction.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0020 — architecture | L2 (Apply / situational_judgment)

- **EN Stem**: After matching two duplicate customer profiles across CRM and KYC systems, MDM detects different phone numbers and email addresses. Which mechanism determines which attribute value wins in the Golden Record?
- **ID Stem**: Setelah mencocokkan dua profil pelanggan duplikat antara sistem CRM dan KYC, MDM mendeteksi nomor ponsel dan alamat email yang berbeda. Mekanisme mana yang menentukan nilai atribut mana yang masuk ke Golden Record?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Reference and Master Data — Match, Merge, and Survivorship | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Attribute survivorship rules ranking source trust, verification, and recency. | **ID:** Aturan survivorship atribut memeringkat keandalan sumber, verifikasi, dan kebaruan.
  - _Rationale EN_: Correct: Survivorship rules define per-attribute precedence (e.g., KYC-verified phone over unverified web form).
  - _Rationale ID_: Benar: Aturan survivorship menetapkan prioritas tiap atribut, misalnya nomor terverifikasi KYC mengalahkan formulir web.
- [   ] `opt_1`: **EN:** Random selection that picks whichever database row returned first from the network. | **ID:** Pemilihan acak yang mengambil baris basis data mana pun yang lebih dulu tiba dari jaringan.
  - _Rationale EN_: Non-deterministic selection produces unstable Golden Records that change across runs.
  - _Rationale ID_: Pemilihan acak menghasilkan Golden Record tidak stabil yang berubah-ubah tiap proses.
- [   ] `opt_2`: **EN:** Concatenating all conflicting phone numbers into a single comma-separated string. | **ID:** Menggabungkan seluruh nomor ponsel yang berbeda menjadi satu teks panjang dipisahkan koma.
  - _Rationale EN_: Concatenating into one string breaks schema validity and downstream SMS delivery.
  - _Rationale ID_: Menggabungkan dalam satu string merusak validitas skema dan pengiriman SMS hilir.
- [   ] `opt_3`: **EN:** Deleting both customer profiles whenever any single non-key attribute disagrees. | **ID:** Menghapus kedua profil pelanggan setiap kali ada satu atribut non-kunci yang berbeda.
  - _Rationale EN_: Deleting valid customer records due to normal attribute updates destroys business continuity.
  - _Rationale ID_: Menghapus profil nasabah sah akibat perbedaan pembaruan atribut merusak operasional bisnis.

- **Explanation (EN)**: In MDM, Match/Merge identifies candidate duplicates, and Survivorship Rules determine at the attribute level which value persists in the Golden Record based on source authority, verification, or most-recent timestamp.
- **Explanation (ID)**: Dalam MDM, Match/Merge mengenali kandidat duplikat, lalu Survivorship Rules menentukan di tingkat atribut nilai mana yang bertahan di Golden Record berdasarkan otoritas sumber atau kebaruan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0021 — architecture | L3 (Analyze / analytical)

- **EN Stem**: An enterprise integrates 12 internal systems using custom point-to-point JSON translators, causing every schema change to break multiple downstream services. How does introducing a Canonical Data Model (CDM) reduce this coupling?
- **ID Stem**: Sebuah perusahaan mengintegrasikan 12 sistem internal memakai penerjemah JSON titik-ke-titik khusus, sehingga setiap perubahan skema merusak banyak layanan hilir. Bagaimana penerapan Canonical Data Model (CDM) mengurangi ketergantungan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Architecture — Enterprise Integration & Canonical Models | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Messages are transmitted as unparsed images so downstream consumers cannot validate fields. | **ID:** Pesan dikirim sebagai gambar tak terurai agar konsumen hilir tidak dapat memvalidasi kolom.
  - _Rationale EN_: Unparsed images prevent automated integration and schema validation.
  - _Rationale ID_: Gambar tak terurai menghalangi integrasi otomatis dan validasi skema.
- [KEY] `opt_1`: **EN:** Systems map once to a shared canonical schema, cutting translators to O(N). | **ID:** Sistem memetakan sekali ke skema kanonik bersama, memangkas penerjemah ke O(N).
  - _Rationale EN_: Correct: Each system maps only to the central canonical contract rather than every peer system.
  - _Rationale ID_: Benar: Tiap sistem hanya memetakan ke kontrak kanonik pusat, bukan ke setiap sistem mitra.
- [   ] `opt_2`: **EN:** Share one physical database password across all systems. | **ID:** Berbagi satu kata sandi basis data fisik untuk semua sistem.
  - _Rationale EN_: Shared database credentials violate security isolation and tight-couple schemas.
  - _Rationale ID_: Berbagi kredensial basis data melanggar isolasi keamanan dan justru mengikat skema secara ketat.
- [   ] `opt_3`: **EN:** All applications are rewritten in the same programming language to eliminate data contracts. | **ID:** Seluruh aplikasi ditulis ulang dalam bahasa pemrograman yang sama untuk menghapus kontrak data.
  - _Rationale EN_: Using one language does not remove semantic differences between system schemas.
  - _Rationale ID_: Bahasa pemrograman yang sama tidak menghilangkan perbedaan semantik antar skema sistem.

- **Explanation (EN)**: A Canonical Data Model (CDM) acts as an enterprise-standard intermediate format for data exchange, reducing translator maintenance from N*(N-1)/2 point-to-point mappings to 2*N mappings.
- **Explanation (ID)**: Canonical Data Model (CDM) berfungsi sebagai format perantara standar perusahaan untuk pertukaran data, memangkas pemeliharaan pemetaan dari N*(N-1)/2 menjadi 2*N.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0022 — architecture | L1 (Remember / conceptual)

- **EN Stem**: An enterprise data catalog records table column data types, ETL batch execution durations, and steward-approved KPI definitions. Which metadata category captures job execution durations and nightly row counts?
- **ID Stem**: Katalog data perusahaan mencatat tipe data kolom tabel, durasi eksekusi batch ETL, serta definisi KPI yang disetujui steward. Kategori metadata mana yang mencakup durasi eksekusi pekerjaan dan jumlah baris malam hari?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Metadata Management — Types of Metadata | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Conceptual Metadata deleted after each pipeline run. | **ID:** Conceptual Metadata yang dihapus setelah pipeline selesai.
  - _Rationale EN_: Operational run logs are retained for observability and audit, not deleted upon completion.
  - _Rationale ID_: Log eksekusi operasional dipertahankan untuk observabilitas dan audit, bukan dihapus saat selesai.
- [   ] `opt_1`: **EN:** Physical Security Metadata, which replaces user authentication tokens. | **ID:** Physical Security Metadata, yang menggantikan token autentikasi pengguna.
  - _Rationale EN_: Job runtime metrics do not serve as user authentication tokens.
  - _Rationale ID_: Metrik waktu jalan pekerjaan tidak berfungsi sebagai token autentikasi pengguna.
- [KEY] `opt_2`: **EN:** Operational Metadata tracking pipeline runtimes, row counts, and logs. | **ID:** Operational Metadata yang melacak durasi pipeline, jumlah baris, dan log.
  - _Rationale EN_: Correct: Operational metadata describes runtime execution, volume, and job health.
  - _Rationale ID_: Benar: Operational metadata mendeskripsikan eksekusi waktu jalan, volume, dan kesehatan proses.
- [   ] `opt_3`: **EN:** Business Metadata, which exclusively stores database B-tree index block sizes. | **ID:** Business Metadata, yang khusus menyimpan ukuran blok indeks B-tree basis data.
  - _Rationale EN_: Business metadata covers glossary terms and ownership, not B-tree block sizes or job logs.
  - _Rationale ID_: Business metadata mencakup istilah glosarium dan pemilik, bukan ukuran blok indeks atau log proses.

- **Explanation (EN)**: DAMA-DMBOK2 classifies metadata into Business (definitions, stewards, rules), Technical (schemas, data types, transformations), and Operational (job runtimes, row counts, error logs).
- **Explanation (ID)**: DAMA-DMBOK2 membagi metadata menjadi Bisnis (definisi, steward, aturan), Teknis (skema, tipe data, transformasi), dan Operasional (durasi proses, jumlah baris, log kesalahan).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0023 — architecture | L2 (Apply / situational_judgment)

- **EN Stem**: A core ERP team plans to rename and split the `tax_code` column next sprint, potentially breaking dozens of downstream warehouse tables and regulatory reports. Which capability identifies every affected downstream asset before deployment?
- **ID Stem**: Tim ERP inti berencana mengganti nama dan memecah kolom `tax_code` pada sprint mendatang, yang berisiko memutus puluhan tabel gudang data serta laporan regulasi di hilir. Kapabilitas mana yang mengidentifikasi seluruh aset terdampak sebelum rilis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Metadata Management — Data Lineage and Impact Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disk defragmentation utilities measuring physical storage fragmentation on backup tapes. | **ID:** Utilitas defragmentasi disk yang mengukur fragmentasi penyimpanan fisik pada pita cadangan.
  - _Rationale EN_: Disk utilities inspect storage blocks, not logical column dependencies.
  - _Rationale ID_: Utilitas disk memeriksa blok penyimpanan, bukan ketergantungan kolom logis.
- [   ] `opt_1`: **EN:** Manual interviews conducted after the column rename breaks production dashboards. | **ID:** Wawancara manual yang dilakukan setelah perubahan nama kolom merusak dasbor produksi.
  - _Rationale EN_: Reactive post-failure interviews cause avoidable outages instead of pre-change impact analysis.
  - _Rationale ID_: Wawancara reaktif setelah kegagalan memicu gangguan yang semestinya dapat dicegah.
- [   ] `opt_2`: **EN:** Database connection metrics tracking idle TCP sockets. | **ID:** Metrik koneksi basis data pelacak soket TCP menganggur.
  - _Rationale EN_: TCP socket metrics show network connections, not SQL or BI column dependencies.
  - _Rationale ID_: Metrik soket TCP menunjukkan koneksi jaringan, bukan ketergantungan kolom SQL atau BI.
- [KEY] `opt_3`: **EN:** Column-level data lineage tracing forward impact across ETL jobs and BI. | **ID:** Data lineage tingkat kolom untuk analisis dampak maju lintas ETL dan BI.
  - _Rationale EN_: Correct: Column-level lineage maps exact source-to-target dependencies for safe schema change management.
  - _Rationale ID_: Benar: Data lineage tingkat kolom memetakan ketergantungan sumber-ke-target secara presisi sebelum perubahan skema.

- **Explanation (EN)**: Column-level data lineage supports both backward root-cause analysis (tracing an anomaly to its source) and forward impact analysis (identifying every downstream table and report affected by a schema change).
- **Explanation (ID)**: Data lineage tingkat kolom mendukung analisis akar masalah ke hulu maupun analisis dampak ke hilir untuk memetakan setiap tabel dan laporan yang terdampak perubahan skema.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0024 — architecture | L3 (Analyze / analytical)

- **EN Stem**: A media company stores clickstream Parquet files in cloud object storage, but BI analysts suffer failed reads during concurrent writes and cannot perform GDPR/UU PDP row deletes cleanly. What architectural addition resolves this within a Lakehouse?
- **ID Stem**: Sebuah perusahaan media menyimpan berkas Parquet clickstream di object storage cloud, namun analis BI sering gagal membaca saat penulisan bersamaan dan kesulitan menghapus baris sesuai UU PDP. Penambahan arsitektur apa yang menyelesaikan hal ini dalam Lakehouse?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Warehousing and BI — Data Lakes & Modern Architectures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Open ACID table format adding transactional isolation, schemas, and deletes. | **ID:** Format tabel ACID terbuka untuk isolasi transaksi, skema, dan hapus baris.
  - _Rationale EN_: Correct: Lakehouse table formats (e.g., Iceberg, Delta) bring ACID, time travel, and DML deletes to object storage.
  - _Rationale ID_: Benar: Format tabel Lakehouse menghadirkan transaksi ACID, penegakan skema, dan penghapusan baris di object storage.
- [   ] `opt_1`: **EN:** Revert analytics data to unindexed daily CSV files. | **ID:** Kembalikan data analitik ke berkas CSV harian tanpa indeks.
  - _Rationale EN_: Emailed CSVs worsen concurrency, governance, and privacy deletion compliance.
  - _Rationale ID_: CSV lewat email memperburuk konkurensi, tata kelola, dan kepatuhan penghapusan privasi.
- [   ] `opt_2`: **EN:** Disabling schema checks so any malformed JSON payload lands directly in executive BI tables. | **ID:** Menonaktifkan pemeriksaan skema agar payload JSON cacat langsung masuk ke tabel BI eksekutif.
  - _Rationale EN_: Disabling schema enforcement degrades reliability and breaks BI dashboards.
  - _Rationale ID_: Menonaktifkan penegakan skema menurunkan keandalan dan merusak dasbor BI.
- [   ] `opt_3`: **EN:** Running manual `rm -rf` commands across live object prefixes during peak query hours. | **ID:** Menjalankan perintah `rm -rf` manual pada direktori aktif saat jam sibuk kueri.
  - _Rationale EN_: Manual file deletion without transactional snapshots corrupts active reader queries.
  - _Rationale ID_: Penghapusan berkas manual tanpa snapshot transaksional merusak kueri pembaca yang sedang berjalan.

- **Explanation (EN)**: A Data Lakehouse combines low-cost object storage with an open ACID metadata/table layer, enabling concurrent BI reads, schema evolution, and compliant row-level updates or deletes.
- **Explanation (ID)**: Data Lakehouse memadukan object storage berbiaya rendah dengan lapisan tabel ACID terbuka sehingga mendukung baca BI bersamaan, evolusi skema, dan penghapusan baris yang patuh regulasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0025 — architecture | L2 (Apply / quantitative)

- **EN Stem**: An enterprise data platform ingests 400 GB of raw event data daily, achieves a 4:1 columnar compression ratio, and maintains 3x storage replication across availability zones. Assuming 365 days per year and decimal TB (1 TB = 1,000 GB), how much total replicated storage is required for 3 years?
- **ID Stem**: Sebuah platform data perusahaan menyerap 400 GB data peristiwa mentah per hari, mencapai rasio kompresi kolumnar 4:1, dan menjaga replikasi penyimpanan 3x lintas zona ketersediaan. Dengan asumsi 365 hari per tahun dan TB desimal (1 TB = 1.000 GB), berapa total penyimpanan tereplikasi untuk 3 tahun?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Storage and Operations — Capacity Planning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 1,314.0 TB | **ID:** 1.314,0 TB
  - _Rationale EN_: 1,314.0 TB applies 3x replication to raw data without the 4:1 compression ratio.
  - _Rationale ID_: 1.314,0 TB mengalikan replikasi 3x pada data mentah tanpa rasio kompresi 4:1.
- [KEY] `opt_1`: **EN:** 328.5 TB | **ID:** 328,5 TB
  - _Rationale EN_: Correct: (400 × 1,095 / 4) × 3 / 1,000 = 328.5 TB.
  - _Rationale ID_: Benar: (400 × 1.095 / 4) × 3 / 1.000 = 328,5 TB.
- [   ] `opt_2`: **EN:** 109.5 TB | **ID:** 109,5 TB
  - _Rationale EN_: 109.5 TB omits the 3x storage replication factor.
  - _Rationale ID_: 109,5 TB melupakan faktor replikasi penyimpanan 3x.
- [   ] `opt_3`: **EN:** 438.0 TB | **ID:** 438,0 TB
  - _Rationale EN_: 438.0 TB is the 3-year raw uncompressed size without compression or replication.
  - _Rationale ID_: 438,0 TB adalah ukuran mentah 3 tahun tanpa kompresi maupun replikasi.

- **Explanation (EN)**: Over 3 years (1,095 days), raw data equals 438,000 GB. Dividing by the 4:1 compression ratio gives 109,500 GB, and multiplying by 3x replication yields 328,500 GB = 328.5 TB.
- **Explanation (ID)**: Selama 3 tahun (1.095 hari), data mentah mencapai 438.000 GB. Dibagi kompresi 4:1 menjadi 109.500 GB, lalu dikali replikasi 3x menghasilkan 328.500 GB = 328,5 TB.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0026 — engineering | L1 (Understand / conceptual)

- **EN Stem**: A customer onboarding form records a birth date of `1901-05-12` for a 26-year-old applicant. The value matches ISO `YYYY-MM-DD` format and falls within the system’s allowed range, yet disagrees with the applicant’s national ID card. Which Data Quality dimension failed?
- **ID Stem**: Formulir pendaftaran nasabah mencatat tanggal lahir `1901-05-12` untuk pemohon berusia 26 tahun. Nilai tersebut sesuai format ISO `YYYY-MM-DD` dan rentang sistem, namun tidak cocok dengan KTP pemohon. Dimensi Kualitas Data mana yang gagal?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Dimensions of Data Quality | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Completeness, because the birth date field was left completely null. | **ID:** Completeness, karena kolom tanggal lahir dibiarkan kosong seluruhnya.
  - _Rationale EN_: A non-null value was populated, so Completeness is not the failing dimension.
  - _Rationale ID_: Kolom terisi nilai non-null sehingga bukan masalah Completeness.
- [   ] `opt_1`: **EN:** Uniqueness, because two different applicants cannot share a birth month. | **ID:** Uniqueness, karena dua pemohon berbeda tidak boleh memiliki bulan lahir yang sama.
  - _Rationale EN_: Birth dates are not unique identifiers; sharing a date does not violate Uniqueness.
  - _Rationale ID_: Tanggal lahir bukan pengenal unik sehingga kesamaan tanggal tidak melanggar Uniqueness.
- [KEY] `opt_2`: **EN:** Accuracy, because the stored value fails to reflect the true real-world fact. | **ID:** Accuracy, karena nilai yang tersimpan tidak mencerminkan fakta dunia nyata yang sebenarnya.
  - _Rationale EN_: Correct: Accuracy measures how faithfully data represents the real-world object or event.
  - _Rationale ID_: Benar: Accuracy mengukur sejauh mana data mewakili fakta dunia nyata secara tepat.
- [   ] `opt_3`: **EN:** Validity, because ISO date strings are unacceptable in relational columns. | **ID:** Validity, karena string tanggal ISO tidak dapat diterima pada kolom relasional.
  - _Rationale EN_: The date satisfied format and domain rules, so Validity passed while Accuracy failed.
  - _Rationale ID_: Tanggal memenuhi aturan format dan rentang sistem sehingga Validity terpenuhi, namun Accuracy gagal.

- **Explanation (EN)**: Data can be Valid (conforming to syntax and allowed range) and Complete (populated), yet Inaccurate (wrong compared to real-world truth). Distinguishing Validity from Accuracy guides proper verification controls.
- **Explanation (ID)**: Data dapat bersifat Valid (sesuai format dan rentang) serta Lengkap (terisi), namun tetap Tidak Akurat jika menyimpang dari fakta dunia nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0027 — engineering | L2 (Apply / analytical)

- **EN Stem**: For order `ORD-88412`, the billing database shows a settled total of IDR 2,450,000 while the enterprise data warehouse shows IDR 2,150,000 because a discount adjustment failed to replicate. Which Data Quality dimension is violated?
- **ID Stem**: Untuk pesanan `ORD-88412`, basis data penagihan mencatat total lunas Rp2.450.000 sedangkan gudang data perusahaan mencatat Rp2.150.000 karena penyesuaian diskon gagal tereplikasi. Dimensi Kualitas Data mana yang dilanggar?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Consistency and Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Uniqueness, because order IDs must never appear in both billing and warehouse tables. | **ID:** Uniqueness, karena ID pesanan tidak boleh muncul di tabel penagihan dan gudang data.
  - _Rationale EN_: The same order ID is expected in both OLTP and DW; the problem is conflicting amounts.
  - _Rationale ID_: ID pesanan wajar muncul di OLTP dan gudang data; masalahnya adalah perbedaan nominal.
- [   ] `opt_1`: **EN:** Validity, because IDR 2,150,000 is not a positive integer. | **ID:** Validity, karena Rp2.150.000 bukan merupakan bilangan bulat positif.
  - _Rationale EN_: Both numbers are syntactically valid positive currency values.
  - _Rationale ID_: Kedua angka secara sintaksis sah sebagai nilai mata uang positif.
- [   ] `opt_2`: **EN:** Completeness, because both systems omitted the customer’s middle name. | **ID:** Completeness, karena kedua sistem menghilangkan nama tengah pelanggan.
  - _Rationale EN_: The issue is a mismatched settled total between billing and warehouse, not a missing middle name.
  - _Rationale ID_: Masalahnya adalah selisih total transaksi antar sistem, bukan nama tengah.
- [KEY] `opt_3`: **EN:** Consistency, because one transaction holds conflicting values across stores. | **ID:** Consistency, karena satu transaksi memiliki nilai berbeda di dua sistem.
  - _Rationale EN_: Correct: Consistency checks agreement of data values across different systems or datasets.
  - _Rationale ID_: Benar: Consistency mengukur kesesuaian nilai data yang sama di berbagai sistem atau tabel.

- **Explanation (EN)**: Consistency assesses whether data representing the same real-world entity or event matches across systems, tables, and reports.
- **Explanation (ID)**: Consistency menilai apakah data yang mewakili entitas atau peristiwa yang sama memiliki nilai seragam di berbagai sistem dan laporan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0028 — engineering | L2 (Apply / situational_judgment)

- **EN Stem**: Before migrating a 15-year-old insurance policy database into a cloud warehouse, engineers discover undocumented placeholder values like `9999-12-31` and `N/A` in numeric fields. Which engineering practice should precede writing ETL transformations?
- **ID Stem**: Sebelum memigrasi basis data polis asuransi berusia 15 tahun ke gudang data cloud, tim rekayasa menemukan nilai penanda tak terdokumentasi seperti `9999-12-31` dan `N/A` di kolom numerik. Praktik rekayasa mana yang harus mendahului penulisan transformasi ETL?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Data Profiling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Automated profiling of null rates, distributions, patterns, and uniqueness. | **ID:** Profiling otomatis untuk rasio null, distribusi nilai, pola, dan keunikan.
  - _Rationale EN_: Correct: Profiling exposes actual source anomalies and undocumented sentinel values prior to ETL coding.
  - _Rationale ID_: Benar: Data profiling mengungkap anomali sumber dan nilai penanda tersembunyi sebelum pengkodean ETL.
- [   ] `opt_1`: **EN:** Immediate bulk `INSERT` into production BI tables followed by user bug reports. | **ID:** Memasukkan data massal langsung ke tabel BI produksi lalu menunggu laporan bug pengguna.
  - _Rationale EN_: Loading unprofiled legacy anomalies directly into BI corrupts executive metrics.
  - _Rationale ID_: Memuat anomali lama langsung ke BI merusak metrik eksekutif.
- [   ] `opt_2`: **EN:** Drop every column containing unexpected strings. | **ID:** Hapus setiap kolom yang berisi teks tak terduga.
  - _Rationale EN_: Dropping columns destroys critical business attributes instead of cleansing them.
  - _Rationale ID_: Menghapus kolom menghilangkan atribut bisnis penting alih-alih membersihkannya.
- [   ] `opt_3`: **EN:** Doubling warehouse warehouse cluster RAM to ignore type conversion errors. | **ID:** Menggandakan RAM klaster gudang data agar kesalahan konversi tipe diabaikan.
  - _Rationale EN_: Extra memory does not fix type conversion failures or sentinel placeholders.
  - _Rationale ID_: Tambahan memori tidak memperbaiki kegagalan konversi tipe atau nilai penanda.

- **Explanation (EN)**: Data Profiling examines actual source data (min/max, nulls, patterns, cardinality, orphan keys) before pipeline development, preventing late-stage ETL failures.
- **Explanation (ID)**: Data Profiling memeriksa kondisi riil data sumber (min/maks, null, pola, kardinalitas, kunci yatim) sebelum pengembangan pipeline agar kegagalan ETL dapat dicegah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0029 — engineering | L1 (Understand / analytical)

- **EN Stem**: An analytics team runs a single-node ETL server that takes six hours to transform 800 GB of daily logs before loading into a cloud MPP warehouse. Why does shifting to an ELT pattern resolve this bottleneck?
- **ID Stem**: Sebuah tim analitik menjalankan server ETL simpul tunggal yang butuh enam jam untuk mentransformasi 800 GB log harian sebelum dimuat ke gudang data MPP cloud. Mengapa beralih ke pola ELT mengatasi hambatan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — ETL vs. ELT | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** ELT requires manual CSV uploads every morning. | **ID:** ELT mewajibkan unggah CSV manual setiap pagi.
  - _Rationale EN_: Modern ELT uses automated ingestion connectors, not manual browser uploads.
  - _Rationale ID_: ELT modern memakai konektor ingesti otomatis, bukan unggah manual lewat peramban.
- [KEY] `opt_1`: **EN:** ELT lands raw data quickly and transforms via elastic MPP compute. | **ID:** ELT memuat data mentah cepat lalu mengolahnya lewat komputasi MPP elastis.
  - _Rationale EN_: Correct: ELT pushes heavy transformations down to scalable distributed cloud compute.
  - _Rationale ID_: Benar: ELT mendorong transformasi berat ke komputasi cloud terdistribusi yang elastis.
- [   ] `opt_2`: **EN:** ELT skips all data cleansing and exposes unparsed raw logs directly to board dashboards. | **ID:** ELT melewati seluruh pembersihan data dan menampilkan log mentah langsung ke dasbor direksi.
  - _Rationale EN_: ELT still transforms and cleanses data; it simply runs those transforms inside the target platform.
  - _Rationale ID_: ELT tetap melakukan transformasi dan pembersihan, hanya dieksekusi di dalam platform target.
- [   ] `opt_3`: **EN:** ELT compresses files into encrypted ZIP archives that cannot be queried with SQL. | **ID:** ELT memampatkan berkas menjadi arsip ZIP terenkripsi yang tidak dapat dikueri memakai SQL.
  - _Rationale EN_: ELT platforms store queryable columnar tables, not unqueryable ZIP archives.
  - _Rationale ID_: Platform ELT menyimpan tabel kolumnar yang dapat dikueri SQL, bukan arsip ZIP.

- **Explanation (EN)**: Unlike ETL (which transforms on a separate middleware engine prior to loading), ELT ingests raw data directly into the cloud warehouse/lakehouse and leverages elastic MPP compute for scalable transformations.
- **Explanation (ID)**: Berbeda dari ETL yang mengolah di server perantara, ELT menyerap data mentah langsung ke gudang data/lakehouse cloud lalu memakai komputasi MPP elastis untuk transformasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0030 — engineering | L2 (Apply / conceptual)

- **EN Stem**: In a Lakehouse Medallion architecture, data scientists complain that querying the Bronze layer yields duplicate events and unparsed timestamps, while Finance wants curated KPIs. How should responsibilities be separated across Bronze, Silver, and Gold?
- **ID Stem**: Dalam arsitektur Lakehouse Medallion, ilmuwan data mengeluhkan kueri pada lapisan Bronze menghasilkan duplikat dan stempel waktu tak terurai, sementara Keuangan membutuhkan KPI terkurasi. Bagaimana tanggung jawab harus dipisahkan antara Bronze, Silver, dan Gold?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Warehousing and BI — Staging, Integration, and Presentation Layers | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Silver blocks all deduplication so downstream Gold dashboards count every retry twice. | **ID:** Silver melarang seluruh deduplikasi agar dasbor Gold di hilir menghitung setiap percobaan ulang dua kali.
  - _Rationale EN_: Silver is specifically responsible for deduplication, typing, and conformance.
  - _Rationale ID_: Lapisan Silver justru bertugas melakukan deduplikasi, pengetikan, dan penyelarasan data.
- [   ] `opt_1`: **EN:** All three layers store identical uncleaned JSON. | **ID:** Ketiga lapisan menyimpan JSON identik tanpa pembersihan.
  - _Rationale EN_: Identical uncleaned copies waste storage and provide zero architectural value.
  - _Rationale ID_: Salinan identik tanpa pembersihan memboroskan penyimpanan dan tidak memberi nilai arsitektural.
- [KEY] `opt_2`: **EN:** Bronze keeps raw data, Silver cleanses entities, Gold serves marts. | **ID:** Bronze menyimpan mentah, Silver membersihkan entitas, Gold menyajikan mart.
  - _Rationale EN_: Correct: Progressive refinement isolates raw replayability (Bronze) from conformed quality (Silver) and consumption (Gold).
  - _Rationale ID_: Benar: Penyempurnaan bertahap memisahkan jejak mentah (Bronze), data bersih terpadu (Silver), dan sajian bisnis (Gold).
- [   ] `opt_3`: **EN:** Bronze deletes raw payloads after five minutes while Gold stores unparsed binary logs. | **ID:** Bronze menghapus payload mentah setelah lima menit sementara Gold menyimpan log biner tak terurai.
  - _Rationale EN_: This reverses the medallion pattern and destroys raw replayability.
  - _Rationale ID_: Hal ini membalikkan pola medallion dan menghilangkan kemampuan pemrosesan ulang data mentah.

- **Explanation (EN)**: Medallion architecture refines data progressively: Bronze preserves raw source fidelity for audit/replay, Silver applies cleansing, deduplication, and enterprise conformance, and Gold delivers curated dimensional/aggregate models.
- **Explanation (ID)**: Arsitektur Medallion menyempurnakan data bertahap: Bronze menjaga keaslian mentah, Silver membersihkan dan menduplikasi, sedangkan Gold menyajikan model bisnis terkurasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0031 — engineering | L4 (Evaluate / situational_judgment)

- **EN Stem**: An hourly `SELECT * WHERE updated_at > ?` extraction script degrades checkout latency on a production PostgreSQL database and fails to detect hard `DELETE` operations. Which ingestion pattern resolves both issues?
- **ID Stem**: Skrip ekstraksi per jam `SELECT * WHERE updated_at > ?` menurunkan latensi checkout pada PostgreSQL produksi dan gagal mendeteksi operasi `DELETE` permanen. Pola ingesti mana yang menyelesaikan kedua masalah tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Change Data Capture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Running full-table `SELECT *` dumps every five minutes during peak checkout hours. | **ID:** Menjalankan dump `SELECT *` seluruh tabel setiap lima menit pada jam sibuk checkout.
  - _Rationale EN_: Full-table polling worsens OLTP lock contention and CPU saturation.
  - _Rationale ID_: Polling seluruh tabel memperparah perebutan kunci dan kejenuhan CPU OLTP.
- [   ] `opt_1`: **EN:** Disable WAL so transactions bypass disk durability. | **ID:** Matikan WAL agar transaksi melewati ketahanan disk.
  - _Rationale EN_: Disabling WAL risks catastrophic data loss on crash and breaks replication.
  - _Rationale ID_: Menonaktifkan WAL berisiko menghilangkan data saat sistem gagal dan memutus replikasi.
- [   ] `opt_2`: **EN:** Asking application developers to email deleted row IDs to the warehouse team. | **ID:** Meminta pengembang aplikasi mengirim ID baris yang dihapus lewat email ke tim gudang data.
  - _Rationale EN_: Manual emails cannot keep pace with transactional deletes or guarantee consistency.
  - _Rationale ID_: Email manual tidak mampu mengimbangi penghapusan transaksional maupun menjamin konsistensi.
- [KEY] `opt_3`: **EN:** Log-based CDC reading database write-ahead logs asynchronously. | **ID:** CDC berbasis log yang membaca write-ahead log secara asinkron.
  - _Rationale EN_: Correct: Log-based CDC captures inserts, updates, and deletes in near-real-time without heavy OLTP polling queries.
  - _Rationale ID_: Benar: CDC berbasis log menangkap sisipan, pembaruan, dan penghapusan nyaris seketika tanpa membebani kueri OLTP.

- **Explanation (EN)**: Log-based CDC tails the database’s transaction/write-ahead log (WAL) to stream row-level inserts, updates, and deletes without running expensive polling queries against production tables.
- **Explanation (ID)**: CDC berbasis log membaca write-ahead log transaksi secara asinkron untuk mengalirkan sisipan, pembaruan, dan penghapusan tanpa membebani tabel produksi dengan kueri polling.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0032 — engineering | L2 (Apply / situational_judgment)

- **EN Stem**: When a nightly Airflow job fails midway due to a transient warehouse timeout and automatically retries, it appends duplicate rows into the daily sales fact table. How should engineers redesign the load step?
- **ID Stem**: Saat pekerjaan Airflow malam hari gagal di tengah jalan akibat timeout sementara lalu mencoba ulang otomatis, tabel fakta penjualan harian menerima baris duplikat. Bagaimana tim rekayasa harus merancang ulang langkah pemuatan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Pipeline Design & Recovery | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Make loads idempotent via partition overwrite or deterministic `MERGE`. | **ID:** Buat pemuatan idempoten memakai timpa partisi atau `MERGE` deterministik.
  - _Rationale EN_: Correct: Idempotent operations yield identical results whether executed once or retried multiple times.
  - _Rationale ID_: Benar: Operasi idempoten menghasilkan keadaan target yang sama persis meski dijalankan ulang berkali-kali.
- [   ] `opt_1`: **EN:** Disable retries so transient timeouts drop daily sales. | **ID:** Matikan coba-ulang agar timeout menghapus penjualan harian.
  - _Rationale EN_: Disabling retries causes silent data gaps rather than fixing non-idempotent writes.
  - _Rationale ID_: Menonaktifkan coba-ulang justru memicu kekosongan data alih-alih memperbaiki mekanisme tulis.
- [   ] `opt_2`: **EN:** Divide all revenue metrics by two in BI dashboards to offset occasional retries. | **ID:** Membagi dua seluruh metrik pendapatan di dasbor BI untuk mengimbangi percobaan ulang sesekali.
  - _Rationale EN_: Arbitrary division corrupts accurate runs and fails when a job retries three times.
  - _Rationale ID_: Pembagian angka secara sembarang merusak data pada hari normal.
- [   ] `opt_3`: **EN:** Remove primary-key uniqueness checks from the warehouse staging environment. | **ID:** Menghapus pemeriksaan keunikan primary key dari lingkungan staging gudang data.
  - _Rationale EN_: Removing uniqueness checks hides duplication rather than preventing it.
  - _Rationale ID_: Menghapus pemeriksaan keunikan hanya menyembunyikan duplikasi tanpa mencegahnya.

- **Explanation (EN)**: Idempotency is a core data engineering principle: using `MERGE`/`UPSERT` or atomic partition replacement guarantees that pipeline retries never create duplicate records.
- **Explanation (ID)**: Idempotensi adalah prinsip inti rekayasa data: memakai `MERGE`/`UPSERT` atau penggantian partisi atomik menjamin pengulangan eksekusi tidak pernah menggandakan baris.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0033 — engineering | L4 (Evaluate / short_case)

- **EN Stem**: An analytics engineering team maintains 25 complex SQL `CASE` patches to repair malformed Indonesian postal codes entered through a mobile app. What long-term Data Quality strategy aligns with DAMA-DMBOK2?
- **ID Stem**: Tim rekayasa analitik memelihara 25 tambalan SQL `CASE` yang rumit untuk memperbaiki kode pos Indonesia yang salah ketik dari aplikasi seluler. Strategi Kualitas Data jangka panjang mana yang selaras dengan DAMA-DMBOK2?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Root Cause Analysis and Prevention | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace structured postal code fields with free-form voice recordings. | **ID:** Mengganti kolom kode pos terstruktur dengan rekaman suara bebas.
  - _Rationale EN_: Unstructured audio makes automated validation and routing harder, not cleaner.
  - _Rationale ID_: Rekaman suara tak terstruktur justru mempersulit validasi dan perutean otomatis.
- [KEY] `opt_1`: **EN:** Enforce reference postal-code dropdowns at the mobile point of capture. | **ID:** Terapkan validasi dropdown kode pos referensi di titik input seluler.
  - _Rationale EN_: Correct: Fixing data quality at the source prevents defects from propagating across every downstream system.
  - _Rationale ID_: Benar: Mencegah cacat di titik masuk menghentikan penyebaran kesalahan ke seluruh sistem hilir.
- [   ] `opt_2`: **EN:** Add 25 more downstream SQL patches inside each departmental spreadsheet. | **ID:** Menambahkan 25 tambalan SQL hilir lagi di dalam masing-masing spreadsheet departemen.
  - _Rationale EN_: Multiplying downstream patches increases maintenance debt and divergence.
  - _Rationale ID_: Memperbanyak tambalan di hilir memperbesar utang pemeliharaan dan inkonsistensi antar laporan.
- [   ] `opt_3`: **EN:** Hide postal code columns from operational CRM screens. | **ID:** Sembunyikan kolom kode pos dari layar CRM operasional.
  - _Rationale EN_: Hiding errors does not fix corrupted addresses or failed parcel deliveries.
  - _Rationale ID_: Menyembunyikan kesalahan tidak memperbaiki alamat rusak maupun kegagalan pengiriman.

- **Explanation (EN)**: DAMA-DMBOK2 emphasizes preventive Data Quality at the point of creation: validating against reference data in source applications eliminates downstream cleansing rework.
- **Explanation (ID)**: DAMA-DMBOK2 menekankan pencegahan Kualitas Data di titik pembuatan: validasi terhadap data referensi di aplikasi sumber menghilangkan pembersihan berulang di hilir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0034 — engineering | L3 (Analyze / analytical)

- **EN Stem**: When merging retail loyalty accounts that lack a mandatory national ID and often contain spelling variations ("Muhamad" vs "Muhammad"), why is probabilistic matching superior to deterministic-only matching?
- **ID Stem**: Saat menggabungkan akun loyalitas ritel yang tidak mewajibkan NIK dan kerap memiliki variasi ejaan ("Muhamad" vs "Muhammad"), mengapa pencocokan probabilistik lebih unggul dibanding pencocokan deterministik saja?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Reference and Master Data — Entity Resolution | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deterministic matching requires machine-learning GPUs for simple `=` equality joins. | **ID:** Pencocokan deterministik memerlukan GPU machine learning untuk join kesetaraan `=` sederhana.
  - _Rationale EN_: Deterministic matching uses exact rule equality and does not require ML GPUs.
  - _Rationale ID_: Pencocokan deterministik memakai aturan kesetaraan eksak tanpa memerlukan GPU.
- [   ] `opt_1`: **EN:** Probabilistic matching deletes all records that contain any vowel differences. | **ID:** Pencocokan probabilistik menghapus seluruh baris yang memiliki perbedaan huruf vokal.
  - _Rationale EN_: Probabilistic matching scores similarity for review/auto-merge; it does not delete valid records.
  - _Rationale ID_: Pencocokan probabilistik memberi skor kemiripan untuk tinjauan/penggabungan, bukan menghapus data.
- [KEY] `opt_2`: **EN:** Probabilistic matching scores weighted similarity across attributes. | **ID:** Pencocokan probabilistik menghitung skor kemiripan berbobot lintas atribut.
  - _Rationale EN_: Correct: Weighted fuzzy scoring detects likely duplicates despite minor typos or missing exact keys.
  - _Rationale ID_: Benar: Skor kemiripan berbobot mendeteksi kandidat duplikat meski terdapat salah ketik atau kunci tak identik.
- [   ] `opt_3`: **EN:** Probabilistic matching merges every customer sharing the same birth year without checking names. | **ID:** Pencocokan probabilistik menggabungkan semua pelanggan dengan tahun lahir sama tanpa memeriksa nama.
  - _Rationale EN_: Merging on birth year alone causes massive false-positive over-merging.
  - _Rationale ID_: Menggabungkan hanya berdasar tahun lahir memicu kesalahan penggabungan massal (false positive).

- **Explanation (EN)**: Deterministic matching relies on exact key/rule matches, whereas probabilistic matching assigns weights and similarity thresholds (e.g., Jaro-Winkler, Levenshtein) across attributes to identify fuzzy duplicates.
- **Explanation (ID)**: Pencocokan deterministik mengandalkan kesamaan eksak, sementara pencocokan probabilistik memakai bobot dan ambang kemiripan lintas atribut untuk mendeteksi duplikat dengan variasi ejaan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0035 — engineering | L2 (Apply / situational_judgment)

- **EN Stem**: A digital wallet provider currently detects anomalous card-testing bursts via a nightly batch warehouse job, allowing fraudsters to drain balances hours before alerts fire. Which engineering architecture addresses this latency gap?
- **ID Stem**: Penyedia dompet digital saat ini mendeteksi lonjakan uji kartu mencurigakan melalui pekerjaan batch gudang data malam hari, sehingga pelaku menguras saldo berjam-jam sebelum peringatan muncul. Arsitektur rekayasa mana yang mengatasi kesenjangan latensi ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Streaming & Event Processing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Moving the nightly batch schedule from 02:00 to 01:00 without changing batch cadence. | **ID:** Menggeser jadwal batch malam dari pukul 02.00 ke 01.00 tanpa mengubah frekuensi batch.
  - _Rationale EN_: Shifting a 24-hour batch by one hour still leaves a 23-hour detection blind spot.
  - _Rationale ID_: Menggeser batch 24 jam sebesar satu jam tetap menyisakan celah deteksi hingga 23 jam.
- [   ] `opt_1`: **EN:** Export daily CSVs for manual morning review. | **ID:** Ekspor CSV harian untuk tinjauan manual tiap pagi.
  - _Rationale EN_: Manual morning CSV reviews cannot stop automated sub-minute fraud.
  - _Rationale ID_: Tinjauan CSV manual di pagi hari tidak mampu menghentikan penipuan otomatis dalam hitungan menit.
- [   ] `opt_2`: **EN:** Converting transactional tables into static PDF statements after market close. | **ID:** Mengubah tabel transaksi menjadi laporan PDF statis setelah jam operasional tutup.
  - _Rationale EN_: Static PDFs are archival outputs, not real-time fraud detection pipelines.
  - _Rationale ID_: PDF statis adalah keluaran arsip, bukan pipeline deteksi penipuan waktu nyata.
- [KEY] `opt_3`: **EN:** Event-driven streaming computing velocity features within seconds. | **ID:** Pipeline streaming menghitung fitur kecepatan dalam hitungan detik.
  - _Rationale EN_: Correct: Stream processing evaluates sliding time windows in real time to block fraud before settlement.
  - _Rationale ID_: Benar: Pemrosesan streaming mengevaluasi jendela waktu secara waktu nyata untuk memblokir penipuan lebih awal.

- **Explanation (EN)**: When business value decays within seconds or minutes—such as payment fraud or IoT alerting—event-driven streaming architectures replace nightly batch jobs.
- **Explanation (ID)**: Ketika nilai keputusan menyusut dalam hitungan detik atau menit—seperti deteksi penipuan pembayaran—arsitektur streaming berbasis peristiwa menggantikan pekerjaan batch malam.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0036 — engineering | L2 (Apply / quantitative)

- **EN Stem**: A data profiler scans 10,000 customer rows across 4 mandatory fields and finds missing NULL counts of 150 (`full_name`), 250 (`phone`), 600 (`tax_id`), and 0 (`country_code`). What is the overall field-level Completeness score?
- **ID Stem**: Alat profiling data memindai 10.000 baris pelanggan pada 4 kolom wajib dan menemukan jumlah NULL sebanyak 150 (`full_name`), 250 (`phone`), 600 (`tax_id`), dan 0 (`country_code`). Berapakah skor Completeness tingkat kolom secara keseluruhan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Completeness Measurement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 97.5% | **ID:** 97,5%
  - _Rationale EN_: Correct: 39,000 populated cells out of 40,000 total required cells equals 97.5%.
  - _Rationale ID_: Benar: 39.000 sel terisi dari total 40.000 sel wajib menghasilkan 97,5%.
- [   ] `opt_1`: **EN:** 90.0% | **ID:** 90,0%
  - _Rationale EN_: 90.0% divides 1,000 missing values by 10,000 rows instead of 40,000 total cells.
  - _Rationale ID_: 90,0% membagi 1.000 nilai kosong dengan 10.000 baris, bukan 40.000 sel wajib.
- [   ] `opt_2`: **EN:** 94.0% | **ID:** 94,0%
  - _Rationale EN_: 94.0% only reflects the single worst column (`tax_id` at 9,400/10,000) rather than all 4 fields.
  - _Rationale ID_: 94,0% hanya mencerminkan satu kolom terburuk (`tax_id` 9.400/10.000), bukan keempat kolom.
- [   ] `opt_3`: **EN:** 98.5% | **ID:** 98,5%
  - _Rationale EN_: 98.5% undercounts the 1,000 missing cells (600/40,000 = 1.5% missing).
  - _Rationale ID_: 98,5% hanya menghitung 600 sel kosong, melupakan 400 sel kosong lainnya.

- **Explanation (EN)**: Across 10,000 rows × 4 mandatory fields = 40,000 required cells, 1,000 cells are NULL. Thus (40,000 − 1,000) / 40,000 = 97.5% Completeness.
- **Explanation (ID)**: Dari 10.000 baris × 4 kolom wajib = 40.000 sel wajib, terdapat 1.000 sel NULL. Maka (40.000 − 1.000) / 40.000 = 97,5% Completeness.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0037 — engineering | L2 (Apply / quantitative)

- **EN Stem**: A banking Data Quality scorecard weights Completeness at 30%, Uniqueness at 25%, Validity at 25%, and Timeliness at 20%. This month’s dataset scores 96% Completeness, 99% Uniqueness, 90% Validity, and 95% Timeliness. What is the composite weighted DQ score?
- **ID Stem**: Kartu skor Kualitas Data perbankan memberi bobot 30% untuk Completeness, 25% Uniqueness, 25% Validity, dan 20% Timeliness. Bulan ini dataset meraih 96% Completeness, 99% Uniqueness, 90% Validity, dan 95% Timeliness. Berapakah skor DQ gabungan tertimbangnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Reporting and Scorecards | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 96.15% | **ID:** 96,15%
  - _Rationale EN_: 96.15% overstates the weighted sum by miscalculating Validity.
  - _Rationale ID_: 96,15% melebih-lebihkan penjumlahan tertimbang pada komponen Validity.
- [KEY] `opt_1`: **EN:** 95.05% | **ID:** 95,05%
  - _Rationale EN_: Correct: 28.80 + 24.75 + 22.50 + 19.00 = 95.05%.
  - _Rationale ID_: Benar: 28,80 + 24,75 + 22,50 + 19,00 = 95,05%.
- [   ] `opt_2`: **EN:** 95.00% | **ID:** 95,00%
  - _Rationale EN_: 95.00% is the unweighted simple average (380 / 4), ignoring the 30%/25%/25%/20% weights.
  - _Rationale ID_: 95,00% adalah rata-rata sederhana tanpa bobot (380 / 4), mengabaikan bobot 30%/25%/25%/20%.
- [   ] `opt_3`: **EN:** 94.25% | **ID:** 94,25%
  - _Rationale EN_: 94.25% misapplies the weights across Validity and Uniqueness.
  - _Rationale ID_: 94,25% keliru menukar bobot antara Validity dan Uniqueness.

- **Explanation (EN)**: Multiplying each dimension by its governance weight: (0.30 × 96) + (0.25 × 99) + (0.25 × 90) + (0.20 × 95) = 28.80 + 24.75 + 22.50 + 19.00 = 95.05%.
- **Explanation (ID)**: Mengalikan tiap dimensi dengan bobotnya: (0,30 × 96) + (0,25 × 99) + (0,25 × 90) + (0,20 × 95) = 28,80 + 24,75 + 22,50 + 19,00 = 95,05%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0038 — engineering | L2 (Apply / quantitative)

- **EN Stem**: An MDM match-and-merge run processes 250,000 customer records across three channels and consolidates them into 212,500 distinct Golden Records. What percentage of the incoming records were redundant duplicates?
- **ID Stem**: Proses match-and-merge MDM mengolah 250.000 baris pelanggan dari tiga kanal dan menggabungkannya menjadi 212.500 Golden Record unik. Berapa persen baris masuk yang merupakan duplikat berlebih?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Uniqueness & MDM Consolidation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 85.0% uniqueness | **ID:** 85,0% keunikan
  - _Rationale EN_: 85.0% is the Uniqueness ratio (212,500 / 250,000), not the redundant duplicate rate.
  - _Rationale ID_: 85,0% adalah rasio keunikan (212.500 / 250.000), bukan tingkat duplikasi.
- [   ] `opt_1`: **EN:** 12.5% | **ID:** 12,5%
  - _Rationale EN_: 12.5% understates the 37,500 redundant records.
  - _Rationale ID_: 12,5% meremehkan jumlah 37.500 baris duplikat berlebih.
- [KEY] `opt_2`: **EN:** 15.0% | **ID:** 15,0%
  - _Rationale EN_: Correct: 37,500 redundant records out of 250,000 total records equals 15.0%.
  - _Rationale ID_: Benar: 37.500 baris duplikat dari total 250.000 baris sama dengan 15,0%.
- [   ] `opt_3`: **EN:** 17.6% post-merge | **ID:** 17,6% pasca-gabung
  - _Rationale EN_: 17.6% divides 37,500 by 212,500 (post-merge count) instead of 250,000 incoming rows.
  - _Rationale ID_: 17,6% membagi 37.500 dengan 212.500 (hasil akhir), bukan 250.000 baris awal.

- **Explanation (EN)**: Redundant records = 250,000 − 212,500 = 37,500. Dividing by the 250,000 incoming records yields 15.0% duplicate rate (and 85.0% Uniqueness).
- **Explanation (ID)**: Baris duplikat = 250.000 − 212.500 = 37.500. Dibagi 250.000 baris masuk menghasilkan tingkat duplikasi 15,0% (dan keunikan 85,0%).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0039 — engineering | L2 (Apply / quantitative)

- **EN Stem**: A regulatory reporting mart has a Timeliness SLA requiring daily settlement tables to finish loading by 06:00 WIB, with a monthly target of 95.0% on-time attainment. Over a 30-day month, 3 runs finished after 06:00 WIB. What was the actual Timeliness attainment?
- **ID Stem**: Mart pelaporan regulasi memiliki SLA Timeliness yang mewajibkan tabel penyelesaian harian selesai dimuat pukul 06.00 WIB dengan target bulanan 95,0% tepat waktu. Selama 30 hari, 3 proses selesai lewat pukul 06.00 WIB. Berapakah capaian Timeliness aktualnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Timeliness and SLA Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 95.0%, meeting the SLA target exactly | **ID:** 95,0%, memenuhi target SLA tepat batas
  - _Rationale EN_: 95.0% would allow at most 1.5 late runs (practically 1 late run) in 30 days, not 3.
  - _Rationale ID_: 95,0% hanya mengizinkan paling banyak 1 keterlambatan dalam 30 hari, bukan 3 kali.
- [   ] `opt_1`: **EN:** 97.0%, exceeding the SLA target | **ID:** 97,0%, melampaui target SLA
  - _Rationale EN_: 97.0% subtracts 3% instead of 3/30 = 10.0%.
  - _Rationale ID_: 97,0% mengurangkan 3% alih-alih 3/30 = 10,0%.
- [   ] `opt_2`: **EN:** 85.0%, breaching the SLA by 10 points | **ID:** 85,0%, melanggar SLA sebesar 10 poin
  - _Rationale EN_: 85.0% corresponds to 4.5 or 5 late runs out of 30, not 3.
  - _Rationale ID_: 85,0% sesuai dengan sekitar 4–5 keterlambatan dari 30 hari, bukan 3.
- [KEY] `opt_3`: **EN:** 90.0%, breaching the 95.0% SLA | **ID:** 90,0%, melanggar SLA 95,0%
  - _Rationale EN_: Correct: 27 on-time runs out of 30 equals 90.0%, which breaches the 95.0% SLA.
  - _Rationale ID_: Benar: 27 proses tepat waktu dari 30 jadwal sama dengan 90,0%, di bawah target 95,0%.

- **Explanation (EN)**: With 27 on-time runs out of 30 scheduled days, Timeliness attainment = 27 / 30 = 90.0%, falling 5.0 percentage points short of the 95.0% SLA.
- **Explanation (ID)**: Dengan 27 proses tepat waktu dari 30 hari terjadwal, capaian Timeliness = 27 / 30 = 90,0%, tertinggal 5,0 poin persentase dari target 95,0%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0040 — engineering | L2 (Apply / analytical)

- **EN Stem**: An analytics warehouse bills per terabyte scanned, and a 20 TB unpartitioned `fact_transactions` table costs thousands of dollars weekly because every dashboard filters by `transaction_date` and `merchant_id`. Which physical optimization cuts scan volume most directly?
- **ID Stem**: Sebuah gudang data analitik menagih biaya per terabita yang dipindai, dan tabel `fact_transactions` 20 TB tanpa partisi menghabiskan ribuan dolar tiap minggu karena setiap dasbor menyaring berdasar `transaction_date` dan `merchant_id`. Optimasi fisik mana yang paling langsung memangkas volume pemindaian?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Storage and Operations — Physical Optimization & Partitioning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Partition by `transaction_date` and cluster by `merchant_id` for pruning. | **ID:** Partisi menurut `transaction_date` dan klasterkan menurut `merchant_id`.
  - _Rationale EN_: Correct: Date partitioning skips irrelevant days while clustering co-locates merchant blocks.
  - _Rationale ID_: Benar: Partisi tanggal melewati hari tak relevan sedangkan klastering mengelompokkan blok merchant.
- [   ] `opt_1`: **EN:** Convert all numeric transaction amounts into 256-character `VARCHAR` strings. | **ID:** Mengubah seluruh nilai nominal transaksi numerik menjadi string `VARCHAR` 256 karakter.
  - _Rationale EN_: Storing numbers as wide strings increases storage size and slows numeric aggregations.
  - _Rationale ID_: Menyimpan angka sebagai string panjang memperbesar ukuran data dan memperlambat agregasi.
- [   ] `opt_2`: **EN:** Disable columnar compression so every row occupies full uncompressed disk blocks. | **ID:** Menonaktifkan kompresi kolumnar agar setiap baris menempati blok disk penuh tanpa pemampatan.
  - _Rationale EN_: Disabling compression increases bytes scanned and query billing.
  - _Rationale ID_: Menonaktifkan kompresi justru memperbesar volume pindai dan tagihan kueri.
- [   ] `opt_3`: **EN:** Run `SELECT *` cron jobs hourly to warm disk caches. | **ID:** Jalankan `SELECT *` tiap jam untuk menghangatkan cache.
  - _Rationale EN_: Periodic `SELECT *` scans waste massive compute and drive up per-TB billing.
  - _Rationale ID_: Pemindaian `SELECT *` berkala memboroskan komputasi dan melonjakkan tagihan per TB.

- **Explanation (EN)**: Time-based partitioning (`transaction_date`) combined with clustering (`merchant_id`) lets the query engine prune entire partitions and micro-blocks, drastically cutting bytes scanned and query latency.
- **Explanation (ID)**: Partisi berbasis waktu (`transaction_date`) yang dipadukan dengan klastering (`merchant_id`) memungkinkan mesin kueri memangkas partisi yang tidak relevan sehingga biaya pindai dan latensi turun drastis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0041 — privacy | L1 (Understand / conceptual)

- **EN Stem**: A fintech startup stores press releases, internal shift schedules, and customer biometric KYC scans in the same cloud bucket with identical access rules. Why does DAMA-DMBOK2 require a formal Data Classification scheme first?
- **ID Stem**: Sebuah startup fintech menyimpan siaran pers, jadwal shift internal, dan pindaian biometrik KYC nasabah di bucket cloud yang sama dengan aturan akses seragam. Mengapa DAMA-DMBOK2 mewajibkan skema Klasifikasi Data formal terlebih dahulu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Security — Data Classification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Classification converts unstructured PDF files into normalized relational star schemas. | **ID:** Klasifikasi mengubah berkas PDF tak terstruktur menjadi star schema relasional ternormalisasi.
  - _Rationale EN_: Classification assigns sensitivity labels and handling rules, not data modeling formats.
  - _Rationale ID_: Klasifikasi menetapkan label sensitivitas dan aturan penanganan, bukan bentuk pemodelan tabel.
- [KEY] `opt_1`: **EN:** Tiers align sensitivity and risk to proportionate security controls. | **ID:** Tingkat klasifikasi memadankan sensitivitas dengan kontrol keamanan sepadan.
  - _Rationale EN_: Correct: Proportionate controls protect high-risk Restricted/PII data without over-engineering Public assets.
  - _Rationale ID_: Benar: Kontrol proporsional melindungi data sensitif/PII berisiko tinggi tanpa membebani aset publik.
- [   ] `opt_2`: **EN:** Classification permanently deletes all public marketing documents from corporate websites. | **ID:** Klasifikasi menghapus permanen seluruh dokumen pemasaran publik dari situs web perusahaan.
  - _Rationale EN_: Public classification enables open sharing safely; it does not delete public content.
  - _Rationale ID_: Klasifikasi Publik justru memfasilitasi berbagi aman, bukan menghapus materi pemasaran.
- [   ] `opt_3`: **EN:** Classification eliminates the need for authentication on internal employee portals. | **ID:** Klasifikasi menghilangkan kebutuhan autentikasi pada portal internal karyawan.
  - _Rationale EN_: Internal and Confidential tiers still require strong authentication and authorization.
  - _Rationale ID_: Tingkat Internal dan Rahasia tetap mewajibkan autentikasi dan otorisasi yang kuat.

- **Explanation (EN)**: Data Classification categorizes assets by confidentiality and regulatory sensitivity (e.g., Public, Internal, Confidential, Restricted) so security teams apply strict encryption, masking, and auditing where risk is highest.
- **Explanation (ID)**: Klasifikasi Data mengelompokkan aset menurut kerahasiaan dan sensitivitas regulasi agar tim keamanan menerapkan enkripsi, masking, dan audit ketat pada data paling berisiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0042 — privacy | L3 (Analyze / analytical)

- **EN Stem**: A payments engineering team needs realistic non-production datasets for QA testing without exposing real national IDs, while the live settlement service must still retrieve original card references when authorized. Which pairing meets both needs?
- **ID Stem**: Tim rekayasa pembayaran membutuhkan dataset non-produksi yang realistis untuk pengujian QA tanpa memaparkan NIK asli, sementara layanan penyelesaian aktif tetap harus mengambil referensi kartu asli bila berwenang. Pasangan kontrol mana yang memenuhi kedua kebutuhan tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Security — Data Masking and Tokenization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Using one-way SHA-256 hashing without salt for live card numbers that settlement must decrypt. | **ID:** Memakai hash SHA-256 satu arah tanpa salt untuk nomor kartu aktif yang harus didekripsi saat penyelesaian.
  - _Rationale EN_: One-way hashes cannot be reversed to recover original payment values.
  - _Rationale ID_: Hash satu arah tidak dapat dibalikkan untuk memulihkan nilai pembayaran asli.
- [   ] `opt_1`: **EN:** Replacing every QA test column with identical `NULL` values so integration tests never run. | **ID:** Mengganti seluruh kolom uji QA dengan nilai `NULL` seragam agar uji integrasi tidak berjalan.
  - _Rationale EN_: All-NULL columns destroy referential integrity and realistic QA test coverage.
  - _Rationale ID_: Kolom serba NULL merusak integritas referensial dan cakupan pengujian QA.
- [KEY] `opt_2`: **EN:** Static masking for QA clones and vault tokenization for live payments. | **ID:** Static masking untuk salinan QA dan tokenisasi vault untuk pembayaran aktif.
  - _Rationale EN_: Correct: Irreversible masking protects QA environments permanently, while tokenization preserves authorized production lookup.
  - _Rationale ID_: Benar: Static masking melindungi lingkungan QA secara permanen, sedangkan tokenisasi menjaga rujukan produksi resmi.
- [   ] `opt_3`: **EN:** Copying unmasked production backups to QA laptops protected only by file-name obfuscation. | **ID:** Menyalin cadangan produksi tanpa masking ke laptop QA yang hanya dilindungi penyamaran nama berkas.
  - _Rationale EN_: Copying live PII to QA laptops creates severe breach exposure.
  - _Rationale ID_: Menyalin PII produksi ke laptop QA membuka risiko kebocoran data yang parah.

- **Explanation (EN)**: Static data masking irreversibly transforms sensitive fields when cloning data to non-production environments, whereas tokenization substitutes sensitive values with surrogate tokens mapped in a secure vault for authorized production reversal.
- **Explanation (ID)**: Static data masking mengubah kolom sensitif secara permanen saat menyalin ke lingkungan non-produksi, sedangkan tokenisasi mengganti nilai asli dengan token yang dipetakan di vault aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0043 — privacy | L1 (Understand / conceptual)

- **EN Stem**: An Indonesian hospital network hires a cloud messaging vendor to send patient appointment reminders using patient phone numbers. Under UU No. 27 Tahun 2022 (UU PDP), how are the hospital and vendor classified?
- **ID Stem**: Jaringan rumah sakit di Indonesia menyewa vendor pesan cloud untuk mengirim pengingat janji temu memakai nomor ponsel pasien. Menurut UU No. 27 Tahun 2022 (UU PDP), bagaimana klasifikasi rumah sakit dan vendor tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pengendali Data Pribadi dan Prosesor Data Pribadi | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The vendor becomes sole Data Controller and may sell patient numbers to advertisers. | **ID:** Vendor menjadi satu-satunya Pengendali Data dan boleh menjual nomor pasien ke pengiklan.
  - _Rationale EN_: A processor cannot repurpose personal data for independent commercial gain without unlawful processing.
  - _Rationale ID_: Prosesor dilarang memakai data pribadi di luar instruksi pengendali untuk tujuan komersial sendiri.
- [   ] `opt_1`: **EN:** Neither party has UU PDP obligations because phone numbers are excluded from personal data. | **ID:** Kedua pihak bebas dari kewajiban UU PDP karena nomor ponsel bukan termasuk data pribadi.
  - _Rationale EN_: Phone numbers that identify an individual qualify as general personal data under UU PDP.
  - _Rationale ID_: Nomor ponsel yang mengidentifikasi individu termasuk data pribadi umum dalam UU PDP.
- [   ] `opt_2`: **EN:** Patients are classified as Data Processors responsible for securing the vendor’s cloud servers. | **ID:** Pasien diklasifikasikan sebagai Prosesor Data yang wajib mengamankan server cloud vendor.
  - _Rationale EN_: Patients are Data Subjects (Subjek Data Pribadi), not Processors.
  - _Rationale ID_: Pasien adalah Subjek Data Pribadi, bukan Prosesor Data.
- [KEY] `opt_3`: **EN:** Hospital is Data Controller; vendor is Data Processor. | **ID:** Rumah sakit Pengendali Data; vendor Prosesor Data.
  - _Rationale EN_: Correct: UU PDP defines the entity deciding purpose/means as Pengendali Data and the instructed executor as Prosesor Data.
  - _Rationale ID_: Benar: UU PDP menetapkan pihak penentu tujuan pemrosesan sebagai Pengendali Data dan pelaksana terikat instruksi sebagai Prosesor Data.

- **Explanation (EN)**: Under UU No. 27 Tahun 2022 (UU PDP), the organization determining why and how personal data is processed is the Pengendali Data (Controller), while a third party processing data on its behalf under written instructions is the Prosesor Data (Processor).
- **Explanation (ID)**: Berdasarkan UU No. 27 Tahun 2022 (UU PDP), pihak yang menentukan tujuan dan cara pemrosesan adalah Pengendali Data, sedangkan pihak ketiga yang memproses atas perintah tertulisnya adalah Prosesor Data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0044 — privacy | L4 (Evaluate / situational_judgment)

- **EN Stem**: A shopping-mall operator plans to deploy continuous facial-recognition cameras across 40 malls to profile visitor demographics and dwell times. Under UU No. 27 Tahun 2022 (UU PDP), what mandatory governance step must precede deployment?
- **ID Stem**: Pengelola pusat perbelanjaan berencana memasang kamera pengenalan wajah terus-menerus di 40 mal untuk memprofilkan demografi dan lama kunjungan. Menurut UU No. 27 Tahun 2022 (UU PDP), langkah tata kelola wajib apa yang harus mendahului penerapan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Data Pribadi Spesifik & Penilaian Dampak Pelindungan Data Pribadi | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Conduct a DPIA covering Specific Personal Data and consent risks. | **ID:** Lakukan DPIA atas risiko Data Pribadi Spesifik dan persetujuan.
  - _Rationale EN_: Correct: Biometric data is Specific Personal Data and large-scale profiling triggers mandatory DPIA under UU PDP.
  - _Rationale ID_: Benar: Data biometrik tergolong Data Pribadi Spesifik dan pemrofilan skala besar mewajibkan DPIA menurut UU PDP.
- [   ] `opt_1`: **EN:** Treat facial templates as non-personal anonymous telemetry exempt from UU PDP. | **ID:** Menganggap templat wajah sebagai telemetri anonim non-pribadi yang bebas dari UU PDP.
  - _Rationale EN_: Biometric templates uniquely identifying individuals are explicitly protected as Specific Personal Data.
  - _Rationale ID_: Templat biometrik yang mengenali individu secara unik dilindungi sebagai Data Pribadi Spesifik.
- [   ] `opt_2`: **EN:** Store raw facial embeddings indefinitely in unencrypted public S3 buckets. | **ID:** Menyimpan embedding wajah mentah tanpa batas waktu di bucket S3 publik tanpa enkripsi.
  - _Rationale EN_: Indefinite unencrypted public storage violates security, retention, and purpose-limitation mandates.
  - _Rationale ID_: Penyimpanan publik tanpa enkripsi dan batas waktu melanggar kewajiban keamanan dan pembatasan tujuan.
- [   ] `opt_3`: **EN:** Delay informing visitors until after an external data breach occurs. | **ID:** Menunda pemberitahuan kepada pengunjung sampai terjadi kebocoran data eksternal.
  - _Rationale EN_: Transparency and lawful basis must be established prior to collection, not after a breach.
  - _Rationale ID_: Transparansi dan dasar hukum wajib dipenuhi sebelum pengumpulan, bukan sesudah kebocoran.

- **Explanation (EN)**: UU PDP classifies biometric data as Data Pribadi yang Bersifat Spesifik and requires a Penilaian Dampak Pelindungan Data Pribadi (DPIA) whenever high-risk processing—such as large-scale systematic profiling or sensitive data—is planned.
- **Explanation (ID)**: UU PDP menggolongkan biometrik sebagai Data Pribadi Spesifik dan mewajibkan Penilaian Dampak Pelindungan Data Pribadi (DPIA) untuk pemrosesan berisiko tinggi seperti pemrofilan sistematis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0045 — privacy | L4 (Evaluate / short_case)

- **EN Stem**: An Indonesian SaaS company plans to replicate customer KYC records to an overseas analytics cluster outside Indonesia. Under UU No. 27 Tahun 2022 (UU PDP), what tiered legal condition governs this cross-border transfer?
- **ID Stem**: Sebuah perusahaan SaaS Indonesia berencana mereplikasi catatan KYC pelanggan ke klaster analitik di luar negeri. Menurut UU No. 27 Tahun 2022 (UU PDP), syarat hukum berjenjang apa yang mengatur transfer lintas batas ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Transfer Data Pribadi ke Luar Wilayah Hukum Negara RI | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Controllers may transfer data abroad secretly as long as no Indonesian user asks. | **ID:** Pengendali boleh mentransfer data ke luar negeri secara diam-diam selama pengguna Indonesia tidak bertanya.
  - _Rationale EN_: Secret unnotified transfers violate transparency and cross-border transfer obligations.
  - _Rationale ID_: Transfer diam-diam tanpa dasar sah melanggar kewajiban transparansi dan transfer lintas batas.
- [KEY] `opt_1`: **EN:** Ensure equal destination protection, binding safeguards, or explicit consent. | **ID:** Pastikan pelindungan setara, kontrak pengikat, atau persetujuan tegas.
  - _Rationale EN_: Correct: UU PDP establishes that exact three-tier hierarchy for lawful cross-border personal data transfers.
  - _Rationale ID_: Benar: UU PDP menetapkan hierarki tiga lapis tersebut untuk transfer data pribadi ke luar yurisdiksi Indonesia.
- [   ] `opt_2`: **EN:** Cross-border transfers are unrestricted whenever the cloud vendor offers lower compute pricing. | **ID:** Transfer lintas batas bebas dilakukan kapan pun vendor cloud menawarkan biaya komputasi lebih murah.
  - _Rationale EN_: Lower cloud cost is not a legal basis for cross-border personal data transfer.
  - _Rationale ID_: Biaya cloud yang lebih murah bukan dasar hukum transfer data pribadi lintas negara.
- [   ] `opt_3`: **EN:** Compressing PII into Parquet format automatically exempts the transfer from UU PDP. | **ID:** Memampatkan PII ke format Parquet secara otomatis membebaskan transfer dari UU PDP.
  - _Rationale EN_: File format compression does not alter personal data status or transfer rules.
  - _Rationale ID_: Kompresi format berkas tidak mengubah status data pribadi maupun aturan transfernya.

- **Explanation (EN)**: UU PDP permits cross-border transfers only if the destination jurisdiction ensures equal or higher protection; failing that, the Controller must provide adequate binding safeguards (e.g., standard contractual clauses) or obtain explicit Data Subject consent.
- **Explanation (ID)**: UU PDP mengizinkan transfer lintas batas bila negara tujuan memiliki pelindungan setara/lebih tinggi; jika tidak, Pengendali wajib menyediakan perlindungan mengikat atau memperoleh persetujuan tegas Subjek Data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0046 — privacy | L2 (Apply / situational_judgment)

- **EN Stem**: Statutory tax retention is 5 years, yet an enterprise data warehouse still retains full unmasked PII for customers who closed accounts 11 years ago with zero active litigation. What lifecycle governance action is required?
- **ID Stem**: Kewajiban retensi pajak berlaku 5 tahun, namun gudang data perusahaan masih menyimpan PII lengkap tanpa masking untuk nasabah yang menutup akun 11 tahun lalu tanpa sengketa aktif. Tindakan tata kelola siklus hidup apa yang diperlukan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Security & Lifecycle — Retention and Disposal | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move expired PII tables into a developer sandbox bucket without changing access permissions. | **ID:** Memindahkan tabel PII kedaluwarsa ke bucket sandbox pengembang tanpa mengubah izin akses.
  - _Rationale EN_: Moving expired PII to less-secure sandboxes increases breach exposure.
  - _Rationale ID_: Memindahkan PII kedaluwarsa ke sandbox justru memperbesar risiko paparan data.
- [   ] `opt_1`: **EN:** Delete active 1-year-old tax invoices while preserving 11-year-old closed-account PII. | **ID:** Menghapus faktur pajak aktif berusia 1 tahun sambil mempertahankan PII akun tutup berusia 11 tahun.
  - _Rationale EN_: Deleting active statutory records violates tax law while retaining expired PII.
  - _Rationale ID_: Menghapus catatan pajak aktif melanggar hukum pajak sementara PII kedaluwarsa tetap tertinggal.
- [KEY] `opt_2`: **EN:** Run automated retention purging or irreversible anonymization post-hold. | **ID:** Jalankan penghapusan jadwal retensi atau anonimisasi permanen pasca-hold.
  - _Rationale EN_: Correct: Defensible disposal eliminates unnecessary breach liability once legal retention and holds end.
  - _Rationale ID_: Benar: Pemusnahan terukur atau anonimisasi permanen menurunkan risiko kebocoran setelah kewajiban simpan usai.
- [   ] `opt_3`: **EN:** Keep all closed-account PII forever in case a future marketing campaign wants it. | **ID:** Simpan seluruh PII akun tutup selamanya untuk berjaga-jaga jika ada kampanye pemasaran nanti.
  - _Rationale EN_: Indefinite retention without lawful purpose violates data minimization and privacy laws.
  - _Rationale ID_: Penyimpanan tanpa batas waktu dan tujuan sah melanggar prinsip minimisasi data dan hukum privasi.

- **Explanation (EN)**: DAMA-DMBOK2 Data Lifecycle and UU PDP storage limitation require enforcing retention schedules—purging or irreversibly anonymizing personal data once business and legal retention periods (minus any legal hold) expire.
- **Explanation (ID)**: Siklus hidup data DAMA-DMBOK2 dan pembatasan penyimpanan UU PDP mewajibkan eksekusi jadwal retensi berupa penghapusan atau anonimisasi permanen setelah masa hukum berakhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0047 — privacy | L2 (Apply / situational_judgment)

- **EN Stem**: Regional branch managers and central fraud investigators query the same `dim_customer` warehouse table; managers may view only their branch’s rows with masked national IDs, while investigators need unmasked IDs during active cases. Which control design enforces this cleanly?
- **ID Stem**: Manajer cabang regional dan investigator penipuan pusat mengueri tabel `dim_customer` yang sama; manajer hanya boleh melihat baris cabangnya dengan NIK tersamar, sedangkan investigator butuh NIK terbuka saat kasus aktif. Desain kontrol mana yang menegakkan aturan ini secara bersih?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — AC-3 Access Enforcement & AC-6 Least Privilege | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Exporting separate unencrypted CSV extracts per branch onto a shared network drive. | **ID:** Mengekspor berkas CSV terpisah tanpa enkripsi per cabang ke drive jaringan bersama.
  - _Rationale EN_: Spreading unencrypted CSVs across shared drives destroys access governance and auditability.
  - _Rationale ID_: Menyebarkan CSV tanpa enkripsi di drive bersama merusak tata kelola akses dan audit.
- [   ] `opt_1`: **EN:** Granting `SELECT ANY TABLE` to all managers and trusting them not to filter other branches. | **ID:** Memberikan hak `SELECT ANY TABLE` ke semua manajer dan mempercayai mereka tidak menyaring cabang lain.
  - _Rationale EN_: Honor-system permissions fail NIST AC-6 least privilege and audit requirements.
  - _Rationale ID_: Izin berbasis kepercayaan semata melanggar prinsip hak minimal NIST AC-6 dan audit.
- [   ] `opt_2`: **EN:** Disabling warehouse access for fraud investigators so only branch managers run queries. | **ID:** Menonaktifkan akses gudang data bagi investigator penipuan agar hanya manajer cabang yang mengueri.
  - _Rationale EN_: Blocking authorized investigators prevents legitimate fraud operations.
  - _Rationale ID_: Memblokir investigator resmi menghambat operasional penanganan penipuan yang sah.
- [KEY] `opt_3`: **EN:** Row-Level Security filtered by branch attribute paired with Dynamic Data Masking policies. | **ID:** Row-Level Security tersaring atribut cabang yang dipadukan dengan kebijakan Dynamic Data Masking.
  - _Rationale EN_: Correct: RLS + DDM enforces least privilege dynamically from one governed table without duplicating copies.
  - _Rationale ID_: Benar: RLS + DDM menegakkan hak minimal secara dinamis pada satu tabel tanpa menggandakan salinan.

- **Explanation (EN)**: Combining Row-Level Security (RLS) with Column-Level Dynamic Data Masking (DDM) allows a single governed warehouse table to serve diverse personas while strictly enforcing NIST SP 800-53 AC-3 and AC-6.
- **Explanation (ID)**: Memadukan Row-Level Security (RLS) dan Dynamic Data Masking (DDM) memungkinkan satu tabel terkelola melayani beragam peran sambil menegakkan prinsip hak minimal NIST AC-3 dan AC-6.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0048 — privacy | L3 (Analyze / analytical)

- **EN Stem**: Before publishing a mobility dataset to university researchers, a telco removes customer names and phone numbers but retains exact birth date, gender, and 5-digit postal code. Why does this fail true anonymization, and what technique mitigates it?
- **ID Stem**: Sebelum merilis dataset mobilitas ke peneliti universitas, perusahaan telekomunikasi menghapus nama dan nomor ponsel namun mempertahankan tanggal lahir persis, jenis kelamin, serta kode pos 5 digit. Mengapa ini gagal menjadi anonimisasi sejati dan teknik apa yang memitigasinya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Security — Anonymization and Privacy Techniques | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Quasi-identifiers enable linkage; apply k-anonymity generalization. | **ID:** Quasi-identifier memicu penautan; terapkan generalisasi k-anonymity.
  - _Rationale EN_: Correct: Date of birth, gender, and postal code uniquely single out most individuals unless generalized via k-anonymity.
  - _Rationale ID_: Benar: Tanggal lahir, jenis kelamin, dan kode pos dapat menautkan individu kecuali digeneralisasi dengan k-anonymity.
- [   ] `opt_1`: **EN:** Removing names guarantees zero re-identification risk regardless of remaining attributes. | **ID:** Menghapus nama menjamin nol risiko identifikasi ulang apa pun atribut sisanya.
  - _Rationale EN_: Direct-identifier removal alone is pseudonymization/naive masking, not robust anonymization.
  - _Rationale ID_: Menghapus pengenal langsung saja belum menjamin anonimitas jika quasi-identifier masih rinci.
- [   ] `opt_2`: **EN:** Adding a sequential integer `row_id` prevents any external dataset linkage attack. | **ID:** Menambahkan bilangan bulat berurutan `row_id` mencegah seluruh serangan penautan eksternal.
  - _Rationale EN_: Row IDs do not obscure birth dates, gender, or postal codes.
  - _Rationale ID_: Nomor urut baris tidak menyamarkan tanggal lahir, jenis kelamin, maupun kode pos.
- [   ] `opt_3`: **EN:** Converting postal codes to uppercase letters eliminates demographic correlation. | **ID:** Mengubah kode pos menjadi huruf kapital menghilangkan korelasi demografis.
  - _Rationale EN_: Case formatting has no effect on numeric postal codes or re-identification risk.
  - _Rationale ID_: Pengubahan huruf kapital tidak berdampak pada kode pos numerik maupun risiko penautan.

- **Explanation (EN)**: Quasi-identifiers (e.g., exact DOB + gender + postal code) frequently single out individuals when joined with public registries. Generalizing them (e.g., birth year + 3-digit prefix) to satisfy k-anonymity ensures each group contains at least k indistinguishable records.
- **Explanation (ID)**: Quasi-identifier (tanggal lahir + jenis kelamin + kode pos) sering cukup untuk mengenali ulang individu. Generalisasi dengan k-anonymity memastikan tiap kelompok memiliki minimal k individu yang tak terbedakan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0049 — privacy | L2 (Apply / situational_judgment)

- **EN Stem**: A security incident response team confirms unauthorized exfiltration of 18,000 customer records containing names, emails, and national IDs. Under UU No. 27 Tahun 2022 (UU PDP), what notification obligation is triggered?
- **ID Stem**: Tim tanggap insiden keamanan mengonfirmasi eksfiltrasi tidak sah atas 18.000 data pelanggan berisi nama, email, dan NIK. Menurut UU No. 27 Tahun 2022 (UU PDP), kewajiban pemberitahuan apa yang berlaku?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Kewajiban Pemberitahuan Kegagalan Pelindungan Data Pribadi (3×24 Jam) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete internal incident logs so no written record of the breach remains. | **ID:** Menghapus log insiden internal agar tidak ada catatan tertulis mengenai kebocoran.
  - _Rationale EN_: Destroying incident evidence obstructs regulatory investigation and violates governance.
  - _Rationale ID_: Menghapus bukti insiden menghalangi investigasi dan melanggar kewajiban tata kelola.
- [KEY] `opt_1`: **EN:** Notify affected Data Subjects and authority in writing within 3×24 hours. | **ID:** Sampaikan pemberitahuan tertulis ke Subjek Data dan pengawas dalam 3×24 jam.
  - _Rationale EN_: Correct: UU PDP mandates written notification within 3×24 hours (72 hours) detailing leaked data, timing, and mitigation.
  - _Rationale ID_: Benar: UU PDP mewajibkan pemberitahuan tertulis dalam 3×24 jam berisi jenis data, waktu kejadian, dan penanganan.
- [   ] `opt_2`: **EN:** Wait until the next annual shareholder report to disclose the breach privately. | **ID:** Menunggu laporan tahunan pemegang saham berikutnya untuk mengungkap kebocoran secara tertutup.
  - _Rationale EN_: Delaying until annual reports violates the statutory 3×24 hour notification window.
  - _Rationale ID_: Menunda hingga laporan tahunan melanggar batas waktu wajib 3×24 jam.
- [   ] `opt_3`: **EN:** Notify only the cloud storage vendor while keeping affected customers uninformed. | **ID:** Hanya memberi tahu vendor penyimpanan cloud tanpa menginformasikan pelanggan yang terdampak.
  - _Rationale EN_: Data Subjects must be notified so they can protect themselves from identity theft.
  - _Rationale ID_: Subjek Data terdampak wajib diberitahu agar dapat memitigasi risiko penyalahgunaan identitas.

- **Explanation (EN)**: Under UU PDP, when a personal data protection failure occurs, the Data Controller must provide written notification within 3×24 hours to both the affected Data Subjects and the supervisory institution, detailing what data was exposed, when/how it happened, and remediation steps.
- **Explanation (ID)**: Berdasarkan UU PDP, saat terjadi kegagalan pelindungan data pribadi, Pengendali wajib menyampaikan pemberitahuan tertulis maksimal 3×24 jam kepada Subjek Data dan lembaga pengawas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DAMA-CDMP-0050 — privacy | L2 (Apply / quantitative)

- **EN Stem**: A health-analytics team generalizes quasi-identifiers across 31 patient records to achieve `k = 5` anonymity, producing six equivalence classes with sizes `12, 8, 5, 3, 2, 1`. How many records must be suppressed so the released dataset strictly satisfies `k = 5`?
- **ID Stem**: Tim analitik kesehatan menggeneralisasi quasi-identifier pada 31 catatan pasien untuk mencapai anonimitas `k = 5`, menghasilkan enam kelas ekuivalensi berukuran `12, 8, 5, 3, 2, 1`. Berapa banyak catatan yang harus disupresi agar dataset rilis memenuhi `k = 5` secara ketat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Security — Privacy Preservation & k-Anonymity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 11 records | **ID:** 11 catatan
  - _Rationale EN_: 11 incorrectly suppresses the compliant class of size 5 (5 + 3 + 2 + 1).
  - _Rationale ID_: 11 keliru ikut menyupresi kelas berukuran 5 yang sudah memenuhi syarat.
- [   ] `opt_1`: **EN:** 1 record | **ID:** 1 catatan
  - _Rationale EN_: Suppressing only the singleton leaves classes of size 2 and 3 below k = 5.
  - _Rationale ID_: Menyupresi kelas berukuran 1 saja masih menyisakan kelas berukuran 2 dan 3 di bawah k = 5.
- [KEY] `opt_2`: **EN:** 6 records | **ID:** 6 catatan
  - _Rationale EN_: Correct: Classes of size 3, 2, and 1 fall below k = 5, requiring 3 + 2 + 1 = 6 records suppressed.
  - _Rationale ID_: Benar: Kelas berukuran 3, 2, dan 1 di bawah k = 5 sehingga 3 + 2 + 1 = 6 catatan harus disupresi.
- [   ] `opt_3`: **EN:** 3 records | **ID:** 3 catatan
  - _Rationale EN_: 3 is the number of non-compliant classes, not the total 6 records inside them.
  - _Rationale ID_: 3 adalah jumlah kelas yang belum patuh, bukan total 6 catatan di dalamnya.

- **Explanation (EN)**: To satisfy `k = 5` anonymity, every equivalence class in the released table must contain at least 5 records. Classes of sizes 3, 2, and 1 violate this threshold, so 3 + 2 + 1 = 6 records must be suppressed.
- **Explanation (ID)**: Untuk memenuhi anonimitas `k = 5`, setiap kelas ekuivalensi pada tabel rilis minimal berisi 5 baris. Kelas berukuran 3, 2, dan 1 melanggar batas ini sehingga 3 + 2 + 1 = 6 catatan harus disupresi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

