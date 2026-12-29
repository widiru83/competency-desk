# SME Offline Review Sheet — SCM (v1.6.0)

- **Generated**: `2026-12-29T22:49:58.660Z`
- **Package Version**: `v1.6.0`
- **Package SHA-256**: `fb90a1a25d6531e07c0a7f8eebc40535a1651f5fe0617b24348fb035e9491d30`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## SCM-0001 — sourcing | L3 (Analyze / situational_judgment)

- **EN Stem**: An aerospace manufacturer sources a flight-critical titanium alloy that accounts for 22% of aircraft unit cost and can only be produced by two qualified mills globally. Using the Kraljic Portfolio Matrix, which sourcing strategy is most appropriate?
- **ID Stem**: Sebuah produsen dirgantara memasok paduan titanium kritis penerbangan yang menyumbang 22% biaya unit pesawat dan hanya dapat diproduksi oleh dua pabrik tersertifikasi di dunia. Menggunakan Matriks Portofolio Kraljic, strategi pengadaan mana yang paling tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Strategic Sourcing & Portfolio Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Eliminate formal contracts and buy strictly through spot brokers to preserve switching flexibility. | **ID:** Hapus kontrak formal dan beli melalui pialang spot demi menjaga fleksibilitas pergantian pemasok.
  - _Rationale EN_: Spot buying in a tight two-supplier market exposes production to severe allocation shortages and price volatility.
  - _Rationale ID_: Pembelian spot di pasar dua pemasok justru memaparkan produksi pada kelangkaan alokasi dan gejolak harga.
- [KEY] `opt_1`: **EN:** Build long-term collaborative partnerships with joint capacity planning and shared cost roadmaps. | **ID:** Bangun kemitraan kolaboratif jangka panjang dengan perencanaan kapasitas dan peta jalan biaya bersama.
  - _Rationale EN_: Correct: High profit impact and high supply risk define Strategic items, which require deep partnership, joint risk management, and long-term alignment.
  - _Rationale ID_: Benar: Dampak laba tinggi dan risiko pasokan tinggi menandai item Strategis yang membutuhkan kemitraan erat dan penyelarasan jangka panjang.
- [   ] `opt_2`: **EN:** Run quarterly reverse auctions to pit the two mills against each other on spot unit price. | **ID:** Selenggarakan lelang terbalik kuartalan untuk mengadu kedua pabrik pada harga satuan spot.
  - _Rationale EN_: Reverse auctions fit Leverage items with abundant supply, not Strategic items where aggressive price squeezing risks capacity withdrawal.
  - _Rationale ID_: Lelang terbalik cocok untuk item Leverage dengan banyak pemasok, bukan item Strategis yang rentan penarikan kapasitas.
- [   ] `opt_3`: **EN:** Delegate ordering to plant supervisors using automated catalog procurement cards. | **ID:** Delegasikan pemesanan kepada pengawas pabrik menggunakan kartu pengadaan katalog otomatis.
  - _Rationale EN_: Catalog automation suits Non-Critical routine items with low risk and low spend impact, not Strategic alloys.
  - _Rationale ID_: Otomatisasi katalog cocok untuk item Non-Kritis rutin, bukan paduan Strategis berisiko tinggi.

- **Explanation (EN)**: In the Kraljic Portfolio Matrix, Strategic items combine high profit impact with high supply risk. Organizations secure continuity and innovation through long-term partnerships, joint forecasting, and shared improvement.
- **Explanation (ID)**: Dalam Matriks Portofolio Kraljic, item Strategis memadukan dampak laba tinggi dan risiko pasokan tinggi sehingga memerlukan kemitraan jangka panjang dan kolaborasi kapasitas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0002 — sourcing | L2 (Apply / situational_judgment)

- **EN Stem**: A medical device assembler spends only $45,000 annually on a proprietary optical sensor, yet a three-week delivery delay from its sole vendor halts a $12 million assembly line. How should procurement manage this Bottleneck item?
- **ID Stem**: Perakit alat medis hanya membelanjakan $45.000 per tahun untuk sensor optik paten, namun keterlambatan kirim tiga minggu dari pemasok tunggal menghentikan lini perakitan senilai $12 juta. Bagaimana pengadaan harus mengelola item Bottleneck ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Supply Vulnerability & Risk Treatment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Adopt daily Kanban pull deliveries from the sole vendor to minimize on-site sensor holding costs. | **ID:** Terapkan pengiriman Kanban harian dari pemasok tunggal untuk menekan biaya simpan sensor di pabrik.
  - _Rationale EN_: Kanban JIT without buffer protection leaves a sole-source bottleneck sensor exposed to any transit or production disruption.
  - _Rationale ID_: Kanban JIT tanpa stok penyangga membuat sensor bottleneck sumber tunggal rentan terhadap gangguan kirim atau produksi.
- [   ] `opt_1`: **EN:** Shift the sensor into a yearly spot-buy pool handled by junior buyers without safety buffers. | **ID:** Pindahkan sensor ke pembelian spot tahunan oleh pembeli junior tanpa stok penyangga.
  - _Rationale EN_: Treating a bottleneck item as routine spot spend leaves the assembly line exposed to recurring disruptions.
  - _Rationale ID_: Memperlakukan item bottleneck sebagai belanja rutin tanpa penyangga membiarkan lini perakitan rentan terhenti.
- [KEY] `opt_2`: **EN:** Hold dedicated safety stock, relax proprietary specs, and qualify a second supplier. | **ID:** Amankan stok pengaman khusus, longgarkan spesifikasi paten, dan kualifikasi sumber kedua.
  - _Rationale EN_: Correct: Bottleneck items require assuring supply continuity through buffers, over-ordering protection, and reducing single-source dependency.
  - _Rationale ID_: Benar: Item Bottleneck menuntut jaminan kontinuitas pasokan melalui stok pengaman, pelonggaran spesifikasi, dan pencarian sumber kedua.
- [   ] `opt_3`: **EN:** Demand a 15% unit-price rebate by threatening to switch volume within 30 days. | **ID:** Tuntut rabat harga satuan 15% dengan ancaman memindahkan volume dalam 30 hari.
  - _Rationale EN_: When a sole supplier holds the power, empty switching threats damage cooperation without reducing supply risk.
  - _Rationale ID_: Saat pemasok tunggal memegang kendali, ancaman pindah yang tidak realistis merusak kerja sama tanpa menurunkan risiko.

- **Explanation (EN)**: Bottleneck items represent low spend but high supply vulnerability. Procurement prioritizes supply assurance—holding buffer stock, exploring functional substitutes, and qualifying backup suppliers—over unit-price compression.
- **Explanation (ID)**: Item Bottleneck bernilai belanja rendah namun berisiko pasokan tinggi, sehingga prioritas pengadaan adalah jaminan ketersediaan melalui stok pengaman dan kualifikasi alternatif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0003 — sourcing | L2 (Apply / conceptual)

- **EN Stem**: Six regional food-processing plants buy standardized corrugated shipping cartons independently from 14 local vendors, totaling $4.8 million annually. Which approach best exploits this category’s position in the Kraljic Matrix?
- **ID Stem**: Enam pabrik pengolahan pangan regional membeli karton pengiriman standar secara terpisah dari 14 vendor lokal dengan total $4,8 juta per tahun. Pendekatan mana yang paling tepat memanfaatkan posisi kategori ini pada Matriks Kraljic?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Category Management & Competitive Tendering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Sign a 10-year sole-source co-development alliance with the highest-priced incumbent vendor. | **ID:** Tanda tangani aliansi pengembangan bersama sumber tunggal 10 tahun dengan vendor termahal saat ini.
  - _Rationale EN_: Locking into a 10-year sole source sacrifices competitive market leverage on a standardized commodity.
  - _Rationale ID_: Mengunci kontrak tunggal 10 tahun menghilangkan daya tawar pasar pada komoditas standar.
- [   ] `opt_1`: **EN:** Hold six months of finished carton inventory at each plant to guard against vendor exit. | **ID:** Simpan persediaan karton jadi selama enam bulan di tiap pabrik untuk mencegah keluarnya vendor.
  - _Rationale EN_: Massive buffer stock is unnecessary when multiple local suppliers can fulfill standardized specs quickly.
  - _Rationale ID_: Stok penyangga enam bulan tidak efisien ketika banyak pemasok lokal mampu memasok spesifikasi standar.
- [   ] `opt_2`: **EN:** Keep all 14 local contracts separate so plant managers never coordinate specifications. | **ID:** Pertahankan ke-14 kontrak lokal secara terpisah agar manajer pabrik tidak perlu menyelaraskan spesifikasi.
  - _Rationale EN_: Fragmented buying forfeits economies of scale and leaves pricing power untapped.
  - _Rationale ID_: Pembelian terfragmentasi membuang skala ekonomi dan melemahkan daya tawar perusahaan.
- [KEY] `opt_3`: **EN:** Consolidate enterprise volume and run competitive tenders across qualified carton suppliers. | **ID:** Konsolidasikan volume perusahaan dan gelar tender kompetitif di antara pemasok karton tersertifikasi.
  - _Rationale EN_: Correct: Standardized cartons with high spend and many capable suppliers belong in the Leverage quadrant, where volume aggregation drives competitive pricing.
  - _Rationale ID_: Benar: Karton standar berbelanja tinggi dengan banyak pemasok berada di kuadran Leverage yang optimal untuk konsolidasi volume dan tender kompetitif.

- **Explanation (EN)**: High spend combined with low supply risk defines the Leverage quadrant. Aggregating demand across sites and running structured competitive tenders captures favorable pricing and terms.
- **Explanation (ID)**: Belanja tinggi dengan risiko pasokan rendah mendefinisikan kuadran Leverage; penggabungan volume lintas pabrik dan tender kompetitif menghasilkan harga serta syarat lebih unggul.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0004 — sourcing | L1 (Understand / conceptual)

- **EN Stem**: Procurement analysts spend over 35% of their weekly hours processing individual three-quote purchase orders for low-value office stationery and janitorial consumables. According to Kraljic portfolio principles, what should the team do?
- **ID Stem**: Analis pengadaan menghabiskan lebih dari 35% jam kerja mingguan untuk memproses pesanan pembelian tiga penawaran bagi alat tulis kantor dan bahan kebersihan bernilai kecil. Menurut prinsip portofolio Kraljic, apa yang harus dilakukan tim?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Transactional Efficiency & E-Procurement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Automate ordering through pre-negotiated e-catalogs, blanket orders, or procurement cards. | **ID:** Otomatiskan pemesanan melalui e-katalog pra-negosiasi, pesanan payung, atau kartu pengadaan.
  - _Rationale EN_: Correct: Non-Critical items require reducing administrative transaction costs so buyers can focus on strategic categories.
  - _Rationale ID_: Benar: Item Non-Kritis menuntut efisiensi proses agar biaya transaksi turun dan analis fokus pada kategori bernilai tinggi.
- [   ] `opt_1`: **EN:** Conduct monthly executive business reviews with every stationery wholesaler. | **ID:** Laksanakan tinjauan bisnis eksekutif bulanan dengan setiap grosir alat tulis.
  - _Rationale EN_: Executive QBRs consume high-value management time on low-impact routine spend.
  - _Rationale ID_: Tinjauan eksekutif bulanan memboroskan waktu manajemen pada belanja rutin berdampak rendah.
- [   ] `opt_2`: **EN:** Require VP-level sign-off on every stationery requisition above $50 to curb demand. | **ID:** Wajibkan persetujuan tingkat VP untuk setiap permintaan alat tulis di atas $50 guna menekan permintaan.
  - _Rationale EN_: Adding executive approval layers increases cycle time and administrative cost without meaningful savings.
  - _Rationale ID_: Menambah lapisan persetujuan eksekutif justru memperbesar biaya administrasi tanpa penghematan berarti.
- [   ] `opt_3`: **EN:** Build custom safety-stock models for each pen and paperclip SKU across all offices. | **ID:** Bangun model stok pengaman khusus untuk tiap SKU pulpen dan penjepit kertas di seluruh kantor.
  - _Rationale EN_: Complex inventory modeling on abundant low-value consumables yields negligible return.
  - _Rationale ID_: Pemodelan stok kompleks pada barang habis pakai berisiko rendah tidak memberi nilai tambah.

- **Explanation (EN)**: Non-Critical (routine) items have low financial impact and low supply risk. Simplifying and automating requisition-to-pay workflows cuts administrative overhead.
- **Explanation (ID)**: Item Non-Kritis memiliki dampak finansial dan risiko pasokan rendah, sehingga penyederhanaan serta otomatisasi alur beli menekan beban administrasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0005 — sourcing | L2 (Apply / quantitative)

- **EN Stem**: A plant evaluates two bids for 1,000 industrial valves. Supplier A quotes $80/unit, $12,000 total freight/duty, and a 4% defect rate costing $150/unit to rework. Supplier B quotes $92/unit, $3,000 freight, and a 0.5% defect rate at $150/unit rework. What is the TCO difference?
- **ID Stem**: Sebuah pabrik mengevaluasi dua penawaran untuk 1.000 katup industri. Pemasok A menawarkan $80/unit, ongkos kirim/bea $12.000, dan tingkat cacat 4% dengan biaya perbaikan $150/unit. Pemasok B menawarkan $92/unit, ongkos kirim $3.000, dan cacat 0,5% pada biaya perbaikan $150/unit. Berapa selisih TCO keduanya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Whole-Life Costing & TCO Evaluation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Supplier B is $5,250 more expensive in TCO ($103,250 vs $98,000 for Supplier A). | **ID:** Pemasok B lebih mahal $5.250 secara TCO ($103.250 dibanding $98.000 untuk Pemasok A).
  - _Rationale EN_: This miscalculates Supplier B defect rate as 5% (50 units) instead of 0.5% (5 units).
  - _Rationale ID_: Kesalahan terjadi karena menghitung tingkat cacat Pemasok B sebagai 5% (50 unit), bukan 0,5% (5 unit).
- [KEY] `opt_1`: **EN:** Supplier B is $2,250 cheaper in TCO ($95,750 vs $98,000 for Supplier A). | **ID:** Pemasok B lebih hemat $2.250 secara TCO ($95.750 dibanding $98.000 untuk Pemasok A).
  - _Rationale EN_: Correct: A = $80,000 + $12,000 + (40 × $150) = $98,000; B = $92,000 + $3,000 + (5 × $150) = $95,750; difference = $2,250.
  - _Rationale ID_: Benar: A = $80.000 + $12.000 + (40 × $150) = $98.000; B = $92.000 + $3.000 + (5 × $150) = $95.750; selisih = $2.250.
- [   ] `opt_2`: **EN:** Supplier A is $12,000 cheaper in TCO ($80,000 vs $92,000 for Supplier B). | **ID:** Pemasok A lebih hemat $12.000 secara TCO ($80.000 dibanding $92.000 untuk Pemasok B).
  - _Rationale EN_: This compares invoice unit price only and ignores freight, duties, and quality rework costs.
  - _Rationale ID_: Angka ini hanya membandingkan harga faktur unit dan mengabaikan ongkos kirim serta biaya perbaikan cacat.
- [   ] `opt_3`: **EN:** Supplier A is $3,000 cheaper in TCO ($92,000 vs $95,000 for Supplier B). | **ID:** Pemasok A lebih hemat $3.000 secara TCO ($92.000 dibanding $95.000 untuk Pemasok B).
  - _Rationale EN_: This includes freight ($92,000 vs $95,000) but omits the cost of defect rework.
  - _Rationale ID_: Perhitungan ini memasukkan ongkos kirim ($92.000 vs $95.000) tetapi melupakan biaya pengerjaan ulang cacat.

- **Explanation (EN)**: Unit-price buying masks downstream operational costs. Supplier A costs $98,000 total ($80k price + $12k freight + $6k rework), whereas Supplier B costs $95,750 ($92k price + $3k freight + $750 rework), saving $2,250.
- **Explanation (ID)**: Pembelian berbasis harga satuan menyembunyikan biaya operasional hilir. Total TCO Pemasok A adalah $98.000 sedangkan Pemasok B $95.750, sehingga Pemasok B lebih hemat $2.250.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0006 — sourcing | L4 (Evaluate / short_case)

- **EN Stem**: An electric vehicle startup can outsource its proprietary battery thermal-control algorithm and PCB assembly to a contract manufacturer for an 8% immediate cost reduction. Why might executive leadership still decide to keep firmware development in-house?
- **ID Stem**: Sebuah startup kendaraan listrik dapat mengalihdayakan algoritma kontrol termal baterai dan perakitan PCB miliknya ke produsen kontrak demi penghematan biaya langsung 8%. Mengapa pimpinan eksekutif tetap memilih mempertahankan pengembangan firmware secara internal?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Make-or-Buy & Outsourcing Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** In-house production automatically guarantees zero fixed overhead and lower capital expenditure. | **ID:** Produksi internal otomatis menjamin nol beban tetap dan belanja modal yang lebih rendah.
  - _Rationale EN_: Keeping operations in-house typically increases fixed overhead and capex compared with variable outsourcing.
  - _Rationale ID_: Produksi internal justru biasanya menaikkan beban tetap dan belanja modal dibanding alih daya.
- [   ] `opt_1`: **EN:** Outsourcing requires terminating all internal quality engineers under standard procurement rules. | **ID:** Alih daya mewajibkan pemutusan seluruh insinyur kualitas internal sesuai aturan pengadaan standar.
  - _Rationale EN_: Outsourcing requires retaining supplier quality engineering oversight rather than eliminating it.
  - _Rationale ID_: Alih daya tetap membutuhkan pengawasan kualitas pemasok secara internal.
- [KEY] `opt_2`: **EN:** Core differentiating IP, rapid iteration control, and high switching costs outweigh an 8% saving. | **ID:** Perlindungan HKI pembeda inti, kendali iterasi cepat, dan biaya beralih tinggi melampaui hemat 8%.
  - _Rationale EN_: Correct: Core competencies that drive competitive differentiation should rarely be outsourced solely for modest short-term cost savings.
  - _Rationale ID_: Benar: Kompetensi inti yang menjadi pembeda kompetitif tidak layak dialihdayakan hanya demi penghematan jangka pendek yang kecil.
- [   ] `opt_3`: **EN:** Contract manufacturers are legally prohibited from assembling printed circuit boards with proprietary code. | **ID:** Produsen kontrak dilarang secara hukum merakit papan sirkuit cetak yang memuat kode paten.
  - _Rationale EN_: Outsourcing electronics manufacturing is legal and common under NDAs; the issue is strategic IP control.
  - _Rationale ID_: Alih daya perakitan elektronik sah dilakukan dengan NDA; pertimbangannya adalah kendali strategis atas HKI inti.

- **Explanation (EN)**: Strategic Make-vs-Buy analysis balances financial comparison against core competency protection, intellectual property exposure, speed of innovation, and vendor lock-in risk.
- **Explanation (ID)**: Analisis Make-vs-Buy strategis menyeimbangkan hitungan biaya dengan perlindungan kompetensi inti, risiko kebocoran HKI, dan ketergantungan pemasok.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0007 — sourcing | L2 (Apply / situational_judgment)

- **EN Stem**: After a port strike halted deliveries from its sole supplier, a consumer electronics firm qualified a second factory but gave it 0% baseline orders, treating it purely as an unpaid standby backup. Six months later, the backup exited the agreement. What is the better dual-sourcing design?
- **ID Stem**: Setelah mogok pelabuhan menghentikan kiriman dari pemasok tunggal, perusahaan elektronik mengkualifikasi pabrik kedua namun memberi 0% pesanan dasar sebagai cadangan siaga tanpa bayaran. Enam bulan kemudian pemasok cadangan mundur. Desain dual-sourcing mana yang lebih tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Supply Chain Redundancy & Dual Sourcing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Split volume 50/50 across five unvetted brokers without minimum quality audits. | **ID:** Bagi volume 50/50 ke lima pialang tanpa audit kualitas awal.
  - _Rationale EN_: Fragmenting across unvetted brokers destroys economies of scale and introduces quality defects.
  - _Rationale ID_: Memecah pesanan ke pialang tanpa audit merusak skala ekonomi dan memicu cacat mutu.
- [   ] `opt_1`: **EN:** Return to 100% single sourcing while requiring the sole vendor to sign a best-efforts letter. | **ID:** Kembali ke sumber tunggal 100% sambil meminta vendor menandatangani surat komitmen upaya terbaik.
  - _Rationale EN_: Non-binding letters do not create physical manufacturing redundancy during a regional disruption.
  - _Rationale ID_: Surat komitmen non-mengikat tidak menciptakan redundansi fisik saat gangguan regional terjadi.
- [   ] `opt_2`: **EN:** Place 100% of orders with the new backup and drop the incumbent without transition. | **ID:** Pindahkan 100% pesanan ke pemasok cadangan baru dan hentikan pemasok lama tanpa transisi.
  - _Rationale EN_: Replacing one single source with another preserves the exact same single-point-of-failure vulnerability.
  - _Rationale ID_: Mengganti satu pemasok tunggal dengan pemasok tunggal lain hanya mempertahankan kerentanan yang sama.
- [KEY] `opt_3`: **EN:** Allocate a steady 75/25 or 80/20 volume split so both suppliers remain active and qualified. | **ID:** Alokasikan pembagian volume tetap 75/25 atau 80/20 agar kedua pemasok tetap aktif dan terkalibrasi.
  - _Rationale EN_: Correct: Giving the secondary supplier regular production volume maintains process readiness, commercial commitment, and rapid surge capability.
  - _Rationale ID_: Benar: Memberikan volume rutin kepada pemasok kedua menjaga kesiapan lini produksi, komitmen komersial, dan kemampuan lonjakan.

- **Explanation (EN)**: A "zero-volume" backup supplier rarely maintains dedicated capacity or tooling readiness. Active dual sourcing (such as 75/25 or 80/20) keeps both lines warm while preserving scale with the primary supplier.
- **Explanation (ID)**: Pemasok cadangan tanpa volume rutin jarang menjaga kesiapan kapasitas. Dual-sourcing aktif (misalnya 75/25 atau 80/20) menjaga kedua lini tetap siap beroperasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0008 — sourcing | L3 (Analyze / analytical)

- **EN Stem**: A molding supplier demands a 14% unit-price increase, claiming polypropylene resin jumped 20%. Your should-cost model shows resin represents 30% of the component’s total cost, while machine conversion, labor, and overhead remained flat. What is the justified cost impact?
- **ID Stem**: Pemasok cetak plastik menuntut kenaikan harga satuan 14% dengan alasan resin polipropilena naik 20%. Model should-cost Anda menunjukkan resin hanya 30% dari total biaya komponen, sementara biaya mesin, tenaga kerja, dan overhead tetap. Berapa dampak biaya yang wajar?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Cost & Price Analysis Techniques | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Only 6% (20% resin increase × 30% cost weight), leaving an 8% gap to challenge. | **ID:** Hanya 6% (kenaikan resin 20% × bobot biaya 30%), menyisakan selisih 8% untuk dipertanyakan.
  - _Rationale EN_: Correct: Applying the 20% inflation solely to the 30% resin share yields 6%, exposing 8% of unjustified margin expansion.
  - _Rationale ID_: Benar: Kenaikan 20% pada komponen biaya 30% hanya berdampak 6%, sehingga 8% sisanya perlu ditolak atau diaudit.
- [   ] `opt_1`: **EN:** The full 14% is justified because resin price spikes automatically lift factory overhead. | **ID:** Kenaikan penuh 14% wajar karena lonjakan harga resin otomatis menaikkan overhead pabrik.
  - _Rationale EN_: Fixed conversion and overhead costs do not scale linearly with raw polymer market prices.
  - _Rationale ID_: Biaya konversi dan overhead tetap tidak otomatis naik mengikuti harga bahan baku polimer.
- [   ] `opt_2`: **EN:** Zero percent, because suppliers must absorb all commodity inflation under standard market practice. | **ID:** Nol persen, karena pemasok wajib menyerap seluruh inflasi komoditas menurut praktik pasar standar.
  - _Rationale EN_: Fact-based should-cost negotiation acknowledges legitimate input inflation while blocking inflated pass-throughs.
  - _Rationale ID_: Negosiasi berbasis should-cost mengakui kenaikan biaya input yang sah sembari menolak pembebanan berlebih.
- [   ] `opt_3`: **EN:** Twenty percent, because the raw material index rose 20% on commodity exchanges. | **ID:** Dua puluh persen, karena indeks bahan baku di bursa komoditas naik sebesar 20%.
  - _Rationale EN_: Applying 20% to the entire component price ignores that 70% of the cost structure is non-resin.
  - _Rationale ID_: Menerapkan 20% ke seluruh harga komponen mengabaikan fakta bahwa 70% struktur biaya bukan resin.

- **Explanation (EN)**: Should-cost modeling breaks a supplier’s quote into material, labor, machine time, overhead, and profit. A 20% increase on a 30% material share justifies at most a 6% price adjustment.
- **Explanation (ID)**: Pemodelan should-cost memecah penawaran menjadi bahan baku, tenaga kerja, mesin, overhead, dan margin; kenaikan 20% pada porsi 30% hanya membenarkan penyesuaian 6%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0009 — sourcing | L1 (Understand / conceptual)

- **EN Stem**: R&D engineers at an industrial machinery firm lock CAD tolerances before involving procurement or suppliers, forcing costly five-axis CNC machining where standard sheet-metal stamping would suffice. Which practice prevents this waste in future launches?
- **ID Stem**: Insinyur R&D di perusahaan mesin industri mengunci toleransi CAD sebelum melibatkan pengadaan atau pemasok, sehingga memaksa pemesinan CNC lima sumbu yang mahal padahal stamping pelat standar sudah memadai. Praktik apa yang mencegah pemborosan ini pada peluncuran berikutnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Early Supplier Involvement & Value Engineering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Outsource R&D patent ownership entirely to whichever stamping shop bids lowest. | **ID:** Serahkan kepemilikan paten R&D sepenuhnya kepada bengkel stamping dengan penawaran terendah.
  - _Rationale EN_: ESI collaborates on manufacturability under clear IP terms without surrendering core R&D patents.
  - _Rationale ID_: ESI berkolaborasi pada kelayakan manufaktur dengan aturan HKI jelas tanpa menyerahkan paten inti.
- [KEY] `opt_1`: **EN:** Engage key suppliers during concept design (ESI) for Design for Manufacturability input. | **ID:** Libatkan pemasok kunci sejak tahap desain konsep (ESI) untuk masukan Design for Manufacturability.
  - _Rationale EN_: Correct: Early Supplier Involvement captures manufacturing expertise before specs freeze, when 70–80% of lifecycle cost is determined.
  - _Rationale ID_: Benar: Early Supplier Involvement menyerap keahlian manufaktur sebelum spesifikasi terkunci saat 70–80% biaya siklus hidup ditentukan.
- [   ] `opt_2`: **EN:** Wait until production launch and then run an e-auction on the locked CNC tolerances. | **ID:** Tunggu hingga peluncuran produksi lalu gelar lelang elektronik atas toleransi CNC yang sudah terkunci.
  - _Rationale EN_: Once expensive tolerances are locked, competitive bidding only trims small margins without removing unnecessary process cost.
  - _Rationale ID_: Setelah toleransi mahal terkunci, lelang hanya memangkas margin kecil tanpa menghapus pemborosan proses.
- [   ] `opt_3`: **EN:** Prohibit R&D engineers from speaking with suppliers under any technical review. | **ID:** Larang insinyur R&D berbicara dengan pemasok dalam tinjauan teknis apa pun.
  - _Rationale EN_: Silencing technical collaboration blocks value engineering and prolongs design-to-manufacture defects.
  - _Rationale ID_: Memutus kolaborasi teknis menghalangi rekayasa nilai dan memperpanjang cacat manufaktur.

- **Explanation (EN)**: Roughly 70–80% of a product’s manufacturing cost is locked in during design. Early Supplier Involvement (ESI) brings tooling and process insights early enough to simplify tolerances and materials.
- **Explanation (ID)**: Sekitar 70–80% biaya manufaktur terkunci pada tahap desain; Early Supplier Involvement (ESI) menghadirkan masukan proses produksi sebelum spesifikasi menjadi mahal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0010 — sourcing | L2 (Apply / situational_judgment)

- **EN Stem**: A spend-cube audit reveals that 32% of corporate laptop purchases occur off-contract via retail credit cards at a 14% price premium, even though a master agreement exists. Why do employees bypass the contract, and what fixes it sustainably?
- **ID Stem**: Audit spend-cube mengungkap 32% pembelian laptop perusahaan terjadi di luar kontrak melalui kartu kredit ritel dengan selisih harga 14% lebih mahal, padahal kontrak induk tersedia. Mengapa karyawan melewati kontrak dan apa perbaikan berkelanjutannya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Spend Analysis & Contract Compliance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ignore off-contract IT spend as long as total departmental budgets stay below annual caps. | **ID:** Abaikan belanja TI di luar kontrak selama total anggaran departemen masih di bawah pagu tahunan.
  - _Rationale EN_: Unmonitored off-contract buying forfeits volume rebates and introduces unvetted hardware.
  - _Rationale ID_: Membiarkan belanja di luar kontrak menghilangkan rabat volume dan memasukkan perangkat tak terstandar.
- [   ] `opt_1`: **EN:** Double the number of approval signatures required inside the official procurement portal. | **ID:** Gandakan jumlah tanda tangan persetujuan di dalam portal pengadaan resmi.
  - _Rationale EN_: Adding more bureaucratic friction pushes even more users toward off-contract workarounds.
  - _Rationale ID_: Menambah birokrasi persetujuan justru mendorong lebih banyak pengguna mencari jalan pintas.
- [KEY] `opt_2`: **EN:** Slow requisition portals drive workarounds; pair punch-out catalog speed with spend controls. | **ID:** Portal permintaan yang lambat memicu jalan pintas; padukan katalog cepat dengan kendali belanja.
  - _Rationale EN_: Correct: Maverick spend usually stems from friction in official buying channels; simplifying ordering and enforcing card controls resolves it.
  - _Rationale ID_: Benar: Belanja liar umumnya dipicu alur pemesanan resmi yang rumit; penyederhanaan katalog dan kontrol kartu mengatasinya.
- [   ] `opt_3`: **EN:** Cancel the master agreement immediately because retail prices are inherently more flexible. | **ID:** Batalkan kontrak induk segera karena harga ritel pada dasarnya lebih fleksibel.
  - _Rationale EN_: Abandoning negotiated volume discounts locks in the 14% cost premium and weakens warranty/security standardization.
  - _Rationale ID_: Membatalkan kontrak induk justru mengunci pemborosan 14% dan melemahkan standar keamanan perangkat.

- **Explanation (EN)**: Curbing maverick spend requires both carrot and stick: remove ordering friction via intuitive guided buying/punch-out catalogs, and block unauthorized expense reimbursements.
- **Explanation (ID)**: Menekan maverick spend membutuhkan perbaikan kemudahan akses katalog resmi sekaligus pengetatan kontrol penggantian biaya di luar kontrak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0011 — sourcing | L2 (Apply / quantitative)

- **EN Stem**: A regional distribution center has steady annual demand of 10,000 units for an industrial filter. Each purchase order costs $125 to process and receive, while annual holding cost is $10 per unit. What is the Economic Order Quantity (EOQ)?
- **ID Stem**: Sebuah pusat distribusi regional memiliki permintaan tahunan stabil sebesar 10.000 unit untuk filter industri. Setiap pesanan pembelian membutuhkan biaya proses dan penerimaan $125, sedangkan biaya simpan tahunan $10 per unit. Berapa Economic Order Quantity (EOQ)?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Inventory Optimization & Replenishment Models | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 250 units per order (40 orders per year). | **ID:** 250 unit per pesanan (40 pesanan per tahun).
  - _Rationale EN_: 250 units results from omitting the factor of 2 in the numerator: sqrt(125,000) ≈ 354, or dividing 500 by 2.
  - _Rationale ID_: Angka 250 muncul akibat kekeliruan membagi hasil EOQ atau mengabaikan faktor 2 dalam rumus.
- [   ] `opt_1`: **EN:** 1,000 units per order (10 orders per year). | **ID:** 1.000 unit per pesanan (10 pesanan per tahun).
  - _Rationale EN_: Ordering 1,000 units doubles average cycle inventory and increases holding cost above ordering cost.
  - _Rationale ID_: Memesan 1.000 unit menggandakan rata-rata stok siklus sehingga biaya simpan melampaui biaya pesan.
- [   ] `opt_2`: **EN:** 2,500 units per order (4 orders per year). | **ID:** 2.500 unit per pesanan (4 pesanan per tahun).
  - _Rationale EN_: 2,500 units is far above optimal EOQ, creating $12,500 in holding costs versus only $500 in ordering costs.
  - _Rationale ID_: Pesanan 2.500 unit jauh melampaui EOQ optimal dan menciptakan biaya simpan berlebih.
- [KEY] `opt_3`: **EN:** 500 units per order (20 orders per year). | **ID:** 500 unit per pesanan (20 pesanan per tahun).
  - _Rationale EN_: Correct: EOQ = sqrt((2 × 10,000 × 125) / 10) = sqrt(250,000) = 500 units.
  - _Rationale ID_: Benar: EOQ = akar((2 × 10.000 × 125) / 10) = akar(250.000) = 500 unit.

- **Explanation (EN)**: EOQ minimizes total annual inventory cost where annual ordering cost equals annual holding cost. Using sqrt((2 × 10,000 × $125) / $10) gives sqrt(250,000) = 500 units.
- **Explanation (ID)**: EOQ meminimalkan total biaya persediaan tahunan saat biaya pesan sama dengan biaya simpan, menghasilkan 500 unit per pesanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0012 — sourcing | L2 (Apply / quantitative)

- **EN Stem**: A packaging line consumes an average of 150 rolls of barrier film per day. Supplier replenishment lead time is 12 days, and risk policy requires 450 rolls of safety stock. At what inventory level should the ERP system trigger a new purchase order?
- **ID Stem**: Lini pengemasan mengonsumsi rata-rata 150 gulung film pelindung per hari. Waktu tunggu pengiriman pemasok 12 hari, dan kebijakan risiko menetapkan stok pengaman 450 gulung. Pada level stok berapa sistem ERP harus memicu pesanan pembelian baru?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Inventory Buffers & Replenishment Triggers | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 2,250 rolls (1,800 lead-time demand plus 450 safety stock). | **ID:** 2.250 gulung (1.800 kebutuhan masa tunggu ditambah 450 stok pengaman).
  - _Rationale EN_: Correct: ROP = (150 × 12) + 450 = 1,800 + 450 = 2,250 rolls.
  - _Rationale ID_: Benar: ROP = (150 × 12) + 450 = 1.800 + 450 = 2.250 gulung.
- [   ] `opt_1`: **EN:** 1,800 rolls (covering only average 12-day lead-time demand). | **ID:** 1.800 gulung (hanya menutup permintaan rata-rata selama 12 hari).
  - _Rationale EN_: Omitting safety stock leaves a 50% stockout probability whenever demand spikes or transit slips.
  - _Rationale ID_: Mengabaikan stok pengaman menyisakan risiko kehabisan stok saat permintaan naik atau pengiriman terlambat.
- [   ] `opt_2`: **EN:** 1,350 rolls (lead-time demand minus the 450-roll safety stock). | **ID:** 1.350 gulung (permintaan masa tunggu dikurangi 450 gulung stok pengaman).
  - _Rationale EN_: Subtracting safety stock triggers the order too late and guarantees frequent stockouts.
  - _Rationale ID_: Mengurangkan stok pengaman membuat pemesanan terlambat dan memicu kehabisan stok berulang.
- [   ] `opt_3`: **EN:** 2,700 rolls (doubling safety stock above the 12-day demand). | **ID:** 2.700 gulung (menggandakan stok pengaman di atas kebutuhan 12 hari).
  - _Rationale EN_: Adding 900 rolls instead of the 450-roll policy inflates working capital unnecessarily.
  - _Rationale ID_: Menambah 900 gulung alih-alih kebijakan 450 gulung membebani modal kerja tanpa dasar.

- **Explanation (EN)**: The Reorder Point covers expected consumption during replenishment lead time plus the buffer safety stock: (150 × 12) + 450 = 2,250 rolls.
- **Explanation (ID)**: Reorder Point menutup konsumsi selama waktu tunggu pengiriman ditambah stok pengaman: (150 × 12) + 450 = 2.250 gulung.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0013 — sourcing | L3 (Analyze / quantitative)

- **EN Stem**: An apparel brand compares two sourcing options for a $250,000 seasonal order. Offshore Factory X quotes $200,000 FOB, plus $18,000 ocean freight/insurance and a 15% customs duty on the FOB value. Nearshore Factory Y quotes $242,000 delivered duty paid (DDP). Which option has the lower landed cost?
- **ID Stem**: Sebuah merek fesyen membandingkan dua opsi pengadaan untuk pesanan musiman. Pabrik Lepas Pantai X menawarkan $200.000 FOB, ditambah ongkos kapal/asuransi $18.000 dan bea masuk 15% atas nilai FOB. Pabrik Dekat Wilayah Y menawarkan $242.000 DDP. Opsi mana yang memiliki landed cost lebih rendah?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: International Trade & Landed Cost Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both options are identical in landed cost at $242,000 once freight is included. | **ID:** Kedua opsi memiliki landed cost identik sebesar $242.000 setelah ongkos kirim dihitung.
  - _Rationale EN_: Adding $18,000 freight and $30,000 duty to $200,000 yields $248,000, not $242,000.
  - _Rationale ID_: Penjumlahan $200.000 + $18.000 + $30.000 menghasilkan $248.000, bukan $242.000.
- [KEY] `opt_1`: **EN:** Nearshore Factory Y is lower by $6,000 ($242,000 vs $248,000 for Offshore X). | **ID:** Pabrik Y lebih rendah $6.000 ($242.000 dibanding $248.000 untuk Pabrik X).
  - _Rationale EN_: Correct: Offshore X landed cost = $200,000 + $18,000 + (0.15 × $200,000) = $248,000, which is $6,000 higher than Factory Y’s $242,000 DDP.
  - _Rationale ID_: Benar: Landed cost X = $200.000 + $18.000 + $30.000 = $248.000, lebih mahal $6.000 dibanding penawaran DDP Y sebesar $242.000.
- [   ] `opt_2`: **EN:** Offshore Factory X is lower by $24,000 ($218,000 vs $242,000 for Nearshore Y). | **ID:** Pabrik X lebih rendah $24.000 ($218.000 dibanding $242.000 untuk Pabrik Y).
  - _Rationale EN_: This omits the $30,000 customs duty (15% of $200,000) required to clear goods into the destination market.
  - _Rationale ID_: Hitungan ini melupakan bea masuk $30.000 (15% dari $200.000) yang wajib dibayar saat impor.
- [   ] `opt_3`: **EN:** Offshore Factory X is lower by $12,000 ($230,000 vs $242,000 for Nearshore Y). | **ID:** Pabrik X lebih rendah $12.000 ($230.000 dibanding $242.000 untuk Pabrik Y).
  - _Rationale EN_: This includes duty ($230,000) but omits the $18,000 ocean freight and insurance.
  - _Rationale ID_: Hitungan ini memasukkan bea masuk ($230.000) tetapi mengabaikan ongkos kapal dan asuransi $18.000.

- **Explanation (EN)**: Evaluating FOB quotes without duties and freight misleads global sourcing decisions. Factory X’s true landed cost is $248,000, making Factory Y’s $242,000 DDP offer $6,000 cheaper before even counting shorter lead-time benefits.
- **Explanation (ID)**: Membandingkan harga FOB tanpa bea masuk dan ongkos kapal menyesatkan keputusan; total landed cost Pabrik X adalah $248.000 sehingga Pabrik Y lebih hemat $6.000.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0014 — contracts | L1 (Understand / conceptual)

- **EN Stem**: A logistics company has finalized full engineering blueprints and site specifications for installing pallet racking in a new distribution center. Which contract type gives the buyer maximum cost certainty while placing efficiency risk on the contractor?
- **ID Stem**: Sebuah perusahaan logistik telah merampungkan cetak biru teknik dan spesifikasi lokasi lengkap untuk pemasangan rak palet di pusat distribusi baru. Jenis kontrak mana yang memberi kepastian biaya tertinggi bagi pembeli sekaligus menempatkan risiko efisiensi pada kontraktor?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Contract Pricing & Risk Allocation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Open-ended Time and Materials (T&M) agreement without a ceiling price. | **ID:** Perjanjian Waktu dan Material (T&M) terbuka tanpa batas pagu harga.
  - _Rationale EN_: Uncapped T&M shifts productivity and overrun risk entirely onto the buyer.
  - _Rationale ID_: T&M tanpa pagu memindahkan seluruh risiko produktivitas dan pembengkakan biaya ke pembeli.
- [   ] `opt_1`: **EN:** Cost-Plus-Fixed-Fee (CPFF) contract with weekly open-book reimbursement. | **ID:** Kontrak Biaya-Plus-Imbalan-Tetap (CPFF) dengan penggantian buku terbuka mingguan.
  - _Rationale EN_: CPFF fits uncertain R&D scopes, not routine installations with complete blueprints.
  - _Rationale ID_: CPFF cocok untuk riset dengan ketidakpastian tinggi, bukan instalasi standar dengan cetak biru lengkap.
- [KEY] `opt_2`: **EN:** Firm-Fixed-Price (FFP) contract with milestone-verified acceptance. | **ID:** Kontrak Harga Tetap Pasti (FFP) dengan penerimaan terverifikasi tonggak pencapaian.
  - _Rationale EN_: Correct: FFP locks the price for a clearly specified deliverable, placing cost overrun risk on the seller.
  - _Rationale ID_: Benar: Kontrak FFP mengunci harga untuk lingkup kerja yang jelas, sehingga risiko pembengkakan biaya ditanggung kontraktor.
- [   ] `opt_3`: **EN:** Cost-Plus-Percentage-of-Cost (CPPC) contract reimbursing all labor invoices. | **ID:** Kontrak Biaya-Plus-Persentase-Biaya (CPPC) yang mengganti seluruh faktur tenaga kerja.
  - _Rationale EN_: CPPC creates perverse incentives for the contractor to inflate costs to earn a higher fee.
  - _Rationale ID_: CPPC menciptakan insentif buruk bagi kontraktor untuk memperbesar biaya demi imbalan lebih tinggi.

- **Explanation (EN)**: When requirements are stable and well-defined, Firm-Fixed-Price (FFP) incentivizes contractor efficiency and shields the buyer from cost overruns unless scope changes are issued.
- **Explanation (ID)**: Saat spesifikasi sudah jelas dan stabil, kontrak Firm-Fixed-Price (FFP) mendorong efisiensi kontraktor dan melindungi pembeli dari pembengkakan biaya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0015 — contracts | L2 (Apply / quantitative)

- **EN Stem**: A custom automation contract uses a Fixed-Price Incentive Fee (FPIF) structure: Target Cost $500,000, Target Fee $50,000, Buyer/Seller share ratio 70/30, and Ceiling Price $580,000. If actual allowable cost reaches $540,000, what is the final price paid to the contractor?
- **ID Stem**: Kontrak otomasi khusus memakai struktur Fixed-Price Incentive Fee (FPIF): Target Biaya $500.000, Target Fee $50.000, rasio bagi Pembeli/Penjual 70/30, dan Harga Plafon $580.000. Jika biaya aktual mencapai $540.000, berapa harga akhir yang dibayarkan kepada kontraktor?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Incentive Contracting & Cost-Sharing Formulas | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $590,000 ($540,000 actual cost plus the full $50,000 target fee). | **ID:** $590.000 ($540.000 biaya aktual ditambah penuh $50.000 target fee).
  - _Rationale EN_: This ignores both the 70/30 cost-overrun sharing reduction and the $580,000 ceiling price.
  - _Rationale ID_: Angka ini mengabaikan pembagian beban 70/30 serta batas harga plafon $580.000.
- [   ] `opt_1`: **EN:** $580,000 because any cost above $500,000 immediately triggers the ceiling cap. | **ID:** $580.000 karena setiap biaya di atas $500.000 langsung memicu harga plafon.
  - _Rationale EN_: The ceiling only caps the final price when Actual Cost + Adjusted Fee exceeds $580,000; here $578,000 is below ceiling.
  - _Rationale ID_: Plafon hanya membatasi jika total melebihi $580.000; di sini $578.000 masih di bawah plafon.
- [   ] `opt_2`: **EN:** $562,000 ($540,000 actual cost plus $22,000 adjusted fee). | **ID:** $562.000 ($540.000 biaya aktual ditambah imbalan disesuaikan $22.000).
  - _Rationale EN_: This mistakenly deducts the buyer’s 70% share ($28,000) from the seller’s fee instead of the seller’s 30% share ($12,000).
  - _Rationale ID_: Kesalahan terjadi karena memotong porsi pembeli 70% ($28.000) dari fee penjual, bukan porsi penjual 30% ($12.000).
- [KEY] `opt_3`: **EN:** $578,000 ($540,000 actual cost plus $38,000 adjusted fee). | **ID:** $578.000 ($540.000 biaya aktual ditambah imbalan disesuaikan $38.000).
  - _Rationale EN_: Correct: Overrun = $40,000; Seller absorbs 30% ($12,000), reducing fee from $50,000 to $38,000. Total = $540,000 + $38,000 = $578,000, below the $580,000 ceiling.
  - _Rationale ID_: Benar: Kelebihan biaya = $40.000; Penjual menanggung 30% ($12.000), sehingga fee turun menjadi $38.000. Total = $578.000, di bawah plafon $580.000.

- **Explanation (EN)**: Under FPIF, the seller shares cost overruns at 30%: $50,000 − 0.30 × ($540,000 − $500,000) = $38,000 fee. Adding $540,000 actual cost equals $578,000, which sits $2,000 under the $580,000 ceiling.
- **Explanation (ID)**: Pada FPIF, penjual menanggung 30% kelebihan biaya sehingga imbalan menjadi $38.000; total pembayaran $578.000 dan masih di bawah plafon $580.000.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0016 — contracts | L2 (Apply / situational_judgment)

- **EN Stem**: An ERP migration requires external consultants whose exact hours cannot be fixed upfront, so the team uses a Time & Materials (T&M) contract. Which governance safeguard best prevents unexpected budget overruns?
- **ID Stem**: Migrasi ERP membutuhkan konsultan eksternal yang jam kerjanya belum dapat dipastikan di awal, sehingga tim memakai kontrak Time & Materials (T&M). Pengaman tata kelola mana yang paling efektif mencegah pembengkakan anggaran tak terduga?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Time & Materials Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Enforce a Not-to-Exceed (NTE) ceiling, locked role rate cards, and written overtime approval. | **ID:** Terapkan pagu Not-to-Exceed (NTE), daftar tarif peran terkunci, dan persetujuan lembur tertulis.
  - _Rationale EN_: Correct: NTE caps, standardized rate cards, and prior authorization for overtime/seniority upgrades protect the buyer under T&M.
  - _Rationale ID_: Benar: Pagu NTE, tarif peran baku, dan persetujuan lembur tertulis melindungi pembeli dari tagihan tak terkendali.
- [   ] `opt_1`: **EN:** Eliminate timesheet verification so consultants focus solely on technical configuration. | **ID:** Hapus verifikasi lembar kerja jam agar konsultan fokus penuh pada konfigurasi teknis.
  - _Rationale EN_: Skipping timesheet audits removes visibility into hours billed versus actual progress.
  - _Rationale ID_: Menghapus audit jam kerja menghilangkan kendali atas kesesuaian tagihan dan progres.
- [   ] `opt_2`: **EN:** Allow the vendor to substitute junior staff with senior partners at will and bill higher rates. | **ID:** Izinkan vendor mengganti staf junior dengan mitra senior sesuka hati dan menagih tarif lebih tinggi.
  - _Rationale EN_: Unapproved seniority upgrades inflate blended hourly rates without buyer consent.
  - _Rationale ID_: Penggantian ke tarif senior tanpa izin langsung membengkakkan biaya per jam.
- [   ] `opt_3`: **EN:** Convert the engagement into a Cost-Plus-Percentage-of-Cost agreement. | **ID:** Ubah perjanjian menjadi kontrak Biaya-Plus-Persentase-Biaya.
  - _Rationale EN_: CPPC increases cost-inflation risk rather than capping expenditure.
  - _Rationale ID_: CPPC justru memperbesar risiko pembengkakan biaya alih-alih membatasinya.

- **Explanation (EN)**: Because T&M exposes the buyer to efficiency risk, strong contracts pair it with an NTE spending cap, fixed rate cards by role, and strict timesheet/overtime approval.
- **Explanation (ID)**: Karena T&M menempatkan risiko efisiensi pada pembeli, kontrak harus dilengkapi pagu NTE, tarif peran terkunci, serta otorisasi lembur tertulis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0017 — contracts | L2 (Analyze / conceptual)

- **EN Stem**: A biopharma company is contracting a specialized lab to synthesize a novel molecule whose reaction yield and purification steps remain unproven. Why might procurement choose Cost-Plus-Fixed-Fee (CPFF) over Firm-Fixed-Price (FFP)?
- **ID Stem**: Sebuah perusahaan biofarma mengontrak laboratorium khusus untuk menyintesis molekul baru yang rendemen reaksi dan tahap pemurniannya belum teruji. Mengapa pengadaan memilih Cost-Plus-Fixed-Fee (CPFF) dibanding Firm-Fixed-Price (FFP)?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Cost-Reimbursement Contracting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** FFP applies strictly to construction trades and cannot govern scientific synthesis milestones. | **ID:** FFP berlaku khusus untuk proyek konstruksi dan tidak dapat mengatur tonggak sintesis laboratorium.
  - _Rationale EN_: FFP is legally usable for R&D milestones, though commercially inefficient when reaction yields remain unproven.
  - _Rationale ID_: FFP sah digunakan pada tonggak riset, namun kurang ekonomis ketika rendemen reaksi belum pasti.
- [KEY] `opt_1`: **EN:** FFP invites heavy risk contingencies, while CPFF reimburses R&D cost transparently. | **ID:** FFP memicu premi risiko tinggi, sementara CPFF mengganti biaya riset secara transparan.
  - _Rationale EN_: Correct: Under high technical uncertainty, CPFF avoids paying inflated risk contingencies while keeping the contractor’s fee fixed.
  - _Rationale ID_: Benar: Saat ketidakpastian teknis tinggi, CPFF menghindari premi risiko berlebihan dengan imbalan laba yang tetap.
- [   ] `opt_2`: **EN:** CPFF caps total synthesis expenditure below budget with a firm delivery date. | **ID:** CPFF membatasi total biaya sintesis di bawah anggaran dengan jadwal kirim pasti.
  - _Rationale EN_: CPFF reimburses allowable actual costs and does not guarantee a lower final cost or fixed delivery date.
  - _Rationale ID_: CPFF mengganti biaya aktual yang sah sehingga tidak menjamin biaya lebih rendah atau tanggal kirim pasti.
- [   ] `opt_3`: **EN:** CPFF allows procurement to waive technical stage-gate reviews and voucher-level cost audits. | **ID:** CPFF memungkinkan pengadaan melewatkan tinjauan tahap teknis dan audit biaya berbasis bukti kas.
  - _Rationale EN_: Cost-reimbursement contracts require stricter cost auditing and technical gate reviews than fixed-price awards.
  - _Rationale ID_: Kontrak penggantian biaya justru menuntut audit bukti biaya dan tinjauan tahap teknis yang lebih ketat.

- **Explanation (EN)**: In high-uncertainty R&D, forcing an FFP contract makes suppliers price in worst-case contingencies or cut corners. CPFF shares uncertainty transparently while capping the profit fee.
- **Explanation (ID)**: Pada riset berisiko tinggi, memaksakan FFP memicu premi risiko sangat mahal; CPFF membiayai eksperimen secara transparan dengan imbalan tetap.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0018 — contracts | L2 (Apply / situational_judgment)

- **EN Stem**: An importer buying machinery under EXW (Ex Works) discovers that local customs law in the seller’s country prohibits foreign buyers from filing export declarations, and the seller refuses to load the truck. Which Incoterm 2020 rule resolves both issues cleanly?
- **ID Stem**: Seorang importir yang membeli mesin dengan syarat EXW (Ex Works) mendapati hukum pabean negara penjual melarang pembeli asing mengajukan dokumen ekspor, dan penjual menolak memuat barang ke truk. Aturan Incoterms 2020 mana yang menyelesaikan kedua masalah ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Incoterms 2020 Risk & Delivery Transfer | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** FOB (Free On Board), which applies exclusively to domestic air-freight shipments. | **ID:** FOB (Free On Board), yang berlaku khusus untuk pengiriman kargo udara domestik.
  - _Rationale EN_: FOB is restricted to sea and inland waterway transport, not air freight or trucking.
  - _Rationale ID_: FOB hanya berlaku untuk angkutan laut dan perairan pedalaman, bukan kargo udara.
- [   ] `opt_1`: **EN:** FAS (Free Alongside Ship), which forces the buyer to clear export customs at the factory. | **ID:** FAS (Free Alongside Ship), yang memaksa pembeli mengurus bea ekspor di pabrik penjual.
  - _Rationale EN_: Under FAS, the seller clears export customs and delivers alongside the vessel at the port.
  - _Rationale ID_: Pada FAS, penjual tetap mengurus ekspor dan menyerahkan barang di samping kapal.
- [KEY] `opt_2`: **EN:** FCA (Free Carrier), requiring the seller to clear export customs and load the buyer’s carrier. | **ID:** FCA (Free Carrier), yang mewajibkan penjual mengurus izin ekspor dan memuat ke pengangkut pembeli.
  - _Rationale EN_: Correct: Under FCA Seller’s Premises, the seller handles export clearance and loads the goods onto the buyer-nominated carrier.
  - _Rationale ID_: Benar: Dalam FCA di lokasi penjual, penjual wajib mengurus pabean ekspor dan memuat barang ke armada pembeli.
- [   ] `opt_3`: **EN:** DDP (Delivered Duty Paid), shifting ocean freight and destination import duties to the buyer. | **ID:** DDP (Delivered Duty Paid), yang memindahkan ongkos kapal dan bea masuk tujuan ke pembeli.
  - _Rationale EN_: DDP places import duties and all transport on the seller, the opposite of what is described.
  - _Rationale ID_: DDP membebankan seluruh pengangkutan dan bea impor kepada penjual, bukan pembeli.

- **Explanation (EN)**: EXW places maximum obligation on the buyer, including loading and export clearance. Switching to FCA Seller’s Premises keeps the buyer in control of main carriage while making the seller responsible for loading and export formalities.
- **Explanation (ID)**: EXW membebankan pemuatan dan izin ekspor ke pembeli; beralih ke FCA memastikan penjual mengurus izin ekspor serta pemuatan awal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0019 — contracts | L2 (Analyze / conceptual)

- **EN Stem**: A bulk grain shipment purchased under CIF (Cost, Insurance and Freight) Rotterdam suffers saltwater damage mid-voyage. The buyer argues the seller bears transit risk because the seller paid for the ocean freight and insurance. Is the buyer correct?
- **ID Stem**: Kiriman gandum curah yang dibeli dengan syarat CIF (Cost, Insurance and Freight) Rotterdam mengalami kerusakan air laut di tengah pelayaran. Pembeli berargumen penjual menanggung risiko pelayaran karena penjual membayar ongkos kapal dan asuransi. Apakah argumen pembeli benar?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Incoterms 2020 — C-Terms Cost vs Risk | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Yes; under all Incoterms where the seller pays freight, risk stays with the seller until unloading. | **ID:** Ya; pada semua Incoterms di mana penjual membayar ongkos angkut, risiko tetap di penjual hingga bongkar.
  - _Rationale EN_: That describes D-terms (DAP/DPU/DDP), not C-terms like CIF or CFR.
  - _Rationale ID_: Pernyataan tersebut berlaku untuk kelompok D (DAP/DPU/DDP), bukan kelompok C seperti CIF.
- [   ] `opt_1`: **EN:** Yes; CIF obligates the seller to replace damaged cargo out of pocket before claiming insurance. | **ID:** Ya; CIF mewajibkan penjual mengganti kargo rusak dari dana pribadi sebelum klaim asuransi.
  - _Rationale EN_: The buyer must claim against the marine insurance policy assigned by the seller.
  - _Rationale ID_: Pembeli mengajukan klaim ke polis asuransi laut yang dialihkan oleh penjual.
- [   ] `opt_2`: **EN:** No; under CIF, neither party has an insurable interest until customs clearance in Rotterdam. | **ID:** Tidak; pada CIF, tidak ada pihak yang memiliki kepentingan asuransi hingga pabean di Rotterdam.
  - _Rationale EN_: CIF explicitly requires the seller to procure minimum Clause C marine insurance for the voyage.
  - _Rationale ID_: CIF justru mewajibkan penjual menutup asuransi laut minimal Klausul C selama pelayaran.
- [KEY] `opt_3`: **EN:** No; under CIF, risk transfers to the buyer once goods are loaded on board at origin. | **ID:** Tidak; pada CIF, risiko beralih ke pembeli saat barang dimuat di atas kapal pelabuhan asal.
  - _Rationale EN_: Correct: CIF separates cost and risk—the seller pays freight and minimum insurance to Rotterdam, but risk passes on board at the port of shipment.
  - _Rationale ID_: Benar: CIF memisahkan biaya dan risiko—penjual membayar ongkos angkut dan asuransi minimal, namun risiko berpindah di kapal pelabuhan muat.

- **Explanation (EN)**: In C-group Incoterms (CFR, CIF, CPT, CIP), there are two critical points: risk transfers at origin when goods are handed over/loaded, while the seller contracts and pays for carriage (and insurance under CIF/CIP) to the destination.
- **Explanation (ID)**: Pada Incoterms kelompok C (seperti CIF), risiko beralih di pelabuhan muat asal meskipun penjual menanggung biaya angkut dan asuransi hingga pelabuhan tujuan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0020 — contracts | L1 (Understand / conceptual)

- **EN Stem**: An overseas equipment vendor declines a DDP (Delivered Duty Paid) contract because it has no legal entity in the buyer’s country to pay import VAT and clear customs. Which Incoterm keeps door-to-door delivery by the seller while shifting import clearance to the buyer?
- **ID Stem**: Vendor peralatan luar negeri menolak kontrak DDP (Delivered Duty Paid) karena tidak memiliki badan hukum di negara pembeli untuk membayar PPN impor dan mengurus pabean. Incoterm mana yang tetap mewajibkan pengiriman hingga lokasi tujuan namun memindahkan urusan pabean impor ke pembeli?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Incoterms 2020 — D-Terms Import Responsibilities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** DAP (Delivered at Place), where the buyer handles import clearance and duties. | **ID:** DAP (Delivered at Place), di mana pembeli mengurus pabean dan bea masuk impor.
  - _Rationale EN_: Correct: Under DAP, the seller delivers goods ready for unloading at the named place, and the buyer clears import customs.
  - _Rationale ID_: Benar: Pada DAP, penjual mengantar barang hingga siap bongkar di tempat tujuan, sementara pembeli mengurus pabean impor.
- [   ] `opt_1`: **EN:** EXW (Ex Works), requiring the seller to pay destination VAT at the buyer’s warehouse. | **ID:** EXW (Ex Works), yang mewajibkan penjual membayar PPN tujuan di gudang pembeli.
  - _Rationale EN_: EXW places delivery at the seller’s premises, not door-to-door to the buyer’s site.
  - _Rationale ID_: EXW menyerahkan barang di lokasi penjual, bukan pengiriman sampai gudang pembeli.
- [   ] `opt_2`: **EN:** FAS (Free Alongside Ship), which includes destination inland trucking and import clearance. | **ID:** FAS (Free Alongside Ship), yang mencakup angkutan darat tujuan dan pengurusan pabean impor.
  - _Rationale EN_: FAS ends at the origin port alongside the vessel.
  - _Rationale ID_: FAS berakhir di pelabuhan asal di samping kapal.
- [   ] `opt_3`: **EN:** FOB (Free On Board), where the seller retains import tax liability at the destination port. | **ID:** FOB (Free On Board), di mana penjual tetap menanggung pajak impor di pelabuhan tujuan.
  - _Rationale EN_: Under FOB, buyer handles main sea carriage and all import clearance.
  - _Rationale ID_: Pada FOB, pembeli menanggung angkutan laut utama dan pengurusan impor.

- **Explanation (EN)**: DAP gives buyers door-to-door logistics convenience while letting the local buyer act as Importer of Record to clear customs and recover import VAT.
- **Explanation (ID)**: DAP menjaga pengiriman hingga lokasi tujuan oleh penjual sembari membiarkan pembeli lokal bertindak sebagai importir resmi di pabean.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0021 — contracts | L4 (Evaluate / analytical)

- **EN Stem**: A buyer inserts a clause imposing $50,000 per day in delay charges on a $100,000 warehouse software configuration contract, even though daily operational loss from delay is only $1,200. Why might a court strike down this clause?
- **ID Stem**: Pembeli memasukkan klausul denda keterlambatan $50.000 per hari pada kontrak konfigurasi perangkat lunak gudang senilai $100.000, padahal kerugian operasional harian akibat keterlambatan hanya $1.200. Mengapa pengadilan berpotensi membatalkan klausul ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Remedies, Liquidated Damages & SLAs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delay clauses fail unless the contract caps cumulative charges at 2% total. | **ID:** Klausul denda batal bila plafon akumulasinya tidak dibatasi pada 2% kontrak.
  - _Rationale EN_: Commercial jurisdictions do not mandate a universal 2% cap; caps typically reflect negotiated risk (often 5–15%) and actual loss.
  - _Rationale ID_: Tidak ada batas hukum seragam 2%; plafon umumnya dinegosiasikan di kisaran 5–15% sesuai eksposur kerugian.
- [KEY] `opt_1`: **EN:** Charges far above actual loss act as an unenforceable penalty, not liquidated damages. | **ID:** Denda jauh di atas kerugian nyata dianggap hukuman tidak sah, bukan ganti rugi terukur.
  - _Rationale EN_: Correct: Liquidated damages are enforceable when calibrated as a reasonable pre-estimate of actual loss, not a punitive deterrent.
  - _Rationale ID_: Benar: Ganti rugi terukur sah bila mencerminkan estimasi kerugian wajar, bukan hukuman yang tidak proporsional.
- [   ] `opt_2`: **EN:** Milestone delay remedies apply to hardware deliveries rather than SaaS or warehouse configuration fees. | **ID:** Sanksi keterlambatan tonggak kerja berlaku bagi kiriman perangkat keras, bukan jasa konfigurasi gudang.
  - _Rationale EN_: Software configuration contracts routinely include enforceable liquidated damages or service credits calibrated to expected loss.
  - _Rationale ID_: Kontrak konfigurasi perangkat lunak lazim memuat ganti rugi terukur atau kredit layanan yang proporsional.
- [   ] `opt_3`: **EN:** Enforceable liquidated damages require a single lump-sum percentage tied to final project acceptance. | **ID:** Ganti rugi terukur yang sah mewajibkan satu persentase sekaligus yang dikaitkan pada serah terima akhir.
  - _Rationale EN_: Daily rates (such as 0.5% per day up to a cap) are enforceable when proportional to estimated daily delay losses.
  - _Rationale ID_: Tarif harian (misalnya 0,5% per hari hingga batas plafon) sah selama selaras dengan estimasi kerugian harian.

- **Explanation (EN)**: Across major commercial jurisdictions, liquidated damages must represent a genuine, proportionate pre-estimate of probable loss (e.g., $1,200/day capped at 10% of contract value) rather than an arbitrary punitive fine.
- **Explanation (ID)**: Dalam praktik hukum komersial, liquidated damages harus menjadi estimasi kerugian nyata yang proporsional, bukan denda hukuman yang berlebihan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0022 — contracts | L3 (Analyze / situational_judgment)

- **EN Stem**: A cable manufacturer invokes the contract’s Force Majeure clause to suspend deliveries at the agreed fixed price because global copper prices surged 25%, eroding its profit margin. How should procurement respond?
- **ID Stem**: Produsen kabel mengajukan klausul Force Majeure untuk menghentikan pengiriman pada harga tetap yang disepakati karena harga tembaga global melonjak 25% dan menggerus marginnya. Bagaimana pengadaan harus merespons?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Force Majeure & Commercial Risk Allocation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cancel all future purchase orders across every category permanently without notice. | **ID:** Batalkan seluruh pesanan masa depan di semua kategori secara permanen tanpa pemberitahuan.
  - _Rationale EN_: Unilateral cross-category cancellation disrupts supply before assessing contractual remedies or indexation.
  - _Rationale ID_: Pembatalan sepihak lintas kategori mengganggu pasokan sebelum opsi remediasi kontrak ditempuh.
- [   ] `opt_1`: **EN:** Waive formal notice requirements so the supplier can halt shipments indefinitely. | **ID:** Bebaskan kewajiban pemberitahuan formal agar pemasok dapat menghentikan pengiriman tanpa batas waktu.
  - _Rationale EN_: Force Majeure requires prompt written notice, proof of causation, and active mitigation.
  - _Rationale ID_: Force Majeure justru mewajibkan pemberitahuan tertulis cepat, bukti sebab-akibat, dan upaya mitigasi.
- [KEY] `opt_2`: **EN:** Reject the Force Majeure claim because market price fluctuation is commercial risk, not impossibility. | **ID:** Tolak klaim Force Majeure karena fluktuasi harga pasar adalah risiko komersial, bukan ketidakmungkinan.
  - _Rationale EN_: Correct: Force Majeure covers extraordinary events preventing performance (e.g., natural disasters, war), not unprofitable market movements.
  - _Rationale ID_: Benar: Force Majeure mencakup kejadian luar biasa yang menghalangi pelaksanaan fisik, bukan sekadar perubahan harga pasar.
- [   ] `opt_3`: **EN:** Accept the Force Majeure notice immediately and pay a 25% surcharge with no audit. | **ID:** Terima pemberitahuan Force Majeure segera dan bayar biaya tambahan 25% tanpa audit.
  - _Rationale EN_: Acquiescing sets a precedent that fixed-price contracts are optional whenever commodity prices rise.
  - _Rationale ID_: Menyetujui begitu saja membuat kontrak harga tetap kehilangan makna setiap kali harga komoditas naik.

- **Explanation (EN)**: Economic hardship or margin compression does not constitute Force Majeure unless an explicit hardship/price-indexation clause governs commodity pass-throughs. Buyers should reject invalid Force Majeure claims while assessing supply continuity.
- **Explanation (ID)**: Kesulitan komersial atau kenaikan harga bahan baku bukan Force Majeure kecuali ada klausul penyesuaian indeks harga yang disepakati.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0023 — contracts | L4 (Evaluate / situational_judgment)

- **EN Stem**: A cloud supply-chain SaaS vendor proposes capping its total contract liability at one month of subscription fees, with zero exceptions. Why should procurement and legal insist on carving out third-party IP infringement and data-breach indemnification?
- **ID Stem**: Vendor SaaS rantai pasok cloud mengusulkan batas tanggung jawab kontrak maksimal sebesar satu bulan biaya langganan tanpa pengecualian apa pun. Mengapa pengadaan dan hukum harus menuntut pengecualian (carve-out) untuk pelanggaran HKI pihak ketiga dan kebocoran data?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Contractual Liability & Indemnification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Carve-outs allow the buyer to avoid paying monthly SaaS subscription invoices. | **ID:** Pengecualian memungkinkan pembeli menghindari pembayaran faktur langganan SaaS bulanan.
  - _Rationale EN_: Liability carve-outs govern extraordinary damages, not routine fee payment obligations.
  - _Rationale ID_: Pengecualian tanggung jawab mengatur ganti rugi luar biasa, bukan kewajiban membayar langganan.
- [   ] `opt_1`: **EN:** Unlimited liability for minor billing typos is required before any SaaS can go live. | **ID:** Tanggung jawab tak terbatas untuk salah ketik tagihan wajib ada sebelum SaaS dapat beroperasi.
  - _Rationale EN_: General commercial liability is typically capped sensibly (e.g., 12 months fees); only specific catastrophic risks are carved out or super-capped.
  - _Rationale ID_: Tanggung jawab umum biasanya dibatasi wajar (mis. 12 bulan biaya); hanya risiko katastropik tertentu yang dikecualikan.
- [   ] `opt_2`: **EN:** IP indemnification carve-outs automatically transfer the vendor’s source code to the buyer. | **ID:** Pengecualian ganti rugi HKI otomatis memindahkan kepemilikan kode sumber vendor ke pembeli.
  - _Rationale EN_: Indemnification protects the buyer against third-party lawsuits; it does not transfer vendor IP ownership.
  - _Rationale ID_: Ganti rugi HKI melindungi pembeli dari tuntutan pihak ketiga tanpa memindahkan kepemilikan kode sumber.
- [KEY] `opt_3`: **EN:** A one-month fee cap leaves catastrophic IP or breach damages unrecovered by the buyer. | **ID:** Batas satu bulan biaya membuat kerugian besar akibat HKI atau kebocoran data tak tertanggung.
  - _Rationale EN_: Correct: Third-party IP claims and severe data breaches can vastly exceed subscription fees and are controlled by the vendor’s code and security.
  - _Rationale ID_: Benar: Gugatan HKI pihak ketiga dan kebocoran data dapat jauh melampaui nilai langganan dan berada di bawah kendali vendor.

- **Explanation (EN)**: While a general liability cap (such as 12 months’ fees) balances commercial risk, buyers should negotiate uncapped or higher "super-cap" carve-outs for third-party IP infringement, willful misconduct, and data-protection breaches.
- **Explanation (ID)**: Batas tanggung jawab umum perlu dikombinasikan dengan pengecualian atau plafon khusus lebih tinggi untuk pelanggaran HKI, kelalaian berat, dan kebocoran data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0024 — contracts | L2 (Apply / analytical)

- **EN Stem**: An aluminum extrusion supplier requests a contract clause allowing immediate price increases whenever the London Metal Exchange (LME) aluminum index rises, but refuses any downward adjustment if LME prices drop. What is the fairest contractual design?
- **ID Stem**: Pemasok ekstrusi aluminium meminta klausul kontrak yang mengizinkan kenaikan harga segera saat indeks aluminium LME naik, namun menolak penurunan harga bila indeks LME turun. Desain klausul mana yang paling adil?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Price Adjustment & Indexation Mechanisms | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use a symmetric index formula tied solely to the aluminum cost weight with a deadband. | **ID:** Gunakan rumus indeks simetris yang hanya mengikat bobot biaya aluminium dengan ambang toleransi.
  - _Rationale EN_: Correct: Symmetric indexing tied to a verifiable public index and only the raw-material weight shares upside and downside risk fairly.
  - _Rationale ID_: Benar: Indeksasi simetris pada tolok ukur publik dan bobot bahan baku membagi risiko naik dan turun secara adil.
- [   ] `opt_1`: **EN:** Accept one-way escalation so the supplier never faces margin compression. | **ID:** Terima eskalasi satu arah agar pemasok tidak pernah mengalami tekanan margin.
  - _Rationale EN_: One-way escalation locks the buyer into paying peak prices even after commodity markets normalize.
  - _Rationale ID_: Eskalasi satu arah memaksa pembeli tetap membayar harga puncak saat pasar sudah turun.
- [   ] `opt_2`: **EN:** Allow the supplier to adjust total unit price based on its confidential internal cost ledger. | **ID:** Izinkan pemasok menyesuaikan seluruh harga unit berdasarkan buku biaya internal yang rahasia.
  - _Rationale EN_: Opaque internal cost adjustments invite manipulation compared with independent public indices.
  - _Rationale ID_: Penyesuaian berbasis catatan internal tertutup rawan manipulasi dibanding indeks publik.
- [   ] `opt_3`: **EN:** Reprice the entire contract daily based on spot retail scrap prices. | **ID:** Hitung ulang harga seluruh kontrak setiap hari berdasarkan harga ritel skrap harian.
  - _Rationale EN_: Daily repricing creates administrative chaos; quarterly or semi-annual reviews with a ±3–5% deadband stabilize operations.
  - _Rationale ID_: Penyesuaian harian memicu kekacauan administrasi; tinjauan kuartalan dengan ambang batas jauh lebih stabil.

- **Explanation (EN)**: Fair commodity pass-through clauses are symmetric (rising and falling with a neutral benchmark like LME), apply strictly to the material cost proportion, and include a review cadence and deadband.
- **Explanation (ID)**: Klausul penyesuaian harga komoditas yang sehat harus simetris (naik dan turun mengikuti indeks netral) serta hanya diterapkan pada porsi biaya bahan baku.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0025 — contracts | L1 (Understand / conceptual)

- **EN Stem**: In a three-year third-party logistics (3PL) warehousing agreement, how does pairing monthly SLA service credits with an "earn-back" mechanism benefit both parties?
- **ID Stem**: Dalam perjanjian pergudangan logistik pihak ketiga (3PL) berdurasi tiga tahun, bagaimana penggabungan kredit layanan SLA bulanan dengan mekanisme "earn-back" menguntungkan kedua pihak?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Service Level Agreements & Performance Remedies | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It waives the buyer’s termination rights for chronic material SLA failures. | **ID:** Mekanisme ini menghapus hak pemutusan kontrak atas pelanggaran SLA kronis.
  - _Rationale EN_: Well-drafted SLAs preserve termination rights if chronic breaches exceed critical thresholds.
  - _Rationale ID_: SLA yang baik tetap mempertahankan hak pemutusan kontrak bila pelanggaran kronis melewati ambang batas.
- [KEY] `opt_1`: **EN:** It applies immediate SLA credits yet rewards sustained multi-month recovery afterward. | **ID:** Mekanisme ini memotong kredit SLA segera lalu memberi insentif pemulihan berkelanjutan.
  - _Rationale EN_: Correct: Service credits create immediate accountability, while earn-back motivates the supplier to invest in fixing root causes over consecutive quarters.
  - _Rationale ID_: Benar: Kredit layanan menegakkan akuntabilitas, sedangkan earn-back memotivasi pemasok membenahi akar masalah secara konsisten.
- [   ] `opt_2`: **EN:** It suspends OTIF and pick-accuracy tracking during peak seasons whenever throughput exceeds baseline. | **ID:** Mekanisme ini menunda pelaporan OTIF dan akurasi ambil barang saat volume melampaui batas dasar.
  - _Rationale EN_: Peak volume may trigger extra capacity tiers or surge pricing, not suspension of core SLA tracking.
  - _Rationale ID_: Lonjakan volume musiman dapat memicu tarif kapasitas tambahan, bukan penghapusan pengukuran SLA inti.
- [   ] `opt_3`: **EN:** It converts monthly storage fees into an uncapped incentive pool regardless of defects. | **ID:** Mekanisme ini mengubah biaya simpan bulanan menjadi bonus tak terbatas tanpa syarat mutu.
  - _Rationale EN_: Earn-back refunds previously withheld service credits after hitting recovery targets; it is not an uncapped bonus pool.
  - _Rationale ID_: Earn-back hanya mengembalikan kredit layanan yang sempat dipotong setelah target pemulihan tercapai.

- **Explanation (EN)**: Service credits compensate for degraded performance, and an earn-back provision allows the supplier to recover those credits if it meets or exceeds target SLAs for several consecutive periods.
- **Explanation (ID)**: Kredit layanan mengkompensasi penurunan kinerja, sedangkan mekanisme earn-back memotivasi pemasok memulihkan kinerja SLA selama beberapa periode berturut-turut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0026 — contracts | L2 (Apply / situational_judgment)

- **EN Stem**: A facility manager wants to invoke "Termination for Cause" immediately against a regional maintenance contractor after two late reports, bypassing the contract’s 30-day cure period. Why is this legally risky compared with following the cure process or using Termination for Convenience?
- **ID Stem**: Seorang manajer fasilitas ingin langsung menerapkan "Pemutusan karena Wanprestasi" (Termination for Cause) terhadap kontraktor pemeliharaan setelah dua laporan terlambat, melewati masa perbaikan 30 hari di kontrak. Mengapa langkah ini berisiko secara hukum dibanding mengikuti masa perbaikan atau Pemutusan demi Kenyamanan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Contract Termination & Exit Provisions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Two late administrative reports automatically void every commercial contract under trade law. | **ID:** Dua keterlambatan laporan administratif otomatis membatalkan kontrak komersial secara hukum.
  - _Rationale EN_: Minor administrative delays rarely constitute material breach unless explicitly defined as fundamental.
  - _Rationale ID_: Keterlambatan administratif ringan jarang dianggap pelanggaran material yang membenarkan pemutusan instan.
- [   ] `opt_1`: **EN:** Contractors have no legal standing to challenge a buyer’s termination notice. | **ID:** Kontraktor tidak memiliki kedudukan hukum untuk menggugat surat pemutusan dari pembeli.
  - _Rationale EN_: Improper termination for cause is a frequent source of commercial litigation and arbitration.
  - _Rationale ID_: Pemutusan sepihak yang tidak sah sering berujung pada sengketa arbitrase atau pengadilan.
- [KEY] `opt_2`: **EN:** Skipping the cure period risks wrongful termination claims and liability for contractor damages. | **ID:** Melewati masa perbaikan berisiko memicu gugatan pemutusan sepihak dan kewajiban ganti rugi.
  - _Rationale EN_: Correct: Terminating for cause without proving material breach and honoring the contractual cure period exposes the buyer to breach-of-contract damages.
  - _Rationale ID_: Benar: Memutus karena wanprestasi tanpa membuktikan pelanggaran material dan memberi masa perbaikan dapat memicu gugatan ganti rugi.
- [   ] `opt_3`: **EN:** Termination for Convenience never requires advance written notice or transition payment. | **ID:** Pemutusan demi Kenyamanan tidak pernah memerlukan pemberitahuan tertulis atau biaya transisi.
  - _Rationale EN_: Termination for Convenience usually requires a notice period and payment for work performed plus reasonable demobilization costs.
  - _Rationale ID_: Pemutusan demi Kenyamanan umumnya mensyaratkan masa pemberitahuan dan pembayaran pekerjaan yang telah selesai.

- **Explanation (EN)**: Invoking Termination for Cause requires documented material breach and adherence to notice-and-cure procedures. If strategic priorities shift without material breach, Termination for Convenience provides a clean exit path.
- **Explanation (ID)**: Pemutusan karena wanprestasi menuntut bukti pelanggaran material dan kepatuhan pada masa perbaikan; tanpa itu, pembeli berisiko digugat atas pemutusan tidak sah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0027 — contracts | L2 (Apply / situational_judgment)

- **EN Stem**: A consumer appliances company pays $180,000 upfront for custom injection molds housed at a contract molder. Two years later, when the buyer decides to move production, the molder refuses to release the molds. What contract terms prevent this hostage situation?
- **ID Stem**: Perusahaan peralatan rumah tangga membayar $180.000 di muka untuk cetakan injeksi khusus yang disimpan di pabrik pemasok. Dua tahun kemudian, saat pembeli ingin memindahkan produksi, pemasok menolak menyerahkan cetakan tersebut. Ketentuan kontrak apa yang mencegah penyanderaan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Intellectual Property & Buyer-Furnished Tooling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Verbal assurance from the molder’s sales manager that molds belong to the buyer. | **ID:** Jaminan lisan dari manajer penjualan pemasok bahwa cetakan adalah milik pembeli.
  - _Rationale EN_: Verbal assurances are unenforceable during commercial disputes or supplier insolvency.
  - _Rationale ID_: Jaminan lisan tidak memiliki kekuatan hukum saat sengketa atau kepailitan pemasok.
- [   ] `opt_1`: **EN:** Amortizing the $180,000 mold fee inside piece-part invoices without a separate tooling schedule. | **ID:** Mengamortisasi biaya cetakan $180.000 ke dalam faktur harga unit tanpa jadwal kepemilikan terpisah.
  - _Rationale EN_: Hidden amortization often leaves legal title with the supplier rather than the buyer.
  - _Rationale ID_: Amortisasi tersembunyi sering membuat hak milik hukum tetap berada di tangan pemasok.
- [   ] `opt_2`: **EN:** Permitting general supplier-asset liens covering buyer-funded molds inside credit agreements. | **ID:** Mengizinkan klausul gadai aset umum pemasok mencakup cetakan pembeli dalam perjanjian kredit bank.
  - _Rationale EN_: Permitting general liens lets creditors seize buyer-funded tooling during supplier default or insolvency.
  - _Rationale ID_: Klausul gadai umum memungkinkan kreditur menyita cetakan milik pembeli saat pemasok gagal bayar.
- [KEY] `opt_3`: **EN:** Clear buyer title, asset tagging, bailment terms, and return-on-demand rights. | **ID:** Hak milik pembeli tegas, penandaan aset, klausul penitipan, dan hak tarik kapan saja.
  - _Rationale EN_: Correct: Tooling clauses must establish buyer legal title, prohibit supplier liens, and mandate prompt return upon termination.
  - _Rationale ID_: Benar: Klausul perkakas harus menetapkan hak milik pembeli, melarang gadai pemasok, dan mewajibkan pengembalian saat diminta.

- **Explanation (EN)**: Without explicit tooling title, bailment, lien-waiver, and return-on-demand clauses, suppliers can hold custom molds hostage during switching or lose them to bankruptcy creditors.
- **Explanation (ID)**: Tanpa klausul hak milik, penandaan aset, dan larangan agunan yang eksplisit, cetakan yang dibiayai pembeli berisiko disandera saat perpindahan pemasok.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0028 — contracts | L1 (Understand / conceptual)

- **EN Stem**: A regional operations manager signs a routine Statement of Work (SOW) containing vendor fine print that alters payment terms and liability caps agreed in the Master Service Agreement (MSA). Why is an Order of Precedence clause essential?
- **ID Stem**: Seorang manajer operasional regional menandatangani Statement of Work (SOW) rutin yang memuat catatan kecil vendor yang mengubah syarat pembayaran dan batas tanggung jawab dalam Master Service Agreement (MSA). Mengapa klausul Urutan Prioritas (Order of Precedence) sangat penting?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Master Agreements & Order of Precedence | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** It keeps MSA legal terms supreme unless amended, blocking accidental SOW overrides. | **ID:** Ia menjaga ketentuan MSA tetap berlaku kecuali diamendemen, mencegah ubahan via SOW.
  - _Rationale EN_: Correct: Placing the MSA above SOWs in the Order of Precedence protects core legal protections from casual project-level overrides.
  - _Rationale ID_: Benar: Menempatkan MSA di atas SOW dalam urutan prioritas melindungi ketentuan hukum inti dari perubahan sepihak di level proyek.
- [   ] `opt_1`: **EN:** It automatically cancels the entire MSA whenever a new SOW is executed. | **ID:** Ia otomatis membatalkan seluruh MSA setiap kali SOW baru ditandatangani.
  - _Rationale EN_: The MSA serves as the enduring umbrella framework across multiple SOWs.
  - _Rationale ID_: MSA justru berfungsi sebagai perjanjian payung jangka panjang bagi berbagai SOW.
- [   ] `opt_2`: **EN:** It lets purchase-order terms and vendor invoice fine print supersede negotiated Master Agreement caps. | **ID:** Ia mengizinkan syarat pesanan pembelian dan catatan faktur menimpa batas harga di perjanjian induk.
  - _Rationale EN_: Order of Precedence prevents back-of-invoice or PO fine print from overriding negotiated terms.
  - _Rationale ID_: Urutan prioritas mencegah catatan faktur menimpa syarat harga dan hukum yang sudah dinegosiasikan.
- [   ] `opt_3`: **EN:** It allows project teams to omit acceptance criteria and milestone schedules from signed SOWs. | **ID:** Ia membolehkan tim proyek menghapus kriteria penerimaan serta jadwal tonggak dari dokumen SOW.
  - _Rationale EN_: SOWs still remain essential to specify deliverables, milestone schedules, and acceptance criteria.
  - _Rationale ID_: SOW tetap wajib memuat hasil kerja, jadwal tonggak, serta kriteria penerimaan secara jelas.

- **Explanation (EN)**: A clear Order of Precedence (typically MSA > Amendments > SOW > PO) prevents operational teams from unintentionally waiving legal protections through SOW templates or vendor invoices.
- **Explanation (ID)**: Urutan prioritas yang jelas menjaga agar ketentuan hukum induk dalam MSA tidak terhapus secara tidak sengaja oleh teks tambahan pada SOW atau faktur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0029 — supplier_ops | L2 (Apply / situational_judgment)

- **EN Stem**: A beverage company’s marketing team launches a surprise 40% retail promotion that triples bottle demand, leaving procurement unable to secure aluminum cans within the 8-week supplier lead time. Which recurring governance process prevents this disconnect?
- **ID Stem**: Tim pemasaran perusahaan minuman meluncurkan promosi ritel mendadak sebesar 40% yang melipatgandakan permintaan, sehingga pengadaan gagal memperoleh kaleng aluminium dalam masa tunggu pemasok 8 minggu. Proses tata kelola rutin mana yang mencegah ketidaksinkronan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Sales & Operations Planning (S&OP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Eliminating all promotional campaigns so demand stays flat every quarter. | **ID:** Menghapus seluruh kampanye promosi agar permintaan tetap datar setiap kuartal.
  - _Rationale EN_: The goal of S&OP is synchronizing supply to support commercial growth, not banning marketing promotions.
  - _Rationale ID_: Tujuan S&OP adalah menyelaraskan pasokan untuk mendukung pertumbuhan komersial, bukan melarang promosi.
- [KEY] `opt_1`: **EN:** Monthly S&OP cycle aligning commercial promotions with supplier lead times. | **ID:** Siklus S&OP bulanan yang menyelaraskan promosi komersial dengan masa tunggu pemasok.
  - _Rationale EN_: Correct: S&OP integrates sales, marketing, operations, finance, and procurement around one consensus plan aligned with lead times.
  - _Rationale ID_: Benar: S&OP menyatukan penjualan, pemasaran, operasi, keuangan, dan pengadaan dalam satu rencana konsensus sesuai masa tunggu.
- [   ] `opt_2`: **EN:** Allowing marketing to place expedited spot can orders directly on corporate procurement cards. | **ID:** Mengizinkan pemasaran membeli kaleng spot darurat langsung memakai kartu pengadaan perusahaan.
  - _Rationale EN_: Ad-hoc spot buying bypasses quality qualification and cannot overcome an 8-week physical manufacturing lead time.
  - _Rationale ID_: Pembelian darurat melewati kualifikasi mutu dan tetap terbentur masa tunggu produksi fisik.
- [   ] `opt_3`: **EN:** Switching to EOQ auto-replenishment driven by trailing 90-day shipments to absorb promo surges. | **ID:** Beralih ke pemesanan otomatis EOQ dari riwayat kirim 90 hari lalu untuk meredam lonjakan promosi.
  - _Rationale EN_: Backward-looking EOQ formulas miss forward promotional lifts and cannot reserve capacity before an 8-week lead time.
  - _Rationale ID_: Rumus EOQ berbasis data historis gagal membaca rencana promosi ke depan dan tidak mengunci kapasitas pemasok.

- **Explanation (EN)**: Sales & Operations Planning (S&OP) brings commercial, manufacturing, finance, and procurement leaders together monthly so promotional spikes are visible early enough to reserve supplier capacity.
- **Explanation (ID)**: S&OP mempertemukan fungsi komersial, manufaktur, keuangan, dan pengadaan setiap bulan agar lonjakan promosi terdeteksi sebelum melewati batas waktu tunggu pemasok.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0030 — supplier_ops | L3 (Analyze / analytical)

- **EN Stem**: Retail point-of-sale demand for a household appliance fluctuates by only ±5% per month, yet upstream Tier-2 motor orders swing wildly by ±45%, causing alternating overtime and layoffs. Which combination of actions best dampens this Bullwhip Effect?
- **ID Stem**: Permintaan ritel di titik penjualan untuk peralatan rumah tangga hanya berfluktuasi ±5% per bulan, namun pesanan motor di pemasok Tingkat-2 berayun liar ±45% hingga memicu lembur dan penghentian kerja bergantian. Kombinasi langkah mana yang paling efektif meredam Efek Bullwhip ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Supply Chain Volatility & Bullwhip Mitigation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Encourage distributors to double-book orders during tight supply to secure higher allocations. | **ID:** Dorong distributor menggandakan pesanan saat pasokan ketat demi memperoleh alokasi lebih besar.
  - _Rationale EN_: Shortage gaming (phantom orders) is one of the primary drivers of the Bullwhip Effect.
  - _Rationale ID_: Penggandaan pesanan semu saat kelangkaan adalah salah satu pemicu utama Efek Bullwhip.
- [   ] `opt_1`: **EN:** Hide retail sell-through metrics from Tier-1 and Tier-2 suppliers to protect competitive secrecy. | **ID:** Sembunyikan data penjualan ritel dari pemasok Tingkat-1 dan Tingkat-2 demi kerahasiaan kompetitif.
  - _Rationale EN_: Information silos force upstream suppliers to forecast blindly from distorted distributor orders.
  - _Rationale ID_: Silo informasi memaksa pemasok hulu meramal secara buta dari pesanan distributor yang terdistorsi.
- [KEY] `opt_2`: **EN:** Share real-time POS demand upstream, shrink order batches, and stabilize wholesale pricing. | **ID:** Bagikan data penjualan ritel ke hulu, perkecil ukuran batch pesan, dan stabilkan harga grosir.
  - _Rationale EN_: Correct: Information transparency, frequent smaller replenishments, and Everyday Low Pricing (EDLP) directly address the root causes of the Bullwhip Effect.
  - _Rationale ID_: Benar: Transparansi data POS, pemesanan lebih kecil namun sering, dan stabilisasi harga mengatasi akar penyebab Efek Bullwhip.
- [   ] `opt_3`: **EN:** Increase minimum order quantities to quarterly mega-batches and lengthen lead times. | **ID:** Perbesar kuantitas pesanan minimum menjadi batch besar kuartalan dan perpanjang waktu tunggu.
  - _Rationale EN_: Larger batching and longer lead times amplify order-variance spikes even further.
  - _Rationale ID_: Batch lebih besar dan masa tunggu lebih panjang justru memperparah lonjakan variabilitas pesanan.

- **Explanation (EN)**: The Bullwhip Effect amplifies small consumer demand shifts as signals move upstream. Sharing real-time sell-through data, reducing batch sizes, and curbing promotional/shortage gaming stabilizes upstream schedules.
- **Explanation (ID)**: Efek Bullwhip memperbesar fluktuasi kecil permintaan konsumen ke arah hulu; berbagi data penjualan nyata dan memperkecil ukuran batch menstabilkan jadwal produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0031 — supplier_ops | L2 (Apply / quantitative)

- **EN Stem**: Out of 200 purchase order deliveries from a packaging supplier last quarter, 170 arrived on time, 180 arrived with the full quantity, and 154 arrived both on time AND in full. What is the supplier’s true OTIF% score?
- **ID Stem**: Dari 200 pengiriman pesanan pembelian oleh pemasok kemasan kuartal lalu, 170 tiba tepat waktu, 180 tiba dengan jumlah lengkap, dan 154 tiba tepat waktu SEKALIGUS lengkap. Berapa skor OTIF% pemasok yang sebenarnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Supplier KPIs & Scorecarding | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 87.5% (the simple average of 85% On-Time and 90% In-Full). | **ID:** 87,5% (rata-rata sederhana dari 85% Tepat Waktu dan 90% Lengkap).
  - _Rationale EN_: Averaging the two metrics overstates delivery reliability because partial-early or late-full orders fail customer readiness.
  - _Rationale ID_: Merata-ratakan kedua metrik melebih-lebihkan keandalan karena pesanan terlambat-lengkap tetap mengganggu lini produksi.
- [   ] `opt_1`: **EN:** 85.0% (using the On-Time delivery rate as the headline OTIF score). | **ID:** 85,0% (menggunakan tingkat ketepatan waktu sebagai skor utama OTIF).
  - _Rationale EN_: 85% ignores the 16 orders that arrived on time but short-shipped.
  - _Rationale ID_: Angka 85% mengabaikan 16 pesanan yang tiba tepat waktu namun jumlahnya kurang.
- [   ] `opt_2`: **EN:** 90.0% (using the In-Full completion rate as the headline OTIF score). | **ID:** 90,0% (menggunakan tingkat kelengkapan jumlah sebagai skor utama OTIF).
  - _Rationale EN_: 90% ignores the 26 orders that arrived complete but late.
  - _Rationale ID_: Angka 90% mengabaikan 26 pesanan yang lengkap namun terlambat tiba.
- [KEY] `opt_3`: **EN:** 77.0% (154 orders meeting both on-time and in-full criteria out of 200). | **ID:** 77,0% (154 pesanan yang memenuhi syarat tepat waktu sekaligus lengkap dari 200 pesanan).
  - _Rationale EN_: Correct: OTIF requires simultaneous compliance on both dimensions: 154 / 200 = 77.0%.
  - _Rationale ID_: Benar: OTIF mensyaratkan kepatuhan serentak pada ketepatan waktu dan kelengkapan jumlah: 154 / 200 = 77,0%.

- **Explanation (EN)**: On-Time In-Full (OTIF) is a strict compound metric: an order only passes if it arrives within the delivery window AND in the exact ordered quantity (154 / 200 = 77.0%).
- **Explanation (ID)**: OTIF adalah metrik gabungan yang ketat: pesanan hanya dihitung berhasil jika tiba tepat waktu dan dalam jumlah penuh (154 / 200 = 77,0%).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0032 — supplier_ops | L2 (Apply / situational_judgment)

- **EN Stem**: Quarterly Business Reviews (QBRs) with a strategic electronics supplier repeatedly stall into 90-minute arguments over individual late invoices. How should the supplier manager redesign the QBR structure to drive strategic value?
- **ID Stem**: Tinjauan Bisnis Kuartalan (QBR) dengan pemasok elektronik strategis berulang kali terjebak menjadi perdebatan 90 menit mengenai faktur terlambat individual. Bagaimana manajer pemasok harus merancang ulang struktur QBR untuk mendorong nilai strategis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Supplier Relationship Management & QBRs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Handle invoice issues in weekly ops calls; keep QBRs on trends, capacity, and roadmap. | **ID:** Tangani faktur di rapat mingguan; fokuskan QBR pada tren, kapasitas, dan peta jalan.
  - _Rationale EN_: Correct: Tactical firefighting belongs in operational cadence, freeing QBRs for systemic trends, risk mitigation, and joint roadmap alignment.
  - _Rationale ID_: Benar: Masalah taktis diselesaikan di rapat operasional mingguan agar QBR fokus pada tren sistemik, kapasitas, dan inovasi.
- [   ] `opt_1`: **EN:** Cancel all QBRs permanently and rely strictly on automated annual email surveys. | **ID:** Batalkan seluruh QBR secara permanen dan andalkan survei email tahunan otomatis.
  - _Rationale EN_: Eliminating executive SRM dialogue weakens alignment on strategic capacity and technology shifts.
  - _Rationale ID_: Menghapus dialog SRM melemahkan keselarasan kapasitas dan peta jalan teknologi.
- [   ] `opt_2`: **EN:** Invite accounts-payable clerks and warehouse buyers to debate each disputed PO line item live. | **ID:** Undang staf utang dagang dan pembeli gudang untuk memperdebatkan tiap baris PO bermasalah langsung.
  - _Rationale EN_: Expanding tactical attendance worsens meeting bloat and sidelines strategic decision-making.
  - _Rationale ID_: Menambah peserta taktis memperparah pemborosan waktu rapat dan menyingkirkan agenda strategis.
- [   ] `opt_3`: **EN:** Strip OTIF and PPM defect trends from the QBR scorecard so discussions stay informal and relational. | **ID:** Hapus tren OTIF dan cacat PPM dari kartu skor QBR agar diskusi tetap santai dan berfokus relasi.
  - _Rationale EN_: QBRs depend on objective scorecard trends (OTIF, PPM defects, lead times) to ground joint accountability.
  - _Rationale ID_: QBR membutuhkan tren kartu skor objektif (OTIF, cacat PPM, waktu tunggu) sebagai dasar akuntabilitas.

- **Explanation (EN)**: High-performing SRM separates tactical issue resolution (handled weekly) from executive QBRs, which review macro scorecard trends, 12-month demand forecasts, risk plans, and joint cost/innovation initiatives.
- **Explanation (ID)**: SRM yang efektif memisahkan penyelesaian masalah taktis mingguan dari QBR eksekutif yang membahas tren kinerja, perkiraan kapasitas, dan inovasi bersama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0033 — supplier_ops | L3 (Analyze / short_case)

- **EN Stem**: An automotive OEM splits wiring-harness volume 60/40 between two competing Tier-1 suppliers in different countries. When a flood hits a single specialized resin plant, both Tier-1 suppliers halt deliveries simultaneously. What blind spot caused this failure?
- **ID Stem**: Sebuah OEM otomotif membagi volume rangkaian kabel 60/40 di antara dua pemasok Tingkat-1 yang bersaing di negara berbeda. Saat banjir melanda satu pabrik resin khusus, kedua pemasok Tingkat-1 terhenti serentak. Titik buta apa yang menyebabkan kegagalan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Sub-Tier Mapping & Concentration Risk | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The OEM should have eliminated all safety stock at its assembly plants to force faster Tier-1 shipping. | **ID:** OEM seharusnya menghapus seluruh stok pengaman di pabrik perakitan agar pengiriman Tingkat-1 lebih cepat.
  - _Rationale EN_: Eliminating buffers would have caused an even faster assembly-line shutdown.
  - _Rationale ID_: Menghapus stok penyangga justru mempercepat berhentinya lini perakitan.
- [KEY] `opt_1`: **EN:** Unmapped Tier-2 concentration ("diamond" supply chain) where both Tier-1s share one sub-supplier. | **ID:** Konsentrasi Tingkat-2 tak terpetakan di mana kedua pemasok Tingkat-1 bergantung pada satu sub-pemasok.
  - _Rationale EN_: Correct: Dual sourcing at Tier-1 provides false security if both Tier-1 vendors rely on the same Tier-2 bottleneck.
  - _Rationale ID_: Benar: Dual-sourcing di Tingkat-1 memberi rasa aman semu jika keduanya bergantung pada satu titik sumbatan Tingkat-2.
- [   ] `opt_2`: **EN:** A 60/40 Tier-1 volume split is inherently illegal under international customs treaties. | **ID:** Pembagian volume 60/40 di Tingkat-1 secara hukum dilarang oleh perjanjian pabean internasional.
  - _Rationale EN_: Dual-sourcing splits are standard legal practice; the flaw was lack of sub-tier visibility.
  - _Rationale ID_: Pembagian volume dual-sourcing sah dan lazim; kelemahannya adalah ketiadaan visibilitas sub-pemasok.
- [   ] `opt_3`: **EN:** Tier-1 suppliers are never permitted to purchase raw resins from third-party chemical plants. | **ID:** Pemasok Tingkat-1 tidak pernah diizinkan membeli resin mentah dari pabrik kimia pihak ketiga.
  - _Rationale EN_: Tier-1 manufacturers naturally source sub-components and resins from Tier-2 producers.
  - _Rationale ID_: Pemasok Tingkat-1 secara wajar memasok bahan baku dari produsen Tingkat-2.

- **Explanation (EN)**: A "diamond" supply chain occurs when seemingly independent Tier-1 suppliers converge on a single Tier-2 or Tier-3 sub-supplier. Sub-tier mapping and directed-buy or dual-qualified Tier-2 specs eliminate this hidden vulnerability.
- **Explanation (ID)**: Struktur rantai pasok "berlian" terjadi ketika dua pemasok Tingkat-1 bergantung pada satu sub-pemasok Tingkat-2 yang sama; pemetaan sub-pemasok mencegah kerentanan tersembunyi ini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0034 — supplier_ops | L3 (Analyze / analytical)

- **EN Stem**: A sole-source precision-machining vendor suddenly asks for 50% upfront cash deposits on new POs, experiences abrupt CFO turnover, and faces credit holds from its steel distributor. What do these operational signals indicate?
- **ID Stem**: Vendor pemesinan presisi sumber tunggal tiba-tiba meminta uang muka tunai 50% untuk pesanan baru, mengalami pergantian CFO mendadak, dan terkena penahanan kredit dari distributor bajanya. Apa arti sinyal operasional ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Financial Viability & Early Warning Indicators | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Normal working-capital restructuring common after profitable ERP rollouts or plant upgrades. | **ID:** Restrukturisasi modal kerja wajar yang umum terjadi setelah peningkatan pabrik atau migrasi ERP.
  - _Rationale EN_: Abrupt CFO turnover and steel-distributor credit holds signal cash distress, not healthy capital investment.
  - _Rationale ID_: Pergantian CFO mendadak dan penahanan kredit baja menandakan krisis kas, bukan investasi modal sehat.
- [   ] `opt_1`: **EN:** Procurement should prepay 100% of annual volume unsecured to boost the vendor’s credit score. | **ID:** Pengadaan harus membayar di muka 100% volume tahunan tanpa jaminan untuk menaikkan skor kredit vendor.
  - _Rationale EN_: Unsecured prepayments expose buyer funds to total loss if the vendor files for bankruptcy.
  - _Rationale ID_: Pembayaran di muka tanpa jaminan membuat dana pembeli berisiko hilang total saat vendor pailit.
- [KEY] `opt_2`: **EN:** Acute liquidity distress demanding backup sourcing and buyer tooling protection. | **ID:** Tekanan likuiditas akut yang menuntut sumber cadangan dan pengamanan cetakan pembeli.
  - _Rationale EN_: Correct: Upfront cash demands, leadership exits, and supplier-to-supplier credit holds are classic pre-insolvency warning signs.
  - _Rationale ID_: Benar: Permintaan uang muka mendadak, keluarnya CFO, dan penahanan kredit pemasok adalah tanda awal risiko kepailitan.
- [   ] `opt_3`: **EN:** Routine seasonal cash-flow tightening requiring zero sourcing contingency. | **ID:** Pengetatan kas musiman rutin yang tidak membutuhkan rencana kontinjensi.
  - _Rationale EN_: Ignoring pre-insolvency signals risks sudden plant lockout and lost buyer tooling.
  - _Rationale ID_: Mengabaikan tanda awal kepailitan berisiko penghentian pabrik mendadak dan penyitaan aset.

- **Explanation (EN)**: Financial distress often surfaces in operational behavior before formal credit downgrades. Procurement should verify tooling title, build buffer stock, avoid unsecured prepayments, and accelerate backup qualification.
- **Explanation (ID)**: Kesulitan keuangan pemasok sering tampak melalui perubahan perilaku operasional; pengadaan harus mengamankan aset cetakan, menghindari pembayaran di muka tanpa jaminan, dan menyiapkan pemasok cadangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0035 — supplier_ops | L2 (Apply / situational_judgment)

- **EN Stem**: After three consecutive batches of cracked weldments reached your assembly line, the supplier’s Corrective Action Report (CAPA) lists "operator carelessness" as the root cause and "retrain worker" as the fix. Why should supplier quality reject this CAPA?
- **ID Stem**: Setelah tiga batch berturut-turut komponen las retak lolos ke lini perakitan Anda, laporan CAPA pemasok mencantumkan "kelalaian operator" sebagai akar masalah dan "melatih ulang pekerja" sebagai perbaikan. Mengapa tim kualitas harus menolak CAPA ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Supplier Quality & Corrective Action (CAPA) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Accept the training log and rely on receiving-dock AQL sampling instead of supplier containment. | **ID:** Terima catatan pelatihan dan andalkan sampling AQL di dermaga terima tanpa penahanan di pemasok.
  - _Rationale EN_: Receiving AQL sampling catches defects after production; recurring escapes require supplier-side containment and process fixes.
  - _Rationale ID_: Sampling AQL hanya mendeteksi cacat setelah barang tiba; cacat berulang menuntut perbaikan proses di sumber.
- [   ] `opt_1`: **EN:** Closing an 8D report via HR retraining memos satisfies IATF audit rules without tooling checks. | **ID:** Menutup laporan 8D lewat memo pelatihan ulang sudah memenuhi aturan IATF tanpa cek alat las.
  - _Rationale EN_: Training alone is insufficient under 8D/IATF discipline when weld fixture wear or parameter drift drives defects.
  - _Rationale ID_: Pelatihan saja tidak memadai dalam 8D/IATF apabila keausan jig las atau drift parameter memicu retak.
- [   ] `opt_2`: **EN:** Log the weld defects for review at annual supplier scorecard renewal. | **ID:** Catat cacat las untuk dibahas saat peninjauan kontrak tahunan pemasok.
  - _Rationale EN_: Immediate containment and systemic corrective action are mandatory for recurring quality escapes.
  - _Rationale ID_: Penahanan segera dan perbaikan sistemik wajib dilakukan saat cacat berulang.
- [KEY] `opt_3`: **EN:** Human-error blame skips systemic root cause and omits poka-yoke mistake-proofing. | **ID:** Alasan kelalaian manusia melewati akar masalah sistemik dan tanpa kontrol poka-yoke.
  - _Rationale EN_: Correct: Effective 8D/CAPA isolates process/fixture causes and installs mistake-proofing plus verified containment.
  - _Rationale ID_: Benar: CAPA yang efektif mencari penyebab sistemik pada proses/alat dan memasang pencegah kesalahan (poka-yoke).

- **Explanation (EN)**: Accepting "operator error / retrain" guarantees repeat defects. Rigorous 8D/CAPA requires immediate containment of suspect lots, systemic root-cause analysis (e.g., fixture wear, amperage drift), and irreversible mistake-proofing.
- **Explanation (ID)**: Menerima alasan "kesalahan operator" memicu pengulangan cacat; CAPA yang kuat menuntut penahanan lot bermasalah, analisis akar masalah proses, dan kontrol pencegahan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0036 — supplier_ops | L1 (Understand / conceptual)

- **EN Stem**: A hospital network shifts surgical gloves to a Vendor-Managed Inventory (VMI) model, expecting the distributor to replenish stock automatically. Which foundational element must the contract define for VMI to succeed?
- **ID Stem**: Jaringan rumah sakit memindahkan pasokan sarung tangan bedah ke model Vendor-Managed Inventory (VMI) agar distributor mengisi ulang stok secara otomatis. Elemen dasar mana yang wajib ditetapkan kontrak agar VMI berhasil?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Vendor-Managed Inventory & Consignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Daily consumption data feeds, agreed min/max stock bands, and clear title-transfer triggers. | **ID:** Aliran data pemakaian harian, batas stok min/maks, dan titik perpindahan hak milik yang jelas.
  - _Rationale EN_: Correct: VMI relies on transparent usage data, contractual min/max thresholds, and unambiguous rules on when ownership and billing occur.
  - _Rationale ID_: Benar: VMI bergantung pada data pemakaian transparan, batas min/maks yang disepakati, dan aturan jelas kapan hak milik berpindah.
- [   ] `opt_1`: **EN:** Blocking the distributor from viewing hospital usage rates to preserve internal privacy. | **ID:** Melarang distributor melihat tingkat pemakaian rumah sakit demi menjaga kerahasiaan internal.
  - _Rationale EN_: Without real-time consumption visibility, the vendor cannot calculate replenishment quantities.
  - _Rationale ID_: Tanpa visibilitas pemakaian nyata, vendor tidak dapat menghitung jumlah pengisian ulang.
- [   ] `opt_2`: **EN:** Removing all maximum inventory limits so the vendor can ship unlimited pallets. | **ID:** Menghapus seluruh batas stok maksimum agar vendor dapat mengirim palet tanpa batas.
  - _Rationale EN_: Uncapped shipments allow the vendor to dump excess inventory into buyer storage space.
  - _Rationale ID_: Tanpa batas maksimum, vendor dapat menumpuk kelebihan stok di gudang pembeli.
- [   ] `opt_3`: **EN:** Eliminating all service-level targets because the buyer no longer issues manual POs. | **ID:** Menghapus seluruh target tingkat layanan karena pembeli tidak lagi menerbitkan PO manual.
  - _Rationale EN_: Delegating PO generation requires stronger fill-rate SLAs, not fewer.
  - _Rationale ID_: Pendelegasian pengisian stok justru menuntut SLA tingkat pemenuhan yang lebih tegas.

- **Explanation (EN)**: VMI succeeds when the buyer shares timely usage/inventory data and the contract defines min/max stock bands, replenishment SLAs, and when title/risk transfers (especially if paired with consignment).
- **Explanation (ID)**: VMI berhasil jika pembeli berbagi data pemakaian secara rutin dan kontrak menetapkan batas stok min/maks serta titik perpindahan kepemilikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0037 — supplier_ops | L2 (Apply / quantitative)

- **EN Stem**: Daily demand for a diagnostic reagent averages 100 kits with a daily standard deviation (σ_D) of 20 kits. Supplier lead time is fixed at 9 days. Management sets a 95% cycle service level (Z = 1.65). How much safety stock is required?
- **ID Stem**: Permintaan harian reagen diagnostik rata-rata 100 kit dengan simpangan baku harian (σ_D) 20 kit. Waktu tunggu pemasok tetap 9 hari. Manajemen menetapkan tingkat layanan siklus 95% (Z = 1,65). Berapa stok pengaman yang dibutuhkan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Statistical Safety Stock & Service Levels | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 180 kits (20 × 9 days without the Z-score factor). | **ID:** 180 kit (20 × 9 hari tanpa faktor skor-Z).
  - _Rationale EN_: 20 × 9 ignores both the square-root scaling of independent daily variances and the Z-score.
  - _Rationale ID_: Perhitungan 20 × 9 mengabaikan penskalaan akar waktu tunggu dan faktor skor-Z.
- [KEY] `opt_1`: **EN:** 99 kits (1.65 × 20 × sqrt(9)). | **ID:** 99 kit (1,65 × 20 × akar(9)).
  - _Rationale EN_: Correct: Safety Stock = Z × σ_D × sqrt(L) = 1.65 × 20 × 3 = 99 kits.
  - _Rationale ID_: Benar: Stok Pengaman = Z × σ_D × akar(L) = 1,65 × 20 × 3 = 99 kit.
- [   ] `opt_2`: **EN:** 297 kits (1.65 × 20 × 9 days). | **ID:** 297 kit (1,65 × 20 × 9 hari).
  - _Rationale EN_: Multiplying directly by 9 instead of sqrt(9) overstates lead-time demand variance by 3×.
  - _Rationale ID_: Mengalikan langsung dengan 9 alih-alih akar(9) membesarkan stok pengaman hingga 3 kali lipat.
- [   ] `opt_3`: **EN:** 33 kits (1.65 × 20 without lead-time scaling). | **ID:** 33 kit (1,65 × 20 tanpa faktor waktu tunggu).
  - _Rationale EN_: 33 kits covers only one day of demand variability instead of the 9-day replenishment window.
  - _Rationale ID_: Angka 33 kit hanya menutup variasi permintaan satu hari, bukan jendela 9 hari.

- **Explanation (EN)**: Because independent daily demand variances add across lead time, the standard deviation over L days scales by sqrt(L): 1.65 × 20 × sqrt(9) = 99 kits.
- **Explanation (ID)**: Karena varians permintaan harian terakumulasi sepanjang waktu tunggu, simpangan baku dikalikan akar(L): 1,65 × 20 × akar(9) = 99 kit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0038 — supplier_ops | L1 (Understand / conceptual)

- **EN Stem**: A national grocery chain receives pre-labeled pallets of fast-moving beverages from bottlers and ships them out to regional stores within 12 hours. Why does cross-docking outperform traditional put-away storage here?
- **ID Stem**: Jaringan ritel bahan pangan nasional menerima palet minuman cepat laku yang sudah berlabel toko dari pabrik pembotolan dan mengirimkannya dalam 12 jam. Mengapa cross-docking lebih unggul dibanding penyimpanan rak tradisional di sini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Distribution & Cross-Docking Operations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It removes all need for dock scheduling or Electronic Data Interchange (EDI) advance notices. | **ID:** Ia menghapus seluruh kebutuhan penjadwalan dermaga atau pemberitahuan pengiriman elektronik (EDI).
  - _Rationale EN_: Cross-docking actually depends heavily on tight dock scheduling and EDI Advance Ship Notices.
  - _Rationale ID_: Cross-docking justru sangat bergantung pada jadwal dermaga ketat dan pemberitahuan EDI.
- [   ] `opt_1`: **EN:** It forces suppliers to ship half-empty trucks without consolidating pallet loads. | **ID:** Ia memaksa pemasok mengirim truk setengah kosong tanpa konsolidasi muatan palet.
  - _Rationale EN_: Cross-docking improves truckload consolidation rather than forcing underutilized transport.
  - _Rationale ID_: Cross-docking justru mendukung konsolidasi muatan penuh menuju jaringan toko.
- [KEY] `opt_2`: **EN:** It eliminates put-away and picking touches, cutting handling cost and warehouse dwell time. | **ID:** Ia menghapus proses simpan-rak dan ambil-ulang, menekan biaya bongkar muat serta waktu inap.
  - _Rationale EN_: Correct: Cross-docking moves pre-allocated inbound freight straight to outbound docks, slashing labor, space, and cycle time.
  - _Rationale ID_: Benar: Cross-docking memindahkan barang langsung dari dermaga masuk ke dermaga keluar, menghemat tenaga kerja dan ruang.
- [   ] `opt_3`: **EN:** It allows the warehouse to hold slow-moving seasonal items for nine months without tracking. | **ID:** Ia memungkinkan gudang menyimpan barang musiman lambat laku selama sembilan bulan tanpa pelacakan.
  - _Rationale EN_: Slow-moving, unpredictable items require traditional storage rather than rapid cross-docking.
  - _Rationale ID_: Barang lambat laku membutuhkan penyimpanan rak tradisional, bukan cross-docking cepat.

- **Explanation (EN)**: Cross-docking works best for high-velocity, predictable, pre-allocated goods supported by reliable EDI ASNs, eliminating costly storage and double-handling.
- **Explanation (ID)**: Cross-docking optimal untuk barang berkecepatan tinggi yang sudah teralokasi, didukung jadwal dermaga ketat dan EDI guna menghapus biaya simpan ganda.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0039 — supplier_ops | L4 (Evaluate / situational_judgment)

- **EN Stem**: A strategic sterile-vial supplier submits a 40-page Business Continuity Plan (BCP) stating it can shift production to a sister facility within 10 weeks after a plant fire. However, your company holds only 3 weeks of vial inventory. What is the critical gap?
- **ID Stem**: Pemasok vial steril strategis menyerahkan Rencana Keberlanjutan Bisnis (BCP) setebal 40 halaman yang menyatakan dapat memindahkan produksi ke pabrik kembar dalam 10 minggu setelah kebakaran. Namun perusahaan Anda hanya menyimpan stok vial 3 minggu. Apa celah kritisnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Business Continuity & RTO Alignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A 40-page BCP is too short and must exceed 200 pages before any audit approval. | **ID:** Dokumen BCP 40 halaman terlalu singkat dan wajib melebihi 200 halaman sebelum disetujui audit.
  - _Rationale EN_: Document length does not measure resilience; tested RTO alignment does.
  - _Rationale ID_: Panjang halaman dokumen tidak menentukan ketangguhan; keselarasan RTO yang teruji jauh lebih penting.
- [   ] `opt_1`: **EN:** Sister facilities are prohibited from holding regulatory sterile-vial certifications. | **ID:** Pabrik kembar dilarang memiliki sertifikasi regulasi untuk produksi vial steril.
  - _Rationale EN_: Pre-qualifying a sister site is a standard BCP mitigation, provided regulatory validation is completed beforehand.
  - _Rationale ID_: Pra-kualifikasi pabrik kembar adalah mitigasi standar asalkan validasi regulasi sudah dilakukan sebelumnya.
- [   ] `opt_2`: **EN:** You should reduce vial inventory from 3 weeks to 3 days to encourage faster recovery. | **ID:** Anda harus memangkas stok vial dari 3 minggu menjadi 3 hari agar pemulihan lebih cepat.
  - _Rationale EN_: Cutting internal buffers widens the outage gap rather than closing it.
  - _Rationale ID_: Memangkas stok penyangga justru memperlebar celah penghentian pasokan.
- [KEY] `opt_3`: **EN:** The supplier’s 10-week RTO exceeds your 3-week buffer, leaving a 7-week stockout gap. | **ID:** RTO pemasok 10 minggu melampaui penyangga stok 3 minggu Anda, menyisakan celah kekosongan 7 minggu.
  - _Rationale EN_: Correct: Continuity requires aligning supplier RTO with buyer inventory buffers (plus testing actual failover readiness).
  - _Rationale ID_: Benar: Keberlanjutan menuntut keselarasan antara RTO pemasok dan stok penyangga pembeli serta pengujian nyata.

- **Explanation (EN)**: Effective BCP governance compares the supplier’s tested Recovery Time Objective (RTO) against the buyer’s Maximum Tolerable Period of Disruption (MTPD) and buffer inventory—closing gaps via pre-qualified backup lines or higher safety stock.
- **Explanation (ID)**: Tata kelola BCP membandingkan RTO teruji milik pemasok terhadap penyangga stok pembeli; kesenjangan ditutup lewat pra-kualifikasi lini cadangan atau penambahan stok.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0040 — supplier_ops | L2 (Apply / situational_judgment)

- **EN Stem**: A new die-casting vendor delivers five hand-polished prototype housings that pass dimensional inspection. Operations urges skipping the Production Part Approval Process (PPAP) run to save two weeks. Why is this shortcut dangerous?
- **ID Stem**: Vendor die-casting baru mengirim lima purwarupa rumah mesin hasil poles manual yang lolos inspeksi dimensi. Operasi mendesak agar uji Production Part Approval Process (PPAP) dilewati demi menghemat dua minggu. Mengapa jalan pintas ini berbahaya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Supplier Qualification & Quality Gates | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Prototypes cannot verify tooling repeatability or statistical Cpk at full run rates. | **ID:** Purwarupa tidak membuktikan konsistensi cetakan atau Cpk pada laju produksi massal.
  - _Rationale EN_: Correct: PPAP verifies that production tooling, operators, and quality controls can sustain specifications at commercial run rates.
  - _Rationale ID_: Benar: PPAP memverifikasi bahwa cetakan dan proses produksi massal mampu menjaga spesifikasi secara konsisten.
- [   ] `opt_1`: **EN:** PPAP validates EDI barcoding and invoice unit pricing rather than casting die tolerances. | **ID:** PPAP memvalidasi kode batang EDI dan harga faktur unit, bukan toleransi cetakan die-casting.
  - _Rationale EN_: PPAP is a technical manufacturing quality validation gate covering tooling, measurement systems, and Cpk—not invoicing or EDI.
  - _Rationale ID_: PPAP adalah gerbang validasi teknis mutu manufaktur untuk cetakan dan kapabilitas proses, bukan urusan EDI atau faktur.
- [   ] `opt_2`: **EN:** Hand-finished prototypes carry wider tolerances than volume-run die castings. | **ID:** Purwarupa manual bertoleransi lebih longgar dibanding cetakan massal pabrik.
  - _Rationale EN_: The opposite occurs: hand-finishing masks tooling and process variation that emerge during full-rate production.
  - _Rationale ID_: Sebaliknya, pengerjaan manual menyembunyikan variasi cetakan yang baru muncul saat produksi penuh.
- [   ] `opt_3`: **EN:** Passing five First-Article Inspection samples waives statistical capability runs under ISO terms. | **ID:** Lolos lima sampel Inspeksi Artikel Pertama menggugurkan uji kapabilitas statistik sesuai ISO.
  - _Rationale EN_: First-Article Inspection checks dimensions on initial units; it does not prove sustained repeatability or Cpk across mass production.
  - _Rationale ID_: Inspeksi Artikel Pertama memeriksa dimensi awal, bukan konsistensi jangka panjang atau Cpk pada produksi massal.

- **Explanation (EN)**: PPAP bridges design approval and mass production by validating process flow, control plans, measurement systems, and capability indices (Cpk) on actual production tooling.
- **Explanation (ID)**: PPAP memastikan proses produksi massal, rencana kendali mutu, dan kapabilitas statistik pemasok siap sebelum pesanan penuh berjalan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0041 — compliance | L1 (Understand / conceptual)

- **EN Stem**: A manufacturing group wants to align its procurement function with ISO 20400 Sustainable Procurement rather than treating ESG as a superficial RFP checkbox. Which practice best reflects ISO 20400’s approach?
- **ID Stem**: Sebuah grup manufaktur ingin menyelaraskan fungsi pengadaannya dengan ISO 20400 Pengadaan Berkelanjutan alih-alih sekadar mencentang daftar ESG di RFP. Praktik mana yang paling mencerminkan pendekatan ISO 20400?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Integrating Sustainability into Procurement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Outsource all ESG compliance decisions to marketing PR agencies without procurement involvement. | **ID:** Serahkan seluruh keputusan kepatuhan ESG ke agensi PR pemasaran tanpa melibatkan pengadaan.
  - _Rationale EN_: Sustainability must be owned inside procurement processes and supplier contracts, not treated as PR.
  - _Rationale ID_: Keberlanjutan harus tertanam dalam proses pengadaan dan kontrak pemasok, bukan sekadar pencitraan.
- [KEY] `opt_1`: **EN:** Embed lifecycle impacts, risk-based due diligence, and weighted ESG criteria into sourcing. | **ID:** Tanamkan dampak siklus hidup, uji tuntas berbasis risiko, dan bobot kriteria ESG dalam pengadaan.
  - _Rationale EN_: Correct: ISO 20400 integrates sustainability systematically into specifications, evaluation weightings, and ongoing supplier development.
  - _Rationale ID_: Benar: ISO 20400 mengintegrasikan keberlanjutan ke spesifikasi, pembobotan evaluasi, dan pembinaan pemasok berbasis risiko.
- [   ] `opt_2`: **EN:** Award all contracts exclusively to the lowest-priced bidder regardless of labor or waste practices. | **ID:** Menangkan seluruh kontrak hanya pada penawar termurah tanpa memandang praktik tenaga kerja atau limbah.
  - _Rationale EN_: Lowest-price-only awards ignore whole-life environmental and social externalities.
  - _Rationale ID_: Keputusan berbasis harga termurah mengabaikan dampak lingkungan dan sosial sepanjang siklus hidup.
- [   ] `opt_3`: **EN:** Require 50-page sustainability essays from stationery vendors while ignoring high-impact chemical spend. | **ID:** Wajibkan esai keberlanjutan 50 halaman dari vendor alat tulis sembari mengabaikan belanja kimia berdampak tinggi.
  - _Rationale EN_: ISO 20400 prioritizes effort using materiality and risk rather than burdensome paperwork on low-impact categories.
  - _Rationale ID_: ISO 20400 memprioritaskan kategori berisiko dan berdampak tinggi, bukan membebani belanja rutin.

- **Explanation (EN)**: ISO 20400 guides organizations to integrate sustainability into procurement policy, prioritize high-impact categories via risk assessment, and evaluate bids using whole-life environmental, social, and economic value.
- **Explanation (ID)**: ISO 20400 mendorong integrasi keberlanjutan berbasis risiko dan penilaian siklus hidup ke dalam spesifikasi, evaluasi tender, serta pengelolaan kontrak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0042 — compliance | L3 (Analyze / analytical)

- **EN Stem**: An electronics brand pays a 5% premium to move aluminum smelting to a hydro-powered supplier, yet its Scope 3 emissions report actually rises because finance uses spend-based emission factors. Why did this distortion occur, and how should it be fixed?
- **ID Stem**: Sebuah merek elektronik membayar premi 5% untuk memindahkan peleburan aluminium ke pemasok bertenaga hidro, namun laporan emisi Scope 3 justru naik karena keuangan memakai faktor emisi berbasis nilai belanja. Mengapa distorsi ini terjadi dan bagaimana memperbaikinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Scope 3 Upstream Emissions & Primary Data | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Scope 3 reporting excludes purchased raw materials such as aluminum. | **ID:** Pelaporan Scope 3 mengecualikan bahan baku yang dibeli seperti aluminium.
  - _Rationale EN_: Purchased goods and services (Category 1) is typically the largest component of corporate Scope 3 emissions.
  - _Rationale ID_: Barang dan jasa yang dibeli justru merupakan komponen terbesar emisi Scope 3 perusahaan.
- [   ] `opt_1`: **EN:** The brand should revert to coal-powered smelters to lower its spend-based Scope 3 figure. | **ID:** Merek harus kembali ke peleburan batu bara demi menurunkan angka Scope 3 berbasis belanja.
  - _Rationale EN_: Optimizing for a flawed accounting proxy at the expense of real-world emissions defeats decarbonization goals.
  - _Rationale ID_: Mengoptimalkan proksi akuntansi yang keliru justru merusak tujuan dekarbonisasi nyata.
- [KEY] `opt_2`: **EN:** Spend factors penalize green price premiums; adopt supplier primary activity data. | **ID:** Faktor belanja menghukum premi harga hijau; gunakan data aktivitas primer pemasok.
  - _Rationale EN_: Correct: Spend-based proxies multiply dollars spent by industry averages; primary product carbon footprints (PCF) capture real emissions drops.
  - _Rationale ID_: Benar: Metode berbasis belanja mengalikan nilai uang dengan rata-rata industri; data primer jejak karbon produk menangkap penurunan nyata.
- [   ] `opt_3`: **EN:** Green electricity premiums raise embodied grid losses under GHG Protocol market rules. | **ID:** Premi listrik hijau menaikkan rugi transmisi jaringan dalam aturan pasar GHG Protocol.
  - _Rationale EN_: Hydro-powered smelting cuts carbon intensity dramatically; the spike is a spend-based accounting distortion.
  - _Rationale ID_: Peleburan tenaga air menurunkan intensitas karbon drastis; kenaikan angka hanya akibat distorsi metode belanja.

- **Explanation (EN)**: Spend-based Scope 3 estimates are useful for initial hotspot screening, but they punish green price premiums. Moving high-impact categories to primary, verified supplier activity data reflects real decarbonization.
- **Explanation (ID)**: Estimasi Scope 3 berbasis belanja hanya cocok untuk pemetaan awal; kategori berdampak tinggi harus beralih ke data primer pemasok agar pengurangan emisi nyata tercatat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0043 — compliance | L4 (Evaluate / situational_judgment)

- **EN Stem**: An independent social audit at a Tier-1 apparel supplier uncovers excessive overtime hours and incomplete wage records, though management cooperates openly. Under ethical sourcing best practice, what is the preferred initial response?
- **ID Stem**: Audit sosial independen di pemasok garmen Tingkat-1 menemukan jam lembur berlebih dan catatan upah tidak lengkap, meski manajemen bersikap kooperatif. Menurut praktik terbaik pengadaan etis, apa respons awal yang dianjurkan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Human Rights Due Diligence & Remediation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Terminate the contract within 24 hours without notice or transition support for workers. | **ID:** Putus kontrak dalam 24 jam tanpa pemberitahuan atau dukungan transisi bagi para pekerja.
  - _Rationale EN_: Abrupt cut-and-run disengagement often harms vulnerable workers more than structured remediation.
  - _Rationale ID_: Pemutusan mendadak sering kali merugikan pekerja rentan tanpa memperbaiki praktik di lapangan.
- [   ] `opt_1`: **EN:** Suppress the audit report internally so customers never learn of the overtime findings. | **ID:** Sembunyikan laporan audit secara internal agar pelanggan tidak mengetahui temuan lembur tersebut.
  - _Rationale EN_: Hiding audit findings violates transparency and exposes the firm to severe reputational and regulatory risk.
  - _Rationale ID_: Menyembunyikan temuan audit melanggar transparansi dan memperbesar risiko hukum serta reputasi.
- [   ] `opt_2`: **EN:** Demand a 10% price discount from the supplier as compensation for the audit fee. | **ID:** Tuntut diskon harga 10% dari pemasok sebagai kompensasi atas biaya pelaksanaan audit.
  - _Rationale EN_: Squeezing supplier prices further often worsens wage and overtime pressures on workers.
  - _Rationale ID_: Menekan harga pemasok lebih jauh justru memperburuk tekanan upah dan jam lembur pekerja.
- [KEY] `opt_3`: **EN:** Require a time-bound Corrective Action Plan with worker safeguards and follow-up audits. | **ID:** Wajibkan Rencana Perbaikan berbatas waktu dengan perlindungan pekerja serta audit lanjutan.
  - _Rationale EN_: Correct: Collaborative remediation improves working conditions without abruptly destroying worker livelihoods, reserving termination for non-cooperation.
  - _Rationale ID_: Benar: Remediasi kolaboratif memperbaiki kondisi kerja tanpa memutus penghidupan pekerja secara mendadak.

- **Explanation (EN)**: Ethical sourcing frameworks emphasize "remediate before exit": buyers should use commercial leverage to drive time-bound corrective actions, verify improvements, and disengage only if the supplier refuses to reform.
- **Explanation (ID)**: Kerangka pengadaan etis mengutamakan perbaikan terukur sebelum pemutusan kontrak, sehingga kondisi pekerja membaik dan pemutusan hanya dilakukan jika pemasok menolak berbenah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0044 — compliance | L2 (Apply / situational_judgment)

- **EN Stem**: During the final week of a $10 million fleet-leasing RFP evaluation, a bidding supplier invites the lead procurement manager to an all-expenses-paid golf resort weekend. What is the mandatory ethical action?
- **ID Stem**: Pada minggu terakhir evaluasi RFP sewa armada senilai $10 juta, salah satu peserta tender mengundang manajer pengadaan utama ke akhir pekan resor golf dengan seluruh biaya ditanggung. Tindakan etis apa yang wajib dilakukan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Anti-Bribery & Tender Integrity Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Decline the invitation immediately, log it in the gift register, and notify compliance. | **ID:** Tolak undangan segera, catat dalam daftar gratifikasi, dan laporkan ke bagian kepatuhan.
  - _Rationale EN_: Correct: Accepting hospitality from an active bidder compromises impartiality and violates anti-bribery governance.
  - _Rationale ID_: Benar: Menerima fasilitas dari peserta tender aktif merusak imparsialitas dan melanggar tata kelola anti-suap.
- [   ] `opt_1`: **EN:** Attend the trip quietly while promising yourself to score the RFP bids objectively. | **ID:** Hadiri perjalanan secara diam-diam sambil berjanji pada diri sendiri untuk menilai RFP secara objektif.
  - _Rationale EN_: Even the appearance of bias invalidates tender integrity and breaches ABAC rules.
  - _Rationale ID_: Sekadar kesan keberpihakan saja sudah merusak integritas tender dan melanggar aturan anti-suap.
- [   ] `opt_2`: **EN:** Accept the trip only if all other bidding vendors offer matching resort invitations. | **ID:** Terima perjalanan hanya jika seluruh peserta tender lain juga menawarkan undangan resor serupa.
  - _Rationale EN_: Soliciting or accepting lavish hospitality from multiple bidders compounds bribery risk.
  - _Rationale ID_: Menerima fasilitas mewah dari beberapa peserta tender justru memperparah pelanggaran etik.
- [   ] `opt_3`: **EN:** Transfer the golf invitation to your spouse so your own name stays off the guest list. | **ID:** Alihkan undangan golf tersebut kepada pasangan Anda agar nama Anda tidak tercatat di daftar tamu.
  - _Rationale EN_: Routing benefits through family members is a classic anti-bribery evasion red flag.
  - _Rationale ID_: Mengalihkan gratifikasi melalui anggota keluarga tetap tergolong pelanggaran anti-suap.

- **Explanation (EN)**: Strict Anti-Bribery and Anti-Corruption (ABAC) policies prohibit accepting gifts, travel, or hospitality—especially during active competitive tenders—and require transparent logging and compliance escalation.
- **Explanation (ID)**: Kebijakan anti-suap melarang penerimaan hadiah atau jamuan, terutama saat tender berlangsung, serta mewajibkan penolakan dan pencatatan transparan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0045 — compliance | L2 (Apply / situational_judgment)

- **EN Stem**: An engineering specialist on a five-person tender evaluation panel notices that her brother is a regional sales director at one of the shortlisted robotics vendors. What must she do to protect governance integrity?
- **ID Stem**: Seorang spesialis teknik dalam panel evaluasi tender beranggotakan lima orang menyadari bahwa kakak laki-lakinya adalah direktur penjualan regional di salah satu vendor robotika yang lolos seleksi awal. Apa yang harus ia lakukan demi menjaga integritas tata kelola?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Conflict of Interest & Segregation of Duties | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remain silent unless the vendor wins the final award. | **ID:** Tetap diam kecuali vendor tersebut memenangkan kontrak akhir.
  - _Rationale EN_: Withholding a known conflict until after award taints the entire procurement process.
  - _Rationale ID_: Menyembunyikan konflik hingga setelah penetapan pemenang mencemari seluruh proses tender.
- [KEY] `opt_1`: **EN:** Disclose the relationship in writing immediately and recuse herself from the tender panel. | **ID:** Ungkapkan hubungan tersebut secara tertulis segera dan mengundurkan diri dari panel tender.
  - _Rationale EN_: Correct: Prompt written disclosure and recusal eliminate both actual bias and perceived impropriety.
  - _Rationale ID_: Benar: Pengungkapan tertulis dan pengunduran diri dari panel mencegah bias nyata maupun dugaan konflik kepentingan.
- [   ] `opt_2`: **EN:** Stay on the panel and simply give her brother’s firm slightly lower scores to look neutral. | **ID:** Tetap di panel dan beri nilai sedikit lebih rendah pada perusahaan kakaknya agar tampak netral.
  - _Rationale EN_: Artificial scoring adjustments still compromise fairness and fail COI governance.
  - _Rationale ID_: Penyesuaian nilai secara artifisial tetap merusak keadilan dan melanggar aturan konflik kepentingan.
- [   ] `opt_3`: **EN:** Share competitor pricing with her brother so the family firm can match the lowest bid. | **ID:** Bagikan harga pesaing kepada kakaknya agar perusahaan keluarga dapat menyamai penawaran terendah.
  - _Rationale EN_: Leaking confidential bid data is a severe breach of procurement ethics and law.
  - _Rationale ID_: Membocorkan data penawaran rahasia merupakan pelanggaran berat etika dan hukum pengadaan.

- **Explanation (EN)**: Perceived conflicts of interest damage procurement credibility just as severely as actual bias. Immediate written disclosure and recusal from scoring and award discussions are mandatory.
- **Explanation (ID)**: Konflik kepentingan—baik nyata maupun persepsi—wajib diungkapkan secara tertulis sejak dini diikuti pengunduran diri dari proses penilaian dan keputusan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0046 — compliance | L3 (Analyze / analytical)

- **EN Stem**: Across four consecutive annual tenders for regional trucking, three competing carriers appear to take turns winning exact geographic zones, and two losing bids share identical spreadsheet formatting errors and document-author metadata. What does this pattern indicate?
- **ID Stem**: Dalam empat tender tahunan berturut-turut untuk angkutan truk regional, tiga perusahaan pengangkut yang bersaing tampak bergantian memenangkan zona geografis tertentu, dan dua penawaran kalah memiliki kesalahan format spreadsheet serta metadata penulis yang identik. Apa indikasi pola ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Fair Competition & Anti-Collusion Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Procurement should confront the three carriers informally over lunch to ask for a 5% discount. | **ID:** Pengadaan harus menegur ketiga pengangkut secara informal saat makan siang untuk meminta diskon 5%.
  - _Rationale EN_: Tipping off suspected cartel members destroys evidence and compromises legal investigations.
  - _Rationale ID_: Memberi tahu terduga kartel secara informal dapat menghilangkan bukti dan menghambat investigasi hukum.
- [   ] `opt_1`: **EN:** Award the contract to all three carriers equally to reward their administrative coordination. | **ID:** Berikan kontrak secara merata kepada ketiga pengangkut untuk menghargai koordinasi administratif mereka.
  - _Rationale EN_: Rewarding suspected collusion locks in inflated cartel pricing.
  - _Rationale ID_: Memberi kontrak pada terduga persekongkolan justru melanggengkan harga kartel yang tinggi.
- [KEY] `opt_2`: **EN:** Potential bid rigging and market allocation requiring preservation of evidence and legal escalation. | **ID:** Potensi persekongkolan tender dan pembagian pasar yang menuntut pengamanan bukti serta eskalasi hukum.
  - _Rationale EN_: Correct: Rotating wins and shared document metadata are classic antitrust red flags for collusion/cover bidding.
  - _Rationale ID_: Benar: Rotasi pemenang dan metadata dokumen identik adalah indikator klasik persekongkolan tender yang wajib dieskalasi ke hukum.
- [   ] `opt_3`: **EN:** Healthy market competition driven by standardized industry freight tariffs. | **ID:** Persaingan pasar sehat yang didorong oleh tarif angkutan standar industri.
  - _Rationale EN_: Competing firms do not independently produce identical author metadata or systematic win rotation.
  - _Rationale ID_: Pesaing independen tidak akan menghasilkan metadata penulis yang sama maupun rotasi kemenangan sistematis.

- **Explanation (EN)**: Indicators such as identical typos, shared file metadata, predictable win rotation, and complementary "cover" pricing point to bid rigging. Buyers must preserve records and escalate to Legal/Compliance immediately.
- **Explanation (ID)**: Kesamaan metadata file, salah ketik identik, dan rotasi pemenang merupakan sinyal kuat persekongkolan tender; amankan bukti dan eskalasikan ke tim Hukum/Kepatuhan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0047 — compliance | L2 (Apply / conceptual)

- **EN Stem**: During contract negotiations, a strategic logistics partner agrees to compliance audits in principle but objects to unrestricted, unannounced daily inspections of its entire corporate accounting system. How should procurement structure the audit clause?
- **ID Stem**: Saat negosiasi kontrak, mitra logistik strategis menyetujui prinsip audit kepatuhan namun menolak inspeksi harian tanpa pemberitahuan atas seluruh sistem akuntansi korporatnya. Bagaimana pengadaan harus menyusun klausul audit?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Contractual Audit Rights & Assurance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace audit clauses with annual executive self-attestations covering freight billing accuracy. | **ID:** Ganti klausul audit dengan surat pernyataan mandiri tahunan direksi atas akurasi faktur kargo.
  - _Rationale EN_: Eliminating audit rights removes independent verification of pass-through costs and compliance.
  - _Rationale ID_: Menghapus hak audit menghilangkan verifikasi independen atas biaya dan kepatuhan.
- [   ] `opt_1`: **EN:** Mandate public disclosure of third-party shipper rate tables on the logistics vendor’s portal. | **ID:** Wajibkan pengungkapan publik tabel tarif pelanggan lain di portal web milik vendor logistik.
  - _Rationale EN_: Demanding disclosure of unrelated third-party client pricing is commercially unreasonable and anti-competitive.
  - _Rationale ID_: Meminta pengungkapan harga klien pihak ketiga tidak wajar dan melanggar kerahasiaan komersial.
- [   ] `opt_2`: **EN:** Defer financial audits until post-expiration closeout and final invoice settlement. | **ID:** Tunda audit keuangan hingga penutupan pascakontrak dan pelunasan faktur terakhir.
  - _Rationale EN_: Post-expiration audits occur too late to prevent ongoing overbilling or compliance breaches.
  - _Rationale ID_: Audit setelah kontrak berakhir terlambat untuk mencegah penagihan berlebih yang sedang berjalan.
- [KEY] `opt_3`: **EN:** Schedule periodic audits of contract records, with immediate access for fraud alerts. | **ID:** Jadwalkan audit berkala catatan kontrak, plus akses mendadak saat ada indikasi curang.
  - _Rationale EN_: Correct: Scoped periodic audits with reasonable notice balance buyer assurance and supplier operational confidentiality, reserving unannounced access for cause.
  - _Rationale ID_: Benar: Audit berkala pada catatan relevan menjaga keseimbangan antara verifikasi pembeli dan kerahasiaan operasional pemasok.

- **Explanation (EN)**: Well-crafted audit clauses specify reasonable advance notice, scope limited to records supporting the agreement, confidentiality protections, and immediate for-cause access if fraud or safety risks arise.
- **Explanation (ID)**: Klausul audit yang seimbang menetapkan pemberitahuan wajar, ruang lingkup terbatas pada catatan kontrak terkait, serta akses mendadak khusus bila ada indikasi pelanggaran serius.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0048 — compliance | L2 (Apply / situational_judgment)

- **EN Stem**: A regional customs broker will receive automated ERP API access containing customer addresses and commercial invoice values. Before go-live, what third-party cybersecurity controls must procurement and InfoSec require?
- **ID Stem**: Pialang pabean regional akan menerima akses API ERP otomatis yang memuat alamat pelanggan dan nilai faktur komersial. Sebelum tayang, kontrol keamanan siber pihak ketiga apa yang wajib disyaratkan pengadaan dan InfoSec?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Third-Party Cybersecurity & Data Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Least-privilege API access, verified security attestation (SOC 2/ISO 27001), and breach SLAs. | **ID:** Akses API hak istimewa minimal, sertifikasi keamanan (SOC 2/ISO 27001), dan SLA notifikasi kebocoran.
  - _Rationale EN_: Correct: Technical access limits paired with independent security assurance and rapid breach notification protect against supply-chain cyberattacks.
  - _Rationale ID_: Benar: Pembatasan akses teknis, verifikasi sertifikasi keamanan, dan SLA pelaporan insiden melindungi rantai pasok dari serangan siber.
- [   ] `opt_1`: **EN:** Grant full ERP administrator credentials so the broker never encounters API permission errors. | **ID:** Berikan kredensial administrator ERP penuh agar pialang tidak pernah mengalami kendala izin API.
  - _Rationale EN_: Excessive privileges create a catastrophic lateral-movement path if the broker is breached.
  - _Rationale ID_: Hak akses berlebih membuka jalur serangan fatal jika sistem pialang diretas.
- [   ] `opt_2`: **EN:** Exempt small brokers from security reviews because their annual contract fee is modest. | **ID:** Bebaskan pialang kecil dari tinjauan keamanan karena nilai biaya kontrak tahunannya kecil.
  - _Rationale EN_: Attackers frequently target smaller, less-defended suppliers as stepping stones into large enterprises.
  - _Rationale ID_: Peretas kerap menyasar pemasok kecil dengan pertahanan lemah sebagai pintu masuk ke perusahaan besar.
- [   ] `opt_3`: **EN:** Allow the broker 90 days after discovering a data breach before informing the buyer. | **ID:** Izinkan pialang menunggu 90 hari setelah menemukan kebocoran data sebelum memberi tahu pembeli.
  - _Rationale EN_: Delayed notification prevents timely containment and violates modern data-protection timelines (typically 24–72 hours).
  - _Rationale ID_: Penundaan 90 hari menghalangi penanggulangan cepat dan melanggar tenggat regulasi perlindungan data.

- **Explanation (EN)**: Cyber risk is independent of contract dollar size: any vendor connecting to core systems or handling sensitive data must pass security due diligence, adhere to least privilege, and commit to rapid breach notification.
- **Explanation (ID)**: Risiko siber tidak bergantung pada nilai kontrak; setiap pemasok yang terhubung ke sistem inti wajib memenuhi uji tuntas keamanan, akses minimal, dan pelaporan insiden cepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0049 — compliance | L1 (Understand / conceptual)

- **EN Stem**: A corporate IT organization replaces 3,000 laptops every three years, sending aging units to municipal e-waste brokers at high disposal cost. How does circular procurement redesign the next hardware contract?
- **ID Stem**: Organisasi TI korporat mengganti 3.000 laptop setiap tiga tahun dan mengirim unit lama ke pialang limbah elektronik dengan biaya pembuangan tinggi. Bagaimana pengadaan sirkular merancang ulang kontrak perangkat keras berikutnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CIPS-ISO20400` — CIPS Global Standard for Procurement & Supply and ISO 20400 / Indonesian LKPP Guidance (Section: Circular Economy & End-of-Life Stewardship | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ship retired devices to unverified informal dumps without data-wipe certificates. | **ID:** Kirim perangkat lama ke tempat pembuangan informal tanpa sertifikat penghapusan data.
  - _Rationale EN_: Unverified disposal creates severe environmental contamination and corporate data-breach liability.
  - _Rationale ID_: Pembuangan informal memicu pencemaran lingkungan dan risiko kebocoran data perusahaan.
- [KEY] `opt_1`: **EN:** Require modular repairability, spare-part availability, and certified vendor take-back or leasing. | **ID:** Wajibkan desain modular mudah diperbaiki, ketersediaan suku cadang, dan penarikan kembali tersertifikasi.
  - _Rationale EN_: Correct: Circular procurement extends product lifespan and builds closed-loop recovery into the supplier agreement.
  - _Rationale ID_: Benar: Pengadaan sirkular memperpanjang usia pakai perangkat dan memasukkan kewajiban pemulihan loop tertutup ke dalam kontrak.
- [   ] `opt_2`: **EN:** Mandate glued, non-repairable chassis designs so units are discarded after minor battery wear. | **ID:** Wajibkan desain sasis berperekat yang tak dapat diperbaiki agar unit dibuang saat baterai aus.
  - _Rationale EN_: Non-repairable designs accelerate premature e-waste and raise total lifecycle cost.
  - _Rationale ID_: Desain yang tidak dapat diperbaiki mempercepat timbulan limbah elektronik dan menaikkan biaya siklus hidup.
- [   ] `opt_3`: **EN:** Shorten laptop replacement cycles from three years to twelve months. | **ID:** Persingkat siklus penggantian laptop dari tiga tahun menjadi dua belas bulan.
  - _Rationale EN_: Accelerating replacement increases embodied carbon and hardware waste.
  - _Rationale ID_: Mempercepat siklus penggantian justru melipatgandakan jejak karbon dan limbah perangkat.

- **Explanation (EN)**: Circular procurement shifts from linear "buy-use-dispose" to closed-loop value: specifying repairable designs, product-as-a-service or buyback models, and certified refurbishment/recycling.
- **Explanation (ID)**: Pengadaan sirkular beralih dari pola linear ke loop tertutup melalui desain mudah diperbaiki, skema beli-kembali, serta daur ulang tersertifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## SCM-0050 — compliance | L2 (Apply / situational_judgment)

- **EN Stem**: A global industrial distributor screens new suppliers against government sanctions lists only once during initial onboarding. Two years later, a key component vendor is acquired by a sanctioned conglomerate, triggering regulatory penalties. What control gap caused this exposure?
- **ID Stem**: Distributor industri global hanya menyaring pemasok baru terhadap daftar sanksi pemerintah satu kali saat pendaftaran awal. Dua tahun kemudian, vendor komponen kunci diakuisisi oleh konglomerat terkena sanksi sehingga memicu denda regulasi. Celah kontrol apa yang menyebabkan paparan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Trade Compliance & Sanctions Screening | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Once a supplier passes onboarding, it receives permanent legal immunity from future sanctions. | **ID:** Setelah pemasok lolos pendaftaran awal, ia memperoleh kekebalan hukum permanen dari sanksi baru.
  - _Rationale EN_: Onboarding clearance confers no immunity when sanctions lists or ownership change later.
  - _Rationale ID_: Kelulusan awal tidak memberi kekebalan hukum apabila daftar sanksi atau kepemilikan berubah.
- [   ] `opt_1`: **EN:** Routing payments through a third-country shell distributor legally bypasses sanctions rules. | **ID:** Menyalurkan pembayaran melalui distributor cangkang negara ketiga sah untuk menghindari aturan sanksi.
  - _Rationale EN_: Circumvention via shell intermediaries is a serious criminal and civil sanctions violation.
  - _Rationale ID_: Penghindaran sanksi melalui perantara cangkang merupakan pelanggaran hukum berat.
- [KEY] `opt_2`: **EN:** Lack of ongoing automated screening for sanctions updates and beneficial-ownership changes. | **ID:** Ketiadaan penyaringan otomatis berkelanjutan atas pembaruan daftar sanksi dan perubahan pemilik manfaat.
  - _Rationale EN_: Correct: Trade compliance requires continuous screening against updated sanctions lists and ultimate beneficial ownership (UBO) shifts.
  - _Rationale ID_: Benar: Kepatuhan perdagangan menuntut pemantauan berkelanjutan terhadap perubahan daftar sanksi dan pemilik manfaat akhir.
- [   ] `opt_3`: **EN:** Sanctions regulations only apply to financial banks, not physical manufacturing supply chains. | **ID:** Regulasi sanksi hanya berlaku bagi bank keuangan, bukan rantai pasok manufaktur fisik.
  - _Rationale EN_: Export controls and sanctions apply strictly to physical goods, components, software, and logistics.
  - _Rationale ID_: Kontrol ekspor dan sanksi berlaku ketat atas barang fisik, komponen, perangkat lunak, dan logistik.

- **Explanation (EN)**: Sanctions lists and corporate ownership evolve constantly. Robust trade compliance pairs initial UBO due diligence with continuous automated screening and contractual termination triggers upon designation.
- **Explanation (ID)**: Daftar sanksi dan struktur kepemilikan terus berubah; kepatuhan perdagangan membutuhkan penyaringan otomatis berkelanjutan serta hak pemutusan kontrak segera bila pemasok terkena sanksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

