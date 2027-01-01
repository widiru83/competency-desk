# SME Offline Review Sheet — MS-BA-CERT (v1.9.0)

- **Generated**: `2027-01-01T22:05:21.489Z`
- **Package Version**: `v1.9.0`
- **Package SHA-256**: `111c184ccc877b6e5c99088dfd8a5fd193ad07c6ddb3da5466383c2c954411c1`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## MS-BA-CERT-0001 — strategy_needs | L1 (Understand / conceptual)

- **EN Stem**: Beverage bottling plant directors ask the analyst to buy handheld barcode guns because warehouse pallet counts mismatch ERP totals every Friday. What should the analyst clarify before writing requirements?
- **ID Stem**: Direktur pabrik pembotolan minuman meminta analis membeli pemindai kode batang genggam karena hitungan palet gudang selisih dari ERP tiap Jumat. Apa yang harus diperjelas analis sebelum menulis kebutuhan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Analyzing Current State and Defining Business Needs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Schedule weekend forklift overtime to recount every finished beverage crate. | **ID:** Jadwalkan lembur forklift akhir pekan untuk menghitung ulang tiap peti minuman.
  - _Rationale EN_: Recurring manual recounts absorb ongoing labor expense as a workaround rather than addressing the systemic business need.
  - _Rationale ID_: Hitung ulang manual berulang hanya menjadi tambalan berbiaya tinggi tanpa menuntaskan kebutuhan bisnis secara sistematis.
- [KEY] `opt_1`: **EN:** Quantify the pallet variance root cause, cost, and affected shifts first. | **ID:** Ukur akar penyebab selisih palet, biaya dampak, dan giliran kerja terdampak.
  - _Rationale EN_: Correct: Framing the verified problem and magnitude prevents buying scanners that miss labeling or posting-delay root causes.
  - _Rationale ID_: Benar: Merumuskan masalah dan besaran dampaknya mencegah pembelian pemindai yang gagal mengatasi akar salah label atau telat input.
- [   ] `opt_2`: **EN:** Collect three scanner hardware bids using last year dock inventory specs. | **ID:** Kumpulkan tiga penawaran perangkat pemindai memakai spesifikasi gudang tahun lalu.
  - _Rationale EN_: Soliciting vendor quotes jumps straight into solution procurement before confirming whether scanning hardware solves the discrepancy.
  - _Rationale ID_: Meminta harga vendor melompat ke pengadaan solusi sebelum memastikan apakah pemindai memang menyelesaikan selisih stok.
- [   ] `opt_3`: **EN:** Draft mobile UI screens for dock clerks to scan broken glass returns. | **ID:** Susun layar aplikasi seluler bagi petugas dok untuk memindai botol pecah.
  - _Rationale EN_: Interface design assumes a custom scanning app is warranted before confirming where Friday inventory variances originate.
  - _Rationale ID_: Perancangan antarmuka berasumsi aplikasi khusus diperlukan sebelum memastikan titik awal munculnya selisih stok Jumat.

- **Explanation (EN)**: Effective business analysis starts by framing the problem or opportunity—measurable impact, frequency, and root cause—before evaluating candidate solutions such as scanners, barcode standards, or ERP cutoff timing.
- **Explanation (ID)**: Analisis bisnis efektif dimulai dengan merumuskan masalah atau peluang—dampak terukur, frekuensi, dan akar penyebab—sebelum mengevaluasi opsi solusi seperti pemindai, standar label, atau jadwal tutup buku ERP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0002 — strategy_needs | L2 (Apply / situational_judgment)

- **EN Stem**: Regional parcel hub executives declare they want "dramatically faster sorting throughput soon." Which objective statement meets SMART criteria and supports weekly analyst tracking?
- **ID Stem**: Eksekutif pusat paket regional menyatakan ingin "meningkatkan kecepatan sortir jauh lebih cepat segera." Pernyataan sasaran mana yang memenuhi kriteria SMART sekaligus mendukung pemantauan mingguan analis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Defining Future State Objectives and Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Cut miss-sort rate from 4.2% to 2.0% and raise on-time dispatch to 97% by Q4. | **ID:** Turunkan salah sortir dari 4,2% ke 2,0% dan capai kirim tepat waktu 97% pada Q4.
  - _Rationale EN_: Correct: It names exact metrics, baselines, achievable targets, operational relevance, and a concrete Q4 deadline.
  - _Rationale ID_: Benar: Sasaran ini memuat metrik pasti, basis awal, target realistis, relevansi operasi, serta tenggat Q4 yang jelas.
- [   ] `opt_1`: **EN:** Boost conveyor uptime meaningfully across all regional depots as fast as possible. | **ID:** Tingkatkan waktu aktif ban berjalan secara berarti di seluruh depo secepat mungkin.
  - _Rationale EN_: "Meaningfully" and "as fast as possible" lack numeric thresholds and a deadline, making pass/fail tracking impossible.
  - _Rationale ID_: Frasa "berarti" dan "secepat mungkin" tidak memiliki angka target maupun tenggat waktu sehingga sulit diukur.
- [   ] `opt_2`: **EN:** Reach zero parcel scans missed worldwide across every peak holiday shift. | **ID:** Capai nol paket terlewat pindai di seluruh dunia pada tiap giliran puncak liburan.
  - _Rationale EN_: Zero-defect perfection across peak shifts without baseline funding or timeline ignores realistic operational achievability.
  - _Rationale ID_: Target sempurna nol cacat pada musim puncak tanpa batas waktu atau basis realistis melanggar unsur ketercapaian.
- [   ] `opt_3`: **EN:** Run three courier coaching lunches per quarter to lift employee morale quickly. | **ID:** Adakan tiga makan siang pembinaan kurir per kuartal demi mendongkrak semangat cepat.
  - _Rationale EN_: Coaching lunches measure activity rather than sorting throughput outcomes, lacking direct numeric linkage to hub speed.
  - _Rationale ID_: Makan siang pembinaan sekadar mengukur aktivitas tanpa angka keterkaitan langsung ke hasil kecepatan sortir paket.

- **Explanation (EN)**: A SMART objective provides baseline, numeric target, scope, relevance, and date (e.g., 4.2% → 2.0% miss-sorts and 97% on-time dispatch by Q4), enabling objective baseline tracking and leading-indicator monitoring.
- **Explanation (ID)**: Sasaran SMART menyertakan angka dasar, target numerik, ruang lingkup, relevansi, dan tenggat (misalnya salah sortir 4,2% ke 2,0% dan kirim tepat waktu 97% pada Q4) agar kemajuan terukur objektif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0003 — strategy_needs | L3 (Analyze / situational_judgment)

- **EN Stem**: Municipal housing bureau teams redesign a subsidy application portal. City legal counsel holds statutory veto authority yet ignores weekly UX sprint demos, whereas tenant advocates attend every review without budget authority. How should engagement be tailored?
- **ID Stem**: Tim biro perumahan kota merancang ulang portal subsidi. Bagian hukum kota memegang hak veto regulasi tetapi melewatkan demo mingguan, sedangkan perwakilan penyewa aktif hadir tanpa wewenang anggaran. Bagaimana penyesuaian keterlibatannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Business Analysis Planning and Monitoring — Stakeholder Engagement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mandate legal counsel attendance at daily standups and cut tenant feedback loops. | **ID:** Wajibkan bagian hukum ikut rapat harian dan hentikan jalur umpan balik penyewa.
  - _Rationale EN_: Forcing daily sprint attendance alienates high-authority sponsors, while cutting tenants removes crucial usability signals.
  - _Rationale ID_: Memaksa kehadiran harian mengganggu pemegang otoritas, sedangkan memutus umpan balik penyewa menghilangkan sinyal kegunaan.
- [   ] `opt_1`: **EN:** Send identical 40-page technical logs monthly to both counsel and tenant groups. | **ID:** Kirim catatan teknis 40 halaman yang identik tiap bulan kepada kedua kelompok.
  - _Rationale EN_: Uniform dense packets waste attention and ignore differing authority, risk appetite, and usability information needs.
  - _Rationale ID_: Dokumen seragam yang tebal menguras perhatian serta mengabaikan perbedaan wewenang dan kebutuhan informasi kedua pihak.
- [   ] `opt_2`: **EN:** Wait until portal launch week to ask counsel to review statutory eligibility rules. | **ID:** Tunggu pekan peluncuran portal untuk meminta hukum memeriksa aturan kelayakan.
  - _Rationale EN_: Deferring veto-holder checks until go-live invites late compliance blocks and costly rework of portal eligibility logic.
  - _Rationale ID_: Menunda pemeriksaan pemegang veto hingga jelang rilis memicu pemblokiran regulasi serta bongkar ulang logika mahal.
- [KEY] `opt_3`: **EN:** Keep legal satisfied via milestone packs; keep tenant advocates actively updated. | **ID:** Puaskan bagian hukum lewat ringkasan tonggak; jaga penyewa tetap terinformasi.
  - _Rationale EN_: Correct: High-power/low-interest counsel needs concise statutory checkpoints; low-power/high-interest tenants benefit from steady updates.
  - _Rationale ID_: Benar: Bagian hukum berkuasa tinggi butuh ringkasan kepatuhan berkala; penyewa berminat tinggi butuh pembaruan rutin.

- **Explanation (EN)**: Power-interest mapping directs communication depth: Keep Satisfied (High Power, Low Interest) with crisp compliance checkpoints so veto risks surface early, and Keep Informed (Low Power, High Interest) with usable progress briefings.
- **Explanation (ID)**: Pemetaan kekuasaan-minat mengarahkan kedalaman komunikasi: Jaga Kepuasan (kuasa tinggi, minat rendah) lewat titik cek regulasi ringkas, dan Jaga Keterinformasian (kuasa rendah, minat tinggi) lewat pembaruan teratur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0004 — strategy_needs | L2 (Apply / situational_judgment)

- **EN Stem**: Specialty tea exporter staff notice phytosanitary export files stall every Tuesday because QA, Shipping, and Finance are all labeled "A" (Accountable) in the RACI sheet, while nobody is labeled "R." What fixes the matrix?
- **ID Stem**: Staf eksportir teh khusus melihat dokumen fitosanitari mandek tiap Selasa karena Mutu, Pengapalan, dan Keuangan sama-sama diberi label "A" (Accountable) di tabel RACI, sementara tidak ada label "R". Apa perbaikannya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Roles and Permissions Matrix (RACI) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Change every manager to "I" (Informed) and let shipping clerks waive inspections. | **ID:** Ubah seluruh manajer menjadi "I" (Informed) dan biarkan staf kirim melewati inspeksi.
  - _Rationale EN_: Removing Accountability altogether exposes tea shipments to customs rejection and phytosanitary regulatory penalties.
  - _Rationale ID_: Menghapus Akuntabilitas sepenuhnya membuka risiko penolakan pabean serta denda pelanggaran karantina ekspor.
- [   ] `opt_1`: **EN:** Drop the RACI table and rely on hallway reminders during Monday warehouse walks. | **ID:** Hapus tabel RACI dan cukup mengandalkan pengingat lisan saat inspeksi gudang Senin.
  - _Rationale EN_: Informal verbal cues evaporate during staff leave and audits, leaving export accountability unrecorded.
  - _Rationale ID_: Pengingat lisan mudah hilang saat pergantian giliran maupun audit sehingga akuntabilitas ekspor tidak terdokumentasi.
- [KEY] `opt_2`: **EN:** Assign one single "A" owner, name the "R" file preparer, and mark others C or I. | **ID:** Tetapkan satu pemilik "A", tunjuk staf "R" penyusun berkas, ubah lainnya C atau I.
  - _Rationale EN_: Correct: Single Accountability prevents diffused ownership, and explicit Responsibility ensures operational execution.
  - _Rationale ID_: Benar: Satu Akuntabilitas mencegah lempar tanggung jawab, dan satu atau lebih "R" menjamin pekerjaan benar-benar dikerjakan.
- [   ] `opt_3`: **EN:** Label all three managers both "A" and "R" so approvals require triple sign-off. | **ID:** Beri ketiga manajer label "A" sekaligus "R" agar tiap berkas butuh tiga tanda tangan.
  - _Rationale EN_: Multiple Accountable roles worsen approval bottlenecks and obscure who holds final tie-breaking decision authority.
  - _Rationale ID_: Lebih dari satu pemegang "A" memperparah hambatan persetujuan dan mengaburkan siapa pemutus akhir saat terjadi beda pendapat.

- **Explanation (EN)**: A sound RACI matrix requires exactly one Accountable (A) per deliverable/decision so ownership never diffuses, paired with clear Responsible (R) execution roles and Consulted (C) / Informed (I) input boundaries.
- **Explanation (ID)**: Matriks RACI yang valid menuntut tepat satu pemegang Accountable (A) per aktivitas agar keputusan tidak menggantung, dilengkapi peran Responsible (R) pelaksana serta batas Consulted (C) dan Informed (I).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0005 — strategy_needs | L2 (Apply / analytical)

- **EN Stem**: Cold-storage seafood depot leaders assess a $120,000 automated temperature-alert system yielding $50,000 net annual cash savings over 3 years at a 10% discount rate (PV factor sum ≈ 2.4869). What are its NPV, payback, and 3-year simple ROI?
- **ID Stem**: Pimpinan depo hasil laut beku menilai sistem peringatan suhu otomatis $120.000 yang menghemat kas bersih $50.000/tahun selama 3 tahun pada tingkat diskonto 10% (jumlah faktor PV ≈ 2,4869). Berapa NPV, payback, dan ROI sederhana 3 tahunnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Financial Analysis (NPV, Payback, and ROI) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** NPV +$12,434, payback 1.8 years, and 3-year simple ROI of 41.7%. | **ID:** NPV +$12.434, payback 1,8 tahun, dan ROI sederhana 3 tahun sebesar 41,7%.
  - _Rationale EN_: ROI of 41.7% mistakenly divides single-year inflow ($50k) by cost ($120k) instead of net cumulative gain ($30k ÷ $120k).
  - _Rationale ID_: ROI 41,7% keliru membagi arus kas satu tahun ($50k) dengan modal ($120k) alih-alih laba bersih kumulatif ($30k).
- [KEY] `opt_1`: **EN:** NPV +$4,343, payback 2.4 years, and 3-year simple ROI of 25.0%. | **ID:** NPV +$4.343, payback 2,4 tahun, dan ROI sederhana 3 tahun sebesar 25,0%.
  - _Rationale EN_: Correct: PV = $50,000 × 2.48685 = $124,343; NPV = +$4,343; payback = $120k/$50k = 2.4 yrs; ROI = $30k/$120k = 25.0%.
  - _Rationale ID_: Benar: PV = $50.000 × 2,48685 = $124.343; NPV = +$4.343; payback = 2,4 thn; ROI = ($150k − $120k)/$120k = 25,0%.
- [   ] `opt_2`: **EN:** NPV +$30,000, payback 2.4 years, and 3-year simple ROI of 25.0%. | **ID:** NPV +$30.000, payback 2,4 tahun, dan ROI sederhana 3 tahun sebesar 25,0%.
  - _Rationale EN_: Using +$30,000 forgets discounting entirely and confuses undiscounted net cash profit with Net Present Value.
  - _Rationale ID_: Angka +$30.000 mengabaikan diskonto waktu sehingga mencampuradukkan laba kas mentah dengan Net Present Value.
- [   ] `opt_3`: **EN:** NPV −$4,343, payback 2.9 years, and 3-year simple ROI of 20.0%. | **ID:** NPV −$4.343, payback 2,9 tahun, dan ROI sederhana 3 tahun sebesar 20,0%.
  - _Rationale EN_: Inverting the NPV sign reverses a financially viable result; $124,343 present value exceeds the $120,000 outlay.
  - _Rationale ID_: Tanda negatif membalik keputusan layak; nilai kini $124.343 justru melampaui investasi awal $120.000.

- **Explanation (EN)**: Discounting each $50,000 inflow at 10% yields $45,455 + $41,322 + $37,566 = $124,343. Subtracting the $120,000 outlay gives NPV = +$4,343 (> 0, viable). Payback is $120k ÷ $50k = 2.4 years, and undiscounted 3-year ROI is ($150k − $120k) ÷ $120k = 25.0%.
- **Explanation (ID)**: Diskonto tiap arus kas $50.000 pada 10% menghasilkan $45.455 + $41.322 + $37.566 = $124.343. Dikurangi biaya $120.000 diperoleh NPV +$4.343 (> 0, layak). Payback = 2,4 tahun dan ROI 3 tahun = 25,0%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0006 — strategy_needs | L2 (Apply / analytical)

- **EN Stem**: Fleet leasing firm analysts propose a Power Automate workflow costing $18,000 to build (amortized over 3 years) plus $3,600/year in licenses and upkeep. It cuts damage-claim intake from 12 minutes to 3 minutes at a $32/hour loaded clerk rate. What annual volume breaks even?
- **ID Stem**: Analis perusahaan sewa armada mengusulkan alur Power Automate berbiaya bangun $18.000 (diamortisasi 3 tahun) ditambah lisensi serta rawat $3.600/tahun. Input klaim turun dari 12 ke 3 menit pada upah staf $32/jam. Berapa volume klaim tahunan impasnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Business Case and Process Automation Economics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 2,000 claims per year (300 hours saved at $4.80 per claim). | **ID:** 2.000 klaim per tahun (300 jam hemat pada $4,80 per klaim).
  - _Rationale EN_: Correct: Annual cost = $6,000 + $3,600 = $9,600; savings = 0.15 hr × $32 = $4.80/claim; $9,600 ÷ $4.80 = 2,000 claims.
  - _Rationale ID_: Benar: Biaya tahunan = $6.000 + $3.600 = $9.600; hemat = 0,15 jam × $32 = $4,80/klaim; $9.600 ÷ $4,80 = 2.000 klaim.
- [   ] `opt_1`: **EN:** 1,500 claims each year (225 hours saved at $6.40 per claim). | **ID:** 1.500 klaim tiap tahun (225 jam hemat pada $6,40 per klaim).
  - _Rationale EN_: Using $6.40 treats all 12 manual minutes as eliminated, ignoring the 3 minutes still spent checking automated exceptions.
  - _Rationale ID_: Angka $6,40 menganggap seluruh 12 menit hilang padahal 3 menit tetap terpakai memeriksa pengecualian alur otomatis.
- [   ] `opt_2`: **EN:** 4,500 claims a year (675 hours saved at $4.80 per claim). | **ID:** 4.500 klaim setahun (675 jam hemat pada $4,80 per klaim).
  - _Rationale EN_: 4,500 claims charges the entire $18,000 build cost against Year 1 plus licenses ($21,600 ÷ $4.80) rather than amortizing it.
  - _Rationale ID_: Angka 4.500 membebankan seluruh biaya bangun $18.000 dalam satu tahun ($21.600 ÷ $4,80) tanpa amortisasi tiga tahun.
- [   ] `opt_3`: **EN:** 750 claims annually (112.5 hours saved at $4.80 per claim). | **ID:** 750 klaim per tahun (112,5 jam hemat pada $4,80 per klaim).
  - _Rationale EN_: 750 claims covers only the $3,600 annual license fee while omitting the $6,000/year amortized build investment.
  - _Rationale ID_: Angka 750 hanya menutup biaya lisensi $3.600 per tahun tanpa memasukkan amortisasi bangun $6.000 per tahun.

- **Explanation (EN)**: Annualized cost = ($18,000 ÷ 3) + $3,600 = $9,600/yr. Time saved per claim = 12 − 3 = 9 min (0.15 hr), saving 0.15 × $32 = $4.80 per claim. Breakeven = $9,600 ÷ $4.80 = 2,000 claims/yr (or 300 hours saved/yr).
- **Explanation (ID)**: Biaya tahunan = ($18.000 ÷ 3) + $3.600 = $9.600/tahun. Waktu hemat = 12 − 3 = 9 menit (0,15 jam), setara $4,80 per klaim. Titik impas = $9.600 ÷ $4,80 = 2.000 klaim/tahun (300 jam hemat/tahun).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0007 — strategy_needs | L5 (Analyze / complex_case)

- **EN Stem**: Private high school leaders want automated Friday alerts whenever a student misses three classes in two weeks. They already own a cloud LMS and Power BI, yet homeroom teachers enter paper slips every Monday and IDs differ between the LMS and registrar. Which gap assessment is most accurate?
- **ID Stem**: Pimpinan SMA swasta menginginkan peringatan otomatis tiap Jumat saat siswa absen tiga kelas dalam dua pekan. Mereka sudah memiliki LMS awan dan Power BI, namun wali kelas menyetor kertas tiap Senin serta ID siswa berbeda antara LMS dan tata usaha. Penilaian kesenjangan mana yang paling tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Assess Capability Gaps Across People, Process, Data, and Tech | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** License shortage alone; upgrading Power BI to Premium instantly solves alerts. | **ID:** Kekurangan lisensi semata; peningkatan Power BI Premium langsung memicu peringatan.
  - _Rationale EN_: Higher compute tiers cannot synchronize Monday paper logs or resolve broken student-ID keys across systems.
  - _Rationale ID_: Kapasitas komputasi tinggi tidak bisa menyinkronkan catatan kertas hari Senin atau menyamakan kunci ID siswa.
- [   ] `opt_1`: **EN:** Missing server RAM causes homeroom teachers to choose printed attendance sheets. | **ID:** Kurangnya RAM peladen memicu wali kelas memilih lembar absensi cetak mingguan.
  - _Rationale EN_: No infrastructure symptom is cited; paper habits reflect unredesigned process steps and missing teacher enablement.
  - _Rationale ID_: Tidak ada kendala perangkat keras; kebiasaan kertas mencerminkan alur kerja belum dirancang ulang serta pelatihan minim.
- [   ] `opt_2`: **EN:** Building a 3D campus map dashboard will encourage faster Monday slip entry. | **ID:** Membuat dasbor peta kampus 3D akan mempercepat setoran lembar absen hari Senin.
  - _Rationale EN_: Decorative visuals cannot deliver Friday alerts if raw attendance data arrives three days late without joined IDs.
  - _Rationale ID_: Visualisasi dekoratif gagal mengirim peringatan Jumat bila data absensi baru masuk tiga hari terlambat tanpa ID selaras.
- [KEY] `opt_3`: **EN:** Process latency, mismatched student IDs, and staff adoption gaps block alerts. | **ID:** Jeda proses input, beda ID data induk, dan adopsi staf menghalangi peringatan.
  - _Rationale EN_: Correct: Weekly paper entry destroys timeliness, mismatched IDs prevent joins, and workflow training is absent.
  - _Rationale ID_: Benar: Input kertas mingguan merusak ketepatan waktu, ID tak cocok menggagalkan relasi data, dan adopsi guru belum siap.

- **Explanation (EN)**: A holistic capability gap review separates technology ownership from operational readiness: Monday paper input creates a process lag, mismatched student IDs break data integration, and teachers need clear mobile entry habits before automated alerts can fire.
- **Explanation (ID)**: Analisis kesenjangan kapabilitas menilai kesiapan menyeluruh selain lisensi: input kertas Senin menciptakan jeda proses, perbedaan ID memutus integrasi data, dan guru memerlukan pelatihan alur digital sebelum peringatan otomatis berfungsi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0008 — strategy_needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: Hotel linen laundry managers already run Microsoft 365 and need a simple mobile checklist for drivers counting dirty versus clean bundles, syncing to existing SharePoint and Power BI reports within six weeks. They have no full-time software engineers. Which delivery option fits best?
- **ID Stem**: Manajer binatu linen hotel sudah memakai Microsoft 365 dan butuh daftar periksa seluler sederhana bagi sopir penghitung bundel kotor-bersih yang terhubung ke SharePoint dan Power BI dalam enam pekan tanpa insinyur perangkat lunak tetap. Opsi mana yang paling sesuai?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Define Change Strategy and Build-vs-Buy Options | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** License a global enterprise ERP laundry module priced for 50 regional factories. | **ID:** Lisensikan modul ERP binatu global yang dirancang untuk 50 pabrik regional.
  - _Rationale EN_: Heavy multi-site ERP suites add unnecessary cost, integration work, and change friction for a simple pickup form.
  - _Rationale ID_: ERP besar multi-pabrik menambah biaya, kerumitan integrasi, serta hambatan adopsi yang tidak sebanding kebutuhan.
- [   ] `opt_1`: **EN:** Continue texting driver counts via personal chat threads and copy weekly. | **ID:** Teruskan pengiriman angka sopir lewat obrolan pribadi lalu salin tiap pekan.
  - _Rationale EN_: Unstructured chats lose audit trails, introduce transcription typos, and fail live Power BI synchronization.
  - _Rationale ID_: Obrolan bebas menghilangkan jejak audit, memicu salah salin angka, serta gagal menyinkronkan laporan Power BI.
- [KEY] `opt_2`: **EN:** Build a lightweight Power Apps canvas flow linked natively to SharePoint. | **ID:** Bangun aplikasi Power Apps ringan yang terhubung langsung ke SharePoint.
  - _Rationale EN_: Correct: Low-code fits rapid internal checklists inside an M365 estate with zero full-time developer maintenance burden.
  - _Rationale ID_: Benar: Low-code cocok bagi alur internal cepat di ekosistem M365 tanpa beban pemeliharaan insinyur khusus.
- [   ] `opt_3`: **EN:** Commission a custom native iOS/Android microservices suite over twelve months. | **ID:** Pesan sistem layanan mikro iOS/Android khusus berdurasi dua belas bulan.
  - _Rationale EN_: Custom microservices grossly miss the six-week target and create unaffordable upkeep for a non-differentiating checklist.
  - _Rationale ID_: Arsitektur khusus meleset jauh dari tenggat enam pekan serta menimbulkan beban rawat tinggi bagi formulir sederhana.

- **Explanation (EN)**: Evaluating build vs buy vs low-code weighs strategic differentiation, timeline, existing ecosystem, and support talent. A 6-week internal driver checklist inside M365 is an ideal Power Platform low-code fit.
- **Explanation (ID)**: Pemilihan buat, beli, atau low-code menimbang nilai pembeda, tenggat, ekosistem yang ada, dan ketersediaan talenta. Daftar periksa sopir 6 pekan dalam ekosistem M365 paling tepat memakai Power Apps.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0009 — strategy_needs | L2 (Apply / situational_judgment)

- **EN Stem**: Livestock feed mill analysts face a fixed regulatory label launch in five weeks after losing two contractors. Backlog items include mandatory toxin-lot QR codes, batch-cost Excel exports, automated supplier SMS nudges, and dark-mode dashboard themes. How should MoSCoW protect go-live?
- **ID Stem**: Analis pabrik pakan ternak menghadapi tenggat peluncuran label wajib lima pekan lagi usai dua kontraktor keluar. Backlog berisi kode QR lot toksin wajib, ekspor Excel biaya, SMS pengingat pemasok, dan tema gelap dasbor. Bagaimana MoSCoW mengamankan rilis?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-AGILE-EXT-V2` — Agile Extension to the BABOK Guide — Version 2 (Section: Techniques — Prioritization Using MoSCoW Timeboxing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cut mandatory QR testing hours so automated supplier SMS ships on schedule. | **ID:** Pangkas jam uji kode QR wajib agar SMS pengingat pemasok rilis tepat waktu.
  - _Rationale EN_: Compromising regulatory QR quality for optional SMS notifications introduces severe product-recall exposure.
  - _Rationale ID_: Mengorbankan uji kode QR wajib demi fitur SMS opsional memicu risiko penarikan produk pakan dari pasar.
- [KEY] `opt_1`: **EN:** Keep QR lot labels as Must-Have; move dark-mode to Won’t; flex SMS to Could. | **ID:** Pertahankan QR lot sebagai Must; tema gelap Won’t; SMS menjadi Could.
  - _Rationale EN_: Correct: Regulatory compliance cannot slip, while cosmetic themes and automated nudges can defer cleanly to Phase 2.
  - _Rationale ID_: Benar: Kepatuhan label tidak boleh tertunda, sedangkan tema visual dan SMS otomatis aman ditunda ke fase berikutnya.
- [   ] `opt_2`: **EN:** Classify all four backlog requests as Must-Have to reassure impatient sponsors. | **ID:** Tetapkan keempat item sebagai Must-Have demi menenangkan sponsor tidak sabar.
  - _Rationale EN_: Labeling everything Must-Have removes scope buffers, virtually guaranteeing missed regulatory deadlines under reduced staffing.
  - _Rationale ID_: Melabeli semua fitur sebagai Must-Have menghilangkan bantalan cakupan dan hampir pasti menggagalkan tenggat regulasi.
- [   ] `opt_3`: **EN:** Swap dark-mode themes ahead of QR lot tracking because UI demos look sharp. | **ID:** Dahulukan tema gelap dibanding kode QR lot karena tampilan antarmuka memukau.
  - _Rationale EN_: Cosmetic appeal creates zero compliance protection and risks halting feed shipments past the mandatory legal date.
  - _Rationale ID_: Daya tarik visual tidak memenuhi syarat hukum sehingga berisiko menghentikan pengiriman pakan saat tenggat tiba.

- **Explanation (EN)**: MoSCoW enforces disciplined scoping for fixed-date releases: Must-Haves cover legal/safety viability, Should-Haves hold high value with temporary workarounds, Could-Haves absorb cuts first, and Won’t-Haves (this time) stay explicitly deferred.
- **Explanation (ID)**: MoSCoW menjaga disiplin tenggat tetap: Must-Have mencakup kepatuhan wajib, Should-Have bernilai tinggi namun punya cara sementara, Could-Have dikurangi lebih dulu, dan Won’t-Have ditunda resmi ke rilis berikutnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0010 — strategy_needs | L3 (Analyze / situational_judgment)

- **EN Stem**: Marine salvage desk planners score four candidate analytics tools: (1) Automated vessel-position email digest [High value, Low effort], (2) Full ERP overhaul [High value, High effort], (3) Office snack-inventory tracker [Low value, Low effort], and (4) Custom VR hull viewer [Low value, High effort]. What sequence delivers value fastest?
- **ID Stem**: Perencana meja penyelamatan laut menilai empat kandidat alat analitik: (1) Ringkasan email posisi kapal otomatis [Nilai tinggi, Usaha rendah], (2) Ganti ERP penuh [Nilai tinggi, Usaha tinggi], (3) Pelacak camilan kantor [Nilai rendah, Usaha rendah], (4) Penampil lambung VR [Nilai rendah, Usaha tinggi]. Urutan mana tercepat memberi nilai?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-AGILE-EXT-V2` — Agile Extension to the BABOK Guide — Version 2 (Section: Planning Horizon — Value-Versus-Effort Sequencing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Deliver the position digest first, plan ERP phases next, shelve the VR viewer. | **ID:** Kirim ringkasan kapal dahulu, rancang tahap ERP berikutnya, tunda penampil VR.
  - _Rationale EN_: Correct: Quick Wins unlock immediate visibility, Big Bets warrant staged planning, and Low-Value/High-Effort items are cut.
  - _Rationale ID_: Benar: Quick Win memberi manfaat cepat, proyek besar dirancang bertahap, dan item bernilai rendah-usaha tinggi dihentikan.
- [   ] `opt_1`: **EN:** Start the VR hull viewer immediately because complex graphics attract publicity. | **ID:** Mulai penampil lambung VR segera karena grafis canggih menarik publisitas.
  - _Rationale EN_: Pursuing Low-Value/High-Effort items locks scarce analyst hours inside a vanity tool with weak dispatch impact.
  - _Rationale ID_: Mengerjakan proyek bernilai rendah dan usaha tinggi mengunci waktu tim pada fitur pajangan minim dampak operasional.
- [   ] `opt_2`: **EN:** Ship all four simultaneously so every office department receives an equal win. | **ID:** Luncurkan keempatnya serentak agar setiap bagian kantor merasa diutamakan.
  - _Rationale EN_: Launching four concurrent tracks spreads a lean desk too thin, delaying both the digest and critical ERP scoping.
  - _Rationale ID_: Mengerjakan empat inisiatif sekaligus memecah fokus tim kecil sehingga menunda ringkasan kapal maupun kajian ERP.
- [   ] `opt_3`: **EN:** Spend Quarter 1 building the snack tracker ahead of vessel-position alerts. | **ID:** Habiskan Kuartal 1 membangun pelacak camilan sebelum peringatan posisi kapal.
  - _Rationale EN_: Fill-in tasks never displace High-Value/Low-Effort tools directly affecting costly marine tow dispatch decisions.
  - _Rationale ID_: Tugas pelengkap tidak boleh menggeser inisiatif bernilai tinggi yang memengaruhi biaya pengiriman kapal tunda.

- **Explanation (EN)**: A 2×2 Value-vs-Effort grid sequences execution rationally: Quick Wins (High/Low) go first, Major Projects (High/High) enter phased discovery, Fill-Ins (Low/Low) wait for spare capacity, and Money Pits (Low/High) are declined.
- **Explanation (ID)**: Matriks Nilai-vs-Usaha mengurutkan eksekusi rasional: Quick Win (Tinggi/Rendah) didahulukan, Proyek Besar (Tinggi/Tinggi) dibagi bertahap, Pengisi (Rendah/Rendah) menunggu waktu luang, dan Pemborosan (Rendah/Tinggi) ditolak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0011 — strategy_needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: Outpatient dental network analysts in Jakarta build a Power BI appointment no-show dashboard in early January 2027—days before Indonesia’s implementing data-protection regulation PP 33/2026 enters into force on January 16, 2027. A clinic manager suggests pulling full patient ID numbers, home addresses, and clinical notes into the shared workspace. What complies with privacy-by-design?
- **ID Stem**: Analis jaringan klinik gigi di Jakarta menyusun dasbor ketidakhadiran janji temu di awal Januari 2027—jelang berlakunya PP 33/2026 pada 16 Januari 2027. Manajer klinik menyarankan menarik NIK lengkap, alamat rumah, dan catatan medis ke ruang kerja bersama. Apa yang patuh prinsip privasi sejak awal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Security and Ethics — Privacy-by-Design and Minimization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Publish full patient names in Power BI now because legacy spreadsheets do it. | **ID:** Muat nama lengkap pasien di Power BI karena lembar kerja lama juga memuatnya.
  - _Rationale EN_: Legacy spreadsheet habits never override personal-data protection obligations or justify expanding broad workspace exposure.
  - _Rationale ID_: Kebiasaan lembar kerja lama tidak membenarkan perluasan paparan data pribadi di dasbor bersama.
- [   ] `opt_1`: **EN:** Email raw patient clinical notes as Excel attachments so branch clerks filter locally. | **ID:** Kirim catatan medis mentah via lampiran Excel agar staf cabang menyaring lokal.
  - _Rationale EN_: Uncontrolled email copies multiply breach blast radius and destroy centralized access logging and retention enforcement.
  - _Rationale ID_: Salinan Excel di surel menggandakan risiko kebocoran dan menghilangkan kendali akses serta masa simpan terpusat.
- [   ] `opt_2`: **EN:** Ignore privacy design changes until complaints arrive after the January 16 date. | **ID:** Abaikan penyesuaian desain privasi sampai muncul keluhan usai 16 Januari.
  - _Rationale EN_: Waiting reactively after the effective date leaves live production datasets non-compliant with UU PDP implementation duties.
  - _Rationale ID_: Menunggu keluhan pasca-tanggal berlaku membuat dataset produksi aktif melanggar kewajiban pelindungan data pribadi.
- [KEY] `opt_3`: **EN:** Exclude direct identifiers and clinical text; aggregate by pseudonymous patient key. | **ID:** Hapus identitas langsung serta catatan medis; gunakan kunci pasien pseudonim.
  - _Rationale EN_: Correct: Data minimization drops sensitive fields irrelevant to no-show scheduling patterns, lowering exposure ahead of enforcement.
  - _Rationale ID_: Benar: Minimisasi data membuang atribut sensitif yang tak relevan untuk tren batal hadir sehingga menekan risiko pelanggaran.

- **Explanation (EN)**: Under Indonesia’s UU PDP framework (with PP 33/2026 entering into force on January 16, 2027) and DAMA-DMBOK2 privacy ethics, analysts collect only fields needed for the business question—replacing direct identifiers and clinical notes with pseudonymous keys and aggregates.
- **Explanation (ID)**: Dalam kerangka UU PDP Indonesia (dengan PP 33/2026 berlaku 16 Januari 2027) serta etika data DAMA-DMBOK2, analis hanya memuat atribut relevan bagi analisis—mengganti identitas langsung dan catatan medis dengan kunci pseudonim serta agregasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0012 — strategy_needs | L3 (Analyze / analytical)

- **EN Stem**: Solar battery distributor analysts score three field-warranty options on a 1–10 scale with weights: Fit 40%, Security 30%, Cost 20%, Speed 10%. Scores (Fit/Sec/Cost/Speed): Alpha SaaS = 8/9/5/7; Beta Power Apps = 8/8/9/9; Gamma Custom = 10/8/4/3. Which option ranks highest and by what total score?
- **ID Stem**: Analis distributor baterai surya menilai tiga opsi garansi lapangan skala 1–10 dengan bobot: Kesesuaian 40%, Keamanan 30%, Biaya 20%, Kecepatan 10%. Skor (Sesuai/Aman/Biaya/Cepat): Alpha SaaS = 8/9/5/7; Beta Power Apps = 8/8/9/9; Gamma Kustom = 10/8/4/3. Opsi mana unggul dan berapa skor totalnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Decision Analysis and Weighted Scoring Matrix | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Gamma Custom wins at 8.10 because its perfect 10/10 Fit overrides weak Cost. | **ID:** Gamma Kustom unggul di 8,10 karena skor Kesesuaian 10/10 menutup lemahnya Biaya.
  - _Rationale EN_: Gamma’s weak Cost (4×0.20=0.80) and Speed (3×0.10=0.30) pull its weighted total down to 7.50—last place.
  - _Rationale ID_: Skor Biaya (0,80) dan Kecepatan (0,30) yang rendah menekan total berbobot Gamma menjadi 7,50 di peringkat terakhir.
- [   ] `opt_1`: **EN:** Alpha SaaS and Beta Power Apps tie at 7.90, requiring an executive coin toss. | **ID:** Alpha SaaS dan Beta Power Apps seri di 7,90 sehingga butuh penentuan acak.
  - _Rationale EN_: A 0.70-point gap separates Beta (8.30) from Alpha (7.60); Beta dominates Cost (+4) and Speed (+2) vs Security (−1).
  - _Rationale ID_: Terdapat selisih 0,70 poin antara Beta (8,30) dan Alpha (7,60); keunggulan Biaya (+4) serta Kecepatan (+2) Beta menentukan.
- [KEY] `opt_2`: **EN:** Beta Power Apps ranks first at 8.30, ahead of Alpha (7.60) and Gamma (7.50). | **ID:** Beta Power Apps unggul di 8,30, di atas Alpha (7,60) dan Gamma (7,50).
  - _Rationale EN_: Correct: Beta = 3.2+2.4+1.8+0.9 = 8.30; Alpha = 3.2+2.7+1.0+0.7 = 7.60; Gamma = 4.0+2.4+0.8+0.3 = 7.50.
  - _Rationale ID_: Benar: Beta = 3,2+2,4+1,8+0,9 = 8,30; Alpha = 3,2+2,7+1,0+0,7 = 7,60; Gamma = 4,0+2,4+0,8+0,3 = 7,50.
- [   ] `opt_3`: **EN:** Alpha SaaS wins at 7.25, ahead of Beta (8.50 raw average) and Gamma (6.25). | **ID:** Alpha SaaS unggul di 7,25, melampaui Beta dan Gamma pada rata-rata polos.
  - _Rationale EN_: Simple unweighted averages ignore priority weights—and even unweighted Beta (8.50) beats Alpha (7.25) and Gamma (6.25).
  - _Rationale ID_: Rata-rata tanpa bobot mengabaikan prioritas kriteria—bahkan tanpa bobot pun Beta (8,50) tetap mengungguli Alpha (7,25).

- **Explanation (EN)**: Multiplying each score by its criterion weight yields: Alpha SaaS = 7.60, Beta Power Apps = 8.30, and Gamma Custom = 7.50. Weighted matrices expose trade-offs transparently rather than letting one extreme score dictate selection.
- **Explanation (ID)**: Perkalian tiap skor dengan bobot menghasilkan: Alpha SaaS = 7,60, Beta Power Apps = 8,30, dan Gamma Kustom = 7,50. Matriks berbobot memperlihatkan kompromi secara transparan alih-alih terpaku satu skor ekstrem.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0013 — strategy_needs | L1 (Understand / conceptual)

- **EN Stem**: Publishing house divisions argue over whether "Active Subscriber" counts paused print accounts. Database admins say backups are green and refuse to pick a meaning. Under DAMA-DMBOK2, who resolves the business definition?
- **ID Stem**: Divisi rumah penerbitan berselisih apakah "Pelanggan Aktif" mencakup akun cetak yang dijeda. Admin basis data menyatakan cadangan normal dan enggan memilih arti. Menurut DAMA-DMBOK2, siapa yang menetapkan definisi bisnisnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Business Data Steward vs Technical Custodian Roles | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** External printing press vendor specifying definitions inside paper contracts. | **ID:** Vendor percetakan luar yang menyisipkan definisi dalam kontrak cetak kertas.
  - _Rationale EN_: Third-party printers lack enterprise authority over digital subscriber policies or consolidated revenue definitions.
  - _Rationale ID_: Pemasok cetak tidak memiliki kewenangan korporat atas kebijakan pelanggan digital maupun pelaporan terpadu.
- [KEY] `opt_1`: **EN:** Business Data Steward ratified by the cross-division data governance leads. | **ID:** Business Data Steward yang disahkan dewan tata kelola data lintas divisi.
  - _Rationale EN_: Correct: Business semantics and glossary definitions belong to Data Stewards accountable for meaning and downstream KPIs.
  - _Rationale ID_: Benar: Arti istilah dan glosarium bisnis menjadi tanggung jawab Data Steward yang memahami konteks KPI hilir.
- [   ] `opt_2`: **EN:** Database backup administrator acting unilaterally during night maintenance. | **ID:** Admin cadangan basis data yang memutuskan sepihak saat perawatan malam.
  - _Rationale EN_: IT custodians maintain platform availability and security—not commercial definitions of subscriber revenue status.
  - _Rationale ID_: Pengelola TI menjaga ketersediaan serta keamanan server, bukan makna komersial status pelanggan.
- [   ] `opt_3`: **EN:** Junior BI chart designer choosing whichever count fits bar widths cleanly. | **ID:** Desainer grafik BI junior yang memilih angka agar lebar batang terlihat rapi.
  - _Rationale EN_: Choosing metric definitions for visual aesthetics produces inconsistent executive reporting across publishing units.
  - _Rationale ID_: Menentukan definisi metrik demi estetika grafik menghasilkan laporan eksekutif tidak konsisten antar divisi.

- **Explanation (EN)**: DAMA-DMBOK2 cleanly separates Business Data Stewards (who define glossary terms, quality thresholds, and lineage intent) from Technical Custodians (who run servers, ETL schedules, encryption, and backups).
- **Explanation (ID)**: DAMA-DMBOK2 memisahkan secara tegas Business Data Steward (definisi istilah, aturan mutu, dan konteks bisnis) dari Technical Custodian (operasional server, jadwal ETL, enkripsi, dan pencadangan).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0014 — elicitation | L2 (Apply / situational_judgment)

- **EN Stem**: Diagnostic imaging center analysts have 30 minutes each with busy radiologists to understand recurring MRI idle gaps. Which interview opening question elicits reliable factual workflow evidence?
- **ID Stem**: Analis pusat pencitraan diagnostik mendapat waktu 30 menit bersama tiap dokter radiologi untuk menggali jeda kosong mesin MRI. Pertanyaan pembuka mana yang menggali bukti alur kerja faktual?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Structured Interviews and Open-Ended Questioning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Walk me through your last delayed MRI slot from arrival to scan completion. | **ID:** Ceritakan slot MRI terlambat terakhir mulai pasien tiba hingga pemindaian usai.
  - _Rationale EN_: Correct: Concrete recent walkthroughs capture actual handoffs, waits, and exceptions without biasing the clinician.
  - _Rationale ID_: Benar: Penelusuran kejadian nyata terbaru mengungkap serah terima, waktu tunggu, serta pengecualian tanpa menggiring opini.
- [   ] `opt_1`: **EN:** Do you agree our front-desk clerks cause most MRI delays by double-booking? | **ID:** Apakah Anda setuju bagian depan memicu sebagian besar jeda karena pesan ganda?
  - _Rationale EN_: Leading yes/no framing blames another team upfront and pressures the interviewee to confirm a hypothesis prematurely.
  - _Rationale ID_: Pertanyaan tertutup yang menyalahkan tim depan menggiring jawaban dan menutup kemungkinan akar masalah teknis lain.
- [   ] `opt_2`: **EN:** Which mobile notification color would eliminate scanner downtime fastest? | **ID:** Warna notifikasi ponsel apa yang paling cepat menghapus jeda mesin pemindai?
  - _Rationale EN_: Jumping to UI cosmetics skips problem discovery and presumes notification design fixes idle scheduling gaps.
  - _Rationale ID_: Melompat ke warna antarmuka melewati tahap penemuan masalah dan berasumsi notifikasi menjadi solusi utama.
- [   ] `opt_3`: **EN:** Would you confirm this vendor AI scheduler solves every clinic bottleneck? | **ID:** Bisakah Anda menyetujui penjadwal AI vendor ini mengatasi semua hambatan klinik?
  - _Rationale EN_: Pitching a vendor product during elicitation shuts down candid discussion of contrast-prep delays or room cleaning.
  - _Rationale ID_: Mempromosikan produk vendor saat wawancara mematikan diskusi jujur tentang kendala persiapan kontras atau pembersihan ruang.

- **Explanation (EN)**: Effective elicitation interviews prepare clear objectives, avoid leading or accusatory phrasing, and anchor on recent concrete walkthroughs so real operational exceptions emerge clearly.
- **Explanation (ID)**: Wawancara elisitasi yang efektif menyiapkan tujuan jelas, menghindari pertanyaan mengarahkan atau menyudutkan, dan berfokus pada penelusuran kasus nyata terbaru agar pengecualian lapangan terungkap.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0015 — elicitation | L2 (Apply / situational_judgment)

- **EN Stem**: Inter-island ferry operator teams run a 2-hour Joint Application Design (JAD) workshop on cargo check-in requirements. Twenty minutes in, one senior captain monopolizes airtime debating future terminal parking tariffs while clerks stay silent. How should the analyst respond?
- **ID Stem**: Tim operator feri antarpulau menggelar lokakarya JAD dua jam untuk kebutuhan lapor muatan kargo. Dua puluh menit berjalan, satu kapten senior mendominasi pembahasan tarif parkir masa depan sementara staf tiket diam. Apa respons analis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Facilitated Workshops and Parking-Lot Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Let the tariff argument fill ninety minutes because seniority signals priority. | **ID:** Biarkan debat tarif mengisi sembilan puluh menit karena senioritas berarti prioritas.
  - _Rationale EN_: Deferring silently to the loudest voice destroys workshop balance and leaves cargo check-in rules uncaptured.
  - _Rationale ID_: Membiarkan suara paling dominan merusak keseimbangan lokakarya serta menggagalkan perumusan aturan lapor muatan.
- [   ] `opt_1`: **EN:** Cancel the workshop immediately and replace all cargo rules with personal guesses. | **ID:** Batalkan lokakarya segera dan ganti seluruh aturan kargo dengan asumsi pribadi.
  - _Rationale EN_: Abandoning facilitation forfeits multi-role consensus and introduces unverified assumptions directly into design.
  - _Rationale ID_: Membatalkan lokakarya menghapus konsensus lintas peran dan memasukkan asumsi tak teruji ke rancangan sistem.
- [   ] `opt_2`: **EN:** Tell the captain to stop speaking harshly without recording the tariff concern. | **ID:** Tegur kapten secara keras tanpa mencatat kekhawatiran tarif yang disampaikan.
  - _Rationale EN_: Dismissing a senior stakeholder abruptly damages psychological safety and misses potential downstream integration impacts.
  - _Rationale ID_: Menegur keras tanpa mencatat isu merusak kepercayaan peserta serta melewatkan potensi dampak integrasi hilir.
- [KEY] `opt_3`: **EN:** Park the tariff topic visibly, revisit ground rules, and invite clerks directly. | **ID:** Catat topik tarif di papan parkir, ingatkan aturan, dan minta masukan staf tiket.
  - _Rationale EN_: Correct: A visible parking lot respects the senior voice without sacrificing agenda time or sidelining operational clerks.
  - _Rationale ID_: Benar: Papan parkir menghormati masukan senior tanpa mengorbankan waktu agenda maupun membungkam staf pelaksana.

- **Explanation (EN)**: Skilled workshop facilitators protect neutrality, timeboxes, and psychological safety: record out-of-scope points in a visible parking lot for follow-up, then invite underrepresented front-line participants by name.
- **Explanation (ID)**: Fasilitator lokakarya handal menjaga netralitas, batas waktu, dan kenyamanan peserta: catat isu di luar agenda pada papan parkir untuk tindak lanjut, lalu undang staf garis depan berbicara secara terarah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0016 — elicitation | L3 (Analyze / situational_judgment)

- **EN Stem**: Commercial bakery commissary supervisors insist every shift records mixer start times strictly in the ERP tablet. Yet analytics show 70% of batches cluster suspiciously at 11:58 a.m. Which elicitation technique best reveals what really happens on the flour-dusted floor?
- **ID Stem**: Penyelia dapur roti komersial menegaskan tiap giliran mencatat waktu mulai pencampur di tablet ERP. Namun data menunjukkan 70% batch menumpuk janggal pukul 11.58 siang. Teknik elisitasi mana paling tepat mengungkap fakta lantai produksi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Observation (Active and Passive Shadowing) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Read last year’s written mixer manual again inside headquarters meeting rooms. | **ID:** Baca ulang buku panduan mesin pencampur tahun lalu dari ruang rapat kantor pusat.
  - _Rationale EN_: Static manuals describe intended operations, not why real clerks delay typing until 11:58 a.m.
  - _Rationale ID_: Panduan statis hanya menampilkan prosedur ideal, bukan alasan petugas menunda pencatatan sampai pukul 11.58.
- [   ] `opt_1`: **EN:** Build a forecasting model treating 11:58 a.m. timestamps as true oven demand. | **ID:** Bangun model peramalan yang menganggap stempel 11.58 sebagai beban oven asli.
  - _Rationale EN_: Modeling artifact timestamps directly bakes dirty batch-entry habits into staffing and energy forecasts.
  - _Rationale ID_: Memodelkan waktu input tiruan langsung menanamkan kesalahan data ke rencana kapasitas tenaga dan listrik.
- [KEY] `opt_2`: **EN:** Conduct quiet floor shadowing during morning mixing to watch actual tablet use. | **ID:** Lakukan pengamatan langsung saat pencampuran pagi untuk melihat pemakaian tablet.
  - _Rationale EN_: Correct: Observation exposes real workarounds—such as scribbling times on cuffs and batch-typing before lunch.
  - _Rationale ID_: Benar: Pengamatan mengungkap jalan pintas nyata—misalnya mencatat di kertas lalu mengetik massal sebelum makan siang.
- [   ] `opt_3`: **EN:** Email a multiple-choice survey asking whether supervisors obey every written SOP. | **ID:** Kirim survei pilihan ganda menanyakan apakah penyelia mematuhi seluruh SOP resmi.
  - _Rationale EN_: Self-report surveys suffer social desirability bias and confirm stated policy rather than flour-floor reality.
  - _Rationale ID_: Survei penilaian mandiri rentan bias kepatuhan sehingga hanya mengulang isi SOP tertulis, bukan realitas lapangan.

- **Explanation (EN)**: When stated procedures contradict data anomalies (like 70% clustering right before lunch), contextual observation/shadowing uncovers tacit workarounds—such as flour gloves blocking touchscreens or shared tablets causing batch entry.
- **Explanation (ID)**: Ketika SOP bertolak belakang dengan anomali data (seperti 70% input menumpuk jelang istirahat), pengamatan lapangan mengungkap jalan pintas tersembunyi—misalnya sarung tangan tepung menyulitkan layar sentuh atau tablet dipakai bergantian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0017 — elicitation | L3 (Analyze / situational_judgment)

- **EN Stem**: Textile weaving mill SOP binders state dye-lot shrinkage tolerances sit strictly at 2.0%, yet two years of ERP adjustment logs show managers routinely approve up to 4.5% for cotton blends. How should the analyst handle this discrepancy during discovery?
- **ID Stem**: Dokumen SOP pabrik tenun menyatakan toleransi susut celup tepat 2,0%, namun log penyesuaian ERP dua tahun menunjukkan manajer rutin menyetujui hingga 4,5% untuk campuran katun. Bagaimana analis menangani selisih ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Document Analysis and Rule Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Raise every fabric type limit silently to 4.5% without consulting textile QA. | **ID:** Naikkan batas semua jenis kain menjadi 4,5% diam-diam tanpa konsultasi mutu.
  - _Rationale EN_: Broadening tolerance across synthetic lines masks real dye defects that only cotton blends legitimately exhibit.
  - _Rationale ID_: Melonggarkan batas untuk kain sintetis menyembunyikan cacat warna nyata karena perilaku susut tersebut khusus katun.
- [KEY] `opt_1`: **EN:** Flag the variance, analyze cotton-blend logs, and validate rules with ops SMEs. | **ID:** Tandai selisih, telaah log campuran katun, lalu validasi aturan bersama pakar.
  - _Rationale EN_: Correct: Triangulating written SOPs with empirical ERP logs and SME judgment prevents hardcoding obsolete tolerances.
  - _Rationale ID_: Benar: Memadukan SOP, bukti log ERP, dan konfirmasi pakar mencegah penulisan aturan usang ke dalam sistem baru.
- [   ] `opt_2`: **EN:** Hardcode 2.0% blindly into the new tracker because the binder carries a stamp. | **ID:** Tetapkan batas 2,0% secara kaku di sistem baru karena dokumen berstempel resmi.
  - _Rationale EN_: Copying stale tolerances blindly triggers constant exception overrides and recreates workarounds immediately after launch.
  - _Rationale ID_: Menyalin batas usang secara kaku memicu penolakan sistem terus-menerus serta memaksa jalan pintas sejak hari pertama.
- [   ] `opt_3`: **EN:** Delete the two-year adjustment log history to match the printed policy binder. | **ID:** Hapus riwayat log penyesuaian dua tahun agar selaras dengan dokumen cetak.
  - _Rationale EN_: Destroying empirical audit history conceals genuine material shrinkage behavior and breaches audit traceability.
  - _Rationale ID_: Menghapus bukti historis menyembunyikan sifat susut bahan sebenarnya serta melanggar ketertelusuran audit.

- **Explanation (EN)**: Existing documents accelerate discovery but reflect "work as imagined" rather than "work as done." Analysts cross-reference SOPs with empirical ERP logs and validate rule updates with domain SMEs.
- **Explanation (ID)**: Dokumen lama mempercepat penemuan awal namun sering memotret prosedur ideal alih-alih praktik aktual. Analis menyilangkan SOP dengan log ERP nyata dan memvalidasi aturan terbaru bersama pakar operasional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0018 — elicitation | L2 (Apply / situational_judgment)

- **EN Stem**: Ornamental plant nursery supervisors disagree sharply over which pest-check fields appear on mobile inspection forms. Developers offer to build a fully integrated Power Apps Dataverse build immediately. What prototype approach reduces rework best?
- **ID Stem**: Penyelia pembibitan tanaman hias berbeda pendapat tajam soal kolom inspeksi hama di formulir seluler. Pengembang menawarkan langsung membangun Power Apps terintegrasi Dataverse penuh. Pendekatan prototipe mana paling menekan bongkar ulang?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-AGILE-EXT-V2` — Agile Extension to the BABOK Guide — Version 2 (Section: Techniques — Low-Fidelity Prototyping and Rapid Feedback | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Sketch clickable low-fidelity wireframes and test sequence with supervisors first. | **ID:** Buat sketsa wireframe sederhana dan uji urutan kolom bersama penyelia lebih dulu.
  - _Rationale EN_: Correct: Cheap rough sketches invite honest structural critique and stabilize required fields before wiring Dataverse tables.
  - _Rationale ID_: Benar: Sketsa murah mendorong kritik jujur terhadap alur serta mematangkan kolom wajib sebelum membangun skema Dataverse.
- [   ] `opt_1`: **EN:** Build final pixel-polished production Dataverse connectors ahead of field review. | **ID:** Bangun konektor Dataverse produksi berdesain akhir sebelum ulasan lapangan.
  - _Rationale EN_: Polished early builds trigger sunk-cost reluctance and encourage stakeholders to nitpick colors instead of workflow logic.
  - _Rationale ID_: Bangunan terlalu matang sejak awal memicu rasa sayang mengubah serta mengalihkan fokus ke warna, bukan logika alur.
- [   ] `opt_2`: **EN:** Circulate a 35-page text table describing database column byte sizes alone. | **ID:** Edarkan tabel teks 35 halaman berisi ukuran byte kolom basis data semata.
  - _Rationale EN_: Dense technical schemas confuse greenhouse supervisors who react far more accurately to visual screen flows.
  - _Rationale ID_: Skema teknis padat menyulitkan penyelia kebun yang jauh lebih cepat memvalidasi alur layar secara visual.
- [   ] `opt_3`: **EN:** Include all 60 proposed columns permanently so supervisors ignore unused boxes. | **ID:** Masukkan seluruh 60 usulan kolom secara tetap agar penyelia melewati yang tak perlu.
  - _Rationale EN_: Bloated inspection screens slow greenhouse entry dramatically and generate sparse, inconsistent pest records.
  - _Rationale ID_: Layar inspeksi gemuk memperlambat pencatatan di lapangan dan menghasilkan data hama kosong tidak konsisten.

- **Explanation (EN)**: Low-fidelity wireframes allow rapid, inexpensive iteration on screen flow and essential fields while decisions remain fluid—avoiding costly Dataverse schema rework and premature polish bias.
- **Explanation (ID)**: Wireframe berfidelitas rendah memungkinkan iterasi cepat dan murah atas alur layar serta kolom inti saat keputusan masih cair—menghindari bongkar ulang skema Dataverse yang mahal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0019 — elicitation | L4 (Evaluate / analytical)

- **EN Stem**: Public municipal library analysts review a draft patron survey item: "How satisfied are you with our brilliantly fast e-book app and helpful weekend desk staff?" with options [Very Satisfied, Satisfied, Somewhat Satisfied]. Which flaws invalidate the result?
- **ID Stem**: Analis perpustakaan umum meninjau draf survei pemustaka: "Seberapa puas Anda dengan aplikasi e-book kami yang sangat cepat dan staf akhir pekan yang ramah?" beropsi [Sangat Puas, Puas, Cukup Puas]. Cacat mana merusak hasilnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Survey and Questionnaire Validity Design | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Too many short words; adding two more topics simplifies patron completion. | **ID:** Kalimat terlalu pendek; menambah dua topik lagi mempermudah pengisian pemustaka.
  - _Rationale EN_: Combining additional concepts worsens double-barreled ambiguity and leaves analysts unable to pinpoint which issue failed.
  - _Rationale ID_: Menggabungkan lebih banyak topik memperparah ambiguitas ganda sehingga analis tak bisa memilah aspek bermasalah.
- [   ] `opt_1`: **EN:** Missing open-text color theme preferences inside the mobile satisfaction banner. | **ID:** Kurangnya kolom teks bebas terkait selera warna pada spanduk survei seluler.
  - _Rationale EN_: Visual color preferences do not address the structural measurement bias ruining satisfaction percentages.
  - _Rationale ID_: Preferensi warna tampilan tidak memperbaiki bias pengukuran struktural yang merusak akurasi skor kepuasan.
- [   ] `opt_2`: **EN:** Acceptable wording provided analysts mail copies strictly to top-tier borrowers. | **ID:** Redaksi cukup sah asalkan survei dikirim khusus kepada peminjam paling aktif.
  - _Rationale EN_: Restricting respondents to loyal borrowers compounds sampling bias on top of the biased question and truncated scale.
  - _Rationale ID_: Membatasi responden pada peminjam paling aktif menambah bias sampel di atas pertanyaan dan skala yang sudah timpang.
- [KEY] `opt_3`: **EN:** Double-barreled, leading wording, and skewed scale missing negative options. | **ID:** Pertanyaan ganda, kata sifat menggiring, serta skala miring tanpa opsi negatif.
  - _Rationale EN_: Correct: Splitting the two topics, removing praise adjectives, and offering balanced negative-to-positive anchors restores validity.
  - _Rationale ID_: Benar: Memisahkan dua topik, menghapus pujian, serta menyediakan skala negatif-ke-positif seimbang memulihkan validitas data.

- **Explanation (EN)**: Survey integrity requires asking one neutral question at a time on a balanced scale (e.g., Very Dissatisfied → Very Satisfied). Double-barreled items, loaded praise ("brilliantly fast"), and missing negative choices systematically inflate scores.
- **Explanation (ID)**: Integritas survei menuntut satu pertanyaan netral per butir pada skala berimbang (Sangat Tidak Puas hingga Sangat Puas). Butir ganda, kata memuji, dan penghilangan opsi negatif secara sistematis menggelembungkan hasil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0020 — elicitation | L5 (Evaluate / complex_case)

- **EN Stem**: Dairy cooperative Finance directors demand cutting refrigerated butter stock by 35% to free cash, while Operations managers warn cuts will trigger costly supermarket shortage penalties. Negotiations stall in mutual blame. What facilitates an evidence-based agreement?
- **ID Stem**: Direksi Keuangan koperasi susu menuntut pemotongan stok mentega dingin 35% demi kas, sedangkan Manajer Operasi memperingatkan denda kekurangan stok di pasar swalayan. Negosiasi buntu saling menyalahkan. Apa jalan menuju kesepakatan berbasis bukti?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Underlying Competencies — Conflict Resolution and Trade-Off Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Adopt Finance’s 35% cut immediately because treasury owns quarterly reporting. | **ID:** Terapkan pemotongan 35% segera karena bendahara memegang laporan kuartalan.
  - _Rationale EN_: Imposing one function’s target unilaterally triggers retail chargebacks that erase the freed working-capital gains.
  - _Rationale ID_: Memaksakan target satu divisi secara sepihak memicu denda ritel yang menggerus manfaat kas yang dihemat.
- [   ] `opt_1`: **EN:** Remove shortage metrics from the executive dashboard to lower team tension. | **ID:** Hapus metrik kekurangan stok dari dasbor eksekutif untuk meredam ketegangan.
  - _Rationale EN_: Hiding service failures obscures business risk and prevents rational joint calibration of buffer stock.
  - _Rationale ID_: Menyembunyikan kegagalan layanan mengaburkan risiko bisnis dan menghalangi penentuan stok penyangga bersama.
- [KEY] `opt_2`: **EN:** Quantify cash freed versus stockout penalty risk across tiered buffer options. | **ID:** Hitung kas yang bebas versus risiko denda stok kosong pada opsi penyangga bertingkat.
  - _Rationale EN_: Correct: Framing shared working-capital and service-level trade-offs shifts debate from positions to measurable total impact.
  - _Rationale ID_: Benar: Membandingkan modal kerja dan risiko denda memindahkan diskusi dari posisi kaku ke dampak total yang terukur.
- [   ] `opt_3`: **EN:** Split the gap mechanically at 17.5% without modeling seasonal demand swings. | **ID:** Ambil jalan tengah kaku 17,5% tanpa memodelkan lonjakan permintaan musiman.
  - _Rationale EN_: Arbitrary midpoint splits ignore non-linear stockout curves and risk creating both excess slow SKUs and holiday shortages.
  - _Rationale ID_: Pembagian tengah acak mengabaikan kurva risiko kehabisan stok sehingga rawan menimbulkan kelebihan SKU lambat maupun kosong.

- **Explanation (EN)**: When Finance and Operations clash over opposing KPIs (cash tied up vs stockout risk), analysts surface shared objectives—total net enterprise profit—and model Pareto trade-offs across service-level tiers.
- **Explanation (ID)**: Saat Keuangan dan Operasi bentrok pada KPI berlawanan (modal kerja vs risiko kosong), analis mengangkat tujuan bersama—laba bersih total—dan memodelkan kompromi terukur pada beberapa tingkat layanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0021 — elicitation | L1 (Understand / conceptual)

- **EN Stem**: Veterinary hospital group intake leads sigh during discovery: "After 7 p.m. we practically skip entering vaccination lot codes just to clear waiting rooms." What active-listening response best surfaces the underlying requirement?
- **ID Stem**: Kepala pendaftaran jaringan klinik hewan menghela napas saat elisitasi: "Lewat jam 7 malam kami hampir melewatkan input kode lot vaksin demi cepat mengosongkan ruang tunggu." Respons menyimak aktif mana paling menggali kebutuhan mendasarnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Underlying Competencies — Active Listening and Elicitation Communication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Record a requirement to hire two extra night receptionists across every branch. | **ID:** Catat kebutuhan merekrut dua resepsionis malam tambahan di seluruh cabang.
  - _Rationale EN_: Prescribing headcount before probing why entry is slow may miss a simple barcode-scan fix costing a fraction as much.
  - _Rationale ID_: Mengusulkan tambah staf sebelum menelusuri penyebab lambat berisiko melewatkan perbaikan pemindaian yang jauh lebih hemat.
- [KEY] `opt_1`: **EN:** Paraphrase the queue pressure and ask what slows lot entry most after 7 p.m. | **ID:** Ulangi tekanan antrean dengan bahasa sendiri dan tanya penghambat input malam.
  - _Rationale EN_: Correct: Reflecting meaning without judgment invites specifics on lookup friction, barcode gaps, or mandatory field timing.
  - _Rationale ID_: Benar: Memantulkan maksud tanpa menghakimi membuka rincian hambatan pencarian, kode batang, atau urutan kolom wajib.
- [   ] `opt_2`: **EN:** Interrupt quickly to remind staff that skipping lot codes breaches policy. | **ID:** Potong cepat pembicaraan untuk mengingatkan bahwa melewati lot melanggar aturan.
  - _Rationale EN_: Reprimanding staff shuts down candid honesty and prevents hearing how UX bottlenecks push evening workarounds.
  - _Rationale ID_: Menegur saat wawancara menutup kejujuran staf dan menghalangi terungkapnya hambatan aplikasi di jam padat.
- [   ] `opt_3`: **EN:** Move straight to the next agenda slide to stay neatly inside thirty minutes. | **ID:** Lanjut ke salindia agenda berikutnya agar diskusi selesai tepat tiga puluh menit.
  - _Rationale EN_: Ignoring a critical compliance signal leaves evening vaccination traceability incomplete inside the redesigned workflow.
  - _Rationale ID_: Melewatkan sinyal kepatuhan penting membuat ketertelusuran vaksin malam hari tetap bolong pada alur baru.

- **Explanation (EN)**: Active listening combines empathetic paraphrasing, neutral tone, and follow-up open prompts so stakeholders feel safe revealing true bottlenecks and regulatory workarounds.
- **Explanation (ID)**: Menyimak aktif memadukan parafrase empatik, nada netral, serta pertanyaan lanjutan terbuka agar pemangku kepentingan merasa aman mengungkap hambatan nyata maupun jalan pintas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0022 — elicitation | L2 (Apply / situational_judgment)

- **EN Stem**: Certified timber exporter analysts finish interviewing customs, forestry, and sales teams about origin-label fields. Nobody objected during the closing call, yet departments previously contradicted each other on log-species codes. What confirms elicitation outputs reliably?
- **ID Stem**: Analis eksportir kayu bersertifikat selesai mewawancarai tim pabean, kehutanan, dan penjualan soal kolom label asal. Tak ada sanggahan di rapat penutup, namun sebelumnya kode jenis kayu sempat bertabrakan. Apa konfirmasi yang andal?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Elicitation and Collaboration — Confirm Elicitation Results | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Send structured notes covering resolved codes for explicit written sign-off. | **ID:** Kirim ringkasan kode terpilih untuk persetujuan tertulis pemilik proses.
  - _Rationale EN_: Correct: Explicit owner acknowledgement reconciles past contradictions and creates an auditable baseline before design.
  - _Rationale ID_: Benar: Konfirmasi tertulis resmi menyatukan perbedaan sebelumnya dan membentuk basis audit sebelum tahap perancangan.
- [   ] `opt_1`: **EN:** Treat silence on the closing video call as binding sign-off across every division. | **ID:** Anggap diamnya peserta di panggilan video akhir sebagai persetujuan mengikat.
  - _Rationale EN_: Silence often signals fatigue or unexamined detail rather than validated agreement on contentious species codes.
  - _Rationale ID_: Sikap diam sering menandakan kelelahan rapat atau detail belum dibaca, bukan kesepakatan valid atas kode kayu.
- [   ] `opt_2`: **EN:** Store raw audio recordings inside a private analyst laptop folder. | **ID:** Simpan rekaman audio mentah semata di dalam folder pribadi laptop analis.
  - _Rationale EN_: Unstructured recordings are unusable for development and fail shared transparency across export stakeholders.
  - _Rationale ID_: Rekaman mentah tak terstruktur sulit dipakai tim pengembang dan tidak transparan bagi divisi ekspor.
- [   ] `opt_3`: **EN:** Begin coding the label generator and show departments finalized fields at launch. | **ID:** Mulai pengkodean generator label lalu perlihatkan kolom jadi saat peluncuran.
  - _Rationale EN_: Deferring confirmation until release maximizes rework cost if customs rejects an unverified species-code schema.
  - _Rationale ID_: Menunda konfirmasi hingga peluncuran memperbesar biaya perbaikan apabila pabean menolak skema kode kayu.

- **Explanation (EN)**: Confirming elicitation results checks both fidelity (matches what each group actually meant) and consistency (no cross-team contradictions). Written summary review plus explicit accountable approval prevents silent misalignment.
- **Explanation (ID)**: Konfirmasi hasil elisitasi memeriksa ketepatan makna serta konsistensi lintas divisi. Pengiriman ringkasan tertulis yang diikuti persetujuan resmi pemilik proses mencegah salah paham tersembunyi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0023 — elicitation | L4 (Evaluate / situational_judgment)

- **EN Stem**: Regional coworking chain leaders want honest feedback on why corporate members cancel desks after six months. In previous town halls hosted by the VP of Sales, branch managers praised pricing uniformly even as churn climbed. Which elicitation mix fits best?
- **ID Stem**: Pimpinan jaringan ruang kerja bersama menginginkan masukan jujur penyebab anggota korporat berhenti usai enam bulan. Saat balai kota bersama VP Penjualan, manajer cabang seragam memuji tarif walau tingkat berhenti naik. Kombinasi elisitasi mana paling tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Elicitation and Collaboration — Prepare for Elicitation and Technique Fit | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Live recorded focus group chaired directly by the VP of Sales on Monday. | **ID:** Diskusi kelompok terrekam langsung yang dipimpin VP Penjualan pada hari Senin.
  - _Rationale EN_: Presence of the pricing owner during a recorded group session suppresses dissent and repeats polite bias.
  - _Rationale ID_: Kehadiran pemilik kebijakan tarif dalam rekaman kelompok membungkam kritik dan mengulang bias pujian semu.
- [   ] `opt_1`: **EN:** Public ranked leaderboard posting each manager’s cancellation critique openly. | **ID:** Papan peringkat terbuka yang memajang kritik pembatalan dari tiap manajer.
  - _Rationale EN_: Public attribution punishes honesty and discourages managers from flagging uncomfortable contract-flexibility flaws.
  - _Rationale ID_: Atribusi terbuka memicu kekhawatiran sanksi dan membuat manajer enggan mengungkap kelemahan kontrak.
- [   ] `opt_2`: **EN:** Reviewing brochure marketing copy alone inside headquarters slide decks. | **ID:** Meninjau naskah brosur pemasaran semata melalui salindia kantor pusat.
  - _Rationale EN_: Promotional brochures reflect advertised promises, not real member dissatisfaction drivers after month six.
  - _Rationale ID_: Brosur promosi hanya memuat janji iklan, bukan alasan nyata ketidakpuasan anggota di bulan keenam.
- [KEY] `opt_3`: **EN:** Anonymous exit surveys paired with confidential 1-on-1 branch interviews. | **ID:** Survei keluar anonim dipadukan wawancara empat mata rahasia bersama manajer.
  - _Rationale EN_: Correct: Anonymity and private channels remove VP retaliation pressure, exposing genuine pricing or noise-level drivers.
  - _Rationale ID_: Benar: Anonimitas dan ruang rahasia menghilangkan tekanan atasan sehingga alasan harga atau kenyamanan muncul jujur.

- **Explanation (EN)**: Selecting elicitation techniques requires evaluating politics, privacy, and honesty incentives. Combining anonymous quantitative exit surveys with confidential neutral 1-on-1 interviews surfaces root churn causes safely.
- **Explanation (ID)**: Pemilihan teknik elisitasi harus menimbang dinamika kekuasaan dan rasa aman. Kombinasi survei keluar anonim dan wawancara empat mata netral membuka penyebab berhenti berlangganan secara jujur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0024 — analysis_design | L2 (Apply / conceptual)

- **EN Stem**: Customs brokerage desk analysts model an import flow in BPMN 2.0.2 where every cleared shipment must undergo BOTH document verification and duty calculation at the same time, and release proceeds only after both finish. Which gateway pair represents this accurately?
- **ID Stem**: Analis jasa kepabeanan memodelkan alur impor di BPMN 2.0.2 di mana tiap kiriman wajib menjalani verifikasi dokumen DAN hitung bea secara bersamaan, lalu rilis berjalan setelah keduanya selesai. Pasangan gerbang mana yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OMG-BPMN-20` — Business Process Model and Notation (BPMN) — Version 2.0.2 (Section: Gateways — Parallel (AND) vs Exclusive (XOR) Synchronization Semantics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Event-Based gateway waiting for whichever single check finishes earliest. | **ID:** Gerbang Berbasis Kejadian yang langsung lanjut begitu satu cek lebih dulu selesai.
  - _Rationale EN_: Event-based branching races events and cancels losing paths, allowing cargo release before duty calculation finishes.
  - _Rationale ID_: Gerbang berbasis kejadian membatalkan jalur lambat sehingga barang bisa dirilis sebelum bea selesai dihitung.
- [   ] `opt_1`: **EN:** Diverging Parallel (+) split merged into an Exclusive (X) gateway downstream. | **ID:** Pencabang Paralel (+) yang digabungkan ke gerbang Eksklusif (X) di hilir.
  - _Rationale EN_: Merging parallel tokens through an XOR gateway passes each token forward separately, accidentally releasing shipments twice.
  - _Rationale ID_: Menggabungkan jalur paralel ke XOR meneruskan tiap token terpisah sehingga memicu rilis ganda tanpa sinkronisasi.
- [KEY] `opt_2`: **EN:** Diverging Parallel (+) gateway followed by a converging Parallel (+) join. | **ID:** Gerbang Paralel (+) pencabang diikuti gerbang gabung Paralel (+) sinkronisasi.
  - _Rationale EN_: Correct: Parallel (+) fires every branch concurrently and waits for all incoming tokens before authorizing release.
  - _Rationale ID_: Benar: Gerbang Paralel (+) menjalankan seluruh cabang serentak dan menunggu semua selesai sebelum lanjut merilis barang.
- [   ] `opt_3`: **EN:** Diverging Exclusive (X) gateway followed by a converging Exclusive (X) merge. | **ID:** Gerbang Eksklusif (X) pencabang diikuti gerbang gabung Eksklusif (X).
  - _Rationale EN_: Exclusive (X) picks strictly ONE path based on conditions, which would skip either document check or duty calculation.
  - _Rationale ID_: Eksklusif (X) hanya memilih SATU jalur bersyarat sehingga akan melewatkan salah satu pemeriksaan wajib.

- **Explanation (EN)**: In BPMN 2.0.2, Parallel (+) gateways split unconditional concurrent tasks and synchronize them at the matching join—ensuring both document verification and duty calculation finish before release triggers.
- **Explanation (ID)**: Dalam BPMN 2.0.2, gerbang Paralel (+) membagi tugas serentak tanpa syarat dan menyinkronkannya di gerbang gabung—memastikan verifikasi dokumen dan perhitungan bea tuntas sebelum rilis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0025 — analysis_design | L3 (Analyze / situational_judgment)

- **EN Stem**: Corporate catering kitchen analysts model ordering between their own Company Pool (Kitchen and Finance lanes) and a separate External Vendor Pool. A reviewer flags a solid Sequence Flow arrow drawn directly from the Kitchen lane to the Vendor Pool. How is this fixed per BPMN 2.0.2?
- **ID Stem**: Analis dapur katering korporat memodelkan pemesanan antara Pool Perusahaan sendiri (jalur Dapur dan Keuangan) dan Pool Vendor Eksternal terpisah. Peninjau menandai panah Sequence Flow padat yang menembus ke Pool Vendor. Bagaimana perbaikannya di BPMN 2.0.2?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OMG-BPMN-20` — Business Process Model and Notation (BPMN) — Version 2.0.2 (Section: Collaboration Diagrams — Pools, Lanes, Sequence Flows, and Message Flows | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Merge the external vendor inside the Finance lane with zero pool boundary line. | **ID:** Satukan vendor independen ke dalam jalur Keuangan tanpa batas pool terpisah.
  - _Rationale EN_: Hiding an external legal entity inside an internal lane blurs ownership, SLA control, and process orchestration boundaries.
  - _Rationale ID_: Menyatukan entitas hukum luar ke jalur internal mengaburkan batas kepemilikan, SLA, serta kontrol orkestrasi.
- [KEY] `opt_1`: **EN:** Dashed Message Flow across pools; solid Sequence Flow inside each pool. | **ID:** Message Flow putus-putus antar pool; Sequence Flow padat dalam satu pool.
  - _Rationale EN_: Correct: Sequence Flows control order inside one participant pool; Message Flows show cross-organization handoffs.
  - _Rationale ID_: Benar: Sequence Flow mengatur urutan dalam satu pool; Message Flow menggambarkan pertukaran pesan antar entitas terpisah.
- [   ] `opt_2`: **EN:** Draw solid Sequence Flows directly across pools and delete the Kitchen lane. | **ID:** Pertahankan Sequence Flow padat lintas pool lalu hapus jalur Dapur internal.
  - _Rationale EN_: BPMN 2.0.2 explicitly forbids Sequence Flows from crossing Pool boundaries regardless of lane count.
  - _Rationale ID_: BPMN 2.0.2 secara tegas melarang Sequence Flow melintasi batas Pool meskipun jumlah jalur internal diubah.
- [   ] `opt_3`: **EN:** Replace internal Kitchen-to-Finance solid arrows with dashed Message Flows. | **ID:** Ganti panah padat internal dari Dapur ke Keuangan menjadi Message Flow putus.
  - _Rationale EN_: Message Flows cannot connect elements inside the same Pool; internal lane handoffs use solid Sequence Flows.
  - _Rationale ID_: Message Flow tidak boleh menghubungkan elemen dalam satu Pool; serah terima antar jalur internal memakai Sequence Flow padat.

- **Explanation (EN)**: BPMN 2.0.2 separates orchestration inside a Pool (solid Sequence Flows crossing Lanes freely) from collaboration across Pools (dashed Message Flows carrying orders, invoices, or confirmations).
- **Explanation (ID)**: BPMN 2.0.2 memisahkan orkestrasi dalam satu Pool (Sequence Flow padat boleh melintasi Lane) dari kolaborasi antar Pool terpisah (Message Flow putus-putus untuk pesanan, faktur, atau konfirmasi).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0026 — analysis_design | L3 (Analyze / situational_judgment)

- **EN Stem**: Commercial HVAC contractor analysts model emergency chiller repair. If a technician stays on "Diagnose Unit" past 4 hours, dispatch MUST receive a warning alert—yet the technician MUST continue diagnosing uninterrupted until resolved. Which BPMN 2.0.2 symbol applies?
- **ID Stem**: Analis kontraktor HVAC memodelkan perbaikan pendingin darurat. Bila teknisi berada di tugas "Diagnosis Unit" lewat 4 jam, pusat kirim wajib menerima peringatan—tetapi teknisi harus tetap melanjutkan diagnosis tanpa terputus. Simbol BPMN 2.0.2 mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OMG-BPMN-20` — Business Process Model and Notation (BPMN) — Version 2.0.2 (Section: Events — Interrupting vs Non-Interrupting Boundary Timer Events | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Non-interrupting dashed-border Timer Boundary Event attached to Diagnose Unit. | **ID:** Timer Boundary Event non-interupsi bergaris putus pada tugas Diagnosis Unit.
  - _Rationale EN_: Correct: Dashed non-interrupting timers fire the parallel alert flow without aborting ongoing diagnostic work.
  - _Rationale ID_: Benar: Timer non-interupsi bergaris putus memicu jalur peringatan paralel tanpa membatalkan tugas diagnosis yang berjalan.
- [   ] `opt_1`: **EN:** Interrupting solid-border Timer Boundary Event cancelling the repair task. | **ID:** Timer Boundary Event interupsi bergaris padat yang menghentikan tugas diagnosis.
  - _Rationale EN_: An interrupting timer aborts the active diagnosis task at hour 4, contradicting the rule to let diagnosis continue.
  - _Rationale ID_: Timer interupsi membatalkan tugas diagnosis aktif pada jam ke-4 sehingga melanggar aturan kerja tak terputus.
- [   ] `opt_2`: **EN:** Terminate End Event linked straight after a 4-hour delay inside the main lane. | **ID:** Terminate End Event tepat setelah jeda 4 jam di dalam alur utama teknisi.
  - _Rationale EN_: A Terminate End Event destroys the entire process instance rather than issuing a supervisory alert alongside diagnosis.
  - _Rationale ID_: Terminate End Event mematikan seluruh instansi proses alih-alih mengirim peringatan paralel saat diagnosis berlangsung.
- [   ] `opt_3`: **EN:** Manual Compensation Event deleting prior technician inspection timestamps. | **ID:** Compensation Event manual yang menghapus stempel waktu pemeriksaan awal teknisi.
  - _Rationale EN_: Compensation reverses completed transactions; it is not designed for mid-task elapsed SLA notification reminders.
  - _Rationale ID_: Kompensasi dipakai membatalkan transaksi selesai, bukan mengirim pengingat waktu SLA di tengah tugas.

- **Explanation (EN)**: In BPMN 2.0.2, attaching a non-interrupting (dashed double-circle) Timer Boundary Event allows an SLA alert path to execute while keeping the core activity active until completion.
- **Explanation (ID)**: Dalam BPMN 2.0.2, Timer Boundary Event non-interupsi (lingkaran ganda garis putus) menjalankan jalur peringatan SLA secara paralel sembari menjaga tugas inti tetap berjalan sampai tuntas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0027 — analysis_design | L4 (Evaluate / situational_judgment)

- **EN Stem**: Light-rail ticketing agency stakeholders write a non-functional requirement: "The fare app shall load QR tickets super fast even during heavy rush hour." Under ISO/IEC/IEEE 29148:2018, which rewrite makes this requirement verifiable?
- **ID Stem**: Pemangku kepentingan tiket kereta ringan menulis kebutuhan non-fungsional: "Aplikasi tarif harus memuat QR tiket sangat cepat bahkan saat jam sibuk." Menurut ISO/IEC/IEEE 29148:2018, revisi mana yang terverifikasi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-29148-2018` — ISO/IEC/IEEE 29148:2018 Systems and Software Engineering — Requirements Engineering (Section: Characteristics of Well-Formed Requirements — Verifiability and Precision | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ensure QR tickets open briskly with smooth responsiveness for most commuters. | **ID:** Pastikan QR tiket terbuka cekatan dengan respons mulus bagi mayoritas penumpang.
  - _Rationale EN_: "Briskly," "smooth," and "most" remain subjective adjectives without numeric bounds or testable traffic conditions.
  - _Rationale ID_: Kata "cekatan", "mulus", dan "mayoritas" tetap subjektif tanpa batas angka maupun skenario beban terukur.
- [   ] `opt_1`: **EN:** Deliver instant zero-millisecond ticket loading across unlimited offline riders. | **ID:** Hadirkan pemuatan tiket instan nol milidetik untuk penumpang luring tak terbatas.
  - _Rationale EN_: Zero-millisecond latency for unlimited load is physically infeasible, violating ISO 29148 feasibility criteria.
  - _Rationale ID_: Latensi nol milidetik pada beban tak terbatas mustahil secara fisik sehingga melanggar syarat kelayakan ISO 29148.
- [   ] `opt_2`: **EN:** Use sleek commuter animations and load QR codes faster than competing buses. | **ID:** Gunakan animasi modern dan muat kode QR lebih cepat dari aplikasi bus pesaing.
  - _Rationale EN_: Bundling UI design preference with unmeasured competitor speed mixes two concerns and lacks a fixed acceptance baseline.
  - _Rationale ID_: Mencampur estetika animasi dan pembandingan pesaing tak terukur melanggar syarat tunggal serta ketiadaan tolok ukur.
- [KEY] `opt_3`: **EN:** Render valid QR ticket in ≤1.5 s (p95) at 5,000 concurrent taps on 4G. | **ID:** Muat QR tiket valid ≤1,5 detik (p95) pada 5.000 akses serentak jaringan 4G.
  - _Rationale EN_: Correct: It pairs measurable latency, percentile, peak load, and network condition so QA load tests pass or fail objectively.
  - _Rationale ID_: Benar: Kalimat memuat batas latensi, persentil, beban puncak, serta kondisi jaringan sehingga uji beban objektif.

- **Explanation (EN)**: ISO/IEC/IEEE 29148:2018 stresses verifiability and feasibility: specify exact metric, threshold (≤1.5 s at p95), workload (5,000 concurrent users), and environment (4G) so testing produces unambiguous evidence.
- **Explanation (ID)**: ISO/IEC/IEEE 29148:2018 menekankan keterujian dan kelayakan: cantumkan metrik pasti, ambang (≤1,5 detik p95), beban (5.000 pengguna serentak), serta lingkungan (4G) agar pengujian tegas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0028 — analysis_design | L2 (Apply / situational_judgment)

- **EN Stem**: Compounding pharmacy analysts write: "As a pharmacist, I want near-expiry alerts so stock stays safe." Which Given-When-Then acceptance criterion makes this story testable during Sprint Review?
- **ID Stem**: Analis apotek racikan menulis: "Sebagai apoteker, saya butuh peringatan kedaluwarsa agar stok aman." Kriteria penerimaan Given-When-Then mana yang membuat cerita ini teruji saat Sprint Review?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-AGILE-EXT-V2` — Agile Extension to the BABOK Guide — Version 2 (Section: Agile Techniques — User Stories and Behavior-Driven Acceptance Criteria | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Build a SQL stored procedure indexing table lot_meta with a nightly cron job. | **ID:** Bangun prosedur tersimpan SQL pada tabel lot_meta dengan tugas cron tengah malam.
  - _Rationale EN_: Database implementation instructions prescribe architecture without defining observable business acceptance behavior.
  - _Rationale ID_: Instruksi teknis basis data memaksakan arsitektur tanpa mendefinisikan perilaku bisnis yang dapat diamati pengguna.
- [   ] `opt_1`: **EN:** Ensure every expiry notice aligns smoothly with future warehouse growth goals. | **ID:** Pastikan tiap pesan kedaluwarsa selaras mulus dengan pertumbuhan gudang masa depan.
  - _Rationale EN_: Broad aspirational outcomes provide zero concrete conditions for confirming whether one lot triggers properly.
  - _Rationale ID_: Pernyataan aspiratif umum tidak memberi kondisi nyata untuk memeriksa apakah suatu lot benar memicu peringatan.
- [KEY] `opt_2`: **EN:** Given lot expires in ≤30 days, on stock sync show amber badge and block fill. | **ID:** Given lot ≤30 hari, when sinkron, beri lencana kuning dan tahan racikan.
  - _Rationale EN_: Correct: Concrete day threshold, trigger event, visible alert, and hard dispensing block give QA unambiguous pass/fail checks.
  - _Rationale ID_: Benar: Batas hari pasti, pemicu sinkron, tanda visual, dan blokir racik memberi uji lulus/gagal yang jelas bagi QA.
- [   ] `opt_3`: **EN:** Given inventory exists, when users feel worried, show a pleasant safety notice. | **ID:** Given stok tersedia, when pengguna khawatir, tampilkan pesan keamanan menyenangkan.
  - _Rationale EN_: Emotional states and "pleasant" notices cannot be automated or verified objectively inside pharmacy software testing.
  - _Rationale ID_: Kondisi emosi dan pesan "menyenangkan" tidak dapat diuji otomatis maupun dinilai objektif dalam perangkat lunak.

- **Explanation (EN)**: Acceptance criteria in Given-When-Then (Gherkin) format make user stories verifiable by locking precondition (≤30 days to expiry), event (stock sync), and deterministic system outcomes (amber badge + dispensing block).
- **Explanation (ID)**: Kriteria penerimaan Given-When-Then (Gherkin) menjadikan cerita pengguna teruji dengan mengunci prasyarat (≤30 hari), pemicu (sinkronisasi stok), serta hasil sistem tegas (lencana kuning + blokir racik).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0029 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: Plastics recycling plant analysts track daily bale-pickup tons in a star schema. In March, client EcoBox moved from Territory West to Territory North, and managers insist Q1 reports must still credit West while April+ credits North. Which dimensional design satisfies both?
- **ID Stem**: Analis pabrik daur ulang plastik melacak tonase bal harian pada skema bintang. Pada Maret, klien EcoBox pindah dari Wilayah Barat ke Utara, dan laporan Q1 harus tetap mencatat Barat sementara April+ ke Utara. Desain dimensi mana memenuhi keduanya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Modeling and Design — Star Schema Grain and SCD Type 2 | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Store territory directly on the date dimension instead of the client table. | **ID:** Simpan atribut wilayah di dimensi tanggal alih-alih tabel dimensi klien.
  - _Rationale EN_: Territories change per client independently of calendar dates; binding them to Calendar fails multi-client reality.
  - _Rationale ID_: Wilayah melekat pada tiap klien bukan kalender; menempatkannya di tabel tanggal menggagalkan perbedaan antar klien.
- [KEY] `opt_1`: **EN:** SCD Type 2 Client dimension with surrogate key, StartDate, EndDate, IsCurrent. | **ID:** Dimensi Klien SCD Tipe 2 berkunci surrogat, StartDate, EndDate, dan IsCurrent.
  - _Rationale EN_: Correct: Adding a new row with effective dates binds historical bale facts to West and new facts to North accurately.
  - _Rationale ID_: Benar: Menambah baris baru bertanggal berlaku mengikat fakta lama ke Wilayah Barat dan fakta baru ke Utara secara akurat.
- [   ] `opt_2`: **EN:** SCD Type 1 overwrite changing EcoBox Territory directly to North in place. | **ID:** SCD Tipe 1 yang menimpa langsung Wilayah EcoBox menjadi Utara pada baris lama.
  - _Rationale EN_: Type 1 destroys history, retroactively moving Q1 West tonnage into North and falsifying prior-quarter sales targets.
  - _Rationale ID_: Tipe 1 menghapus riwayat sehingga memindahkan tonase Q1 Barat ke Utara secara surut dan merusak evaluasi kuartal lalu.
- [   ] `opt_3`: **EN:** Flatten every territory and daily pickup into one wide Excel text column. | **ID:** Gabungkan seluruh wilayah serta tonase harian ke satu kolom teks Excel lebar.
  - _Rationale EN_: Denormalized text strings break relational star-schema slicing, surrogate joins, and historical aggregation accuracy.
  - _Rationale ID_: Teks datar merusak relasi skema bintang, kunci surrogat, serta keakuratan agregasi historis.

- **Explanation (EN)**: Defining clear fact grain (one row per client pickup per day) paired with SCD Type 2 on Dimension Client preserves point-in-time historical truth using surrogate keys, effective/end dates, and an IsCurrent flag.
- **Explanation (ID)**: Menetapkan granularitas fakta jelas (satu baris per jemputan klien per hari) dengan SCD Tipe 2 pada Dimensi Klien menjaga kebenaran sejarah melalui kunci surrogat, tanggal berlaku, dan penanda aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0030 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: Event equipment lessor SQL analysts join table `orders` (Order `EV-904`, `order_total = $1,200`) directly via `LEFT JOIN` to `shipments` (3 partial trucks for `EV-904`) and `payments` (2 split deposits for `EV-904`), then run `SUM(o.order_total)`. What distorted sum returns, and what fixes it?
- **ID Stem**: Analis SQL penyewa alat acara menggabung tabel `orders` (`EV-904`, `order_total = $1.200`) langsung via `LEFT JOIN` ke `shipments` (3 truk parsial) dan `payments` (2 cicilan), lalu menjalankan `SUM(o.order_total)`. Berapa hasil melencengnya dan apa solusinya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: SQL Join Semantics — Multi-Table Fan-Out and Pre-Aggregation CTEs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** $7,200 (6× fan-out); pre-aggregate each child table by order_id in CTEs first. | **ID:** $7.200 (lipat 6×); agregasi tiap tabel anak per order_id dalam CTE lebih dulu.
  - _Rationale EN_: Correct: 3 × 2 = 6 rows inflate $1,200 to $7,200 (+$6,000 error); aggregating each child to order grain restores 1:1 joins.
  - _Rationale ID_: Benar: 3 × 2 = 6 baris menggelembungkan $1.200 ke $7.200; agregasi per order_id memulihkan relasi 1:1 yang benar.
- [   ] `opt_1`: **EN:** $3,600 (3× fan-out); switch both joins from LEFT JOIN to INNER JOIN. | **ID:** $3.600 (lipat 3×); ubah kedua penggabungan LEFT JOIN menjadi INNER JOIN.
  - _Rationale EN_: INNER JOIN still produces 3 × 2 = 6 rows for matching orders, leaving the $7,200 inflation completely unchanged.
  - _Rationale ID_: INNER JOIN tetap menghasilkan 3 × 2 = 6 baris pada pesanan cocok sehingga penggelembungan $7.200 tidak berubah.
- [   ] `opt_2`: **EN:** $2,400 (2× fan-out); wrap o.order_total inside COALESCE(o.order_total, 0). | **ID:** $2.400 (lipat 2×); bungkus o.order_total memakai fungsi COALESCE(o.order_total, 0).
  - _Rationale EN_: COALESCE replaces NULLs with zero and does nothing to stop multiplying rows across two one-to-many child joins.
  - _Rationale ID_: COALESCE hanya mengganti NULL menjadi nol dan sama sekali tidak mencegah duplikasi baris akibat dua relasi 1:N.
- [   ] `opt_3`: **EN:** $1,200 exact; SQL automatically deduplicates parent columns in GROUP BY. | **ID:** $1.200 tepat; SQL otomatis menghapus duplikat kolom induk saat GROUP BY.
  - _Rationale EN_: SQL sums every row emitted by the FROM/JOIN clause; GROUP BY groups keys but never deduplicates repeated parent values.
  - _Rationale ID_: SQL menjumlahkan setiap baris hasil JOIN; GROUP BY mengelompokkan kunci tanpa menghapus angka induk yang berulang.

- **Explanation (EN)**: Joining two separate 1:N child tables directly to `orders` creates a Cartesian product per order (3 shipments × 2 payments = 6 rows). `SUM(o.order_total)` evaluates 6 × $1,200 = $7,200. Pre-aggregating children to `order_id` inside CTEs prevents fan-out.
- **Explanation (ID)**: Menggabung dua tabel anak 1:N langsung ke `orders` menciptakan produk Kartesian per pesanan (3 truk × 2 cicilan = 6 baris), sehingga `SUM` menghasilkan 6 × $1.200 = $7.200. Agregasi di CTE per `order_id` menghilangkan efek kipas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0031 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: Boutique hotel chain analysts write a query returning one row per property per month alongside that same property’s previous month ADR (Average Daily Rate) and running YTD revenue. Which SQL construct preserves row detail cleanly?
- **ID Stem**: Analis jaringan hotel butik menyusun kueri satu baris per properti per bulan lengkap dengan tarif harian rata-rata (ADR) bulan sebelumnya serta pendapatan kumulatif YTD. Konstruksi SQL mana menjaga rincian baris secara bersih?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: SQL Window Functions — PARTITION BY, LAG, and Running Totals | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** GROUP BY hotel_id alone with MAX(adr) to capture the prior calendar month. | **ID:** GROUP BY hotel_id semata memakai MAX(adr) untuk mengambil bulan sebelumnya.
  - _Rationale EN_: GROUP BY collapses monthly rows into one hotel row, and MAX returns the peak price rather than the preceding month.
  - _Rationale ID_: GROUP BY melebur baris bulanan menjadi satu, sedangkan MAX mengambil harga tertinggi bukan angka bulan sebelumnya.
- [   ] `opt_1`: **EN:** LAG(adr) OVER (ORDER BY month_date) without adding PARTITION BY hotel_id. | **ID:** LAG(adr) OVER (ORDER BY month_date) tanpa menambahkan PARTITION BY hotel_id.
  - _Rationale EN_: Omitting PARTITION BY leaks Hotel A’s December ADR straight into Hotel B’s January comparison row.
  - _Rationale ID_: Menghilangkan PARTITION BY membocorkan ADR Desember Hotel A ke baris perbandingan Januari Hotel B.
- [   ] `opt_2`: **EN:** CROSS JOIN tying every monthly row against every calendar day indiscriminately. | **ID:** CROSS JOIN yang mengaitkan setiap baris bulan dengan seluruh hari kalender.
  - _Rationale EN_: An unfiltered CROSS JOIN explodes table cardinality without computing ordered prior-month offsets or YTD totals.
  - _Rationale ID_: CROSS JOIN tanpa syarat meledakkan jumlah baris tanpa menghasilkan selisih bulan lalu maupun akumulasi YTD.
- [KEY] `opt_3`: **EN:** LAG(adr) and SUM(rev) OVER (PARTITION BY hotel_id ORDER BY month_date). | **ID:** LAG(adr) dan SUM(rev) OVER (PARTITION BY hotel_id ORDER BY month_date).
  - _Rationale EN_: Correct: Window functions partition cleanly per hotel without collapsing rows or leaking prior-hotel values across groups.
  - _Rationale ID_: Benar: Fungsi jendela mempartisi per hotel tanpa menggabungkan baris maupun mencampur nilai dari properti tetangga.

- **Explanation (EN)**: SQL window functions compute cross-row metrics (`LAG` for prior period, `SUM() OVER` for running YTD, `ROW_NUMBER` for latest status) while preserving original row grain—always partitioned correctly by entity key.
- **Explanation (ID)**: Fungsi jendela SQL menghitung metrik lintas baris (`LAG` untuk periode lalu, `SUM() OVER` untuk kumulatif YTD, `ROW_NUMBER` untuk baris terbaru) sambil menjaga rincian baris dengan `PARTITION BY` yang tepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0032 — analysis_design | L2 (Apply / situational_judgment)

- **EN Stem**: Architectural glass maker analysts ingest a wide sheet with columns `[Factory, Jan_2026, ..., Dec_2026]` alongside a 12-million-row SQL Server defects table. They want dynamic unpivoting when `Jan_2027` arrives plus fast SQL refresh. Which two Power Query practices succeed?
- **ID Stem**: Analis produsen kaca arsitektural memuat tabel lebar `[Factory, Jan_2026, ..., Dec_2026]` serta tabel cacat SQL Server 12 juta baris. Mereka butuh unpivot dinamis saat `Jan_2027` masuk dan refresh SQL cepat. Dua praktik Power Query mana berhasil?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query M — Dynamic Unpivot and Query Folding Order | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep all 24 future month columns wide and disable folding via Table.Buffer(). | **ID:** Biarkan seluruh 24 kolom bulan melebar dan matikan folding memakai Table.Buffer().
  - _Rationale EN_: Wide tables complicate time-intelligence slicing, and Table.Buffer drags all 12M rows locally before filtering.
  - _Rationale ID_: Tabel melebar menyulitkan analisis waktu, dan Table.Buffer menarik seluruh 12 juta baris ke memori lokal sebelum disaring.
- [   ] `opt_1`: **EN:** Convert defect dates to formatted text strings ahead of WHERE clause pushdown. | **ID:** Ubah tanggal cacat menjadi teks terformat sebelum penyaringan baris di SQL.
  - _Rationale EN_: Locale text formatting prevents index-friendly date predicates and commonly breaks query folding upstream.
  - _Rationale ID_: Konversi tanggal ke teks menghambat pemakaian indeks serta umumnya memutus eksekusi query folding di SQL Server.
- [KEY] `opt_2`: **EN:** Select Factory and Unpivot Other Columns; filter SQL rows before local M steps. | **ID:** Pilih Factory lalu Unpivot Other Columns; saring baris SQL sebelum langkah M lokal.
  - _Rationale EN_: Correct: Unpivot Other Columns captures new month columns automatically, and early SQL filters preserve upstream query folding.
  - _Rationale ID_: Benar: Unpivot Other Columns otomatis menyerap kolom bulan baru, dan filter dini menjaga query folding di sisi SQL.
- [   ] `opt_3`: **EN:** Unpivot Selected Columns (Jan–Dec); add custom Index column prior to SQL filter. | **ID:** Unpivot Selected Columns (Jan–Des); tambah kolom Index sebelum filter SQL.
  - _Rationale EN_: Unpivoting selected months hardcodes 2026 names (breaking Jan_2027), and adding Index early breaks SQL query folding.
  - _Rationale ID_: Memilih kolom bulan mengunci nama 2026 sehingga gagal di Jan_2027, dan Index dini memutus query folding SQL.

- **Explanation (EN)**: Selecting fixed key columns and applying "Unpivot Other Columns" handles newly added month columns dynamically. Ordering native filters early avoids breaking query folding on large SQL Server tables.
- **Explanation (ID)**: Memilih kolom kunci tetap lalu memakai "Unpivot Other Columns" membuat bulan baru otomatis tertata rapi. Menempatkan filter SQL sedini mungkin menjaga query folding pada tabel jutaan baris.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0033 — analysis_design | L2 (Apply / conceptual)

- **EN Stem**: Musical instrument importer analysts maintain a tariff lookup where buyers insert a "HS Subcode" column between SKU and Duty%. Their legacy `VLOOKUP(A2, Tariffs!$B$2:$F$500, 4, FALSE)` silently pulls wrong text, and they need a live filtered list of delayed shipments. Which modern Excel formulas solve both?
- **ID Stem**: Analis importir alat musik memakai pencarian tarif yang langsung salah kolom saat pembeli menyisipkan kolom "Subkode HS" di tengah tabel. `VLOOKUP` lama menarik teks keliru, serta tim butuh daftar dinamis kiriman terlambat. Rumus Excel modern mana menyelesaikan keduanya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Modern Excel — XLOOKUP Resilience and Dynamic Array Spilling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Paste values manually each Monday so inserted columns stop updating formulas. | **ID:** Tempel nilai statis tiap Senin agar sisipan kolom tidak menggeser rumus.
  - _Rationale EN_: Pasting static values breaks audit traceability and fails to capture tariff updates or new delayed orders.
  - _Rationale ID_: Menempel nilai mati merusak ketertelusuran audit serta gagal memuat pembaruan tarif maupun keterlambatan baru.
- [KEY] `opt_1`: **EN:** XLOOKUP with explicit return column plus FILTER array formula for delays. | **ID:** XLOOKUP dengan kolom hasil terpisah ditambah array dinamis FILTER untuk terlambat.
  - _Rationale EN_: Correct: XLOOKUP survives inserted columns and defaults to exact match; FILTER auto-expands as delayed rows change.
  - _Rationale ID_: Benar: XLOOKUP tahan sisipan kolom dan otomatis pencocokan tepat; FILTER memuai otomatis mengikuti daftar terlambat.
- [   ] `opt_2`: **EN:** Switch VLOOKUP’s fourth argument from FALSE to TRUE for approximate matching. | **ID:** Ubah argumen keempat VLOOKUP dari FALSE ke TRUE untuk pencocokan kira-kira.
  - _Rationale EN_: TRUE approximate matching requires sorted keys and returns incorrect tariff values for missing or unsorted SKUs.
  - _Rationale ID_: TRUE menuntut urutan terurut dan mengembalikan tarif salah ketika kode SKU hilang atau tidak berurutan.
- [   ] `opt_3`: **EN:** Use HLOOKUP across horizontal columns with manually copied static helper rows. | **ID:** Gunakan HLOOKUP mendatar dengan penyalinan baris pembantu manual tiap minggu.
  - _Rationale EN_: HLOOKUP searches rows horizontally rather than vertical SKU tables and requires rigid row-index counts.
  - _Rationale ID_: HLOOKUP mencari mendatar bukan vertikal serta tetap rapuh terhadap perubahan nomor indeks baris.

- **Explanation (EN)**: Modern Excel replaces brittle column-index `VLOOKUP` with `XLOOKUP` (explicit separate lookup/return vectors, left-lookup capable, exact match default) and uses dynamic array formulas (`FILTER`, `UNIQUE`, `SORT`) for live spilling views.
- **Explanation (ID)**: Excel modern mengganti `VLOOKUP` berindeks kaku dengan `XLOOKUP` (vektor cari dan hasil terpisah, cocok kiri, tepat secara bawaan) serta array dinamis (`FILTER`, `UNIQUE`, `SORT`) untuk daftar otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0034 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: Specialty coffee roaster analysts inspect a PivotTable showing "Average of GrossMargin%" = 42%, while `Total Gross Profit ÷ Total Revenue` is actually 31% because small high-margin bags skew the unweighted mean. They also need the exact wholesale price achieving $60,000 profit. What fixes both?
- **ID Stem**: Analis sangrai kopi khusus melihat PivotTable menampilkan "Rata-rata GrossMargin%" = 42%, padahal `Total Laba Kotor ÷ Total Pendapatan` hanya 31% akibat kantong kecil bermargin tinggi. Mereka juga mencari harga grosir untuk laba $60.000. Apa solusi keduanya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Excel Analytical Modeling — Calculated Fields vs Mean-of-Ratios and Goal Seek | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Add Pivot Calculated Field =Profit/Revenue; use Goal Seek to solve unit price. | **ID:** Buat Calculated Field =Laba/Pendapatan; pakai Goal Seek untuk mencari harga jual.
  - _Rationale EN_: Correct: Calculated fields divide aggregated sums properly (31%), and Goal Seek iterates one input cell to hit $60,000.
  - _Rationale ID_: Benar: Calculated Field membagi total teragregasi (31%), dan Goal Seek mengiterasi satu sel harga demi laba $60.000.
- [   ] `opt_1`: **EN:** Keep Average of GrossMargin% and run Scenario Manager without changing ratios. | **ID:** Biarkan Average GrossMargin% lalu buka Scenario Manager tanpa mengubah rasio.
  - _Rationale EN_: Averaging pre-computed row percentages treats a $10 sample identically to a $100,000 hotel contract, distorting profit.
  - _Rationale ID_: Merata-ratakan persentase baris menyamakan sampel $10 dengan kontrak $100.000 sehingga mendistorsi margin nyata.
- [   ] `opt_2`: **EN:** Sum row-level GrossMargin% values across bags inside the Pivot values pane. | **ID:** Jumlahkan nilai GrossMargin% tiap baris kantong kopi di area nilai PivotTable.
  - _Rationale EN_: Summing percentage ratios across transactions produces nonsensical multi-hundred-percent totals with no economic meaning.
  - _Rationale ID_: Menjumlahkan rasio persentase lintas transaksi menghasilkan angka ratusan persen tanpa makna finansial.
- [   ] `opt_3`: **EN:** Hide low-volume specialty bags manually using row filters until mean hits 31%. | **ID:** Sembunyikan kantong kopi kecil lewat filter baris agar rata-rata turun ke 31%.
  - _Rationale EN_: Filtering legitimate transactions drops real sales volume and hides specialty product profitability from executives.
  - _Rationale ID_: Menyaring transaksi sah menghapus omzet nyata dan menyembunyikan kontribusi produk khusus dari manajemen.

- **Explanation (EN)**: Never average row-level percentages (Simpson/weighting distortion); define PivotTable Calculated Fields or Power Pivot DAX `DIVIDE(SUM(Profit), SUM(Revenue))`. Use Goal Seek to back-solve a single input cell such as unit price.
- **Explanation (ID)**: Jangan pernah merata-ratakan persentase tingkat baris; buat Calculated Field di PivotTable atau ukuran DAX `DIVIDE(SUM(Laba), SUM(Pendapatan))`. Gunakan Goal Seek untuk mencari balik satu sel masukan seperti harga satuan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0035 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: Elevator servicing firm analysts compute YoY % revenue using `YoY% = DIVIDE([Rev] - [PY Rev], [PY Rev])` where `[PY Rev] = CALCULATE([Rev], SAMEPERIODLASTYEAR('Date'[Date]))`. Total Rev = $1,380,000 (PY = $1,200,000), while a new branch shows Rev = $45,000 (PY = BLANK). What displays?
- **ID Stem**: Analis perusahaan servis lift menghitung pertumbuhan YoY memakai `DIVIDE([Rev] - [PY Rev], [PY Rev])` dengan `SAMEPERIODLASTYEAR('Date'[Date])`. Total Rev = $1.380.000 (PY = $1.200.000), sedangkan cabang baru Rev = $45.000 (PY = BLANK). Apa yang tampil?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Model Data with DAX — Time Intelligence and Safe Division | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Total shows +13.0%; new branch displays Infinity error across card visuals. | **ID:** Total tampil +13,0%; cabang baru memunculkan galat Infinity pada kartu KPI.
  - _Rationale EN_: 13.0% mistakenly divides by current revenue ($180k ÷ $1,380k), and DIVIDE suppresses Infinity/NaN errors automatically.
  - _Rationale ID_: Angka 13,0% keliru membagi pendapatan tahun ini ($180k ÷ $1.380k), sedangkan DIVIDE mencegah galat Infinity.
- [   ] `opt_1`: **EN:** Total shows +15.0%; new branch displays +100.0% automatically as fallback. | **ID:** Total tampil +15,0%; cabang baru otomatis menampilkan +100,0% sebagai bawaan.
  - _Rationale EN_: DIVIDE’s omitted third argument defaults to BLANK(), not 100%; inventing +100% requires explicit business-rule coding.
  - _Rationale ID_: Argumen ketiga DIVIDE yang dikosongkan bernilai BLANK(), bukan 100%; angka 100% hanya muncul bila diatur eksplisit.
- [   ] `opt_2`: **EN:** Total shows +18.0%; new branch crashes the semantic model refresh entirely. | **ID:** Total tampil +18,0%; cabang baru menggagalkan refresh model semantik seluruhnya.
  - _Rationale EN_: $180k is 15% (not 18%) of $1,200k, and blank denominators in visual measures do not abort dataset refreshes.
  - _Rationale ID_: $180k adalah 15% (bukan 18%) dari $1.200k, dan penyebut kosong pada ukuran DAX tidak menggagalkan refresh dataset.
- [KEY] `opt_3`: **EN:** Total shows +15.0%; new branch evaluates cleanly to BLANK() with no error. | **ID:** Total tampil +15,0%; cabang baru tampil BLANK() bersih tanpa galat pembagian.
  - _Rationale EN_: Correct: ($1,380k − $1,200k) ÷ $1,200k = +15.0%, and DIVIDE safely emits BLANK() when denominator is zero or blank.
  - _Rationale ID_: Benar: ($1.380k − $1.200k) ÷ $1.200k = +15,0%, serta DIVIDE menghasilkan BLANK() aman saat penyebut kosong atau nol.

- **Explanation (EN)**: Always divide by the prior-year baseline: ($1,380,000 − $1,200,000) ÷ $1,200,000 = +15.0%. Using `DIVIDE(numerator, denominator)` prevents `#DIV/0!` or `Infinity` by defaulting to `BLANK()` for new branches lacking prior-year history.
- **Explanation (ID)**: Selalu bagi dengan basis tahun sebelumnya: ($1.380.000 − $1.200.000) ÷ $1.200.000 = +15,0%. Fungsi `DIVIDE` mencegah `#DIV/0!` atau `Infinity` dengan mengembalikan `BLANK()` untuk cabang baru tanpa riwayat tahun lalu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0036 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: Bulk grain terminal analysts add a calculated column `Port Tons = SUM(Shipments[MetricTons])` on table `Ports`, yet every single row displays the entire company’s 900,000-ton total instead of its own port tonnage. What explains this DAX behavior and fix?
- **ID Stem**: Analis terminal gandum curah menambah kolom kalkulasi `Port Tons = SUM(Shipments[MetricTons])` di tabel `Ports`, namun tiap baris menampilkan total 900.000 ton perusahaan alih-alih tonase pelabuhan itu. Mengapa hal ini terjadi dan bagaimana perbaikannya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: DAX Evaluation Context — Row Context, Filter Context, and Context Transition | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable the 1:N relationship and enable bi-directional filtering on every table. | **ID:** Matikan relasi 1:N dan aktifkan penyaringan dua arah di seluruh tabel model.
  - _Rationale EN_: Disabling relationships removes filtering altogether, and blanket bi-directional arrows introduce ambiguous paths.
  - _Rationale ID_: Mematikan relasi menghilangkan penyaringan, sedangkan dua arah menyeluruh memicu ambiguitas jalur model.
- [   ] `opt_1`: **EN:** Format MetricTons as Text so Power BI forces row-level string concatenation. | **ID:** Ubah format MetricTons menjadi Teks agar Power BI memaksa penggabungan per baris.
  - _Rationale EN_: Converting numeric tonnage to Text breaks arithmetic aggregation and disables SUM inside DAX measures.
  - _Rationale ID_: Mengubah angka tonase ke Teks merusak perhitungan aritmatika serta mematikan fungsi SUM dalam DAX.
- [KEY] `opt_2`: **EN:** Row context does not filter related tables; wrap SUM in CALCULATE or a Measure. | **ID:** Row context tak menyaring tabel relasi; bungkus SUM di CALCULATE atau Measure.
  - _Rationale EN_: Correct: CALCULATE triggers context transition, turning the current Port row into an active filter over Shipments.
  - _Rationale ID_: Benar: CALCULATE memicu transisi konteks yang mengubah baris Pelabuhan aktif menjadi filter bagi tabel Shipments.
- [   ] `opt_3`: **EN:** SUM only reads the first alphabetized port row unless wrapped in DISTINCT. | **ID:** SUM hanya membaca baris pelabuhan pertama kecuali dibungkus fungsi DISTINCT.
  - _Rationale EN_: SUM reads every visible row in filter context—here all 900k tons—not just one alphabetically first row.
  - _Rationale ID_: SUM menjumlahkan seluruh baris terlihat dalam konteks filter (900 ribu ton), bukan satu baris urutan abjad pertama.

- **Explanation (EN)**: A calculated column evaluates in **row context**, which knows the current row values but does NOT automatically filter the many-side `Shipments` table. Wrapping `CALCULATE(SUM(...))`—or using a Measure (implicit `CALCULATE`)—executes **context transition**.
- **Explanation (ID)**: Kolom kalkulasi berjalan pada **row context** yang tidak otomatis menyaring tabel relasi `Shipments`. Membungkusnya dengan `CALCULATE(SUM(...))`—atau memakai Measure—memicu **context transition** ke filter context.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0037 — analysis_design | L4 (Evaluate / situational_judgment)

- **EN Stem**: Rural fiber ISP analysts share one Power BI report with 140 district managers who must view strictly their own outage KPIs. Static hard-coded roles fail whenever staff transfer districts, and two managers assigned "Contributor" still view all districts. What fixes both issues?
- **ID Stem**: Analis ISP serat optik pedesaan membagikan satu laporan Power BI ke 140 manajer distrik yang hanya boleh melihat KPI wilayah sendiri. Peran statis gagal saat mutasi, dan dua manajer berstatus "Contributor" masih melihat semua distrik. Apa solusi keduanya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Deploy and Maintain Assets — Dynamic Row-Level Security and Workspace Roles | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Upgrade those two Contributor managers to Workspace Admin to tighten controls. | **ID:** Naikkan kedua manajer Contributor menjadi Admin ruang kerja untuk memperketat izin.
  - _Rationale EN_: Workspace Admin, Member, and Contributor roles all bypass Power BI Row-Level Security completely.
  - _Rationale ID_: Peran Admin, Member, dan Contributor seluruhnya melewati proteksi Row-Level Security di Power BI.
- [KEY] `opt_1`: **EN:** Use dynamic RLS via USERPRINCIPALNAME() mapping and restrict users to Viewer. | **ID:** Terapkan RLS dinamis via USERPRINCIPALNAME() dan batasi peran pengguna ke Viewer.
  - _Rationale EN_: Correct: One dynamic mapping table updates automatically on transfers, and Viewer role enforces RLS (Contributor bypasses it).
  - _Rationale ID_: Benar: Satu tabel pemetaan dinamis mengikuti mutasi otomatis, dan peran Viewer wajib agar RLS tidak dilewati Contributor.
- [   ] `opt_2`: **EN:** Maintain 140 separate PBIX file copies emailed privately every Monday morning. | **ID:** Kelola 140 salinan berkas PBIX terpisah yang dikirim lewat surel tiap Senin.
  - _Rationale EN_: Cloning 140 reports destroys single-source governance and multiplies metric drift and maintenance defects.
  - _Rationale ID_: Menggandakan 140 laporan merusak tata kelola sumber tunggal serta memperparah risiko perbedaan rumus KPI.
- [   ] `opt_3`: **EN:** Add a default slicer for District Name and ask managers not to clear checkboxes. | **ID:** Pasang slicer nama distrik awal lalu minta manajer tidak menghapus centang filter.
  - _Rationale EN_: Visual slicers are UX convenience controls—not security boundaries—leaving other districts exposed via one click.
  - _Rationale ID_: Slicer visual hanya fitur kenyamanan, bukan batas keamanan data sehingga wilayah lain terbuka dengan satu klik.

- **Explanation (EN)**: Dynamic RLS replaces dozens of static roles with one rule referencing a security-bridge table (`[ManagerEmail] = USERPRINCIPALNAME()`). Crucially, RLS applies ONLY to users granted the **Viewer** workspace role (or App audience without Build).
- **Explanation (ID)**: RLS dinamis menggantikan ratusan peran statis dengan satu aturan memakai tabel pemetaan (`[ManagerEmail] = USERPRINCIPALNAME()`). RLS hanya aktif bagi pengguna berperanan **Viewer**—bukan Contributor, Member, atau Admin.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0038 — analysis_design | L2 (Apply / situational_judgment)

- **EN Stem**: Regional electric utility analysts wait 90 minutes each morning as Power BI reloads 5 years of smart-meter readings, even though only the last 3 days change. Which incremental refresh configuration keeps 5-year history and prevents duplicate boundary timestamps?
- **ID Stem**: Analis utilitas listrik regional menunggu 90 menit tiap pagi karena Power BI memuat ulang 5 tahun bacaan meteran pintar, padahal hanya 3 hari terakhir berubah. Konfigurasi incremental refresh mana menjaga riwayat 5 tahun tanpa duplikasi batas waktu?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Configure Semantic Model Refresh — Incremental Refresh Parameters | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Filter using >= RangeStart and < RangeEnd; store 5 yrs, refresh last 3 days. | **ID:** Saring >= RangeStart dan < RangeEnd; simpan 5 tahun, muat ulang 3 hari terakhir.
  - _Rationale EN_: Correct: Half-open intervals (`>=` and `<`) prevent boundary double-counting, while refreshing 3 rolling days slashes runtime.
  - _Rationale ID_: Benar: Interval setengah terbuka mencegah hitung ganda di perbatasan hari, dan muat ulang 3 hari memangkas durasi drastis.
- [   ] `opt_1`: **EN:** Filter with >= RangeStart and <= RangeEnd on both edges inside Power Query. | **ID:** Saring >= RangeStart dan <= RangeEnd inklusif di kedua sisi dalam Power Query.
  - _Rationale EN_: Inclusive `<=` on both ends duplicates midnight boundary records across adjacent partitions inside the semantic model.
  - _Rationale ID_: Tanda inklusif `<=` di kedua batas menggandakan catatan tengah malam di perbatasan antar partisi model.
- [   ] `opt_2`: **EN:** Switch parameters to lowercase rangestart/rangeend typed as Date-only strings. | **ID:** Ubah parameter ke huruf kecil rangestart/rangeend berformat teks tanggal saja.
  - _Rationale EN_: Power BI requires exact case-sensitive `RangeStart` and `RangeEnd` typed as `Date/Time`—not text or lowercase names.
  - _Rationale ID_: Power BI mewajibkan nama peka huruf `RangeStart` dan `RangeEnd` bertipe `Date/Time`, bukan teks atau huruf kecil.
- [   ] `opt_3`: **EN:** Delete years 1–4 inside SQL Server nightly so full reloads finish in ten minutes. | **ID:** Hapus data tahun 1–4 di SQL Server tiap malam agar muat ulang penuh lebih cepat.
  - _Rationale EN_: Purging 4 years of historical readings breaks multi-year peak demand trends and regulatory retention requirements.
  - _Rationale ID_: Menghapus 4 tahun data historis merusak analisis beban puncak multi-tahun serta kewajiban simpan regulasi.

- **Explanation (EN)**: Incremental refresh requires exact case-sensitive `Date/Time` parameters `RangeStart` and `RangeEnd`, folded filter logic using half-open boundaries (`>= RangeStart` and `< RangeEnd`), and rolling store/refresh policies (5 yrs / 3 days).
- **Explanation (ID)**: Incremental refresh menuntut parameter `Date/Time` peka huruf `RangeStart` dan `RangeEnd`, filter ter-folding setengah terbuka (`>= RangeStart` dan `< RangeEnd`), serta kebijakan simpan 5 tahun / refresh 3 hari.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0039 — analysis_design | L2 (Apply / situational_judgment)

- **EN Stem**: Disaster relief foundation coordinators rely on keyboard navigation, screen readers, and one officer has red-green color blindness. Currently their Power BI status table shows bare red/green dots, chaotic Tab focus jumps, and decorative dividers read aloud. What fixes accessibility?
- **ID Stem**: Koordinator yayasan bantuan bencana memakai navigasi papan ketik, pembaca layar, dan satu petugas buta warna merah-hijau. Tabel status kini hanya menampilkan titik merah/hijau, fokus Tab melompat acak, dan garis hiasan terbaca. Apa perbaikannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Visualize and Analyze Data — Accessibility (Tab Order, Alt Text, Contrast) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace red dots with dark crimson dots while keeping bare unlabeled circles. | **ID:** Ganti titik merah menjadi merah tua tetapi tetap biarkan bulatan tanpa label.
  - _Rationale EN_: Red-green color vision deficiency still confuses unlabeled dark crimson vs green circles without text or shape differences.
  - _Rationale ID_: Gangguan penglihatan merah-hijau tetap sulit membedakan lingkaran merah tua dan hijau tanpa bentuk atau teks.
- [   ] `opt_1`: **EN:** Export static bitmap screenshots into PDF decks without reading-order tags. | **ID:** Ekspor tangkapan layar gambar statis ke PDF tanpa penanda urutan baca layar.
  - _Rationale EN_: Flat untagged bitmaps block keyboard navigation, screen readers, zooming clarity, and interactive filtering entirely.
  - _Rationale ID_: Gambar datar tanpa tag mematikan navigasi papan ketik, pembaca layar, ketajaman perbesaran, serta filter interaktif.
- [   ] `opt_2`: **EN:** Copy repeating marketing slogans into every visual alt text box identically. | **ID:** Salin slogan pemasaran yang sama ke seluruh kotak alt text pada tiap visual.
  - _Rationale EN_: Generic boilerplate alt text fails to summarize each visual’s takeaway or metric insight for screen-reader users.
  - _Rationale ID_: Teks alternatif seragam gagal merangkum temuan penting masing-masing visual bagi pengguna pembaca layar.
- [KEY] `opt_3`: **EN:** Logical Tab order, hide clutter, add alt text, and pair icons with text. | **ID:** Atur urutan Tab, sembunyikan hiasan, beri alt text, dan pakai ikon+teks.
  - _Rationale EN_: Correct: Logical focus, skipped clutter, informative alt text, and redundant shape/text cues unlock inclusive comprehension.
  - _Rationale ID_: Benar: Fokus logis, lewati dekorasi, alt text bermakna, serta ikon/label teks selain warna mendukung semua pengguna.

- **Explanation (EN)**: Inclusive BI design combines logical keyboard Tab Order, hiding decorative shapes from the tab cycle, descriptive visual Alt Text stating the key takeaway, WCAG-friendly contrast, and shape/text labels paired with color.
- **Explanation (ID)**: Desain BI inklusif memadukan urutan Tab logis, penyembunyian elemen hiasan dari urutan fokus, Alt Text deskriptif yang menyampaikan inti visual, kontras memadai, serta ikon/teks pendamping warna.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0040 — analysis_design | L4 (Evaluate / analytical)

- **EN Stem**: Poultry hatchery network directors review a clustered column chart comparing four farms: 91.2%, 91.8%, 92.4%, and 92.8% hatch rates. Because the Y-axis starts at 91.0%, the 92.8% bar looks nine times taller than 91.2%. What visual change preserves truthful comparison?
- **ID Stem**: Direksi jaringan penetasan unggas meninjau grafik batang berkelompok empat peternakan: 91,2%, 91,8%, 92,4%, dan 92,8%. Karena sumbu-Y dimulai di 91,0%, batang 92,8% tampak sembilan kali lebih tinggi dari 91,2%. Perbaikan mana menjaga kejujuran visual?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Data Visualization — Chart Selection and Baseline Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Convert the four farm hatch-rate percentages into an exploded 3D pie chart. | **ID:** Ubah empat persentase tingkat tetas peternakan menjadi diagram pai 3D meledak.
  - _Rationale EN_: Pie slices show parts of a whole summing to 100%, not independent farm rates (which sum to 368.2%), and 3D distorts angle.
  - _Rationale ID_: Pai menampilkan bagian dari 100%, bukan laju independen tiap peternakan (jumlah 368,2%), dan 3D memelintir sudut.
- [   ] `opt_1`: **EN:** Hide numeric axis ticks completely so viewers focus strictly on bar colors. | **ID:** Sembunyikan angka skala sumbu sepenuhnya agar pembaca fokus ke warna batang.
  - _Rationale EN_: Removing scale labels strips context and amplifies deceptive visual exaggeration without numeric anchors.
  - _Rationale ID_: Menghilangkan angka skala menghapus konteks kuantitatif dan memperkuat manipulasi persepsi panjang batang.
- [KEY] `opt_2`: **EN:** Reset bar Y-axis to zero—or show a labeled dot plot for narrow spreads. | **ID:** Mulai sumbu-Y batang di nol—atau pakai dot plot berlabel jelas untuk beda tipis.
  - _Rationale EN_: Correct: Zero-baseline bars keep length proportional, while dot plots/position encodings display tight spreads transparently.
  - _Rationale ID_: Benar: Sumbu nol menjaga proporsi panjang batang, sementara dot plot menonjolkan selisih tipis secara jujur tanpa distorsi.
- [   ] `opt_3`: **EN:** Raise the bar Y-axis floor to 91.1% so minor farm differences stand out sharply. | **ID:** Naikkan dasar sumbu-Y batang ke 91,1% agar perbedaan tipis tampak makin tajam.
  - _Rationale EN_: Truncating a bar axis even further exaggerates the visual ratio even more dramatically and misleads executives.
  - _Rationale ID_: Memotong sumbu batang lebih tinggi memperparah distorsi rasio visual serta menyesatkan keputusan eksekutif.

- **Explanation (EN)**: Because viewers judge bar charts by length relative to the baseline, bar/column axes MUST begin at zero (here 92.8% ÷ 91.2% ≈ 1.02×, not 9×). To highlight subtle variation honestly, prefer a labeled dot plot or variance chart from target.
- **Explanation (ID)**: Karena pembaca menilai grafik batang dari panjang terhadap sumbu dasar, sumbu batang wajib dimulai dari nol (92,8% dibanding 91,2% hanya ~1,02×, bukan 9×). Untuk menyorot selisih kecil secara jujur, pakai dot plot atau grafik varians.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0041 — evaluation | L3 (Analyze / situational_judgment)

- **EN Stem**: Desalination pump manufacturer analysts audit a Requirements Traceability Matrix (RTM) pre-UAT. They spot Requirement `REQ-14` (pressure-relief alarm) has no linked test case, while `FEAT-22` (animated splash screen) traces to zero approved requirements. What do these findings signal?
- **ID Stem**: Analis produsen pompa desalinasi mengaudit Matriks Ketertelusuran (RTM) jelang UAT. Terlihat `REQ-14` (alarm pelepas tekanan) belum punya kasus uji, sementara `FEAT-22` (animasi pembuka) tak tertaut kebutuhan resmi mana pun. Apa arti kedua temuan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-29148-2018` — ISO/IEC/IEEE 29148:2018 Systems and Software Engineering — Requirements Engineering (Section: Requirements Management — Bidirectional Traceability Matrix Auditing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Backdate an artificial business objective strictly to legitimize FEAT-22. | **ID:** Tulis mundur sasaran bisnis buatan semata-mata demi melegalkan FEAT-22.
  - _Rationale EN_: Fabricating post-hoc rationale undermines scope governance and masks unauthorized development effort.
  - _Rationale ID_: Membuat alasan mundur merusak tata kelola cakupan serta menyembunyikan pekerjaan tanpa otorisasi.
- [KEY] `opt_1`: **EN:** Untested safety gap on REQ-14 plus gold-plating scope creep on FEAT-22. | **ID:** Celah pengujian keselamatan di REQ-14 serta gold-plating liar di FEAT-22.
  - _Rationale EN_: Correct: Missing forward link exposes unverified safety risk; missing backward link flags unauthorized developer-added scope.
  - _Rationale ID_: Benar: Putus tautan maju menyisakan risiko tak teruji; putus tautan mundur menandai fitur liar tanpa persetujuan.
- [   ] `opt_2`: **EN:** Duplicate user stories inside REQ-14 and missing license keys inside FEAT-22. | **ID:** Cerita pengguna ganda pada REQ-14 serta kurangnya lisensi pada FEAT-22.
  - _Rationale EN_: The RTM flags missing test verification and zero requirement linkage—not duplicate backlog wording or license keys.
  - _Rationale ID_: RTM menandai ketiadaan verifikasi uji dan ketiadaan dasar kebutuhan, bukan teks ganda maupun isu lisensi.
- [   ] `opt_3`: **EN:** Healthy agile innovation on FEAT-22; skip testing REQ-14 until post-launch. | **ID:** Inovasi agile sehat pada FEAT-22; tunda pengujian REQ-14 usai peluncuran.
  - _Rationale EN_: Unapproved embellishments consume capacity, and shipping an untested pressure-relief alarm risks catastrophic equipment failure.
  - _Rationale ID_: Fitur tambahan tanpa izin membuang waktu, dan merilis alarm tekanan tanpa uji mengancam keselamatan mesin.

- **Explanation (EN)**: Bidirectional RTM audits catch two classic failures: **orphan/untested requirements** (REQ-14 missing forward test coverage) and **gold-plating** (FEAT-22 lacking backward linkage to any approved business need).
- **Explanation (ID)**: Audit RTM dua arah menangkap dua cacat klasik: **kebutuhan tak teruji** (REQ-14 putus tautan maju ke kasus uji) dan **gold-plating** (FEAT-22 putus tautan mundur ke kebutuhan bisnis resmi).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0042 — evaluation | L4 (Evaluate / situational_judgment)

- **EN Stem**: Medical courier dispatch UAT closes on Friday with 97% pass rate. Four Sev-3 cosmetic footer typos remain alongside one open Sev-1 defect where cold-box breach alerts fail silently on Android 14. Sales insists on launching Monday regardless. What is the right UAT decision?
- **ID Stem**: UAT pengiriman kurir medis ditutup Jumat dengan tingkat lulus 97%. Tersisa empat salah ketik footer Sev-3 serta satu cacat Sev-1 aktif di mana peringatan suhu peti dingin gagal diam-diam di Android 14. Penjualan memaksa rilis Senin. Apa keputusan UAT tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — UAT Exit Criteria and Defect Severity Triage | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Hold go-live until the Sev-1 alert fix retests clean; defer the four Sev-3 typos. | **ID:** Tunda rilis sampai perbaikan Sev-1 lulus uji ulang; tunda empat typo Sev-3.
  - _Rationale EN_: Correct: Silent cold-chain alert failure jeopardizes patient safety; cosmetic typos never block release once documented.
  - _Rationale ID_: Benar: Kegagalan senyap alarm suhu membahayakan sampel medis; typo kosmetik aman masuk backlog perbaikan berikutnya.
- [   ] `opt_1`: **EN:** Approve Monday launch because overall pass rate exceeded 95% threshold. | **ID:** Setujui rilis Senin karena persentase lulus total melampaui ambang 95%.
  - _Rationale EN_: High average pass rate cannot offset a Critical Sev-1 defect affecting core patient-safety temperature alerts.
  - _Rationale ID_: Tingkat lulus tinggi tidak boleh menutupi cacat Kritis Sev-1 yang menggagalkan fungsi inti keselamatan suhu.
- [   ] `opt_2`: **EN:** Reclassify the silent Android 14 failure down to Sev-3 without retesting. | **ID:** Turunkan label kegagalan Android 14 menjadi Sev-3 tanpa pengujian ulang.
  - _Rationale EN_: Arbitrary severity downgrading conceals real clinical spoilage risk purely to satisfy calendar optics.
  - _Rationale ID_: Penurunan tingkat keparahan sepihak menyembunyikan risiko kerusakan sampel medis demi mengejar jadwal.
- [   ] `opt_3`: **EN:** Block release for three weeks solely to polish four static footer typos first. | **ID:** Tahan rilis tiga pekan hanya demi memperbaiki empat salah ketik footer statis.
  - _Rationale EN_: Treating minor copy edits like Sev-1 blockers wastes release value once the alert defect is resolved and verified.
  - _Rationale ID_: Memperlakukan salah ketik ringan layaknya pemblokir kritis menghambat manfaat rilis setelah bug alarm selesai.

- **Explanation (EN)**: UAT Go/No-Go weighs severity over raw pass rate alone: zero open Sev-1/Critical safety/core-workflow defects is mandatory, whereas minor Sev-3 cosmetic defects can be accepted into a post-launch backlog.
- **Explanation (ID)**: Keputusan Go/No-Go UAT menimbang tingkat keparahan di atas persentase semata: nol cacat Sev-1/Kritis wajib dipenuhi, sedangkan salah ketik kosmetik Sev-3 dapat ditunda ke backlog pasca-rilis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0043 — evaluation | L2 (Apply / analytical)

- **EN Stem**: Optometry clinic franchise analysts audit 2,000 eye-exam records before Power BI launch. Exactly 120 records have a NULL `optometrist_id`, and among the remaining 1,880 populated rows, 30 IDs do not exist in the master optometrist table. What are completeness and populated orphan rate?
- **ID Stem**: Analis waralaba klinik optometri mengaudit 2.000 catatan periksa mata sebelum rilis Power BI. Sebanyak 120 baris memiliki `optometrist_id` NULL, dan dari 1.880 baris terisi sisanya, 30 ID tidak ada di tabel induk dokter. Berapa kelengkapan dan rasio yatimnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Completeness vs Referential Integrity Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 92.5% completeness (1,850/2,000) and 6.0% orphan rate (120/2,000 total). | **ID:** Kelengkapan 92,5% (1.850/2.000) dan rasio yatim 6,0% (120/2.000 total).
  - _Rationale EN_: 92.5% blends missingness with referential integrity, and 6.0% is the missing-value rate—not the orphan-key rate.
  - _Rationale ID_: Angka 92,5% mencampur nilai kosong dan integritas relasi, sedangkan 6,0% adalah rasio NULL, bukan kunci yatim.
- [   ] `opt_1`: **EN:** 94.0% completeness and 1.5% orphan rate using 30/2,000 total rows as base. | **ID:** Kelengkapan 94,0% dan rasio yatim 1,5% dengan pembagi 2.000 baris total.
  - _Rationale EN_: Dividing 30 orphans by 2,000 mixes NULL rows into the referential integrity check instead of the 1,880 populated keys.
  - _Rationale ID_: Membagi 30 yatim dengan 2.000 mencampur baris NULL ke uji integritas alih-alih memakai 1.880 kunci yang terisi.
- [   ] `opt_2`: **EN:** 98.5% completeness (1,970/2,000) and 6.4% orphan rate (120/1,880 populated). | **ID:** Kelengkapan 98,5% (1.970/2.000) dan rasio yatim 6,4% (120/1.880 terisi).
  - _Rationale EN_: This swaps the 30 orphan mismatches and 120 NULL values across completely opposite data-quality dimensions.
  - _Rationale ID_: Pilihan ini menukar angka 30 kunci yatim dan 120 nilai NULL ke dimensi mutu data yang berlawanan.
- [KEY] `opt_3`: **EN:** 94.0% completeness (1,880/2,000) and 1.6% orphan rate (30/1,880 populated). | **ID:** Kelengkapan 94,0% (1.880/2.000) dan rasio yatim 1,6% (30/1.880 terisi).
  - _Rationale EN_: Correct: Completeness = 1,880/2,000 = 94.0%; orphan rate among populated keys = 30/1,880 ≈ 1.60% (1,850 fully valid rows).
  - _Rationale ID_: Benar: Kelengkapan = 1.880/2.000 = 94,0%; rasio yatim dari baris terisi = 30/1.880 ≈ 1,60% (1.850 baris valid penuh).

- **Explanation (EN)**: Separating data-quality dimensions aids remediation: **Completeness** = 1,880 ÷ 2,000 = **94.0%** (6.0% NULLs need mandatory form validation). **Referential integrity orphan rate** among populated keys = 30 ÷ 1,880 = **1.60%** (sync delay with master table). Overall fully valid rows = 1,850 (92.5%).
- **Explanation (ID)**: Memisahkan dimensi mutu data memperjelas perbaikan: **Kelengkapan** = 1.880 ÷ 2.000 = **94,0%** (6,0% NULL perlu validasi formulir). **Rasio kunci yatim** dari baris terisi = 30 ÷ 1.880 = **1,60%** (jeda sinkron tabel induk). Baris valid penuh = 1.850 (92,5%).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0044 — evaluation | L3 (Analyze / situational_judgment)

- **EN Stem**: Ceramic tile kiln logs show 76% of monthly scrap comes from hairline glaze cracks—mostly in Kiln #3—while six other defect types split 24%. Engineers want to repaint walls and discipline night loaders immediately. How should the analyst structure root-cause analysis?
- **ID Stem**: Log tungku ubin keramik menunjukkan 76% afkir bulanan berasal dari retak rambut glasir—mayoritas di Tungku #3—sementara enam cacat lain berbagi 24%. Insinyur ingin segera mengecat ulang dinding dan menegur buruh malam. Bagaimana analis menata analisis akar masalah?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Techniques — Root Cause Analysis (Pareto and 5 Whys) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Stop the inquiry at "operator error" after asking only one blame-oriented Why. | **ID:** Hentikan telaah pada "kesalahan operator" setelah satu pertanyaan Why menyalahkan.
  - _Rationale EN_: Stopping at individual blame hides sensor drift, maintenance schedules, or missing cooling-zone verification.
  - _Rationale ID_: Berhenti pada tuduhan individu menyembunyikan penyimpangan sensor, jadwal rawat, atau ketiadaan verifikasi pendinginan.
- [   ] `opt_1`: **EN:** Raise tile selling prices 10% to absorb ongoing Kiln #3 glaze-crack scrap. | **ID:** Naikkan harga jual ubin 10% untuk menutup kerugian afkir retak Tungku #3.
  - _Rationale EN_: Passing preventable scrap cost to customers weakens competitiveness without resolving the defect source.
  - _Rationale ID_: Membebankan biaya cacat ke pelanggan melemahkan daya saing tanpa memperbaiki sumber masalah teknis.
- [KEY] `opt_2`: **EN:** Target Kiln #3 hairline cracks via Pareto; trace cooling curve with 5 Whys. | **ID:** Fokus retak Tungku #3 lewat Pareto; telusuri kurva pendinginan dengan 5 Whys.
  - _Rationale EN_: Correct: Pareto targets the 76% loss concentration, and 5 Whys uncovers systemic causes like faulty thermocouple calibration.
  - _Rationale ID_: Benar: Pareto memusatkan upaya pada 76% kerugian, dan 5 Whys menggali akar sistemik seperti kalibrasi sensor suhu meleset.
- [   ] `opt_3`: **EN:** Fix the six tiny 4% defect types equally ahead of Kiln #3 hairline cracks. | **ID:** Perbaiki enam jenis cacat kecil 4% secara merata sebelum retak Tungku #3.
  - _Rationale EN_: Spreading engineering hours across trivial-many defects leaves 76% of monthly scrap untouched.
  - _Rationale ID_: Membagi waktu insinyur pada cacat kecil membiarkan 76% pemborosan produksi bulanan tetap berjalan.

- **Explanation (EN)**: Effective variance investigation pairs breadth with depth: **Pareto analysis** narrows attention to the vital-few driver (76% hairline cracks in Kiln #3), then **5 Whys** uncovers the systemic controllable root cause (e.g., overdue sensor calibration).
- **Explanation (ID)**: Investigasi varians efektif memadukan prioritas dan kedalaman: **analisis Pareto** mengunci pendorong utama (76% retak Tungku #3), lalu **5 Whys** menggali akar sistemik yang dapat diperbaiki.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0045 — evaluation | L2 (Apply / analytical)

- **EN Stem**: Municipal water utility analysts track monthly leak-repair tickets: July = 180, August = 210, September = 240, and October actual = 273. Using the prior 3-month simple moving average (SMA) as October’s baseline, what is the exact ticket variance?
- **ID Stem**: Analis perusahaan air minum kota melacak tiket kebocoran meteran: Juli = 180, Agustus = 210, September = 240, dan realisasi Oktober = 273. Memakai rata-rata bergerak sederhana (SMA) 3 bulan sebelumnya sebagai patokan Oktober, berapa selisih tiketnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Time-Series Analysis — Trailing Moving Averages and Variance % | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** +63 tickets (+23.1%) dividing the 63 surge by October actual of 273. | **ID:** +63 tiket (+23,1%) dengan membagi lonjakan 63 terhadap realisasi 273.
  - _Rationale EN_: Percentage variance divides by the baseline (210), not the observed actual (273), which understates the jump.
  - _Rationale ID_: Persentase varians dibagi angka patokan (210), bukan realisasi (273), agar besar kenaikan tidak mengecil keliru.
- [KEY] `opt_1`: **EN:** +63 tickets (+30.0%) above the 210-ticket 3-month trailing baseline. | **ID:** +63 tiket (+30,0%) di atas patokan rata-rata bergerak 3 bulan 210 tiket.
  - _Rationale EN_: Correct: SMA = (180+210+240)/3 = 210; variance = (273−210)/210 = 63/210 = +30.0% spike warranting inspection.
  - _Rationale ID_: Benar: SMA = (180+210+240)/3 = 210; varians = (273−210)/210 = 63/210 = +30,0% lonjakan yang perlu diperiksa.
- [   ] `opt_2`: **EN:** +33 tickets (+13.8%) compared strictly with September’s 240 tickets. | **ID:** +33 tiket (+13,8%) dibandingkan hanya terhadap realisasi September 240 tiket.
  - _Rationale EN_: 33 tickets measures single-month change (MoM), ignoring the requested 3-month trailing SMA baseline of 210.
  - _Rationale ID_: Angka 33 adalah perubahan satu bulan (MoM), mengabaikan permintaan patokan SMA 3 bulan sebelumnya sebesar 210.
- [   ] `opt_3`: **EN:** +47 tickets (+20.8%) above a 4-month mean that includes October itself. | **ID:** +47 tiket (+20,8%) di atas rata-rata 4 bulan yang menyertakan angka Oktober.
  - _Rationale EN_: Including October inside its own baseline contaminates the benchmark and masks the true magnitude of the surge.
  - _Rationale ID_: Memasukkan angka Oktober ke patokannya sendiri mencemari pembanding dan mengaburkan besaran lonjakan nyata.

- **Explanation (EN)**: A trailing 3-month SMA smooths monthly noise without leaking the current observation: (180 + 210 + 240) ÷ 3 = 210 tickets. October’s 273 represents +63 tickets, or **+30.0%** above baseline—signaling a likely cold-snap or pressure anomaly.
- **Explanation (ID)**: SMA 3 bulan sebelumnya meratakan fluktuasi tanpa menyertakan angka bulan uji: (180 + 210 + 240) ÷ 3 = 210 tiket. Realisasi 273 berarti +63 tiket atau **+30,0%** di atas patokan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0046 — evaluation | L2 (Apply / analytical)

- **EN Stem**: Crop insurance mutual analysts run Cycle-2 UAT covering 40 functional requirements. Out of 80 executed test cases, 68 passed and 12 failed (4 Sev-1 blockers, 5 Sev-2, 3 Sev-3). Exit rules mandate ≥95% pass rate and 0 Sev-1 defects. What are the metrics and gate verdict?
- **ID Stem**: Analis asuransi pertanian menjalankan UAT Siklus-2 untuk 40 kebutuhan fungsional. Dari 80 kasus uji, 68 lulus dan 12 gagal (4 Sev-1 pemblokir, 5 Sev-2, 3 Sev-3). Aturan rilis mewajibkan lulus ≥95% dan 0 Sev-1. Berapa metrik serta putusannya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-29148-2018` — ISO/IEC/IEEE 29148:2018 Systems and Software Engineering — Requirements Engineering (Section: Verification and Validation — Test Pass Rate and Defect Density Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 85.0% pass rate, 0.30 defects/requirement; NO-GO due to pass gap and 4 Sev-1s. | **ID:** Lulus 85,0%, kepadatan 0,30 cacat/kebutuhan; NO-GO karena gagal syarat dan 4 Sev-1.
  - _Rationale EN_: Correct: 68 ÷ 80 = 85.0% (<95%), 12 ÷ 40 = 0.30 defects/req, and 4 open Sev-1 blockers mandate holding launch.
  - _Rationale ID_: Benar: 68 ÷ 80 = 85,0% (<95%), 12 ÷ 40 = 0,30 cacat/kebutuhan, serta 4 Sev-1 aktif mewajibkan penundaan rilis.
- [   ] `opt_1`: **EN:** 90.0% pass rate, 0.15 defects/requirement; conditional GO with manual patches. | **ID:** Lulus 90,0%, kepadatan 0,15 cacat/kebutuhan; GO bersyarat dengan tambalan manual.
  - _Rationale EN_: 0.15 divides defects by 80 tests instead of 40 requirements, and 68/80 is 85.0%—still failing both exit rules.
  - _Rationale ID_: Angka 0,15 membagi cacat dengan 80 tes bukan 40 kebutuhan, serta 68/80 adalah 85,0% yang tetap gagal kedua syarat.
- [   ] `opt_2`: **EN:** 95.0% pass rate after excluding Sev-1 tests; approve launch on schedule. | **ID:** Lulus 95,0% setelah mengeluarkan tes Sev-1; setujui rilis sesuai jadwal.
  - _Rationale EN_: Excluding the 4 critical blocker tests hides real payout-calculation defects and violates transparent UAT reporting.
  - _Rationale ID_: Mengeluarkan 4 tes pemblokir menyembunyikan cacat hitung klaim serta melanggar kejujuran pelaporan UAT.
- [   ] `opt_3`: **EN:** 85.0% pass rate, 3.33 defects/requirement; GO after clearing only Sev-3 items. | **ID:** Lulus 85,0%, kepadatan 3,33 cacat/kebutuhan; GO usai merapikan item Sev-3 saja.
  - _Rationale EN_: 3.33 inverts the ratio (40 ÷ 12 instead of 12 ÷ 40), and clearing Sev-3 ignores the 4 critical Sev-1 blockers.
  - _Rationale ID_: Angka 3,33 membalik rasio (40 ÷ 12 bukan 12 ÷ 40), dan memperbaiki Sev-3 mengabaikan 4 pemblokir Sev-1.

- **Explanation (EN)**: UAT Pass Rate = 68 ÷ 80 = **85.0%** (10 pp short of 95%). Defect Density = 12 defects ÷ 40 requirements = **0.30 defects/requirement**. Combined with 4 open Sev-1 defects, the release gate verdict is unequivocally **NO-GO**.
- **Explanation (ID)**: Tingkat Lulus UAT = 68 ÷ 80 = **85,0%** (kurang 10 poin dari 95%). Kepadatan Cacat = 12 ÷ 40 = **0,30 cacat/kebutuhan**. Dengan 4 cacat Sev-1 aktif, putusan gerbang rilis tegas **NO-GO**.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0047 — evaluation | L4 (Evaluate / analytical)

- **EN Stem**: Refrigerated rail freight leaders projected Year-1 net savings of $400,000 ($480,000 gross fuel/spoilage drop minus $80,000 recurring ops). Actual Year-1 delivered $410,000 gross drop, while recurring ops stayed $80,000. What is the net benefit realization rate?
- **ID Stem**: Pimpinan angkutan kereta berpendingin memproyeksikan penghematan bersih Tahun-1 $400.000 ($480.000 hemat kotor BBM/busuk dikurangi $80.000 biaya rutin). Realisasi hemat kotor $410.000 dan biaya rutin tetap $80.000. Berapa tingkat realisasi manfaat bersihnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Solution Evaluation — Post-Implementation Benefits Realization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 85.4% net realization ($410,000 actual gross ÷ $480,000 planned gross). | **ID:** Realisasi bersih 85,4% ($410.000 hemat kotor aktual ÷ $480.000 rencana kotor).
  - _Rationale EN_: 85.4% measures gross benefit alone, masking the operating-leverage drag of fixed $80,000 recurring ops expenses.
  - _Rationale ID_: Angka 85,4% hanya mengukur manfaat kotor sehingga menutupi tekanan beban operasional tetap $80.000.
- [   ] `opt_1`: **EN:** 102.5% net realization ($410,000 gross ÷ $400,000 planned net target). | **ID:** Realisasi bersih 102,5% ($410.000 kotor ÷ $400.000 target bersih rencana).
  - _Rationale EN_: Comparing actual gross against planned net mixes two incompatible bases and falsely claims the project beat forecast.
  - _Rationale ID_: Membandingkan aktual kotor dengan target bersih mencampur dua basis berbeda dan memberi kesan melampaui target palsu.
- [   ] `opt_2`: **EN:** 68.8% net realization ($330,000 net ÷ $480,000 gross projected baseline). | **ID:** Realisasi bersih 68,8% ($330.000 bersih ÷ $480.000 patokan kotor proyeksi).
  - _Rationale EN_: Dividing net savings by gross forecast deducts ops cost twice on the ratio comparison, understating true realization.
  - _Rationale ID_: Membagi angka bersih dengan proyeksi kotor merugikan rasio secara tidak adil dan mengecilkan capaian nyata.
- [KEY] `opt_3`: **EN:** 82.5% net realization ($330,000 actual vs $400,000 planned; −$70,000 gap). | **ID:** Realisasi bersih 82,5% ($330.000 aktual vs $400.000 rencana; selisih −$70.000).
  - _Rationale EN_: Correct: Actual net = $410k − $80k = $330k; realization = $330k ÷ $400k = 82.5%, flagging a $70k shortfall to investigate.
  - _Rationale ID_: Benar: Bersih aktual = $410k − $80k = $330k; realisasi = $330k ÷ $400k = 82,5%, menandai kekurangan $70k untuk ditelaah.

- **Explanation (EN)**: Apples-to-apples benefits audits deduct recurring run costs on both sides: Planned Net = $480k − $80k = $400k; Actual Net = $410k − $80k = $330k. Realization = $330k ÷ $400k = **82.5%**, revealing a −$70,000 gap for post-implementation review.
- **Explanation (ID)**: Audit manfaat setara mengurangi biaya operasional rutin pada kedua sisi: Rencana Bersih = $400k; Aktual Bersih = $410k − $80k = $330k. Realisasi = $330k ÷ $400k = **82,5%**, mengungkap selisih −$70.000.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0048 — evaluation | L3 (Analyze / analytical)

- **EN Stem**: Online language academy analysts track a January cohort of 800 new paid learners. Exactly 720 remain active in Month 1, and 612 remain active in Month 2. Which statement reports Month-2 retention and churn accurately?
- **ID Stem**: Analis akademi bahasa daring melacak kohort Januari berisi 800 pelajar berbayar baru. Sebanyak 720 tetap aktif di Bulan 1, dan 612 aktif di Bulan 2. Pernyataan mana melaporkan retensi serta churn Bulan 2 secara tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Analytical KPIs — Cohort Retention, Step Churn, and Cumulative Survival | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 85.0% step retention (15.0% step churn); 85.0% cumulative (15.0% total churn). | **ID:** Retensi langkah 85,0% (churn 15,0%); kumulatif 85,0% (churn total 15,0%).
  - _Rationale EN_: Confusing step and cumulative retention hides the 80 learners lost during Month 1, overstating survival by 8.5 points.
  - _Rationale ID_: Menyamakan retensi langkah dan kumulatif menyembunyikan 80 pelajar yang hilang di Bulan 1 sebesar 8,5 poin.
- [   ] `opt_1`: **EN:** 76.5% step retention (23.5% step churn); 66.5% cumulative (33.5% total churn). | **ID:** Retensi langkah 76,5% (churn 23,5%); kumulatif 66,5% (churn total 33,5%).
  - _Rationale EN_: This mislabels cumulative survival (76.5%) as step retention and subtracts 10% linearly instead of compounding survival.
  - _Rationale ID_: Pilihan ini salah melabeli angka kumulatif sebagai bulanan dan mengurangi 10% secara linear tanpa perkalian majemuk.
- [KEY] `opt_2`: **EN:** 85.0% step retention (15.0% step churn); 76.5% cumulative (23.5% total churn). | **ID:** Retensi langkah 85,0% (churn 15,0%); kumulatif 76,5% (churn total 23,5%).
  - _Rationale EN_: Correct: 612 ÷ 720 = 85.0% step survival vs M1, while 612 ÷ 800 = 76.5% cumulative survival vs original M0 cohort.
  - _Rationale ID_: Benar: 612 ÷ 720 = 85,0% terhadap M1, sedangkan 612 ÷ 800 = 76,5% terhadap ukuran kohort awal 800 di M0.
- [   ] `opt_3`: **EN:** 90.0% step retention (10.0% step churn); 76.5% cumulative (23.5% total churn). | **ID:** Retensi langkah 90,0% (churn 10,0%); kumulatif 76,5% (churn total 23,5%).
  - _Rationale EN_: 90.0% (720 ÷ 800) belongs to Month 1—not Month 2, where churn accelerated from 10.0% up to 15.0%.
  - _Rationale ID_: Angka 90,0% (720 ÷ 800) adalah capaian Bulan 1—bukan Bulan 2 saat laju churn justru naik dari 10,0% ke 15,0%.

- **Explanation (EN)**: Cohort curves track two distinct denominators: **Month-2 step retention** = 612 ÷ 720 = **85.0%** (churn rose from 10% in M1 to 15% in M2). **Cumulative M2 retention** = 612 ÷ 800 = **76.5%** (0.90 × 0.85 = 0.765; 188 learners lost overall).
- **Explanation (ID)**: Kurva kohort memisahkan dua penyebut: **retensi langkah Bulan 2** = 612 ÷ 720 = **85,0%** (churn naik dari 10% ke 15%). **Retensi kumulatif Bulan 2** = 612 ÷ 800 = **76,5%** (0,90 × 0,85 = 0,765; 188 pelajar hilang).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0049 — evaluation | L2 (Apply / situational_judgment)

- **EN Stem**: Regional science museum leaders launch a new Power BI and POS ticketing dashboard in three weeks, replacing decade-old paper stub logs. Seasonal cashiers face completely new refund clicks, whereas curators only read monthly visitor totals. Which readiness plan drives high adoption?
- **ID Stem**: Pimpinan museum sains regional meluncurkan dasbor tiket POS dan Power BI tiga pekan lagi menggantikan buku kertas lama. Kasir musiman menghadapi alur pengembalian dana baru, sementara kurator cukup membaca total bulanan. Rencana kesiapan mana mendorong adopsi tinggi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IIBA-BABOK-V3` — A Guide to the Business Analysis Body of Knowledge (BABOK Guide) — Version 3 (Section: Strategy Analysis — Transition Requirements and Role-Based Readiness | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Train senior IT developers exclusively while postponing cashier practice forever. | **ID:** Latih pengembang TI senior saja dan tunda latihan kasir tanpa batas waktu.
  - _Rationale EN_: Developers already know the UI; neglecting end users who touch transactions leaves launch-day operations unprepared.
  - _Rationale ID_: Pengembang sudah menguasai sistem; mengabaikan kasir garis depan membuat operasi hari peluncuran tidak siap.
- [KEY] `opt_1`: **EN:** Deliver hands-on POS labs for cashiers, quick guides, and brief curator demos. | **ID:** Beri latihan praktik POS bagi kasir, panduan ringkas, serta demo singkat kurator.
  - _Rationale EN_: Correct: Role-based readiness matches depth to real workflow disruption, backed by floor champions during opening week.
  - _Rationale ID_: Benar: Kesiapan berbasis peran menyesuaikan kedalaman pelatihan dengan tingkat perubahan tugas masing-masing kelompok.
- [   ] `opt_2`: **EN:** Send one identical 90-page technical manual PDF to cashiers and curators Friday. | **ID:** Kirim satu PDF panduan teknis 90 halaman yang sama ke kasir dan kurator Jumat.
  - _Rationale EN_: Unfocused dense manuals fail to build muscle memory for refund edge cases and get ignored by busy weekend cashiers.
  - _Rationale ID_: Panduan tebal tak terfokus gagal melatih kebiasaan klik kasir dan biasanya diabaikan saat keramaian akhir pekan.
- [   ] `opt_3`: **EN:** Switch off paper stubs unannounced Monday morning to force urgent self-learning. | **ID:** Hentikan buku kertas mendadak Senin pagi untuk memaksa belajar mandiri darurat.
  - _Rationale EN_: Abrupt cutover without rehearsal creates long entrance queues, ticketing mistakes, and immediate staff backlash.
  - _Rationale ID_: Peralihan mendadak tanpa simulasi memicu antrean panjang, salah input tiket, dan penolakan kuat dari staf.

- **Explanation (EN)**: Change-impact analysis targets readiness effort proportionally: high-impact roles (cashiers handling refunds) receive hands-on sandbox practice and job aids, while low-impact viewers (curators) need concise orientation.
- **Explanation (ID)**: Analisis dampak perubahan mengarahkan upaya sesuai peran: kelompok terdampak tinggi (kasir) mendapat simulasi praktik serta panduan ringkas, sedangkan pembaca laporan (kurator) cukup orientasi singkat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-BA-CERT-0050 — evaluation | L5 (Synthesize / expert_judgment)

- **EN Stem**: Plantation forestry desk contractors wrap up a 14-week Power BI wildfire-risk workspace build. Refresh credentials currently sit under the departing contractor’s personal Microsoft login, with zero failure alerts and undocumented DAX thresholds. Which handover package protects operations long-term?
- **ID Stem**: Kontraktor meja kehutanan menyelesaikan ruang kerja Power BI risiko kebakaran 14 pekan. Kredensial refresh masih memakai akun pribadi kontraktor, tanpa peringatan gagal dan tanpa dokumentasi ambang DAX. Paket serah terima mana mengamankan operasi jangka panjang?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Deploy and Maintain Assets — Refresh Monitoring, Ownership, and Handover | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Transfer creds to shared owner, add refresh alerts, document DAX, and sign off. | **ID:** Alihkan kredensial ke pemilik bersama, pasang alert, catat DAX, serah terima.
  - _Rationale EN_: Correct: Service-account/owner handoff, SLA alerting, and living lineage docs prevent silent outages after exit.
  - _Rationale ID_: Benar: Peralihan akun, peringatan SLA, dan dokumentasi silsilah data mencegah dasbor mati senyap usai kontraktor keluar.
- [   ] `opt_1`: **EN:** Leave contractor login active indefinitely so daily gateway schedules stay green. | **ID:** Biarkan akun kontraktor tetap aktif selamanya agar jadwal gateway tetap hijau.
  - _Rationale EN_: Retaining departed contractor credentials violates access-termination controls and breaks abruptly on account deactivation.
  - _Rationale ID_: Mempertahankan akun kontraktor keluar melanggar kontrol akses serta membuat refresh putus total saat akun ditutup.
- [   ] `opt_2`: **EN:** Email raw PBIX files alone without glossary notes, SLA targets, or owner tests. | **ID:** Kirim berkas PBIX mentah lewat surel tanpa glosarium, target SLA, atau uji pemilik.
  - _Rationale EN_: Bare PBIX transfers omit gateway bindings, DAX rationale, and alert contacts, stranding internal analysts on failure.
  - _Rationale ID_: Berkas PBIX semata tanpa jalur gateway, logika DAX, dan kontak siaga membuat tim internal buntu saat terjadi gangguan.
- [   ] `opt_3`: **EN:** Disable scheduled refresh completely and request manual Desktop uploads monthly. | **ID:** Matikan refresh terjadwal dan minta unggahan manual lewat Desktop tiap bulan.
  - _Rationale EN_: Monthly manual refreshes render wildfire-risk monitoring dangerously stale during rapid dry-season wind shifts.
  - _Rationale ID_: Unggahan manual bulanan membuat pantauan risiko kebakaran usang secara berbahaya saat angin musim kemarau berubah.

- **Explanation (EN)**: Production analytics handover ensures continuity after analyst roll-off: migrate dataset credentials/ownership to a service principal or internal team group, enable automated refresh-failure SLA alerts, document DAX definitions and data lineage, and test recovery with the receiving owner.
- **Explanation (ID)**: Serah terima analitik produksi menjamin keberlanjutan: migrasikan kredensial/kepemilikan ke service principal atau grup internal, aktifkan peringatan kegagalan SLA, dokumentasikan logika DAX beserta silsilah data, dan uji bersama pemilik baru.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

