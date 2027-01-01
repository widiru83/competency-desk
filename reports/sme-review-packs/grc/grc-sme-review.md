# SME Offline Review Sheet — GRC (v1.8.0)

- **Generated**: `2027-01-01T00:19:40.506Z`
- **Package Version**: `v1.8.0`
- **Package SHA-256**: `e72d8732a4d490c31f78d749749b43af4cab465658029ccc8b453a8f70337c45`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## GRC-0001 — risk_gov | L1 (Understand / conceptual)

- **EN Stem**: Payment processor executives notice legal, merchant-underwriting, and IT security run separate committees with conflicting merchant-risk thresholds. Under integrated GRC principles and ISO 31000:2018, what characterizes principled performance?
- **ID Stem**: Eksekutif pemroses pembayaran mendapati tim hukum, underwriting merchant, dan keamanan TI menjalankan komite terpisah dengan ambang risiko berbeda. Menurut prinsip GRC terpadu dan ISO 31000:2018, apa ciri kinerja berprinsip?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Leadership, Integration & Principled Performance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Expand each committee checklist separately so every team optimizes its own local metric. | **ID:** Memperpanjang daftar periksa tiap komite terpisah agar masing-masing mengejar metrik lokal.
  - _Rationale EN_: Expanding siloed checklists amplifies friction and leaves conflicting merchant thresholds unresolved.
  - _Rationale ID_: Memperbanyak daftar periksa terkotak justru memperbesar gesekan dan membiarkan ambang merchant bertentangan.
- [   ] `opt_1`: **EN:** Suspend merchant onboarding entirely until external regulators rewrite internal manuals. | **ID:** Menghentikan akuisisi merchant sepenuhnya sampai regulator luar menulis ulang manual kerja.
  - _Rationale EN_: Halting business waits passively for outsiders instead of building internal alignment around appetite and duties.
  - _Rationale ID_: Penghentian total bersifat pasif alih-alih membangun keselarasan internal antara target bisnis dan kewajiban.
- [   ] `opt_2`: **EN:** Delegate underwriting overrides to sales reps paid on monthly volume alone. | **ID:** Menyerahkan persetujuan pengecualian merchant kepada tim penjualan berbasis volume bulanan.
  - _Rationale EN_: Commission-driven override rights create acute conflicts between merchant revenue and fraud or AML obligations.
  - _Rationale ID_: Hak pengecualian berbasis komisi memicu benturan tajam antara pendapatan dan kewajiban anti-pencucian uang.
- [KEY] `opt_3`: **EN:** Align merchant goals, risk thresholds, and legal duties within one decision flow. | **ID:** Menyelaraskan target merchant, ambang ketidakpastian, dan kewajiban hukum dalam satu alur.
  - _Rationale EN_: Correct: Principled performance integrates objectives, risk boundaries, and integrity obligations so underwriting decisions remain coherent.
  - _Rationale ID_: Benar: Kinerja berprinsip memadukan sasaran bisnis, batas risiko, dan kewajiban hukum agar keputusan underwriting selaras.

- **Explanation (EN)**: Principled performance integrates strategy, uncertainty management, and mandatory obligations in one operating rhythm rather than piling up disconnected checklists or subordinating controls to sales targets.
- **Explanation (ID)**: Kinerja berprinsip memadukan sasaran usaha, pengelolaan ketidakpastian, dan kewajiban hukum dalam satu ritme keputusan agar tidak terjebak silo daftar periksa.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0002 — risk_gov | L2 (Apply / situational_judgment)

- **EN Stem**: Pharmaceutical clinical CRO leaders juggle four spreadsheets covering drug-trial ethics, patient privacy laws, export rules, and sponsor contracts—missing two renewal clauses last quarter. What structure resolves this fragmentation?
- **ID Stem**: Pimpinan CRO uji klinis farmasi mengelola empat lembar kerja terpisah untuk etika uji obat, privasi pasien, ekspor, dan kontrak sponsor hingga melewatkan dua klausul perpanjangan. Struktur mana yang menuntaskan fragmentasi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Organizational Context & Legal/Contractual Obligations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remove sponsor contract clauses from monitoring and track strictly criminal statutes. | **ID:** Keluarkan klausul kontrak sponsor dari pemantauan dan catat hanya ketentuan pidana umum.
  - _Rationale EN_: Dropping contractual obligations exposes the CRO to clinical-trial breach penalties and sponsor terminations.
  - _Rationale ID_: Mengabaikan kewajiban kontrak membuka risiko penalti wanprestasi dan pemutusan kerja sama sponsor.
- [   ] `opt_1`: **EN:** Ask study nurses to memorize renewal dates during weekly clinic standups. | **ID:** Minta perawat uji klinis junior menghafal tanggal perpanjangan saat rapat klinik mingguan.
  - _Rationale EN_: Informal memory relies on individuals and fails under turnover or multi-country regulatory complexity.
  - _Rationale ID_: Mengandalkan hafalan individu tidak andal saat pergantian staf atau kompleksitas lintas negara.
- [KEY] `opt_2`: **EN:** Build one central obligations register linking each duty to owners and controls. | **ID:** Bangun daftar kewajiban terpusat yang memetakan aturan ke pemilik, tenggat, dan kontrol.
  - _Rationale EN_: Correct: A unified register establishes a single source of truth linking trial laws, contracts, deadlines, and responsible owners.
  - _Rationale ID_: Benar: Daftar terpusat menciptakan rujukan tunggal yang menghubungkan regulasi uji klinis, kontrak, tenggat, dan pemilik.
- [   ] `opt_3`: **EN:** Add a fifth spreadsheet tracking missed clauses separately inside shared email folders. | **ID:** Tambahkan lembar kerja kelima untuk mencatat klausul terlewat di folder surel bersama.
  - _Rationale EN_: Adding another standalone tracker increases version drift instead of fixing the fragmented obligation baseline.
  - _Rationale ID_: Menambah berkas terpisah justru memperparah perbedaan versi tanpa menyatukan daftar kewajiban.

- **Explanation (EN)**: NIST CSF 2.0 GV.OC emphasizes understanding legal, regulatory, and contractual requirements in one maintained register mapped to accountable owners, review cadences, and internal controls.
- **Explanation (ID)**: NIST CSF 2.0 menekankan pendataan kewajiban hukum, regulasi, dan kontrak dalam satu register terpadu yang tertaut ke pemilik akuntabel, jadwal tinjauan, serta kontrol internal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0003 — risk_gov | L1 (Remember / conceptual)

- **EN Stem**: Municipal pension fund officers must ask the Board of Trustees to re-vote every time a backup menu button changes in their software guide. Which policy hierarchy flaw caused this bottleneck?
- **ID Stem**: Pejabat dana pensiun kota terpaksa meminta pemungutan suara dewan wali amanat setiap kali menu pencadangan pada panduan perangkat lunak berubah. Cacat hierarki kebijakan mana yang memicu hambatan tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Policy Hierarchy, Lifecycle & Version Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Requiring version numbers and archival dates on superseded pension control manuals. | **ID:** Mewajibkan nomor versi dan tanggal arsip pada manual kontrol dana pensiun versi sebelumnya.
  - _Rationale EN_: Version history supports auditability and lifecycle traceability rather than causing voting bottlenecks.
  - _Rationale ID_: Riwayat versi mendukung keterlacakan audit dan tidak menyebabkan kebuntuan persetujuan dewan.
- [KEY] `opt_1`: **EN:** Mixing step-by-step technical procedures directly inside board-approved policy text. | **ID:** Mencampur prosedur teknis langkah demi langkah langsung ke dalam teks kebijakan dewan.
  - _Rationale EN_: Correct: Policies define stable intent and authority, while standards and procedures house changeable technical steps.
  - _Rationale ID_: Benar: Kebijakan memuat arah strategis yang stabil, sedangkan langkah teknis yang sering berubah berada di prosedur.
- [   ] `opt_2`: **EN:** Keeping pension investment policies on a three-year board approval cycle with annual checks. | **ID:** Menetapkan siklus pengesahan dewan tiga tahunan dengan peninjauan tahunan kebijakan investasi.
  - _Rationale EN_: Periodic board reviews preserve stability for high-level intent without forcing re-votes on UI edits.
  - _Rationale ID_: Peninjauan berkala menjaga stabilitas kebijakan strategis tanpa memicu revisi akibat perubahan antarmuka.
- [   ] `opt_3`: **EN:** Separating measurable password rules into a dedicated IT standard owned by the CISO. | **ID:** Memisahkan aturan kata sandi terukur ke standar TI khusus milik pimpinan keamanan informasi.
  - _Rationale EN_: Keeping measurable baselines in standards is proper layering that enables timely technical maintenance.
  - _Rationale ID_: Menaruh ambang teknis di dokumen standar adalah praktik pelapisan yang tepat agar mudah dirawat.

- **Explanation (EN)**: Effective policy lifecycles separate Policies (intent & authority, approved by board/executives), Standards (mandatory measurable rules), and Procedures (how-to steps maintained by operational owners).
- **Explanation (ID)**: Siklus kebijakan memisahkan Kebijakan (arah strategis disahkan dewan), Standar (aturan terukur wajib), dan Prosedur (langkah operasional yang dikelola pemilik proses).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0004 — risk_gov | L3 (Analyze / situational_judgment)

- **EN Stem**: Regional aviation authority inspectors report safety-log falsification, yet complaints route through the VP of Operations’ inbox before reaching the board. Why does that routing undermine ethical oversight?
- **ID Stem**: Inspektur otoritas penerbangan regional melaporkan dugaan pemalsuan log keselamatan, namun aduan masuk ke kotak surat VP Operasi sebelum sampai ke dewan. Mengapa alur itu merusak pengawasan etika?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Governing Body Oversight & Independent Ethics Channels | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Management can filter or suppress allegations implicating its own safety performance. | **ID:** Manajemen berpeluang menyaring atau menutupi laporan yang menyeret kinerjanya sendiri.
  - _Rationale EN_: Correct: Routing misconduct complaints through operational executives breaks independence; intake belongs under an independent board committee.
  - _Rationale ID_: Benar: Jalur aduan melalui eksekutif operasi menghilangkan independensi; penerimaan harus berada di bawah komite dewan independen.
- [   ] `opt_1`: **EN:** Electronic inboxes run slower than paper suggestion boxes placed inside airport lounges. | **ID:** Kotak surat elektronik bekerja lebih lambat dibandingkan kotak saran kertas di ruang tunggu.
  - _Rationale EN_: The core defect is conflict of interest and censorship risk, not email delivery speed.
  - _Rationale ID_: Kelemahan utama terletak pada benturan kepentingan dan potensi penyensoran, bukan kecepatan surel.
- [   ] `opt_2`: **EN:** Aviation mechanics lack legal permission to submit written safety-concern descriptions. | **ID:** Teknisi penerbangan tidak memiliki hak hukum untuk menulis laporan kekhawatiran keselamatan.
  - _Rationale EN_: Frontline inspectors and mechanics are vital reporters under aviation safety and ethics programs.
  - _Rationale ID_: Inspektur dan teknisi lini depan justru merupakan pelapor kunci dalam program keselamatan dan etika.
- [   ] `opt_3`: **EN:** Board members must avoid seeing unresolved complaints until national courts issue rulings. | **ID:** Anggota dewan dilarang mengetahui aduan terbuka sebelum pengadilan menjatuhkan putusan.
  - _Rationale EN_: Waiting for court rulings defeats timely oversight of imminent aviation safety hazards.
  - _Rationale ID_: Menunggu putusan pengadilan melumpuhkan pengawasan dini terhadap bahaya keselamatan penerbangan.

- **Explanation (EN)**: Under the IIA Three Lines Model and COSO ERM ethics principles, misconduct and whistleblowing channels require direct functional access to the independent Audit/Ethics Committee to prevent management suppression.
- **Explanation (ID)**: Berdasarkan Three Lines Model dan prinsip etika COSO ERM, kanal pengaduan pelanggaran wajib memiliki akses fungsional langsung ke Komite Audit/Etika independen untuk mencegah penekanan oleh manajemen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0005 — risk_gov | L2 (Apply / situational_judgment)

- **EN Stem**: Cross-border remittance fintech directors ask the Head of Internal Audit to clear 350 delayed sanctions-screening alerts temporarily during a holiday surge. How should the audit chief respond under the IIA Three Lines Model?
- **ID Stem**: Direksi fintech remitansi lintas negara meminta Kepala Audit Internal memproses sementara 350 peringatan penyaringan sanksi saat lonjakan libur. Bagaimana sikap yang tepat menurut Three Lines Model?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: IIA Three Lines Model — Independence & Assurance Boundaries | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Approve alerts above $5,000 personally while delegating smaller transfers to compliance analysts. | **ID:** Setujui pribadi peringatan di atas $5.000 sambil mendelegasikan nominal kecil ke analis kepatuhan.
  - _Rationale EN_: Splitting operational approvals by dollar size still turns internal audit into a decision-maker on transactions.
  - _Rationale ID_: Membagi persetujuan menurut nominal tetap membuat audit internal terlibat langsung dalam keputusan transaksi.
- [   ] `opt_1`: **EN:** Clear the backlog silently without logging audit-committee notice to keep payout SLAs green. | **ID:** Selesaikan tumpukan secara diam-diam tanpa melapor ke komite audit agar SLA pencairan tetap hijau.
  - _Rationale EN_: Hiding an independence breach compromises both sanctions assurance and board trust.
  - _Rationale ID_: Menyembunyikan pelanggaran independensi merusak keandalan kontrol sanksi sekaligus kepercayaan dewan.
- [   ] `opt_2`: **EN:** Switch off automated sanctions rules overnight so the holiday surge flows unblocked. | **ID:** Matikan aturan penyaringan sanksi otomatis semalam penuh agar lonjakan transaksi mengalir lancar.
  - _Rationale EN_: Disabling sanctions filters creates severe financial-crime exposure and regulatory license loss.
  - _Rationale ID_: Mematikan filter sanksi memicu risiko kejahatan keuangan berat serta potensi pencabutan izin usaha.
- [KEY] `opt_3`: **EN:** Decline clearing live alerts; recommend trained first-line staff handle approvals under review. | **ID:** Tolak memproses transaksi langsung; arahkan staf lini pertama terlatih dengan tinjauan pengawas.
  - _Rationale EN_: Correct: Approving operational alerts is a first-line duty; performing it destroys third-line independence for future audits.
  - _Rationale ID_: Benar: Persetujuan peringatan operasional adalah tugas lini pertama; mengambilnya merusak independensi audit internal.

- **Explanation (EN)**: In the IIA Three Lines Model, First Line owns operations and risk controls, Second Line provides oversight and challenge, and Third Line (Internal Audit) supplies independent assurance without assuming operational approval duties.
- **Explanation (ID)**: Dalam IIA Three Lines Model, Lini Pertama menjalankan operasi dan kontrol, Lini Kedua melakukan pengawasan, dan Lini Ketiga (Audit Internal) memberi asuransi independen tanpa mengambil alih persetujuan transaksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0006 — risk_gov | L2 (Apply / situational_judgment)

- **EN Stem**: Listed palm-oil plantation group mills learned about revised EU traceability rules two weeks before shipment inspections, forcing costly spot audits. Which horizon-scanning practice prevents repeat surprises?
- **ID Stem**: Pabrik grup perkebunan sawit terbuka baru mengetahui revisi aturan ketertelusuran Uni Eropa dua minggu sebelum inspeksi kapal hingga memicu audit darurat mahal. Praktik pemindaian regulasi mana yang mencegah hal ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Regulatory Change Tracking & Context Maintenance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Circulate foreign news articles unscreened to plantation workers without notes. | **ID:** Teruskan seluruh berita luar negeri mentah ke staf kebun tanpa penyaringan ringkasan hukum.
  - _Rationale EN_: Unfiltered news floods field teams with noise and obscures binding statutory milestones.
  - _Rationale ID_: Arus berita tanpa saringan menenggelamkan tim lapangan dan mengaburkan tenggat wajib yang sah.
- [   ] `opt_1`: **EN:** Inspect domestic tax gazettes annually while excluding destination-market trade directives. | **ID:** Tinjau lembaran pajak domestik setahun sekali sambil mengecualikan aturan negara tujuan ekspor.
  - _Rationale EN_: Ignoring export-destination mandates creates predictable blind spots for cross-border agribusiness.
  - _Rationale ID_: Mengabaikan regulasi negara tujuan ekspor menciptakan titik buta serius bagi agribisnis internasional.
- [KEY] `opt_2`: **EN:** Track draft circulars monthly, assess applicability, and tie dates to mill plans. | **ID:** Pantau draf regulasi bulanan, nilai keterterapan, dan tautkan tenggat ke rencana pabrik.
  - _Rationale EN_: Correct: Scheduled monitoring of drafts plus early applicability triage grants lead time for plot-mapping and supplier readiness.
  - _Rationale ID_: Benar: Pemantauan draf terjadwal dan pemilahan dampak sejak awal memberi waktu cukup untuk pemetaan lahan dan pemasok.
- [   ] `opt_3`: **EN:** Wait until customs officers detain export containers before updating plantation SOPs. | **ID:** Tunggu sampai petugas bea cukai menahan peti kemas ekspor sebelum merevisi SOP kebun.
  - _Rationale EN_: Reactive updates after detention guarantee lost cargo contracts, demurrage charges, and reputational harm.
  - _Rationale ID_: Revisi reaktif setelah penahanan barang mengakibatkan kerugian kontrak, denda pelabuhan, dan reputasi.

- **Explanation (EN)**: Proactive horizon scanning integrates draft rule monitoring, applicability triage, executive awareness, and budgeted transition plans well ahead of enforcement dates.
- **Explanation (ID)**: Pemindaian cakrawala regulasi memadukan pemantauan draf aturan, uji keterterapan, pelaporan pimpinan, serta rencana transisi beranggaran jauh sebelum tanggal efektif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0007 — risk_gov | L3 (Analyze / situational_judgment)

- **EN Stem**: Diagnostic imaging chain clinics run a legacy MRI console that breaks if upgraded to the mandated OS patch until the vendor ships firmware in 90 days. What waiver record satisfies sound risk policy?
- **ID Stem**: Klinik jaringan pencitraan diagnostik mengoperasikan konsol MRI lama yang gagal berjalan bila memakai patch OS wajib sebelum firmware vendor rilis 90 hari lagi. Catatan pengecualian mana yang memenuhi kebijakan risiko?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Risk Assessment & Policy Exception Tracking (PM / RA Controls) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Apply the breaking OS patch immediately mid-scan regardless of clinic disruption or downtime. | **ID:** Pasang patch OS yang merusak seketika di tengah pemindaian tanpa memedulikan gangguan layanan.
  - _Rationale EN_: Forcing an incompatible patch risks patient-care delays and hardware malfunction instead of managing residual risk.
  - _Rationale ID_: Memaksa patch tak kompatibel membahayakan layanan pasien dan merusak perangkat ketimbang mengelola risiko.
- [KEY] `opt_1`: **EN:** Time-bound 90-day waiver with network isolation, named risk owner, and expiry re-review. | **ID:** Izin sementara 90 hari dengan isolasi jaringan, pemilik risiko jelas, dan tinjauan kedaluwarsa.
  - _Rationale EN_: Correct: Approved exceptions document business need, compensating controls (VLAN isolation), accountability, and a strict expiration date.
  - _Rationale ID_: Benar: Pengecualian sah memuat alasan bisnis, kontrol kompensasi (isolasi jaringan), penanggung jawab, dan batas waktu tegas.
- [   ] `opt_2`: **EN:** Permanent verbal exemption granted by the radiology receptionist during morning shift change. | **ID:** Pembebasan lisan permanen dari resepsionis radiologi saat pergantian jadwal jaga pagi.
  - _Rationale EN_: Verbal permanent exemptions lack authority, compensating safeguards, and expiration tracking.
  - _Rationale ID_: Pembebasan lisan permanen tidak memiliki kewenangan resmi, kontrol pengganti, maupun pelacakan kedaluwarsa.
- [   ] `opt_3`: **EN:** Delete the MRI console from the asset inventory so vulnerability scans turn 100% green. | **ID:** Hapus konsol MRI dari inventaris aset agar laporan pemindaian kerentanan tampil bersih 100%.
  - _Rationale EN_: Hiding an active medical asset falsifies reporting and leaves patient systems exposed unmonitored.
  - _Rationale ID_: Menyembunyikan perangkat aktif memalsukan laporan dan membiarkan sistem pasien tanpa pemantauan.

- **Explanation (EN)**: Formal risk waivers balance continuity and protection: documented justification, compensating controls (e.g., strict segmentation), appropriate risk-owner approval, expiration date, and automated remediation tracking.
- **Explanation (ID)**: Pengelolaan pengecualian kebijakan menyeimbangkan operasi dan perlindungan lewat bukti tertulis, kontrol kompensasi, persetujuan pejabat berwenang, masa berlaku, serta pemantauan perbaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0008 — risk_gov | L5 (Synthesize / complex_case)

- **EN Stem**: B2B payroll SaaS lawyers receive an overseas court subpoena demanding raw payslip tables stored in Jakarta, while Indonesian privacy rules restrict unvetted offshore transfers of employee financial records. Which approach best manages the conflict?
- **ID Stem**: Tim hukum SaaS penggajian B2B menerima panggilan pengadilan asing yang meminta tabel slip gaji mentah di Jakarta, sementara aturan privasi Indonesia membatasi transfer data keuangan pegawai tanpa dasar sah. Langkah mana yang paling tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Cross-Border Personal Data Transfer & Legal Conflict Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Engage counsel on conflict of laws, minimize fields, verify lawful transfer bases, and log terms. | **ID:** Libatkan penasihat konflik hukum, minimalkan kolom, pastikan dasar transfer sah, dan catat syarat.
  - _Rationale EN_: Correct: Assessing legal conflict formally, narrowing scope via redaction/minimization, and using lawful cross-border mechanisms respects both regimes.
  - _Rationale ID_: Benar: Menelaah konflik hukum secara formal, memangkas data tak perlu, dan memakai mekanisme transfer sah menjaga kepatuhan ganda.
- [   ] `opt_1`: **EN:** Export the entire unredacted Jakarta database to public cloud storage for subpoena reviewers. | **ID:** Ekspor seluruh basis data Jakarta tanpa sensor ke penyimpanan awan publik bagi peninjau asing.
  - _Rationale EN_: Unfiltered bulk disclosure violates minimization and triggers severe cross-border privacy breach penalties.
  - _Rationale ID_: Pengungkapan massal tanpa penyaringan melanggar minimisasi dan memicu sanksi transfer lintas negara.
- [   ] `opt_2`: **EN:** Ignore the foreign court order completely without replying or documenting legal grounds. | **ID:** Abaikan panggilan pengadilan asing seluruhnya tanpa tanggapan maupun pencatatan alasan hukum.
  - _Rationale EN_: Silent refusal risks contempt sanctions and asset freezes abroad without proving statutory conflict.
  - _Rationale ID_: Penolakan diam-diam berisiko sanksi penghinaan pengadilan tanpa membuktikan dasar konflik regulasi.
- [   ] `opt_3`: **EN:** Destroy payroll backup archives early so neither domestic auditors nor courts can inspect them. | **ID:** Hapus arsip cadangan penggajian lebih awal agar auditor domestik maupun pengadilan tak dapat melihat.
  - _Rationale EN_: Destroying records subject to retention or legal hold constitutes unlawful spoliation and tax non-compliance.
  - _Rationale ID_: Menghapus arsip wajib simpan termasuk penghilangan barang bukti dan melanggar kewajiban retensi pajak.

- **Explanation (EN)**: Cross-border legal conflicts demand specialized counsel analysis, formal transfer mechanisms (such as adequacy, contractual clauses, or statutory assistance channels), strict data minimization, and documented approval.
- **Explanation (ID)**: Konflik hukum lintas batas menuntut kajian penasihat hukum, mekanisme transfer sah sesuai UU PDP, minimisasi data melalui penyaringan ketat, serta dokumentasi persetujuan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0009 — risk_gov | L3 (Analyze / situational_judgment)

- **EN Stem**: State-owned port operator executives host integrity town halls, yet crane supervisors lose 40% of their quarterly bonus if vessels wait for delayed manifest verifications. What drives persistent shortcutting?
- **ID Stem**: Direksi operator pelabuhan BUMN rutin menggelar sosialisasi integritas, namun pengawas derek kehilangan 40% bonus kuartal bila kapal menunggu verifikasi manifes tertunda. Apa pemicu utama jalan pintas berulang?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: COSO ERM — Desired Culture, Incentives & Tone at the Top | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Port posters lack brighter colors and larger executive signatures near dock entrances. | **ID:** Poster integritas pelabuhan kurang berwarna cerah serta tanda tangan direksi kurang besar.
  - _Rationale EN_: Visual signage cannot override tangible financial penalties tied to compliance verification time.
  - _Rationale ID_: Desain poster tidak dapat mengalahkan konsekuensi pemotongan bonus akibat waktu verifikasi kepatuhan.
- [   ] `opt_1`: **EN:** Manifest clerks hold too many independent training certificates in customs valuation. | **ID:** Staf manifes memiliki terlalu banyak sertifikat pelatihan penilaian kepabeanan independen.
  - _Rationale EN_: Competence and training strengthen compliance rather than causing shortcuts around verification.
  - _Rationale ID_: Kompetensi dan pelatihan memperkuat kepatuhan, bukan memicu pengabaian verifikasi dokumen.
- [   ] `opt_2`: **EN:** Vessel captains submit digital manifests too early before berth arrival. | **ID:** Nakhoda kapal mengirim manifes digital terlalu dini sebelum jadwal sandar dermaga.
  - _Rationale EN_: Early submission gives more time to verify accurately and helps reduce gate pressure.
  - _Rationale ID_: Pengiriman dini justru memperpanjang waktu verifikasi akurat dan menurunkan tekanan operasional.
- [KEY] `opt_3`: **EN:** Incentives penalize compliant delays, contradicting stated integrity expectations. | **ID:** Skema bonus menghukum jeda patuh sehingga bertentangan dengan pesan integritas.
  - _Rationale EN_: Correct: Misaligned performance incentives send a stronger cultural signal than speeches and pressure staff to bypass checks.
  - _Rationale ID_: Benar: Insentif kinerja yang keliru memberi sinyal budaya jauh lebih kuat daripada pidato dan mendorong pelanggaran prosedur.

- **Explanation (EN)**: COSO ERM and ISO 31000 stress that true "tone from the top" aligns KPIs, reward systems, escalation safety, and consequences with stated integrity expectations.
- **Explanation (ID)**: COSO ERM dan ISO 31000 menegaskan budaya risiko dibangun lewat keselarasan KPI, insentif, keselamatan pelaporan, serta konsistensi sanksi, bukan slogan semata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0010 — risk_gov | L4 (Evaluate / analytical)

- **EN Stem**: Consumer lending cooperative branches endured three separate field audits in two months asking for identical loan files while mobile-wallet fraud controls received zero review. What charter element fixes both flaws?
- **ID Stem**: Cabang koperasi pinjaman konsumen menjalani tiga audit lapangan terpisah dalam dua bulan untuk berkas kredit serupa sementara kontrol penipuan dompet digital sama sekali tak diuji. Elemen piagam mana yang memperbaiki keduanya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: IIA Three Lines Model — Coordination & Combined Assurance Charter | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deleting mobile-wallet reviews from the charter permanently because IT built the app in-house. | **ID:** Menghapus tinjauan dompet digital secara permanen dari piagam karena dibuat tim TI internal.
  - _Rationale EN_: In-house software still carries fraud, logic, and payment-integrity exposure needing assurance.
  - _Rationale ID_: Aplikasi buatan sendiri tetap membawa risiko penipuan dan cacat logika yang wajib diaudit.
- [   ] `opt_1`: **EN:** Halving branch sample sizes blindly across every audit team without assessing residual risk. | **ID:** Memotong setengah ukuran sampel cabang pada semua tim audit tanpa menilai risiko tersisa.
  - _Rationale EN_: Arbitrary sample cuts weaken detection without redirecting effort to uncovered wallet risks.
  - _Rationale ID_: Pemotongan sampel sembarangan melemahkan deteksi tanpa menutup area risiko baru.
- [KEY] `opt_2`: **EN:** Combined assurance mapping specifying mandates, shared schedules, and reliance standards. | **ID:** Pemetaan asuransi terpadu yang mengatur mandat, jadwal bersama, dan standar pengandalan bukti.
  - _Rationale EN_: Correct: Combined assurance maps risk coverage across all three lines, eliminating blind spots and redundant loan-file requests.
  - _Rationale ID_: Benar: Asuransi terpadu memetakan cakupan risiko lintas lini sehingga menutup titik buta sekaligus mengurangi permintaan ganda.
- [   ] `opt_3`: **EN:** Merging internal audit permanently under the regional branch sales director to cut travel. | **ID:** Menggabungkan audit internal secara permanen di bawah direktur penjualan cabang demi hemat biaya.
  - _Rationale EN_: Subordinating audit to sales destroys third-line independence and conceals aggressive lending abuses.
  - _Rationale ID_: Menempatkan audit di bawah penjualan menghapus independensi dan menutupi praktik penyaluran berisiko.

- **Explanation (EN)**: An integrated assurance charter clarifies who covers each risk area, aligns calendars, establishes evidence-reliance criteria, and protects independent third-line judgment.
- **Explanation (ID)**: Piagam asuransi terpadu memperjelas cakupan risiko tiap lini, menyelaraskan jadwal lapangan, menetapkan kriteria pemakaian ulang bukti, dan menjaga independensi audit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0011 — risk_gov | L2 (Apply / situational_judgment)

- **EN Stem**: Marine insurer actuaries uncover a $4.2M hull-reserve formula error while an insurance regulator is already onsite inspecting Q4 solvency. What response upholds ethical supervisory engagement?
- **ID Stem**: Aktuaris asuransi laut menemukan kekeliruan rumus cadangan lambung kapal senilai $4,2 juta saat regulator sedang memeriksa solvabilitas K4 di lokasi. Respons mana yang menjunjung etika hubungan regulator?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Ethical Conduct, Transparency & External Supervisory Communication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Re-date backup model files to imply the formula defect appeared after examination kickoff. | **ID:** Ubah tanggal berkas cadangan model agar tampak seolah kesalahan muncul setelah pemeriksaan dimulai.
  - _Rationale EN_: Altering timestamps or backdating records constitutes fraud and obstructs supervisory oversight.
  - _Rationale ID_: Memanipulasi cap waktu atau memundurkan tanggal dokumen merupakan penipuan dan menghalangi pemeriksaan.
- [KEY] `opt_1`: **EN:** Verify figures, brief leadership, and disclose the error with a remediation date. | **ID:** Verifikasi angka segera, laporkan ke pimpinan, dan sampaikan temuan berikut jadwal perbaikan.
  - _Rationale EN_: Correct: Prompt factual verification and transparent disclosure with corrective commitments protect statutory trust and limit penalties.
  - _Rationale ID_: Benar: Verifikasi cepat dan pengungkapan jujur disertai rencana perbaikan menjaga kepercayaan pengawas dan menekan sanksi.
- [   ] `opt_2`: **EN:** Wait until examiners depart next month and adjust Q1 spreadsheets quietly without comment. | **ID:** Tunggu pemeriksa pulang bulan depan lalu ubah lembar kerja K1 secara diam-diam tanpa catatan.
  - _Rationale EN_: Concealing a known solvency error during active examination risks severe fines and license restrictions.
  - _Rationale ID_: Menyembunyikan salah hitung solvabilitas selama pemeriksaan memicu denda berat dan pembatasan izin.
- [   ] `opt_3`: **EN:** Hand over unverified rumors before actuaries double-check the reserve model. | **ID:** Serahkan rumor lisan belum terverifikasi seketika sebelum aktuaris memeriksa ulang rumus.
  - _Rationale EN_: Reporting raw unverified rumors causes confusion; facts should be validated rapidly before formal submission.
  - _Rationale ID_: Menyampaikan isu belum teruji menimbulkan kebingungan; angka perlu diverifikasi cepat sebelum dilaporkan.

- **Explanation (EN)**: During regulatory inspections, organizations owe supervisors accurate, timely, and complete disclosures backed by verified facts and concrete remediation milestones.
- **Explanation (ID)**: Dalam pemeriksaan regulator, entitas wajib memberikan pengungkapan akurat, tepat waktu, dan lengkap berdasarkan fakta terverifikasi beserta rencana perbaikan nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0012 — risk_gov | L2 (Apply / conceptual)

- **EN Stem**: University medical center procurement vets cloud lab vendors thoroughly during contract signing, yet never reviews access revocation, sub-processors, or breach notices after go-live. Which CSF 2.0 GV.SC pillar is missing?
- **ID Stem**: Bagian pengadaan pusat medis universitas menyaring vendor lab awan ketat saat teken kontrak, namun tidak pernah meninjau pencabutan akses, sub-prosesor, atau laporan insiden setelah rilis. Pilar CSF 2.0 GV.SC mana yang hilang?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Cybersecurity Supply Chain Risk Management (GV.SC) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Full supplier-lifecycle oversight covering monitoring, sub-processors, and exit revocation. | **ID:** Pengawasan siklus vendor penuh: pemantauan, sub-prosesor, dan pencabutan akses keluar.
  - _Rationale EN_: Correct: Effective third-party policy extends beyond onboarding to continuous performance tracking, fourth-party notice, and offboarding.
  - _Rationale ID_: Benar: Kebijakan pihak ketiga yang utuh berlanjut pascakontrak melalui pemantauan rutin, sub-prosesor, dan penutupan akses.
- [   ] `opt_1`: **EN:** One-time invoice discounting checks tied strictly to early-payment bank transfers. | **ID:** Pemeriksaan diskon faktur satu kali yang hanya terkait percepatan transfer pembayaran bank.
  - _Rationale EN_: Payment discounts relate to treasury terms and do not track ongoing data or service risks.
  - _Rationale ID_: Diskon pembayaran menyangkut efisiensi kas dan tidak memantau risiko data atau layanan vendor.
- [   ] `opt_2`: **EN:** Deleting signed vendor questionnaires after purchase orders close to free filing cabinets. | **ID:** Menghapus kuesioner vendor bertanda tangan begitu pesanan ditutup demi menghemat ruang arsip.
  - _Rationale EN_: Destroying baseline due-diligence evidence prevents audits and breach-trend comparison later.
  - _Rationale ID_: Menghancurkan bukti uji tuntas awal menghalangi audit maupun evaluasi perubahan risiko vendor.
- [   ] `opt_3`: **EN:** Banning cloud lab vendors from disclosing subcontractor breaches to preserve brand calm. | **ID:** Melarang vendor lab awan melaporkan insiden subkontraktor agar reputasi kampus tetap tenang.
  - _Rationale EN_: Suppressing breach notices breaches privacy duties and delays containment protecting patient records.
  - _Rationale ID_: Melarang laporan insiden melanggar aturan privasi dan menunda penanganan pelindungan data pasien.

- **Explanation (EN)**: NIST CSF 2.0 places Cybersecurity Supply Chain Risk Management (GV.SC) inside Govern, requiring risk controls across selection, contracts, continuous monitoring, sub-tier visibility, and termination/offboarding.
- **Explanation (ID)**: NIST CSF 2.0 menempatkan manajemen risiko rantai pasok (GV.SC) pada fungsi Govern yang mencakup seleksi, kontrak, pemantauan berkelanjutan, sub-vendor, hingga pengakhiran kontrak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0013 — risk_gov | L3 (Analyze / situational_judgment)

- **EN Stem**: Brokerage clearing house leaders propose appointing the VP of IT Infrastructure—who chooses cloud vendors, retention rules, and logging tools—as part-time DPO (PPDP) under UU No. 27/2022. What flaw blocks this assignment?
- **ID Stem**: Pimpinan lembaga kliring efek mengusulkan VP Infrastruktur TI—yang memilih vendor awan, aturan retensi, dan perangkat log—menjadi PPDP/DPO paruh waktu menurut UU No. 27/2022. Cacat apa yang menghalangi penunjukan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Controller, Processor & DPO (PPDP) Independence | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** UU PDP bans anyone with prior engineering knowledge from advising on technical safeguards. | **ID:** UU PDP melarang siapa pun berlatar belakang teknik memberi saran mengenai pengamanan sistem.
  - _Rationale EN_: Technical competence is an asset for a DPO; the barrier here is decision-making conflict, not IT skills.
  - _Rationale ID_: Keahlian teknis justru mendukung peran PPDP; hambatan utamanya adalah konflik kewenangan operasional.
- [   ] `opt_1`: **EN:** Brokers must outsource DPO duties abroad even when processing strictly domestic citizen accounts. | **ID:** Perusahaan kliring wajib mengalihdayakan PPDP ke luar negeri meski data hanya milik warga domestik.
  - _Rationale EN_: UU PDP permits qualified internal or external DPO appointments without requiring foreign outsourcing.
  - _Rationale ID_: UU PDP membolehkan penunjukan PPDP internal maupun eksternal yang kompeten tanpa wajib ke luar negeri.
- [   ] `opt_2`: **EN:** DPO positions are illegal for financial institutions regulated outside health ministries. | **ID:** Jabatan PPDP dianggap tidak sah bagi lembaga keuangan di luar pengawasan kementerian kesehatan.
  - _Rationale EN_: Large-scale financial and clearing data processing strongly warrants DPO oversight under UU PDP.
  - _Rationale ID_: Pemrosesan data keuangan berskala besar justru memenuhi kriteria penunjukan PPDP menurut UU PDP.
- [KEY] `opt_3`: **EN:** Conflict of interest: the same executive would oversee data decisions he directs operationally. | **ID:** Benturan kepentingan: pejabat yang sama akan mengawasi keputusan pemrosesan yang ia pimpin.
  - _Rationale EN_: Correct: Independent DPO oversight cannot reside with a role determining how and why personal records are processed.
  - _Rationale ID_: Benar: Pengawasan PPDP yang independen tidak boleh diemban pejabat yang menentukan cara dan tujuan pemrosesan data.

- **Explanation (EN)**: UU No. 27/2022 requires Data Protection Officers (PPDP) to act independently in advising, monitoring compliance, assessing DPIAs, and liaising with authorities—free from competing operational authority over processing means.
- **Explanation (ID)**: UU No. 27/2022 mewajibkan Pejabat/Petugas PDP menjalankan fungsi nasihat, pemantauan kepatuhan, dan kajian dampak secara independen tanpa konflik kepentingan operasional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0014 — risk_id_analysis | L2 (Apply / situational_judgment)

- **EN Stem**: Public lottery agency product managers launch a mobile claim scanner collecting ID photos and payout bank details, assuming it is exempt because a third-party vendor hosts it. How should scoping determine real applicability?
- **ID Stem**: Manajer produk badan lotre publik meluncurkan pemindai klaim seluler berisi foto KTP dan rekening bank, lalu menganggapnya bebas aturan karena di-host vendor. Bagaimana penentuan ruang lingkup kepatuhan yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-37R2` — NIST SP 800-37 Rev. 2: Risk Management Framework for Information Systems and Organizations (Section: Prepare & Categorize — Authorization Boundary & Applicability Scoping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Limit regulatory scoping to routers owned inside agency headquarters offices. | **ID:** Batasi cakupan regulasi pada router perangkat keras di dalam gedung kantor pusat semata.
  - _Rationale EN_: Focusing purely on local boxes overlooks cloud apps, mobile capture flows, and personal payout data.
  - _Rationale ID_: Fokus pada perangkat lokal mengabaikan aplikasi awan, alur ponsel, serta data rekening pemenang.
- [   ] `opt_1`: **EN:** Exclude payout verification from scope until total claims cross 10 million annual tickets. | **ID:** Keluarkan verifikasi klaim dari cakupan sampai total transaksi menembus 10 juta tiket setahun.
  - _Rationale EN_: Identity and payout obligations apply well below arbitrary self-invented ticket ceilings.
  - _Rationale ID_: Kewajiban identitas dan pembayaran berlaku sejak awal tanpa menunggu ambang buatan 10 juta tiket.
- [KEY] `opt_2`: **EN:** Test statutory triggers against data sensitivity, outsourcing, and payout laws. | **ID:** Uji pemicu hukum berdasarkan sensitivitas data, tanggung jawab vendor, dan aturan pencairan.
  - _Rationale EN_: Correct: Outsourcing hosting never transfers Controller liability; scoping examines actual data types, processes, and statutory criteria.
  - _Rationale ID_: Benar: Alih daya hosting tidak memindahkan tanggung jawab pengendali; cakupan diuji dari jenis data dan syarat hukum nyata.
- [   ] `opt_3`: **EN:** Accept the vendor brochure assurance that hosting abroad waives domestic compliance rules. | **ID:** Terima klaim brosur vendor bahwa lokasi server luar negeri menghapus kewajiban aturan domestik.
  - _Rationale EN_: Sales brochures carry zero legal weight, and extraterritorial privacy rules still protect resident claimants.
  - _Rationale ID_: Brosur pemasaran tidak memiliki kekuatan hukum, dan aturan privasi tetap melindungi warga negara.

- **Explanation (EN)**: Regulatory scoping maps actual operational facts (data types, jurisdictions, payout mechanics, outsourced processing) directly against legal definitions—outsourcing infrastructure does not outsource accountability.
- **Explanation (ID)**: Penentuan ruang lingkup regulasi menguji fakta operasional nyata (kategori data, yurisdiksi, alur bayar, pemroses) terhadap kriteria hukum; alih daya sistem tidak menghilangkan akuntabilitas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0015 — risk_id_analysis | L2 (Apply / analytical)

- **EN Stem**: Municipal water utility engineers map 32 NIST SP 800-53 controls against drinking-water telemetry mandates. Fourteen controls satisfy multiple rules, yet three statutory SCADA retention rules have no linked control. What does the crosswalk expose?
- **ID Stem**: Insinyur perusahaan air minum kota memetakan 32 kontrol NIST SP 800-53 ke regulasi telemetri air bersih. Empat belas kontrol memenuhi banyak aturan, namun tiga aturan retensi SCADA belum tertaut kontrol. Apa temuan matriks ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Control Selection, Tailoring & Cross-Framework Mapping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Evidence that the drinking-water regulator misnumbered its own mandatory retention clauses. | **ID:** Petunjuk bahwa regulator air minum salah menomori klausul wajib retensi log mereka sendiri.
  - _Rationale EN_: Internal crosswalk gaps reflect missing utility controls rather than errors in enacted regulations.
  - _Rationale ID_: Kesenjangan pemetaan mencerminkan kekurangan kontrol internal, bukan kesalahan teks regulasi.
- [KEY] `opt_1`: **EN:** Three coverage gaps requiring targeted SCADA retention controls and verified owners. | **ID:** Tiga celah cakupan yang membutuhkan kontrol retensi SCADA khusus beserta pemiliknya.
  - _Rationale EN_: Correct: Unmapped statutory obligations signal direct compliance gaps that demand designed controls and assigned accountability.
  - _Rationale ID_: Benar: Kewajiban hukum tanpa kontrol tertaut menunjukkan celah kepatuhan langsung yang memerlukan perancangan kontrol.
- [   ] `opt_2`: **EN:** Proof that water SCADA networks can retire the fourteen multi-purpose controls right away. | **ID:** Bukti bahwa jaringan SCADA air dapat segera memensiunkan empat belas kontrol multiguna.
  - _Rationale EN_: Shared multi-framework controls deliver reuse efficiency and must remain operating to satisfy linked mandates.
  - _Rationale ID_: Kontrol bersama memberi efisiensi lintas kerangka dan wajib dipertahankan demi memenuhi aturan tertaut.
- [   ] `opt_3`: **EN:** Confirmation that zero extra effort is needed because 80% of rows display green cells. | **ID:** Kepastian tak ada langkah tambahan karena 80% baris tabel sudah menampilkan warna hijau.
  - _Rationale EN_: Aggregate green ratios mask missing statutory requirements where enforcement penalties concentrate.
  - _Rationale ID_: Rasio hijau agregat menutupi kewajiban hukum spesifik yang justru berisiko memicu sanksi.

- **Explanation (EN)**: Bidirectional obligation-to-control crosswalks highlight both high-leverage shared controls and unmapped statutory mandates—every empty obligation row requires remediation, never hiding behind percentages.
- **Explanation (ID)**: Matriks silang dua arah memunculkan kontrol bersama bernilai tinggi sekaligus kewajiban hukum tanpa kontrol yang wajib ditutup tanpa tertutup persentase agregat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0016 — risk_id_analysis | L1 (Understand / conceptual)

- **EN Stem**: Rail freight carrier analysts rated a signaling-network intrusion scenario as Critical inherently, then logged Residual Risk as Low by citing a segmentation firewall still awaiting budget approval. What error distorts the register?
- **ID Stem**: Analis angkutan barang rel menilai risiko intrusi jaringan sinyal Kritis secara inheren, lalu mencatat Risiko Residual Rendah karena mengacu firewall segmentasi yang anggarannya belum disetujui. Kesalahan apa yang mengacaukan register?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Assessment — Inherent, Residual & Target Risk Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Crediting a planned, unimplemented firewall as if it lowers today’s residual risk. | **ID:** Menghitung firewall rencana belum terpasang seolah menurunkan risiko residual kini.
  - _Rationale EN_: Correct: Residual risk reflects current operating controls; unpurchased mitigations belong in target risk, not current residual.
  - _Rationale ID_: Benar: Risiko residual mencerminkan kontrol yang aktif saat ini; rencana mitigasi baru masuk target risiko mendatang.
- [   ] `opt_1`: **EN:** Assessing inherent risk prior to deducting existing perimeter switches and physical locks. | **ID:** Menilai risiko inheren sebelum mengurangi efek sakelar batas dan kunci fisik yang tersedia.
  - _Rationale EN_: Inherent risk is intentionally defined before existing mitigations are factored in.
  - _Rationale ID_: Risiko inheren memang dinilai sebelum memperhitungkan mitigasi atau kontrol yang ada.
- [   ] `opt_2`: **EN:** Recording an expected implementation quarter next to the proposed firewall line item. | **ID:** Mencatat perkiraan kuartal pelaksanaan di samping baris usulan pembelian firewall.
  - _Rationale EN_: Tracking planned dates clarifies target timelines without misstating current residual exposure.
  - _Rationale ID_: Pencatatan jadwal usulan membantu pelacakan target tanpa mengubah fakta risiko saat ini.
- [   ] `opt_3`: **EN:** Separating operational track-delay consequences from safety-incident impact descriptions. | **ID:** Memisahkan dampak keterlambatan kereta dari uraian dampak insiden keselamatan jalur.
  - _Rationale EN_: Splitting impact categories sharpens analysis and supports accurate board prioritization.
  - _Rationale ID_: Memilah kategori dampak mempertajam analisis dan memudahkan penentuan prioritas pimpinan.

- **Explanation (EN)**: Under ISO 31000:2018, current residual risk credits strictly controls operating and verified today; planned controls define future target risk once deployed and tested.
- **Explanation (ID)**: Sesuai ISO 31000:2018, risiko residual saat ini hanya memperhitungkan kontrol yang sudah berjalan dan teruji; kontrol rencana dipakai untuk menetapkan target risiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0017 — risk_id_analysis | L3 (Analyze / situational_judgment)

- **EN Stem**: Cold-chain biologics distributor auditors draw a random sample of 40 vaccine shipments from a warehouse spreadsheet, later learning weekend dispatch logs are stored in a separate database and excluded. What compromises the test?
- **ID Stem**: Auditor distributor biologik rantai dingin mengambil sampel acak 40 pengiriman vaksin dari berkas gudang, lalu mengetahui log akhir pekan berada di basis data terpisah yang tak ikut terekspor. Apa yang merusak pengujian ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Control Assessment & Information Completeness Verification (CA) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Random selection algorithms favor alphabetical clinic names when run on Tuesday mornings. | **ID:** Algoritma pemilihan acak memihak nama klinik awal abjad jika dijalankan Selasa pagi.
  - _Rationale EN_: Proper pseudo-random sampling is independent of weekday or alphabetical sorting.
  - _Rationale ID_: Sampling acak yang benar tidak dipengaruhi hari eksekusi maupun urutan abjad.
- [   ] `opt_1`: **EN:** Cold-chain shipments must be reviewed via informal phone chats rather than log records. | **ID:** Pengiriman rantai dingin semestinya diperiksa lewat percakapan telepon alih-alih log data.
  - _Rationale EN_: Objective timestamped sensor logs are far stronger audit evidence than verbal recollections.
  - _Rationale ID_: Log sensor berwaktu jauh lebih kuat sebagai bukti audit ketimbang ingatan lisan.
- [   ] `opt_2`: **EN:** Choosing 40 records automatically invalidates every spreadsheet exported in CSV format. | **ID:** Pemilihan 40 data otomatis membatalkan keabsahan setiap berkas ekspor berformat CSV.
  - _Rationale EN_: File format does not invalidate a sample; missing source records from the population do.
  - _Rationale ID_: Format berkas tidak menggugurkan sampel; yang menggugurkan adalah data sumber yang hilang.
- [KEY] `opt_3`: **EN:** Incomplete sampling population omits weekend runs where cold-chain excursions may cluster. | **ID:** Populasi sampel tidak lengkap sehingga pengiriman akhir pekan rawan suhu ekstrem terlewat.
  - _Rationale EN_: Correct: Testing an unreconciled extract biases conclusions because omitted strata can carry distinct failure rates.
  - _Rationale ID_: Benar: Menguji berkas yang belum direkonsiliasi membiaskan hasil karena data terlewat bisa memiliki laju gagal berbeda.

- **Explanation (EN)**: Before selecting an audit sample, testers must verify Information Produced by the Entity (IPE) completeness and accuracy—reconciling extract totals and date boundaries to independent source systems.
- **Explanation (ID)**: Sebelum memilih sampel, auditor wajib memverifikasi kelengkapan dan keakuratan populasi (IPE) dengan merekonsiliasi total ekspor serta rentang tanggal ke sistem sumber independen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0018 — risk_id_analysis | L3 (Analyze / analytical)

- **EN Stem**: Sovereign wealth fund auditors test dual-approval sign-off on a random sample of 80 wire transfers against a 4.0% tolerable deviation rate. Five transfers lack a second signature. What is the sample deviation rate, and what conclusion follows?
- **ID Stem**: Auditor dana kekayaan negara menguji persetujuan ganda pada sampel acak 80 transfer bank terhadap tingkat penyimpangan toleransi 4,0%. Lima transfer tak memiliki tanda tangan kedua. Berapa laju penyimpangan sampel dan kesimpulannya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Control Assessment Sampling & Deviation Rate Evaluation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 1.25% (−2.75 pp under tolerance); subtract 5 deviations from 400 basis points. | **ID:** 1,25% (−2,75 poin persen di bawah toleransi); kurangi 5 temuan dari 400 basis poin.
  - _Rationale EN_: 1.25% miscomputes the ratio by conflating absolute counts with percentages; 5 of 80 is 6.25%.
  - _Rationale ID_: 1,25% mencampur jumlah absolut dengan persentase; rasio 5 dari 80 tetap 6,25%.
- [   ] `opt_1`: **EN:** 4.00% (equal to tolerance); accept the control once three signatures are added later. | **ID:** 4,00% (setara toleransi); terima kontrol jika tiga tanda tangan dilengkapi belakangan.
  - _Rationale EN_: Retroactive signatures do not cure operating failures that occurred when wires were released.
  - _Rationale ID_: Tanda tangan susulan tidak memulihkan kegagalan kontrol saat dana telah ditransfer.
- [KEY] `opt_2`: **EN:** 6.25% (+2.25 pp over tolerance); control cannot be relied on as effective. | **ID:** 6,25% (+2,25 poin persen di atas toleransi); kontrol tidak dapat diandalkan efektif.
  - _Rationale EN_: Correct: 5 ÷ 80 = 6.25%, already 2.25 pp above the 4.0% tolerable limit before even adding sampling-risk allowance.
  - _Rationale ID_: Benar: 5 ÷ 80 = 6,25%, sudah 2,25 poin persen melampaui batas 4,0% bahkan sebelum kelonggaran risiko sampel.
- [   ] `opt_3`: **EN:** 6.67% (+2.67 pp over tolerance); divide exceptions by 75 compliant transfers. | **ID:** 6,67% (+2,67 poin persen di atas toleransi); bagi temuan dengan 75 transfer patuh.
  - _Rationale EN_: 6.67% divides 5 by non-exception rows (75) instead of total sample size (80); the true rate is 6.25%.
  - _Rationale ID_: 6,67% membagi 5 dengan 75 bukan total sampel 80; laju penyimpangan sebenarnya adalah 6,25%.

- **Explanation (EN)**: Sample deviation rate = 5 ÷ 80 = 6.25%, exceeding the 4.0% tolerable deviation rate by +2.25 percentage points (and +56.25% relative). Because even the point estimate breaches tolerance before sampling error, reliance must be withheld and root cause investigated.
- **Explanation (ID)**: Laju penyimpangan sampel = 5 ÷ 80 = 6,25%, melampaui toleransi 4,0% sebesar +2,25 poin persen. Kontrol gagal memenuhi syarat keandalan dan membutuhkan investigasi akar masalah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0019 — risk_id_analysis | L4 (Evaluate / analytical)

- **EN Stem**: Regional telecom tower operator auditors find 14 minor ticket-label typos in helpdesk logs plus 1 unmitigated defect allowing tower-lease revenue edits with no audit trail or reconciliation. How should the revenue defect be classified?
- **ID Stem**: Auditor operator menara telekomunikasi regional menemukan 14 salah ketik label tiket kecil serta 1 cacat tanpa mitigasi yang memungkinkan sunting pendapatan sewa menara tanpa jejak audit atau rekonsiliasi. Bagaimana klasifikasi cacat pendapatan tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: COSO Control Deficiency Evaluation & Severity Thresholds | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Low-severity design note offset automatically by the fourteen unrelated helpdesk tickets. | **ID:** Catatan desain rendah yang otomatis tertutupi oleh empat belas tiket helpdesk tak terkait.
  - _Rationale EN_: Unrelated helpdesk logging provides zero compensating protection over tower-lease revenue edits.
  - _Rationale ID_: Catatan tiket helpdesk yang tak relevan tidak memberi perlindungan kompensasi atas pendapatan sewa.
- [KEY] `opt_1`: **EN:** Potential material weakness due to reasonable possibility of undetected material misstatement. | **ID:** Potensi kelemahan material karena peluang wajar salah saji material tak terdeteksi.
  - _Rationale EN_: Correct: Classification turns on likelihood and potential magnitude ("could" happen), not how many typos exist or past losses.
  - _Rationale ID_: Benar: Klasifikasi ditentukan oleh peluang dan besar dampak potensial, bukan jumlah salah ketik atau kejadian masa lalu.
- [   ] `opt_2`: **EN:** Minor control observation because it represents one finding among fifteen total issues. | **ID:** Observasi kecil karena hanya berjumlah satu temuan dari total lima belas catatan audit.
  - _Rationale EN_: Severity cannot be diluted by averaging one major revenue-integrity flaw with fourteen minor typos.
  - _Rationale ID_: Tingkat keparahan tidak dapat dirata-rata dengan empat belas salah ketik administratif kecil.
- [   ] `opt_3`: **EN:** Acceptable business nuisance until an actual fraudster alters a tower invoice next year. | **ID:** Gangguan wajar sampai ada pelaku penipuan nyata yang mengubah faktur sewa tahun depan.
  - _Rationale EN_: Control deficiencies are evaluated on forward exposure ("reasonable possibility"), not waiting for realized fraud.
  - _Rationale ID_: Cacat kontrol dinilai dari risiko potensial ke depan, bukan menunggu penipuan benar-benar terjadi.

- **Explanation (EN)**: Under COSO/ICFR evaluation norms, a significant deficiency merits governance attention, while a material weakness creates a reasonable possibility of a material misstatement or breach going undetected—evaluated prospectively regardless of realized loss.
- **Explanation (ID)**: Dalam evaluasi ICFR/COSO, kelemahan material hadir saat terdapat peluang wajar salah saji atau pelanggaran besar tak tercegah tepat waktu—dinilai secara prospektif tanpa menunggu kerugian terjadi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0020 — risk_id_analysis | L2 (Apply / situational_judgment)

- **EN Stem**: Agricultural commodity exchange buyers rank vendors strictly by annual fee, placing a $12,000/year clearing-API connector in Tier-3 (Low) while a $400,000 catering firm sits in Tier-1. Which tiering adjustment corrects the risk model?
- **ID Stem**: Tim pengadaan bursa komoditas pertanian mengelompokkan vendor hanya menurut nilai kontrak, menempatkan konektor API kliring $12.000/tahun di Tier-3 dan katering $400.000 di Tier-1. Penyesuaian mana yang meluruskan model?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Supply Chain Criticality Assessment & Tiering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Score vendors by outage impact, data sensitivity, privileged access, and switching effort. | **ID:** Nilai vendor dari dampak gangguan, sensitivitas data, akses istimewa, dan sulitnya penggantian.
  - _Rationale EN_: Correct: Criticality tiering measures harm potential and concentration—putting a vital settlement API above catering.
  - _Rationale ID_: Benar: Pemeringkatan kritis menilai potensi kerusakan dan ketergantungan sehingga API kliring berada di atas katering.
- [   ] `opt_1`: **EN:** Double the annual spend cutoff so both the API connector and catering drop to Tier-3. | **ID:** Gandakan batas nilai kontrak tahunan agar konektor API maupun katering turun ke Tier-3.
  - _Rationale EN_: Raising a spend threshold leaves critical low-fee technology dependencies unassessed and invisible.
  - _Rationale ID_: Menaikkan batas belanja tetap membiarkan dependensi teknologi vital berbiaya rendah tanpa evaluasi.
- [   ] `opt_2`: **EN:** Place every technology vendor into Tier-1 regardless of whether it stores menus or trades. | **ID:** Masukkan seluruh vendor teknologi ke Tier-1 tanpa membedakan aplikasi menu atau transaksi.
  - _Rationale EN_: Blanket Tier-1 labels waste review bandwidth on harmless tools and starve truly critical APIs.
  - _Rationale ID_: Menyamaratakan Tier-1 membuang kapasitas pengulas pada alat ringan dan mengurangi fokus ke API inti.
- [   ] `opt_3`: **EN:** Tier suppliers alphabetically by contract signing month to equalize quarterly audit queues. | **ID:** Urutkan tingkat vendor secara abjad bulan tanda tangan kontrak untuk meratakan antrean audit.
  - _Rationale EN_: Calendar order bears zero relationship to settlement-outage risk or sensitive-data access.
  - _Rationale ID_: Urutan bulan kontrak tidak berhubungan sama sekali dengan risiko gangguan atau akses data sensitif.

- **Explanation (EN)**: CSF 2.0 GV.SC recommends criticality-based supplier tiering grounded in operational disruption, data classification, system integration privilege, and concentration/substitutability—not contract spend alone.
- **Explanation (ID)**: CSF 2.0 GV.SC mendorong pemeringkatan vendor berdasarkan dampak operasional, klasifikasi data, hak akses sistem, dan kemudahan pengganti—bukan besar nilai kontrak semata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0021 — risk_id_analysis | L3 (Analyze / situational_judgment)

- **EN Stem**: Geothermal power producer safety staff plan to install continuous facial-recognition cameras tracking shift fatigue for 2,400 plant workers and contractors. Under UU No. 27/2022, what obligation triggers before switching the cameras on?
- **ID Stem**: Staf keselamatan produsen listrik panas bumi berencana memasang kamera pengenalan wajah terus-menerus guna memantau kelelahan 2.400 pekerja dan kontraktor. Menurut UU No. 27/2022, kewajiban apa yang berlaku sebelum kamera aktif?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Data Mapping, Biometric Data & DPIA Mandatory Triggers | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Proceed immediately and collect consent signs solely inside the cafeteria break room later. | **ID:** Jalankan segera lalu tempel papan persetujuan di ruang makan pabrik beberapa bulan kemudian.
  - _Rationale EN_: Post-launch notices cannot replace prior high-risk assessment, and workplace consent carries power-imbalance limits.
  - _Rationale ID_: Pemberitahuan susulan tidak menggantikan penilaian dini, dan persetujuan di tempat kerja memiliki keterbatasan.
- [   ] `opt_1`: **EN:** Store raw biometric templates permanently with no expiry date to support HR bonus reviews. | **ID:** Simpan templat biometrik mentah permanen tanpa batas retensi guna mendukung penilaian bonus SDM.
  - _Rationale EN_: Purpose creep into bonuses and indefinite retention worsen privacy exposure and violate minimization.
  - _Rationale ID_: Perluasan tujuan ke bonus dan retensi tak terbatas melanggar minimisasi serta memperbesar risiko privasi.
- [   ] `opt_2`: **EN:** Skip assessment entirely because plant gates stand outside public city-center sidewalks. | **ID:** Lewati penilaian sepenuhnya karena gerbang pabrik berada di luar trotoar pusat kota.
  - _Rationale EN_: Private workplace locations do not exempt employers from protecting workers’ specific biometric data.
  - _Rationale ID_: Lokasi kerja privat tidak membebaskan pemberi kerja dari kewajiban melindungi data biometrik pekerja.
- [KEY] `opt_3`: **EN:** Complete a formal DPIA assessing biometric necessity, worker risks, and protective safeguards. | **ID:** Selesaikan DPIA formal yang menilai urgensi biometrik, risiko pekerja, dan kontrol pelindung.
  - _Rationale EN_: Correct: Biometric data combined with continuous systematic workplace monitoring meets high-risk criteria requiring a pre-launch DPIA.
  - _Rationale ID_: Benar: Data biometrik dan pemantauan sistematis berkelanjutan memenuhi kriteria risiko tinggi yang mewajibkan DPIA sebelum tayang.

- **Explanation (EN)**: UU No. 27/2022 treats biometric data as specific (sensitive) personal data and mandates a Data Protection Impact Assessment (DPIA) whenever high-risk processing—such as systematic monitoring or biometric tracking—is proposed.
- **Explanation (ID)**: UU No. 27/2022 menggolongkan biometrik sebagai data pribadi spesifik serta mewajibkan DPIA sebelum menjalankan pemrosesan berisiko tinggi seperti pemantauan sistematis pekerja.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0022 — risk_id_analysis | L4 (Evaluate / analytical)

- **EN Stem**: Automotive warranty administrator leaders (annual revenue IDR 2,000B) model a 2% statutory privacy fine cap of IDR 40.0B. Without tokenization, annual enforcement probability is 18%. Tokenization costs IDR 3.1B/year and lowers probability to 3%. What is the net annual expected value?
- **ID Stem**: Pimpinan administrator garansi otomotif (pendapatan IDR 2.000M/tahun) memodelkan batas denda privasi 2% sebesar IDR 40,0M. Tanpa tokenisasi peluang sanksi tahunan 18%. Tokenisasi berbiaya IDR 3,1M/tahun menurunkan peluang ke 3%. Berapa nilai bersih tahunannya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Administrative Fine Ceiling & Quantitative Risk Exposure | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** IDR 1.9B negative net value (counting 3% residual chance against full cost). | **ID:** Nilai bersih negatif IDR 1,9M (menghitung peluang sisa 3% saja terhadap biaya penuh).
  - _Rationale EN_: IDR 1.9B subtracts cost from residual loss (1.2 − 3.1) instead of from the IDR 6.0B risk reduction.
  - _Rationale ID_: IDR 1,9M mengurangkan biaya dari risiko sisa (1,2 − 3,1), bukan dari penurunan risiko IDR 6,0M.
- [   ] `opt_1`: **EN:** IDR 36.9B positive net value (assuming 100% penalty certainty before rollout). | **ID:** Nilai bersih positif IDR 36,9M (menganggap denda pasti 100% terjadi sebelum penerapan).
  - _Rationale EN_: IDR 36.9B ignores event probability (18% → 3%) by treating the statutory ceiling as guaranteed loss.
  - _Rationale ID_: IDR 36,9M mengabaikan probabilitas kejadian (18% → 3%) dengan mengasumsikan denda maksimal pasti terjadi.
- [KEY] `opt_2`: **EN:** IDR 2.9B positive net value (IDR 6.0B expected loss cut minus IDR 3.1B cost). | **ID:** Nilai bersih positif IDR 2,9M (hemat ekspektasi denda IDR 6,0M dikurangi biaya IDR 3,1M).
  - _Rationale EN_: Correct: Inherent 0.18×40 = IDR 7.2B; residual 0.03×40 = IDR 1.2B; risk drop IDR 6.0B − IDR 3.1B cost = IDR 2.9B net.
  - _Rationale ID_: Benar: Inheren 0,18×40 = IDR 7,2M; residual 0,03×40 = IDR 1,2M; selisih IDR 6,0M dikurangi biaya IDR 3,1M = IDR 2,9M.
- [   ] `opt_3`: **EN:** IDR 4.1B positive net value (using gross inherent loss IDR 7.2B minus cost). | **ID:** Nilai bersih positif IDR 4,1M (memakai kerugian inheren penuh IDR 7,2M dikurangi biaya).
  - _Rationale EN_: IDR 4.1B forgets to subtract residual expected loss (IDR 1.2B) that remains after tokenization.
  - _Rationale ID_: IDR 4,1M lupa mengurangkan sisa risiko residual (IDR 1,2M) yang tetap ada setelah tokenisasi.

- **Explanation (EN)**: Inherent expected annual loss = 18% × IDR 40.0B = IDR 7.2B. Residual expected annual loss = 3% × IDR 40.0B = IDR 1.2B. Expected reduction = IDR 6.0B. Subtracting IDR 3.1B annual tokenization cost yields +IDR 2.9B net annual value.
- **Explanation (ID)**: Ekspektasi denda inheren = 18% × IDR 40,0M = IDR 7,2M. Ekspektasi residual = 3% × IDR 40,0M = IDR 1,2M. Penghematan ekspektasi IDR 6,0M dikurangi biaya IDR 3,1M menghasilkan nilai bersih +IDR 2,9M/tahun.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0023 — risk_id_analysis | L3 (Analyze / situational_judgment)

- **EN Stem**: Maritime classification society ethics officers evaluate two disclosures: a receptionist’s cousin owns a paint supplier used via open catalog, and a lead hull surveyor’s spouse directs a shipyard seeking urgent pass certificates. Which scores higher risk?
- **ID Stem**: Pejabat etika badan klasifikasi maritim meninjau dua laporan: sepupu resepsionis memiliki pemasok cat katalog terbuka, sementara pasangan surveyor lambung utama memimpin galangan yang meminta sertifikat laik mendesak. Mana yang berskor risiko lebih tinggi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Analysis Criteria — Integrity & Conflict-of-Interest Exposure | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Neither scores elevated risk provided the surveyor finishes inspections inside office hours. | **ID:** Keduanya tidak berisiko tinggi asalkan surveyor merampungkan inspeksi selama jam kantor.
  - _Rationale EN_: Working during normal office hours does not remove bias when inspecting a spouse’s shipyard.
  - _Rationale ID_: Bekerja pada jam kantor tidak menghilangkan bias ketika memeriksa galangan milik pasangan.
- [KEY] `opt_1`: **EN:** The lead surveyor tie, combining direct certification authority with high shipyard upside. | **ID:** Relasi surveyor utama karena menyatukan wewenang sertifikasi langsung dan nilai galangan tinggi.
  - _Rationale EN_: Correct: High discretion over urgent pass/fail certificates plus close spousal benefit creates severe actual and perceived conflict.
  - _Rationale ID_: Benar: Diskresi tinggi atas kelulusan sertifikat ditambah manfaat finansial pasangan menciptakan benturan kepentingan akut.
- [   ] `opt_2`: **EN:** Both disclosures tie identically because any distant relative triggers maximum critical score. | **ID:** Kedua laporan berskor sama persis karena setiap hubungan keluarga otomatis dinilai kritis.
  - _Rationale EN_: Uniform scoring over-allocates monitoring to low-discretion roles and dilutes attention on the shipyard conflict.
  - _Rationale ID_: Skor seragam membuang kapasitas pada peran minim diskresi dan melemahkan fokus pada konflik galangan.
- [   ] `opt_3`: **EN:** The receptionist tie, because paint orders happen more frequently than major hull renewals. | **ID:** Relasi resepsionis karena pembelian cat terjadi lebih sering daripada perpanjangan izin lambung.
  - _Rationale EN_: A receptionist lacks pricing or vendor-selection authority over pre-competed catalog paint orders.
  - _Rationale ID_: Resepsionis tak punya wewenang penetapan harga atau pemilihan vendor dalam katalog terbuka.

- **Explanation (EN)**: Effective integrity risk scoring weights proximity of interest, decision discretion, materiality, and absence of independent oversight to focus recusal and controls where abuse could genuinely occur.
- **Explanation (ID)**: Penilaian risiko benturan kepentingan menimbang kedekatan hubungan, besar diskresi keputusan, materialitas finansial, dan ketiadaan peninjau independen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0024 — risk_id_analysis | L2 (Apply / situational_judgment)

- **EN Stem**: National museum foundation expense logs reveal twelve marketing staff paid via personal cards for an unapproved cloud CRM holding 65,000 donor addresses. What immediate exposure does this shadow IT create?
- **ID Stem**: Catatan biaya yayasan museum nasional mengungkap dua belas staf pemasaran memakai kartu pribadi untuk CRM awan tak resmi berisi 65.000 alamat donatur. Risiko langsung apa yang ditimbulkan TI bayangan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Identify — Asset Management & Shadow SaaS Discovery (ID.AM) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Unmonitored donor records bypass SSO, backup, retention limits, and breach notification scope. | **ID:** Data donatur tak terpantau melewati SSO, cadangan, batas retensi, dan cakupan lapor insiden.
  - _Rationale EN_: Correct: Unsanctioned SaaS escapes security telemetry, contractual DPAs, offboarding revocation, and legal data mapping.
  - _Rationale ID_: Benar: SaaS tak resmi luput dari telemetri keamanan, perjanjian pemrosesan data, pencabutan akses, dan peta data hukum.
- [   ] `opt_1`: **EN:** Personal-card tools reduce legal exposure because corporate IT never signed the invoices. | **ID:** Alat berbayar kartu pribadi menurunkan risiko hukum karena TI kantor tak meneken tagihan.
  - _Rationale EN_: Employer accountability attaches to employee collection of donor records regardless of payment method.
  - _Rationale ID_: Tanggung jawab hukum tetap melekat pada yayasan saat pegawai mengumpulkan data donatur.
- [   ] `opt_2`: **EN:** Donor addresses remain exempt from privacy tracking whenever marketing staff label them leads. | **ID:** Alamat donatur bebas dari pemantauan privasi bila staf pemasaran menamainya prospek.
  - _Rationale EN_: Renaming personal records as marketing leads never strips away statutory privacy protections.
  - _Rationale ID_: Mengganti label menjadi prospek tidak pernah menghapus perlindungan hukum data pribadi.
- [   ] `opt_3`: **EN:** The primary risk is losing loyalty credit-card points tied to individual employee wallets. | **ID:** Risiko utamanya adalah hilangnya poin loyalitas kartu kredit pribadi milik masing-masing staf.
  - _Rationale EN_: Card points are trivial compared to unmonitored donor breach, retention, and non-compliance penalties.
  - _Rationale ID_: Poin kartu kredit tak sebanding dengan ancaman kebocoran data donatur dan denda kepatuhan.

- **Explanation (EN)**: Shadow IT discovery (via expense feeds, SSO logs, CASB) closes blind spots where personal or regulated data leaves approved IAM, retention, DPA, and incident-response boundaries.
- **Explanation (ID)**: Penemuan TI bayangan melalui log biaya dan jaringan menutup titik buta tempat data teregulasi keluar dari batas IAM, retensi, perjanjian vendor, serta respons insiden.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0025 — risk_id_analysis | L3 (Analyze / analytical)

- **EN Stem**: Industrial robotics manufacturer reviewers notice four experienced engineers bypassed peer review for emergency patches last quarter, even after passing annual policy quizzes. What root cause explains the pattern best?
- **ID Stem**: Peninjau produsen robotika industri mendapati empat insinyur senior melewati tinjauan sejawat saat rilis patch darurat kuartal lalu walau lulus kuis kebijakan tahunan. Akar masalah mana yang paling menjelaskan pola ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Identification & Systemic Root-Cause Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Insufficient reminder emails asking senior robotics staff to read the PDF handbook twice. | **ID:** Kurangnya surel pengingat agar insinyur senior membaca ulang buku panduan PDF dua kali.
  - _Rationale EN_: More PDF reminders do not resolve missing automated gates or clunky emergency patch workflows.
  - _Rationale ID_: Menambah surel pengingat tidak memperbaiki ketiadaan kontrol otomatis maupun lambatnya alur darurat.
- [   ] `opt_1`: **EN:** Random bad luck concentrated inside four unrelated engineering teams during the same month. | **ID:** Kebetulan nasib buruk yang menimpa empat tim rekayasa tak berkaitan pada bulan yang sama.
  - _Rationale EN_: Clusters of identical bypasses point to systemic workflow flaws, not independent coincidences.
  - _Rationale ID_: Pola jalan pintas identik mengarah pada cacat alur kerja sistemik, bukan kebetulan acak.
- [   ] `opt_2`: **EN:** Annual compliance quizzes containing too few multiple-choice questions on office etiquette. | **ID:** Kuis kepatuhan tahunan terlalu sedikit memuat pertanyaan pilihan ganda soal etika kantor.
  - _Rationale EN_: Etiquette trivia bears zero link to software merge gates or patch-approval mechanics.
  - _Rationale ID_: Soal etika kantor umum tidak berhubungan dengan gerbang persetujuan kode maupun patch.
- [KEY] `opt_3`: **EN:** Missing repository branch-protection gates and no streamlined emergency break-glass path. | **ID:** Ketiadaan gerbang proteksi cabang repositori serta ketiadaan alur darurat break-glass teratur.
  - _Rationale EN_: Correct: Repeat bypasses across multiple staff reveal structural friction and missing technical enforcement rather than poor memory.
  - _Rationale ID_: Benar: Pelanggaran berulang oleh banyak staf mengungkap celah desain sistem dan ketiadaan penegakan teknis otomatis.

- **Explanation (EN)**: When multiple trained staff repeat the same shortcut, sound root-cause analysis examines technical enforcement, conflicting urgency pressures, and broken exception workflows rather than blaming individuals.
- **Explanation (ID)**: Saat banyak staf terlatih mengulang jalan pintas serupa, analisis akar masalah menelaah ketiadaan gerbang teknis, tekanan urgensi, serta alur darurat yang kaku—bukan menyalahkan individu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0026 — risk_id_analysis | L2 (Apply / conceptual)

- **EN Stem**: Corporate travel booking platform auditors compare two controls stopping duplicate hotel claims: an automated duplicate-hash hard block (under strong ITGCs) and a quarterly manual spreadsheet scan. How should test weighting differ?
- **ID Stem**: Auditor platform pemesanan perjalanan korporat membandingkan dua kontrol pencegah klaim hotel ganda: blokir hash otomatis (dengan ITGC kuat) dan pindai lembar kerja manual tiap kuartal. Bagaimana pembedaan bobot ujinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Automated vs Manual Control Reliability & Assessment Depth | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rank manual visual checks more reliable because humans spot nuances computers cannot hash. | **ID:** Nilai pindai visual manual lebih andal karena manusia lebih peka daripada fungsi hash komputer.
  - _Rationale EN_: For exact duplicate fields across thousands of receipts, manual scans suffer high omission rates.
  - _Rationale ID_: Untuk deteksi duplikasi persis pada ribuan kuitansi, pemindaian manual memiliki tingkat kelalaian tinggi.
- [   ] `opt_1`: **EN:** Skip testing IT general controls whenever software blocks run automatically in production. | **ID:** Lewati pengujian kontrol umum TI asalkan blokir perangkat lunak berjalan otomatis di produksi.
  - _Rationale EN_: Without change-management and access ITGCs, unauthorized edits could silently disable the automated block.
  - _Rationale ID_: Tanpa ITGC akses dan perubahan, modifikasi liar dapat mematikan blokir otomatis secara diam-diam.
- [KEY] `opt_2`: **EN:** Rely on ITGC plus walkthrough testing for the block; sample more heavily for manual scans. | **ID:** Andalkan ITGC dan uji telusur bagi blokir otomatis; pakai sampel lebih besar bagi pindai manual.
  - _Rationale EN_: Correct: Verified automated logic runs deterministically on every claim, while manual scans vary with human fatigue.
  - _Rationale ID_: Benar: Logika otomatis teruji berjalan konsisten di tiap transaksi, sedangkan pindai manual rentan kelelahan manusia.
- [   ] `opt_3`: **EN:** Test the automated block on 250 bookings monthly while waiving checks on quarterly manual scans. | **ID:** Uji blokir otomatis pada 250 pemesanan tiap bulan sambil menghapus uji pindai manual kuartalan.
  - _Rationale EN_: Over-sampling deterministic code wastes effort while leaving fatigue-prone manual checks unverified.
  - _Rationale ID_: Mengambil ratusan sampel dari logika deterministik memboroskan waktu dan membiarkan kontrol manual tak teruji.

- **Explanation (EN)**: Preventive automated controls paired with effective ITGCs deliver higher consistency per transaction, allowing smaller functional tests ("test of one"), whereas manual detective controls require larger ongoing samples.
- **Explanation (ID)**: Kontrol otomatis preventif dengan ITGC kuat memberi konsistensi tinggi per transaksi sehingga cukup uji terbatas, sedangkan kontrol manual detektif menuntut sampel berkala lebih besar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0027 — risk_id_analysis | L4 (Evaluate / analytical)

- **EN Stem**: Retail electricity distributor planners multiply 1–5 ordinal scores, ranking a rare substation blackout (L=1, I=5 → 5) below routine meter-billing typos (L=3, I=2 → 6) and cutting blackout budgets. What analytic flaw caused this?
- **ID Stem**: Perencana distributor listrik ritel mengalikan skor ordinal 1–5 hingga menempatkan padam gardu langka (L=1, I=5 → 5) di bawah salah ketik tagihan meter (L=3, I=2 → 6) lalu memotong anggaran. Cacat analisis apa yang terjadi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Analysis Limitations — Ordinal Scales vs Quantitative Calibration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Meter-billing typos automatically threaten regional grid frequency stability more than outages. | **ID:** Salah ketik tagihan meter secara otomatis lebih mengancam stabilitas jaringan listrik daripada padam.
  - _Rationale EN_: Billing typos cause rework and refunds, not physical blackout losses across hospital and industry feeders.
  - _Rationale ID_: Salah ketik memicu koreksi tagihan, bukan pemadaman fisik bagi rumah sakit dan industri.
- [KEY] `opt_1`: **EN:** Treating ordinal 1–5 labels as linear numbers hides nonlinear catastrophic tail risk. | **ID:** Memperlakukan label ordinal 1–5 sebagai angka linear menutupi risiko ekstrem bernilai besar.
  - _Rationale EN_: Correct: Multiplying ordinal rankings equates vastly different severity scales; tail risks need explicit quantitative impact bands.
  - _Rationale ID_: Benar: Perkalian peringkat ordinal menyamakan skala dampak yang sangat berbeda; risiko ekstrem butuh pita nilai kuantitatif.
- [   ] `opt_2`: **EN:** Using five-point matrices instead of four-point matrices forces meter typos above outages. | **ID:** Pemakaian matriks lima tingkat alih-alih empat tingkat selalu menaruh salah ketik di atas padam.
  - _Rationale EN_: Changing grid size from 5 to 4 keeps the exact same invalid ordinal multiplication defect.
  - _Rationale ID_: Mengubah matriks menjadi empat tingkat tetap mempertahankan cacat perkalian angka ordinal.
- [   ] `opt_3`: **EN:** Substation blackouts qualify as low priority because zero outages happened during last summer. | **ID:** Padam gardu berhak berprioritas rendah karena tak terjadi pemadaman pada musim panas lalu.
  - _Rationale EN_: Recent absence of a rare high-impact event never reduces catastrophic consequence severity.
  - _Rationale ID_: Tidak terjadinya insiden langka tahun lalu tidak menurunkan parahnya dampak bila benar terjadi.

- **Explanation (EN)**: ISO 31000 warns against mechanical arithmetic on ordinal heat maps. Low-frequency, high-impact tail risks should be quantified in explicit monetary/service ranges or escalated via severity floors rather than raw L×I products.
- **Explanation (ID)**: ISO 31000 mengingatkan bahaya aritmatika mekanis pada peta panas ordinal. Risiko langka berdampak ekstrem harus dikuantifikasi dalam rentang nilai nyata atau diberi batas eskalasi dampak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0028 — risk_id_analysis | L4 (Evaluate / analytical)

- **EN Stem**: Municipal transit authority fare-evasion losses stand at $800,000 inherently. Automated gate sensors cut surviving losses by 70%. A secondary conductor inspection independently catches 50% of the remaining slips. What are residual loss and total reduction %?
- **ID Stem**: Kerugian kebocoran tarif otoritas transit kota sebesar $800.000 secara inheren. Sensor gerbang otomatis memangkas 70% kerugian. Pemeriksaan kondektur secara independen menangkap 50% sisa kebocoran. Berapa kerugian residual dan total penurunannya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment Modeling — Multiplicative Layered Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** $120,000 residual loss; 85.0% combined reduction across both sequential layers. | **ID:** Kerugian residual $120.000; penurunan gabungan 85,0% dari kedua lapis berurutan.
  - _Rationale EN_: Correct: $800,000 × 0.30 × 0.50 = $120,000 residual, so ($800,000 − $120,000) ÷ $800,000 = 85.0%.
  - _Rationale ID_: Benar: $800.000 × 0,30 × 0,50 = $120.000 residual, sehingga pengurangan total adalah 85,0%.
- [   ] `opt_1`: **EN:** $0 residual loss; 120.0% combined reduction by summing 70% plus 50% directly. | **ID:** Kerugian residual $0; penurunan gabungan 120,0% hasil penjumlahan 70% dan 50%.
  - _Rationale EN_: Adding independent effectiveness percentages double-counts prevented losses and falsely implies perfection.
  - _Rationale ID_: Menjumlahkan persentase efektivitas secara langsung menghitung ganda dan keliru menganggap kebocoran nol.
- [   ] `opt_2`: **EN:** $320,000 residual loss; 60.0% combined reduction by averaging both control rates. | **ID:** Kerugian residual $320.000; penurunan gabungan 60,0% dari rata-rata kedua kontrol.
  - _Rationale EN_: Averaging (70% + 50%) ÷ 2 understates layered defense, ignoring that inspections act after sensors.
  - _Rationale ID_: Merata-ratakan kedua kontrol mengabaikan sifat berlapis yang saling menyaring sisa kebocoran.
- [   ] `opt_3`: **EN:** $240,000 residual loss; 70.0% reduction because manual checks fail to catch any slips. | **ID:** Kerugian residual $240.000; penurunan 70,0% seolah pemeriksaan manual tak menangkap apa pun.
  - _Rationale EN_: $240,000 reflects sensors alone, omitting the extra 50% caught by independent conductor checks ($120,000 cut).
  - _Rationale ID_: $240.000 hanya menghitung sensor tanpa memasukkan separuh sisa yang tertangkap kondektur ($120.000).

- **Explanation (EN)**: Layered controls operate multiplicatively on surviving exposure: Gate sensors leave 30% ($240,000), and independent conductor checks catch 50% of that remainder, leaving $120,000 residual (85.0% total reduction).
- **Explanation (ID)**: Kontrol berlapis bekerja perkalian atas sisa paparan: sensor menyisakan 30% ($240.000) dan kondektur memotong 50% dari sisa tersebut sehingga kerugian residual $120.000 (turun 85,0%).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0029 — risk_treatment | L2 (Apply / situational_judgment)

- **EN Stem**: Interbank card switch operators inspect ATM withdrawal-limit changes once a year via 25 screenshots, missing an unauthorized midnight bump for nine months. Which redesign improves detection speed and coverage?
- **ID Stem**: Operator switching kartu antarbank memeriksa perubahan batas tarik ATM setahun sekali lewat 25 tangkapan layar hingga melewatkan kenaikan liar tengah malam selama sembilan bulan. Desain ulang mana yang mempercepat deteksi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-37R2` — NIST SP 800-37 Rev. 2: Risk Management Framework for Information Systems and Organizations (Section: Monitor — Continuous Control Monitoring & Telemetry | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increase annual screenshot counts from 25 to 50 every December without altering timing. | **ID:** Naikkan jumlah tangkapan layar tahunan dari 25 menjadi 50 tiap Desember tanpa ubah jadwal.
  - _Rationale EN_: Larger December screenshots still detect unauthorized midnight edits months after cash loss occurs.
  - _Rationale ID_: Penambahan tangkapan layar Desember tetap baru menemukan suntingan liar berbulan-bulan pasca kejadian.
- [   ] `opt_1`: **EN:** Email raw midnight switch logs unparsed to six managers who filter them manually on Fridays. | **ID:** Kirim log switching mentah tanpa olahan ke enam manajer untuk disaring manual tiap Jumat.
  - _Rationale EN_: Raw email floods cause fatigue and miss urgent midnight spikes instead of automated rule alerting.
  - _Rationale ID_: Banjir surel mentah memicu kelelahan baca dan melewatkan lonjakan tengah malam tanpa aturan otomatis.
- [   ] `opt_2`: **EN:** Disable withdrawal-limit change logging during maintenance windows to reduce alert noise. | **ID:** Matikan pencatatan perubahan batas tarik saat jendela pemeliharaan demi mengurangi kebisingan.
  - _Rationale EN_: Turning off logging during maintenance creates prime cover for unauthorized tampering.
  - _Rationale ID_: Mematikan log saat pemeliharaan membuka celah sempurna bagi penyalahgunaan batas tarik.
- [KEY] `opt_3`: **EN:** Stream limit-change events into automated CCM rules flagging unapproved edits with tickets. | **ID:** Alirkan log perubahan batas ke aturan CCM otomatis yang membuka tiket bagi suntingan liar.
  - _Rationale EN_: Correct: CCM inspects 100% of events near real time, slashes detection lag, and logs structured exception closure.
  - _Rationale ID_: Benar: CCM memantau 100% kejadian mendekati waktu nyata, memangkas jeda deteksi, dan mencatat tindak lanjut tiket.

- **Explanation (EN)**: Continuous Control Monitoring (CCM) replaces delayed manual samples with 100%-population automated tests, exception ticketing, and measurable response SLAs.
- **Explanation (ID)**: Continuous Control Monitoring (CCM) menggantikan sampel manual terlambat dengan uji otomatis atas seluruh transaksi, peniketan pengecualian, serta SLA respons terukur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0030 — risk_treatment | L3 (Analyze / analytical)

- **EN Stem**: Sugar refining conglomerate IT audits find 240 of 1,200 ERP users hold conflicting vendor-creation and invoice-release roles (20.0%). After role redesign, 186 conflicts are removed; 54 remote-mill users retain dual access with daily independent review. What is the relative conflict reduction % and new rate?
- **ID Stem**: Audit TI konglomerat gula menemukan 240 dari 1.200 pengguna ERP memegang peran ganda buat-vendor dan cairkan-faktur (20,0%). Usai desain ulang, 186 konflik dihapus; 54 staf pabrik terpencil memakai tinjauan independen harian. Berapa persen penurunan konflik relatif dan rasio barunya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Separation of Duties & Compensating Controls (AC-5) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 22.5% relative reduction in conflicts; residual conflict rate drops to 15.5% of users. | **ID:** Penurunan konflik relatif 22,5%; rasio konflik tersisa turun menjadi 15,5% pengguna.
  - _Rationale EN_: 22.5% (54 ÷ 240) measures remaining conflicts, and 15.5% misstates the remediated share.
  - _Rationale ID_: 22,5% (54 ÷ 240) adalah porsi konflik tersisa, bukan pengurangan yang telah tercapai.
- [   ] `opt_1`: **EN:** 84.5% relative reduction in conflicts; residual conflict rate drops to 0.0% of users. | **ID:** Penurunan konflik relatif 84,5%; rasio konflik tersisa turun menjadi 0,0% pengguna.
  - _Rationale EN_: Compensating daily reviews mitigate risk yet do not eliminate the 54 accounts still holding dual privileges.
  - _Rationale ID_: Tinjauan harian menekan dampak tetapi tidak menghilangkan 54 akun yang masih memegang hak ganda.
- [KEY] `opt_2`: **EN:** 77.5% relative reduction in conflicts; residual conflict rate drops to 4.5% of users. | **ID:** Penurunan konflik relatif 77,5%; rasio konflik tersisa turun menjadi 4,5% pengguna.
  - _Rationale EN_: Correct: 186 ÷ 240 = 77.5% relative cut; 54 ÷ 1,200 = 4.5% residual rate covered by daily independent reviews.
  - _Rationale ID_: Benar: 186 ÷ 240 = 77,5% penurunan relatif; sisa 54 ÷ 1.200 = 4,5% yang dijaga tinjauan independen harian.
- [   ] `opt_3`: **EN:** 15.5% relative reduction in conflicts; residual conflict rate drops to 4.5% of users. | **ID:** Penurunan konflik relatif 15,5%; rasio konflik tersisa turun menjadi 4,5% pengguna.
  - _Rationale EN_: 15.5 is the percentage-point change (20.0% − 4.5%), not the relative reduction against the 240 baseline conflicts.
  - _Rationale ID_: 15,5 adalah selisih poin persen (20,0% − 4,5%), bukan penurunan relatif terhadap basis 240 konflik.

- **Explanation (EN)**: Relative SoD conflict reduction = 186 ÷ 240 = 77.5%. New conflict rate = 54 ÷ 1,200 = 4.5% (a 15.5 percentage-point drop from 20.0%). For remote mills lacking extra headcount, independent detective review acts as a compensating control—never erasing the underlying exception count.
- **Explanation (ID)**: Penurunan relatif konflik SoD = 186 ÷ 240 = 77,5%. Rasio baru = 54 ÷ 1.200 = 4,5% (turun 15,5 poin persen dari 20,0%). Tinjauan harian berfungsi sebagai kontrol kompensasi tanpa menghapus catatan 54 pengecualian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0031 — risk_treatment | L2 (Apply / situational_judgment)

- **EN Stem**: Orthopedic implant maker developers push unapproved hotfixes directly to production sterilization-tracking code whenever plant managers call urgently. Which change-gate model preserves speed and auditability?
- **ID Stem**: Pengembang produsen implan ortopedi mendorong perbaikan cepat langsung ke kode pelacakan sterilisasi produksi setiap kali manajer pabrik menelepon mendesak. Model gerbang perubahan mana yang menjaga kecepatan sekaligus auditabilitas?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Configuration Change Control & Emergency Procedures (CM-3) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete urgent hotfix commit logs after deployment so dashboards display clean routine changes. | **ID:** Hapus log komit perbaikan darurat pascarilis agar dasbor tampak bersih berisi perubahan rutin.
  - _Rationale EN_: Erasing emergency logs undermines patient-safety recalls and violates regulatory record integrity.
  - _Rationale ID_: Menghapus log darurat merusak pelacakan penarikan produk medis serta melanggar integritas arsip.
- [KEY] `opt_1`: **EN:** Require CI tests and peer approval normally, plus logged break-glass with 24h retro-review. | **ID:** Wajibkan uji CI dan tinjauan sejawat normal, plus alur darurat tercatat dan tinjauan 24 jam.
  - _Rationale EN_: Correct: Risk-tiered gates keep routine releases controlled while giving urgent incidents a traceable emergency path.
  - _Rationale ID_: Benar: Gerbang berjenjang menjaga rilis rutin tetap terkendali dan memberi jalur darurat yang tetap terlacak.
- [   ] `opt_2`: **EN:** Freeze every hotfix behind a quarterly executive board meeting regardless of plant halts. | **ID:** Bekukan seluruh perbaikan darurat menunggu rapat dewan kuartalan walau pabrik berhenti.
  - _Rationale EN_: Rigid quarterly waits incentivize secret bypasses during critical medical-supply disruptions.
  - _Rationale ID_: Penantian kuartalan yang kaku justru memicu jalan pintas diam-diam saat produksi alat medis terhenti.
- [   ] `opt_3`: **EN:** Grant all plant managers permanent admin keys to edit sterilization code directly live. | **ID:** Beri semua manajer pabrik kunci admin permanen untuk menyunting kode sterilisasi langsung.
  - _Rationale EN_: Direct production edits break segregation of duties, regression safety, and device traceability.
  - _Rationale ID_: Suntingan langsung di produksi merusak pemisahan tugas, uji regresi, dan keterlacakan mutu.

- **Explanation (EN)**: NIST SP 800-53 Configuration Management (CM) requires documented change authorization, automated testing, rollback readiness, and auditable emergency change procedures with post-change review.
- **Explanation (ID)**: NIST SP 800-53 Manajemen Konfigurasi (CM) menuntut otorisasi perubahan tercatat, uji otomatis, rencana kembali, serta alur darurat dengan tinjauan ulang pascarilis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0032 — risk_treatment | L3 (Analyze / situational_judgment)

- **EN Stem**: Public broadcasting network auditors observe managers approve 180 cryptic entitlement codes (e.g., "APP_BCAST_RW7") in 85 seconds with zero revocations, leaving four departed contractors active. What redesign stops rubber-stamping?
- **ID Stem**: Auditor jaringan penyiaran publik mendapati manajer menyetujui 180 kode hak akses rumit ("APP_BCAST_RW7") dalam 85 detik tanpa satu pun pencabutan hingga empat kontraktor keluar masih aktif. Perbaikan mana yang menghentikan persetujuan asal?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Account Management & Periodic Privilege Review (AC-2) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Translate codes to plain actions, flag unused/exited IDs, and auto-revoke unanswered items. | **ID:** Terjemahkan kode ke fungsi jelas, tandai akun nonaktif, dan cabut otomatis jika tak dijawab.
  - _Rationale EN_: Correct: Meaningful descriptions, HR-synced flags, and deny-by-default timeouts drive genuine risk-based entitlement decisions.
  - _Rationale ID_: Benar: Deskripsi jelas, penanda SDM, dan pencabutan otomatis saat tenggat lewat mendorong tinjauan akses nyata.
- [   ] `opt_1`: **EN:** Send identical cryptic spreadsheets monthly so managers gain practice reading raw code strings. | **ID:** Kirim lembar kerja kode rumit yang sama tiap bulan agar manajer terbiasa membaca singkatan.
  - _Rationale EN_: Higher frequency with unreadable strings intensifies fatigue and guarantees faster rubber-stamping.
  - _Rationale ID_: Mengirim kode membingungkan lebih sering memperparah kelelahan dan mempercepat persetujuan asal.
- [   ] `opt_2`: **EN:** Pre-tick every Approve checkbox to spare broadcast editors extra clicks during live news cycles. | **ID:** Centang otomatis seluruh kotak Setuju demi menghemat klik editor berita saat siaran berlangsung.
  - _Rationale EN_: Pre-ticked approvals eliminate cognitive review and formalize stale contractor access.
  - _Rationale ID_: Centang bawaan menghapus evaluasi sadar dan mengesahkan hak akses kontraktor kedaluwarsa.
- [   ] `opt_3`: **EN:** Shift recertification away from line managers to HR receptionists unfamiliar with studio systems. | **ID:** Pindahkan tinjauan akses dari manajer unit ke resepsionis SDM yang tak mengenal sistem studio.
  - _Rationale EN_: Reviewers who lack operational context cannot judge whether an ID still needs broadcast privileges.
  - _Rationale ID_: Peninjau tanpa pemahaman fungsi studio tidak dapat menilai kelayakan hak akses sistem siaran.

- **Explanation (EN)**: Quality access recertification depends on clear business-language entitlements, automated HR termination triggers, last-used indicators, risk-tiered focus, and automatic revocation for missed review deadlines.
- **Explanation (ID)**: Sertifikasi ulang akses yang efektif bergantung pada deskripsi hak dalam bahasa bisnis, pemicu pemutusan kontrak SDM, indikator pemakaian terakhir, serta pencabutan otomatis bila melewati tenggat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0033 — risk_treatment | L2 (Apply / conceptual)

- **EN Stem**: Container shipping line investigators need customs-manifest audit logs that stand up in administrative court after a suspected cargo-value edit. Which control combination best guarantees tamper-evident chain of custody?
- **ID Stem**: Investigator pelayaran peti kemas membutuhkan log audit manifes pabean yang kuat di pengadilan administrasi usai dugaan ubahan nilai muatan. Kombinasi kontrol mana yang paling menjamin integritas bukti?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Protection of Audit Information & Chain of Custody (AU-9) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Editable CSV copies stored inside a shared team folder accessible to manifest clerks. | **ID:** Salinan CSV yang dapat disunting di folder bersama yang bisa dibuka staf entri manifes.
  - _Rationale EN_: Mutable folders accessible to suspected operators invite accidental or deliberate tampering.
  - _Rationale ID_: Folder terbuka yang bisa diedit operator merusak kredibilitas bukti di hadapan pemeriksa.
- [   ] `opt_1`: **EN:** Unsynced local server clocks adjusted manually each quarter after voyage schedules shift. | **ID:** Jam server lokal tak sinkron yang disetel manual tiap kuartal saat jadwal pelayaran berubah.
  - _Rationale EN_: Drifting clocks destroy chronological reconstruction across billing and customs gateways.
  - _Rationale ID_: Jam server yang meleset merusak rekonstruksi urutan kejadian antar-sistem pelabuhan.
- [   ] `opt_2`: **EN:** Screenshots pasted into slide decks without original log headers or extraction hashes. | **ID:** Tangkapan layar ditempel di salindia tanpa header log asli maupun nilai hash ekstraksi.
  - _Rationale EN_: Cropped slides omit verifiable metadata and can be edited effortlessly without detection.
  - _Rationale ID_: Gambar potongan tanpa metadata asli mudah dimanipulasi dan lemah secara hukum.
- [KEY] `opt_3`: **EN:** Write-once storage, cryptographic hashes, NTP-synced timestamps, and signed handoff logs. | **ID:** Penyimpanan sekali-tulis, hash kriptografis, cap waktu sinkron NTP, dan log serah terima.
  - _Rationale EN_: Correct: WORM storage, hashing, accurate clock sync, and custody tracking expose any subsequent modification.
  - _Rationale ID_: Benar: Media WORM, hash, sinkronisasi jam, dan catatan serah terima membuktikan keutuhan sejak pencatatan.

- **Explanation (EN)**: NIST AU-9 and AU-10 principles protect audit records through immutable WORM storage, cryptographic hashing/integrity monitoring, synchronized timestamps, segregated access, and complete chain-of-custody records.
- **Explanation (ID)**: Prinsip NIST AU-9 dan AU-10 menjaga bukti audit lewat penyimpanan tak dapat diubah (WORM), hash integritas, sinkronisasi waktu, pemisahan akses, dan rantai penguasaan dokumen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0034 — risk_treatment | L2 (Apply / situational_judgment)

- **EN Stem**: Higher-education accreditation board auditors check a finding about unprotected exam-score exports. The IT lead attaches a draft email telling staff "be careful" and marks the ticket Closed. What action is appropriate?
- **ID Stem**: Auditor badan akreditasi pendidikan tinggi memeriksa temuan ekspor nilai ujian tanpa proteksi. Pimpinan TI melampirkan draf surel pengingat agar staf berhati-hati lalu menutup tiket. Tindakan mana yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-37R2` — NIST SP 800-37 Rev. 2: Risk Management Framework for Information Systems and Organizations (Section: Monitor — Corrective Action Closure & Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Downgrade the finding severity silently because the IT lead sent the email on company letterhead. | **ID:** Turunkan tingkat keparahan diam-diam karena surel tersebut memakai kop resmi lembaga.
  - _Rationale EN_: Stationery formatting never reduces real risk of unauthorized academic-score tampering.
  - _Rationale ID_: Format kop resmi tidak pernah mengurangi risiko manipulasi nilai ujian yang masih terbuka.
- [   ] `opt_1`: **EN:** Delete the original export-log screenshot so future external reviewers skip revisiting it. | **ID:** Hapus tangkapan layar temuan awal agar peninjau eksternal berikutnya tak mengungkit isu itu.
  - _Rationale EN_: Removing audit history obscures unresolved defects and undermines accreditation credibility.
  - _Rationale ID_: Menghapus jejak audit menutupi cacat terbuka dan meruntuhkan kredibilitas lembaga akreditasi.
- [KEY] `opt_2`: **EN:** Reopen the item until access controls ship, operate, and pass independent re-testing. | **ID:** Buka ulang temuan hingga kontrol akses aktif, berjalan, dan lulus pengujian ulang independen.
  - _Rationale EN_: Correct: A reminder memo fails to remediate missing technical safeguards; independent validation must precede closure.
  - _Rationale ID_: Benar: Surel imbauan belum memperbaiki celah teknis; penutupan wajib menunggu bukti uji ulang independen.
- [   ] `opt_3`: **EN:** Accept closure immediately so quarterly board metrics show fewer aging audit findings. | **ID:** Terima penutupan segera agar laporan kuartalan dewan tampak bersih dari temuan terbuka.
  - _Rationale EN_: Cosmetic closure conceals unresolved grade-integrity exposure and misleads board oversight.
  - _Rationale ID_: Penutupan semu menyembunyikan kerentanan integritas nilai dan menyesatkan pengawasan dewan.

- **Explanation (EN)**: Effective CAPA lifecycles demand root-cause elimination, tangible implementation proof, sufficient operating duration, and independent verification before moving status to Closed.
- **Explanation (ID)**: Siklus CAPA menuntut penghapusan akar masalah, bukti implementasi nyata, masa operasi memadai, dan verifikasi independen sebelum status berubah menjadi selesai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0035 — risk_treatment | L3 (Analyze / situational_judgment)

- **EN Stem**: Life reinsurance carrier negotiators finalize a contract with a claims-analytics cloud vendor that refuses all audits and sub-processor disclosures. Which contractual package protects supervisory assurance obligations?
- **ID Stem**: Negosiator perusahaan reasuransi jiwa merampungkan kontrak dengan vendor analitik klaim awan yang menolak seluruh audit dan daftar sub-prosesor. Paket klausul mana yang melindungi kewajiban asuransi pengawas?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Contractual Risk & Audit Clauses (GV.SC) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Allowing the vendor to move policyholder files to unvetted offshore clouds without notice. | **ID:** Mengizinkan vendor memindah berkas pemegang polis ke awan luar negeri tanpa pemberitahuan.
  - _Rationale EN_: Unannounced transfers violate cross-border data rules and erase regulatory jurisdiction clarity.
  - _Rationale ID_: Pemindahan tanpa izin melanggar aturan lintas batas dan mengaburkan yurisdiksi pengawasan.
- [KEY] `opt_1`: **EN:** Annual SOC/ISO reports, for-cause audit rights, breach SLAs, and sub-processor flow-downs. | **ID:** Laporan SOC/ISO tahunan, hak audit insiden, SLA pelaporan, dan kewajiban sub-prosesor.
  - _Rationale EN_: Correct: Tiered assurance balances vendor efficiency with enforceable inspection rights and downstream visibility.
  - _Rationale ID_: Benar: Asuransi berjenjang memadukan efisiensi dengan hak pemeriksaan nyata hingga ke rantai sub-prosesor.
- [   ] `opt_2`: **EN:** Verbal promises during renewal dinners to answer emails whenever auditors call politely. | **ID:** Janji lisan saat jamuan perpanjangan untuk membalas surel apabila auditor menelepon sopan.
  - _Rationale EN_: Informal promises carry zero enforceability when an actual breach or regulator subpoena hits.
  - _Rationale ID_: Janji lisan tidak memiliki kekuatan hukum ketika insiden atau pemeriksaan regulator benar terjadi.
- [   ] `opt_3`: **EN:** Unilateral vendor waiver deleting reinsurance privacy indemnity caps to speed signatures. | **ID:** Pembebasan sepihak vendor yang menghapus tanggung jawab ganti rugi privasi agar cepat teken.
  - _Rationale EN_: Eliminating accountability shifts third-party breach losses entirely onto the reinsurer.
  - _Rationale ID_: Menghapus tanggung jawab memindahkan seluruh kerugian kebocoran vendor ke pihak reasuransi.

- **Explanation (EN)**: Right-to-audit clauses secure independent attestations (e.g., SOC 2/ISO), direct examination rights for regulators or for-cause incidents, prompt breach SLAs, and flow-down obligations across sub-processors.
- **Explanation (ID)**: Klausul hak audit menjamin akses laporan independen, hak pemeriksaan langsung oleh regulator maupun saat insiden, SLA notifikasi, serta kewajiban berjenjang ke sub-prosesor.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0036 — risk_treatment | L2 (Apply / situational_judgment)

- **EN Stem**: Semiconductor assembly plant buyers sign COI forms every January, yet one engineer’s brother joined a chemical-gas bidder in May—two weeks before RFP scoring. Which safeguard closes that gap?
- **ID Stem**: Staf pembelian pabrik perakitan semikonduktor meneken formulir benturan kepentingan tiap Januari, namun adik seorang insinyur bergabung ke peserta tender gas kimia pada Mei—dua minggu sebelum penilaian. Kontrol mana yang menutup celah?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Ethical Safeguards — COI Disclosures & Recusal Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Mandate event-triggered updates plus immediate recusal from scoring and vendor negotiations. | **ID:** Wajibkan pembaruan pemicu kejadian serta pengunduran diri langsung dari penilaian dan negosiasi.
  - _Rationale EN_: Correct: Prompt mid-year updates paired with formal recusal protect RFP fairness before vendor awards finalize.
  - _Rationale ID_: Benar: Pelaporan segera saat kondisi berubah disertai pengunduran diri menjaga objektivitas sebelum pemenang ditetapkan.
- [   ] `opt_1`: **EN:** Wait until next January’s routine disclosure batch since annual forms already cover the year. | **ID:** Tunggu hingga jadwal pelaporan Januari mendatang karena formulir tahunan dianggap cukup.
  - _Rationale EN_: Waiting eight months leaves the chemical-gas bid award tainted after contracts are signed.
  - _Rationale ID_: Menunggu delapan bulan membiarkan penetapan tender gas kimia tercemar setelah kontrak diteken.
- [   ] `opt_2`: **EN:** Ban every engineer from disclosing family moves to protect informal workplace friendships. | **ID:** Melarang insinyur melaporkan perubahan kerja keluarga demi menjaga keharmonisan pergaulan.
  - _Rationale EN_: Discouraging disclosures breeds covert conflicts and severe procurement-integrity violations.
  - _Rationale ID_: Melarang pelaporan memicu konflik tersembunyi dan pelanggaran berat integritas pengadaan.
- [   ] `opt_3`: **EN:** Keep the engineer scoring the bid while promising to ignore his brother’s pricing sheet. | **ID:** Biarkan insinyur tetap menilai tender dengan janji lisan mengabaikan penawaran sang adik.
  - _Rationale EN_: Self-assessed impartiality cannot eliminate real or perceived bid-evaluation bias.
  - _Rationale ID_: Janji netralitas pribadi tidak menghapus bias nyata maupun persepsi publik terhadap tender.

- **Explanation (EN)**: Effective conflict-of-interest controls combine annual attestations, event-driven mid-year updates, documented recusal from affected decisions, and independent panel verification.
- **Explanation (ID)**: Pengendalian benturan kepentingan memadukan deklarasi tahunan, pembaruan segera saat terjadi perubahan, pengunduran diri resmi dari keputusan terkait, dan verifikasi panel independen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0037 — risk_treatment | L2 (Apply / conceptual)

- **EN Stem**: Municipal waste utility cloud teams repeatedly misconfigure public sensor-data buckets despite signing a 40-page encryption PDF. Which technical approach stops configuration drift automatically before deployment?
- **ID Stem**: Tim awan layanan pengelolaan sampah kota berulang kali salah mengonfigurasi bucket data sensor menjadi publik meski telah meneken PDF enkripsi 40 halaman. Pendekatan teknis mana yang mencegah penyimpangan otomatis sebelum rilis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Configuration Baseline Automation & Policy-as-Code (CM-2 / CM-6) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Expand the PDF encryption guide from 40 pages to 85 pages adding bold red warning banners. | **ID:** Perpanjang panduan PDF enkripsi dari 40 menjadi 85 halaman dengan spanduk peringatan merah.
  - _Rationale EN_: Longer manuals lower reading compliance and do not block manual deployment mistakes.
  - _Rationale ID_: Manual yang makin tebal menurunkan tingkat baca dan gagal mencegah salah konfigurasi teknis.
- [   ] `opt_1`: **EN:** Disable object encryption temporarily whenever municipal interns test new waste dashboards. | **ID:** Matikan enkripsi objek sementara tiap kali peserta magang kota menguji dasbor sampah baru.
  - _Rationale EN_: Weakening safeguards for convenience normalizes insecure settings across shared cloud accounts.
  - _Rationale ID_: Melonggarkan pengamanan demi kemudahan membiasakan konfigurasi rentan di lingkungan awan.
- [   ] `opt_2`: **EN:** Email developers once per quarter listing public buckets left exposed during prior months. | **ID:** Kirim surel tiap kuartal yang mencantumkan bucket publik terbuka selama bulan-bulan lalu.
  - _Rationale EN_: Quarterly post-hoc emails leave sensitive municipal feeds exposed for weeks before cleanup.
  - _Rationale ID_: Surel kuartalan membiarkan data layanan kota terbuka berminggu-minggu sebelum diperbaiki.
- [KEY] `opt_3`: **EN:** Encode encryption and block-public rules as CI/CD policy-as-code checks that halt bad builds. | **ID:** Terapkan aturan enkripsi dan blokir publik sebagai policy-as-code CI/CD yang menahan rilis.
  - _Rationale EN_: Correct: Automated declarative guardrails block non-compliant infrastructure before merge and emit auditable pass/fail logs.
  - _Rationale ID_: Benar: Guardrail deklaratif otomatis menolak infrastruktur tak patuh sebelum rilis dan menghasilkan bukti lulus/gagal.

- **Explanation (EN)**: Policy-as-code translates written standards (encryption, region pinning, private access) into automated CI/CD and runtime admission rules that prevent drift proactively.
- **Explanation (ID)**: Policy-as-code menerjemahkan standar tertulis menjadi aturan otomatis dalam pipeline CI/CD dan cloud yang memblokir penyimpangan secara proaktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0038 — risk_treatment | L2 (Apply / situational_judgment)

- **EN Stem**: Online ticket marketplace analysts stop using the integrity hotline after a prior reporter lost shift hours one week following a bot-fraud tip. Which safeguard restores genuine reporter protection?
- **ID Stem**: Analis pasar tiket daring berhenti memakai saluran aduan integritas setelah pelapor sebelumnya dikurangi jam kerjanya seminggu usai melapor kecurangan bot. Pengaman mana yang memulihkan perlindungan pelapor?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Ethical Culture — Speak-Up & Anti-Retaliation Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask the accused shift supervisor to verify personally whether retaliation took place last week. | **ID:** Minta pengawas shift yang diadukan memeriksa sendiri apakah terjadi pembalasan minggu lalu.
  - _Rationale EN_: Self-investigation by the accused party lacks credibility and protects retaliatory conduct.
  - _Rationale ID_: Investigasi oleh pihak terlapor tidak kredibel dan justru melindungi tindakan pembalasan.
- [   ] `opt_1`: **EN:** Close the hotline permanently to avoid handling awkward workplace friction complaints. | **ID:** Tutup saluran aduan secara permanen agar tidak mengurus keluhan gesekan internal kantor.
  - _Rationale EN_: Eliminating intake silences fraud warnings and increases undetected regulatory and financial loss.
  - _Rationale ID_: Menutup saluran pengaduan membungkam peringatan dini penipuan dan memperbesar kerugian.
- [KEY] `opt_2`: **EN:** Confidential intake, retaliation monitoring of HR shifts, and enforceable penalties for abusers. | **ID:** Saluran rahasia, pemantauan SDM atas perubahan shift, dan sanksi tegas bagi pelaku balas dendam.
  - _Rationale EN_: Correct: Confidentiality plus proactive post-report monitoring and real consequences deter subtle or overt retaliation.
  - _Rationale ID_: Benar: Kerahasiaan disertai pemantauan pasca-aduan dan sanksi nyata mencegah pembalasan terselubung maupun terbuka.
- [   ] `opt_3`: **EN:** Publish full reporter names on company chat to prove hotline inquiries are genuinely transparent. | **ID:** Umumkan nama lengkap pelapor di obrolan kantor demi membuktikan transparansi penanganan aduan.
  - _Rationale EN_: Exposing reporter identities invites harassment and shuts down future fraud disclosures.
  - _Rationale ID_: Membuka identitas pelapor mengundang intimidasi dan menghentikan laporan kecurangan berikutnya.

- **Explanation (EN)**: Anti-retaliation safeguards combine anonymous/confidential reporting, strict access restriction, independent monitoring of post-report adverse job actions, and disciplinary accountability.
- **Explanation (ID)**: Perlindungan anti-retaliasi memadukan pelaporan rahasia/anonim, pembatasan akses ketat, pemantauan independen terhadap mutasi merugikan, serta sanksi tegas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0039 — risk_treatment | L2 (Apply / situational_judgment)

- **EN Stem**: Cooperative health insurer marketing teams pull raw claims tables containing national ID numbers (NIK) and medical diagnoses just to build regional SMS wellness reminders. Which privacy control satisfies UU No. 27/2022?
- **ID Stem**: Tim pemasaran koperasi asuransi kesehatan menarik tabel klaim mentah berisi NIK dan kode diagnosis medis semata untuk mengirim pengingat kesehatan SMS per wilayah. Kontrol privasi mana yang memenuhi UU No. 27/2022?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Data Minimization, Purpose Limitation & Retention Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Bundle marketing consent silently inside compulsory emergency hospital-admission waivers. | **ID:** Selipkan persetujuan pemasaran secara diam-diam di formulir wajib masuk gawat darurat rumah sakit.
  - _Rationale EN_: Bundled coercive consent violates freely given, specific consent rules under UU PDP.
  - _Rationale ID_: Persetujuan paksaan yang digabung melanggar asas spesifik dan sukarela pada UU PDP.
- [KEY] `opt_1`: **EN:** Export strictly opt-in contact and city tier via pseudonymous IDs, stripping NIK and diagnoses. | **ID:** Ekspor hanya kontak berizin dan kode kota dengan ID samaran tanpa NIK serta diagnosis medis.
  - _Rationale EN_: Correct: Purpose limitation and minimization block sensitive health and ID data from entering wellness marketing tables.
  - _Rationale ID_: Benar: Pembatasan tujuan dan minimisasi mencegah data medis sensitif dan NIK masuk ke tabel pemasaran.
- [   ] `opt_2`: **EN:** Keep full diagnoses inside marketing exports but change column headers to generic labels. | **ID:** Pertahankan seluruh diagnosis di ekspor pemasaran cukup dengan mengganti nama judul kolom.
  - _Rationale EN_: Relabeling columns leaves raw medical records exposed inside unauthorized marketing environments.
  - _Rationale ID_: Mengganti nama kolom tetap meninggalkan data diagnosis mentah terbuka di ruang pemasaran.
- [   ] `opt_3`: **EN:** Retain complete historical claim exports permanently so interns can practice ad-hoc charts. | **ID:** Simpan permanen seluruh ekspor klaim historis agar peserta magang bebas melatih pembuatan grafik.
  - _Rationale EN_: Unbounded storage for intern practice violates both retention limits and health-data confidentiality.
  - _Rationale ID_: Penyimpanan tanpa batas bagi latihan magang melanggar batas retensi dan kerahasiaan data medis.

- **Explanation (EN)**: UU No. 27/2022 embeds data minimization, purpose limitation, and retention control: marketing extracts must drop specific health data and NIK fields, using strictly necessary opt-in attributes.
- **Explanation (ID)**: UU No. 27/2022 mewajibkan minimisasi data, pembatasan tujuan, dan retensi terukur: ekspor pemasaran wajib membuang NIK dan diagnosis medis serta memakai atribut seperlunya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0040 — risk_treatment | L4 (Evaluate / analytical)

- **EN Stem**: Mining exploration firm compliance teams execute 4 separate frameworks requiring 60 tests each (240 tests/year at 6 hours/test). Unifying controls cuts total annual tests to 96 (6 hours each), plus 96 hours/year for crosswalk upkeep. What are gross test reduction % and net hour reduction %?
- **ID Stem**: Tim kepatuhan perusahaan eksplorasi tambang menjalankan 4 kerangka terpisah masing-masing 60 uji (240 uji/tahun, 6 jam/uji). Penyatuan kontrol memangkas uji menjadi 96 (6 jam/uji) ditambah 96 jam/tahun perawatan peta silang. Berapa persen pengurangan uji kotor dan jam bersih?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern & Improve — Control Rationalization & Testing Efficiency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 60.0% fewer tests; 53.3% net annual hour reduction (768 net hours saved of 1,440). | **ID:** Uji berkurang 60,0%; pengurangan jam tahunan bersih 53,3% (768 dari 1.440 jam dihemat).
  - _Rationale EN_: Correct: (240−96)÷240 = 60.0%; net hours = 576+96 = 672 vs 1,440 baseline, saving 768 hrs (53.3%).
  - _Rationale ID_: Benar: (240−96)÷240 = 60,0%; jam bersih 576+96 = 672 dari 1.440 jam, hemat 768 jam (53,3%).
- [   ] `opt_1`: **EN:** 60.0% fewer tests; 60.0% net annual hour reduction by omitting crosswalk upkeep hours. | **ID:** Uji berkurang 60,0%; pengurangan jam bersih 60,0% karena mengabaikan jam perawatan peta.
  - _Rationale EN_: Omitting 96 upkeep hours overstates savings by 6.7 pp (864 gross vs 768 true net hours saved).
  - _Rationale ID_: Mengabaikan 96 jam perawatan melebih-lebihkan penghematan sebesar 6,7 poin persen.
- [   ] `opt_2`: **EN:** 40.0% fewer tests; 46.7% net annual hour reduction using remaining ratio as savings. | **ID:** Uji berkurang 40,0%; pengurangan jam bersih 46,7% karena memakai rasio sisa sebagai hemat.
  - _Rationale EN_: 40.0% and 46.7% measure remaining workload shares (96÷240 and 672÷1,440), not reductions.
  - _Rationale ID_: 40,0% dan 46,7% mengukur beban kerja tersisa, bukan penghematan yang berhasil diraih.
- [   ] `opt_3`: **EN:** 53.3% fewer tests; 36.0% net annual hour reduction assuming 10 hours per unified test. | **ID:** Uji berkurang 53,3%; pengurangan jam bersih 36,0% dengan asumsi 10 jam per uji terpadu.
  - _Rationale EN_: Test effort remains 6 hours each per the scenario; changing it to 10 distorts net hour savings.
  - _Rationale ID_: Durasi tetap 6 jam per uji sesuai soal; menggantinya menjadi 10 mengacaukan hasil penghematan.

- **Explanation (EN)**: Baseline = 240 × 6 = 1,440 hours. Unified tests = 96 × 6 = 576 hours, plus 96 crosswalk upkeep hours = 672 total hours. Gross test cut = 144 / 240 = 60.0%; net hour cut = (1,440 − 672) / 1,440 = 768 / 1,440 = 53.3%.
- **Explanation (ID)**: Basis awal = 240 × 6 = 1.440 jam. Uji terpadu = 96 × 6 = 576 jam ditambah 96 jam rawat peta silang = 672 jam. Pengurangan uji kotor = 60,0%; penghematan jam bersih = 768 / 1.440 = 53,3%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0041 — resilience | L3 (Analyze / analytical)

- **EN Stem**: State fertilizer producer board packs display a single 94% green compliance score, hiding six failed controls protecting explosive ammonium-nitrate depots. What dashboard redesign prevents executive blind spots?
- **ID Stem**: Laporan dewan produsen pupuk BUMN menampilkan satu skor kepatuhan hijau 94% yang menyembunyikan enam kontrol gagal di gudang amonium nitrat mudah meledak. Desain ulang dasbor mana yang mencegah titik buta dewan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Oversight Reporting & Exception Visibility | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Raise the green threshold from 90% to 92% while preserving one composite percentage dial. | **ID:** Naikkan batas warna hijau dari 90% ke 92% sambil mempertahankan satu angka persentase tunggal.
  - _Rationale EN_: A 94% average still looks green and hides identical six explosive-storage failures.
  - _Rationale ID_: Rata-rata 94% tetap tampak hijau dan menyembunyikan enam kegagalan gudang bahan berbahaya.
- [   ] `opt_1`: **EN:** Add 100 easy cafeteria-signage checks so depot failures represent a smaller numerator share. | **ID:** Tambahkan 100 cek papan kantin mudah agar kegagalan gudang mengecil porsinya secara angka.
  - _Rationale EN_: Padding denominators with trivial items manipulates optics and worsens catastrophic blind spots.
  - _Rationale ID_: Menambah penyebut dengan cek sepele memanipulasi tampilan dan memperparah titik buta risiko.
- [   ] `opt_2`: **EN:** Move failed depot rows into an optional 90-page zip attachment excluded from board slides. | **ID:** Pindahkan baris gudang gagal ke lampiran zip 90 halaman yang dikecualikan dari salindia dewan.
  - _Rationale EN_: Burying critical exceptions in unpresented zips prevents timely executive funding and intervention.
  - _Rationale ID_: Mengubur pengecualian kritis di lampiran tersembunyi menghambat intervensi dan pendanaan dewan.
- [KEY] `opt_3`: **EN:** Break out critical-depot exceptions, aging overdue counts, and owner actions beside summaries. | **ID:** Tampilkan pengecualian gudang kritis, umur keterlambatan, dan aksi pemilik di samping ringkasan.
  - _Rationale EN_: Correct: Risk-tiered disaggregation stops low-impact green controls from camouflaging severe safety failures.
  - _Rationale ID_: Benar: Pemilahan berjenjang risiko mencegah kontrol ringan berstatus hijau menutupi kegagalan keselamatan fatal.

- **Explanation (EN)**: Effective GRC dashboards avoid vanity averages by surfacing tier-1 exceptions, control-aging backlogs, trend lines, and explicit decision asks alongside summary posture.
- **Explanation (ID)**: Dasbor GRC yang baik menghindari rata-rata semu dengan menonjolkan pengecualian berisiko tinggi, usia keterlambatan temuan, tren, serta permintaan keputusan direksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0042 — resilience | L3 (Analyze / analytical)

- **EN Stem**: Satellite ground-station operator teams enter Q3 with 40 open POA&M findings and log 10 new findings during Q3 (50 total). They close 32 within SLA, close 6 past SLA, and leave 12 open over 90 days. What are overall closure %, SLA adherence of closed items, and >90d open share?
- **ID Stem**: Operator stasiun bumi satelit memulai K3 dengan 40 temuan POA&M terbuka dan menambah 10 temuan baru (total 50). Tim menutup 32 tepat SLA, 6 lewat SLA, dan menyisakan 12 terbuka lebih dari 90 hari. Berapa persen penutupan total, kepatuhan SLA item tertutup, dan sisa >90 hari?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-37R2` — NIST SP 800-37 Rev. 2: Risk Management Framework for Information Systems and Organizations (Section: Monitor — Authorization Conditions & POA&M Tracking | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 64.0% overall closed; 95.0% of closed met SLA; 12.0% remain open over 90 days. | **ID:** 64,0% tertutup total; 95,0% item tertutup tepat SLA; 12,0% masih terbuka >90 hari.
  - _Rationale EN_: 64.0% omits 6 late closures from closed totals, and 12% confuses raw count (12) with 12÷50 (24.0%).
  - _Rationale ID_: 64,0% mengabaikan 6 penutupan terlambat, dan 12% menyamakan jumlah absolut dengan persentase.
- [   ] `opt_1`: **EN:** 95.0% overall closed; 84.2% of closed met SLA; 15.8% remain open over 90 days. | **ID:** 95,0% tertutup total; 84,2% item tertutup tepat SLA; 15,8% masih terbuka >90 hari.
  - _Rationale EN_: 95.0% miscalculates closure, and 15.8% (6÷38) represents late closures rather than open items >90 days.
  - _Rationale ID_: 95,0% keliru hitung penutupan, dan 15,8% (6÷38) adalah penutupan terlambat bukan sisa >90 hari.
- [KEY] `opt_2`: **EN:** 76.0% overall closed; 84.2% of closed met SLA; 24.0% remain open over 90 days. | **ID:** 76,0% tertutup total; 84,2% item tertutup tepat SLA; 24,0% masih terbuka >90 hari.
  - _Rationale EN_: Correct: (32+6)÷50 = 76.0%; 32÷38 = 84.2%; 12÷50 = 24.0% aged backlog.
  - _Rationale ID_: Benar: (32+6)÷50 = 76,0%; 32÷38 = 84,2%; sisa menua 12÷50 = 24,0%.
- [   ] `opt_3`: **EN:** 80.0% overall closed; 64.0% of closed met SLA; 30.0% remain open over 90 days. | **ID:** 80,0% tertutup total; 64,0% item tertutup tepat SLA; 30,0% masih terbuka >90 hari.
  - _Rationale EN_: Dividing by 40 omits the 10 new Q3 findings, and 64.0% (32÷50) uses total population instead of 38 closed items.
  - _Rationale ID_: Membagi dengan 40 melupakan 10 temuan baru K3, sedangkan 64,0% membagi 32 dengan 50 bukan 38 tertutup.

- **Explanation (EN)**: Total Q3 population = 40 + 10 = 50 POA&M items. Total closed = 32 + 6 = 38 → 76.0% overall closure. Among those 38 closed items, 32 met SLA → 84.2%. Open items aged >90 days = 12 / 50 = 24.0%.
- **Explanation (ID)**: Populasi K3 = 40 + 10 = 50 temuan POA&M. Total tertutup = 32 + 6 = 38 (76,0%). Dari 38 item tertutup, 32 tepat SLA (84,2%). Item terbuka >90 hari = 12 / 50 = 24,0%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0043 — resilience | L2 (Apply / situational_judgment)

- **EN Stem**: Commercial bakery chain branches receive two weeks’ notice of a combined food-safety and loyalty-app privacy inspection. Past visits produced conflicting batch records from anxious managers. Which preparation protocol ensures calm accuracy?
- **ID Stem**: Cabang jaringan toko roti komersial menerima pemberitahuan dua minggu sebelum inspeksi gabungan keamanan pangan dan privasi aplikasi loyalitas. Kunjungan sebelumnya memicu rekaman batch yang bertentangan. Protokol mana yang menjamin akurasi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-37R2` — NIST SP 800-37 Rev. 2: Risk Management Framework for Information Systems and Organizations (Section: Monitor — Ongoing Assessment & Examination Evidence Packages | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace older failed oven-calibration sheets with freshly typed clean copies prior to arrival. | **ID:** Ganti lembar kalibrasi oven lama yang gagal dengan ketikan ulang bersih sebelum pemeriksa tiba.
  - _Rationale EN_: Fabricating compliance history is illegal falsification far worse than reporting remediation progress.
  - _Rationale ID_: Memalsukan riwayat kepatuhan adalah pelanggaran berat jauh lebih fatal ketimbang melapor perbaikan.
- [KEY] `opt_1`: **EN:** Pre-index verified evidence, assign one liaison desk, and log every inspector request centrally. | **ID:** Indeks bukti terverifikasi lebih dulu, tunjuk satu koordinator, dan catat tiap permintaan terpusat.
  - _Rationale EN_: Correct: Single-point coordination plus pre-verified packs ensures consistent, truthful, and timely inspection responses.
  - _Rationale ID_: Benar: Satu meja koordinasi dan paket bukti terverifikasi memastikan respons konsisten, akurat, dan tepat waktu.
- [   ] `opt_2`: **EN:** Let individual shift bakers hand raw sticky notes directly to inspectors without document checks. | **ID:** Biarkan masing-masing pembuat roti menyerahkan catatan tempel langsung tanpa pemeriksaan berkas.
  - _Rationale EN_: Uncoordinated handouts risk sending obsolete drafts or contradictory lot numbers to regulators.
  - _Rationale ID_: Penyerahan tanpa koordinasi berisiko menyodorkan draf usang atau nomor lot yang saling bertentangan.
- [   ] `opt_3`: **EN:** Delay submitting requested temperature logs until inspectors threaten formal suspension orders. | **ID:** Tunda penyerahan log suhu yang diminta hingga inspektur mengancam surat pembekuan operasi.
  - _Rationale EN_: Obstruction or stalling erodes goodwill and accelerates punitive enforcement actions.
  - _Rationale ID_: Penundaan sengaja merusak itikad baik dan mempercepat sanksi administratif dari pengawas.

- **Explanation (EN)**: Examination readiness pairs continuously organized evidence indexes, designated point-of-contact coordination, pre-submission factual QA, and a centralized request log.
- **Explanation (ID)**: Kesiapan pemeriksaan menggabungkan indeks bukti teratur, koordinator tunggal, verifikasi akurasi sebelum serah terima, dan log permintaan terpusat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0044 — resilience | L3 (Analyze / situational_judgment)

- **EN Stem**: Pediatric telehealth network hotline leads open Monday’s queue with two tips: a missing allergy warning in prescription software and an empty coffee jar in the breakroom. Which triage step governs assignment?
- **ID Stem**: Pimpinan saluran aduan jaringan telemedis anak membuka antrean Senin berisi dua laporan: peringatan alergi hilang di perangkat resep dan toples kopi kosong di ruang istirahat. Langkah triase mana yang mengatur penugasan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Monitoring — Whistleblowing Triage & Severity Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Prioritize the allergy defect immediately, screen investigator conflicts, and preserve app logs. | **ID:** Prioritaskan cacat alergi segera, saring konflik investigator, dan amankan log aplikasi.
  - _Rationale EN_: Correct: Risk-tiered triage moves imminent patient-safety tips to urgent handling with conflict-free preservation.
  - _Rationale ID_: Benar: Triase berjenjang mendahulukan risiko keselamatan pasien dengan investigator bebas konflik dan bukti aman.
- [   ] `opt_1`: **EN:** Process both tips strictly first-in, first-out regardless of patient harm or dosing risk. | **ID:** Proses kedua aduan murni berdasarkan urutan masuk tanpa memandang bahaya dosis pasien.
  - _Rationale EN_: Strict FIFO delays urgent child-safety mitigation behind trivial breakroom inconveniences.
  - _Rationale ID_: Urutan FIFO kaku menunda perbaikan keselamatan anak di belakang keluhan ruang istirahat.
- [   ] `opt_2`: **EN:** Assign the software lead who wrote the prescription screen to investigate whether it is defective. | **ID:** Tugaskan pemimpin perangkat lunak pembuat layar resep untuk menyelidiki cacat buatannya sendiri.
  - _Rationale EN_: Self-review creates obvious defensive bias; independent clinical/QA leads must review.
  - _Rationale ID_: Penyelidikan oleh pembuat fitur memicu bias defensif; peninjau independen harus dilibatkan.
- [   ] `opt_3`: **EN:** Wait for ten identical parent complaints before confirming whether allergy prompts fail live. | **ID:** Tunggu sepuluh keluhan orang tua serupa sebelum memeriksa apakah pengingat alergi gagal aktif.
  - _Rationale EN_: Waiting for repeated incidents puts pediatric patients at preventable medication harm.
  - _Rationale ID_: Menunggu insiden berulang membahayakan pasien anak terhadap risiko obat yang bisa dicegah.

- **Explanation (EN)**: Effective intake triage ranks allegations by safety, legal, and financial severity, conducts conflict screening before assigning investigators, secures volatile logs, and enforces response SLAs.
- **Explanation (ID)**: Triase aduan efektif memeringkat laporan menurut bahaya keselamatan, hukum, dan finansial, menyaring konflik investigator, mengamankan bukti, serta menegakkan SLA.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0045 — resilience | L2 (Apply / situational_judgment)

- **EN Stem**: On Friday, January 1, 2027 at 14:00 WIB, customs brokerage house staff confirm an unauthorized export of 9,500 importers’ passport numbers. Which notification statement is accurate under UU No. 27/2022 and PP No. 33/2026?
- **ID Stem**: Pada Jumat, 1 Januari 2027 pukul 14.00 WIB, staf rumah pialang kepabeanan memastikan ekspor liar 9.500 nomor paspor importir. Pernyataan kewajiban notifikasi mana yang tepat menurut UU No. 27/2022 dan PP No. 33/2026?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Breach Notification 3×24 Hours & PP 33/2026 Effective Date | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wait three business days until Wednesday 14:00 WIB because PP 33/2026 is already active today. | **ID:** Tunggu tiga hari kerja hingga Rabu 14.00 WIB karena PP 33/2026 sudah berlaku aktif hari ini.
  - _Rationale EN_: Article 46 counts 3×24 calendar hours (not business days), and PP No. 33/2026 enters into force Jan 16, 2027.
  - _Rationale ID_: Pasal 46 menghitung 3×24 jam kalender (bukan hari kerja), dan PP No. 33/2026 baru berlaku 16 Januari 2027.
- [   ] `opt_1`: **EN:** Hold all notices until full forensic attribution finishes next month under board discretion. | **ID:** Tahan seluruh pemberitahuan hingga atribusi forensik tuntas bulan depan atas kebijakan direksi.
  - _Rationale EN_: Waiting weeks breaches the statutory 3×24-hour obligation; phased updates are used when facts remain incomplete.
  - _Rationale ID_: Menunggu berminggu-minggu melanggar batas 3×24 jam; laporan awal wajib dikirim lalu diperbarui bertahap.
- [   ] `opt_2`: **EN:** Notify internal IT Slack channels while omitting affected importers because passports are public. | **ID:** Kabari kanal Slack TI internal tanpa memberi tahu importir karena nomor paspor dianggap publik.
  - _Rationale EN_: Passport numbers are protected personal data, and Slack notices do not satisfy formal written notification.
  - _Rationale ID_: Nomor paspor termasuk data pribadi terlindungi, dan pesan Slack bukan notifikasi tertulis resmi.
- [KEY] `opt_3`: **EN:** Notify subjects and authority within 3×24h (Mon 14:00 WIB); PP 33/2026 starts Jan 16, 2027. | **ID:** Lapor subjek dan lembaga maksimal 3×24 jam (Sen 14.00 WIB); PP 33/2026 berlaku 16 Jan 2027.
  - _Rationale EN_: Correct: UU PDP Article 46 mandates 3×24 calendar hours regardless of weekend; PP No. 33/2026 is not yet in force on Jan 1, 2027.
  - _Rationale ID_: Benar: Pasal 46 UU PDP menetapkan 3×24 jam kalender termasuk akhir pekan; PP No. 33/2026 belum berlaku pada 1 Jan 2027.

- **Explanation (EN)**: UU No. 27/2022 Article 46 requires written breach notification within 3×24 calendar hours (so Fri Jan 1, 14:00 WIB → Mon Jan 4, 14:00 WIB) to affected data subjects and the authority. Note that PP No. 33/2026 (promulgated Jul 16, 2026) enters into force January 16, 2027—so it is NOT yet in force on Jan 1, 2027.
- **Explanation (ID)**: Pasal 46 UU No. 27/2022 mewajibkan notifikasi tertulis maksimal 3×24 jam kalender (Jumat 1 Jan 14.00 WIB → Senin 4 Jan 14.00 WIB) kepada subjek data dan lembaga. PP No. 33/2026 baru berlaku efektif 16 Januari 2027, belum berlaku pada 1 Januari 2027.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0046 — resilience | L2 (Apply / conceptual)

- **EN Stem**: Timber certification body monitors track two metrics: (1) percentage of logs sourced from newly flooded concession zones, and (2) percentage of mandatory quarterly mill-audit checklists completed on time. Which classification is exact?
- **ID Stem**: Badan sertifikasi kayu memantau dua metrik: (1) persentase kayu dari area konsesi baru terdampak banjir, dan (2) persentase daftar periksa audit pabrik kuartalan yang selesai tepat waktu. Klasifikasi mana yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Monitoring — KRI vs KCI Selection & Thresholds | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both count as financial KPIs because timber sales fluctuate with seasonal rainfall shifts. | **ID:** Keduanya merupakan KPI keuangan karena penjualan kayu berubah mengikuti curah hujan musim.
  - _Rationale EN_: Neither metric directly measures revenue, margin, or cash flow; they monitor risk and control performance.
  - _Rationale ID_: Tak satu pun metrik mengukur pendapatan atau margin langsung; keduanya memantau risiko dan kontrol.
- [   ] `opt_1`: **EN:** Both count as static baseline inputs updated every five years after policy renewals. | **ID:** Keduanya termasuk masukan dasar statis yang diperbarui lima tahunan usai revisi kebijakan.
  - _Rationale EN_: KRIs and KCIs function as dynamic ongoing monitors with drift thresholds, not five-year static constants.
  - _Rationale ID_: KRI dan KCI merupakan indikator dinamis berkelanjutan dengan ambang peringatan, bukan angka statis.
- [KEY] `opt_2`: **EN:** (1) is a KRI signaling rising exposure; (2) is a KCI tracking control execution health. | **ID:** (1) adalah KRI sinyal kenaikan paparan; (2) adalah KCI penanda kesehatan eksekusi kontrol.
  - _Rationale EN_: Correct: Flooded-zone share warns of external risk conditions (KRI), while checklist timeliness measures control operation (KCI).
  - _Rationale ID_: Benar: Porsi area banjir mencerminkan perubahan risiko luar (KRI), sedangkan ketepatan audit mengukur kontrol (KCI).
- [   ] `opt_3`: **EN:** (1) is a KCI measuring inspector effort; (2) is a KRI tracking forest weather patterns. | **ID:** (1) adalah KCI pengukur kinerja inspektur; (2) adalah KRI pemantau pola cuaca hutan.
  - _Rationale EN_: This reverses both metrics: flooding is external exposure, and checklist completion is internal control health.
  - _Rationale ID_: Pilihan ini membalik keduanya: banjir adalah paparan luar, dan kelengkapan audit adalah kontrol internal.

- **Explanation (EN)**: KRIs track external or business risk-driver shifts ahead of losses, while KCIs verify ongoing operating effectiveness of internal controls so drift triggers early response.
- **Explanation (ID)**: KRI memantau pergeseran pemicu risiko sebelum kerugian terjadi, sedangkan KCI memastikan kontrol internal tetap berjalan efektif agar penyimpangan cepat tertangani.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0047 — resilience | L4 (Evaluate / analytical)

- **EN Stem**: Municipal housing agency audit teams hold 16 budget weeks next year. One candidate is a brand-new tenant subsidy portal with prior pilot defects; another is a stable parking-pass sheet audited clean four years straight. How should plan hours allocate?
- **ID Stem**: Tim audit dinas perumahan kota memiliki kapasitas 16 minggu tahun depan. Kandidat pertama adalah portal subsidi penyewa baru bercacat uji coba; kedua adalah tabel izin parkir stabil yang bersih empat tahun berturut-turut. Bagaimana alokasi jam terbaik?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk-Based Assurance Planning & Resource Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Skip auditing the subsidy portal until year three once developers finish optional cosmetic tweaks. | **ID:** Tunda audit portal subsidi hingga tahun ketiga setelah pengembang menuntaskan revisi tampilan.
  - _Rationale EN_: Deferring assurance for years allows improper subsidy payouts to compound unchecked.
  - _Rationale ID_: Menunda audit bertahun-tahun membiarkan penyaluran subsidi keliru menumpuk tanpa kendali.
- [KEY] `opt_1`: **EN:** Weight most weeks toward the subsidy portal and emerging mandates; defer low-risk parking. | **ID:** Fokuskan sebagian besar minggu pada portal subsidi dan aturan baru; tunda izin parkir rendah.
  - _Rationale EN_: Correct: Risk-weighted allocation follows high residual risk, system change velocity, and prior defects rather than flat rotation.
  - _Rationale ID_: Benar: Alokasi berbasis risiko mengikuti tingkat paparan tinggi, perubahan sistem, dan riwayat cacat, bukan giliran rata.
- [   ] `opt_2`: **EN:** Split 8 weeks equally to each unit so every department feels treated identically on schedules. | **ID:** Bagi rata masing-masing 8 minggu agar semua divisi merasa diperlakukan serupa pada jadwal.
  - _Rationale EN_: Equal splits starve high-risk subsidy disbursements while wasting scarce weeks on low-risk parking.
  - _Rationale ID_: Pembagian rata mengorbankan pemeriksaan subsidi berisiko tinggi dan memboroskan jam di area ringan.
- [   ] `opt_3`: **EN:** Audit parking first strictly because its spreadsheet carries the earliest alphabetical name. | **ID:** Audit parkir terlebih dahulu karena nama berkas lembar kerjanya paling awal secara abjad.
  - _Rationale EN_: Alphabetical scheduling ignores fraud exposure, pilot defects, and tenant equity impacts.
  - _Rationale ID_: Penjadwalan abjad mengabaikan potensi kecurangan, cacat uji coba, dan dampak penyewa.

- **Explanation (EN)**: Integrated risk-based audit planning allocates scarce resources dynamically based on residual exposure, recent process/tech changes, prior deficiencies, and upcoming regulatory deadlines.
- **Explanation (ID)**: Perencanaan audit terpadu berbasis risiko mengalokasikan jam secara dinamis menurut risiko residual, perubahan sistem terbaru, temuan lampau, dan tenggat regulasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0048 — resilience | L4 (Evaluate / situational_judgment)

- **EN Stem**: Sports betting regulator officers demand annual CEO sign-off that age-verification checks operated effectively. Two mobile states still carry open verification defects scheduled for Q2 fixes. Which attestation package maintains legal integrity?
- **ID Stem**: Pejabat regulator taruhan olahraga mewajibkan tanda tangan tahunan CEO bahwa verifikasi usia berjalan efektif. Dua provinsi seluler masih memiliki cacat terbuka yang dijadwalkan beres K2. Paket atestasi mana yang menjaga integritas hukum?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-37R2` — NIST SP 800-37 Rev. 2: Risk Management Framework for Information Systems and Organizations (Section: Authorize — Executive Risk Acceptance & Attestation Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Gather unit sub-certifications, attach qualified exceptions with target dates, and verify fixes. | **ID:** Kumpulkan sub-sertifikasi unit, lampirkan pengecualian bertenggat, dan verifikasi perbaikannya.
  - _Rationale EN_: Correct: Honest qualified attestations supported by bottom-up sign-offs and dated plans protect officers from false statements.
  - _Rationale ID_: Benar: Atestasi jujur bersyarat didukung konfirmasi unit dan jadwal perbaikan melindungi direksi dari klaim palsu.
- [   ] `opt_1`: **EN:** Sign an unqualified clean attestation since the open defects affect two states out of twenty. | **ID:** Teken atestasi bersih tanpa catatan karena cacat terbuka hanya di dua dari dua puluh provinsi.
  - _Rationale EN_: Blanket clean claims conceal known material age-verification gaps and expose officers to personal liability.
  - _Rationale ID_: Klaim bersih tanpa pengecualian menyembunyikan celah nyata dan memicu tanggung jawab hukum pribadi.
- [   ] `opt_2`: **EN:** Delete both defective states from the annual submission cover letter without footnote notice. | **ID:** Hapus kedua provinsi bermasalah dari surat pengantar tahunan tanpa catatan kaki penjelasan.
  - _Rationale EN_: Omission of active jurisdictions misrepresents compliance scope to statutory licensing authorities.
  - _Rationale ID_: Menghilangkan yurisdiksi aktif menyesatkan regulator mengenai cakupan kepatuhan sebenarnya.
- [   ] `opt_3`: **EN:** Direct junior marketers to sign the CEO attestation form electronically to insulate executives. | **ID:** Minta staf pemasaran junior meneken formulir atestasi CEO secara digital demi melindungi direksi.
  - _Rationale EN_: Unauthorized signatures violate accountability and fail statutory officer-certification requirements.
  - _Rationale ID_: Tanda tangan tanpa wewenang melanggar akuntabilitas dan tidak sah secara ketentuan perizinan.

- **Explanation (EN)**: Sound attestation governance chains unit sub-certifications, independent spot-testing, and transparent exception disclosures so executives never sign unqualified false representations.
- **Explanation (ID)**: Tata kelola atestasi yang sah merangkai sub-sertifikasi unit, uji petik independen, serta pengungkapan pengecualian transparan agar direksi tidak meneken klaim palsu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0049 — resilience | L2 (Apply / situational_judgment)

- **EN Stem**: Toll-road concessionaire plaza supervisors spend two hours nightly initialing 42 overlapping paper logs—leaving little time to inspect real barrier faults and prompting rushed checkmarks. Which remedy reduces fatigue safely?
- **ID Stem**: Pengawas gerbang konsesi jalan tol menghabiskan dua jam tiap malam memaraf 42 formulir kertas tumpang tindih hingga kurang waktu memeriksa palang rusak dan terburu-buru mencentang. Langkah mana yang menekan kelelahan secara aman?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Improve — Streamlining Controls & Sustainable Assurance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add five disciplinary sign-off boxes per form to punish supervisors who skip evening initials. | **ID:** Tambah lima kotak tanda tangan sanksi tiap formulir guna menghukum pengawas yang lupa memaraf.
  - _Rationale EN_: Extra signature boxes worsen administrative burden and intensify rubber-stamp behavior.
  - _Rationale ID_: Menambah kotak tanda tangan justru memperberat beban administrasi dan mendorong centang asal.
- [   ] `opt_1`: **EN:** Eliminate barrier-safety inspections entirely to free plaza supervisors for routine coffee breaks. | **ID:** Hapus seluruh pemeriksaan keselamatan palang agar pengawas gerbang bebas beristirahat panjang.
  - _Rationale EN_: Dropping vital physical-safety checks trades fatigue for unmonitored motorist hazard exposure.
  - _Rationale ID_: Menghapus inspeksi palang mengorbankan keselamatan pengguna jalan demi penghematan waktu.
- [   ] `opt_2`: **EN:** Photocopy completed logs from Monday and submit them unchanged across remaining weekdays. | **ID:** Fotokopi lembar Senin yang sudah terisi lalu serahkan sama persis untuk sisa hari kerja.
  - _Rationale EN_: Reusing old logs fabricates assurance records and misses live overnight equipment failures.
  - _Rationale ID_: Memakai ulang lembar lama memalsukan bukti dan melewatkan kerusakan alat malam hari.
- [KEY] `opt_3`: **EN:** Retire duplicate fields, automate sensor logs, and focus manual checks on high-risk barrier items. | **ID:** Hapus kolom duplikat, otomasi log sensor, dan fokuskan cek manual pada palang berisiko tinggi.
  - _Rationale EN_: Correct: Streamlining redundant tasks and pulling system logs restores attentive inspection of critical safety controls.
  - _Rationale ID_: Benar: Memangkas formulir ganda dan memakai log otomatis memulihkan ketelitian pengawasan kontrol vital.

- **Explanation (EN)**: Sustainable GRC cuts control fatigue by mapping redundancies, retiring low-value duplicates, automating system evidence, and concentrating human judgment on high-impact checks.
- **Explanation (ID)**: GRC berkelanjutan menekan kelelahan kontrol dengan memetakan duplikasi, menghapus cek bernilai rendah, mengotomasi bukti sistem, dan memfokuskan manusia pada risiko utama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GRC-0050 — resilience | L3 (Analyze / situational_judgment)

- **EN Stem**: Private aviation charter engineers deployed a fixed duty-hour alert yesterday to close a recurring fatigue-limit finding. Before declaring the finding sustainably resolved, what validation step must occur?
- **ID Stem**: Insinyur charter penerbangan pribadi memasang perbaikan peringatan jam tugas kemarin guna menutup temuan batas kelelahan kru berulang. Sebelum menyatakan temuan tuntas berkelanjutan, validasi mana yang wajib dijalankan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Security & Privacy Assessment — Post-Remediation Re-Testing (CA-2 / CA-5) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Archive the fatigue finding permanently using last year’s baseline logs recorded before repair. | **ID:** Arsipkan temuan kelelahan permanen memakai log awal tahun lalu yang direkam sebelum perbaikan.
  - _Rationale EN_: Pre-fix logs demonstrate the old defect and provide zero proof that the new alert works.
  - _Rationale ID_: Log sebelum perbaikan justru merekam cacat lama tanpa membuktikan fungsi peringatan baru.
- [   ] `opt_1`: **EN:** Switch off the alert after 48 quiet hours assuming duty-hour mistakes cannot reoccur. | **ID:** Matikan peringatan setelah 48 jam tenang dengan asumsi salah jadwal kru tak mungkin terulang.
  - _Rationale EN_: Forty-eight hours is far too short, and disabling the safeguard restores full fatigue exposure.
  - _Rationale ID_: Dua hari terlalu singkat, dan mematikan kontrol mengembalikan risiko kelelahan kru sepenuhnya.
- [KEY] `opt_2`: **EN:** Wait an adequate operating cycle, then independently test fresh crew logs for sustained success. | **ID:** Tunggu siklus operasi memadai, lalu uji independen log kru baru guna pastikan konsistensi.
  - _Rationale EN_: Correct: Independent testing over post-fix production runs proves both design adequacy and sustained execution.
  - _Rationale ID_: Benar: Pengujian independen atas transaksi nyata pascaperbaikan membuktikan desain dan konsistensi operasi.
- [   ] `opt_3`: **EN:** Accept the single staging-test screenshot from the developer who fixed the alert code yesterday. | **ID:** Terima satu tangkapan layar uji staging dari pengembang yang memperbaiki kode kemarin.
  - _Rationale EN_: Developer staging checks verify design intent only and lack independent production operating duration.
  - _Rationale ID_: Uji staging oleh pembuat kode hanya menunjukkan desain awal, belum operasi nyata independen.

- **Explanation (EN)**: Post-remediation validation distinguishes implementation from sustained effectiveness: auditors wait an appropriate operating window (covering realistic cycles) and independently sample fresh evidence.
- **Explanation (ID)**: Validasi pasca-remediasi membedakan pemasangan dari efektivitas berkelanjutan lewat masa operasi memadai serta pengujian sampel independen atas bukti baru.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

