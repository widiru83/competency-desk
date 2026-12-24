# SME Offline Review Sheet — IIBA-CBAP (v1.2.0)

- **Generated**: `2026-12-24T06:16:57.053Z`
- **Package Version**: `v1.2.0`
- **Package SHA-256**: `f7f3d3bea67ec3b95d814f4079470da1ac7a28a66dc54449a61eaabc31e0787b`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## IIBA-CBAP-0001 — strategy_needs | L3 (Analyze / situational_judgment)

- **EN Stem**: A regional bank is replacing its core settlement ledger, which must pass strict central bank compliance audits, while simultaneously designing a new merchant onboarding portal whose usability needs are still emerging. How should the lead CBAP tailor the business analysis approach?
- **ID Stem**: Sebuah bank regional mengganti ledger penyelesaian inti yang harus lulus audit ketat bank sentral, sekaligus merancang portal onboarding merchant yang kebutuhan kegunaannya masih berkembang. Bagaimana CBAP utama menyesuaikan pendekatan analisis bisnisnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Business Analysis Planning and Monitoring — Plan Business Analysis Approach | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Split the effort into separate vendor contracts so each team chooses its own isolated requirement format. | **ID:** Pisahkan inisiatif menjadi dua kontrak vendor terpisah agar tiap tim bebas memakai format kebutuhan sendiri.
  - _Rationale EN_: Fragmented requirement formats break end-to-end integration traceability across ledger and onboarding.
  - _Rationale ID_: Format kebutuhan yang terpecah merusak keterlacakan integrasi menyeluruh antara ledger dan onboarding.
- [KEY] `opt_1`: **EN:** Pair predictive ledger sign-offs with adaptive discovery loops for the merchant portal. | **ID:** Padukan pengesahan prediktif pada ledger dengan iterasi adaptif bagi portal.
  - _Rationale EN_: Correct: BABOK Plan Business Analysis Approach recommends hybrid tailoring matched to certainty and compliance constraints.
  - _Rationale ID_: Benar: BABOK Plan Business Analysis Approach menyarankan penyesuaian hibrida sesuai kepastian kebutuhan dan kendala kepatuhan.
- [   ] `opt_2`: **EN:** Enforce a single predictive waterfall baseline across both streams so audit documentation remains uniform. | **ID:** Terapkan satu baseline waterfall prediktif di kedua aliran kerja agar dokumen audit tetap seragam.
  - _Rationale EN_: Forcing rigid upfront specs onto emergent portal UX causes costly rework when user testing reveals gaps.
  - _Rationale ID_: Memaksakan spesifikasi awal yang kaku pada UX yang masih berkembang memicu pengerjaan ulang saat uji pengguna.
- [   ] `opt_3`: **EN:** Adopt pure adaptive user stories for both streams and defer central bank rule traceability until release. | **ID:** Gunakan user story adaptif murni di kedua aliran dan tunda keterlacakan aturan bank sentral hingga rilis.
  - _Rationale EN_: Deferring mandatory regulatory traceability invites audit failure and major architectural rework.
  - _Rationale ID_: Menunda keterlacakan aturan wajib berisiko menggagalkan audit dan memaksa perubahan arsitektur besar.

- **Explanation (EN)**: Per BABOK Guide v3 (Plan Business Analysis Approach), business analysts combine predictive formality where compliance and external interfaces are stable with adaptive discovery where user behavior is uncertain.
- **Explanation (ID)**: Menurut BABOK Guide v3 (Plan Business Analysis Approach), analis bisnis memadukan formalitas prediktif pada area regulasi yang stabil dan pendekatan adaptif pada alur pengguna yang masih dieksplorasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0002 — strategy_needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: Three newly merged hospital clinics stall for six weeks on standardizing patient intake rules because the project RACI matrix lists all three clinic directors as Accountable for intake sign-off. Which corrective adjustment resolves the deadlock under BABOK governance?
- **ID Stem**: Tiga klinik rumah sakit yang baru bergabung mandek enam minggu dalam menstandardisasi aturan penerimaan pasien karena matriks RACI mencantumkan ketiga direktur klinik sebagai Accountable. Penyesuaian mana yang menyelesaikan kebuntuan sesuai tata kelola BABOK?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Business Analysis Planning and Monitoring — Plan Stakeholder Engagement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move the three directors to Informed status and ask the lead BA to approve clinical intake policies. | **ID:** Pindahkan ketiga direktur ke status Informed lalu minta BA utama menyetujui kebijakan klinis tersebut.
  - _Rationale EN_: A business analyst facilitates and analyzes decisions rather than assuming clinical operational accountability.
  - _Rationale ID_: Analis bisnis memfasilitasi dan menganalisis keputusan, bukan mengambil alih akuntabilitas operasional klinis.
- [   ] `opt_1`: **EN:** Keep all three as Accountable but introduce majority voting whenever consensus fails within five days. | **ID:** Pertahankan ketiganya sebagai Accountable namun terapkan pemungutan suara mayoritas bila konsensus gagal.
  - _Rationale EN_: Majority voting among co-accountables still blurs ultimate ownership and creates minority clinic resistance.
  - _Rationale ID_: Voting di antara banyak pihak Accountable tetap mengaburkan pemilik keputusan akhir dan memicu resistensi.
- [KEY] `opt_2`: **EN:** Designate one Accountable executive for final approval while keeping the three directors as Consulted. | **ID:** Tetapkan satu eksekutif Accountable untuk pengesahan dan jadikan ketiga direktur Consulted.
  - _Rationale EN_: Correct: RACI requires a single Accountable role per decision while gathering expert input from Consulted leaders.
  - _Rationale ID_: Benar: RACI mensyaratkan tepat satu peran Accountable per keputusan sembari menyerap masukan dari pihak Consulted.
- [   ] `opt_3`: **EN:** Reclassify all three clinic directors as Responsible so each clinic signs off on its own local variant. | **ID:** Ubah status ketiga direktur klinik menjadi Responsible agar tiap klinik mengesahkan varian lokalnya sendiri.
  - _Rationale EN_: Making each director sign local variants destroys enterprise standardization and leaves accountability undefined.
  - _Rationale ID_: Membiarkan tiap direktur mengesahkan varian lokal menggagalkan standardisasi dan mengaburkan akuntabilitas.

- **Explanation (EN)**: BABOK Guide v3 (Plan Stakeholder Engagement — Roles and Responsibility Matrix) emphasizes clear authority: exactly one role is Accountable for final approval, while peer leaders provide domain input as Consulted.
- **Explanation (ID)**: BABOK Guide v3 (Plan Stakeholder Engagement — Matriks RACI) menekankan kejelasan otoritas: hanya satu pihak yang berstatus Accountable atas pengesahan akhir, sedangkan pimpinan terkait berperan sebagai Consulted.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0003 — strategy_needs | L2 (Apply / situational_judgment)

- **EN Stem**: Halfway through a logistics ERP upgrade, warehouse supervisors begin messaging developers directly to alter barcode validation rules, causing unreviewed regression defects. What governance measure should the CBAP reinforce first?
- **ID Stem**: Di tengah peningkatan ERP logistik, pengawas gudang mulai mengirim pesan langsung ke pengembang untuk mengubah aturan validasi barcode sehingga memicu cacat regresi tak terkaji. Langkah tata kelola mana yang harus diperkuat CBAP terlebih dahulu?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Business Analysis Planning and Monitoring — Plan Business Analysis Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable direct chat channels between warehouse staff and engineering teams until user acceptance testing ends. | **ID:** Nonaktifkan kanal obrolan langsung antara staf gudang dan tim rekayasa hingga masa uji penerimaan selesai.
  - _Rationale EN_: Blocking communication damages collaboration; the issue is routing scope changes through governance, not silencing dialogue.
  - _Rationale ID_: Memutus komunikasi merusak kolaborasi; yang perlu ditertibkan adalah jalur persetujuan perubahan cakupan.
- [   ] `opt_1`: **EN:** Ask developers to log informal fixes retroactively in the sprint notes every Friday afternoon. | **ID:** Minta pengembang mencatat perbaikan informal secara retroaktif di catatan sprint setiap Jumat sore.
  - _Rationale EN_: Retroactive logging fails to prevent unauthorized baseline drift and unassessed downstream risks.
  - _Rationale ID_: Pencatatan mundur tidak mencegah penyimpangan baseline maupun risiko hilir yang belum dievaluasi.
- [   ] `opt_2`: **EN:** Freeze all requirement modifications across every module until Phase 2 opens next fiscal year. | **ID:** Bekukan seluruh modifikasi kebutuhan di semua modul hingga Fase 2 dibuka pada tahun anggaran berikutnya.
  - _Rationale EN_: Blanket freezes block legitimate high-value operational adjustments that should simply be evaluated properly.
  - _Rationale ID_: Pembekuan total menghalangi penyesuaian operasional bernilai tinggi yang seharusnya dikaji secara terstruktur.
- [KEY] `opt_3`: **EN:** Route every rule change through formal impact review and designated approver sign-off before implementation. | **ID:** Salurkan setiap perubahan aturan lewat kajian dampak resmi dan pengesahan otoritas.
  - _Rationale EN_: Correct: BABOK Plan Business Analysis Governance establishes formal decision-making paths and change approval criteria.
  - _Rationale ID_: Benar: BABOK Plan Business Analysis Governance menetapkan jalur pengambilan keputusan dan kriteria persetujuan perubahan resmi.

- **Explanation (EN)**: Under Plan Business Analysis Governance (BABOK v3), the BA ensures all participants follow agreed change intake, impact evaluation, and decision-authority rules rather than ad-hoc side channels.
- **Explanation (ID)**: Dalam Plan Business Analysis Governance (BABOK v3), analis memastikan seluruh pihak mematuhi alur pengajuan perubahan, kajian dampak, dan otoritas persetujuan yang disepakati.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0004 — strategy_needs | L2 (Apply / conceptual)

- **EN Stem**: Before launching a multi-year medical device software program subject to ISO 13485 inspections, the BA lead designs the requirements repository. Which practice best fulfills Plan Business Analysis Information Management?
- **ID Stem**: Sebelum memulai program perangkat lunak alat kesehatan multi-tahun yang diaudit ISO 13485, pimpinan BA merancang repositori kebutuhan. Praktik mana yang paling tepat memenuhi Plan Business Analysis Information Management?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Business Analysis Planning and Monitoring — Plan Business Analysis Information Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Standardize source, owner, stability, and priority metadata inside a versioned repository. | **ID:** Bakukan atribut sumber, pemilik, stabilitas, dan prioritas dalam repositori berversi.
  - _Rationale EN_: Correct: BABOK Plan BA Information Management specifies defining attributes, organization structure, and versioning rules upfront.
  - _Rationale ID_: Benar: BABOK Plan BA Information Management menekankan penetapan atribut baku, struktur organisasi informasi, dan kontrol versi.
- [   ] `opt_1`: **EN:** Store signed PDF meeting minutes chronologically by month so inspectors can read every raw transcript. | **ID:** Simpan notulen rapat PDF yang ditandatangani secara kronologis per bulan agar auditor dapat membaca semua transkrip.
  - _Rationale EN_: Chronological PDFs lack structured attributes, versioning, and trace links needed for rapid impact queries.
  - _Rationale ID_: Berkas PDF kronologis tidak memiliki atribut terstruktur, versi, dan tautan keterlacakan untuk analisis dampak.
- [   ] `opt_2`: **EN:** Allow each functional team to invent custom status tags as long as spreadsheets sync weekly. | **ID:** Izinkan tiap tim fungsional membuat tag status sendiri selama spreadsheet disinkronkan setiap minggu.
  - _Rationale EN_: Inconsistent metadata taxonomies undermine cross-module filtering and audit consistency.
  - _Rationale ID_: Taksonomi metadata yang berbeda-beda merusak penyaringan lintas modul dan konsistensi audit.
- [   ] `opt_3`: **EN:** Archive only final approved test scripts because passing QA proves upstream requirements existed. | **ID:** Arsipkan skrip uji akhir yang lulus saja karena keberhasilan QA membuktikan kebutuhan hulu telah terpenuhi.
  - _Rationale EN_: Test scripts alone omit business rationale, ownership, and regulatory origin.
  - _Rationale ID_: Skrip uji saja tidak merekam alasan bisnis, kepemilikan, maupun asal regulasi kebutuhan.

- **Explanation (EN)**: Plan Business Analysis Information Management (BABOK v3) establishes how requirements and designs are organized, attributed, versioned, and stored for reuse and regulatory audit.
- **Explanation (ID)**: Plan Business Analysis Information Management (BABOK v3) mengatur bagaimana kebutuhan disusun, diberi atribut, dikontrol versinya, dan disimpan agar siap diaudit dan digunakan ulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0005 — strategy_needs | L3 (Analyze / short_case)

- **EN Stem**: An insurance carrier spent $1.8M deploying an enterprise CRM, yet senior agents still log prospects in private spreadsheets. During Analyze Current State for a follow-on initiative, the CBAP learns bonuses pay strictly on signed policy PDFs uploaded by clerks, with zero CRM credit. What is the primary root cause?
- **ID Stem**: Sebuah perusahaan asuransi menghabiskan $1,8 juta untuk CRM baru, namun agen senior masih mencatat prospek di spreadsheet pribadi. Saat Analyze Current State untuk inisiatif lanjutan, CBAP menemukan bonus hanya dihitung dari unggahan PDF polis oleh staf administrasi tanpa kredit CRM. Apa akar masalah utamanya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Analyze Current State | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Senior agents were excluded from the original steering committee approval signature list. | **ID:** Agen senior tidak tercantum dalam daftar tanda tangan persetujuan komite pengarah awal.
  - _Rationale EN_: While engagement matters, the direct structural blocker described is the compensation rule itself.
  - _Rationale ID_: Meskipun pelibatan penting, penghambat struktural langsung dalam kasus ini adalah aturan kompensasi.
- [KEY] `opt_1`: **EN:** Organizational policy and commission incentives discourage CRM adoption. | **ID:** Kebijakan organisasi dan skema insentif komisi menghambat pemakaian CRM.
  - _Rationale EN_: Correct: Current State Analysis evaluates enterprise policies, incentives, and culture alongside technology.
  - _Rationale ID_: Benar: Analyze Current State menilai kebijakan, sistem insentif, dan budaya organisasi selain aspek teknologi.
- [   ] `opt_2`: **EN:** The CRM vendor failed to provide mobile responsive screens for field insurance agents. | **ID:** Vendor CRM gagal menyediakan tampilan responsif seluler bagi agen asuransi lapangan.
  - _Rationale EN_: The stem provides no evidence of UI defects; even desktop-based logging is bypassed due to bonus rules.
  - _Rationale ID_: Skenario tidak menunjukkan cacat antarmuka; pencatatan diabaikan karena mekanisme perhitungan bonus.
- [   ] `opt_3`: **EN:** Clerks lack technical training to export private spreadsheets into batch CSV templates. | **ID:** Staf administrasi kurang terlatih mengekspor spreadsheet pribadi menjadi templat CSV massal.
  - _Rationale EN_: Automating spreadsheet uploads treats the symptom without aligning agent incentives to CRM adoption.
  - _Rationale ID_: Mengotomatiskan unggah spreadsheet hanya mengobati gejala tanpa menyelaraskan insentif agen.

- **Explanation (EN)**: BABOK Strategy Analysis (Analyze Current State) looks holistically at business needs, culture, policies, and technology. Replacing tools without fixing misaligned incentives repeats low adoption.
- **Explanation (ID)**: Strategy Analysis (Analyze Current State) dalam BABOK meninjau kebutuhan bisnis, budaya, kebijakan, dan teknologi secara menyeluruh. Mengganti perangkat lunak tanpa membenahi insentif hanya mengulang kegagalan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0006 — strategy_needs | L2 (Apply / quantitative)

- **EN Stem**: An airline already spent $120,000 on vendor discovery last quarter and now evaluates automating baggage claims at a 10% discount rate. Option Alpha requires $300,000 upfront today (Year 0) and yields net inflows of $220,000 in Year 1 and $242,000 in Year 2. What is Option Alpha’s NPV?
- **ID Stem**: Sebuah maskapai telah membelanjakan $120.000 untuk kajian vendor kuartal lalu dan kini mengevaluasi otomatisasi klaim bagasi pada tingkat diskonto 10%. Opsi Alpha membutuhkan investasi awal $300.000 hari ini (Tahun 0) dan menghasilkan arus kas bersih $220.000 di Tahun 1 serta $242.000 di Tahun 2. Berapa NPV Opsi Alpha?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Financial Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $162,000 | **ID:** $162.000
  - _Rationale EN_: Sums nominal inflows ($462,000) minus $300,000 without discounting for the 10% time value of money.
  - _Rationale ID_: Menjumlahkan arus kas nominal ($462.000) dikurangi $300.000 tanpa menerapkan tingkat diskonto 10%.
- [   ] `opt_1`: **EN:** $42,000 | **ID:** $42.000
  - _Rationale EN_: Both omits discounting ($162,000) and subtracts the $120,000 sunk cost.
  - _Rationale ID_: Tidak melakukan diskonto ($162.000) sekaligus ikut mengurangkan biaya hangus $120.000.
- [KEY] `opt_2`: **EN:** $100,000 | **ID:** $100.000
  - _Rationale EN_: Correct: PV = 220,000/1.1 + 242,000/1.21 = 200,000 + 200,000 = $400,000; NPV = $400,000 - $300,000 = $100,000 (sunk $120k excluded).
  - _Rationale ID_: Benar: PV = 220.000/1,1 + 242.000/1,21 = 200.000 + 200.000 = $400.000; NPV = $400.000 - $300.000 = $100.000 (biaya hangus $120k diabaikan).
- [   ] `opt_3`: **EN:** -$20,000 | **ID:** -$20.000
  - _Rationale EN_: Improperly subtracts the $120,000 historical sunk discovery cost from the incremental NPV.
  - _Rationale ID_: Keliru mengurangkan biaya hangus historis $120.000 ke dalam perhitungan NPV inkremental.

- **Explanation (EN)**: In BABOK Financial Analysis, only incremental future cash flows enter NPV evaluation; past discovery spend ($120,000) is a sunk cost. Discounted inflows equal $220,000/1.10 + $242,000/(1.10^2) = $400,000, yielding $400,000 - $300,000 = $100,000.
- **Explanation (ID)**: Dalam BABOK Financial Analysis, hanya arus kas masa depan inkremental yang dihitung pada NPV; biaya riset lalu ($120.000) merupakan sunk cost. Nilai kini arus kas masuk = $220.000/1,10 + $242.000/1,21 = $400.000, sehingga NPV = $400.000 - $300.000 = $100.000.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0007 — strategy_needs | L1 (Understand / conceptual)

- **EN Stem**: Executives at an energy utility write a future-state charter stating: "Implement an Apache Kafka event mesh across 14 substations by Q4." Why should the CBAP reframe this statement during Define Future State?
- **ID Stem**: Eksekutif di perusahaan utilitas energi menulis piagam kondisi masa depan: "Terapkan event mesh Apache Kafka di 14 gardu pada Q4." Mengapa CBAP perlu membingkai ulang pernyataan ini saat Define Future State?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Define Future State | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Event-driven middleware belongs solely in the non-functional security catalog rather than strategy charters. | **ID:** Middleware berbasis peristiwa hanya boleh dicatat pada katalog keamanan non-fungsional, bukan piagam strategi.
  - _Rationale EN_: Technical choices belong in Design Definition once evaluated against business objectives, not specifically security catalogs.
  - _Rationale ID_: Pilihan teknis dibahas pada fase Design Definition setelah opsi dibandingkan terhadap tujuan bisnis.
- [   ] `opt_1`: **EN:** Setting a Q4 timeline violates agile guidance by fixing delivery dates prior to sprint zero. | **ID:** Menetapkan tenggat Q4 melanggar panduan agile karena mengunci tanggal sebelum sprint nol berjalan.
  - _Rationale EN_: Target time horizons are valid in strategy; the flaw is prescribing Apache Kafka instead of the outage-response outcome.
  - _Rationale ID_: Target waktu tetap sah dalam strategi; kekeliruannya adalah mematok Apache Kafka alih-alih target respons gangguan.
- [   ] `opt_2`: **EN:** Substation telemetry budgets require capital expenditure sign-off before business goals can be drafted. | **ID:** Anggaran telemetri gardu memerlukan persetujuan belanja modal sebelum tujuan bisnis dapat disusun.
  - _Rationale EN_: Business goals and desired outcomes precede capital budgeting and vendor technology commitments.
  - _Rationale ID_: Tujuan dan hasil bisnis disusun terlebih dahulu sebelum persetujuan belanja modal atau komitmen teknologi.
- [KEY] `opt_3`: **EN:** State measurable business outcomes and capability gaps before locking in a specific vendor tool. | **ID:** Rumuskan target hasil bisnis dan kesenjangan kapabilitas sebelum mengunci alat vendor.
  - _Rationale EN_: Correct: BABOK Define Future State sets target outcomes and capabilities without prematurely dictating implementation mechanisms.
  - _Rationale ID_: Benar: BABOK Define Future State merumuskan hasil bisnis dan kapabilitas target tanpa mengunci pilihan teknis terlalu dini.

- **Explanation (EN)**: In BABOK Strategy Analysis (Define Future State), specifying a named vendor tool prematurely narrows design options. Framing the objective around measurable outage detection speed preserves competitive solution evaluation.
- **Explanation (ID)**: Dalam Strategy Analysis (Define Future State), menyebut merek teknologi terlalu dini menyempitkan alternatif desain. Merumuskan target kecepatan deteksi gangguan membuka ruang evaluasi solusi yang objektif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0008 — strategy_needs | L3 (Analyze / situational_judgment)

- **EN Stem**: While assessing a proposed cross-border payroll consolidation, the BA identifies a 5% probability of violating local labor-data residency laws, which carries a $4M statutory penalty and license suspension—far exceeding the firm’s risk appetite. Which response fits Assess Risks?
- **ID Stem**: Saat mengkaji konsolidasi penggajian lintas negara, BA menemukan probabilitas 5% pelanggaran aturan residensi data tenaga kerja yang berisiko denda $4 juta dan pembekuan izin—jauh di atas toleransi risiko perusahaan. Respons mana yang sesuai dengan Assess Risks?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Assess Risks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Redesign for in-country payroll processing or isolated local hosting to avoid the data-residency breach. | **ID:** Desain ulang pemrosesan lokal atau hosting terisolasi di negara terkait agar patuh.
  - _Rationale EN_: Correct: Low-probability catastrophic impacts above risk tolerance require risk avoidance or architectural mitigation.
  - _Rationale ID_: Benar: Dampak katastrofik di atas toleransi risiko menuntut penghindaran atau mitigasi arsitektural meski probabilitasnya rendah.
- [   ] `opt_1`: **EN:** Accept the residual risk passively because a 5% likelihood scores low on a standard 5x5 heat map. | **ID:** Terima risiko residual secara pasif karena peluang 5% mendapat skor rendah pada peta panas 5x5 standar.
  - _Rationale EN_: Low likelihood does not justify accepting catastrophic regulatory suspension that breaches enterprise risk appetite.
  - _Rationale ID_: Peluang rendah tidak membenarkan penerimaan risiko pembekuan izin yang melampaui batas toleransi organisasi.
- [   ] `opt_2`: **EN:** Purchase general cyber liability insurance and proceed with centralized foreign payroll storage. | **ID:** Beli asuransi liabilitas siber umum lalu lanjutkan penyimpanan penggajian terpusat di luar negeri.
  - _Rationale EN_: Commercial insurance typically excludes intentional statutory non-compliance and cannot offset license suspension.
  - _Rationale ID_: Asuransi umumnya tidak menanggung pelanggaran hukum yang disengaja dan tidak mencegah pencabutan izin usaha.
- [   ] `opt_3`: **EN:** Defer the compliance analysis until after user acceptance testing when production servers are provisioned. | **ID:** Tunda analisis kepatuhan hingga setelah uji penerimaan saat server produksi sudah disiapkan.
  - _Rationale EN_: Deferring architectural residency constraints forces costly late-stage redesigns.
  - _Rationale ID_: Menunda kendala residensi data memicu perancangan ulang mahal pada tahap akhir.

- **Explanation (EN)**: BABOK Assess Risks requires weighing both probability and consequence against enterprise risk tolerance. Threats carrying license-loss impact above risk appetite cannot be accepted or transferred lightly.
- **Explanation (ID)**: BABOK Assess Risks menilai probabilitas dan dampak terhadap toleransi risiko organisasi. Ancaman pencabutan izin yang melampaui selera risiko tidak boleh diterima pasif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0009 — strategy_needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: A national maritime port handles 4,000 customs clearances daily with zero tolerance for unplanned downtime, yet legacy and replacement systems share identical manifest formats. Which transition strategy should the CBAP recommend in Define Change Strategy?
- **ID Stem**: Sebuah pelabuhan maritim nasional memproses 4.000 dokumen kepabeanan per hari tanpa toleransi henti operasional, sementara sistem lama dan baru memakai format manifes yang identik. Strategi transisi mana yang tepat direkomendasikan CBAP pada Define Change Strategy?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Define Change Strategy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Retire the legacy database first and rebuild historical manifests dynamically as vessels arrive. | **ID:** Nonaktifkan basis data lama terlebih dahulu lalu bangun ulang manifes historis seiring kedatangan kapal.
  - _Rationale EN_: Retiring historical data prior to transition breaks audit continuity and regulatory lookbacks.
  - _Rationale ID_: Menghapus basis data lama sebelum transisi memutus jejak audit dan penelusuran regulasi.
- [KEY] `opt_1`: **EN:** Pilot terminal-by-terminal with parallel reconciliation before retiring the legacy engine fully. | **ID:** Uji coba bertahap per terminal dengan rekonsiliasi paralel sebelum mematikan sistem lama.
  - _Rationale EN_: Correct: Phased/parallel transition limits blast radius and verifies parity without halting 24/7 port operations.
  - _Rationale ID_: Benar: Transisi bertahap dan paralel membatasi dampak kesalahan sekaligus memverifikasi paritas hasil tanpa menghentikan pelabuhan.
- [   ] `opt_2`: **EN:** Execute a single weekend big-bang cutover across all terminals to avoid maintaining two data pipelines. | **ID:** Lakukan peralihan serentak satu akhir pekan di semua terminal agar tidak perlu merawat dua jalur data.
  - _Rationale EN_: Big-bang cutover exposes the entire port to catastrophic standstill if unexpected edge cases surface.
  - _Rationale ID_: Peralihan serentak mempertaruhkan kelumpuhan seluruh pelabuhan bila muncul kasus tepi tak terduga.
- [   ] `opt_3`: **EN:** Ask customs brokers to enter every cargo manifest manually into both portals for six months. | **ID:** Minta broker pabean menginput manual setiap manifes kargo ke kedua portal selama enam bulan.
  - _Rationale EN_: Manual double entry overwhelms 4,000 daily transactions and introduces transcription errors.
  - _Rationale ID_: Input ganda manual membebani 4.000 transaksi harian dan memicu kesalahan pengetikan.

- **Explanation (EN)**: BABOK Define Change Strategy evaluates gap-closure sequencing, transition states, and enterprise readiness. High-throughput 24/7 operations favor phased rollouts with automated parallel verification.
- **Explanation (ID)**: BABOK Define Change Strategy menimbang urutan penutupan kesenjangan, fase transisi, dan kesiapan organisasi. Operasi 24/7 bervolume tinggi memerlukan peluncuran bertahap dengan verifikasi paralel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0010 — strategy_needs | L3 (Analyze / situational_judgment)

- **EN Stem**: Before deploying an automated loan-triage scoring engine across 40 branch offices, a readiness survey reveals 78% of credit officers believe the tool will replace their jobs and plan to override its recommendations systematically. What action addresses this enterprise readiness gap?
- **ID Stem**: Sebelum menerapkan mesin skoring triase pinjaman di 40 cabang, survei kesiapan menunjukkan 78% analis kredit yakin alat tersebut akan menggantikan pekerjaan mereka dan berniat mengabaikan rekomendasinya. Langkah mana yang mengatasi kesenjangan kesiapan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Define Change Strategy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Proceed with national launch immediately because technical accuracy in lab testing exceeded 94%. | **ID:** Lanjutkan peluncuran nasional segera karena akurasi teknis di pengujian laboratorium sudah melampaui 94%.
  - _Rationale EN_: Technical readiness alone fails when cultural and operational readiness indicators show active sabotage risk.
  - _Rationale ID_: Kesiapan teknis saja akan gagal jika kesiapan budaya dan operasional menunjukkan risiko penolakan tinggi.
- [   ] `opt_1`: **EN:** Reassign software configuration to external consultants until branch turnover stabilizes naturally. | **ID:** Alihkan konfigurasi perangkat lunak ke konsultan eksternal hingga pergantian staf cabang mereda alami.
  - _Rationale EN_: Outsourcing configuration ignores the human change-management barrier inside the branches.
  - _Rationale ID_: Mengalihkan konfigurasi ke pihak luar mengabaikan hambatan manajemen perubahan di internal cabang.
- [KEY] `opt_2`: **EN:** Establish human-in-the-loop override rules, pilot co-tuning, and role-transition coaching. | **ID:** Tetapkan otoritas kendali manusia, pelibatan penyetelan pilot, dan pelatihan transisi peran.
  - _Rationale EN_: Correct: Addressing cultural fear and operational role clarity closes readiness gaps before rollout.
  - _Rationale ID_: Benar: Menjawab kekhawatiran budaya serta memperjelas peran operasional menutup kesenjangan kesiapan sebelum rilis.
- [   ] `opt_3`: **EN:** Remove the manual override button from the underwriting screen so officers cannot bypass the score. | **ID:** Hapus tombol koreksi manual pada layar persetujuan agar analis tidak bisa mengabaikan skor sistem.
  - _Rationale EN_: Removing human judgment creates compliance exposure and intensifies resistance rather than building readiness.
  - _Rationale ID_: Menghapus kendali manusia menimbulkan risiko kepatuhan dan memperparah penolakan internal.

- **Explanation (EN)**: Enterprise readiness assessment (BABOK Define Change Strategy) evaluates cultural attitude, operational capacity, and skill readiness. Transparent role design and co-piloting convert resistance into adoption.
- **Explanation (ID)**: Penilaian kesiapan organisasi (BABOK Define Change Strategy) mencakup kesiapan budaya, kapasitas operasional, dan keterampilan. Kejelasan peran dan keterlibatan dalam pilot membangun adopsi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0011 — strategy_needs | L2 (Apply / quantitative)

- **EN Stem**: A utility company evaluates two outage-management platforms using three weighted criteria: Compliance Fit (50%), Integration Effort (30%), and 3-Year TCO (20%) on a 1–10 scale. Platform X scores (8, 6, 9) and Platform Y scores (9, 5, 6). Which platform wins and by what weighted score?
- **ID Stem**: Perusahaan utilitas menilai dua platform manajemen pemadaman memakai tiga kriteria berbobot: Kesesuaian Kepatuhan (50%), Upaya Integrasi (30%), dan TCO 3-Tahun (20%) pada skala 1–10. Platform X meraih skor (8, 6, 9) dan Platform Y meraih (9, 5, 6). Platform mana yang unggul dan berapa skor tertimbangnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Decision Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Platform Y wins with 7.67 versus 7.33 for Platform X. | **ID:** Platform Y unggul dengan skor 7,67 dibanding 7,33 untuk Platform X.
  - _Rationale EN_: Reverses criteria or miscomputes unweighted averages (sum/3 = 7.67 for X and 6.67 for Y).
  - _Rationale ID_: Keliru mencampur rata-rata tak berbobot atau menukar nilai masing-masing opsi.
- [   ] `opt_1`: **EN:** Platform Y wins with 7.80 versus 7.40 for Platform X. | **ID:** Platform Y unggul dengan skor 7,80 dibanding 7,40 untuk Platform X.
  - _Rationale EN_: Applies the 50% weight to TCO and 20% to Compliance Fit in reverse order.
  - _Rationale ID_: Tertukar menerapkan bobot 50% ke TCO dan 20% ke Kesesuaian Kepatuhan.
- [   ] `opt_2`: **EN:** Platform X wins with 23.00 versus 20.00 for Platform Y. | **ID:** Platform X unggul dengan nilai 23,00 dibanding 20,00 untuk Platform Y.
  - _Rationale EN_: Sums unweighted raw scores (8+6+9 = 23 and 9+5+6 = 20) instead of multiplying by criterion weights.
  - _Rationale ID_: Menjumlahkan skor mentah tanpa mengalikan bobot kriteria masing-masing.
- [KEY] `opt_3`: **EN:** Platform X wins with 7.60 versus 7.20 for Platform Y. | **ID:** Platform X unggul dengan skor 7,60 dibanding 7,20 untuk Platform Y.
  - _Rationale EN_: Correct: X = 0.5(8) + 0.3(6) + 0.2(9) = 4.0 + 1.8 + 1.8 = 7.60; Y = 0.5(9) + 0.3(5) + 0.2(6) = 4.5 + 1.5 + 1.2 = 7.20.
  - _Rationale ID_: Benar: X = 0,5(8) + 0,3(6) + 0,2(9) = 7,60; Y = 0,5(9) + 0,3(5) + 0,2(6) = 7,20.

- **Explanation (EN)**: Using a Weighted Decision Matrix (BABOK Decision Analysis): Platform X = 0.50(8) + 0.30(6) + 0.20(9) = 7.60. Platform Y = 0.50(9) + 0.30(5) + 0.20(6) = 7.20. Platform X leads overall by 0.40 points.
- **Explanation (ID)**: Berdasarkan Weighted Decision Matrix (BABOK Decision Analysis): Platform X = 0,50(8) + 0,30(6) + 0,20(9) = 7,60, sedangkan Platform Y = 0,50(9) + 0,30(5) + 0,20(6) = 7,20.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0012 — strategy_needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: Six months into an e-pharmacy subscription initiative, delivery squads hit 100% of sprint outputs, yet Strategy Horizon telemetry reveals repeat-refill adoption remains under 4% versus the 25% target. Under the Agile Extension to BABOK, what action should the CBAP facilitate?
- **ID Stem**: Enam bulan berjalan pada inisiatif langganan e-farmasi, skuad menuntaskan 100% keluaran sprint, namun telemetri Strategy Horizon menunjukkan adopsi isi ulang tetap di bawah 4% dari target 25%. Menurut Agile Extension to BABOK, langkah apa yang harus difasilitasi CBAP?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-AGILE-EXT-V2` — Agile Extension to the BABOK Guide — Version 2 (Section: Planning Horizons — Strategy Horizon Feedback Loop | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Review outcome telemetry with sponsors to pivot or stop funding low-value sprint scope. | **ID:** Tinjau telemetri hasil bersama sponsor untuk pivot atau menyetop pendanaan cakupan lemah.
  - _Rationale EN_: Correct: Agile Extension Strategy Horizon uses empirical outcome feedback to adapt strategic direction and stop low-value spend.
  - _Rationale ID_: Benar: Strategy Horizon pada Agile Extension memakai umpan balik hasil nyata untuk mengadaptasi strategi dan mencegah pemborosan.
- [   ] `opt_1`: **EN:** Increase sprint velocity targets by 20% so remaining roadmap features launch ahead of the annual deadline. | **ID:** Naikkan target velositas sprint sebesar 20% agar sisa fitur peta jalan meluncur lebih cepat sebelum tenggat tahunan.
  - _Rationale EN_: Shipping unwanted features faster worsens sunk waste instead of validating customer value.
  - _Rationale ID_: Merilis fitur yang tidak diminati lebih cepat justru memperbesar pemborosan nilai.
- [   ] `opt_2`: **EN:** Lock the Initiative Horizon backlog for two quarters so marketing campaigns have stable features to promote. | **ID:** Kunci backlog Initiative Horizon selama dua kuartal agar kampanye pemasaran memiliki daftar fitur yang stabil.
  - _Rationale EN_: Freezing the backlog prevents evidence-based adaptation when customer behavior disproves initial assumptions.
  - _Rationale ID_: Membekukan backlog menghalangi adaptasi berbasis bukti saat perilaku pengguna membantah asumsi awal.
- [   ] `opt_3`: **EN:** Convert sprint velocity metrics into earned value indices to assure sponsors the project remains on track. | **ID:** Konversi metrik velositas sprint menjadi indeks nilai hasil untuk meyakinkan sponsor bahwa proyek berjalan lancar.
  - _Rationale EN_: Reporting output delivery as strategic success hides the 21-point outcome shortfall.
  - _Rationale ID_: Menyajikan pencapaian keluaran sebagai keberhasilan strategis menutupi kegagalan hasil bisnis.

- **Explanation (EN)**: IIBA Agile Extension v2 connects three planning horizons (Strategy, Initiative, Delivery). When Delivery outputs fail to move Strategy outcomes, the BA leads an evidence-based pivot or stop decision.
- **Explanation (ID)**: IIBA Agile Extension v2 menghubungkan tiga horizon perencanaan (Strategy, Initiative, Delivery). Bila keluaran tidak menggerakkan hasil strategis, BA memfasilitasi evaluasi pivot atau penghentian inisiatif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0013 — strategy_needs | L3 (Analyze / analytical)

- **EN Stem**: Over three consecutive releases, 35% of user stories failed user acceptance testing because exception rules for tax exemptions were discovered only during UAT. As part of Identify Business Analysis Performance Improvements, what root-cause action is most effective?
- **ID Stem**: Selama tiga rilis berturut-turut, 35% user story gagal uji penerimaan pengguna karena aturan pengecualian pajak baru terungkap saat UAT. Sebagai bagian dari Identify Business Analysis Performance Improvements, tindakan akar masalah mana yang paling efektif?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Business Analysis Planning and Monitoring — Identify Business Analysis Performance Improvements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mandate zero backlog edits once a story enters the sprint regardless of discovered tax errors. | **ID:** Wajibkan nol perubahan backlog setelah story masuk sprint meski ditemukan kesalahan aturan pajak.
  - _Rationale EN_: Blocking necessary rule corrections guarantees releasing non-compliant tax calculations.
  - _Rationale ID_: Menolak perbaikan aturan pajak yang keliru justru meloloskan perhitungan pajak yang salah ke produksi.
- [KEY] `opt_1`: **EN:** Embed edge-case decision tables and tax SME checks into the Definition of Ready. | **ID:** Masukkan tabel keputusan kasus tepi dan tinjauan SME pajak ke Definition of Ready.
  - _Rationale EN_: Correct: Fixing upstream discovery and readiness criteria directly prevents repeated exception defects in UAT.
  - _Rationale ID_: Benar: Memperbaiki kriteria kesiapan dan penelusuran hulu langsung mencegah cacat pengecualian berulang saat UAT.
- [   ] `opt_2`: **EN:** Extend the UAT window by two weeks each release so testers have extra capacity to log exemption defects. | **ID:** Perpanjang durasi UAT dua minggu di tiap rilis agar penguji punya waktu ekstra mencatat cacat pengecualian.
  - _Rationale EN_: Expanding late testing buffers accommodates defects rather than eliminating the upstream requirements gap.
  - _Rationale ID_: Memperpanjang masa uji hanya menoleransi cacat alih-alih menutup celah analisis di hulu.
- [   ] `opt_3`: **EN:** Transfer defect triage ownership from the BA team to automated CI test runners. | **ID:** Alihkan kepemilikan triase cacat dari tim BA ke pelaksana uji CI otomatis.
  - _Rationale EN_: Automated runners cannot invent missing tax business rules that were never elicited.
  - _Rationale ID_: Otomatisasi pengujian tidak dapat menciptakan aturan bisnis pajak yang belum pernah digali.

- **Explanation (EN)**: BABOK Identify Business Analysis Performance Improvements uses metrics (such as UAT defect bounce rates caused by missing rules) to refine elicitation and verification checklists upstream.
- **Explanation (ID)**: BABOK Identify Business Analysis Performance Improvements memanfaatkan metrik seperti tingkat penolakan UAT untuk memperbaiki daftar periksa penggalian dan verifikasi kebutuhan di tahap awal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0014 — elicitation | L2 (Apply / situational_judgment)

- **EN Stem**: Cold-chain warehouse dispatchers routinely deviate from printed safety SOPs to hit morning truck cutoffs, yet stay silent during manager-attended focus groups. Which combination of techniques should the CBAP select in Prepare for Elicitation?
- **ID Stem**: Petugas pengiriman gudang rantai dingin rutin menyimpang dari SOP cetak demi mengejar jadwal truk pagi, namun diam saat diskusi kelompok yang dihadiri manajer. Kombinasi teknik mana yang tepat dipilih CBAP pada Prepare for Elicitation?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Elicitation and Collaboration — Prepare for Elicitation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Schedule a larger cross-departmental town hall with warehouse VPs to demand candid feedback. | **ID:** Jadwalkan pertemuan besar lintas departemen bersama para VP gudang guna meminta masukan jujur.
  - _Rationale EN_: Increasing executive visibility deepens psychological pressure and further suppresses honest disclosure.
  - _Rationale ID_: Kehadiran eksekutif yang lebih ramai justru memperbesar tekanan dan membungkam keterbukaan staf.
- [   ] `opt_1`: **EN:** Model the new software strictly from the printed SOP manual because official policies define legal compliance. | **ID:** Rancang perangkat lunak murni dari manual SOP cetak karena kebijakan resmi menentukan kepatuhan hukum.
  - _Rationale EN_: Building solely around ignored SOPs creates unusable tools that staff will immediately work around again.
  - _Rationale ID_: Membangun sistem hanya dari SOP yang tak dijalankan memicu sistem ditolak atau diakali kembali oleh pengguna.
- [KEY] `opt_2`: **EN:** Pair SOP document analysis with individual on-floor observation during live dispatch shifts. | **ID:** Padukan analisis dokumen SOP dengan observasi individu langsung saat jam pengiriman nyata.
  - _Rationale EN_: Correct: Document analysis establishes baseline expectations while on-floor observation surfaces tacit deviations safely.
  - _Rationale ID_: Benar: Analisis dokumen memetakan aturan baku sedangkan observasi lapangan mengungkap penyimpangan nyata tanpa tekanan kelompok.
- [   ] `opt_3`: **EN:** Email an anonymous multiple-choice survey asking workers which SOP clauses they deliberately ignore. | **ID:** Kirim survei pilihan ganda anonim untuk menanyakan pasal SOP mana yang sengaja dilanggar pekerja.
  - _Rationale EN_: Self-reported violation surveys suffer severe fear bias and miss unarticulated workflow steps.
  - _Rationale ID_: Survei pelanggaran aturan rentan bias ketakutan dan melewatkan langkah kerja tak terucapkan.

- **Explanation (EN)**: BABOK Prepare for Elicitation advises matching technique to context: pairing Document Analysis with Observation reveals the true gap between prescribed rules and actual operational reality.
- **Explanation (ID)**: BABOK Prepare for Elicitation menekankan pemilihan teknik sesuai konteks: memadukan Analisis Dokumen dan Observasi menyingkap selisih nyata antara SOP tertulis dan praktik kerja.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0015 — elicitation | L2 (Apply / situational_judgment)

- **EN Stem**: During a pricing-engine workshop, an outspoken VP asserts his preferred discount tier in the first two minutes, and junior pricing analysts immediately stop offering alternative data. How should the CBAP facilitator restructure the session?
- **ID Stem**: Dalam lokakarya mesin penetapan harga, seorang VP vokal langsung mematok skema diskon pilihannya di dua menit pertama sehingga analis junior seketika berhenti memberi data pembanding. Bagaimana fasilitator CBAP menata ulang sesi tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Workshops & Collaborative Games | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** End the workshop early and adopt the VP’s discount tier since executive sponsors hold final authority. | **ID:** Akhiri lokakarya lebih cepat dan terapkan skema diskon VP karena sponsor eksekutif memegang otoritas akhir.
  - _Rationale EN_: Accepting unchallenged opinion defeats elicitation and risks launching flawed pricing rules.
  - _Rationale ID_: Menerima opini tanpa uji data menggagalkan tujuan penggalian dan berisiko melahirkan aturan harga yang keliru.
- [   ] `opt_1`: **EN:** Ask junior analysts aloud in front of the VP to state whether they disagree with his proposal. | **ID:** Tanyakan secara lisan di depan VP apakah para analis junior tidak setuju dengan usulannya.
  - _Rationale EN_: Publicly forcing juniors to contradict a VP worsens social risk and yields polite compliance.
  - _Rationale ID_: Memaksa staf junior membantah VP di forum terbuka memperbesar tekanan sosial dan memicu kepatuhan semu.
- [   ] `opt_2`: **EN:** Split the room by seniority forever and avoid holding joint alignment sessions. | **ID:** Pisahkan peserta berdasarkan senioritas secara permanen dan hentikan sesi penyelarasan bersama.
  - _Rationale EN_: Permanent separation prevents shared negotiation and cross-level understanding of trade-offs.
  - _Rationale ID_: Pemisahan permanen menghalangi negosiasi bersama dan pemahaman lintas level atas dampak bisnis.
- [KEY] `opt_3`: **EN:** Switch to silent written idea generation followed by anonymous clustering and round-robin discussion. | **ID:** Beralih ke penulisan ide secara senyap diikuti pengelompokan anonim dan diskusi bergilir.
  - _Rationale EN_: Correct: Nominal Group / silent brainwriting separates idea generation from hierarchy pressure.
  - _Rationale ID_: Benar: Teknik penulisan senyap dan pengelompokan anonim memisahkan penyampaian gagasan dari tekanan hierarki.

- **Explanation (EN)**: Per BABOK Workshops and Collaborative Games techniques, silent brainwriting or Nominal Group Technique neutralizes anchoring by dominant voices while preserving joint group synthesis.
- **Explanation (ID)**: Menurut teknik Workshops dan Collaborative Games pada BABOK, penulisan ide senyap atau Nominal Group Technique meredam dominasi suara tertentu tanpa mengorbankan sintesis bersama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0016 — elicitation | L1 (Understand / conceptual)

- **EN Stem**: Hospital pharmacists approved a 40-page text requirements document for an electronic prescription module, yet during usability walkthroughs they still struggled to spot missing allergy-override controls. Which elicitation technique best surfaces those tacit clinical rules early?
- **ID Stem**: Apoteker rumah sakit menyetujui dokumen kebutuhan teks 40 halaman untuk modul resep elektronik, namun tetap sulit mendeteksi kontrol penimpaan alergi yang terlewat hingga berjalan di layar. Teknik penggalian mana yang paling efektif menyingkap aturan klinis tersembunyi sejak dini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Prototyping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Walk pharmacists through clickable low-fidelity screen prototypes with realistic sample prescriptions. | **ID:** Ajak apoteker menelusuri prototipe layar interaktif tingkat rendah menggunakan contoh resep yang realistis.
  - _Rationale EN_: Correct: Prototyping turns abstract text into concrete workflows that trigger immediate tacit domain memory.
  - _Rationale ID_: Benar: Prototipe mengubah teks abstrak menjadi alur nyata yang cepat memicu ingatan aturan klinis tersembunyi.
- [   ] `opt_1`: **EN:** Reformat the 40-page document into numbered shall-statements with a denser glossary appendix. | **ID:** Ubah dokumen 40 halaman menjadi daftar pernyataan bernomor beserta lampiran glosarium yang lebih rinci.
  - _Rationale EN_: More formal prose still suffers from cognitive overload and fails to simulate live clinical sequencing.
  - _Rationale ID_: Teks formal yang lebih panjang tetap memicu kelelahan baca dan tidak mensimulasikan alur kerja nyata.
- [   ] `opt_2`: **EN:** Conduct longer structured interviews asking pharmacists to recite every rare override case from memory. | **ID:** Adakan wawancara terstruktur lebih lama untuk meminta apoteker menghafal setiap kasus pengecualian langka.
  - _Rationale EN_: Unaided recall misses contextual cues that only appear when viewing an actual prescribing screen.
  - _Rationale ID_: Daya ingat tanpa alat bantu sering melewatkan petunjuk kontekstual yang baru muncul saat melihat antarmuka.
- [   ] `opt_3`: **EN:** Wait until beta deployment in one pharmacy ward to collect live production bug tickets. | **ID:** Tunggu hingga penerapan beta di satu bangsal farmasi untuk mengumpulkan tiket gangguan produksi.
  - _Rationale EN_: Discovering medication-allergy controls in live wards creates severe patient-safety and rework risks.
  - _Rationale ID_: Menemukan celah kontrol alergi obat saat uji klinis langsung membahayakan keselamatan pasien.

- **Explanation (EN)**: BABOK Prototyping helps stakeholders visualize future interactions using realistic scenarios, rapidly uncovering tacit edge cases and missing controls long before software construction.
- **Explanation (ID)**: Teknik Prototyping dalam BABOK membantu pemangku kepentingan membayangkan interaksi nyata melalui skenario tiruan sehingga kasus tepi terungkap jauh sebelum penulisan kode.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0017 — elicitation | L3 (Analyze / analytical)

- **EN Stem**: During Confirm Elicitation Results for a warranty portal, regional supervisors state claims under $500 settle automatically, whereas call-center agents insist every claim over $150 requires manual sign-off. How should the CBAP resolve this discrepancy?
- **ID Stem**: Saat Confirm Elicitation Results pada portal garansi, supervisor wilayah menyatakan klaim di bawah $500 disetujui otomatis, sedangkan agen pusat panggilan menegaskan klaim di atas $150 wajib tinjauan manual. Bagaimana CBAP menyelesaikan perbedaan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Elicitation and Collaboration — Confirm Elicitation Results | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Build a configurable dropdown letting agents pick either $150 or $500 per call at their discretion. | **ID:** Bangun pilihan konfigurasi agar agen bebas memilih batas $150 atau $500 per panggilan sesuai pertimbangan sendiri.
  - _Rationale EN_: Delegating inconsistent financial thresholds to agent discretion breaks internal audit controls.
  - _Rationale ID_: Menyerahkan batas persetujuan finansial ke diskresi bebas agen merusak pengendalian audit internal.
- [KEY] `opt_1`: **EN:** Inspect system configuration logs and settled claim samples, then align both stakeholder groups. | **ID:** Audit log konfigurasi sistem dan sampel klaim selesai lalu selaraskan kedua pihak.
  - _Rationale EN_: Correct: Triangulating verbal accounts with authoritative system evidence establishes verified current rules.
  - _Rationale ID_: Benar: Triangulasi pernyataan lisan dengan bukti sistem dan data historis memastikan fakta sebelum disepakati bersama.
- [   ] `opt_2`: **EN:** Adopt the $500 threshold because supervisors hold higher organizational rank than call-center agents. | **ID:** Gunakan batas $500 karena supervisor memiliki jabatan struktural lebih tinggi dibanding agen pusat panggilan.
  - _Rationale EN_: Rank does not guarantee technical accuracy; outdated policy assumptions often differ from live system rules.
  - _Rationale ID_: Jabatan tinggi tidak menjamin akurasi aturan teknis yang berjalan di sistem saat ini.
- [   ] `opt_3`: **EN:** Average the two figures to $325 as a balanced compromise requirement in the first release. | **ID:** Ambil nilai tengah $325 sebagai kompromi kebutuhan yang seimbang pada rilis pertama.
  - _Rationale EN_: Arbitrary averaging invents a non-existent business rule without policy or empirical basis.
  - _Rationale ID_: Merata-ratakan angka menciptakan aturan bisnis fiktif tanpa dasar kebijakan maupun bukti data.

- **Explanation (EN)**: Confirm Elicitation Results (BABOK v3) requires cross-referencing conflicting stakeholder statements against documented policies and empirical system records to establish an authoritative baseline.
- **Explanation (ID)**: Confirm Elicitation Results (BABOK v3) mewajibkan verifikasi silang pernyataan yang bertentangan terhadap kebijakan tertulis dan rekaman sistem aktual.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0018 — elicitation | L1 (Understand / conceptual)

- **EN Stem**: An executive steering committee stops reading requirements reviews after the BA distributes a 180-page field-level JSON schema specification meant for API engineers. What adjustment reflects Communicate Business Analysis Information best practices?
- **ID Stem**: Komite pengarah eksekutif berhenti membaca tinjauan kebutuhan setelah BA membagikan spesifikasi skema JSON 180 halaman yang sebenarnya ditujukan untuk insinyur API. Penyesuaian mana yang mencerminkan praktik terbaik Communicate Business Analysis Information?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Elicitation and Collaboration — Communicate Business Analysis Information | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Eliminate technical field specifications altogether so every audience reads identical two-page executive summaries. | **ID:** Hapus seluruh spesifikasi field teknis agar semua audiens membaca ringkasan eksekutif dua halaman yang sama.
  - _Rationale EN_: Removing precision starves engineering and QA teams of unambiguous implementation rules.
  - _Rationale ID_: Menghapus spesifikasi rinci membuat tim rekayasa dan QA kekurangan aturan implementasi yang jelas.
- [   ] `opt_1`: **EN:** Deliver raw database ERDs orally via slide deck walkthroughs without written artifacts for any team. | **ID:** Sampaikan ERD basis data secara lisan lewat paparan slide tanpa dokumen tertulis bagi tim mana pun.
  - _Rationale EN_: Purely verbal walkthroughs fail to preserve verifiable technical contracts.
  - _Rationale ID_: Paparan lisan saja gagal menjaga keutuhan kontrak spesifikasi teknis yang dapat diverifikasi.
- [KEY] `opt_2`: **EN:** Provide executive capability summaries while linking detailed JSON schemas for engineers and architects. | **ID:** Sajikan ringkasan kapabilitas eksekutif sembari menautkan skema JSON rinci bagi insinyur.
  - _Rationale EN_: Correct: BABOK recommends tailoring package abstraction, format, and detail to each stakeholder group’s role.
  - _Rationale ID_: Benar: BABOK menyarankan penyesuaian tingkat abstraksi, format, dan kedalaman informasi sesuai peran audiens.
- [   ] `opt_3`: **EN:** Require executives to complete a technical JSON literacy briefing before the next steering meeting. | **ID:** Wajibkan eksekutif mengikuti pembekalan literasi JSON teknis sebelum rapat komite pengarah berikutnya.
  - _Rationale EN_: Forcing executives into code-level detail wastes governance time instead of communicating at business abstraction.
  - _Rationale ID_: Memaksa eksekutif membaca detail teknis menyia-nyiakan waktu tata kelola alih-alih menyajikan abstraksi bisnis.

- **Explanation (EN)**: BABOK Communicate Business Analysis Information emphasizes matching information packages—executive summaries, visual models, or detailed specs—to each stakeholder’s decision-making responsibility.
- **Explanation (ID)**: BABOK Communicate Business Analysis Information menekankan penyusunan paket informasi—ringkasan strategis, model visual, hingga spesifikasi rinci—sesuai kebutuhan keputusan tiap pemangku kepentingan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0019 — elicitation | L4 (Evaluate / situational_judgment)

- **EN Stem**: Privacy officers keep declining hour-long sprint reviews on a telehealth platform, only to block releases three days before go-live due to missed consent logs. How should the CBAP strengthen Manage Stakeholder Collaboration?
- **ID Stem**: Petugas privasi terus menolak undangan tinjauan sprint berdurasi satu jam pada platform telemedis, namun memblokir rilis tiga hari sebelum peluncuran karena log persetujuan terlewat. Bagaimana CBAP memperkuat Manage Stakeholder Collaboration?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Elicitation and Collaboration — Manage Stakeholder Collaboration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Report missed meeting attendance to the chief compliance officer so attendance becomes mandatory. | **ID:** Laporkan ketidakhadiran rapat ke direktur kepatuhan agar kehadiran penuh di seluruh tinjauan diwajibkan.
  - _Rationale EN_: Mandating hour-long general demos ignores why busy specialists opted out and breeds resentment.
  - _Rationale ID_: Memaksakan kehadiran pada demo umum berdurasi panjang mengabaikan alasan pakar absen dan memicu gesekan.
- [   ] `opt_1`: **EN:** Remove privacy sign-off from the release checklist and rely on standard encryption terms of service. | **ID:** Hapus persetujuan privasi dari daftar periksa rilis dan cukup andalkan ketentuan enkripsi standar.
  - _Rationale EN_: Bypassing privacy approval creates severe statutory violation exposure in telehealth.
  - _Rationale ID_: Melewati persetujuan privasi menimbulkan paparan pelanggaran hukum berat pada layanan kesehatan.
- [   ] `opt_2`: **EN:** Wait until code freeze each quarter and send the entire compiled codebase to legal for full inspection. | **ID:** Tunggu hingga pembekuan kode tiap kuartal lalu kirim seluruh basis kode terkompilasi ke tim legal untuk diperiksa.
  - _Rationale EN_: Late batch handoffs recreate the exact pre-launch bottleneck the team needs to eliminate.
  - _Rationale ID_: Penyerahan massal di akhir justru mengulang kemacetan pra-rilis yang ingin dihindari.
- [KEY] `opt_3`: **EN:** Co-design a 15-minute async privacy check focused on data-flow diffs before build. | **ID:** Rancang cek privasi asinkron 15 menit yang fokus pada perubahan aliran data pra-bangun.
  - _Rationale EN_: Correct: Tailoring concise, targeted collaboration checkpoints respects expert bandwidth and embeds compliance early.
  - _Rationale ID_: Benar: Pos pemeriksaan singkat dan terarah menghargai waktu pakar sekaligus menanamkan kepatuhan sejak awal.

- **Explanation (EN)**: BABOK Manage Stakeholder Collaboration focuses on sustaining shared commitment by adapting cadence and channels so busy subject-matter experts engage productively on critical risks.
- **Explanation (ID)**: BABOK Manage Stakeholder Collaboration berfokus menjaga komitmen bersama dengan menyesuaikan ritme dan kanal interaksi agar pakar terbatas tetap terlibat efektif pada risiko kunci.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0020 — elicitation | L3 (Analyze / analytical)

- **EN Stem**: While auditing a core banking RTM before user acceptance, the CBAP discovers twelve dark-mode dashboard widgets that trace to no approved business objective, alongside two AML reporting clauses with zero linked test cases. What do these two findings reveal?
- **ID Stem**: Saat mengaudit RTM perbankan inti sebelum uji penerimaan, CBAP menemukan dua belas widget dasbor tanpa induk tujuan bisnis yang disetujui, serta dua klausul pelaporan AML tanpa kasus uji terkait. Apa yang ditunjukkan kedua temuan tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Life Cycle Management — Trace Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Orphaned widgets show gold-plating scope creep; untested AML rules show incomplete coverage. | **ID:** Widget tanpa induk menandakan gold plating; klausul AML tanpa uji menandakan cakupan kurang.
  - _Rationale EN_: Correct: Backward tracing exposes unauthorized scope additions; forward tracing exposes unverified mandatory needs.
  - _Rationale ID_: Benar: Penelusuran mundur menyingkap penambahan ruang lingkup tanpa dasar bisnis; penelusuran maju mengungkap kewajiban yang belum teruji.
- [   ] `opt_1`: **EN:** Both gaps are harmless documentation lag that can be resolved by auto-generating test IDs after go-live. | **ID:** Kedua temuan sekadar keterlambatan dokumentasi yang bisa dibereskan dengan membuat ID uji otomatis pasca-rilis.
  - _Rationale EN_: Untested AML reporting clauses represent severe compliance risk and cannot wait until after go-live.
  - _Rationale ID_: Klausul pelaporan AML yang belum diuji merupakan risiko kepatuhan serius yang tak boleh ditunda pasca-rilis.
- [   ] `opt_2`: **EN:** The widgets prove forward traceability succeeded, whereas the AML clauses belong solely in architecture diagrams. | **ID:** Widget tersebut membuktikan keterlacakan maju berhasil, sedangkan klausul AML cukup berada di diagram arsitektur.
  - _Rationale EN_: Features lacking parent business objectives fail backward traceability, and regulatory clauses require verification tests.
  - _Rationale ID_: Fitur tanpa tujuan bisnis induk gagal pada keterlacakan mundur dan aturan wajib tetap memerlukan pengujian.
- [   ] `opt_3`: **EN:** Backward traceability applies exclusively to hardware procurement, not software dashboards or compliance. | **ID:** Keterlacakan mundur hanya berlaku pada pengadaan perangkat keras, bukan dasbor lunak maupun kepatuhan.
  - _Rationale EN_: Bidirectional traceability applies across all business, stakeholder, solution, and compliance requirements.
  - _Rationale ID_: Keterlacakan dua arah berlaku di seluruh lapisan kebutuhan bisnis, solusi, dan kepatuhan.

- **Explanation (EN)**: BABOK Trace Requirements establishes bidirectional links: backward to business goals (preventing gold-plating) and forward to design and verification tests (ensuring complete regulatory coverage).
- **Explanation (ID)**: BABOK Trace Requirements membangun tautan dua arah: ke belakang menuju tujuan bisnis (mencegah gold-plating) dan ke depan menuju desain serta kasus uji (memastikan cakupan utuh).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0021 — elicitation | L4 (Evaluate / situational_judgment)

- **EN Stem**: Two weeks before integration testing on a telecom billing platform, Product Marketing requests adding a "multi-currency invoice toggle" to a baselined customer screen, calling it a simple UI field. What must the CBAP evaluate under Assess Requirements Changes?
- **ID Stem**: Dua minggu sebelum uji integrasi platform penagihan telekomunikasi, Pemasaran Produk meminta tambahan "pilihan faktur multi-mata uang" di layar pelanggan yang sudah dibekukan, dan menyebutnya sekadar kolom UI sederhana. Apa yang wajib dievaluasi CBAP menurut Assess Requirements Changes?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Life Cycle Management — Assess Requirements Changes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Reject every late UI change automatically because baselined screens cannot be modified post-design. | **ID:** Tolak setiap perubahan UI terlambat secara otomatis karena layar yang telah dibekukan tidak boleh dimodifikasi.
  - _Rationale EN_: Automatic rejection without impact evaluation prevents business sponsors from making informed value trade-offs.
  - _Rationale ID_: Penolakan otomatis tanpa analisis dampak menghalangi sponsor menimbang nilai bisnis secara objektif.
- [KEY] `opt_1`: **EN:** Assess ripples across FX sourcing, tax rounding, ledger postings, and regression tests. | **ID:** Telusuri dampak ke kurs valas, pembulatan pajak, posting buku besar, dan uji regresi.
  - _Rationale EN_: Correct: Assess Requirements Changes evaluates full upstream/downstream cost, risk, data, and schedule impact.
  - _Rationale ID_: Benar: Assess Requirements Changes menelusuri dampak penuh biaya, risiko, struktur data, integrasi hilir, dan jadwal.
- [   ] `opt_2`: **EN:** Estimate only front-end developer hours for the dropdown widget so change review stays agile and fast. | **ID:** Estimasi jam kerja pengembang front-end untuk komponen dropdown saja agar tinjauan perubahan tetap gesit.
  - _Rationale EN_: Ignoring billing, tax, and accounting dependencies hides major effort and creates production ledger errors.
  - _Rationale ID_: Mengabaikan ketergantungan pajak dan akuntansi menyembunyikan biaya besar dan memicu selisih pembukuan.
- [   ] `opt_3`: **EN:** Approve the toggle immediately under the assumption currency conversion uses standard browser locale settings. | **ID:** Setujui tombol tersebut langsung dengan asumsi konversi mata uang memakai pengaturan lokal peramban standar.
  - _Rationale EN_: Browser locale does not provide audited accounting FX rates or statutory tax compliance.
  - _Rationale ID_: Pengaturan peramban tidak menyediakan kurs akuntansi teraudit maupun aturan pembulatan pajak resmi.

- **Explanation (EN)**: BABOK Assess Requirements Changes prevents underestimating "small" UI requests by tracing dependency impacts across data schemas, business rules, downstream systems, testing, and benefit realization.
- **Explanation (ID)**: BABOK Assess Requirements Changes mencegah kekeliruan meremehkan perubahan UI kecil dengan menelusuri dampaknya terhadap skema data, aturan bisnis, sistem hilir, dan pengujian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0022 — elicitation | L1 (Understand / conceptual)

- **EN Stem**: Four digital product squads (mortgages, credit cards, SME loans, and wealth accounts) each maintain separate Know-Your-Customer identity rules that frequently drift out of compliance when regulations update. Which RLCM practice solves this structurally?
- **ID Stem**: Empat skuad produk digital (KPR, kartu kredit, pinjaman UKM, dan wealth) masing-masing mengelola aturan identitas KYC secara terpisah sehingga kerap tidak sinkron saat regulasi berubah. Praktik RLCM mana yang menuntaskan masalah ini secara struktural?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Life Cycle Management — Maintain Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Merge all four banking product backlogs into a single monolithic release train with one annual deployment. | **ID:** Gabungkan seluruh backlog empat produk menjadi satu kereta rilis monolitik dengan satu rilis tahunan.
  - _Rationale EN_: Coupling unrelated product release cadences reduces agility instead of sharing modular requirements.
  - _Rationale ID_: Menyatukan jadwal rilis semua produk mengorbankan kelincahan padahal cukup berbagi komponen kebutuhan.
- [   ] `opt_1`: **EN:** Delete older project requirements after launch and rely solely on production API code as documentation. | **ID:** Hapus kebutuhan proyek lama setelah peluncuran dan jadikan kode API produksi sebagai satu-satunya dokumentasi.
  - _Rationale EN_: Code alone obscures business intent and audit rationale needed for future regulatory updates.
  - _Rationale ID_: Kode saja mengaburkan maksud bisnis dan alasan hukum yang dibutuhkan saat regulasi diperbarui.
- [KEY] `opt_2`: **EN:** Generalize and maintain canonical KYC rules in a shared enterprise repository for cross-product reuse. | **ID:** Abstraksikan dan pelihara aturan KYC kanonik di repositori bersama perusahaan untuk digunakan ulang lintas produk.
  - _Rationale EN_: Correct: BABOK Maintain Requirements promotes abstracting stable compliance rules into reusable enterprise assets.
  - _Rationale ID_: Benar: BABOK Maintain Requirements mendorong abstraksi aturan kepatuhan yang stabil ke repositori bersama.
- [   ] `opt_3`: **EN:** Assign a senior analyst to copy-paste updated regulatory paragraphs into all four squad wikis monthly. | **ID:** Tugaskan analis senior menyalin paragraf regulasi terbaru ke wiki keempat skuad secara manual tiap bulan.
  - _Rationale EN_: Manual copy-paste perpetuates duplication and invites version drift across teams.
  - _Rationale ID_: Penyalinan manual melanggengkan duplikasi dan tetap rawan perbedaan versi antar tim.

- **Explanation (EN)**: BABOK Maintain Requirements aims to preserve requirement accuracy and facilitate reuse across initiatives by storing abstracted, system-agnostic enterprise business rules centrally.
- **Explanation (ID)**: BABOK Maintain Requirements menjaga akurasi kebutuhan serta mendorong penggunaan ulang lintas proyek dengan menyimpan aturan bisnis yang terabstraksi secara terpusat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0023 — elicitation | L4 (Evaluate / situational_judgment)

- **EN Stem**: At the approval gate for an order-to-cash system, the CFO demands hard credit-limit blocks on every overdue account, while the Sales VP refuses approval unless reps can override blocks freely. How should the CBAP broker approval?
- **ID Stem**: Pada gerbang persetujuan sistem order-to-cash, CFO menuntut pemblokiran keras bagi tiap akun menunggak, sementara VP Penjualan menolak menyetujui kecuali staf penjualan bebas membuka blokir. Bagaimana CBAP menjembatani persetujuan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Life Cycle Management — Approve Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Side with the CFO’s hard block immediately because financial controls outrank commercial targets. | **ID:** Pilih pemblokiran keras CFO secara langsung karena pengendalian keuangan selalu mengalahkan target penjualan.
  - _Rationale EN_: Unilateral siding without resolving the legitimate revenue-churn concern undermines adoption and approval.
  - _Rationale ID_: Memihak sepihak tanpa menjawab kekhawatiran retensi pelanggan melemahkan adopsi sistem.
- [   ] `opt_1`: **EN:** Mark the requirement provisionally approved and let developers code both behaviors behind a random flag. | **ID:** Tandai kebutuhan disetujui sementara lalu minta pengembang membangun kedua perilaku di balik pengaturan acak.
  - _Rationale EN_: Ambiguous dual behavior leaves governance unresolved and wastes engineering effort.
  - _Rationale ID_: Perilaku ganda yang menggantung membuang upaya rekayasa dan mengaburkan tata kelola.
- [   ] `opt_2`: **EN:** Remove credit-limit validation from Phase 1 entirely so both executives sign off on the remaining screens. | **ID:** Keluarkan validasi batas kredit dari Fase 1 agar kedua eksekutif mau menandatangani layar lainnya.
  - _Rationale EN_: Dropping a core control compromises the business objective of reducing bad-debt exposure.
  - _Rationale ID_: Menghapus kontrol inti menggagalkan tujuan bisnis menekan piutang tak tertagih.
- [KEY] `opt_3`: **EN:** Broker risk-tiered override thresholds tied to delinquency age and executive approval. | **ID:** Fasilitasi batas penimpaan bertingkat sesuai umur tunggakan dan otorisasi eksekutif.
  - _Rationale EN_: Correct: BABOK Approve Requirements guides stakeholders through objective criteria and risk-tiered compromises aligned to business goals.
  - _Rationale ID_: Benar: BABOK Approve Requirements mengarahkan kesepakatan melalui kriteria objektif dan kompromi berbasis risiko.

- **Explanation (EN)**: Approve Requirements (BABOK v3) resolves stakeholder conflicts by tying options to enterprise risk tolerance and measurable objectives—such as risk-tiered overrides rather than binary all-or-nothing rules.
- **Explanation (ID)**: Approve Requirements (BABOK v3) menyelesaikan konflik dengan mengaitkan opsi ke toleransi risiko dan tujuan bisnis—seperti aturan pengecualian bertingkat alih-alih kebijakan kaku.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0024 — analysis_design | L1 (Understand / conceptual)

- **EN Stem**: To migrate from a legacy mainframe to a cloud ERP, the project specifies a one-time cleansing utility to deduplicate 12 years of vendor tax IDs plus a two-week parallel reconciliation runbook. Under the BABOK requirements schema, how are these classified?
- **ID Stem**: Untuk bermigrasi dari mainframe lama ke ERP cloud, proyek menetapkan utilitas pembersihan satu kali guna menghapus duplikasi NPWP vendor 12 tahun serta buku panduan rekonsiliasi paralel dua minggu. Menurut skema BABOK, bagaimana kebutuhan ini diklasifikasikan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Core Concepts — Requirements Classification Schema | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Transition requirements, because they exist only to bridge current and future states. | **ID:** Kebutuhan transisi, karena hanya sementara untuk menjembatani kondisi saat ini ke masa depan.
  - _Rationale EN_: Correct: BABOK defines Transition Requirements as temporary capabilities needed for migration, training, and cutover.
  - _Rationale ID_: Benar: BABOK mendefinisikan Transition Requirements sebagai kapabilitas sementara untuk migrasi, pelatihan, dan peralihan.
- [   ] `opt_1`: **EN:** Non-functional requirements, because data hygiene improves permanent system reliability. | **ID:** Kebutuhan non-fungsional, karena kebersihan data meningkatkan keandalan sistem secara permanen.
  - _Rationale EN_: Permanent ongoing quality attributes are NFRs; one-time migration utilities and two-week cutover runbooks are temporary.
  - _Rationale ID_: Atribut kualitas permanen adalah NFR, sedangkan utilitas migrasi satu kali bersifat sementara.
- [   ] `opt_2`: **EN:** Business requirements, because vendor consolidation saves procurement expenditure. | **ID:** Kebutuhan bisnis, karena konsolidasi vendor menghemat anggaran pengadaan.
  - _Rationale EN_: Business requirements express high-level strategic goals and desired outcomes, not temporary cutover mechanics.
  - _Rationale ID_: Business requirements menyatakan tujuan strategis tingkat tinggi, bukan mekanisme teknis peralihan sementara.
- [   ] `opt_3`: **EN:** Stakeholder requirements, because finance clerks operate the reconciliation spreadsheet. | **ID:** Kebutuhan pemangku kepentingan, karena staf keuangan mengoperasikan lembar rekonsiliasi tersebut.
  - _Rationale EN_: Temporary cutover artifacts that retire once migration completes are specifically Transition Requirements.
  - _Rationale ID_: Artefak sementara yang berhenti dipakai setelah migrasi selesai masuk kategori Transition Requirements.

- **Explanation (EN)**: BABOK Requirements Classification Schema distinguishes Transition Requirements from ongoing Solution Requirements: once the organization stabilizes in the future state, transition utilities and parallel runbooks are retired.
- **Explanation (ID)**: Skema Klasifikasi Kebutuhan BABOK membedakan Transition Requirements dari Solution Requirements permanen: setelah kondisi masa depan stabil, utilitas migrasi dan runbook paralel dihentikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0025 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: During a peer review under Verify Requirements, an analyst flags the draft specification: "The claims portal shall respond fast during peak load and provide an intuitive layout." Which rewrite satisfies ISO/IEC/IEEE 29148 verification criteria?
- **ID Stem**: Saat tinjauan sejawat pada Verify Requirements, analis menandai draf: "Portal klaim harus merespons cepat saat beban puncak serta menyediakan tata letak yang intuitif." Penulisan ulang mana yang memenuhi kriteria verifikasi ISO/IEC/IEEE 29148?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-29148-2018` — ISO/IEC/IEEE 29148:2018 Systems and Software Engineering — Requirements Engineering (Section: Characteristics of Individual Requirements — Unambiguous, Singular & Verifiable | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add a footnote stating product managers will judge responsiveness and intuitiveness subjectively in demo. | **ID:** Tambahkan catatan kaki bahwa manajer produk akan menilai kecepatan dan kemudahan secara subjektif saat demo.
  - _Rationale EN_: Subjective judgment fails ISO/IEC/IEEE 29148 verifiability.
  - _Rationale ID_: Penilaian subjektif gagal memenuhi syarat keterujian objektif dalam ISO/IEC/IEEE 29148.
- [KEY] `opt_1`: **EN:** Split into singular requirements: a p95 latency <=1.5s at 2,000 users; WCAG 2.2 AA task completion rate. | **ID:** Pecah menjadi kebutuhan tunggal: latensi p95 <= 1,5 detik pada 2.000 pengguna; penyelesaian tugas WCAG 2.2 AA.
  - _Rationale EN_: Correct: ISO/IEC/IEEE 29148 requires singular, unambiguous, objectively verifiable thresholds.
  - _Rationale ID_: Benar: ISO/IEC/IEEE 29148 mensyaratkan pernyataan tunggal, tidak ambigu, dan terukur secara objektif.
- [   ] `opt_2`: **EN:** Replace "fast" with "industry-standard speed" and keep both clauses combined for concise traceability. | **ID:** Ganti "cepat" menjadi "kecepatan standar industri" lalu biarkan kedua klausa digabung agar keterlacakan ringkas.
  - _Rationale EN_: "Industry-standard speed" remains unverifiable, and bundling two distinct criteria violates singularity.
  - _Rationale ID_: "Kecepatan standar industri" tetap tidak dapat diuji objektif dan menggabungkan dua hal melanggar prinsip ketunggalan.
- [   ] `opt_3`: **EN:** Keep the original wording and defer latency targets to the cloud hosting SLA contract signed post-UAT. | **ID:** Pertahankan kalimat asli lalu tunda angka latensi ke kontrak SLA hosting cloud yang diteken pasca-UAT.
  - _Rationale EN_: Deferring verifiable thresholds leaves engineering and QA without pass/fail acceptance baselines.
  - _Rationale ID_: Menunda ambang batas terukur membuat tim rekayasa dan QA bekerja tanpa standar lulus/gagal.

- **Explanation (EN)**: Per BABOK Verify Requirements and ISO/IEC/IEEE 29148, well-formed requirements must be singular (one requirement per statement), unambiguous, and quantitatively verifiable through testing or inspection.
- **Explanation (ID)**: Menurut BABOK Verify Requirements dan ISO/IEC/IEEE 29148, kebutuhan yang baik harus tunggal, bebas ambigu, serta dapat diverifikasi secara kuantitatif melalui pengujian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0026 — analysis_design | L4 (Evaluate / analytical)

- **EN Stem**: Every requirement for a bank teller queue app passed ISO 29148 syntax inspection and 100% of automated QA tests. Yet pilot data shows tellers take 90 seconds longer per customer because the workflow requires three extra identity screens not needed for deposits under $200. Which BA activity was missed?
- **ID Stem**: Seluruh kebutuhan aplikasi antrean teller bank lolos inspeksi sintaks ISO 29148 dan 100% uji QA otomatis. Namun uji coba menunjukkan teller butuh 90 detik lebih lama per nasabah karena alur memaksa tiga layar identitas tambahan untuk setoran di bawah $200. Aktivitas BA mana yang terlewat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Analysis and Design Definition — Validate Requirements vs Verify Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Plan BA Information Management, because screen mockups were stored outside the central wiki. | **ID:** Plan BA Information Management, karena maket layar disimpan di luar wiki terpusat.
  - _Rationale EN_: Repository location did not cause the unnecessary identity steps; failing to validate against the speedup goal did.
  - _Rationale ID_: Lokasi penyimpanan bukan penyebab langkah ekstra tersebut, melainkan tidak tervalidasinya dampak terhadap tujuan waktu layanan.
- [   ] `opt_1`: **EN:** Prepare for Elicitation, because tellers should have signed confidentiality agreements before workshops. | **ID:** Prepare for Elicitation, karena teller seharusnya menandatangani perjanjian kerahasiaan sebelum lokakarya.
  - _Rationale EN_: NDAs do not validate whether a proposed flow delivers measurable cycle-time reduction.
  - _Rationale ID_: Perjanjian kerahasiaan tidak menguji apakah alur yang dirancang mempercepat waktu transaksi.
- [KEY] `opt_2`: **EN:** Validate Requirements, because the verified specification failed the business goal of faster teller service. | **ID:** Validate Requirements, karena spesifikasi terverifikasi gagal mendukung tujuan layanan teller lebih cepat.
  - _Rationale EN_: Correct: Validation ensures requirements align with business objectives and measurable stakeholder value.
  - _Rationale ID_: Benar: Validasi memastikan kebutuhan benar-benar mendukung tujuan bisnis dan nilai pemangku kepentingan.
- [   ] `opt_3`: **EN:** Verify Requirements, because the syntax review missed spelling inconsistencies across the three identity screens. | **ID:** Verify Requirements, karena tinjauan sintaks melewatkan ketidakkonsistenan ejaan di tiga layar identitas.
  - _Rationale EN_: The stem explicitly states the specs passed ISO 29148 verification and QA; the failure is business value alignment.
  - _Rationale ID_: Skenario menegaskan spesifikasi lolos verifikasi dan QA; kegagalannya ada pada keselarasan nilai bisnis.

- **Explanation (EN)**: BABOK separates Verify Requirements (checking specification quality and standard compliance) from Validate Requirements (confirming that fulfilling those requirements actually achieves business goals and benefits).
- **Explanation (ID)**: BABOK membedakan Verify Requirements (mutu dan kepatuhan standar penulisan) dari Validate Requirements (memastikan pemenuhan kebutuhan benar-benar mewujudkan sasaran bisnis).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0027 — analysis_design | L2 (Apply / quantitative)

- **EN Stem**: A product board scores three epics using WSJF (BV, TC, RR, Job Size): Epic P = (8, 6, 4, 3); Epic Q = (10, 8, 6, 8); Epic R = (5, 7, 3, 2). In what exact order should the team deliver these epics to maximize economic flow?
- **ID Stem**: Dewan produk menilai tiga epik dengan WSJF (BV, TC, RR, Job Size): Epik P = (8, 6, 4, 3); Epik Q = (10, 8, 6, 8); Epik R = (5, 7, 3, 2). Urutan pengiriman mana yang paling tepat untuk memaksimalkan aliran nilai ekonomi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-AGILE-EXT-V2` — Agile Extension to the BABOK Guide — Version 2 (Section: Techniques — Prioritization & WSJF | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Epic Q (24.0), then Epic P (18.0), then Epic R (15.0). | **ID:** Epik Q (24,0), lalu Epik P (18,0), kemudian Epik R (15,0).
  - _Rationale EN_: Orders by raw Cost of Delay numerator without dividing by Job Size.
  - _Rationale ID_: Mengurutkan berdasarkan pembilang Cost of Delay mentah tanpa membagi dengan Job Size.
- [   ] `opt_1`: **EN:** Epic P (6.00), then Epic R (7.50), then Epic Q (3.00). | **ID:** Epik P (6,00), lalu Epik R (7,50), kemudian Epik Q (3,00).
  - _Rationale EN_: Ranks P ahead of R even though R delivers 7.50 CoD per unit effort vs 6.00 for P.
  - _Rationale ID_: Menempatkan P di depan R padahal R menghasilkan 7,50 CoD per satuan ukuran kerja dibanding 6,00.
- [   ] `opt_2`: **EN:** Epic Q (3.00), then Epic P (6.00), then Epic R (7.50). | **ID:** Epik Q (3,00), lalu Epik P (6,00), kemudian Epik R (7,50).
  - _Rationale EN_: Executes lowest WSJF score first, maximizing delay cost while waiting on the largest job.
  - _Rationale ID_: Mengerjakan skor WSJF terendah lebih dahulu sehingga memperbesar biaya penundaan.
- [KEY] `opt_3`: **EN:** Epic R (7.50), then Epic P (6.00), then Epic Q (3.00). | **ID:** Epik R (7,50), lalu Epik P (6,00), kemudian Epik Q (3,00).
  - _Rationale EN_: Correct: R = (5+7+3)/2 = 7.50; P = (8+6+4)/3 = 6.00; Q = (10+8+6)/8 = 3.00.
  - _Rationale ID_: Benar: R = (5+7+3)/2 = 7,50; P = (8+6+4)/3 = 6,00; Q = (10+8+6)/8 = 3,00.

- **Explanation (EN)**: Per IIBA Agile Extension v2, WSJF prioritizes smaller high-urgency value slices first: Epic R = 15/2 = 7.50, Epic P = 18/3 = 6.00, Epic Q = 24/8 = 3.00.
- **Explanation (ID)**: Menurut IIBA Agile Extension v2, WSJF mendahulukan pekerjaan kecil bernilai mendesak: Epik R = 15/2 = 7,50, Epik P = 18/3 = 6,00, dan Epik Q = 24/8 = 3,00.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0028 — analysis_design | L1 (Understand / conceptual)

- **EN Stem**: A retail banking product owner proposes marketing "TLS encrypted login and accurate account balances" as flagship Excitement features in a Kano prioritization workshop. How should the CBAP reclassify these capabilities?
- **ID Stem**: Seorang product owner perbankan ritel mengusulkan pemasaran "login terenkripsi TLS dan saldo rekening akurat" sebagai fitur Excitement unggulan dalam lokakarya Kano. Bagaimana CBAP mengklasifikasikan ulang kapabilitas tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Life Cycle Management — Prioritize Requirements (Kano Analysis) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Threshold (Must-be) attributes: absence causes severe dissatisfaction; presence merely meets baseline. | **ID:** Atribut Threshold (Must-be): ketiadaannya memicu ketidakpuasan berat; kehadirannya memenuhi standar dasar.
  - _Rationale EN_: Correct: Security and accurate balances are expected Threshold requirements in Kano, not unexpected delighters.
  - _Rationale ID_: Benar: Keamanan dan akurasi saldo adalah kebutuhan dasar wajib dalam model Kano, bukan pembeda kejutan.
- [   ] `opt_1`: **EN:** Excitement (Delighter) attributes, because high-grade cryptography differentiates digital banking apps. | **ID:** Atribut Excitement (Delighter), karena kriptografi tingkat tinggi membedakan aplikasi perbankan digital.
  - _Rationale EN_: Customers assume banking security by default; lacking TLS breaks trust, while having it creates zero competitive surprise.
  - _Rationale ID_: Nasabah menganggap keamanan dasar sebagai keharusan mutlak, bukan kejutan nilai tambah.
- [   ] `opt_2`: **EN:** Indifferent attributes, because retail depositors never inspect TLS handshake certificates manually. | **ID:** Atribut Indifferent, karena nasabah ritel tidak memeriksa sertifikat jabat tangan TLS secara manual.
  - _Rationale EN_: Indifferent features cause neither satisfaction nor dissatisfaction; broken login security triggers immediate outrage.
  - _Rationale ID_: Atribut Indifferent tidak memengaruhi kepuasan, sedangkan kegagalan keamanan langsung memicu penolakan keras.
- [   ] `opt_3`: **EN:** Linear performance attributes, because doubling encryption key bits linearly doubles customer retention. | **ID:** Atribut kinerja linear, karena menggandakan bit kunci enkripsi menggandakan retensi nasabah secara linear.
  - _Rationale EN_: Security baseline compliance does not yield continuous linear satisfaction gains beyond standard protection.
  - _Rationale ID_: Kepatuhan keamanan dasar tidak menghasilkan kenaikan kepuasan linear terus-menerus.

- **Explanation (EN)**: In Kano Analysis (BABOK Prioritization), Threshold/Basic attributes are non-negotiable prerequisites: failing them causes immediate customer rejection, yet fulfilling them earns baseline parity rather than delight.
- **Explanation (ID)**: Dalam Analisis Kano (BABOK Prioritization), atribut Threshold/Basic adalah prasyarat mutlak: kegagalannya memicu penolakan, sedangkan pemenuhannya hanya menjaga standar dasar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0029 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: In a corporate loan origination process, every application triggers Credit Scoring; additionally, collateral above $500K triggers Appraisal, and foreign-owned applicants trigger Sanctions Screening—so one loan may require one, two, or all three checks concurrently. Which BPMN 2.0 gateway pair models this accurately?
- **ID Stem**: Dalam proses kredit korporasi, setiap pengajuan memicu Skoring Kredit; selain itu, agunan di atas $500 ribu memicu Penilaian Aset, dan pemohon asing memicu Pemeriksaan Sanksi—sehingga satu pinjaman bisa memicu satu, dua, atau ketiga jalur sekaligus. Pasangan gerbang BPMN 2.0 mana yang memodelkannya dengan tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OMG-BPMN-20` — Business Process Model and Notation (BPMN) — Version 2.0.2 (Section: Gateways — Inclusive Gateway (OR) Semantics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** An Event-Based gateway splitting on message timers with an unconstrained merge. | **ID:** Gerbang Event-Based yang bercabang berdasarkan timer pesan dengan penggabungan bebas.
  - _Rationale EN_: Event-Based gateways race mutually exclusive external events rather than evaluating internal data conditions.
  - _Rationale ID_: Gerbang Event-Based memilih satu jalur pertama dari peristiwa eksternal, bukan mengevaluasi kondisi data.
- [KEY] `opt_1`: **EN:** An Inclusive (OR) split paired with a synchronizing Inclusive (OR) join gateway. | **ID:** Gerbang cabang Inclusive (OR) dipasangkan dengan gerbang gabung sinkron Inclusive (OR).
  - _Rationale EN_: Correct: BPMN 2.0 Inclusive (OR) activates all true conditional paths (1 to N) and waits only for those activated tokens.
  - _Rationale ID_: Benar: Gerbang Inclusive (OR) BPMN 2.0 mengaktifkan seluruh jalur bersyarat yang bernilai benar (1 hingga N) lalu menyinkronkannya.
- [   ] `opt_2`: **EN:** An Exclusive (XOR) diverging gateway paired with a Parallel (AND) converging gateway. | **ID:** Gerbang cabang Exclusive (XOR) yang dipasangkan dengan gerbang penggabung Parallel (AND).
  - _Rationale EN_: XOR permits only one branch, and an AND-join expecting all branches will deadlock permanently.
  - _Rationale ID_: XOR hanya memilih satu jalur sehingga penggabung AND yang menunggu semua jalur akan mengalami deadlock.
- [   ] `opt_3`: **EN:** A Parallel (AND) diverging gateway paired with an Exclusive (XOR) converging gateway. | **ID:** Gerbang cabang Parallel (AND) yang dipasangkan dengan gerbang penggabung Exclusive (XOR).
  - _Rationale EN_: AND unconditionally runs Appraisal and Sanctions Screening on every small domestic loan, violating business rules.
  - _Rationale ID_: Gerbang AND memaksa semua pemeriksaan berjalan pada setiap pengajuan meski syaratnya tidak terpenuhi.

- **Explanation (EN)**: Per OMG BPMN 2.0, an Inclusive (OR) diverging gateway evaluates each outgoing condition independently so one or more branches execute concurrently, and the matching OR converging gateway waits strictly for those active tokens.
- **Explanation (ID)**: Menurut OMG BPMN 2.0, gerbang Inclusive (OR) mengevaluasi tiap kondisi secara independen sehingga satu atau lebih jalur dapat berjalan bersamaan, dan gerbang OR penutup hanya menunggu jalur yang aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0030 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: An insurance claims workflow stalls indefinitely whenever a claim routes through an Exclusive (XOR) diverging gateway (Fast-Track vs Standard Adjuster) and later enters a Parallel (AND) converging gateway before Payout. Why does the process deadlock?
- **ID Stem**: Alur klaim asuransi macet tanpa batas waktu tiap kali klaim melewati gerbang cabang Exclusive (XOR) (Jalur Cepat vs Penilai Standar) lalu masuk ke gerbang penggabung Parallel (AND) sebelum Pembayaran. Mengapa proses mengalami deadlock?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OMG-BPMN-20` — Business Process Model and Notation (BPMN) — Version 2.0.2 (Section: Gateways — Parallel Join Token Synchronization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** BPMN 2.0 prohibits placing any converging gateway immediately upstream of a Payout task. | **ID:** BPMN 2.0 melarang penempatan gerbang penggabung tepat di hulu tugas Pembayaran.
  - _Rationale EN_: Converging gateways routinely precede downstream tasks; the error is using AND-join instead of XOR-join.
  - _Rationale ID_: Gerbang penggabung lazim mendahului tugas berikutnya; kesalahannya terletak pada jenis gerbang AND.
- [   ] `opt_1`: **EN:** Fast-Track claims lack an intermediate timer event required to wake up parallel gateways. | **ID:** Klaim Jalur Cepat tidak memiliki event timer perantara untuk membangunkan gerbang paralel.
  - _Rationale EN_: Timers do not resolve structural token starvation across unactivated AND-join incoming flows.
  - _Rationale ID_: Timer tidak mengatasi ketiadaan token pada cabang masuk gerbang penggabung AND.
- [KEY] `opt_2`: **EN:** The AND-join waits forever for both tokens, while the XOR-split produced only one token. | **ID:** Gerbang AND menunggu token dari kedua cabang, padahal XOR hanya menghasilkan satu token.
  - _Rationale EN_: Correct: Mismatched XOR-split into AND-join violates BPMN token conservation and stalls execution permanently.
  - _Rationale ID_: Benar: Ketidakcocokan cabang XOR ke penggabung AND melanggar aturan token BPMN sehingga alur terhenti.
- [   ] `opt_3`: **EN:** The XOR-split duplicates tokens automatically so the Payout task executes twice in error. | **ID:** Cabang XOR menggandakan token otomatis sehingga tugas Pembayaran berjalan dua kali.
  - _Rationale EN_: XOR emits a single token along one selected path; duplicate execution occurs with AND-split into XOR-merge.
  - _Rationale ID_: XOR hanya melepas satu token; eksekusi ganda terjadi bila cabang AND digabung memakai XOR.

- **Explanation (EN)**: In BPMN 2.0 execution semantics, a Parallel (AND) join blocks until every incoming sequence flow delivers a token. An XOR-split emits only one token, so replacing the AND-join with an XOR-join fixes the deadlock.
- **Explanation (ID)**: Dalam semantik token BPMN 2.0, gerbang penggabung Parallel (AND) menunggu token dari seluruh cabang masuk. Karena XOR hanya mengirim satu token, mengganti penggabung AND menjadi XOR menuntaskan deadlock.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0031 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: Reviewing a healthcare billing diagram, the CBAP spots a solid sequence-flow arrow drawn directly from the Hospital Pool ("Submit Claim") into the External Insurer Pool ("Adjudicate Claim"). Which BPMN 2.0 syntax rule is violated?
- **ID Stem**: Saat meninjau diagram penagihan kesehatan, CBAP menemukan panah alur sekuens padat yang ditarik langsung dari Pool Rumah Sakit ("Kirim Klaim") ke Pool Asuransi Eksternal ("Proses Klaim"). Aturan sintaks BPMN 2.0 mana yang dilanggar?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OMG-BPMN-20` — Business Process Model and Notation (BPMN) — Version 2.0.2 (Section: Collaboration Diagrams — Pools, Lanes & Message Flows | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** External insurers must be modeled as Swimlanes inside the Hospital Pool so solid arrows remain valid. | **ID:** Asuransi eksternal harus dimodelkan sebagai Swimlane di dalam Pool Rumah Sakit agar panah padat tetap sah.
  - _Rationale EN_: Independent external organizations with separate control belong in distinct Pools, not internal Lanes.
  - _Rationale ID_: Organisasi eksternal dengan kendali proses terpisah harus berada pada Pool berbeda, bukan Lane internal.
- [   ] `opt_1`: **EN:** Send and Receive tasks must be replaced by Data Objects whenever claims cross organizational borders. | **ID:** Tugas Send dan Receive wajib diganti menjadi Data Object setiap kali klaim melintasi batas organisasi.
  - _Rationale EN_: Data Objects model artifacts via dashed associations, not message transmission between Pools.
  - _Rationale ID_: Data Object memodelkan artefak data, bukan pertukaran pesan aktif antar Pool peserta.
- [   ] `opt_2`: **EN:** Solid arrows are permitted across Pools provided the Hospital owns the billing API endpoint. | **ID:** Panah padat diperbolehkan melintasi Pool selama Rumah Sakit memiliki endpoint API penagihan.
  - _Rationale EN_: API ownership does not override BPMN 2.0 structural separation between independent Pools.
  - _Rationale ID_: Kepemilikan API tidak membatalkan aturan pemisahan struktural Pool dalam BPMN 2.0.
- [KEY] `opt_3`: **EN:** Sequence flows cannot cross Pool boundaries; separate participants need dashed Message Flows. | **ID:** Alur sekuens tak boleh melintasi batas Pool; komunikasi antarpool memakai Message Flow putus-putus.
  - _Rationale EN_: Correct: BPMN 2.0 forbids Sequence Flows across Pools and restricts cross-participant interaction to Message Flows.
  - _Rationale ID_: Benar: BPMN 2.0 melarang Sequence Flow menyeberangi Pool dan mewajibkan Message Flow antar organisasi berbeda.

- **Explanation (EN)**: Per OMG BPMN 2.0, Pools represent independent process participants. Control flow (solid Sequence Flow) operates solely within one Pool, while cross-Pool interaction uses dashed Message Flows.
- **Explanation (ID)**: Menurut OMG BPMN 2.0, Pool merepresentasikan peserta independen. Alur kendali (Sequence Flow padat) hanya berlaku di dalam satu Pool, sedangkan interaksi antar Pool memakai Message Flow putus-putus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0032 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: In a life insurance data model, one `Policy` can name multiple `Beneficiaries`, and one `Beneficiary` can be listed on multiple `Policies`—with each pairing requiring a distinct `AllocationPercentage` and `RelationshipType`. How should the CBAP structure this in the logical ERD?
- **ID Stem**: Dalam model data asuransi jiwa, satu `Policy` dapat menunjuk banyak `Beneficiary`, dan satu `Beneficiary` bisa tercantum di banyak `Policy`—dengan tiap pasangan memiliki `AllocationPercentage` dan `RelationshipType` berbeda. Bagaimana CBAP menyusunnya di ERD logis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Data Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Add associative entity `PolicyBeneficiary` with `AllocationPercentage` and `RelationshipType` in two 1:M links. | **ID:** Tambah entitas asosiatif `PolicyBeneficiary` dengan `AllocationPercentage` dan `RelationshipType` di dua relasi 1:M.
  - _Rationale EN_: Correct: Resolving M:N via an associative entity properly houses intersection attributes and preserves third normal form.
  - _Rationale ID_: Benar: Memecah relasi M:N melalui entitas asosiatif menampung atribut pasangan secara tepat dan menjaga normalisasi.
- [   ] `opt_1`: **EN:** Add repeating columns `Beneficiary1_Pct`, `Beneficiary2_Pct`, and `Beneficiary3_Pct` directly inside `Policy`. | **ID:** Tambahkan kolom berulang `Beneficiary1_Pct`, `Beneficiary2_Pct`, dan `Beneficiary3_Pct` langsung di entitas `Policy`.
  - _Rationale EN_: Repeating groups violate First Normal Form and artificially cap beneficiaries at three.
  - _Rationale ID_: Kolom berulang melanggar bentuk normal pertama dan membatasi jumlah penerima manfaat secara kaku.
- [   ] `opt_2`: **EN:** Store `AllocationPercentage` inside the `Beneficiary` table as a single scalar attribute per person. | **ID:** Simpan `AllocationPercentage` di dalam tabel `Beneficiary` sebagai satu atribut tunggal per individu.
  - _Rationale EN_: A person’s share differs across policies, so placing it on `Beneficiary` causes overwrite conflicts.
  - _Rationale ID_: Persentase pembagian berbeda untuk tiap polis sehingga akan saling menimpa jika ditaruh di tabel `Beneficiary`.
- [   ] `opt_3`: **EN:** Keep an unresolved M:N line between `Policy` and `Beneficiary` and store percentages in free-text policy notes. | **ID:** Pertahankan garis M:N langsung antara `Policy` dan `Beneficiary` lalu simpan persentase di catatan teks bebas polis.
  - _Rationale EN_: Free-text notes prevent referential validation that allocations sum to 100%.
  - _Rationale ID_: Catatan teks bebas mencegah validasi sistem untuk memastikan total alokasi berjumlah 100%.

- **Explanation (EN)**: Per BABOK Data Modeling, logical ERDs resolve M:N relationships—especially those owning intersection attributes like `AllocationPercentage`—using an associative entity connected via two 1:M relationships.
- **Explanation (ID)**: Dalam BABOK Data Modeling, ERD logis memecah relasi M:N yang memiliki atribut interaksi (seperti `AllocationPercentage`) menggunakan entitas asosiatif yang terhubung lewat dua relasi 1:M.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0033 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: Inspecting an e-procurement invoice state diagram, the CBAP notices two defects: an unguarded transition from `Approved` directly to `Paid`, and a loop allowing `Settled` invoices to revert back to `Draft`. What correction ensures state integrity?
- **ID Stem**: Saat memeriksa diagram status faktur e-procurement, CBAP menemukan dua celah: transisi tanpa syarat penjaga dari `Approved` langsung ke `Paid`, serta jalur yang mengizinkan `Settled` kembali ke `Draft`. Perbaikan mana yang menjaga integritas status?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — State Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace all guard conditions with UI button color changes and enforce sequence solely in browser scripts. | **ID:** Ganti seluruh syarat penjaga dengan perubahan warna tombol UI dan tegakkan urutan di skrip peramban saja.
  - _Rationale EN_: State transitions are domain business rules that must remain independent of presentation styling.
  - _Rationale ID_: Transisi status adalah aturan bisnis inti yang tidak boleh bergantung semata pada skrip tampilan.
- [KEY] `opt_1`: **EN:** Add a guard condition `[three-way match verified]` before `Paid` and make `Settled` a strict terminal state. | **ID:** Tambahkan syarat penjaga `[pencocokan tiga arah lolos]` sebelum `Paid` dan tetapkan `Settled` sebagai status akhir permanen.
  - _Rationale EN_: Correct: Guard conditions prevent premature transitions and terminal states enforce accounting immutability (requiring reversal credit memos instead).
  - _Rationale ID_: Benar: Guard condition mencegah pembayaran prematur dan status terminal menjaga kekekalan buku besar (koreksi memakai nota kredit baru).
- [   ] `opt_2`: **EN:** Merge `Approved`, `Paid`, and `Settled` into one state named `Processed` to eliminate complex transitions. | **ID:** Gabungkan `Approved`, `Paid`, dan `Settled` menjadi satu status `Processed` untuk menghilangkan transisi rumit.
  - _Rationale EN_: Collapsing distinct financial lifecycle stages destroys audit visibility and payment controls.
  - _Rationale ID_: Menggabungkan tahap siklus keuangan yang berbeda menghilangkan jejak audit dan kontrol pembayaran.
- [   ] `opt_3`: **EN:** Keep the `Settled -> Draft` arrow so accountants can silently edit settled invoice amounts without credit notes. | **ID:** Pertahankan panah `Settled -> Draft` agar akuntan dapat menyunting nilai faktur lunas secara langsung tanpa nota kredit.
  - _Rationale EN_: Silently editing settled financial records violates audit trail and accounting compliance.
  - _Rationale ID_: Mengubah catatan keuangan yang telah lunas secara diam-diam melanggar integritas audit akuntansi.

- **Explanation (EN)**: BABOK State Modeling specifies events, guard conditions (boolean prerequisites), and terminal states so business entities follow auditable lifecycle boundaries.
- **Explanation (ID)**: BABOK State Modeling menetapkan event, kondisi penjaga (guard condition), dan status terminal agar objek bisnis mematuhi siklus hidup yang dapat diaudit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0034 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: A freight pricing decision table defines Rule 1 (`Weight <= 50kg -> Standard`) and Rule 2 (`Weight >= 50kg AND Express = Yes -> Priority`), while omitting `Weight > 50kg AND Express = No`. What two defects exist in this table?
- **ID Stem**: Tabel keputusan tarif kargo menetapkan Aturan 1 (`Berat <= 50kg -> Standar`) dan Aturan 2 (`Berat >= 50kg DAN Kilat = Ya -> Prioritas`), namun tidak mencantumkan `Berat > 50kg DAN Kilat = Tidak`. Dua cacat apa yang terdapat pada tabel tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Decision Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Excessive column normalization and redundant boolean negation on Standard shipments. | **ID:** Normalisasi kolom berlebihan dan negasi boolean berulang pada pengiriman Standar.
  - _Rationale EN_: The issue is boundary collision (`50kg`) and a missing condition combination, not over-normalization.
  - _Rationale ID_: Masalahnya adalah tabrakan batas (`50kg`) dan kombinasi kondisi yang terlewat, bukan normalisasi.
- [   ] `opt_1`: **EN:** Invalid continuous variables that must be converted to ordinal text before rule execution. | **ID:** Variabel kontinu tidak sah sehingga harus diubah menjadi teks ordinal sebelum aturan dijalankan.
  - _Rationale EN_: Numeric inequality ranges are standard in decision tables once boundaries are cleanly partitioned.
  - _Rationale ID_: Rentang angka numerik sah dipakai di tabel keputusan selama batasnya tidak saling tumpang tindih.
- [KEY] `opt_2`: **EN:** Overlap at 50kg with Express=Yes and a completeness gap for heavy non-express shipments. | **ID:** Tumpang tindih tepat 50kg saat Kilat=Ya, serta celah kelengkapan untuk kargo berat non-kilat.
  - _Rationale EN_: Correct: `<= 50` and `>= 50` collide at `50kg`, and omitting `> 50kg & No` leaves valid shipments unmapped.
  - _Rationale ID_: Benar: `<= 50` dan `>= 50` bertabrakan di angka `50kg`, sementara kombinasi `> 50kg & Tidak` tidak memiliki hasil.
- [   ] `opt_3`: **EN:** Circular recursion between rules and missing foreign-key constraints on Express. | **ID:** Rekursi melingkar antar aturan serta ketiadaan kunci asing pada atribut Kilat.
  - _Rationale EN_: Decision tables are declarative rule matrices, not relational foreign-key schemas or recursive loops.
  - _Rationale ID_: Tabel keputusan adalah matriks aturan deklaratif, bukan skema kunci asing atau perulangan rekursif.

- **Explanation (EN)**: BABOK Decision Modeling requires verifying decision tables for completeness (all valid input combinations covered) and consistency (no ambiguous rule overlap at boundary values like 50kg).
- **Explanation (ID)**: BABOK Decision Modeling menuntut pemeriksaan kelengkapan (seluruh kombinasi sah tercakup) dan konsistensi (tidak ada tumpang tindih ambigu pada titik batas seperti 50kg).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0035 — analysis_design | L2 (Apply / quantitative)

- **EN Stem**: An engineering director asks whether spending 20 BA/SME hours at $80/hour to inspect specifications is worthwhile. Past metrics show fixing an ambiguous rule during requirements costs $400, whereas fixing it after production release costs $4,800. If the inspection catches 5 ambiguous rules early, what is the net cost savings?
- **ID Stem**: Direktur rekayasa menanyakan apakah memakai 20 jam BA/SME seharga $80/jam untuk inspeksi spesifikasi sepadan. Data historis menunjukkan perbaikan aturan ambigu saat fase kebutuhan menelan $400, sedangkan pasca-rilis menelan $4.800. Jika inspeksi menemukan 5 aturan ambigu lebih awal, berapa penghematan biaya bersihnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Analysis and Design Definition — Verify Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $22,000 | **ID:** $22.000
  - _Rationale EN_: Computes differential savings of 5 defects ($22,000) while forgetting to subtract the $1,600 inspection cost.
  - _Rationale ID_: Menghitung selisih biaya cacat ($22.000) tanpa mengurangkan biaya jam inspeksi sebesar $1.600.
- [   ] `opt_1`: **EN:** $22,400 | **ID:** $22.400
  - _Rationale EN_: Uses full post-release cost (5 × $4,800 = $24,000) minus $1,600 while omitting the $400 early fix cost per rule.
  - _Rationale ID_: Mengurangkan biaya inspeksi dari total biaya pasca-rilis ($24.000) tanpa menghitung biaya perbaikan dini ($400 per aturan).
- [   ] `opt_2`: **EN:** $18,800 | **ID:** $18.800
  - _Rationale EN_: Double-counts the $1,600 inspection cost when subtracting from $20,400.
  - _Rationale ID_: Mengurangkan biaya inspeksi $1.600 dua kali dari nilai penghematan.
- [KEY] `opt_3`: **EN:** $20,400 | **ID:** $20.400
  - _Rationale EN_: Correct: Gross rework avoided = 5 × ($4,800 - $400) = $22,000; minus inspection cost (20 × $80 = $1,600) = $20,400 net savings.
  - _Rationale ID_: Benar: Penghematan kotor = 5 × ($4.800 - $400) = $22.000; dikurangi biaya inspeksi (20 × $80 = $1.600) = $20.400.

- **Explanation (EN)**: Early requirements verification avoids ($4,800 - $400) = $4,400 per defect, totaling $22,000 across 5 defects. Subtracting the 20-hour review investment ($1,600) yields $20,400 net savings.
- **Explanation (ID)**: Verifikasi dini menghemat ($4.800 - $400) = $4.400 per cacat, atau $22.000 untuk 5 cacat. Dikurangi biaya inspeksi 20 jam ($1.600), penghematan bersih mencapai $20.400.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0036 — analysis_design | L4 (Evaluate / situational_judgment)

- **EN Stem**: Before locking the design package for a trade-finance portal, the CBAP compares three models: the BPMN diagram gates submission on a `LetterOfCredit_Ref`, the logical ERD marks that attribute nullable, and the UI prototype omits the field entirely. Which activity resolves this cross-model discrepancy?
- **ID Stem**: Sebelum mengunci paket desain portal pembiayaan perdagangan, CBAP membandingkan tiga model: diagram BPMN mewajibkan `LetterOfCredit_Ref` saat pengajuan, ERD logis menandainya boleh kosong, dan prototipe UI tidak menampilkannya sama sekali. Aktivitas mana yang menyelesaikan ketidakselarasan lintas model ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Analysis and Design Definition — Define Requirements Architecture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Define Requirements Architecture to verify cross-model consistency and trace the mandatory rule back to policy. | **ID:** Define Requirements Architecture untuk cek konsistensi antar model dan telusuri aturan wajib ke kebijakan.
  - _Rationale EN_: Correct: Define Requirements Architecture ensures individual models integrate coherently without contradicting one another.
  - _Rationale ID_: Benar: Define Requirements Architecture memastikan seluruh model kebutuhan saling selaras tanpa saling bertentangan.
- [   ] `opt_1`: **EN:** Prioritize the logical ERD over BPMN and UI because database constraints always dictate business workflows. | **ID:** Utamakan ERD logis di atas BPMN dan UI karena batasan basis data selalu menentukan alur kerja bisnis.
  - _Rationale EN_: Database nullability must follow verified business rules rather than overriding process and UI specifications arbitrarily.
  - _Rationale ID_: Aturan basis data harus mengikuti aturan bisnis terverifikasi, bukan serta-merta mengalahkan model proses.
- [   ] `opt_2`: **EN:** Leave the three models as drafted so back-end and front-end teams can resolve defaults independently in integration. | **ID:** Biarkan ketiga model apa adanya agar tim back-end dan front-end menyelaraskannya sendiri saat integrasi.
  - _Rationale EN_: Deferring contradictory specifications to integration guarantees defects and rework.
  - _Rationale ID_: Menunda penyelesaian kontradiksi hingga tahap integrasi hampir pasti memicu cacat dan pengerjaan ulang.
- [   ] `opt_3`: **EN:** Delete the BPMN gateway condition because modern UI prototypes act as the sole source of truth. | **ID:** Hapus kondisi gerbang pada BPMN karena prototipe UI modern berperan sebagai satu-satunya sumber kebenaran.
  - _Rationale EN_: UI prototypes show layout interactions, not end-to-end compliance gating logic.
  - _Rationale ID_: Prototipe UI menggambarkan interaksi layar, bukan keseluruhan aturan kendali kepatuhan proses.

- **Explanation (EN)**: BABOK Define Requirements Architecture ensures all requirement viewpoints (process, data, rules, UI) fit together harmoniously and consistently reflect business intent.
- **Explanation (ID)**: BABOK Define Requirements Architecture memastikan seluruh sudut pandang kebutuhan (proses, data, aturan, UI) tersusun utuh dan konsisten satu sama lain.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0037 — analysis_design | L4 (Evaluate / situational_judgment)

- **EN Stem**: A fast-growing fintech has scarce senior engineering capacity and must modernize both its back-office statutory payroll compliance and its proprietary real-time credit scoring engine. Under Define Design Options, how should the CBAP advise leadership?
- **ID Stem**: Sebuah fintech berkembang pesat memiliki kapasitas insinyur senior terbatas dan harus memodernisasi kepatuhan penggajian internal sekaligus mesin skoring kredit real-time miliknya. Menurut Define Design Options, saran mana yang paling tepat disampaikan CBAP?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Analysis and Design Definition — Define Design Options | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Outsource credit scoring logic to payroll vendors as a bundled custom consulting add-on. | **ID:** Alihdayakan logika skoring kredit ke vendor penggajian sebagai modul tambahan terpaket.
  - _Rationale EN_: Payroll vendors lack domain expertise in proprietary credit risk modeling and create vendor lock-in on core IP.
  - _Rationale ID_: Vendor penggajian tidak memiliki keahlian risiko kredit dan menciptakan ketergantungan pada aset inti.
- [KEY] `opt_1`: **EN:** Configure a compliant SaaS payroll platform and custom-build the proprietary credit scoring engine. | **ID:** Konfigurasikan platform SaaS penggajian patuh regulasi dan bangun khusus mesin skoring kredit inti.
  - _Rationale EN_: Correct: BABOK Define Design Options aligns solution approach (buy/configure vs build) with competitive differentiation and capacity.
  - _Rationale ID_: Benar: Define Design Options menyesuaikan opsi beli/konfigurasi versus bangun mandiri berdasarkan keunggulan kompetitif dan kapasitas.
- [   ] `opt_2`: **EN:** Custom-build both platforms on a single internal codebase so vendor licensing fees remain zero. | **ID:** Bangun khusus kedua platform pada satu basis kode internal agar tidak ada biaya lisensi vendor.
  - _Rationale EN_: Custom-building commodity statutory payroll drains scarce engineers into ongoing tax-table maintenance.
  - _Rationale ID_: Membangun sendiri penggajian standar menyedot insinyur kunci ke pemeliharaan aturan pajak rutin.
- [   ] `opt_3`: **EN:** Purchase off-the-shelf SaaS packages for both payroll and credit scoring to eliminate internal software teams. | **ID:** Beli paket SaaS siap pakai untuk penggajian maupun skoring kredit guna meniadakan tim perangkat lunak internal.
  - _Rationale EN_: Buying generic scoring rules forfeits the fintech’s core market differentiator.
  - _Rationale ID_: Membeli mesin skoring generik menghilangkan keunggulan kompetitif utama perusahaan.

- **Explanation (EN)**: BABOK Define Design Options weighs feasibility, TCO, risk, and strategic advantage: organizations buy/configure commodity regulatory capabilities and reserve bespoke builds for differentiating capabilities.
- **Explanation (ID)**: BABOK Define Design Options menimbang kelayakan, TCO, risiko, dan nilai strategis: kapabilitas umum lebih efisien dibeli/dikonfigurasi, sementara pembeda inti dibangun khusus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0038 — analysis_design | L2 (Apply / situational_judgment)

- **EN Stem**: An agile squad splits a mortgage pre-qualification feature into three stories: Story 1 builds all PostgreSQL tables, Story 2 builds backend endpoints, and Story 3 builds the customer UI—delivering zero usable functionality until Sprint 3. How should the CBAP coach the team to slice the backlog?
- **ID Stem**: Sebuah skuad agile memecah fitur pra-kualifikasi KPR menjadi tiga story: Story 1 membangun seluruh tabel PostgreSQL, Story 2 membangun endpoint backend, dan Story 3 membangun UI—sehingga tidak ada fungsi yang bisa diuji pengguna hingga Sprint 3. Bagaimana CBAP melatih pemecahan backlog?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-AGILE-EXT-V2` — Agile Extension to the BABOK Guide — Version 2 (Section: Delivery Horizon — Slicing User Stories for Value | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Combine all three stories into a single 40-point epic spanning three sprints with one final review. | **ID:** Gabungkan ketiga story menjadi satu epik 40 poin lintas tiga sprint dengan satu tinjauan akhir.
  - _Rationale EN_: Large multi-sprint epics delay feedback loops and contradict iterative slicing.
  - _Rationale ID_: Epik besar lintas banyak sprint memperlambat umpan balik dan menyalahi prinsip iterasi.
- [   ] `opt_1`: **EN:** Write backend unit tests in Sprint 1 and present database schema ERDs as the Sprint Review increment. | **ID:** Tulis uji unit backend di Sprint 1 lalu sajikan ERD skema basis data sebagai inkremen Sprint Review.
  - _Rationale EN_: Schemas are technical artifacts, not working business value increments.
  - _Rationale ID_: Skema basis data adalah artefak teknis, bukan inkremen nilai bisnis yang dapat dijalankan pengguna.
- [KEY] `opt_2`: **EN:** Slice vertically by thin end-to-end scenario: fixed-income pre-check across UI, logic, and storage. | **ID:** Pecah vertikal per skenario ujung-ke-ujung tipis, mulai dari pra-uji pendapatan tetap lintas UI, logika, data.
  - _Rationale EN_: Correct: Vertical slicing produces working, stakeholder-testable increments every sprint under Agile Extension v2.
  - _Rationale ID_: Benar: Pemecahan vertikal menghasilkan inkremen fungsional yang dapat diuji pemangku kepentingan di setiap sprint.
- [   ] `opt_3`: **EN:** Keep horizontal layers but assign each layer to a separate specialist squad to speed parallel coding. | **ID:** Pertahankan lapisan horizontal namun serahkan tiap lapisan ke skuad spesialis terpisah agar pengkodean lebih cepat.
  - _Rationale EN_: Specialist horizontal silos amplify integration delays and still fail to yield testable user value early.
  - _Rationale ID_: Silo spesialis horizontal memperbesar hambatan integrasi dan tetap menunda nilai yang dapat diuji.

- **Explanation (EN)**: Per IIBA Agile Extension v2, vertical slicing cuts thin threads across presentation, business rules, and persistence so stakeholders validate real behavior in days rather than waiting quarters.
- **Explanation (ID)**: Menurut IIBA Agile Extension v2, pemecahan vertikal memotong alur tipis lintas tampilan, aturan bisnis, dan basis data agar pemangku kepentingan dapat menguji perilaku nyata lebih cepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0039 — analysis_design | L2 (Apply / conceptual)

- **EN Stem**: Launching a B2B supplier onboarding marketplace, the team faces a flat 140-item backlog and risks dropping critical identity steps if cut strictly by priority numbers. Which Agile Extension technique preserves end-to-end journey coherence for the MVP?
- **ID Stem**: Saat meluncurkan lokapasar onboarding pemasok B2B, tim menghadapi 140 item backlog datar dan berisiko memotong langkah identitas penting jika hanya memangkas berdasar skor prioritas. Teknik Agile Extension mana yang menjaga keutuhan perjalanan pengguna untuk MVP?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-AGILE-EXT-V2` — Agile Extension to the BABOK Guide — Version 2 (Section: Techniques — Story Mapping & Minimum Viable Product | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Sort the 140 items alphabetically by module and build the first 40 items for Release 1. | **ID:** Urutkan 140 item secara alfabetis per modul lalu kerjakan 40 item pertama untuk Rilis 1.
  - _Rationale EN_: Module-based cutting builds deep capabilities in one area while leaving the overall user flow broken.
  - _Rationale ID_: Pemotongan per modul membuat sebagian fitur terlalu rinci namun alur utama gagal berjalan utuh.
- [   ] `opt_1`: **EN:** Conduct a Delphi estimation poll to pick whichever 30 stories carry the smallest engineering estimates. | **ID:** Lakukan jajak estimasi Delphi untuk memilih 30 story dengan estimasi teknis terkecil.
  - _Rationale EN_: Selecting solely by tiny effort skips essential journey links like verification or payout.
  - _Rationale ID_: Memilih berdasarkan ukuran terkecil semata berisiko menghilangkan tahapan wajib pada perjalanan pengguna.
- [   ] `opt_2`: **EN:** Convert the flat backlog into a Gantt critical path chart excluding optional supplier tiers. | **ID:** Ubah backlog datar menjadi bagan jalur kritis Gantt tanpa menyertakan tingkatan pemasok opsional.
  - _Rationale EN_: Critical path scheduling tracks task dependencies rather than user-journey MVP completeness.
  - _Rationale ID_: Penjadwalan jalur kritis memetakan ketergantungan tugas, bukan kelengkapan perjalanan nilai pengguna.
- [KEY] `opt_3`: **EN:** Build a Story Map with a user-journey backbone and slice the thinnest end-to-end MVP row. | **ID:** Susun Story Map dengan tulang punggung alur pengguna lalu potong baris MVP tertipis hulu-hilir.
  - _Rationale EN_: Correct: Story Mapping visually links every step of the customer journey so Release 1 forms a complete walking skeleton.
  - _Rationale ID_: Benar: Story Mapping memetakan seluruh alur aktivitas sehingga Rilis 1 membentuk perjalanan pengguna yang utuh meski sederhana.

- **Explanation (EN)**: IIBA Agile Extension v2 highlights Story Mapping as a core Initiative Horizon technique: arranging user activities sequentially exposes missing steps and defines a coherent Minimal Viable Product.
- **Explanation (ID)**: IIBA Agile Extension v2 menekankan Story Mapping sebagai teknik inti Initiative Horizon untuk menjaga kesinambungan alur pengguna saat merumuskan MVP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0040 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: An agile BA notices automated acceptance tests fail every sprint because the `Given-When-Then` scenarios specify CSS button IDs and pixel clicks ("When I click #btn-submit-blue at top right"). How should the CBAP rewrite these BDD specifications?
- **ID Stem**: Seorang BA agile mendapati uji penerimaan otomatis gagal tiap sprint karena skenario `Given-When-Then` mencantumkan ID tombol CSS dan klik posisi ("When I click #btn-submit-blue at top right"). Bagaimana CBAP menulis ulang spesifikasi BDD tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-AGILE-EXT-V2` — Agile Extension to the BABOK Guide — Version 2 (Section: Techniques — Behavior-Driven Development (BDD) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Express Given-When-Then declaratively in business-domain behavior, without UI selectors or click steps. | **ID:** Rumuskan Given-When-Then deklaratif dalam bahasa domain bisnis tanpa selektor UI atau urutan klik.
  - _Rationale EN_: Correct: Declarative BDD preserves living documentation across UI refactors by focusing on business rules and outcomes.
  - _Rationale ID_: Benar: BDD deklaratif menjaga keawetan dokumentasi hidup lintas pembaruan UI karena fokus pada aturan bisnis.
- [   ] `opt_1`: **EN:** Freeze all CSS class names across the application so click-level scenarios remain valid indefinitely. | **ID:** Bekukan seluruh nama kelas CSS di seluruh aplikasi agar skenario tingkat klik tetap valid selamanya.
  - _Rationale EN_: Freezing presentation markup couples business specifications to UI styling unnecessarily.
  - _Rationale ID_: Membekukan markup tampilan mengekang pengembangan UI demi mempertahankan skenario pengujian yang rapuh.
- [   ] `opt_2`: **EN:** Replace `Given-When-Then` scenarios with database SQL stored-procedure assertions written only by DBAs. | **ID:** Ganti skenario `Given-When-Then` dengan asersi prosedur tersimpan SQL yang hanya ditulis oleh DBA.
  - _Rationale EN_: SQL-only assertions lose shared readable domain language among business stakeholders, testers, and developers.
  - _Rationale ID_: Asersi SQL saja menghilangkan bahasa domain bersama antara pemangku kepentingan bisnis, penguji, dan pengembang.
- [   ] `opt_3`: **EN:** Remove acceptance scenarios from Jira stories and rely exclusively on exploratory manual regression. | **ID:** Hapus skenario penerimaan dari tiket Jira dan andalkan regresi manual eksploratif sepenuhnya.
  - _Rationale EN_: Dropping shared acceptance criteria removes testable business clarity before development begins.
  - _Rationale ID_: Menghapus kriteria penerimaan bersama menghilangkan kejelasan syarat kelulusan sebelum pengkodean.

- **Explanation (EN)**: Per IIBA Agile Extension v2 (Behavior-Driven Development), `Given-When-Then` examples use declarative domain language ("Given an eligible applicant / When she submits a claim / Then...") so specifications double as durable living documentation.
- **Explanation (ID)**: Menurut IIBA Agile Extension v2 (BDD), contoh `Given-When-Then` harus memakai bahasa domain deklaratif agar spesifikasi sekaligus menjadi dokumentasi hidup yang tahan terhadap perubahan tata letak UI.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0041 — evaluation | L3 (Analyze / situational_judgment)

- **EN Stem**: Three months after deploying an enterprise HR self-service chatbot, IT presents a dashboard boasting 99.9% uptime and 52,000 chats initiated, yet HR ticket backlogs grew by 18%. Which metric should the CBAP elevate during Measure Solution Performance?
- **ID Stem**: Tiga bulan setelah meluncurkan chatbot layanan mandiri SDM, tim TI memamerkan uptime 99,9% dan 52.000 sesi obrolan, namun antrean tiket ke staf SDM justru naik 18%. Metrik mana yang harus diangkat CBAP dalam Measure Solution Performance?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Measure Solution Performance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cumulative unique employee logins into the HR portal homepage over the quarter. | **ID:** Akumulasi login unik karyawan ke beranda portal SDM sepanjang kuartal.
  - _Rationale EN_: Portal logins count traffic without distinguishing successful self-service from frustrated abandonment.
  - _Rationale ID_: Jumlah login tidak membedakan penyelesaian mandiri yang berhasil dari pengguna yang kecewa.
- [KEY] `opt_1`: **EN:** Resolution rate without human escalation and repeat-contact frequency within seven days. | **ID:** Tingkat penyelesaian tanpa eskalasi manusia serta frekuensi kontak ulang dalam tujuh hari.
  - _Rationale EN_: Correct: Resolution and non-repeat rates measure actual value delivery rather than inflated session counts.
  - _Rationale ID_: Benar: Tingkat penyelesaian dan kontak berulang mengukur keberhasilan solusi nyata, bukan sekadar jumlah sesi.
- [   ] `opt_2`: **EN:** Total server API calls handled per second during Monday morning peak traffic. | **ID:** Total panggilan API server per detik selama jam sibuk Senin pagi.
  - _Rationale EN_: Throughput measures infrastructure load, not whether employees actually solved their HR inquiries.
  - _Rationale ID_: Throughput mengukur beban infrastruktur, bukan apakah pertanyaan karyawan benar-benar terjawab.
- [   ] `opt_3`: **EN:** Average word count per chatbot reply to confirm detailed policy citations are displayed. | **ID:** Rata-rata jumlah kata tiap balasan chatbot untuk memastikan kutipan kebijakan tampil lengkap.
  - _Rationale EN_: Verbose replies often confuse users and trigger more human escalations rather than resolving issues.
  - _Rationale ID_: Balasan panjang kerap membingungkan pengguna dan justru memicu eskalasi ke staf SDM.

- **Explanation (EN)**: BABOK Measure Solution Performance warns against vanity metrics that confuse system activity with business value. Measuring unassisted resolution and repeat-contact rate reveals whether the chatbot actually reduces HR workload.
- **Explanation (ID)**: BABOK Measure Solution Performance mengingatkan bahaya metrik semu yang menyamakan aktivitas sistem dengan nilai bisnis. Mengukur penyelesaian mandiri dan kontak ulang menunjukkan dampak nyata solusi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0042 — evaluation | L3 (Analyze / analytical)

- **EN Stem**: Post-launch telemetry for a B2B vendor portal shows server response time improved from 3.2s to 0.4s, yet supplier drop-off at the tax-attachment step climbed by 22%. How should the CBAP investigate under Measure & Analyze Solution Performance?
- **ID Stem**: Telemetri pasca-rilis portal vendor B2B menunjukkan waktu respons server membaik dari 3,2 detik menjadi 0,4 detik, namun tingkat penghentian pemasok di langkah unggah lampiran pajak naik 22%. Bagaimana CBAP menyelidikinya menurut Measure & Analyze Solution Performance?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Analyze Performance Measures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Classify the 22% drop-off as seasonal supplier turnover and revisit the metric next fiscal year. | **ID:** Kategorikan penurunan 22% sebagai fluktuasi musiman pemasok dan tinjau ulang metrik tahun depan.
  - _Rationale EN_: Dismissing a sharp step-specific spike risks unpaid vendors and supply disruptions.
  - _Rationale ID_: Mengabaikan lonjakan penghentian pada langkah spesifik berisiko mengganggu pembayaran dan pasokan.
- [   ] `opt_1`: **EN:** Replace the drop-off chart with cumulative monthly submissions so leadership sees total growth. | **ID:** Ganti grafik penghentian dengan total pengajuan bulanan kumulatif agar pimpinan melihat pertumbuhan agregat.
  - _Rationale EN_: Masking funnel friction behind cumulative totals obscures an active operational defect.
  - _Rationale ID_: Menyembunyikan hambatan di balik grafik kumulatif menutupi masalah operasional yang sedang terjadi.
- [KEY] `opt_2`: **EN:** Conduct contextual interviews and observations with dropping suppliers to find usability issues. | **ID:** Lakukan wawancara kontekstual dan observasi sesi pada pemasok yang terhenti untuk menemukan hambatan kegunaan.
  - _Rationale EN_: Correct: BABOK stresses pairing quantitative telemetry with qualitative evaluation to explain root behavior.
  - _Rationale ID_: Benar: BABOK menekankan pemaduan metrik kuantitatif dan pengamatan kualitatif untuk menjelaskan alasan perilaku.
- [   ] `opt_3`: **EN:** Cache tax-attachment scripts on CDN edge nodes to shave another 0.2 seconds off page rendering. | **ID:** Simpan skrip lampiran pajak di CDN edge untuk memangkas tambahan 0,2 detik waktu muat halaman.
  - _Rationale EN_: Page latency already dropped dramatically; tuning sub-second caching fails to explain step abandonment.
  - _Rationale ID_: Kecepatan halaman sudah sangat baik; memangkas milidetik tidak menjawab penyebab pemasok berhenti di langkah pajak.

- **Explanation (EN)**: BABOK Solution Evaluation balances quantitative metrics (what happened and where) with qualitative investigation (why users abandon a step—such as cryptic PDF size errors or unclear tax-ID masks).
- **Explanation (ID)**: Solution Evaluation dalam BABOK memadukan ukuran kuantitatif (apa dan di mana) dengan investigasi kualitatif (mengapa pengguna berhenti—misalnya pesan error tidak jelas).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0043 — evaluation | L3 (Analyze / short_case)

- **EN Stem**: Every month-end at 17:00, a logistics ERP slows to a crawl across 28 regional depots. Investigation proves all depots run identical well-trained workflows on fast fiber links, but the ERP’s batch valuation module places an exclusive lock on the central inventory table. How is this classified in Solution Evaluation?
- **ID Stem**: Setiap akhir bulan pukul 17.00, ERP logistik melambat ekstrem di 28 depo regional. Investigasi membuktikan seluruh depo menjalankan alur kerja seragam di jaringan fiber cepat, namun modul valuasi batch ERP mengunci penuh tabel inventaris pusat. Bagaimana klasifikasinya dalam Solution Evaluation?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Assess Solution Limitations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** An enterprise limitation caused by regional depots closing monthly ledgers simultaneously. | **ID:** Keterbatasan organisasi (enterprise limitation) karena semua depo menutup buku bulanan di jam yang sama.
  - _Rationale EN_: Month-end closing is a normal business mandate; the software’s exclusive table lock is the technical flaw.
  - _Rationale ID_: Tutup buku akhir bulan adalah kebutuhan bisnis normal; penguncian tabel eksklusif merupakan kelemahan perangkat lunak.
- [   ] `opt_1`: **EN:** A transition requirement failure stemming from incomplete user training during rollout. | **ID:** Kegagalan kebutuhan transisi akibat pelatihan pengguna yang belum tuntas saat peluncuran.
  - _Rationale EN_: The stem confirms staff execute uniform, well-trained workflows without user error.
  - _Rationale ID_: Skenario menegaskan staf sudah terlatih dan menjalankan alur seragam dengan benar.
- [   ] `opt_2`: **EN:** An elicitation confirmation omission because fiber network bandwidth was not benchmarked. | **ID:** Kelalaian konfirmasi penggalian karena kapasitas jaringan fiber tidak diukur sebelumnya.
  - _Rationale EN_: Network links are verified fast; the bottleneck is database lock contention inside the application.
  - _Rationale ID_: Jaringan sudah terbukti cepat; sumbatan terjadi akibat penguncian basis data di dalam aplikasi.
- [KEY] `opt_3`: **EN:** Solution limitation caused by internal architectural locking in the ERP valuation design. | **ID:** Keterbatasan solusi akibat penguncian arsitektur internal pada desain valuasi ERP.
  - _Rationale EN_: Correct: Assess Solution Limitations identifies defects and constraints inherent inside the solution itself.
  - _Rationale ID_: Benar: Assess Solution Limitations mengidentifikasi cacat atau keterbatasan yang berasal dari rancangan internal solusi.

- **Explanation (EN)**: BABOK Assess Solution Limitations pinpoints internal solution flaws—such as database concurrency bottlenecks, missing features, or technical debt—that degrade value even when users operate correctly.
- **Explanation (ID)**: BABOK Assess Solution Limitations menelusuri kelemahan internal solusi—seperti antrean kunci basis data atau utang teknis—yang menurunkan nilai meski pengguna telah bekerja benar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0044 — evaluation | L2 (Apply / quantitative)

- **EN Stem**: One year after launching an automated claims-OCR solution, a health insurer measures $480,000 in gross processing savings. The initial implementation CapEx was $250,000, and ongoing Year-1 cloud API and maintenance OpEx totaled $80,000. What is the realized Year-1 Net ROI?
- **ID Stem**: Satu tahun setelah meluncurkan solusi OCR klaim otomatis, perusahaan asuransi kesehatan mencatat penghematan pemrosesan kotor $480.000. CapEx implementasi awal adalah $250.000, sedangkan OpEx API cloud dan pemeliharaan Tahun-1 sebesar $80.000. Berapa ROI Bersih Tahun-1 yang terealisasi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Analyze Performance Measures & Financial Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 60% | **ID:** 60%
  - _Rationale EN_: Correct: Net Benefit = $480,000 - $80,000 = $400,000; Net Gain over CapEx = $400,000 - $250,000 = $150,000; ROI = 150,000 / 250,000 = 60%.
  - _Rationale ID_: Benar: Manfaat bersih = $480.000 - $80.000 = $400.000; laba atas CapEx = $400.000 - $250.000 = $150.000; ROI = 150.000 / 250.000 = 60%.
- [   ] `opt_1`: **EN:** 92% | **ID:** 92%
  - _Rationale EN_: Omits ongoing $80,000 OpEx: ($480,000 - $250,000) / $250,000 = 92%.
  - _Rationale ID_: Mengabaikan OpEx berjalan $80.000: ($480.000 - $250.000) / $250.000 = 92%.
- [   ] `opt_2`: **EN:** 45.45% | **ID:** 45,45%
  - _Rationale EN_: Divides $150,000 net gain by combined CapEx+OpEx ($330,000) instead of initial CapEx ($250,000), or mixes capital denominator.
  - _Rationale ID_: Membagi laba bersih $150.000 terhadap gabungan CapEx+OpEx ($330.000) alih-alih investasi awal ($250.000).
- [   ] `opt_3`: **EN:** 160% | **ID:** 160%
  - _Rationale EN_: Reports total payback ratio ($400,000 / $250,000) without subtracting the $250,000 CapEx principal.
  - _Rationale ID_: Menghitung rasio pengembalian kotor ($400.000 / $250.000) tanpa mengurangkan pokok investasi awal.

- **Explanation (EN)**: In BABOK Solution Evaluation, realized Net Benefit equals Gross Savings ($480,000) minus ongoing OpEx ($80,000) = $400,000. Dividing net value gained above CapEx ($400,000 - $250,000 = $150,000) by initial CapEx ($250,000) produces 60% ROI.
- **Explanation (ID)**: Dalam BABOK Solution Evaluation, manfaat bersih adalah penghematan kotor ($480.000) dikurangi OpEx berjalan ($80.000) = $400.000. Keuntungan bersih di atas CapEx ($150.000) dibagi CapEx awal ($250.000) menghasilkan ROI 60%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0045 — evaluation | L3 (Analyze / situational_judgment)

- **EN Stem**: An e-commerce fulfillment solution cut internal warehouse pick-and-pack duration from 4 hours to 45 minutes with zero software errors. However, average customer delivery time stayed unchanged at 3 days because outbound carrier pickup trucks only arrive once daily at 16:00 under an unchanged transport contract. What limitation is blocking value?
- **ID Stem**: Solusi pemenuhan e-commerce memangkas waktu pengemasan internal gudang dari 4 jam menjadi 45 menit tanpa kesalahan sistem. Namun waktu pengiriman ke pelanggan tetap 3 hari karena truk kurir hanya menjemput satu kali sehari pukul 16.00 sesuai kontrak lama. Keterbatasan apa yang menghambat nilai?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Assess Enterprise Limitations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A requirements prioritization flaw because pick-and-pack automation should have launched after courier ERP integration. | **ID:** Cacat prioritas kebutuhan karena otomatisasi gudang seharusnya ditunda hingga integrasi ERP kurir selesai.
  - _Rationale EN_: API integration alone does not add physical truck pickup windows unless operational contracts change.
  - _Rationale ID_: Integrasi API saja tidak menambah armada fisik penjemput tanpa perubahan perjanjian operasional.
- [KEY] `opt_1`: **EN:** An enterprise limitation caused by unchanged outbound logistics contracts and operational handoff schedules. | **ID:** Keterbatasan organisasi (enterprise limitation) akibat kontrak logistik keluar dan jadwal serah terima yang belum berubah.
  - _Rationale EN_: Correct: The software performs well, while external/enterprise operating schedules prevent end-to-end value capture.
  - _Rationale ID_: Benar: Perangkat lunak bekerja optimal, sedangkan kontrak dan jadwal operasional perusahaan menghalangi realisasi nilai.
- [   ] `opt_2`: **EN:** A solution limitation caused by missing real-time courier tracking webhooks in the warehouse UI. | **ID:** Keterbatasan solusi akibat tidak adanya webhook pelacakan kurir real-time pada antarmuka gudang.
  - _Rationale EN_: Tracking webhooks report delays passively; they do not add an earlier truck dispatch window.
  - _Rationale ID_: Webhook pelacakan hanya melaporkan posisi, bukan menambah jadwal penjemputan truk lebih awal.
- [   ] `opt_3`: **EN:** A verification defect because non-functional performance goals omitted courier SLA metrics. | **ID:** Cacat verifikasi karena sasaran kinerja non-fungsional melewatkan metrik SLA kurir.
  - _Rationale EN_: Software NFRs govern system behavior, whereas carrier pickup frequency is an organizational vendor constraint.
  - _Rationale ID_: NFR mengatur kinerja sistem aplikasi, sedangkan frekuensi jemput kurir adalah kendala operasional kontrak vendor.

- **Explanation (EN)**: Per BABOK Assess Enterprise Limitations, even a high-performing software solution cannot realize end-to-end business value when surrounding enterprise processes, contracts, or handoffs remain unaligned.
- **Explanation (ID)**: Menurut BABOK Assess Enterprise Limitations, solusi perangkat lunak terbaik sekalipun tidak akan mewujudkan nilai bisnis penuh jika proses bisnis, kontrak, atau serah terima organisasi belum disesuaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0046 — evaluation | L4 (Evaluate / short_case)

- **EN Stem**: Six months post-launch, purchasing cycle times remain 11 days despite a modern cloud procurement suite. Sponsors propose spending $400,000 to customize the approval dashboard, yet BA audit logs show digital approvals finish in 3 hours while requisitions sit 10 days awaiting a legacy physical wet-ink signature folder required by Internal Audit policy. What should the CBAP advise?
- **ID Stem**: Enam bulan pasca-peluncuran, siklus pengadaan tetap 11 hari meski memakai sistem cloud modern. Sponsor mengusulkan $400.000 untuk memodifikasi dasbor persetujuan, namun log audit menunjukkan persetujuan digital selesai dalam 3 jam sedangkan berkas tertahan 10 hari menunggu map tanda tangan basah sesuai aturan Audit Internal lama. Apa rekomendasi CBAP?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Assess Enterprise Limitations & Recommend Actions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deploy an OCR scanner module so clerks scan wet-ink signatures back into the procurement portal faster. | **ID:** Pasang modul pemindai OCR agar staf lebih cepat mengunggah kembali tanda tangan basah ke portal pengadaan.
  - _Rationale EN_: Adding OCR still preserves the 10-day physical folder routing delay.
  - _Rationale ID_: Menambah OCR tetap membiarkan keterlambatan sirkulasi map fisik selama 10 hari.
- [   ] `opt_1`: **EN:** Split procurement thresholds in half so more low-value purchases bypass the cloud portal altogether. | **ID:** Turunkan batas nilai pengadaan hingga separuhnya agar lebih banyak pembelian melewati portal cloud.
  - _Rationale EN_: Bypassing the procurement system destroys spend visibility and compliance controls.
  - _Rationale ID_: Melewati sistem pengadaan merusak transparansi belanja dan pengendalian kepatuhan.
- [KEY] `opt_2`: **EN:** Halt the $400,000 UI customization and work with Internal Audit to replace wet-ink policy with digital audit logs. | **ID:** Hentikan kustomisasi UI $400.000 dan selaraskan kebijakan Audit Internal agar menerima log tanda tangan digital resmi.
  - _Rationale EN_: Correct: Digital workflow already runs fast; removing the archaic enterprise policy unlocks the full 10-day saving.
  - _Rationale ID_: Benar: Alur digital sudah sangat cepat; mencabut kebijakan tanda tangan basah lama langsung memangkas hambatan 10 hari.
- [   ] `opt_3`: **EN:** Proceed with the $400,000 UI rewrite and add automated email reminders prompting executives to sign paper folders faster. | **ID:** Lanjutkan modifikasi UI $400.000 dan tambah pengingat email otomatis agar eksekutif lebih cepat menandatangani map kertas.
  - _Rationale EN_: Spending $400,000 to automate reminders for an obsolete paper step locks in waste.
  - _Rationale ID_: Membelanjakan $400.000 untuk mempercepat proses kertas usang hanya melanggengkan pemborosan.

- **Explanation (EN)**: Solution Evaluation prevents costly misdiagnoses: separating Solution Limitations (none—digital cycle is 3 hours) from Enterprise Limitations (obsolete wet-ink audit policy) targets policy reform instead of pointless UI customization.
- **Explanation (ID)**: Solution Evaluation mencegah salah sasaran biaya: membedakan keterbatasan solusi (tidak ada—proses digital hanya 3 jam) dari keterbatasan organisasi (aturan tanda tangan basah usang) mengarahkan perbaikan ke kebijakan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0047 — evaluation | L4 (Evaluate / situational_judgment)

- **EN Stem**: An annual evaluation shows an insurance policy system meets 92% of functional requirements reliably, but agents lose 15 minutes per quote switching to a separate PDF calculator for commercial riders. Vendors pitch a $2.5M full core replacement. Which action aligns best with Recommend Actions to Increase Solution Value?
- **ID Stem**: Evaluasi tahunan menunjukkan sistem polis asuransi memenuhi 92% kebutuhan fungsional secara andal, namun agen kehilangan 15 menit per penawaran karena harus membuka kalkulator PDF terpisah untuk rider komersial. Vendor menawarkan penggantian sistem inti senilai $2,5 juta. Tindakan mana yang paling tepat menurut Recommend Actions to Increase Solution Value?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Recommend Actions to Increase Solution Value | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Approve the $2.5M replacement immediately because any external calculator workaround proves architectural obsolescence. | **ID:** Setujui penggantian penuh $2,5 juta segera karena adanya kalkulator eksternal membuktikan arsitektur sistem sudah usang.
  - _Rationale EN_: Replacing a 92%-effective core for a single missing module destroys capital and exposes operations to high transition risk.
  - _Rationale ID_: Mengganti sistem inti yang 92% efektif demi satu modul hilang memboroskan modal dan memicu risiko transisi besar.
- [   ] `opt_1`: **EN:** Leave the PDF calculator unchanged indefinitely because 92% functional fit exceeds the 90% benchmark. | **ID:** Biarkan kalkulator PDF apa adanya tanpa batas waktu karena kesesuaian 92% sudah melampaui tolok ukur 90%.
  - _Rationale EN_: Ignoring a 15-minute per-quote bottleneck leaves quantifiable productivity value unrealized.
  - _Rationale ID_: Membiarkan hambatan 15 menit per penawaran menyia-nyiakan efisiensi kerja agen yang mudah diperbaiki.
- [   ] `opt_2`: **EN:** Mandate agents complete commercial rider quotes only at branch back-offices rather than enhancing software. | **ID:** Wajibkan agen menyerahkan seluruh penawaran rider komersial ke staf back-office cabang alih-alih meningkatkan perangkat lunak.
  - _Rationale EN_: Shifting friction onto back-office staff creates queue delays without eliminating manual calculation.
  - _Rationale ID_: Memindahkan beban ke back-office hanya menciptakan antrean baru tanpa menghilangkan perhitungan manual.
- [KEY] `opt_3`: **EN:** Enhance the existing platform by embedding the commercial rider rules via API while retaining the proven 92% core. | **ID:** Tingkatkan solusi yang ada dengan menanamkan aturan rider komersial via API sambil mempertahankan inti 92% yang terbukti andal.
  - _Rationale EN_: Correct: Targeted enhancement closes the 8% gap at a fraction of the $2.5M replacement cost and migration risk.
  - _Rationale ID_: Benar: Peningkatan terarah menutup celah 8% dengan biaya dan risiko migrasi jauh di bawah penggantian penuh $2,5 juta.

- **Explanation (EN)**: BABOK Recommend Actions to Increase Solution Value compares do-nothing, enhance, organizational adjustment, and retire/replace. When core fit is high and gaps are localized, incremental enhancement yields superior risk-adjusted value.
- **Explanation (ID)**: BABOK Recommend Actions to Increase Solution Value membandingkan opsi diam, tingkatkan, ubah organisasi, atau ganti penuh. Saat sistem inti masih kuat dan celah bersifat lokal, peningkatan bertarget paling efisien.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0048 — evaluation | L2 (Apply / quantitative)

- **EN Stem**: A trade-compliance team processes 480 customs alerts per 8-hour shift. Ten analysts cost $40/hour each ($3,200 total per shift), and each analyst clears 4 alerts/hour because manual screenshot pasting adds delay. With an automated evidence bundle, throughput rises to 8 alerts/hour with 8 analysts. How much does unit cost per cleared alert change for the 480 alerts?
- **ID Stem**: Tim kepatuhan dagang memproses 480 peringatan kepabeanan per shift 8 jam. Sepuluh analis dibayar $40/jam masing-masing (total $3.200 per shift) dan tiap analis hanya menuntaskan 4 kasus/jam akibat penempelan tangkapan layar manual. Dengan bundel bukti otomatis, kapasitas naik menjadi 8 kasus/jam dengan 8 analis. Berapa penurunan biaya satuan per kasus tertangani untuk 480 peringatan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Measure Solution Performance & Analyze Performance Measures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Drops from $10.00 to $5.00 per alert, while also ending the 160-alert shift backlog. | **ID:** Turun dari $10,00 menjadi $5,00 per kasus, sekaligus menghilangkan tunggakan 160 kasus per shift.
  - _Rationale EN_: Correct: Before = 10 × 8 × 4 = 320 alerts cleared (160 backlog), $3,200 / 320 = $10.00/alert. After = 8 × 8 × 8 = 512 capacity >= 480 alerts; 480 alerts take 480/8 = 60 labor hours × $40 = $2,400 -> $2,400 / 480 = $5.00/alert (or $40 / 8 alerts/hr = $5.00).
  - _Rationale ID_: Benar: Sebelumnya = 10×8×4 = 320 selesai (tunggakan 160), $3.200/320 = $10,00/kasus. Sesudahnya = 8×8×8 = 512 kapasitas (>=480), biaya satuan = $40/8 = $5,00/kasus.
- [   ] `opt_1`: **EN:** Drops from $6.67 to $5.33 per alert based on total daily payroll divided by 480 incoming alerts. | **ID:** Turun dari $6,67 menjadi $5,33 per kasus berdasar total gaji harian dibagi 480 peringatan masuk.
  - _Rationale EN_: Dividing shift payroll by incoming 480 alerts ignores that only 320 alerts actually completed before automation.
  - _Rationale ID_: Membagi gaji shift dengan 480 peringatan masuk keliru karena sebelum otomatisasi hanya 320 kasus yang tuntas.
- [   ] `opt_2`: **EN:** Drops from $10.00 to $6.67 per alert because 8 analysts still incur a full $2,560 shift cost. | **ID:** Turun dari $10,00 menjadi $6,67 per kasus karena 8 analis tetap menelan biaya shift penuh $2.560.
  - _Rationale EN_: Even if all $2,560 shift labor is allocated to 480 alerts ($2,560/480 = $5.33), $6.67 miscalculates $3,200/480.
  - _Rationale ID_: Angka $6,67 berasal dari pembagian $3.200/480 dan tidak mencerminkan laju kerja $40 per 8 kasus ($5,00).
- [   ] `opt_3`: **EN:** Remains unchanged at $10.00 per alert because hourly wage stayed fixed at $40/hour. | **ID:** Tetap $10,00 per kasus karena upah per jam analis tidak berubah pada angka $40/jam.
  - _Rationale EN_: Doubling throughput per labor hour cuts labor unit cost per resolved alert in half despite constant hourly wages.
  - _Rationale ID_: Menggandakan keluaran per jam kerja memangkas separuh biaya satuan meski upah per jam tetap.

- **Explanation (EN)**: Unit labor cost per cleared alert = Hourly Rate / Throughput per Hour. Before automation: $40 / 4 = $10.00/alert with 320 cleared out of 480 (leaving a 160-alert backlog). With automation: $40 / 8 = $5.00/alert and 512 capacity fully clears all 480 incoming alerts.
- **Explanation (ID)**: Biaya tenaga kerja per kasus selesai = Upah per Jam / Kapasitas per Jam. Sebelum otomatisasi: $40 / 4 = $10,00 dengan 320 kasus selesai (sisa tunggakan 160). Sesudah otomatisasi: $40 / 8 = $5,00 dan kapasitas 512 menuntaskan seluruh 480 kasus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0049 — evaluation | L4 (Evaluate / analytical)

- **EN Stem**: A national health network piloted a cloud electronic medical record in two flagship metropolitan hospitals and achieved 98% digital charting within two weeks. When scaled to 60 rural clinics, adoption collapsed to 31%. What analytical flaw occurred during pilot evaluation?
- **ID Stem**: Jaringan kesehatan nasional menguji rekam medis cloud di dua rumah sakit unggulan ibu kota dan meraih 98% pencatatan digital dalam dua minggu. Saat diperluas ke 60 klinik pedesaan, adopsi anjlok menjadi 31%. Kelemahan analisis apa yang terjadi saat evaluasi uji coba?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Analyze Performance Measures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Solution performance metrics should only track system uptime rather than clinician charting adoption rates. | **ID:** Metrik kinerja solusi seharusnya hanya mencatat uptime sistem daripada tingkat adopsi pencatatan dokter.
  - _Rationale EN_: Uptime without adoption delivers zero clinical or business value.
  - _Rationale ID_: Uptime tanpa adopsi nyata tidak menghasilkan nilai klinis maupun bisnis apa pun.
- [KEY] `opt_1`: **EN:** Pilot sample had non-representative bias, omitting rural bandwidth, staffing, and training constraints. | **ID:** Hasil uji coba bias sampel tak representatif, mengabaikan bandwidth, staf, dan pelatihan klinik pedesaan.
  - _Rationale EN_: Correct: BABOK Analyze Performance Measures checks whether evaluation contexts represent the full enterprise rollout population.
  - _Rationale ID_: Benar: BABOK Analyze Performance Measures menguji apakah konteks pilot mewakili ragam kondisi seluruh organisasi.
- [   ] `opt_2`: **EN:** Two weeks was an excessively long pilot window that caused metropolitan users to memorize shortcuts. | **ID:** Durasi dua minggu terlalu lama sehingga pengguna rumah sakit kota terlanjur menghafal jalan pintas sistem.
  - _Rationale EN_: Two weeks is brief, not excessive; the failure was extrapolating ideal flagship conditions to constrained rural clinics.
  - _Rationale ID_: Dua minggu tergolong singkat; kesalahannya terletak pada penyamarataan kondisi RS kota ke klinik pedesaan.
- [   ] `opt_3`: **EN:** Cloud EMRs require separate relational database vendors for rural clinics versus urban hospitals. | **ID:** Rekam medis cloud memerlukan vendor basis data relasional yang berbeda antara klinik desa dan rumah sakit kota.
  - _Rationale EN_: Changing database vendors does not solve offline resilience or local clinic onboarding readiness.
  - _Rationale ID_: Mengganti vendor basis data tidak mengatasi kendala koneksi maupun kesiapan staf di klinik daerah.

- **Explanation (EN)**: BABOK Analyze Performance Measures emphasizes examining context, variance, and external validity. Evaluating only high-resource flagship sites hides infrastructure and support limitations across distant branches.
- **Explanation (ID)**: BABOK Analyze Performance Measures menekankan validitas konteks dan varians lapangan. Mengukur hanya lokasi unggulan menyembunyikan kendala infrastruktur dan dukungan di cabang terpencil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## IIBA-CBAP-0050 — evaluation | L4 (Evaluate / situational_judgment)

- **EN Stem**: A 19-year-old freight-billing platform consumes 75% of the IT maintenance budget for emergency patches, vendor support ended last quarter, and billing clerks spend 1,200 hours monthly reconciling rates in external spreadsheets. Which Solution Evaluation recommendation is most defensible?
- **ID Stem**: Platform penagihan kargo berusia 19 tahun menyedot 75% anggaran pemeliharaan TI untuk tambalan darurat, dukungan vendor telah berakhir kuartal lalu, dan staf menghabiskan 1.200 jam per bulan merekonsiliasi tarif di spreadsheet luar. Rekomendasi Solution Evaluation mana yang paling kuat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Recommend Actions to Increase Solution Value (Retire) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Lock all freight tariffs for three years so clerks no longer need external spreadsheets to reconcile adjustments. | **ID:** Bekukan seluruh tarif kargo selama tiga tahun agar staf tidak lagi memakai spreadsheet luar untuk penyesuaian.
  - _Rationale EN_: Freezing market freight pricing harms commercial competitiveness to accommodate obsolete software.
  - _Rationale ID_: Membekukan tarif pasar merusak daya saing bisnis semata-mata demi mempertahankan sistem usang.
- [   ] `opt_1`: **EN:** Stop emergency patches and isolate the billing server offline while emailing CSV invoices manually. | **ID:** Hentikan tambalan darurat dan putus server penagihan dari jaringan lalu kirim faktur CSV lewat email manual.
  - _Rationale EN_: Disconnecting core billing breaks operational throughput and introduces severe manual error risk.
  - _Rationale ID_: Memutus jaringan server penagihan melumpuhkan alur transaksi dan mempertinggi risiko kesalahan manual.
- [KEY] `opt_2`: **EN:** Initiate retirement and replacement planning: technical debt, unsupported risk, and workaround costs erode net value. | **ID:** Mulai rencana penghentian dan penggantian: utang teknis, risiko tanpa dukungan, dan biaya workaround menggerus nilai bersih.
  - _Rationale EN_: Correct: BABOK Recommend Actions identifies retirement when maintenance, risk exposure, and workaround cost outweigh remaining utility.
  - _Rationale ID_: Benar: BABOK Recommend Actions merekomendasikan penghentian saat biaya rawat, risiko, dan rekonsiliasi manual melampaui manfaat sisa.
- [   ] `opt_3`: **EN:** Maintain the legacy platform indefinitely by hiring extra billing clerks to manage the 1,200-hour reconciliation load. | **ID:** Pertahankan platform lama tanpa batas waktu dengan merekrut staf penagihan tambahan untuk menutup beban rekonsiliasi 1.200 jam.
  - _Rationale EN_: Adding clerks compounds operating expense while leaving unsupported security and outage exposure unresolved.
  - _Rationale ID_: Menambah staf justru memperbesar biaya operasional sembari membiarkan risiko keamanan tanpa dukungan vendor.

- **Explanation (EN)**: Under BABOK Solution Evaluation (Recommend Actions to Increase Solution Value), sunsetting/retiring an aging solution is justified when end-of-support risk, escalating maintenance share, and manual workaround hours turn net value negative.
- **Explanation (ID)**: Dalam BABOK Solution Evaluation (Recommend Actions), penghentian dan penggantian solusi dibenarkan ketika akhir dukungan vendor, lonjakan biaya tambalan, serta beban kerja manual membuat nilai bersih negatif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

