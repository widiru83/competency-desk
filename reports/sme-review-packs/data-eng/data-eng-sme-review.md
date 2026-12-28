# SME Offline Review Sheet — DATA-ENG (v1.5.0)

- **Generated**: `2026-12-28T22:20:52.833Z`
- **Package Version**: `v1.5.0`
- **Package SHA-256**: `c764f0c7c22dd54445f329f262755b96c2a3e0f66e00daa14e341b8189b6bb07`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## DATA-ENG-0001 — governance | L2 (Apply / situational_judgment)

- **EN Stem**: An upstream checkout microservice team plans to rename total_cents to gross_amount_cents in its Kafka Avro event, which feeds four finance models. How should the data platform team prevent silent downstream breakage?
- **ID Stem**: Tim layanan mikro checkout hulu berencana mengganti nama total_cents menjadi gross_amount_cents pada event Avro Kafka yang memasok empat model keuangan. Bagaimana tim platform data mencegah kerusakan hilir secara diam-diam?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Data Contracts | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Convert the Kafka topic payload from Avro to schemaless JSON strings to avoid field checks. | **ID:** Ubah payload topik Kafka dari Avro menjadi string JSON tanpa skema untuk menghindari pemeriksaan.
  - _Rationale EN_: Dropping schema enforcement eliminates type safety and makes contract violations harder to detect.
  - _Rationale ID_: Menghapus penegakan skema menghilangkan keamanan tipe dan menyulitkan deteksi pelanggaran kontrak.
- [KEY] `opt_1`: **EN:** Require a dual-field contract version with CI compatibility checks and a deprecation window. | **ID:** Wajibkan versi kontrak dual-field dengan uji kompatibilitas CI dan masa penghentian bertahap.
  - _Rationale EN_: Correct: Adding the new field alongside the old one under a versioned contract preserves backward compatibility during consumer migration.
  - _Rationale ID_: Benar: Menambahkan kolom baru bersama kolom lama dalam kontrak berversi menjaga kompatibilitas mundur selama migrasi.
- [   ] `opt_2`: **EN:** Disable schema registry validation temporarily so producers can publish the renamed field immediately. | **ID:** Nonaktifkan validasi schema registry sementara agar produser dapat langsung menerbitkan kolom baru.
  - _Rationale EN_: Disabling schema validation shifts breaking changes into production tables and corrupts financial metrics.
  - _Rationale ID_: Menonaktifkan validasi skema memindahkan kerusakan ke tabel produksi dan merusak metrik keuangan.
- [   ] `opt_3`: **EN:** Instruct finance analysts to rewrite all four downstream SQL models manually after deployment. | **ID:** Minta analis keuangan menulis ulang keempat model SQL hilir secara manual setelah rilis.
  - _Rationale EN_: Reactive manual rewrites guarantee pipeline downtime and inconsistent revenue reporting.
  - _Rationale ID_: Penulisan ulang manual setelah rilis memastikan gangguan pipeline dan pelaporan pendapatan yang tidak konsisten.

- **Explanation (EN)**: Under DAMA-DMBOK2 data integration and contract practices, producers must evolve schemas compatibly—adding new fields, validating in CI against a schema registry, and maintaining old fields through an agreed deprecation period.
- **Explanation (ID)**: Berdasarkan praktik kontrak data DAMA-DMBOK2, produser harus mengevolusikan skema secara kompatibel dengan menambah field baru, memvalidasi di CI, dan mempertahankan field lama hingga masa migrasi selesai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0002 — governance | L3 (Analyze / analytical)

- **EN Stem**: Before altering the FX rounding precision on a Silver ledger table, an analytics engineer needs to identify every regulatory report and ML feature that depends on net_settled_usd. Which metadata capability provides this exact dependency map?
- **ID Stem**: Sebelum mengubah presisi pembulatan kurs pada tabel ledger Silver, seorang analytics engineer perlu memetakan setiap laporan regulasi dan fitur ML yang bergantung pada net_settled_usd. Kapabilitas metadata mana yang menyediakan peta dependensi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Metadata Management — Data Lineage | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** PostgreSQL pg_stat_activity snapshots showing currently executing ad-hoc user queries. | **ID:** Snapshot pg_stat_activity PostgreSQL yang menampilkan kueri ad-hoc pengguna yang sedang berjalan.
  - _Rationale EN_: Active session snapshots miss scheduled batch jobs, BI extracts, and historical transformation dependencies.
  - _Rationale ID_: Snapshot sesi aktif melewatkan job batch terjadwal, ekstrak BI, dan dependensi transformasi historis.
- [   ] `opt_1`: **EN:** Object storage bucket access logs recording Parquet file reads by IAM service accounts. | **ID:** Log akses bucket penyimpanan objek yang mencatat pembacaan file Parquet oleh akun layanan IAM.
  - _Rationale EN_: Storage access logs show which service read a file, not which specific column entered a regulatory report.
  - _Rationale ID_: Log akses penyimpanan menunjukkan layanan yang membaca file, bukan kolom spesifik dalam laporan regulasi.
- [KEY] `opt_2`: **EN:** Automated column-level lineage parsed from SQL ASTs and pipeline execution logs. | **ID:** Silsilah data tingkat kolom otomatis yang diurai dari AST SQL dan log eksekusi pipeline.
  - _Rationale EN_: Correct: Column-level lineage traces specific attributes across joins, views, and exports to reveal exact downstream consumers.
  - _Rationale ID_: Benar: Lineage tingkat kolom melacak atribut spesifik lintas join, view, dan ekspor untuk memetakan konsumen hilir.
- [   ] `opt_3`: **EN:** Table-level row count monitoring comparing daily ingestion volumes in the Bronze landing zone. | **ID:** Pemantauan jumlah baris tingkat tabel yang membandingkan volume ingesti harian di zona Bronze.
  - _Rationale EN_: Row count checks detect volume drops, not which downstream columns or reports reference a specific field.
  - _Rationale ID_: Pemeriksaan jumlah baris mendeteksi penurunan volume, bukan laporan hilir yang merujuk kolom tertentu.

- **Explanation (EN)**: Column-level lineage combines SQL abstract syntax tree (AST) parsing with runtime lineage events (such as OpenLineage) so teams know precisely which downstream attributes are affected by a logic change.
- **Explanation (ID)**: Lineage tingkat kolom menggabungkan penguraian AST SQL dan event lineage runtime agar tim mengetahui secara presisi atribut hilir mana yang terdampak perubahan logika.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0003 — governance | L1 (Understand / conceptual)

- **EN Stem**: A regional sales mart finishes loading on time at 06:00 UTC, yet 18% of store_id values are NULL because POS terminals uploaded partial batches. Which DAMA-DMBOK2 data quality dimension failed?
- **ID Stem**: Sebuah mart penjualan regional selesai dimuat tepat waktu pukul 06.00 UTC, namun 18% nilai store_id bernilai NULL karena terminal POS mengunggah batch parsial. Dimensi kualitas data DAMA-DMBOK2 mana yang gagal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Dimensions of Data Quality | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Timeliness, because the warehouse refresh job completed before the 06:00 UTC morning cutoff. | **ID:** Timeliness, karena job pembaruan gudang data selesai sebelum batas waktu pagi pukul 06.00 UTC.
  - _Rationale EN_: The pipeline met its schedule SLA, so timeliness was satisfied while attribute population failed.
  - _Rationale ID_: Pipeline memenuhi SLA jadwal, sehingga timeliness terpenuhi sementara pengisian atribut gagal.
- [   ] `opt_1`: **EN:** Uniqueness, because NULL values in store_id violate relational foreign key constraints. | **ID:** Uniqueness, karena nilai NULL pada store_id melanggar batasan foreign key relasional.
  - _Rationale EN_: Uniqueness concerns duplicate entity records, not missing attribute values.
  - _Rationale ID_: Uniqueness berkaitan dengan duplikasi entitas, bukan nilai atribut yang hilang.
- [   ] `opt_2`: **EN:** Referential integrity, because POS terminals transmitted timestamps in local timezones. | **ID:** Referential integrity, karena terminal POS mengirimkan stempel waktu dalam zona waktu lokal.
  - _Rationale EN_: Timezone formatting relates to consistency or validity, not missing store_id values.
  - _Rationale ID_: Format zona waktu berkaitan dengan konsistensi atau validitas, bukan hilangnya nilai store_id.
- [KEY] `opt_3`: **EN:** Completeness, because required attribute values are missing despite on-time pipeline completion. | **ID:** Completeness, karena nilai atribut wajib hilang meskipun pipeline selesai tepat waktu.
  - _Rationale EN_: Correct: Completeness measures the proportion of stored data populated against expected non-null requirements.
  - _Rationale ID_: Benar: Completeness mengukur proporsi data yang terisi sesuai persyaratan non-null yang diharapkan.

- **Explanation (EN)**: DAMA-DMBOK2 separates completeness (presence of expected records and non-null mandatory fields) from timeliness (availability within SLA), uniqueness (no unintended duplicates), and validity (format/domain conformance).
- **Explanation (ID)**: DAMA-DMBOK2 memisahkan completeness (kelengkapan record dan kolom wajib) dari timeliness (ketersediaan tepat waktu), uniqueness (bebas duplikat), dan validity.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0004 — governance | L4 (Evaluate / situational_judgment)

- **EN Stem**: Three enterprise systems—CRM, Billing, and Support—sync customer profiles to an MDM hub. Support recently updated a customer address from an unverified chat, while Billing holds a KYC-verified address from last month. Which survivorship rule should produce the golden record?
- **ID Stem**: Tiga sistem perusahaan—CRM, Billing, dan Support—menyinkronkan profil pelanggan ke hub MDM. Support baru saja memperbarui alamat dari obrolan tak terverifikasi, sedangkan Billing menyimpan alamat terverifikasi KYC bulan lalu. Aturan survivorship mana yang paling tepat membentuk golden record?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Reference and Master Data — Survivorship Rules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Apply attribute-level source trust ranking so verified Billing outranks unverified Support. | **ID:** Terapkan peringkat kepercayaan sumber per atribut agar Billing terverifikasi mengungguli Support.
  - _Rationale EN_: Correct: Source-priority survivorship preserves high-assurance attributes instead of letting noisy channels overwrite verified data.
  - _Rationale ID_: Benar: Survivorship berbasis prioritas sumber menjaga atribut berjaminan tinggi agar tidak tertimpa kanal tak terverifikasi.
- [   ] `opt_1`: **EN:** Use last-write-wins across all attributes so the newest Support chat timestamp overwrites Billing. | **ID:** Gunakan last-write-wins untuk semua atribut agar stempel waktu obrolan Support menimpa Billing.
  - _Rationale EN_: Last-write-wins lets low-trust operational edits corrupt KYC-verified master records.
  - _Rationale ID_: Last-write-wins membiarkan suntingan operasional berkepercayaan rendah merusak data induk terverifikasi KYC.
- [   ] `opt_2`: **EN:** Concatenate both addresses into a single text column so downstream queries parse both values. | **ID:** Gabungkan kedua alamat menjadi satu kolom teks agar kueri hilir mengurai kedua nilai tersebut.
  - _Rationale EN_: Concatenation breaks address standardization, geocoding, and downstream join keys.
  - _Rationale ID_: Penggabungan teks merusak standardisasi alamat, geokoding, dan kunci penggabungan hilir.
- [   ] `opt_3`: **EN:** Create two separate golden customer IDs whenever source systems disagree on any attribute. | **ID:** Buat dua ID pelanggan golden terpisah setiap kali sistem sumber tidak sepakat pada atribut apa pun.
  - _Rationale EN_: Splitting entities defeats MDM consolidation and inflates customer counts.
  - _Rationale ID_: Memecah entitas menggagalkan konsolidasi MDM dan menggandakan jumlah pelanggan secara semu.

- **Explanation (EN)**: Effective MDM survivorship evaluates trust, verification status, and recency per attribute. A KYC-verified Billing address has higher authority than an unverified chat update.
- **Explanation (ID)**: Survivorship MDM yang efektif menilai tingkat kepercayaan, verifikasi, dan kebaruan per atribut sehingga alamat Billing terverifikasi KYC tetap diutamakan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0005 — governance | L2 (Apply / conceptual)

- **EN Stem**: A streaming platform upgrades its Kafka event producer to include a new optional promo_code field, while legacy Flink consumers will not be redeployed for two weeks. Which Schema Registry compatibility mode ensures legacy consumers keep reading new events safely?
- **ID Stem**: Sebuah platform streaming memperbarui produser event Kafka untuk menyertakan kolom opsional promo_code baru, sementara konsumen Flink lama baru akan diperbarui dua minggu lagi. Mode kompatibilitas Schema Registry mana yang memastikan konsumen lama tetap aman membaca event baru?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Architecture — Schema Evolution & Interoperability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Strict immutable mode, requiring a brand-new Kafka topic for every optional attribute added. | **ID:** Mode imutabel ketat, yang mewajibkan topik Kafka baru setiap kali atribut opsional ditambahkan.
  - _Rationale EN_: Creating new topics per optional field fragments consumers and breaks topic-level ordering.
  - _Rationale ID_: Membuat topik baru untuk setiap field opsional memecah konsumen dan merusak urutan pesan.
- [KEY] `opt_1`: **EN:** FORWARD compatibility, allowing older consumer schemas to read messages written with newer schemas. | **ID:** Kompatibilitas FORWARD, yang memungkinkan skema konsumen lama membaca pesan berskema baru.
  - _Rationale EN_: Correct: Forward compatibility guarantees that older readers can deserialize payloads produced under newer schema versions.
  - _Rationale ID_: Benar: Kompatibilitas forward menjamin pembaca lama dapat mendeserialisasi payload dari versi skema yang lebih baru.
- [   ] `opt_2`: **EN:** NONE mode, disabling compatibility checks so producers and consumers negotiate formats dynamically. | **ID:** Mode NONE, menonaktifkan pemeriksaan kompatibilitas agar produser dan konsumen bernegosiasi dinamis.
  - _Rationale EN_: NONE disables registry protection and risks runtime deserialization crashes.
  - _Rationale ID_: Mode NONE menonaktifkan proteksi registry dan berisiko memicu kegagalan deserialisasi runtime.
- [   ] `opt_3`: **EN:** BACKWARD_TRANSITIVE mode alone, which only guarantees new consumers can read historical records. | **ID:** Mode BACKWARD_TRANSITIVE saja, yang hanya menjamin konsumen baru dapat membaca rekaman historis.
  - _Rationale EN_: Backward compatibility protects newer consumers reading older data, not older consumers reading newer data.
  - _Rationale ID_: Kompatibilitas backward melindungi konsumen baru membaca data lama, bukan konsumen lama membaca data baru.

- **Explanation (EN)**: In Avro/Protobuf schema registries, FORWARD compatibility ensures existing (older) consumers can ignore newly added fields or use defaults when reading messages from upgraded producers. FULL compatibility satisfies both directions.
- **Explanation (ID)**: Dalam schema registry Avro/Protobuf, kompatibilitas FORWARD memastikan konsumen lama dapat mengabaikan kolom baru saat membaca pesan dari produser baru.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0006 — governance | L2 (Apply / situational_judgment)

- **EN Stem**: During a quarterly board review, Marketing reports 1.4M "Active Customers" (logged in within 30 days) while Finance reports 920K (billed within 30 days). How should a data steward eliminate this recurring discrepancy?
- **ID Stem**: Saat tinjauan dewan kuartalan, Pemasaran melaporkan 1,4 juta "Pelanggan Aktif" (login dalam 30 hari) sedangkan Keuangan melaporkan 920 ribu (ditagih dalam 30 hari). Bagaimana data steward menghilangkan perbedaan berulang ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Business Glossary & Stewardship | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Restrict Finance from querying warehouse tables so only Marketing publishes customer counts. | **ID:** Batasi akses Keuangan ke tabel gudang data agar hanya Pemasaran yang menerbitkan jumlah pelanggan.
  - _Rationale EN_: Blocking legitimate financial reporting hides revenue-active metrics needed by leadership.
  - _Rationale ID_: Memblokir pelaporan keuangan yang sah menyembunyikan metrik pelanggan berbayar yang dibutuhkan pimpinan.
- [   ] `opt_1`: **EN:** Rename both database tables in Bronze storage without updating BI dashboard labels. | **ID:** Ubah nama kedua tabel di penyimpanan Bronze tanpa memperbarui label dasbor BI.
  - _Rationale EN_: Renaming raw tables without semantic glossary alignment leaves BI ambiguity intact.
  - _Rationale ID_: Mengubah nama tabel mentah tanpa penyelarasan glosarium semantik membiarkan ambiguitas BI berlanjut.
- [KEY] `opt_2`: **EN:** Publish distinct glossary terms bound to certified semantic SQL and retire aliases. | **ID:** Publikasikan istilah glosarium terpisah yang terikat SQL semantik tersertifikasi.
  - _Rationale EN_: Correct: Separating "Active Logged-In User" from "Active Billed Customer" in a governed glossary and semantic layer removes ambiguity.
  - _Rationale ID_: Benar: Memisahkan istilah di glosarium terkelola dan mengikatnya ke lapisan semantik tersertifikasi menghilangkan ambiguitas.
- [   ] `opt_3`: **EN:** Average the two numbers in executive slides so board members see a single blended KPI. | **ID:** Rata-ratakan kedua angka di slide eksekutif agar dewan melihat satu KPI gabungan.
  - _Rationale EN_: Averaging distinct business concepts produces a meaningless metric with no operational owner.
  - _Rationale ID_: Merata-ratakan dua konsep bisnis berbeda menghasilkan metrik tanpa makna dan tanpa pemilik.

- **Explanation (EN)**: DAMA-DMBOK2 assigns data stewards to curate unambiguous business glossary definitions and tie them to certified technical implementations in a semantic layer.
- **Explanation (ID)**: DAMA-DMBOK2 menugaskan data steward untuk menyusun definisi glosarium bisnis yang tidak ambigu dan menautkannya ke implementasi teknis tersertifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0007 — governance | L2 (Apply / situational_judgment)

- **EN Stem**: An e-commerce warehouse occasionally exposes inflated revenue numbers for three hours because duplicate payment events enter the Gold table before morning QA checks run. Which engineering control prevents bad data from reaching BI users?
- **ID Stem**: Gudang data e-commerce sesekali menampilkan angka pendapatan yang membengkak selama tiga jam karena event pembayaran duplikat masuk ke tabel Gold sebelum pemeriksaan QA pagi berjalan. Kontrol rekayasa mana yang mencegah data rusak mencapai pengguna BI?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Preventive Controls & Operational Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Schedule a weekly manual cleanup script every Sunday night to delete duplicate rows. | **ID:** Jadwalkan skrip pembersihan manual mingguan setiap Minggu malam untuk menghapus baris duplikat.
  - _Rationale EN_: Weekly cleanup leaves corrupted financial numbers visible to decision-makers all week.
  - _Rationale ID_: Pembersihan mingguan membiarkan angka keuangan yang rusak terlihat oleh pengambil keputusan sepanjang minggu.
- [   ] `opt_1`: **EN:** Disable primary key uniqueness checks in dbt tests to keep morning DAG runtimes under ten minutes. | **ID:** Nonaktifkan uji keunikan primary key di dbt agar durasi DAG pagi tetap di bawah sepuluh menit.
  - _Rationale EN_: Removing uniqueness checks eliminates the very guardrail meant to catch duplicate events.
  - _Rationale ID_: Menghapus uji keunikan menghilangkan pengaman utama untuk mendeteksi event duplikat.
- [   ] `opt_2`: **EN:** Ask BI dashboard viewers to add DISTINCT clauses inside every chart filter manually. | **ID:** Minta pengguna dasbor BI menambahkan klausa DISTINCT secara manual di setiap filter grafik.
  - _Rationale EN_: Pushing deduplication onto BI users breaks aggregations and cannot fix partial duplicates.
  - _Rationale ID_: Membebankan deduplikasi ke pengguna BI merusak agregasi dan tidak mengatasi duplikasi parsial.
- [KEY] `opt_3`: **EN:** Adopt Write-Audit-Publish to validate staging snapshots before atomic promotion. | **ID:** Terapkan Write-Audit-Publish untuk memvalidasi snapshot staging sebelum promosi.
  - _Rationale EN_: Correct: WAP isolates unverified writes on a staging branch/tag, runs uniqueness and balance assertions, and publishes atomically.
  - _Rationale ID_: Benar: WAP mengisolasi penulisan pada snapshot staging, menjalankan asersi keunikan, lalu mempromosikan secara atomik.

- **Explanation (EN)**: Write-Audit-Publish (WAP) leverages lakehouse branching or staging tables so data quality gates run before consumers ever query the committed snapshot.
- **Explanation (ID)**: Write-Audit-Publish (WAP) memanfaatkan branching atau tabel staging sehingga gerbang kualitas data berjalan sebelum konsumen melihat snapshot terbaru.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0008 — governance | L4 (Evaluate / situational_judgment)

- **EN Stem**: A fintech data lake enforces an automated 90-day lifecycle purge on raw API audit logs, but General Counsel just issued a legal hold covering Q1 dispute transactions. What action must the platform team take immediately?
- **ID Stem**: Data lake fintech menerapkan penghapusan otomatis 90 hari pada log audit API mentah, namun Penasihat Hukum baru saja menerbitkan legal hold untuk transaksi sengketa Q1. Tindakan apa yang harus segera diambil tim platform?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AU-11 Audit Record Retention & Media Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Suspend automated TTL deletion on the scoped Q1 partitions and apply an immutable object lock. | **ID:** Tangguhkan penghapusan TTL otomatis pada partisi Q1 terkait dan terapkan object lock imutabel.
  - _Rationale EN_: Correct: Legal holds supersede standard retention schedules and require tamper-evident preservation until released.
  - _Rationale ID_: Benar: Legal hold mengesampingkan jadwal retensi standar dan menuntut preservasi imutabel hingga dicabut resmi.
- [   ] `opt_1`: **EN:** Let the 90-day purge run as scheduled because standard retention policies outrank legal holds. | **ID:** Biarkan penghapusan 90 hari berjalan sesuai jadwal karena kebijakan retensi standar lebih tinggi.
  - _Rationale EN_: Allowing scheduled deletion during active litigation constitutes spoliation of evidence.
  - _Rationale ID_: Membiarkan penghapusan terjadwal saat litigasi aktif merupakan pelanggaran preservasi bukti hukum.
- [   ] `opt_2`: **EN:** Export the Q1 logs to an analyst laptop CSV and allow the cloud bucket to purge. | **ID:** Ekspor log Q1 ke file CSV di laptop analis dan biarkan bucket cloud melakukan penghapusan.
  - _Rationale EN_: Uncontrolled local copies lack chain-of-custody, integrity hashes, and access audit trails.
  - _Rationale ID_: Salinan lokal tidak memiliki chain-of-custody, hash integritas, maupun jejak audit akses.
- [   ] `opt_3`: **EN:** Permanently disable all retention rules across every unrelated dataset in the company. | **ID:** Nonaktifkan permanen seluruh aturan retensi di semua dataset perusahaan yang tidak terkait.
  - _Rationale EN_: Suspending unrelated retention creates unnecessary storage bloat and privacy over-retention risk.
  - _Rationale ID_: Menghentikan retensi dataset lain memicu pembengkakan penyimpanan dan risiko retensi berlebih.

- **Explanation (EN)**: Under NIST SP 800-53 Rev. 5 and DAMA-DMBOK2 records management, legal holds override routine disposition schedules for scoped records and require WORM/object-lock preservation.
- **Explanation (ID)**: Berdasarkan NIST SP 800-53 Rev. 5 dan DAMA-DMBOK2, legal hold mengesampingkan jadwal penghapusan rutin dan mewajibkan preservasi imutabel pada partisi terkait.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0009 — governance | L2 (Apply / analytical)

- **EN Stem**: A marketing attribution data product refreshes hourly, yet its upstream ad-network API suffers a 2-hour outage once a month. Which SLO design accurately balances reliability with realistic error budgets?
- **ID Stem**: Sebuah produk data atribusi pemasaran diperbarui setiap jam, namun API jaringan iklan hulu mengalami gangguan 2 jam sekali sebulan. Desain SLO mana yang menyeimbangkan keandalan dan error budget secara realistis?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Service Level Agreements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Serve cached last-month attribution numbers silently whenever the hourly API call times out. | **ID:** Sajikan angka atribusi bulan lalu secara diam-diam setiap kali panggilan API per jam habis waktu.
  - _Rationale EN_: Silently serving stale data as fresh misleads campaign bidding decisions.
  - _Rationale ID_: Menyajikan data kedaluwarsa tanpa penanda menyesatkan keputusan penawaran kampanye.
- [KEY] `opt_1`: **EN:** Set a 99.0% monthly freshness SLO with automated staleness badges on outages. | **ID:** Tetapkan SLO kesegaran 99,0% bulanan dengan penanda keterlambatan otomatis.
  - _Rationale EN_: Correct: 99.0% over 720 monthly hours allows ~7.2 hours of error budget, covering realistic vendor outages while signaling staleness.
  - _Rationale ID_: Benar: SLO 99,0% dari 720 jam bulanan memberi error budget ~7,2 jam serta transparansi status kesegaran data.
- [   ] `opt_2`: **EN:** Publish a 100.0% zero-delay guarantee in the catalog and page on-call engineers every 5 minutes. | **ID:** Publikasikan jaminan nol keterlambatan 100,0% di katalog dan hubungi insinyur on-call tiap 5 menit.
  - _Rationale EN_: A 100% SLO is operationally impossible when relying on external APIs and causes alert fatigue.
  - _Rationale ID_: SLO 100% mustahil dicapai dengan ketergantungan API eksternal dan memicu kelelahan alarm.
- [   ] `opt_3`: **EN:** Remove all freshness metrics from the catalog so consumers cannot measure pipeline delays. | **ID:** Hapus seluruh metrik kesegaran dari katalog agar konsumen tidak dapat mengukur keterlambatan.
  - _Rationale EN_: Hiding SLIs destroys consumer trust and prevents data-driven incident prioritization.
  - _Rationale ID_: Menyembunyikan SLI merusak kepercayaan konsumen dan menghambat prioritisasi insiden.

- **Explanation (EN)**: Effective data product SLOs align error budgets with upstream dependencies (e.g., 2h/720h = 0.28% unavailability, making 99.0–99.5% realistic) and surface explicit freshness metadata.
- **Explanation (ID)**: SLO produk data yang baik menyelaraskan error budget dengan dependensi hulu dan menampilkan metadata kesegaran secara eksplisit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0010 — governance | L1 (Understand / conceptual)

- **EN Stem**: External financial auditors fail to reproduce Q3 net revenue from raw settlement files because an analyst ran undocumented UPDATE statements directly in the warehouse console. Which control establishes audit reproducibility?
- **ID Stem**: Auditor keuangan eksternal gagal mereproduksi pendapatan bersih Q3 dari file penyelesaian mentah karena analis menjalankan pernyataan UPDATE tak terdokumentasi di konsol gudang data. Kontrol mana yang menegakkan reproduksibilitas audit?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CM-3 Configuration Change Control & AU-9 Protection of Audit Information | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Grant all finance analysts superuser DDL rights so anyone can patch broken totals rapidly. | **ID:** Berikan hak DDL superuser ke semua analis keuangan agar siapa pun dapat menambal total yang salah.
  - _Rationale EN_: Broad superuser access violates least privilege and worsens audit trail integrity.
  - _Rationale ID_: Akses superuser luas melanggar hak akses minimal dan memperburuk integritas jejak audit.
- [   ] `opt_1`: **EN:** Truncate query history logs monthly to reduce warehouse metadata storage overhead. | **ID:** Kosongkan log riwayat kueri setiap bulan untuk mengurangi beban penyimpanan metadata gudang data.
  - _Rationale EN_: Purging query audit logs destroys forensic evidence required by external auditors.
  - _Rationale ID_: Menghapus log audit kueri menghancurkan bukti forensik yang dibutuhkan auditor eksternal.
- [KEY] `opt_2`: **EN:** Block manual DML and deploy Git-versioned transforms tied to snapshot IDs. | **ID:** Blokir DML manual dan terapkan transformasi berversi Git bertaut ID snapshot.
  - _Rationale EN_: Correct: Declarative, Git-reviewed pipelines combined with immutable snapshot IDs make every calculation reproducible.
  - _Rationale ID_: Benar: Pipeline deklaratif berbasis Git bersama ID snapshot imutabel membuat setiap perhitungan dapat direproduksi.
- [   ] `opt_3`: **EN:** Ask analysts to paste ad-hoc SQL queries into a shared spreadsheet after running them. | **ID:** Minta analis menempelkan kueri SQL ad-hoc ke spreadsheet bersama setelah menjalankannya.
  - _Rationale EN_: Manual spreadsheet logging is error-prone and cannot prevent unreviewed production mutations.
  - _Rationale ID_: Pencatatan manual di spreadsheet rentan keliru dan tidak mencegah mutasi produksi tanpa tinjauan.

- **Explanation (EN)**: NIST SP 800-53 Rev. 5 (CM-3, AU-9) and DAMA-DMBOK2 require change-controlled transformation code and immutable execution logs so financial figures can be traced back to raw inputs.
- **Explanation (ID)**: NIST SP 800-53 Rev. 5 dan DAMA-DMBOK2 mewajibkan kode transformasi terkendali perubahan serta log eksekusi imutabel demi ketertelusuran audit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0011 — governance | L2 (Apply / conceptual)

- **EN Stem**: Three regional ingestion pipelines store country values variously as "ID", "IDN", and "Indonesia", causing global executive dashboards to split Indonesian revenue across three rows. Where should canonical ISO 3166 mapping be enforced?
- **ID Stem**: Tiga pipeline ingesti regional menyimpan nilai negara secara beragam sebagai "ID", "IDN", dan "Indonesia", sehingga dasbor eksekutif global memecah pendapatan Indonesia ke tiga baris. Di mana pemetaan kanonik ISO 3166 sebaiknya ditegakkan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Reference and Master Data — Reference Data Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Inside each individual BI chart using hardcoded CASE WHEN expressions maintained by analysts. | **ID:** Di dalam masing-masing grafik BI menggunakan ekspresi CASE WHEN manual oleh para analis.
  - _Rationale EN_: Duplicating CASE logic across dashboards drifts quickly and misses new country variations.
  - _Rationale ID_: Menduplikasi logika CASE di tiap dasbor cepat menyimpang dan melewatkan variasi kode baru.
- [   ] `opt_1`: **EN:** By overwriting raw Bronze source files in place before archiving incoming payloads. | **ID:** Dengan menimpa langsung file sumber mentah Bronze sebelum mengarsipkan payload masuk.
  - _Rationale EN_: Mutating Bronze raw history destroys source fidelity and prevents replayability.
  - _Rationale ID_: Mengubah data mentah Bronze merusak kesetiaan sumber dan menghalangi pemrosesan ulang.
- [   ] `opt_2`: **EN:** By converting all country columns to free-text lowercase strings without lookup validation. | **ID:** Dengan mengubah semua kolom negara menjadi teks bebas huruf kecil tanpa validasi tabel.
  - _Rationale EN_: Lowercasing alone still leaves "id", "idn", and "indonesia" as three separate groups.
  - _Rationale ID_: Mengubah ke huruf kecil tetap menyisakan "id", "idn", dan "indonesia" sebagai tiga kelompok terpisah.
- [KEY] `opt_3`: **EN:** In a governed Silver reference lookup table with rejected-code alerting enabled. | **ID:** Pada tabel referensi Silver terkelola disertai peringatan kode tak dikenal.
  - _Rationale EN_: Correct: Enforcing a single governed ISO 3166 reference table in Silver standardizes all downstream Gold marts.
  - _Rationale ID_: Benar: Penegakan satu tabel referensi ISO 3166 di lapisan Silver menstandarkan seluruh mart Gold hilir.

- **Explanation (EN)**: DAMA-DMBOK2 recommends managing external standards like ISO 3166 country codes as centralized Reference Data applied consistently in the conformed integration layer.
- **Explanation (ID)**: DAMA-DMBOK2 menyarankan pengelolaan standar eksternal seperti kode negara ISO 3166 sebagai Data Referensi terpusat pada lapisan integrasi terkonformasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0012 — governance | L4 (Evaluate / situational_judgment)

- **EN Stem**: A data platform team wants to decommission a legacy v1_orders_daily view replaced by v2_orders_mart. Before dropping the view, which sequence prevents surprise outages for undocumented downstream consumers?
- **ID Stem**: Tim platform data ingin menonaktifkan view lama v1_orders_daily yang telah digantikan oleh v2_orders_mart. Sebelum menghapus view tersebut, urutan langkah mana yang mencegah gangguan mendadak bagi konsumen hilir tak terdokumentasi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Lifecycle & Sunset Policies | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Audit query logs, notify active owners, soft-revoke access temporarily, then drop. | **ID:** Audit log kueri, beri tahu pemilik layanan aktif, cabut akses sementara, lalu hapus permanen.
  - _Rationale EN_: Correct: Telemetry-driven notification followed by a reversible brownout catches hidden consumers safely before permanent deletion.
  - _Rationale ID_: Benar: Pemberitahuan berbasis telemetri diikuti pencabutan akses sementara menangkap konsumen tersembunyi secara aman.
- [   ] `opt_1`: **EN:** Drop the view immediately on Friday evening and wait for incident tickets to reveal users. | **ID:** Hapus view langsung pada Jumat malam dan tunggu tiket insiden masuk untuk mengetahui penggunanya.
  - _Rationale EN_: Scream-testing production breaks critical reporting and erodes platform reliability.
  - _Rationale ID_: Pengujian dengan memutus produksi merusak pelaporan kritis dan menurunkan keandalan platform.
- [   ] `opt_2`: **EN:** Keep maintaining both v1 and v2 pipelines indefinitely so no consumer ever has to migrate. | **ID:** Pertahankan pipeline v1 dan v2 selamanya agar tidak ada konsumen yang perlu bermigrasi.
  - _Rationale EN_: Permanent dual maintenance doubles compute costs and compounds technical debt.
  - _Rationale ID_: Pemeliharaan ganda selamanya menggandakan biaya komputasi dan menumpuk utang teknis.
- [   ] `opt_3`: **EN:** Point v1_orders_daily silently to v2_orders_mart even though column types and grain differ. | **ID:** Arahkan v1_orders_daily diam-diam ke v2_orders_mart meski tipe kolom dan granularitas berbeda.
  - _Rationale EN_: Silent aliasing across incompatible grains produces wrong aggregations without raising errors.
  - _Rationale ID_: Pengalihan diam-diam lintas granularitas berbeda menghasilkan agregasi keliru tanpa memunculkan error.

- **Explanation (EN)**: Controlled deprecation pairs query-log telemetry with clear migration deadlines and a reversible soft-disable (brownout) phase before dropping the object.
- **Explanation (ID)**: Penghentian terkendali memadukan telemetri log kueri, tenggat migrasi jelas, dan fase penonaktifan sementara yang dapat dipulihkan sebelum penghapusan permanen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0013 — governance | L2 (Apply / conceptual)

- **EN Stem**: Over 300 Gold tables in a lakehouse catalog lack an assigned owner or sensitivity tag, stalling compliance reviews. Which preventive gate stops new orphaned datasets from entering Gold?
- **ID Stem**: Lebih dari 300 tabel Gold di katalog lakehouse tidak memiliki pemilik maupun tag sensitivitas, sehingga menghambat tinjauan kepatuhan. Gerbang preventif mana yang menghentikan dataset tanpa pemilik baru masuk ke zona Gold?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Governance — Stewardship & Metadata Standards | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete any Gold table automatically if nobody queries it for seven consecutive days. | **ID:** Hapus otomatis tabel Gold mana pun jika tidak ada yang mengkuerinya selama tujuh hari berturut-turut.
  - _Rationale EN_: Monthly or quarterly reporting tables would be destroyed prematurely under a 7-day rule.
  - _Rationale ID_: Tabel pelaporan bulanan atau kuartalan akan terhapus secara prematur dengan aturan 7 hari.
- [KEY] `opt_1`: **EN:** Enforce CI/CD metadata checks requiring owner, domain, and sensitivity tags on Gold. | **ID:** Terapkan cek CI/CD yang mewajibkan pemilik, domain, dan tag sebelum rilis Gold.
  - _Rationale EN_: Correct: Automated CI/CD policy-as-code blocks deployment of undocumented datasets into curated tiers.
  - _Rationale ID_: Benar: Policy-as-code di CI/CD memblokir rilis dataset tanpa dokumentasi kepemilikan ke lapisan terkurasi.
- [   ] `opt_2`: **EN:** Send an annual spreadsheet survey asking engineers to claim any Gold tables they recognize. | **ID:** Kirim survei spreadsheet tahunan yang meminta insinyur mengklaim tabel Gold yang mereka kenali.
  - _Rationale EN_: Annual surveys are reactive and fail to prevent hundreds more untagged tables in the meantime.
  - _Rationale ID_: Survei tahunan bersifat reaktif dan gagal mencegah bertambahnya ratusan tabel tanpa tag.
- [   ] `opt_3`: **EN:** Classify every table in the entire warehouse as Public so compliance reviews complete faster. | **ID:** Klasifikasikan seluruh tabel di gudang data sebagai Public agar tinjauan kepatuhan selesai lebih cepat.
  - _Rationale EN_: Blanket Public tagging exposes restricted or PII datasets to unauthorized access.
  - _Rationale ID_: Pelabelan Public menyeluruh memaparkan dataset terbatas atau PII ke akses tidak sah.

- **Explanation (EN)**: Shifting metadata governance left into CI/CD pipelines ensures every curated Gold dataset carries accountable ownership and sensitivity classification from day one.
- **Explanation (ID)**: Menggeser tata kelola metadata ke tahap CI/CD memastikan setiap dataset Gold memiliki pemilik akuntabel dan klasifikasi sensitivitas sejak awal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0014 — architecture | L2 (Analyze / conceptual)

- **EN Stem**: A payments analytics team maintains both a Spark batch pipeline and a Flink streaming pipeline under a Lambda architecture, causing frequent metric discrepancies between historical and live views. How does adopting a Kappa architecture resolve this?
- **ID Stem**: Tim analitik pembayaran memelihara pipeline batch Spark sekaligus pipeline streaming Flink dalam arsitektur Lambda, sehingga memicu selisih metrik antara tampilan historis dan live. Bagaimana adopsi arsitektur Kappa mengatasi hal ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Architecture — Enterprise Streaming & Integration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Drop historical backfill capability altogether and retain only the last 24 hours of aggregates. | **ID:** Hapus kemampuan backfill historis sepenuhnya dan simpan hanya agregat 24 jam terakhir.
  - _Rationale EN_: Discarding historical replay breaks auditability and model retraining.
  - _Rationale ID_: Menghapus pemutaran ulang historis merusak kemampuan audit dan pelatihan ulang model.
- [   ] `opt_1`: **EN:** Copy Flink state snapshots directly into Spark DataFrames without unifying business logic. | **ID:** Salin snapshot state Flink langsung ke DataFrame Spark tanpa menyatukan logika bisnis.
  - _Rationale EN_: Copying state files does not reconcile divergent transformation code between engines.
  - _Rationale ID_: Menyalin file state tidak menyelaraskan kode transformasi yang berbeda antar mesin.
- [KEY] `opt_2`: **EN:** Process both live events and historical log replays through one unified streaming codebase. | **ID:** Proses event live dan pemutaran ulang log historis melalui satu basis kode streaming terpadu.
  - _Rationale EN_: Correct: Kappa eliminates the dual-codebase speed/batch split by replaying immutable logs through the same stream engine.
  - _Rationale ID_: Benar: Kappa menghilangkan pemisahan dua basis kode dengan memutar ulang log imutabel lewat mesin stream yang sama.
- [   ] `opt_3`: **EN:** Run the Spark batch job every ten seconds so the streaming Flink pipeline can be retired. | **ID:** Jalankan job batch Spark setiap sepuluh detik agar pipeline streaming Flink dapat dihentikan.
  - _Rationale EN_: Ten-second batch polling incurs high scheduling overhead and does not provide true event-time stream semantics.
  - _Rationale ID_: Polling batch sepuluh detik menimbulkan overhead penjadwalan tinggi tanpa semantik stream event-time sejati.

- **Explanation (EN)**: Kappa architecture treats all data as an append-only event stream. When logic changes, teams replay the retained event log through a new version of the single streaming job.
- **Explanation (ID)**: Arsitektur Kappa memperlakukan seluruh data sebagai aliran event append-only sehingga pemrosesan live dan backfill historis menggunakan satu basis kode yang sama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0015 — architecture | L2 (Apply / analytical)

- **EN Stem**: An e-commerce order topic uses round-robin partitioning, causing "OrderCancelled" events to occasionally process before "OrderCreated" in downstream consumers. Which partitioning change preserves per-order sequence while scaling horizontally?
- **ID Stem**: Topik pesanan e-commerce menggunakan partisi round-robin, sehingga event "OrderCancelled" sesekali diproses sebelum "OrderCreated" di konsumen hilir. Perubahan partisi mana yang menjaga urutan per pesanan sekaligus tetap skalabel secara horizontal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Message-Oriented Architecture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Reduce the Kafka topic to a single partition globally regardless of peak throughput. | **ID:** Kurangi topik Kafka menjadi satu partisi saja secara global tanpa mempedulikan throughput puncak.
  - _Rationale EN_: A single global partition caps consumer parallelism to one thread and bottlenecks throughput.
  - _Rationale ID_: Satu partisi global membatasi paralelisme konsumen menjadi satu thread dan menghambat throughput.
- [   ] `opt_1`: **EN:** Key messages by event_type ("OrderCreated", "OrderCancelled") so similar events group together. | **ID:** Gunakan event_type sebagai key pesan agar jenis event yang sama berkumpul bersama.
  - _Rationale EN_: Keying by event_type places Created and Cancelled in different partitions, worsening out-of-order races.
  - _Rationale ID_: Menggunakan event_type sebagai key memisahkan Created dan Cancelled ke partisi berbeda sehingga urutan tetap kacau.
- [   ] `opt_2`: **EN:** Increase consumer poll batch size to 5,000 records so cross-partition timestamps sort themselves. | **ID:** Naikkan ukuran batch poll konsumen menjadi 5.000 rekaman agar stempel waktu lintas partisi terurut otomatis.
  - _Rationale EN_: Larger poll batches do not synchronize independent partition consumption across consumer instances.
  - _Rationale ID_: Batch poll lebih besar tidak menyinkronkan konsumsi lintas partisi antar instans konsumen.
- [KEY] `opt_3`: **EN:** Set order_id as the Kafka message key so all events for one order land in one partition. | **ID:** Tetapkan order_id sebagai key pesan Kafka agar seluruh event satu pesanan masuk ke satu partisi.
  - _Rationale EN_: Correct: Hashing order_id routes every lifecycle event for an order to the same partition, guaranteeing FIFO ordering per order.
  - _Rationale ID_: Benar: Hashing order_id mengarahkan seluruh event satu pesanan ke partisi yang sama sehingga urutan FIFO terjaga.

- **Explanation (EN)**: Kafka provides total ordering within a partition, not across partitions. Keying by high-cardinality entity ID (order_id) preserves per-order sequence while distributing load.
- **Explanation (ID)**: Kafka menjamin urutan ketat di dalam satu partisi. Penggunaan order_id sebagai message key menjaga urutan siklus hidup tiap pesanan sambil tetap mendistribusikan beban.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0016 — architecture | L4 (Evaluate / situational_judgment)

- **EN Stem**: A payment consumer reads from Kafka with at-least-once semantics, inserts into PostgreSQL, and commits its offset afterward. When the pod restarts mid-batch, duplicate rows appear in the ledger. How should the sink write be hardened?
- **ID Stem**: Konsumen pembayaran membaca dari Kafka dengan semantik at-least-once, menyisipkan ke PostgreSQL, lalu melakukan commit offset setelahnya. Saat pod dimulai ulang di tengah batch, baris duplikat muncul di ledger. Bagaimana penulisan sink harus diperkuat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: INSERT — ON CONFLICT Clause & Transaction Semantics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use a deterministic event_id primary key with INSERT ... ON CONFLICT DO NOTHING. | **ID:** Gunakan primary key event_id deterministik dengan INSERT ... ON CONFLICT DO NOTHING.
  - _Rationale EN_: Correct: Idempotent sink writes ensure replayed messages after a crash produce no duplicate ledger rows.
  - _Rationale ID_: Benar: Penulisan sink idempoten memastikan pesan yang diputar ulang pasca-gangguan tidak menciptakan duplikat.
- [   ] `opt_1`: **EN:** Commit the Kafka consumer offset before executing the PostgreSQL INSERT statement. | **ID:** Lakukan commit offset konsumen Kafka sebelum mengeksekusi pernyataan INSERT PostgreSQL.
  - _Rationale EN_: Committing before writing switches to at-most-once semantics, risking silent data loss on crash.
  - _Rationale ID_: Commit sebelum menulis mengubah semantik menjadi at-most-once yang berisiko menghilangkan data saat crash.
- [   ] `opt_2`: **EN:** Disable PostgreSQL primary keys so replayed inserts succeed faster without index checks. | **ID:** Nonaktifkan primary key PostgreSQL agar penyisipan ulang berjalan lebih cepat tanpa cek indeks.
  - _Rationale EN_: Removing primary keys guarantees silent duplicate accumulation on every retry.
  - _Rationale ID_: Menghapus primary key justru memastikan penumpukan duplikat diam-diam di setiap percobaan ulang.
- [   ] `opt_3`: **EN:** Set Kafka auto.offset.reset=latest so restarted pods skip uncommitted partitions entirely. | **ID:** Atur auto.offset.reset=latest pada Kafka agar pod yang restart melewati partisi yang belum di-commit.
  - _Rationale EN_: auto.offset.reset only applies when no committed offset exists and skipping offsets loses transactions.
  - _Rationale ID_: Melewati offset yang belum diproses menyebabkan hilangnya transaksi pembayaran.

- **Explanation (EN)**: In PostgreSQL, combining at-least-once consumption with INSERT ... ON CONFLICT (event_id) DO NOTHING (or DO UPDATE) achieves end-to-end idempotency across consumer restarts.
- **Explanation (ID)**: Di PostgreSQL, memadukan konsumsi at-least-once dengan INSERT ... ON CONFLICT DO NOTHING menghasilkan idempotensi ujung-ke-ujung saat terjadi restart konsumen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0017 — architecture | L3 (Analyze / analytical)

- **EN Stem**: A ride-hailing telemetry job aggregates 5-minute trip counts using processing time, which misplaces metrics when drivers pass through tunnels and upload events 12 minutes late. How should the streaming pipeline be redesigned?
- **ID Stem**: Job telemetri ride-hailing mengagregasi jumlah perjalanan 5 menitan berdasarkan processing time, sehingga metrik salah tempat saat pengemudi melewati terowongan dan mengunggah event terlambat 12 menit. Bagaimana pipeline streaming harus dirancang ulang?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Stream Processing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hold all streaming windows open indefinitely without watermarks so state never expires. | **ID:** Biarkan seluruh jendela streaming terbuka tanpa batas waktu tanpa watermark agar state tidak kedaluwarsa.
  - _Rationale EN_: Unbounded window state exhausts cluster memory and prevents final window emission.
  - _Rationale ID_: State jendela tanpa batas menghabiskan memori klaster dan menghalangi emisi hasil akhir.
- [KEY] `opt_1`: **EN:** Switch to event-time windows with a bounded watermark and 15-minute allowed lateness. | **ID:** Beralih ke jendela event-time dengan watermark terbatas dan allowed lateness 15 menit.
  - _Rationale EN_: Correct: Event-time windows assign events to true occurrence intervals while allowed lateness accepts delayed tunnel uploads.
  - _Rationale ID_: Benar: Jendela event-time menempatkan event pada interval kejadian asli sementara allowed lateness menampung keterlambatan.
- [   ] `opt_2`: **EN:** Drop any event whose device timestamp lags server ingestion time by more than 30 seconds. | **ID:** Buang setiap event yang stempel waktu perangkatnya tertinggal lebih dari 30 detik dari waktu server.
  - _Rationale EN_: Dropping delayed tunnel events causes systematic undercounting of valid trips.
  - _Rationale ID_: Membuang event terowongan yang tertunda menyebabkan kekurangan hitung perjalanan yang sah.
- [   ] `opt_3`: **EN:** Overwrite the device event timestamp with Kafka broker append time on ingestion. | **ID:** Timpa stempel waktu event perangkat dengan waktu penulisan broker Kafka saat ingesti.
  - _Rationale EN_: Overwriting event time with broker time replicates the same processing-time distortion.
  - _Rationale ID_: Menimpa event time dengan waktu broker mengulang distorsi processing-time yang sama.

- **Explanation (EN)**: Event-time processing tracks when events actually occurred on the client. Pairing watermarks with bounded allowed lateness handles offline mobile bursts without unbounded state growth.
- **Explanation (ID)**: Pemrosesan event-time melacak waktu kejadian aktual, dan kombinasi watermark serta allowed lateness menangani keterlambatan jaringan seluler tanpa membengkakkan memori.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0018 — architecture | L1 (Understand / conceptual)

- **EN Stem**: Analysts querying a plain Hive-partitioned Parquet directory on S3 occasionally encounter FileNotFoundException errors when a Spark job overwrites a partition mid-query. How do Apache Iceberg or Delta Lake eliminate this failure?
- **ID Stem**: Analis yang mengkueri direktori Parquet berpartisi Hive biasa di S3 sesekali mengalami error FileNotFoundException saat job Spark menimpa partisi di tengah kueri. Bagaimana Apache Iceberg atau Delta Lake menghilangkan kegagalan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Storage and Operations — Lakehouse & Object Storage | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** They convert Parquet files into single-row CSV logs to avoid object storage eventual consistency. | **ID:** Keduanya mengubah file Parquet menjadi log CSV satu baris untuk menghindari konsistensi akhir objek.
  - _Rationale EN_: Lakehouse formats retain columnar Parquet/ORC files and manage consistency in metadata logs.
  - _Rationale ID_: Format lakehouse tetap memakai file kolumnar Parquet dan mengelola konsistensi melalui log metadata.
- [   ] `opt_1`: **EN:** They disable Spark speculative execution so only one executor ever writes to S3. | **ID:** Keduanya menonaktifkan eksekusi spekulatif Spark agar hanya satu eksekutor yang menulis ke S3.
  - _Rationale EN_: Single-executor writes destroy parallelism and still do not provide snapshot isolation to readers.
  - _Rationale ID_: Penulisan satu eksekutor menghancurkan paralelisme dan tidak memberi snapshot isolation bagi pembaca.
- [KEY] `opt_2`: **EN:** Atomic metadata commits expose complete immutable snapshots to readers via snapshot isolation. | **ID:** Commit metadata atomik menyajikan snapshot imutabel utuh kepada pembaca lewat snapshot isolation.
  - _Rationale EN_: Correct: Readers bind to a committed manifest/log snapshot while writers create new files atomically before committing.
  - _Rationale ID_: Benar: Pembaca terikat pada snapshot manifes yang sudah ter-commit sementara penulis membuat file baru secara atomik.
- [   ] `opt_3`: **EN:** They lock the entire S3 bucket exclusively during writes, blocking all concurrent BI reads. | **ID:** Keduanya mengunci seluruh bucket S3 secara eksklusif saat penulisan sehingga semua pembacaan BI terblokir.
  - _Rationale EN_: Snapshot isolation allows concurrent non-blocking reads alongside writes rather than global read locks.
  - _Rationale ID_: Snapshot isolation memungkinkan pembacaan konkuren tanpa blokir berbarengan dengan penulisan.

- **Explanation (EN)**: Iceberg and Delta Lake record table state in versioned metadata logs/manifests. Writers stage new Parquet files and flip a single atomic commit pointer, giving readers consistent snapshot isolation.
- **Explanation (ID)**: Iceberg dan Delta Lake mencatat status tabel dalam log metadata berversi sehingga pembaca selalu melihat snapshot konsisten tanpa terganggu penulisan konkuren.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0019 — architecture | L2 (Apply / quantitative)

- **EN Stem**: A 40 TB uncompressed row-oriented JSON dataset has 200 equal-width columns. Converting it to Parquet with Snappy achieves 4x compression. If an analytical query projects only 10 columns across all rows (ignoring row-group header overhead), how much data is scanned?
- **ID Stem**: Dataset JSON berorientasi baris 40 TB tak terkompresi memiliki 200 kolom selebar sama. Konversi ke Parquet dengan Snappy mencapai kompresi 4x. Jika kueri analitik hanya memproyeksikan 10 kolom di seluruh baris (mengabaikan overhead header), berapa banyak data yang dipindai?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Storage and Operations — Columnar Storage Optimization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 10.0 TB, because Parquet still scans every column in a row group before projecting. | **ID:** 10,0 TB, karena Parquet tetap memindai seluruh kolom dalam row group sebelum melakukan proyeksi.
  - _Rationale EN_: Parquet stores column chunks contiguously, so unprojected columns are skipped via byte-range reads.
  - _Rationale ID_: Parquet menyimpan chunk kolom secara terpisah sehingga kolom yang tidak dipilih dilewati.
- [   ] `opt_1`: **EN:** 2.0 TB, because 10/200 columns are read directly from the 40 TB uncompressed size. | **ID:** 2,0 TB, karena 10/200 kolom dibaca langsung dari ukuran tak terkompresi sebesar 40 TB.
  - _Rationale EN_: This forgets the 4x Snappy columnar compression factor.
  - _Rationale ID_: Perhitungan ini melupakan faktor kompresi kolumnar Snappy sebesar 4x.
- [   ] `opt_2`: **EN:** 0.25 TB, because Snappy compression multiplies the column pruning ratio by an extra 2x. | **ID:** 0,25 TB, karena kompresi Snappy mengalikan rasio pemangkasan kolom sebesar 2x tambahan.
  - _Rationale EN_: Compression is already accounted for in the 4x reduction from 40 TB to 10 TB.
  - _Rationale ID_: Kompresi sudah diperhitungkan dalam penyusutan 4x dari 40 TB menjadi 10 TB.
- [KEY] `opt_3`: **EN:** 0.5 TB, because 4x compression yields 10 TB total and 10/200 columns read 5% of bytes. | **ID:** 0,5 TB, karena kompresi 4x menghasilkan total 10 TB dan 10/200 kolom membaca 5% byte.
  - _Rationale EN_: Correct: 40 TB / 4 = 10 TB compressed Parquet; reading 10 of 200 equal-width columns scans 10 TB * (10/200) = 0.5 TB.
  - _Rationale ID_: Benar: 40 TB / 4 = 10 TB Parquet terkompresi; membaca 10 dari 200 kolom memindai 10 TB * 5% = 0,5 TB.

- **Explanation (EN)**: Columnar formats like Parquet combine compression (40 TB -> 10 TB) with column projection pruning (10/200 = 5%), cutting scan volume by 80x from 40 TB down to 0.5 TB.
- **Explanation (ID)**: Format kolumnar seperti Parquet memadukan kompresi dan pemangkasan proyeksi kolom sehingga volume pemindaian turun 80x dari 40 TB menjadi 0,5 TB.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0020 — architecture | L3 (Analyze / situational_judgment)

- **EN Stem**: An ingestion job polls a production PostgreSQL orders table every 60 seconds using WHERE updated_at > :last_run. Finance notices hard-deleted test orders remain in the lakehouse and OLTP CPU spikes during peak hours. Which CDC architecture fixes both issues?
- **ID Stem**: Sebuah job ingesti melakukan polling tabel orders PostgreSQL produksi setiap 60 detik dengan WHERE updated_at > :last_run. Keuangan mendapati pesanan uji yang dihapus permanen masih tersisa di lakehouse dan CPU OLTP melonjak saat jam sibuk. Arsitektur CDC mana yang mengatasi kedua masalah ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Logical Replication & Write-Ahead Logging (WAL) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Stream PostgreSQL WAL logical replication changes via Debezium to capture deletes cleanly. | **ID:** Alirkan perubahan replikasi logis WAL PostgreSQL melalui Debezium untuk menangkap penghapusan secara bersih.
  - _Rationale EN_: Correct: Log-based CDC reads the write-ahead log sequentially, capturing inserts, updates, and deletes without polling OLTP indexes.
  - _Rationale ID_: Benar: CDC berbasis log membaca WAL secara sekuensial sehingga menangkap insert, update, dan delete tanpa membebani OLTP.
- [   ] `opt_1`: **EN:** Increase the polling frequency from 60 seconds to 5 seconds with a larger OLTP connection pool. | **ID:** Naikkan frekuensi polling dari 60 detik menjadi 5 detik dengan pool koneksi OLTP yang lebih besar.
  - _Rationale EN_: Faster polling amplifies OLTP CPU contention and still cannot detect hard DELETE statements.
  - _Rationale ID_: Polling lebih sering memperparah beban CPU OLTP dan tetap tidak mampu mendeteksi perintah DELETE.
- [   ] `opt_2`: **EN:** Add a BEFORE DELETE trigger that inserts deleted rows into an unindexed JSON text column. | **ID:** Tambahkan trigger BEFORE DELETE yang menyisipkan baris terhapus ke kolom teks JSON tanpa indeks.
  - _Rationale EN_: Triggers add synchronous write latency to OLTP transactions and complicate schema evolution.
  - _Rationale ID_: Trigger menambah latensi penulisan sinkron pada transaksi OLTP dan menyulitkan evolusi skema.
- [   ] `opt_3`: **EN:** Truncate and full-reload the entire 800 GB orders table every hour from the primary node. | **ID:** Kosongkan dan muat ulang penuh seluruh tabel orders 800 GB setiap jam dari node primer.
  - _Rationale EN_: Hourly full reloads of 800 GB saturate network I/O and OLTP storage read bandwidth.
  - _Rationale ID_: Pemuatan penuh 800 GB setiap jam menjenuhkan I/O jaringan dan bandwidth baca OLTP.

- **Explanation (EN)**: PostgreSQL logical decoding (pgoutput with Debezium) tails the Write-Ahead Log (WAL) asynchronously, capturing every row-level INSERT, UPDATE, and DELETE without running heavy SELECT scans on OLTP tables.
- **Explanation (ID)**: Dekoding logis PostgreSQL (WAL dengan Debezium) membaca Write-Ahead Log secara asinkron untuk menangkap INSERT, UPDATE, dan DELETE tanpa kueri berat pada OLTP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0021 — architecture | L2 (Apply / quantitative)

- **EN Stem**: A lakehouse starts with 20 TB of compressed Bronze Parquet data. Daily net new appends add 200 GB/day, and daily CDC updates/deletes rewrite an additional 100 GB/day of snapshot files retained for 365 days before VACUUM. What is total storage after 365 days (1 TB = 1,000 GB)?
- **ID Stem**: Sebuah lakehouse dimulai dengan 20 TB data Parquet Bronze terkompresi. Penambahan baru harian menyumbang 200 GB/hari, dan pembaruan/penghapusan CDC harian menulis ulang 100 GB/hari file snapshot yang disimpan selama 365 hari sebelum VACUUM. Berapa total penyimpanan setelah 365 hari (1 TB = 1.000 GB)?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Storage and Operations — Capacity Planning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 149.5 TB, double-counting the initial 20 TB base dataset inside the daily churn. | **ID:** 149,5 TB, menghitung ganda dataset awal 20 TB ke dalam perubahan harian.
  - _Rationale EN_: Daily churn is 300 GB/day (109.5 TB/year), which added to 20 TB equals 129.5 TB, not 149.5 TB.
  - _Rationale ID_: Perubahan harian 300 GB/hari (109,5 TB/tahun) ditambah 20 TB menghasilkan 129,5 TB, bukan 149,5 TB.
- [KEY] `opt_1`: **EN:** 129.5 TB, combining 20 TB base plus 300 GB/day across 365 days. | **ID:** 129,5 TB, menggabungkan basis 20 TB ditambah 300 GB/hari selama 365 hari.
  - _Rationale EN_: Correct: 20 TB + (200 GB + 100 GB)/day * 365 days = 20 TB + 109,500 GB = 20 TB + 109.5 TB = 129.5 TB.
  - _Rationale ID_: Benar: 20 TB + (200 GB + 100 GB)/hari * 365 hari = 20 TB + 109,5 TB = 129,5 TB.
- [   ] `opt_2`: **EN:** 93.0 TB, counting only the 200 GB/day new appends and ignoring retained CDC snapshots. | **ID:** 93,0 TB, hanya menghitung penambahan baru 200 GB/hari tanpa snapshot CDC yang dipertahankan.
  - _Rationale EN_: Because VACUUM retention is 365 days, rewritten CDC files remain on object storage for the full year.
  - _Rationale ID_: Karena retensi VACUUM 365 hari, file CDC yang ditulis ulang tetap menempati penyimpanan sepanjang tahun.
- [   ] `opt_3`: **EN:** 56.5 TB, assuming CDC rewrites overwrite old files immediately with zero snapshot retention. | **ID:** 56,5 TB, mengasumsikan penulisan ulang CDC langsung menimpa file lama tanpa retensi snapshot.
  - _Rationale EN_: Object storage time-travel retention keeps historical Parquet versions until VACUUM expires them.
  - _Rationale ID_: Retensi time-travel pada penyimpanan objek mempertahankan versi Parquet lama hingga VACUUM berjalan.

- **Explanation (EN)**: Lakehouse time-travel retention preserves superseded Parquet files until VACUUM runs, so capacity plans must include both net new appends and retained CDC snapshot churn.
- **Explanation (ID)**: Retensi time-travel lakehouse mempertahankan file Parquet lama hingga VACUUM dijalankan, sehingga perencanaan kapasitas wajib menghitung penambahan baru sekaligus churn snapshot.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0022 — architecture | L1 (Understand / conceptual)

- **EN Stem**: A team drops malformed rows and aggregates daily totals directly inside its Bronze ingestion layer. Six months later, a bug in the filter logic is discovered, but the discarded records cannot be recovered. Which medallion rule was violated?
- **ID Stem**: Sebuah tim membuang baris cacat dan mengagregasi total harian langsung di lapisan ingesti Bronze. Enam bulan kemudian, bug pada logika filter ditemukan, namun rekaman yang terbuang tidak dapat dipulihkan. Aturan arsitektur medallion mana yang dilanggar?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Architecture — Multi-Zone Lakehouse Design | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Gold tables must never be materialized as physical Parquet files and should remain raw JSON. | **ID:** Tabel Gold tidak boleh dimaterialisasikan sebagai file Parquet fisik dan harus tetap berupa JSON mentah.
  - _Rationale EN_: Gold marts are specifically optimized as curated, columnar tables for fast BI consumption.
  - _Rationale ID_: Mart Gold justru dioptimalkan sebagai tabel kolumnar terkurasi untuk konsumsi BI yang cepat.
- [   ] `opt_1`: **EN:** Malformed rows must be deleted at the Kafka broker before producers receive an acknowledgment. | **ID:** Baris cacat harus dihapus di broker Kafka sebelum produser menerima konfirmasi penerimaan.
  - _Rationale EN_: Silent broker-level drops lose auditability; malformed payloads belong in Bronze or a dead-letter topic.
  - _Rationale ID_: Penghapusan diam-diam di broker menghilangkan jejak audit; payload cacat perlu disimpan di Bronze atau DLQ.
- [KEY] `opt_2`: **EN:** Keep Bronze raw and immutable while placing cleansing in Silver and Gold. | **ID:** Jaga Bronze tetap mentah imutabel dan taruh pembersihan di Silver serta Gold.
  - _Rationale EN_: Correct: Preserving raw fidelity in Bronze allows deterministic replay into Silver and Gold after logic fixes.
  - _Rationale ID_: Benar: Menjaga keutuhan data mentah di Bronze memungkinkan pemutaran ulang deterministik ke Silver dan Gold.
- [   ] `opt_3`: **EN:** Bronze should store only Gold dimensional stars so Silver transformations can be skipped entirely. | **ID:** Bronze seharusnya hanya menyimpan skema bintang dimensi Gold agar transformasi Silver dapat dilewati.
  - _Rationale EN_: Skipping Silver conflates raw ingestion with conformed entity modeling.
  - _Rationale ID_: Melewati lapisan Silver mencampuradukkan ingesti mentah dengan pemodelan entitas terkonformasi.

- **Explanation (EN)**: In a Medallion architecture, Bronze preserves raw, unaltered source fidelity for audit and replay; Silver handles deduplication, typing, and conformance; Gold delivers business-level marts.
- **Explanation (ID)**: Dalam arsitektur Medallion, Bronze menjaga data mentah tanpa perubahan demi audit dan replay; Silver menangani deduplikasi dan konformasi; Gold menyajikan mart bisnis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0023 — architecture | L2 (Apply / analytical)

- **EN Stem**: Analysts frequently filter a 50 TB events table by both event_date and high-cardinality customer_id (20M distinct values). Partitioning by customer_id would create millions of tiny folders. Which storage layout optimizes selective customer lookups?
- **ID Stem**: Analis sering memfilter tabel event 50 TB berdasarkan event_date dan customer_id berkardinalitas tinggi (20 juta nilai unik). Partisi berdasarkan customer_id akan menciptakan jutaan folder kecil. Tata letak penyimpanan mana yang mengoptimalkan pencarian pelanggan selektif?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Storage and Operations — Physical Storage Tuning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Create 20 million Hive subdirectories partitioned by customer_id inside S3. | **ID:** Buat 20 juta subdirektori Hive yang dipartisi berdasarkan customer_id di dalam S3.
  - _Rationale EN_: Extreme over-partitioning causes severe small-file overhead and metadata listing timeouts.
  - _Rationale ID_: Partisi berlebih menciptakan overhead file kecil yang parah dan timeout pembacaan metadata.
- [   ] `opt_1`: **EN:** Disable Parquet column statistics so query planners scan every file sequentially. | **ID:** Nonaktifkan statistik kolom Parquet agar perencana kueri memindai setiap file secara sekuensial.
  - _Rationale EN_: Disabling min/max statistics eliminates data skipping and forces full-partition scans.
  - _Rationale ID_: Menonaktifkan statistik min/max menghilangkan data skipping dan memaksa pemindaian penuh.
- [   ] `opt_2`: **EN:** Sort files solely by ingestion_uuid so customer_id values scatter uniformly across every file. | **ID:** Urutkan file hanya berdasarkan ingestion_uuid agar nilai customer_id tersebar merata di semua file.
  - _Rationale EN_: Random scatter widens every file’s customer_id min/max range, defeating data skipping.
  - _Rationale ID_: Penyebaran acak memperlebar rentang min/max customer_id di tiap file sehingga data skipping gagal.
- [KEY] `opt_3`: **EN:** Partition coarsely by event_date and apply Z-order clustering on customer_id. | **ID:** Partisi secara kasar berdasarkan event_date dan terapkan klastering Z-order pada customer_id.
  - _Rationale EN_: Correct: Date partitioning bounds file count while Z-order colocates customer_id ranges so Parquet min/max stats skip 95%+ of files.
  - _Rationale ID_: Benar: Partisi tanggal membatasi jumlah file sementara Z-order mengelompokkan customer_id agar statistik min/max Parquet memangkas pemindaian.

- **Explanation (EN)**: Z-order (or Liquid Clustering) orders multi-dimensional keys inside reasonably sized Parquet files (128 MB–1 GB), tightening min/max bounds per file without creating millions of partitions.
- **Explanation (ID)**: Klastering Z-order menata kunci berdimensi jamak di dalam file Parquet berukuran sehat sehingga statistik min/max efektif memangkas file tanpa ledakan partisi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0024 — architecture | L1 (Understand / analytical)

- **EN Stem**: A Kafka topic has 12 partitions. During a traffic surge, an engineer autoscales the single consumer group from 12 pods to 24 pods, yet lag keeps climbing and half the pods sit at 0% CPU. Why did throughput fail to double?
- **ID Stem**: Sebuah topik Kafka memiliki 12 partisi. Saat lonjakan trafik, seorang insinyur menskalakan otomatis satu consumer group dari 12 pod menjadi 24 pod, namun lag terus naik dan separuh pod berada di 0% CPU. Mengapa throughput gagal berlipat ganda?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Parallel Stream Consumption | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** One consumer group assigns at most one consumer per partition, leaving 12 pods idle. | **ID:** Satu consumer group menugaskan maksimal satu konsumen per partisi sehingga 12 pod menganggur.
  - _Rationale EN_: Correct: Topic partition count is the hard upper bound on parallel consumer instances within a single group.
  - _Rationale ID_: Benar: Jumlah partisi topik adalah batas atas paralelisme konsumen di dalam satu consumer group.
- [   ] `opt_1`: **EN:** Kafka brokers throttle consumer groups that exceed 16 TCP connections per cluster. | **ID:** Broker Kafka membatasi consumer group yang melebihi 16 koneksi TCP per klaster.
  - _Rationale EN_: Kafka supports thousands of connections; the bottleneck is the 12-partition concurrency ceiling.
  - _Rationale ID_: Kafka mendukung ribuan koneksi; hambatannya adalah batas paralelisme 12 partisi.
- [   ] `opt_2`: **EN:** Adding pods switches the consumer group automatically from pull mode to push mode. | **ID:** Menambah pod mengubah consumer group secara otomatis dari mode tarik menjadi mode dorong.
  - _Rationale EN_: Kafka consumers always pull batches from brokers regardless of replica count.
  - _Rationale ID_: Konsumen Kafka selalu menarik batch dari broker terlepas dari jumlah replika.
- [   ] `opt_3`: **EN:** The extra 12 pods entered standby mode because consumer group IDs require unique names per pod. | **ID:** Dua belas pod tambahan masuk mode siaga karena consumer group ID harus unik per pod.
  - _Rationale EN_: Pods share the same group.id intentionally to balance partitions; giving unique group IDs would duplicate all messages.
  - _Rationale ID_: Pod memang berbagi group.id untuk membagi partisi; group ID unik justru menggandakan seluruh pesan.

- **Explanation (EN)**: In Kafka, each partition can be consumed by only one member of a given consumer group at a time. Scaling beyond the partition count leaves excess pods idle unless partitions are increased or work is handed off to worker threads.
- **Explanation (ID)**: Di Kafka, satu partisi hanya dapat dibaca oleh satu anggota dalam satu consumer group. Menskalakan pod melebihi jumlah partisi membuat pod berlebih menganggur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0025 — architecture | L2 (Apply / quantitative)

- **EN Stem**: An IoT ingestion topic must sustain 240 MB/s at peak. Benchmark tests show one consumer instance processes 15 MB/s from a single partition. To absorb peak load with zero lag—and adding 25% headroom for future growth—what is the minimum partition count?
- **ID Stem**: Topik ingesti IoT harus menopang puncak 240 MB/s. Uji tolok ukur menunjukkan satu instans konsumen memproses 15 MB/s dari satu partisi. Untuk menyerap beban puncak tanpa lag—ditambah cadangan 25% untuk pertumbuhan—berapa jumlah partisi minimum?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Streaming Capacity Sizing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 32 partitions, because 240 MB/s divided by 15 MB/s equals 32 base partitions. | **ID:** 32 partisi, karena 240 MB/s dibagi 15 MB/s menghasilkan 32 partisi dasar.
  - _Rationale EN_: 240 / 15 is 16, not 32; 32 would reflect 100% headroom rather than 25%.
  - _Rationale ID_: 240 / 15 adalah 16, bukan 32; 32 mencerminkan cadangan 100%, bukan 25%.
- [KEY] `opt_1`: **EN:** 20 partitions, since 240 / 15 = 16 base partitions plus 25% headroom equals 20. | **ID:** 20 partisi, karena 240 / 15 = 16 partisi dasar ditambah cadangan 25% menjadi 20.
  - _Rationale EN_: Correct: Base partitions = 240 / 15 = 16; adding 25% headroom (16 * 1.25) = 20 partitions.
  - _Rationale ID_: Benar: Partisi dasar = 240 / 15 = 16; ditambah cadangan 25% (16 * 1,25) = 20 partisi.
- [   ] `opt_2`: **EN:** 16 partitions, because headroom is unnecessary when consumer pods autoscale. | **ID:** 16 partisi, karena cadangan tidak diperlukan saat pod konsumen melakukan autoscaling.
  - _Rationale EN_: 16 partitions leave zero headroom for peak bursts or growth, and pods cannot scale past partition count.
  - _Rationale ID_: 16 partisi tidak menyisakan ruang cadangan untuk lonjakan, dan pod tidak bisa melampaui jumlah partisi.
- [   ] `opt_3`: **EN:** 12 partitions, assuming Kafka compression automatically doubles per-consumer throughput to 30 MB/s. | **ID:** 12 partisi, dengan asumsi kompresi Kafka menggandakan throughput per konsumen menjadi 30 MB/s.
  - _Rationale EN_: 12 * 15 MB/s = 180 MB/s, which falls short of the 240 MB/s peak requirement.
  - _Rationale ID_: 12 * 15 MB/s = 180 MB/s, yang gagal memenuhi kebutuhan puncak 240 MB/s.

- **Explanation (EN)**: Sizing Kafka partitions requires dividing peak throughput by single-partition consumer capacity (240 / 15 = 16) and applying growth headroom (16 * 1.25 = 20) since partition expansion later can disrupt key hashing.
- **Explanation (ID)**: Penentuan jumlah partisi Kafka membagi throughput puncak dengan kapasitas konsumen per partisi lalu menambahkan cadangan pertumbuhan agar tidak perlu sering menambah partisi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0026 — engineering | L2 (Apply / situational_judgment)

- **EN Stem**: Whenever a daily Airflow ETL task fails mid-way and retries, its INSERT INTO target SELECT ... FROM staging step duplicates rows already written for that date. Which SQL pattern makes the task safely idempotent across unlimited retries?
- **ID Stem**: Setiap kali tugas ETL Airflow harian gagal di tengah jalan dan dicoba ulang, langkah INSERT INTO target SELECT ... FROM staging menduplikasi baris yang sudah tertulis untuk tanggal tersebut. Pola SQL mana yang membuat tugas aman idempoten di segala percobaan ulang?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: MERGE — Conditionally Insert, Update, or Delete Rows | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add ORDER BY created_at DESC to the staging SELECT query before inserting. | **ID:** Tambahkan ORDER BY created_at DESC pada kueri SELECT staging sebelum menyisipkan.
  - _Rationale EN_: Sorting rows in staging does not prevent duplicate insertion when the same batch runs twice.
  - _Rationale ID_: Mengurutkan baris di staging tidak mencegah penyisipan ganda saat batch yang sama berjalan dua kali.
- [   ] `opt_1`: **EN:** Use UNION ALL inside the staging view so PostgreSQL skips duplicate primary keys. | **ID:** Gunakan UNION ALL di dalam view staging agar PostgreSQL melewati primary key duplikat.
  - _Rationale EN_: UNION ALL explicitly retains duplicates rather than deduplicating them.
  - _Rationale ID_: UNION ALL justru mempertahankan duplikat alih-alih menghapusnya.
- [KEY] `opt_2`: **EN:** Replace blind INSERT with MERGE INTO keyed on the natural primary key. | **ID:** Ganti INSERT buta dengan MERGE INTO yang dikunci pada primary key alami.
  - _Rationale EN_: Correct: MERGE updates existing keys and inserts only missing ones, yielding identical final state across retries.
  - _Rationale ID_: Benar: MERGE memperbarui kunci yang ada dan menyisipkan yang belum ada sehingga hasil akhir tetap identik saat diulang.
- [   ] `opt_3`: **EN:** Set Airflow retries=0 so failed tasks never re-execute automatically. | **ID:** Atur retries=0 di Airflow agar tugas yang gagal tidak pernah dijalankan ulang secara otomatis.
  - _Rationale EN_: Disabling retries leaves pipelines brittle against transient network or warehouse glitches.
  - _Rationale ID_: Menonaktifkan percobaan ulang membuat pipeline rapuh terhadap gangguan jaringan sesaat.

- **Explanation (EN)**: PostgreSQL 15+ and ISO SQL support MERGE INTO, enabling deterministic upserts (WHEN MATCHED THEN UPDATE / WHEN NOT MATCHED THEN INSERT) so DAG retries or backfills never create duplicate records.
- **Explanation (ID)**: PostgreSQL 15+ dan standar ISO SQL mendukung MERGE INTO untuk upsert deterministik sehingga pengulangan DAG atau backfill tidak pernah menghasilkan duplikat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0027 — engineering | L2 (Apply / conceptual)

- **EN Stem**: When an enterprise customer moves from the West region to the East region in March, Q1 revenue reports retroactively credit East instead of West because dim_customer overwrote the region column. Which dimensional pattern preserves historical territory attribution?
- **ID Stem**: Saat pelanggan korporat pindah dari wilayah Barat ke Timur pada Maret, laporan pendapatan Q1 secara retroaktif mengkreditkan Timur alih-alih Barat karena dim_customer menimpa kolom wilayah. Pola dimensional mana yang menjaga atribusi historis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Modeling and Design — Dimensional Modeling & SCDs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep SCD Type 1 overwrites and ask finance to memorize past customer moves. | **ID:** Pertahankan penimpaan SCD Tipe 1 dan minta keuangan mengingat perpindahan pelanggan masa lalu.
  - _Rationale EN_: SCD Type 1 destroys history by design and cannot support point-in-time attribution.
  - _Rationale ID_: SCD Tipe 1 memang menghapus riwayat dan tidak dapat mendukung atribusi titik waktu historis.
- [   ] `opt_1`: **EN:** Use SCD Type 0 so customer region updates are rejected permanently after account creation. | **ID:** Gunakan SCD Tipe 0 agar pembaruan wilayah pelanggan ditolak permanen setelah akun dibuat.
  - _Rationale EN_: Rejecting legitimate region changes leaves current operational reports inaccurate.
  - _Rationale ID_: Menolak perubahan wilayah yang sah membuat laporan operasional terkini menjadi tidak akurat.
- [   ] `opt_2`: **EN:** Store comma-separated region history inside a single VARCHAR column on dim_customer. | **ID:** Simpan riwayat wilayah dipisahkan koma di dalam satu kolom VARCHAR pada dim_customer.
  - _Rationale EN_: Delimited strings break relational joins, indexing, and date-range point-in-time lookups.
  - _Rationale ID_: String berpemisah koma merusak join relasional, pengindeksan, dan pencarian rentang tanggal.
- [KEY] `opt_3`: **EN:** Implement SCD Type 2 with surrogate keys, valid_from, valid_to, and is_current flags. | **ID:** Terapkan SCD Tipe 2 dengan surrogate key, valid_from, valid_to, dan penanda is_current.
  - _Rationale EN_: Correct: SCD Type 2 expires the West row at March and inserts a new East row so Q1 facts still join to West.
  - _Rationale ID_: Benar: SCD Tipe 2 menutup baris Barat pada Maret dan menyisipkan baris Timur baru agar fakta Q1 tetap tertaut ke Barat.

- **Explanation (EN)**: SCD Type 2 tracks attribute history over time by closing the prior record (valid_to = change_ts, is_current = false) and inserting a new versioned row joined via surrogate key or event timestamp.
- **Explanation (ID)**: SCD Tipe 2 melacak riwayat atribut sepanjang waktu dengan menutup baris lama dan menyisipkan versi baru yang ditautkan lewat surrogate key atau rentang tanggal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0028 — engineering | L2 (Apply / situational_judgment)

- **EN Stem**: An engineer triggers a 90-day backfill on an Airflow DAG, but the SQL script filters WHERE order_date = CURRENT_DATE and all 90 runs launch simultaneously, exhausting warehouse slots. What two fixes make backfills accurate and stable?
- **ID Stem**: Seorang insinyur memicu backfill 90 hari pada DAG Airflow, tetapi skrip SQL memfilter WHERE order_date = CURRENT_DATE dan seluruh 90 eksekusi berjalan serentak hingga menghabiskan slot gudang data. Dua perbaikan apa yang membuat backfill akurat dan stabil?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Batch Orchestration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Filter by the DAG logical date parameter and cap max_active_runs on the DAG. | **ID:** Filter berdasarkan parameter tanggal logis DAG dan batasi max_active_runs pada DAG.
  - _Rationale EN_: Correct: Logical date parameters target each historical slice deterministically while max_active_runs throttles concurrency.
  - _Rationale ID_: Benar: Parameter tanggal logis menargetkan irisan historis secara deterministik sementara max_active_runs membatasi konkurensi.
- [   ] `opt_1`: **EN:** Keep CURRENT_DATE and increase Airflow worker memory to launch 180 parallel runs. | **ID:** Pertahankan CURRENT_DATE dan naikkan memori worker Airflow untuk meluncurkan 180 eksekusi paralel.
  - _Rationale EN_: CURRENT_DATE overwrites today’s partition 90 times regardless of worker memory.
  - _Rationale ID_: CURRENT_DATE tetap menimpa partisi hari ini 90 kali terlepas dari kapasitas memori worker.
- [   ] `opt_2`: **EN:** Set catchup=False and delete historical partitions older than seven days. | **ID:** Atur catchup=False dan hapus partisi historis yang lebih tua dari tujuh hari.
  - _Rationale EN_: Disabling catchup and deleting history prevents backfilling historical dates altogether.
  - _Rationale ID_: Menonaktifkan catchup dan menghapus riwayat menggagalkan tujuan backfill historis.
- [   ] `opt_3`: **EN:** Hardcode all 90 dates inside a single bash loop that skips warehouse transactions. | **ID:** Hardcode seluruh 90 tanggal dalam satu loop bash yang melewati transaksi gudang data.
  - _Rationale EN_: A monolithic bash loop bypasses Airflow task retries, per-day observability, and dependency tracking.
  - _Rationale ID_: Loop bash monolitik mengabaikan percobaan ulang per tugas, observabilitas harian, dan pelacakan dependensi.

- **Explanation (EN)**: Idempotent orchestration requires binding queries to the scheduler’s logical date (e.g., {{ ds }}) rather than wall-clock CURRENT_DATE, and setting max_active_runs to protect downstream compute.
- **Explanation (ID)**: Orkestrasi idempoten mewajibkan kueri terikat pada tanggal logis penjadwal alih-alih CURRENT_DATE serta membatasi max_active_runs demi melindungi komputasi hilir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0029 — engineering | L3 (Analyze / analytical)

- **EN Stem**: A Kafka-to-Iceberg micro-batch job commits 2 MB Parquet files every 60 seconds. After a month, a simple SELECT COUNT(*) spends 8 minutes listing and opening 43,000 tiny files. Which operational fix restores sub-second query planning?
- **ID Stem**: Job mikro-batch Kafka-ke-Iceberg menulis file Parquet 2 MB setiap 60 detik. Setelah sebulan, SELECT COUNT(*) sederhana menghabiskan 8 menit untuk mendaftar dan membuka 43.000 file kecil. Perbaikan operasional mana yang memulihkan perencanaan kueri di bawah satu detik?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Storage and Operations — Lakehouse Maintenance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run VACUUM every hour without compacting so old files are deleted before compaction. | **ID:** Jalankan VACUUM setiap jam tanpa kompaksi agar file lama terhapus sebelum digabungkan.
  - _Rationale EN_: VACUUM only removes unreferenced orphan/expired files; it never merges active small files.
  - _Rationale ID_: VACUUM hanya menghapus file kedaluwarsa yang tidak dirujuk; ia tidak menggabungkan file kecil aktif.
- [KEY] `opt_1`: **EN:** Run asynchronous bin-packing compaction into 256–512 MB Parquet files. | **ID:** Jalankan kompaksi bin-packing asinkron menjadi file Parquet 256–512 MB.
  - _Rationale EN_: Correct: Compaction consolidates thousands of tiny files into optimal target sizes, slashing S3 GET/HEAD overhead.
  - _Rationale ID_: Benar: Kompaksi menggabungkan ribuan file kecil menjadi ukuran target optimal sehingga memangkas overhead S3 GET/HEAD.
- [   ] `opt_2`: **EN:** Switch the Iceberg table format to uncompressed CSV so file headers load faster. | **ID:** Ubah format tabel Iceberg menjadi CSV tak terkompresi agar header file dimuat lebih cepat.
  - _Rationale EN_: CSV lacks columnar stats and inflates I/O without fixing the 43,000-file count.
  - _Rationale ID_: CSV tidak memiliki statistik kolumnar dan memperbesar I/O tanpa mengurangi jumlah 43.000 file.
- [   ] `opt_3`: **EN:** Reduce micro-batch frequency to 5 seconds so even smaller files enter the table. | **ID:** Turunkan interval mikro-batch menjadi 5 detik agar file yang lebih kecil lagi masuk ke tabel.
  - _Rationale EN_: 5-second commits multiply file count by 12x and worsen metadata bottlenecks.
  - _Rationale ID_: Commit setiap 5 detik melipatgandakan jumlah file hingga 12x dan memperburuk hambatan metadata.

- **Explanation (EN)**: Streaming lakehouse sinks inevitably produce small files. Scheduling asynchronous bin-packing compaction (e.g., Iceberg rewrite_data_files or Delta OPTIMIZE) merges them into 256 MB–1 GB files, followed later by VACUUM.
- **Explanation (ID)**: Sink streaming lakehouse kerap menghasilkan banyak file kecil; penjadwalan kompaksi bin-packing asinkron menggabungkannya menjadi file 256 MB–1 GB sebelum dibersihkan oleh VACUUM.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0030 — engineering | L3 (Analyze / analytical)

- **EN Stem**: A distributed Spark join between 2 billion clickstream rows and a 500K-row merchant table stalls at 99% completion because 40% of clicks carry merchant_id = "UNKNOWN_BOT". Which technique eliminates the single-task straggler?
- **ID Stem**: Join terdistribusi Spark antara 2 miliar baris clickstream dan tabel merchant 500 ribu baris macet di 99% karena 40% klik memiliki merchant_id = "UNKNOWN_BOT". Teknik mana yang menghilangkan tugas tertinggal tunggal ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Distributed Processing Tuning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Coalesce the 2 billion clickstream DataFrame into 1 partition before joining. | **ID:** Gabungkan DataFrame clickstream 2 miliar baris menjadi 1 partisi sebelum melakukan join.
  - _Rationale EN_: Coalescing to 1 partition forces all 2 billion rows onto a single executor and triggers OOM.
  - _Rationale ID_: Menggabungkan menjadi 1 partisi memaksa 2 miliar baris ke satu eksekutor dan memicu OOM.
- [   ] `opt_1`: **EN:** Disable Adaptive Query Execution (AQE) skew optimization to keep shuffle plans static. | **ID:** Nonaktifkan optimasi skew Adaptive Query Execution (AQE) agar rencana shuffle tetap statis.
  - _Rationale EN_: AQE skew join optimization helps split skewed partitions; disabling it removes automatic mitigation.
  - _Rationale ID_: Optimasi skew AQE justru membantu memecah partisi miring; menonaktifkannya menghapus mitigasi otomatis.
- [KEY] `opt_2`: **EN:** Salt the skewed key across N buckets or broadcast the small 500K-row merchant table. | **ID:** Tambahkan salt pada key miring ke N bucket atau siarkan (broadcast) tabel merchant 500 ribu baris.
  - _Rationale EN_: Correct: Broadcasting the 500K-row dimension avoids shuffling the 2B-row table altogether; salting handles cases where neither side fits in memory.
  - _Rationale ID_: Benar: Broadcast tabel dimensi 500 ribu baris menghindari shuffle tabel 2 miliar baris; salting memecah kunci panas jika kedua sisi besar.
- [   ] `opt_3`: **EN:** Increase spark.sql.shuffle.partitions from 200 to 2,000 without changing the join. | **ID:** Naikkan spark.sql.shuffle.partitions dari 200 menjadi 2.000 tanpa mengubah join.
  - _Rationale EN_: Hashing "UNKNOWN_BOT" mod 2,000 still routes all 800 million skewed rows to one single partition.
  - _Rationale ID_: Hashing "UNKNOWN_BOT" mod 2.000 tetap mengarahkan seluruh 800 juta baris miring ke satu partisi saja.

- **Explanation (EN)**: When joining a 2B-row fact table with a small 500K-row dimension, a broadcast hash join avoids shuffling entirely. For large-to-large skewed joins, key salting or AQE skew splitting distributes the hot key.
- **Explanation (ID)**: Saat menggabungkan tabel fakta besar dengan dimensi kecil, broadcast hash join menghindari shuffle; untuk join besar-ke-besar yang miring, key salting atau AQE memecah beban kunci panas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0031 — engineering | L2 (Apply / analytical)

- **EN Stem**: A PostgreSQL 17 table partitioned by monthly range on created_at has a B-tree index on created_at, yet WHERE EXTRACT(YEAR FROM created_at) = 2025 triggers a full sequential scan across all 48 partitions. How should the predicate be rewritten?
- **ID Stem**: Tabel PostgreSQL 17 yang dipartisi rentang bulanan pada created_at memiliki indeks B-tree pada created_at, namun WHERE EXTRACT(YEAR FROM created_at) = 2025 memicu pemindaian sekuensial penuh di seluruh 48 partisi. Bagaimana predikat harus ditulis ulang?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Table Partitioning — Partition Pruning & Indexes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace EXTRACT with TO_CHAR(created_at, 'YYYY') = '2025' so string matching runs faster. | **ID:** Ganti EXTRACT dengan TO_CHAR(created_at, 'YYYY') = '2025' agar pencocokan string lebih cepat.
  - _Rationale EN_: TO_CHAR still wraps the column in a function, blocking partition pruning and B-tree index lookups.
  - _Rationale ID_: TO_CHAR tetap membungkus kolom dalam fungsi sehingga menghalangi pemangkasan partisi dan indeks.
- [   ] `opt_1`: **EN:** Cast created_at::text LIKE '2025%' so PostgreSQL can match the leading year prefix. | **ID:** Ubah created_at::text LIKE '2025%' agar PostgreSQL dapat mencocokkan awalan tahun.
  - _Rationale EN_: Casting a timestamp to text disables native timestamp partition pruning and B-tree ordering.
  - _Rationale ID_: Mengonversi stempel waktu ke teks menonaktifkan pemangkasan partisi dan urutan B-tree asli.
- [   ] `opt_2`: **EN:** Run VACUUM FULL on all 48 partitions before every analytical SELECT query. | **ID:** Jalankan VACUUM FULL pada seluruh 48 partisi sebelum setiap kueri SELECT analitik.
  - _Rationale EN_: VACUUM FULL rewrites tables under an exclusive lock and does not make non-SARGable expressions prunable.
  - _Rationale ID_: VACUUM FULL menulis ulang tabel dengan kunci eksklusif dan tidak membuat ekspresi non-SARGable dapat dipangkas.
- [KEY] `opt_3`: **EN:** Use a half-open range: created_at >= DATE '2025-01-01' AND created_at < DATE '2026-01-01'. | **ID:** Gunakan rentang setengah terbuka: created_at >= DATE '2025-01-01' AND created_at < DATE '2026-01-01'.
  - _Rationale EN_: Correct: SARGable range bounds allow the planner to prune unrelated partitions and use the B-tree index.
  - _Rationale ID_: Benar: Batas rentang SARGable memungkinkan perencana memangkas partisi lain dan memanfaatkan indeks B-tree.

- **Explanation (EN)**: Wrapping an indexed or partition-key column in a function (EXTRACT, TO_CHAR) makes the predicate non-SARGable. Half-open range comparisons enable both partition pruning and index range scans.
- **Explanation (ID)**: Membungkus kolom kunci partisi atau berindeks dalam fungsi menghalangi pemangkasan partisi; perbandingan rentang setengah terbuka mengaktifkan partition pruning dan indeks.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0032 — engineering | L3 (Analyze / analytical)

- **EN Stem**: A PostgreSQL staging table holding 5 million active rows experiences 20 million status UPDATEs daily and balloons from 4 GB to 68 GB, degrading sequential scans. Autovacuum rarely triggers. What root cause and tuning fix this bloat?
- **ID Stem**: Tabel staging PostgreSQL berisi 5 juta baris aktif mengalami 20 juta UPDATE status harian dan membengkak dari 4 GB menjadi 68 GB, memperlambat pemindaian. Autovacuum jarang terpicu. Apa akar masalah dan penyetelan yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Routine Vacuuming — Autovacuum & MVCC Bloat | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Dead MVCC tuples accumulate; lower autovacuum_vacuum_scale_factor and raise cost_limit. | **ID:** Dead tuple MVCC menumpuk; turunkan autovacuum_vacuum_scale_factor dan naikkan cost_limit.
  - _Rationale EN_: Correct: Tightening per-table autovacuum thresholds and I/O budget reclaims dead tuple space continuously before bloat snowballs.
  - _Rationale ID_: Benar: Memperketat ambang autovacuum per tabel dan anggaran I/O mereklamasi dead tuple sebelum pembengkakan membesar.
- [   ] `opt_1`: **EN:** Disable autovacuum entirely so background workers stop competing with UPDATE statements. | **ID:** Nonaktifkan autovacuum sepenuhnya agar worker latar tidak bersaing dengan perintah UPDATE.
  - _Rationale EN_: Disabling autovacuum accelerates dead-tuple bloat and risks transaction ID wraparound shutdown.
  - _Rationale ID_: Menonaktifkan autovacuum mempercepat pembengkakan dead tuple dan berisiko memicu wraparound ID transaksi.
- [   ] `opt_2`: **EN:** Add five extra composite B-tree indexes so PostgreSQL skips scanning dead tuples. | **ID:** Tambahkan lima indeks B-tree komposit ekstra agar PostgreSQL melewati pemindaian dead tuple.
  - _Rationale EN_: Extra indexes also suffer bloat on every non-HOT UPDATE and slow write throughput further.
  - _Rationale ID_: Indeks tambahan juga ikut membengkak di setiap UPDATE dan memperlambat throughput penulisan.
- [   ] `opt_3`: **EN:** Switch the table’s isolation level to READ UNCOMMITTED to hide old row versions. | **ID:** Ubah tingkat isolasi tabel ke READ UNCOMMITTED untuk menyembunyikan versi baris lama.
  - _Rationale EN_: PostgreSQL treats READ UNCOMMITTED as READ COMMITTED and MVCC still creates dead tuples.
  - _Rationale ID_: PostgreSQL memperlakukan READ UNCOMMITTED sebagai READ COMMITTED dan MVCC tetap menghasilkan dead tuple.

- **Explanation (EN)**: Under PostgreSQL MVCC, every UPDATE writes a new tuple version and leaves the old one as a dead tuple. Tuning per-table autovacuum_vacuum_scale_factor (e.g., 0.02) and cost limits keeps bloat bounded.
- **Explanation (ID)**: Dalam MVCC PostgreSQL, setiap UPDATE menulis versi baru dan meninggalkan baris lama sebagai dead tuple; menyetel autovacuum per tabel menjaga ukuran tabel tetap terkendali.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0033 — engineering | L2 (Apply / conceptual)

- **EN Stem**: A SQL transformation deduplicating 120 million CDC events per customer_id uses a correlated subquery (WHERE updated_at = (SELECT MAX(updated_at) ...)) and times out after two hours. Which ISO SQL construct performs this deduplication in a single pass?
- **ID Stem**: Transformasi SQL yang menduplikasi ulang 120 juta event CDC per customer_id memakai subkueri berkorelasi dan habis waktu setelah dua jam. Konstruksi ISO SQL mana yang melakukan deduplikasi ini dalam satu lintasan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Window Functions — ROW_NUMBER() & Partitioning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** RANK() OVER (ORDER BY customer_id) without any PARTITION BY clause. | **ID:** RANK() OVER (ORDER BY customer_id) tanpa klausa PARTITION BY apa pun.
  - _Rationale EN_: Omitting PARTITION BY ranks across the entire table instead of per customer_id.
  - _Rationale ID_: Menghilangkan PARTITION BY memeringkat seluruh tabel secara global, bukan per customer_id.
- [KEY] `opt_1`: **EN:** ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) filtered to rn = 1. | **ID:** ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC) dengan filter rn = 1.
  - _Rationale EN_: Correct: Window ranking computes the latest event per partition in one scan/sort without repeated table lookups.
  - _Rationale ID_: Benar: Fungsi jendela memeringkat event terbaru per partisi dalam satu pemindaian tanpa pembacaan berulang.
- [   ] `opt_2`: **EN:** A CROSS JOIN between the CDC table and itself followed by GROUP BY customer_id. | **ID:** CROSS JOIN antara tabel CDC dan dirinya sendiri diikuti dengan GROUP BY customer_id.
  - _Rationale EN_: A self-cross-join explodes 120M rows into 1.44e16 pairs.
  - _Rationale ID_: Cross join diri sendiri meledakkan 120 juta baris menjadi kuadrat jumlah baris.
- [   ] `opt_3`: **EN:** SELECT DISTINCT * across all columns including updated_at and event_uuid. | **ID:** SELECT DISTINCT * di seluruh kolom termasuk updated_at dan event_uuid.
  - _Rationale EN_: Different updated_at and event_uuid values remain distinct, failing to collapse multiple versions per customer.
  - _Rationale ID_: Nilai updated_at dan event_uuid yang berbeda tetap dianggap unik sehingga versi lama tidak tersaring.

- **Explanation (EN)**: Window functions (ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...)) evaluate partitions in a single pass, avoiding quadratic self-joins or correlated subqueries.
- **Explanation (ID)**: Fungsi jendela ROW_NUMBER() OVER (PARTITION BY ... ORDER BY ...) mengevaluasi partisi dalam satu lintasan, menghindari self-join kuadratik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0034 — engineering | L2 (Apply / quantitative)

- **EN Stem**: An uncompacted 20 GB partition holds 20,000 Parquet files (1 MB each). Opening each file adds 15 ms of S3 metadata overhead, while sequential read throughput is 2 GB/s. After compacting into 80 files (250 MB each), how much total time is saved per scan?
- **ID Stem**: Partisi 20 GB tak terkompaksi berisi 20.000 file Parquet (masing-masing 1 MB). Membuka tiap file menambah overhead metadata S3 15 ms, sementara throughput baca sekuensial adalah 2 GB/s. Setelah dikompaksi menjadi 80 file (masing-masing 250 MB), berapa total waktu yang dihemat per pemindaian?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Storage and Operations — Storage Performance Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 150.0 seconds saved, assuming compaction only halves the total number of S3 files. | **ID:** 150,0 detik dihemat, dengan asumsi kompaksi hanya mengurangi separuh jumlah file S3.
  - _Rationale EN_: File count drops from 20,000 to 80 (a 99.6% reduction), not 50%.
  - _Rationale ID_: Jumlah file turun dari 20.000 menjadi 80 (penurunan 99,6%), bukan 50%.
- [   ] `opt_1`: **EN:** 310.0 seconds saved, because both metadata overhead and payload transfer drop to zero. | **ID:** 310,0 detik dihemat, karena baik overhead metadata maupun transfer payload turun menjadi nol.
  - _Rationale EN_: 80 files still require 1.2 s of open overhead and 10.0 s to stream 20 GB.
  - _Rationale ID_: 80 file tetap membutuhkan 1,2 dtk overhead buka dan 10,0 dtk untuk mengalirkan 20 GB.
- [KEY] `opt_2`: **EN:** 298.8 seconds saved, dropping metadata overhead from 300.0 s to 1.2 s. | **ID:** 298,8 detik dihemat, menurunkan overhead metadata dari 300,0 detik menjadi 1,2 detik.
  - _Rationale EN_: Correct: Before = 20,000 * 0.015 s + (20/2) s = 300 + 10 = 310.0 s. After = 80 * 0.015 s + 10 s = 1.2 + 10 = 11.2 s. Savings = 298.8 s.
  - _Rationale ID_: Benar: Sebelum = 300 + 10 = 310,0 dtk. Sesudah = 1,2 + 10 = 11,2 dtk. Penghematan = 298,8 dtk.
- [   ] `opt_3`: **EN:** 10.0 seconds saved, because sequential data transfer time drops to zero after compaction. | **ID:** 10,0 detik dihemat, karena waktu transfer data sekuensial turun menjadi nol setelah kompaksi.
  - _Rationale EN_: Total data volume remains 20 GB, so payload transfer still takes 10 s while metadata open time drops by 298.8 s.
  - _Rationale ID_: Volume data tetap 20 GB sehingga transfer payload tetap 10 dtk sementara waktu buka file turun 298,8 dtk.

- **Explanation (EN)**: When file counts explode, per-object HTTP/metadata latency dominates actual byte transfer. Compaction slashes file-open overhead from 300 s to 1.2 s.
- **Explanation (ID)**: Ketika jumlah file membengkak, latensi metadata per objek mendominasi waktu transfer byte; kompaksi memangkas overhead pembukaan file secara drastis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0035 — engineering | L2 (Apply / quantitative)

- **EN Stem**: A 100-task Spark join stage processes 100M rows. Currently, 1 skewed task processes 64M rows at 2M rows/min while 99 tasks process ~364K rows each and wait. If 8-way key salting splits the hot key evenly across 8 tasks (with 2 min broadcast overhead), what is the new stage time?
- **ID Stem**: Tahap join Spark 100 tugas memproses 100 juta baris. Saat ini, 1 tugas miring memproses 64 juta baris pada laju 2 juta baris/menit sementara 99 tugas lain menunggu. Jika key salting 8-arah membagi kunci panas merata ke 8 tugas (dengan overhead 2 menit), berapa waktu tahap yang baru?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Parallel Execution & SLAs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 10 minutes, because 8-way salting reduces the skewed task to 16M rows. | **ID:** 10 menit, karena salting 8-arah mengurangi tugas miring menjadi 16 juta baris.
  - _Rationale EN_: 64M divided by 8 buckets equals 8M rows per salted task, not 16M.
  - _Rationale ID_: 64 juta dibagi 8 bucket sama dengan 8 juta baris per tugas, bukan 16 juta.
- [   ] `opt_1`: **EN:** 18 minutes, assuming half of the 64M rows remain on the original partition. | **ID:** 18 menit, mengasumsikan separuh dari 64 juta baris tetap berada di partisi awal.
  - _Rationale EN_: Uniform 8-way salting distributes the hot key evenly across all 8 buckets.
  - _Rationale ID_: Salting 8-arah yang seragam mendistribusikan kunci panas secara merata ke seluruh 8 bucket.
- [   ] `opt_2`: **EN:** 4 minutes, forgetting to include the 2-minute dimension replication overhead. | **ID:** 4 menit, melupakan penambahan overhead replikasi dimensi sebesar 2 menit.
  - _Rationale EN_: Compute time is 4 minutes, plus 2 minutes overhead equals 6 minutes total.
  - _Rationale ID_: Waktu komputasi 4 menit ditambah 2 menit overhead menjadi total 6 menit.
- [KEY] `opt_3`: **EN:** 6 minutes, down from 32 minutes because the hottest task now processes 8M rows. | **ID:** 6 menit, turun dari 32 menit karena tugas terpanas kini memproses 8 juta baris.
  - _Rationale EN_: Correct: Before = 64M / 2M = 32 min. With 8-way salting, max task = 64M / 8 = 8M rows -> 8M / 2M = 4 min + 2 min overhead = 6 min.
  - _Rationale ID_: Benar: Sebelum = 64M / 2M = 32 menit. Dengan salting 8-arah, maks = 8M baris -> 4 menit + 2 menit overhead = 6 menit.

- **Explanation (EN)**: Because a parallel stage waits for its slowest task, splitting a 64M-row straggler 8 ways cuts stage wall-clock time from 32 minutes down to 6 minutes.
- **Explanation (ID)**: Karena tahap paralel menunggu tugas paling lambat, pemecahan tugas 64 juta baris menjadi 8 bagian memangkas durasi tahap dari 32 menit menjadi 6 menit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0036 — engineering | L2 (Apply / situational_judgment)

- **EN Stem**: An incremental Gold table filters new rows using WHERE event_date > (SELECT MAX(event_date) FROM target). Partner settlements often arrive 48 hours late, so those late transactions are permanently skipped. How should the incremental watermark be adjusted?
- **ID Stem**: Tabel Gold inkremental memfilter baris baru menggunakan WHERE event_date > (SELECT MAX(event_date) FROM target). Penyelesaian mitra sering tiba terlambat 48 jam sehingga transaksi terlambat itu terlewat permanen. Bagaimana watermark inkremental harus disesuaikan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Incremental Loading | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use a 3-day rolling lookback MERGE window on partition_date to reprocess late arrivals. | **ID:** Gunakan jendela MERGE lookback bergulir 3 hari pada partition_date untuk memproses ulang data terlambat.
  - _Rationale EN_: Correct: Re-merging the trailing 3-day window captures 48-hour late partner settlements idempotently at low cost.
  - _Rationale ID_: Benar: Melakukan MERGE ulang jendela 3 hari terakhir menangkap penyelesaian mitra terlambat secara idempoten.
- [   ] `opt_1`: **EN:** Rebuild the entire 5-year Gold table from scratch every hour to catch late rows. | **ID:** Bangun ulang seluruh tabel Gold 5 tahun dari awal setiap jam untuk menangkap baris terlambat.
  - _Rationale EN_: Hourly full rebuilds of 5-year history waste massive compute compared to a 3-day lookback.
  - _Rationale ID_: Pembangunan ulang penuh 5 tahun setiap jam memboroskan komputasi dibanding lookback 3 hari.
- [   ] `opt_2`: **EN:** Shift the partner’s late event_date forward to today’s date so MAX(event_date) includes it. | **ID:** Geser event_date mitra yang terlambat ke tanggal hari ini agar tercakup oleh MAX(event_date).
  - _Rationale EN_: Falsifying event_date corrupts historical settlement periods and financial reconciliation.
  - _Rationale ID_: Memalsukan event_date merusak periode penyelesaian historis dan rekonsiliasi keuangan.
- [   ] `opt_3`: **EN:** Leave the strict > MAX(event_date) filter intact and instruct partners to email missing CSVs. | **ID:** Pertahankan filter > MAX(event_date) yang ketat dan minta mitra mengirim CSV yang hilang lewat email.
  - _Rationale EN_: Manual email workarounds break automation and fail SLA timeliness.
  - _Rationale ID_: Solusi manual lewat email memutus otomatisasi dan menggagalkan SLA ketepatan waktu.

- **Explanation (EN)**: Pairing a bounded lookback window (3–7 days) with an idempotent MERGE or partition overwrite captures late-arriving facts cleanly without full-table rebuild costs.
- **Explanation (ID)**: Memadukan jendela lookback terbatas dengan MERGE idempoten menangkap fakta yang datang terlambat secara bersih tanpa biaya pembangunan ulang penuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0037 — engineering | L2 (Apply / quantitative)

- **EN Stem**: A Spark job on 20 executors joins a 4 TB (4,000,000 MB) fact table with a 30 MB country_codes lookup table. Under Shuffle Sort-Merge Join, all 4 TB of fact data plus 30 MB of lookup data shuffle across the network. Switching to Broadcast Hash Join sends the 30 MB table to each of the 20 executors with zero fact shuffle. How much total network data is transferred under Broadcast Hash Join?
- **ID Stem**: Job Spark di 20 eksekutor menggabungkan tabel fakta 4 TB (4.000.000 MB) dengan tabel lookup country_codes 30 MB. Pada Shuffle Sort-Merge Join, seluruh 4 TB fakta ditambah 30 MB lookup di-shuffle lewat jaringan. Beralih ke Broadcast Hash Join mengirim tabel 30 MB ke tiap 20 eksekutor tanpa shuffle fakta. Berapa total data jaringan yang ditransfer pada Broadcast Hash Join?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Join Strategies | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 4,000,600 MB total, because broadcasting adds 600 MB on top of the 4 TB shuffle. | **ID:** Total 4.000.600 MB, karena penyiaran menambah 600 MB di atas shuffle 4 TB.
  - _Rationale EN_: Broadcasting replaces the 4 TB fact shuffle rather than running alongside it.
  - _Rationale ID_: Penyiaran menggantikan shuffle fakta 4 TB, bukan berjalan bersamaan dengannya.
- [KEY] `opt_1`: **EN:** 600 MB total (30 MB * 20 executors), avoiding the 4,000,000 MB fact shuffle. | **ID:** Total 600 MB (30 MB * 20 eksekutor), menghindari shuffle fakta 4.000.000 MB.
  - _Rationale EN_: Correct: Broadcasting 30 MB to 20 executors transfers 600 MB total instead of shuffling 4,000,030 MB.
  - _Rationale ID_: Benar: Menyiarkan 30 MB ke 20 eksekutor mentransfer total 600 MB alih-alih melakukan shuffle 4.000.030 MB.
- [   ] `opt_2`: **EN:** 30 MB total, because Spark shares one single RAM pointer across all 20 executors. | **ID:** Total 30 MB, karena Spark berbagi satu penunjuk RAM tunggal di seluruh 20 eksekutor.
  - _Rationale EN_: Each of the 20 executor JVMs must receive its own 30 MB copy (20 * 30 MB = 600 MB).
  - _Rationale ID_: Setiap dari 20 eksekutor harus menerima salinan 30 MB masing-masing (total 600 MB).
- [   ] `opt_3`: **EN:** 200,000 MB total, assuming each executor still shuffles 5% of the 4 TB fact table. | **ID:** Total 200.000 MB, mengasumsikan tiap eksekutor tetap men-shuffle 5% tabel fakta 4 TB.
  - _Rationale EN_: Broadcast Hash Join performs local map-side probing with zero shuffle of the fact partitions.
  - _Rationale ID_: Broadcast Hash Join melakukan pencocokan lokal tanpa shuffle partisi fakta sama sekali.

- **Explanation (EN)**: When a dimension table is small enough to fit comfortably in executor memory (e.g., 30 MB), broadcasting it eliminates the expensive network shuffle and sort of the multi-terabyte fact table.
- **Explanation (ID)**: Saat tabel dimensi cukup kecil untuk memori eksekutor, menyiarkannya menghilangkan shuffle jaringan dan pengurutan tabel fakta multi-terabyte yang mahal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0038 — engineering | L2 (Apply / situational_judgment)

- **EN Stem**: A single malformed UTF-8 payload in Partition 4 causes a Kafka consumer to throw a deserialization exception, crash, and restart in an endless loop—stalling 500,000 valid events behind it. What resilience pattern unblocks the partition without losing the bad record?
- **ID Stem**: Satu payload UTF-8 cacat di Partisi 4 menyebabkan konsumen Kafka melempar pengecualian deserialisasi, crash, dan restart berulang tanpa henti—menahan 500.000 event valid di belakangnya. Pola ketahanan mana yang membuka blokir partisi tanpa kehilangan rekaman buruk tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Error Handling & DLQs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increase consumer memory to 64 GB so the malformed UTF-8 string parses successfully. | **ID:** Naikkan memori konsumen menjadi 64 GB agar string UTF-8 yang cacat berhasil diurai.
  - _Rationale EN_: Syntax or encoding errors are deterministic; more RAM will not fix invalid payloads.
  - _Rationale ID_: Kesalahan sintaks atau encoding bersifat deterministik dan tidak terselesaikan dengan menambah RAM.
- [   ] `opt_1`: **EN:** Manually purge Partition 4 offsets to the end of the log, skipping all 500,000 queued events. | **ID:** Hapus manual offset Partisi 4 ke ujung log sehingga seluruh 500.000 event antrean dilewati.
  - _Rationale EN_: Skipping to the log end drops 500,000 valid business events alongside the single bad record.
  - _Rationale ID_: Melompat ke ujung log membuang 500.000 event bisnis yang sah bersama satu rekaman cacat.
- [KEY] `opt_2`: **EN:** Route failed records after bounded retries to a Dead-Letter Queue topic with error headers. | **ID:** Arahkan rekaman gagal setelah percobaan terbatas ke topik Dead-Letter Queue beserta header error.
  - _Rationale EN_: Correct: A DLQ isolates the poison pill with diagnostic metadata so Partition 4 resumes processing healthy events.
  - _Rationale ID_: Benar: DLQ mengisolasi pesan beracun beserta metadata diagnostik agar Partisi 4 kembali memproses event sehat.
- [   ] `opt_3`: **EN:** Catch and silently discard any deserialization exception without logging or storing the payload. | **ID:** Tangkap dan buang diam-diam setiap pengecualian deserialisasi tanpa mencatat atau menyimpan payload.
  - _Rationale EN_: Silent drops cause unrecoverable data loss and hide upstream producer bugs.
  - _Rationale ID_: Pembuangan diam-diam menyebabkan kehilangan data permanen dan menyembunyikan bug produser hulu.

- **Explanation (EN)**: A Dead-Letter Queue (DLQ) preserves poison-pill payloads alongside exception stack traces and source offsets so engineers can inspect and replay them without halting live partition consumption.
- **Explanation (ID)**: Dead-Letter Queue (DLQ) menyimpan payload bermasalah beserta jejak error dan offset sumber sehingga dapat diperiksa dan diputar ulang tanpa menghentikan konsumsi partisi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0039 — engineering | L3 (Analyze / analytical)

- **EN Stem**: In PostgreSQL 17, an analytics query defines a heavy WITH regional_agg AS (...) CTE that is referenced once, yet the team forces AS MATERIALIZED even though the outer query filters region_id = 42. Why can removing AS MATERIALIZED speed up this query?
- **ID Stem**: Di PostgreSQL 17, sebuah kueri analitik mendefinisikan CTE berat WITH regional_agg AS (...) yang hanya dirujuk sekali, namun tim memaksakan AS MATERIALIZED meski kueri luar memfilter region_id = 42. Mengapa menghapus AS MATERIALIZED dapat mempercepat kueri ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: WITH Queries (Common Table Expressions) — CTE Materialization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Inlining converts the CTE into a persistent physical table stored in shared_buffers. | **ID:** Inlining mengubah CTE menjadi tabel fisik persisten yang disimpan di dalam shared_buffers.
  - _Rationale EN_: Inlining folds the subquery into the main plan tree; it does not create a persistent table.
  - _Rationale ID_: Inlining menggabungkan subkueri ke pohon rencana utama, bukan membuat tabel fisik persisten.
- [   ] `opt_1`: **EN:** AS MATERIALIZED disables parallel query workers across the entire PostgreSQL instance. | **ID:** AS MATERIALIZED menonaktifkan worker kueri paralel di seluruh instans PostgreSQL.
  - _Rationale EN_: Materialization creates an optimization fence, not a cluster-wide parallel worker ban.
  - _Rationale ID_: Materialisasi menciptakan pagar optimasi, bukan larangan worker paralel di seluruh instans.
- [   ] `opt_2`: **EN:** PostgreSQL 17 forbids WITH clauses unless every CTE specifies NOT MATERIALIZED explicitly. | **ID:** PostgreSQL 17 melarang klausa WITH kecuali setiap CTE mencantumkan NOT MATERIALIZED secara eksplisit.
  - _Rationale EN_: PostgreSQL chooses inlining or materialization automatically by default without requiring hints.
  - _Rationale ID_: PostgreSQL memilih inlining atau materialisasi secara otomatis tanpa mewajibkan petunjuk eksplisit.
- [KEY] `opt_3`: **EN:** Inlining allows PostgreSQL to push region_id = 42 down into the CTE scan. | **ID:** Inlining memungkinkan PostgreSQL mendorong filter region_id = 42 masuk ke pemindaian CTE.
  - _Rationale EN_: Correct: Removing AS MATERIALIZED lets PG 17 inline the single-use CTE and apply predicate pushdown before aggregating.
  - _Rationale ID_: Benar: Menghapus AS MATERIALIZED memungkinkan PG 17 melakukan inlining CTE dan predicate pushdown sebelum agregasi.

- **Explanation (EN)**: Since PostgreSQL 12, single-reference non-recursive CTEs are inlined by default so outer WHERE filters push down into base scans. Forcing AS MATERIALIZED creates an optimization fence that aggregates all regions first.
- **Explanation (ID)**: Sejak PostgreSQL 12, CTE non-rekursif yang dirujuk sekali di-inline secara default sehingga filter WHERE luar dapat didorong ke pemindaian dasar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0040 — engineering | L2 (Apply / situational_judgment)

- **EN Stem**: An executive mart must finish by 07:00 UTC, but a poke-mode file sensor waits indefinitely for a late vendor drop—burning a worker slot and alerting nobody until executives complain at 09:00 UTC. Which orchestration configuration fixes both issues?
- **ID Stem**: Mart eksekutif harus selesai pukul 07.00 UTC, namun sensor file mode poke menunggu tanpa batas untuk file vendor yang terlambat—menghabiskan slot worker dan tidak memberi peringatan hingga eksekutif mengeluh pukul 09.00 UTC. Konfigurasi orkestrasi mana yang mengatasi keduanya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration and Interoperability — Operational Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use reschedule-mode sensors with bounded timeouts and an explicit 06:30 UTC SLA alert. | **ID:** Gunakan sensor mode reschedule dengan batas waktu dan peringatan SLA eksplisit pukul 06.30 UTC.
  - _Rationale EN_: Correct: Reschedule mode frees worker slots between checks, and a 06:30 UTC SLA callback warns on-call before the 07:00 cutoff.
  - _Rationale ID_: Benar: Mode reschedule membebaskan slot worker di sela pengecekan, sementara SLA 06.30 UTC memberi peringatan sebelum batas 07.00.
- [   ] `opt_1`: **EN:** Keep poke mode with a 24-hour timeout and remove all alert webhooks to reduce noise. | **ID:** Pertahankan mode poke dengan batas waktu 24 jam dan hapus seluruh webhook peringatan.
  - _Rationale EN_: 24-hour poke mode holds worker slots hostage all day and keeps failures invisible.
  - _Rationale ID_: Mode poke 24 jam menyandera slot worker seharian dan membuat keterlambatan tetap tak terlihat.
- [   ] `opt_2`: **EN:** Move the executive mart schedule to 10:00 UTC without informing finance leadership. | **ID:** Geser jadwal mart eksekutif ke pukul 10.00 UTC tanpa memberi tahu pimpinan keuangan.
  - _Rationale EN_: Silently shifting schedules breaks the 07:00 UTC business decision window.
  - _Rationale ID_: Menggeser jadwal diam-diam melanggar jendela keputusan bisnis pukul 07.00 UTC.
- [   ] `opt_3`: **EN:** Skip checking for the vendor file and run downstream joins against an empty staging table. | **ID:** Lewati pemeriksaan file vendor dan jalankan join hilir terhadap tabel staging yang kosong.
  - _Rationale EN_: Running against empty staging overwrites executive dashboards with zeroed-out metrics.
  - _Rationale ID_: Berjalan di atas staging kosong menimpa dasbor eksekutif dengan metrik bernilai nol.

- **Explanation (EN)**: Reschedule-mode (or deferrable) sensors release worker slots while waiting, and pairing them with pre-cutoff SLA callbacks gives teams time to escalate vendor delays before 07:00 UTC.
- **Explanation (ID)**: Sensor mode reschedule membebaskan slot worker saat menunggu, dan peringatan SLA sebelum batas waktu memberi ruang eskalasi sebelum pukul 07.00 UTC.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0041 — privacy | L2 (Apply / situational_judgment)

- **EN Stem**: Support analysts need to query customer_profile with national_id and phone masked, whereas Fraud Investigators require cleartext values on the exact same records. Maintaining separate physical copies caused sync drift. Which control solves this cleanly?
- **ID Stem**: Analis dukungan perlu mengkueri customer_profile dengan national_id dan telepon tersamarkan, sedangkan Investigator Fraud memerlukan nilai asli pada rekaman yang sama. Memelihara salinan fisik terpisah memicu selisih sinkronisasi. Kontrol mana yang mengatasinya dengan bersih?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-3 Access Enforcement & AC-6 Least Privilege | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Export daily CSVs for Support with columns deleted manually before emailing them. | **ID:** Ekspor CSV harian untuk Support dengan menghapus kolom secara manual sebelum mengirim email.
  - _Rationale EN_: Manual CSV exports create shadow copies and bypass centralized audit logging.
  - _Rationale ID_: Ekspor CSV manual menciptakan salinan bayangan dan melewati pencatatan audit terpusat.
- [KEY] `opt_1`: **EN:** Enforce role-based dynamic data masking policies on a single governed customer_profile table. | **ID:** Terapkan kebijakan dynamic data masking berbasis peran pada satu tabel customer_profile terkelola.
  - _Rationale EN_: Correct: Dynamic masking transforms PII at query time based on caller role while keeping one authoritative table.
  - _Rationale ID_: Benar: Masking dinamis menyamarkan PII saat kueri sesuai peran pemanggil sambil menjaga satu tabel sumber tunggal.
- [   ] `opt_2`: **EN:** Grant Support analysts full cleartext SELECT rights and ask them not to read national_id. | **ID:** Berikan hak SELECT teks biasa penuh ke analis Support dan minta mereka tidak membaca national_id.
  - _Rationale EN_: Honor-system access violates NIST SP 800-53 AC-3 and AC-6 least privilege controls.
  - _Rationale ID_: Akses berbasis kepercayaan tanpa kontrol teknis melanggar prinsip hak akses minimal AC-3 dan AC-6.
- [   ] `opt_3`: **EN:** Hash national_id destructively in place so Fraud Investigators also lose cleartext access. | **ID:** Hash national_id secara destruktif di tempat sehingga Investigator Fraud ikut kehilangan akses asli.
  - _Rationale EN_: One-way hashing breaks legitimate fraud investigation workflows that require verified IDs.
  - _Rationale ID_: Hashing satu arah memutus alur kerja investigasi fraud yang sah.

- **Explanation (EN)**: Dynamic Data Masking (DDM) enforces NIST SP 800-53 AC-3/AC-6 by returning masked strings (e.g., XXX-XX-1234) to unauthorized roles and cleartext to authorized roles from one single table.
- **Explanation (ID)**: Dynamic Data Masking menegakkan NIST SP 800-53 AC-3/AC-6 dengan mengembalikan nilai tersamarkan bagi peran terbatas tanpa menggandakan tabel fisik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0042 — privacy | L1 (Understand / conceptual)

- **EN Stem**: A healthcare lakehouse stores 50 TB of Parquet data encrypted with envelope encryption, where a KMS Key Encryption Key (KEK) wraps per-dataset Data Encryption Keys (DEKs). Why does rotating the KEK annually satisfy key rotation without rewriting 50 TB?
- **ID Stem**: Lakehouse kesehatan menyimpan 50 TB data Parquet terenkripsi dengan envelope encryption, di mana Key Encryption Key (KEK) KMS membungkus Data Encryption Key (DEK) per dataset. Mengapa rotasi KEK tahunan memenuhi rotasi kunci tanpa menulis ulang 50 TB?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-12 Cryptographic Key Management & SC-28 Protection of Information at Rest | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Envelope encryption stores the plaintext DEK inside public S3 bucket tags for fast access. | **ID:** Envelope encryption menyimpan DEK teks biasa di dalam tag bucket S3 publik untuk akses cepat.
  - _Rationale EN_: DEKs must remain encrypted under the KMS KEK and never be stored in plaintext tags.
  - _Rationale ID_: DEK harus tetap terenkripsi oleh KEK KMS dan tidak boleh disimpan dalam teks biasa.
- [   ] `opt_1`: **EN:** KEK rotation deletes historical KMS versions immediately so old snapshots become unreadable. | **ID:** Rotasi KEK langsung menghapus versi KMS lama sehingga snapshot historis tidak dapat dibaca.
  - _Rationale EN_: Retaining prior KEK versions (or re-wrapping DEKs) preserves decryption of valid historical backups.
  - _Rationale ID_: Menyimpan versi KEK lama atau membungkus ulang DEK menjaga keterbacaan cadangan historis yang sah.
- [KEY] `opt_2`: **EN:** Rotating the KEK re-wraps only the small DEK metadata rather than bulk Parquet payloads. | **ID:** Rotasi KEK hanya membungkus ulang metadata DEK yang kecil alih-alih seluruh payload Parquet.
  - _Rationale EN_: Correct: Re-wrapping small encrypted DEKs takes milliseconds while leaving 50 TB of ciphertext intact.
  - _Rationale ID_: Benar: Membungkus ulang DEK terenkripsi hanya memakan milidetik tanpa menyentuh 50 TB ciphertext.
- [   ] `opt_3`: **EN:** KMS automatically converts encrypted Parquet columns into unencrypted plaintext during rotation. | **ID:** KMS otomatis mengubah kolom Parquet terenkripsi menjadi teks biasa tak terenkripsi saat rotasi.
  - _Rationale EN_: Exposing plaintext during rotation would defeat encryption at rest.
  - _Rationale ID_: Membuka teks biasa saat rotasi justru menggagalkan enkripsi saat diam.

- **Explanation (EN)**: Per NIST SP 800-53 SC-12 and SC-28, envelope encryption separates data encryption (DEK) from key management (KEK), enabling fast KEK rotation without massive storage rewrites.
- **Explanation (ID)**: Berdasarkan NIST SP 800-53 SC-12 dan SC-28, envelope encryption memisahkan enkripsi data (DEK) dan kunci induk (KEK) sehingga rotasi berjalan cepat tanpa menulis ulang 50 TB.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0043 — privacy | L4 (Evaluate / situational_judgment)

- **EN Stem**: A customer invokes their statutory right to erasure. An engineer runs DELETE FROM silver_users WHERE user_id = 9918 in Delta Lake, yet auditors show the user’s PII still exists in yesterday’s time-travel snapshot. Which action completes true erasure?
- **ID Stem**: Seorang pelanggan mengajukan hak penghapusan data. Insinyur menjalankan DELETE FROM silver_users WHERE user_id = 9918 di Delta Lake, namun auditor membuktikan PII pengguna tersebut masih ada di snapshot time-travel kemarin. Tindakan mana yang menuntaskan penghapusan sejati?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: MP-6 Media Sanitization & PII Erasure | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hide the user_id using a SQL VIEW while leaving all historical Parquet files untouched. | **ID:** Sembunyikan user_id memakai SQL VIEW sambil membiarkan seluruh file Parquet historis tetap utuh.
  - _Rationale EN_: A view only masks presentation; the underlying PII remains stored and accessible in object storage.
  - _Rationale ID_: View hanya menyembunyikan tampilan; PII yang mendasari tetap tersimpan di penyimpanan objek.
- [   ] `opt_1`: **EN:** Run DELETE a second time without VACUUM so the transaction log records two tombstones. | **ID:** Jalankan DELETE kedua kalinya tanpa VACUUM agar log transaksi mencatat dua penanda hapus.
  - _Rationale EN_: Running DELETE again does not purge historical Parquet data files from S3.
  - _Rationale ID_: Menjalankan DELETE ulang tidak membersihkan file data Parquet historis dari S3.
- [   ] `opt_2`: **EN:** Disable time travel only for new writes while keeping yesterday’s snapshot indefinitely. | **ID:** Nonaktifkan time travel hanya untuk penulisan baru sambil menyimpan snapshot kemarin selamanya.
  - _Rationale EN_: Retaining yesterday’s snapshot indefinitely leaves the erased user’s PII intact.
  - _Rationale ID_: Menyimpan snapshot kemarin selamanya membiarkan PII pengguna yang dihapus tetap ada.
- [KEY] `opt_3`: **EN:** Rewrite affected Parquet files via DELETE and run VACUUM beyond retention, or crypto-shred. | **ID:** Tulis ulang file Parquet terkait lewat DELETE lalu jalankan VACUUM melampaui retensi, atau crypto-shred.
  - _Rationale EN_: Correct: Rewriting files and expiring old snapshots via VACUUM (or destroying a per-user DEK) removes historical PII.
  - _Rationale ID_: Benar: Menulis ulang file dan menghapus snapshot lama lewat VACUUM (atau menghancurkan DEK per pengguna) menghapus PII historis.

- **Explanation (EN)**: In immutable lakehouses, DELETE creates a new snapshot without erasing old Parquet files. Completing erasure requires file rewrite + VACUUM (or per-subject crypto-shredding) and propagating to downstream marts.
- **Explanation (ID)**: Pada lakehouse imutabel, DELETE membuat snapshot baru tanpa menghapus file Parquet lama; penghapusan tuntas membutuhkan VACUUM atau crypto-shredding.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0044 — privacy | L3 (Analyze / analytical)

- **EN Stem**: A research team removes names and email addresses from a medical claims export before sharing it with an external university, but leaves exact birth_date, 5-digit postal_code, and gender intact. Why does this dataset still fail anonymization standards?
- **ID Stem**: Tim riset menghapus nama dan alamat email dari ekspor klaim medis sebelum membagikannya ke universitas eksternal, tetapi membiarkan birth_date tepat, kode pos 5 digit, dan jenis kelamin tetap utuh. Mengapa dataset ini tetap gagal memenuhi standar anonimisasi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Security — Anonymization & De-Identification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Those quasi-identifiers combine to uniquely re-identify individuals via external linkage attacks. | **ID:** Quasi-identifier tersebut bergabung untuk mengidentifikasi ulang individu lewat serangan penautan eksternal.
  - _Rationale EN_: Correct: Birth date, postal code, and gender form a unique fingerprint when linked to public voter or census registries.
  - _Rationale ID_: Benar: Tanggal lahir, kode pos, dan gender membentuk sidik jari unik saat ditautkan ke data publik.
- [   ] `opt_1`: **EN:** Removing email addresses violates SQL referential integrity and corrupts numeric claim totals. | **ID:** Penghapusan alamat email melanggar integritas referensial SQL dan merusak total nilai klaim numerik.
  - _Rationale EN_: Dropping direct identifiers does not corrupt numeric sums; the privacy flaw is unique quasi-identifiers.
  - _Rationale ID_: Menghapus pengenal langsung tidak merusak penjumlahan numerik; celah privasinya ada pada quasi-identifier.
- [   ] `opt_2`: **EN:** External universities cannot parse 5-digit postal codes unless encrypted with AES-256. | **ID:** Universitas eksternal tidak dapat mengurai kode pos 5 digit kecuali dienkripsi dengan AES-256.
  - _Rationale EN_: The issue is statistical re-identification risk, not file parsing or transport encryption.
  - _Rationale ID_: Masalahnya adalah risiko identifikasi ulang statistik, bukan penguraian file.
- [   ] `opt_3`: **EN:** Replacing names with sequential integers 1..N prevents any linkage attack automatically. | **ID:** Mengganti nama dengan bilangan bulat berurutan 1..N otomatis mencegah serangan penautan apa pun.
  - _Rationale EN_: Pseudonymization with sequential IDs leaves quasi-identifier combinations fully linkable.
  - _Rationale ID_: Pseudonimisasi dengan ID berurutan tetap membiarkan kombinasi quasi-identifier mudah ditautkan.

- **Explanation (EN)**: Quasi-identifiers (exact DOB, full postal code, gender) must be generalized (e.g., 5-year age bands, 3-digit postal prefix) to satisfy k-anonymity thresholds before external release.
- **Explanation (ID)**: Quasi-identifier harus digeneralisasi (misalnya rentang usia 5 tahun, prefiks kode pos) untuk memenuhi ambang k-anonymity sebelum dirilis ke pihak eksternal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0045 — privacy | L2 (Apply / conceptual)

- **EN Stem**: Analytics teams want to join web events and CRM records on phone_number without storing cleartext numbers in Gold tables. Why is plain unsalted SHA-256(phone_number) insecure here, and what should replace it?
- **ID Stem**: Tim analitik ingin menggabungkan event web dan rekaman CRM berdasarkan phone_number tanpa menyimpan nomor asli di tabel Gold. Mengapa SHA-256(phone_number) polos tanpa salt tidak aman di sini, dan apa penggantinya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-13 Cryptographic Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Encode phone numbers in Base64 because Base64 prevents SQL analysts from reading digits. | **ID:** Enkode nomor telepon dalam Base64 karena Base64 mencegah analis SQL membaca digit.
  - _Rationale EN_: Base64 is trivial encoding, not cryptographic protection.
  - _Rationale ID_: Base64 hanyalah pengkodean biasa, bukan perlindungan kriptografis.
- [KEY] `opt_1`: **EN:** Small phone spaces allow brute-force reversal; use KMS-keyed HMAC-SHA256 or vault tokenization. | **ID:** Ruang nomor telepon yang kecil mudah ditebak brute-force; gunakan HMAC-SHA256 berkunci KMS atau tokenisasi.
  - _Rationale EN_: Correct: Keyed HMAC-SHA256 prevents dictionary reversal while remaining deterministic for cross-table joins.
  - _Rationale ID_: Benar: HMAC-SHA256 berkunci mencegah pembalikan kamus sekaligus tetap deterministik untuk join lintas tabel.
- [   ] `opt_2`: **EN:** Replace SHA-256 with MD5 because shorter 128-bit digests are faster to join in Spark. | **ID:** Ganti SHA-256 dengan MD5 karena digest 128-bit yang lebih pendek lebih cepat di-join di Spark.
  - _Rationale EN_: MD5 is cryptographically broken and still completely vulnerable to dictionary reversal.
  - _Rationale ID_: MD5 telah patah secara kriptografis dan tetap rentan terhadap pembalikan kamus.
- [   ] `opt_3`: **EN:** Add a random per-row salt to SHA-256 so every occurrence of the same phone gets a new hash. | **ID:** Tambahkan salt acak per baris pada SHA-256 agar setiap kemunculan nomor sama mendapat hash baru.
  - _Rationale EN_: Random per-row salts destroy determinism and make joining web events to CRM records impossible.
  - _Rationale ID_: Salt acak per baris menghilangkan determinisme dan membuat join lintas tabel tidak mungkin dilakukan.

- **Explanation (EN)**: Because phone numbers have low entropy (~10^9–10^10 possibilities), unsalted SHA-256 can be reversed via a rainbow table in minutes. A secret-keyed HMAC-SHA256 (pepper) or vault token preserves joinability safely.
- **Explanation (ID)**: Karena ruang kemungkinan nomor telepon kecil, SHA-256 tanpa kunci mudah dibalik dengan tabel pelangi; HMAC-SHA256 berkunci rahasia menjaga keamanan sekaligus kemampuan join.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0046 — privacy | L1 (Understand / conceptual)

- **EN Stem**: During a security review, compliance asks which analyst queried unmasked VIP salary records over the past 90 days, but the warehouse only retains aggregate query counts. Which audit logging design satisfies NIST SP 800-53?
- **ID Stem**: Dalam tinjauan keamanan, tim kepatuhan menanyakan analis mana yang mengkueri data gaji VIP tanpa masking selama 90 hari terakhir, namun gudang data hanya menyimpan hitungan kueri agregat. Desain log audit mana yang memenuhi NIST SP 800-53?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AU-2 Event Logging & AU-9 Protection of Audit Information | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Log only failed login attempts because successful SELECT queries are authorized by definition. | **ID:** Catat hanya percobaan login yang gagal karena kueri SELECT yang berhasil sudah sah secara definisi.
  - _Rationale EN_: Insider misuse and over-privileged credential abuse occur via successful SELECT queries.
  - _Rationale ID_: Penyalahgunaan akses internal terjadi melalui kueri SELECT yang berhasil.
- [   ] `opt_1`: **EN:** Print SQL statements to ephemeral container stdout that rotates every two hours. | **ID:** Cetak pernyataan SQL ke stdout kontainer efemeral yang berotasi setiap dua jam.
  - _Rationale EN_: Ephemeral 2-hour logs cannot support 90-day forensic investigations.
  - _Rationale ID_: Log efemeral 2 jam tidak dapat mendukung investigasi forensik 90 hari.
- [KEY] `opt_2`: **EN:** Stream user, timestamp, table, and query metadata to an append-only WORM audit bucket. | **ID:** Alirkan metadata pengguna, stempel waktu, tabel, dan kueri ke bucket audit WORM append-only.
  - _Rationale EN_: Correct: Tamper-evident WORM logs preserve who accessed sensitive records and when, preventing DBA log erasure.
  - _Rationale ID_: Benar: Log WORM tahan ubah mencatat siapa mengakses data sensitif dan kapan, mencegah penghapusan jejak.
- [   ] `opt_3`: **EN:** Store query audit logs inside the same warehouse schema where DBAs hold DELETE rights. | **ID:** Simpan log audit kueri di skema gudang data yang sama tempat DBA memiliki hak DELETE.
  - _Rationale EN_: Allowing privileged DBAs to delete their own audit trails violates NIST AU-9.
  - _Rationale ID_: Mengizinkan DBA menghapus jejak auditnya sendiri melanggar kontrol NIST AU-9.

- **Explanation (EN)**: NIST SP 800-53 AU-2 (Event Logging) and AU-9 (Protection of Audit Information) require capturing identity-linked access events to sensitive data in an isolated, tamper-resistant store.
- **Explanation (ID)**: NIST SP 800-53 AU-2 dan AU-9 mewajibkan pencatatan akses berbasis identitas ke data sensitif dalam penyimpanan terisolasi yang tahan manipulasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0047 — privacy | L2 (Apply / situational_judgment)

- **EN Stem**: A multinational bank plans to replicate raw customer KYC tables from Jakarta and Frankfurt into a central US-East lakehouse for global BI. Which architecture respects strict data residency mandates while still enabling global executive KPIs?
- **ID Stem**: Bank multinasional berencana mereplikasi tabel KYC pelanggan mentah dari Jakarta dan Frankfurt ke lakehouse pusat US-East untuk BI global. Arsitektur mana yang mematuhi mandat residensi data ketat sekaligus tetap mendukung KPI eksekutif global?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Security — Regulatory Compliance & Data Residency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replicate raw KYC tables to US-East and apply a SQL VIEW hiding passport numbers. | **ID:** Replikasikan tabel KYC mentah ke US-East dan terapkan SQL VIEW yang menyembunyikan nomor paspor.
  - _Rationale EN_: Storing raw PII in US-East already violates residency boundaries regardless of view masking.
  - _Rationale ID_: Menyimpan PII mentah di US-East sudah melanggar batas residensi terlepas dari masking view.
- [   ] `opt_1`: **EN:** Compress raw PII files with Gzip before transferring them cross-border to US-East. | **ID:** Kompres file PII mentah dengan Gzip sebelum mentransfernya lintas batas ke US-East.
  - _Rationale EN_: Compression does not change data classification or legal residency location.
  - _Rationale ID_: Kompresi tidak mengubah klasifikasi data pribadi maupun lokasi residensi hukum.
- [   ] `opt_2`: **EN:** Disable cross-border KPI reporting altogether so global executives receive no regional totals. | **ID:** Hentikan pelaporan KPI lintas batas sepenuhnya agar eksekutif global tidak menerima total regional.
  - _Rationale EN_: Blocking non-personal aggregates is unnecessary when in-region aggregation satisfies both needs.
  - _Rationale ID_: Memblokir agregat non-pribadi tidak diperlukan bila agregasi di wilayah asal sudah memenuhi kebutuhan.
- [KEY] `opt_3`: **EN:** Keep raw PII in-region and replicate only anonymized or aggregated Gold KPIs centrally. | **ID:** Simpan PII mentah di dalam wilayah masing-masing dan replikasikan hanya KPI Gold anonim atau teragregasi.
  - _Rationale EN_: Correct: Regional processing keeps regulated PII within jurisdiction boundaries while sharing non-personal metrics.
  - _Rationale ID_: Benar: Pemrosesan regional menjaga PII dalam batas yurisdiksi sembari membagikan metrik non-pribadi secara terpusat.

- **Explanation (EN)**: Federated regional lakehouses process sensitive PII locally within compliant jurisdictions and export only privacy-safe, aggregated Gold metrics to global reporting hubs.
- **Explanation (ID)**: Lakehouse regional terfederasi memproses PII sensitif secara lokal di dalam yurisdiksi yang patuh dan hanya mengekspor metrik Gold teragregasi ke pusat pelaporan global.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0048 — privacy | L2 (Apply / situational_judgment)

- **EN Stem**: Backend engineers routinely restore nightly production database dumps into shared dev and QA clusters to reproduce bugs, exposing 4M real customer records to broad developer access. Which engineering practice eliminates this exposure?
- **ID Stem**: Insinyur backend rutin memulihkan dump basis data produksi malam hari ke klaster dev dan QA bersama untuk mereproduksi bug, memaparkan 4 juta rekaman pelanggan asli ke akses luas pengembang. Praktik rekayasa mana yang menghilangkan paparan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: PM-25 Minimization of PII Used in Testing, Training, and Research | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Generate schema-faithful synthetic or scrubbed datasets in CI before populating dev/QA. | **ID:** Hasilkan dataset sintetis atau tersamarkan yang setia skema di CI sebelum mengisi dev/QA.
  - _Rationale EN_: Correct: Synthetic or scrubbed subsets preserve referential integrity and distributions without exposing real customer PII.
  - _Rationale ID_: Benar: Subset sintetis atau tersamarkan menjaga integritas referensial dan distribusi tanpa memaparkan PII asli.
- [   ] `opt_1`: **EN:** Keep restoring production dumps into dev and ask engineers to delete them after testing. | **ID:** Tetap pulihkan dump produksi ke dev dan minta insinyur menghapusnya setelah pengujian selesai.
  - _Rationale EN_: Manual post-test deletion leaves real PII exposed on shared dev clusters every day.
  - _Rationale ID_: Penghapusan manual pasca-uji membiarkan PII asli terpapar di klaster dev bersama setiap hari.
- [   ] `opt_2`: **EN:** Encrypt the production dump only during network transfer while storing cleartext in dev. | **ID:** Enkripsi dump produksi hanya saat transfer jaringan sambil menyimpan teks biasa di dev.
  - _Rationale EN_: Cleartext PII at rest in dev still violates least-privilege and non-prod isolation.
  - _Rationale ID_: PII teks biasa saat diam di dev tetap melanggar hak akses minimal dan isolasi non-produksi.
- [   ] `opt_3`: **EN:** Drop all foreign keys in QA so engineers test against empty tables with zero rows. | **ID:** Hapus semua foreign key di QA agar insinyur menguji pada tabel kosong tanpa baris data.
  - _Rationale EN_: Empty tables fail to reproduce volume-dependent bugs or join logic.
  - _Rationale ID_: Tabel kosong gagal mereproduksi bug terkait volume data maupun logika join.

- **Explanation (EN)**: NIST SP 800-53 SA-11 and DAMA-DMBOK2 forbid live PII in unhardened non-production environments, recommending synthetic data generation or automated pre-restore scrubbing.
- **Explanation (ID)**: NIST SP 800-53 dan DAMA-DMBOK2 melarang PII produksi di lingkungan non-produksi serta merekomendasikan data sintetis atau penyamaran otomatis sebelum pemulihan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0049 — privacy | L2 (Apply / conceptual)

- **EN Stem**: A B2B SaaS analytics warehouse serves 400 enterprise tenants from shared PostgreSQL tables. Currently, tenant isolation depends solely on application code appending WHERE tenant_id = ?. How can defense-in-depth prevent cross-tenant leaks if a microservice omits that filter?
- **ID Stem**: Gudang analitik SaaS B2B melayani 400 penyewa korporat dari tabel PostgreSQL bersama. Saat ini, isolasi penyewa hanya bergantung pada kode aplikasi yang menambahkan WHERE tenant_id = ?. Bagaimana pertahanan berlapis mencegah kebocoran lintas penyewa jika layanan mikro lupa filter tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Row Security Policies (CREATE POLICY) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rely on UI dropdown filters in the frontend dashboard to hide other tenants’ rows. | **ID:** Andalkan filter dropdown UI di dasbor frontend untuk menyembunyikan baris penyewa lain.
  - _Rationale EN_: Frontend filtering can be bypassed trivially via API calls and offers zero database protection.
  - _Rationale ID_: Filter frontend mudah dilewati lewat panggilan API dan tidak memberi perlindungan basis data.
- [KEY] `opt_1`: **EN:** Enable PostgreSQL Row-Level Security (RLS) policies bound to session tenant context. | **ID:** Aktifkan kebijakan Row-Level Security (RLS) PostgreSQL yang terikat ke konteks penyewa sesi.
  - _Rationale EN_: Correct: RLS enforces tenant_id predicates inside the database engine on every query automatically.
  - _Rationale ID_: Benar: RLS menegakkan predikat tenant_id di dalam mesin basis data pada setiap kueri secara otomatis.
- [   ] `opt_2`: **EN:** Add a B-tree index on tenant_id so queries execute faster without changing permissions. | **ID:** Tambahkan indeks B-tree pada tenant_id agar kueri berjalan lebih cepat tanpa mengubah izin.
  - _Rationale EN_: Indexes improve speed, not access isolation when a WHERE clause is omitted.
  - _Rationale ID_: Indeks mempercepat kueri, bukan mengisolasi akses saat klausa WHERE terlewat.
- [   ] `opt_3`: **EN:** Grant the application role BYPASSRLS so connection pooling avoids session variable overhead. | **ID:** Berikan hak BYPASSRLS ke peran aplikasi agar connection pooling terhindar dari overhead variabel sesi.
  - _Rationale EN_: BYPASSRLS completely disables RLS protection for that role.
  - _Rationale ID_: BYPASSRLS menonaktifkan perlindungan RLS sepenuhnya untuk peran tersebut.

- **Explanation (EN)**: PostgreSQL Row-Level Security (CREATE POLICY ... USING (tenant_id = current_setting('app.tenant_id'))) guarantees tenant isolation at the storage/planner layer even if application SQL omits a filter.
- **Explanation (ID)**: Row-Level Security PostgreSQL menjamin isolasi penyewa di lapisan mesin basis data meski kode aplikasi keliru melewatkan filter.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DATA-ENG-0050 — privacy | L1 (Understand / conceptual)

- **EN Stem**: An API gateway forwards raw payment webhook JSON—including temporary session tokens and card CVV fields—directly into a Bronze S3 bucket. Which Privacy-by-Design principle requires stripping those fields before Bronze persistence?
- **ID Stem**: Sebuah API gateway meneruskan JSON webhook pembayaran mentah—termasuk token sesi sementara dan kolom CVV kartu—langsung ke bucket S3 Bronze. Prinsip Privacy-by-Design mana yang mewajibkan penghapusan kolom tersebut sebelum penyimpanan Bronze?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SI-12 Information Management and Retention & Data Minimization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Immutable Bronze retention, requiring CVVs to remain archived for seven years. | **ID:** Retensi Bronze imutabel, yang mewajibkan CVV tetap diarsipkan selama tujuh tahun.
  - _Rationale EN_: Retaining CVVs post-authorization is strictly prohibited under payment security standards.
  - _Rationale ID_: Menyimpan CVV pasca-otorisasi dilarang keras oleh standar keamanan pembayaran.
- [   ] `opt_1`: **EN:** Compression maximization, because dropping CVV fields shrinks Parquet file size by 50%. | **ID:** Maksimalisasi kompresi, karena menghapus kolom CVV menyusutkan ukuran file Parquet hingga 50%.
  - _Rationale EN_: The primary driver is security/privacy minimization, not storage compression.
  - _Rationale ID_: Pendorong utamanya adalah minimasi privasi dan keamanan, bukan kompresi penyimpanan.
- [KEY] `opt_2`: **EN:** Data minimization, removing prohibited or unneeded sensitive attributes prior to storage. | **ID:** Minimasi data, menghapus atribut sensitif terlarang atau tak diperlukan sebelum penyimpanan.
  - _Rationale EN_: Correct: Storing CVV or bearer tokens in a data lake violates PCI-DSS and NIST data minimization.
  - _Rationale ID_: Benar: Menyimpan CVV atau token di data lake melanggar PCI-DSS serta prinsip minimasi data NIST.
- [   ] `opt_3`: **EN:** Schema-on-read flexibility, landing every secret field so analysts can inspect tokens later. | **ID:** Fleksibilitas schema-on-read, mendaratkan seluruh kolom rahasia agar analis dapat memeriksanya nanti.
  - _Rationale EN_: Analysts have no legitimate need for CVVs or session tokens, which create severe breach liability.
  - _Rationale ID_: Analis tidak memerlukan CVV atau token sesi yang justru menciptakan risiko kebocoran berat.

- **Explanation (EN)**: NIST SP 800-53 PM-25 and Privacy-by-Design require stripping prohibited or unnecessary secrets (CVVs, session tokens) at the ingestion boundary rather than persisting them in Bronze.
- **Explanation (ID)**: NIST SP 800-53 dan Privacy-by-Design mewajibkan penghapusan rahasia terlarang atau tidak perlu di gerbang ingesti sebelum mendarat di Bronze.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

