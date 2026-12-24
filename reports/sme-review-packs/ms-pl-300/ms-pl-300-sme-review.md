# SME Offline Review Sheet — MS-PL-300 (v1.1.0)

- **Generated**: `2026-12-23T23:56:30.531Z`
- **Package Version**: `v1.1.0`
- **Package SHA-256**: `4f14829ae2f21b4ef4ec34adc6b66a35238cbe48a3b87dac458e81208f517787`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## MS-PL-300-0001 — strategy_needs | L2 (Apply / situational_judgment)

- **EN Stem**: An enterprise BI team has 12 analysts authoring reports and 500 regional store managers who only view dashboards inside a published Power BI App. Purchasing individual Power BI Pro licenses for all 512 staff exceeds budget. Which licensing architecture lowers total cost while keeping App access intact?
- **ID Stem**: Tim BI perusahaan memiliki 12 analis pembuat laporan dan 500 manajer toko regional yang hanya melihat dasbor di dalam Power BI App. Membeli lisensi Power BI Pro satuan untuk ke-512 staf melebihi anggaran. Arsitektur lisensi mana yang menekan biaya total sambil mempertahankan akses App?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Workspaces & Licensing — Pro Authors vs Premium/Fabric F64+ Free Viewer Capacity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assign Power BI Pro to the 12 authors and standard Microsoft 365 E3/E5 Viewer accounts to the 500 managers in a Pro-only workspace. | **ID:** Beri Power BI Pro untuk 12 pembuat laporan dan gunakan akun Microsoft 365 E3/E5 standar untuk 500 manajer di ruang kerja Pro.
  - _Rationale EN_: Standard Microsoft 365 E3/E5 entitlements (other than separate Microsoft 365 E5 bundles that explicitly include Power BI Pro) do not grant Pro viewing rights in a Pro-only workspace without capacity backing.
  - _Rationale ID_: Kepemilikan lisensi Microsoft 365 E3/standar tidak otomatis mencakup Power BI Pro untuk membuka laporan di ruang kerja Pro tanpa kapasitas berbayar.
- [KEY] `opt_1`: **EN:** Assign Pro to the 12 authors and host the workspace on Premium/Fabric F64+ capacity. | **ID:** Beri Pro untuk 12 pembuat laporan dan taruh ruang kerja di kapasitas Premium/Fabric F64+.
  - _Rationale EN_: Correct: Capacity-backed workspaces (Premium P-SKU or Fabric F64+) allow Free-licensed consumers to view Apps while only authors require Pro.
  - _Rationale ID_: Benar: Ruang kerja berkapasitas Premium/Fabric F64+ mengizinkan pengguna lisensi gratis membaca App sementara hanya pembuat yang perlu Pro.
- [   ] `opt_2`: **EN:** Upgrade only the 12 authors to Premium Per User (PPU) so all 500 free-license managers can open PPU Apps. | **ID:** Tingkatkan hanya 12 pembuat laporan ke Premium Per User (PPU) agar 500 manajer berlisensi gratis bisa membuka App PPU.
  - _Rationale EN_: Content in a PPU workspace requires every viewer to hold a PPU license as well; free users cannot consume PPU artifacts.
  - _Rationale ID_: Konten di ruang kerja PPU mewajibkan setiap pembacanya juga memiliki lisensi PPU sehingga pengguna gratis tetap ditolak.
- [   ] `opt_3`: **EN:** Publish the confidential retail dashboards via "Publish to web (public)" and email the URL to managers. | **ID:** Terbitkan dasbor ritel rahasia memakai "Publish to web (public)" lalu kirimkan tautannya lewat email ke para manajer.
  - _Rationale EN_: Publish to web exposes data publicly without authentication on search engines and breaks enterprise confidentiality.
  - _Rationale ID_: Publish to web memaparkan data ke publik tanpa autentikasi dan melanggar kerahasiaan data perusahaan.

- **Explanation (EN)**: Hosting workspaces on Premium capacity (or Fabric F64+) lets unlimited Free-tier users consume Power BI Apps, whereas Pro and PPU workspaces mandate matching paid licenses for every consumer.
- **Explanation (ID)**: Menempatkan ruang kerja pada kapasitas Premium atau Fabric F64+ memungkinkan pembaca berlisensi gratis mengakses App, sedangkan ruang kerja Pro dan PPU mewajibkan lisensi berbayar bagi setiap pembaca.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0002 — strategy_needs | L1 (Understand / conceptual)

- **EN Stem**: To unlock 48 daily scheduled refreshes and XMLA deployment tools for a 15-person finance squad, an admin switches their workspace license mode from Pro to Premium Per User (PPU). Immediately, 40 executives holding Power BI Pro licenses report access errors opening the finance App. Why did access break?
- **ID Stem**: Untuk membuka 48 jadwal refresh harian dan alat XMLA bagi tim keuangan beranggotakan 15 orang, admin mengganti mode ruang kerja dari Pro ke Premium Per User (PPU). Seketika, 40 eksekutif pemegang lisensi Power BI Pro gagal membuka App keuangan tersebut. Mengapa akses terputus?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Workspace Governance — PPU License Isolation Rules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** PPU workspace artifacts restrict viewing strictly to PPU-licensed consumers. | **ID:** Artefak ruang kerja PPU membatasi pembaca hanya pada pemegang lisensi PPU.
  - _Rationale EN_: Correct: PPU enforces a closed license boundary where Pro-only and Free consumers cannot access PPU workspace or App content.
  - _Rationale ID_: Benar: PPU menerapkan batas lisensi tertutup sehingga pengguna Pro biasa maupun gratis tidak dapat mengakses konten ruang kerja PPU.
- [   ] `opt_1`: **EN:** Enabling XMLA read-write automatically deletes all Viewer role assignments inside the App. | **ID:** Mengaktifkan baca-tulis XMLA otomatis menghapus seluruh penugasan peran Viewer di dalam App.
  - _Rationale EN_: XMLA connectivity affects developer tooling endpoints and does not wipe out App audience permissions.
  - _Rationale ID_: Konektivitas XMLA hanya memengaruhi titik akhir pengembang dan tidak menghapus izin audiens App.
- [   ] `opt_2`: **EN:** PPU workspaces disable Apps and restrict viewing to Desktop. | **ID:** Ruang kerja PPU melarang App dan membatasi akses ke Desktop.
  - _Rationale EN_: PPU fully supports published Power BI Apps—only the consumer license tier must match PPU.
  - _Rationale ID_: PPU tetap mendukung Power BI App sepenuhnya; yang wajib setara hanyalah jenis lisensi pembacanya.
- [   ] `opt_3`: **EN:** 48 daily refreshes lock the semantic model in read-only maintenance mode between hourly intervals. | **ID:** 48 kali refresh harian mengunci model semantik dalam mode pemeliharaan di antara jeda tiap jam.
  - _Rationale EN_: Scheduled refreshes keep queries serving smoothly via shadow copies and do not trigger Pro license denial.
  - _Rationale ID_: Refresh terjadwal tetap melayani kueri secara normal dan tidak menyebabkan penolakan lisensi Pro.

- **Explanation (EN)**: Premium Per User (PPU) unlocks Premium features per user at lower entry cost than dedicated capacity, with the strict rule that every creator and viewer of PPU content must possess a PPU license.
- **Explanation (ID)**: PPU membuka fitur Premium bagi tim kecil tanpa kapasitas penuh, dengan ketentuan ketat bahwa seluruh pembuat dan pembaca konten PPU harus memiliki lisensi PPU.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0003 — strategy_needs | L3 (Analyze / situational_judgment)

- **EN Stem**: An executive sales dashboard analyzes 45 million historical order lines sourced from an Azure SQL database that updates once per night at 02:00 UTC. Report consumers demand sub-second cross-filtering across 12 visuals and complex time-intelligence DAX ratios. Which storage mode delivers optimal responsiveness?
- **ID Stem**: Dasbor penjualan eksekutif menganalisis 45 juta baris riwayat pesanan dari Azure SQL yang hanya diperbarui sekali tiap malam pukul 02:00 UTC. Pengguna menginginkan penyaringan silang di bawah satu detik pada 12 visual serta rasio DAX time-intelligence kompleks. Mode penyimpanan mana yang paling optimal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: VertiPaq Import Storage vs DirectQuery Latency Trade-Offs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** DirectQuery mode forwarding every slicer click as 12 simultaneous T-SQL queries to Azure SQL. | **ID:** Mode DirectQuery yang meneruskan setiap klik slicer menjadi 12 kueri T-SQL serentak ke Azure SQL.
  - _Rationale EN_: DirectQuery adds network/database round-trip latency and limits DAX functions when real-time intraday reads are unnecessary.
  - _Rationale ID_: DirectQuery menambah latensi jaringan dan beban server SQL tanpa alasan kuat karena data hanya berubah semalam sekali.
- [   ] `opt_1`: **EN:** Live Connection pointed at a raw CSV folder in SharePoint. | **ID:** Live Connection yang menunjuk ke folder CSV di SharePoint.
  - _Rationale EN_: Live Connection connects exclusively to existing Analysis Services or Power BI semantic models, not raw CSV folders.
  - _Rationale ID_: Live Connection hanya terhubung ke model semantik Power BI atau Analysis Services, bukan folder CSV mentah.
- [   ] `opt_2`: **EN:** Streaming Push Dataset retaining only the latest 60 minutes of rolling rows in memory. | **ID:** Streaming Push Dataset yang hanya menyimpan baris bergulir 60 menit terakhir di memori.
  - _Rationale EN_: Push/streaming datasets are built for real-time telemetry dashboards, not multi-year 45M-row historical sales ratios.
  - _Rationale ID_: Dataset streaming ditujukan bagi telemetri real-time, bukan analisis rasio historis 45 juta baris.
- [KEY] `opt_3`: **EN:** Import mode with scheduled nightly refresh using VertiPaq storage. | **ID:** Mode Import dengan jadwal refresh malam pada memori VertiPaq.
  - _Rationale EN_: Correct: Nightly batch updates make Import ideal, yielding sub-second query speed and unrestricted DAX/M support.
  - _Rationale ID_: Benar: Pembaruan malam hari cocok dengan Import untuk memberi respons kueri sub-detik serta dukungan penuh DAX dan Power Query.

- **Explanation (EN)**: Import mode loads compressed columnar data into the VertiPaq engine for rapid interactive slicing and complete DAX capability whenever scheduled refresh cadences satisfy business freshness needs.
- **Explanation (ID)**: Mode Import memuat data terkompresi ke mesin in-memory VertiPaq demi kecepatan interaksi tinggi dan kapabilitas DAX penuh selama jeda refresh terjadwal masih memenuhi kebutuhan bisnis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0004 — strategy_needs | L5 (Evaluate / complex_case)

- **EN Stem**: A supply-chain semantic model stores a 2-billion-row `FactShipment` table in DirectQuery alongside an Import-mode monthly `FactShipmentAgg` summary table. Whenever users click a `DimWarehouse` slicer, Power BI triggers slow cross-source queries because `DimWarehouse` sits in Import mode. How should the data modeler configure `DimWarehouse`?
- **ID Stem**: Model semantik rantai pasok menyimpan tabel `FactShipment` berisi 2 miliar baris dalam DirectQuery bersama tabel ringkasan bulanan `FactShipmentAgg` mode Import. Tiap kali pengguna memilih slicer `DimWarehouse`, Power BI memicu kueri lintas-sumber yang lambat karena `DimWarehouse` masih mode Import. Bagaimana pemodel harus mengatur `DimWarehouse`?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Composite Models — Dual Storage Mode for Shared Dimensions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete `DimWarehouse` links and rely on `TREATAS` everywhere. | **ID:** Hapus relasi `DimWarehouse` lalu pakai `TREATAS` di semua measure.
  - _Rationale EN_: Removing valid star-schema relationships degrades model clarity and forces verbose DAX overhead across measures.
  - _Rationale ID_: Menghapus relasi star schema yang sah memperburuk keterbacaan model dan membebani penulisan DAX.
- [   ] `opt_1`: **EN:** Set `FactShipmentAgg` to DirectQuery while leaving `DimWarehouse` in Import mode. | **ID:** Atur `FactShipmentAgg` menjadi DirectQuery sambil membiarkan `DimWarehouse` tetap di mode Import.
  - _Rationale EN_: Moving the summary table out of Import forfeits in-memory VertiPaq acceleration and still leaves cross-island dimension joins.
  - _Rationale ID_: Memindahkan tabel ringkasan ke DirectQuery menghilangkan kecepatan VertiPaq dan tetap menyisakan join lintas-sumber.
- [KEY] `opt_2`: **EN:** Set `DimWarehouse` to Dual mode for Import aggregations and DirectQuery details. | **ID:** Atur `DimWarehouse` ke mode Dual untuk agregasi Import dan detail DirectQuery.
  - _Rationale EN_: Correct: Dual tables satisfy Import slicer queries instantaneously in-memory and push native SQL joins down when queries hit DirectQuery.
  - _Rationale ID_: Benar: Tabel Dual melayani slicer langsung dari memori saat memakai agregasi sekaligus menjaga join SQL murni saat menyentuh tabel DirectQuery.
- [   ] `opt_3`: **EN:** Switch `FactShipment` from DirectQuery to Import mode despite its 2-billion-row daily append volume. | **ID:** Pindahkan `FactShipment` dari DirectQuery ke mode Import meski ukurannya 2 miliar baris harian.
  - _Rationale EN_: Importing 2 billion raw rows strains memory limits and refresh windows unnecessarily when aggregations already handle summaries.
  - _Rationale ID_: Mengimpor 2 miliar baris mentah membebani kapasitas memori dan waktu refresh padahal tabel agregasi sudah tersedia.

- **Explanation (EN)**: In Composite Models with Import aggregations and DirectQuery detail facts, setting shared dimensions to Dual mode enables VertiPaq to resolve slicer/summary queries locally while pushing down single-source SQL joins for detail queries.
- **Explanation (ID)**: Pada Composite Model dengan agregasi Import dan fakta detail DirectQuery, menyetel dimensi ke mode Dual memungkinkan VertiPaq menjawab slicer cepat di memori sekaligus menjalankan join SQL asli untuk detail.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0005 — strategy_needs | L2 (Apply / situational_judgment)

- **EN Stem**: Fourteen regional analysts copy-pasted identical 30-step Power Query M scripts cleansing `CustomerMaster` and `FXRates` across separate `.pbix` files, pounding the ERP database 14 times per morning and causing inconsistent currency logic. Which Power BI Service artifact centralizes that upstream ETL once?
- **ID Stem**: Empat belas analis regional menyalin tempel skrip Power Query M 30 langkah yang sama untuk membersihkan `CustomerMaster` dan `FXRates` di berkas `.pbix` terpisah, membebani basis data ERP 14 kali tiap pagi serta memicu selisih kurs. Artefak Power BI Service mana yang memusatkan ETL hulu tersebut satu kali?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Data Integration & Reuse — Centralized Power BI Dataflows | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Convert all 14 reports into unmodeled Power BI Dashboards pinned directly from Excel cells. | **ID:** Ubah ke-14 laporan menjadi Power BI Dashboard tanpa model yang dipin langsung dari sel Excel.
  - _Rationale EN_: Pinning Excel ranges bypasses conformed enterprise Power Query cleansing and star-schema modeling.
  - _Rationale ID_: Menyematkan rentang Excel melewati proses pembersihan Power Query terstandar maupun pemodelan star schema.
- [KEY] `opt_1`: **EN:** Publish a central Power BI Dataflow serving conformed tables to all 14 models. | **ID:** Terbitkan Power BI Dataflow pusat untuk memasok tabel terstandar ke 14 model.
  - _Rationale EN_: Correct: A Dataflow executes the shared Power Query transformation once against the ERP and exposes governed tables to all 14 models.
  - _Rationale ID_: Benar: Dataflow menjalankan transformasi Power Query bersama satu kali ke ERP lalu menyediakan tabel terstandar bagi ke-14 model.
- [   ] `opt_2`: **EN:** Export cleansed CSV snapshots manually to local analyst desktops every morning before refresh. | **ID:** Ekspor snapshot CSV bersih secara manual ke komputer lokal tiap analis setiap pagi sebelum refresh.
  - _Rationale EN_: Manual desktop CSV exports reintroduce stale copies, human error, and broken cloud refresh automation.
  - _Rationale ID_: Ekspor CSV manual menimbulkan salinan usang, kesalahan manusia, dan memutus otomasi refresh cloud.
- [   ] `opt_3`: **EN:** Duplicate the `.pbix` file 14 times inside OneDrive with AutoSave turned on. | **ID:** Gandakan berkas `.pbix` sebanyak 14 kali di dalam OneDrive dengan AutoSave aktif.
  - _Rationale EN_: Cloning `.pbix` files keeps 14 separate ERP queries running independently and multiplies maintenance drift.
  - _Rationale ID_: Menggandakan berkas `.pbix` tetap menjalankan 14 kueri ERP terpisah dan memicu perbedaan logika.

- **Explanation (EN)**: Power BI Dataflows (Gen1/Gen2) decouple reusable Power Query ETL transformations from individual semantic models, hitting upstream ERP sources once and serving standardized tables to multiple models.
- **Explanation (ID)**: Power BI Dataflow memisahkan logika ETL Power Query yang dapat dipakai ulang dari model semantik individual, sehingga sumber ERP cukup ditarik sekali untuk banyak model hilir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0006 — strategy_needs | L1 (Understand / conceptual)

- **EN Stem**: Finance leadership wants a single authoritative source of `Gross Margin` calculations across regional sales teams, allowing analysts to design custom visuals without duplicating tables or altering core DAX measures. How should the BI Center of Excellence structure governance?
- **ID Stem**: Pimpinan keuangan menginginkan satu sumber otoritatif untuk perhitungan `Gross Margin` lintas tim penjualan regional, sambil mengizinkan analis merancang visual khusus tanpa menggandakan tabel atau mengubah measure DAX inti. Bagaimana Center of Excellence BI sebaiknya menyusun tata kelolanya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Data Governance — Certified Semantic Models & Thin Report Architecture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Certify a central semantic model and connect thin reports live. | **ID:** Sertifikasi model semantik pusat dan sambungkan laporan tipis secara live.
  - _Rationale EN_: Correct: Certifying a Golden Semantic Model and connecting thin reports separates governed DAX/schema ownership from flexible visual authoring.
  - _Rationale ID_: Benar: Sertifikasi model semantik utama dan pembuatan laporan tipis memisahkan kendali skema/DAX dari fleksibilitas visualisasi.
- [   ] `opt_1`: **EN:** Allow every regional analyst to import fresh SQL tables into separate `.pbix` models labeled Promoted. | **ID:** Izinkan tiap analis regional mengimpor ulang tabel SQL ke model `.pbix` terpisah berlabel Promoted.
  - _Rationale EN_: Promoted endorsement can be set by any dataset owner and duplicating SQL imports defeats single-source-of-truth governance.
  - _Rationale ID_: Label Promoted dapat dipasang pemilik mana pun dan impor ulang justru menggandakan definisi metrik.
- [   ] `opt_2`: **EN:** Export static PDFs weekly onto a shared SharePoint folder. | **ID:** Ekspor PDF statis mingguan ke folder bersama SharePoint.
  - _Rationale EN_: Static PDFs eliminate self-service interactive exploration and drilldown capabilities.
  - _Rationale ID_: PDF statis menghilangkan kemampuan eksplorasi interaktif dan penelusuran mandiri bagi analis.
- [   ] `opt_3`: **EN:** Grant every regional analyst Admin rights on the central Finance workspace so they modify DAX measures ad hoc. | **ID:** Berikan hak Admin di ruang kerja Keuangan pusat kepada seluruh analis agar bebas mengubah measure DAX sewaktu-waktu.
  - _Rationale EN_: Letting regional authors edit core Finance DAX definitions undermines authoritative metric consistency.
  - _Rationale ID_: Membiarkan analis daerah mengubah definisi DAX inti merusak konsistensi angka resmi perusahaan.

- **Explanation (EN)**: A Certified semantic model (restricted to authorized tenant reviewers) paired with thin live-connected `.pbix` reports establishes a governed single version of truth while empowering decentralized visualization.
- **Explanation (ID)**: Model semantik berstatus Certified yang dipadukan dengan laporan tipis ber-live connection menciptakan satu sumber kebenaran metrik sekaligus memberi kebebasan desain visual.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0007 — strategy_needs | L2 (Apply / situational_judgment)

- **EN Stem**: A contractor analyst needs to publish and edit `.pbix` reports inside the `SupplyChain-Prod` workspace, yet governance forbids contractors from adding external workspace members or republishing the executive Power BI App. Which workspace role enforces this boundary?
- **ID Stem**: Seorang analis kontraktor perlu menerbitkan dan menyunting laporan `.pbix` di ruang kerja `SupplyChain-Prod`, namun tata kelola melarang kontraktor menambah anggota ruang kerja atau menerbitkan ulang Power BI App eksekutif. Peran ruang kerja mana yang menegakkan batasan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Workspace Roles — Admin, Member, Contributor, and Viewer Boundaries | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Member role inside the workspace with App publishing rights. | **ID:** Peran Member di ruang kerja yang mencakup hak penerbitan App.
  - _Rationale EN_: Members can add other Members/Contributors/Viewers and publish or update the workspace Power BI App.
  - _Rationale ID_: Peran Member berwenang menambahkan pengguna lain serta memperbarui Power BI App.
- [   ] `opt_1`: **EN:** Admin role holding full workspace settings control. | **ID:** Peran Admin dengan kendali penuh pengaturan ruang kerja.
  - _Rationale EN_: Admins hold full control including deleting the workspace and adding other Admins.
  - _Rationale ID_: Admin memegang kendali penuh termasuk menghapus ruang kerja dan menambah Admin lain.
- [   ] `opt_2`: **EN:** Viewer role with read-only report consumption access. | **ID:** Peran Viewer dengan akses baca laporan saja.
  - _Rationale EN_: Viewers only read existing reports and cannot publish or edit `.pbix` content.
  - _Rationale ID_: Viewer hanya memiliki izin baca dan tidak dapat menerbitkan maupun menyunting berkas `.pbix`.
- [KEY] `opt_3`: **EN:** Contributor role inside the workspace. | **ID:** Peran Contributor di dalam ruang kerja.
  - _Rationale EN_: Correct: Contributors can publish, edit, and schedule refreshes for workspace content, but cannot manage workspace users or publish Apps by default.
  - _Rationale ID_: Benar: Contributor dapat menerbitkan dan menyunting konten ruang kerja, tetapi tidak dapat mengelola daftar pengguna atau menerbitkan App.

- **Explanation (EN)**: Power BI workspace roles follow least privilege: Viewer (read-only + RLS enforced), Contributor (create/edit/publish content without user/App admin rights), Member (add non-Admins + publish App), and Admin (full workspace lifecycle).
- **Explanation (ID)**: Peran ruang kerja Power BI menerapkan hak minimal: Viewer (baca saja), Contributor (buat/edit konten tanpa kelola pengguna/App), Member (tambah pengguna non-Admin dan terbit App), dan Admin (kendali penuh).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0008 — strategy_needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: A unified Commercial workspace houses six reports: two meant strictly for Finance controllers, two for Regional Sales reps, and two executive KPI summaries shared by both groups. The BI lead wants clean tailorable navigation without duplicating datasets across two separate workspaces. What Power BI feature solves this cleanly?
- **ID Stem**: Satu ruang kerja Komersial menampung enam laporan: dua khusus untuk kontroler Keuangan, dua untuk tim Penjualan Regional, dan dua ringkasan KPI eksekutif bersama. Pimpinan BI menginginkan navigasi terpisah tanpa menggandakan dataset ke dua ruang kerja. Fitur Power BI mana yang menyelesaikan hal ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Power BI Apps — Audience Segmentation Views (Up to 10 Audiences) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add every Finance and Sales user directly as Workspace Contributors so they hide tabs manually. | **ID:** Masukkan seluruh pengguna Keuangan dan Penjualan sebagai Contributor ruang kerja agar menyembunyikan tab sendiri.
  - _Rationale EN_: Making consumers Contributors exposes workspace editing capabilities and bypasses Row-Level Security.
  - _Rationale ID_: Menjadikan pembaca sebagai Contributor membuka izin edit ruang kerja serta menonaktifkan Row-Level Security.
- [   ] `opt_1`: **EN:** Disable Power BI Apps and email six separate direct report URLs to distribution lists. | **ID:** Matikan Power BI App dan kirimkan enam tautan laporan langsung terpisah ke milis email.
  - _Rationale EN_: Raw report URLs scatter navigation and lack curated App audience management.
  - _Rationale ID_: Tautan langsung tersebar memecah navigasi pengguna dan kehilangan pengelolaan audiens App yang rapi.
- [KEY] `opt_2`: **EN:** Configure distinct Finance and Sales Audiences within a single published Power BI App. | **ID:** Konfigurasikan Audience Keuangan dan Penjualan secara terpisah di dalam satu Power BI App.
  - _Rationale EN_: Correct: Multiple App Audiences curate which reports and sections each AD group sees from one unified workspace.
  - _Rationale ID_: Benar: Fitur App Audiences mengatur laporan mana yang tampil untuk tiap grup pengguna dari satu ruang kerja terpusat.
- [   ] `opt_3`: **EN:** Clone all six `.pbix` datasets into separate `Finance-App` and `Sales-App` workspaces. | **ID:** Gandakan keenam dataset `.pbix` ke ruang kerja terpisah `Finance-App` dan `Sales-App`.
  - _Rationale EN_: Duplicating workspaces doubles refresh compute, storage, and measure maintenance overhead.
  - _Rationale ID_: Menggandakan ruang kerja melipatgandakan beban refresh, penyimpanan, serta pemeliharaan rumus DAX.

- **Explanation (EN)**: Power BI App Audiences allow up to 10 audience views inside a single App, presenting tailored navigation menus per security group without duplicating underlying semantic models or workspaces.
- **Explanation (ID)**: Power BI App Audiences memungkinkan pembuatan tampilan navigasi berbeda per grup audiens dalam satu App tanpa menggandakan ruang kerja atau model semantik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0009 — strategy_needs | L1 (Understand / conceptual)

- **EN Stem**: An analyst installs an On-Premises Data Gateway in Personal Mode on their laptop to refresh an internal Oracle warehouse. Two weeks later, the team needs DirectQuery connectivity, Dataflow ingestion, and backup administrators when the analyst goes on leave. Why must IT migrate to the Standard (Enterprise) Data Gateway?
- **ID Stem**: Seorang analis memasang On-Premises Data Gateway Mode Personal di laptopnya untuk menyegarkan gudang data Oracle internal. Dua minggu kemudian, tim membutuhkan koneksi DirectQuery, penyerapan Dataflow, serta admin cadangan saat analis tersebut cuti. Mengapa TI harus bermigrasi ke Standard (Enterprise) Data Gateway?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Connectivity Governance — Standard vs Personal Gateway | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Personal Mode requires purchasing a dedicated Fabric F256 capacity SKU before installing on Windows. | **ID:** Mode Personal mewajibkan pembelian SKU kapasitas Fabric F256 sebelum dipasang di Windows.
  - _Rationale EN_: Neither gateway mode requires an F256 capacity SKU to install.
  - _Rationale ID_: Kedua mode gateway tidak mewajibkan kapasitas Fabric F256 untuk instalasi.
- [KEY] `opt_1`: **EN:** Standard Gateway supports DirectQuery, Dataflows, multi-admin credential sharing, and server-hosted continuity. | **ID:** Standard Gateway mendukung DirectQuery, Dataflow, berbagi kredensial multi-admin, dan kesinambungan berbasis server.
  - _Rationale EN_: Correct: Personal Mode handles only single-user Import refreshes and cannot run DirectQuery, Dataflows, or multi-admin clusters.
  - _Rationale ID_: Benar: Mode Personal hanya melayani Import satu pengguna serta tidak mendukung DirectQuery, Dataflow, maupun kluster multi-admin.
- [   ] `opt_2`: **EN:** Personal Mode encrypts SQL passwords using plaintext HTTP whereas Standard Gateway uses TLS. | **ID:** Mode Personal mengenkripsi kata sandi SQL memakai HTTP polos sedangkan Standard Gateway memakai TLS.
  - _Rationale EN_: Both gateway modes communicate outbound over encrypted Azure Service Bus HTTPS channels; the distinction is capability and governance.
  - _Rationale ID_: Kedua mode berkomunikasi keluar melalui kanal terenkripsi HTTPS; perbedaannya terletak pada kapabilitas dan tata kelola tim.
- [   ] `opt_3`: **EN:** Standard Gateway eliminates the need for database credentials by bypassing Windows authentication. | **ID:** Standard Gateway meniadakan kebutuhan kredensial basis data dengan melewati autentikasi Windows.
  - _Rationale EN_: Standard Gateway securely stores and applies configured data source credentials rather than bypassing database authentication.
  - _Rationale ID_: Standard Gateway tetap menyimpan dan memvalidasi kredensial sumber data secara aman, bukan melewati autentikasi.

- **Explanation (EN)**: The On-Premises Data Gateway (Standard mode) runs centrally on dedicated servers, supports Import, DirectQuery, Live Connections, and Dataflows, and enables shared multi-admin governance and HA clustering.
- **Explanation (ID)**: On-Premises Data Gateway mode Standard berjalan terpusat di server, mendukung Import, DirectQuery, dan Dataflow, serta memungkinkan pengelolaan multi-admin dan kluster ketersediaan tinggi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0010 — strategy_needs | L2 (Apply / situational_judgment)

- **EN Stem**: Every morning at 06:00, 30 scheduled refreshes fail whenever IT reboots the sole Windows VM hosting the Standard On-Premises Data Gateway for OS patching. How should the platform engineer eliminate this single point of failure without re-binding 30 semantic models manually?
- **ID Stem**: Setiap pagi pukul 06:00, 30 jadwal refresh gagal tiap kali TI me-reboot satu-satunya VM Windows yang menjalankan Standard On-Premises Data Gateway untuk patching OS. Bagaimana insinyur platform menghilangkan titik kegagalan tunggal ini tanpa mengikat ulang 30 model semantik secara manual?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Gateway Resilience — High-Availability Cluster Failover | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Join a second VM to the gateway cluster using the recovery key. | **ID:** Gabungkan VM kedua ke kluster gateway memakai recovery key.
  - _Rationale EN_: Correct: Adding a member to the same gateway cluster preserves existing dataset bindings while enabling automatic failover and load distribution.
  - _Rationale ID_: Benar: Menambahkan node ke kluster gateway yang sama mempertahankan ikatan dataset lama sekaligus menghadirkan failover otomatis.
- [   ] `opt_1`: **EN:** Register a standalone gateway and re-map 30 models. | **ID:** Daftarkan gateway terpisah lalu petakan ulang 30 model.
  - _Rationale EN_: An independent gateway does not fail over automatically when the first server reboots.
  - _Rationale ID_: Gateway terpisah tidak menyediakan failover otomatis ketika server pertama sedang reboot.
- [   ] `opt_2`: **EN:** Install Personal Mode gateways on three finance laptops pointed at the same SQL database. | **ID:** Pasang gateway Mode Personal di tiga laptop tim keuangan yang mengarah ke basis data SQL yang sama.
  - _Rationale EN_: Personal Mode cannot form high-availability clusters and fails whenever laptops sleep or go offline.
  - _Rationale ID_: Mode Personal tidak bisa membentuk kluster ketersediaan tinggi dan putus saat laptop tidur.
- [   ] `opt_3`: **EN:** Open inbound TCP port 1433 directly from the public internet to the internal SQL Server. | **ID:** Buka port TCP masuk 1433 langsung dari internet publik menuju SQL Server internal.
  - _Rationale EN_: Exposing an internal SQL Server port directly to the public internet introduces severe breach exposure.
  - _Rationale ID_: Membuka port SQL Server internal langsung ke internet publik menimbulkan risiko keamanan fatal.

- **Explanation (EN)**: High availability in Power BI On-Premises Data Gateways works by installing the gateway on additional servers and joining them to the existing cluster with the recovery key, enabling transparent failover and round-robin load balancing.
- **Explanation (ID)**: Ketersediaan tinggi Gateway Power BI dicapai dengan memasang gateway pada server tambahan dan menggabungkannya ke kluster yang ada menggunakan recovery key demi failover otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0011 — strategy_needs | L3 (Analyze / situational_judgment)

- **EN Stem**: Before building a unified profitability semantic model, a data analyst discovers Sales defines `Net Revenue` at order-booking date gross of shipping, while Finance defines it at invoice-posting date net of rebates and returns. What should the analyst do prior to writing Power Query or DAX code?
- **ID Stem**: Sebelum membangun model semantik profitabilitas terpadu, analis data mendapati tim Penjualan mendefinisikan `Net Revenue` pada tanggal pemesanan termasuk ongkos kirim, sedangkan Keuangan menghitungnya pada tanggal faktur setelah dikurangi rabat dan retur. Apa yang harus dilakukan analis sebelum menulis kode Power Query atau DAX?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Prepare & Model the Data — KPI Requirements Alignment & Metric Grain Definition | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hardcode the Sales definition quietly inside a measure named `Official Revenue` without consulting Finance. | **ID:** Tanamkan definisi Penjualan secara diam-diam di dalam measure bernama `Official Revenue` tanpa berkonsultasi dengan Keuangan.
  - _Rationale EN_: Unilateral metric selection guarantees executive distrust when report totals diverge from audited financial statements.
  - _Rationale ID_: Memilih salah satu definisi secara sepihak memicu ketidakpercayaan pimpinan saat angka melenceng dari laporan keuangan resmi.
- [   ] `opt_1`: **EN:** Average both numbers inside Power Query queries. | **ID:** Rata-ratakan kedua angka di dalam kueri Power Query.
  - _Rationale EN_: Blending incompatible accounting rules fabricates meaningless numbers with no business validity.
  - _Rationale ID_: Mencampur dua aturan akuntansi yang berbeda menghasilkan angka fiktif tanpa makna bisnis.
- [   ] `opt_2`: **EN:** Skip metric scoping and wait until post-launch User Acceptance Testing to ask what Net Revenue means. | **ID:** Lewati penyelarasan metrik dan tunggu hingga User Acceptance Testing pasca-bangun untuk menanyakan arti Net Revenue.
  - _Rationale EN_: Deferring grain and KPI definitions until UAT forces destructive schema and DAX refactoring.
  - _Rationale ID_: Menunda kepastian grain dan KPI hingga tahap UAT memicu perombakan besar pada skema dan DAX.
- [KEY] `opt_3`: **EN:** Run a joint workshop locking KPI definitions, grain, and measure names. | **ID:** Gelar lokakarya bersama untuk mengunci definisi KPI, grain, dan nama measure.
  - _Rationale EN_: Correct: Clarifying metric definitions and fact grain upfront aligns business accountability and avoids conflicting dashboards.
  - _Rationale ID_: Benar: Menyelaraskan definisi metrik dan granularitas fakta sejak awal mencegah konflik angka antardepartemen.

- **Explanation (EN)**: Following Power BI requirements and data-modeling best practices, resolving ambiguous KPI semantics and transactional grain with sponsoring stakeholders before ETL/modeling prevents metric discrepancies and rework.
- **Explanation (ID)**: Menyelaraskan semantik KPI dan tingkat granularitas transaksi bersama pemangku kepentingan sebelum tahap ETL dan pemodelan mencegah silang sengketa angka serta pengerjaan ulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0012 — strategy_needs | L3 (Analyze / analytical)

- **EN Stem**: A global retail semantic model hosted on Premium P2 capacity reaches 9.8 GB compressed and fails scheduled refresh upon crossing 10 GB, while DevOps engineers also need to deploy incremental partition changes via Tabular Editor without overwriting historical data. Which workspace configuration resolves both constraints?
- **ID Stem**: Model semantik ritel global di kapasitas Premium P2 mencapai ukuran terkompresi 9,8 GB dan gagal refresh saat melewati 10 GB, sementara tim DevOps perlu menerbitkan perubahan partisi inkremental lewat Tabular Editor tanpa menimpa data historis. Konfigurasi ruang kerja mana yang menuntaskan kedua kendala ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Enterprise Model Lifecycle — Large Semantic Model Format & XMLA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable incremental refresh partitions and reload all 10 years of rows via Power BI Desktop daily. | **ID:** Matikan partisi incremental refresh dan muat ulang seluruh 10 tahun data lewat Power BI Desktop setiap hari.
  - _Rationale EN_: Desktop uploads overwrite partitions and fail completely past dataset upload limits.
  - _Rationale ID_: Unggahan dari Desktop menimpa partisi dan akan gagal ketika ukuran model melampaui batas.
- [   ] `opt_1`: **EN:** Set XMLA endpoint to Off so Tabular Editor falls back to SharePoint REST uploads. | **ID:** Atur titik akhir XMLA ke Off agar Tabular Editor beralih ke unggahan REST SharePoint.
  - _Rationale EN_: Tabular Editor requires XMLA Read-Write to alter live service models; SharePoint REST cannot deploy tabular metadata.
  - _Rationale ID_: Tabular Editor memerlukan XMLA Read-Write untuk memodifikasi model di layanan cloud, bukan REST SharePoint.
- [KEY] `opt_2`: **EN:** Enable Large Semantic Model storage format on the dataset and turn on XMLA Read-Write on the Premium capacity. | **ID:** Aktifkan format penyimpanan Large Semantic Model pada dataset serta nyalakan XMLA Read-Write di kapasitas Premium.
  - _Rationale EN_: Correct: Large Semantic Model lifts the 10 GB ceiling up to capacity RAM limits, and XMLA Read-Write enables metadata-only Tabular Editor deployments.
  - _Rationale ID_: Benar: Large Semantic Model membuka batas di atas 10 GB hingga kapasitas memori Premium, sedangkan XMLA Read-Write mendukung penyebaran parsial Tabular Editor.
- [   ] `opt_3`: **EN:** Downgrade the workspace to Power BI Pro and compress the PBIX inside a `.zip` archive before upload. | **ID:** Turunkan ruang kerja ke Power BI Pro lalu kompres berkas PBIX ke arsip `.zip` sebelum diunggah.
  - _Rationale EN_: Power BI Pro enforces a strict 1 GB dataset limit and `.zip` archives cannot be uploaded directly as live models.
  - _Rationale ID_: Power BI Pro membatasi model maksimal 1 GB dan berkas `.zip` tidak dapat dijalankan sebagai model Power BI.

- **Explanation (EN)**: Enabling Large Semantic Model storage format scales VertiPaq models beyond 10 GB on Premium/Fabric capacity, while XMLA Read-Write allows surgical ALM metadata deployments and partition management.
- **Explanation (ID)**: Format Large Semantic Model memperluas batas memori di atas 10 GB pada kapasitas Premium/Fabric, sementara XMLA Read-Write memungkinkan pembaruan metadata dan partisi secara terarah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0013 — strategy_needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: Auditors warn that once analysts export `Analyze in Excel` or `.pdf` snapshots from a Confidential HR compensation report in Power BI Service, files land unencrypted on laptops. Which platform governance control maintains classification and RMS encryption on exported files?
- **ID Stem**: Auditor memperingatkan bahwa saat analis mengekspor `Analyze in Excel` atau `.pdf` dari laporan kompensasi HR berstatus Rahasia di Power BI Service, berkas mendarat tanpa enkripsi di laptop. Kontrol tata kelola platform mana yang menjaga klasifikasi dan enkripsi RMS pada berkas ekspor?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Data Security & Compliance — Purview Sensitivity Label Inheritance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask users verbally to delete exported Excel workbooks every Friday afternoon. | **ID:** Minta pengguna secara lisan untuk menghapus berkas Excel hasil ekspor setiap Jumat sore.
  - _Rationale EN_: Verbal reminders lack technical enforcement or protection if a laptop is lost.
  - _Rationale ID_: Imbauan lisan tidak memberikan pengamanan teknis apabila perangkat hilang atau diretas.
- [KEY] `opt_1`: **EN:** Apply a Purview sensitivity label with encryption to inherit onto exports. | **ID:** Terapkan label sensitivitas Purview terenkripsi agar mewaris ke hasil ekspor.
  - _Rationale EN_: Correct: Sensitivity labels propagate downstream from semantic models to reports and protect exported Excel, PowerPoint, and PDF files.
  - _Rationale ID_: Benar: Label sensitivitas mewaris ke laporan serta menyertakan enkripsi dan pembatasan akses ke berkas Excel, PowerPoint, dan PDF hasil ekspor.
- [   ] `opt_2`: **EN:** Rename the header to `[CONFIDENTIAL]` in a text box. | **ID:** Ubah judul teks menjadi `[CONFIDENTIAL]` di kanvas.
  - _Rationale EN_: Visual text titles do not enforce file-level DRM/RMS encryption or access controls after export.
  - _Rationale ID_: Judul teks di visual tidak memberikan enkripsi berkas maupun pembatasan akses setelah diekspor.
- [   ] `opt_3`: **EN:** Switch the storage mode from Import to DirectQuery so Excel exports stay empty. | **ID:** Ubah mode penyimpanan dari Import ke DirectQuery agar hasil ekspor Excel menjadi kosong.
  - _Rationale EN_: DirectQuery still serves visual and Excel export data normally and offers no file-level encryption.
  - _Rationale ID_: DirectQuery tetap mengirim data ke visual dan ekspor Excel tanpa memberi enkripsi pada berkas hasil.

- **Explanation (EN)**: Microsoft Purview Information Protection sensitivity labels in Power BI enforce persistent classification, watermarks, and RMS encryption across `.pbix`, reports, and exported Excel/PDF/PowerPoint artifacts.
- **Explanation (ID)**: Label sensitivitas Microsoft Purview di Power BI menegakkan klasifikasi persisten dan enkripsi RMS yang ikut melekat saat laporan diekspor ke Excel, PDF, maupun PowerPoint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0014 — elicitation | L2 (Apply / situational_judgment)

- **EN Stem**: While inspecting a 250,000-row CSV shipment extract in Power Query Editor, Column Quality displays 100% Valid and 0% Error—yet refreshing the full model fails with type conversion errors on row 18,400. Which setting in Power Query Editor reveals those hidden errors during profiling?
- **ID Stem**: Saat memeriksa ekstrak CSV pengiriman 250.000 baris di Power Query Editor, Column Quality menampilkan 100% Valid dan 0% Error—namun refresh penuh gagal akibat galat konversi tipe di baris 18.400. Pengaturan mana di Power Query Editor yang menyingkap galat tersembunyi tersebut saat profiling?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Power Query Data Profiling — Entire Dataset vs Top 1000 Rows | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Switch status bar profiling from top 1000 rows to entire data set. | **ID:** Ubah status bar profiling dari 1000 baris teratas ke seluruh data set.
  - _Rationale EN_: Correct: Profiling defaults to the first 1,000 rows for speed; switching to the entire dataset scans all 250,000 rows for outliers and errors.
  - _Rationale ID_: Benar: Profiling bawaan hanya membaca 1.000 baris pertama demi kecepatan; mengubahnya ke seluruh dataset memindai semua 250.000 baris.
- [   ] `opt_1`: **EN:** Enable Auto Date/Time in Power BI Desktop Options so dates parse past row 1,000. | **ID:** Aktifkan Auto Date/Time di Opsi Power BI Desktop agar tanggal terbaca melewati baris 1.000.
  - _Rationale EN_: Auto Date/Time generates hidden DAX calendar tables after load and does not alter Power Query preview profiling.
  - _Rationale ID_: Auto Date/Time hanya membuat tabel kalender tersembunyi di model dan tidak memengaruhi cakupan pemindaian Power Query.
- [   ] `opt_2`: **EN:** Uncheck "Enable load" on the CSV query. | **ID:** Hapus centang "Enable load" pada kueri CSV.
  - _Rationale EN_: Disabling load prevents the table from entering the semantic model altogether instead of profiling errors.
  - _Rationale ID_: Mematikan Enable load membuat tabel tidak dimuat ke model sama sekali, bukan memindai galat.
- [   ] `opt_3`: **EN:** Turn on View Native Query inside Applied Steps to scan CSV files on SQL Server. | **ID:** Nyalakan View Native Query pada Applied Steps untuk memindai berkas CSV di SQL Server.
  - _Rationale EN_: CSV files do not support SQL query folding, and View Native Query only inspects generated SQL text.
  - _Rationale ID_: Berkas CSV tidak mendukung query folding SQL dan View Native Query sekadar menampilkan teks kueri.

- **Explanation (EN)**: By default, Power Query Column Quality, Column Distribution, and Column Profile evaluate only the top 1,000 rows. Selecting "Column profiling based on entire data set" exposes defects deeper in large tables.
- **Explanation (ID)**: Secara bawaan, fitur profiling Power Query hanya memindai 1.000 baris teratas. Mengubahnya ke "entire data set" memastikan penyimpangan di baris lebih dalam ikut terdeteksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0015 — elicitation | L1 (Understand / conceptual)

- **EN Stem**: Examining a 10,000-row `CustomerID` column in Power Query Column Distribution, the analyst observes `Distinct: 9,850` and `Unique: 9,700` with 0% Empty. What does this gap between Distinct and Unique confirm before building a 1:* relationship?
- **ID Stem**: Saat memeriksa kolom `CustomerID` berisi 10.000 baris pada Column Distribution Power Query, analis melihat `Distinct: 9.850` dan `Unique: 9.700` dengan 0% Empty. Apa yang dipastikan oleh selisih angka Distinct dan Unique tersebut sebelum membangun relasi 1:*?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Column Distribution & Profile — Distinct vs Unique Key Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The column contains 150 hidden null rows ignored by the 0% Empty metric. | **ID:** Kolom tersebut memuat 150 baris kosong tersembunyi yang terlewat oleh metrik 0% Empty.
  - _Rationale EN_: Empty specifically reports nulls and empty strings; the Distinct vs Unique gap reflects duplicated non-null values.
  - _Rationale ID_: Empty sudah menghitung nilai kosong/null; selisih Distinct dan Unique menunjukkan adanya duplikasi nilai.
- [   ] `opt_1`: **EN:** 9,700 rows failed UTF-8 character encoding and must be dropped from the table. | **ID:** 9.700 baris gagal dalam pengodean karakter UTF-8 dan harus dihapus dari tabel.
  - _Rationale EN_: Unique counts non-duplicated values, not encoding errors (which appear under Error in Column Quality).
  - _Rationale ID_: Unique mengukur nilai tunggal tak berulang, bukan galat pengodean karakter.
- [   ] `opt_2`: **EN:** The column is already 100% unique and ready for a strict one-to-many primary key. | **ID:** Kolom sudah 100% unik dan siap dipakai sebagai primary key relasi satu-ke-banyak yang ketat.
  - _Rationale EN_: A strict primary key on 10,000 rows requires Distinct = 10,000 and Unique = 10,000.
  - _Rationale ID_: Primary key ketat pada 10.000 baris mensyaratkan Distinct = 10.000 dan Unique = 10.000.
- [KEY] `opt_3`: **EN:** 150 CustomerIDs appear multiple times, requiring deduplication. | **ID:** Terdapat 150 CustomerID ganda yang perlu dideduplikasi.
  - _Rationale EN_: Correct: In Power Query, Unique counts values occurring strictly once; 9,850 Distinct vs 9,700 Unique proves 150 IDs appear 2+ times.
  - _Rationale ID_: Benar: Unique menghitung nilai yang muncul tepat satu kali; selisih dengan Distinct membuktikan terdapat 150 ID yang terduplikasi.

- **Explanation (EN)**: In Power Query profiling, Distinct counts total different values (e.g., {A, A, B} -> Distinct 2), whereas Unique counts values appearing only once ({A, A, B} -> Unique 1). Matching Distinct = Unique = Row Count confirms key uniqueness.
- **Explanation (ID)**: Dalam profiling Power Query, Distinct menghitung jumlah nilai berbeda, sedangkan Unique menghitung nilai yang hanya muncul tepat satu kali. Kunci primer yang bersih memiliki nilai Distinct = Unique = jumlah baris.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0016 — elicitation | L3 (Analyze / analytical)

- **EN Stem**: An analyst connects Power Query to a 60M-row SQL Server `Ledger` table, adds an Index column (`Table.AddIndexColumn`), splits a note field by delimiter, and finally filters `FiscalYear = 2026` (leaving 900,000 rows). Refresh takes 42 minutes because "View Native Query" grays out on the Index step. How should the analyst reorder the steps?
- **ID Stem**: Seorang analis menghubungkan Power Query ke tabel SQL Server `Ledger` berisi 60 juta baris, menambah kolom Index (`Table.AddIndexColumn`), memecah kolom catatan, lalu baru menyaring `FiscalYear = 2026` (menyisakan 900.000 baris). Refresh memakan 42 menit karena "View Native Query" mati sejak langkah Index. Bagaimana analis harus mengurutkan ulang langkahnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query Folding — Step Ordering & Upstream Predicate Pushdown | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Convert the `FiscalYear` column data type from integer to text before filtering. | **ID:** Ubah tipe data kolom `FiscalYear` dari bilangan bulat menjadi teks sebelum menyaring.
  - _Rationale EN_: Altering types unnecessarily before filtering can break index usage or folding without fixing the late Index placement.
  - _Rationale ID_: Mengubah tipe data sebelum filter tidak mengatasi hilangnya query folding akibat langkah Index di awal.
- [   ] `opt_1`: **EN:** Delete the `FiscalYear = 2026` filter in Power Query and hide older years using a DAX report-level visual filter. | **ID:** Hapus filter `FiscalYear = 2026` di Power Query lalu sembunyikan tahun lama memakai filter visual laporan DAX.
  - _Rationale EN_: Importing all 60M rows into VertiPaq wastes refresh time and RAM when historical rows are unwanted.
  - _Rationale ID_: Mengimpor 60 juta baris ke memori VertiPaq memboroskan waktu refresh dan RAM padahal baris lama tidak diperlukan.
- [KEY] `opt_2`: **EN:** Move `FiscalYear = 2026` filter and column selection ahead of `Table.AddIndexColumn`. | **ID:** Pindahkan filter `FiscalYear = 2026` dan pilih kolom sebelum `Table.AddIndexColumn`.
  - _Rationale EN_: Correct: Pushing foldable filters and column pruning ahead of non-foldable steps ensures SQL Server sends only the 900K target rows.
  - _Rationale ID_: Benar: Menaruh filter dan pemangkasan kolom yang dapat di-fold sebelum langkah non-foldable membuat SQL Server hanya mengirim 900 ribu baris.
- [   ] `opt_3`: **EN:** Add a `Table.Buffer` step directly after `Sql.Database` before any filter executes. | **ID:** Tambahkan langkah `Table.Buffer` tepat setelah `Sql.Database` sebelum filter mana pun dijalankan.
  - _Rationale EN_: `Table.Buffer` immediately breaks query folding and loads all 60M rows into mashup memory.
  - _Rationale ID_: `Table.Buffer` langsung memutus query folding dan menarik seluruh 60 juta baris ke memori lokal.

- **Explanation (EN)**: Once a non-foldable step (like `Table.AddIndexColumn` or complex text splits) executes, all subsequent steps evaluate locally in the mashup engine. Placing foldable `SelectRows`/`SelectColumns` steps first keeps upstream SQL pushdown active.
- **Explanation (ID)**: Begitu langkah non-foldable berjalan, langkah sesudahnya diproses lokal oleh mashup engine. Menempatkan penyaringan baris dan pemilihan kolom lebih awal memaksimalkan pushdown SQL.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0017 — elicitation | L4 (Evaluate / situational_judgment)

- **EN Stem**: A BI engineer configures Incremental Refresh (`RangeStart`/`RangeEnd`) on a PostgreSQL clickstream table, but Power BI warns "Unable to confirm if the M query can be folded" because an upstream M step invokes a custom regex text parser. How should the engineer restore full folding for partitioned incremental loads?
- **ID Stem**: Insinyur BI mengatur Incremental Refresh (`RangeStart`/`RangeEnd`) pada tabel clickstream PostgreSQL, tetapi Power BI memperingatkan query tidak dapat di-fold karena langkah M sebelumnya memanggil pengurai teks regex kustom. Bagaimana insinyur memulihkan query folding penuh untuk pemuatan partisi inkremental?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Incremental Query Folding — Database Views & Native Pushdown | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Export the PostgreSQL table to daily Excel spreadsheets stored on OneDrive. | **ID:** Ekspor tabel PostgreSQL ke spreadsheet Excel harian yang disimpan di OneDrive.
  - _Rationale EN_: Dumping large clickstream logs to Excel breaks row limits and loses database partition pushdown.
  - _Rationale ID_: Mengekspor data clickstream ke Excel terbentur batas baris serta menghilangkan pushdown basis data.
- [KEY] `opt_1`: **EN:** Move regex parsing into a PostgreSQL view before `RangeStart`/`RangeEnd` filtering. | **ID:** Pindahkan penguraian regex ke view PostgreSQL sebelum filter `RangeStart`/`RangeEnd`.
  - _Rationale EN_: Correct: Offloading custom string parsing to PostgreSQL lets Power Query fold the `RangeStart`/`RangeEnd` date predicates natively into SQL.
  - _Rationale ID_: Benar: Memindahkan logika regex ke view PostgreSQL membuat Power Query dapat melakukan query folding atas filter tanggal inkremental.
- [   ] `opt_2`: **EN:** Ignore the folding warning because Incremental Refresh skips date filtering when folding breaks. | **ID:** Abaikan peringatan folding karena Incremental Refresh otomatis melewati filter tanggal bila folding putus.
  - _Rationale EN_: Without folding, Power BI pulls the entire historical table for every single incremental partition, causing severe slowdowns.
  - _Rationale ID_: Tanpa folding, Power BI menarik seluruh tabel historis berulang kali untuk setiap partisi sehingga refresh melambat drastis.
- [   ] `opt_3`: **EN:** Replace `Value.NativeQuery` SQL filters with a local Python script step inside Power Query. | **ID:** Ganti filter SQL dengan langkah skrip Python lokal di dalam Power Query.
  - _Rationale EN_: Python/R steps in Power Query never fold, lack gateway support in many setups, and break incremental partition pushdown.
  - _Rationale ID_: Langkah skrip Python di Power Query tidak pernah mengalami folding dan memutus pushdown partisi inkremental.

- **Explanation (EN)**: Incremental Refresh relies on query folding so each partition fetches only its `RangeStart <= date < RangeEnd` slice. Offloading non-foldable transformations to database views restores clean SQL folding.
- **Explanation (ID)**: Incremental Refresh bergantung pada query folding agar tiap partisi hanya mengambil irisan tanggalnya. Memindahkan transformasi non-foldable ke view basis data menjaga folding tetap aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0018 — elicitation | L1 (Understand / conceptual)

- **EN Stem**: An analyst receives three monthly POS transaction CSVs (`Jan_Sales`, `Feb_Sales`, `Mar_Sales`) with identical columns, plus a `ProductLookup` table mapping `SKU` to `Brand`. Which pair of Power Query operations builds a single Q1 fact table enriched with `Brand`?
- **ID Stem**: Seorang analis menerima tiga CSV transaksi kasir bulanan (`Jan_Sales`, `Feb_Sales`, `Mar_Sales`) berkolom identik, ditambah tabel `ProductLookup` yang memetakan `SKU` ke `Brand`. Pasangan operasi Power Query mana yang membentuk satu tabel fakta Q1 lengkap dengan kolom `Brand`?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Power Query Transformations — Append Unions vs Merge Joins | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Append the three monthly sales tables vertically, then Merge with `ProductLookup` on `SKU` to expand `Brand`. | **ID:** Lakukan Append ketiga tabel penjualan secara vertikal, lalu Merge dengan `ProductLookup` pada `SKU` untuk memperluas kolom `Brand`.
  - _Rationale EN_: Correct: Append unions same-schema monthly rows into one table, and Merge joins lookup columns horizontally on the shared key.
  - _Rationale ID_: Benar: Append menumpuk baris bulanan berkolom sama secara vertikal, lalu Merge menggabungkan kolom referensi secara horizontal via kunci `SKU`.
- [   ] `opt_1`: **EN:** Merge `Jan_Sales`, `Feb_Sales`, and `Mar_Sales` side-by-side, then Append `ProductLookup` rows underneath. | **ID:** Lakukan Merge `Jan_Sales`, `Feb_Sales`, dan `Mar_Sales` secara menyamping, lalu Append baris `ProductLookup` di bawahnya.
  - _Rationale EN_: Merging monthly tables duplicates columns sideways and appending lookup rows mixes entities inside one table.
  - _Rationale ID_: Merge antar-bulan menggandakan kolom ke samping dan Append tabel referensi mencampurkan entitas yang berbeda skema.
- [   ] `opt_2`: **EN:** Use Transpose on all three monthly files and Cross-Join with `ProductLookup`. | **ID:** Gunakan Transpose pada ketiga berkas bulanan lalu Cross-Join dengan `ProductLookup`.
  - _Rationale EN_: Transposing flips rows into columns and Cross-Join creates a Cartesian explosion rather than key matching.
  - _Rationale ID_: Transpose membalik baris menjadi kolom dan Cross-Join menghasilkan perkalian Kartesian yang keliru.
- [   ] `opt_3`: **EN:** Group By `SKU` across January only and Unpivot `Feb_Sales` headers. | **ID:** Lakukan Group By `SKU` pada Januari saja lalu Unpivot judul kolom `Feb_Sales`.
  - _Rationale EN_: Grouping collapses transaction granularity and unpivoting does not combine three identically structured tables.
  - _Rationale ID_: Group By menghilangkan detail transaksi dan Unpivot tidak menggabungkan tiga tabel berstruktur identik.

- **Explanation (EN)**: In Power Query, Append Queries performs a vertical row union across structurally similar tables, whereas Merge Queries performs a relational horizontal join on matching key columns.
- **Explanation (ID)**: Di Power Query, Append Queries menggabungkan baris secara vertikal (UNION ALL), sedangkan Merge Queries menggabungkan kolom dari tabel lain secara horizontal berdasarkan kunci pencocokan (JOIN).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0019 — elicitation | L2 (Apply / analytical)

- **EN Stem**: Total sales in a Power BI matrix omit $42,000 when sliced by `DimProduct[Category]`, showing a `(Blank)` category row caused by orphan `ProductID` values in `FactOrders`. Before reporting the missing SKUs to ERP maintainers, which Power Query Merge join kind isolates strictly the unmatched `FactOrders` rows?
- **ID Stem**: Total penjualan di matriks Power BI menyisakan $42.000 pada baris `(Blank)` saat diiris oleh `DimProduct[Category]` akibat `ProductID` yatim di `FactOrders`. Sebelum melapor ke pengelola ERP, jenis Merge join Power Query mana yang hanya menampilkan baris `FactOrders` tanpa pasangan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Relational Join Kinds — Left Anti Orphan Key Detection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Inner join between `FactOrders` and `DimProduct` on `ProductID`. | **ID:** Inner join antara `FactOrders` dan `DimProduct` berdasarkan `ProductID`.
  - _Rationale EN_: Inner join keeps only matched rows and discards the very orphan `ProductID` records you need to inspect.
  - _Rationale ID_: Inner join hanya mempertahankan baris yang cocok dan justru membuang catatan `ProductID` yatim.
- [   ] `opt_1`: **EN:** Right Outer join with `FactOrders` on top and `DimProduct` on bottom. | **ID:** Right Outer join dengan `FactOrders` di atas dan `DimProduct` di bawah.
  - _Rationale EN_: Right Outer keeps all `DimProduct` rows including unsold products while dropping unmatched `FactOrders` rows.
  - _Rationale ID_: Right Outer mempertahankan seluruh baris `DimProduct` dan justru membuang baris `FactOrders` yang tidak cocok.
- [   ] `opt_2`: **EN:** Full Outer join sorted alphabetically by `OrderDate`. | **ID:** Full Outer join yang diurutkan alfabetis berdasarkan `OrderDate`.
  - _Rationale EN_: Full Outer retains all matched and unmatched rows from both tables rather than isolating strictly the orphan transactions.
  - _Rationale ID_: Full Outer menampilkan seluruh baris cocok maupun tak cocok dari kedua tabel tanpa mengisolasi baris yatim saja.
- [KEY] `opt_3`: **EN:** Left Anti join (`FactOrders` left, `DimProduct` right). | **ID:** Left Anti join (`FactOrders` kiri, `DimProduct` kanan).
  - _Rationale EN_: Correct: Left Anti returns exclusively rows from the left table (`FactOrders`) that have zero matching keys in the right table (`DimProduct`).
  - _Rationale ID_: Benar: Left Anti mengembalikan khusus baris tabel kiri (`FactOrders`) yang tidak memiliki pasangan kunci di tabel kanan (`DimProduct`).

- **Explanation (EN)**: Power Query supports six join kinds; Left Anti (`rows only in first`) isolates orphan transactions in a fact table lacking corresponding dimension keys.
- **Explanation (ID)**: Power Query menyediakan enam jenis join; Left Anti (`hanya baris di tabel pertama`) secara tepat menyaring transaksi yatim yang kuncinya absen dari tabel dimensi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0020 — elicitation | L3 (Analyze / situational_judgment)

- **EN Stem**: An analyst merges a sensitive internal SQL Payroll table (set to Private) with a public web currency exchange table (set to Public) inside one Power Query fold and hits `Formula.Firewall: Query references other queries or steps, so it may not directly access a data source`. How should the analyst resolve this securely in an enterprise model?
- **ID Stem**: Seorang analis menggabungkan tabel Payroll SQL internal yang sensitif (disetel Private) dengan tabel kurs web publik (disetel Public) dalam satu kueri Power Query hingga muncul galat `Formula.Firewall`. Bagaimana analis menyelesaikan galat ini secara aman pada model perusahaan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Mashup Privacy Boundaries — Formula.Firewall Safe Resolution | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Change the sensitive internal Payroll SQL Server privacy level to Public. | **ID:** Ubah tingkat privasi SQL Server Payroll internal yang sensitif menjadi Public.
  - _Rationale EN_: Mislabeling Private payroll data as Public permits combining and forwarding sensitive predicates externally.
  - _Rationale ID_: Menurunkan label data Payroll rahasia menjadi Public membuka risiko penggabungan data sensitif ke sumber luar.
- [   ] `opt_1`: **EN:** Delete all `Table.NestedJoin` merge steps and paste payroll amounts manually into Excel. | **ID:** Hapus seluruh langkah `Table.NestedJoin` lalu salin tempel nilai gaji secara manual ke Excel.
  - _Rationale EN_: Manual copy-pasting destroys automated refresh and introduces human error.
  - _Rationale ID_: Salin tempel manual memutus otomasi refresh dan rentan kesalahan manusia.
- [KEY] `opt_2`: **EN:** Stage public currency rates in a separate Dataflow/query instead of ignoring privacy globally. | **ID:** Tahapkan kurs publik lewat Dataflow/kueri terpisah alih-alih mematikan privasi global.
  - _Rationale EN_: Correct: Isolating external public ingestion before merging or assigning verified Organizational trust avoids leaking SQL filter literals to public endpoints.
  - _Rationale ID_: Benar: Memisahkan penyerapan data publik di kueri/Dataflow terpisah menjaga agar parameter kueri SQL internal tidak terkirim ke situs web publik.
- [   ] `opt_3`: **EN:** Set "Always ignore Privacy Level settings" globally across all tenant gateways without review. | **ID:** Aktifkan "Always ignore Privacy Level settings" secara global di seluruh gateway tenant tanpa peninjauan.
  - _Rationale EN_: Blindly ignoring privacy levels lets Power Query fold Private SQL keys inside outbound HTTP requests to untrusted web APIs.
  - _Rationale ID_: Mengabaikan tingkat privasi secara global berisiko membocorkan kunci SQL rahasia melalui kueri HTTP ke situs publik.

- **Explanation (EN)**: Power Query Privacy Levels protect against inadvertent data leakage during query folding across trust boundaries. Resolving `Formula.Firewall` securely uses intermediate Dataflows or verified privacy boundaries rather than blindly disabling tenant privacy.
- **Explanation (ID)**: Privacy Levels di Power Query mencegah kebocoran data internal saat folding lintas sumber. Penanganan aman dilakukan dengan memisahkan staging/Dataflow sumber eksternal, bukan mematikan kontrol privasi sembarangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0021 — elicitation | L2 (Apply / situational_judgment)

- **EN Stem**: Developers author reports against `dev-sql.corp.local / Sales_DEV`, but every time they promote the `.pbix` to the Production workspace they manually edit six M queries inside Power Query Editor to point to `prod-sql.corp.local / Sales_PROD`. How should connection configuration be redesigned?
- **ID Stem**: Pengembang menyusun laporan terhadap `dev-sql.corp.local / Sales_DEV`, tetapi tiap kali mempromosikan `.pbix` ke ruang kerja Produksi mereka harus menyunting enam kueri M secara manual agar menunjuk ke `prod-sql.corp.local / Sales_PROD`. Bagaimana konfigurasi koneksi harus dirancang ulang?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Power Query Parameters — Environment-Agnostic Data Sources | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Duplicate every query into `Sales_DEV` and `Sales_PROD` tables inside the same semantic model. | **ID:** Gandakan setiap kueri menjadi tabel `Sales_DEV` dan `Sales_PROD` di dalam model semantik yang sama.
  - _Rationale EN_: Loading duplicate Dev and Prod tables bloats model size and confuses report bindings.
  - _Rationale ID_: Memuat tabel ganda Dev dan Prod membesarkan ukuran model secara sia-sia dan membingungkan visual.
- [KEY] `opt_1`: **EN:** Bind Power Query parameters (`pServer`, `pDatabase`) inside `Sql.Database`. | **ID:** Ikat parameter Power Query (`pServer`, `pDatabase`) pada `Sql.Database`.
  - _Rationale EN_: Correct: Parameterized connection strings let admins switch Dev/Test/Prod values in Dataset Settings or Deployment Pipeline rules without opening `.pbix` files.
  - _Rationale ID_: Benar: Koneksi berparameter memungkinkan admin mengganti tujuan Dev/Test/Prod melalui pengaturan dataset atau Deployment Pipeline tanpa menyunting berkas `.pbix`.
- [   ] `opt_2`: **EN:** Hardcode `prod-sql.corp.local` inside all six M scripts while developing on production data directly. | **ID:** Tanamkan `prod-sql.corp.local` di keenam skrip M sambil mengembangkan laporan langsung di atas data produksi.
  - _Rationale EN_: Developing and testing unverified transformations directly against production databases risks locking live ERP workloads.
  - _Rationale ID_: Menguji kueri mentah langsung ke basis data produksi berisiko membebani dan mengunci sistem operasional.
- [   ] `opt_3`: **EN:** Store the server name inside a DAX measure. | **ID:** Simpan nama server di dalam measure DAX.
  - _Rationale EN_: DAX measures evaluate inside the loaded semantic model and cannot dynamically redirect Power Query `Sql.Database` ingestion.
  - _Rationale ID_: Measure DAX hanya berjalan setelah data dimuat dan tidak dapat mengarahkan koneksi sumber Power Query.

- **Explanation (EN)**: Power Query parameters bound to `Sql.Database(pServer, pDatabase)` allow zero-code switching across Dev, Test, and Prod via Power BI Service dataset settings or Deployment Pipeline parameter rules.
- **Explanation (ID)**: Parameter Power Query yang diikat ke fungsi konektor memungkinkan perpindahan mulus antara basis data Dev, Test, dan Prod melalui pengaturan layanan cloud atau aturan Deployment Pipeline.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0022 — elicitation | L3 (Analyze / analytical)

- **EN Stem**: Nightly Power BI Service refresh fails with `Expression.Error: The column 'UnitCost_USD' of the table wasn't found` after the upstream warehouse team renamed the view column to `Unit_Cost_Amount`. Where did the failure originate and what is the cleanest fix?
- **ID Stem**: Refresh malam hari di Power BI Service gagal dengan galat `Expression.Error: The column 'UnitCost_USD' of the table wasn't found` setelah tim gudang data mengganti nama kolom view menjadi `Unit_Cost_Amount`. Dari mana galat berasal dan apa perbaikan paling bersih?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Power Query Troubleshooting — Upstream Schema Drift Handling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Update the Power Query `Changed Type` / `SelectColumns` step or restore the view alias. | **ID:** Perbarui langkah `Changed Type` / `SelectColumns` Power Query atau pulihkan alias view.
  - _Rationale EN_: Correct: Hardcoded column references inside early Applied Steps break when source schema names drift; refreshing the step or restoring a stable view alias fixes it cleanly.
  - _Rationale ID_: Benar: Referensi nama kolom statis di Applied Steps patah saat skema sumber berubah; menyelaraskan langkah M atau alias view memulihkan refresh.
- [   ] `opt_1`: **EN:** The DAX `SUM` measure broke because DAX enforces strict upstream SQL column naming without Power Query. | **ID:** Measure DAX `SUM` rusak karena DAX memaksakan nama kolom SQL hulu secara langsung tanpa Power Query.
  - _Rationale EN_: DAX queries the semantic model column names output by Power Query; the `Expression.Error` specifically originates inside M mashup evaluation.
  - _Rationale ID_: DAX hanya membaca kolom keluaran Power Query; pesan `Expression.Error` berasal spesifik dari mesin M Power Query.
- [   ] `opt_2`: **EN:** The On-Premises Data Gateway blocks columns containing underscores during SSL handshakes. | **ID:** On-Premises Data Gateway memblokir kolom yang mengandung garis bawah saat jabat tangan SSL.
  - _Rationale EN_: Gateways transfer valid SQL identifiers regardless of underscores.
  - _Rationale ID_: Gateway meneruskan nama kolom SQL bertanda garis bawah secara normal.
- [   ] `opt_3`: **EN:** Power BI Pro licenses restrict semantic models to 15 columns per SQL table. | **ID:** Lisensi Power BI Pro membatasi model semantik maksimal 15 kolom per tabel SQL.
  - _Rationale EN_: Pro imposes dataset size limits (1 GB), not a 15-column per-table limit.
  - _Rationale ID_: Pro membatasi ukuran model (1 GB), bukan membatasi jumlah kolom menjadi 15 per tabel.

- **Explanation (EN)**: `Expression.Error: The column ... wasn't found` is a Power Query M schema-drift failure where a hardcoded step (`TransformColumnTypes`, `SelectColumns`, `RenameColumns`) looks for an old column name removed upstream.
- **Explanation (ID)**: `Expression.Error: The column ... wasn't found` terjadi di Power Query ketika langkah transformasi statis mencari nama kolom lama yang sudah diubah di sumber data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0023 — elicitation | L2 (Apply / situational_judgment)

- **EN Stem**: Finance uploads a monthly budget workbook structured with `Department` and `AccountCode` followed by 12 wide month columns (`2026-01` through `2026-12`), and plans to append `2027-01` next year. Which Power Query transformation normalizes the months into `Period` and `BudgetAmount` rows while remaining resilient when `2027-01` arrives?
- **ID Stem**: Bagian keuangan mengunggah buku kerja anggaran bulanan berisi `Department` dan `AccountCode` diikuti 12 kolom bulan melebar (`2026-01` hingga `2026-12`), dan berencana menambah kolom `2027-01` tahun depan. Transformasi Power Query mana yang menormalkan bulan ke baris `Period` dan `BudgetAmount` sekaligus tetap aman saat `2027-01` muncul?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Data Shaping — Resilient Unpivot Other Columns Normalization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Select only `2026-01` through `2026-12` and apply "Pivot Column" on `AccountCode`. | **ID:** Pilih hanya `2026-01` hingga `2026-12` lalu terapkan "Pivot Column" pada `AccountCode`.
  - _Rationale EN_: Pivoting widens tables further instead of normalizing horizontal periods into vertical rows.
  - _Rationale ID_: Pivot justru memperlebar kolom, bukan menormalkan periode horizontal menjadi baris vertikal.
- [   ] `opt_1`: **EN:** Select the 12 explicit `2026-*` columns and apply "Unpivot Only Selected Columns". | **ID:** Pilih 12 kolom `2026-*` secara eksplisit lalu terapkan "Unpivot Only Selected Columns".
  - _Rationale EN_: Hardcoding the 12 `2026-*` columns breaks resilience because `2027-01` would remain unpivoted sideways next year.
  - _Rationale ID_: Memilih 12 kolom tahun 2026 secara eksplisit membuat kolom `2027-01` tertinggal melebar saat ditambahkan tahun depan.
- [   ] `opt_2`: **EN:** Keep all 12 wide month columns and write 12 separate DAX `SUM` measures concatenated via `UNION`. | **ID:** Biarkan ke-12 kolom bulan melebar lalu tulis 12 measure DAX `SUM` terpisah yang digabung dengan `UNION`.
  - _Rationale EN_: Wide crosstab schemas prevent clean time-intelligence slicing across a `DimDate` relationship.
  - _Rationale ID_: Skema melebar menghalangi penyaringan time-intelligence standar melalui relasi `DimDate`.
- [KEY] `opt_3`: **EN:** Select `Department` and `AccountCode`, then apply "Unpivot Other Columns". | **ID:** Pilih `Department` dan `AccountCode`, lalu jalankan "Unpivot Other Columns".
  - _Rationale EN_: Correct: Unpivot Other Columns explicitly locks identifier keys (`Table.UnpivotOtherColumns`) so any new month columns added later unpivot automatically.
  - _Rationale ID_: Benar: Unpivot Other Columns mengunci kolom kunci sehingga kolom bulan baru yang muncul di masa depan otomatis ikut ter-unpivot.

- **Explanation (EN)**: `Table.UnpivotOtherColumns` anchors stable key columns and automatically normalizes all existing and future period columns into tidy Attribute/Value rows ideal for star-schema fact tables.
- **Explanation (ID)**: `Table.UnpivotOtherColumns` mengunci kolom identitas utama dan secara otomatis menormalkan kolom periode yang ada maupun baru di masa depan menjadi struktur baris rapi bagi tabel fakta.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0024 — analysis_design | L1 (Understand / conceptual)

- **EN Stem**: An imported OLTP source splits product attributes across four chained tables: `Product -> Subcategory -> Category -> BrandOwner`. Keeping all four separate in the Power BI model creates cluttered field lists and longer join chains. How should the modeler reshape these dimensions for optimal VertiPaq star-schema design?
- **ID Stem**: Sumber OLTP memisahkan atribut produk ke empat tabel berantai: `Product -> Subcategory -> Category -> BrandOwner`. Membiarkan keempatnya terpisah di model Power BI memperumit daftar kolom dan rantai join. Bagaimana pemodel harus menata ulang dimensi ini untuk desain star schema VertiPaq yang optimal?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Dimensional Modeling — Flattening Snowflakes into Star Schemas | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Copy `FactSales` transaction rows four times, once for each product hierarchy level. | **ID:** Salin baris transaksi `FactSales` sebanyak empat kali untuk masing-masing tingkat hierarki produk.
  - _Rationale EN_: Duplicating fact tables inflates storage and causes double-counting.
  - _Rationale ID_: Menggandakan tabel fakta memboroskan memori dan menyebabkan perhitungan ganda.
- [   ] `opt_1`: **EN:** Merge all 50 columns of `DimProduct`, `DimCustomer`, and `DimStore` directly into `FactSales` as one flat wide table. | **ID:** Gabungkan seluruh 50 kolom `DimProduct`, `DimCustomer`, dan `DimStore` langsung ke `FactSales` sebagai satu tabel datar tunggal.
  - _Rationale EN_: Denormalizing large descriptive strings into millions of fact rows balloons dictionary/data size and breaks multi-fact conformity.
  - _Rationale ID_: Menyisipkan puluhan kolom teks dimensi ke jutaan baris fakta membengkakkan ukuran memori dan memutus kesesuaian antarfakta.
- [KEY] `opt_2`: **EN:** Merge `Subcategory`, `Category`, and `BrandOwner` into one denormalized `DimProduct` dimension in Power Query. | **ID:** Gabungkan `Subcategory`, `Category`, dan `BrandOwner` menjadi satu dimensi `DimProduct` terdenormalisasi di Power Query.
  - _Rationale EN_: Correct: Flattening hierarchical lookup levels into one `DimProduct` table reduces VertiPaq relationship hops and simplifies user hierarchies.
  - _Rationale ID_: Benar: Menyatukan tingkat hierarki ke dalam satu `DimProduct` mengurangi lompatan relasi VertiPaq dan merapikan hierarki visual.
- [   ] `opt_3`: **EN:** Enable bidirectional cross-filtering across all four snowflake tables simultaneously. | **ID:** Aktifkan penyaringan silang dua arah pada keempat tabel snowflake secara bersamaan.
  - _Rationale EN_: Adding bidirectional filters onto snowflake chains raises ambiguity and scan overhead instead of simplifying the star schema.
  - _Rationale ID_: Menambah filter dua arah pada rantai snowflake justru menambah beban pindai dan risiko ambiguitas.

- **Explanation (EN)**: Star schema best practice in Power BI merges snowflake dimension levels into wide, clean Dimension tables (`DimProduct`) connected via single-direction 1:* relationships to narrow Fact tables.
- **Explanation (ID)**: Praktik terbaik star schema di Power BI menggabungkan tabel dimensi bertingkat (snowflake) menjadi satu tabel Dimensi utuh yang terhubung searah 1:* ke tabel Fakta.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0025 — analysis_design | L3 (Analyze / situational_judgment)

- **EN Stem**: A banking model links `FactLoans` and `FactDeposits` directly to each other via a many-to-many bidirectional relationship on `CustomerID`, triggering ambiguous filter paths when `DimBranch` also slices both facts. What modeling pattern eliminates the ambiguity cleanly?
- **ID Stem**: Model perbankan menghubungkan `FactLoans` dan `FactDeposits` secara langsung lewat relasi many-to-many dua arah pada `CustomerID`, memicu jalur filter ambigu saat `DimBranch` juga mengiris kedua fakta. Pola pemodelan mana yang menghilangkan ambiguitas ini secara bersih?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Relationship Cardinality — Conformed Dimensions Over M:M Fact Links | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Append `FactLoans` and `FactDeposits` rows while duplicating loan balances onto every deposit row. | **ID:** Gabungkan baris `FactLoans` dan `FactDeposits` sambil menggandakan saldo pinjaman ke tiap baris simpanan.
  - _Rationale EN_: Duplicating loan balances across deposit rows causes severe double-counting errors.
  - _Rationale ID_: Menggandakan saldo pinjaman ke baris simpanan menyebabkan perhitungan ganda yang fatal.
- [KEY] `opt_1`: **EN:** Create a shared `DimCustomer` linking 1:* single-direction to both fact tables. | **ID:** Buat `DimCustomer` bersama dengan relasi 1:* searah ke kedua tabel fakta.
  - _Rationale EN_: Correct: A conformed dimension with unique keys isolates the two fact tables while propagating single-direction 1:* filters deterministically.
  - _Rationale ID_: Benar: Dimensi terkonformasi berkunci unik memisahkan kedua tabel fakta dan mengalirkan filter 1:* searah tanpa ambiguitas.
- [   ] `opt_2`: **EN:** Keep the many-to-many link and remove `DimBranch` links. | **ID:** Pertahankan tautan many-to-many dan hapus relasi `DimBranch`.
  - _Rationale EN_: Dropping `DimBranch` relationships breaks branch slicing instead of fixing fact-to-fact design.
  - _Rationale ID_: Menghapus relasi `DimBranch` menghilangkan kemampuan analisis per cabang alih-alih memperbaiki desain.
- [   ] `opt_3`: **EN:** Use `CROSSFILTER(..., Both)` inside every DAX measure on top of the many-to-many link. | **ID:** Gunakan `CROSSFILTER(..., Both)` di dalam setiap measure DAX di atas tautan many-to-many.
  - _Rationale EN_: Forcing bidirectional propagation across an M:M fact-to-fact join compounds performance degradation and unexpected totals.
  - _Rationale ID_: Memaksa penyebaran dua arah pada relasi fakta-ke-fakta M:M memperburuk performa dan memicu total yang rancu.

- **Explanation (EN)**: Fact tables should never join directly via many-to-many links. Shared conformed dimensions (`DimCustomer`, `DimDate`) or bridge tables enforce unambiguous single-direction 1:* star filtering.
- **Explanation (ID)**: Tabel fakta tidak boleh dihubungkan langsung dengan relasi many-to-many. Dimensi terkonformasi bersama atau tabel jembatan menjaga jalur penyaringan 1:* searah tetap deterministik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0026 — analysis_design | L2 (Apply / situational_judgment)

- **EN Stem**: `FactSales` stores both `OrderDate` and `ShipDate`. In Model view, `FactSales[OrderDate]` has a solid active relationship to `DimDate[Date]`, while `FactSales[ShipDate]` has a dashed inactive relationship to `DimDate[Date]`. How should the analyst calculate `Shipped Sales` without duplicating `DimDate`?
- **ID Stem**: `FactSales` menyimpan kolom `OrderDate` dan `ShipDate`. Di Model view, `FactSales[OrderDate]` memiliki relasi aktif bergaris tegas ke `DimDate[Date]`, sedangkan `FactSales[ShipDate]` memiliki relasi non-aktif bergaris putus ke `DimDate[Date]`. Bagaimana analis menghitung `Shipped Sales` tanpa menggandakan `DimDate`?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Role-Playing Dimensions — Inactive Relationships & USERELATIONSHIP | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Write `CALCULATE([Total Sales], USERELATIONSHIP(FactSales[ShipDate], DimDate[Date]))`. | **ID:** Tulis `CALCULATE([Total Sales], USERELATIONSHIP(FactSales[ShipDate], DimDate[Date]))`.
  - _Rationale EN_: Correct: `USERELATIONSHIP` temporarily activates the inactive `ShipDate` link during measure evaluation and deactivates `OrderDate` for that calculation.
  - _Rationale ID_: Benar: `USERELATIONSHIP` mengaktifkan sementara jalur `ShipDate` selama evaluasi `CALCULATE` tanpa perlu menduplikasi tabel kalender.
- [   ] `opt_1`: **EN:** Mark both `OrderDate` and `ShipDate` relationships Active simultaneously in Model view. | **ID:** Tandai kedua relasi `OrderDate` dan `ShipDate` menjadi Aktif secara bersamaan di Model view.
  - _Rationale EN_: Power BI forbids two active paths between the same pair of tables due to filter ambiguity.
  - _Rationale ID_: Power BI melarang dua relasi aktif sekaligus antara dua tabel yang sama karena menimbulkan ambiguitas jalur filter.
- [   ] `opt_2`: **EN:** Use `RELATED(FactSales[ShipDate])` inside a `SUMX` measure. | **ID:** Gunakan `RELATED(FactSales[ShipDate])` di dalam measure `SUMX`.
  - _Rationale EN_: `RELATED` follows active many-to-one links to retrieve lookup columns and cannot switch an inactive relationship.
  - _Rationale ID_: `RELATED` hanya membaca kolom dari relasi aktif sisi-1 dan tidak dapat mengaktifkan relasi non-aktif.
- [   ] `opt_3`: **EN:** Create a bidirectional filter between `FactSales` and `DimDate` so Power BI chooses `ShipDate` automatically. | **ID:** Buat filter dua arah antara `FactSales` dan `DimDate` agar Power BI otomatis memilih `ShipDate`.
  - _Rationale EN_: Cross-filter direction does not activate a dashed inactive relationship.
  - _Rationale ID_: Arah filter dua arah tidak mengaktifkan relasi non-aktif bergaris putus.

- **Explanation (EN)**: When multiple date columns relate to a single `DimDate`, one link is active and secondary links remain inactive, activated on demand inside `CALCULATE` using `USERELATIONSHIP`.
- **Explanation (ID)**: Saat beberapa kolom tanggal merujuk satu `DimDate`, hanya satu relasi yang aktif dan sisanya non-aktif untuk dipanggil sesuai kebutuhan lewat `USERELATIONSHIP` di dalam `CALCULATE`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0027 — analysis_design | L1 (Understand / conceptual)

- **EN Stem**: A model joins `FactOrders[OrderDateKey]` (YYYYMMDD integer) to `DimDate[DateKey]` (integer) instead of joining directly on the `Date` column. When the analyst plots `SAMEPERIODLASTYEAR(DimDate[FullDate])` on a matrix, prior-year values appear blank until `DimDate` is marked as a Date Table. Why does marking `DimDate` fix the calculation?
- **ID Stem**: Model menghubungkan `FactOrders[OrderDateKey]` (bilangan bulat YYYYMMDD) ke `DimDate[DateKey]` (integer), bukan langsung pada kolom `Date`. Saat analis menaruh `SAMEPERIODLASTYEAR(DimDate[FullDate])` di matriks, nilai tahun lalu kosong hingga `DimDate` ditandai sebagai Date Table. Mengapa penandaan Date Table memperbaiki perhitungan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Time Intelligence — Mark as Date Table & Surrogate Key Rules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Converting integer `DateKey` columns inside `FactOrders` into UTC timestamps via metadata. | **ID:** Mengubah kolom integer `DateKey` di dalam `FactOrders` menjadi stempel waktu UTC otomatis.
  - _Rationale EN_: Marking as Date Table modifies semantic metadata, not the physical integer data types in fact tables.
  - _Rationale ID_: Penandaan Date Table memperbarui metadata semantik, bukan mengubah tipe data fisik di tabel fakta.
- [   ] `opt_1`: **EN:** Enabling hidden Auto Date/Time local tables for every date column across the semantic model. | **ID:** Menyalakan tabel lokal tersembunyi Auto Date/Time bagi setiap kolom tanggal di seluruh model.
  - _Rationale EN_: Custom marked Date Tables specifically replace Auto Date/Time hidden tables.
  - _Rationale ID_: Date Table khusus justru dipakai untuk menggantikan tabel tersembunyi Auto Date/Time.
- [   ] `opt_2`: **EN:** Bypassing missing calendar days so gaps between Fridays and Mondays are ignored in DAX. | **ID:** Melewati hari kalender yang bolong sehingga celah antara Jumat dan Senin diabaikan oleh DAX.
  - _Rationale EN_: Time intelligence strictly requires contiguous calendar dates without weekend/holiday gaps.
  - _Rationale ID_: Fungsi time intelligence justru mensyaratkan deret tanggal kalender utuh tanpa hari libur yang terlewat.
- [KEY] `opt_3`: **EN:** Marking validates contiguous dates and triggers implicit `ALL(DimDate)` across integer keys. | **ID:** Penandaan memvalidasi tanggal berurutan dan memicu `ALL(DimDate)` implisit pada kunci integer.
  - _Rationale EN_: Correct: Without "Mark as Date Table", time-intelligence functions only inject implicit `ALL(DimDate)` when the relationship itself uses a Date data type column.
  - _Rationale ID_: Benar: Tanpa penandaan Date Table, fungsi time-intelligence hanya menyuntikkan `ALL(DimDate)` otomatis bila relasinya memakai kolom bertipe Date.

- **Explanation (EN)**: When linking Fact and Date tables via integer surrogate keys (`DateKey`), marking `DimDate` as a Date Table (on a contiguous, unique, non-null Date column) enables implicit `ALL(DimDate)` filter removal required by DAX time-intelligence functions.
- **Explanation (ID)**: Saat relasi Fakta dan Tanggal memakai kunci integer (`DateKey`), menandai `DimDate` sebagai Date Table pada kolom tanggal utuh dan unik memicu pelepasan filter otomatis yang dibutuhkan fungsi time-intelligence DAX.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0028 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: An Australian subsidiary operates on a July 1 to June 30 fiscal calendar. Standard `TOTALYTD([Total Cost], DimDate[Date])` resets to zero every January 1 instead of July 1. Which DAX expression resets fiscal year-to-date accumulation properly on July 1?
- **ID Stem**: Anak perusahaan di Australia memakai kalender fiskal 1 Juli hingga 30 Juni. Rumus standar `TOTALYTD([Total Cost], DimDate[Date])` kembali ke nol tiap 1 Januari alih-alih 1 Juli. Ekspresi DAX mana yang mereset akumulasi YTD fiskal dengan benar pada 1 Juli?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: DAX Time Intelligence — Fiscal Year-End Parameters in TOTALYTD | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** `SAMEPERIODLASTYEAR(DimDate[Date], "6/30")` | **ID:** `SAMEPERIODLASTYEAR(DimDate[Date], "6/30")`
  - _Rationale EN_: `SAMEPERIODLASTYEAR` shifts the active date selection back one year and does not take a year-end string nor accumulate YTD.
  - _Rationale ID_: `SAMEPERIODLASTYEAR` sekadar menggeser periode satu tahun ke belakang dan tidak mengakumulasi YTD.
- [   ] `opt_1`: **EN:** `CALCULATE([Total Cost], DATEADD(DimDate[Date], 6, MONTH))` | **ID:** `CALCULATE([Total Cost], DATEADD(DimDate[Date], 6, MONTH))`
  - _Rationale EN_: Shifting dates forward 6 months misaligns calendar labels instead of accumulating July-to-current-date totals.
  - _Rationale ID_: Menggeser tanggal 6 bulan ke depan mengacaukan label bulan dan bukan akumulasi YTD fiskal.
- [KEY] `opt_2`: **EN:** `TOTALYTD([Total Cost], DimDate[Date], "6/30")` | **ID:** `TOTALYTD([Total Cost], DimDate[Date], "6/30")`
  - _Rationale EN_: Correct: The optional `year_end_date` parameter `"6/30"` instructs `TOTALYTD` (and `DATESYTD`) to close the fiscal year on June 30 and restart July 1.
  - _Rationale ID_: Benar: Parameter opsional `year_end_date` `"6/30"` menutup tahun fiskal pada 30 Juni dan memulai ulang akumulasi tiap 1 Juli.
- [   ] `opt_3`: **EN:** `TOTALMTD([Total Cost], DimDate[Date], "6/30")` | **ID:** `TOTALMTD([Total Cost], DimDate[Date], "6/30")`
  - _Rationale EN_: `TOTALMTD` computes month-to-date sums and does not accept a fiscal year-end reset parameter.
  - _Rationale ID_: `TOTALMTD` menghitung akumulasi bulanan dan tidak menerima parameter akhir tahun fiskal.

- **Explanation (EN)**: `TOTALYTD` and `DATESYTD` accept an optional `year_end_date` literal (e.g., `"6/30"` or `"30/6"` depending on locale/standard format `"6/30"`) to align YTD boundaries with non-calendar fiscal years.
- **Explanation (ID)**: `TOTALYTD` dan `DATESYTD` menerima argumen opsional `year_end_date` seperti `"6/30"` untuk menyesuaikan batas akumulasi tahunan dengan kalender fiskal perusahaan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0029 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: An `Orders` table has three unique rows: Row 1 (`OrderID=101`, `Qty=4`, `Price=$30`), Row 2 (`OrderID=102`, `Qty=5`, `Price=$20`), and Row 3 (`OrderID=103`, `Qty=3`, `Price=$50`). An analyst creates two calculated columns on `Orders`: `ColA = SUMX(Orders, Orders[Qty] * Orders[Price])` and `ColB = CALCULATE(SUMX(Orders, Orders[Qty] * Orders[Price]))`. What pair of values appears in Row 3 (`OrderID=103`)?
- **ID Stem**: Tabel `Orders` memiliki tiga baris unik: Baris 1 (`OrderID=101`, `Qty=4`, `Price=$30`), Baris 2 (`OrderID=102`, `Qty=5`, `Price=$20`), dan Baris 3 (`OrderID=103`, `Qty=3`, `Price=$50`). Analis membuat dua kolom terhitung di `Orders`: `ColA = SUMX(Orders, Orders[Qty] * Orders[Price])` dan `ColB = CALCULATE(SUMX(Orders, Orders[Qty] * Orders[Price]))`. Pasangan nilai mana yang tampil pada Baris 3 (`OrderID=103`)?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: DAX Evaluation Contexts — Row Context vs CALCULATE Context Transition | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** `ColA = $370` and `ColB = $370` | **ID:** `ColA = $370` dan `ColB = $370`
  - _Rationale EN_: Ignores context transition performed by `CALCULATE` when invoked inside an active row context.
  - _Rationale ID_: Mengabaikan context transition yang dijalankan oleh `CALCULATE` di dalam row context.
- [KEY] `opt_1`: **EN:** `ColA = $370` and `ColB = $150` | **ID:** `ColA = $370` dan `ColB = $150`
  - _Rationale EN_: Correct: Row context alone does not filter `Orders`, so `ColA` sums all 3 rows (120 + 100 + 150 = $370); `CALCULATE` triggers context transition on Row 3, yielding 3 × $50 = $150.
  - _Rationale ID_: Benar: Row context saja tidak menyaring `Orders` sehingga `ColA` menjumlah seluruh baris (120 + 100 + 150 = $370); `CALCULATE` memicu context transition pada Baris 3 menjadi 3 × $50 = $150.
- [   ] `opt_2`: **EN:** `ColA = $150` and `ColB = $370` | **ID:** `ColA = $150` dan `ColB = $370`
  - _Rationale EN_: Reverses row-context vs context-transition behavior: `ColA` lacks `CALCULATE` so it evaluates the entire table.
  - _Rationale ID_: Terbalik antara perilaku row context dan context transition: `ColA` tanpa `CALCULATE` mengevaluasi seluruh tabel.
- [   ] `opt_3`: **EN:** `ColA = $150` and `ColB = $150` | **ID:** `ColA = $150` dan `ColB = $150`
  - _Rationale EN_: Assumes a calculated column row context automatically filters `Orders` inside `SUMX(Orders, ...)`.
  - _Rationale ID_: Mengira row context kolom terhitung otomatis menyaring `Orders` di dalam `SUMX(Orders, ...)`.

- **Explanation (EN)**: Row context iterates row by row without filtering tables (`ColA` = 4×30 + 5×20 + 3×50 = $370 across every row). Wrapping `SUMX` inside `CALCULATE` performs context transition, turning all column values of Row 3 (`OrderID=103`) into filter context so `ColB` returns 3 × $50 = $150.
- **Explanation (ID)**: Row context hanya melakukan iterasi tanpa menyaring tabel (`ColA` = 120 + 100 + 150 = $370 di tiap baris). `CALCULATE` menjalankan context transition sehingga Baris 3 tersaring dan `ColB` bernilai 3 × $50 = $150.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0030 — analysis_design | L2 (Apply / analytical)

- **EN Stem**: An `InvoiceLines` table contains three lines: Line 1 (`Qty=4, UnitPrice=$50, Discount=10%`), Line 2 (`Qty=2, UnitPrice=$100, Discount=0%`), and Line 3 (`Qty=5, UnitPrice=$20, Discount=20%`). What exact total does `NetSales = SUMX(InvoiceLines, InvoiceLines[Qty] * InvoiceLines[UnitPrice] * (1 - InvoiceLines[Discount]))` return?
- **ID Stem**: Tabel `InvoiceLines` memuat tiga baris: Baris 1 (`Qty=4, UnitPrice=$50, Discount=10%`), Baris 2 (`Qty=2, UnitPrice=$100, Discount=0%`), dan Baris 3 (`Qty=5, UnitPrice=$20, Discount=20%`). Berapa hasil tepat dari `NetSales = SUMX(InvoiceLines, InvoiceLines[Qty] * InvoiceLines[UnitPrice] * (1 - InvoiceLines[Discount]))`?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: DAX Iterators — Row-by-Row SUMX vs Columnar SUM | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** $460 | **ID:** $460
  - _Rationale EN_: Correct: Line 1 = 4×50×0.90 = $180; Line 2 = 2×100×1.00 = $200; Line 3 = 5×20×0.80 = $80; Total = $180 + $200 + $80 = $460.
  - _Rationale ID_: Benar: Baris 1 = $180; Baris 2 = $200; Baris 3 = $80; Total = $180 + $200 + $80 = $460.
- [   ] `opt_1`: **EN:** $500 | **ID:** $500
  - _Rationale EN_: Sums gross `Qty × UnitPrice` ($200 + $200 + $100 = $500) while omitting row-level discounts.
  - _Rationale ID_: Menjumlahkan nilai kotor tanpa potongan diskon ($200 + $200 + $100 = $500).
- [   ] `opt_2`: **EN:** $1,683 | **ID:** $1.683
  - _Rationale EN_: Multiplies `SUM(Qty) × SUM(UnitPrice) × (1 - AVERAGE(Discount))` = 11 × 170 × 0.90 = $1,683, violating row-wise iteration.
  - _Rationale ID_: Mengalikan `SUM(Qty) × SUM(UnitPrice) × (1 - AVERAGE(Discount))` = 11 × 170 × 0,90 = $1.683 yang keliru secara matematis.
- [   ] `opt_3`: **EN:** $450 | **ID:** $450
  - _Rationale EN_: Applies the unweighted average 10% discount across gross $500 ($500 × 0.90) instead of per-line discounts.
  - _Rationale ID_: Mengalikan total kotor $500 dengan rata-rata diskon 10% alih-alih menghitung diskon tiap baris.

- **Explanation (EN)**: `SUMX` creates a row context over `InvoiceLines`, evaluating `Qty × UnitPrice × (1 − Discount)` per row ($180 + $200 + $80 = $460). Multiplying column aggregates (`SUM × SUM`) is non-equivalent and invalid.
- **Explanation (ID)**: `SUMX` membentuk row context per baris pada `InvoiceLines` ($180 + $200 + $80 = $460), bukan mengalikan agregat kolom secara terpisah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0031 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: A matrix displays `DimProduct[Category]` and `DimProduct[ProductName]` with total sales: Category A contains Product X ($300) and Product Y ($200), while Category B contains Product Z ($500). On the Product X row, what result does `Share = DIVIDE([Sales], CALCULATE([Sales], REMOVEFILTERS(DimProduct[ProductName])))` return?
- **ID Stem**: Sebuah matriks menampilkan `DimProduct[Category]` dan `DimProduct[ProductName]` dengan total penjualan: Kategori A berisi Produk X ($300) dan Produk Y ($200), sedangkan Kategori B berisi Produk Z ($500). Pada baris Produk X, berapa hasil dari `Share = DIVIDE([Sales], CALCULATE([Sales], REMOVEFILTERS(DimProduct[ProductName])))`?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: DAX Filter Removal — Column-Level vs Table-Level REMOVEFILTERS | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 30.0% (share of Grand Total) | **ID:** 30,0% (porsi terhadap Grand Total)
  - _Rationale EN_: 30.0% ($300 / $1,000) would result from `REMOVEFILTERS(DimProduct)` clearing the whole table including Category.
  - _Rationale ID_: 30,0% ($300 / $1.000) baru muncul bila `REMOVEFILTERS(DimProduct)` melepas filter seluruh tabel termasuk Kategori.
- [   ] `opt_1`: **EN:** 100.0% (unchanged product filter) | **ID:** 100,0% (filter produk tetap aktif)
  - _Rationale EN_: 100% happens only if `ProductName` remains filtered inside the denominator.
  - _Rationale ID_: 100% terjadi hanya jika filter `ProductName` tidak dilepas pada penyebut.
- [   ] `opt_2`: **EN:** 40.0% (complement within Category A) | **ID:** 40,0% (komplemen dalam Kategori A)
  - _Rationale EN_: 40.0% corresponds to Product Y ($200 / $500), not Product X ($300 / $500).
  - _Rationale ID_: 40,0% adalah porsi Produk Y ($200 / $500), bukan Produk X.
- [KEY] `opt_3`: **EN:** 60.0% (share of Category A) | **ID:** 60,0% (porsi terhadap Kategori A)
  - _Rationale EN_: Correct: `REMOVEFILTERS(DimProduct[ProductName])` removes only the ProductName filter while preserving the active `Category = A` filter ($300 / $500 = 60.0%).
  - _Rationale ID_: Benar: `REMOVEFILTERS(DimProduct[ProductName])` hanya melepas filter nama produk sambil mempertahankan filter Kategori A ($300 / $500 = 60,0%).

- **Explanation (EN)**: Passing a single column to `REMOVEFILTERS(DimProduct[ProductName])` removes only that column filter, preserving `DimProduct[Category] = "A"` ($300 + $200 = $500), giving $300 / $500 = 60.0%. Passing the entire table yields Grand Total ($1,000).
- **Explanation (ID)**: Memberikan satu kolom pada `REMOVEFILTERS(DimProduct[ProductName])` hanya menghapus filter kolom tersebut sementara filter `Category = "A"` tetap aktif ($300 / $500 = 60,0%).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0032 — analysis_design | L3 (Analyze / analytical)

- **EN Stem**: A dashboard includes a `DimRegion[Region]` slicer and displays a card using `West Sales = CALCULATE([Sales], DimRegion[Region] = "West")`. When an executive selects `"East"` on the slicer, the `West Sales` card still shows full West sales instead of `BLANK()`. How should the measure be modified so it respects the outer slicer intersection?
- **ID Stem**: Sebuah dasbor memiliki slicer `DimRegion[Region]` dan menampilkan kartu memakai `West Sales = CALCULATE([Sales], DimRegion[Region] = "West")`. Saat eksekutif memilih `"East"` di slicer, kartu `West Sales` tetap memunculkan angka West alih-alih kosong (`BLANK()`). Bagaimana rumus harus diubah agar menghormati irisan slicer luar?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: DAX Filter Semantics — KEEPFILTERS Intersection vs Overwrite | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace `CALCULATE` with `CALCULATETABLE` inside the card visual. | **ID:** Ganti `CALCULATE` dengan `CALCULATETABLE` di dalam visual kartu.
  - _Rationale EN_: Card visuals expect scalar measures rather than table expressions returned by `CALCULATETABLE`.
  - _Rationale ID_: Visual kartu membutuhkan nilai skalar, bukan ekspresi tabel dari `CALCULATETABLE`.
- [   ] `opt_1`: **EN:** Switch the relationship between `DimRegion` and `FactSales` to Inactive. | **ID:** Ubah relasi antara `DimRegion` dan `FactSales` menjadi Non-Aktif.
  - _Rationale EN_: Deactivating the `DimRegion` relationship breaks all standard region slicing across the entire report.
  - _Rationale ID_: Menonaktifkan relasi `DimRegion` memutus penyaringan wilayah pada seluruh visual laporan.
- [KEY] `opt_2`: **EN:** Wrap the filter in `KEEPFILTERS(DimRegion[Region] = "West")`. | **ID:** Bungkus predikat di `KEEPFILTERS(DimRegion[Region] = "West")`.
  - _Rationale EN_: Correct: `KEEPFILTERS` forces an intersection between `"East"` (slicer) and `"West"` (measure), returning empty/`BLANK()` when they do not overlap.
  - _Rationale ID_: Benar: `KEEPFILTERS` mengiriskan filter slicer `"East"` dengan `"West"`, sehingga menghasilkan kosong saat tidak beririsan.
- [   ] `opt_3`: **EN:** Add `ALL(DimRegion[Region])` inside `CALCULATE` before the `"West"` filter. | **ID:** Tambahkan `ALL(DimRegion[Region])` di dalam `CALCULATE` sebelum filter `"West"`.
  - _Rationale EN_: `ALL` clears the outer slicer completely, ensuring West sales still appear when East is clicked.
  - _Rationale ID_: `ALL` justru menghapus pengaruh slicer luar sehingga angka West tetap muncul saat East dipilih.

- **Explanation (EN)**: Direct Boolean filters inside `CALCULATE` overwrite any outer filter on the same column. Wrapping the filter in `KEEPFILTERS` preserves the outer filter and takes the intersection.
- **Explanation (ID)**: Filter Boolean langsung di dalam `CALCULATE` menimpa filter luar pada kolom yang sama. Membungkusnya dengan `KEEPFILTERS` mempertahankan filter luar dan mengambil irisannya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0033 — analysis_design | L1 (Understand / conceptual)

- **EN Stem**: A store profitability matrix displays `Margin % = [Gross Profit] / [Net Sales]`. Stores with zero sales during a remodeling month show `Infinity` or `NaN` clutter across dozens of rows. Why is replacing `/` with `DIVIDE([Gross Profit], [Net Sales])` recommended in DAX?
- **ID Stem**: Matriks profitabilitas toko memakai `Margin % = [Gross Profit] / [Net Sales]`. Toko dengan penjualan nol selama bulan renovasi menampilkan teks `Infinity` atau `NaN` di puluhan baris. Mengapa mengganti `/` dengan `DIVIDE([Gross Profit], [Net Sales])` dianjurkan dalam DAX?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: DAX Error Safety — DIVIDE Function & BLANK Suppression | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** `DIVIDE` automatically formats decimals as currency strings. | **ID:** `DIVIDE` memformat desimal menjadi string mata uang.
  - _Rationale EN_: `DIVIDE` returns numeric floating-point/blank values; percentage formatting is configured separately on the measure.
  - _Rationale ID_: `DIVIDE` mengembalikan nilai numerik/blank, sedangkan format persen diatur terpisah pada properti measure.
- [KEY] `opt_1`: **EN:** `DIVIDE` returns `BLANK()` on zero denominators without `Infinity` errors. | **ID:** `DIVIDE` mengembalikan `BLANK()` saat penyebut nol tanpa galat `Infinity`.
  - _Rationale EN_: Correct: Returning `BLANK()` suppresses empty matrix rows cleanly and avoids `Infinity` or verbose `IF([Net Sales]=0, ...)` performance penalties.
  - _Rationale ID_: Benar: Mengembalikan `BLANK()` menyembunyikan baris kosong pada matriks secara rapi serta mencegah kemunculan `Infinity`.
- [   ] `opt_2`: **EN:** `DIVIDE` converts `Net Sales = 0` rows into zero denominator replacements equal to 1. | **ID:** `DIVIDE` otomatis mengubah penyebut `Net Sales = 0` menjadi angka pengganti 1.
  - _Rationale EN_: Substituting 1 for 0 would fabricate huge false profit margins rather than returning `BLANK()`.
  - _Rationale ID_: Mengganti nol dengan 1 akan memalsukan angka margin keuntungan secara keliru.
- [   ] `opt_3`: **EN:** `DIVIDE` forces Power Query to delete zero-sales stores from the underlying VertiPaq table. | **ID:** `DIVIDE` memaksa Power Query menghapus toko berpenjualan nol dari tabel VertiPaq.
  - _Rationale EN_: DAX measures evaluate dynamically at query time and never delete rows inside Power Query.
  - _Rationale ID_: Measure DAX berjalan saat kueri visual dan tidak menghapus baris di dalam Power Query.

- **Explanation (EN)**: DAX `DIVIDE(numerator, denominator, [alternateResult])` safely intercepts zero or blank denominators, returning `BLANK()` by default so Power BI visuals suppress meaningless rows cleanly.
- **Explanation (ID)**: Fungsi DAX `DIVIDE` menangani pembagi nol atau kosong secara aman dan mengembalikan `BLANK()` secara bawaan sehingga visual Power BI tidak memunculkan `Infinity` atau baris tak bermakna.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0034 — analysis_design | L2 (Apply / situational_judgment)

- **EN Stem**: While configuring Incremental Refresh on a 100M-row `FactTelemetry` table, a developer writes the Power Query date filter as `>= RangeStart and <= RangeEnd` using `Date` (without Time) parameters. Midnight rows (`00:00:00`) subsequently appear duplicated across adjacent daily partitions. How must the parameters and filter be corrected?
- **ID Stem**: Saat mengatur Incremental Refresh pada tabel `FactTelemetry` 100 juta baris, pengembang menulis filter tanggal Power Query `>= RangeStart and <= RangeEnd` memakai parameter bertipe `Date` tanpa waktu. Baris tengah malam (`00:00:00`) akhirnya tercatat ganda di antara partisi harian berdekatan. Bagaimana parameter dan filter harus diperbaiki?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Incremental Refresh — RangeStart/RangeEnd Half-Open Bounds | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use `Date/Time` `RangeStart`/`RangeEnd` with `>= RangeStart` and `< RangeEnd`. | **ID:** Pakai `Date/Time` `RangeStart`/`RangeEnd` dengan `>= RangeStart` dan `< RangeEnd`.
  - _Rationale EN_: Correct: Exact `Date/Time` parameters paired with half-open bounds (`>= RangeStart` and `< RangeEnd`) eliminate midnight overlap and gaps.
  - _Rationale ID_: Benar: Tipe `Date/Time` dengan batas setengah-terbuka (`>= RangeStart` dan `< RangeEnd`) meniadakan duplikasi maupun celah tengah malam.
- [   ] `opt_1`: **EN:** Keep `<= RangeEnd` and add `Table.Distinct` on the 100M-row fact table after filtering. | **ID:** Pertahankan `<= RangeEnd` lalu tambahkan `Table.Distinct` pada tabel fakta 100 juta baris setelah filter.
  - _Rationale EN_: `Table.Distinct` breaks query folding and scans each partition separately without stopping cross-partition duplicates.
  - _Rationale ID_: `Table.Distinct` memutus query folding dan tidak mencegah duplikasi lintas partisi terpisah.
- [   ] `opt_2`: **EN:** Use `> RangeStart` and `< RangeEnd` with `Date/Time` parameters on both ends. | **ID:** Gunakan `> RangeStart` dan `< RangeEnd` dengan parameter `Date/Time` pada kedua sisi.
  - _Rationale EN_: Exclusive bounds on both sides drop every transaction timestamped exactly at `00:00:00`.
  - _Rationale ID_: Pertidaksamaan ketat di kedua sisi justru membuang seluruh transaksi yang terjadi tepat pukul `00:00:00`.
- [   ] `opt_3`: **EN:** Rename the parameters to `StartDate` and `EndDate` so Power BI Service disables partition boundaries. | **ID:** Ganti nama parameter menjadi `StartDate` dan `EndDate` agar Power BI Service menonaktifkan batas partisi.
  - _Rationale EN_: Power BI Incremental Refresh specifically requires the exact case-sensitive names `RangeStart` and `RangeEnd`.
  - _Rationale ID_: Incremental Refresh Power BI secara khusus mensyaratkan nama tepat `RangeStart` dan `RangeEnd`.

- **Explanation (EN)**: Power BI Incremental Refresh mandates case-sensitive `Date/Time` parameters named `RangeStart` and `RangeEnd` applied as `>= RangeStart` and `< RangeEnd` (one inclusive, one exclusive) so partition edges never overlap or drop rows.
- **Explanation (ID)**: Incremental Refresh mewajibkan parameter bertipe `Date/Time` bernama `RangeStart` dan `RangeEnd` dengan filter `>= RangeStart` dan `< RangeEnd` agar batas antarpartisi tidak tumpang tindih atau kehilangan baris.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0035 — analysis_design | L2 (Apply / situational_judgment)

- **EN Stem**: Three hundred regional sales reps open the same sales report and each must view only transactions belonging to territories assigned to their Entra ID login email (`rep@corp.example`). Maintaining 300 static RLS roles is unmanageable. Which dynamic RLS design satisfies this cleanly?
- **ID Stem**: Tiga ratus staf penjualan regional membuka laporan yang sama dan masing-masing hanya boleh melihat transaksi wilayah yang ditugaskan ke email login Entra ID mereka (`rep@corp.example`). Mengelola 300 peran RLS statis tidak praktis. Desain RLS dinamis mana yang memenuhi kebutuhan ini secara rapi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Row-Level Security — Dynamic USERPRINCIPALNAME() Filtering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Apply a visual-level report filter using `USERNAME()` inside the Matrix visual pane. | **ID:** Pasang filter tingkat visual pada panel Matrix menggunakan fungsi `USERNAME()`.
  - _Rationale EN_: Visual filters are not security boundaries; users can inspect underlying models via Analyze in Excel or URLs.
  - _Rationale ID_: Filter visual bukan batas keamanan dan dapat dilewati lewat Analyze in Excel atau akses model.
- [   ] `opt_1`: **EN:** Publish 300 separate `.pbix` copies filtered in Power Query per representative. | **ID:** Terbitkan 300 berkas `.pbix` terpisah yang masing-masing disaring di Power Query per staf.
  - _Rationale EN_: Cloning 300 `.pbix` datasets creates extreme refresh and maintenance overhead.
  - _Rationale ID_: Menggandakan 300 dataset `.pbix` menimbulkan beban pemeliharaan dan refresh yang sangat berat.
- [   ] `opt_2`: **EN:** Filter `FactSales` via `USEROBJECTID() = RepName`. | **ID:** Saring `FactSales` lewat `USEROBJECTID() = RepName`.
  - _Rationale EN_: `USEROBJECTID()` returns an Azure Entra GUID rather than a human email or RepName string.
  - _Rationale ID_: `USEROBJECTID()` mengembalikan GUID Entra ID, bukan nama staf atau alamat email.
- [KEY] `opt_3`: **EN:** One RLS role filtering `DimSalesRep[Email] = USERPRINCIPALNAME()`. | **ID:** Satu peran RLS menyaring `DimSalesRep[Email] = USERPRINCIPALNAME()`.
  - _Rationale EN_: Correct: `USERPRINCIPALNAME()` resolves the signed-in UPN in Power BI Service inside a single maintainable role.
  - _Rationale ID_: Benar: `USERPRINCIPALNAME()` membaca email login pengguna di Power BI Service dalam satu peran yang mudah dirawat.

- **Explanation (EN)**: Dynamic Row-Level Security evaluates `USERPRINCIPALNAME()` against an employee/territory security table inside a single model role, scaling across hundreds of users without duplicating reports.
- **Explanation (ID)**: Dynamic Row-Level Security mencocokkan `USERPRINCIPALNAME()` dengan tabel pemetaan karyawan/wilayah dalam satu peran model, sehingga mudah diskalakan bagi ratusan pengguna.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0036 — analysis_design | L3 (Analyze / situational_judgment)

- **EN Stem**: An analyst finishes configuring dynamic RLS on `HR_Payroll`, adds a regional HR manager to the RLS security group in Dataset Security, and tests it—yet in the live workspace the manager still sees global salaries across all countries. Checking workspace access reveals the manager holds the `Contributor` role. Why is RLS bypassed?
- **ID Stem**: Analis selesai mengatur RLS dinamis pada `HR_Payroll`, memasukkan manajer HR regional ke grup keamanan RLS di Dataset Security, namun di ruang kerja langsung sang manajer masih melihat gaji global seluruh negara. Pengecekan akses menunjukkan manajer itu memegang peran `Contributor`. Mengapa RLS terlewati?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Security Governance — RLS Enforcement & Viewer Role Requirement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** RLS requires adding `Bi-directional` filtering on every table in the model before taking effect. | **ID:** RLS mewajibkan filter dua arah aktif pada seluruh tabel model sebelum dapat berfungsi.
  - _Rationale EN_: Single-direction 1:* filters enforce RLS properly; bidirectional security is needed only on specific bridge tables.
  - _Rationale ID_: Filter searah 1:* sudah menegakkan RLS dengan benar tanpa mewajibkan dua arah di seluruh tabel.
- [   ] `opt_1`: **EN:** The manager must click "View as Role" inside Power BI Service to activate their own restriction. | **ID:** Manajer harus mengeklik "View as Role" di Power BI Service untuk mengaktifkan pembatasannya sendiri.
  - _Rationale EN_: "View as Role" is an administrative testing tool; end-user RLS applies automatically to Viewers.
  - _Rationale ID_: "View as Role" hanyalah fitur uji bagi pemodel; RLS pengguna akhir berlaku otomatis untuk Viewer.
- [KEY] `opt_2`: **EN:** RLS restricts Viewers only; Admin, Member, and Contributor roles bypass RLS. | **ID:** RLS hanya membatasi Viewer; peran Admin, Member, dan Contributor melewati RLS.
  - _Rationale EN_: Correct: Moving the HR manager to the Workspace `Viewer` role (or distributing via a Power BI App) activates RLS enforcement immediately.
  - _Rationale ID_: Benar: Memindahkan manajer HR ke peran `Viewer` (atau membagikan lewat Power BI App) langsung menegakkan aturan RLS.
- [   ] `opt_3`: **EN:** Dynamic `USERPRINCIPALNAME()` fails in Power BI Service. | **ID:** Fungsi `USERPRINCIPALNAME()` gagal di Power BI Service.
  - _Rationale EN_: `USERPRINCIPALNAME()` works cleanly in Power BI Service for Import and DirectQuery alike; workspace role privilege caused the bypass.
  - _Rationale ID_: `USERPRINCIPALNAME()` berjalan normal di Power BI Service; penyebab terlewatinya RLS adalah hak peran ruang kerja.

- **Explanation (EN)**: In Power BI, Row-Level Security applies strictly to users assigned the `Viewer` workspace role (or App audiences without workspace edit roles). Admin, Member, and Contributor roles have dataset edit privileges and always bypass RLS.
- **Explanation (ID)**: Pada Power BI, RLS hanya berlaku bagi pengguna berstatus `Viewer` di ruang kerja (atau pembaca App). Peran Admin, Member, dan Contributor memiliki hak penyuntingan sehingga otomatis melewati RLS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0037 — analysis_design | L5 (Evaluate / complex_case)

- **EN Stem**: Executives complain that summary cards summing a 5-billion-row DirectQuery `FactClickstream` table take 28 seconds to load, though users rarely drill down to individual click IDs unless inspecting exceptions. The architect imports a pre-grouped `FactClickstream_DailyAgg` summary table. What modeling step redirects existing `[Total Clicks]` visuals automatically to the fast Import table?
- **ID Stem**: Eksekutif mengeluhkan kartu ringkasan yang menjumlah tabel DirectQuery `FactClickstream` 5 miliar baris memakan 28 detik, padahal pengguna jarang menelusuri ID klik satuan. Arsitek mengimpor tabel ringkasan terkelompok `FactClickstream_DailyAgg`. Langkah pemodelan mana yang mengarahkan ulang visual `[Total Clicks]` secara otomatis ke tabel Import cepat tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Query Performance — Manage Aggregations in Composite Models | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete `FactClickstream` from the model entirely and reject all detail drillthrough requests. | **ID:** Hapus `FactClickstream` dari model seluruhnya dan tolak semua permintaan drillthrough detail.
  - _Rationale EN_: Deleting the detail table breaks legitimate exception drilldowns whereas Composite Aggregations serve both fast summaries and on-demand details.
  - _Rationale ID_: Menghapus tabel detail mematikan fitur penelusuran pengecualian, padahal Composite Aggregations melayani keduanya.
- [KEY] `opt_1`: **EN:** Configure `Manage Aggregations` mapping `FactClickstream_DailyAgg` Sum/Count columns to `FactClickstream` detail columns. | **ID:** Konfigurasikan `Manage Aggregations` untuk memetakan kolom Sum/Count pada `FactClickstream_DailyAgg` ke kolom detail `FactClickstream`.
  - _Rationale EN_: Correct: `Manage Aggregations` hides the summary table and teaches the query engine to hit Import cache whenever query grain stays at or above daily granularity.
  - _Rationale ID_: Benar: `Manage Aggregations` menyembunyikan tabel ringkasan dan mengarahkan kueri otomatis ke cache Import selama tingkat rinciannya terpenuhi.
- [   ] `opt_2`: **EN:** Leave `FactClickstream_DailyAgg` unmapped and rewrite every visual measure with `IF(ISFILTERED(...))` branches manually. | **ID:** Biarkan `FactClickstream_DailyAgg` tanpa pemetaan lalu tulis ulang tiap measure visual dengan cabang `IF(ISFILTERED(...))` manual.
  - _Rationale EN_: Manual `IF` measure switching adds brittle DAX complexity instead of transparent storage-engine aggregation routing.
  - _Rationale ID_: Percabangan `IF` manual memperumit DAX dan tidak memanfaatkan pengalihan otomatis mesin penyimpanan.
- [   ] `opt_3`: **EN:** Set `FactClickstream_DailyAgg` to DirectQuery mode as well so both tables query the warehouse together. | **ID:** Atur `FactClickstream_DailyAgg` ke mode DirectQuery juga agar kedua tabel menanyakan gudang data bersama-sama.
  - _Rationale EN_: Keeping the aggregation table in DirectQuery discards in-memory VertiPaq speed.
  - _Rationale ID_: Menjadikan tabel agregasi sebagai DirectQuery menghilangkan kecepatan memori VertiPaq.

- **Explanation (EN)**: User-defined Aggregations (`Manage Aggregations`) map Import summary columns (`Sum`, `Count`, `Min`, `Max`) to underlying DirectQuery fact columns, transparently resolving summary visuals in milliseconds while keeping detail rows available via DirectQuery.
- **Explanation (ID)**: Fitur `Manage Aggregations` memetakan kolom ringkasan Import ke kolom detail DirectQuery sehingga kueri ringkas langsung dilayani memori VertiPaq sementara detail tetap tersedia saat di-drill.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0038 — analysis_design | L3 (Analyze / situational_judgment)

- **EN Stem**: VertiPaq Analyzer shows a 950 MB `.pbix` file wastes 68% of its RAM on two items: an unqueried `TransactionGUID` column plus a `CreatedTimestamp` column storing millisecond precision, alongside 18 hidden `LocalDateTable_*` tables. Which optimization cuts memory footprint most effectively without losing analytical grain?
- **ID Stem**: VertiPaq Analyzer menunjukkan berkas `.pbix` 950 MB memboroskan 68% RAM-nya pada dua hal: kolom `TransactionGUID` yang tidak pernah dipakai dan `CreatedTimestamp` berpresisi milidetik, ditambah 18 tabel tersembunyi `LocalDateTable_*`. Optimasi mana yang paling efektif memangkas memori tanpa mengorbankan analisis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: VertiPaq Storage Optimization — Cardinality Reduction & Auto Date/Time | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Drop `TransactionGUID`, split `CreatedTimestamp`, and disable Auto Date/Time. | **ID:** Hapus `TransactionGUID`, pecah `CreatedTimestamp`, dan matikan Auto Date/Time.
  - _Rationale EN_: Correct: Dropping unused unique GUIDs, slashing timestamp cardinality, and removing hidden local date tables drastically compress VertiPaq dictionaries.
  - _Rationale ID_: Benar: Membuang GUID tak terpakai, menurunkan kardinalitas waktu, dan menghapus tabel tanggal otomatis memangkas ukuran kamus VertiPaq secara drastis.
- [   ] `opt_1`: **EN:** Convert `TransactionGUID` into a calculated DAX column instead of removing it in Power Query. | **ID:** Ubah `TransactionGUID` menjadi kolom terhitung DAX alih-alih menghapusnya di Power Query.
  - _Rationale EN_: Calculated columns are still stored physically inside VertiPaq RAM and consume similar dictionary memory.
  - _Rationale ID_: Kolom terhitung DAX tetap tersimpan di RAM VertiPaq dan menghabiskan memori kamus yang sama besar.
- [   ] `opt_2`: **EN:** Sort `FactTransactions` by `TransactionGUID` before loading. | **ID:** Urutkan `FactTransactions` menurut `TransactionGUID` saat muat.
  - _Rationale EN_: Sorting by a high-cardinality unique GUID destroys Run-Length Encoding (RLE) compression on low-cardinality columns.
  - _Rationale ID_: Mengurutkan menurut GUID unik justru merusak kompresi Run-Length Encoding (RLE) pada kolom lain.
- [   ] `opt_3`: **EN:** Duplicate `CreatedTimestamp` into three calculated text columns showing Year, Month, and Day. | **ID:** Gandakan `CreatedTimestamp` menjadi tiga kolom teks terhitung yang menampilkan Tahun, Bulan, dan Hari.
  - _Rationale EN_: Adding extra calculated columns increases memory usage when a single shared `DimDate` already supplies calendar attributes.
  - _Rationale ID_: Menambah kolom terhitung justru memperbesar konsumsi memori padahal `DimDate` tunggal sudah menyediakan atribut kalender.

- **Explanation (EN)**: Columnar VertiPaq memory scales with column cardinality (number of distinct values). Removing unused GUIDs, splitting DateTime into low-cardinality Date + Time parts, and turning off Auto Date/Time slash RAM usage dramatically.
- **Explanation (ID)**: Konsumsi memori VertiPaq sangat dipengaruhi kardinalitas kolom. Menghapus kolom unik tak terpakai, memecah stempel waktu menjadi Date dan Time terpisah, serta mematikan Auto Date/Time memangkas ukuran model secara signifikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0039 — analysis_design | L4 (Evaluate / situational_judgment)

- **EN Stem**: A corporate P&L model tracks 25 base financial metrics (`Revenue`, `COGS`, `EBITDA`, etc.) and leadership requests `Current`, `YTD`, `PY`, and `YoY %` variations for every single metric—which would bloat the model with 100 separate measures. Which Power BI modeling feature eliminates this measure explosion?
- **ID Stem**: Model laba rugi perusahaan melacak 25 metrik keuangan dasar (`Revenue`, `COGS`, `EBITDA`, dll.) dan manajemen meminta variasi `Current`, `YTD`, `PY`, serta `YoY %` untuk masing-masing—yang akan membengkakkan model menjadi 100 measure terpisah. Fitur pemodelan Power BI mana yang meniadakan ledakan measure ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Tabular Modeling — Calculation Groups & SELECTEDMEASURE() | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Author all 100 measures manually inside separate Display Folders without dynamic references. | **ID:** Tulis seluruh 100 measure secara manual di dalam Display Folder terpisah tanpa referensi dinamis.
  - _Rationale EN_: Manual measure proliferation multiplies maintenance risk whenever time logic changes.
  - _Rationale ID_: Membuat 100 measure manual menyulitkan pemeliharaan tiap kali logika waktu berubah.
- [   ] `opt_1`: **EN:** Convert the 25 base measures into Power Query calculated columns on `FactGL`. | **ID:** Ubah ke-25 measure dasar menjadi kolom terhitung Power Query pada `FactGL`.
  - _Rationale EN_: Row-level columns cannot evaluate ratios like `EBITDA %` or dynamic YoY comparisons across arbitrary slicers.
  - _Rationale ID_: Kolom tingkat baris tidak mampu menghitung rasio dinamis atau perbandingan YoY lintas slicer.
- [   ] `opt_2`: **EN:** Use Bookmarks to hide 75 visual cards per page depending on which calculation period users want. | **ID:** Gunakan Bookmark untuk menyembunyikan 75 kartu visual per halaman sesuai periode kalkulasi yang dipilih pengguna.
  - _Rationale EN_: Stacking dozens of overlapping bookmarked visuals slows report rendering severely.
  - _Rationale ID_: Menumpuk puluhan visual bertumpuk lewat Bookmark memperlambat waktu render laporan.
- [KEY] `opt_3`: **EN:** Create a Time Intelligence Calculation Group using `SELECTEDMEASURE()` and per-item dynamic format strings. | **ID:** Buat Calculation Group Time Intelligence memakai `SELECTEDMEASURE()` beserta string format dinamis per item.
  - _Rationale EN_: Correct: One Calculation Group with 4 calculation items applies dynamically across all 25 base measures, formatting counts as currency and `YoY %` as percentages.
  - _Rationale ID_: Benar: Satu Calculation Group berisi 4 item kalkulasi otomatis berlaku pada ke-25 measure dasar lengkap dengan format angka/persen dinamis.

- **Explanation (EN)**: Calculation Groups use `SELECTEDMEASURE()` and dynamic format string expressions to apply shared time-intelligence or currency transformations cleanly across dozens of base measures.
- **Explanation (ID)**: Calculation Group memanfaatkan `SELECTEDMEASURE()` dan format string dinamis agar variasi kalkulasi waktu atau mata uang dapat diterapkan ulang pada puluhan measure dasar tanpa duplikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0040 — analysis_design | L5 (Evaluate / complex_case)

- **EN Stem**: Actual expenses arrive daily in `FactActuals`, whereas department budgets exist strictly at monthly grain in `FactBudget` (`YearMonth`, `DeptID`, `BudgetAmount`). A junior analyst joined `FactBudget[YearMonth]` directly to `DimDate[YearMonth]` via a many-to-many relationship, causing daily matrix rows to show inflated repeated monthly budgets. How should the multi-grain schema be redesigned?
- **ID Stem**: Realisasi beban masuk harian di `FactActuals`, sedangkan anggaran departemen hanya tersedia bulanan di `FactBudget` (`YearMonth`, `DeptID`, `BudgetAmount`). Analis junior menghubungkan `FactBudget[YearMonth]` langsung ke `DimDate[YearMonth]` memakai relasi many-to-many sehingga baris harian di matriks memunculkan angka anggaran bulanan berulang. Bagaimana skema multi-grain ini harus dirancang ulang?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Multi-Grain Dimensional Modeling — Budget vs Actual Grain Alignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable bidirectional cross-filtering between `FactActuals` and `FactBudget` on `DeptID`. | **ID:** Aktifkan filter silang dua arah antara `FactActuals` dan `FactBudget` pada kolom `DeptID`.
  - _Rationale EN_: Linking two fact tables directly creates circular ambiguity and breaks totals when actuals lack budget rows or vice versa.
  - _Rationale ID_: Menghubungkan dua tabel fakta secara langsung menimbulkan ambiguitas dan angka yang keliru.
- [   ] `opt_1`: **EN:** Aggregate `FactActuals` permanently up to monthly totals in Power Query, discarding daily actual visibility. | **ID:** Agregasikan `FactActuals` secara permanen menjadi total bulanan di Power Query dengan membuang visibilitas harian.
  - _Rationale EN_: Discarding daily grain sacrifices legitimate daily actual variance tracking unnecessarily.
  - _Rationale ID_: Membuang rincian harian mengorbankan pelacakan realisasi harian yang memang dibutuhkan operasional.
- [KEY] `opt_2`: **EN:** Anchor `BudgetDate` to month-start 1:* from `DimDate` and guard daily grain via `ISINSCOPE`. | **ID:** Tambatkan `BudgetDate` ke awal bulan 1:* dari `DimDate` dan jaga grain harian via `ISINSCOPE`.
  - _Rationale EN_: Correct: Anchoring monthly budgets to a 1:* key (first-of-month Date or conformed Month table) avoids M:M ambiguity while `ISINSCOPE(DimDate[Date])` prevents misleading daily budget display.
  - _Rationale ID_: Benar: Menambatkan anggaran bulanan pada relasi 1:* (tanggal awal bulan atau tabel Bulan terkonformasi) menghindari M:M sementara `ISINSCOPE` mencegah tampilan angka harian yang menyesatkan.
- [   ] `opt_3`: **EN:** Replicate every monthly `BudgetAmount` value across all 30 daily rows in `FactBudget` without dividing by days. | **ID:** Gandakan setiap nilai `BudgetAmount` bulanan ke seluruh 30 baris harian di `FactBudget` tanpa membaginya.
  - _Rationale EN_: Repeating the full monthly figure across 30 days multiplies monthly and annual budget totals by 30x.
  - _Rationale ID_: Menggandakan angka bulanan penuh ke 30 hari membuat total anggaran bulanan dan tahunan membengkak 30 kali lipat.

- **Explanation (EN)**: Handling multi-grain fact tables (`Daily Actuals` + `Monthly Budget`) relies on clean 1:* conformed links (first-of-month `DimDate` key or `DimMonth` / `TREATAS`) combined with DAX grain checks (`ISINSCOPE`) so budgets never inflate or misrepresent daily cells.
- **Explanation (ID)**: Menangani fakta multi-grain (realisasi harian vs anggaran bulanan) dilakukan dengan relasi 1:* yang bersih (tanggal 1 bulan atau dimensi Bulan/`TREATAS`) disertai penjagaan `ISINSCOPE` agar anggaran tidak membengkak di tingkat harian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0041 — evaluation | L3 (Analyze / analytical)

- **EN Stem**: Opening Performance Analyzer on a slow executive scatter page reveals that a matrix visual takes `DAX Query: 48 ms`, `Visual Display: 6,420 ms`, and `Other: 190 ms`. Where should the analyst focus optimization efforts first?
- **ID Stem**: Saat membuka Performance Analyzer pada halaman yang lambat, sebuah visual matriks mencatat `DAX Query: 48 ms`, `Visual Display: 6.420 ms`, dan `Other: 190 ms`. Ke mana analis harus memfokuskan upaya optimasi terlebih dahulu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Performance Analyzer — Isolating Visual Display vs DAX Query Latency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add 15 more KPI card visuals onto the page. | **ID:** Tambahkan 15 visual kartu KPI lagi di halaman.
  - _Rationale EN_: Adding extra visuals increases concurrent visual rendering queues (`Other` and `Visual Display`) even further.
  - _Rationale ID_: Menambah visual di halaman yang sama justru memperparah antrean render dan memperlambat tampilan.
- [KEY] `opt_1`: **EN:** Simplify visual points, matrix cells, or formatting since rendering dominates. | **ID:** Sederhanakan titik data, sel matriks, atau format visual karena render dominan.
  - _Rationale EN_: Correct: The DAX engine answered in 48 ms, proving the bottleneck is browser/visual layout rendering (`Visual Display: 6,420 ms`).
  - _Rationale ID_: Benar: Mesin DAX hanya memakan 48 ms, membuktikan hambatan utama ada pada rendering antarmuka visual (`Visual Display: 6.420 ms`).
- [   ] `opt_2`: **EN:** Rewrite every `SUM` measure using nested `FILTER(ALL(FactSales), ...)` iterators to speed up the 48 ms DAX Query. | **ID:** Tulis ulang setiap measure `SUM` memakai iterator `FILTER(ALL(FactSales), ...)` bersarang untuk mempercepat kueri DAX 48 ms.
  - _Rationale EN_: 48 ms DAX execution is already near-instantaneous, and scanning full tables via `FILTER(ALL(...))` would worsen DAX latency.
  - _Rationale ID_: Eksekusi DAX 48 ms sudah sangat cepat, sedangkan `FILTER(ALL(...))` justru berpotensi memperlambat kueri.
- [   ] `opt_3`: **EN:** Upgrade the On-Premises Data Gateway RAM even though the semantic model runs in Import mode. | **ID:** Tambah RAM On-Premises Data Gateway meskipun model semantik berjalan dalam mode Import.
  - _Rationale EN_: Import models serve interactive report visuals from Power BI cloud VertiPaq memory, not the on-premises gateway.
  - _Rationale ID_: Model Import melayani visual interaktif dari memori cloud Power BI, bukan melalui gateway lokal saat interaksi.

- **Explanation (EN)**: Performance Analyzer decomposes visual load time into `DAX Query`, `Visual Display`, and `Other` (queueing). When `Visual Display` dominates (6.4 s vs 48 ms DAX), simplify visuals, limit high-volume cells/points, or reduce page visual count.
- **Explanation (ID)**: Performance Analyzer memecah waktu muat menjadi `DAX Query`, `Visual Display`, dan `Other`. Bila `Visual Display` mendominasi jauh di atas `DAX Query`, penyederhanaan visual dan pembatasan jumlah titik data adalah solusinya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0042 — evaluation | L2 (Apply / situational_judgment)

- **EN Stem**: A report page includes two buttons ("Chart View" and "Table View") backed by Bookmarks toggling visual visibility in the Selection pane. Whenever users filter `Region = Europe` and click "Table View", their Region slicer silently resets to All Regions. Which Bookmark property change fixes this annoyance?
- **ID Stem**: Halaman laporan memuat dua tombol ("Tampilan Grafik" dan "Tampilan Tabel") berbasis Bookmark yang menukar visibilitas visual di panel Selection. Tiap kali pengguna memilih filter `Region = Europe` lalu mengeklik "Tampilan Tabel", slicer Region otomatis kembali ke Semua Wilayah. Perubahan properti Bookmark mana yang memperbaiki gangguan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: UX & Visualization Design — State-Preserving View Bookmarks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Uncheck the "Data" option on both Bookmarks (keeping "Display" checked) and click Update. | **ID:** Hapus centang opsi "Data" pada kedua Bookmark (pertahankan "Display" tercentang) lalu klik Update.
  - _Rationale EN_: Correct: Unchecking "Data" stops the Bookmark from overwriting current slicer filters and sort order when toggling visual visibility.
  - _Rationale ID_: Benar: Menonaktifkan opsi "Data" membuat Bookmark hanya mengubah visibilitas visual tanpa mereset pilihan slicer pengguna.
- [   ] `opt_1`: **EN:** Uncheck the "Display" option on both Bookmarks while leaving "Data" checked. | **ID:** Hapus centang opsi "Display" pada kedua Bookmark sambil membiarkan "Data" tercentang.
  - _Rationale EN_: Unchecking "Display" stops the Bookmark from toggling hidden/visible charts while continuing to reset slicers via "Data".
  - _Rationale ID_: Mematikan "Display" justru menghentikan fungsi tukar tampilan visual sementara filter tetap ter-reset.
- [   ] `opt_2`: **EN:** Switch from "All visuals" to "Selected visuals" with "Data" still checked on the Region slicer. | **ID:** Ubah dari "All visuals" menjadi "Selected visuals" dengan "Data" tetap tercentang pada slicer Region.
  - _Rationale EN_: Keeping "Data" checked on the slicer continues resetting the user selection upon bookmark click.
  - _Rationale ID_: Membiarkan "Data" tercentang pada slicer tetap akan mengembalikan filter ke kondisi awal.
- [   ] `opt_3`: **EN:** Enable "Current Page" only while deleting all items inside the Selection pane. | **ID:** Aktifkan hanya "Current Page" sambil menghapus seluruh item di dalam panel Selection.
  - _Rationale EN_: Deleting visuals from the report removes both chart and table completely.
  - _Rationale ID_: Menghapus item dari panel Selection berarti menghapus grafik dan tabel dari laporan.

- **Explanation (EN)**: For pure UI view-switching bookmarks (toggling chart vs table visibility), unchecking "Data" ensures active user slicers, cross-highlights, and drill states remain untouched.
- **Explanation (ID)**: Untuk Bookmark pengalih tampilan visual (grafik vs tabel), menonaktifkan centang "Data" memastikan pilihan slicer dan filter aktif pengguna tidak ikut ter-reset.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0043 — evaluation | L1 (Understand / conceptual)

- **EN Stem**: An executive selects `Year = 2026` and `Channel = Online` on a Regional Summary page, then right-clicks `Customer A` to drill through to a `Customer Detail` page. On the destination page, `Customer A` appears, yet transactions from 2024–2025 and Wholesale channels also show up. What Drillthrough setting on `Customer Detail` is misconfigured?
- **ID Stem**: Seorang eksekutif memilih `Year = 2026` dan `Channel = Online` di halaman Ringkasan Regional, lalu klik-kanan `Customer A` untuk drillthrough ke halaman `Customer Detail`. Pada halaman tujuan, `Customer A` tampil, namun transaksi tahun 2024–2025 serta kanal Wholesale ikut muncul. Pengaturan Drillthrough mana di `Customer Detail` yang keliru?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Drillthrough Navigation — Keep All Filters Context Propagation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Toggle "Cross-report" drillthrough to Off inside Power BI Desktop File Options. | **ID:** Matikan "Cross-report" drillthrough di dalam File Options Power BI Desktop.
  - _Rationale EN_: Cross-report controls navigation across separate published reports, not filter propagation between pages in the same `.pbix`.
  - _Rationale ID_: Cross-report mengatur navigasi antarlaporan terpisah, bukan penerusan filter antarhalaman dalam satu `.pbix`.
- [   ] `opt_1`: **EN:** Delete the automatic Back button icon generated on the `Customer Detail` canvas. | **ID:** Hapus ikon tombol Kembali otomatis yang dibuat di kanvas `Customer Detail`.
  - _Rationale EN_: The Back button only returns users to the source page and does not alter filter transfer.
  - _Rationale ID_: Tombol Kembali hanya memulangkan pengguna ke halaman asal tanpa memengaruhi pewarisan filter.
- [   ] `opt_2`: **EN:** Change the `CustomerID` drillthrough field from "Used as category" to "Summarized as Count". | **ID:** Ubah kolom drillthrough `CustomerID` dari "Used as category" menjadi "Summarized as Count".
  - _Rationale EN_: Categorical drillthrough fields match exact entity keys; changing summarization breaks individual customer drillthrough.
  - _Rationale ID_: Kolom drillthrough kategorikal mencocokkan kunci entitas secara persis; mengubahnya menjadi Count merusak konteks pelanggan.
- [KEY] `opt_3`: **EN:** Enable "Keep all filters" on the Drillthrough field well on the `Customer Detail` page. | **ID:** Aktifkan "Keep all filters" pada area Drillthrough field well di halaman `Customer Detail`.
  - _Rationale EN_: Correct: With "Keep all filters" turned off, only the explicit Drillthrough field (`Customer`) passes through, ignoring outer source slicers (`Year`, `Channel`).
  - _Rationale ID_: Benar: Saat "Keep all filters" mati, hanya kolom pemicu drillthrough (`Customer`) yang diteruskan sementara slicer `Year` dan `Channel` dari halaman asal diabaikan.

- **Explanation (EN)**: Enabling "Keep all filters" in the destination page Drillthrough well ensures all active source-page filters (`Year`, `Channel`, etc.) travel alongside the drilled entity key.
- **Explanation (ID)**: Mengaktifkan "Keep all filters" di panel Drillthrough halaman tujuan memastikan seluruh filter aktif dari halaman asal ikut terbawa bersama entitas yang dipilih.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0044 — evaluation | L2 (Apply / situational_judgment)

- **EN Stem**: Stakeholders want a `FiscalQuarter` slicer placed visibly only on Page 1 (`Overview`), while automatically applying that chosen quarter to Page 2 (`Margin`) and Page 3 (`Expenses`) without consuming canvas space on Pages 2 and 3. How should the analyst configure the Sync Slicers pane?
- **ID Stem**: Pemangku kepentingan ingin slicer `FiscalQuarter` hanya tampil di Halaman 1 (`Overview`), namun pilihan kuartal tersebut otomatis berlaku di Halaman 2 (`Margin`) dan Halaman 3 (`Expenses`) tanpa memakan ruang kanvas di Halaman 2 dan 3. Bagaimana analis harus mengatur panel Sync Slicers?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Report Usability — Sync Slicers State vs Canvas Visibility | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace the `FiscalQuarter` slicer with a Report-Level Filter inside the Filters pane hidden from all readers. | **ID:** Ganti slicer `FiscalQuarter` dengan Report-Level Filter di panel Filters yang disembunyikan dari seluruh pembaca.
  - _Rationale EN_: Hiding a static Report-Level Filter prevents users from changing quarters interactively on Page 1.
  - _Rationale ID_: Menyembunyikan Report-Level Filter statis membuat pengguna tidak bisa mengganti kuartal di Halaman 1.
- [   ] `opt_1`: **EN:** Assign a different Sync Group Name to each of the three pages under Advanced options. | **ID:** Berikan Sync Group Name yang berbeda pada masing-masing ketiga halaman di opsi Lanjutan.
  - _Rationale EN_: Different group names isolate slicers from syncing with one another.
  - _Rationale ID_: Nama grup sinkronisasi yang berbeda justru memutus sinkronisasi antarslicer.
- [KEY] `opt_2`: **EN:** Check Sync and Visible for Page 1, and check Sync only (uncheck Visible) for Pages 2 and 3. | **ID:** Centang Sync dan Visible untuk Halaman 1, serta centang Sync saja (kosongkan Visible) untuk Halaman 2 dan 3.
  - _Rationale EN_: Correct: Checking Sync copies the slicer selection cleanly to Pages 2 and 3 while unchecking Visible hides the duplicate slicer UI.
  - _Rationale ID_: Benar: Mencentang Sync meneruskan pilihan filter ke Halaman 2 dan 3 sementara mengosongkan Visible menyembunyikan visual slicer di sana.
- [   ] `opt_3`: **EN:** Check Visible on all three pages and leave Sync unchecked on Pages 2 and 3. | **ID:** Centang Visible di ketiga halaman dan biarkan Sync tidak dicentang di Halaman 2 dan 3.
  - _Rationale EN_: Checking Visible without Sync shows redundant slicers that fall out of sync across pages.
  - _Rationale ID_: Mencentang Visible tanpa Sync memunculkan slicer ganda yang tidak saling tersinkronisasi.

- **Explanation (EN)**: In Power BI Sync Slicers, the Sync column binds filter state across pages while the Visible column controls whether the slicer widget renders on each page.
- **Explanation (ID)**: Pada panel Sync Slicers, kolom Sync menyinkronkan nilai filter antarhalaman sedangkan kolom Visible mengatur tampil-tidaknya visual slicer di tiap halaman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0045 — evaluation | L2 (Apply / situational_judgment)

- **EN Stem**: Business executives using the Power BI Q&A visual routinely type "show top line by branch" or "yearly turnover", but Q&A underlines those words in red because the semantic measure is named `Total Sales`. How should the analyst teach Q&A these terms without breaking existing report measure references?
- **ID Stem**: Eksekutif bisnis yang memakai visual Q&A Power BI sering mengetikkan "show top line by branch" atau "yearly turnover", namun Q&A menggarisbawahi kata tersebut merah karena nama measure resminya adalah `Total Sales`. Bagaimana analis mengenalkan istilah tersebut ke Q&A tanpa merusak referensi laporan yang ada?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Stakeholder Usability — Q&A Linguistic Synonyms & Terminology Mapping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Turn off Q&A interactivity for a static glossary box. | **ID:** Matikan visual Q&A dan pakai kotak glosarium statis.
  - _Rationale EN_: Removing Q&A forfeits natural-language ad-hoc querying for executives.
  - _Rationale ID_: Menghapus visual Q&A menghilangkan kemampuan tanya-jawab data ad-hoc bagi pimpinan.
- [KEY] `opt_1`: **EN:** Add `"top line"` and `"turnover"` as Synonyms on `Total Sales` in Model view. | **ID:** Tambahkan `"top line"` dan `"turnover"` sebagai Synonyms pada `Total Sales`.
  - _Rationale EN_: Correct: Model synonyms map business vocabulary directly to `Total Sales` in Q&A while leaving canonical DAX names untouched.
  - _Rationale ID_: Benar: Sinonim di Model view menghubungkan kosakata bisnis ke `Total Sales` pada Q&A tanpa mengubah nama asli measure DAX.
- [   ] `opt_2`: **EN:** Rename the `Total Sales` measure simultaneously to `Total_Sales_Turnover_TopLine`. | **ID:** Ganti nama measure `Total Sales` sekaligus menjadi `Total_Sales_Turnover_TopLine`.
  - _Rationale EN_: Awkward concatenated names clutter chart headers and still fail natural phrasing like `"turnover"`.
  - _Rationale ID_: Nama gabungan yang panjang mengotori judul grafik dan tetap tidak cocok dengan kueri bahasa alami.
- [   ] `opt_3`: **EN:** Duplicate `Total Sales` into ten identical measures named after every executive slang phrase. | **ID:** Gandakan `Total Sales` menjadi sepuluh measure identik sesuai setiap istilah slang eksekutif.
  - _Rationale EN_: Cloning duplicate measures clutters the Fields pane and confuses self-service report builders.
  - _Rationale ID_: Menggandakan measure yang sama memadati daftar Fields dan membingungkan pembuat laporan lain.

- **Explanation (EN)**: Adding business synonyms to measures, columns, and tables in Model view or the Q&A linguistic schema lets users query naturally without cluttering the semantic model with duplicate fields.
- **Explanation (ID)**: Menambahkan sinonim bisnis pada measure, kolom, dan tabel di Model view atau pengaturan Q&A membuat pencarian bahasa alami akurat tanpa menggandakan definisi model.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0046 — evaluation | L4 (Evaluate / situational_judgment)

- **EN Stem**: An accessibility audit flags a corporate dashboard because screen-reader and keyboard-only users jump erratically between decorative background rectangles and header logos before reaching main KPI cards, while charts lack spoken summaries. Which Power BI authoring adjustments resolve both findings?
- **ID Stem**: Audit aksesibilitas menandai dasbor perusahaan karena pengguna pembaca layar dan papan ketik melompat acak ke kotak latar dekoratif serta logo sebelum mencapai kartu KPI utama, sementara grafik belum memiliki ringkasan suara. Penyesuaian Power BI mana yang menuntaskan kedua temuan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Inclusive Report Standards — Tab Order, Alt Text & WCAG Contrast | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Set logical Tab Order (skipping decorative shapes) and write descriptive Alt Text. | **ID:** Atur Tab Order logis (lewati bentuk dekoratif) dan tulis Alt Text deskriptif.
  - _Rationale EN_: Correct: Tab Order skips non-informative shapes while guiding keyboard focus top-to-bottom, and Alt Text (static or DAX-driven) narrates visual insights.
  - _Rationale ID_: Benar: Tab Order melewati elemen dekoratif dan memandu fokus secara runtut, sedangkan Alt Text membacakan ringkasan wawasan visual.
- [   ] `opt_1`: **EN:** Increase canvas zoom to 200% and replace all interactive visuals with raster PNG screenshots. | **ID:** Perbesar zoom kanvas ke 200% dan ganti seluruh visual interaktif dengan tangkapan layar PNG.
  - _Rationale EN_: Raster screenshots strip keyboard table navigation, tooltips, and dynamic screen-reader data access.
  - _Rationale ID_: Gambar PNG statis menghilangkan navigasi tabel papan ketik dan pembacaan data dinamis oleh screen reader.
- [   ] `opt_2`: **EN:** Hide all KPI cards via the eyeball icon in Selection. | **ID:** Sembunyikan kartu KPI lewat ikon mata di Selection.
  - _Rationale EN_: Hiding visuals via the eye icon removes KPI cards from sighted and non-sighted users alike.
  - _Rationale ID_: Menyembunyikan visual lewat ikon mata menghilangkan kartu KPI bagi seluruh pengguna.
- [   ] `opt_3`: **EN:** Turn off visual headers and tooltips across the page so keyboard shortcuts cannot open focus mode. | **ID:** Matikan header visual dan tooltip di seluruh halaman agar pintasan papan ketik tidak membuka mode fokus.
  - _Rationale EN_: Disabling keyboard shortcuts and focus mode reduces accessibility rather than improving navigation.
  - _Rationale ID_: Mematikan pintasan papan ketik dan mode fokus justru menghambat aksesibilitas pengguna disabilitas.

- **Explanation (EN)**: Power BI accessibility best practices combine Selection Pane Tab Order (excluding decorative shapes), meaningful static or dynamic DAX Alt Text, accessible themes with sufficient color contrast, and keyboard-navigable visual headers.
- **Explanation (ID)**: Praktik aksesibilitas Power BI memadukan pengaturan Tab Order pada panel Selection, pengisian Alt Text yang jelas (statis atau dinamis DAX), serta kontras warna tema yang ramah buta warna.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0047 — evaluation | L1 (Understand / conceptual)

- **EN Stem**: An analyst builds a multi-series Line Chart plotting `Daily Claims` on the Y-axis, `Region` in the Legend well, and `MonthName` (Text) on a Categorical X-axis—and discovers the "Find anomalies" toggle is missing in the Analytics pane. Why is Anomaly Detection unavailable?
- **ID Stem**: Seorang analis membuat Line Chart multi-seri dengan `Daily Claims` di sumbu Y, `Region` di Legend, dan `MonthName` (Teks) pada sumbu X Kategorikal—lalu mendapati opsi "Find anomalies" tidak muncul di panel Analytics. Mengapa Deteksi Anomali tidak tersedia?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: AI Visual Analytics — Line Chart Anomaly Detection Prerequisites | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Anomaly Detection requires a Power BI Premium P3 capacity and never runs inside Power BI Desktop. | **ID:** Deteksi Anomali mewajibkan kapasitas Power BI Premium P3 dan tidak pernah berjalan di Power BI Desktop.
  - _Rationale EN_: Line-chart Anomaly Detection runs natively inside Power BI Desktop as well as Pro and Premium workspaces.
  - _Rationale ID_: Fitur Deteksi Anomali pada grafik garis dapat dijalankan langsung di Power BI Desktop maupun Pro.
- [   ] `opt_1`: **EN:** Anomaly Detection only works on Pie Charts and Filled Maps. | **ID:** Deteksi Anomali hanya berfungsi pada Pie Chart dan Filled Map.
  - _Rationale EN_: Anomaly Detection is strictly a Line Chart Analytics feature, not supported on Pie Charts or Maps.
  - _Rationale ID_: Deteksi Anomali merupakan fitur khusus Line Chart dan tidak tersedia pada diagram lingkaran maupun peta.
- [   ] `opt_2`: **EN:** Anomaly Detection requires switching the semantic model from Import mode to DirectQuery. | **ID:** Deteksi Anomali mewajibkan pengubahan mode model semantik dari Import ke DirectQuery.
  - _Rationale EN_: Import mode fully supports Anomaly Detection.
  - _Rationale ID_: Mode Import sepenuhnya mendukung fitur Deteksi Anomali.
- [KEY] `opt_3`: **EN:** Requires a single-series Line Chart with a Continuous Date/Time X-axis. | **ID:** Mensyaratkan Line Chart seri tunggal dengan sumbu X Tanggal/Waktu Kontinu.
  - _Rationale EN_: Correct: Built-in Anomaly Detection operates exclusively on continuous time-series line charts without Legend or Secondary Y-axis fields.
  - _Rationale ID_: Benar: Deteksi Anomali bawaan hanya aktif pada grafik garis deret waktu kontinu tanpa pembagian Legend atau sumbu Y sekunder.

- **Explanation (EN)**: Power BI Anomaly Detection in the Analytics pane requires a standard Line Chart with a continuous Date/Time hierarchy/column on the X-axis and no Legend or Secondary Y-axis fields.
- **Explanation (ID)**: Deteksi Anomali pada panel Analytics membutuhkan visual Line Chart dengan sumbu X Tanggal/Waktu kontinu serta tanpa kolom Legend atau sumbu Y sekunder.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0048 — evaluation | L3 (Analyze / situational_judgment)

- **EN Stem**: A telecom retention lead wants two distinct views: (1) an automated statistical ranking showing which customer attributes (contract length, support tickets, tenure) most strongly raise churn probability, and (2) an interactive tree letting managers split `Total Churn` freely across `Region -> Plan -> Channel`. Which pair of visuals fits these roles?
- **ID Stem**: Pimpinan retensi telekomunikasi menginginkan dua tampilan berbeda: (1) pemeringkatan statistik otomatis mengenai atribut pelanggan mana (lama kontrak, tiket keluhan, masa berlangganan) yang paling kuat menaikkan peluang churn, dan (2) pohon interaktif agar manajer leluasa memecah `Total Churn` ke `Region -> Plan -> Channel`. Pasangan visual mana yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: AI Visuals — Key Influencers vs Decomposition Tree | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Waterfall Chart for automated ML driver ranking; Funnel Chart for multi-level tree exploration. | **ID:** Waterfall Chart untuk pemeringkatan pendorong ML; Funnel Chart untuk eksplorasi pohon multi-tingkat.
  - _Rationale EN_: Waterfall charts track sequential running totals and Funnel charts track stage conversion, neither running ML driver ranking or multi-branch trees.
  - _Rationale ID_: Waterfall menunjukkan perubahan kumulatif berurutan dan Funnel melacak konversi tahapan, bukan pemeringkatan ML.
- [   ] `opt_1`: **EN:** Smart Narrative for both views without adding any dimensional fields. | **ID:** Smart Narrative untuk kedua tampilan tanpa menambahkan kolom dimensi apa pun.
  - _Rationale EN_: Smart Narrative summarizes existing page visuals in text rather than computing interactive multi-dimension trees or driver regressions.
  - _Rationale ID_: Smart Narrative sekadar merangkum visual lain dalam bentuk teks, bukan menyajikan analisis regresi pendorong atau pohon interaktif.
- [KEY] `opt_2`: **EN:** Key Influencers for driver ranking; Decomposition Tree for ad-hoc splits. | **ID:** Key Influencers untuk peringkat pendorong; Decomposition Tree untuk pemecahan bebas.
  - _Rationale EN_: Correct: Key Influencers performs ML statistical regression/clustering to rank top drivers, while Decomposition Tree supports ad-hoc AI or manual path splitting.
  - _Rationale ID_: Benar: Key Influencers menjalankan analisis statistik untuk mengurutkan pendorong utama, sedangkan Decomposition Tree mendukung pemecahan dimensi secara ad-hoc.
- [   ] `opt_3`: **EN:** Decomposition Tree for statistical logistic regression; Ribbon Chart for hierarchical AI splits. | **ID:** Decomposition Tree untuk regresi logistik statistik; Ribbon Chart untuk pemecahan AI hierarkis.
  - _Rationale EN_: Decomposition Tree aggregates additive measures across chosen dimensions rather than computing regression odds ratios, and Ribbon Chart ranks category order over time.
  - _Rationale ID_: Decomposition Tree hanya mengagregasi nilai antar-dimensi tanpa menghitung regresi peluang, sedangkan Ribbon Chart menampilkan perubahan peringkat waktu.

- **Explanation (EN)**: Key Influencers uses ML.NET regression/decision-tree modeling to quantify which attributes drive a metric or category; Decomposition Tree enables interactive multi-dimension breakdown with optional High/Low AI splits.
- **Explanation (ID)**: Key Influencers memakai pemodelan statistik ML untuk memeringkat faktor pendorong utama suatu target, sedangkan Decomposition Tree memfasilitasi pemecahan ukuran di berbagai dimensi secara fleksibel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0049 — evaluation | L2 (Apply / situational_judgment)

- **EN Stem**: A critical sales dataset in a Power BI Pro workspace requires refreshes every 2 hours during a 16-hour global business day (8 slots), and the BI ops team wants instant emails whenever a refresh breaks—even if the original `.pbix` publisher is away on vacation. How should scheduled refresh settings be configured?
- **ID Stem**: Dataset penjualan kritis di ruang kerja Power BI Pro membutuhkan refresh tiap 2 jam sepanjang 16 jam kerja global (8 slot), dan tim operasi BI menginginkan email seketika bila refresh gagal—meski penerbit awal `.pbix` sedang cuti. Bagaimana pengaturan jadwal refresh harus dikonfigurasi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Operational Monitoring — Refresh Cadence Limits & Failure Alerts | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Configure a Personal Gateway on the vacationing analyst laptop to email failures via Outlook macros. | **ID:** Pasang Personal Gateway di laptop analis yang cuti untuk mengirim email galat melalui makro Outlook.
  - _Rationale EN_: Laptop Personal Gateways fail completely when the laptop is closed or offline during vacation.
  - _Rationale ID_: Personal Gateway di laptop akan mati total saat laptop ditutup atau tidak terhubung selama cuti.
- [KEY] `opt_1`: **EN:** Schedule 8 daily slots (the Pro maximum) and add the BI Ops distribution alias under "Send refresh failure notifications to". | **ID:** Jadwalkan 8 slot harian (batas maks Pro) dan masukkan alamat milis BI Ops pada "Send refresh failure notifications to".
  - _Rationale EN_: Correct: Pro allows up to 8 scheduled refreshes daily (48 requires PPU/Premium), and adding a team distribution list ensures failures never go unnoticed.
  - _Rationale ID_: Benar: Pro mendukung hingga 8 jadwal refresh harian, dan menambahkan milis tim pada daftar notifikasi kegagalan mencegah gangguan terlewat saat penerbit cuti.
- [   ] `opt_2`: **EN:** Schedule 24 hourly refresh slots inside the Pro workspace so refreshes run around the clock. | **ID:** Jadwalkan 24 slot refresh per jam di dalam ruang kerja Pro agar berjalan sepanjang hari.
  - _Rationale EN_: Power BI Pro workspaces strictly cap scheduled refreshes at 8 per 24 hours; 24/48 slots require Premium or PPU.
  - _Rationale ID_: Ruang kerja Pro dibatasi maksimal 8 jadwal refresh per hari; 24 hingga 48 slot memerlukan Premium atau PPU.
- [   ] `opt_3`: **EN:** Disable failure notifications so Power BI auto-disables the schedule silently after four consecutive errors. | **ID:** Matikan notifikasi kegagalan agar Power BI menonaktifkan jadwal secara diam-diam setelah empat galat beruntun.
  - _Rationale EN_: Silent auto-disablement after consecutive failures leaves executives reading stale numbers for weeks.
  - _Rationale ID_: Penonaktifan diam-diam setelah galat beruntun membuat pimpinan terus membaca data usang tanpa sadar.

- **Explanation (EN)**: Power BI Pro limits scheduled refreshes to 8 times/day (Premium/PPU allow 48/day). Always route "Send refresh failure notifications to" toward an active team email group rather than relying solely on the individual dataset owner.
- **Explanation (ID)**: Power BI Pro membatasi refresh terjadwal hingga 8 kali sehari (48 kali di Premium/PPU). Mengarahkan notifikasi kegagalan ke grup email tim operasi menjamin respons cepat saat pemilik asli berhalangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## MS-PL-300-0050 — evaluation | L5 (Evaluate / complex_case)

- **EN Stem**: An enterprise runs three Fabric/Premium workspaces (`Sales-Dev`, `Sales-Test`, `Sales-Prod`). Currently, analysts download `.pbix` files from Dev, edit SQL connection parameters locally in Desktop, and re-publish over `Sales-Prod`, occasionally wiping Prod refresh histories or accidentally shipping Dev tables to executives. Which release workflow eliminates manual `.pbix` re-uploads?
- **ID Stem**: Perusahaan menjalankan tiga ruang kerja Fabric/Premium (`Sales-Dev`, `Sales-Test`, `Sales-Prod`). Saat ini analis mengunduh `.pbix` dari Dev, menyunting parameter SQL secara lokal di Desktop, lalu menerbitkan ulang menimpa `Sales-Prod` sehingga kadang menghapus riwayat refresh Prod atau tak sengaja mengirim data Dev ke eksekutif. Alur rilis mana yang menghilangkan unggah ulang `.pbix` manual?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-PL300-LEARN` — Study Guide for Exam PL-300: Microsoft Power BI Data Analyst (Section: Application Lifecycle Management — Deployment Pipelines & Stage Rules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Assign the three workspaces to a Deployment Pipeline and bind Stage Deployment Rules for parameters and data sources in Test and Prod. | **ID:** Hubungkan ketiga ruang kerja ke Deployment Pipeline dan tetapkan Aturan Deployment (parameter & sumber data) di tahap Test dan Prod.
  - _Rationale EN_: Correct: Deployment Pipelines promote validated artifacts across Dev -> Test -> Prod while preserving stage-specific connection rules and incremental partitions.
  - _Rationale ID_: Benar: Deployment Pipeline mempromosikan artefak secara terkontrol dari Dev -> Test -> Prod sekaligus mempertahankan aturan koneksi serta partisi inkremental produksi.
- [   ] `opt_1`: **EN:** Grant all report authors Admin access directly in `Sales-Prod` so they develop visuals live in production. | **ID:** Berikan akses Admin langsung kepada semua pembuat laporan di `Sales-Prod` agar mereka merancang visual langsung di produksi.
  - _Rationale EN_: Developing live in Production destroys change isolation, QA sign-off, and stability for business consumers.
  - _Rationale ID_: Mengembangkan laporan langsung di ruang kerja Produksi menghilangkan tahap pengujian QA dan membahayakan pengguna bisnis.
- [   ] `opt_2`: **EN:** Disable Deployment Rules so `Sales-Prod` inherits `Sales-Dev` SQL Server strings on every deploy. | **ID:** Matikan Deployment Rules agar `Sales-Prod` mewarisi string SQL Server `Sales-Dev` pada setiap rilis.
  - _Rationale EN_: Deploying without Stage Rules causes Production reports to query the unvalidated Dev database.
  - _Rationale ID_: Merilis tanpa Deployment Rules membuat laporan Produksi membaca basis data Dev yang belum terverifikasi.
- [   ] `opt_3`: **EN:** Export `.pbit` templates to email after every visual tweak and ask executives to refresh locally in Desktop. | **ID:** Ekspor templat `.pbit` lewat email tiap ada perubahan visual lalu minta eksekutif melakukan refresh lokal di Desktop.
  - _Rationale EN_: Distributing `.pbit` files bypasses Power BI Service governance, Apps, RLS, and scheduled refresh entirely.
  - _Rationale ID_: Membagikan berkas `.pbit` melewati tata kelola Power BI Service, App, RLS, maupun refresh terjadwal.

- **Explanation (EN)**: Power BI Deployment Pipelines enforce structured ALM across Dev, Test, and Prod workspaces; stage-level Data Source and Parameter rules automatically re-point datasets to Test/Prod databases upon promotion.
- **Explanation (ID)**: Deployment Pipeline Power BI menertibkan siklus rilis Dev -> Test -> Prod di layanan cloud, dengan aturan sumber data dan parameter per tahap sehingga koneksi produksi terjaga otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

