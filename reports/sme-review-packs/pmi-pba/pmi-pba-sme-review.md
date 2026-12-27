# SME Offline Review Sheet — PMI-PBA (v1.4.0)

- **Generated**: `2026-12-27T23:05:12.994Z`
- **Package Version**: `v1.4.0`
- **Package SHA-256**: `bbe6edc4cca9a3b5d5a8189f6996ac392c63fbc268cd0eb0022f7323c83c9838`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## PMI-PBA-0001 — Needs Assessment | L3 (Analyze / situational_judgment)

- **EN Stem**: Before funding any software purchase, a retail bank’s VP of Operations insists the BA write a requirements specification for a new CRM to fix a 14% drop in loan renewals. What should the BA draft first during Needs Assessment?
- **ID Stem**: Sebelum mendanai pembelian perangkat lunak, VP Operasi bank ritel mendesak BA menulis spesifikasi kebutuhan CRM baru untuk mengatasi penurunan 14% perpanjangan pinjaman. Apa yang harus disusun BA terlebih dahulu pada tahap Needs Assessment?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Analyze Current State | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A sprint backlog of database migration stories for legacy customer records. | **ID:** Backlog sprint berisi cerita migrasi basis data untuk catatan pelanggan lama.
  - _Rationale EN_: Migration stories belong to solution delivery after a business case is approved.
  - _Rationale ID_: Cerita migrasi termasuk tahap eksekusi solusi setelah kasus bisnis disetujui.
- [KEY] `opt_1`: **EN:** A Situation Statement diagnosing root cause before picking solutions. | **ID:** Situation Statement yang mendiagnosis akar masalah sebelum solusi.
  - _Rationale EN_: Correct: Framing the underlying problem and impact prevents premature solution lock-in.
  - _Rationale ID_: Benar: Merumuskan akar masalah dan dampaknya mencegah pemilihan solusi yang terburu-buru.
- [   ] `opt_2`: **EN:** A detailed UI wireframe for the CRM dashboard requested by the VP. | **ID:** Rancangan antarmuka rinci untuk dasbor CRM sesuai permintaan VP.
  - _Rationale EN_: Wireframing a CRM assumes the solution before confirming whether pricing, underwriting speed, or service caused renewals to drop.
  - _Rationale ID_: Merancang antarmuka CRM mengasumsikan solusi sebelum memastikan apakah harga, proses kredit, atau layanan pemicunya.
- [   ] `opt_3`: **EN:** A vendor RFP scoring sheet comparing cloud CRM licensing tiers. | **ID:** Lembar penilaian RFP vendor yang membandingkan paket lisensi CRM cloud.
  - _Rationale EN_: Vendor procurement precedes problem validation only when a need is already verified.
  - _Rationale ID_: Seleksi vendor seharusnya dilakukan setelah kebutuhan bisnis dan akar masalah tervalidasi.

- **Explanation (EN)**: During Needs Assessment, a Situation Statement objectively describes the current problem or opportunity, its measurable business effect, and root causes—preventing solution-first bias.
- **Explanation (ID)**: Pada tahap Needs Assessment, Situation Statement menjelaskan masalah atau peluang saat ini secara objektif beserta dampak terukurnya dan akar penyebabnya, mencegah bias langsung ke solusi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0002 — Needs Assessment | L2 (Apply / conceptual)

- **EN Stem**: A pharmaceutical distributor targets same-day cold-chain delivery across 12 cities, yet today’s fleet lacks live temperature telemetry and dynamic route re-optimization. Which Needs Assessment artifact maps these missing competencies across people, process, and tools?
- **ID Stem**: Distributor farmasi menargetkan pengiriman rantai dingin di hari yang sama ke 12 kota, namun armada saat ini belum memiliki telemetri suhu langsung dan optimasi rute dinamis. Artefak Needs Assessment mana yang memetakan kesenjangan ini di aspek SDM, proses, dan alat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Define Future State & Assess Capability Gaps | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A Sprint Burnup Chart tracking completed user stories per two-week cycle. | **ID:** Sprint Burnup Chart yang melacak cerita pengguna tuntas per siklus dua minggu.
  - _Rationale EN_: Burnup charts monitor delivery progress rather than strategic capability gaps.
  - _Rationale ID_: Grafik burnup memantau kemajuan pengiriman, bukan memetakan kesenjangan kapabilitas strategis.
- [   ] `opt_1`: **EN:** A Requirements Traceability Matrix linking test cases to regulatory clauses. | **ID:** Requirements Traceability Matrix yang menautkan kasus uji ke klausul regulasi.
  - _Rationale EN_: An RTM tracks requirement lineage after requirements are elicited, not upfront capability gaps.
  - _Rationale ID_: RTM melacak keterkaitan kebutuhan setelah elisitasi, bukan kesenjangan kapabilitas awal.
- [KEY] `opt_2`: **EN:** A Capability Gap Analysis comparing current state to the desired state. | **ID:** Capability Gap Analysis atas kondisi saat ini dan kondisi yang ditargetkan.
  - _Rationale EN_: Correct: Capability Gap Analysis identifies exact capability shortfalls required to achieve strategic goals.
  - _Rationale ID_: Benar: Capability Gap Analysis mengidentifikasi kekurangan kapabilitas untuk mencapai target strategis.
- [   ] `opt_3`: **EN:** A State Machine Diagram modeling individual parcel delivery status codes. | **ID:** State Machine Diagram yang memodelkan kode status pengiriman tiap paket.
  - _Rationale EN_: State diagrams model object lifecycles during detailed Analysis, not enterprise capability gaps.
  - _Rationale ID_: State diagram memodelkan siklus status objek pada tahap Analysis rinci, bukan kesenjangan kapabilitas.

- **Explanation (EN)**: Capability Gap Analysis assesses current capabilities versus future-state needs across people, processes, and technology so the Business Case targets real value drivers.
- **Explanation (ID)**: Capability Gap Analysis menilai kapabilitas saat ini dibanding kebutuhan masa depan pada aspek SDM, proses, dan teknologi agar Business Case menyasar pendorong nilai nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0003 — Needs Assessment | L1 (Understand / conceptual)

- **EN Stem**: An executive sponsor on an agile insurance portal asks why the BA prepared both a Business Case and a Product Vision Statement. How do these two artifacts complement each other?
- **ID Stem**: Seorang sponsor eksekutif pada portal asuransi agile bertanya mengapa BA menyiapkan Business Case sekaligus Product Vision Statement. Bagaimana kedua artefak ini saling melengkapi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Creating an Agile Environment — Charter and Product Vision | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Business Case lists UI acceptance criteria; the Product Vision tracks vendor invoices. | **ID:** Business Case merinci kriteria penerimaan UI; Product Vision melacak faktur vendor.
  - _Rationale EN_: Acceptance criteria belong to user stories and invoices belong to procurement accounting.
  - _Rationale ID_: Kriteria penerimaan ada pada user story, sedangkan faktur vendor berada di akuntansi pengadaan.
- [   ] `opt_1`: **EN:** The Business Case is used only in waterfall; the Product Vision replaces budgets in agile. | **ID:** Business Case hanya untuk waterfall; Product Vision menggantikan anggaran di agile.
  - _Rationale EN_: Agile initiatives still require financial justification and governance.
  - _Rationale ID_: Inisiatif agile tetap membutuhkan justifikasi kelayakan finansial dan tata kelola investasi.
- [   ] `opt_2`: **EN:** The Business Case defines database schemas; the Product Vision defines test scripts. | **ID:** Business Case mendefinisikan skema basis data; Product Vision mendefinisikan skrip uji.
  - _Rationale EN_: Neither document specifies technical schemas or QA test scripts.
  - _Rationale ID_: Kedua dokumen strategis tersebut tidak merinci skema basis data maupun skrip pengujian QA.
- [KEY] `opt_3`: **EN:** The Business Case justifies investment return; the Product Vision aligns team direction. | **ID:** Business Case membenarkan kelayakan investasi; Product Vision menyelaraskan arah tim.
  - _Rationale EN_: Correct: Business Case proves economic/strategic viability, while Product Vision guides ongoing product decisions.
  - _Rationale ID_: Benar: Business Case membuktikan kelayakan ekonomi/strategis, sedangkan Product Vision memandu keputusan produk.

- **Explanation (EN)**: A Business Case evaluates financial viability, risks, and alternatives to justify funding, while a Product Vision communicates the overarching goal, target users, and differentiators to the delivery team.
- **Explanation (ID)**: Business Case menilai kelayakan finansial, risiko, dan alternatif untuk persetujuan dana, sementara Product Vision mengomunikasikan tujuan utama, target pengguna, dan nilai pembeda bagi tim.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0004 — Needs Assessment | L2 (Apply / quantitative)

- **EN Stem**: Evaluating a claims-automation Business Case with a 10% annual discount rate, Option A requires $200,000 upfront (Year 0) and generates net cash inflows of $121,000 at Year 1 and $121,000 at Year 2. What is Option A’s Net Present Value (NPV)?
- **ID Stem**: Saat mengevaluasi Business Case otomasi klaim dengan tingkat diskonto 10% per tahun, Opsi A butuh biaya awal $200.000 (Tahun 0) dan menghasilkan arus kas masuk bersih $121.000 di Tahun 1 serta $121.000 di Tahun 2. Berapakah Net Present Value (NPV) Opsi A?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Financial Analysis (NPV) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** +$10,000 (financially viable above 10% hurdle rate) | **ID:** +$10.000 (layak di atas tingkat diskonto 10%)
  - _Rationale EN_: Correct: $110,000 + $100,000 − $200,000 = +$10,000.
  - _Rationale ID_: Benar: $110.000 + $100.000 − $200.000 = +$10.000.
- [   ] `opt_1`: **EN:** +$42,000 (undiscounted net cash flow minus outlay) | **ID:** +$42.000 (arus kas bersih tanpa diskonto dikurangi investasi)
  - _Rationale EN_: +$42,000 ($242k − $200k) forgets to discount future cash flows by 10%.
  - _Rationale ID_: +$42.000 ($242k − $200k) lupa mendiskontokan arus kas masa depan sebesar 10%.
- [   ] `opt_2`: **EN:** −$10,000 (unprofitable below the 10% hurdle rate) | **ID:** −$10.000 (tidak menguntungkan di bawah tingkat diskonto 10%)
  - _Rationale EN_: Total discounted inflows ($210,000) exceed the $200,000 investment, yielding positive NPV.
  - _Rationale ID_: Total nilai kini arus kas ($210.000) melebihi investasi $200.000 sehingga NPV positif.
- [   ] `opt_3`: **EN:** +$20,000 (applying 10% discount only to Year 2) | **ID:** +$20.000 (hanya mendiskontokan Tahun 2 sebesar 10%)
  - _Rationale EN_: Both Year 1 and Year 2 cash flows must be discounted by (1 + r)^t.
  - _Rationale ID_: Baik arus kas Tahun 1 maupun Tahun 2 harus didiskontokan dengan (1 + r)^t.

- **Explanation (EN)**: Discounting each cash flow at 10%: PV1 = $121,000/1.1 = $110,000 and PV2 = $121,000/1.21 = $100,000. Subtracting the $200,000 initial cost leaves NPV = +$10,000.
- **Explanation (ID)**: Mendiskontokan tiap arus kas pada 10%: PV1 = $121.000/1,1 = $110.000 dan PV2 = $121.000/1,21 = $100.000. Dikurangi investasi awal $200.000 menghasilkan NPV = +$10.000.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0005 — Needs Assessment | L2 (Apply / quantitative)

- **EN Stem**: A payment-fraud screening upgrade costs $150,000 to implement and delivers $75,000 in annual net fraud-loss savings. Over a 3-year evaluation horizon, what are the simple Payback Period and total ROI?
- **ID Stem**: Pembaruan penyaringan penipuan pembayaran membutuhkan biaya implementasi $150.000 dan menghasilkan penghematan bersih $75.000 per tahun. Dalam horizon evaluasi 3 tahun, berapakah Payback Period sederhana dan total ROI-nya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Financial Analysis (Payback & ROI) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Payback Period = 3.0 years; 3-year ROI = 100%. | **ID:** Payback Period = 3,0 tahun; ROI 3 tahun = 100%.
  - _Rationale EN_: Cost is recovered after Year 2 ($150k), not Year 3.
  - _Rationale ID_: Modal sudah kembali penuh di akhir Tahun 2 ($150k), bukan Tahun 3.
- [KEY] `opt_1`: **EN:** Payback Period = 2.0 years; 3-year ROI = 50%. | **ID:** Payback Period = 2,0 tahun; ROI 3 tahun = 50%.
  - _Rationale EN_: Correct: $150k / $75k = 2.0 years; ($225k − $150k) / $150k = 50%.
  - _Rationale ID_: Benar: $150k / $75k = 2,0 tahun; ($225k − $150k) / $150k = 50%.
- [   ] `opt_2`: **EN:** Payback Period = 2.0 years; 3-year ROI = 150%. | **ID:** Payback Period = 2,0 tahun; ROI 3 tahun = 150%.
  - _Rationale EN_: 150% divides gross benefits ($225k/$150k) without subtracting the $150k cost.
  - _Rationale ID_: 150% membagi manfaat kotor ($225k/$150k) tanpa mengurangi biaya investasi $150k.
- [   ] `opt_3`: **EN:** Payback Period = 1.5 years; 3-year ROI = 33%. | **ID:** Payback Period = 1,5 tahun; ROI 3 tahun = 33%.
  - _Rationale EN_: At $75k/year, 1.5 years only recovers $112,500, leaving $37,500 unrecovered.
  - _Rationale ID_: Pada $75k/tahun, 1,5 tahun baru menutup $112.500, belum mengembalikan $150.000.

- **Explanation (EN)**: Simple Payback divides initial outlay by annual net savings ($150,000 / $75,000 = 2.0 years). Net 3-year ROI is ($225,000 − $150,000) / $150,000 = 50%.
- **Explanation (ID)**: Payback sederhana membagi biaya awal dengan penghematan tahunan ($150.000 / $75.000 = 2,0 tahun). ROI bersih 3 tahun adalah ($225.000 − $150.000) / $150.000 = 50%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0006 — Needs Assessment | L3 (Analyze / situational_judgment)

- **EN Stem**: Insurance claim denials at a clinic network jumped 22% last quarter. Department heads immediately blame clerical typing speed, yet preliminary checks show policy codes changed mid-year. Which Needs Assessment technique systematically explores multiple cause categories?
- **ID Stem**: Penolakan klaim asuransi di jaringan klinik melonjak 22% kuartal lalu. Kepala departemen langsung menyalahkan kecepatan mengetik staf, padahal pemeriksaan awal menunjukkan kode polis berubah di tengah tahun. Teknik Needs Assessment mana yang menelusuri berbagai kategori penyebab secara sistematis?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Root Cause Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** CRUD Matrix mapping database permissions for clinic receptionists. | **ID:** CRUD Matrix yang memetakan izin akses basis data bagi resepsionis klinik.
  - _Rationale EN_: A CRUD matrix models data operations during Analysis, not root-cause investigation.
  - _Rationale ID_: CRUD matrix memodelkan operasi data pada tahap Analysis, bukan investigasi akar masalah.
- [   ] `opt_1`: **EN:** Monte Carlo simulation of historical clinic appointment wait times. | **ID:** Simulasi Monte Carlo terhadap riwayat waktu tunggu janji temu klinik.
  - _Rationale EN_: Wait-time simulation does not diagnose why insurance claims are being denied.
  - _Rationale ID_: Simulasi waktu tunggu pasien tidak menjelaskan penyebab penolakan klaim asuransi.
- [KEY] `opt_2`: **EN:** Fishbone (Ishikawa) with 5 Whys on process, systems, and policy. | **ID:** Diagram Fishbone (Ishikawa) dan 5 Whys atas proses, sistem, kebijakan.
  - _Rationale EN_: Correct: Fishbone + 5 Whys prevent premature blame and uncover upstream policy/system triggers.
  - _Rationale ID_: Benar: Fishbone + 5 Whys mencegah penyalahan dini dan mengungkap pemicu kebijakan atau sistem di hulu.
- [   ] `opt_3`: **EN:** MoSCoW prioritization of new keyboard shortcuts for billing clerks. | **ID:** Prioritisasi MoSCoW untuk pintasan papan ketik baru bagi petugas penagihan.
  - _Rationale EN_: Prioritizing keyboard shortcuts treats an unverified typing symptom rather than root cause.
  - _Rationale ID_: Memprioritaskan pintasan ketik hanya mengobati gejala yang belum terbukti, bukan akar masalah.

- **Explanation (EN)**: Fishbone diagrams structure brainstorming across categories (People, Process, Technology, Policy) while 5 Whys drills down to actionable root causes.
- **Explanation (ID)**: Diagram Fishbone memetakan kategori penyebab (SDM, Proses, Teknologi, Kebijakan) sementara 5 Whys menelusuri hingga akar masalah yang dapat ditindaklanjuti.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0007 — Needs Assessment | L4 (Evaluate / situational_judgment)

- **EN Stem**: To comply with new e-invoicing tax rules in 4 months, an engineering lead proposes building a custom microservice from scratch. However, your current ERP vendor already offers a certified tax add-on. What must the BA include in the Business Case?
- **ID Stem**: Untuk mematuhi aturan pajak e-faktur baru dalam 4 bulan, pimpinan rekayasa mengusulkan membangun microservice khusus dari nol. Padahal vendor ERP saat ini sudah menyediakan modul pajak tersertifikasi. Apa yang harus dimasukkan BA ke dalam Business Case?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Value Delivery System — Business Case Alternatives | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Only the custom microservice estimate since internal engineering proposed it. | **ID:** Hanya estimasi microservice khusus karena tim rekayasa internal yang mengusulkannya.
  - _Rationale EN_: Presenting a single preferred option hides faster, lower-risk commercial alternatives from sponsors.
  - _Rationale ID_: Menyajikan satu opsi saja menyembunyikan alternatif komersial yang lebih cepat dan berisiko rendah.
- [   ] `opt_1`: **EN:** Full source-code architecture diagrams for the microservice before option approval. | **ID:** Diagram arsitektur kode sumber lengkap untuk microservice sebelum persetujuan opsi.
  - _Rationale EN_: Detailed microservice design before investment approval wastes effort if the ERP add-on wins.
  - _Rationale ID_: Merancang kode rinci sebelum persetujuan investasi memboroskan tenaga jika modul ERP yang dipilih.
- [   ] `opt_2`: **EN:** A recommendation to ignore the 4-month tax deadline until next fiscal year. | **ID:** Rekomendasi untuk mengabaikan tenggat pajak 4 bulan hingga tahun fiskal berikutnya.
  - _Rationale EN_: Ignoring statutory compliance exposes the enterprise to legal penalties.
  - _Rationale ID_: Mengabaikan tenggat pajak statutori memaparkan perusahaan pada sanksi hukum.
- [KEY] `opt_3`: **EN:** Objective comparison of custom build, ERP add-on options, and process impacts. | **ID:** Perbandingan objektif bangun khusus, konfigurasi ERP add-on, dan dampak proses.
  - _Rationale EN_: Correct: Business Cases must evaluate viable alternatives (build vs buy/configure vs status quo) against timeline and risk.
  - _Rationale ID_: Benar: Business Case wajib membandingkan alternatif layak (bangun vs beli/konfigurasi vs status quo) terhadap waktu dan risiko.

- **Explanation (EN)**: Recommending a solution approach requires evaluating feasible alternatives—custom build, COTS/SaaS configuration, process change, and do-nothing—against cost, time, risk, and strategic fit.
- **Explanation (ID)**: Merekomendasikan pendekatan solusi menuntut evaluasi berbagai alternatif layak—bangun sendiri, konfigurasi produk siap pakai, perubahan proses, dan status quo—terhadap biaya, waktu, dan risiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0008 — Needs Assessment | L3 (Analyze / situational_judgment)

- **EN Stem**: An agricultural cooperative plans to replace paper loan ledgers with a cloud-only tablet app across 40 rural branches, but field visits reveal unstable cellular coverage and low digital literacy among clerks. What should the BA assess next?
- **ID Stem**: Koperasi pertanian berencana mengganti buku kas pinjaman kertas dengan aplikasi tablet khusus cloud di 40 cabang pedesaan, namun kunjungan lapangan mengungkap sinyal seluler tidak stabil dan literasi digital staf rendah. Apa yang harus dinilai BA selanjutnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Assess Enterprise Readiness | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Operational and cultural readiness, offline-sync, and training needs. | **ID:** Kesiapan operasional dan budaya, sinkronisasi offline, serta pelatihan.
  - _Rationale EN_: Correct: Assessing readiness surfaces infrastructure and adoption barriers that require transition capabilities.
  - _Rationale ID_: Benar: Penilaian kesiapan mengungkap hambatan infrastruktur dan adopsi yang menuntut kapabilitas transisi.
- [   ] `opt_1`: **EN:** Cancel the modernization permanently because rural branches currently use paper. | **ID:** Batalkan modernisasi secara permanen karena cabang pedesaan saat ini masih memakai kertas.
  - _Rationale EN_: Paper usage signals a need for phased transition and offline support, not automatic cancellation.
  - _Rationale ID_: Pemakaian kertas menandakan perlunya transisi bertahap dan dukungan offline, bukan pembatalan total.
- [   ] `opt_2`: **EN:** Force all 40 branches onto the cloud-only app on Day 1 without offline caching. | **ID:** Paksa seluruh 40 cabang memakai aplikasi cloud penuh pada Hari ke-1 tanpa mode offline.
  - _Rationale EN_: Deploying cloud-only tools in low-connectivity zones guarantees operational outages.
  - _Rationale ID_: Menerapkan aplikasi khusus cloud di wilayah minim sinyal memastikan kegagalan operasional.
- [   ] `opt_3`: **EN:** Skip field branch readiness checks and interview only headquarters IT managers. | **ID:** Lewati pemeriksaan kesiapan cabang lapangan dan wawancarai manajer TI kantor pusat saja.
  - _Rationale EN_: Headquarters IT staff rarely experience rural branch connectivity and usability realities.
  - _Rationale ID_: Staf TI kantor pusat tidak mengalami langsung kendala jaringan dan penggunaan di cabang pedesaan.

- **Explanation (EN)**: Assessing enterprise readiness checks whether people, processes, and infrastructure can adopt the future state, uncovering critical transition requirements such as offline sync and coaching.
- **Explanation (ID)**: Penilaian kesiapan organisasi memeriksa apakah SDM, proses, dan infrastruktur mampu mengadopsi kondisi baru, sehingga memunculkan kebutuhan transisi seperti sinkronisasi offline dan pelatihan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0009 — Needs Assessment | L2 (Apply / conceptual)

- **EN Stem**: During Needs Assessment, an e-commerce director states the project goal is to "make mobile checkout much faster and better for shoppers." How should the BA refine this statement before chartering?
- **ID Stem**: Saat Needs Assessment, direktur e-commerce menyatakan tujuan proyek adalah "membuat checkout ponsel jauh lebih cepat dan baik bagi pembeli." Bagaimana BA harus menyempurnakan pernyataan ini sebelum penyusunan piagam proyek?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Stakeholder & Measurement Domains — Outcome Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Defer defining any success metrics until UAT testing finishes. | **ID:** Tunda penetapan metrik keberhasilan apa pun sampai pengujian UAT selesai.
  - _Rationale EN_: Success metrics must guide requirements and design from the start, not after building.
  - _Rationale ID_: Metrik keberhasilan harus memandu kebutuhan dan desain sejak awal, bukan setelah sistem dibangun.
- [KEY] `opt_1`: **EN:** SMART target: cut checkout time from 90s to 35s within 6 months. | **ID:** Target SMART: pangkas waktu checkout 90s ke 35s dalam 6 bulan.
  - _Rationale EN_: Correct: Specific, measurable targets with baseline and timeframe enable objective solution evaluation.
  - _Rationale ID_: Benar: Target spesifik dan terukur beserta baseline serta batas waktu memungkinkan evaluasi solusi objektif.
- [   ] `opt_2`: **EN:** Keep the wording broad so the team can change success criteria after launch. | **ID:** Pertahankan kalimat umum agar tim bebas mengubah kriteria sukses setelah peluncuran.
  - _Rationale EN_: Vague goals invite scope drift and prevent proving whether the project succeeded.
  - _Rationale ID_: Tujuan yang kabur memicu pelebaran cakupan dan menghalangi pembuktian keberhasilan proyek.
- [   ] `opt_3`: **EN:** Rewrite the goal as a technical task: "Upgrade checkout server RAM to 64 GB." | **ID:** Ubah tujuan menjadi tugas teknis: "Tingkatkan RAM server checkout menjadi 64 GB."
  - _Rationale EN_: Prescribing hardware specs is a technical action, not a business outcome.
  - _Rationale ID_: Menentukan spesifikasi perangkat keras adalah tindakan teknis, bukan hasil bisnis.

- **Explanation (EN)**: Translating broad aspirations into SMART business objectives (Specific, Measurable, Achievable, Relevant, Time-bound) anchors scope decisions and post-launch Solution Evaluation.
- **Explanation (ID)**: Menerjemahkan aspirasi umum menjadi tujuan bisnis SMART (Spesifik, Terukur, Dapat Dicapai, Relevan, Berbatas Waktu) menjadi jangkar keputusan cakupan dan evaluasi pasca-peluncuran.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0010 — Planning | L1 (Understand / situational_judgment)

- **EN Stem**: Assigned to a mobile ride-hailing squad running 2-week Sprints, a BA trained in waterfall banking insists on freezing a 150-page BRD before Sprint 1 begins. How should the BA tailor the Business Analysis Plan?
- **ID Stem**: Ditugaskan pada skuad aplikasi transportasi online yang menjalankan Sprint 2 mingguan, seorang BA berlatar perbankan waterfall bersikeras mengunci BRD 150 halaman sebelum Sprint 1 dimulai. Bagaimana BA harus menyesuaikan Business Analysis Plan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Implementing Agile — Backlog Preparation and Refinement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Eliminate all acceptance criteria and documentation so developers code from memory. | **ID:** Hapus seluruh kriteria penerimaan dan dokumentasi agar pengembang mengkode dari ingatan.
  - _Rationale EN_: Agile reduces heavy ceremony, not shared clarity and testable acceptance criteria.
  - _Rationale ID_: Agile mengurangi birokrasi berlebih, bukan menghilangkan kejelasan dan kriteria penerimaan teruji.
- [   ] `opt_1`: **EN:** Keep the 150-page BRD secret from the Product Owner and update it privately. | **ID:** Simpan BRD 150 halaman secara rahasia dari Product Owner dan perbarui sendiri.
  - _Rationale EN_: Working in isolation from the Product Owner breaks agile alignment.
  - _Rationale ID_: Bekerja terpisah dari Product Owner merusak keselarasan tim agile.
- [KEY] `opt_2`: **EN:** Use lightweight, just-in-time backlog refinement paired with iterative reviews. | **ID:** Gunakan penyempurnaan backlog bertahap just-in-time dipadu tinjauan iteratif.
  - _Rationale EN_: Correct: Adaptive BA planning balances light upfront vision with continuous backlog elaboration.
  - _Rationale ID_: Benar: Perencanaan BA adaptif memadukan visi awal yang ringkas dengan elaborasi backlog berkelanjutan.
- [   ] `opt_3`: **EN:** Halt Sprint 1 for four months until every edge-case screen is signed off in PDF. | **ID:** Hentikan Sprint 1 selama empat bulan sampai seluruh layar kasus tepi disahkan di PDF.
  - _Rationale EN_: Freezing 150 pages up front destroys agile responsiveness to user feedback.
  - _Rationale ID_: Membekukan 150 halaman di awal menghilangkan ketangkasan merespons umpan balik pengguna.

- **Explanation (EN)**: Per the Agile Practice Guide and BABOK, BA planning tailors formality, timing, and documentation depth—using progressive elaboration and backlog refinement in adaptive contexts.
- **Explanation (ID)**: Sesuai Agile Practice Guide dan BABOK, perencanaan BA menyesuaikan tingkat formalitas dan kedalaman dokumen—memakai elaborasi bertahap dan penyempurnaan backlog pada lingkungan adaptif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0011 — Planning | L2 (Apply / conceptual)

- **EN Stem**: Requirements sign-off for a payroll integration stalls for three weeks because HR, Finance, and IT directors all debate who holds final approval authority. How should the BA resolve this ambiguity in the RACI matrix?
- **ID Stem**: Persetujuan kebutuhan integrasi penggajian macet tiga minggu karena direktur SDM, Keuangan, dan TI sama-sama memperdebatkan siapa pemegang wewenang akhir. Bagaimana BA menyelesaikan ketidakjelasan ini di matriks RACI?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Business Analysis Planning and Monitoring — Roles and Responsibilities (RACI) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assign Accountable (A) to all three directors on every row for consensus. | **ID:** Berikan status Accountable (A) kepada ketiga direktur pada tiap baris demi konsensus.
  - _Rationale EN_: Multiple Accountable owners recreate diffused responsibility and approval stalls.
  - _Rationale ID_: Memiliki beberapa Accountable justru mengulang kekaburan tanggung jawab dan kemacetan.
- [   ] `opt_1`: **EN:** Remove HR and Finance from the RACI matrix so IT approves payroll rules alone. | **ID:** Keluarkan SDM dan Keuangan dari matriks RACI agar TI menyetujui aturan gaji sendirian.
  - _Rationale EN_: Excluding key domain owners risks non-compliant payroll calculations.
  - _Rationale ID_: Mengeluarkan pemilik domain bisnis berisiko menghasilkan perhitungan gaji yang keliru.
- [   ] `opt_2`: **EN:** Mark every stakeholder as Informed (I) so no formal sign-off is ever needed. | **ID:** Tandai semua pemangku kepentingan sebagai Informed (I) agar tidak perlu persetujuan resmi.
  - _Rationale EN_: Without an Accountable approver, requirements lack formal governance.
  - _Rationale ID_: Tanpa penanggung jawab persetujuan, kebutuhan tidak memiliki tata kelola yang sah.
- [KEY] `opt_3`: **EN:** Assign one Accountable (A) owner per deliverable and mark others Consulted. | **ID:** Satu pemilik Accountable (A) per hasil dan pihak lainnya ditandai Consulted.
  - _Rationale EN_: Correct: Single-point Accountability (A) eliminates approval deadlocks while keeping peers Consulted (C).
  - _Rationale ID_: Benar: Satu pihak Accountable (A) menghilangkan kebuntuan persetujuan sambil tetap melibatkan pihak lain sebagai Consulted (C).

- **Explanation (EN)**: A core RACI rule is assigning exactly one Accountable (A) role per activity or deliverable to ensure clear decision ownership, while other affected leaders are Consulted (C) or Informed (I).
- **Explanation (ID)**: Aturan utama RACI adalah menetapkan tepat satu peran Accountable (A) untuk tiap aktivitas atau hasil agar kepemilikan keputusan jelas, sementara pemimpin lain berstatus Consulted (C) atau Informed (I).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0012 — Planning | L2 (Apply / situational_judgment)

- **EN Stem**: Mapping stakeholders for a health-analytics platform, you identify a Chief Compliance Officer who holds veto power over HIPAA data sharing yet has little interest in daily UI sprints. Which engagement strategy fits this High-Power, Low-Interest quadrant?
- **ID Stem**: Saat memetakan pemangku kepentingan platform analitik kesehatan, Anda mengidentifikasi Chief Compliance Officer yang memiliki hak veto atas berbagi data namun kurang berminat pada sprint UI harian. Strategi pelibatan mana yang cocok untuk kuadran Kekuasaan Tinggi, Minat Rendah ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Stakeholder Performance Domain — Stakeholder Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Keep Satisfied: send concise compliance summaries and schedule key gate reviews. | **ID:** Keep Satisfied: kirim ringkasan kepatuhan ringkas dan jadwalkan tinjauan gerbang utama.
  - _Rationale EN_: Correct: High-Power/Low-Interest stakeholders need proactive satisfaction at key milestones without daily noise.
  - _Rationale ID_: Benar: Pemangku kepentingan berkuasa tinggi dan minat rendah perlu dijaga kepuasannya pada tonggak kunci tanpa dibebani detail harian.
- [   ] `opt_1`: **EN:** Monitor Only: skip all updates until the final week before production launch. | **ID:** Monitor Only: lewati semua pembaruan hingga minggu terakhir sebelum peluncuran produksi.
  - _Rationale EN_: Ignoring a high-power veto holder until launch week invites catastrophic late rejection.
  - _Rationale ID_: Mengabaikan pemegang hak veto hingga minggu peluncuran mengundang penolakan fatal di akhir.
- [   ] `opt_2`: **EN:** Mandate attendance at every 15-minute daily developer standup. | **ID:** Wajibkan kehadiran di setiap rapat standup harian pengembang selama 15 menit.
  - _Rationale EN_: Forcing low-interest executives into daily standups causes disengagement and friction.
  - _Rationale ID_: Memaksa eksekutif berminat rendah hadir di standup harian memicu kejenuhan dan penolakan.
- [   ] `opt_3`: **EN:** Exclude the officer from the stakeholder register since she is not a software user. | **ID:** Keluarkan pejabat tersebut dari daftar pemangku kepentingan karena bukan pengguna aplikasi.
  - _Rationale EN_: Regulatory approvers are critical stakeholders even if they never log into the app.
  - _Rationale ID_: Pemberi persetujuan regulasi adalah pemangku kepentingan kunci meski tidak memakai aplikasi secara langsung.

- **Explanation (EN)**: On a Power/Interest Grid, High-Power/Low-Interest stakeholders require a "Keep Satisfied" strategy—targeted executive summaries and early compliance checkpoints.
- **Explanation (ID)**: Pada Power/Interest Grid, pemangku kepentingan Kekuasaan Tinggi/Minat Rendah memerlukan strategi "Keep Satisfied" berupa ringkasan eksekutif terarah dan titik periksa kepatuhan dini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0013 — Planning | L3 (Analyze / situational_judgment)

- **EN Stem**: During interviews, warehouse fulfillment supervisors describe a neat 4-step packing process, yet error rates remain high. You suspect workers rely on undocumented workarounds they no longer consciously notice. Which elicitation technique best uncovers this tacit behavior?
- **ID Stem**: Dalam wawancara, penyelia gudang menjelaskan proses pengemasan 4 langkah yang rapi, namun tingkat kesalahan tetap tinggi. Anda menduga pekerja memakai jalan pintas tak terdokumentasi yang tidak lagi mereka sadari. Teknik elisitasi mana yang paling efektif mengungkap perilaku implisit ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Observation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hosting a formal executive steering committee debate in headquarters. | **ID:** Mengadakan debat komite pengarah eksekutif formal di kantor pusat.
  - _Rationale EN_: Executives rarely know the micro-workarounds used by floor packers.
  - _Rationale ID_: Eksekutif jarang mengetahui detail jalan pintas harian yang dilakukan operator gudang.
- [KEY] `opt_1`: **EN:** Observation (job shadowing) on the packing floor during live peak shifts. | **ID:** Observasi (job shadowing) langsung di lantai pengemasan saat jam sibuk berlangsung.
  - _Rationale EN_: Correct: Observation reveals real-world workarounds, bottlenecks, and tacit steps missed in interviews.
  - _Rationale ID_: Benar: Observasi menyingkap jalan pintas nyata, hambatan fisik, dan langkah implisit yang terlewat saat wawancara.
- [   ] `opt_2`: **EN:** A 50-question multiple-choice email survey sent to corporate HR. | **ID:** Survei email pilihan ganda 50 pertanyaan yang dikirimkan ke departemen SDM pusat.
  - _Rationale EN_: Surveys to HR cannot capture physical floor workarounds.
  - _Rationale ID_: Survei ke SDM pusat tidak dapat menangkap kebiasaan kerja fisik di lantai gudang.
- [   ] `opt_3`: **EN:** Reviewing the 5-year-old software user manual without visiting the warehouse. | **ID:** Meninjau buku panduan perangkat lunak berumur 5 tahun tanpa mengunjungi gudang.
  - _Rationale EN_: Outdated manuals document intended theory, not current undocumented floor reality.
  - _Rationale ID_: Panduan lama hanya mencatat teori awal, bukan praktik nyata yang berkembang di lapangan.

- **Explanation (EN)**: Observation (job shadowing) is uniquely suited for discovering tacit knowledge, physical environment constraints, and informal workarounds that stakeholders overlook when describing their jobs.
- **Explanation (ID)**: Observasi (job shadowing) sangat efektif untuk menemukan pengetahuan implisit, batasan lingkungan fisik, dan jalan pintas informal yang sering terlupa dijelaskan saat wawancara.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0014 — Planning | L2 (Apply / situational_judgment)

- **EN Stem**: Separate interviews reveal a deadlock: Sales demands instant B2B order approval, while Credit Risk insists on a 48-hour manual review for every order. Which elicitation approach best resolves this cross-functional conflict?
- **ID Stem**: Wawancara terpisah mengungkap kebuntuan: Tim Penjualan menuntut persetujuan pesanan B2B instan, sementara Risiko Kredit bersikeras tinjauan manual 48 jam untuk setiap pesanan. Pendekatan elisitasi mana yang paling efektif menyelesaikan konflik lintas fungsi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Workshops | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Letting the lead developer unilaterally choose whichever rule is easier to code. | **ID:** Membiarkan pengembang utama memilih sepihak aturan mana yang paling mudah dikodekan.
  - _Rationale EN_: Developers cannot unilaterally decide enterprise credit-risk policy.
  - _Rationale ID_: Pengembang tidak berwenang memutuskan kebijakan risiko kredit perusahaan secara sepihak.
- [   ] `opt_1`: **EN:** Adding both conflicting rules to the BRD so testers decide during UAT. | **ID:** Memasukkan kedua aturan yang bertentangan ke BRD agar penguji memutuskan saat UAT.
  - _Rationale EN_: Leaving contradictory requirements unresolved guarantees rework and UAT failure.
  - _Rationale ID_: Membiarkan kebutuhan saling bertentangan memicu pengerjaan ulang dan kegagalan UAT.
- [KEY] `opt_2`: **EN:** A facilitated cross-team workshop negotiating risk-tiered approval thresholds. | **ID:** Lokakarya terfasilitasi lintas tim untuk ambang persetujuan berbasis risiko.
  - _Rationale EN_: Correct: Facilitated workshops enable real-time negotiation and joint trade-offs such as automated credit tiers.
  - _Rationale ID_: Benar: Lokakarya terfasilitasi memungkinkan negosiasi langsung dan kompromi seperti ambang batas kredit otomatis.
- [   ] `opt_3`: **EN:** Sending three more rounds of separate anonymous surveys to both departments. | **ID:** Mengirimkan tiga putaran survei anonim terpisah lagi kepada kedua departemen.
  - _Rationale EN_: Anonymous surveys reinforce siloed positions without enabling collaborative trade-offs.
  - _Rationale ID_: Survei terpisah hanya memperkuat posisi masing-masing tanpa membuka ruang kompromi.

- **Explanation (EN)**: Facilitated workshops gather diverse stakeholders in a neutral, structured session to surface assumptions, negotiate trade-offs (like instant approval below $5,000), and build consensus quickly.
- **Explanation (ID)**: Lokakarya terfasilitasi mempertemukan pemangku kepentingan dalam sesi terstruktur untuk menggali asumsi, menegosiasikan kompromi (misalnya persetujuan instan di bawah batas tertentu), dan mencapai konsensus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0015 — Planning | L1 (Understand / conceptual)

- **EN Stem**: Three BAs collaborating on a national pension platform keep emailing edited Word files named "Final_v3_revised" and overwriting each other’s changes. Which BA Planning element prevents this loss of traceability?
- **ID Stem**: Tiga BA yang berkolaborasi pada platform pensiun nasional saling mengirim file Word bernama "Final_v3_revisi" lewat email dan menimpa perubahan satu sama lain. Elemen BA Planning mana yang mencegah hilangnya ketertelusuran ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Business Analysis Planning and Monitoring — Plan BA Information Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A daily standup rule asking BAs to read changes aloud over video calls. | **ID:** Aturan standup harian yang meminta BA membacakan perubahan secara lisan di panggilan video.
  - _Rationale EN_: Verbal readouts do not provide auditable version history or concurrent editing control.
  - _Rationale ID_: Pembacaan lisan tidak menyediakan riwayat versi yang dapat diaudit maupun kendali penyuntingan.
- [   ] `opt_1`: **EN:** Deleting older drafts every Friday so only one unnumbered file exists. | **ID:** Menghapus draf lama setiap Jumat agar hanya tersisa satu file tanpa nomor versi.
  - _Rationale EN_: Deleting drafts destroys auditability and rollback capability.
  - _Rationale ID_: Menghapus draf lama menghilangkan jejak audit dan kemampuan pemulihan versi.
- [   ] `opt_2`: **EN:** Converting all requirements into unsearchable screenshot images. | **ID:** Mengubah seluruh kebutuhan menjadi gambar tangkapan layar yang tidak dapat dicari.
  - _Rationale EN_: Images prevent indexing, diffing, and traceability linking.
  - _Rationale ID_: Gambar menyulitkan pencarian, perbandingan perubahan, dan penautan ketertelusuran.
- [KEY] `opt_3`: **EN:** Information Management Plan with central repo, IDs, and versioning. | **ID:** Rencana Manajemen Informasi: repositori pusat, ID unik, dan versi.
  - _Rationale EN_: Correct: Central repository governance, unique requirement IDs, and versioning establish a single source of truth.
  - _Rationale ID_: Benar: Tata kelola repositori terpusat, ID unik, dan pengendalian versi menciptakan satu sumber kebenaran.

- **Explanation (EN)**: Plan Business Analysis Information Management defines how requirements are organized, uniquely identified, stored in a central repository, and version-controlled.
- **Explanation (ID)**: Perencanaan Manajemen Informasi BA menetapkan cara kebutuhan diorganisasikan, diberi ID unik, disimpan dalam repositori terpusat, dan dikendalikan versinya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0016 — Planning | L4 (Evaluate / analytical)

- **EN Stem**: A PMO currently evaluates Business Analysts by counting total specification pages written per month, resulting in bloated documents and high UAT defect rates from ambiguous rules. Which BA performance metric better reflects analysis quality?
- **ID Stem**: Sebuah PMO saat ini menilai Analis Bisnis berdasarkan jumlah halaman spesifikasi per bulan, yang memicu dokumen membengkak dan tingginya cacat UAT akibat aturan ambigu. Metrik kinerja BA mana yang lebih mencerminkan kualitas analisis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Business Analysis Planning and Monitoring — Identify BA Performance Improvements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Requirements defect density and rework tied to ambiguous specs. | **ID:** Kepadatan cacat dan rework yang bersumber dari spesifikasi ambigu.
  - _Rationale EN_: Correct: Tracking defects and rework caused by unclear requirements directly measures analysis effectiveness.
  - _Rationale ID_: Benar: Melacak cacat dan pengerjaan ulang akibat kebutuhan tidak jelas mengukur efektivitas analisis secara langsung.
- [   ] `opt_1`: **EN:** Total word count per user story regardless of acceptance criteria clarity. | **ID:** Total jumlah kata per user story tanpa mempedulikan kejelasan kriteria penerimaan.
  - _Rationale EN_: Word count rewards verbosity just like page count.
  - _Rationale ID_: Jumlah kata tetap mendorong pemborosan kalimat sama seperti penghitungan halaman.
- [   ] `opt_2`: **EN:** Number of stakeholder emails sent per week by the Business Analyst. | **ID:** Jumlah email pemangku kepentingan yang dikirim BA setiap minggu.
  - _Rationale EN_: Email volume measures activity noise rather than requirement accuracy.
  - _Rationale ID_: Volume email hanya mengukur keramaian aktivitas, bukan ketepatan kebutuhan.
- [   ] `opt_3`: **EN:** Percentage of meetings canceled ahead of schedule each quarter. | **ID:** Persentase rapat yang dibatalkan lebih awal setiap kuartal.
  - _Rationale EN_: Canceling meetings does not indicate whether requirements are complete or testable.
  - _Rationale ID_: Membatalkan rapat tidak menunjukkan apakah kebutuhan sudah lengkap dan dapat diuji.

- **Explanation (EN)**: Effective BA governance measures quality outcomes—such as requirements-induced defect rates, rework hours, and approval cycle time—rather than raw document length.
- **Explanation (ID)**: Tata kelola BA yang efektif mengukur hasil mutu—seperti tingkat cacat akibat kebutuhan, jam pengerjaan ulang, dan waktu persetujuan—bukan panjang dokumen mentah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0017 — Planning | L2 (Apply / situational_judgment)

- **EN Stem**: Every Friday, whichever department VP speaks loudest in the steering meeting gets their feature pushed to the top of the engineering queue, causing constant context switching. What should the BA establish in the BA Plan?
- **ID Stem**: Setiap Jumat, VP departemen yang paling vokal dalam rapat pengarah selalu berhasil mendorong fiturnya ke urutan teratas antrean rekayasa sehingga memicu pergantian konteks terus-menerus. Apa yang harus ditetapkan BA dalam BA Plan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Life Cycle Management — Prioritize Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rotating the top priority slot alphabetically by department name each week. | **ID:** Memutar posisi prioritas teratas berdasarkan urutan abjad nama departemen tiap minggu.
  - _Rationale EN_: Alphabetical rotation is arbitrary and ignores ROI and risk.
  - _Rationale ID_: Rotasi abjad bersifat acak dan mengabaikan ROI maupun tingkat risiko.
- [KEY] `opt_1`: **EN:** Agreed prioritization criteria balancing business value, urgency, risk, and effort. | **ID:** Kriteria prioritisasi bersama yang menimbang nilai bisnis, urgensi, risiko, dan upaya.
  - _Rationale EN_: Correct: Explicit, agreed criteria replace subjective lobbying with transparent, repeatable ranking.
  - _Rationale ID_: Benar: Kriteria eksplisit yang disepakati menggantikan lobi subjektif dengan pemeringkatan yang transparan.
- [   ] `opt_2`: **EN:** A first-in, first-out queue that forbids reprioritizing even urgent regulatory fixes. | **ID:** Antrean first-in, first-out yang melarang perubahan urutan meski ada aturan mendesak.
  - _Rationale EN_: Rigid FIFO ignores changing business value and compliance deadlines.
  - _Rationale ID_: FIFO kaku mengabaikan perubahan nilai bisnis dan tenggat kepatuhan regulasi.
- [   ] `opt_3`: **EN:** Secretly letting developers pick whichever feature sounds technically interesting. | **ID:** Membiarkan pengembang diam-diam memilih fitur yang terdengar paling menarik secara teknis.
  - _Rationale EN_: Developer preference does not align with enterprise value or customer outcomes.
  - _Rationale ID_: Preferensi teknis pengembang tidak selalu selaras dengan nilai bisnis dan pelanggan.

- **Explanation (EN)**: Planning prioritization criteria upfront (e.g., value, cost of delay, regulatory penalty, implementation risk, and effort) aligns stakeholders before competing requests arise.
- **Explanation (ID)**: Menetapkan kriteria prioritisasi sejak awal (seperti nilai, biaya keterlambatan, sanksi regulasi, risiko, dan upaya) menyelaraskan pemangku kepentingan sebelum muncul persaingan fitur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0018 — Planning | L2 (Apply / quantitative)

- **EN Stem**: Using Weighted Shortest Job First (WSJF = Cost of Delay / Job Size), score three backlog features: Feature X (CoD = 20, Size = 5), Feature Y (CoD = 18, Size = 2), and Feature Z (CoD = 20, Size = 10). Which feature should be delivered first?
- **ID Stem**: Menggunakan Weighted Shortest Job First (WSJF = Cost of Delay / Job Size), nilai tiga fitur backlog: Fitur X (CoD = 20, Ukuran = 5), Fitur Y (CoD = 18, Ukuran = 2), dan Fitur Z (CoD = 20, Ukuran = 10). Fitur mana yang harus dikerjakan pertama?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Delivering in an Agile Environment — Value-Based Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Feature X, with a WSJF score of 4.0 and medium job size. | **ID:** Fitur X, dengan skor WSJF 4,0 dan ukuran pekerjaan menengah.
  - _Rationale EN_: Feature X scores 4.0 (20 / 5), which is less than half of Feature Y’s 9.0.
  - _Rationale ID_: Fitur X bernilai 4,0 (20 / 5), kurang dari separuh skor Fitur Y sebesar 9,0.
- [   ] `opt_1`: **EN:** Feature Z first, because multiplying CoD × Size gives 200. | **ID:** Fitur Z dahulu, karena mengalikan CoD × Ukuran menghasilkan 200.
  - _Rationale EN_: WSJF divides CoD by Job Size; multiplying favors large, slow items.
  - _Rationale ID_: WSJF membagi CoD dengan Job Size; mengalikan justru memprioritaskan item besar yang lambat.
- [KEY] `opt_2`: **EN:** Feature Y, with the highest WSJF score of 9.0. | **ID:** Fitur Y, dengan skor WSJF tertinggi sebesar 9,0.
  - _Rationale EN_: Correct: 18 / 2 = 9.0, outranking Feature X (4.0) and Feature Z (2.0).
  - _Rationale ID_: Benar: 18 / 2 = 9,0, mengungguli Fitur X (4,0) dan Fitur Z (2,0).
- [   ] `opt_3`: **EN:** Feature Z, because its Cost of Delay of 20 is tied for highest. | **ID:** Fitur Z, karena Cost of Delay sebesar 20 termasuk yang tertinggi.
  - _Rationale EN_: Ignoring Job Size (10) yields WSJF = 2.0, tying up capacity 5× longer than Feature Y.
  - _Rationale ID_: Mengabaikan Job Size (10) menghasilkan WSJF = 2,0 dan menyita kapasitas 5× lebih lama dari Fitur Y.

- **Explanation (EN)**: WSJF maximizes economic flow by dividing Cost of Delay by Job Size: Feature Y = 18/2 = 9.0, Feature X = 20/5 = 4.0, Feature Z = 20/10 = 2.0.
- **Explanation (ID)**: WSJF memaksimalkan aliran nilai ekonomi dengan membagi Cost of Delay dengan Job Size: Fitur Y = 18/2 = 9,0, Fitur X = 20/5 = 4,0, dan Fitur Z = 20/10 = 2,0.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0019 — Planning | L1 (Understand / situational_judgment)

- **EN Stem**: Before interviewing busy emergency-room physicians for a triage system upgrade, a BA receives the hospital’s clinical SOPs, regulatory forms, and incident logs. Why should the BA analyze these documents before holding interviews?
- **ID Stem**: Sebelum mewawancarai dokter UGD yang sibuk untuk pembaruan sistem triase, seorang BA menerima SOP klinis rumah sakit, formulir regulasi, dan log insiden. Mengapa BA harus menganalisis dokumen tersebut sebelum wawancara?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Document Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** To replace stakeholder interviews completely so physicians never need to be consulted. | **ID:** Untuk menggantikan wawancara sepenuhnya sehingga dokter tidak perlu diajak bicara.
  - _Rationale EN_: Documents rarely capture informal workarounds or future needs; interviews remain essential.
  - _Rationale ID_: Dokumen jarang mencatat jalan pintas informal atau kebutuhan masa depan; wawancara tetap penting.
- [   ] `opt_1`: **EN:** To copy 20-year-old paper form layouts verbatim into the new mobile app. | **ID:** Untuk menyalin tata letak formulir kertas berumur 20 tahun persis ke aplikasi seluler baru.
  - _Rationale EN_: Automation should streamline workflows rather than blindly replicating legacy paper forms.
  - _Rationale ID_: Otomasi harus menyederhanakan alur kerja, bukan meniru mentah-mentah formulir kertas lama.
- [   ] `opt_2`: **EN:** To prove that existing SOPs are 100% accurate without needing clinical validation. | **ID:** Untuk membuktikan SOP yang ada 100% akurat tanpa perlu validasi klinis.
  - _Rationale EN_: SOPs are frequently outdated; interviews confirm whether actual practice matches policy.
  - _Rationale ID_: SOP sering kali usang; wawancara justru memvalidasi kesesuaian praktik nyata dengan kebijakan.
- [KEY] `opt_3`: **EN:** Grasp baseline rules and focus scarce physician time on gaps and exceptions. | **ID:** Pahami aturan dasar agar waktu dokter terfokus pada celah dan pengecualian.
  - _Rationale EN_: Correct: Document analysis prepares the BA to verify current practices and probe exceptions efficiently.
  - _Rationale ID_: Benar: Analisis dokumen membekali BA untuk memverifikasi praktik dasar dan menggali pengecualian secara efisien.

- **Explanation (EN)**: Document Analysis reviews existing policies, forms, and system artifacts prior to live elicitation so interviews focus on clarifying ambiguities, exceptions, and future improvements.
- **Explanation (ID)**: Analisis Dokumen meninjau kebijakan, formulir, dan artefak sistem yang ada sebelum elisitasi tatap muka agar wawancara terfokus pada klarifikasi ambiguitas, pengecualian, dan perbaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0020 — Planning | L3 (Analyze / situational_judgment)

- **EN Stem**: A project manager allocates just 5 days for requirements work on a 6-country tax-reporting integration, citing a past single-team UI project that took 5 days. Which complexity drivers should the BA highlight to justify a realistic BA estimate?
- **ID Stem**: Seorang manajer proyek hanya mengalokasikan 5 hari untuk pekerjaan kebutuhan pada integrasi pelaporan pajak 6 negara, dengan acuan proyek UI satu tim terdahulu yang memakan waktu 5 hari. Faktor kompleksitas mana yang harus disoroti BA untuk menyusun estimasi realistis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Business Analysis Planning and Monitoring — Plan BA Approach | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Cross-border tax rules, regional leads, and external API systems. | **ID:** Pajak lintas negara, tim regional, serta sistem API eksternal.
  - _Rationale EN_: Correct: Regulatory rigor, stakeholder count, and system integration complexity heavily drive BA effort.
  - _Rationale ID_: Benar: Ketatnya regulasi, jumlah pemangku kepentingan, dan kompleksitas integrasi sistem sangat memengaruhi upaya BA.
- [   ] `opt_1`: **EN:** Only the font size and color palette chosen for the final PDF tax export. | **ID:** Hanya ukuran huruf dan palet warna yang dipilih untuk ekspor PDF pajak akhir.
  - _Rationale EN_: Visual styling is trivial compared to 6-country fiscal rules and interface mapping.
  - _Rationale ID_: Gaya visual sangat kecil dampaknya dibanding aturan fiskal 6 negara dan pemetaan antarmuka.
- [   ] `opt_2`: **EN:** The programming language version used by the backend microservice team. | **ID:** Versi bahasa pemrograman yang digunakan oleh tim microservice backend.
  - _Rationale EN_: Programming language choice affects build velocity more than regulatory requirements analysis.
  - _Rationale ID_: Pilihan bahasa pemrograman lebih memengaruhi eksekusi kode daripada analisis kebutuhan regulasi.
- [   ] `opt_3`: **EN:** The number of developers assigned to write unit tests after sign-off. | **ID:** Jumlah pengembang yang ditugaskan menulis uji unit setelah persetujuan kebutuhan.
  - _Rationale EN_: Developer headcount for unit tests does not shrink cross-country elicitation effort.
  - _Rationale ID_: Jumlah pengembang uji unit tidak mengurangi upaya elisitasi lintas negara.

- **Explanation (EN)**: Realistic BA effort estimation accounts for domain complexity, number and dispersion of stakeholders, regulatory compliance rigor, and system integration boundaries.
- **Explanation (ID)**: Estimasi upaya BA yang realistis memperhitungkan kompleksitas domain, jumlah dan sebaran pemangku kepentingan, ketatnya kepatuhan regulasi, serta batas integrasi sistem.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0021 — Analysis | L1 (Understand / conceptual)

- **EN Stem**: During a core-banking cutover, the BA specifies cleansing 1.2 million legacy customer records and running two weeks of branch teller coaching—activities needed only during the switchover window. How are these classified?
- **ID Stem**: Saat pemindahan inti perbankan, BA menetapkan pembersihan 1,2 juta data nasabah lama dan pelatihan teller cabang selama dua minggu—aktivitas yang hanya dibutuhkan selama masa transisi. Bagaimana kebutuhan ini diklasifikasikan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Introduction — Requirements Classification Schema | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assumptions, listing unverified vendor server delivery dates. | **ID:** Asumsi yang mencatat tanggal pengiriman server vendor yang belum terverifikasi.
  - _Rationale EN_: Data migration and training are explicit deliverable requirements, not unverified assumptions.
  - _Rationale ID_: Migrasi data dan pelatihan adalah kebutuhan nyata yang harus dikerjakan, bukan sekadar asumsi.
- [KEY] `opt_1`: **EN:** Transition requirements supporting shift to the future state. | **ID:** Kebutuhan transisi perpindahan ke kondisi bisnis masa depan.
  - _Rationale EN_: Correct: Transition requirements are temporary capabilities retired once cutover completes.
  - _Rationale ID_: Benar: Kebutuhan transisi adalah kapabilitas sementara yang tidak lagi diperlukan setelah pemindahan selesai.
- [   ] `opt_2`: **EN:** Non-functional requirements, governing permanent system uptime and encryption. | **ID:** Kebutuhan non-fungsional yang mengatur waktu aktif dan enkripsi sistem permanen.
  - _Rationale EN_: Non-functional requirements govern ongoing quality attributes, not temporary cutover activities.
  - _Rationale ID_: Kebutuhan non-fungsional mengatur atribut mutu berkelanjutan, bukan aktivitas sementara saat transisi.
- [   ] `opt_3`: **EN:** Business requirements, stating executive ROI targets for the three-year plan. | **ID:** Kebutuhan bisnis yang menyatakan target ROI eksekutif untuk rencana tiga tahun.
  - _Rationale EN_: Business requirements express high-level organizational goals rather than data-cleansing tasks.
  - _Rationale ID_: Kebutuhan bisnis menyatakan sasaran strategis organisasi, bukan tugas pembersihan data.

- **Explanation (EN)**: Per BABOK, Transition Requirements describe temporary capabilities—such as data conversion, parallel operations, and user training—required to transition successfully from the current to the future state.
- **Explanation (ID)**: Menurut BABOK, Transition Requirements menjelaskan kapabilitas sementara—seperti konversi data, operasi paralel, dan pelatihan pengguna—yang dibutuhkan untuk berpindah ke kondisi masa depan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0022 — Analysis | L2 (Apply / situational_judgment)

- **EN Stem**: A draft specification for an airline check-in kiosk states: "The kiosk must respond quickly and stay reliable during peak travel." QA rejects the requirement as untestable. How should the BA rewrite this Non-Functional Requirement?
- **ID Stem**: Draf spesifikasi kios check-in maskapai menyatakan: "Kios harus merespons cepat dan tetap andal saat musim ramai." QA menolak kebutuhan tersebut karena tidak dapat diuji. Bagaimana BA harus menulis ulang Kebutuhan Non-Fungsional ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Analysis and Design Definition — Specify and Model Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Developers should optimize kiosk database queries whenever they have spare time. | **ID:** Pengembang sebaiknya mengoptimalkan kueri basis data kios saat memiliki waktu luang.
  - _Rationale EN_: Open-ended developer advice is neither a binding requirement nor measurable.
  - _Rationale ID_: Saran terbuka bagi pengembang bukan merupakan kebutuhan yang mengikat atau terukur.
- [   ] `opt_1`: **EN:** The kiosk shall display a friendly spinner icon whenever servers are slow. | **ID:** Kios wajib menampilkan ikon pemuat yang ramah setiap kali server melambat.
  - _Rationale EN_: A loading spinner masks slowness instead of establishing a performance SLA.
  - _Rationale ID_: Ikon pemuat hanya menutupi kelambatan, bukan menetapkan standar kinerja SLA.
- [KEY] `opt_2`: **EN:** 95% of scans under 800 ms across 1,500 concurrent kiosks; 99.9% uptime. | **ID:** 95% pemindaian <800 ms pada 1.500 kios serentak; uptime 99,9%.
  - _Rationale EN_: Correct: Specifying percentile latency, load concurrency, and availability makes the NFR objective and testable.
  - _Rationale ID_: Benar: Menetapkan persentil latensi, beban serentak, dan tingkat ketersediaan membuat NFR objektif dan teruji.
- [   ] `opt_3`: **EN:** The kiosk must feel noticeably faster than last year’s airport terminals. | **ID:** Kios harus terasa jauh lebih cepat dibandingkan terminal bandara tahun lalu.
  - _Rationale EN_: "Noticeably faster" remains subjective and cannot be verified in automated load tests.
  - _Rationale ID_: "Terasa jauh lebih cepat" tetap subjektif dan tidak bisa diverifikasi dalam uji beban.

- **Explanation (EN)**: Non-Functional Requirements must be quantified with clear metrics, load conditions, and acceptance thresholds so architects can design for them and QA can verify pass/fail.
- **Explanation (ID)**: Kebutuhan Non-Fungsional harus dikuantifikasi dengan metrik jelas, kondisi beban, dan ambang penerimaan agar arsitek dapat merancang dan QA dapat menguji lulus/gagalnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0023 — Analysis | L1 (Understand / conceptual)

- **EN Stem**: A telehealth squad splits the "Video Consultation" feature into three stories: "Create database tables," "Build WebRTC backend," and "Design React screen." None delivers testable user value alone. How should the BA decompose this feature?
- **ID Stem**: Skuad telemedisin memecah fitur "Konsultasi Video" menjadi tiga cerita: "Buat tabel basis data," "Bangun backend WebRTC," dan "Desain layar React." Tidak satu pun memberi nilai pengguna teruji secara mandiri. Bagaimana BA harus memecah fitur ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Delivering in an Agile Environment — Backlog Decomposition | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep horizontal technical layers and wait three Sprints before running any user demo. | **ID:** Pertahankan lapisan teknis horizontal dan tunggu tiga Sprint sebelum demo pengguna.
  - _Rationale EN_: Horizontal slicing delays feedback and risks late integration failures.
  - _Rationale ID_: Irisan horizontal menunda umpan balik pengguna dan memperbesar risiko kegagalan integrasi.
- [   ] `opt_1`: **EN:** Combine the entire Video Consultation feature into one 80-point mega-story. | **ID:** Gabungkan seluruh fitur Konsultasi Video menjadi satu mega-cerita 80 poin.
  - _Rationale EN_: Oversized stories violate INVEST (Small) and cannot finish within a single Sprint.
  - _Rationale ID_: Cerita raksasa melanggar prinsip INVEST (Small) dan gagal selesai dalam satu Sprint.
- [   ] `opt_2`: **EN:** Convert the feature into a technical Gantt chart with no user-facing acceptance criteria. | **ID:** Ubah fitur menjadi diagram Gantt teknis tanpa kriteria penerimaan pengguna.
  - _Rationale EN_: Removing user-centric acceptance criteria loses sight of clinical workflow outcomes.
  - _Rationale ID_: Menghilangkan kriteria penerimaan pengguna membuat tim kehilangan fokus pada hasil klinis.
- [KEY] `opt_3`: **EN:** Slice vertically into thin end-to-end user stories, starting with 1-on-1 video call. | **ID:** Iris secara vertikal menjadi cerita ujung-ke-ujung tipis, dimulai dari panggilan video 1-lawan-1.
  - _Rationale EN_: Correct: Vertical slicing delivers demonstrable, testable functionality across UI, API, and data in every story.
  - _Rationale ID_: Benar: Irisan vertikal menghasilkan fungsi yang dapat didemokan dan diuji dari UI hingga basis data di tiap cerita.

- **Explanation (EN)**: Vertical slicing breaks epics and features into small, end-to-end user stories that traverse UI, logic, and persistence—delivering working, testable value each iteration.
- **Explanation (ID)**: Pemotongan vertikal memecah epik dan fitur menjadi user story kecil ujung-ke-ujung yang melintasi UI, logika, dan data—menghasilkan nilai kerja teruji di setiap iterasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0024 — Analysis | L2 (Apply / situational_judgment)

- **EN Stem**: A checkout story reads: "As a shopper, I want to apply a promo code so I get a discount." Developers ask what happens if a code is expired or below minimum spend. Which format best clarifies these boundary rules?
- **ID Stem**: Sebuah cerita checkout berbunyi: "Sebagai pembeli, saya ingin memakai kode promo agar mendapat diskon." Pengembang menanyakan apa yang terjadi jika kode kedaluwarsa atau belanja kurang dari batas minimum. Format mana yang paling jelas merinci aturan batas ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Acceptance and Evaluation Criteria | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Given-When-Then acceptance criteria for valid, expired, and under-minimum cases. | **ID:** Kriteria penerimaan Given-When-Then untuk kasus valid, kedaluwarsa, dan minimum.
  - _Rationale EN_: Correct: Given-When-Then scenarios specify exact preconditions, actions, and system responses for all boundaries.
  - _Rationale ID_: Benar: Skenario Given-When-Then menetapkan prakondisi, aksi, dan respons sistem secara tegas untuk tiap batas.
- [   ] `opt_1`: **EN:** A one-line note telling developers to "handle invalid promo codes gracefully." | **ID:** Catatan satu baris yang meminta pengembang "menangani kode promo tidak valid dengan baik."
  - _Rationale EN_: "Handle gracefully" is vague and leaves error messages and discount math undefined.
  - _Rationale ID_: "Menangani dengan baik" bersifat kabur dan tidak mendefinisikan pesan galat maupun hitungannya.
- [   ] `opt_2`: **EN:** A 10-page narrative essay describing the company’s annual marketing strategy. | **ID:** Esai naratif 10 halaman yang menjelaskan strategi pemasaran tahunan perusahaan.
  - _Rationale EN_: Marketing essays obscure concrete rule boundaries needed for coding and QA.
  - _Rationale ID_: Esai pemasaran menyulitkan pengembang dan QA menemukan aturan batas yang konkret.
- [   ] `opt_3`: **EN:** Leaving edge-case rules blank until customer support receives complaints post-launch. | **ID:** Membiarkan aturan kasus tepi kosong sampai layanan pelanggan menerima keluhan pasca-rilis.
  - _Rationale EN_: Deferring basic validation rules to production creates revenue leakage and bugs.
  - _Rationale ID_: Menunda aturan validasi dasar hingga produksi memicu kebocoran pendapatan dan cacat sistem.

- **Explanation (EN)**: Given-When-Then (Behavior-Driven) acceptance criteria define preconditions, user triggers, and exact expected outcomes for happy paths and edge cases alike.
- **Explanation (ID)**: Kriteria penerimaan Given-When-Then mendefinisikan prakondisi, pemicu pengguna, dan hasil yang diharapkan secara presisi baik untuk skenario normal maupun kasus tepi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0025 — Analysis | L1 (Understand / conceptual)

- **EN Stem**: Before detailing individual API payloads for a new municipal utility billing system, stakeholders disagree on which external agencies and payment networks exchange data with it. Which model clarifies these system boundaries at a glance?
- **ID Stem**: Sebelum merinci payload API sistem tagihan utilitas kota yang baru, pemangku kepentingan berselisih tentang instansi eksternal dan jaringan pembayaran mana saja yang bertukar data dengannya. Model mana yang memperjelas batas sistem ini secara sekilas?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Scope Modelling (Context Diagram) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A Sprint Velocity Chart showing story points completed over past iterations. | **ID:** Sprint Velocity Chart yang menampilkan story point tuntas pada iterasi sebelumnya.
  - _Rationale EN_: Velocity charts measure delivery pace, not system scope boundaries.
  - _Rationale ID_: Grafik velocity mengukur kecepatan tim, bukan batas cakupan sistem.
- [KEY] `opt_1`: **EN:** A Context Diagram linking the system with external actors and data flows. | **ID:** Context Diagram yang menautkan sistem ke aktor eksternal dan aliran data.
  - _Rationale EN_: Correct: Context Diagrams define what is inside vs outside scope and map all external interfaces.
  - _Rationale ID_: Benar: Context Diagram menetapkan batas dalam vs luar cakupan serta memetakan seluruh antarmuka eksternal.
- [   ] `opt_2`: **EN:** An Entity-Relationship Diagram detailing internal database foreign-key columns. | **ID:** Entity-Relationship Diagram yang merinci kolom foreign-key basis data internal.
  - _Rationale EN_: ERDs model internal data structure rather than external system scope boundaries.
  - _Rationale ID_: ERD memodelkan struktur data internal, bukan batas cakupan sistem dengan pihak eksternal.
- [   ] `opt_3`: **EN:** A State Table listing every possible internal invoice status transition. | **ID:** State Table yang mencatat setiap kemungkinan transisi status faktur internal.
  - _Rationale EN_: State Tables track object states rather than external actor interfaces.
  - _Rationale ID_: State Table melacak perubahan status objek, bukan antarmuka aktor eksternal.

- **Explanation (EN)**: A Context Diagram (Level-0 Data Flow Diagram) represents the entire solution as a single circle/box and explicitly maps every external entity and data flow crossing the scope boundary.
- **Explanation (ID)**: Context Diagram merepresentasikan seluruh solusi sebagai satu simpul tunggal di tengah dan memetakan setiap entitas eksternal serta aliran data yang melintasi batas cakupan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0026 — Analysis | L2 (Apply / conceptual)

- **EN Stem**: An insurance claims workflow involves parallel medical-coding and fraud-screening steps across three departments before a conditional payout approval. Which diagramming standard best visualizes both role handoffs and parallel decision branches?
- **ID Stem**: Alur klaim asuransi melibatkan pemeriksaan kode medis dan penyaringan penipuan secara paralel di tiga departemen sebelum persetujuan pembayaran bersyarat. Standar diagram mana yang paling tepat memvisualisasikan serah terima peran dan cabang keputusan paralel?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Process Modelling (BPMN) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A Class Diagram illustrating inheritance hierarchies among Java claim objects. | **ID:** Class Diagram yang menggambarkan hierarki pewarisan objek klaim Java.
  - _Rationale EN_: Class diagrams model static object structure rather than cross-departmental workflow handoffs.
  - _Rationale ID_: Class diagram memodelkan struktur objek statis, bukan alur serah terima lintas departemen.
- [   ] `opt_1`: **EN:** A RACI Matrix listing who is Informed at project closeout. | **ID:** Matriks RACI yang mencatat siapa yang berstatus Informed saat penutupan proyek.
  - _Rationale EN_: RACI tables define governance roles, not operational process execution sequences.
  - _Rationale ID_: Tabel RACI menetapkan peran tata kelola, bukan urutan eksekusi proses operasional.
- [KEY] `opt_2`: **EN:** BPMN diagram with swimlanes and parallel/exclusive gateways. | **ID:** Diagram BPMN dengan swimlane dan gateway.
  - _Rationale EN_: Correct: BPMN swimlanes clarify department ownership while gateways explicitly model parallel and conditional routing.
  - _Rationale ID_: Benar: Swimlane BPMN memperjelas kepemilikan departemen sementara gateway memodelkan percabangan paralel dan bersyarat.
- [   ] `opt_3`: **EN:** A Use Case Diagram showing only stick-figure actors linked to oval goals. | **ID:** Use Case Diagram yang hanya menampilkan aktor figur batang dan oval tujuan.
  - _Rationale EN_: Use Case Diagrams show system-actor interactions but lack sequential flow, swimlanes, or parallel gateways.
  - _Rationale ID_: Use Case Diagram menunjukkan interaksi aktor-sistem tanpa urutan aliran, swimlane, maupun gateway paralel.

- **Explanation (EN)**: Business Process Model and Notation (BPMN) excels at illustrating end-to-end operational workflows across organizational lanes, including parallel (AND) and exclusive (XOR) decision gateways.
- **Explanation (ID)**: Business Process Model and Notation (BPMN) unggul dalam memvisualisasikan alur kerja operasional lintas peran melalui swimlane, termasuk percabangan paralel (AND) dan eksklusif (XOR).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0027 — Analysis | L2 (Apply / analytical)

- **EN Stem**: A wholesale portal’s discount policy depends on three binary conditions: VIP Tier (Y/N), Prepaid Invoice (Y/N), and Bulk Order >100 units (Y/N). Prose paragraphs keep leaving edge combinations undefined. Which modeling technique guarantees all 8 combinations are covered?
- **ID Stem**: Kebijakan diskon portal grosir bergantung pada tiga kondisi biner: Tingkat VIP (Y/T), Faktur Prabayar (Y/T), dan Pesanan Massal >100 unit (Y/T). Paragraf narasi terus menyisakan kombinasi tepi yang tidak terdefinisi. Teknik pemodelan mana yang menjamin seluruh 8 kombinasi tercakup?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Decision Modelling (Decision Tables) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A User Story Map organizing features across quarterly release horizons. | **ID:** User Story Map yang menyusun fitur di sepanjang horizon rilis kuartalan.
  - _Rationale EN_: Story mapping organizes release scope, not exhaustive combinatorial rule logic.
  - _Rationale ID_: Story mapping menyusun cakupan rilis, bukan menguji kelengkapan kombinasi aturan bisnis.
- [   ] `opt_1`: **EN:** A Context Diagram connecting the wholesale portal to external shipping carriers. | **ID:** Context Diagram yang menghubungkan portal grosir dengan jasa pengiriman eksternal.
  - _Rationale EN_: Context Diagrams show external interfaces rather than internal pricing rule combinations.
  - _Rationale ID_: Context Diagram menampilkan antarmuka eksternal, bukan kombinasi aturan diskon internal.
- [   ] `opt_2`: **EN:** A Fishbone Diagram brainstorming why wholesale sales dipped last winter. | **ID:** Diagram Fishbone untuk curah pendapat penyebab penurunan penjualan grosir.
  - _Rationale EN_: Fishbone diagrams analyze root causes, not deterministic discount rule matrices.
  - _Rationale ID_: Diagram Fishbone menganalisis akar masalah, bukan matriks aturan perhitungan diskon.
- [KEY] `opt_3`: **EN:** A Decision Table listing all 8 rule combinations and discount actions. | **ID:** Decision Table yang merinci 8 kombinasi kondisi dan aksi diskon.
  - _Rationale EN_: Correct: Decision Tables systematically cover 2^n condition combinations, exposing gaps and contradictions.
  - _Rationale ID_: Benar: Decision Table mencakup 2^n kombinasi kondisi secara sistematis untuk mengungkap celah dan kontradiksi.

- **Explanation (EN)**: Decision Tables present complex multi-condition business rules in a compact matrix, allowing BAs and developers to verify that all 2^n combinations are explicitly handled without conflict.
- **Explanation (ID)**: Decision Table menyajikan aturan bisnis multi-kondisi secara ringkas dalam matriks sehingga BA dan pengembang dapat memastikan seluruh 2^n kombinasi tertangani tanpa kontradiksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0028 — Analysis | L2 (Apply / conceptual)

- **EN Stem**: In an e-commerce order system, a bug allowed "Cancelled" orders to be marked "Shipped" when warehouse scanners fired late. Which BA model explicitly defines allowed status transitions, trigger events, and guard conditions?
- **ID Stem**: Dalam sistem pesanan e-commerce, sebuah bug memungkinkan pesanan berstatus "Dibatalkan" berubah menjadi "Dikirim" saat pemindai gudang terlambat memindai. Model BA mana yang secara eksplisit mendefinisikan transisi status yang diizinkan, pemicu, dan syarat penjaganya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — State Modelling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** State Machine Diagram detailing valid state transitions and guards. | **ID:** State Machine Diagram merinci transisi status valid dan penjaga.
  - _Rationale EN_: Correct: State models explicitly specify permitted transitions and block illegal paths like Cancelled → Shipped.
  - _Rationale ID_: Benar: Model status menetapkan transisi yang sah secara tegas dan mencegah jalur ilegal seperti Dibatalkan → Dikirim.
- [   ] `opt_1`: **EN:** A Stakeholder RACI Matrix listing warehouse shift supervisors. | **ID:** Matriks RACI pemangku kepentingan yang mencatat penyelia giliran gudang.
  - _Rationale EN_: RACI matrices govern human responsibilities rather than software entity state transitions.
  - _Rationale ID_: Matriks RACI mengatur tanggung jawab peran manusia, bukan transisi status entitas perangkat lunak.
- [   ] `opt_2`: **EN:** A Pareto Chart ranking the most common warehouse scanning errors. | **ID:** Diagram Pareto yang mengurutkan kesalahan pemindaian gudang terbanyak.
  - _Rationale EN_: Pareto charts analyze defect frequency, not allowed software state transitions.
  - _Rationale ID_: Diagram Pareto menganalisis frekuensi cacat, bukan aturan transisi status sistem.
- [   ] `opt_3`: **EN:** A Business Capability Map outlining corporate fulfillment strategy. | **ID:** Peta Kapabilitas Bisnis yang menguraikan strategi pemenuhan pesanan perusahaan.
  - _Rationale EN_: Capability maps operate at enterprise strategy level, not order-status state validation.
  - _Rationale ID_: Peta kapabilitas berada pada tingkat strategi perusahaan, bukan validasi status pesanan.

- **Explanation (EN)**: State Diagrams and State Tables document an entity’s lifecycle states, the events that trigger changes, and guard conditions—preventing invalid state jumps.
- **Explanation (ID)**: State Diagram dan State Table mendokumentasikan siklus status entitas, peristiwa pemicu perubahan, dan syarat penjaga (guard conditions) guna mencegah lompatan status ilegal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0029 — Analysis | L3 (Analyze / situational_judgment)

- **EN Stem**: Stakeholders on a clinical intake portal have not yet agreed which patient fields belong on Screen 1 versus Screen 2. Yet the UI team wants to spend three weeks building pixel-perfect interactive mockups. What should the BA recommend first?
- **ID Stem**: Pemangku kepentingan portal penerimaan pasien belum sepakat bidang data mana yang masuk Layar 1 versus Layar 2. Namun tim UI ingin menghabiskan tiga minggu membuat maket interaktif berketelitian tinggi. Apa yang sebaiknya direkomendasikan BA terlebih dahulu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Prototyping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask stakeholders to sign off on a 60-page text-only field list without sketches. | **ID:** Minta pemangku kepentingan menyetujui daftar teks 60 halaman tanpa sketsa visual.
  - _Rationale EN_: Text-only lists make workflow usability gaps hard for clinicians to spot.
  - _Rationale ID_: Daftar teks semata menyulitkan klinisi melihat celah alur penggunaan layar.
- [KEY] `opt_1`: **EN:** Start with low-fidelity wireframes to validate layout and flow before visual polish. | **ID:** Mulai dengan wireframe berketelitian rendah untuk memvalidasi tata letak dan alur lebih dulu.
  - _Rationale EN_: Correct: Low-fidelity prototypes surface structural disagreements rapidly without wasting styling effort.
  - _Rationale ID_: Benar: Prototipe berketelitian rendah mengungkap perbedaan struktur dengan cepat tanpa membuang waktu estetika.
- [   ] `opt_2`: **EN:** Spend three weeks on final branding colors so stakeholders focus on typography. | **ID:** Habiskan tiga minggu pada warna merek akhir agar pemangku kepentingan fokus pada tipografi.
  - _Rationale EN_: Polished visuals distract reviewers into debating colors instead of missing clinical fields.
  - _Rationale ID_: Tampilan yang terlalu matang mengalihkan perhatian ke warna, bukan kelengkapan data klinis.
- [   ] `opt_3`: **EN:** Skip visual prototypes entirely and code the production database schema directly. | **ID:** Lewati prototipe visual sepenuhnya dan langsung tulis skema basis data produksi.
  - _Rationale EN_: Coding production schemas before confirming screen flow leads to costly rework.
  - _Rationale ID_: Membangun basis data produksi sebelum alur layar disepakati memicu pengerjaan ulang mahal.

- **Explanation (EN)**: Low-fidelity prototypes (paper sketches or simple wireframes) allow rapid, low-cost iteration on information architecture and screen flow before investing in high-fidelity UI design.
- **Explanation (ID)**: Prototipe berketelitian rendah (sketsa atau wireframe sederhana) memungkinkan iterasi cepat dan murah pada struktur informasi dan alur layar sebelum masuk ke desain UI rinci.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0030 — Analysis | L1 (Understand / conceptual)

- **EN Stem**: An ATM cash-withdrawal specification must formally document the main success path alongside hardware jam, network timeout, and card-retention exception paths for banking auditors. Which artifact structures these step-by-step system interactions?
- **ID Stem**: Spesifikasi penarikan tunai ATM harus mendokumentasikan secara resmi jalur sukses utama beserta jalur pengecualian kemacetan uang, batas waktu jaringan, dan penahanan kartu bagi auditor bank. Artefak mana yang menyusun interaksi langkah-demi-langkah ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Use Cases and Scenarios | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A Burndown Chart tracking remaining Sprint story points. | **ID:** Burndown Chart yang melacak sisa story point dalam Sprint.
  - _Rationale EN_: Burndown charts track iteration progress rather than behavioral exception flows.
  - _Rationale ID_: Burndown chart melacak kemajuan iterasi, bukan alur perilaku pengecualian sistem.
- [   ] `opt_1`: **EN:** A SWOT Matrix evaluating rival banks’ ATM branch coverage. | **ID:** Matriks SWOT yang mengevaluasi jangkauan cabang ATM bank pesaing.
  - _Rationale EN_: SWOT analysis assesses strategic market positioning, not detailed system interactions.
  - _Rationale ID_: Analisis SWOT menilai posisi strategis pasar, bukan detail interaksi perangkat lunak.
- [KEY] `opt_2`: **EN:** Use Case spec with Main, Alternate, and Exception Flows. | **ID:** Use Case berisi Alur Utama, Alternatif, dan Pengecualian.
  - _Rationale EN_: Correct: Use Cases explicitly capture actor-system interactions plus alternate and exception recovery paths.
  - _Rationale ID_: Benar: Use Case secara eksplisit merinci interaksi aktor-sistem beserta jalur pemulihan alternatif dan pengecualian.
- [   ] `opt_3`: **EN:** A Product Vision Box drawn during an initial kickoff icebreaker. | **ID:** Product Vision Box yang digambar saat sesi pembukaan awal proyek.
  - _Rationale EN_: A Vision Box summarizes high-level product positioning, not ATM exception-handling steps.
  - _Rationale ID_: Vision Box hanya merangkum posisi produk tingkat tinggi, bukan langkah pengecualian mesin ATM.

- **Explanation (EN)**: Use Cases provide structured behavioral specifications—preconditions, postconditions, basic flow, alternate flows, and exception flows—ideal for complex, high-reliability interactions.
- **Explanation (ID)**: Use Case menyediakan spesifikasi perilaku terstruktur—prakondisi, paskakondisi, alur utama, alternatif, dan pengecualian—yang ideal untuk interaksi kompleks berkeandalan tinggi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0031 — Analysis | L2 (Apply / conceptual)

- **EN Stem**: Developers on a loyalty app plan to store multiple customer phone numbers inside a single comma-separated text field, breaking SMS verification. Which pair of Analysis artifacts prevents this by defining cardinality and field formats?
- **ID Stem**: Pengembang aplikasi loyalitas berencana menyimpan beberapa nomor telepon pelanggan dalam satu kolom teks dipisah koma sehingga merusak verifikasi SMS. Pasangan artefak Analysis mana yang mencegah hal ini dengan menetapkan kardinalitas dan format kolom?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Data Modelling & Data Dictionary | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A BPMN Swimlane Diagram paired with a Stakeholder Power/Interest Grid. | **ID:** Diagram Swimlane BPMN dipadu Power/Interest Grid pemangku kepentingan.
  - _Rationale EN_: Process diagrams and stakeholder grids do not specify normalized database cardinality or field formats.
  - _Rationale ID_: Diagram proses dan peta pemangku kepentingan tidak menetapkan kardinalitas data maupun format kolom.
- [   ] `opt_1`: **EN:** A Release Burnup Chart paired with a Monte Carlo schedule simulation. | **ID:** Release Burnup Chart dipadu simulasi jadwal Monte Carlo.
  - _Rationale EN_: Schedule and burnup charts track delivery timing rather than data structure rules.
  - _Rationale ID_: Grafik burnup dan simulasi jadwal melacak waktu pengiriman, bukan aturan struktur data.
- [   ] `opt_2`: **EN:** A Fishbone Diagram paired with a 5-Whys root-cause worksheet. | **ID:** Diagram Fishbone dipadu lembar kerja akar masalah 5-Whys.
  - _Rationale EN_: Root-cause tools diagnose operational problems rather than specifying relational data schemas.
  - _Rationale ID_: Alat akar masalah mendiagnosis persoalan operasional, bukan merinci skema relasional data.
- [KEY] `opt_3`: **EN:** ERD (cardinality) paired with a Data Dictionary (field formats). | **ID:** ERD (kardinalitas) beserta Data Dictionary (format).
  - _Rationale EN_: Correct: ERDs model 1-to-many relationships while Data Dictionaries specify exact field types and validation rules.
  - _Rationale ID_: Benar: ERD memodelkan hubungan 1-ke-banyak sedangkan Data Dictionary menetapkan tipe dan aturan validasi kolom.

- **Explanation (EN)**: An ERD establishes entities and cardinality (e.g., one Customer has zero-to-many PhoneNumbers), while a Data Dictionary specifies attribute data types, lengths, nullability, and validation patterns.
- **Explanation (ID)**: ERD menetapkan entitas dan kardinalitas (misalnya satu Pelanggan memiliki nol-ke-banyak NomorTelepon), sedangkan Data Dictionary merinci tipe data, panjang, dan pola validasi atribut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0032 — Analysis | L3 (Analyze / analytical)

- **EN Stem**: Cross-checking processes against data entities in a CRUD Matrix for an HR portal, the BA sees "Candidate Resume" has Create, Read, and Update mapped, but no Delete or Archive process anywhere—violating 12-month privacy retention law. What did the CRUD Matrix reveal?
- **ID Stem**: Saat memeriksa silang proses dan entitas data pada CRUD Matrix portal SDM, BA melihat entitas "CV Pelamar" memiliki proses Create, Read, dan Update, tetapi tidak ada proses Delete atau Archive sama sekali—melanggar aturan retensi privasi 12 bulan. Apa yang diungkap CRUD Matrix?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Data Modelling (CRUD Matrix) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** A missing lifecycle rule covering mandatory data deletion and archiving. | **ID:** Celah siklus hidup: belum ada aturan penghapusan dan arsip data wajib.
  - _Rationale EN_: Correct: A blank D (Delete/Archive) column in a CRUD Matrix immediately flags missing retention functionality.
  - _Rationale ID_: Benar: Kolom D (Delete/Archive) yang kosong pada CRUD Matrix langsung menandai celah fungsi retensi.
- [   ] `opt_1`: **EN:** A performance bottleneck requiring database index partitioning on candidate names. | **ID:** Sumbatan kinerja yang menuntut partisi indeks basis data pada nama pelamar.
  - _Rationale EN_: CRUD matrices verify functional data completeness, not physical SQL index tuning.
  - _Rationale ID_: CRUD matrix memverifikasi kelengkapan fungsi data, bukan penyetelan indeks SQL fisik.
- [   ] `opt_2`: **EN:** An agile velocity drop caused by oversized recruitment user stories. | **ID:** Penurunan kecepatan agile akibat user story rekrutmen yang terlalu besar.
  - _Rationale EN_: CRUD matrices check entity-process coverage rather than Sprint velocity.
  - _Rationale ID_: CRUD matrix memeriksa cakupan proses-entitas, bukan kecepatan Sprint.
- [   ] `opt_3`: **EN:** A network latency defect between the HR web frontend and external email servers. | **ID:** Cacat latensi jaringan antara antarmuka web SDM dan server email eksternal.
  - _Rationale EN_: Missing Delete operations are functional scope gaps, not network latency issues.
  - _Rationale ID_: Ketiadaan operasi Delete adalah celah cakupan fungsional, bukan masalah latensi jaringan.

- **Explanation (EN)**: A CRUD (Create, Read, Update, Delete) Matrix checks that every data entity has complete lifecycle coverage—quickly exposing entities that are created and read but never archived or purged.
- **Explanation (ID)**: Matriks CRUD (Create, Read, Update, Delete) memastikan setiap entitas data memiliki cakupan siklus hidup lengkap—segera mengungkap entitas yang dibuat dan dibaca tetapi tidak pernah dihapus atau diarsipkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0033 — Analysis | L4 (Evaluate / analytical)

- **EN Stem**: Reviewing a logistics requirement—"The driver app shall support offline barcode scanning, GPS tracking, route swaps, etc., in a user-friendly manner"—you flag it for rework. Which two quality defects are most evident?
- **ID Stem**: Saat meninjau kebutuhan logistik—"Aplikasi pengemudi wajib mendukung pemindaian kode batang offline, pelacakan GPS, tukar rute, dll., secara ramah pengguna"—Anda menandainya untuk diperbaiki. Dua cacat kualitas mana yang paling nyata?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Analysis and Design Definition — Verify Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It violates RACI governance because drivers were not listed as Accountable. | **ID:** Melanggar tata kelola RACI karena pengemudi tidak dicantumkan sebagai Accountable.
  - _Rationale EN_: Requirement phrasing quality is separate from RACI approval ownership.
  - _Rationale ID_: Kualitas penulisan kalimat kebutuhan terpisah dari penetapan pemilik persetujuan RACI.
- [KEY] `opt_1`: **EN:** Non-atomic and ambiguous ("etc.", "user-friendly"). | **ID:** Tidak atomik dan ambigu ("dll.", "ramah pengguna").
  - _Rationale EN_: Correct: Bundled clauses prevent clean traceability/testing, while "etc." and "user-friendly" are untestable.
  - _Rationale ID_: Benar: Klausa gabungan menyulitkan pelacakan dan pengujian, sementara "dll." dan "ramah pengguna" tidak terukur.
- [   ] `opt_2`: **EN:** It is overly technical because it mentions GPS and offline barcode scanning. | **ID:** Terlalu teknis karena menyebut GPS dan pemindaian kode batang secara offline.
  - _Rationale EN_: Domain capabilities like offline scanning and GPS are valid functional concepts when stated atomically.
  - _Rationale ID_: Kapabilitas domain seperti pemindaian offline dan GPS sah secara fungsional jika dirinci secara atomik.
- [   ] `opt_3`: **EN:** It is too short and needs at least three more paragraphs of corporate mission text. | **ID:** Terlalu pendek dan butuh minimal tiga paragraf tambahan teks misi perusahaan.
  - _Rationale EN_: Adding corporate mission prose worsens clarity; atomic, testable statements are needed.
  - _Rationale ID_: Menambah teks misi perusahaan justru mengaburkan makna; yang dibutuhkan adalah pernyataan atomik teruji.

- **Explanation (EN)**: Verify Requirements checks that each requirement is atomic, unambiguous, consistent, and testable. Words like "etc." leave scope open-ended, and bundling multiple functions blocks clean test tracing.
- **Explanation (ID)**: Verifikasi Kebutuhan memastikan setiap kebutuhan bersifat atomik, tidak ambigu, konsisten, dan dapat diuji. Kata "dll." membuat cakupan terbuka, dan penggabungan fungsi menghalangi pelacakan uji.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0034 — Analysis | L2 (Apply / situational_judgment)

- **EN Stem**: During UAT of a new e-wallet checkout, duplicate charges occur whenever the mobile network drops mid-response because the BA only wrote "Integrate with Payment Gateway X." Which Interface Analysis details were missing?
- **ID Stem**: Saat UAT checkout dompet digital baru, terjadi penagihan ganda setiap kali jaringan seluler terputus di tengah respons karena BA hanya menulis "Integrasikan dengan Gateway Pembayaran X." Rincian Analisis Antarmuka mana yang terlewat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Interface Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The marketing slogan displayed on the merchant’s homepage banner. | **ID:** Slogan pemasaran yang ditampilkan pada spanduk halaman utama pedagang.
  - _Rationale EN_: Marketing slogans have no bearing on payment gateway API reliability.
  - _Rationale ID_: Slogan pemasaran tidak berpengaruh pada keandalan protokol API gateway pembayaran.
- [   ] `opt_1`: **EN:** The annual depreciation schedule for the company’s test smartphones. | **ID:** Jadwal penyusutan tahunan untuk ponsel uji milik perusahaan.
  - _Rationale EN_: Hardware depreciation is an accounting topic unrelated to API interface contracts.
  - _Rationale ID_: Penyusutan aset adalah topik akuntansi yang tidak terkait dengan kontrak antarmuka API.
- [KEY] `opt_2`: **EN:** Payload mapping, idempotency keys, timeout thresholds, and retry/error handling. | **ID:** Pemetaan payload, kunci idempotensi, batas waktu timeout, serta penanganan ulang/galat.
  - _Rationale EN_: Correct: Complete interface requirements specify protocols, field mapping, security, and failure-recovery rules.
  - _Rationale ID_: Benar: Kebutuhan antarmuka lengkap merinci protokol, pemetaan kolom, keamanan, dan aturan pemulihan kegagalan.
- [   ] `opt_3`: **EN:** The office seating chart for the mobile UI designers and payment operations team. | **ID:** Denah tempat duduk kantor bagi perancang UI seluler dan tim operasi pembayaran.
  - _Rationale EN_: Seating charts do not resolve network timeout or duplicate-charge protocol gaps.
  - _Rationale ID_: Denah tempat duduk tidak menyelesaikan celah protokol timeout jaringan atau penagihan ganda.

- **Explanation (EN)**: Interface Analysis ensures every external integration specifies data elements, transformation rules, protocols, security, volume/latency, and error/idempotency handling.
- **Explanation (ID)**: Analisis Antarmuka memastikan setiap integrasi eksternal merinci elemen data, aturan transformasi, protokol, keamanan, kapasitas, serta penanganan galat dan idempotensi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0035 — Analysis | L2 (Apply / quantitative)

- **EN Stem**: Historical PMO data shows fixing a requirements ambiguity costs $500 during requirements peer review versus $15,000 if discovered in production. If a structured walkthrough catches 10 ambiguities before coding begins, how much net rework cost is saved?
- **ID Stem**: Data historis PMO menunjukkan perbaikan ambiguitas kebutuhan berbiaya $500 saat tinjauan awal dibandingkan $15.000 jika baru ditemukan di produksi. Jika tinjauan terstruktur menangkap 10 ambiguitas sebelum pengkodean dimulai, berapa penghematan biaya pengerjaan ulang bersih?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Quality Performance Domain — Cost of Quality (Prevention vs Failure) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $150,000 net rework savings (ignoring the $5,000 early review fix cost) | **ID:** Penghematan bersih $150.000 (mengabaikan biaya perbaikan awal $5.000)
  - _Rationale EN_: $150,000 states gross avoided production cost without subtracting the $5,000 early fix cost.
  - _Rationale ID_: $150.000 adalah biaya produksi bruto yang dihindari tanpa mengurangi biaya perbaikan awal $5.000.
- [   ] `opt_1`: **EN:** $14,500 net rework savings (computing for only a single defect) | **ID:** Penghematan bersih $14.500 (hanya menghitung untuk satu cacat saja)
  - _Rationale EN_: $14,500 is the savings per defect ($15,000 − $500), forgetting to multiply by 10.
  - _Rationale ID_: $14.500 adalah penghematan per satu cacat ($15.000 − $500), lupa mengalikan dengan 10.
- [   ] `opt_2`: **EN:** $5,000 net rework savings (confusing review cost with total savings) | **ID:** Penghematan bersih $5.000 (menyamakan biaya tinjauan dengan total penghematan)
  - _Rationale EN_: $5,000 is the early fix cost, not the net savings achieved.
  - _Rationale ID_: $5.000 adalah biaya perbaikan dini, bukan penghematan bersih yang diperoleh.
- [KEY] `opt_3`: **EN:** $145,000 net rework savings ($150,000 avoided minus $5,000 review). | **ID:** Penghematan bersih $145.000 ($150.000 minus biaya tinjau $5.000).
  - _Rationale EN_: Correct: (10 × $15,000) − (10 × $500) = $145,000 saved.
  - _Rationale ID_: Benar: (10 × $15.000) − (10 × $500) = $145.000 dihemat.

- **Explanation (EN)**: Catching requirements defects during early peer review ($500 × 10 = $5,000) avoids $150,000 in production rework, yielding $145,000 in net cost avoidance.
- **Explanation (ID)**: Menangkap cacat kebutuhan pada tinjauan sejawat dini ($500 × 10 = $5.000) menghindarkan biaya perbaikan produksi $150.000, menghasilkan penghematan bersih $145.000.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0036 — Analysis | L1 (Understand / conceptual)

- **EN Stem**: A requirements specification passes every peer-review checklist—atomic, unambiguous, and formatted cleanly—yet the sponsor rejects it because the features fail to reduce customer churn as targeted in the Business Case. Which process failed?
- **ID Stem**: Sebuah spesifikasi kebutuhan lulus seluruh daftar periksa tinjauan sejawat—atomik, tidak ambigu, dan terformat rapi—namun sponsor menolaknya karena fitur-fitur tersebut gagal menekan churn pelanggan sesuai target Business Case. Proses mana yang gagal?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Analysis and Design Definition — Verify vs Validate Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Requirements Validation confirming alignment with business goals. | **ID:** Validasi Kebutuhan untuk keselarasan terhadap tujuan bisnis.
  - _Rationale EN_: Correct: The specs were verified (well-written) but failed validation (do not achieve desired business outcomes).
  - _Rationale ID_: Benar: Spesifikasi sudah terverifikasi (ditulis rapi) tetapi gagal validasi (tidak mencapai hasil bisnis yang ditargetkan).
- [   ] `opt_1`: **EN:** Requirements Verification, checking grammar and template formatting. | **ID:** Verifikasi Kebutuhan, yang memeriksa tata bahasa dan pemformatan templat.
  - _Rationale EN_: Peer review already confirmed the requirements passed verification quality standards.
  - _Rationale ID_: Tinjauan sejawat sudah memastikan spesifikasi lolos standar kualitas verifikasi.
- [   ] `opt_2`: **EN:** Schedule Compression, shortening the critical path before UAT. | **ID:** Kompresi Jadwal, yang memperpendek jalur kritis sebelum UAT.
  - _Rationale EN_: Schedule compression addresses timeline duration, not alignment with business value.
  - _Rationale ID_: Kompresi jadwal menangani durasi waktu, bukan keselarasan kebutuhan dengan nilai bisnis.
- [   ] `opt_3`: **EN:** Database Normalization, removing redundant foreign keys in SQL. | **ID:** Normalisasi Basis Data, yang menghapus kunci asing berulang di SQL.
  - _Rationale EN_: Database normalization is a technical design task unrelated to business value alignment.
  - _Rationale ID_: Normalisasi basis data adalah tugas desain teknis, bukan keselarasan nilai bisnis.

- **Explanation (EN)**: Verify Requirements ensures specifications meet quality standards (well-written, testable); Validate Requirements ensures those specifications actually fulfill business goals and stakeholder value.
- **Explanation (ID)**: Verify Requirements memastikan spesifikasi memenuhi standar mutu tulisan; Validate Requirements memastikan spesifikasi tersebut benar-benar mewujudkan tujuan bisnis dan nilai pemangku kepentingan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0037 — Analysis | L2 (Apply / situational_judgment)

- **EN Stem**: A digital bank sees 45% of applicants abandon onboarding between ID photo upload and physical card activation, yet each backend team claims its own microservice works fine. Which BA technique maps end-to-end friction across touchpoints?
- **ID Stem**: Sebuah bank digital mendapati 45% pendaftar membatalkan onboarding di antara unggah foto KTP dan aktivasi kartu fisik, padahal tiap tim backend mengklaim microservice-nya berjalan baik. Teknik BA mana yang memetakan hambatan ujung-ke-ujung lintas titik sentuh?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Personas & Customer Journey Mapping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A Decision Table calculating annual credit-card interest compounding. | **ID:** Decision Table yang menghitung bunga majemuk tahunan kartu kredit.
  - _Rationale EN_: Interest calculation rules do not explain mid-onboarding user drop-off.
  - _Rationale ID_: Aturan perhitungan bunga tidak menjelaskan mengapa pengguna berhenti di tengah proses pendaftaran.
- [KEY] `opt_1`: **EN:** Customer Journey Mapping covering onboarding stages and pain points. | **ID:** Customer Journey Mapping tahap onboarding dan titik hambatan.
  - _Rationale EN_: Correct: Journey maps expose cross-channel handoff drops and emotional friction missed by siloed teams.
  - _Rationale ID_: Benar: Journey map mengungkap kebocoran serah terima lintas kanal dan hambatan pengguna yang terlewat tim terpisah.
- [   ] `opt_2`: **EN:** A CRUD Matrix mapping database insert permissions for KYC administrators. | **ID:** CRUD Matrix yang memetakan izin penyisipan basis data bagi admin KYC.
  - _Rationale EN_: CRUD matrices check internal data permissions, not customer abandonment touchpoints.
  - _Rationale ID_: CRUD matrix memeriksa izin data internal, bukan titik pembatalan pengalaman pelanggan.
- [   ] `opt_3`: **EN:** A Critical Path Network Diagram of server rack installation tasks. | **ID:** Diagram Jaringan Jalur Kritis untuk tugas pemasangan rak server.
  - _Rationale EN_: CPM schedules track project tasks rather than customer onboarding experiences.
  - _Rationale ID_: Jaringan CPM menjadwalkan tugas proyek, bukan pengalaman pendaftaran pelanggan.

- **Explanation (EN)**: Customer Journey Maps trace the end-to-end user experience across channels, departments, and systems—pinpointing handoff gaps where users abandon flows.
- **Explanation (ID)**: Customer Journey Map menelusuri pengalaman pengguna dari awal hingga akhir lintas kanal dan sistem—menunjukkan titik serah terima tempat pengguna berhenti.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0038 — Analysis | L3 (Analyze / situational_judgment)

- **EN Stem**: Architects designing a national subsidy portal assume the external civil-registry API can handle 500 verification calls per second at launch, without checking the agency’s SLA. Why must the BA log and validate this assumption during Analysis?
- **ID Stem**: Arsitek yang merancang portal subsidi nasional mengasumsikan API catatan sipil eksternal mampu menangani 500 panggilan verifikasi per detik saat peluncuran, tanpa memeriksa SLA instansi terkait. Mengapa BA harus mencatat dan memvalidasi asumsi ini saat Analysis?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Risk Analysis and Management (Assumptions & Constraints) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assumptions only need to be checked after production launch incidents occur. | **ID:** Asumsi hanya perlu diperiksa setelah insiden peluncuran produksi terjadi.
  - _Rationale EN_: Waiting until launch turns a preventable design adjustment into a public outage.
  - _Rationale ID_: Menunggu hingga peluncuran mengubah penyesuaian desain sederhana menjadi gangguan layanan publik.
- [   ] `opt_1`: **EN:** External API limits belong exclusively to marketing rather than requirements analysis. | **ID:** Batas API eksternal sepenuhnya urusan pemasaran, bukan analisis kebutuhan.
  - _Rationale EN_: Interface capacity limits are critical non-functional constraints in BA Analysis.
  - _Rationale ID_: Batas kapasitas antarmuka adalah batasan non-fungsional krusial dalam Analisis BA.
- [KEY] `opt_2`: **EN:** An unvalidated assumption that proves false becomes a severe architectural constraint. | **ID:** Asumsi tak tervalidasi yang ternyata salah akan menjadi batasan arsitektur yang fatal.
  - _Rationale EN_: Correct: Validating assumptions early prevents building an architecture that crashes under real API rate limits.
  - _Rationale ID_: Benar: Memvalidasi asumsi sejak dini mencegah pembangunan arsitektur yang lumpuh akibat batas laju API nyata.
- [   ] `opt_3`: **EN:** Logging assumptions automatically increases the external agency’s server capacity. | **ID:** Mencatat asumsi otomatis meningkatkan kapasitas server instansi eksternal tersebut.
  - _Rationale EN_: Documentation surfaces risk for action; it does not magically upgrade external servers.
  - _Rationale ID_: Pencatatan memunculkan risiko untuk ditangani, bukan otomatis memperbesar kapasitas server pihak luar.

- **Explanation (EN)**: Surfacing and validating assumptions early converts hidden beliefs into verified facts or explicit constraints (e.g., adding caching or batch queuing if the API caps at 20 calls/sec).
- **Explanation (ID)**: Mengungkap dan memvalidasi asumsi sejak dini mengubah keyakinan tersembunyi menjadi fakta terverifikasi atau batasan eksplisit (misalnya menambah caching atau antrean jika batas API rendah).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0039 — Traceability | L1 (Understand / conceptual)

- **EN Stem**: An audit of a banking compliance project uncovers two problems: engineers built an unrequested dark-mode theme, and two anti-money-laundering rules lack QA test cases. Which artifact prevents both gold-plating and missed test coverage?
- **ID Stem**: Audit proyek kepatuhan bank menemukan dua masalah: insinyur membangun tema mode gelap yang tidak pernah diminta, dan dua aturan anti-pencucian uang tidak memiliki kasus uji QA. Artefak mana yang mencegah penambahan fitur liar sekaligus cakupan uji yang terlewat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Scope & Delivery — Requirements Traceability Matrix | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A Context Diagram showing external credit-bureau data feeds. | **ID:** Context Diagram yang menampilkan aliran data biro kredit eksternal.
  - _Rationale EN_: Context diagrams map scope boundaries, not requirement-to-test coverage.
  - _Rationale ID_: Context diagram memetakan batas sistem, bukan keterkaitan kebutuhan hingga kasus uji.
- [   ] `opt_1`: **EN:** A Monte Carlo cost simulation forecasting annual cloud hosting spend. | **ID:** Simulasi biaya Monte Carlo yang memproyeksikan belanja hosting cloud tahunan.
  - _Rationale EN_: Cost simulations do not link features to business objectives or test scripts.
  - _Rationale ID_: Simulasi biaya tidak menautkan fitur ke tujuan bisnis maupun skrip pengujian.
- [   ] `opt_2`: **EN:** A RACI Matrix listing who attends weekly architecture office hours. | **ID:** Matriks RACI yang mencatat peserta jam konsultasi arsitektur mingguan.
  - _Rationale EN_: RACI matrices assign role accountability rather than tracing requirement lineage.
  - _Rationale ID_: Matriks RACI menetapkan tanggung jawab peran, bukan melacak silsilah kebutuhan.
- [KEY] `opt_3`: **EN:** Bi-directional Traceability Matrix linking goals, specs, and tests. | **ID:** Traceability Matrix dua arah penaut tujuan, spesifikasi, dan uji.
  - _Rationale EN_: Correct: Backward tracing exposes orphan gold-plating; forward tracing exposes untested requirements.
  - _Rationale ID_: Benar: Pelacakan mundur mengungkap fitur tanpa dasar kebutuhan; pelacakan maju mengungkap kebutuhan tanpa uji.

- **Explanation (EN)**: A bi-directional Requirements Traceability Matrix (RTM) links each requirement forward to design/code/test cases and backward to business objectives—eliminating orphan scope and coverage gaps.
- **Explanation (ID)**: Requirements Traceability Matrix (RTM) dua arah menautkan setiap kebutuhan maju ke desain/kode/kasus uji dan mundur ke tujuan bisnis—mencegah cakupan liar serta celah pengujian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0040 — Traceability | L2 (Apply / situational_judgment)

- **EN Stem**: Two weeks before UAT, Finance requests a "quick tweak" to how VAT tax rounding works on partial refunds. Before giving an estimate or agreeing to the change, what should the BA perform using the Requirements Traceability Matrix?
- **ID Stem**: Dua minggu sebelum UAT, tim Keuangan meminta "penyesuaian kecil" pada cara pembulatan pajak PPN untuk pengembalian dana sebagian. Sebelum memberi estimasi atau menyetujui perubahan, apa yang harus dilakukan BA memakai Requirements Traceability Matrix?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Life Cycle Management — Assess Requirements Changes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** An Impact Analysis tracing all affected modules, reports, APIs, and test cases. | **ID:** Analisis Dampak yang melacak seluruh modul, laporan, API, dan kasus uji terdampak.
  - _Rationale EN_: Correct: RTM links reveal full ripple effects across code, interfaces, and tests for accurate CCB decisions.
  - _Rationale ID_: Benar: Tautan RTM mengungkap efek berantai di kode, antarmuka, dan pengujian untuk keputusan CCB yang akurat.
- [   ] `opt_1`: **EN:** Approve the tweak immediately as zero-effort since Finance called it small. | **ID:** Setujui penyesuaian langsung sebagai nol-biaya karena Keuangan menyebutnya kecil.
  - _Rationale EN_: Accepting unanalyzed changes late in UAT frequently breaks downstream reports and billing APIs.
  - _Rationale ID_: Menerima perubahan tanpa analisis di akhir UAT sering merusak laporan hilir dan API penagihan.
- [   ] `opt_2`: **EN:** Delete old VAT test cases from the repository so the tweak creates no test failures. | **ID:** Hapus kasus uji PPN lama dari repositori agar penyesuaian tidak memicu kegagalan uji.
  - _Rationale EN_: Deleting tests hides regression defects instead of verifying rounding accuracy.
  - _Rationale ID_: Menghapus kasus uji menyembunyikan cacat regresi alih-alih memverifikasi ketepatan pembulatan.
- [   ] `opt_3`: **EN:** Ask developers to patch production after go-live without updating any requirements. | **ID:** Minta pengembang menambal produksi setelah peluncuran tanpa memperbarui kebutuhan.
  - _Rationale EN_: Unlogged post-go-live patches break auditability and documentation integrity.
  - _Rationale ID_: Tambalan pasca-peluncuran tanpa pembaruan kebutuhan merusak ketertelusuran audit.

- **Explanation (EN)**: Assess Requirements Changes uses traceability links to conduct Impact Analysis—quantifying affected components, cost, schedule, and risk before formal approval.
- **Explanation (ID)**: Penilaian Perubahan Kebutuhan memanfaatkan tautan ketertelusuran untuk melakukan Analisis Dampak—mengukur komponen, biaya, jadwal, dan risiko terdampak sebelum persetujuan resmi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0041 — Traceability | L2 (Apply / situational_judgment)

- **EN Stem**: After the requirements baseline is signed off for an inventory system, a warehouse manager walks up to a developer’s desk and asks for a "quick extra CSV export button" not in the baseline. What should happen?
- **ID Stem**: Setelah baseline kebutuhan sistem inventaris disahkan, manajer gudang menghampiri meja pengembang dan meminta "tambahan cepat tombol ekspor CSV" yang tidak ada di baseline. Apa yang seharusnya terjadi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Scope & Change Control — Controlling Scope Creep | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Drop an approved security audit feature to make room for the unapproved CSV. | **ID:** Hapus fitur audit keamanan yang sudah disetujui demi memberi ruang bagi CSV baru.
  - _Rationale EN_: Unauthorized swaps of approved compliance scope violate project governance.
  - _Rationale ID_: Menukar cakupan kepatuhan yang sudah disahkan tanpa otorisasi melanggar tata kelola proyek.
- [KEY] `opt_1`: **EN:** Log a change request so the BA and CCB assess impact before any coding starts. | **ID:** Catat permintaan perubahan agar BA dan CCB menilai dampaknya sebelum pengkodean dimulai.
  - _Rationale EN_: Correct: Routing side requests through formal change control prevents silent scope creep.
  - _Rationale ID_: Benar: Mengarahkan permintaan sampingan lewat kendali perubahan resmi mencegah pelebaran cakupan diam-diam.
- [   ] `opt_2`: **EN:** Code the CSV button quietly over lunch so the manager stays happy. | **ID:** Kodekan tombol CSV diam-diam saat jam istirahat agar manajer tetap senang.
  - _Rationale EN_: Silent unapproved additions create untracked scope creep, security risks, and schedule drift.
  - _Rationale ID_: Penambahan diam-diam tanpa izin menciptakan pelebaran cakupan, risiko keamanan, dan geseran jadwal.
- [   ] `opt_3`: **EN:** Add the button to the baseline document retroactively without telling the PM. | **ID:** Tambahkan tombol ke dokumen baseline secara surut tanpa memberi tahu manajer proyek.
  - _Rationale EN_: Altering a signed baseline without governance approval violates change control.
  - _Rationale ID_: Mengubah baseline resmi tanpa persetujuan tata kelola melanggar kendali perubahan.

- **Explanation (EN)**: Preventing scope creep requires enforcing the approved requirements baseline: all post-baseline additions must be logged, analyzed for impact, and approved before implementation.
- **Explanation (ID)**: Mencegah scope creep menuntut penegakan baseline kebutuhan yang disetujui: setiap tambahan pasca-baseline harus dicatat, dianalisis dampaknya, dan disetujui sebelum dikerjakan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0042 — Traceability | L1 (Understand / conceptual)

- **EN Stem**: An enterprise builds five regional customer portals each year and repeatedly rewrites identical password-policy, audit-logging, and privacy-consent requirements from scratch. Which Traceability practice eliminates this duplication?
- **ID Stem**: Sebuah perusahaan membangun lima portal pelanggan regional setiap tahun dan berulang kali menulis ulang kebutuhan kebijakan kata sandi, pencatatan audit, serta persetujuan privasi dari nol. Praktik Ketertelusuran mana yang menghilangkan duplikasi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Life Cycle Management — Maintain Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Store requirements only inside temporary Sprint sticky notes discarded at closeout. | **ID:** Menyimpan kebutuhan hanya di catatan tempel Sprint sementara yang dibuang saat penutupan.
  - _Rationale EN_: Discarding requirements at closeout destroys organizational memory and reuse value.
  - _Rationale ID_: Membuang catatan kebutuhan saat penutupan menghilangkan memori organisasi dan peluang pakai ulang.
- [   ] `opt_1`: **EN:** Copy-paste unverified draft notes without tracking which version was approved. | **ID:** Menyalin-tempel catatan draf belum terverifikasi tanpa melacak versi yang disetujui.
  - _Rationale EN_: Copying unverified drafts propagates defects rather than curated, approved standards.
  - _Rationale ID_: Menyalin draf yang belum terverifikasi justru menyebarkan cacat alih-alih standar teruji.
- [KEY] `opt_2`: **EN:** Maintain approved, modular requirements in a reusable enterprise repository. | **ID:** Memelihara kebutuhan modular yang telah disetujui dalam repositori perusahaan yang dapat dipakai ulang.
  - _Rationale EN_: Correct: BABOK Maintain Requirements for Reuse preserves stable, proven requirements across initiatives.
  - _Rationale ID_: Benar: Praktik Maintain Requirements for Reuse menyimpan kebutuhan teruji agar dapat digunakan ulang lintas proyek.
- [   ] `opt_3`: **EN:** Forbid regional teams from reading past project specifications. | **ID:** Melarang tim regional membaca spesifikasi proyek-proyek sebelumnya.
  - _Rationale EN_: Blocking access to prior specs forces redundant elicitation and inconsistent security rules.
  - _Rationale ID_: Melarang akses ke spesifikasi lama memaksa elisitasi berulang dan aturan keamanan tidak konsisten.

- **Explanation (EN)**: Maintain Requirements identifies stable, ongoing requirements (such as security, compliance, and core domain rules) and stores them in a curated repository for reuse across future projects.
- **Explanation (ID)**: Maintain Requirements mengidentifikasi kebutuhan yang stabil dan berkelanjutan (seperti keamanan, kepatuhan, dan aturan inti) lalu menyimpannya dalam repositori terkurasi untuk dipakai ulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0043 — Traceability | L2 (Apply / analytical)

- **EN Stem**: Three days before launching a payroll tax update, the release manager asks how many of the 120 approved requirements have actually been coded and UAT-verified versus deferred. Which traceability attribute answers this immediately?
- **ID Stem**: Tiga hari sebelum peluncuran pembaruan pajak gaji, manajer rilis menanyakan berapa banyak dari 120 kebutuhan yang disetujui telah selesai dikodekan dan terverifikasi UAT dibandingkan yang ditunda. Atribut ketertelusuran mana yang menjawabnya seketika?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Life Cycle Management — Trace Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The original interview recording timestamps from six months earlier. | **ID:** Stempel waktu rekaman wawancara awal dari enam bulan sebelumnya.
  - _Rationale EN_: Interview timestamps show elicitation history, not current implementation or UAT status.
  - _Rationale ID_: Stempel waktu wawancara menunjukkan riwayat elisitasi, bukan status kode dan UAT saat ini.
- [   ] `opt_1`: **EN:** The stakeholder’s job title listed in the RACI matrix. | **ID:** Jabatan pemangku kepentingan yang tercantum dalam matriks RACI.
  - _Rationale EN_: Job titles do not indicate whether a requirement passed UAT.
  - _Rationale ID_: Jabatan pemangku kepentingan tidak menunjukkan apakah kebutuhan sudah lolos UAT.
- [   ] `opt_2`: **EN:** The file size in megabytes of the exported PDF requirements document. | **ID:** Ukuran file dalam megabita dari dokumen PDF kebutuhan yang diekspor.
  - _Rationale EN_: PDF file size has zero correlation with implementation or verification completeness.
  - _Rationale ID_: Ukuran file PDF tidak memiliki kaitan dengan kelengkapan implementasi maupun verifikasi.
- [KEY] `opt_3`: **EN:** Requirement lifecycle status tags (Approved, Verified, Deferred). | **ID:** Atribut status siklus hidup (Approved, Verified, Deferred).
  - _Rationale EN_: Correct: Tracking lifecycle states per requirement ID gives instant, auditable release-readiness counts.
  - _Rationale ID_: Benar: Melacak status siklus hidup tiap ID kebutuhan memberi hitungan kesiapan rilis yang instan dan dapat diaudit.

- **Explanation (EN)**: Maintaining requirement status attributes (e.g., Proposed, Approved, Implemented, Verified, Deferred) enables accurate progress tracking and release go/no-go verification.
- **Explanation (ID)**: Memelihara atribut status kebutuhan (seperti Proposed, Approved, Implemented, Verified, Deferred) memungkinkan pelacakan kemajuan yang akurat dan verifikasi kesiapan rilis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0044 — Traceability | L4 (Evaluate / situational_judgment)

- **EN Stem**: An agile FinTech squad must satisfy banking auditors who demand proof linking every regulatory rule to code and tests, yet the team rejects maintaining a manual 500-row Excel RTM. How can the BA achieve compliance with minimal overhead?
- **ID Stem**: Skuad FinTech agile harus memenuhi auditor perbankan yang menuntut bukti tautan setiap aturan regulasi ke kode dan pengujian, namun tim menolak memelihara RTM Excel manual 500 baris. Bagaimana BA mencapai kepatuhan dengan beban minimal?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Organizational Considerations — Governance and Compliance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Link compliance IDs to epics, stories, pull requests, and automated tests in the tool. | **ID:** Tautkan ID kepatuhan ke epik, cerita, pull request, dan uji otomatis di alat kerja.
  - _Rationale EN_: Correct: Tool-native linking automates bi-directional audit trails as teams work.
  - _Rationale ID_: Benar: Penautan langsung di alat kerja mengotomatiskan jejak audit dua arah seiring tim bekerja.
- [   ] `opt_1`: **EN:** Tell banking auditors that agile teams are exempt from regulatory traceability. | **ID:** Beri tahu auditor perbankan bahwa tim agile dibebaskan dari ketertelusuran regulasi.
  - _Rationale EN_: Agile methods do not exempt regulated institutions from statutory audit requirements.
  - _Rationale ID_: Metode agile tidak membebaskan lembaga keuangan teregulasi dari kewajiban audit hukum.
- [   ] `opt_2`: **EN:** Hire two full-time clerks to copy-paste Jira tickets into Word tables daily. | **ID:** Rekrut dua staf penuh waktu untuk menyalin-tempel tiket Jira ke tabel Word setiap hari.
  - _Rationale EN_: Manual daily transcription creates lag, errors, and unnecessary overhead.
  - _Rationale ID_: Penyalinan manual harian memicu keterlambatan, kesalahan ketik, dan pemborosan biaya.
- [   ] `opt_3`: **EN:** Stop writing automated tests so fewer artifacts need to be linked. | **ID:** Berhenti menulis uji otomatis agar jumlah artefak yang perlu ditautkan berkurang.
  - _Rationale EN_: Removing automated tests degrades quality and fails audit verification standards.
  - _Rationale ID_: Menghentikan uji otomatis menurunkan mutu dan gagal memenuhi standar verifikasi audit.

- **Explanation (EN)**: In agile environments, traceability is kept lightweight and accurate by linking regulatory objectives, stories, code commits, and automated test results directly in the ALM/backlog tool.
- **Explanation (ID)**: Dalam lingkungan agile, ketertelusuran dijaga tetap ringan dan akurat dengan menautkan sasaran regulasi, user story, commit kode, dan hasil uji otomatis langsung di alat manajemen backlog.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0045 — Traceability | L3 (Analyze / analytical)

- **EN Stem**: Auditing an RTM before design freeze, you notice Business Objective BO-04 ("Support multi-currency tax invoices") has zero linked child requirements, while REQ-88 ("Animated 3D dashboard transitions") has no parent objective. What do these two findings indicate?
- **ID Stem**: Saat mengaudit RTM sebelum pembekuan desain, Anda mendapati Tujuan Bisnis BO-04 ("Mendukung faktur pajak multi-mata uang") tidak memiliki kebutuhan turunan sama sekali, sedangkan REQ-88 ("Transisi dasbor 3D animasi") tidak memiliki tujuan induk. Apa arti kedua temuan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Requirements Life Cycle Management — Trace Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** REQ-88 should be linked directly to BO-04 so both columns look populated. | **ID:** REQ-88 sebaiknya ditautkan langsung ke BO-04 agar kedua kolom tampak terisi.
  - _Rationale EN_: Forcing a false link between 3D animations and multi-currency tax corrupts traceability integrity.
  - _Rationale ID_: Memaksakan tautan palsu antara animasi 3D dan pajak multi-mata uang merusak integritas RTM.
- [KEY] `opt_1`: **EN:** BO-04 shows a scope gap; REQ-88 flags gold-plating. | **ID:** BO-04 celah cakupan; REQ-88 potensi fitur liar.
  - _Rationale EN_: Correct: Unlinked objectives reveal missing functionality, while orphan requirements signal unnecessary scope.
  - _Rationale ID_: Benar: Tujuan tanpa turunan mengungkap fungsi yang terlewat, sedangkan kebutuhan tanpa induk menandakan cakupan tidak perlu.
- [   ] `opt_2`: **EN:** BO-04 is ready for UAT testing; REQ-88 is a mandatory regulatory requirement. | **ID:** BO-04 sudah siap untuk pengujian UAT; REQ-88 adalah kebutuhan regulasi wajib.
  - _Rationale EN_: Without child requirements, BO-04 cannot be designed or tested, and REQ-88 lacks justification.
  - _Rationale ID_: Tanpa kebutuhan turunan, BO-04 belum bisa dirancang/diuji, dan REQ-88 tidak punya dasar bisnis.
- [   ] `opt_3`: **EN:** Both findings are normal in finalized baselines and require zero action. | **ID:** Kedua temuan tersebut normal dalam baseline final dan tidak memerlukan tindakan.
  - _Rationale EN_: Freezing design with missing objectives and orphan features guarantees value shortfalls.
  - _Rationale ID_: Membekukan desain dengan tujuan hilang dan fitur liar memastikan kegagalan pencapaian nilai.

- **Explanation (EN)**: RTM coverage checks catch two mirror defects: business objectives with no child requirements (scope omissions) and requirements with no parent objective (gold-plating).
- **Explanation (ID)**: Pemeriksaan cakupan RTM menangkap dua cacat cermin: tujuan bisnis tanpa kebutuhan turunan (cakupan terlewat) dan kebutuhan tanpa tujuan induk (fitur tambahan tidak berdasar).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0046 — Evaluation | L4 (Evaluate / quantitative)

- **EN Stem**: Ninety days after launching an automated parcel sorter, misrouted-package errors fell from a 4.0% baseline to 2.8% actual, compared against the Business Case target of 2.0%. How should the BA report Solution Evaluation performance?
- **ID Stem**: Sembilan puluh hari setelah peluncuran penyortir paket otomatis, kesalahan rute turun dari baseline 4,0% menjadi aktual 2,8%, dibandingkan target Business Case sebesar 2,0%. Bagaimana BA harus melaporkan kinerja Evaluasi Solusi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Measure Solution Performance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Complete project failure with 0% improvement requiring immediate system retirement. | **ID:** Kegagalan proyek total dengan perbaikan 0% yang menuntut penghentian sistem segera.
  - _Rationale EN_: A 30% error reduction delivers substantial value and warrants root-cause tuning rather than retirement.
  - _Rationale ID_: Penurunan kesalahan 30% memberi nilai signifikan dan layak dioptimalkan, bukan langsung dimatikan.
- [   ] `opt_1`: **EN:** 70% relative error reduction because 2.8 / 4.0 equals 0.70. | **ID:** Penurunan kesalahan relatif 70% karena 2,8 / 4,0 sama dengan 0,70.
  - _Rationale EN_: 2.8 / 4.0 = 70% is the remaining error proportion, not the 30% reduction.
  - _Rationale ID_: 2,8 / 4,0 = 70% adalah sisa proporsi kesalahan, bukan penurunan 30%.
- [KEY] `opt_2`: **EN:** 30% relative cut, still 0.8 points short of target. | **ID:** Turun 30% relatif, masih kurang 0,8 poin dari target.
  - _Rationale EN_: Correct: (4.0 − 2.8)/4.0 = 30% improvement, while 2.8% remains 0.8 points above the 2.0% goal.
  - _Rationale ID_: Benar: (4,0 − 2,8)/4,0 = perbaikan 30%, sementara 2,8% masih 0,8 poin di atas target 2,0%.
- [   ] `opt_3`: **EN:** 100% target achievement because 2.8% is lower than the 4.0% baseline. | **ID:** Pencapaian target 100% karena 2,8% sudah lebih rendah daripada baseline 4,0%.
  - _Rationale EN_: Improving over baseline does not equal meeting the 2.0% target threshold.
  - _Rationale ID_: Membaik dari kondisi awal belum berarti mencapai ambang target 2,0% yang dijanjikan.

- **Explanation (EN)**: Solution Evaluation measures actual performance against both the pre-project baseline and the Business Case target—quantifying the 30% gain while diagnosing why the remaining 0.8-point gap persists.
- **Explanation (ID)**: Evaluasi Solusi mengukur kinerja aktual terhadap baseline awal maupun target Business Case—mengkuantifikasi perbaikan 30% sekaligus menyelidiki sisa selisih 0,8 poin.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0047 — Evaluation | L3 (Analyze / situational_judgment)

- **EN Stem**: A new cloud CRM passed all UAT tests with zero defects, yet six months post-launch only 25% of sales reps log customer calls in it because monthly commission payouts still read from legacy Excel sheets. What does Solution Evaluation uncover?
- **ID Stem**: CRM cloud baru lolos seluruh uji UAT tanpa cacat, namun enam bulan pasca-peluncuran hanya 25% staf penjualan yang mencatat panggilan di dalamnya karena perhitungan komisi bulanan masih membaca file Excel lama. Apa yang diungkap Evaluasi Solusi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Assess Enterprise Limitations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A software coding defect requiring rewriting the CRM user interface from scratch. | **ID:** Cacat kode perangkat lunak yang menuntut penulisan ulang antarmuka CRM dari nol.
  - _Rationale EN_: The CRM passed UAT bug-free; rewriting the UI will not fix misaligned payroll incentives.
  - _Rationale ID_: CRM sudah lolos UAT tanpa bug; menulis ulang UI tidak memperbaiki insentif komisi yang keliru.
- [   ] `opt_1`: **EN:** Insufficient database RAM causing sales reps to avoid opening their browsers. | **ID:** Kapasitas RAM basis data kurang sehingga staf penjualan enggan membuka peramban.
  - _Rationale EN_: No performance defect was reported; reps actively choose Excel because commissions depend on it.
  - _Rationale ID_: Tidak ada keluhan kinerja sistem; staf memilih Excel karena komisi mereka bergantung pada file tersebut.
- [   ] `opt_2`: **EN:** Proof that CRM systems cannot be evaluated until five years after launch. | **ID:** Bukti bahwa sistem CRM baru dapat dievaluasi lima tahun setelah peluncuran.
  - _Rationale EN_: Waiting five years wastes investment; adoption barriers should be diagnosed and resolved promptly.
  - _Rationale ID_: Menunggu lima tahun memboroskan investasi; hambatan adopsi harus ditangani segera.
- [KEY] `opt_3`: **EN:** An enterprise limitation: misaligned commission incentives block CRM adoption. | **ID:** Keterbatasan organisasi: insentif komisi yang tidak selaras menghambat adopsi CRM.
  - _Rationale EN_: Correct: People follow reward systems; aligning commission reporting with CRM data removes the adoption barrier.
  - _Rationale ID_: Benar: Perilaku mengikuti sistem imbalan; menyelaraskan perhitungan komisi ke data CRM mengatasi hambatan adopsi.

- **Explanation (EN)**: Assess Enterprise Limitations examines organizational factors—policies, incentives, culture, and workflows—that prevent a technically sound solution from delivering expected business value.
- **Explanation (ID)**: Menilai Keterbatasan Organisasi memeriksa faktor non-teknis—kebijakan, insentif, budaya, dan alur kerja—yang menghambat solusi teknis yang baik menghasilkan nilai bisnis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0048 — Evaluation | L3 (Analyze / situational_judgment)

- **EN Stem**: One month after launching a redesigned checkout flow, total orders fell 12%. Before funding an emergency checkout redesign, the BA checks analytics and discovers checkout completion rate actually rose from 68% to 79%, while site traffic dropped due to a rival’s holiday sale. What does this show?
- **ID Stem**: Satu bulan setelah meluncurkan alur checkout baru, total pesanan turun 12%. Sebelum mendanai desain ulang darurat, BA memeriksa analitik dan menemukan rasio penyelesaian checkout justru naik dari 68% ke 79%, sementara trafik turun akibat promo pesaing. Apa yang ditunjukkan temuan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Analyze Performance Measures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Checkout lift held; external traffic caused the drop. | **ID:** Konversi checkout naik; trafik eksternal turun.
  - _Rationale EN_: Correct: Isolating solution-specific metrics (68%→79% conversion) prevents blaming a working solution for external competition.
  - _Rationale ID_: Benar: Memisahkan metrik khusus solusi (konversi 68%→79%) mencegah penyalahan solusi atas persaingan pasar luar.
- [   ] `opt_1`: **EN:** The checkout flow failed completely and must be rolled back to the 68% design. | **ID:** Alur checkout gagal total dan harus dikembalikan ke desain lama berkonversi 68%.
  - _Rationale EN_: Rolling back to a lower-converting checkout would worsen total orders further.
  - _Rationale ID_: Kembali ke desain lama berkonversi 68% justru akan memperburuk penurunan pesanan.
- [   ] `opt_2`: **EN:** Analytics conversion rates are irrelevant when raw order totals decline. | **ID:** Rasio konversi analitik tidak relevan apabila total pesanan mentah menurun.
  - _Rationale EN_: Controlled funnel metrics are essential to isolate true solution performance.
  - _Rationale ID_: Metrik corong konversi justru krusial untuk mengisolasi kinerja nyata dari solusi yang dibangun.
- [   ] `opt_3`: **EN:** Developers introduced a silent bug that blocked rival holiday shoppers. | **ID:** Pengembang memasukkan bug tersembunyi yang menghalangi pembeli promo pesaing.
  - _Rationale EN_: External competitor promotions explain top-of-funnel traffic shifts, not a checkout bug.
  - _Rationale ID_: Promo pesaing menjelaskan penurunan kunjungan hulu, bukan bug di halaman checkout.

- **Explanation (EN)**: Solution Evaluation separates internal solution performance (e.g., funnel conversion rate) from external confounding variables (competitor promos, seasonality) before recommending product changes.
- **Explanation (ID)**: Evaluasi Solusi memisahkan kinerja internal solusi (seperti rasio konversi corong) dari variabel luar (promo pesaing, musiman) sebelum merekomendasikan perubahan produk.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0049 — Evaluation | L4 (Evaluate / situational_judgment)

- **EN Stem**: Annual evaluation of a 15-year-old warehouse billing module shows maintenance patches now cost $420,000/year, manual workarounds add 1,200 staff hours, and vendor support ends next year. Which recommendation best aligns with Solution Evaluation?
- **ID Stem**: Evaluasi tahunan modul penagihan gudang berumur 15 tahun menunjukkan biaya tambalan pemeliharaan mencapai $420.000/tahun, jalan pintas manual menyita 1.200 jam staf, dan dukungan vendor berakhir tahun depan. Rekomendasi mana yang paling sesuai dengan Evaluasi Solusi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Recommend Actions to Increase Solution Value | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hide the $420,000 patch cost from executive reviews to avoid starting a new project. | **ID:** Sembunyikan biaya tambalan $420.000 dari tinjauan eksekutif agar tidak memicu proyek baru.
  - _Rationale EN_: Concealing rising operational drag violates transparent value governance.
  - _Rationale ID_: Menyembunyikan beban operasional yang meningkat melanggar tata kelola nilai yang transparan.
- [KEY] `opt_1`: **EN:** Initiate a Business Case to retire and replace the aging module before support ends. | **ID:** Mulai Business Case untuk memensiunkan dan mengganti modul usang sebelum dukungan berakhir.
  - _Rationale EN_: Correct: Escalating TCO, manual workarounds, and end-of-life risk justify planned replacement.
  - _Rationale ID_: Benar: Lonjakan biaya pemeliharaan, kerja manual, dan akhir dukungan vendor membenarkan rencana penggantian.
- [   ] `opt_2`: **EN:** Keep paying $420,000/year indefinitely because the module already passed UAT years ago. | **ID:** Terus bayar $420.000/tahun selamanya karena modul sudah lolos UAT bertahun-tahun lalu.
  - _Rationale EN_: Past UAT success does not justify unsustainable ongoing Total Cost of Ownership.
  - _Rationale ID_: Keberhasilan UAT masa lalu tidak membenarkan biaya kepemilikan tahunan yang tidak ekonomis.
- [   ] `opt_3`: **EN:** Delete all manual workarounds immediately without providing a replacement workflow. | **ID:** Hapus seluruh jalan pintas manual seketika tanpa menyediakan alur kerja pengganti.
  - _Rationale EN_: Removing workarounds before replacement halts warehouse billing operations.
  - _Rationale ID_: Menghapus jalan pintas sebelum ada pengganti akan melumpuhkan operasi penagihan gudang.

- **Explanation (EN)**: Recommend Actions to Increase Solution Value evaluates whether to tune, expand, retire, or replace an existing solution based on Total Cost of Ownership, risk, and realized value.
- **Explanation (ID)**: Merekomendasikan Tindakan Peningkatan Nilai Solusi menilai apakah solusi perlu disempurnakan, diperluas, dipensiunkan, atau diganti berdasarkan biaya kepemilikan, risiko, dan nilai nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-PBA-0050 — Evaluation | L2 (Apply / situational_judgment)

- **EN Stem**: A retail product team wants $300,000 to build a full AI outfit-recommender engine, yet nobody knows if mobile shoppers will engage with it. How should the BA structure Solution Evaluation before committing the full budget?
- **ID Stem**: Tim produk ritel meminta $300.000 untuk membangun mesin rekomendasi pakaian AI penuh, padahal belum ada bukti apakah pembeli ponsel akan menggunakannya. Bagaimana BA harus menyusun Evaluasi Solusi sebelum mengucurkan seluruh anggaran?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Delivering in an Agile Environment — Frequent Verification and Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rely solely on internal employee opinions during a Friday lunch poll. | **ID:** Andalkan semata-mata pendapat karyawan internal melalui jajak pendapat makan siang Jumat.
  - _Rationale EN_: Internal employee polls rarely predict external shopper conversion behavior.
  - _Rationale ID_: Pendapat internal karyawan jarang mencerminkan perilaku belanja konsumen nyata.
- [   ] `opt_1`: **EN:** Skip telemetry tracking so the AI engine runs without privacy consent banners. | **ID:** Lewati pelacakan telemetri agar mesin AI berjalan tanpa spanduk persetujuan privasi.
  - _Rationale EN_: Disabling telemetry makes it impossible to evaluate whether the feature delivers value.
  - _Rationale ID_: Menghilangkan telemetri membuat tim tidak dapat mengevaluasi apakah fitur benar-benar memberi nilai.
- [KEY] `opt_2`: **EN:** Run a controlled A/B test on a lightweight MVP to measure click-through lift first. | **ID:** Jalankan uji A/B terkendali pada MVP ringan untuk mengukur kenaikan klik lebih dulu.
  - _Rationale EN_: Correct: Empirical A/B testing validates user behavior and ROI hypotheses cheaply before scaling.
  - _Rationale ID_: Benar: Uji A/B empiris memvalidasi perilaku pengguna dan hipotesis ROI secara hemat sebelum ekspansi penuh.
- [   ] `opt_3`: **EN:** Build the entire $300,000 AI engine first and survey users two years later. | **ID:** Bangun seluruh mesin AI $300.000 lebih dulu lalu survei pengguna dua tahun kemudian.
  - _Rationale EN_: Full upfront investment without hypothesis validation risks $300k in unused features.
  - _Rationale ID_: Investasi penuh di awal tanpa validasi hipotesis berisiko membuang $300k pada fitur tak terpakai.

- **Explanation (EN)**: Agile Solution Evaluation pairs Minimum Viable Products (MVPs) with controlled A/B experiments and telemetry to validate value assumptions early and guide build-or-pivot decisions.
- **Explanation (ID)**: Evaluasi Solusi Agile memadukan Minimum Viable Product (MVP) dengan eksperimen A/B terkendali dan telemetri untuk memvalidasi asumsi nilai sejak dini sebelum ekspansi penuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

