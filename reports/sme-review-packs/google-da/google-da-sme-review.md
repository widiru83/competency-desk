# SME Offline Review Sheet — GOOGLE-DA (v1.2.0)

- **Generated**: `2026-12-24T06:16:57.057Z`
- **Package Version**: `v1.2.0`
- **Package SHA-256**: `63f824bce29a37169625d8b5a12fc2d695a2b7232241cc8858a701f466317301`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## GOOGLE-DA-0001 — strategy_needs | L1 (Understand / conceptual)

- **EN Stem**: A fitness app director emails the analytics team: "Why are subscribers leaving, and how do we improve retention?" Which reformulation applies the SMART framework effectively before querying warehouse logs?
- **ID Stem**: Seorang direktur aplikasi kebugaran mengirim email ke tim analitik: "Mengapa pelanggan berhenti, dan bagaimana meningkatkan retensi?" Perumusan ulang mana yang menerapkan kerangka SMART secara efektif sebelum mengekstrak log data?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Analytics Framing — Business Problem & SMART Scoping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** How can product managers build more engaging social challenges to double brand loyalty everywhere? | **ID:** Bagaimana manajer produk dapat membuat tantangan sosial lebih menarik demi menggandakan loyalitas merek di semua wilayah?
  - _Rationale EN_: Assumes a pre-selected solution ("social challenges") and lacks specific measurable timeframe or cohort bounds.
  - _Rationale ID_: Sudah mengasumsikan solusi tertentu dan tidak memiliki batas waktu maupun ukuran kuantitatif yang jelas.
- [   ] `opt_1`: **EN:** What is the all-time global cancellation count across every free and paid mobile installation since launch? | **ID:** Berapa total jumlah pembatalan global sepanjang masa di seluruh instalasi gratis maupun berbayar sejak peluncuran?
  - _Rationale EN_: Aggregating mixed free/paid historical counts is too broad to isolate actionable subscriber retention drivers.
  - _Rationale ID_: Menggabungkan total historis akun gratis dan berbayar terlalu luas untuk menemukan pemicu tindakan retensi.
- [   ] `opt_2`: **EN:** Why do competitors charge lower monthly fees than our current standard subscription tier? | **ID:** Mengapa kompetitor mematok tarif bulanan lebih murah dibanding paket langganan standar kita saat ini?
  - _Rationale EN_: Shifts prematurely into competitor pricing assumptions outside internal churn behavior data.
  - _Rationale ID_: Beralih terlalu dini ke asumsi harga pesaing di luar bukti perilaku pembatalan internal.
- [KEY] `opt_3`: **EN:** Which onboarding features completed in Week 1 correlate with 90-day renewal among Q1–Q2 paid cohorts? | **ID:** Fitur onboarding mana di Minggu ke-1 yang berkorelasi dengan perpanjangan 90 hari pada kohort berbayar Q1–Q2?
  - _Rationale EN_: Correct: Specifies target cohort, timeframe, measurable outcome (90-day renewal), and actionable Week-1 onboarding levers.
  - _Rationale ID_: Benar: Menetapkan kohort, rentang waktu, metrik terukur (perpanjangan 90 hari), serta pemicu onboarding yang dapat ditindaklanjuti.

- **Explanation (EN)**: In the Ask phase of data analytics, SMART questions anchor scope: targeting Week-1 feature completion against 90-day renewal in Q1–Q2 cohorts ensures measurable, action-oriented, time-bound analysis.
- **Explanation (ID)**: Pada tahap Ask analitik data, pertanyaan SMART membatasi ruang lingkup secara tajam: mengaitkan penggunaan fitur Minggu ke-1 dengan perpanjangan 90 hari di kohort Q1–Q2 menghasilkan analisis yang terukur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0002 — strategy_needs | L2 (Apply / analytical)

- **EN Stem**: An online ticketing platform notices sudden overnight spikes in failed checkout attempts originating from three newly registered IP blocks, far outside historical hourly norms. Which analytical problem type best frames this investigation?
- **ID Stem**: Sebuah platform tiket daring mendapati lonjakan mendadak kegagalan checkout di tengah malam dari tiga blok IP baru, jauh di luar pola jam historis normal. Jenis masalah analitik mana yang paling tepat membingkai investigasi ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Analytics Problem Framing — Diagnostic & Anomaly Inquiry | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Spotting something unusual (anomaly detection versus baseline failure rates). | **ID:** Mengenali kejadian tak biasa (deteksi anomali terhadap pola kegagalan per jam normal).
  - _Rationale EN_: Correct: Sudden out-of-norm spikes in checkout failures represent anomaly detection rather than long-term forecasting.
  - _Rationale ID_: Benar: Lonjakan tiba-tiba di luar pola normal termasuk kategori mendeteksi anomali dibanding peramalan jangka panjang.
- [   ] `opt_1`: **EN:** Categorizing things (assigning customers into predefined demographic loyalty tiers). | **ID:** Mengkategorikan entitas (mengelompokkan pelanggan ke tingkatan loyalitas demografis baku).
  - _Rationale EN_: The goal is isolating abnormal bot/fraud bursts, not tagging known demographic buckets.
  - _Rationale ID_: Tujuannya mengisolasi lonjakan abnormal, bukan memberi label segmen loyalitas pelanggan.
- [   ] `opt_2`: **EN:** Identifying themes (grouping open-ended customer support narratives by sentiment). | **ID:** Mengidentifikasi tema (mengelompokkan narasi keluhan dukungan pelanggan berdasarkan sentimen).
  - _Rationale EN_: Server checkout failure telemetry is structured event volume, not qualitative text theme coding.
  - _Rationale ID_: Telemetri kegagalan checkout adalah volume peristiwa terstruktur, bukan pengkodean tema teks kualitatif.
- [   ] `opt_3`: **EN:** Making predictions (forecasting annual holiday concert ticket demand next December). | **ID:** Membuat prediksi (meramalkan permintaan tahunan tiket konser liburan Desember mendatang).
  - _Rationale EN_: Investigating an active abnormal spike diagnoses current deviation rather than projecting seasonal sales.
  - _Rationale ID_: Menyelidiki lonjakan abnormal saat ini mendiagnosis penyimpangan berjalan, bukan memproyeksikan penjualan tahun depan.

- **Explanation (EN)**: Recognizing the analytical problem type—spotting something unusual—guides the analyst toward baseline control bounds, hourly z-scores, and IP segmentation rather than seasonal forecasting models.
- **Explanation (ID)**: Mengenali tipe masalah analitik—mendeteksi kejadian tak biasa—mengarahkan analis memakai batas kontrol historis dan segmentasi IP dibanding model peramalan musiman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0003 — strategy_needs | L1 (Understand / situational_judgment)

- **EN Stem**: Halfway through a two-week shipping-delay study for Java warehouses, operations leads start asking for Sumatra route weather modeling and supplier contract renegotiation tables. What upfront Ask-phase artifact prevents this mid-stream drift?
- **ID Stem**: Di tengah studi keterlambatan pengiriman dua minggu untuk gudang di Jawa, pimpinan operasional mulai meminta pemodelan cuaca rute Sumatra dan tabel negosiasi kontrak pemasok. Artefak tahap Ask mana yang mencegah pelebaran tugas mendadak ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance & Analytics Scoping — Scope of Work | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A Slack channel pinning daily SQL query snippets posted by each regional warehouse manager. | **ID:** Kanal obrolan yang menyematkan potongan kueri SQL harian kiriman tiap manajer gudang wilayah.
  - _Rationale EN_: Ad-hoc chat logs invite unstructured requests rather than enforcing agreed scope boundaries.
  - _Rationale ID_: Log obrolan lepas justru memicu permintaan tak terstruktur alih-alih menjaga batas ruang lingkup.
- [KEY] `opt_1`: **EN:** A signed Scope of Work listing deliverables, datasets, milestones, and explicit exclusions. | **ID:** Scope of Work tertulis berisi hasil, dataset, tonggak, dan pengecualian di luar cakupan.
  - _Rationale EN_: Correct: Documenting deliverables and explicit exclusions aligns expectations before extraction begins.
  - _Rationale ID_: Benar: Mendokumentasikan keluaran dan pengecualian sejak awal menyelaraskan ekspektasi sebelum pengolahan data.
- [   ] `opt_2`: **EN:** A database entity diagram listing every table schema available across the corporate warehouse. | **ID:** Diagram entitas basis data yang mendaftar seluruh skema tabel yang tersedia di gudang data perusahaan.
  - _Rationale EN_: Schema diagrams list technical tables but do not set delivery timelines or exclude unrelated regions.
  - _Rationale ID_: Diagram skema hanya memetakan struktur tabel teknis tanpa membatasi ruang lingkup atau tenggat analisis.
- [   ] `opt_3`: **EN:** An exploratory histogram summarizing historical delivery durations across all islands since 2018. | **ID:** Histogram eksploratif yang merangkum durasi pengiriman historis di seluruh pulau sejak 2018.
  - _Rationale EN_: Charts are analytical outputs produced after scope agreement, not scoping agreements themselves.
  - _Rationale ID_: Grafik adalah hasil analisis setelah ruang lingkup disepakati, bukan kontrak batasan kerja.

- **Explanation (EN)**: Defining a structured Scope of Work (SoW) during Ask establishes timeline, milestone reviews, dataset boundaries, and formal out-of-scope items so new requests become sequenced Phase 2 work.
- **Explanation (ID)**: Menyusun Scope of Work (SoW) pada tahap Ask menetapkan jadwal, tonggak tinjauan, dataset yang dicakup, serta hal di luar ruang lingkup agar permintaan baru dijadwalkan terpisah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0004 — strategy_needs | L1 (Understand / conceptual)

- **EN Stem**: Clickstream logs confirm 38% of mobile grocery shoppers abandon checkout on the delivery-slot screen, yet pricing and delivery fees stayed unchanged. Why should the analyst add qualitative exit prompts rather than running deeper click counts alone?
- **ID Stem**: Log klik mengonfirmasi 38% pembeli aplikasi belanja harian berhenti di layar pilih jam kirim, padahal harga dan ongkos kirim tidak berubah. Mengapa analis perlu menambah survei keluar kualitatif alih-alih hanya menghitung klik lebih rinci?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality & Inquiry — Quantitative vs Qualitative Evidence | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Database timestamps lose millisecond accuracy during peak evening grocery checkouts. | **ID:** Stempel waktu basis data kehilangan akurasi milidetik saat jam sibuk belanja malam hari.
  - _Rationale EN_: Clickstream precision is unrelated to understanding human motivation behind abandonment.
  - _Rationale ID_: Ketelitian milidetik log server tidak menjelaskan alasan psikologis atau praktis pengguna membatalkan pesanan.
- [   ] `opt_1`: **EN:** Open-ended text fields eliminate the need to store structured transaction amounts in SQL tables. | **ID:** Kolom teks terbuka meniadakan keharusan menyimpan nominal transaksi terstruktur di tabel SQL.
  - _Rationale EN_: Structured numeric tables remain essential alongside qualitative text categorization.
  - _Rationale ID_: Data numerik terstruktur tetap wajib dipelihara bersama kategori teks kualitatif.
- [KEY] `opt_2`: **EN:** Quantitative logs show where abandonment happens; qualitative responses explain why. | **ID:** Log kuantitatif menunjukkan di mana pengguna berhenti; data kualitatif menjelaskan alasannya.
  - _Rationale EN_: Correct: Mixing numbers (what/how much) with qualitative feedback (why) surfaces hidden motivations.
  - _Rationale ID_: Benar: Menggabungkan angka (apa/seberapa besar) dengan umpan balik kualitatif (mengapa) mengungkap akar penyebab.
- [   ] `opt_3`: **EN:** Qualitative surveys replace statistical significance tests whenever sample sizes exceed ten thousand sessions. | **ID:** Survei kualitatif menggantikan uji signifikansi statistik setiap kali jumlah sesi melampaui sepuluh ribu.
  - _Rationale EN_: Qualitative inquiry complements rather than replaces quantitative measurement.
  - _Rationale ID_: Pendekatan kualitatif melengkapi pengukuran kuantitatif, bukan menggantikan uji statistik.

- **Explanation (EN)**: Quantitative logs pinpoint *where* and *how often* drop-offs occur; qualitative open-ended feedback uncovers *why* (for instance, desired evening delivery windows appearing grayed out).
- **Explanation (ID)**: Data kuantitatif menandai *di mana* dan *seberapa sering* pengguna berhenti, sedangkan masukan kualitatif menyingkap *mengapa* (misalnya slot pengiriman sore selalu habis).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0005 — strategy_needs | L3 (Analyze / analytical)

- **EN Stem**: An enterprise HR SaaS sells annual contracts, so Customer Success learns about churn only after 12 months when invoices go unpaid. Which indicator acts as a valid early leading metric predictive of renewal?
- **ID Stem**: Penyedia SaaS SDM menjual kontrak tahunan sehingga tim Customer Success baru mengetahui pembatalan setelah 12 bulan saat faktur tidak diperpanjang. Indikator mana yang berfungsi sebagai metrik pendahulu (leading metric) yang memprediksi perpanjangan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Management & KPI Design — Leading vs Lagging Indicators | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Gross annual recurring revenue booked at the end of the prior fiscal year. | **ID:** Pendapatan berulang tahunan kotor yang dibukukan pada akhir tahun buku sebelumnya.
  - _Rationale EN_: Prior-year revenue is a retrospective lagging metric, not an early risk signal.
  - _Rationale ID_: Pendapatan tahun lalu merupakan metrik tertinggal (lagging) yang baru terlihat setelah periode selesai.
- [   ] `opt_1`: **EN:** Total historical support tickets closed since the company was founded five years ago. | **ID:** Akumulasi total tiket dukungan yang ditutup sejak perusahaan berdiri lima tahun lalu.
  - _Rationale EN_: Cumulative all-time ticket volume reflects company age rather than current account health.
  - _Rationale ID_: Total kumulatif sepanjang masa mencerminkan usia perusahaan, bukan kesehatan akun aktif saat ini.
- [   ] `opt_2`: **EN:** Quarterly statutory tax write-offs recorded by the corporate accounting department. | **ID:** Penghapusan pajak kuartalan yang dicatat oleh departemen akuntansi perusahaan.
  - _Rationale EN_: Internal accounting adjustments do not forecast customer SaaS usage or renewal risk.
  - _Rationale ID_: Penyesuaian pembukuan internal tidak memprediksi tingkat pemakaian maupun risiko berhenti pelanggan.
- [KEY] `opt_3`: **EN:** Weekly active manager logins and payroll-run completion in the customer’s first 45 days. | **ID:** Login mingguan manajer dan penyelesaian penggajian dalam 45 hari pertama pelanggan.
  - _Rationale EN_: Correct: Early product adoption behavior precedes and predicts annual contract renewal months later.
  - _Rationale ID_: Benar: Perilaku adopsi awal mencerminkan keterikatan nilai yang memprediksi perpanjangan kontrak tahunan.

- **Explanation (EN)**: Leading metrics (like 45-day active payroll adoption) move early enough for intervention, whereas annual churn is a lagging metric measured only after the opportunity to save the account has passed.
- **Explanation (ID)**: Leading metric (seperti adopsi penggajian 45 hari pertama) memberi sinyal dini untuk intervensi, sedangkan churn tahunan adalah lagging metric yang baru terukur setelah kontrak berakhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0006 — strategy_needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: Ahead of a quarterly board review, Marketing reports 140,000 "Active Customers" (anyone opening an app notification in 90 days), while Finance reports 62,000 "Active Customers" (accounts billed in 30 days). How should the data analyst resolve this conflict before building the executive view?
- **ID Stem**: Menjelang rapat dewan kuartalan, Pemasaran melaporkan 140.000 "Pelanggan Aktif" (membuka notifikasi dalam 90 hari), sementara Keuangan melaporkan 62.000 "Pelanggan Aktif" (tertagih dalam 30 hari). Bagaimana analis data menyelesaikan perbedaan ini sebelum menyusun tampilan eksekutif?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Metadata & Business Glossary — Canonical Metric Definitions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Align a shared glossary (e.g., Engaged Users vs Billed Customers) and document its formulas. | **ID:** Selaraskan definisi kamus bisnis (mis. Pengguna Terlibat vs Pelanggan Tertagih) dan catat rumusnya.
  - _Rationale EN_: Correct: Explicit distinct names and documented definitions prevent board confusion without discarding either team’s perspective.
  - _Rationale ID_: Benar: Nama terpisah dan definisi terdokumentasi mencegah kebingungan direksi tanpa menghilangkan kebutuhan masing-masing tim.
- [   ] `opt_1`: **EN:** Average Marketing and Finance totals to display a single compromise figure of 101,000 Active Customers. | **ID:** Rata-ratakan angka Pemasaran dan Keuangan untuk menampilkan satu angka kompromi sebesar 101.000 Pelanggan Aktif.
  - _Rationale EN_: Averaging incompatible definitions invents a meaningless metric with zero analytical validity.
  - _Rationale ID_: Merata-ratakan dua definisi berbeda menciptakan angka fiktif tanpa arti bisnis.
- [   ] `opt_2`: **EN:** Use Finance’s 62,000 figure silently under the generic label without informing Marketing. | **ID:** Gunakan angka Keuangan 62.000 secara diam-diam di bawah label umum tanpa memberi tahu Pemasaran.
  - _Rationale EN_: Silent substitution causes distrust when Marketing compares campaign numbers against board slides.
  - _Rationale ID_: Penggantian sepihak memicu ketidakpercayaan saat tim Pemasaran membandingkan angka kampanye.
- [   ] `opt_3`: **EN:** Exclude active-customer counts entirely and show only raw page-view volume. | **ID:** Hapus metrik jumlah pelanggan aktif sepenuhnya dan tampilkan volume kunjungan halaman mentah saja.
  - _Rationale EN_: Dropping a core executive KPI avoids solving the semantic governance gap.
  - _Rationale ID_: Menghilangkan KPI inti menghindari tanggung jawab menyelaraskan definisi data bisnis.

- **Explanation (EN)**: Per DAMA-DMBOK2 Business Glossary governance, identical labels with conflicting SQL filters destroy executive trust. Separating clearly named metrics (`Monthly Billed Accounts` vs `90-Day App Engaged Users`) preserves analytical integrity.
- **Explanation (ID)**: Menurut tata kelola glosarium DAMA-DMBOK2, satu nama metrik dengan filter SQL berbeda merusak kredibilitas laporan. Memisahkan nama metrik secara eksplisit menjaga kejelasan keputusan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0007 — strategy_needs | L2 (Analyze / conceptual)

- **EN Stem**: A product sponsor asks an analyst to "pull metrics proving our redesigned dark-mode homepage boosted sales last month." How should the analyst reframe this request to prevent confirmation bias?
- **ID Stem**: Seorang sponsor produk meminta analis "menarik metrik yang membuktikan beranda mode gelap baru mendongkrak penjualan bulan lalu." Bagaimana analis membingkai ulang permintaan ini untuk mencegah bias konfirmasi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Analytical Objectivity — Hypothesis Framing & Bias Mitigation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Send a leading survey asking visitors how much faster the sleek new dark mode feels. | **ID:** Kirim survei mengarah yang menanyakan seberapa jauh lebih cepat tampilan mode gelap baru tersebut.
  - _Rationale EN_: Leading wording primes respondents toward agreement and yields biased feedback.
  - _Rationale ID_: Pertanyaan mengarah menggiring responden agar setuju sehingga menghasilkan umpan balik bias.
- [KEY] `opt_1`: **EN:** Evaluate conversion and revenue for exposed vs control cohorts, testing for any lift direction. | **ID:** Evaluasi konversi dan pendapatan kelompok uji vs kontrol; uji arah kenaikan, stagnasi, atau penurunan.
  - _Rationale EN_: Correct: Objective hypothesis testing checks whether an effect exists in either direction instead of cherry-picking proof.
  - _Rationale ID_: Benar: Pengujian hipotesis objektif memeriksa dampak ke arah mana pun alih-alih mencari data pembenaran.
- [   ] `opt_2`: **EN:** Filter the dataset strictly to weekend power users where dark-mode conversion happened to rise by 4%. | **ID:** Saring dataset khusus pada pengguna aktif akhir pekan di mana konversi mode gelap kebetulan naik 4%.
  - _Rationale EN_: Post-hoc cherry-picking of favorable slices is classic confirmation bias.
  - _Rationale ID_: Memilah segmen yang kebetulan menguntungkan saja adalah bentuk nyata bias konfirmasi.
- [   ] `opt_3`: **EN:** Run an unsegmented before-and-after comparison comparing December holiday sales against November. | **ID:** Jalankan perbandingan sebelum-dan-sesudah tanpa segmentasi antara penjualan liburan Desember melawan November.
  - _Rationale EN_: Comparing November to December conflates seasonal holiday surges with the UI redesign.
  - _Rationale ID_: Membandingkan November ke Desember mencampurkan efek musiman liburan dengan dampak desain ulang.

- **Explanation (EN)**: Objective inquiry tests falsifiable hypotheses fairly across randomized or matched control groups without presupposing success or selectively filtering favorable timeframes.
- **Explanation (ID)**: Penyelidikan objektif menguji hipotesis secara adil pada kelompok kontrol dan perlakuan tanpa memaksakan hasil positif atau memilih potongan waktu yang menguntungkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0008 — strategy_needs | L2 (Apply / quantitative)

- **EN Stem**: An e-commerce team pilots a customer satisfaction survey with `n = 100` random buyers and observes a ±10% margin of error at 95% confidence (`ME ≈ 1 / sqrt(n)`). To tighten the margin of error down to ±5% at the same 95% confidence level, how many buyers must be sampled?
- **ID Stem**: Tim e-commerce menguji survei kepuasan pelanggan pada `n = 100` pembeli acak dan memperoleh margin kesalahan ±10% pada tingkat keyakinan 95% (`ME ≈ 1 / sqrt(n)`). Untuk memperketat margin kesalahan menjadi ±5% pada tingkat keyakinan yang sama, berapa jumlah responden yang diperlukan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Statistical Sampling & Survey Precision — Sample Size Scaling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 1,000 buyers (10× the sample size is required per 5-point reduction). | **ID:** 1.000 pembeli (ukuran sampel 10× lipat dibutuhkan tiap penurunan 5 poin).
  - _Rationale EN_: n = 1,000 yields ~3.2% ME, oversizing the survey beyond what ±5% requires.
  - _Rationale ID_: n = 1.000 menghasilkan ME ~3,2%, melebihi kebutuhan target ±5%.
- [   ] `opt_1`: **EN:** 150 buyers (adding 50% more respondents offsets half the error). | **ID:** 150 pembeli (menambah 50% responden memangkas separuh kesalahan).
  - _Rationale EN_: n = 150 reduces margin of error only slightly to ~8.2%.
  - _Rationale ID_: n = 150 hanya menurunkan margin kesalahan sedikit menjadi sekitar 8,2%.
- [KEY] `opt_2`: **EN:** 400 buyers (4× the sample size cuts the margin of error in half). | **ID:** 400 pembeli (ukuran sampel 4× lipat memotong separuh margin kesalahan).
  - _Rationale EN_: Correct: Since ME ≈ 1 / sqrt(n), cutting ME from 10% (1/10) to 5% (1/20) requires sqrt(n) = 20, so n = 20² = 400.
  - _Rationale ID_: Benar: Karena ME ≈ 1 / sqrt(n), menurunkan ME dari 10% (1/10) menjadi 5% (1/20) menuntut sqrt(n) = 20, atau n = 400.
- [   ] `opt_3`: **EN:** 200 buyers (2× the sample size halves the margin of error). | **ID:** 200 pembeli (ukuran sampel 2× lipat memotong separuh margin kesalahan).
  - _Rationale EN_: Assumes linear scaling rather than inverse square-root scaling; n = 200 yields ME ≈ 7.1%, not 5%.
  - _Rationale ID_: Mengira hubungan bersifat linear padahal berbanding terbalik dengan akar kuadrat; n = 200 hanya memberi ME ≈ 7,1%.

- **Explanation (EN)**: Because standard error decreases proportionally to `1 / sqrt(n)`, halving the margin of error from ±10% (`1 / sqrt(100) = 0.10`) to ±5% (`0.05`) requires quadrupling the sample size to `n = 400` (`1 / sqrt(400) = 0.05`).
- **Explanation (ID)**: Karena galat baku berbanding terbalik dengan `1 / sqrt(n)`, memperkecil margin kesalahan separuhnya dari ±10% menjadi ±5% membutuhkan sampel empat kali lipat, yaitu `n = 400` (`1 / sqrt(400) = 0,05`).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0009 — strategy_needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: A consumer electronics importer is planning Q3 inventory just days after a new 25% import tariff goes into effect. A junior analyst proposes feeding five years of pre-tariff monthly sales straight into a trend average. Why is domain adjustment essential alongside historical data?
- **ID Stem**: Seorang importir elektronik merencanakan persediaan Q3 beberapa hari setelah tarif impor baru 25% diberlakukan. Analis junior mengusulkan memasukkan rata-rata tren penjualan lima tahun pra-tarif mentah-mentah. Mengapa pertimbangan konteks domain tetap krusial bersama data historis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data-Driven Decision Making — Contextual Validity & External Shocks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Five-year datasets exceed standard spreadsheet row limits when averaged by month. | **ID:** Dataset lima tahun melampaui batas baris spreadsheet standar saat dirata-ratakan per bulan.
  - _Rationale EN_: 60 monthly rows easily fit in any spreadsheet; the flaw is structural economic break, not file capacity.
  - _Rationale ID_: Enam puluh baris bulanan sangat ringan; masalahnya adalah perubahan struktur tarif, bukan kapasitas alat.
- [   ] `opt_1`: **EN:** Historical trend averages should be replaced purely by executive intuition whenever tax rates change. | **ID:** Rata-rata tren historis harus diganti sepenuhnya dengan intuisi eksekutif setiap kali tarif pajak berubah.
  - _Rationale EN_: Discarding baseline seasonality data throws away useful signal; the goal is pairing baseline data with elasticity scenarios.
  - _Rationale ID_: Membuang data musiman historis menghilangkan sinyal dasar; yang tepat adalah memadukan data dengan skenario.
- [   ] `opt_2`: **EN:** Import tariffs only affect financial accounting statements rather than consumer unit demand. | **ID:** Tarif impor hanya memengaruhi laporan akuntansi keuangan, bukan permintaan unit konsumen.
  - _Rationale EN_: Tariff pass-through alters retail prices and directly shifts unit demand.
  - _Rationale ID_: Kenaikan tarif mengubah harga jual eceran yang langsung menekan volume permintaan.
- [KEY] `opt_3`: **EN:** Historical sales lack tariff-driven price-elasticity shocks, so scenario sensitivity bounds are needed. | **ID:** Penjualan historis belum memuat guncangan elastisitas harga tarif 25%, sehingga perlu skenario sensitivitas.
  - _Rationale EN_: Correct: Structural policy shifts break stationary historical assumptions; combining data with domain elasticity adjustments improves decisions.
  - _Rationale ID_: Benar: Perubahan regulasi memutus asumsi kestabilan historis sehingga data perlu dipadukan dengan skenario sensitivitas harga.

- **Explanation (EN)**: Sound analytical judgment pairs empirical historical patterns (like seasonal demand curves) with domain awareness of external shocks (like new tariffs) via sensitivity scenarios rather than naive extrapolation.
- **Explanation (ID)**: Pertimbangan analitik yang matang memadukan pola historis (seperti kurva musiman) dengan konteks guncangan eksternal (seperti tarif baru) melalui analisis skenario, bukan ekstrapolasi buta.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0010 — strategy_needs | L3 (Analyze / analytical)

- **EN Stem**: A retail chain wants to reward its top-performing store managers across flagship downtown hypermarkets and small suburban kiosks. Ranking purely by gross monthly revenue places downtown hypermarkets first every month. Which metric enables a fairer performance comparison?
- **ID Stem**: Sebuah jaringan ritel ingin memberi penghargaan kepada manajer toko berkinerja terbaik di antara hypermarket pusat kota dan kios kecil pinggiran. Pemeringkatan berdasar omzet kotor bulanan selalu menempatkan hypermarket di puncak. Metrik mana yang memberi perbandingan kinerja lebih adil?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality & Metrics — Fair Normalization & Peer Grouping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Same-store year-over-year sales growth and revenue per square meter within matching formats. | **ID:** Pertumbuhan penjualan YoY toko sebanding dan pendapatan per meter persegi dalam format serupa.
  - _Rationale EN_: Correct: Normalizing by store area and comparing YoY growth within format tiers controls for store size bias.
  - _Rationale ID_: Benar: Normalisasi luas toko serta perbandingan YoY di kelas setara mengendalikan bias ukuran gerai.
- [   ] `opt_1`: **EN:** Total cash register receipts printed per store regardless of floor size or transaction value. | **ID:** Total struk kasir tercetak per toko tanpa memperhitungkan luas lantai atau nilai transaksi.
  - _Rationale EN_: Raw receipt count still favors large high-traffic hypermarkets over smaller kiosks.
  - _Rationale ID_: Jumlah struk mentah tetap menguntungkan gerai besar berarus pengunjung tinggi.
- [   ] `opt_2`: **EN:** Store opening hour counts multiplied by total employee headcount per branch. | **ID:** Total jam buka toko dikalikan jumlah karyawan di setiap cabang.
  - _Rationale EN_: Measuring operating hours and staffing measures input scale, not commercial efficiency.
  - _Rationale ID_: Jam operasional dan jumlah staf mengukur skala masukan, bukan efisiensi penjualan.
- [   ] `opt_3`: **EN:** Alphabetical region rotation awarding a bonus to one district per quarter without sales figures. | **ID:** Rotasi wilayah alfabetis dengan memberi bonus satu distrik per kuartal tanpa melihat angka penjualan.
  - _Rationale EN_: Rotating bonuses ignores actual operational performance entirely.
  - _Rationale ID_: Rotasi giliran mengabaikan kinerja operasional nyata secara keseluruhan.

- **Explanation (EN)**: Fair comparisons require denominator normalization (revenue per m²) and matched peer cohorts (hypermarkets compared against hypermarkets, YoY against prior year) so structural scale does not masquerade as skill.
- **Explanation (ID)**: Perbandingan yang adil membutuhkan normalisasi penyebut (omzet per m²) dan kelompok pembanding setara agar perbedaan skala fisik tidak disalahartikan sebagai kinerja manajer.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0011 — strategy_needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: A SaaS retention squad proposes buying a $90,000 syndicated industry survey to answer why customers cancel during the 14-day free trial. Reviewing the Ask goals, the lead analyst notes the squad has never analyzed its own in-app trial drop-off events or cancellation exit reasons. What should the analyst recommend first?
- **ID Stem**: Skuad retensi SaaS mengusulkan pembelian survei industri tersindikasi seharga $90.000 untuk menjawab mengapa pengguna batal saat uji coba gratis 14 hari. Meninjau tujuan Ask, analis melihat tim belum pernah mengolah event henti in-app maupun alasan batal internal. Apa saran terbaik analis?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Acquisition & Cost-Benefit — First-Party Priority | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Combine the $90,000 panel with scraped competitor forum posts before auditing internal billing tables. | **ID:** Gabungkan panel $90.000 dengan unggahan forum kompetitor sebelum mengaudit tabel penagihan internal.
  - _Rationale EN_: Unverified forum scraping adds noise while core internal trial evidence remains untouched.
  - _Rationale ID_: Data forum acak menambah derau sementara bukti uji coba internal belum dimanfaatkan.
- [KEY] `opt_1`: **EN:** Analyze existing first-party product telemetry and exit-survey data first before spending on external panels. | **ID:** Analisis telemetri produk internal dan survei pembatalan dulu sebelum membeli panel eksternal.
  - _Rationale EN_: Correct: First-party behavioral logs directly measure internal trial friction at zero licensing cost.
  - _Rationale ID_: Benar: Data perilaku pihak pertama langsung menjawab hambatan uji coba internal tanpa biaya lisensi tambahan.
- [   ] `opt_2`: **EN:** Purchase the $90,000 external survey immediately because third-party datasets carry higher industry credibility. | **ID:** Beli survei eksternal $90.000 segera karena dataset pihak ketiga memiliki kredibilitas industri lebih tinggi.
  - _Rationale EN_: External industry averages cannot diagnose specific bugs or onboarding steps inside your own 14-day trial.
  - _Rationale ID_: Rata-rata industri eksternal tidak dapat mendiagnosis titik henti spesifik di dalam alur uji coba internal.
- [   ] `opt_3`: **EN:** Extend the free trial from 14 days to 60 days across all signups without examining existing drop-off logs. | **ID:** Perpanjang masa uji coba gratis dari 14 hari menjadi 60 hari bagi semua pendaftar tanpa melihat log henti yang ada.
  - _Rationale EN_: Altering pricing/trial policy blindly without diagnosing funnel drop-off risks losing paid conversion.
  - _Rationale ID_: Mengubah durasi uji coba tanpa diagnosis data berisiko menunda konversi berbayar.

- **Explanation (EN)**: During Ask and Prepare, analysts prioritize fit-for-purpose first-party data that directly answers the business question before commissioning costly third-party datasets.
- **Explanation (ID)**: Pada tahap Ask dan Prepare, analis memprioritaskan data pihak pertama yang langsung menjawab masalah bisnis sebelum mengeluarkan anggaran untuk data eksternal mahal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0012 — strategy_needs | L4 (Evaluate / analytical)

- **EN Stem**: An A/B test across 4,000,000 checkout visits shows a new banner lifts order completion by +0.04 percentage points (`p = 0.0008`), generating $3,500 in annual incremental margin while requiring $85,000/year in third-party widget licensing. How should the analyst advise leadership?
- **ID Stem**: Uji A/B pada 4.000.000 kunjungan checkout menunjukkan spanduk baru menaikkan penyelesaian pesanan +0,04 poin persen (`p = 0,0008`), menghasilkan margin tambahan $3.500 per tahun namun memakan biaya lisensi widget pihak ketiga $85.000 per tahun. Apa saran analis?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Hypothesis Testing — Statistical vs Practical Significance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run the experiment for six more months until cumulative margin surpasses the $85,000 widget license. | **ID:** Lanjutkan eksperimen enam bulan lagi hingga akumulasi margin melampaui biaya lisensi widget $85.000.
  - _Rationale EN_: Extending an annualized $3,500 lift cannot overcome an ongoing $85,000 annual license fee.
  - _Rationale ID_: Memperpanjang eksperimen berkeuntungan $3.500/tahun tidak akan menutup biaya berulang $85.000/tahun.
- [   ] `opt_1`: **EN:** Lower the confidence threshold to 80% so the p-value shrinks further and justifies executive rollout. | **ID:** Turunkan batas keyakinan ke 80% agar nilai p makin kecil dan mendukung peluncuran eksekutif.
  - _Rationale EN_: Changing alpha levels does not alter the underlying +0.04 pp effect size or negative financial return.
  - _Rationale ID_: Mengubah ambang alfa tidak memperbesar efek +0,04 poin persen maupun memperbaiki kerugian bersihnya.
- [KEY] `opt_2`: **EN:** Do not deploy: statistically significant but practically negligible and financially net-negative. | **ID:** Jangan terapkan: signifikan secara statistik, tetapi dampaknya kecil dan merugi.
  - _Rationale EN_: Correct: Huge n detects tiny real effects (`p = 0.0008`), but $3,500 gain cannot justify $85,000 annual licensing.
  - _Rationale ID_: Benar: Sampel besar mudah mendeteksi efek amat kecil (`p = 0,0008`), namun margin $3.500 tidak menutup biaya lisensi $85.000.
- [   ] `opt_3`: **EN:** Deploy immediately because any p-value below 0.01 mandates shipping the winning experiment variant. | **ID:** Terapkan segera karena setiap nilai p di bawah 0,01 mewajibkan peluncuran varian eksperimen pemenang.
  - _Rationale EN_: Confuses statistical significance (`p < 0.01`) with business ROI and practical effect size.
  - _Rationale ID_: Menyamakan signifikansi statistik (`p < 0,01`) dengan kelayakan bisnis dan besar efek praktis.

- **Explanation (EN)**: Large sample sizes (`n = 4,000,000`) give tiny differences extremely small p-values. Analysts always pair statistical significance with practical significance (effect size, incremental margin, and total cost).
- **Explanation (ID)**: Ukuran sampel raksasa (`n = 4.000.000`) membuat selisih sangat kecil tampak signifikan secara statistik. Analis wajib menimbang signifikansi praktis (besar efek dan biaya bersih) sebelum menyarankan implementasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0013 — strategy_needs | L3 (Analyze / situational_judgment)

- **EN Stem**: An omnichannel pharmacy suffers a surge in post-payment order cancellations every Friday evening. Initial logs reveal 84% of canceled orders occurred on items whose store stock hit zero 3 hours before the e-commerce catalog refreshed. Which analytical question targets the root cause?
- **ID Stem**: Sebuah apotek jaringan mengalami lonjakan pembatalan pesanan pasca-pembayaran tiap Jumat malam. Log awal menunjukkan 84% pembatalan terjadi pada produk yang stok tokonya sudah habis 3 jam sebelum katalog daring diperbarui. Pertanyaan analitik mana yang menyasar akar masalahnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality Dimensions — Timeliness & Root-Cause Scoping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Which customer age brackets submit the angriest cancellation chat messages on Saturday mornings? | **ID:** Kelompok usia pelanggan mana yang mengirim pesan pembatalan paling keras pada Sabtu pagi?
  - _Rationale EN_: Measuring complaint demographics studies the emotional symptom rather than the inventory sync failure.
  - _Rationale ID_: Mengukur demografi keluhan hanya meneliti gejala kekecewaan, bukan kegagalan sinkronisasi stok.
- [   ] `opt_1`: **EN:** Which credit card networks refund canceled pharmacy orders slowest over weekends? | **ID:** Jaringan kartu kredit mana yang paling lambat mengembalikan dana pembatalan di akhir pekan?
  - _Rationale EN_: Refund speed mitigates aftermath rather than preventing stockout overselling.
  - _Rationale ID_: Kecepatan pengembalian dana hanya menangani dampak hilir, bukan mencegah penjualan barang kosong.
- [   ] `opt_2`: **EN:** How many promotional coupons must be issued to retain customers whose Friday orders failed? | **ID:** Berapa banyak kupon promosi yang harus diterbitkan untuk mempertahankan pelanggan yang gagal pesan pada hari Jumat?
  - _Rationale EN_: Coupon compensation treats symptoms while leaving the broken 3-hour sync unfixed.
  - _Rationale ID_: Pemberian kupon menambal gejala tanpa membenahi keterlambatan sinkronisasi inventaris.
- [KEY] `opt_3`: **EN:** Which POS sync batch intervals and SKU velocity thresholds create stockout overselling windows? | **ID:** Interval sinkronisasi POS toko dan ambang kecepatan laku SKU mana yang memicu celah penjualan melebihi stok?
  - _Rationale EN_: Correct: Targets the 3-hour catalog latency and high-velocity SKU exposure causing oversold cancellations.
  - _Rationale ID_: Benar: Menyasar jeda sinkronisasi katalog 3 jam dan SKU cepat laku yang menyebabkan pesanan gagal stok.

- **Explanation (EN)**: Framing the Ask phase around operational root causes (sync cadence vs SKU turnover velocity) directs analysis toward preventing oversold orders instead of merely counting complaints or issuing refunds.
- **Explanation (ID)**: Membingkai tahap Ask pada akar penyebab operasional (jeda sinkronisasi vs laju laku SKU) mengarahkan solusi ke pencegahan jual-kosong alih-alih sekadar menghitung keluhan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0014 — elicitation | L1 (Understand / conceptual)

- **EN Stem**: A regional clinic network analyzes patient appointment no-shows by joining its internal scheduling database with a 2022 national Ministry of Transportation district transit-access table. How are these two sources classified and what caveat applies?
- **ID Stem**: Jaringan klinik regional menganalisis ketidakhadiran janji temu pasien dengan menggabungkan basis data jadwal internalnya bersama tabel akses transportasi kecamatan 2022 dari Kementerian Perhubungan. Bagaimana klasifikasi kedua sumber ini dan apa catatannya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Architecture & Sourcing — Primary vs Secondary Data | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Internal scheduling is first-party data; transit is secondary and needs currency and granularity checks. | **ID:** Jadwal internal adalah data primer; tabel transportasi data sekunder yang perlu dicek keterkinian dan granularitasnya.
  - _Rationale EN_: Correct: Secondary public datasets save collection effort but may lag behind recent transit routes or aggregate too broadly.
  - _Rationale ID_: Benar: Data sekunder publik menghemat pengumpulan namun berisiko tertinggal dari rute baru atau terlalu agregat.
- [   ] `opt_1`: **EN:** Both tables are primary data once imported into the clinic’s PostgreSQL analytics warehouse. | **ID:** Kedua tabel menjadi data primer setelah diimpor ke gudang analitik PostgreSQL milik klinik.
  - _Rationale EN_: Importing external statistics into a local database does not convert their origin into primary collection.
  - _Rationale ID_: Mengimpor statistik eksternal ke basis data lokal tidak mengubah asal pengumpulannya menjadi data primer.
- [   ] `opt_2`: **EN:** The transit table is primary data because a government ministry collected the measurements originally. | **ID:** Tabel transportasi adalah data primer karena kementerian pemerintah yang mengumpulkannya sejak awal.
  - _Rationale EN_: To the clinic analyst reusing someone else’s published data, external ministry statistics are secondary data.
  - _Rationale ID_: Bagi analis klinik yang memakai ulang terbitan pihak lain, statistik kementerian tergolong data sekunder.
- [   ] `opt_3`: **EN:** Joining primary and secondary sources is prohibited unless every patient signs an additional census release. | **ID:** Menggabungkan sumber primer dan sekunder dilarang kecuali setiap pasien menandatangani izin sensus tambahan.
  - _Rationale EN_: Joining non-PII district transit metrics by postal code does not require census releases when patient privacy is safeguarded.
  - _Rationale ID_: Penggabungan metrik transportasi tingkat wilayah lewat kode pos tidak memerlukan izin sensus bila privasi terjaga.

- **Explanation (EN)**: In the Prepare phase, primary data comes from direct organizational collection (clinic scheduling), while secondary data originates externally (ministry transit tables) and must be audited for lag, geographic resolution, and definition match.
- **Explanation (ID)**: Pada tahap Prepare, data primer dikumpulkan langsung oleh organisasi, sedangkan data sekunder berasal dari pihak lain dan wajib diperiksa kesesuaian waktu, tingkat detail wilayah, serta definisinya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0015 — elicitation | L2 (Apply / analytical)

- **EN Stem**: An analyst discovers a free CSV file on a public blog claiming "Average Southeast Asian Mall Foot Traffic by Hour," but the file omits collection year, sensor methodology, missing-mall exclusions, and original author attribution. Which ROCCC quality dimensions fail here?
- **ID Stem**: Seorang analis menemukan berkas CSV gratis di blog publik berjudul "Rata-rata Pengunjung Mal Asia Tenggara per Jam", namun berkas itu tidak mencantumkan tahun pengambilan, metode sensor, daftar mal yang dikecualikan, maupun sumber penulis asli. Dimensi ROCCC mana yang gagal?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality Model — Credibility, Completeness, Currentness & Traceability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Comprehensive fails only when files hold fewer than 10,000 rows regardless of sampling documentation. | **ID:** Comprehensive hanya gagal bila berkas berisi kurang dari 10.000 baris tanpa memandang dokumentasi sampel.
  - _Rationale EN_: Comprehensiveness concerns coverage of the target population without blind omissions, not an arbitrary 10k row cutoff.
  - _Rationale ID_: Kelengkapan berarti cakupan populasi yang memadai tanpa penghilangan tersembunyi, bukan batas 10 ribu baris.
- [KEY] `opt_1`: **EN:** All ROCCC checks fail—unreliable, non-original, incomplete, not current, and uncited. | **ID:** Semua kriteria ROCCC gagal—tidak andal, bukan asli, tak lengkap, tak terkini, dan tanpa sitasi.
  - _Rationale EN_: Correct: Missing methodology (Reliable/Original), missing exclusions (Comprehensive), no year (Current), and no attribution (Cited) violate ROCCC.
  - _Rationale ID_: Benar: Ketiadaan metode (Reliable/Original), pengecualian (Comprehensive), tahun (Current), dan atribusi (Cited) melanggar seluruh pilar ROCCC.
- [   ] `opt_2`: **EN:** Only Currency fails; if the CSV parses cleanly into numeric columns, reliability and completeness are satisfied. | **ID:** Hanya Currency yang gagal; selama CSV terbaca rapi sebagai kolom angka, keandalan dan kelengkapan sudah terpenuhi.
  - _Rationale EN_: Syntactic CSV readability does not establish statistical reliability, comprehensiveness, or original citation.
  - _Rationale ID_: Keterbacaan sintaks CSV tidak membuktikan keandalan metode, kelengkapan sampel, maupun keaslian sumber.
- [   ] `opt_3`: **EN:** Only Citation fails, which can be resolved by linking the public blog URL in the presentation footer. | **ID:** Hanya Citation yang gagal, yang dapat diatasi dengan menautkan URL blog publik pada catatan kaki presentasi.
  - _Rationale EN_: Citing an unverified secondary blog does not verify original sensors, sample completeness, or collection dates.
  - _Rationale ID_: Mengutip URL blog tanpa sumber asli tidak memverifikasi keakuratan sensor, kelengkapan sampel, maupun tahun data.

- **Explanation (EN)**: Evaluating external datasets via ROCCC (Reliable, Original, Comprehensive, Current, Cited) protects models from anonymous, outdated, or undocumented internet files.
- **Explanation (ID)**: Menilai dataset eksternal dengan kerangka ROCCC (Reliable, Original, Comprehensive, Current, Cited) melindungi analisis dari berkas internet anonim, kedaluwarsa, atau tanpa metodologi jelas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0016 — elicitation | L2 (Apply / situational_judgment)

- **EN Stem**: A bank hires an external visualization studio to prototype regional branch wait-time charts. A junior engineer prepares to export the raw queue table containing customer full names, mobile numbers, national ID numbers, and timestamps. What data-ethics control must the lead analyst enforce first?
- **ID Stem**: Sebuah bank menyewa studio visualisasi eksternal untuk membuat prototipe grafik waktu tunggu cabang. Insinyur junior bersiap mengekspor tabel antrean mentah berisi nama lengkap nasabah, nomor ponsel, NIK, dan waktu kedatangan. Kontrol etika data mana yang wajib diterapkan analis utama lebih dulu?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Security & Ethics — Privacy, Confidentiality & Data Minimization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hide the name and national ID columns inside Excel formatting before emailing the workbook. | **ID:** Sembunyikan kolom nama dan NIK menggunakan format Excel sebelum mengirimkan berkas lewat email.
  - _Rationale EN_: Hiding columns leaves raw PII intact inside the file and trivially recoverable.
  - _Rationale ID_: Menyembunyikan kolom di Excel tidak menghapus data PII di dalam berkas sehingga mudah dibuka kembali.
- [   ] `opt_1`: **EN:** Keep national IDs visible so the visualization studio can deduplicate repeat walk-in visitors visually. | **ID:** Biarkan NIK tetap terlihat agar studio visualisasi dapat menghapus duplikasi pengunjung berulang secara langsung.
  - _Rationale EN_: Repeat-visit counting only needs a salted one-way hash or internal surrogate ID, never raw national IDs.
  - _Rationale ID_: Menghitung kunjungan berulang cukup memakai hash satu arah atau ID pengganti internal, bukan NIK asli.
- [KEY] `opt_2`: **EN:** Strip direct PII, pseudonymize customer keys, and verify vendor DPA terms. | **ID:** Hapus PII langsung, ganti kunci nasabah dengan pseudonim, dan pastikan ketentuan DPA vendor.
  - _Rationale EN_: Correct: Data minimization and de-identification deliver full wait-time analytics while protecting customer privacy.
  - _Rationale ID_: Benar: Minimisasi data dan de-identifikasi tetap memungkinkan analisis waktu tunggu sembari melindungi privasi nasabah.
- [   ] `opt_3`: **EN:** Password-protect the exported CSV zip file and send the decryption key separately via SMS to the studio. | **ID:** Beri kata sandi pada arsip CSV ekspor lalu kirim kunci dekripsinya secara terpisah melalui SMS ke studio.
  - _Rationale EN_: Encryption in transit does not justify handing unmasked national IDs and phone numbers to an external party with no need.
  - _Rationale ID_: Enkripsi pengiriman tidak membenarkan penyerahan NIK dan nomor telepon terbuka ke pihak luar yang tidak membutuhkannya.

- **Explanation (EN)**: Per DAMA-DMBOK2 Data Security & Ethics, analysts apply data minimization and anonymization/pseudonymization so external partners receive only non-identifying attributes strictly necessary for the visualization task.
- **Explanation (ID)**: Menurut DAMA-DMBOK2 Keamanan & Etika Data, analis menerapkan minimisasi dan anonimisasi/pseudonimisasi agar pihak eksternal hanya menerima atribut non-identitas yang benar-benar diperlukan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0017 — elicitation | L3 (Analyze / analytical)

- **EN Stem**: A streaming service triggers a 5-star satisfaction pop-up after users complete their tenth episode, yielding a 4.7/5.0 average score. Leadership concludes overall user satisfaction is 94%, ignoring that 60% of new signups uninstall during Episode 1 due to buffering. Which bias invalidates this conclusion?
- **ID Stem**: Layanan streaming memunculkan jajak kepuasan bintang-5 setelah pengguna menuntaskan episode kesepuluh dan meraih skor rata-rata 4,7/5,0. Pimpinan menyimpulkan kepuasan pengguna mencapai 94%, mengabaikan bahwa 60% pendaftar baru menghapus aplikasi saat Episode 1 karena buffering. Bias apa yang membatalkan simpulan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Data Quality & Sampling — Selection & Survivorship Bias | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rounding error bias, because 4.7 out of 5 converts to 94% without decimal confidence intervals. | **ID:** Bias kesalahan pembulatan, karena konversi 4,7 dari 5 menjadi 94% tidak menyertakan selang kepercayaan.
  - _Rationale EN_: 4.7/5 = 94% is arithmetically accurate; the flaw is who was sampled, not rounding.
  - _Rationale ID_: Konversi 4,7/5 = 94% sudah tepat secara aritmetika; cacatnya ada pada mekanisme pemilihan sampel.
- [   ] `opt_1`: **EN:** Interviewer bias, because video playback buffers alter human short-term memory during surveys. | **ID:** Bias pewawancara, karena jeda buffering video memengaruhi ingatan jangka pendek saat mengisi survei.
  - _Rationale EN_: An automated in-app pop-up involves no human interviewer prompting answers.
  - _Rationale ID_: Jajak otomatis di dalam aplikasi tidak melibatkan pewawancara manusia.
- [   ] `opt_2`: **EN:** Simpson’s paradox, because episode completion rates automatically reverse across mobile and desktop screens. | **ID:** Paradoks Simpson, karena tingkat penyelesaian episode otomatis berbalik antara layar ponsel dan desktop.
  - _Rationale EN_: Simpson’s paradox involves subgroup vs pooled trend reversal, whereas here early churners were never surveyed at all.
  - _Rationale ID_: Paradoks Simpson membahas pembalikan tren subkelompok terhadap gabungan, sedangkan di sini pengguna keluar dini tidak pernah tersurvei.
- [KEY] `opt_3`: **EN:** Survivorship bias: sampling only 10-episode survivors excludes early-churned frustrated users. | **ID:** Survivorship bias: menyampel hanya penyintas 10 episode menyingkirkan pengguna yang keluar dini.
  - _Rationale EN_: Correct: Measuring only retained survivors creates an artificially rosy picture by omitting early dropouts.
  - _Rationale ID_: Benar: Mengukur hanya pengguna yang bertahan menciptakan ilusi kepuasan tinggi karena mengabaikan pengguna yang gagal di awal.

- **Explanation (EN)**: Survivorship bias occurs when data collection filters out non-survivors. Surveying only users who reached Episode 10 misses the 60% who abandoned during Episode 1.
- **Explanation (ID)**: Survivorship bias terjadi ketika pengumpulan data menyaring pihak yang gugur lebih awal. Menanyai pengguna yang mencapai Episode 10 melewatkan 60% pengguna yang sudah berhenti pada Episode 1.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0018 — elicitation | L2 (Apply / quantitative)

- **EN Stem**: An accounting platform serves 80% Small Business users and 20% Enterprise users. A survey oversampled Enterprise clients: 400 Enterprise respondents reported 85% satisfaction, while 400 Small Business respondents reported 60% satisfaction. What is the true population-weighted satisfaction rate?
- **ID Stem**: Platform akuntansi melayani 80% pengguna Bisnis Kecil dan 20% pengguna Korporasi. Survei mengambil sampel berlebih di Korporasi: 400 responden Korporasi mencatat kepuasan 85%, sedangkan 400 responden Bisnis Kecil mencatat 60%. Berapa tingkat kepuasan populasi tertimbang yang sebenarnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Stratified Sampling & Post-Stratification Weighting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 65.0% (weighted by the 80/20 population shares) | **ID:** 65,0% (ditimbang dengan porsi populasi 80/20)
  - _Rationale EN_: Correct: Weighted rate = (0.80 × 60%) + (0.20 × 85%) = 48.0% + 17.0% = 65.0%.
  - _Rationale ID_: Benar: Tingkat tertimbang = (0,80 × 60%) + (0,20 × 85%) = 48,0% + 17,0% = 65,0%.
- [   ] `opt_1`: **EN:** 72.5% (unweighted simple average of both samples) | **ID:** 72,5% (rata-rata sederhana dua sampel)
  - _Rationale EN_: Unweighted simple average of the two equal 400-respondent samples: (85% + 60%) / 2 = 72.5%, ignoring actual 80/20 base.
  - _Rationale ID_: Rata-rata tak berbobot dari dua sampel 400 responden: (85% + 60%) / 2 = 72,5%, mengabaikan proporsi populasi 80/20.
- [   ] `opt_2`: **EN:** 80.0% (population weights applied in reverse) | **ID:** 80,0% (bobot populasi diterapkan terbalik)
  - _Rationale EN_: Swaps population weights accidentally: (0.20 × 60%) + (0.80 × 85%) = 12% + 68% = 80.0%.
  - _Rationale ID_: Tertukar mengalikan bobot populasi: (0,20 × 60%) + (0,80 × 85%) = 80,0%.
- [   ] `opt_3`: **EN:** 68.8% (incorrect sample-ratio or harmonic weighting) | **ID:** 68,8% (bobot rasio sampel atau harmonik yang keliru)
  - _Rationale EN_: Misapplies sample ratio or harmonic mean instead of multiplying actual population shares (0.80 and 0.20).
  - _Rationale ID_: Keliru menerapkan rata-rata harmonik alih-alih bobot pangsa populasi aktual (0,80 dan 0,20).

- **Explanation (EN)**: When strata are oversampled (400 vs 400 respondents despite an 80% / 20% user base), post-stratification weighting restores population accuracy: `(0.80 × 60%) + (0.20 × 85%) = 48% + 17% = 65.0%`.
- **Explanation (ID)**: Saat strata diambil dengan porsi sampel berlebih (400 vs 400 pada basis pengguna 80% / 20%), pembobotan pasca-stratifikasi memulihkan akurasi populasi: `(0,80 × 60%) + (0,20 × 85%) = 65,0%`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0019 — elicitation | L1 (Remember / conceptual)

- **EN Stem**: Importing a customer shipment CSV, an analyst sees `postal_code` (`10110`, `40132`), `package_tier` (`Basic`, `Plus`, `Pro`), and `transit_hours` (`14.5`, `22.25`). Which aggregation error must be prevented?
- **ID Stem**: Saat mengimpor CSV pengiriman pelanggan, analis melihat kolom `postal_code` (`10110`, `40132`), `package_tier` (`Basic`, `Plus`, `Pro`), dan `transit_hours` (`14.5`, `22.25`). Kesalahan agregasi mana yang harus dicegah?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Data Types — Character Types vs Numeric Types | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Counting distinct orders grouped by `package_tier` using SQL `COUNT(*)` and `GROUP BY`. | **ID:** Menghitung jumlah pesanan unik per `package_tier` menggunakan SQL `COUNT(*)` dan `GROUP BY`.
  - _Rationale EN_: Frequency counts by ordinal tier are standard and valid.
  - _Rationale ID_: Menghitung frekuensi per tingkatan ordinal adalah operasi standar yang sah.
- [KEY] `opt_1`: **EN:** Treating `postal_code` as a numeric integer to compute averages or drop leading zeros. | **ID:** Memperlakukan `postal_code` sebagai integer untuk dirata-ratakan atau membuang nol di depan.
  - _Rationale EN_: Correct: Postal codes are nominal identifiers best stored as text strings, whereas `transit_hours` is continuous numeric.
  - _Rationale ID_: Benar: Kode pos adalah pengenal nominal yang wajib disimpan sebagai teks agar nol awal tidak hilang dan tidak dirata-rata.
- [   ] `opt_2`: **EN:** Sorting `package_tier` sequentially from `Basic` to `Pro` as an ordered categorical scale. | **ID:** Mengurutkan `package_tier` secara berurutan dari `Basic` hingga `Pro` sebagai skala kategoris berjenjang.
  - _Rationale EN_: `Basic < Plus < Pro` is genuinely ordinal and sorting it sequentially is completely valid.
  - _Rationale ID_: `Basic < Plus < Pro` memang berskala ordinal sehingga pengurutan berjenjang sah dilakukan.
- [   ] `opt_3`: **EN:** Calculating the median and standard deviation of `transit_hours` across regional carriers. | **ID:** Menghitung median dan simpangan baku `transit_hours` di seluruh kurir regional.
  - _Rationale EN_: `transit_hours` is continuous ratio data, making median and standard deviation mathematically appropriate.
  - _Rationale ID_: `transit_hours` merupakan data rasio kontinu sehingga median dan simpangan baku tepat digunakan.

- **Explanation (EN)**: Nominal identifiers like postal codes, phone prefixes, or invoice IDs should be stored as strings (`VARCHAR`/`TEXT`) rather than integers so leading zeros stay intact and meaningless arithmetic (`AVG(postal_code)`) is blocked.
- **Explanation (ID)**: Pengenal nominal seperti kode pos, nomor telepon, atau ID faktur sebaiknya bertipe teks (`VARCHAR`/`TEXT`), bukan integer, agar angka nol di awal tidak hilang dan tidak keliru dirata-rata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0020 — elicitation | L1 (Understand / conceptual)

- **EN Stem**: A regional finance analyst opens a shared warehouse table containing a column named `rev_amt` and assumes it records net USD excluding VAT, whereas engineering populated it in local IDR including VAT. What Prepare-phase practice prevents this costly misunderstanding?
- **ID Stem**: Seorang analis keuangan membuka tabel gudang data bersama yang berisi kolom `rev_amt` dan mengasumsikannya sebagai nilai bersih USD tanpa PPN, padahal tim rekayasa mengisinya dalam IDR termasuk PPN. Praktik tahap Prepare mana yang mencegah salah tafsir mahal ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Metadata Management — Data Dictionary & Lineage | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Store currency unit notes inside an email thread sent once to original project sponsors. | **ID:** Simpan catatan satuan mata uang dalam utas email yang dikirim sekali kepada sponsor proyek awal.
  - _Rationale EN_: Email threads vanish from workspace discovery when new analysts join later.
  - _Rationale ID_: Utas email lama tidak mudah ditemukan analis baru yang mengakses tabel beberapa bulan kemudian.
- [   ] `opt_1`: **EN:** Convert every warehouse numeric column to plain text with embedded currency symbols like `"Rp 150.000"`. | **ID:** Ubah semua kolom angka gudang menjadi teks biasa dengan simbol mata uang seperti `"Rp 150.000"`.
  - _Rationale EN_: Embedding currency symbols into strings breaks numeric SQL aggregations and indexing.
  - _Rationale ID_: Menyisipkan simbol mata uang ke string merusak kemampuan agregasi numerik SQL.
- [KEY] `opt_2`: **EN:** Keep descriptive metadata in a data dictionary: unit currency, tax rules, owner, and refresh lineage. | **ID:** Simpan metadata deskriptif dalam kamus data: mata uang, aturan pajak, pemilik, dan silsilah pembaruan.
  - _Rationale EN_: Correct: Explicit data dictionary metadata clarifies semantics, units, and transformations before anyone queries the table.
  - _Rationale ID_: Benar: Metadata kamus data memperjelas satuan, aturan pajak, dan asal transformasi sebelum tabel dipakai analis.
- [   ] `opt_3`: **EN:** Rename the column to `col_01` and require analysts to read the ETL Python ingestion script before querying. | **ID:** Ubah nama kolom menjadi `col_01` dan wajibkan analis membaca skrip Python ETL sebelum menulis kueri.
  - _Rationale EN_: Cryptic names and raw code reading slow discovery and worsen semantic ambiguity.
  - _Rationale ID_: Penamaan samar dan kewajiban membaca kode mentah memperlambat kerja serta memperbesar risiko salah paham.

- **Explanation (EN)**: Per DAMA-DMBOK2 Metadata Management, descriptive and technical metadata (data dictionaries, units, tax status, lineage, refresh cadence) ensures tables are interpreted accurately across teams.
- **Explanation (ID)**: Menurut DAMA-DMBOK2 Metadata Management, metadata deskriptif dan teknis (kamus data, mata uang, status pajak, garis silsilah) memastikan tabel ditafsirkan seragam lintas tim.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0021 — elicitation | L2 (Apply / analytical)

- **EN Stem**: An airline wants to quantify which complaint themes drive the highest refund payouts across 25,000 unstructured customer chat transcripts. How should the analyst prepare these transcripts for reliable joining with structured refund ledger rows?
- **ID Stem**: Sebuah maskapai ingin menghitung tema keluhan mana yang memicu nilai pengembalian dana terbesar di 25.000 transkrip obrolan pelanggan tak terstruktur. Bagaimana analis menyiapkan transkrip tersebut agar dapat digabungkan dengan tabel pengembalian dana terstruktur?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Document & Content Management — Structuring Unstructured Text | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Join the raw chat paragraph string directly to the refund currency column in PostgreSQL. | **ID:** Gabungkan string paragraf obrolan mentah secara langsung ke kolom nominal pengembalian di PostgreSQL.
  - _Rationale EN_: Free-text chat strings do not share a join key with numeric currency amounts.
  - _Rationale ID_: Teks paragraf bebas tidak memiliki kecocokan kunci relasional dengan kolom nominal uang.
- [   ] `opt_1`: **EN:** Delete transcripts longer than 200 characters so remaining messages fit inside a single Excel lookup column. | **ID:** Hapus transkrip di atas 200 karakter agar sisa pesan muat dalam satu kolom pencarian Excel.
  - _Rationale EN_: Truncating or dropping long chats discards the most detailed, high-value refund disputes.
  - _Rationale ID_: Menghapus pesan panjang membuang kasus sengketa bernilai tinggi yang penjelasannya paling rinci.
- [   ] `opt_2`: **EN:** Rely solely on word-cloud font sizes of raw transcripts without normalizing synonyms or linking payout amounts. | **ID:** Andalkan ukuran kata pada word-cloud transkrip mentah tanpa menormalkan sinonim atau menautkan nominal dana.
  - _Rationale EN_: Word clouds measure word frequency rather than financial refund impact.
  - _Rationale ID_: Word cloud hanya menunjukkan frekuensi kata umum, bukan dampak rupiah pengembalian dana.
- [KEY] `opt_3`: **EN:** Tag transcripts with a controlled complaint taxonomy keyed by `ticket_id`, preserving raw text for audit. | **ID:** Beri label transkrip dengan taksonomi keluhan baku berbasis `ticket_id`, sambil menyimpan teks asli untuk audit.
  - _Rationale EN_: Correct: Controlled categorical coding linked via `ticket_id` bridges unstructured narratives and structured financial sums.
  - _Rationale ID_: Benar: Pengkodean kategori terkontrol dengan kunci `ticket_id` menghubungkan teks bebas dengan angka keuangan terstruktur.

- **Explanation (EN)**: Converting unstructured text into a controlled taxonomy table (`ticket_id`, `theme_code`) allows accurate SQL joins against financial refund tables while retaining raw text for quality checks.
- **Explanation (ID)**: Mengonversi teks tak terstruktur ke tabel taksonomi terkontrol (`ticket_id`, `theme_code`) memungkinkan penggabungan SQL yang akurat dengan tabel pengembalian dana.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0022 — elicitation | L1 (Understand / conceptual)

- **EN Stem**: An analytics team keeps losing track of which monthly export was cleaned because analysts overwrite source files named `orders_final_v2_new.csv` in a single shared folder. Which Prepare-phase file management standard fixes both sorting and traceability?
- **ID Stem**: Tim analitik kerap kehilangan jejak ekspor bulanan mana yang sudah dibersihkan karena analis menimpa berkas sumber bernama `orders_final_v2_new.csv` di satu folder bersama. Standar tata kelola berkas tahap Prepare mana yang memperbaiki pengurutan dan keterlacakan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Storage & Operations — Immutable Raw Lineage & Naming Standards | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Keep read-only originals in `data/raw/` and date-prefix transformed outputs in `data/processed/`. | **ID:** Simpan ekspor asli hanya-baca di `data/raw/` dan hasil olahan di `data/processed/` berawalan `YYYY-MM-DD`.
  - _Rationale EN_: Correct: Immutable raw files preserve recovery points, and ISO-8601 dates sort chronologically across operating systems.
  - _Rationale ID_: Benar: Berkas mentah yang tak ditimpa menjaga titik pemulihan, dan format tanggal ISO-8601 otomatis terurut kronologis.
- [   ] `opt_1`: **EN:** Prefix files with local month abbreviations like `Jan25_` and edit raw CSVs in place to save disk space. | **ID:** Awali nama berkas dengan singkatan bulan seperti `Jan25_` lalu sunting CSV mentah langsung untuk menghemat penyimpanan.
  - _Rationale EN_: Alphabetical month names sort out of order (`Apr` before `Jan`), and in-place edits destroy original audit state.
  - _Rationale ID_: Singkatan bulan terurut alfabetis bukan kronologis, dan penyuntingan langsung merusak bukti sumber asli.
- [   ] `opt_2`: **EN:** Store all raw and cleaned CSV tabs inside one master Excel workbook updated manually each morning. | **ID:** Simpan seluruh tab CSV mentah dan bersih ke dalam satu buku kerja Excel induk yang diperbarui manual tiap pagi.
  - _Rationale EN_: Merging raw and processed layers inside one manual workbook risks accidental overwrites and hits row limits.
  - _Rationale ID_: Menggabungkan data mentah dan olahan di satu berkas manual rawan tertimpa dan terbatas kapasitas baris.
- [   ] `opt_3`: **EN:** Use `MM-DD-YYYY` prefixes with spaces and special symbols to separate analyst initials from project codes. | **ID:** Gunakan awalan `MM-DD-YYYY` dengan spasi dan simbol khusus untuk memisahkan inisial analis dan kode proyek.
  - _Rationale EN_: `MM-DD-YYYY` sorts by month across years rather than true chronological order, and spaces/symbols break CLI scripts.
  - _Rationale ID_: Format `MM-DD-YYYY` mengacak urutan lintas tahun dan spasi/simbol sering mengganggu skrip otomatis.

- **Explanation (EN)**: Separating immutable `raw/` inputs from `processed/` outputs and naming files with ISO-8601 dates (`YYYY-MM-DD_dataset_v01.csv`) ensures clean chronological sorting and reproducible pipelines.
- **Explanation (ID)**: Memisahkan folder `raw/` yang tak diubah dari `processed/` serta menamai berkas dengan format ISO-8601 (`YYYY-MM-DD`) menjamin pengurutan kronologis dan keterulangan proses.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0023 — elicitation | L4 (Evaluate / situational_judgment)

- **EN Stem**: A logistics SaaS startup wants to embed a free university-published city congestion dataset into its paid fleet-routing subscription. Inspecting the repository footer, the analyst sees the dataset is licensed under `CC BY-NC 4.0`. What must the analyst advise before ingestion?
- **ID Stem**: Startup SaaS logistik ingin menyematkan dataset kemacetan kota gratis terbitan universitas ke dalam layanan langganan berbayarnya. Saat memeriksa catatan kaki repositori, analis melihat lisensi dataset adalah `CC BY-NC 4.0`. Apa yang harus disampaikan analis sebelum mengimpor data tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance & Compliance — External Data Licensing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Proceed because publicly downloadable university files automatically enter the public domain. | **ID:** Lanjutkan karena berkas universitas yang dapat diunduh publik otomatis berstatus domain publik.
  - _Rationale EN_: Public availability on the web does not equal `CC0` public domain; explicit license terms govern usage.
  - _Rationale ID_: Ketersediaan akses unduhan publik tidak berarti bebas lisensi atau masuk domain publik.
- [KEY] `opt_1`: **EN:** Halt commercial ingestion: `NC` prohibits commercial use; seek a license or a `CC BY`/`CC0` source. | **ID:** Hentikan impor komersial: `NC` melarang penggunaan komersial; cari izin atau sumber `CC BY`/`CC0`.
  - _Rationale EN_: Correct: Creative Commons NonCommercial (`CC BY-NC`) forbids embedding inside paid commercial SaaS offerings without separate permission.
  - _Rationale ID_: Benar: Lisensi `CC BY-NC` melarang pemanfaatan dalam produk komersial berbayar tanpa persetujuan tertulis terpisah.
- [   ] `opt_2`: **EN:** Ingest the dataset freely as long as the startup prints the university’s name in the SaaS terms of service. | **ID:** Impor dataset tersebut secara bebas selama startup mencantumkan nama universitas di halaman syarat layanan SaaS.
  - _Rationale EN_: Attribution satisfies `BY`, but does not waive the NonCommercial (`NC`) restriction.
  - _Rationale ID_: Pencantuman atribusi hanya memenuhi syarat `BY`, tidak menghapus larangan komersial (`NC`).
- [   ] `opt_3`: **EN:** Aggregate the congestion speeds into 30-minute averages so derived outputs become proprietary startup property. | **ID:** Agregasikan kecepatan macet menjadi rata-rata 30 menit agar hasil olahan menjadi hak milik eksklusif startup.
  - _Rationale EN_: Aggregating a `CC BY-NC` dataset for a commercial product still constitutes restricted commercial exploitation.
  - _Rationale ID_: Mengagregasi dataset `CC BY-NC` untuk produk berbayar tetap melanggar batasan non-komersial.

- **Explanation (EN)**: During Prepare, verifying licensing (`CC0`, `CC BY` vs `CC BY-NC`) prevents intellectual-property breaches when public or academic datasets enter revenue-generating analytics products.
- **Explanation (ID)**: Pada tahap Prepare, memeriksa ketentuan lisensi (`CC0`, `CC BY` vs `CC BY-NC`) mencegah pelanggaran hak cipta saat dataset publik digunakan dalam produk komersial.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0024 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: An inventory workbook breaks across 18 tabs whenever Finance inserts a `TaxCode` column inside the master `Products` sheet, because existing formulas use `=VLOOKUP(A2, Products!$A$2:$E$500, 4, FALSE)`. Which spreadsheet upgrade prevents column-insertion breakage and supports left-side lookups?
- **ID Stem**: Buku kerja inventaris rusak di 18 tab tiap kali Keuangan menyisipkan kolom `TaxCode` di sheet `Products`, karena rumus lama memakai `=VLOOKUP(A2, Products!$A$2:$E$500, 4, FALSE)`. Peningkatan rumus mana yang mencegah kerusakan akibat sisip kolom sekaligus mendukung pencarian ke kiri?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Lookup & Reference Functions — XLOOKUP & INDEX/MATCH | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wrap `VLOOKUP` inside `TRIM()` while keeping the hardcoded column index `4` unchanged. | **ID:** Bungkus `VLOOKUP` dengan `TRIM()` sambil mempertahankan angka indeks kolom `4` tetap sama.
  - _Rationale EN_: `TRIM` removes whitespace in keys but still returns the wrong column whenever a new column shifts position 4.
  - _Rationale ID_: `TRIM` membersihkan spasi teks kunci, namun tetap mengambil kolom keliru saat posisi kolom ke-4 bergeser.
- [   ] `opt_1`: **EN:** Remove dollar signs from `Products!$A$2:$E$500` so relative references adjust when new columns appear. | **ID:** Hapus tanda dolar dari `Products!$A$2:$E$500` agar referensi relatif ikut menyesuaikan saat ada kolom baru.
  - _Rationale EN_: Removing `$` breaks row-drag consistency without fixing the static integer `4` offset.
  - _Rationale ID_: Menghapus `$` mengacaukan penyalinan baris ke bawah tanpa memperbaiki indeks angka `4`.
- [KEY] `opt_2`: **EN:** Replace `VLOOKUP` with `XLOOKUP(A2, Products!$A$2:$A$500, Products!$D$2:$D$500, "Not Found")`. | **ID:** Ganti `VLOOKUP` dengan `XLOOKUP(A2, Products!$A$2:$A$500, Products!$D$2:$D$500, "Not Found")`.
  - _Rationale EN_: Correct: Explicit lookup and return arrays shift automatically when columns are inserted, default to exact match, and handle missing keys.
  - _Rationale ID_: Benar: Rentang kunci dan hasil yang terpisah otomatis mengikuti pergeseran kolom serta memiliki penanganan nilai tak ditemukan.
- [   ] `opt_3`: **EN:** Change the fourth argument of `VLOOKUP` from `FALSE` to `TRUE` so Excel adapts dynamically to inserted columns. | **ID:** Ubah argumen keempat `VLOOKUP` dari `FALSE` menjadi `TRUE` agar Excel menyesuaikan diri saat kolom disisipkan.
  - _Rationale EN_: Setting `TRUE` enables approximate sorted matching rather than preventing column-index offset bugs.
  - _Rationale ID_: Mengubah menjadi `TRUE` mengaktifkan pencocokan perkiraan, bukan memperbaiki indeks kolom yang bergeser.

- **Explanation (EN)**: Per Microsoft Excel Specification, `XLOOKUP` (and `INDEX/MATCH`) separates the lookup vector from the return vector so inserting columns updates range references automatically, supports left-direction lookups, and defaults to exact match.
- **Explanation (ID)**: Sesuai Spesifikasi Microsoft Excel, `XLOOKUP` (serta `INDEX/MATCH`) memisahkan rentang pencarian dan rentang hasil sehingga sisipan kolom tidak merusak offset, mendukung arah kiri, dan default pencocokan persis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0025 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: An analyst writes `=SUMIF(Sales!B2:B100, A2, Sales!C2:C100)` in Row 2 to total regional revenue, then drags the formula down to Row 30. Lower rows report suspiciously tiny totals because the lookup ranges shifted to `B30:B128`. Which formula fixes the drag-fill bug cleanly?
- **ID Stem**: Seorang analis menulis `=SUMIF(Sales!B2:B100, A2, Sales!C2:C100)` di Baris 2 untuk menjumlah pendapatan wilayah, lalu menyeret rumus ke Baris 30. Baris bawah menampilkan angka jauh lebih kecil karena rentang ikut bergeser ke `B30:B128`. Rumus mana yang memperbaiki bug ini dengan tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Cell References — Absolute ($) vs Relative References & SUMIF | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** `=SUMIF(Sales!B2:B100, $A$2, Sales!C2:C100)` | **ID:** `=SUMIF(Sales!B2:B100, $A$2, Sales!C2:C100)`
  - _Rationale EN_: Locks the wrong cell (`$A$2`), repeating Row 2’s region across every row while still letting source ranges drift.
  - _Rationale ID_: Mengunci sel yang keliru (`$A$2`) sehingga semua baris mengulang wilayah Baris 2 sementara rentang sumber tetap bergeser.
- [   ] `opt_1`: **EN:** `=SUMIF(Sales!$B$2:$B$100, $A$2, Sales!$C$2:$C$100)` | **ID:** `=SUMIF(Sales!$B$2:$B$100, $A$2, Sales!$C$2:$C$100)`
  - _Rationale EN_: Anchoring `$A$2` prevents the formula from evaluating each row’s respective region name (`A3`, `A4`, ...).
  - _Rationale ID_: Mengunci `$A$2` membuat rumus tidak membaca nama wilayah masing-masing baris (`A3`, `A4`, ...).
- [   ] `opt_2`: **EN:** `=SUM(Sales!B2:B100, C2:C100)` | **ID:** `=SUM(Sales!B2:B100, C2:C100)`
  - _Rationale EN_: Unconditional `SUM` sums all rows without filtering by region.
  - _Rationale ID_: Fungsi `SUM` tanpa syarat menjumlah seluruh baris tanpa menyaring per wilayah.
- [KEY] `opt_3`: **EN:** `=SUMIF(Sales!$B$2:$B$100, A2, Sales!$C$2:$C$100)` | **ID:** `=SUMIF(Sales!$B$2:$B$100, A2, Sales!$C$2:$C$100)`
  - _Rationale EN_: Correct: Anchoring both criteria and sum ranges with `$` keeps the full source table locked while `A2` advances down each region row.
  - _Rationale ID_: Benar: Mengunci rentang kriteria dan jumlah dengan `$` menjaga tabel sumber tetap utuh sementara `A2` bergerak tiap baris wilayah.

- **Explanation (EN)**: Mixing absolute anchors (`Sales!$B$2:$B$100`, `Sales!$C$2:$C$100`) on lookup arrays with a relative row reference (`A2`) ensures every summary row scans the full table against its own region label.
- **Explanation (ID)**: Memadukan penguncian absolut (`Sales!$B$2:$B$100`, `Sales!$C$2:$C$100`) pada rentang data dengan referensi relatif (`A2`) memastikan setiap baris memindai seluruh tabel untuk wilayahnya sendiri.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0026 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: Running `SELECT city, COUNT(*) FROM customers GROUP BY city;` in PostgreSQL returns three separate rows for `"Bandung"`, `"Bandung "`, and `"bandung"`. Which cleaned query consolidates all case and leading/trailing whitespace variants accurately?
- **ID Stem**: Menjalankan `SELECT city, COUNT(*) FROM customers GROUP BY city;` di PostgreSQL menghasilkan tiga baris terpisah untuk `"Bandung"`, `"Bandung "`, dan `"bandung"`. Kueri pembersihan mana yang menggabungkan seluruh variasi spasi dan huruf besar/kecil secara akurat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: String Functions — TRIM, LOWER & INITCAP | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** `SELECT LOWER(TRIM(city)), COUNT(*) FROM customers GROUP BY 1;` | **ID:** `SELECT LOWER(TRIM(city)), COUNT(*) FROM customers GROUP BY 1;`
  - _Rationale EN_: Correct: `TRIM()` strips leading/trailing spaces and `INITCAP()` (or `LOWER()`) normalizes casing consistently before grouping.
  - _Rationale ID_: Benar: `TRIM()` menghapus spasi awal/akhir dan `INITCAP()` (atau `LOWER()`) menyeragamkan huruf sebelum pengelompokan.
- [   ] `opt_1`: **EN:** `SELECT DISTINCT city, COUNT(*) FROM customers;` | **ID:** `SELECT DISTINCT city, COUNT(*) FROM customers;`
  - _Rationale EN_: Invalid SQL grouping without `GROUP BY`, and `DISTINCT` does not strip spaces or fold case.
  - _Rationale ID_: Sintaks pengelompokan SQL tidak sah tanpa `GROUP BY`, dan `DISTINCT` tidak menghapus spasi maupun menyamakan huruf.
- [   ] `opt_2`: **EN:** `SELECT SUBSTRING(city, 1, 7), COUNT(*) FROM customers GROUP BY city;` | **ID:** `SELECT SUBSTRING(city, 1, 7), COUNT(*) FROM customers GROUP BY city;`
  - _Rationale EN_: Grouping by raw `city` still splits `"Bandung"` and `"bandung"`, and `SUBSTRING(..., 7)` fails for shorter or longer city names.
  - _Rationale ID_: Mengelompokkan berdasarkan `city` mentah tetap memisahkan huruf besar/kecil dan `SUBSTRING` memotong nama kota yang panjang.
- [   ] `opt_3`: **EN:** `SELECT REPLACE(city, ' ', ''), COUNT(*) FROM customers GROUP BY city;` | **ID:** `SELECT REPLACE(city, ' ', ''), COUNT(*) FROM customers GROUP BY city;`
  - _Rationale EN_: Stripping internal spaces mangles multi-word cities like `"Jakarta Selatan"` and still fails to normalize casing or GROUP BY expression.
  - _Rationale ID_: Menghapus semua spasi merusak nama kota dua kata seperti `"Jakarta Selatan"` dan belum menyeragamkan huruf.

- **Explanation (EN)**: In PostgreSQL, `TRIM()` removes accidental leading/trailing blanks while preserving spaces inside multi-word city names, and `INITCAP()` or `LOWER()` folds letter casing uniformly prior to `GROUP BY`.
- **Explanation (ID)**: Di PostgreSQL, `TRIM()` menghapus spasi liar di awal/akhir tanpa merusak spasi antar kata, dan `INITCAP()` atau `LOWER()` menyeragamkan kapitalisasi sebelum `GROUP BY`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0027 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: In an `orders` table, orders without a promo code store `NULL` in `discount_amt`. An analyst runs `SELECT SUM(gross_amt - discount_amt) FROM orders WHERE discount_amt != 50;` and notices non-promo orders disappear completely from both the filter and the sum. Which SQL fix preserves those orders accurately?
- **ID Stem**: Pada tabel `orders`, pesanan tanpa kode promo menyimpan `NULL` di `discount_amt`. Analis menjalankan `SELECT SUM(gross_amt - discount_amt) FROM orders WHERE discount_amt != 50;` dan mendapati pesanan tanpa promo hilang dari penyaringan maupun penjumlahan. Perbaikan SQL mana yang mempertahankan pesanan tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Conditional Expressions & Comparison — COALESCE and NULL Logic | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wrap the entire expression in `COALESCE(SUM(gross_amt - discount_amt), 0)` without changing `WHERE`. | **ID:** Bungkus seluruh ekspresi dengan `COALESCE(SUM(gross_amt - discount_amt), 0)` tanpa mengubah `WHERE`.
  - _Rationale EN_: Wrapping `SUM` only replaces an empty grand total with 0; individual `NULL`-discount rows still vanish inside the subtraction and `WHERE`.
  - _Rationale ID_: Membungkus `SUM` tidak menyelamatkan baris individual yang `NULL` di dalam pengurangan maupun di klausa `WHERE`.
- [KEY] `opt_1`: **EN:** Use `SUM(gross_amt - COALESCE(discount_amt, 0))` where `discount_amt` is NULL or not 50. | **ID:** Gunakan `SUM(gross_amt - COALESCE(discount_amt, 0))` saat `discount_amt` NULL atau bukan 50.
  - _Rationale EN_: Correct: `COALESCE` turns missing discounts into `0` before subtraction, and `IS NULL` explicitly retains non-promo rows.
  - _Rationale ID_: Benar: `COALESCE` mengganti diskon kosong menjadi `0` sebelum pengurangan, dan `IS NULL` mempertahankan baris tanpa promo.
- [   ] `opt_2`: **EN:** Use `SUM(gross_amt) - SUM(discount_amt)` with `WHERE discount_amt <> 50`. | **ID:** Gunakan `SUM(gross_amt) - SUM(discount_amt)` dengan `WHERE discount_amt <> 50`.
  - _Rationale EN_: `WHERE discount_amt <> 50` still evaluates to UNKNOWN on `NULL` rows and drops all non-promo orders.
  - _Rationale ID_: `WHERE discount_amt <> 50` tetap bernilai UNKNOWN pada baris `NULL` sehingga pesanan tanpa promo tetap terbuang.
- [   ] `opt_3`: **EN:** Use `SUM(gross_amt - discount_amt)` with `WHERE discount_amt = NULL OR discount_amt != 50`. | **ID:** Gunakan `SUM(gross_amt - discount_amt)` dengan `WHERE discount_amt = NULL OR discount_amt != 50`.
  - _Rationale EN_: `= NULL` is always UNKNOWN in SQL (must be `IS NULL`), and `gross_amt - NULL` still returns `NULL`.
  - _Rationale ID_: `= NULL` selalu bernilai UNKNOWN di SQL (harus `IS NULL`), dan `gross_amt - NULL` tetap menghasilkan `NULL`.

- **Explanation (EN)**: SQL uses three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`). `discount_amt != 50` evaluates to `UNKNOWN` when `discount_amt` is `NULL`, excluding the row, and `gross_amt - NULL` evaluates to `NULL`. Combining `COALESCE(discount_amt, 0)` with `IS NULL` (or `IS DISTINCT FROM 50`) solves both.
- **Explanation (ID)**: SQL memakai logika tiga nilai (`TRUE`, `FALSE`, `UNKNOWN`). `discount_amt != 50` bernilai `UNKNOWN` pada `NULL` sehingga baris terbuang, dan `gross_amt - NULL` menghasilkan `NULL`. Menggabungkan `COALESCE(discount_amt, 0)` dan `IS NULL` menuntaskan keduanya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0028 — analysis_design | L3 (Analyze / quantitative)

- **EN Stem**: Table `orders` has two rows: `order_id=1` (`shipping_fee=$15`) and `order_id=2` (`shipping_fee=$20`). Table `order_items` has 3 line items for `order_id=1` and 4 line items for `order_id=2`. An analyst runs `SELECT SUM(o.shipping_fee) FROM orders o JOIN order_items i ON o.order_id = i.order_id;`. How much does this fan-out query report versus true shipping revenue?
- **ID Stem**: Tabel `orders` memiliki dua baris: `order_id=1` (`shipping_fee=$15`) dan `order_id=2` (`shipping_fee=$20`). Tabel `order_items` berisi 3 item untuk `order_id=1` dan 4 item untuk `order_id=2`. Analis menjalankan `SELECT SUM(o.shipping_fee) FROM orders o JOIN order_items i ON o.order_id = i.order_id;`. Berapa hasil kueri fan-out ini dibanding pendapatan ongkir sebenarnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Table Expressions — Joined Tables & Granularity Fan-Out | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Reports $35 accurately because `INNER JOIN` deduplicates parent keys automatically during `SUM()`. | **ID:** Melaporkan $35 secara akurat karena `INNER JOIN` otomatis menghapus duplikasi kunci induk saat `SUM()`.
  - _Rationale EN_: SQL joins never deduplicate parent columns automatically; every matching child row repeats parent attributes.
  - _Rationale ID_: Join SQL tidak pernah menghapus duplikasi kolom induk otomatis; setiap baris anak mengulang nilai induk.
- [   ] `opt_1`: **EN:** Reports $105 instead of the true $35 (repeating each shipping fee 3 times on average). | **ID:** Melaporkan $105 alih-alih nilai benar $35 (mengulang tiap ongkir rata-rata 3 kali).
  - _Rationale EN_: Order 1 repeats 3 times ($45) and Order 2 repeats 4 times ($80), summing to $125, not $105.
  - _Rationale ID_: Pesanan 1 berulang 3 kali ($45) dan Pesanan 2 berulang 4 kali ($80), berjumlah $125 bukan $105.
- [KEY] `opt_2`: **EN:** Reports $125 instead of the true $35 (overstated by $90 due to 3× and 4× row duplication). | **ID:** Melaporkan $125 alih-alih nilai benar $35 (lebih tinggi $90 akibat duplikasi 3× dan 4× baris).
  - _Rationale EN_: Correct: Inflated sum = (3 × $15) + (4 × $20) = $45 + $80 = $125; true shipping = $15 + $20 = $35.
  - _Rationale ID_: Benar: Total menggelembung = (3 × $15) + (4 × $20) = $45 + $80 = $125; nilai benar = $15 + $20 = $35.
- [   ] `opt_3`: **EN:** Reports $245 instead of the true $35 (multiplying total 7 items by combined $35 shipping). | **ID:** Melaporkan $245 alih-alih nilai benar $35 (mengalikan 7 item dengan gabungan ongkir $35).
  - _Rationale EN_: INNER JOIN matches on `o.order_id = i.order_id`, not a Cartesian cross join of all 7 items × both orders.
  - _Rationale ID_: INNER JOIN mencocokkan `o.order_id = i.order_id`, bukan perkalian silang penuh 7 item dengan semua pesanan.

- **Explanation (EN)**: Joining 1-to-many (`orders` -> `order_items`) changes row granularity from order level to line-item level: `order_id=1` appears 3 times ($45) and `order_id=2` appears 4 times ($80), inflating `SUM(o.shipping_fee)` to $125 instead of $35.
- **Explanation (ID)**: Menggabungkan relasi 1-ke-banyak (`orders` -> `order_items`) menurunkan granularitas ke tingkat item: `order_id=1` muncul 3 kali ($45) dan `order_id=2` muncul 4 kali ($80), menggelembungkan `SUM` menjadi $125 dari $35.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0029 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: After importing a CSV into PostgreSQL staging with all columns as `TEXT`, a query sorting by `item_qty DESC` ranks `"9"` higher than `"85"`, and `DATE_TRUNC('month', order_date)` throws a type error on `"24-03-2026"`. Which SQL transformation resolves both errors?
- **ID Stem**: Setelah mengimpor CSV ke tabel staging PostgreSQL dengan semua kolom bertipe `TEXT`, kueri pengurutan `item_qty DESC` menempatkan `"9"` di atas `"85"`, dan `DATE_TRUNC('month', order_date)` gagal pada `"24-03-2026"`. Transformasi SQL mana yang menuntaskan kedua error tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Type Conversion & Formatting — CAST and TO_DATE | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pad `item_qty` with trailing spaces using `RPAD` and slice `SUBSTRING(order_date, 1, 2)` for monthly grouping. | **ID:** Tambahkan spasi kanan pada `item_qty` dengan `RPAD` dan potong `SUBSTRING(order_date, 1, 2)` untuk pengelompokan bulanan.
  - _Rationale EN_: Trailing spaces do not fix text comparison, and characters 1–2 of `DD-MM-YYYY` extract the day (`24`), not month.
  - _Rationale ID_: Spasi kanan tidak memperbaiki urutan teks, dan dua karakter awal `24-03-2026` adalah tanggal, bukan bulan.
- [   ] `opt_1`: **EN:** Sort `item_qty` using `LOWER(item_qty)` and concatenate `'2026-' || order_date` inside `DATE_TRUNC`. | **ID:** Urutkan `item_qty` dengan `LOWER(item_qty)` lalu gabungkan `'2026-' || order_date` di dalam `DATE_TRUNC`.
  - _Rationale EN_: `LOWER()` has no effect on digits, and prepending `2026-` creates an invalid malformed date string.
  - _Rationale ID_: `LOWER()` tidak berdampak pada angka dan menyisipkan `2026-` menghasilkan format tanggal tak sah.
- [   ] `opt_2`: **EN:** Run `DISTINCT` on `item_qty` and keep `order_date` as `TEXT` sorted alphabetically ascending. | **ID:** Jalankan `DISTINCT` pada `item_qty` dan biarkan `order_date` bertipe `TEXT` diurutkan secara alfabetis naik.
  - _Rationale EN_: Alphabetical `DD-MM-YYYY` sorting mixes days across months and years (`01-12-2025` before `02-01-2025`).
  - _Rationale ID_: Urutan alfabetis `DD-MM-YYYY` mengacak hari lintas bulan dan tahun.
- [KEY] `opt_3`: **EN:** Cast `item_qty` to INTEGER for numeric sorting, and parse `order_date` with `TO_DATE(..., 'DD-MM-YYYY')`. | **ID:** Konversi `item_qty` ke INTEGER untuk urutan angka dan urai `order_date` dengan `TO_DATE(..., 'DD-MM-YYYY')`.
  - _Rationale EN_: Correct: Proper integer casting prevents ASCII sorting (`"9" > "85"`), and `TO_DATE` parses `DD-MM-YYYY` cleanly into native `DATE`.
  - _Rationale ID_: Benar: Konversi integer mencegah urutan alfabet (`"9" > "85"`), dan `TO_DATE` mengubah format `DD-MM-YYYY` menjadi tipe `DATE`.

- **Explanation (EN)**: Staging CSVs as `TEXT` triggers lexicographical sorting (`"9" > "85"`) and blocks date functions. Explicit `CAST(item_qty AS INTEGER)` and `TO_DATE(order_date, 'DD-MM-YYYY')` restore true numeric and calendar semantics.
- **Explanation (ID)**: Tabel staging bertipe `TEXT` memicu pengurutan leksikografis (`"9" > "85"`) dan menolak fungsi tanggal. `CAST` ke integer serta `TO_DATE` mengembalikan logika angka dan kalender yang benar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0030 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: A payment webhook landed duplicate delivery rows for identical `txn_id` values with slightly different `received_at` timestamps and updated `status` fields (`PENDING`, then `SETTLED`). Why does `SELECT DISTINCT *` fail to deduplicate, and what SQL pattern keeps only the latest row per `txn_id`?
- **ID Stem**: Webhook pembayaran mencatat baris duplikat untuk `txn_id` yang sama dengan perbedaan stempel waktu `received_at` dan `status` (`PENDING`, lalu `SETTLED`). Mengapa `SELECT DISTINCT *` gagal menghapus duplikasi, dan pola SQL mana yang hanya menyimpan baris terbaru per `txn_id`?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Window Functions — ROW_NUMBER() Deduplication Pattern | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use `ROW_NUMBER() OVER (PARTITION BY txn_id ORDER BY received_at DESC) = 1` to dedupe. | **ID:** Gunakan `ROW_NUMBER() OVER (PARTITION BY txn_id ORDER BY received_at DESC) = 1` untuk deduplikasi.
  - _Rationale EN_: Correct: Window ranking by `received_at DESC` per `txn_id` deterministically isolates the latest event (`rn = 1`).
  - _Rationale ID_: Benar: Fungsi jendela `ROW_NUMBER()` dengan urutan `received_at DESC` per `txn_id` memilih tepat satu kejadian terbaru (`rn = 1`).
- [   ] `opt_1`: **EN:** Use `GROUP BY txn_id` with `MAX(received_at)` and `MAX(status)` directly in the main `SELECT`. | **ID:** Gunakan `GROUP BY txn_id` dengan `MAX(received_at)` dan `MAX(status)` langsung di `SELECT` utama.
  - _Rationale EN_: `MAX(status)` evaluates alphabetically (`"SETTLED"` vs `"VOID"` or `"REFUNDED"`), risking pairing status from a different row than `MAX(received_at)`.
  - _Rationale ID_: `MAX(status)` membandingkan alfabet secara terpisah sehingga berisiko mengambil status yang bukan berasal dari baris waktu terbaru.
- [   ] `opt_2`: **EN:** Run `SELECT DISTINCT txn_id, status` so PostgreSQL drops earlier timestamps automatically. | **ID:** Jalankan `SELECT DISTINCT txn_id, status` agar PostgreSQL membuang stempel waktu lama otomatis.
  - _Rationale EN_: `DISTINCT` across two differing statuses (`PENDING`, `SETTLED`) still returns two rows per transaction.
  - _Rationale ID_: `DISTINCT` atas dua status berbeda (`PENDING`, `SETTLED`) tetap menghasilkan dua baris per transaksi.
- [   ] `opt_3`: **EN:** Apply `LIMIT 1` at the bottom of the table query after sorting by `received_at DESC`. | **ID:** Tambahkan `LIMIT 1` di akhir kueri tabel setelah mengurutkan berdasarkan `received_at DESC`.
  - _Rationale EN_: `LIMIT 1` collapses the entire table down to one single transaction instead of one row per `txn_id`.
  - _Rationale ID_: `LIMIT 1` memangkas seluruh tabel menjadi hanya satu baris total, bukan satu baris per `txn_id`.

- **Explanation (EN)**: `SELECT DISTINCT *` only eliminates completely identical rows. Partitioning with `ROW_NUMBER() OVER (PARTITION BY txn_id ORDER BY received_at DESC)` in a CTE and filtering `rn = 1` keeps the exact newest status row per `txn_id`.
- **Explanation (ID)**: `SELECT DISTINCT *` hanya menghapus baris yang identik di semua kolom. Menggunakan CTE `ROW_NUMBER() OVER (PARTITION BY txn_id ORDER BY received_at DESC)` lalu menyaring `rn = 1` memastikan hanya status terbaru per transaksi yang tersisa.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0031 — analysis_design | L2 (Apply / quantitative)

- **EN Stem**: Store A recorded 200 website visits with a 10% conversion rate (20 orders), while Store B recorded 800 visits with a 20% conversion rate (160 orders). A regional slide reports the combined conversion rate as 15% (`(10% + 20%) / 2`). What is the true combined conversion rate and how many points off is the slide?
- **ID Stem**: Toko A mencatat 200 kunjungan situs dengan tingkat konversi 10% (20 pesanan), sedangkan Toko B mencatat 800 kunjungan dengan konversi 20% (160 pesanan). Slide regional melaporkan konversi gabungan 15% (`(10% + 20%) / 2`). Berapa tingkat konversi gabungan yang benar dan berapa selisih poinnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Analytical Accuracy — Weighted Ratios vs Mean of Ratios | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 16.5% true conversion rate; the slide understates reality by 1.5 percentage points. | **ID:** 16,5% tingkat konversi benar; slide tersebut lebih rendah 1,5 poin persen dari kenyataan.
  - _Rationale EN_: 16.5% misweights the visits (e.g., 35%/65% split) instead of actual 200/1,000 and 800/1,000 proportions.
  - _Rationale ID_: 16,5% memakai bobot keliru, bukan proporsi kunjungan nyata 200/1.000 dan 800/1.000.
- [KEY] `opt_1`: **EN:** 18.0% true conversion rate; the slide understates reality by 3.0 percentage points. | **ID:** 18,0% tingkat konversi benar; slide tersebut lebih rendah 3,0 poin persen dari kenyataan.
  - _Rationale EN_: Correct: Total orders = 20 + 160 = 180; total visits = 200 + 800 = 1,000; 180 / 1,000 = 18.0% (3.0 pp higher than 15.0%).
  - _Rationale ID_: Benar: Total pesanan = 20 + 160 = 180; total kunjungan = 200 + 800 = 1.000; 180 / 1.000 = 18,0% (selisih 3,0 poin persen).
- [   ] `opt_2`: **EN:** 15.0% is exact because branch conversion rates share identical percentage units. | **ID:** 15,0% sudah tepat karena rasio konversi tiap toko memiliki satuan persen yang sama.
  - _Rationale EN_: Unweighted averaging of rates ignores unequal denominator traffic (200 vs 800 visits).
  - _Rationale ID_: Merata-ratakan rasio secara langsung mengabaikan perbedaan jumlah kunjungan penyebut (200 vs 800).
- [   ] `opt_3`: **EN:** 12.0% true conversion rate; the slide overstates reality by 3.0 percentage points. | **ID:** 12,0% tingkat konversi benar; slide tersebut melebih-lebihkan kenyataan sebesar 3,0 poin persen.
  - _Rationale EN_: Swaps the 200 and 800 weights: (0.8 × 10%) + (0.2 × 20%) = 12.0%.
  - _Rationale ID_: Tertukar bobot kunjungan: (0,8 × 10%) + (0,2 × 20%) = 12,0%.

- **Explanation (EN)**: Never average pre-calculated percentages when sample bases differ. Summing numerators and denominators (`(20 + 160) / (200 + 800) = 180 / 1,000 = 18.0%`) shows Store B’s 4× larger traffic pulls the true combined conversion rate up to 18.0%.
- **Explanation (ID)**: Jangan pernah merata-ratakan persentase yang memiliki penyebut berbeda. Menjumlahkan pembilang dan penyebut (`(20 + 160) / (200 + 800) = 180 / 1.000 = 18,0%`) menunjukkan trafik Toko B yang 4× lebih besar menarik konversi gabungan ke 18,0%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0032 — analysis_design | L2 (Apply / conceptual)

- **EN Stem**: In a spreadsheet sales dataset, each product SKU row includes `Revenue`, `Profit`, and `Margin_Pct` (`Profit / Revenue`). Dragging `Margin_Pct` into a PivotTable Values box set to `Average` gives inaccurate category margins whenever SKU sales volumes vary. How should the analyst configure the PivotTable?
- **ID Stem**: Pada dataset penjualan spreadsheet, setiap baris SKU memuat `Revenue`, `Profit`, dan `Margin_Pct` (`Profit / Revenue`). Menyeret `Margin_Pct` ke area Nilai PivotTable dengan fungsi `Average` menghasilkan margin kategori yang meleset saat volume penjualan SKU berbeda-beda. Bagaimana analis mengonfigurasi PivotTable?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: PivotTables — Calculated Fields & Ratio Aggregations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Filter out low-revenue SKUs below $100 so remaining percentages have roughly equal weights. | **ID:** Saring keluar SKU berpendapatan di bawah $100 agar sisa persentase memiliki bobot kira-kira setara.
  - _Rationale EN_: Dropping valid transactions distorts total category revenue and profit.
  - _Rationale ID_: Membuang transaksi sah mengacaukan total pendapatan dan laba kategori.
- [   ] `opt_1`: **EN:** Multiply `Margin_Pct` by `100` in the source table before dragging it back as `Average`. | **ID:** Kalikan `Margin_Pct` dengan `100` di tabel sumber lalu seret ulang memakai fungsi `Average`.
  - _Rationale EN_: Rescaling by 100 leaves the unweighted average-of-ratios error completely unchanged.
  - _Rationale ID_: Mengalikan 100 tidak mengubah kesalahan rata-rata rasio tak berbobot sama sekali.
- [KEY] `opt_2`: **EN:** Use a PivotTable Calculated Field `= Profit / Revenue` to divide summed totals. | **ID:** Gunakan Calculated Field PivotTable `= Profit / Revenue` agar rasio dihitung dari total.
  - _Rationale EN_: Correct: Pivot Calculated Fields aggregate numerator and denominator totals dynamically at every grouping level.
  - _Rationale ID_: Benar: Calculated Field di PivotTable menjumlahkan pembilang dan penyebut pada tiap tingkat kategori sebelum membagi.
- [   ] `opt_3`: **EN:** Switch the PivotTable `Margin_Pct` aggregation from `Average` to `Sum` for category subtotals. | **ID:** Ubah fungsi agregasi `Margin_Pct` di PivotTable dari `Average` menjadi `Sum` untuk subtotal kategori.
  - _Rationale EN_: Summing SKU percentages produces meaningless totals exceeding 100%.
  - _Rationale ID_: Menjumlahkan persentase tiap SKU menghasilkan angka tak masuk akal di atas 100%.

- **Explanation (EN)**: Per Microsoft Excel Specification, a PivotTable Calculated Field (`= Profit / Revenue`) computes `SUM(Profit) / SUM(Revenue)` at every category and grand-total level rather than averaging row-level ratios.
- **Explanation (ID)**: Menurut Spesifikasi Microsoft Excel, Calculated Field (`= Profit / Revenue`) pada PivotTable menghitung `SUM(Profit) / SUM(Revenue)` di setiap tingkat kategori secara tepat alih-alih merata-ratakan rasio baris.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0033 — analysis_design | L4 (Evaluate / situational_judgment)

- **EN Stem**: Plotting B2B SaaS invoice amounts (`median = $120`), an analyst sees a single `$144,000` transaction (`z-score = +14.2`). A teammate suggests writing `WHERE amount < 5000` immediately to keep charts clean. What should the analyst do before filtering?
- **ID Stem**: Saat memplot nilai faktur SaaS B2B (`median = $120`), analis menemukan satu transaksi senilai `$144.000` (`z-score = +14,2`). Rekan kerja menyarankan langsung menambahkan `WHERE amount < 5000` agar grafik rapi. Apa yang harus dilakukan analis sebelum menyaringnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality Characteristics — Accuracy & Anomaly Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete any row exceeding 3 standard deviations automatically across every financial dashboard. | **ID:** Hapus otomatis setiap baris yang melampaui 3 simpangan baku di seluruh dasbor keuangan.
  - _Rationale EN_: Blind 3-sigma deletion on skewed revenue data deletes genuine top-tier enterprise revenue.
  - _Rationale ID_: Penghapusan otomatis 3-sigma pada distribusi pendapatan miring membuang transaksi korporasi nyata bernilai tinggi.
- [   ] `opt_1`: **EN:** Replace `$144,000` silently with the `$120` median so executive totals appear smooth. | **ID:** Ganti `$144.000` secara diam-diam dengan nilai median `$120` agar total eksekutif tampak stabil.
  - _Rationale EN_: Silent median imputation falsifies actual booked revenue.
  - _Rationale ID_: Penggantian nilai secara diam-diam memalsukan total pendapatan aktual.
- [   ] `opt_2`: **EN:** Convert the dollar amount into logarithmic base-10 units inside the corporate accounting ledger. | **ID:** Ubah nominal dolar menjadi skala logaritma basis-10 langsung di dalam buku besar akuntansi.
  - _Rationale EN_: Log scales aid exploratory visual inspection, not modifying financial ledger records.
  - _Rationale ID_: Transformasi logaritma berguna untuk eksplorasi grafik, bukan mengubah angka buku besar keuangan.
- [KEY] `opt_3`: **EN:** Audit the invoice against billing records to confirm a valid multi-year deal or a decimal error. | **ID:** Audit faktur dengan catatan penagihan untuk memastikan kontrak multi-tahun sah atau salah desimal.
  - _Rationale EN_: Correct: Legitimate extreme values must be segmented or kept with robust medians—only proven errors get corrected or excluded with documentation.
  - _Rationale ID_: Benar: Nilai ekstrem yang sah harus dipisahkan segmennya atau diukur dengan median—hanya kesalahan terbukti yang dikoreksi.

- **Explanation (EN)**: Outliers require source verification first: if `$144,000` is a decimal typo (`$1,440.00`), fix it with a change-log note; if it is a legitimate annual enterprise contract, retain it in total revenue while reporting median and segmented views.
- **Explanation (ID)**: Pencilan wajib diverifikasi ke sumbernya lebih dulu: bila salah ketik desimal, perbaiki disertai catatan perubahan; bila kontrak korporasi nyata, pertahankan di total pendapatan sembari memakai median dan segmentasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0034 — analysis_design | L2 (Apply / quantitative)

- **EN Stem**: Table `payments` holds 5 rows: `(cust=C1, amt=100, status='PAID')`, `(C1, 200, 'PAID')`, `(C1, 50, 'FAILED')`, `(C2, 300, 'PAID')`, `(C2, 150, 'FAILED')`. Running `SELECT cust, SUM(amt) AS total FROM payments WHERE status = 'PAID' GROUP BY cust HAVING COUNT(*) >= 2;`, what result returns?
- **ID Stem**: Tabel `payments` berisi 5 baris: `(cust=C1, amt=100, status='PAID')`, `(C1, 200, 'PAID')`, `(C1, 50, 'FAILED')`, `(C2, 300, 'PAID')`, `(C2, 150, 'FAILED')`. Saat menjalankan `SELECT cust, SUM(amt) AS total FROM payments WHERE status = 'PAID' GROUP BY cust HAVING COUNT(*) >= 2;`, hasil mana yang muncul?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Table Expressions — WHERE, GROUP BY & HAVING Clauses | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** One row only: `(C1, 300)`, because `C2` has only one `PAID` row after the `WHERE` filtering. | **ID:** Hanya satu baris: `(C1, 300)`, karena `C2` hanya memiliki 1 baris `PAID` setelah penyaringan `WHERE`.
  - _Rationale EN_: Correct: `WHERE status = 'PAID'` leaves two `C1` rows (100+200=300) and one `C2` row (300); `HAVING COUNT(*) >= 2` keeps only `C1`.
  - _Rationale ID_: Benar: `WHERE status = 'PAID'` menyisakan 2 baris `C1` (100+200=300) dan 1 baris `C2`; `HAVING COUNT(*) >= 2` hanya meloloskan `C1`.
- [   ] `opt_1`: **EN:** Two rows: `(C1, 300)` and `(C2, 300)`, because both customers had 2 or more rows in `payments`. | **ID:** Dua baris: `(C1, 300)` dan `(C2, 300)`, karena kedua pelanggan memiliki minimal 2 baris di tabel `payments`.
  - _Rationale EN_: Fails to apply `WHERE status = 'PAID'` before `GROUP BY` and `HAVING COUNT(*)`.
  - _Rationale ID_: Keliru menerapkan `HAVING COUNT(*)` seolah berjalan sebelum penyaringan `WHERE status = 'PAID'`.
- [   ] `opt_2`: **EN:** Two rows: `(C1, 350)` and `(C2, 450)`, summing all attempts for customers with >= 2 rows. | **ID:** Dua baris: `(C1, 350)` dan `(C2, 450)`, menjumlahkan seluruh percobaan bagi pelanggan dengan >= 2 baris.
  - _Rationale EN_: Includes `FAILED` amounts inside `SUM(amt)` despite `WHERE status = 'PAID'`.
  - _Rationale ID_: Ikut menjumlahkan transaksi `FAILED` ke dalam `SUM(amt)` meski sudah disaring `WHERE status = 'PAID'`.
- [   ] `opt_3`: **EN:** Zero rows, because `HAVING` cannot evaluate `COUNT(*)` when `SELECT` only outputs `SUM(amt)`. | **ID:** Nol baris, karena `HAVING` tidak dapat mengevaluasi `COUNT(*)` jika `SELECT` hanya menampilkan `SUM(amt)`.
  - _Rationale EN_: In SQL, `HAVING` evaluates aggregates over grouped rows freely even if `COUNT(*)` is omitted from `SELECT`.
  - _Rationale ID_: Dalam SQL, `HAVING` sah mengevaluasi agregat kelompok meskipun `COUNT(*)` tidak ditulis di daftar `SELECT`.

- **Explanation (EN)**: SQL evaluates `WHERE` before `GROUP BY`, so only the three `PAID` rows enter grouping: `C1` has 2 rows (`SUM = 300`) and `C2` has 1 row (`SUM = 300`). `HAVING COUNT(*) >= 2` then retains solely `(C1, 300)`.
- **Explanation (ID)**: SQL memproses `WHERE` sebelum `GROUP BY`, sehingga hanya tiga baris `PAID` yang dikelompokkan: `C1` berjumlah 2 baris (`SUM = 300`) dan `C2` 1 baris (`SUM = 300`). Klausa `HAVING COUNT(*) >= 2` menyisakan `(C1, 300)`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0035 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: An e-commerce analyst finds a strong positive correlation (`r = 0.78`) between customers downloading the mobile loyalty widget and spending 3× more per year. Marketing proposes spending $200,000 to force every guest visitor to install the widget to triple their annual spend. What analytical flaw threatens this plan?
- **ID Stem**: Seorang analis e-commerce menemukan korelasi positif kuat (`r = 0,78`) antara pengunduhan widget loyalitas seluler dan belanja tahunan 3× lebih besar. Tim pemasaran mengusulkan $200.000 untuk mewajibkan setiap pengunjung tamu menginstal widget agar belanja mereka naik tiga kali lipat. Cacat analisis apa yang mengancam rencana ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Statistical Inference — Correlation, Confounders & Experimental Uplift | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mobile spend should be divided by desktop spend before testing whether `r` stays positive. | **ID:** Belanja seluler harus dibagi belanja desktop terlebih dahulu sebelum menguji apakah `r` tetap positif.
  - _Rationale EN_: Dividing by desktop spend does not remove customer-intent confounding.
  - _Rationale ID_: Membagi belanja seluler dengan desktop tidak menghilangkan faktor perancu loyalitas awal.
- [KEY] `opt_1`: **EN:** Confounding: high-intent shoppers choose the widget, so forcing installs cannot replicate their spend. | **ID:** Perancu: pembeli berintensi tinggi memilih widget, sehingga memaksa instalasi tak menggandakan belanja.
  - _Rationale EN_: Correct: Observational correlation reflects pre-existing customer loyalty driving both widget adoption and spend rather than widget causality.
  - _Rationale ID_: Benar: Korelasi observasional mencerminkan loyalitas awal pelanggan yang memicu keduanya, bukan sebab-akibat langsung widget.
- [   ] `opt_2`: **EN:** An `r = 0.78` correlation coefficient falls below the 0.90 threshold required for causal marketing rollout. | **ID:** Koefisien korelasi `r = 0,78` berada di bawah ambang 0,90 yang disyaratkan untuk peluncuran pemasaran kausal.
  - _Rationale EN_: No magnitude of `r` alone establishes causation—even `r = 0.99` can be purely confounded.
  - _Rationale ID_: Seberapa pun tingginya nilai `r` tidak pernah membuktikan hubungan sebab-akibat tanpa desain eksperimen.
- [   ] `opt_3`: **EN:** Pearson correlation cannot measure relationships between binary install flags and continuous annual revenue. | **ID:** Korelasi Pearson tidak dapat mengukur hubungan antara variabel biner instalasi dan pendapatan tahunan kontinu.
  - _Rationale EN_: Point-biserial correlation is mathematically equivalent to Pearson `r` on a 0/1 flag; the flaw is causal inference, not correlation math.
  - _Rationale ID_: Korelasi titik-biserial secara matematis setara dengan Pearson pada variabel 0/1; kesalahannya ada pada klaim kausal.

- **Explanation (EN)**: Correlation does not imply causation. Frequent repeat buyers self-select into downloading loyalty tools; only a randomized controlled experiment (A/B prompt test) measures true causal uplift.
- **Explanation (ID)**: Korelasi tidak sama dengan kausalitas. Pembeli setia secara alami lebih sering mengunduh fitur loyalitas; hanya eksperimen acak (A/B test) yang dapat mengukur kenaikan kausal sejati.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0036 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: An R analyst imports an Excel table with columns `region`, `q1_rev`, `q2_rev`, `q3_rev`, and `q4_rev`, and wants to map `quarter` to the x-axis and `revenue` to the y-axis in `ggplot2` colored by `region`. Which `tidyr` transformation reshapes the data into tidy format?
- **ID Stem**: Seorang analis R mengimpor tabel Excel berisi kolom `region`, `q1_rev`, `q2_rev`, `q3_rev`, dan `q4_rev`, lalu ingin memetakan `quarter` ke sumbu-x dan `revenue` ke sumbu-y di `ggplot2` dengan warna per `region`. Transformasi `tidyr` mana yang membentuk data rapi (tidy data)?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-R4DS-2ED` — R for Data Science: Import, Tidy, Transform, Visualize, and Model Data (Section: Tidy Data — Reshaping Wide to Long with pivot_longer() | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** `separate(df, col = region, into = c("quarter", "revenue"), sep = "_", remove = TRUE)` | **ID:** `separate(df, col = region, into = c("quarter", "revenue"), sep = "_", remove = TRUE)`
  - _Rationale EN_: `separate()` splits one text column on a delimiter rather than melting multi-column measurements.
  - _Rationale ID_: `separate()` membelah satu kolom teks berdasarkan pemisah, bukan melebur beberapa kolom pengukuran.
- [   ] `opt_1`: **EN:** `mutate(df, total_rev = q1_rev + q2_rev + q3_rev + q4_rev)` | **ID:** `mutate(df, total_rev = q1_rev + q2_rev + q3_rev + q4_rev)`
  - _Rationale EN_: Adding a `total_rev` column collapses quarterly granularity instead of creating a `quarter` variable.
  - _Rationale ID_: Menjumlahkan menjadi `total_rev` menghilangkan rincian tiap kuartal alih-alih membentuk variabel `quarter`.
- [KEY] `opt_2`: **EN:** `pivot_longer(df, cols = q1_rev:q4_rev, names_to = "quarter", values_to = "revenue")` | **ID:** `pivot_longer(df, cols = q1_rev:q4_rev, names_to = "quarter", values_to = "revenue")`
  - _Rationale EN_: Correct: `pivot_longer()` gathers repeating quarter value columns into key-value variable columns (`quarter`, `revenue`).
  - _Rationale ID_: Benar: `pivot_longer()` mengubah kolom nilai kuartal yang berulang menjadi dua kolom variabel (`quarter`, `revenue`).
- [   ] `opt_3`: **EN:** `pivot_wider(df, names_from = region, values_from = q1_rev)` | **ID:** `pivot_wider(df, names_from = region, values_from = q1_rev)`
  - _Rationale EN_: `pivot_wider()` spreads `region` into more horizontal columns and drops `q2_rev:q4_rev` from the mapping.
  - _Rationale ID_: `pivot_wider()` justru memperlebar tabel per `region` dan tidak menyatukan `q1_rev:q4_rev` menjadi variabel kuartal.

- **Explanation (EN)**: Per tidy data principles (`tidyr`), column headers must be variable names (`quarter`, `revenue`) rather than values (`q1_rev`). `pivot_longer()` stacks wide period columns cleanly so `ggplot2` maps `aes(x = quarter, y = revenue, color = region)`.
- **Explanation (ID)**: Menurut prinsip tidy data (`tidyr`), nama kolom harus berupa nama variabel, bukan nilai data (`q1_rev`). `pivot_longer()` mengubah kolom melebar menjadi baris panjang sehingga `ggplot2` dapat memetakan `aes(x = quarter, y = revenue, color = region)`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0037 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: Running `df %>% group_by(branch) %>% summarize(avg_wait = mean(wait_mins))` in R returns `NA` for Jakarta and Medan even though 98% of visits recorded valid times. Why did `NA` appear, and how should the pipeline handle it responsibly?
- **ID Stem**: Menjalankan `df %>% group_by(branch) %>% summarize(avg_wait = mean(wait_mins))` di R menghasilkan `NA` untuk Jakarta dan Medan meskipun 98% kunjungan memiliki angka waktu tunggu valid. Mengapa `NA` muncul, dan bagaimana pipeline menanganinya secara bertanggung jawab?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-R4DS-2ED` — R for Data Science: Import, Tidy, Transform, Visualize, and Model Data (Section: Data Transformation — Summarizing & Missing Value (NA) Handling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace `NA` with `0` via `replace_na(wait_mins, 0)` before calling `mean(wait_mins)` across all branches. | **ID:** Ganti `NA` menjadi `0` memakai `replace_na(wait_mins, 0)` sebelum memanggil `mean(wait_mins)` di semua cabang.
  - _Rationale EN_: Imputing zero minutes fabricates instantaneous service and artificially pulls branch average wait times downward.
  - _Rationale ID_: Mengisi nilai nol memalsukan seolah-olah pasien dilayani tanpa menunggu sehingga menurunkan rata-rata secara semu.
- [   ] `opt_1`: **EN:** Wrap `mean()` inside `as.character()` so R ignores missing values automatically during summary output. | **ID:** Bungkus `mean()` dengan `as.character()` agar R otomatis mengabaikan nilai hilang saat keluaran ringkasan.
  - _Rationale EN_: Converting `NA` to character does not compute a mean and turns numeric columns into strings.
  - _Rationale ID_: Mengubah ke karakter tidak menghitung rata-rata dan justru merusak tipe numerik hasil ringkasan.
- [   ] `opt_2`: **EN:** Drop Jakarta and Medan completely with `filter(!branch %in% c("Jakarta", "Medan"))` before `summarize()`. | **ID:** Buang Jakarta dan Medan sepenuhnya memakai `filter(!branch %in% c("Jakarta", "Medan"))` sebelum `summarize()`.
  - _Rationale EN_: Deleting entire major branches hides 98% valid operational measurements.
  - _Rationale ID_: Membuang seluruh cabang menghilangkan 98% rekaman layanan yang sebenarnya sah.
- [KEY] `opt_3`: **EN:** One `NA` poisons `mean()`; inspect `sum(is.na(wait_mins))` alongside `mean(wait_mins, na.rm = TRUE)`. | **ID:** Satu `NA` merusak `mean()`; cek `sum(is.na(wait_mins))` dengan `mean(wait_mins, na.rm = TRUE)`.
  - _Rationale EN_: Correct: Passing `na.rm = TRUE` computes the mean of recorded rows while logging `missing_n` keeps missingness visible.
  - _Rationale ID_: Benar: Menambahkan `na.rm = TRUE` menghitung rata-rata nilai tersedia sambil tetap melacak jumlah data hilang.

- **Explanation (EN)**: In R (`dplyr`), `mean()` defaults to `na.rm = FALSE` to alert analysts to missing observations. Adding `na.rm = TRUE` while reporting `missing_n = sum(is.na(wait_mins))` avoids silent distortion or zero-imputation bias.
- **Explanation (ID)**: Di R (`dplyr`), `mean()` secara bawaan bernilai `na.rm = FALSE` sebagai pengingat adanya data kosong. Menambahkan `na.rm = TRUE` disertai penghitungan `missing_n` menjaga akurasi tanpa mengisi nol palsu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0038 — analysis_design | L1 (Understand / conceptual)

- **EN Stem**: Forty branch coordinators update a shared Excel expense tracker daily, producing 19 spelling variants for payment status (`"Approved"`, `"approved "`, `"APPR"`, `"Ok"`). Which Excel control prevents new typos at data entry?
- **ID Stem**: Empat puluh koordinator cabang memperbarui spreadsheet pelacakan biaya setiap hari sehingga muncul 19 variasi ejaan status (`"Approved"`, `"approved "`, `"APPR"`, `"Ok"`). Fitur Excel mana yang mencegah salah ketik baru tepat saat pengisian?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Data Quality Controls — Data Validation & Conditional Formatting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Apply Data Validation with a strict List of canonical status values and an Error Alert. | **ID:** Terapkan Data Validation List berisi status baku yang diizinkan dan Peringatan Kesalahan.
  - _Rationale EN_: Correct: List-based Data Validation constrains cell entry to approved categories and blocks arbitrary typos immediately.
  - _Rationale ID_: Benar: Data Validation berjenis List membatasi masukan sel hanya pada daftar nilai resmi sehingga mencegah variasi liar.
- [   ] `opt_1`: **EN:** Apply Conditional Formatting to turn `"Ok"` cells yellow after coordinators finish typing. | **ID:** Terapkan Conditional Formatting agar sel bertuliskan `"Ok"` berubah kuning setelah koordinator selesai mengetik.
  - _Rationale EN_: Conditional Formatting highlights visual alerts but still allows invalid values to be saved.
  - _Rationale ID_: Conditional Formatting hanya memberi penanda visual warna tanpa memblokir entri tak valid.
- [   ] `opt_2`: **EN:** Enable AutoFilter dropdown arrows on the header row so users see existing variants. | **ID:** Aktifkan panah AutoFilter di baris judul agar pengguna melihat variasi kata yang sudah ada.
  - _Rationale EN_: AutoFilter aids sorting and filtering existing rows, not restricting new typed entries.
  - _Rationale ID_: AutoFilter hanya menyaring tampilan tabel, bukan membatasi pengetikan nilai baru.
- [   ] `opt_3`: **EN:** Format the status column explicitly as Text (`@`) rather than General. | **ID:** Atur format kolom status secara eksplisit menjadi Teks (`@`) daripada General.
  - _Rationale EN_: Text formatting accepts any arbitrary string and does not standardize spelling.
  - _Rationale ID_: Format teks tetap menerima ketikan bebas apa pun tanpa menyeragamkan kategori.

- **Explanation (EN)**: Per Microsoft Excel Specification, Data Validation (Allow: List + Error Alert: Stop) prevents dirty categorical inputs at the point of entry, reducing downstream cleaning rework.
- **Explanation (ID)**: Sesuai Spesifikasi Microsoft Excel, Data Validation (List + Stop Alert) menjaga konsistensi kategori tepat saat data diinput sehingga mengurangi beban pembersihan di tahap lanjut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0039 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: An analyst wants a report of all 10,000 registered `users` alongside their `2026` mobile purchases (including users with zero 2026 mobile orders). She writes `FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE o.channel = 'Mobile'`, and sees only 3,200 users returned. Why did 6,800 users vanish?
- **ID Stem**: Seorang analis ingin menampilkan seluruh 10.000 `users` terdaftar beserta pembelian seluler tahun `2026` mereka (termasuk yang belum pernah memesan). Ia menulis `FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE o.channel = 'Mobile'`, lalu hanya 3.200 pengguna muncul. Mengapa 6.800 pengguna hilang?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Table Expressions — LEFT OUTER JOIN ON vs WHERE Filtering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add `SELECT DISTINCT u.id` to restore the missing 6,800 registered users after `WHERE` executes. | **ID:** Tambahkan `SELECT DISTINCT u.id` untuk mengembalikan 6.800 pengguna terdaftar yang hilang setelah `WHERE` berjalan.
  - _Rationale EN_: `DISTINCT` runs in `SELECT` after `WHERE` has already discarded unmatched users.
  - _Rationale ID_: `DISTINCT` dieksekusi di `SELECT` setelah klausa `WHERE` telanjur membuang pengguna tanpa pesanan.
- [KEY] `opt_1`: **EN:** `WHERE o.channel = 'Mobile'` drops `NULL` rows, turning the `LEFT JOIN` into an `INNER JOIN`; move it into `ON`. | **ID:** `WHERE o.channel = 'Mobile'` membuang baris `NULL`, mengubah `LEFT JOIN` menjadi `INNER JOIN`; pindahkan ke `ON`.
  - _Rationale EN_: Correct: Placing `AND o.channel = 'Mobile'` inside `ON` filters matching orders while keeping all 10,000 users.
  - _Rationale ID_: Benar: Memindahkan `AND o.channel = 'Mobile'` ke dalam klausa `ON` menyaring pesanan yang cocok sembari tetap mempertahankan seluruh 10.000 pengguna.
- [   ] `opt_2`: **EN:** PostgreSQL caps `LEFT JOIN` intermediate memory buffers at 3,200 matching user identifiers by default. | **ID:** PostgreSQL membatasi penyangga memori `LEFT JOIN` maksimal 3.200 pencocokan ID pengguna secara bawaan.
  - _Rationale EN_: SQL engines impose no 3,200-row cap on `LEFT JOIN`; the `WHERE` predicate discarded the unmatched `NULL` rows.
  - _Rationale ID_: Mesin SQL tidak membatasi 3.200 baris; klausa `WHERE` tersebut yang menyingkirkan baris `NULL`.
- [   ] `opt_3`: **EN:** Switch `LEFT JOIN` to `RIGHT JOIN` while keeping `WHERE o.channel = 'Mobile'` so unmatched users appear. | **ID:** Ubah `LEFT JOIN` menjadi `RIGHT JOIN` sambil mempertahankan `WHERE o.channel = 'Mobile'` agar pengguna tanpa pesanan tampil.
  - _Rationale EN_: `RIGHT JOIN` preserves unmatched `orders` rows rather than unmatched `users` rows.
  - _Rationale ID_: `RIGHT JOIN` justru mempertahankan baris `orders` yang tak berpasangan, bukan seluruh `users`.

- **Explanation (EN)**: When a user has no orders, `LEFT JOIN` pads `o.channel` with `NULL`. Evaluating `WHERE o.channel = 'Mobile'` returns `UNKNOWN` on `NULL`, discarding the user. Moving `AND o.channel = 'Mobile'` into the `ON` clause preserves all 10,000 users.
- **Explanation (ID)**: Bagi pengguna tanpa pesanan, `LEFT JOIN` mengisi `o.channel` dengan `NULL`. Syarat `WHERE o.channel = 'Mobile'` bernilai `UNKNOWN` pada `NULL` sehingga baris dibuang. Memindahkannya ke `ON` mempertahankan seluruh 10.000 pengguna.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0040 — analysis_design | L1 (Understand / situational_judgment)

- **EN Stem**: Every Monday morning, an analyst manually edits 400 misspelled supplier names and deletes test orders inside a downloaded CSV before building weekly charts, leaving no record of edits. Why should the team transition to scripted SQL/R cleaning plus a change log?
- **ID Stem**: Setiap Senin pagi, seorang analis menyunting manual 400 nama pemasok yang salah ketik dan menghapus pesanan uji langsung di CSV unduhan sebelum membuat grafik mingguan, tanpa mencatat perubahan. Mengapa tim harus beralih ke skrip pembersihan SQL/R disertai log perubahan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality Operations — Reproducible Transformation & Audit Trails | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deleting test rows via SQL permanently erases raw records from the production billing database. | **ID:** Menghapus baris uji lewat SQL otomatis menghapus catatan asli dari basis data penagihan produksi.
  - _Rationale EN_: Analytical cleaning scripts filter `SELECT` views or staging layers without mutating production billing tables.
  - _Rationale ID_: Skrip pembersihan analitik menyaring tampilan `SELECT` atau staging tanpa merusak tabel produksi.
- [   ] `opt_1`: **EN:** Change logs replace the need to write unit checks or verify row counts after transformations. | **ID:** Log perubahan meniadakan keharusan menulis uji validasi atau memeriksa jumlah baris setelah transformasi.
  - _Rationale EN_: Row-count checks and assertions remain essential alongside documented cleaning scripts.
  - _Rationale ID_: Pemeriksaan jumlah baris dan asersi kualitas tetap wajib dijalankan bersama log perubahan.
- [KEY] `opt_2`: **EN:** Scripted rules and change logs make exclusions auditable, repeatable, and error-proof. | **ID:** Aturan berskrip dan log perubahan membuat penyaringan dapat diaudit, diulang, dan minim salah ketik.
  - _Rationale EN_: Correct: Automated scripts preserve auditability, repeatability, and peer review across recurring data refreshes.
  - _Rationale ID_: Benar: Skrip otomatis menjaga keterlacakan audit, pengulangan konsisten tiap minggu, dan memudahkan tinjauan rekan sejawat.
- [   ] `opt_3`: **EN:** SQL scripts automatically invent missing supplier tax numbers that were omitted at data collection. | **ID:** Skrip SQL otomatis menciptakan nomor pajak pemasok yang hilang saat pengumpulan data awal.
  - _Rationale EN_: Scripts standardize and document rules deterministically; they do not fabricate missing primary records.
  - _Rationale ID_: Skrip menstandardisasi aturan secara konsisten, bukan mengarang data primer yang tidak ada.

- **Explanation (EN)**: During the Process phase, scripted SQL or R cleaning paired with a change log eliminates repetitive manual errors, enables peer review, and documents exactly which records were transformed or filtered out.
- **Explanation (ID)**: Pada tahap Process, pembersihan berbasis skrip SQL atau R disertai log perubahan menghilangkan kesalahan manual berulang, memudahkan tinjauan sejawat, serta mendokumentasikan alasan penyaringan data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0041 — evaluation | L2 (Apply / conceptual)

- **EN Stem**: A merchandising manager presents twelve consecutive monthly pie charts—each sliced into 8 product lines—to show how electronics share grew over the year. Why should the analyst replace those pies with a multi-series line chart (or small multiples)?
- **ID Stem**: Seorang manajer ritel menyajikan dua belas grafik lingkaran bulanan berurutan—masing-masing terbagi 8 lini produk—untuk memperlihatkan pertumbuhan pangsa elektronik sepanjang tahun. Mengapa analis harus menggantinya dengan grafik garis multi-seri (atau small multiples)?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-R4DS-2ED` — R for Data Science: Import, Tidy, Transform, Visualize, and Model Data (Section: Visual Encoding — Line Plots & Small Multiples for Time Series | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pie charts cannot mathematically represent percentages that sum to 100% across eight categories. | **ID:** Grafik lingkaran secara matematis tidak dapat menampilkan persentase yang berjumlah 100% pada delapan kategori.
  - _Rationale EN_: Pie charts can represent 100% sums mathematically; their flaw is perceptual inaccuracy across 8 slices and 12 time periods.
  - _Rationale ID_: Secara matematis grafik lingkaran bisa mewakili 100%; kelemahannya terletak pada keterbacaan persepsi visual lintas waktu.
- [   ] `opt_1`: **EN:** Converting pies into 3D stacked cylinders automatically highlights monthly seasonal inflections. | **ID:** Mengubah grafik lingkaran menjadi silinder bertumpuk 3D otomatis menonjolkan titik balik musiman bulanan.
  - _Rationale EN_: 3D distortion makes perceptual comparison even worse than flat pie charts.
  - _Rationale ID_: Efek 3D justru menambah distorsi perspektif dan semakin mempersulit pembacaan nilai.
- [   ] `opt_2`: **EN:** Line charts require zero axis labels or legends when displayed inside quarterly board decks. | **ID:** Grafik garis tidak memerlukan label sumbu maupun legenda saat ditampilkan pada dek rapat dewan kuartalan.
  - _Rationale EN_: Clear axis titles, units, and direct series labels remain essential on line charts.
  - _Rationale ID_: Judul sumbu, satuan, dan label seri tetap wajib jelas pada grafik garis.
- [KEY] `opt_3`: **EN:** Line charts show change on a shared time axis; comparing 12 pie-slice angles obscures trends. | **ID:** Grafik garis memetakan perubahan pada sumbu waktu sama; membandingkan sudut 12 pie mengaburkan tren.
  - _Rationale EN_: Correct: Position along an aligned axis allows fast, accurate slope comparison across months.
  - _Rationale ID_: Benar: Posisi pada sumbu waktu bersama memungkinkan pembacaan kemiringan tren antar bulan secara cepat dan akurat.

- **Explanation (EN)**: Human perception judges vertical position along a shared scale much more accurately than angles across multiple circles. Line charts (or highlighted focal series + muted peers) reveal temporal trajectories effortlessly.
- **Explanation (ID)**: Persepsi visual manusia jauh lebih akurat membandingkan posisi garis di sumbu waktu bersama dibanding membandingkan sudut irisan di dua belas lingkaran terpisah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0042 — evaluation | L1 (Understand / conceptual)

- **EN Stem**: An operations slide uses a vertical bar chart comparing Q1 SLA compliance (`95.0%`) against Q2 (`97.0%`), but sets the Y-axis minimum to `94.0%`, making the Q2 bar look three times taller than Q1. What visualization principle was violated?
- **ID Stem**: Slide operasional memakai grafik batang vertikal membandingkan kepatuhan SLA Q1 (`95,0%`) dan Q2 (`97,0%`), namun menetapkan batas minimum sumbu-Y di `94,0%`, sehingga batang Q2 tampak tiga kali lebih tinggi dari Q1. Prinsip visualisasi mana yang dilanggar?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-R4DS-2ED` — R for Data Science: Import, Tidy, Transform, Visualize, and Model Data (Section: Scales & Visual Integrity — Zero Baselines on Bar Encodings | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Bar charts encode magnitude by length from zero; use a zero baseline or a zoomed dot/line plot. | **ID:** Grafik batang mengkodekan besaran lewat panjang dari nol; pakai dasar nol atau grafik titik/garis.
  - _Rationale EN_: Correct: Truncating a bar chart’s zero baseline visually distorts proportional ratios (3× visual height for a 2-point gain).
  - _Rationale ID_: Benar: Memotong dasar nol pada grafik batang mendistorsi rasio proporsional (tampak 3× lebih tinggi padahal hanya naik 2 poin).
- [   ] `opt_1`: **EN:** Vertical bar charts cannot display percentage values above 90% accurately without logarithmic scaling. | **ID:** Grafik batang vertikal tidak dapat menampilkan angka persentase di atas 90% secara akurat tanpa skala logaritma.
  - _Rationale EN_: Percentages from 0–100% map cleanly on linear zero-based axes.
  - _Rationale ID_: Persentase 0–100% terpetakan secara wajar pada sumbu linear berbasis nol.
- [   ] `opt_2`: **EN:** Both bars should use bright red and neon green fills to counterbalance the 94% axis truncation. | **ID:** Kedua batang sebaiknya diberi warna merah terang dan hijau neon untuk mengimbangi pemotongan sumbu di 94%.
  - _Rationale EN_: Aggressive colors do not fix misleading length proportions and hurt colorblind accessibility.
  - _Rationale ID_: Warna mencolok tidak memperbaiki distorsi proporsi panjang batang dan mengganggu aksesibilitas.
- [   ] `opt_3`: **EN:** Truncating bar axes at 94% is standard practice provided gridlines appear every 0.5 percentage points. | **ID:** Memotong sumbu batang di 94% merupakan praktik standar selama garis kisi muncul tiap 0,5 poin persen.
  - _Rationale EN_: Gridlines do not eliminate the immediate pre-attentive visual illusion of a 3× bar-height ratio.
  - _Rationale ID_: Garis kisi tidak menghilangkan ilusi visual cepat bahwa batang Q2 tiga kali lipat lebih tinggi.

- **Explanation (EN)**: Because viewers judge bar charts by total bar area/length, bars must begin at zero. If zooming into a tight range (`94%–98%`) is essential, switch to a line or dot plot with clear axis callouts.
- **Explanation (ID)**: Karena pembaca menilai grafik batang dari panjang batangnya, sumbu batang wajib mulai dari nol. Bila perlu menyorot rentang sempit (`94%–98%`), gunakan grafik titik atau garis dengan keterangan sumbu yang jelas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0043 — evaluation | L4 (Evaluate / quantitative)

- **EN Stem**: In a checkout test: on Desktop, Flow X converts 80/100 (`80%`) vs Flow Y 280/400 (`70%`). On Mobile, Flow X converts 200/400 (`50%`) vs Flow Y 40/100 (`40%`). Flow X wins on BOTH devices, yet pooled results flip! What are the exact pooled conversion rates for Flow X vs Flow Y?
- **ID Stem**: Dalam uji checkout: di Desktop, Alur X mengonversi 80/100 (`80%`) vs Alur Y 280/400 (`70%`). Di Seluler, Alur X mengonversi 200/400 (`50%`) vs Alur Y 40/100 (`40%`). Alur X unggul di KEDUA perangkat, namun hasil gabungan berbalik! Berapa tingkat konversi gabungan Alur X dibanding Alur Y?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Subgroup Stratification — Simpson’s Paradox | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Flow X = 58.0% vs Flow Y = 58.0%, tying cleanly across all 1,000 sessions. | **ID:** Alur X = 58,0% vs Alur Y = 58,0%, seri tepat di antara seluruh 1.000 sesi.
  - _Rationale EN_: Total conversions are 280 and 320 (56.0% vs 64.0%), not 290 each.
  - _Rationale ID_: Total konversi masing-masing adalah 280 dan 320 (56,0% vs 64,0%), bukan 290.
- [KEY] `opt_1`: **EN:** Flow X = 56.0% (280/500) vs Flow Y = 64.0% (320/500); X is heavily Mobile-skewed. | **ID:** Alur X = 56,0% (280/500) vs Alur Y = 64,0% (320/500), berbalik karena porsi Alur X berat ke Seluler.
  - _Rationale EN_: Correct: X = (80+200)/500 = 56.0%; Y = (280+40)/500 = 64.0%. Device mix imbalance reverses the pooled winner (Simpson’s Paradox).
  - _Rationale ID_: Benar: X = (80+200)/500 = 56,0%; Y = (280+40)/500 = 64,0%. Ketimpangan komposisi perangkat membalik pemenang agregat.
- [   ] `opt_2`: **EN:** Flow X = 65.0% vs Flow Y = 55.0%, matching the unweighted average of Desktop and Mobile rates. | **ID:** Alur X = 65,0% vs Alur Y = 55,0%, sesuai rata-rata tak berbobot dari laju Desktop dan Seluler.
  - _Rationale EN_: Unweighted averaging `(80%+50%)/2 = 65%` ignores that 80% of Flow X traffic hit lower-converting Mobile.
  - _Rationale ID_: Rata-rata tak berbobot mengabaikan bahwa 80% trafik Alur X jatuh di perangkat Seluler yang konversinya lebih rendah.
- [   ] `opt_3`: **EN:** Flow X = 64.0% (320/500) vs Flow Y = 56.0% (280/500), preserving Flow X’s subgroup superiority. | **ID:** Alur X = 64,0% (320/500) vs Alur Y = 56,0% (280/500), mempertahankan keunggulan Alur X secara gabungan.
  - _Rationale EN_: Swaps X and Y numerators; Flow X actually generated 280 total conversions vs 320 for Flow Y.
  - _Rationale ID_: Menukar pembilang X dan Y; Alur X mencatat 280 konversi total sedangkan Alur Y mencatat 320 konversi.

- **Explanation (EN)**: This illustrates Simpson’s Paradox: Flow X outperforms Flow Y within Desktop (80% vs 70%) and Mobile (50% vs 40%), yet Flow X received 80% Mobile traffic while Flow Y received 80% Desktop traffic, pulling pooled totals to 56.0% vs 64.0%. Always stratify by confounding segments!
- **Explanation (ID)**: Ini adalah contoh Paradoks Simpson: Alur X unggul di Desktop (80% vs 70%) maupun Seluler (50% vs 40%), namun karena 80% trafik Alur X masuk dari Seluler sedangkan 80% Alur Y di Desktop, total gabungan berbalik menjadi 56,0% vs 64,0%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0044 — evaluation | L2 (Apply / situational_judgment)

- **EN Stem**: An executive KPI web report displays regional revenue targets using thin pale-red and pale-green lines with no marker shapes or direct labels, rendering indistinguishable to color-vision-deficient readers and screen readers. Which update aligns the chart with W3C WCAG 2.2 accessibility standards?
- **ID Stem**: Laporan KPI eksekutif berbasis web menampilkan target pendapatan wilayah memakai garis merah pucat dan hijau pucat tipis tanpa bentuk penanda maupun label langsung, sehingga tak terbaca oleh penderita buta warna dan pembaca layar. Pembaruan mana yang memenuhi standar aksesibilitas W3C WCAG 2.2?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: Perceivable — Use of Color (1.4.1) & Non-Text Contrast (1.4.11) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increase line width to 8 pixels while keeping light pastel red and green hues against a pale gray grid. | **ID:** Pertebal garis menjadi 8 piksel sambil mempertahankan warna merah dan hijau pastel pada kisi abu-abu muda.
  - _Rationale EN_: Thicker pastel lines still fail both red-green deuteranopia distinction and minimum 3:1 contrast.
  - _Rationale ID_: Garis pastel tebal tetap gagal membedakan merah-hijau bagi buta warna dan tidak memenuhi rasio kontras 3:1.
- [   ] `opt_1`: **EN:** Convert the interactive SVG chart into an unlabeled static JPEG screenshot inside the portal. | **ID:** Konversi bagan SVG interaktif menjadi tangkapan layar JPEG statis tanpa label teks di dalam portal.
  - _Rationale EN_: Flattening into an unlabeled JPEG removes keyboard navigation and screen-reader accessibility completely.
  - _Rationale ID_: Mengubah menjadi JPEG tanpa label menghapus navigasi keyboard dan keterbacaan pembaca layar.
- [KEY] `opt_2`: **EN:** Use a colorblind-safe palette with distinct line styles/markers, direct labels, and summary alt text. | **ID:** Gunakan palet aman buta warna dengan pola garis/penanda berbeda, label langsung, dan alt text ringkasan.
  - _Rationale EN_: Correct: WCAG 2.2 requires redundant non-color visual cues, >= 3:1 graphical contrast, >= 4.5:1 text contrast, and non-text alternatives.
  - _Rationale ID_: Benar: WCAG 2.2 mewajibkan pembeda selain warna, kontras grafis >= 3:1, teks >= 4,5:1, serta deskripsi alternatif.
- [   ] `opt_3`: **EN:** Keep the pale red/green lines and append a tiny footnote advising colorblind viewers to download the raw CSV. | **ID:** Pertahankan garis merah/hijau pucat dan tambahkan catatan kaki agar pembaca buta warna mengunduh CSV mentah.
  - _Rationale EN_: Offloading visual charts to raw CSV footnotes fails WCAG 2.2 Use of Color and Contrast criteria on the primary view.
  - _Rationale ID_: Mengalihkan pembaca ke CSV mentah melanggar kriteria Penggunaan Warna dan Kontras WCAG 2.2 pada grafik utama.

- **Explanation (EN)**: Per W3C WCAG 2.2 (1.1.1 Non-text Content, 1.4.1 Use of Color, 1.4.3 Contrast Minimum, 1.4.11 Non-text Contrast), accessible charts combine colorblind-safe palettes with shape/dash redundancy, high contrast, and meaningful text summaries.
- **Explanation (ID)**: Menurut W3C WCAG 2.2 (Non-text Content, Use of Color, Contrast Minimum, Non-text Contrast), grafik aksesibel memadukan palet aman buta warna dengan perbedaan bentuk/garis, kontras tinggi, serta ringkasan teks.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0045 — evaluation | L2 (Apply / analytical)

- **EN Stem**: In R `ggplot2`, plotting 50,000 shipment records (`distance_km` vs `delivery_hours`) colored by 6 regional hubs creates a dense solid mass of overlapping dots where regional patterns are invisible. Which `ggplot2` adjustment resolves overplotting cleanly?
- **ID Stem**: Di R `ggplot2`, memplot 50.000 data pengiriman (`distance_km` vs `delivery_hours`) dengan warna per 6 hub wilayah menghasilkan gumpalan titik bertumpuk padat sehingga pola wilayah tak terlihat. Penyesuaian `ggplot2` mana yang mengatasi tumpang tindih ini dengan bersih?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-R4DS-2ED` — R for Data Science: Import, Tidy, Transform, Visualize, and Model Data (Section: Overplotting & Small Multiples — Alpha Blending and facet_wrap() | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Double point `size = 6` inside `geom_point()` so distant outliers become easier to spot. | **ID:** Perbesar ukuran titik `size = 6` di `geom_point()` agar pencilan jauh lebih mudah terlihat.
  - _Rationale EN_: Larger opaque dots worsen overplotting and completely obscure underlying density.
  - _Rationale ID_: Memperbesar titik padat justru memperparah penumpukan dan menutupi kepadatan data.
- [   ] `opt_1`: **EN:** Remove axis tick scales via `theme_void()` so the colored dot cluster fills more canvas space. | **ID:** Hapus skala sumbu memakai `theme_void()` agar gugusan titik berwarna memenuhi lebih banyak ruang kanvas.
  - _Rationale EN_: Hiding axes removes quantitative distance and hour reference while leaving dots stacked.
  - _Rationale ID_: Menghapus sumbu menghilangkan informasi angka jarak dan jam tanpa mengurai tumpukan titik.
- [   ] `opt_2`: **EN:** Connect all 50,000 points sequentially with `geom_line()` ordered by `shipment_id`. | **ID:** Hubungkan seluruh 50.000 titik secara berurutan dengan `geom_line()` berdasarkan `shipment_id`.
  - _Rationale EN_: Drawing lines across unsorted scatter coordinates creates an unreadable spaghetti mesh.
  - _Rationale ID_: Menarik garis antar titik acak menghasilkan jaring garis kusut yang tidak terbaca.
- [KEY] `opt_3`: **EN:** Add `alpha = 0.2` transparency in `geom_point()` and facet panels with `facet_wrap(~ hub)`. | **ID:** Tambahkan transparansi `alpha = 0.2` di `geom_point()` serta pecah panel dengan `facet_wrap(~ hub)`.
  - _Rationale EN_: Correct: `alpha` exposes point density and `facet_wrap(~ hub)` isolates each hub on aligned comparative axes.
  - _Rationale ID_: Benar: `alpha` memperlihatkan kepadatan titik dan `facet_wrap(~ hub)` memisahkan tiap hub pada panel sejajar.

- **Explanation (EN)**: In `ggplot2`, lowering `alpha` reveals density gradients in dense scatters, and `facet_wrap(~ hub)` generates small multiples sharing identical scales so hub-specific slopes and outliers stand out clearly.
- **Explanation (ID)**: Di `ggplot2`, menurunkan `alpha` mengungkap kepadatan sebaran, sedangkan `facet_wrap(~ hub)` membuat panel kecil berskala seragam agar pola tiap hub tampak jelas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0046 — evaluation | L4 (Evaluate / situational_judgment)

- **EN Stem**: Preparing a 10-minute C-suite briefing on declining Q2 renewal rates, a junior analyst drafts 12 slides detailing SQL join schemas and data-cleaning regex rules before showing the retention finding on Slide 13. How should the lead analyst restructure the deck?
- **ID Stem**: Saat menyiapkan paparan 10 menit untuk direksi mengenai penurunan perpanjangan Q2, analis junior menyusun 12 slide berisi skema join SQL dan aturan regex pembersihan sebelum menampilkan temuan retensi di Slide 13. Bagaimana analis utama menata ulang dek presentasi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-R4DS-2ED` — R for Data Science: Import, Tidy, Transform, Visualize, and Model Data (Section: Data Presentation & Storytelling — Executive Summary Structure | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Lead Slide 1 with the core retention finding and quantified actions; move SQL cleaning to an appendix. | **ID:** Buka Slide 1 dengan temuan retensi inti dan opsi tindakan; pindahkan detail pembersihan SQL ke lampiran.
  - _Rationale EN_: Correct: Insight-first executive storytelling respects leadership decision focus while preserving technical rigor in backup slides.
  - _Rationale ID_: Benar: Penyajian berbasis temuan utama langsung menjawab kebutuhan keputusan direksi tanpa menghilangkan lampiran teknis.
- [   ] `opt_1`: **EN:** Keep the 12 cleaning slides upfront so executives trust that null values were carefully audited. | **ID:** Pertahankan 12 slide pembersihan di awal agar direksi yakin nilai kosong telah diaudit cermat.
  - _Rationale EN_: Burying the core insight until minute 9 risks losing executive attention before decisions happen.
  - _Rationale ID_: Menyembunyikan inti temuan hingga menit kesembilan berisiko membuat rapat habis waktu sebelum keputusan diambil.
- [   ] `opt_2`: **EN:** Delete all technical methodology notes entirely and present a single bullet slide without supporting charts. | **ID:** Hapus seluruh catatan metodologi teknis dan sajikan satu slide poin ringkas tanpa grafik pendukung.
  - _Rationale EN_: Removing visual evidence and appendix rigor undermines auditability if leadership probes assumptions.
  - _Rationale ID_: Menghapus grafik bukti dan catatan teknis melemahkan pertanggungjawaban saat direksi menguji asumsi.
- [   ] `opt_3`: **EN:** Paste raw spreadsheet pivot tables onto every slide so directors can calculate ratios themselves during the meeting. | **ID:** Tempelkan tabel pivot mentah di setiap slide agar para direktur menghitung rasio sendiri selama rapat.
  - _Rationale EN_: Unannotated raw tables force executives to hunt for takeaways instead of evaluating clear recommendations.
  - _Rationale ID_: Tabel mentah memaksa pimpinan mencari pola sendiri alih-alih membahas rekomendasi strategis.

- **Explanation (EN)**: During the Share phase, tailor narrative hierarchy to the audience: state the headline takeaway and business recommendation immediately, support with annotated visuals, and hold SQL/cleaning methodology in an appendix.
- **Explanation (ID)**: Pada tahap Share, sesuaikan alur cerita dengan audiens: sampaikan simpulan dan rekomendasi bisnis di awal, dukung dengan visual teranotasi, serta simpan rincian SQL di lampiran.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0047 — evaluation | L2 (Apply / quantitative)

- **EN Stem**: An app onboarding funnel tracks weekly users across four stages: `10,000` App Installs -> `6,000` Account Created -> `1,500` ID Verified -> `1,200` First Transfer. Which stage exhibits the steepest step-to-step drop-off percentage, and what is overall Install-to-Transfer conversion?
- **ID Stem**: Corong onboarding aplikasi mencatat pengguna mingguan dalam empat tahap: `10.000` Instalasi -> `6.000` Akun Dibuat -> `1.500` Verifikasi KTP -> `1.200` Transfer Pertama. Tahap mana yang mencatat persentase penurunan antar-langkah paling tajam, dan berapa konversi keseluruhan Instalasi-ke-Transfer?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Funnel & Conversion Analytics — Stage Bottleneck Quantification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Account Created -> ID Verified drops 45.0% relative to total installs; overall conversion is 15.0%. | **ID:** Akun Dibuat -> Verifikasi KTP turun 45,0% terhadap total instalasi; konversi keseluruhan adalah 15,0%.
  - _Rationale EN_: 4,500/10,000 measures share of initial installs rather than step-to-step conditional drop-off (75%), and overall conversion is 12%, not 15%.
  - _Rationale ID_: 4.500/10.000 adalah pangsa instalasi awal, bukan rasio penurunan antar-tahap (75%), dan total konversi adalah 12%.
- [KEY] `opt_1`: **EN:** Account Created -> ID Verified drops 75.0% (only 25.0% advance); overall funnel conversion is 12.0%. | **ID:** Akun Dibuat -> Verifikasi KTP turun 75,0% (25,0% lanjut); konversi corong keseluruhan 12,0%.
  - _Rationale EN_: Correct: Drop rates: Install->Acct = 40% (60% pass); Acct->ID = 4,500/6,000 = 75.0% drop (25% pass); ID->Transfer = 20% drop (80% pass). Overall = 1,200/10,000 = 12.0%.
  - _Rationale ID_: Benar: Penurunan Acct->ID = 4.500/6.000 = 75,0% (lulus 25,0%); konversi total = 1.200/10.000 = 12,0%.
- [   ] `opt_2`: **EN:** App Installs -> Account Created drops 40.0% and is the steepest bottleneck; overall conversion is 20.0%. | **ID:** Instalasi -> Akun Dibuat turun 40,0% dan menjadi sumbatan terparah; konversi keseluruhan adalah 20,0%.
  - _Rationale EN_: 40.0% drop (4,000 users) is smaller in both percentage and user volume than the 75.0% drop (4,500 users) at ID Verified, and 1,200/10,000 is 12%, not 20%.
  - _Rationale ID_: Penurunan 40,0% (4.000 pengguna) lebih kecil dibanding 75,0% (4.500 pengguna) di Verifikasi KTP, dan 1.200/10.000 adalah 12%.
- [   ] `opt_3`: **EN:** ID Verified -> First Transfer drops 80.0%; overall funnel conversion is 12.0%. | **ID:** Verifikasi KTP -> Transfer Pertama turun 80,0%; konversi keseluruhan corong adalah 12,0%.
  - _Rationale EN_: Confuses the 80.0% conversion rate (`1,200 / 1,500`) with a drop-off rate; actual drop-off there is 20.0% (300 users).
  - _Rationale ID_: Tertukar antara tingkat konversi 80,0% (`1.200 / 1.500`) dengan tingkat penurunan yang sebenarnya hanya 20,0%.

- **Explanation (EN)**: Step-to-step transitions: `10,000 -> 6,000` (40% drop), `6,000 -> 1,500` (4,500 lost = 75.0% drop), `1,500 -> 1,200` (20% drop). `ID Verified` loses 75% of stage entrants and 4,500 users—the top priority bottleneck—while overall conversion is `1,200 / 10,000 = 12.0%`.
- **Explanation (ID)**: Transisi antar tahap: `10.000 -> 6.000` (turun 40%), `6.000 -> 1.500` (hilang 4.500 = turun 75,0%), `1.500 -> 1.200` (turun 20%). Tahap `Verifikasi KTP` menjadi sumbatan utama, sementara konversi total adalah `1.200 / 10.000 = 12,0%`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0048 — evaluation | L4 (Evaluate / situational_judgment)

- **EN Stem**: An analyst models regional basket size using mobile loyalty-app receipts, which capture 58% of chain transactions while omitting 42% anonymous cash checkouts at rural counters. Before executives cut rural store SKUs based on the model, what disclosure is required in the Share readout?
- **ID Stem**: Seorang analis memodelkan ukuran keranjang belanja regional memakai struk aplikasi loyalitas seluler yang hanya mencakup 58% transaksi jaringan dan tidak merekam 42% belanja tunai anonim di kasir pedesaan. Sebelum direksi memangkas SKU toko desa berdasar model ini, pengungkapan apa yang wajib dicantumkan di laporan Share?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Completeness & Transparent Reporting of Coverage Limitations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Multiply rural app basket totals by `1 / 0.58` assuming cash shoppers purchase identical items as app members. | **ID:** Kalikan total keranjang aplikasi desa dengan `1 / 0,58` dengan asumsi pembeli tunai membeli produk persis sama.
  - _Rationale EN_: Cash shoppers often buy single daily staples unlike bulk promo app shoppers, invalidating uniform scaling.
  - _Rationale ID_: Pembeli tunai sering berbelanja item harian satuan berbeda dari pemburu promo aplikasi.
- [   ] `opt_1`: **EN:** Exclude rural branches entirely from the slide title without mentioning cash receipts. | **ID:** Hapus kata cabang pedesaan dari judul slide tanpa menyinggung transaksi tunai.
  - _Rationale EN_: Silent omission leaves leadership unaware why rural stores behave differently.
  - _Rationale ID_: Penghilangan diam-diam membuat pimpinan tidak memahami perbedaan perilaku toko pedesaan.
- [KEY] `opt_2`: **EN:** Flag the 42% uncaptured rural cash gap as a coverage limitation and recommend stratified sampling before SKU cuts. | **ID:** Cantumkan celah 42% transaksi tunai pedesaan sebagai keterbatasan cakupan dan rekomendasikan sampel terstratifikasi.
  - _Rationale EN_: Correct: Transparently surfacing coverage gaps prevents destructive merchandising decisions based on non-representative data.
  - _Rationale ID_: Benar: Mengungkapkan keterbatasan cakupan mencegah keputusan pemangkasan stok yang keliru akibat data tak representatif.
- [   ] `opt_3`: **EN:** Add a disclaimer in 7-point font on the last slide while keeping headline recommendations unchanged for rural SKU removal. | **ID:** Tambahkan catatan kecil berukuran 7 pt di slide terakhir sambil tetap merekomendasikan penghapusan SKU desa.
  - _Rationale EN_: Burying a 42% rural missingness bias in fine print misleads executive SKU decisions.
  - _Rationale ID_: Menyembunyikan bias hilangnya 42% data pedesaan dalam catatan kecil menyesatkan keputusan direksi.

- **Explanation (EN)**: ISO/IEC 25012 completeness and ethical Share communication demand highlighting systematic coverage gaps—especially when 42% unrecorded cash volume disproportionately represents rural shoppers.
- **Explanation (ID)**: Kelengkapan ISO/IEC 25012 dan etika penyajian Share mewajibkan pengungkapan kesenjangan cakupan secara gamblang—terlebih saat 42% transaksi tunai yang tak tercatat terkonsentrasi di segmen pedesaan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0049 — evaluation | L2 (Apply / situational_judgment)

- **EN Stem**: Analysis reveals carts between $35 and $48 convert 18% lower than carts over $50 (where free shipping triggers). How should the analyst frame the Act-phase recommendation so Merchandising and Finance can execute safely?
- **ID Stem**: Analisis mengungkap keranjang belanja senilai $35–$48 memiliki konversi 18% lebih rendah dibanding keranjang di atas $50 (batas bebas ongkos kirim). Bagaimana analis merumuskan rekomendasi tahap Act agar tim Dagang dan Keuangan dapat mengeksekusinya secara aman?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Analytics Operationalization — Experimental Action & Guardrail Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Recommend dropping the free shipping threshold to $0 nationwide tomorrow morning to maximize conversion. | **ID:** Sarankan penghapusan syarat minimum gratis ongkir menjadi $0 secara nasional besok pagi untuk memaksimalkan konversi.
  - _Rationale EN_: Eliminating shipping thresholds overnight without margin modeling could wipe out unit profitability.
  - _Rationale ID_: Menghapus batas minimum semalam tanpa menguji margin dapat menggerus profitabilitas pesanan kecil.
- [   ] `opt_1`: **EN:** Conclude the report after plotting the $35–$48 drop-off bar chart because operational testing belongs outside analytics. | **ID:** Akhiri laporan setelah menampilkan grafik penurunan $35–$48 karena pengujian operasional berada di luar ranah analitik.
  - _Rationale EN_: Stopping at passive charts misses the Act phase’s core goal of enabling measurable business action.
  - _Rationale ID_: Berhenti pada grafik deskriptif mengabaikan inti tahap Act untuk mendorong tindakan terukur.
- [   ] `opt_2`: **EN:** Raise all product base prices by $10 across the catalog so every shopper hits the $50 free shipping tier. | **ID:** Naikkan seluruh harga dasar produk sebesar $10 di katalog agar semua pembeli mencapai ambang $50 gratis ongkir.
  - _Rationale EN_: Broad price hikes lower top-of-funnel competitiveness without testing shipping elasticity.
  - _Rationale ID_: Kenaikan harga menyeluruh merusak daya saing tanpa menguji sensitivitas ongkos kirim.
- [KEY] `opt_3`: **EN:** Propose a 4-week randomized test lowering free shipping to $40 in two regions, tracking conversion and margin. | **ID:** Usulkan uji acak 4 minggu menurunkan gratis ongkir ke $40 di dua wilayah, memantau konversi dan margin kotor.
  - _Rationale EN_: Correct: Controlled rollout with clear owner, duration, target KPI, and margin guardrail validates net profit impact before global launch.
  - _Rationale ID_: Benar: Uji terkontrol dengan durasi, target konversi, dan pagar margin membuktikan dampak laba bersih sebelum peluncuran penuh.

- **Explanation (EN)**: In the Act phase, strong analytical recommendations specify concrete interventions, randomized pilot boundaries, assigned owners, primary uplift metrics, and financial guardrail thresholds (like contribution margin).
- **Explanation (ID)**: Pada tahap Act, rekomendasi analitik yang kuat merinci intervensi konkret, batas uji coba acak, penanggung jawab, metrik target, serta metrik penjaga keuangan (seperti margin kontribusi).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-DA-0050 — evaluation | L4 (Evaluate / situational_judgment)

- **EN Stem**: Sixty days after implementing a lead-scoring threshold built on 2025 enterprise sales data, Marketing retires its mid-tier plan, shifting smaller prospects into the enterprise queue. Dashboard volume spikes 40% while close rates plunge from 28% to 9%, yet static green KPI targets remain unchanged. What evaluation step is overdue?
- **ID Stem**: Enam puluh hari setelah menerapkan ambang skoring prospek berbasis data penjualan 2025, Pemasaran menghentikan paket menengah sehingga prospek kecil masuk ke antrean korporasi. Volume dasbor melonjak 40% sementara rasio tutup turun dari 28% ke 9%, namun target KPI hijau statis tidak berubah. Langkah evaluasi apa yang terlewat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality Monitoring — Concept Drift & Baseline Recalibration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Run a post-action baseline audit to recalibrate lead-scoring weights and segment targets for the new mix. | **ID:** Lakukan audit baseline pasca-tindakan untuk mengkalibrasi bobot skoring dan target segmen sesuai bauran baru.
  - _Rationale EN_: Correct: Business mix shifts introduce data drift that invalidates historical thresholds, requiring model and target recalibration.
  - _Rationale ID_: Benar: Pergeseran bauran pelanggan menimbulkan pergeseran distribusi (data drift) yang menuntut kalibrasi ulang bobot dan target.
- [   ] `opt_1`: **EN:** Keep the 2025 scoring thresholds frozen for 12 months so year-over-year historical dashboards stay comparable. | **ID:** Bekukan ambang skoring 2025 selama 12 bulan agar dasbor perbandingan tahunan tetap konsisten.
  - _Rationale EN_: Preserving broken historical weights wastes sales reps’ time chasing 9%-conversion misclassified leads.
  - _Rationale ID_: Mempertahankan bobot usang membuang waktu tim penjualan mengejar prospek berkonversi 9%.
- [   ] `opt_2`: **EN:** Hide close-rate percentages from the executive scorecard and highlight only the +40% pipeline volume spike. | **ID:** Sembunyikan persentase rasio tutup dari kartu skor eksekutif dan soroti lonjakan volume antrean +40% saja.
  - _Rationale EN_: Masking collapsing conversion behind raw lead volume creates deceptive reporting.
  - _Rationale ID_: Menutupi kejatuhan konversi di balik volume antrean mentah menghasilkan laporan yang menyesatkan.
- [   ] `opt_3`: **EN:** Switch the KPI chart from a weekly bar plot to a cumulative year-to-date area plot. | **ID:** Ubah grafik KPI dari batang mingguan menjadi grafik area kumulatif sepanjang tahun berjalan.
  - _Rationale EN_: Changing chart geometry hides recent post-policy decay rather than fixing the stale scoring logic.
  - _Rationale ID_: Mengubah bentuk grafik kumulatif hanya menyamarkan penurunan terbaru tanpa memperbaiki logika skoring.

- **Explanation (EN)**: Analytical systems require ongoing post-action monitoring. When pricing or product tiers shift underlying population distributions (data drift), analysts recalibrate scoring models, refresh baselines, and update segment KPI benchmarks.
- **Explanation (ID)**: Sistem analitik memerlukan pemantauan berkelanjutan pasca-tindakan. Ketika perubahan harga atau paket menggeser distribusi populasi (data drift), analis wajib mengkalibrasi ulang model skoring dan tolok ukur KPI.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

