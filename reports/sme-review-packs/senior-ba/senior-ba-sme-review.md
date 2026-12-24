# SME Offline Review Sheet — SENIOR-BA (v1.1.0)

- **Generated**: `2026-12-23T23:56:30.480Z`
- **Package Version**: `v1.1.0`
- **Package SHA-256**: `82483bf1033bdb4f0d52f0c8901caa122bbb59885cb8c6048cfad72cae4176c0`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## SBA-0001 — BA Planning & Monitoring | L3 (Analyze / situational_judgment)

- **EN Stem**: A senior business analyst is leading requirements for a brand-new digital SME lending app whose user onboarding rules will evolve rapidly through biweekly customer experiments. Which business analysis approach is most appropriate?
- **ID Stem**: Seorang analis bisnis senior memimpin kebutuhan aplikasi pinjaman UKM digital baru yang aturan onboarding penggunanya akan berevolusi cepat lewat eksperimen pelanggan dua mingguan. Pendekatan analisis bisnis mana yang paling tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 3 — Plan Business Analysis Approach | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A predictive BA approach locking a comprehensive signed Business Requirements Document (BRD) prior to usability experiments. | **ID:** Pendekatan BA prediktif yang mengunci dokumen BRD menyeluruh bertanda tangan sebelum eksperimen kegunaan dijalankan.
  - _Rationale EN_: Upfront requirement lock causes rework when biweekly user experiments alter onboarding flows.
  - _Rationale ID_: Mengunci kebutuhan menyeluruh di awal memicu pengerjaan ulang saat eksperimen dua mingguan mengubah alur.
- [   ] `opt_1`: **EN:** A hybrid phase-gate baseline that signs off all onboarding validation rules upfront and limits changes to post-launch change requests. | **ID:** Baseline phase-gate hibrida yang menyepakati seluruh aturan validasi onboarding di awal dan membatasi perubahan lewat change request pasca-rilis.
  - _Rationale EN_: Routing evolving discovery rules through formal post-launch change requests slows biweekly experiment learning.
  - _Rationale ID_: Menyalurkan perubahan aturan penemuan produk lewat change request formal memperlambat pembelajaran eksperimen.
- [   ] `opt_2`: **EN:** Outsourcing backlog prioritization to engineering standups based on technical complexity rather than customer discovery outcomes. | **ID:** Menyerahkan prioritas backlog ke rapat teknis pengembang berdasarkan kompleksitas sistem alih-alih hasil eksperimen pelanggan.
  - _Rationale EN_: Replacing structured BA elicitation with engineering complexity sorting disconnects delivery from customer onboarding value.
  - _Rationale ID_: Mengganti elisitasi BA dengan urutan kompleksitas teknis memutus keterkaitan fitur dengan nilai pengguna.
- [KEY] `opt_3`: **EN:** An adaptive BA approach using progressive elaboration and continuous stakeholder feedback. | **ID:** Pendekatan BA adaptif dengan elaborasi progresif dan umpan balik pemangku kepentingan berkelanjutan.
  - _Rationale EN_: Correct: Adaptive BA matches high market/UX discovery uncertainty.
  - _Rationale ID_: Benar: Pendekatan BA adaptif sesuai untuk ketidakpastian penemuan produk yang tinggi.

- **Explanation (EN)**: Per BABOK v3 (Plan Business Analysis Approach), adaptive approaches define requirements just-in-time through iterative discovery when change frequency and uncertainty are high.
- **Explanation (ID)**: Menurut BABOK v3, pendekatan BA adaptif merinci kebutuhan secara bertahap ketika ketidakpastian dan laju perubahan tinggi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0002 — BA Planning & Monitoring | L2 (Apply / situational_judgment)

- **EN Stem**: While planning stakeholder engagement for a cross-border remittance platform, you identify the Head of AML Compliance as having high decision authority to block launch and high daily interest in transaction rules. How should the BA engage this stakeholder?
- **ID Stem**: Saat merencanakan pelibatan pemangku kepentingan untuk platform remitansi lintas negara, Anda mengidentifikasi Kepala Kepatuhan AML memiliki kewenangan tinggi memblokir rilis serta minat tinggi pada aturan transaksi. Bagaimana BA sebaiknya melibatkan pihak ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 3 — Plan Stakeholder Engagement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Manage closely via co-creation workshops and early rule checks. | **ID:** Kelola erat lewat lokakarya bersama dan pemeriksaan aturan dini.
  - _Rationale EN_: Correct: High-influence, high-interest stakeholders require active close engagement.
  - _Rationale ID_: Benar: Pemangku kepentingan berkuasa tinggi dan berminat tinggi wajib dilibatkan secara intensif.
- [   ] `opt_1`: **EN:** Monitor passively with quarterly mass-broadcast newsletter updates only. | **ID:** Pantau secara pasif hanya dengan buletin siaran massal tiap kuartal.
  - _Rationale EN_: Minimal monitoring risks late regulatory rejection.
  - _Rationale ID_: Pemantauan minimal berisiko menimbulkan penolakan kepatuhan di akhir.
- [   ] `opt_2`: **EN:** Exclude AML Compliance until UAT sign-off so engineering moves faster. | **ID:** Mengecualikan Kepatuhan AML hingga UAT agar rekayasa bergerak lebih cepat.
  - _Rationale EN_: Late compliance involvement guarantees expensive rework.
  - _Rationale ID_: Melibatkan kepatuhan terlalu lambat memicu pengerjaan ulang mahal.
- [   ] `opt_3`: **EN:** Assign the AML lead merely as "Informed" in the RACI matrix for screening rules. | **ID:** Menempatkan pimpinan AML hanya sebagai "Informed" di matriks RACI untuk aturan penyaringan.
  - _Rationale EN_: High decision authority requires Consulted/Accountable/Approver involvement, not passive Informed.
  - _Rationale ID_: Otoritas penentu wajib terlibat sebagai Consulted/Accountable, bukan sekadar Informed.

- **Explanation (EN)**: Stakeholder mapping (Power/Interest grid) guides engagement intensity: high-power/high-interest stakeholders must be actively collaborated with throughout requirements definition.
- **Explanation (ID)**: Pemetaan pemangku kepentingan mengarahkan intensitas pelibatan; pihak berkuasa dan berminat tinggi harus dilibatkan erat sejak perumusan kebutuhan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0003 — BA Planning & Monitoring | L1 (Understand / conceptual)

- **EN Stem**: A global ERP program maintains 2,400 requirements across 14 releases. Which metadata attribute set inside the requirements repository best supports prioritization, auditability, and volatility management?
- **ID Stem**: Sebuah program ERP global mengelola 2.400 kebutuhan di 14 rilis. Set atribut metadata mana di repositori kebutuhan yang paling mendukung prioritas, auditabilitas, dan pengelolaan volatilitas?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 3 — Plan Business Analysis Information Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Single unstructured free-text field without unique IDs or statuses. | **ID:** Satu kolom teks bebas tak terstruktur tanpa ID unik maupun status.
  - _Rationale EN_: Lack of unique IDs and statuses breaks traceability and version control.
  - _Rationale ID_: Ketiadaan ID unik dan status merusak ketertelusuran dan pengendalian versi.
- [KEY] `opt_1`: **EN:** ID, Owner, Priority, Stability, and Status. | **ID:** ID, Pemilik, Prioritas, Stabilitas, dan Status.
  - _Rationale EN_: Correct: BABOK recommends capturing structured requirement attributes to manage traceability, priority, and change volatility.
  - _Rationale ID_: Benar: BABOK merekomendasikan atribut terstruktur untuk mengelola ketertelusuran, prioritas, dan stabilitas.
- [   ] `opt_2`: **EN:** Font color, page count, and meeting room number only. | **ID:** Warna huruf, jumlah halaman, dan nomor ruang rapat saja.
  - _Rationale EN_: Formatting trivia offers zero requirements governance value.
  - _Rationale ID_: Atribut tata letak tidak mendukung tata kelola kebutuhan.
- [   ] `opt_3`: **EN:** Developer personal salary band and office floor. | **ID:** Tingkat gaji pribadi pengembang dan lantai kantor.
  - _Rationale EN_: Unrelated HR metadata violates privacy and aids neither priority nor auditability.
  - _Rationale ID_: Data pribadi HR tidak relevan dan melanggar privasi.

- **Explanation (EN)**: Plan Business Analysis Information Management (BABOK 3.4) establishes how requirements are organized, tagged with attributes (priority, risk, stability, ownership, status), and retained for reuse.
- **Explanation (ID)**: Pengelolaan informasi BA menetapkan struktur repositori serta atribut kunci seperti ID unik, pemilik, prioritas, stabilitas, dan status.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0004 — BA Planning & Monitoring | L2 (Apply / situational_judgment)

- **EN Stem**: Every minor field-label adjustment in a claims portal waits three weeks because 11 department managers insist on unanimous sign-off. Which BABOK task addresses this bottleneck?
- **ID Stem**: Setiap penyesuaian kecil label formulir pada portal klaim tertunda tiga minggu karena 11 manajer departemen menuntut tanda tangan bulat. Tugas BABOK mana yang mengatasi hambatan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 3 — Plan Business Analysis Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Batch minor wording edits into quarterly Steering meetings. | **ID:** Kumpulkan suntingan label ke rapat Komite kuartalan.
  - _Rationale EN_: Quarterly batching extends delays instead of tailoring approval authority to change impact.
  - _Rationale ID_: Pengelompokan kuartalan memperpanjang penundaan alih-alih menyesuaikan otoritas persetujuan.
- [   ] `opt_1`: **EN:** Use Informed notices for post-release review. | **ID:** Pakai notifikasi Informed untuk tinjauan pasca-rilis.
  - _Rationale EN_: Post-deployment notifications do not define pre-release approval thresholds or decision ownership.
  - _Rationale ID_: Notifikasi pasca-rilis tidak menggantikan pembagian kewenangan persetujuan terstruktur.
- [KEY] `opt_2`: **EN:** Plan Business Analysis Governance with tiered decision thresholds. | **ID:** Plan Business Analysis Governance dengan ambang persetujuan bertingkat.
  - _Rationale EN_: Correct: Tailors approval governance so minor changes move fast while strategic/regulatory impacts escalate properly.
  - _Rationale ID_: Benar: Menata kewenangan persetujuan berjenjang agar perubahan kecil bergerak cepat tanpa melemahkan kontrol strategis.
- [   ] `opt_3`: **EN:** Delegate all sign-offs solely to UX writers. | **ID:** Serahkan semua persetujuan hanya ke penulis UX.
  - _Rationale EN_: Single-role delegation without impact tiers leaves regulatory or policy changes unreviewed.
  - _Rationale ID_: Pendelegasian tunggal tanpa ambang dampak membuat perubahan berdampak regulasi luput dari tinjauan.

- **Explanation (EN)**: Plan Business Analysis Governance defines who holds approval authority by impact tier, preventing 11-way consensus gridlock on low-risk items.
- **Explanation (ID)**: Tata kelola analisis bisnis menetapkan pemegang otoritas persetujuan berdasarkan tingkat dampak agar tidak terjadi kemacetan birokrasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0005 — BA Planning & Monitoring | L3 (Analyze / situational_judgment)

- **EN Stem**: Halfway through build sprints, 35% of signed-off user stories are rewritten due to misunderstood tax rules. Which BA performance metric and corrective action apply?
- **ID Stem**: Di tengah sprint pembangunan, 35% user story yang sudah disetujui ditulis ulang akibat salah paham aturan pajak. Metrik kinerja BA dan tindakan korektif mana yang tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 3 — Identify BA Performance Improvements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Measure BA performance solely by counting total pages typed per week. | **ID:** Mengukur kinerja BA semata dari jumlah halaman yang diketik per minggu.
  - _Rationale EN_: Page count rewards verbosity over clarity.
  - _Rationale ID_: Jumlah halaman tidak mencerminkan ketepatan kebutuhan.
- [   ] `opt_1`: **EN:** Stop tracking story rewrites so churn percentages look lower. | **ID:** Berhenti mencatat revisi story agar persentase gejolak tampak lebih rendah.
  - _Rationale EN_: Hiding rework prevents process improvement.
  - _Rationale ID_: Menyembunyikan revisi menghalangi perbaikan proses.
- [   ] `opt_2`: **EN:** Fine developers whenever a tax rule changes mid-sprint. | **ID:** Menjatuhkan penalti kepada pengembang setiap kali aturan pajak berubah di tengah sprint.
  - _Rationale EN_: Punishes developers for upstream elicitation omissions.
  - _Rationale ID_: Menyalahkan pengembang atas celah elisitas di hulu tidak tepat.
- [KEY] `opt_3`: **EN:** Analyze requirement churn and engage tax SMEs before sprint commitment. | **ID:** Analisis gejolak kebutuhan dan libatkan pakar pajak sebelum komitmen sprint.
  - _Rationale EN_: Correct: Uses BA performance monitoring to diagnose upstream elicitation gaps.
  - _Rationale ID_: Benar: Memanfaatkan evaluasi kinerja BA untuk memperbaiki celah elisitas di hulu.

- **Explanation (EN)**: Identify Business Analysis Performance Improvements (BABOK 3.5) tracks indicators like requirement churn, defect injection from ambiguity, and cycle time to continuously upgrade BA practices.
- **Explanation (ID)**: Pemantauan kinerja BA melacak tingkat revisi kebutuhan dan cacat akibat ambiguitas untuk meningkatkan mutu elisitas dan validasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0006 — BA Planning & Monitoring | L2 (Apply / conceptual)

- **EN Stem**: When estimating business analysis effort for a new initiative, which factor drives BA workload upward most significantly?
- **ID Stem**: Saat mengestimasi upaya analisis bisnis untuk inisiatif baru, faktor mana yang paling signifikan meningkatkan beban kerja BA?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 3 — Plan Business Analysis Approach | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Conflicting stakeholders, regulations, and unclear scope. | **ID:** Kelompok pemangku kepentingan beragam, aturan regulasi, dan lingkup kabur.
  - _Rationale EN_: Correct: Complexity of stakeholder alignment and regulatory ambiguity multiply elicitation, modeling, and reconciliation effort.
  - _Rationale ID_: Benar: Kompleksitas penyelarasan pemangku kepentingan dan ketidakjelasan regulasi memperbesar beban elisitas dan analisis.
- [   ] `opt_1`: **EN:** Whether the UI buttons use rounded or square CSS borders. | **ID:** Apakah tombol antarmuka memakai sudut CSS membulat atau kotak.
  - _Rationale EN_: Minor visual styling has negligible impact on BA workload.
  - _Rationale ID_: Gaya visual ringan tidak memengaruhi upaya analisis bisnis secara signifikan.
- [   ] `opt_2`: **EN:** The brand of office monitor used by the engineering team. | **ID:** Merek monitor kantor yang digunakan oleh tim rekayasa.
  - _Rationale EN_: Irrelevant hardware detail.
  - _Rationale ID_: Detail perangkat keras yang tidak relevan.
- [   ] `opt_3`: **EN:** Having a single co-located Product Owner with settled requirements. | **ID:** Memiliki satu Product Owner di lokasi yang sama dengan kebutuhan yang sudah mapan.
  - _Rationale EN_: Single aligned PO and stable domain reduce—not increase—BA complexity.
  - _Rationale ID_: Satu PO yang selaras dan domain stabil justru meringankan upaya BA.

- **Explanation (EN)**: BABOK identifies stakeholder count/dispersion, domain novelty, regulatory constraints, and strategic visibility as primary drivers of BA planning effort.
- **Explanation (ID)**: BABOK menekankan jumlah dan keragaman pemangku kepentingan, kebaruan domain, serta kompleksitas regulasi sebagai pemicu utama beban kerja BA.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0007 — BA Planning & Monitoring | L1 (Understand / conceptual)

- **EN Stem**: A senior BA inherits a troubled project where previous 20-person requirements workshops ended in arguments without outcomes. Before scheduling the next session, what should the BA do first?
- **ID Stem**: Seorang BA senior mewarisi proyek bermasalah di mana lokakarya kebutuhan 20 orang sebelumnya berakhir debat tanpa hasil. Sebelum menjadwalkan sesi berikutnya, apa yang harus dilakukan BA terlebih dahulu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 4 — Prepare for Elicitation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Start coding immediately and ask users what they wanted after deployment. | **ID:** Langsung mengkode dan menanyakan apa yang pengguna inginkan setelah rilis.
  - _Rationale EN_: Eliminates discovery discipline.
  - _Rationale ID_: Menghilangkan disiplin penemuan kebutuhan.
- [KEY] `opt_1`: **EN:** Prepare elicitation scope and pre-align small groups. | **ID:** Siapkan elisitas dengan memperjelas cakupan dan menyelaraskan kelompok kecil.
  - _Rationale EN_: Correct: Proper Preparation prevents chaotic workshops and wasted executive time.
  - _Rationale ID_: Benar: Persiapan matang mencegah lokakarya kacau dan pemborosan waktu peserta.
- [   ] `opt_2`: **EN:** Invite 40 people instead of 20 to ensure every voice talks simultaneously. | **ID:** Mengundang 40 orang alih-alih 20 agar setiap suara berbicara bersamaan.
  - _Rationale EN_: Larger unfacilitated crowds worsen chaos.
  - _Rationale ID_: Menambah peserta tanpa persiapan memperparah kekacauan.
- [   ] `opt_3`: **EN:** Skip workshops and write requirements solely from memory. | **ID:** Melewatkan lokakarya dan menulis kebutuhan hanya dari ingatan.
  - _Rationale EN_: Writing unverified assumptions fails validation.
  - _Rationale ID_: Menulis asumsi tanpa validasi menghasilkan kebutuhan yang keliru.

- **Explanation (EN)**: BABOK Ch. 4 separates Prepare for Elicitation from Conduct Elicitation—establishing scope, stakeholder readiness, and pre-work before bringing groups together.
- **Explanation (ID)**: BABOK memisahkan tahap persiapan elisitas agar tujuan, bahan awal, dan peserta kunci siap sebelum lokakarya digelar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0008 — Elicitation & Collab | L3 (Analyze / situational_judgment)

- **EN Stem**: Customer service agents claim in interviews that logging a refund takes "just two quick screens," yet actual average handle time is 9 minutes. Which elicitation technique best uncovers hidden workarounds and unspoken steps?
- **ID Stem**: Agen layanan pelanggan mengklaim dalam wawancara bahwa pencatatan pengembalian dana "hanya dua layar cepat," padahal rata-rata waktu penanganan aktual mencapai 9 menit. Teknik elisitas mana yang paling efektif mengungkap langkah tersembunyi tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — Observation Technique | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Reading the 2016 vendor marketing brochure for the legacy CRM. | **ID:** Membaca brosur pemasaran vendor tahun 2016 untuk CRM lama.
  - _Rationale EN_: Brochures show idealized specs, not actual floor workarounds.
  - _Rationale ID_: Brosur menampilkan spesifikasi ideal, bukan praktik kerja aktual.
- [   ] `opt_1`: **EN:** Holding a brainstorming session exclusively with software architects who never took a support call. | **ID:** Mengadakan sesi curah pendapat khusus dengan arsitek perangkat lunak yang belum pernah menangani panggilan layanan.
  - _Rationale EN_: Speculating without observing end-users misses real operational bottlenecks.
  - _Rationale ID_: Berdiskusi tanpa mengamati pengguna nyata melewatkan hambatan lapangan.
- [KEY] `opt_2`: **EN:** Observation (job shadowing) at live agent desks to capture unspoken workarounds. | **ID:** Observasi (job shadowing) di meja kerja agen untuk menangkap jalan pintas tak terucap.
  - _Rationale EN_: Correct: Observation exposes tacit habits and environmental friction that interviewees forget or omit.
  - _Rationale ID_: Benar: Observasi langsung menyingkap kebiasaan implisit dan hambatan nyata yang sering terlewat dalam wawancara.
- [   ] `opt_3`: **EN:** Sending a multiple-choice survey asking agents to rate software speed from 1 to 5. | **ID:** Mengirim survei pilihan ganda yang meminta agen menilai kecepatan aplikasi dari 1 hingga 5.
  - _Rationale EN_: Surveys gather broad sentiment, not step-by-step workflow mechanics.
  - _Rationale ID_: Survei hanya menangkap persepsi umum, bukan mekanisme alur kerja rinci.

- **Explanation (EN)**: Observation (passive or active job shadowing) is ideal when stakeholders struggle to articulate routine tacit tasks or skip undocumented workarounds during interviews.
- **Explanation (ID)**: Observasi langsung sangat efektif ketika pemangku kepentingan sulit menjelaskan langkah rutin implisit atau jalan pintas yang biasa mereka lakukan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0009 — Elicitation & Collab | L2 (Apply / situational_judgment)

- **EN Stem**: Finance analysts repeatedly approve written user stories yet reject finished sprint demos because "the reconciliation table layout feels awkward for keyboard entry." Which elicitation technique solves this earlier?
- **ID Stem**: Analis keuangan berulang kali menyetujui user story tertulis, tetapi menolak hasil demo sprint karena "tata letak tabel rekonsiliasi terasa canggung untuk input keyboard." Teknik elisitas mana yang memecahkan masalah ini lebih dini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — Prototyping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Writing twice as many text paragraphs in each user story. | **ID:** Menulis paragraf teks dua kali lebih panjang pada setiap user story.
  - _Rationale EN_: More prose still fails to convey spatial UI layout.
  - _Rationale ID_: Teks lebih panjang tetap sulit menggambarkan tata letak layar secara intuitif.
- [   ] `opt_1`: **EN:** Banning UI feedback once a text story is marked Done. | **ID:** Melarang umpan balik UI setelah story teks dinyatakan selesai.
  - _Rationale EN_: Silencing usability feedback yields unusable enterprise software.
  - _Rationale ID_: Membungkam masukan kegunaan menghasilkan aplikasi yang sulit dipakai.
- [   ] `opt_2`: **EN:** Switching to automated batch email reports with no web interface. | **ID:** Beralih ke laporan email batch otomatis tanpa antarmuka web.
  - _Rationale EN_: Fails interactive reconciliation business needs.
  - _Rationale ID_: Tidak memenuhi kebutuhan rekonsiliasi interaktif.
- [KEY] `opt_3`: **EN:** Early low-fidelity wireframes and clickable prototypes tested with analysts. | **ID:** Wireframe fidelitas rendah dan prototipe klik awal yang diuji bersama analis.
  - _Rationale EN_: Correct: Prototypes surface visual and ergonomic expectations before expensive engineering effort.
  - _Rationale ID_: Benar: Prototipe memunculkan ekspektasi ergonomi dan tata letak sebelum kode ditulis.

- **Explanation (EN)**: Prototyping helps stakeholders visualize interfaces and workflows concretely during elicitation, reducing late rework.
- **Explanation (ID)**: Prototyping membantu pemangku kepentingan memvisualisasikan alur layar secara nyata sejak awal sehingga menekan pengerjaan ulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0010 — Elicitation & Collab | L1 (Understand / conceptual)

- **EN Stem**: After interviewing Sales and Finance separately, you discover Sales defines an "Active Customer" as anyone who logged in within 90 days, while Finance requires a paid invoice in 30 days. What BABOK step resolves this immediately?
- **ID Stem**: Setelah mewawancarai Penjualan dan Keuangan secara terpisah, Anda mendapati Penjualan mendefinisikan "Pelanggan Aktif" sebagai pengguna yang login dalam 90 hari, sedangkan Keuangan mewajibkan faktur terbayar dalam 30 hari. Langkah BABOK apa yang menyelesaikan hal ini segera?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 4 — Confirm Elicitation Results | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Confirm Elicitation Results and align both teams on a formal glossary. | **ID:** Confirm Elicitation Results dan selaraskan kedua tim pada glosarium resmi.
  - _Rationale EN_: Correct: Conflicting mental models must be reconciled during Confirm Elicitation Results and captured in a Business Glossary.
  - _Rationale ID_: Benar: Perbedaan definisi harus diselaraskan pada tahap konfirmasi hasil elisitas dan dicatat di glosarium bisnis.
- [   ] `opt_1`: **EN:** Pick Finance’s definition quietly without informing Sales. | **ID:** Memilih definisi Keuangan diam-diam tanpa memberi tahu tim Penjualan.
  - _Rationale EN_: Silent selection guarantees flawed Sales analytics.
  - _Rationale ID_: Pemilihan sepihak memicu kesalahan laporan Penjualan.
- [   ] `opt_2`: **EN:** Allow developers to implement both definitions randomly across different pages. | **ID:** Membiarkan pengembang menerapkan kedua definisi secara acak di halaman berbeda.
  - _Rationale EN_: Inconsistent metrics destroy executive trust in data.
  - _Rationale ID_: Metrik yang tidak konsisten merusak kepercayaan pada data.
- [   ] `opt_3`: **EN:** Wait until production launch to ask users which number looks right. | **ID:** Menunggu hingga peluncuran produksi untuk menanyakan angka mana yang terlihat benar.
  - _Rationale EN_: Late clarification wastes engineering and reporting work.
  - _Rationale ID_: Klarifikasi terlambat memboroskan pekerjaan rekayasa.

- **Explanation (EN)**: Confirm Elicitation Results (BABOK 4.3) compares elicited outputs across stakeholders and documents to catch contradictions early before downstream design.
- **Explanation (ID)**: Tahap Confirm Elicitation Results membandingkan temuan lintas sumber untuk menuntaskan kontradiksi definisi sebelum tahap perancangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0011 — Elicitation & Collab | L2 (Apply / situational_judgment)

- **EN Stem**: A retail bank needs to prioritize pain points across 4,000 branch tellers in 18 provinces within 10 business days. Which elicitation technique best collects structured quantitative input at this scale?
- **ID Stem**: Sebuah bank ritel perlu memprioritaskan kendala kerja di antara 4.000 teller cabang di 18 provinsi dalam 10 hari kerja. Teknik elisitas mana yang paling efektif menghimpun masukan kuantitatif terstruktur pada skala ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — Survey or Questionnaire | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Reverse-engineering hardware BIOS chips on teller PCs. | **ID:** Rekayasa balik chip BIOS perangkat keras pada PC teller.
  - _Rationale EN_: Irrelevant to teller workflow pain points.
  - _Rationale ID_: Tidak relevan dengan kendala alur kerja teller.
- [KEY] `opt_1`: **EN:** Structured digital survey plus targeted interviews. | **ID:** Survei/Kuesioner digital terstruktur dengan wawancara lanjutan terarah.
  - _Rationale EN_: Correct: Surveys efficiently gather standardized data from thousands of dispersed users.
  - _Rationale ID_: Benar: Survei efisien mengumpulkan data terstandardisasi dari ribuan pengguna tersebar.
- [   ] `opt_2`: **EN:** Individual 60-minute one-on-one interviews with all 4,000 tellers in 10 days. | **ID:** Wawancara empat mata 60 menit dengan seluruh 4.000 teller dalam 10 hari.
  - _Rationale EN_: 4,000 hours of interviews in 10 days is physically impossible.
  - _Rationale ID_: 4.000 jam wawancara dalam 10 hari tidak realistis secara kapasitas.
- [   ] `opt_3`: **EN:** A single 4,000-person live brainstorming call. | **ID:** Satu panggilan curah pendapat langsung beranggotakan 4.000 orang.
  - _Rationale EN_: Large unmoderated calls make productive dialogue impossible.
  - _Rationale ID_: Panggilan ribuan orang tidak memungkinkan diskusi produktif.

- **Explanation (EN)**: Surveys/Questionnaires efficiently capture large-sample quantitative preferences from geographically dispersed audiences within tight timelines, complemented by targeted follow-up interviews.
- **Explanation (ID)**: Survei efektif menjaring data kuantitatif terstruktur dari ribuan pengguna tersebar dalam waktu singkat, lalu diperdalam lewat wawancara terarah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0012 — Elicitation & Collab | L1 (Understand / conceptual)

- **EN Stem**: While analyzing a 2019 Standard Operating Procedure (SOP) manual for procurement approvals, a BA notices it describes fax machines and paper stamps. What is the key risk of relying solely on Document Analysis?
- **ID Stem**: Saat menganalisis manual SOP tahun 2019 untuk persetujuan pengadaan, seorang BA melihat dokumen tersebut masih menyebut mesin faks dan stempel kertas. Risiko utama apa yang muncul jika hanya mengandalkan Analisis Dokumen?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — Document Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Document Analysis automatically overwrites legacy databases. | **ID:** Analisis Dokumen otomatis menimpa basis data lama.
  - _Rationale EN_: Reading documents is passive and alters no databases.
  - _Rationale ID_: Analisis dokumen bersifat baca saja.
- [   ] `opt_1`: **EN:** SOPs from 2019 always represent optimal future-state system design. | **ID:** SOP tahun 2019 selalu mencerminkan desain sistem masa depan yang optimal.
  - _Rationale EN_: Legacy SOPs often mirror obsolete manual constraints.
  - _Rationale ID_: SOP lama sering kali masih mencerminkan keterbatasan manual masa lalu.
- [KEY] `opt_2`: **EN:** Legacy SOPs can lag practice and need staff checks. | **ID:** SOP lama bisa tertinggal dari praktik nyata dan perlu validasi pelaksana aktif.
  - _Rationale EN_: Correct: Document Analysis gives baseline context, not guaranteed current truth.
  - _Rationale ID_: Benar: Analisis dokumen memberi konteks awal, namun harus diverifikasi terhadap praktik aktual.
- [   ] `opt_3`: **EN:** SOP manuals are legally protected from being read by business analysts. | **ID:** Manual SOP dilindungi hukum sehingga tidak boleh dibaca oleh analis bisnis.
  - _Rationale EN_: Internal BAs routinely analyze internal SOPs.
  - _Rationale ID_: BA memang menelaah SOP internal.

- **Explanation (EN)**: Document Analysis provides rapid historical context without taking SME time upfront, but findings must always be corroborated via interviews or observation because docs frequently lag reality.
- **Explanation (ID)**: Analisis Dokumen memberi gambaran awal secara efisien, tetapi temuan harus selalu diverifikasi melalui wawancara atau observasi karena SOP sering tertinggal dari praktik nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0013 — Elicitation & Collab | L2 (Apply / situational_judgment)

- **EN Stem**: In a requirements prioritization workshop, one vocal director dominates discussion while three frontline operations supervisors stay quiet even though they execute the process daily. Which facilitation technique restores balanced input?
- **ID Stem**: Dalam lokakarya prioritas kebutuhan, seorang direktur yang vokal mendominasi diskusi sementara tiga pengawas operasional lapangan diam meski merekalah pelaksana proses harian. Teknik fasilitasi mana yang memulihkan keseimbangan masukan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 4 & Ch. 10 — Workshops | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Let the vocal director choose all priorities unilaterally to finish early. | **ID:** Membiarkan direktur vokal memilih seluruh prioritas secara sepihak agar sesi cepat selesai.
  - _Rationale EN_: Misses frontline operational constraints and builds flawed requirements.
  - _Rationale ID_: Mengabaikan kendala operasional lapangan.
- [   ] `opt_1`: **EN:** Cancel future workshops with frontline staff altogether. | **ID:** Membatalkan seluruh lokakarya mendatang bersama staf lapangan.
  - _Rationale EN_: Removes vital domain expertise.
  - _Rationale ID_: Menghilangkan keahlian operasional yang penting.
- [   ] `opt_2`: **EN:** Ask supervisors to debate the director publicly without structure. | **ID:** Meminta pengawas mendebat direktur secara terbuka tanpa struktur.
  - _Rationale EN_: Unstructured confrontation intimidates junior staff further.
  - _Rationale ID_: Konfrontasi terbuka tanpa struktur membuat staf makin enggan berbicara.
- [KEY] `opt_3`: **EN:** Silent individual brainwriting before structured round-robin sharing. | **ID:** Silent brainwriting individu sebelum giliran berbagi terstruktur.
  - _Rationale EN_: Correct: Brainwriting neutralizes seniority anchoring and surfaces frontline expertise.
  - _Rationale ID_: Benar: Silent brainwriting mencegah dominasi senioritas dan menggali wawasan pelaksana lapangan.

- **Explanation (EN)**: Structured facilitation tools—silent brainwriting, anonymous dot-voting, and round-robin turns—mitigate authority bias in collaborative workshops.
- **Explanation (ID)**: Teknik fasilitasi terstruktur seperti silent brainwriting dan pemungutan suara anonim menekan bias senioritas dalam lokakarya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0014 — Req Lifecycle Mgmt | L2 (Apply / situational_judgment)

- **EN Stem**: A tax authority alters VAT rounding rules two months before go-live. Which artifact enables the BA to identify every affected business rule, API specification, database field, and UAT script within hours?
- **ID Stem**: Otoritas pajak mengubah aturan pembulatan PPN dua bulan sebelum peluncuran. Artefak mana yang memungkinkan BA melacak seluruh aturan bisnis, spesifikasi API, kolom basis data, dan skrip UAT yang terdampak dalam hitungan jam?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 5 — Trace Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Bidirectional Requirements Traceability Matrix linking rules to tests. | **ID:** Matriks Ketertelusuran Kebutuhan (RTM) dua arah hingga uji.
  - _Rationale EN_: Correct: Bidirectional traceability enables rapid, complete impact analysis when rules change.
  - _Rationale ID_: Benar: Ketertelusuran dua arah memungkinkan analisis dampak yang cepat dan menyeluruh.
- [   ] `opt_1`: **EN:** The original project kickoff slide deck. | **ID:** Dek slide kickoff proyek awal.
  - _Rationale EN_: Kickoff slides lack granular component and test-case mappings.
  - _Rationale ID_: Slide kickoff tidak memetakan keterkaitan ke komponen maupun kasus uji.
- [   ] `opt_2`: **EN:** A chronological list of Sprint Retrospective attendance logs. | **ID:** Daftar kronologis kehadiran Sprint Retrospective.
  - _Rationale EN_: Attendance logs hold zero requirement lineage.
  - _Rationale ID_: Daftar hadir tidak memuat keterkaitan kebutuhan.
- [   ] `opt_3`: **EN:** An unindexed folder of raw meeting audio recordings. | **ID:** Folder tak terindeks berisi rekaman audio rapat mentah.
  - _Rationale EN_: Unindexed recordings cannot support rapid structured impact tracing.
  - _Rationale ID_: Rekaman mentah tidak mendukung penelusuran dampak cepat.

- **Explanation (EN)**: Traceability (BABOK 5.1) establishes bidirectional links across business needs, requirements, design artifacts, and verification tests, making impact analysis accurate and fast.
- **Explanation (ID)**: Ketertelusuran (BABOK 5.1) menghubungkan kebutuhan bisnis, desain, dan pengujian secara dua arah agar analisis dampak perubahan cepat dan akurat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0015 — Req Lifecycle Mgmt | L2 (Apply / analytical)

- **EN Stem**: A product committee scores two features using WSJF (Weighted Shortest Job First): Feature X has Business Value=8, Time Criticality=5, Risk Reduction=7, and Job Size=4. Feature Y has Business Value=10, Time Criticality=8, Risk Reduction=6, and Job Size=8. Which feature scores higher on WSJF?
- **ID Stem**: Komite produk menilai dua fitur menggunakan WSJF: Fitur X memiliki Nilai Bisnis=8, Kekritisan Waktu=5, Pengurangan Risiko=7, dan Ukuran Kerja=4. Fitur Y memiliki Nilai Bisnis=10, Kekritisan Waktu=8, Pengurangan Risiko=6, dan Ukuran Kerja=8. Fitur mana yang memiliki skor WSJF lebih tinggi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Prioritization — WSJF | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Feature Y (WSJF = 192 vs. 80 for Feature X). | **ID:** Fitur Y (WSJF = 192 dibanding 80 untuk Fitur X).
  - _Rationale EN_: Multiplies Cost of Delay by Job Size instead of dividing.
  - _Rationale ID_: Mengalikan Cost of Delay dengan Job Size alih-alih membagi.
- [KEY] `opt_1`: **EN:** Feature X (WSJF = 5.0 vs. 3.0 for Feature Y). | **ID:** Fitur X (WSJF = 5,0 dibanding 3,0 untuk Fitur Y).
  - _Rationale EN_: Correct: Feature X = (8+5+7)/4 = 20/4 = 5.0; Feature Y = (10+8+6)/8 = 24/8 = 3.0.
  - _Rationale ID_: Benar: Fitur X = (8+5+7)/4 = 5,0; Fitur Y = (10+8+6)/8 = 3,0.
- [   ] `opt_2`: **EN:** Feature Y (WSJF = 24 vs. 20 for Feature X), because absolute Business Value is larger. | **ID:** Fitur Y (WSJF = 24 dibanding 20 untuk Fitur X), karena total Nilai Bisnisnya lebih besar.
  - _Rationale EN_: 24 and 20 are raw Cost of Delay numerators before dividing by Job Size.
  - _Rationale ID_: 24 dan 20 adalah total Cost of Delay sebelum dibagi dengan ukuran pekerjaan.
- [   ] `opt_3`: **EN:** Both tie equally because higher value cancels larger job size. | **ID:** Keduanya seri karena nilai lebih besar meniadakan ukuran kerja yang lebih besar.
  - _Rationale EN_: 5.0 is materially higher than 3.0.
  - _Rationale ID_: 5,0 jauh lebih tinggi dibanding 3,0.

- **Explanation (EN)**: WSJF = (Business Value + Time Criticality + Risk Reduction) / Job Size. Feature X = 20 / 4 = 5.0; Feature Y = 24 / 8 = 3.0. Delivering X first captures higher economic flow per sprint.
- **Explanation (ID)**: WSJF = Cost of Delay / Ukuran Kerja. Fitur X = 20 / 4 = 5,0; Fitur Y = 24 / 8 = 3,0, sehingga Fitur X didahulukan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0016 — Req Lifecycle Mgmt | L1 (Understand / conceptual)

- **EN Stem**: Five internal web applications across a corporation each re-specify identical audit logging, role-based access, and retention requirements independently every year, leading to inconsistent compliance controls. What BABOK practice eliminates this duplication?
- **ID Stem**: Lima aplikasi web internal perusahaan selalu menulis ulang kebutuhan audit log, kontrol akses peran, dan retensi data secara terpisah setiap tahun sehingga kontrol kepatuhan tidak seragam. Praktik BABOK mana yang menghilangkan duplikasi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 5 — Maintain Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Require each new project team to invent unique audit logging formats. | **ID:** Mewajibkan tiap tim proyek baru merancang format log audit unik sendiri.
  - _Rationale EN_: Fragmented logging formats break enterprise SIEM monitoring.
  - _Rationale ID_: Format log terpecah menyulitkan pemantauan SIEM korporat.
- [   ] `opt_1`: **EN:** Outsource requirements writing to five unrelated vendors with no shared standards. | **ID:** Mengalihdayakan penulisan kebutuhan ke lima vendor terpisah tanpa standar bersama.
  - _Rationale EN_: Worsens inconsistency.
  - _Rationale ID_: Memperburuk inkonsistensi.
- [KEY] `opt_2`: **EN:** Maintain Requirements for Reuse in a shared enterprise catalog. | **ID:** Maintain Requirements for Reuse dalam katalog bersama perusahaan.
  - _Rationale EN_: Correct: Standardized reusable requirements speed discovery and guarantee consistent compliance.
  - _Rationale ID_: Benar: Kebutuhan terstandardisasi yang dapat digunakan ulang mempercepat analisis dan menyeragamkan kepatuhan.
- [   ] `opt_3`: **EN:** Delete requirements documents immediately after each project goes live. | **ID:** Menghapus dokumen kebutuhan segera setelah setiap proyek go-live.
  - _Rationale EN_: Deleting requirements forces future teams to reinvent everything.
  - _Rationale ID_: Menghapus kebutuhan memaksa tim berikutnya mengulang dari nol.

- **Explanation (EN)**: Maintain Requirements (BABOK 5.2) ensures accurate requirements remain reusable across projects/products—especially regulatory, security, and cross-enterprise capabilities.
- **Explanation (ID)**: Maintain Requirements memastikan kebutuhan stabil dan lintas aplikasi disimpan terstruktur agar dapat dipakai ulang lintas proyek.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0017 — Req Lifecycle Mgmt | L3 (Analyze / situational_judgment)

- **EN Stem**: Midway through building a procurement portal, a regional manager requests real-time multi-currency FX conversion on purchase requisitions. What must the BA evaluate under Assess Requirements Changes before recommending approval?
- **ID Stem**: Di tengah pembangunan portal pengadaan, seorang manajer regional meminta konversi kurs mata uang ganda secara real-time pada permintaan pembelian. Apa yang harus dievaluasi BA dalam Assess Requirements Changes sebelum merekomendasikan persetujuan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 5 — Assess Requirements Changes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Only whether the requesting manager’s job title is Director or higher. | **ID:** Hanya apakah jabatan manajer pengusul minimal setingkat Direktur.
  - _Rationale EN_: Authority matters for approval, not as a substitute for impact analysis.
  - _Rationale ID_: Jabatan tidak menggantikan analisis dampak biaya, nilai, dan risiko.
- [   ] `opt_1`: **EN:** Approve immediately as long as developers think the FX API looks easy. | **ID:** Langsung menyetujui asalkan pengembang merasa API kurs terlihat mudah.
  - _Rationale EN_: Ignores accounting rules, audit history, and scope trade-offs.
  - _Rationale ID_: Mengabaikan aturan akuntansi, jejak audit, dan pertukaran ruang lingkup.
- [   ] `opt_2`: **EN:** Reject every mid-project requirement change automatically without evaluation. | **ID:** Menolak otomatis seluruh perubahan kebutuhan di tengah proyek tanpa evaluasi.
  - _Rationale EN_: Blanket rejection prevents incorporating legitimate business value.
  - _Rationale ID_: Penolakan otomatis menutup peluang nilai bisnis yang sah.
- [KEY] `opt_3`: **EN:** Business value, cost/effort, schedule impact, risk, and linked dependencies. | **ID:** Nilai bisnis, biaya/usaha, dampak jadwal, risiko, dan ketergantungan terkait.
  - _Rationale EN_: Correct: Holistic impact evaluation equips decision-makers with objective trade-off facts.
  - _Rationale ID_: Benar: Evaluasi dampak menyeluruh memberi pengambil keputusan dasar pertukaran nilai yang objektif.

- **Explanation (EN)**: Assess Requirements Changes (BABOK 5.4) evaluates impact across benefit, cost, risk, urgency, and dependent elements so governance owners decide transparently.
- **Explanation (ID)**: Assess Requirements Changes menilai manfaat, biaya, jadwal, risiko, dan ketergantungan sebelum otoritas tata kelola mengambil keputusan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0018 — Req Lifecycle Mgmt | L2 (Apply / situational_judgment)

- **EN Stem**: The Operations VP approves a customer onboarding specification, but Legal refuses sign-off because KYC record retention intervals conflict with central bank policy. How should the BA handle requirement approval?
- **ID Stem**: VP Operasi menyetujui spesifikasi onboarding pelanggan, namun tim Hukum menolak menandatangani karena interval penyimpanan data KYC bertentangan dengan kebijakan bank sentral. Bagaimana BA menangani persetujuan kebutuhan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 5 — Approve Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Reconcile the KYC rule conflict between Operations and Legal before joint sign-off. | **ID:** Selesaikan konflik aturan KYC antara Operasi dan Hukum sebelum persetujuan bersama.
  - _Rationale EN_: Correct: Unresolved regulatory objections must be reconciled before recording formal approval.
  - _Rationale ID_: Benar: Keberatan regulasi wajib diselesaikan sebelum persetujuan resmi dicatat.
- [   ] `opt_1`: **EN:** Mark the requirement "Approved" based on the Operations VP’s signature alone. | **ID:** Menandai kebutuhan berstatus "Approved" hanya berdasar tanda tangan VP Operasi saja.
  - _Rationale EN_: Exposes the product to central bank regulatory non-compliance.
  - _Rationale ID_: Menghadapkan produk pada pelanggaran kebijakan bank sentral.
- [   ] `opt_2`: **EN:** Remove Legal from the stakeholder list so unanimous approval is achieved. | **ID:** Menghapus tim Hukum dari daftar pemangku kepentingan agar tercapai persetujuan bulat.
  - _Rationale EN_: Gaming approver lists violates governance integrity.
  - _Rationale ID_: Menyingkirkan peninjau sah melanggar tata kelola.
- [   ] `opt_3`: **EN:** Delete the KYC retention requirement entirely to avoid conflict. | **ID:** Menghapus kebutuhan retensi KYC sepenuhnya demi menghindari konflik.
  - _Rationale EN_: Statutory KYC requirements are mandatory.
  - _Rationale ID_: Aturan retensi KYC bersifat wajib hukum.

- **Explanation (EN)**: Approve Requirements (BABOK 5.5) tracks approval status, manages conflict among approvers constructively, and communicates approved requirements to delivery teams.
- **Explanation (ID)**: Approve Requirements memastikan konflik antar pihak berwenang diselesaikan dan persetujuan terdokumentasi jelas sebelum pembangunan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0019 — Req Lifecycle Mgmt | L1 (Understand / conceptual)

- **EN Stem**: Stakeholders classify 95 out of 98 backlog requirements as "Must Have" under MoSCoW prioritization, leaving almost no Should/Could flexibility. Why does this defeat MoSCoW, and how should the BA facilitate correction?
- **ID Stem**: Pemangku kepentingan mengklasifikasikan 95 dari 98 kebutuhan backlog sebagai "Must Have" pada prioritas MoSCoW, nyaris tanpa ruang Should/Could. Mengapa hal ini menggagalkan MoSCoW, dan bagaimana BA memperbaikinya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — Prioritization (MoSCoW) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Convert all 95 Must Haves into "Won’t Have" until Phase 2. | **ID:** Mengubah seluruh 95 Must Have menjadi "Won’t Have" hingga Fase 2.
  - _Rationale EN_: Deferring everything eliminates the release.
  - _Rationale ID_: Menunda semuanya meniadakan peluncuran produk.
- [KEY] `opt_1`: **EN:** Challenge each item against Day-1 viability to redistribute Should and Could tiers. | **ID:** Uji tiap item terhadap kelayakan Hari ke-1 untuk mendistribusikan ulang kategori Should dan Could.
  - _Rationale EN_: Correct: MoSCoW relies on realistic Must/Should/Could/Won’t differentiation to preserve delivery predictability.
  - _Rationale ID_: Benar: MoSCoW memerlukan pembedaan Must/Should/Could/Won’t yang jujur agar rilis tetap terprediksi.
- [   ] `opt_2`: **EN:** Accept all 95 Must Haves and create a new "Super-Must-Have" tier above Must. | **ID:** Menerima ke-95 Must Have tersebut dan membuat kategori baru "Super-Must-Have" di atasnya.
  - _Rationale EN_: Adding hyper-tiers avoids honest prioritization discipline.
  - _Rationale ID_: Menambah tingkatan baru menghindari kedisiplinan prioritas.
- [   ] `opt_3`: **EN:** Assign random Must/Could tags alphabetically without stakeholder input. | **ID:** Memberi label Must/Could secara alfabetis acak tanpa diskusi pemangku kepentingan.
  - _Rationale EN_: Arbitrary prioritization ignores business value.
  - _Rationale ID_: Prioritas acak mengabaikan nilai bisnis.

- **Explanation (EN)**: MoSCoW works only when "Must Have" represents the true minimum usable/legal subset (often ~60% of effort), leaving Should and Could items as deliberate release buffers.
- **Explanation (ID)**: MoSCoW hanya efektif jika "Must Have" benar-benar mencerminkan inti minimum yang tidak dapat ditawar sehingga kategori Should/Could menjadi penyangga fleksibilitas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0020 — Req Lifecycle Mgmt | L1 (Remember / conceptual)

- **EN Stem**: A set of requirements passes peer quality review for clarity, atomicity, and lack of ambiguity, and has also been confirmed with business sponsors to fulfill strategic ROI goals. Which two requirement quality states are satisfied?
- **ID Stem**: Sekumpulan kebutuhan lulus tinjauan kualitas rekan terkait kejelasan, keutuhan, dan bebas ambiguitas, serta telah dikonfirmasi bersama sponsor bisnis benar-benar memenuhi target ROI strategis. Dua status kualitas kebutuhan mana yang terpenuhi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 7 — Verify & Validate Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Elicited and Unconfirmed. | **ID:** Tergali dan Belum Dikonfirmasi.
  - _Rationale EN_: Both quality and business confirmation have already occurred.
  - _Rationale ID_: Keduanya sudah melewati tahap konfirmasi kualitas dan bisnis.
- [   ] `opt_1`: **EN:** Deprecated and Superseded. | **ID:** Usang dan Tergantikan.
  - _Rationale EN_: Indicates obsolete requirements.
  - _Rationale ID_: Menandakan kebutuhan yang sudah tidak berlaku.
- [KEY] `opt_2`: **EN:** Verified and Validated. | **ID:** Terverifikasi dan Tervalidasi.
  - _Rationale EN_: Correct: Verification = "requirements written right"; Validation = "right requirements for business value".
  - _Rationale ID_: Benar: Verifikasi memastikan kualitas penulisan; Validasi memastikan keselarasan dengan nilai bisnis.
- [   ] `opt_3`: **EN:** Retired and Deferred. | **ID:** Pensiun dan Ditunda.
  - _Rationale EN_: Retired/Deferred indicate inactive or postponed scope.
  - _Rationale ID_: Menandakan lingkup tidak aktif atau ditunda.

- **Explanation (EN)**: BABOK distinguishes Verification (ensuring requirements meet quality criteria like completeness and testability) from Validation (ensuring requirements align to business goals and deliver expected value).
- **Explanation (ID)**: BABOK membedakan Verifikasi (memenuhi standar kualitas penulisan) dan Validasi (benar-benar mendukung tujuan dan nilai bisnis).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0021 — Req Lifecycle Mgmt | L2 (Analyze / conceptual)

- **EN Stem**: Feature A (single sign-on identity service) can stand alone, while Feature B (self-service customer billing portal) cannot operate until Feature A exists. Meanwhile, Feature C (saved payment methods) works independently, yet completing it alongside Feature B lowers total engineering effort by 40%. What dependency types connect A→B and B↔C?
- **ID Stem**: Fitur A (layanan identitas SSO) dapat berdiri sendiri, sedangkan Fitur B (portal tagihan mandiri) tidak dapat berjalan sebelum Fitur A tersedia. Sementara itu, Fitur C (simpan metode bayar) dapat berdiri sendiri, namun mengerjakannya bersama B menurunkan usaha rekayasa 40%. Jenis ketergantungan apa yang menghubungkan A→B dan B↔C?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 5 — Trace Requirements: Relationships | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both are Value-only dependencies with zero technical constraints. | **ID:** Keduanya hanya ketergantungan Nilai tanpa kendala teknis.
  - _Rationale EN_: B literally cannot function without A (Necessity), and B↔C shares implementation effort.
  - _Rationale ID_: B tidak dapat berjalan tanpa A (Necessity), dan B↔C berbagi efisiensi pengerjaan (Effort).
- [   ] `opt_1`: **EN:** A→B is an Effort dependency; B↔C is a Subset dependency. | **ID:** A→B adalah ketergantungan Effort; B↔C adalah ketergantungan Subset.
  - _Rationale EN_: Reverses definitions; C is independent, not a subset of B.
  - _Rationale ID_: Terbalik; C berdiri sendiri, bukan bagian subset dari B.
- [   ] `opt_2`: **EN:** There are no dependencies because all three are separate features. | **ID:** Tidak ada ketergantungan karena ketiganya adalah fitur terpisah.
  - _Rationale EN_: Both functional prerequisite and cost-synergy dependencies explicitly exist.
  - _Rationale ID_: Kedua hubungan prasyarat dan sinergi biaya dinyatakan jelas.
- [KEY] `opt_3`: **EN:** A→B is a Necessity dependency; B↔C is an Effort dependency. | **ID:** A→B adalah ketergantungan Necessity (kebutuhan mutlak); B↔C adalah ketergantungan Effort (efisiensi usaha).
  - _Rationale EN_: Correct: BABOK categorizes Necessity (technical/business prerequisite) vs Effort (shared implementation cost reduction).
  - _Rationale ID_: Benar: BABOK membedakan Necessity (prasyarat mutlak) dan Effort (penghematan usaha bila dikerjakan bersama).

- **Explanation (EN)**: BABOK Ch. 5 (Trace Requirements) defines four key dependency relationships: Necessity, Effort, Subset, and Cover/Value dependencies.
- **Explanation (ID)**: BABOK Bab 5 mengklasifikasikan hubungan ketergantungan menjadi Necessity, Effort, Subset, dan Value.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0022 — Strategy Analysis | L3 (Analyze / situational_judgment)

- **EN Stem**: A Sales VP demands procuring a $500,000 new CRM platform because quote approvals take 11 days. During current-state analysis, you find existing CRM lookup takes 2 minutes, whereas 10.5 days are spent waiting for manual legal/credit committee emails outside the CRM. What should the BA recommend?
- **ID Stem**: Seorang VP Penjualan menuntut pembelian platform CRM baru seharga $500.000 karena persetujuan penawaran memakan waktu 11 hari. Saat analisis kondisi terkini, Anda menemukan pencarian di CRM lama hanya butuh 2 menit, sedangkan 10,5 hari habis menunggu email manual komite hukum/kredit di luar CRM. Apa rekomendasi BA?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 6 — Analyze Current State | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Present the workflow bottleneck evidence and evaluate targeted automation. | **ID:** Paparkan bukti hambatan alur kerja dan evaluasi otomasi terarah.
  - _Rationale EN_: Correct: Strategy Analysis separates underlying business need from premature vendor solutioning.
  - _Rationale ID_: Benar: Strategy Analysis membedakan akar masalah bisnis nyata dari solusi perangkat lunak prematur.
- [   ] `opt_1`: **EN:** Proceed immediately with the $500,000 CRM RFP to satisfy the VP’s initial request. | **ID:** Langsung menjalankan tender CRM $500.000 untuk memenuhi permintaan awal VP.
  - _Rationale EN_: Replacing the CRM leaves the 10.5-day manual legal/credit bottleneck untouched.
  - _Rationale ID_: Mengganti CRM tanpa memperbaiki alur hukum/kredit tidak mempercepat persetujuan.
- [   ] `opt_2`: **EN:** Upgrade CRM database indexes for sub-second lookup. | **ID:** Tingkatkan indeks basis data CRM agar pencarian lebih cepat.
  - _Rationale EN_: Optimizing a 2-minute CRM query does not resolve a 10.5-day off-system committee email wait.
  - _Rationale ID_: Mengoptimalkan pencarian 2 menit di CRM tidak mengatasi antrean email komite 10,5 hari di luar sistem.
- [   ] `opt_3`: **EN:** Automate reminder emails over the manual committee chain. | **ID:** Otomatiskan email pengingat di rantai email komite manual.
  - _Rationale EN_: Reminder emails fail to address fragmented approvals, missing SLAs, and unstructured handoffs.
  - _Rationale ID_: Email pengingat belum menata alur persetujuan terfragmentasi, SLA komite, dan serah terima terstruktur.

- **Explanation (EN)**: Analyze Current State (BABOK 6.1) prevents expensive "solution-in-search-of-a-problem" purchases by identifying true root causes across people, processes, policies, and technology.
- **Explanation (ID)**: Analyze Current State mencegah pemborosan pembelian solusi keliru dengan menelusuri akar masalah lintas proses, kebijakan, dan teknologi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0023 — Strategy Analysis | L2 (Apply / conceptual)

- **EN Stem**: An executive charter states the project goal as "Dramatically modernize customer onboarding and boost satisfaction." Which rewrite converts this into an actionable Future State business objective per BABOK?
- **ID Stem**: Piagam eksekutif menyatakan tujuan proyek sebagai "Memodernisasi onboarding pelanggan secara drastis dan meningkatkan kepuasan." Rumusan ulang mana yang mengubahnya menjadi tujuan bisnis Future State yang terukur menurut BABOK?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 6 — Define Future State | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Write 250 user stories for onboarding screens by Friday. | **ID:** Menulis 250 user story untuk layar onboarding sebelum hari Jumat.
  - _Rationale EN_: Activity metric, not a business outcome objective.
  - _Rationale ID_: Metrik aktivitas BA, bukan tujuan bisnis.
- [KEY] `opt_1`: **EN:** Cut median onboarding under 15 min and lift CSAT to ≥85% within 6 months. | **ID:** Pangkas median onboarding di bawah 15 menit dan naikkan CSAT ≥85% dalam 6 bulan.
  - _Rationale EN_: Correct: Specific, Measurable baseline/target, Achievable, Relevant, and Time-bounded.
  - _Rationale ID_: Benar: Spesifik, terukur dengan baseline dan target jelas, relevan, serta berbatas waktu.
- [   ] `opt_2`: **EN:** Deploy a modern React portal using microservices on Kubernetes by Q4. | **ID:** Meluncurkan portal React modern berbasis microservices di Kubernetes pada Q4.
  - _Rationale EN_: Describes technical implementation output rather than measurable business outcome.
  - _Rationale ID_: Menjelaskan implementasi teknis, bukan hasil bisnis terukur.
- [   ] `opt_3`: **EN:** Improve onboarding efficiency and customer goodwill significantly across all regional branches next fiscal year. | **ID:** Meningkatkan efisiensi onboarding dan kesan baik pelanggan secara signifikan di seluruh cabang regional tahun anggaran depan.
  - _Rationale EN_: "Significantly" and "goodwill" lack numeric baselines and objective acceptance thresholds.
  - _Rationale ID_: "Signifikan" dan "kesan baik" tidak memiliki angka dasar maupun ambang keberhasilan objektif.

- **Explanation (EN)**: Define Future State (BABOK 6.2) converts broad strategic intent into SMART business goals and objectives so solution options and post-launch value can be evaluated objectively.
- **Explanation (ID)**: Define Future State mengubah aspirasi umum menjadi tujuan bisnis SMART yang terukur agar evaluasi solusi dan manfaat pasca-rilis objektif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0024 — Strategy Analysis | L3 (Analyze / situational_judgment)

- **EN Stem**: A logistics enterprise evaluates Option A (incremental API modernization over 9 months, low disruption, NPV $1.1M) versus Option B (simultaneous core ERP replacement in 6 months, high cultural disruption, NPV $1.4M if zero delays, -$900k if delayed). Leadership holds low risk tolerance due to peak holiday volume. What should the BA highlight under Assess Risks?
- **ID Stem**: Perusahaan logistik mengevaluasi Opsi A (modernisasi API bertahap 9 bulan, gangguan rendah, NPV $1,1 juta) dibanding Opsi B (penggantian ERP inti serentak 6 bulan, gangguan budaya tinggi, NPV $1,4 juta jika mulus atau -$900 ribu jika terlambat). Pimpinan memiliki toleransi risiko rendah menjelang musim puncak. Apa yang harus disoroti BA pada Assess Risks?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 6 — Assess Risks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Defer cultural readiness evaluation to HR post-go-live so Strategy Analysis compares software license costs only. | **ID:** Menyerahkan evaluasi kesiapan budaya ke HR pasca-rilis agar Strategy Analysis hanya membandingkan biaya lisensi.
  - _Rationale EN_: Organizational readiness and transition disruption are core components of BABOK Strategy Analysis.
  - _Rationale ID_: Kesiapan organisasi dan gangguan transisi adalah bagian inti Strategy Analysis dalam BABOK.
- [   ] `opt_1`: **EN:** Add dedicated change-management training to Option B’s budget without re-evaluating peak holiday cutover exposure. | **ID:** Menambahkan anggaran pelatihan change management ke Opsi B tanpa meninjau ulang paparan cutover musim puncak.
  - _Rationale EN_: Training mitigates user friction but does not eliminate structural cutover exposure during peak volume.
  - _Rationale ID_: Pelatihan membantu adopsi pengguna, namun tidak meniadakan risiko gangguan sistemik saat volume puncak.
- [KEY] `opt_2`: **EN:** Option B’s downside risk conflicts with low risk tolerance, favoring Option A. | **ID:** Risiko penurunan Opsi B bertentangan dengan toleransi rendah, mengunggulkan Opsi A.
  - _Rationale EN_: Correct: Assess Risks connects likelihood, consequence magnitude, and organizational risk tolerance.
  - _Rationale ID_: Benar: Assess Risks mengaitkan probabilitas, besaran dampak negatif, dan selera risiko organisasi.
- [   ] `opt_3`: **EN:** Recommend Option B solely on its $1.4M upside NPV while treating delay risk as an external project-schedule issue. | **ID:** Merekomendasikan Opsi B berdasarkan NPV $1,4 juta sambil menempatkan risiko keterlambatan sebagai isu jadwal terpisah.
  - _Rationale EN_: Separating negative financial exposure from Strategy Analysis hides the-$900k peak-season risk.
  - _Rationale ID_: Memisahkan risiko finansial dari Strategy Analysis menutupi potensi kerugian -$900 ribu pada musim puncak.

- **Explanation (EN)**: Assess Risks (BABOK 6.3) evaluates negative consequences, likelihood, mitigation feasibility, and enterprise risk tolerance to guide rational change strategy.
- **Explanation (ID)**: Assess Risks menilai kemungkinan, dampak kerugian, kesiapan organisasi, dan toleransi risiko untuk mendukung keputusan strategi perubahan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0025 — Strategy Analysis | L2 (Apply / situational_judgment)

- **EN Stem**: To migrate 500,000 active savings accounts from a legacy mainframe to a new cloud core without halting daily ATM transactions, the BA designs a 3-month "dual-run shadow reconciliation" phase for 10% customer cohorts before full cutover. What BABOK concept does this illustrate?
- **ID Stem**: Untuk memigrasi 500.000 rekening tabungan aktif dari mainframe lama ke core cloud baru tanpa menghentikan transaksi ATM harian, BA merancang fase "rekonsiliasi bayangan paralel" selama 3 bulan per kelompok 10% nasabah sebelum cutover penuh. Konsep BABOK apa yang digambarkan di sini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 6 — Define Change Strategy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Scope Creep—adding unrequested temporary reconciliation screens. | **ID:** Scope Creep—menambahkan layar rekonsiliasi sementara yang tidak diminta.
  - _Rationale EN_: Planned transition states are essential strategic controls, not uncontrolled scope creep.
  - _Rationale ID_: Transition state terencana adalah kontrol strategis penting, bukan scope creep.
- [   ] `opt_1`: **EN:** Gold Plating—over-engineering banking stability unnecessarily. | **ID:** Gold Plating—rekayasa stabilitas perbankan yang berlebihan.
  - _Rationale EN_: Protecting 500,000 live accounts is risk mitigation, not gold plating.
  - _Rationale ID_: Melindungi 500.000 rekening aktif adalah mitigasi risiko kritis.
- [   ] `opt_2`: **EN:** Solution Retirement—shutting down the new cloud core immediately. | **ID:** Solution Retirement—mematikan core cloud baru seketika.
  - _Rationale EN_: Describes decommissioning old systems, not bridging migration.
  - _Rationale ID_: Retirement adalah penutupan sistem lama, bukan strategi transisi migrasi.
- [KEY] `opt_3`: **EN:** Transition States within Define Change Strategy. | **ID:** Transition States dalam Define Change Strategy.
  - _Rationale EN_: Correct: Transition States explicitly plan temporary bridging architectures, dual-runs, and capability readiness.
  - _Rationale ID_: Benar: Transition States merancang arsitektur jembatan sementara yang aman menuju kondisi target.

- **Explanation (EN)**: Define Change Strategy (BABOK 6.4) maps Transition States—intermediate operating configurations, parallel runs, training waves, and exit criteria—whenever jumping directly to the Future State carries high operational risk.
- **Explanation (ID)**: Define Change Strategy merancang Transition States agar perpindahan ke kondisi masa depan berlangsung terkendali tanpa mengganggu layanan kritis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0026 — Strategy Analysis | L2 (Apply / analytical)

- **EN Stem**: A warehouse automation upgrade costs $180,000 upfront and yields net annual cash savings of $60,000 in Year 1, $80,000 in Year 2, and $100,000 in Year 3. What is the exact Payback Period?
- **ID Stem**: Peningkatan otomasi gudang memerlukan biaya awal $180.000 dan menghasilkan penghematan kas bersih sebesar $60.000 pada Tahun ke-1, $80.000 pada Tahun ke-2, dan $100.000 pada Tahun ke-3. Berapa tepatnya Payback Period proyek ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — Financial Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 2.4 years | **ID:** 2,4 tahun
  - _Rationale EN_: Correct: End of Year 2 cumulative = $140,000; remaining $40,000 / $100,000 in Year 3 = 0.4 -> 2.4 years.
  - _Rationale ID_: Benar: Akhir Tahun 2 terkumpul $140.000; sisa $40.000 / $100.000 pada Tahun 3 = 0,4 -> 2,4 tahun.
- [   ] `opt_1`: **EN:** 2.25 years | **ID:** 2,25 tahun
  - _Rationale EN_: Assumes uniform average inflow ($80,000/yr: 180/80 = 2.25) rather than actual Year 1–3 cash flow timing.
  - _Rationale ID_: Menggunakan rata-rata arus kas seragam, bukan jadwal arus kas tahunan sebenarnya.
- [   ] `opt_2`: **EN:** 3.0 years | **ID:** 3,0 tahun
  - _Rationale EN_: At end of Year 3 cumulative inflow is $240,000, already $60,000 past breakeven.
  - _Rationale ID_: Pada akhir Tahun 3 total arus kas sudah $240.000, melewati titik impas.
- [   ] `opt_3`: **EN:** 1.8 years | **ID:** 1,8 tahun
  - _Rationale EN_: Divides $180,000 by Year 3 cash flow ($100,000) ignoring lower Year 1–2 savings.
  - _Rationale ID_: Membagi $180.000 langsung dengan arus kas Tahun 3.

- **Explanation (EN)**: Cumulative recovery: Year 1 = $60,000; Year 2 = $60,000 + $80,000 = $140,000. Remaining $40,000 recovered in Year 3 ($100,000): 40,000 / 100,000 = 0.4 years. Total Payback = 2.4 years.
- **Explanation (ID)**: Akumulasi Tahun 1 = $60.000; Tahun 2 = $140.000; sisa $40.000 tertutup di Tahun 3 ($40.000/$100.000 = 0,4 tahun) sehingga Payback = 2,4 tahun.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0027 — Strategy Analysis | L1 (Understand / conceptual)

- **EN Stem**: A company decides to transition from business-hours email support to 24/7 instant digital resolution. Beyond deploying live-chat software, what must Strategy Analysis assess in the capability gap analysis?
- **ID Stem**: Sebuah perusahaan memutuskan beralih dari dukungan email jam kerja menjadi penyelesaian digital instan 24/7. Selain meluncurkan perangkat lunak live-chat, apa yang wajib dinilai dalam analisis kesenjangan kapabilitas Strategy Analysis?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 6 & Ch. 10 — Capability Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Only printing new wall posters after the chat widget launches. | **ID:** Hanya mencetak poster dinding baru setelah widget chat diluncurkan.
  - _Rationale EN_: Superficial communications cannot substitute for operational capability design.
  - _Rationale ID_: Poster tidak menggantikan desain operasional shift dan SLA.
- [KEY] `opt_1`: **EN:** Shift staffing, training, escalation, SLA policy, and compliance. | **ID:** Staf shift, pelatihan, eskalasi, kebijakan SLA, dan kepatuhan.
  - _Rationale EN_: Correct: Enterprise capability spans People, Process, Policy, Information, and Technology.
  - _Rationale ID_: Benar: Kapabilitas bisnis mencakup Manusia, Proses, Kebijakan, Informasi, dan Teknologi.
- [   ] `opt_2`: **EN:** Only the server RAM and CSS theme color of the chat widget. | **ID:** Hanya kapasitas RAM server dan warna tema CSS widget chat.
  - _Rationale EN_: Purely technical details ignore operational readiness.
  - _Rationale ID_: Detail teknis semata mengabaikan kesiapan operasional 24/7.
- [   ] `opt_3`: **EN:** Only the software vendor’s stock ticker price. | **ID:** Hanya harga saham vendor perangkat lunak.
  - _Rationale EN_: Irrelevant to internal capability gaps.
  - _Rationale ID_: Tidak relevan dengan kesenjangan kapabilitas internal.

- **Explanation (EN)**: BABOK Capability Analysis evaluates every dimension required to deliver a future outcome—organization structure, skills, processes, policies, data, and technology.
- **Explanation (ID)**: Analisis kapabilitas BABOK mencakup struktur organisasi, keterampilan SDM, proses kerja, kebijakan, data, dan teknologi secara menyeluruh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0028 — Strategy Analysis | L1 (Understand / conceptual)

- **EN Stem**: When drafting a Business Case and Solution Scope statement, what does "Solution Scope" specifically establish?
- **ID Stem**: Saat menyusun Business Case dan pernyataan Solution Scope, apa yang secara spesifik ditetapkan oleh "Solution Scope"?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 6 — Define Change Strategy: Solution Scope | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A fixed list of every SQL table index before discovery begins. | **ID:** Daftar tetap setiap indeks tabel SQL sebelum penemuan kebutuhan dimulai.
  - _Rationale EN_: Low-level physical database indices belong to technical design, not Solution Scope.
  - _Rationale ID_: Indeks tabel fisik masuk ranah desain teknis rinci.
- [   ] `opt_1`: **EN:** The personal vacation schedule of the BA team. | **ID:** Jadwal cuti pribadi tim analis bisnis.
  - _Rationale EN_: Resource calendars belong to project scheduling, not Solution Scope.
  - _Rationale ID_: Kalender cuti masuk jadwal proyek, bukan Solution Scope.
- [KEY] `opt_2`: **EN:** Capabilities, processes, org changes, and boundaries meeting the need. | **ID:** Kapabilitas, proses, perubahan organisasi, dan batas pemenuh kebutuhan.
  - _Rationale EN_: Correct: Solution scope spans business + technology boundaries realizing the future state.
  - _Rationale ID_: Benar: Solution scope mencakup batas kapabilitas bisnis dan teknologi yang mewujudkan kondisi masa depan.
- [   ] `opt_3`: **EN:** Individual developer Git commit rules and IDE color themes. | **ID:** Aturan commit Git individu pengembang dan tema warna IDE.
  - _Rationale EN_: Engineering workspace details are outside Solution Scope.
  - _Rationale ID_: Detail ruang kerja pengembang bukan cakupan Solution Scope.

- **Explanation (EN)**: Solution Scope defines the capabilities and boundaries of the change (software, processes, policies, training) needed to achieve the Future State.
- **Explanation (ID)**: Solution Scope menetapkan batas kapabilitas perubahan (perangkat lunak, proses, kebijakan, pelatihan) untuk mencapai kondisi masa depan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0029 — RADD | L1 (Understand / conceptual)

- **EN Stem**: "Migrate 12 years of closed policy records from the legacy AS/400 archive into the new cloud ledger and train 140 underwriters prior to cutover." Under BABOK’s requirements classification schema, what type of requirement is this?
- **ID Stem**: "Migrasikan 12 tahun catatan polis tertutup dari arsip AS/400 lama ke buku besar cloud baru serta latih 140 underwriter sebelum cutover." Menurut skema klasifikasi kebutuhan BABOK, jenis kebutuhan apakah ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 2 — Requirements Classification Schema | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Non-Functional Quality-of-Service Requirement for ongoing runtime. | **ID:** Non-Functional Requirement kualitas layanan untuk operasi jangka panjang.
  - _Rationale EN_: NFRs govern ongoing system attributes (latency, security, availability), not one-time migration.
  - _Rationale ID_: NFR mengatur kualitas operasi berkelanjutan, bukan migrasi sekali jalan.
- [   ] `opt_1`: **EN:** Business Requirement defining long-term corporate ROI goals. | **ID:** Business Requirement yang menetapkan target ROI korporat jangka panjang.
  - _Rationale EN_: Business requirements state high-level organizational goals/outcomes.
  - _Rationale ID_: Business requirement menyatakan tujuan strategis organisasi.
- [   ] `opt_2`: **EN:** Post-Implementation Retirement Requirement. | **ID:** Kebutuhan Penutupan Pasca-Implementasi.
  - _Rationale EN_: Not a standard BABOK requirement classification.
  - _Rationale ID_: Bukan kategori klasifikasi kebutuhan resmi BABOK.
- [KEY] `opt_3`: **EN:** Transition Requirement for moving from current to future state. | **ID:** Transition Requirement untuk berpindah dari kondisi kini ke masa depan.
  - _Rationale EN_: Correct: Data conversion, historical migration, and cutover training are classic Transition Requirements.
  - _Rationale ID_: Benar: Migrasi data historis dan pelatihan cutover adalah Transition Requirement yang tidak dibutuhkan lagi setelah transisi selesai.

- **Explanation (EN)**: BABOK defines four core requirement classifications: Business, Stakeholder, Solution (Functional + Non-Functional), and Transition (temporary capabilities needed only during transition).
- **Explanation (ID)**: BABOK mengklasifikasikan kebutuhan menjadi Business, Stakeholder, Solution (Fungsional & Non-Fungsional), dan Transition (kebutuhan sementara saat perpindahan).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0030 — RADD | L2 (Apply / situational_judgment)

- **EN Stem**: A stakeholder writes: "The mobile loan calculator must be fast and always available." Why fails verification, and which revision meets BABOK/ISO 29148 quality criteria?
- **ID Stem**: Seorang pemangku kepentingan menulis: "Kalkulator pinjaman seluler harus cepat dan selalu tersedia." Mengapa pernyataan ini gagal verifikasi, dan revisi mana yang memenuhi standar kualitas BABOK/ISO 29148?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 7 — Verify Requirements / NFRs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Set measurable targets: "p95 latency ≤ 250 ms at 1,500 req/s; 99.95% monthly uptime." | **ID:** Tetapkan target terukur: "latensi p95 ≤ 250 ms pada 1.500 req/s; uptime bulanan 99,95%."
  - _Rationale EN_: Correct: Makes performance and availability atomic, unambiguous, and objectively testable.
  - _Rationale ID_: Benar: Menjadikan performa dan ketersediaan spesifik, tidak ambigu, dan dapat diuji secara objektif.
- [   ] `opt_1`: **EN:** "The loan calculator shall respond promptly during business hours." | **ID:** "Kalkulator pinjaman harus merespons sigap selama jam kerja."
  - _Rationale EN_: "Promptly" remains subjective and untestable without a numeric latency bound and load profile.
  - _Rationale ID_: "Secara sigap" tetap subjektif dan tidak teruji tanpa batas waktu dan beban terukur.
- [   ] `opt_2`: **EN:** "Developers shall optimize SQL queries and caching for speed." | **ID:** "Pengembang wajib mengoptimalkan kueri SQL dan cache."
  - _Rationale EN_: Prescribes technical design mechanisms without stating verifiable service-level thresholds.
  - _Rationale ID_: Menetapkan mekanisme implementasi teknis tanpa angka ambang layanan yang dapat diuji.
- [   ] `opt_3`: **EN:** "The system shall achieve enterprise Tier-1 reliability." | **ID:** "Sistem wajib mencapai keandalan setara kelas Tier-1."
  - _Rationale EN_: "Tier-1 reliability" is ambiguous unless explicitly mapped to quantified uptime percentages and measurement windows.
  - _Rationale ID_: "Kelas Tier-1" masih ambigu jika tidak didefinisikan dengan persentase uptime dan periode ukur spesifik.

- **Explanation (EN)**: Per BABOK Ch. 7 (Verify Requirements) and ISO/IEC/IEEE 29148, requirements—especially NFRs—must be unambiguous, measurable, feasible, and testable.
- **Explanation (ID)**: Menurut BABOK Bab 7 dan ISO/IEC/IEEE 29148, kebutuhan non-fungsional wajib dirumuskan secara terukur, realistis, dan dapat diuji.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0031 — RADD | L1 (Understand / conceptual)

- **EN Stem**: In a BPMN 2.0 loan origination diagram, once an application is submitted, BOTH "Automated Credit Scoring" and "Sanctions List Screening" execute simultaneously, and the loan officer review cannot start until BOTH finish. Which gateway type handles both the split and the join?
- **ID Stem**: Dalam diagram BPMN 2.0 pengajuan kredit, setelah formulir masuk, proses "Penilaian Kredit Otomatis" dan "Penyaringan Daftar Sanksi" berjalan bersamaan, dan tinjauan analis kredit tidak boleh dimulai sebelum KEDUANYA selesai. Tipe gateway mana yang menangani pemisahan dan penggabungan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Process Modeling & Gateways | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Terminate End Event—ending the process immediately after submission. | **ID:** Terminate End Event—menghentikan seluruh proses segera setelah pengajuan.
  - _Rationale EN_: Terminate stops the workflow rather than splitting/joining parallel tasks.
  - _Rationale ID_: Terminate menghentikan proses, bukan memecah dan menggabungkan cabang.
- [KEY] `opt_1`: **EN:** Parallel Gateway (AND / +). | **ID:** Parallel Gateway (AND / +).
  - _Rationale EN_: Correct: Parallel (+) gateway triggers concurrent branches and waits for all incoming paths at the join.
  - _Rationale ID_: Benar: Gateway Paralel (+) menjalankan cabang bersamaan dan menunggu seluruh cabang selesai saat penggabungan.
- [   ] `opt_2`: **EN:** Exclusive Gateway (XOR / ×)—selecting only one branch based on a single condition. | **ID:** Exclusive Gateway (XOR / ×)—hanya memilih satu cabang berdasarkan satu kondisi.
  - _Rationale EN_: XOR executes strictly one mutually exclusive path, not both simultaneously.
  - _Rationale ID_: XOR hanya memilih satu jalur, tidak menjalankan keduanya bersamaan.
- [   ] `opt_3`: **EN:** Event-Based Gateway—waiting exclusively for an external timer cancellation. | **ID:** Event-Based Gateway—menunggu satu peristiwa eksternal semata.
  - _Rationale EN_: Event-based gateways race between mutually exclusive events.
  - _Rationale ID_: Event-based gateway memilih jalur berdasarkan peristiwa mana yang terjadi lebih dulu.

- **Explanation (EN)**: In OMG BPMN 2.0, the Parallel Gateway (`+`) forks unconditional concurrent flows and acts as a synchronization join waiting until all incoming branches arrive.
- **Explanation (ID)**: Dalam OMG BPMN 2.0, Parallel Gateway (`+`) menjalankan cabang secara serentak dan menyinkronkan seluruh cabang pada titik penggabungan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0032 — RADD | L2 (Apply / conceptual)

- **EN Stem**: In a banking logical data model, a Customer can own multiple Accounts, and each Joint Account can be owned by multiple Customers—with each link carrying an ownership role ("Primary" vs. "Beneficiary") and effective date. How should this be modeled in an Entity-Relationship Diagram (ERD)?
- **ID Stem**: Dalam model data logis perbankan, satu Nasabah dapat memiliki banyak Rekening, dan satu Rekening Gabungan dapat dimiliki oleh banyak Nasabah—dengan tiap tautan memiliki atribut peran ("Utama" vs. "Penerima Manfaat") dan tanggal berlaku. Bagaimana ini dimodelkan di ERD?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — Data Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Store comma-separated Customer IDs inside one text field on Account. | **ID:** Menyimpan daftar ID Nasabah dipisahkan koma dalam satu kolom teks di Rekening.
  - _Rationale EN_: Comma-delimited lists violate atomicity (1NF) and break foreign-key integrity.
  - _Rationale ID_: Daftar dipisah koma melanggar atomisitas 1NF dan merusak integritas referensi.
- [   ] `opt_1`: **EN:** Merge Customer and Account into one single flat table. | **ID:** Menggabungkan Nasabah dan Rekening menjadi satu tabel datar tunggal.
  - _Rationale EN_: Causes severe update anomalies and data duplication.
  - _Rationale ID_: Menimbulkan anomali pembaruan dan duplikasi data besar.
- [KEY] `opt_2`: **EN:** Create an associative entity (AccountOwnership) linking Customer and Account. | **ID:** Tambahkan entitas asosiatif (AccountOwnership) penghubung Nasabah dan Rekening.
  - _Rationale EN_: Correct: Resolving M:N with an associative entity normalizes the model and cleanly holds link attributes.
  - _Rationale ID_: Benar: Entitas asosiatif menormalisasi relasi banyak-ke-banyak dan menyimpan atribut khusus tautan tersebut.
- [   ] `opt_3`: **EN:** Create 10 duplicate columns (`Customer_1` through `Customer_10`) inside the Account table. | **ID:** Membuat 10 kolom duplikat (`Customer_1` hingga `Customer_10`) di dalam tabel Rekening.
  - _Rationale EN_: Repeating groups violate First Normal Form (1NF) and impose artificial caps.
  - _Rationale ID_: Kelompok berulang melanggar Bentuk Normal Pertama (1NF) dan membatasi jumlah pemilik.

- **Explanation (EN)**: In relational logical data modeling (BABOK 10.15), Many-to-Many relationships—especially those carrying attributes like ownership role—are resolved via an associative/junction entity.
- **Explanation (ID)**: Dalam pemodelan data logis, relasi banyak-ke-banyak—terutama yang memiliki atribut hubungan—dinormalisasi menggunakan entitas asosiatif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0033 — RADD | L3 (Analyze / analytical)

- **EN Stem**: An insurance underwriting rule evaluates three independent conditions: Applicant Age Tier (3 options: Young, Mid, Senior), Driving History (2 options: Clean, Claims), and Vehicle Type (2 options: Standard, EV). To ensure a complete Decision Table with zero missing combinations and no overlapping rule conflicts, how many distinct condition combinations must be accounted for?
- **ID Stem**: Aturan underwriting asuransi mengevaluasi tiga kondisi independen: Kelompok Usia (3 opsi: Muda, Menengah, Senior), Riwayat Mengemudi (2 opsi: Bersih, Pernah Klaim), dan Tipe Kendaraan (2 opsi: Standar, EV). Untuk menjamin Decision Table lengkap tanpa celah kombinasi, berapa banyak kombinasi kondisi unik yang harus diperhitungkan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — Decision Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 7 combinations (3 + 2 + 2) | **ID:** 7 kombinasi (3 + 2 + 2)
  - _Rationale EN_: Adds condition options instead of multiplying across dimensions.
  - _Rationale ID_: Menjumlahkan jumlah opsi alih-alih mengalikan antar kondisi.
- [   ] `opt_1`: **EN:** 6 combinations (3 × 2) | **ID:** 6 kombinasi (3 × 2)
  - _Rationale EN_: Omits the third condition (Vehicle Type).
  - _Rationale ID_: Melupakan dimensi kondisi ketiga (Tipe Kendaraan).
- [   ] `opt_2`: **EN:** 24 combinations (3 × 2 × 2 × 2) | **ID:** 24 kombinasi (3 × 2 × 2 × 2)
  - _Rationale EN_: Multiplies by an extra non-existent binary condition.
  - _Rationale ID_: Mengalikan kondisi biner tambahan yang tidak ada.
- [KEY] `opt_3`: **EN:** 12 combinations (3 × 2 × 2) | **ID:** 12 kombinasi (3 × 2 × 2)
  - _Rationale EN_: Correct: Cartesian count of condition states = 3 × 2 × 2 = 12 distinct rules before table compression/don’t-care consolidation.
  - _Rationale ID_: Benar: Jumlah kombinasi kondisi = 3 × 2 × 2 = 12 kombinasi aturan sebelum penyederhanaan.

- **Explanation (EN)**: Checking Decision Table completeness multiplies the number of mutually exclusive states across all input conditions (3 × 2 × 2 = 12), ensuring no edge case falls through unhandled.
- **Explanation (ID)**: Pemeriksaan kelengkapan Decision Table mengalikan jumlah status tiap kondisi (3 × 2 × 2 = 12) agar tidak ada kombinasi kasus yang terlewat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0034 — RADD | L2 (Apply / situational_judgment)

- **EN Stem**: A product backlog contains one story titled: "As an admin, I want complete user account management so everything works." Developers say it takes 3 months and cannot be tested cleanly. Which improvement follows INVEST principles?
- **ID Stem**: Sebuah product backlog berisi satu story berjudul: "Sebagai admin, saya ingin manajemen akun pengguna lengkap agar semuanya berjalan." Developers menyatakan ini butuh 3 bulan dan sulit diuji. Perbaikan mana yang mengikuti prinsip INVEST?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — User Stories & Acceptance Criteria | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Split into small independent vertical stories with Given-When-Then acceptance criteria. | **ID:** Pecah menjadi story vertikal kecil independen dengan kriteria Given-When-Then.
  - _Rationale EN_: Correct: Satisfies Small, Independent, Valuable, Estimable, and Testable criteria.
  - _Rationale ID_: Benar: Memenuhi kriteria Small, Independent, Valuable, Estimable, dan Testable (INVEST).
- [   ] `opt_1`: **EN:** Keep it as one 3-month epic inside a single two-week Sprint. | **ID:** Mempertahankannya sebagai satu epic 3 bulan di dalam satu Sprint dua minggu.
  - _Rationale EN_: Fails Small and Estimable; cannot finish inside a Sprint.
  - _Rationale ID_: Gagal pada aspek Small dan Estimable.
- [   ] `opt_2`: **EN:** Split it horizontally into "Build User DB Schema", "Build Admin API", and "Build Admin UI". | **ID:** Memecahnya secara horizontal menjadi "Buat Skema DB", "Buat API Admin", dan "Buat UI Admin".
  - _Rationale EN_: Technical layer splits deliver zero standalone user value (violates Valuable/Independent).
  - _Rationale ID_: Pemecahan lapisan teknis tidak menghasilkan nilai pengguna secara mandiri.
- [   ] `opt_3`: **EN:** Remove acceptance criteria so testers decide behavior freely after coding. | **ID:** Menghapus kriteria penerimaan agar penguji menentukan perilaku sistem secara bebas setelah pengkodean.
  - _Rationale EN_: Violates Testable.
  - _Rationale ID_: Melanggar aspek Testable.

- **Explanation (EN)**: Effective user stories follow INVEST and pair concise user-value narratives with unambiguous Given/When/Then scenarios.
- **Explanation (ID)**: User story yang baik memenuhi prinsip INVEST dan dilengkapi kriteria penerimaan teruji seperti Given-When-Then.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0035 — RADD | L2 (Apply / conceptual)

- **EN Stem**: An e-commerce platform experienced bugs where canceled orders were accidentally shipped and refunded twice. Which requirements analysis model explicitly defines valid statuses, allowed transitions, trigger events, and guard rules for an Order object?
- **ID Stem**: Sebuah platform e-commerce mengalami bug di mana pesanan yang sudah dibatalkan tidak sengaja dikirim dan dikembalikan dananya dua kali. Model analisis kebutuhan mana yang secara eksplisit mendefinisikan status sah, transisi yang diizinkan, pemicu, dan aturan penjaga (guard) bagi objek Pesanan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — State Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Gantt Chart listing team holiday dates. | **ID:** Gantt Chart yang mencantumkan tanggal libur tim.
  - _Rationale EN_: Gantt charts track schedules, not software object lifecycles.
  - _Rationale ID_: Gantt chart melacak jadwal, bukan status objek.
- [KEY] `opt_1`: **EN:** State Diagram mapping valid statuses, triggers, and guard rules. | **ID:** Diagram Status (State Diagram) pemeta status sah, pemicu, dan penjaga.
  - _Rationale EN_: Correct: State diagrams catch illegal transitions (e.g., Canceled -> Shipped) before coding.
  - _Rationale ID_: Benar: State diagram mendeteksi transisi status ilegal sejak tahap perancangan.
- [   ] `opt_2`: **EN:** Organization Chart showing HR reporting lines. | **ID:** Bagan Organisasi yang menampilkan garis pelaporan HR.
  - _Rationale EN_: Org charts show human reporting hierarchies, not object lifecycle states.
  - _Rationale ID_: Bagan organisasi memetakan struktur SDM, bukan siklus status objek.
- [   ] `opt_3`: **EN:** SWOT Matrix comparing external market competitors. | **ID:** Matriks SWOT yang membandingkan kompetitor pasar eksternal.
  - _Rationale EN_: SWOT evaluates strategic positioning, not transactional state transitions.
  - _Rationale ID_: SWOT mengevaluasi posisi strategis, bukan transisi status transaksi.

- **Explanation (EN)**: State Modeling (BABOK 10.44 / UML State Machine) prevents invalid state bugs by explicitly specifying valid states, events, guard conditions, and disallowed transitions.
- **Explanation (ID)**: Pemodelan Status (State Machine) mencegah bug transisi status ilegal dengan mendefinisikan kondisi penjaga dan alur antar status secara ketat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0036 — RADD | L1 (Understand / conceptual)

- **EN Stem**: A checkout design document describes only the ideal "happy path" where a credit card succeeds immediately, omitting network timeouts, insufficient funds, and OTP cancellation. In Use Case specification, where belong these failure paths?
- **ID Stem**: Dokumen desain checkout hanya menjelaskan "jalur ideal" saat kartu kredit langsung berhasil, namun mengabaikan timeout jaringan, saldo kurang, dan pembatalan OTP. Dalam spesifikasi Use Case, di bagian mana jalur kegagalan tersebut dicatat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — Use Cases and Scenarios | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Business Requirements Context Diagram and Enterprise Scope Statement. | **ID:** Diagram Konteks Kebutuhan Bisnis dan Pernyataan Ruang Lingkup Perusahaan.
  - _Rationale EN_: Context diagrams show external system boundaries rather than transactional timeout recovery steps.
  - _Rationale ID_: Diagram konteks memetakan batas sistem eksternal, bukan langkah pemulihan transaksi saat gagal.
- [   ] `opt_1`: **EN:** Use Case Preconditions and Actor Trigger Definitions section. | **ID:** Bagian Prasyarat (Preconditions) dan Definisi Pemicu Aktor Use Case.
  - _Rationale EN_: Preconditions state what must hold true before a use case starts, whereas runtime failures belong in Alternate/Exception Flows.
  - _Rationale ID_: Preconditions menyatakan kondisi awal sebelum skenario berjalan, bukan penanganan galat saat eksekusi.
- [KEY] `opt_2`: **EN:** Alternate and Exception Flows paired with recovery Postconditions. | **ID:** Alur Alternatif dan Pengecualian disertai Postconditions pemulihan.
  - _Rationale EN_: Correct: Robust Use Cases capture deviations and error recovery explicitly.
  - _Rationale ID_: Benar: Use Case yang lengkap merinci penyimpangan dan pemulihan kesalahan secara eksplisit.
- [   ] `opt_3`: **EN:** Non-Functional Availability Targets inside the System Architecture Addendum. | **ID:** Target Ketersediaan Non-Fungsional pada Adendum Arsitektur Sistem.
  - _Rationale EN_: Availability SLAs express aggregate uptime targets, not step-by-step functional error handling in a Use Case.
  - _Rationale ID_: Target SLA ketersediaan mengatur keandalan agregat, bukan alur fungsional penolakan kartu atau pembatalan OTP.

- **Explanation (EN)**: Use Cases (BABOK 10.47) ensure completeness by documenting Main Flows alongside Alternate (valid variations) and Exception (error/failure) Flows and Postconditions.
- **Explanation (ID)**: Use Case memastikan kelengkapan skenario melalui Alur Utama, Alur Alternatif, Alur Pengecualian, serta Postconditions.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0037 — RADD | L3 (Analyze / situational_judgment)

- **EN Stem**: To specify an automated customs-duty assessment engine without ambiguity, a Senior BA combines an Entity-Relationship diagram, a Decision Table for tariff exemptions, and a BPMN process flow. Why use multiple complementary models?
- **ID Stem**: Untuk merinci mesin penilaian bea masuk otomatis tanpa ambiguitas, seorang BA Senior memadukan diagram Entitas-Relasi, Decision Table untuk pengecualian tarif, dan alur proses BPMN. Mengapa menggunakan beberapa model yang saling melengkapi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 7 — Specify and Model Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** To double document page counts for billing purposes. | **ID:** Untuk menggandakan jumlah halaman dokumen demi penagihan.
  - _Rationale EN_: Modeling aims at clarity and defect prevention, not page bloat.
  - _Rationale ID_: Pemodelan bertujuan mencegah ambiguitas, bukan memperbanyak halaman.
- [   ] `opt_1`: **EN:** Because BABOK prohibits writing any text explanations alongside diagrams. | **ID:** Karena BABOK melarang penulisan penjelasan teks di samping diagram.
  - _Rationale EN_: Text specifications and visual models complement each other.
  - _Rationale ID_: Spesifikasi teks dan diagram visual saling melengkapi.
- [   ] `opt_2`: **EN:** So backend developers and UX designers never need to talk to each other. | **ID:** Agar pengembang backend dan desainer UX tidak perlu berkomunikasi.
  - _Rationale EN_: Models facilitate—never replace—team collaboration.
  - _Rationale ID_: Model memfasilitasi kolaborasi, bukan menggantikannya.
- [KEY] `opt_3`: **EN:** Each model checks a distinct view—catching gaps missed by text alone. | **ID:** Tiap model menyoroti sudut pandang berbeda untuk menangkap celah sejak dini.
  - _Rationale EN_: Correct: Cross-checking Data, Process, and Rules models uncovers missing fields, dead rules, and unhandled states.
  - _Rationale ID_: Benar: Memadukan perspektif Data, Proses, dan Aturan menyingkap celah yang tersembunyi bila hanya memakai satu format.

- **Explanation (EN)**: BABOK Ch. 7 (Specify and Model Requirements) uses complementary views (People/Roles, Process, Data, Rules, Interfaces) because cross-validation exposes inconsistencies early.
- **Explanation (ID)**: BABOK Bab 7 menganjurkan pemodelan lintas perspektif (Proses, Data, Aturan, Antarmuka) agar inkonsistensi ditemukan sebelum pengkodean.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0038 — RADD | L4 (Evaluate / situational_judgment)

- **EN Stem**: While assembling the overall Requirements Architecture for a hospital command center, you notice Security specified "force session timeout after 5 minutes of inactivity," whereas Clinical Ops specified "keep live ER triage wallboards continuously visible for 12-hour shifts without login prompts." What should you do?
- **ID Stem**: Saat menyusun Arsitektur Kebutuhan pusat kendali rumah sakit, Anda mendapati tim Keamanan menulis "akhiri sesi otomatis setelah 5 menit tidak aktif," sedangkan Operasi Klinis menulis "tampilkan papan triase IGD terus-menerus selama shift 12 jam tanpa login ulang." Apa yang harus dilakukan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 7 — Define Requirements Architecture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Surface the conflict and separate read-only wallboard tokens from clinician timeouts. | **ID:** Angkat konflik dan pisahkan token wallboard baca-saja dari batas waktu terminal dokter.
  - _Rationale EN_: Correct: Define Requirements Architecture ensures all requirement subsets fit together cohesively without mutual contradiction.
  - _Rationale ID_: Benar: Arsitektur Kebutuhan memastikan seluruh himpunan kebutuhan saling selaras tanpa bertabrakan.
- [   ] `opt_1`: **EN:** Leave both contradictory requirements inside the backlog and let developers pick one randomly. | **ID:** Membiarkan kedua kebutuhan bertentangan itu di backlog agar pengembang memilih salah satunya secara acak.
  - _Rationale EN_: Contradictory requirements cause broken security or unusable ER operations.
  - _Rationale ID_: Kebutuhan bertentangan merusak keamanan atau operasional IGD.
- [   ] `opt_2`: **EN:** Delete Security’s timeout requirement quietly to keep ER displays unblocked. | **ID:** Menghapus syarat timeout Keamanan diam-diam agar layar IGD tidak terblokir.
  - _Rationale EN_: Weakens interactive workstation security.
  - _Rationale ID_: Melemahkan keamanan terminal interaktif.
- [   ] `opt_3`: **EN:** Force ER nurses to re-authenticate on overhead wallboards every 5 minutes during trauma surges. | **ID:** Memaksa perawat IGD login ulang di papan dinding atas setiap 5 menit saat kondisi darurat.
  - _Rationale EN_: Endangers clinical situational awareness.
  - _Rationale ID_: Membahayakan respons klinis darurat.

- **Explanation (EN)**: Define Requirements Architecture (BABOK 7.3) checks how all viewpoints, models, and NFRs fit together as a unified whole—reconciling tensions before design/implementation.
- **Explanation (ID)**: Define Requirements Architecture memastikan seluruh kebutuhan dari berbagai sudut pandang saling konsisten dan terpadu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0039 — RADD | L4 (Evaluate / situational_judgment)

- **EN Stem**: An enterprise needs a standard employee leave and attendance workflow with zero competitive differentiation. Internal build takes 9 months ($320k build + $80k/yr maintenance), while a configurable ISO-certified SaaS integrates via SSO/SCIM in 4 weeks ($45k/yr subscription). Which criteria should drive the BA’s design option recommendation?
- **ID Stem**: Sebuah perusahaan membutuhkan alur cuti dan absensi karyawan standar tanpa diferensiasi kompetitif. Pembangunan internal memakan 9 bulan ($320k bangun + $80k/thn rawat), sedangkan SaaS tersertifikasi ISO terintegrasi via SSO/SCIM dalam 4 minggu ($45k/thn). Kriteria apa yang harus mendasari rekomendasi opsi desain BA?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 7 — Define Design Options | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Select the vendor with the flashiest marketing video without security or integration review. | **ID:** Memilih vendor dengan video pemasaran paling menarik tanpa tinjauan keamanan atau integrasi.
  - _Rationale EN_: Unverified selection invites security/integration failures.
  - _Rationale ID_: Pemilihan tanpa tinjauan teknis memicu kegagalan integrasi dan keamanan.
- [KEY] `opt_1`: **EN:** Evaluate 5-year TCO, time-to-value, differentiation, and integration flexibility. | **ID:** Evaluasi TCO 5 tahun, waktu nilai, diferensiasi strategis, dan fleksibilitas integrasi.
  - _Rationale EN_: Correct: Evaluates Build vs Buy/Configure holistically on TCO and strategic differentiation.
  - _Rationale ID_: Benar: Membandingkan TCO dan diferensiasi strategis secara objektif antara bangun sendiri vs adopsi SaaS.
- [   ] `opt_2`: **EN:** Always build custom software in-house regardless of cost so developers gain practice. | **ID:** Selalu membangun perangkat lunak kustom di dalam perusahaan tanpa melihat biaya agar pengembang berlatih.
  - _Rationale EN_: Custom-building commodity HR tools wastes scarce engineering capital.
  - _Rationale ID_: Membangun sendiri sistem komoditas memboroskan kapasitas rekayasa bernilai tinggi.
- [   ] `opt_3`: **EN:** Choose solely by comparing Year-1 sticker price without checking 5-year TCO or data portability. | **ID:** Memilih semata dari harga tahun pertama tanpa memeriksa TCO 5 tahun maupun portabilitas data.
  - _Rationale EN_: Ignores multi-year lock-in and lifecycle expenses.
  - _Rationale ID_: Mengabaikan biaya siklus hidup multi-tahun dan risiko ketergantungan vendor.

- **Explanation (EN)**: Define Design Options (BABOK 7.4) evaluates alternative approaches (Build, Buy, Configure, Outsource) across TCO, speed, risk, and strategic differentiation.
- **Explanation (ID)**: Define Design Options mengevaluasi opsi desain berdasarkan TCO, kecepatan nilai, risiko, dan keunggulan strategis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0040 — RADD | L2 (Apply / analytical)

- **EN Stem**: A selection matrix weights Security (40%), Integration Fit (35%), and 3-Year TCO (25%). Vendor Alpha scores Security=9, Integration=6, TCO=8. Vendor Beta scores Security=7, Integration=9, TCO=8. Which vendor achieves the higher weighted score?
- **ID Stem**: Matriks seleksi memberi bobot Keamanan (40%), Kecocokan Integrasi (35%), dan TCO 3-Tahun (25%). Vendor Alpha memperoleh Keamanan=9, Integrasi=6, TCO=8. Vendor Beta memperoleh Keamanan=7, Integrasi=9, TCO=8. Vendor mana yang meraih skor berbobot lebih tinggi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 7 — Analyze Potential Value and Recommend Solution | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both tie at 8.00 unweighted average. | **ID:** Keduanya seri pada rata-rata tanpa bobot 8,00.
  - _Rationale EN_: Unweighted sums are 23 (Alpha) vs 24 (Beta)—neither ties unweighted nor weighted.
  - _Rationale ID_: Bahkan tanpa bobot pun tidak seri (23 vs 24).
- [   ] `opt_1`: **EN:** Vendor Alpha (8.10 vs. 7.95 for Vendor Beta) | **ID:** Vendor Alpha (8,10 dibanding 7,95 untuk Vendor Beta)
  - _Rationale EN_: Overstates Alpha’s weighted sum.
  - _Rationale ID_: Melebih-lebihkan total bobot Alpha.
- [KEY] `opt_2`: **EN:** Vendor Beta (7.95 vs. 7.70 for Vendor Alpha) | **ID:** Vendor Beta (7,95 dibanding 7,70 untuk Vendor Alpha)
  - _Rationale EN_: Correct: Alpha = 0.4(9) + 0.35(6) + 0.25(8) = 3.6 + 2.1 + 2.0 = 7.70. Beta = 0.4(7) + 0.35(9) + 0.25(8) = 2.8 + 3.15 + 2.0 = 7.95.
  - _Rationale ID_: Benar: Alpha = 3,6 + 2,1 + 2,0 = 7,70; Beta = 2,8 + 3,15 + 2,0 = 7,95.
- [   ] `opt_3`: **EN:** Vendor Alpha (7.70 vs. 7.50 for Vendor Beta) | **ID:** Vendor Alpha (7,70 dibanding 7,50 untuk Vendor Beta)
  - _Rationale EN_: Miscalculates Beta’s weighted Integration score.
  - _Rationale ID_: Salah menghitung skor berbobot Integrasi Beta.

- **Explanation (EN)**: Alpha = (9×0.40) + (6×0.35) + (8×0.25) = 3.60 + 2.10 + 2.00 = 7.70. Beta = (7×0.40) + (9×0.35) + (8×0.25) = 2.80 + 3.15 + 2.00 = 7.95.
- **Explanation (ID)**: Alpha = 3,60 + 2,10 + 2,00 = 7,70; Beta = 2,80 + 3,15 + 2,00 = 7,95. Maka Vendor Beta unggul.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0041 — RADD | L3 (Analyze / situational_judgment)

- **EN Stem**: A specification states: "The portal shall quickly generate an audit report and email or SMS the CFO when suspicious transactions occur." Which quality criteria from BABOK Verify Requirements does this single statement violate?
- **ID Stem**: Sebuah spesifikasi menulis: "Portal harus dengan cepat menghasilkan laporan audit serta mengirim email atau SMS ke CFO ketika transaksi mencurigakan terjadi." Kriteria kualitas mana dari BABOK Verify Requirements yang dilanggar pernyataan tunggal ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 7 — Verify Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Consistent and Validated audit consolidation only. | **ID:** Hanya konsolidasi audit Konsisten dan Tervalidasi.
  - _Rationale EN_: Bundling separate behaviors ("generate report", "email", "SMS") reduces testability rather than improving consistency.
  - _Rationale ID_: Menggabungkan tiga perilaku berbeda justru merusak ketajaman uji daripada menjaga konsistensi.
- [   ] `opt_1`: **EN:** Concise formatting because one clause saves space. | **ID:** Keringkasan saja karena satu klausa lebih singkat.
  - _Rationale EN_: Vague words ("quickly", "suspicious") and compound "and/or" options create ambiguity and untestable acceptance logic.
  - _Rationale ID_: Kata samar ("dengan cepat", "mencurigakan") dan kata sambung "atau" menimbulkan ambiguitas serta sulit diuji.
- [   ] `opt_2`: **EN:** Traceability solely by omitting a formal CFO sign-off date. | **ID:** Ketertelusuran semata karena tanggal persetujuan CFO belum ada.
  - _Rationale EN_: Metadata IDs belong to repository attributes; the textual defects here are vagueness, compound logic, and lack of test thresholds.
  - _Rationale ID_: ID metadata adalah atribut repositori; cacat teks di sini adalah ketidakjelasan, klausa majemuk, dan tidak teruji.
- [KEY] `opt_3`: **EN:** Atomic, Unambiguous, and Testable quality criteria. | **ID:** Kriteria kualitas Atomik, Tidak Ambigu, dan Dapat Diuji.
  - _Rationale EN_: Correct: Splitting and quantifying each rule makes requirements cleanly testable.
  - _Rationale ID_: Benar: Memecah dan mengkuantifikasi tiap aturan menjadikannya dapat diuji secara pasti.

- **Explanation (EN)**: BABOK Ch. 7 lists core quality characteristics: Atomic, Complete, Consistent, Concise, Feasible, Unambiguous, Testable, Prioritized, and Understandable.
- **Explanation (ID)**: BABOK Bab 7 menuntut kebutuhan bersifat Atomik, Lengkap, Konsisten, Ringkas, Layak, Tidak Ambigu, Dapat Diuji, Terprioritas, dan Mudah Dipahami.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0042 — RADD | L1 (Understand / conceptual)

- **EN Stem**: To specify the exact chronological order of webhook callbacks, idempotency tokens, and timeout retries between a checkout service, a payment gateway, and an inventory service, which model communicates this most clearly?
- **ID Stem**: Untuk merinci urutan kronologis tepat dari panggilan balik webhook, token idempotensi, dan pengulangan timeout antara layanan checkout, gateway pembayaran, dan layanan inventaris, model mana yang paling jelas menjelaskannya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — Sequence Diagrams & Interface Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** UML Sequence Diagram paired with an Interface Specification. | **ID:** UML Sequence Diagram dipadukan Spesifikasi Antarmuka.
  - _Rationale EN_: Correct: Sequence diagrams depict time-ordered cross-system messages and asynchronous responses cleanly.
  - _Rationale ID_: Benar: Sequence diagram memetakan urutan kronologis pertukaran pesan antar sistem secara sangat jelas.
- [   ] `opt_1`: **EN:** SWOT Analysis table. | **ID:** Tabel Analisis SWOT.
  - _Rationale EN_: SWOT models strategic strengths/weaknesses, not API sequences.
  - _Rationale ID_: SWOT tidak memodelkan urutan komunikasi API.
- [   ] `opt_2`: **EN:** Stakeholder Onion Diagram. | **ID:** Diagram Bawang Pemangku Kepentingan.
  - _Rationale EN_: Onion diagrams show stakeholder proximity, not microservice calls.
  - _Rationale ID_: Diagram bawang menunjukkan kedekatan pemangku kepentingan.
- [   ] `opt_3`: **EN:** Mind Map of marketing slogans. | **ID:** Peta Pikiran slogan pemasaran.
  - _Rationale EN_: Irrelevant to technical API timing.
  - _Rationale ID_: Tidak relevan dengan urutan teknis API.

- **Explanation (EN)**: Sequence Diagrams combined with Interface Analysis specify cross-system interaction order, synchronous vs asynchronous boundaries, and error recovery.
- **Explanation (ID)**: Sequence Diagram yang dilengkapi Spesifikasi Antarmuka menjelaskan urutan interaksi sinkron/asinkron dan pemulihan kesalahan antar layanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0043 — RADD | L2 (Apply / situational_judgment)

- **EN Stem**: A lending platform changes minimum credit-score cutoffs and regional interest caps every two weeks. Currently, those thresholds are hardcoded inside frontend and backend functions, requiring full software releases per change. What requirements architecture guidance should the Senior BA propose?
- **ID Stem**: Platform pinjaman mengubah batas skor kredit minimum dan plafon bunga regional setiap dua minggu. Saat ini angka tersebut tertanam keras (hardcoded) di kode frontend dan backend sehingga tiap perubahan butuh rilis aplikasi penuh. Saran arsitektur kebutuhan apa yang sebaiknya diusulkan BA Senior?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 10 — Business Rules Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run ad-hoc SQL updates directly on production tables. | **ID:** Jalankan pembaruan SQL langsung ke tabel produksi.
  - _Rationale EN_: Direct SQL updates bypass effective-date versioning, peer approval, and audit trails.
  - _Rationale ID_: Pembaruan SQL langsung melewati pencatatan versi tanggal berlaku, persetujuan berjenjang, dan jejak audit.
- [KEY] `opt_1`: **EN:** Externalize volatile Business Rules into an audited configurable rule table. | **ID:** Pisahkan Business Rules dinamis ke tabel aturan terkonfigurasi yang diaudit.
  - _Rationale EN_: Correct: Decoupling rules from code reduces release cycle time and prevents frontend/backend drift.
  - _Rationale ID_: Benar: Memisahkan aturan bisnis yang dinamis dari kode inti mempercepat penyesuaian sekaligus menjaga konsistensi.
- [   ] `opt_2`: **EN:** Hardcode thresholds in a shared backend library. | **ID:** Tanamkan batas angka di pustaka backend bersama.
  - _Rationale EN_: Sharing a hardcoded constant still triggers biweekly backend builds/deployments whenever lending caps change.
  - _Rationale ID_: Menanamkan konstanta di kode backend tetap memaksa build dan deployment berulang setiap plafon berubah.
- [   ] `opt_3`: **EN:** Batch rate changes into semiannual policy updates. | **ID:** Jadwalkan perubahan bunga ke rilis kebijakan enam bulanan.
  - _Rationale EN_: Semiannual batching conflicts with biweekly lending policy shifts required by market/regulatory teams.
  - _Rationale ID_: Penjadwalan enam bulanan gagal mengikuti dinamika kebijakan kredit yang berubah tiap dua minggu.

- **Explanation (EN)**: BABOK Ch. 10 (Business Rules Analysis) advocates cataloguing and externalizing volatile business policies/calculations from static functional workflows.
- **Explanation (ID)**: BABOK menekankan pemisahan Business Rules yang cepat berubah ke dalam katalog/mesin aturan terstruktur terpisah dari alur fungsional statis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0044 — Solution Evaluation | L2 (Apply / situational_judgment)

- **EN Stem**: Three months after launching a self-service insurance claim portal aimed at cutting call-center volume by 30%, total support calls rose by 8% instead. What should the BA do first under Solution Evaluation?
- **ID Stem**: Tiga bulan setelah meluncurkan portal klaim asuransi mandiri yang ditargetkan memangkas volume panggilan call center sebesar 30%, jumlah panggilan justru naik 8%. Apa yang harus dilakukan BA terlebih dahulu dalam Solution Evaluation?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 8 — Measure & Analyze Solution Performance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add an automated IVR menu before logging tickets. | **ID:** Tambah menu IVR otomatis sebelum pencatatan tiket.
  - _Rationale EN_: Adding IVR friction before understanding why users abandon the portal masks the UX/process root cause.
  - _Rationale ID_: Menambah menu IVR sebelum memahami penyebab kegagalan klaim mandiri hanya menutupi akar masalah.
- [   ] `opt_1`: **EN:** Defer inquiry until the next annual IT audit. | **ID:** Tunda penelusuran hingga audit TI tahunan berikutnya.
  - _Rationale EN_: Assuming external seasonality without checking segmented call logs delays actionable defect discovery.
  - _Rationale ID_: Menyimpulkan faktor musiman tanpa memeriksa log pemicu panggilan menunda perbaikan masalah nyata.
- [KEY] `opt_2`: **EN:** Analyze segmented funnel drop-offs and call drivers against baseline targets. | **ID:** Analisis data putus alur tersegmen dan pemicu panggilan terhadap target dasar.
  - _Rationale EN_: Correct: Combines quantitative telemetry with qualitative root-cause inquiry to explain the value gap.
  - _Rationale ID_: Benar: Memadukan metrik operasional tersegmen dan penelusuran penyebab kesenjangan nilai.
- [   ] `opt_3`: **EN:** Declare the portal successful anyway because 100% of user stories were marked Done. | **ID:** Tetap menyatakan portal berhasil karena 100% user story sudah ditandai Done.
  - _Rationale EN_: Output delivery does not equal realized business outcome.
  - _Rationale ID_: Penyelesaian fitur tidak otomatis berarti tujuan bisnis tercapai.

- **Explanation (EN)**: Measure Solution Performance (BABOK 8.1) and Analyze Performance Measures (8.2) compare live metrics to baseline targets to expose usability, data, or process obstacles blocking expected ROI.
- **Explanation (ID)**: Solution Evaluation mengukur kinerja solusi di produksi terhadap baseline awal dan menelusuri hambatan yang menghalangi realisasi nilai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0045 — Solution Evaluation | L2 (Analyze / conceptual)

- **EN Stem**: An automated inventory forecasting tool achieves 94% statistical accuracy, yet warehouse managers ignore its reorder alerts because corporate procurement KPIs still reward managers for keeping manual safety buffers untouched. Under BABOK Ch. 8, what limitation is preventing value realization?
- **ID Stem**: Alat peramalan inventaris otomatis mencapai akurasi statistik 94%, namun manajer gudang mengabaikan peringatannya karena KPI pengadaan perusahaan masih memberi penghargaan jika stok pengaman manual tidak disentuh. Menurut BABOK Bab 8, batasan apa yang menghalangi realisasi nilai?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 8 — Assess Solution vs. Enterprise Limitations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A Solution Limitation requiring rewriting the forecasting algorithm from scratch. | **ID:** Solution Limitation yang mengharuskan penulisan ulang algoritma peramalan dari nol.
  - _Rationale EN_: 94% accuracy proves the algorithm works; organizational incentives block adoption.
  - _Rationale ID_: Akurasi 94% membuktikan model bekerja; insentif organisasilah yang menghambat adopsi.
- [   ] `opt_1`: **EN:** A Network Bandwidth Limitation in the database layer. | **ID:** Keterbatasan Bandwidth Jaringan di lapisan basis data.
  - _Rationale EN_: No technical latency issue is present.
  - _Rationale ID_: Tidak ada kendala jaringan yang terjadi.
- [   ] `opt_2`: **EN:** A Transition Requirement error from initial hardware installation. | **ID:** Kesalahan Transition Requirement dari instalasi perangkat keras awal.
  - _Rationale EN_: Ongoing KPI misalignment is an Enterprise Limitation.
  - _Rationale ID_: Ketidakselarasan KPI berjalan adalah Enterprise Limitation.
- [KEY] `opt_3`: **EN:** An Enterprise Limitation driven by misaligned org KPIs and incentives. | **ID:** Enterprise Limitation akibat ketidakselarasan KPI dan insentif organisasi.
  - _Rationale EN_: Correct: BABOK splits internal Solution Limitations (software/performance flaws) from Enterprise Limitations (org policy, incentives, skills, structure).
  - _Rationale ID_: Benar: BABOK memisahkan keterbatasan internal solusi (perangkat lunak) dari keterbatasan organisasi (kebijakan, insentif, budaya).

- **Explanation (EN)**: BABOK Ch. 8 distinguishes Assess Solution Limitations (8.3: defects, capacity ceilings inside the solution) from Assess Enterprise Limitations (8.4: culture, org structure, incentives, training, operational readiness).
- **Explanation (ID)**: BABOK Bab 8 membedakan Solution Limitations (cacat/kapasitas dalam solusi) dari Enterprise Limitations (budaya, kebijakan, insentif, struktur organisasi).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0046 — Solution Evaluation | L4 (Evaluate / situational_judgment)

- **EN Stem**: Analytics reveal a newly released supplier self-onboarding portal has only 14% adoption because suppliers receive no invitation link after tender award and the registration button sits three menus deep. Which recommendation under BABOK 8.5 maximizes value fastest at minimal cost?
- **ID Stem**: Analitik mengungkap portal pendaftaran mandiri pemasok yang baru dirilis hanya diadopsi 14% karena pemasok tidak mendapat tautan undangan setelah menang tender dan tombol registrasi tersembunyi tiga tingkat menu. Rekomendasi BABOK 8.5 mana yang memaksimalkan nilai tercepat dengan biaya minimal?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 8 — Recommend Actions to Increase Solution Value | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Automate tender-award invite emails and place portal entry prominently. | **ID:** Otomatisasi email undangan pasca-tender dan tampilkan akses portal di halaman utama.
  - _Rationale EN_: Correct: Targeted low-cost process + UX friction fixes unlock trapped value rapidly.
  - _Rationale ID_: Benar: Perbaikan alur pemicu dan kejelasan akses membuka nilai yang tertahan dengan biaya sangat rendah.
- [   ] `opt_1`: **EN:** Decommission the entire supplier portal immediately and revert to paper mail. | **ID:** Mematikan seluruh portal pemasok segera dan kembali ke surat kertas.
  - _Rationale EN_: Retiring prematurely ignores easily fixable discovery friction.
  - _Rationale ID_: Memensiunkan portal secara dini mengabaikan perbaikan sederhana yang berdampak besar.
- [   ] `opt_2`: **EN:** Mandate compulsory supplier onboarding webinars while keeping current email notification workflows unchanged. | **ID:** Mewajibkan webinar pelatihan portal pemasok tanpa mengubah alur pemicu email undangan saat ini.
  - _Rationale EN_: Training alone cannot overcome broken notification triggers and hidden onboarding links in the user journey.
  - _Rationale ID_: Pelatihan semata tidak menyelesaikan absennya pemicu undangan tender serta navigasi portal yang tersembunyi.
- [   ] `opt_3`: **EN:** Rebuild the portal from scratch in a new programming language. | **ID:** Membangun ulang portal dari nol menggunakan bahasa pemrograman baru.
  - _Rationale EN_: Rewriting code does not solve missing tender-award email triggers.
  - _Rationale ID_: Menulis ulang bahasa pemrograman tidak menyelesaikan ketiadaan tautan undangan.

- **Explanation (EN)**: Recommend Actions to Increase Solution Value (BABOK 8.5) evaluates targeted interventions—such as workflow adjustments, policy updates, targeted UX tweaks, or retirement when replacement makes economic sense.
- **Explanation (ID)**: BABOK 8.5 mengevaluasi intervensi bernilai tinggi—mulai dari penyesuaian proses, perbaikan UX terarah, perubahan kebijakan, hingga penghentian solusi usang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0047 — Solution Evaluation | L3 (Analyze / situational_judgment)

- **EN Stem**: To measure customer satisfaction with a revamped checkout flow, a team displays a 1-click rating popup ONLY on the final "Order Confirmed" screen and reports a 4.8/5 score. Why is this evaluation dangerously misleading?
- **ID Stem**: Untuk mengukur kepuasan pelanggan pada alur checkout baru, tim menampilkan pop-up penilaian 1-klik HANYA di layar akhir "Pesanan Terkonfirmasi" dan melaporkan skor 4,8/5. Mengapa evaluasi ini sangat menyesatkan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 8 — Measure Solution Performance: Accuracy & Bias | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It is accurate—abandoned users are irrelevant to checkout conversion evaluation. | **ID:** Evaluasi tersebut akurat—pengguna yang gagal checkout tidak relevan dalam penilaian konversi.
  - _Rationale EN_: Abandoned checkouts are the core driver of lost revenue.
  - _Rationale ID_: Checkout yang ditinggalkan justru merupakan sumber kehilangan pendapatan utama.
- [KEY] `opt_1`: **EN:** Survivorship bias—dropouts and failed sessions never see the final screen. | **ID:** Bias penyintas—pengguna yang gagal atau batal tidak pernah mencapai layar akhir.
  - _Rationale EN_: Correct: Measuring only successful completers hides the largest source of business loss.
  - _Rationale ID_: Benar: Mengukur hanya pengguna yang berhasil menyembunyikan penyebab utama kegagalan transaksi.
- [   ] `opt_2`: **EN:** 4.8/5 is invalid because satisfaction scales must use 1 to 100. | **ID:** Skor 4,8/5 tidak sah karena skala kepuasan wajib memakai 1 hingga 100.
  - _Rationale EN_: A 5-point scale is fine; the bias is sampling only completers.
  - _Rationale ID_: Skala 5 poin sah; masalahnya adalah sampel hanya mengambil transaksi berhasil.
- [   ] `opt_3`: **EN:** Popups violate SQL normalization rules. | **ID:** Pop-up melanggar aturan normalisasi SQL.
  - _Rationale EN_: Unrelated to statistical sampling bias.
  - _Rationale ID_: Tidak terkait bias sampel.

- **Explanation (EN)**: BABOK Measure Solution Performance warns that biased or incomplete metrics distort reality. Funnel drop-off telemetry and exit/error tracking must accompany completion surveys.
- **Explanation (ID)**: Pengukuran kinerja solusi harus menghindari bias sampel dengan memantau tingkat kegagalan/abandonment di seluruh corong transaksi, bukan hanya pengguna yang berhasil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0048 — Solution Evaluation | L2 (Apply / situational_judgment)

- **EN Stem**: Before rolling out an automated triage assistant to 40 hospitals, a BA runs a 4-week pilot in 2 hospitals. Which evaluation finding best determines readiness to scale?
- **ID Stem**: Sebelum meluncurkan asisten triase otomatis ke 40 rumah sakit, BA menjalankan uji coba 4 minggu di 2 rumah sakit. Temuan evaluasi mana yang paling tepat menentukan kesiapan ekspansi skala penuh?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 8 — Solution Evaluation Across Pilots | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Total number of marketing brochures printed for the launch event. | **ID:** Jumlah brosur pemasaran yang dicetak untuk acara peluncuran.
  - _Rationale EN_: Irrelevant to operational safety and value.
  - _Rationale ID_: Tidak relevan dengan keselamatan dan kinerja sistem.
- [   ] `opt_1`: **EN:** Whether the pilot software compiled without syntax warnings. | **ID:** Apakah perangkat lunak uji coba terkompilasi tanpa peringatan sintaks.
  - _Rationale EN_: Compilation is a baseline build check, far short of operational solution evaluation.
  - _Rationale ID_: Kompilasi hanyalah syarat teknis dasar, bukan evaluasi nilai dan keselamatan.
- [KEY] `opt_2`: **EN:** Measured pilot results against pre-agreed accuracy, safety, and override exit criteria. | **ID:** Hasil uji coba terukur terhadap kriteria akurasi, keselamatan, dan koreksi dokter.
  - _Rationale EN_: Correct: Objective evidence against pre-established thresholds prevents scaling flawed pilots.
  - _Rationale ID_: Benar: Bukti objektif terhadap ambang kriteria awal mencegah perluasan uji coba yang bermasalah.
- [   ] `opt_3`: **EN:** Positive applause during a 5-minute executive slide walkthrough. | **ID:** Tepuk tangan positif saat presentasi slide eksekutif selama 5 menit.
  - _Rationale EN_: Executive enthusiasm is not empirical clinical readiness.
  - _Rationale ID_: Antusiasme rapat tidak menggantikan bukti klinis dan operasional.

- **Explanation (EN)**: Solution Evaluation applies not only after full production launch, but also to prototypes, PoCs, and pilots to verify real-world value and risk thresholds before broad scaling.
- **Explanation (ID)**: Solution Evaluation berlaku sejak tahap prototipe dan pilot untuk memastikan ambang nilai, keselamatan, dan kesiapan terpenuhi sebelum skala penuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0049 — Solution Evaluation | L3 (Analyze / situational_judgment)

- **EN Stem**: Six months after an HRIS deployment, server logs show 99.9% uptime and high login counts, yet field observation reveals HR specialists export data to Excel every afternoon to calculate overtime manually before re-uploading. What does this signify?
- **ID Stem**: Enam bulan setelah penerapan HRIS, log server menunjukkan uptime 99,9% dan jumlah login tinggi, namun observasi lapangan mengungkap staf HR mengekspor data ke Excel tiap sore untuk menghitung lembur secara manual lalu mengunggah ulang. Apa arti temuan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 8 — Analyze Performance Measures & Assess Limitations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Adequate HRIS adoption because 99.9% uptime and login telemetry confirm daily system usage. | **ID:** Adopsi HRIS sudah tercapai karena uptime 99,9% dan telemetri login membuktikan pemakaian harian.
  - _Rationale EN_: Login counts are vanity metrics when manual Excel workarounds handle core overtime logic.
  - _Rationale ID_: Jumlah login menjadi metrik semu ketika logika lembur inti masih dikerjakan manual di Excel.
- [   ] `opt_1`: **EN:** An HR change-management resistance issue requiring mandatory refresher training without modifying the HRIS. | **ID:** Masalah resistensi perubahan di HR yang cukup diatasi lewat pelatihan ulang wajib tanpa mengubah HRIS.
  - _Rationale EN_: Training cannot fix missing or flawed overtime calculation rules inside the HRIS module.
  - _Rationale ID_: Pelatihan ulang tidak memperbaiki aturan perhitungan lembur yang kurang tepat di modul HRIS.
- [   ] `opt_2`: **EN:** A bulk CSV-import permission restriction that should be replaced with API access to the same manual files. | **ID:** Pembatasan izin impor CSV massal yang perlu diganti akses API untuk berkas manual yang sama.
  - _Rationale EN_: Automating uploads of externally calculated spreadsheets treats the symptom instead of fixing overtime rules.
  - _Rationale ID_: Mengotomatiskan unggahan spreadsheet eksternal hanya menangani gejala, bukan celah aturan lembur di sistem.
- [KEY] `opt_3`: **EN:** A functional/usability gap in HRIS overtime rules driving shadow spreadsheets. | **ID:** Celah fungsional/kegunaan modul lembur HRIS yang memicu spreadsheet bayangan.
  - _Rationale EN_: Correct: High login + shadow Excel proves technical uptime masks failed end-to-end process support.
  - _Rationale ID_: Benar: Login tinggi disertai Excel bayangan membuktikan uptime teknis menutupi kegagalan dukungan proses nyata.

- **Explanation (EN)**: Shadow spreadsheets indicate a gap between how the system models work and real operational rules. Solution Evaluation uncovers these hidden costs and guides high-ROI refinements.
- **Explanation (ID)**: Penggunaan spreadsheet bayangan menandakan ketidaksesuaian solusi dengan aturan kerja nyata sehingga perlu ditelusuri dan diperbaiki.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SBA-0050 — Solution Evaluation | L2 (Evaluate / conceptual)

- **EN Stem**: An aging customs-clearance application costs $420,000/year in specialized mainframe maintenance and manual exception handling while blocking automated API integration with partners. When assessing whether to retain, enhance, or replace it, what should the BA compare?
- **ID Stem**: Aplikasi kepabeanan lama memakan biaya pemeliharaan mainframe khusus dan penanganan pengecualian manual sebesar $420.000/tahun serta menghambat integrasi API otomatis dengan mitra. Saat menilai opsi pertahankan, tingkatkan, atau ganti, apa yang harus dibandingkan BA?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Ch. 8 — Recommend Actions to Increase Solution Value | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Ongoing maintenance, risk, and lost opportunity vs. replacement TCO and net value. | **ID:** Biaya rawat berkelanjutan, risiko, dan peluang hilang dibanding TCO dan nilai penggantian.
  - _Rationale EN_: Correct: Decisions to retire/replace weigh full economic lifecycle costs and strategic enablement.
  - _Rationale ID_: Benar: Keputusan mengganti atau mempertahankan menimbang total biaya siklus hidup, risiko, dan nilai strategis.
- [   ] `opt_1`: **EN:** Only the original purchase price paid 18 years ago (sunk cost). | **ID:** Hanya harga pembelian awal 18 tahun lalu (sunk cost).
  - _Rationale EN_: Historical sunk costs are irrelevant to forward economic decisions.
  - _Rationale ID_: Biaya masa lalu yang sudah hangus (sunk cost) tidak relevan untuk keputusan ke depan.
- [   ] `opt_2`: **EN:** Only Year-1 software subscription cost of the replacement platform excluding migration and data conversion. | **ID:** Hanya biaya langganan tahun pertama platform pengganti tanpa memperhitungkan migrasi dan konversi data.
  - _Rationale EN_: Omitting migration and dual-run costs understates true replacement TCO.
  - _Rationale ID_: Mengabaikan biaya migrasi dan paralelisasi mengaburkan TCO penggantian yang sebenarnya.
- [   ] `opt_3`: **EN:** Staff familiarity and historical depreciation schedules without quantifying lost partner API value. | **ID:** Kebiasaan staf dan jadwal penyusutan historis tanpa mengkuantifikasi nilai integrasi API mitra yang hilang.
  - _Rationale EN_: Ignoring opportunity cost and partner-integration friction skews retention economics.
  - _Rationale ID_: Mengabaikan biaya peluang dan hambatan integrasi mitra membuat evaluasi retensi timpang.

- **Explanation (EN)**: BABOK 8.5 evaluates ongoing value vs. TCO, risk, and opportunity cost—ignoring sunk costs—to recommend whether to optimize, enhance, or retire and replace a solution.
- **Explanation (ID)**: BABOK 8.5 membandingkan TCO berkelanjutan, risiko, dan biaya peluang—tanpa terjebak sunk cost—untuk memutuskan optimasi atau penggantian solusi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

