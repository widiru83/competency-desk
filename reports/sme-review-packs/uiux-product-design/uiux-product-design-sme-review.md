# SME Offline Review Sheet — UIUX-PRODUCT-DESIGN (v1.2.0)

- **Generated**: `2026-12-24T06:16:57.061Z`
- **Package Version**: `v1.2.0`
- **Package SHA-256**: `fa0c15ea17981c983591b07cfd15ddb95191cadd11e271e90379aded7df83f46`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## UIUX-PRODUCT-DESIGN-0001 — ux_research_ia | L2 (Apply / situational_judgment)

- **EN Stem**: Inventory clerks at a Bandung cold-storage depot rate their handheld scanner app 4.4 out of 5 on quarterly surveys, yet mis-pick rates remain at 14%. Which research method best uncovers the hidden workflow friction?
- **ID Stem**: Petugas gudang dingin di Bandung memberi nilai 4,4 dari 5 pada survei kuartalan aplikasi pemindai genggam, namun tingkat salah ambil barang tetap 14%. Metode riset mana yang paling tepat mengungkap hambatan alur kerja tersembunyi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: User-Centered Design — Field Observation & Context of Use | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Shadow clerks on the depot floor via contextual inquiry and probe workflow pauses live. | **ID:** Amati petugas langsung di gudang melalui contextual inquiry dan tanyakan hambatan saat terjadi.
  - _Rationale EN_: Correct: Contextual inquiry blends live observation in the natural environment with real-time probing to reveal tacit workarounds and physical constraints.
  - _Rationale ID_: Benar: Contextual inquiry memadukan observasi langsung di lingkungan kerja nyata dengan pertanyaan kontekstual untuk menangkap siasat tersembunyi.
- [   ] `opt_1`: **EN:** Launch a longer Likert survey asking clerks to rank favorite app screens. | **ID:** Sebarkan survei Likert lebih panjang agar petugas mengurutkan layar favorit.
  - _Rationale EN_: Surveys capture self-reported attitudes after the fact and miss subconscious habits, glove constraints, or lighting glare.
  - _Rationale ID_: Survei hanya merekam persepsi retrospektif dan melewatkan kebiasaan bawah sadar, kendala sarung tangan, atau silau layar.
- [   ] `opt_2`: **EN:** Run an unmoderated prototype test in a quiet usability lab with college student participants. | **ID:** Menjalankan uji prototipe tanpa moderator di laboratorium tenang bersama partisipan mahasiswa.
  - _Rationale EN_: Lab testing with non-representative students strips away cold-storage noise, time pressure, and physical scanning ergonomics.
  - _Rationale ID_: Uji lab dengan mahasiswa menghilangkan kebisingan gudang, tekanan waktu, dan ergonomi pemindaian fisik.
- [   ] `opt_3`: **EN:** Review crash logs in isolation without observing how clerks recover from barcode misreads. | **ID:** Memeriksa log crash secara terpisah tanpa mengamati cara petugas mengatasi kesalahan baca kode batang.
  - _Rationale EN_: Telemetry shows system crashes, not behavioral workarounds such as writing bin codes on cardboard.
  - _Rationale ID_: Log hanya mencatat kegagalan sistem, bukan perilaku siasat manusia saat pemindai gagal membaca label.

- **Explanation (EN)**: Contextual inquiry pairs field observation with targeted questions in the user’s actual workspace, exposing environmental pressures (thick gloves, dim lighting, noisy pallets) that users normalize and forget to mention in surveys.
- **Explanation (ID)**: Contextual inquiry menggabungkan observasi lapangan dan tanya-jawab langsung di ruang kerja pengguna, sehingga tekanan lingkungan yang dianggap lumrah dan luput dari survei dapat teridentifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0002 — ux_research_ia | L1 (Understand / conceptual)

- **EN Stem**: A telemedicine startup wants to enter chronic-care management for elderly patients but has no validated feature scope yet. Why should the UX researcher run generative interviews before evaluative usability testing?
- **ID Stem**: Sebuah startup telemedis ingin masuk ke layanan manajemen penyakit kronis bagi lansia namun belum memiliki cakupan fitur tervalidasi. Mengapa peneliti UX harus melakukan wawancara generatif sebelum uji kegunaan evaluatif?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Discovery Research — Understanding Diverse User Needs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Generative interviews yield statistically significant conversion rates for launch sign-off. | **ID:** Wawancara generatif menghasilkan tingkat konversi signifikan secara statistik untuk persetujuan rilis.
  - _Rationale EN_: Qualitative interviews explore depth and motivation rather than producing statistical conversion benchmarks.
  - _Rationale ID_: Wawancara kualitatif menggali kedalaman motivasi, bukan menghasilkan angka konversi statistik.
- [   ] `opt_1`: **EN:** Evaluative usability testing cannot be conducted with older adults who use mobile phones. | **ID:** Uji kegunaan evaluatif tidak dapat dijalankan bersama pengguna lanjut usia yang memakai ponsel.
  - _Rationale EN_: Older adults routinely participate in usability testing; the sequencing issue is premature solution validation.
  - _Rationale ID_: Pengguna lansia dapat mengikuti uji kegunaan; masalah utamanya adalah validasi solusi yang terlalu dini.
- [   ] `opt_2`: **EN:** Generative interviews replace the need for information architecture or accessibility reviews later. | **ID:** Wawancara generatif menggantikan kebutuhan peninjauan arsitektur informasi maupun aksesibilitas di tahap lanjut.
  - _Rationale EN_: Early discovery informs IA and accessibility requirements but never replaces structural or WCAG evaluation.
  - _Rationale ID_: Temuan awal memperkaya arsitektur informasi, namun tidak pernah menggantikan evaluasi struktur atau WCAG.
- [KEY] `opt_3`: **EN:** Generative interviews map care routines and unmet needs before committing to any UI concept. | **ID:** Wawancara generatif memetakan rutinitas perawatan serta kebutuhan sebelum memilih konsep UI.
  - _Rationale EN_: Correct: Generative research defines the right problem space and mental models prior to testing interface execution.
  - _Rationale ID_: Benar: Riset generatif memetakan ruang masalah dan model mental yang tepat sebelum menguji eksekusi antarmuka.

- **Explanation (EN)**: Generative interviews answer "what problem matters and how do people currently cope?", preventing teams from polishing the usability of a product nobody needs.
- **Explanation (ID)**: Wawancara generatif menjawab "masalah apa yang penting dan bagaimana pengguna mengatasinya saat ini?", mencegah tim memoles kegunaan produk yang tidak relevan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0003 — ux_research_ia | L3 (Analyze / situational_judgment)

- **EN Stem**: Three enterprise HR managers ask a payroll SaaS team to add an "Export 18 raw columns to CSV" button on the attendance screen. Using Jobs-to-be-Done (JTBD) interviewing, what should the researcher investigate next?
- **ID Stem**: Tiga manajer SDM perusahaan meminta tim SaaS penggajian menambahkan tombol "Ekspor 18 kolom mentah ke CSV" di layar absensi. Dengan pendekatan wawancara Jobs-to-be-Done (JTBD), apa yang perlu digali peneliti selanjutnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Task & Goal Analysis — Aligning Workflows to User Outcomes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Conduct a first-click test on the navigation bar to see if managers spot Reports. | **ID:** Jalankan uji klik pertama di bilah navigasi untuk melihat menu Laporan.
  - _Rationale EN_: First-click testing checks findability of existing UI, whereas the real gap is understanding the downstream reconciliation job.
  - _Rationale ID_: Uji klik pertama memeriksa keterlihatan menu, bukan memahami pekerjaan rekonsiliasi di hilir proses.
- [   ] `opt_1`: **EN:** Send a Net Promoter Score prompt immediately after managers download their monthly PDF payslips. | **ID:** Mengirim survei Net Promoter Score tepat setelah manajer mengunduh slip gaji PDF bulanan.
  - _Rationale EN_: NPS gives an attitudinal score without explaining the functional struggle behind manual CSV transformations.
  - _Rationale ID_: NPS hanya memberi skor sikap tanpa menjelaskan hambatan fungsional di balik pengolahan CSV manual.
- [KEY] `opt_2`: **EN:** Trace the manual spreadsheet reconciliation performed after export and its bank cutoff trigger. | **ID:** Telusuri rekonsiliasi manual setelah ekspor serta pemicu tenggat pengiriman bank.
  - _Rationale EN_: Correct: JTBD focuses on the struggle, surrounding workflow, and desired progress rather than taking UI feature requests literally.
  - _Rationale ID_: Benar: JTBD menelusuri hambatan alur kerja, konteks waktu, dan kemajuan yang ingin dicapai, bukan sekadar menuruti bentuk tombol.
- [   ] `opt_3`: **EN:** Ask the three managers to vote on column ordering and deliver the CSV button in the next sprint. | **ID:** Meminta ketiga manajer memilih urutan kolom lalu langsung merilis tombol CSV pada sprint berikutnya.
  - _Rationale EN_: Building the literal request skips understanding why users leave the product to finish work in spreadsheets.
  - _Rationale ID_: Langsung membuat tombol CSV melewatkan alasan mengapa pengguna harus keluar dari aplikasi ke lembar kerja.

- **Explanation (EN)**: In JTBD, a feature request is a symptom of a workaround. Discovering that managers manually flag overtime exceptions before bank cutoff lets the product solve the core reconciliation job directly.
- **Explanation (ID)**: Dalam kerangka JTBD, permintaan fitur sering kali merupakan gejala siasat kerja. Mengetahui bahwa manajer memeriksa pengecualian lembur sebelum tenggat bank memungkinkan tim menyelesaikan inti pekerjaannya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0004 — ux_research_ia | L2 (Apply / analytical)

- **EN Stem**: A city government merges four separate citizen service portals (Permits, Taxes, Health Clinics, Transit) into one website and needs to discover how residents naturally group 45 services from scratch. Which card sorting format fits best?
- **ID Stem**: Pemerintah kota menggabungkan empat portal layanan warga (Perizinan, Pajak, Puskesmas, Transportasi) menjadi satu situs dan ingin mengetahui cara warga mengelompokkan 45 layanan dari nol. Format card sorting mana yang paling sesuai?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Information Architecture — Structuring & Labeling Content | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run five-second testing on the municipal crest and hero slogan. | **ID:** Jalankan uji lima detik pada lambang kota dan slogan utama.
  - _Rationale EN_: Five-second tests measure immediate visual impression, not conceptual taxonomy across 45 services.
  - _Rationale ID_: Uji lima detik mengukur kesan visual awal, bukan struktur taksonomi dari 45 layanan.
- [KEY] `opt_1`: **EN:** Open card sorting, letting residents group the 45 services and author category names. | **ID:** Open card sorting agar warga mengelompokkan 45 layanan serta menamai kategorinya sendiri.
  - _Rationale EN_: Correct: Open card sorting elicits user-generated mental models and plain-language labels before top-level categories are fixed.
  - _Rationale ID_: Benar: Open card sorting memunculkan model mental dan istilah alami warga sebelum kategori utama ditetapkan.
- [   ] `opt_2`: **EN:** Closed card sorting, forcing residents to place all 45 services inside the four legacy agency names. | **ID:** Closed card sorting, yang memaksa warga memasukkan 45 layanan ke empat nama dinas lama.
  - _Rationale EN_: Pre-locking internal agency names perpetuates organizational silos rather than discovering resident-centered groupings.
  - _Rationale ID_: Mengunci nama dinas lama mempertahankan sekat birokrasi dan gagal mengungkap pengelompokan alami warga.
- [   ] `opt_3`: **EN:** Tree testing, asking residents to locate services inside an unbuilt homepage wireframe mockup. | **ID:** Tree testing, dengan meminta warga mencari layanan di dalam maket wireframe beranda.
  - _Rationale EN_: Tree testing evaluates an already-drafted hierarchy and uses text trees rather than visual wireframes.
  - _Rationale ID_: Tree testing menguji hierarki yang sudah dirancang dalam bentuk pohon teks, bukan menggali kategori baru dari nol.

- **Explanation (EN)**: Open card sorting is ideal when creating or overhauling a taxonomy because participants reveal both how items cluster together and the everyday terms they expect as headings.
- **Explanation (ID)**: Open card sorting tepat digunakan saat merancang atau merombak taksonomi karena partisipan menunjukkan pola pengelompokan sekaligus kosakata sehari-hari yang mereka harapkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0005 — ux_research_ia | L3 (Analyze / situational_judgment)

- **EN Stem**: Analytics show 62% of banking customers fail to locate "Auto-Debit Cancellation" in the mobile app. Designers suspect visual clutter, while the IA lead suspects misleading category labels. Which test isolates hierarchy and labeling from visual styling?
- **ID Stem**: Analitik menunjukkan 62% nasabah gagal menemukan "Pembatalan Autodebit" di aplikasi seluler. Desainer menduga tata letak visual terlalu ramai, sedangkan pemimpin IA mencurigai label kategori yang menyesatkan. Uji mana yang mengisolasi hierarki dan label dari tampilan visual?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Navigation & Findability — Evaluating Hierarchy Independently | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Tree testing on a plain clickable text hierarchy stripped of icons or page layout. | **ID:** Tree testing memakai pohon teks polos yang bisa diklik tanpa ikon atau tata letak.
  - _Rationale EN_: Correct: Stripping visual cues measures pure findability, directness, and first-click backtracking across menu labels.
  - _Rationale ID_: Benar: Menghilangkan elemen visual menguji keterbukaan struktur, kelurusan jalur, dan ketepatan label menu secara murni.
- [   ] `opt_1`: **EN:** A/B testing two shades of primary blue on the bottom navigation bar in production. | **ID:** Uji A/B dua variasi warna biru utama pada bilah navigasi bawah di lingkungan produksi.
  - _Rationale EN_: Color swaps alter visual prominence without diagnosing whether the underlying parent category makes sense.
  - _Rationale ID_: Perubahan warna hanya menguji kontras visual tanpa membuktikan apakah kategori induknya logis.
- [   ] `opt_2`: **EN:** Open card sorting with ten internal product managers who already built the current menu. | **ID:** Open card sorting bersama sepuluh manajer produk internal yang merancang menu saat ini.
  - _Rationale EN_: Internal staff suffer from organizational bias and open sorting does not measure path success in a proposed tree.
  - _Rationale ID_: Karyawan internal membawa bias organisasi dan open sorting tidak mengukur keberhasilan jalur di pohon menu.
- [   ] `opt_3`: **EN:** Preference polling asking users whether they like hamburger drawers or bottom tabs better. | **ID:** Jajak pendapat preferensi apakah pengguna lebih menyukai menu hamburger atau tab bawah.
  - _Rationale EN_: Container preference does not test whether "Auto-Debit Cancellation" belongs under Cards, Transfers, or Settings.
  - _Rationale ID_: Preferensi wadah navigasi tidak menguji apakah pembatalan autodebit tepat diletakkan di Kartu, Transfer, atau Pengaturan.

- **Explanation (EN)**: Tree testing acts as a "reverse card sort" on a stripped-down text tree, revealing exact branching points where users hesitate or backtrack before any UI polish is invested.
- **Explanation (ID)**: Tree testing bekerja sebagai uji struktur teks tanpa elemen visual, sehingga titik cabang tempat pengguna ragu atau mundur dapat terdeteksi sebelum pengerjaan UI.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0006 — ux_research_ia | L2 (Apply / conceptual)

- **EN Stem**: An industrial safety supplier lists 12,000 items that engineers search by chemical resistance, EN/ANSI certification, size, or price band in varying order. Why does faceted navigation outperform a strict single-path tree hierarchy here?
- **ID Stem**: Pemasok peralatan keselamatan industri menjual 12.000 produk yang dicari insinyur berdasarkan ketahanan kimia, sertifikasi EN/ANSI, ukuran, atau rentang harga dalam urutan berbeda-beda. Mengapa navigasi berfaset lebih unggul dibanding hierarki pohon jalur tunggal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Navigation Patterns — Multiple Ways & Structured Filtering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Faceted navigation eliminates the need for descriptive product titles or keyboard focus management. | **ID:** Navigasi berfaset menghilangkan kebutuhan judul produk yang deskriptif maupun pengelolaan fokus papan ketik.
  - _Rationale EN_: Clear titles and accessible filter controls remain mandatory under faceted interfaces.
  - _Rationale ID_: Judul yang jelas dan kontrol filter yang aksesibel tetap wajib pada antarmuka berfaset.
- [   ] `opt_1`: **EN:** Strict single-path trees are prohibited on responsive mobile breakpoints under WCAG 2.2. | **ID:** Hierarki pohon jalur tunggal dilarang pada breakpoint seluler responsif menurut WCAG 2.2.
  - _Rationale EN_: WCAG 2.2 sets no ban on hierarchical navigation; it focuses on perceivable, operable, and consistent navigation.
  - _Rationale ID_: WCAG 2.2 tidak melarang navigasi hierarkis, melainkan menuntut konsistensi dan keteroperasian.
- [   ] `opt_2`: **EN:** Faceted navigation hides zero-result combinations so users never see filter counts. | **ID:** Navigasi berfaset menyembunyikan kombinasi tanpa hasil agar pengguna tidak pernah melihat jumlah item filter.
  - _Rationale EN_: Well-designed faceted systems surface item counts and disable zero-result options cleanly rather than hiding logic.
  - _Rationale ID_: Sistem faset yang baik justru menampilkan jumlah item agar pengguna terhindar dari jalan buntu.
- [KEY] `opt_3`: **EN:** Faceted navigation combines independent filters in any order without one rigid hierarchy. | **ID:** Navigasi berfaset memadukan filter independen dalam urutan bebas tanpa satu jalur kaku.
  - _Rationale EN_: Correct: Orthogonal facets match diverse mental entry points across multi-attribute catalogs.
  - _Rationale ID_: Benar: Faset ortogonal mengakomodasi beragam titik masuk mental pengguna pada katalog multi-atribut.

- **Explanation (EN)**: When users approach a catalog via different primary attributes (brand first vs compliance standard first), faceted classification prevents dead ends and avoids duplicating products across mutually exclusive folders.
- **Explanation (ID)**: Saat pengguna memulai pencarian dari atribut berbeda (merek dulu atau standar sertifikasi dulu), klasifikasi berfaset mencegah jalan buntu dan duplikasi produk di banyak folder.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0007 — ux_research_ia | L4 (Evaluate / short_case)

- **EN Stem**: An auto-insurance app redesigns its frontstage claim screen to say "Submitted in 60 seconds!" with a celebratory confetti modal, yet support calls spike because payouts stall for six days in manual adjuster queues. Which artifact best exposes the root break between UI promise and operational reality?
- **ID Stem**: Aplikasi asuransi kendaraan merancang ulang layar klaim dengan pesan "Terkirim dalam 60 detik!" dan animasi konfeti, namun panggilan keluhan melonjak karena pencairan dana tertahan enam hari di antrean verifikator manual. Artefak mana yang paling tepat mengungkap putusnya hubungan antara janji UI dan realitas operasional?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Service Alignment — Honest Status Feedback & Cross-Channel Clarity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Audit button padding and border radius across the claim flow. | **ID:** Audit padding tombol dan radius sudut di seluruh alur klaim.
  - _Rationale EN_: Component consistency is valuable for UI polish, not for diagnosing cross-functional service latency.
  - _Rationale ID_: Konsistensi komponen menyasar kerapian UI, bukan mendiagnosis keterlambatan layanan lintas tim.
- [   ] `opt_1`: **EN:** A closed card sort of the footer legal links to reduce policy document bounce rate. | **ID:** Closed card sort pada tautan hukum di footer untuk menurunkan rasio pantulan dokumen polis.
  - _Rationale EN_: Footer taxonomy does not address claim status transparency or adjuster handoffs.
  - _Rationale ID_: Taksonomi footer tidak berkaitan dengan transparansi status klaim atau proses verifikator.
- [KEY] `opt_2`: **EN:** A service blueprint mapping frontstage screens against backstage adjuster queues. | **ID:** Service blueprint yang memetakan layar frontstage terhadap antrean verifikator backstage.
  - _Rationale EN_: Correct: Service blueprints reveal where backstage SLAs and manual handoffs contradict frontstage messaging.
  - _Rationale ID_: Benar: Service blueprint memperlihatkan titik tempat SLA backstage dan alih tugas manual bertabrakan dengan pesan frontstage.
- [   ] `opt_3`: **EN:** A moodboard comparing trust-inspiring green color palettes for the celebratory confirmation screen. | **ID:** Moodboard yang membandingkan palet warna hijau penumbuh kepercayaan untuk layar konfirmasi.
  - _Rationale EN_: Color palettes cannot resolve a six-day operational expectation gap caused by manual queues.
  - _Rationale ID_: Palet warna tidak mengatasi kesenjangan ekspektasi enam hari akibat antrean verifikasi manual.

- **Explanation (EN)**: Unlike a customer journey map alone, a service blueprint connects what the user sees above the line of visibility to backstage workflows and core systems below it, guiding honest status communication.
- **Explanation (ID)**: Berbeda dari peta perjalanan pelanggan semata, service blueprint menautkan pengalaman di atas garis visibilitas dengan proses backstage dan sistem inti agar komunikasi status tetap jujur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0008 — ux_research_ia | L4 (Evaluate / situational_judgment)

- **EN Stem**: Facing a tight launch deadline for an SME bookkeeping app, a product lead suggests running usability sessions with five coworkers from the company’s own accounting department instead of external shop owners. Why should the UX lead push back?
- **ID Stem**: Menghadapi tenggat rilis yang ketat untuk aplikasi pembukuan UMKM, seorang manajer produk mengusulkan uji kegunaan bersama lima rekan dari departemen akuntansi internal alih-alih pemilik toko eksternal. Mengapa pimpinan UX perlu menolak usulan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Participant Recruiting — Representative User Sampling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Coworkers produce artificially low SUS scores due to departmental rivalry. | **ID:** Rekan kerja memberi skor SUS rendah secara buatan karena persaingan divisi.
  - _Rationale EN_: Internal participants typically over-perform and exhibit courtesy bias rather than artificially failing tasks.
  - _Rationale ID_: Partisipan internal justru cenderung berhasil lebih mudah dan memberi penilaian terlalu lunak.
- [KEY] `opt_1`: **EN:** Internal staff know product jargon already, hiding onboarding and labeling confusion. | **ID:** Staf internal sudah hafal istilah produk sehingga kebingungan pengguna baru tertutup.
  - _Rationale EN_: Correct: Domain insiders fail to represent real SME users’ mental models, terminology, and distraction constraints.
  - _Rationale ID_: Benar: Karyawan internal tidak mewakili model mental, kosakata, maupun hambatan nyata pemilik usaha kecil.
- [   ] `opt_2`: **EN:** Internal staff are legally barred from participating in any unmoderated usability benchmark. | **ID:** Staf internal dilarang secara hukum untuk berpartisipasi dalam tolok ukur kegunaan tanpa moderator.
  - _Rationale EN_: The issue is ecological and sampling validity, not a statutory prohibition.
  - _Rationale ID_: Masalahnya adalah validitas sampel dan representasi pengguna, bukan larangan hukum.
- [   ] `opt_3`: **EN:** Five participants can only detect visual contrast defects, never workflow comprehension issues. | **ID:** Lima partisipan hanya dapat mendeteksi cacat kontras visual, tidak pernah masalah pemahaman alur kerja.
  - _Rationale EN_: Five representative external users can uncover major usability bottlenecks; the flaw is who is recruited.
  - _Rationale ID_: Lima pengguna eksternal yang representatif mampu mengungkap kendala utama; kesalahannya terletak pada profil partisipan.

- **Explanation (EN)**: Testing with colleagues introduces severe expert and familiarity bias. Even three to five genuine external small-business participants yield far more valid diagnostic insights than internal stand-ins.
- **Explanation (ID)**: Menguji desain bersama rekan kerja memicu bias keahlian dan keakraban. Tiga hingga lima pemilik usaha eksternal memberi temuan diagnostik yang jauh lebih akurat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0009 — ux_research_ia | L3 (Analyze / analytical)

- **EN Stem**: During a focus group, 85% of job-portal applicants ask for twelve granular salary-and-benefit sliders. Yet session recordings and clickstream logs show 91% of applicants type directly into the single keyword box and ignore existing filters. How should the UX team interpret this discrepancy?
- **ID Stem**: Dalam diskusi kelompok terarah, 85% pelamar kerja meminta dua belas penggeser gaji dan tunjangan yang rinci. Namun rekaman sesi dan log klik menunjukkan 91% pelamar langsung mengetik di kotak kata kunci tunggal dan mengabaikan filter yang ada. Bagaimana tim UX menafsirkan perbedaan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Behavioral Evidence — Observation Over Hypothetical Preference | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Trust observed click behavior over stated group preferences and probe filter friction. | **ID:** Utamakan perilaku klik nyata dibanding ucapan grup dan telusuri hambatan filter.
  - _Rationale EN_: Correct: Users often over-request complex controls in group settings while choosing low-effort paths in real tasks.
  - _Rationale ID_: Benar: Pengguna sering meminta kontrol rumit saat berdiskusi, namun memilih jalur paling ringan saat bertugas nyata.
- [   ] `opt_1`: **EN:** Build all twelve sliders since focus-group votes outweigh logs. | **ID:** Bangun semua dua belas penggeser karena suara grup mengalahkan log.
  - _Rationale EN_: Following stated requests blindly adds interface bloat without fixing why current filters are ignored.
  - _Rationale ID_: Menuruti permintaan lisan secara langsung menambah beban antarmuka tanpa membenahi akar masalah filter.
- [   ] `opt_2`: **EN:** Remove the search bar completely so applicants are forced to adopt the new granular sliders. | **ID:** Hapus kotak pencarian sepenuhnya agar pelamar terpaksa memakai penggeser filter yang baru.
  - _Rationale EN_: Deleting the dominant working path breaks user flow and creates severe friction.
  - _Rationale ID_: Menghapus jalur utama yang berhasil digunakan justru merusak pengalaman dan memicu friksi berat.
- [   ] `opt_3`: **EN:** Discard both datasets and rely on competitor screenshots to finalize the search sidebar layout. | **ID:** Abaikan kedua data tersebut lalu tiru tangkapan layar kompetitor untuk menentukan tata letak bilah samping.
  - _Rationale EN_: Triangulating observed logs with targeted usability probing is far stronger than unverified competitor copying.
  - _Rationale ID_: Triangulasi log perilaku dan uji kegunaan jauh lebih andal dibanding sekadar meniru kompetitor.

- **Explanation (EN)**: What people say they want in a conference room frequently diverges from what they do under real cognitive load. Triangulating behavioral evidence with targeted follow-up prevents wasted engineering.
- **Explanation (ID)**: Ucapan pengguna dalam forum diskusi sering berbeda dari tindakan mereka di bawah beban kognitif nyata. Memprioritaskan bukti perilaku lalu menggali penyebabnya mencegah pemborosan rekayasa.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0010 — ux_research_ia | L2 (Apply / quantitative)

- **EN Stem**: In a tree test with 50 participants locating "Download Tax Withholding Certificate", 38 end on the correct node, but 14 of those 38 backtracked from a wrong branch first. What are the Overall Success Rate and Directness (Direct Success Rate)?
- **ID Stem**: Dalam uji pohon bersama 50 partisipan untuk mencari "Unduh Bukti Potong Pajak", 38 orang berakhir di simpul yang benar, namun 14 di antaranya sempat salah masuk cabang lalu mundur. Berapa Overall Success Rate dan Directness (Direct Success Rate)?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: IA Metrics — Findability, Directness & Scent Diagnostic | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Overall Success 76%, Directness 63%. | **ID:** Overall Success 76%, Directness 63%.
  - _Rationale EN_: 63% divides 24 by 38 instead of the full 50-participant denominator.
  - _Rationale ID_: 63% membagi 24 dengan 38, bukan dengan seluruh 50 partisipan.
- [   ] `opt_1`: **EN:** Overall Success 48%, Directness 28%. | **ID:** Overall Success 48%, Directness 28%.
  - _Rationale EN_: 28% reflects 14/50 (those who backtracked), not the 24 participants who succeeded directly.
  - _Rationale ID_: 28% adalah proporsi 14/50 yang mundur, bukan 24 partisipan yang langsung tepat.
- [   ] `opt_2`: **EN:** Overall Success 80%, Directness 52%. | **ID:** Overall Success 80%, Directness 52%.
  - _Rationale EN_: 38/50 equals 76%, not 80%, and directness is 24/50 = 48%.
  - _Rationale ID_: 38/50 bernilai 76%, bukan 80%, dan directness adalah 24/50 = 48%.
- [KEY] `opt_3`: **EN:** Overall Success 76%, Directness 48%. | **ID:** Overall Success 76%, Directness 48%.
  - _Rationale EN_: Correct: 38/50 = 76% overall success; direct finishers = 38 - 14 = 24, so 24/50 = 48% directness.
  - _Rationale ID_: Benar: 38/50 = 76% keberhasilan total; penyelesaian langsung = 38 - 14 = 24, sehingga 24/50 = 48%.

- **Explanation (EN)**: Overall Success = 38 / 50 = 76%. Direct Success = (38 - 14) / 50 = 24 / 50 = 48%. The 28-point gap between overall success and directness signals an enticing wrong parent label ("information scent" leak).
- **Explanation (ID)**: Overall Success = 38 / 50 = 76%. Directness = (38 - 14) / 50 = 24 / 50 = 48%. Selisih 28 poin ini menandakan ada label cabang lain yang mengecoh pengguna pada klik pertama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0011 — ux_research_ia | L2 (Apply / conceptual)

- **EN Stem**: A personal finance app sees 55% of new users stop logging expenses between Day 5 and Day 18 after signup. Which qualitative method best captures the real-world triggers behind that multi-week abandonment?
- **ID Stem**: Aplikasi keuangan pribadi melihat 55% pengguna baru berhenti mencatat pengeluaran antara Hari ke-5 hingga Hari ke-18 setelah mendaftar. Metode kualitatif mana yang paling tepat menangkap pemicu nyata di balik penghentian multi-minggu tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Longitudinal Context — Observing Habit & Usage Over Time | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A first-click heat map on the sign-up welcome modal with 200 crowd-panel respondents. | **ID:** Peta panas klik pertama pada modal sambutan pendaftaran bersama 200 responden panel daring.
  - _Rationale EN_: Single-screen click maps cannot explain longitudinal habit fatigue across three weeks.
  - _Rationale ID_: Peta klik satu layar tidak mampu menjelaskan kelelahan kebiasaan selama tiga minggu.
- [   ] `opt_1`: **EN:** A heuristic audit checking icon stroke consistency in the settings menu. | **ID:** Audit heuristik untuk memeriksa konsistensi ketebalan garis ikon di menu pengaturan.
  - _Rationale EN_: Visual icon uniformity does not uncover behavioral reasons users abandon expense tracking.
  - _Rationale ID_: Keseragaman visual ikon tidak mengungkap alasan perilaku pengguna meninggalkan pencatatan belanja.
- [KEY] `opt_2`: **EN:** A 21-day mobile diary study logging prompts whenever receipts go unrecorded. | **ID:** Studi diary seluler 21 hari yang mencatat pemicu tiap kali struk terlewat.
  - _Rationale EN_: Correct: Diary studies capture natural decay, competing priorities, and context switches as they unfold over weeks.
  - _Rationale ID_: Benar: Studi diary merekam penurunan minat alami, prioritas pesaing, dan konteks situasi secara bertahap lintas minggu.
- [   ] `opt_3`: **EN:** A 60-minute moderated first-time onboarding walkthrough on a desktop monitor. | **ID:** Uji jalan alur pendaftaran perdana berdurasi 60 menit dengan moderator di layar desktop.
  - _Rationale EN_: Day-1 onboarding tests miss why engagement collapses two weeks later during busy routines.
  - _Rationale ID_: Uji onboarding hari pertama tidak menjelaskan mengapa kebiasaan mencatat terhenti dua minggu kemudian.

- **Explanation (EN)**: Diary studies excel at studying longitudinal behaviors, fluctuating motivation, and intermittent friction across weeks—phenomena impossible to reproduce inside a one-hour session.
- **Explanation (ID)**: Studi diary unggul untuk meneliti perilaku jangka panjang, naik-turunnya motivasi, dan hambatan berkala lintas minggu yang mustahil direplikasi dalam sesi satu jam.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0012 — ux_research_ia | L1 (Understand / analytical)

- **EN Stem**: Support tickets reveal customers cannot start a product warranty claim from an electronics brand’s homepage. Why is a first-click test an efficient rapid diagnostic before building a full interactive prototype?
- **ID Stem**: Tiket dukungan menunjukkan pelanggan kesulitan memulai klaim garansi produk dari beranda merek elektronik. Mengapa uji klik pertama menjadi diagnostik cepat yang efektif sebelum membangun prototipe interaktif penuh?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Entry Point Clarity — Supporting Immediate Orientation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** First-click testing removes the need to check CTA contrast ratios. | **ID:** Uji klik pertama meniadakan pemeriksaan kontras warna tombol utama.
  - _Rationale EN_: Contrast compliance remains an independent WCAG requirement regardless of click paths.
  - _Rationale ID_: Kepatuhan kontras tetap menjadi syarat WCAG terpisah tanpa memandang hasil uji klik.
- [KEY] `opt_1`: **EN:** Static first-click testing predicts task completion and flags weak menu labels. | **ID:** Uji klik pertama pada layar statis memprediksi keberhasilan dan label rancu.
  - _Rationale EN_: Correct: First-click accuracy strongly correlates with eventual task completion while taking minutes to run on static mocks.
  - _Rationale ID_: Benar: Ketepatan klik pertama berkorelasi kuat dengan penyelesaian tugas dan cepat dijalankan pada desain statis.
- [   ] `opt_2`: **EN:** First-click testing verifies screen-reader ARIA live announcements across dynamic form validation. | **ID:** Uji klik pertama memverifikasi pengumuman ARIA live pembaca layar pada validasi formulir dinamis.
  - _Rationale EN_: Static click tests do not evaluate assistive technology focus order or live-region announcements.
  - _Rationale ID_: Uji klik statis tidak menguji urutan fokus teknologi bantu maupun pengumuman ARIA live.
- [   ] `opt_3`: **EN:** First-click testing measures multi-week user retention after warranty replacement delivery. | **ID:** Uji klik pertama mengukur retensi pengguna selama beberapa minggu setelah penggantian garansi dikirim.
  - _Rationale EN_: Click tests capture immediate orientation on one screen, not post-delivery retention.
  - _Rationale ID_: Uji klik hanya merekam orientasi awal pada satu layar, bukan retensi pasca-pengiriman.

- **Explanation (EN)**: When users start on the wrong path, recovery rates drop sharply. First-click testing on static mockups validates information scent and visual prominence quickly before investing in multi-screen flows.
- **Explanation (ID)**: Ketika pengguna salah memilih jalur awal, peluang mereka menyelesaikan tugas turun drastis. Uji klik pertama memvalidasi daya tarik label dan hierarki visual secara cepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0013 — ux_research_ia | L4 (Evaluate / short_case)

- **EN Stem**: Card-sorting data across 40 employees shows half place "Business Travel Reimbursement" under "HR & Benefits" while the other half place it under "Finance & Expenses". What is the cleanest IA resolution?
- **ID Stem**: Data card sorting dari 40 karyawan menunjukkan separuh menempatkan "Reimburse Perjalanan Dinas" di bawah "SDM & Tunjangan" dan separuh lainnya di bawah "Keuangan & Pengeluaran". Apa penyelesaian IA yang paling rapi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: WCAG 2.4.5 Multiple Ways — Consistent Navigation & Cross-Linking | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Keep one canonical parent page and add a contextual cross-link in the second hub. | **ID:** Tetapkan satu induk kanonik lalu pasang tautan silang kontekstual di bagian lain.
  - _Rationale EN_: Correct: Controlled polyhierarchy matches both mental models without duplicating content ownership or inflating top-level nav.
  - _Rationale ID_: Benar: Polihierarki terkendali memenuhi dua model mental pengguna tanpa menggandakan pengelolaan konten.
- [   ] `opt_1`: **EN:** Keep two separately edited policy pages for each department. | **ID:** Pelihara dua halaman kebijakan terpisah untuk tiap departemen.
  - _Rationale EN_: Duplicate content sources drift out of sync and create conflicting reimbursement rules.
  - _Rationale ID_: Dua sumber konten terpisah cepat mengalami ketidaksinkronan dan membingungkan aturan klaim.
- [   ] `opt_2`: **EN:** Create a brand-new top-level navigation item solely for Business Travel Reimbursement. | **ID:** Tambahkan item navigasi tingkat atas baru khusus untuk Reimburse Perjalanan Dinas.
  - _Rationale EN_: Promoting every ambiguous leaf item to top-level navigation overwhelms the header and weakens scannability.
  - _Rationale ID_: Menaikkan setiap item bercabang ke menu utama membuat bilah navigasi penuh sesak dan sulit dipindai.
- [   ] `opt_3`: **EN:** Hide the page from both menus and rely purely on internal search synonyms to surface it. | **ID:** Sembunyikan halaman dari kedua menu dan andalkan sepenuhnya sinonim pencarian internal.
  - _Rationale EN_: Removing browse paths fails users who explore categories or do not know the exact search keyword.
  - _Rationale ID_: Menghilangkan jalur telusur menyulitkan pengguna yang menelusuri kategori atau tidak tahu kata kunci pasti.

- **Explanation (EN)**: When user mental models genuinely split across two valid parents, selective cross-linking to a single canonical source satisfies both paths while keeping ownership and search indexing clean.
- **Explanation (ID)**: Ketika model mental pengguna terbagi di dua kategori induk yang sama-sama masuk akal, tautan silang terkendali menuju satu sumber tunggal menjaga kesatuan informasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0014 — ui_design_sys | L1 (Understand / conceptual)

- **EN Stem**: A fintech design system currently binds button backgrounds directly to raw color tokens like `--color-blue-600`. When launching dark mode and a partner white-label theme, why should the team introduce semantic tokens between primitive and component layers?
- **ID Stem**: Sistem desain fintech saat ini mengikat latar belakang tombol langsung ke token warna mentah seperti `--color-blue-600`. Saat meluncurkan mode gelap dan tema white-label mitra, mengapa tim perlu menyisipkan token semantik di antara lapisan primitif dan komponen?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Design Tokens & Visual Consistency — Maintainable Color Modes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Semantic tokens auto-convert raster PNG icons into inline SVGs. | **ID:** Token semantik otomatis mengubah ikon PNG raster menjadi SVG sebaris.
  - _Rationale EN_: Design tokens store visual styling values (color, spacing, radius), not image format conversion.
  - _Rationale ID_: Token desain menyimpan nilai gaya visual seperti warna dan jarak, bukan mengonversi berkas gambar.
- [   ] `opt_1`: **EN:** Semantic tokens remove the need to test dark-mode foreground-to-background contrast ratios. | **ID:** Token semantik menghapus kewajiban menguji rasio kontras teks terhadap latar belakang pada mode gelap.
  - _Rationale EN_: Every theme mapping must still be verified against WCAG contrast thresholds.
  - _Rationale ID_: Setiap pemetaan tema tetap wajib diverifikasi terhadap ambang rasio kontras WCAG.
- [   ] `opt_2`: **EN:** Primitive tokens cannot contain numeric scales when exported to CSS custom properties. | **ID:** Token primitif tidak boleh memakai skala angka ketika diekspor menjadi properti kustom CSS.
  - _Rationale EN_: Primitive tokens normally use numeric or stepped scales (`blue-500`, `space-4`) as the base palette.
  - _Rationale ID_: Token primitif justru lazim memakai skala angka berjenjang sebagai palet dasar.
- [KEY] `opt_3`: **EN:** Semantic tokens express functional intent such as `--bg-action-primary`, letting themes remap palettes cleanly across modes. | **ID:** Token semantik menyatakan fungsi seperti `--bg-action-primary`, sehingga tema baru cukup memetakan palet tanpa mengubah komponen.
  - _Rationale EN_: Correct: Decoupling raw palette primitives from functional intent enables theme switching and consistent contrast guarantees.
  - _Rationale ID_: Benar: Memisahkan nilai warna mentah dari maksud penggunaannya memungkinkan pergantian tema secara terpusat.

- **Explanation (EN)**: A primitive -> semantic -> component hierarchy separates "what the color is" (`blue-600`) from "where and why it is used" (`action-primary-bg`), making multi-brand and dark-mode theming maintainable.
- **Explanation (ID)**: Hierarki primitif -> semantik -> komponen memisahkan nilai mentah warna dari peran fungsionalnya, sehingga tema gelap maupun multi-merek mudah dipelihara.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0015 — ui_design_sys | L2 (Apply / analytical)

- **EN Stem**: While auditing CSS variables for a responsive SaaS dashboard, you find `--surface-white` assigned `#FFFFFF` in light mode and `#14171F` in dark mode. Which refactor best follows design token best practices?
- **ID Stem**: Saat mengaudit variabel CSS pada dasbor SaaS responsif, Anda menemukan `--surface-white` bernilai `#FFFFFF` di mode terang dan `#14171F` di mode gelap. Perubahan mana yang paling sesuai praktik terbaik token desain?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Visual Design Systems — Semantic Tokens & Theme Parity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace CSS variables with hardcoded hex values inside React files. | **ID:** Ganti variabel CSS dengan kode hex statis di dalam berkas React.
  - _Rationale EN_: Hardcoding hex values eliminates centralized theming and triggers visual drift.
  - _Rationale ID_: Menulis kode hex statis menghapus kendali tema terpusat dan memicu inkonsistensi visual.
- [   ] `opt_1`: **EN:** Keep `--surface-white` and restrict dark mode solely to marketing landing pages. | **ID:** Pertahankan `--surface-white` dan batasi mode gelap hanya pada halaman pemasaran.
  - _Rationale EN_: Avoiding dark mode in the core product leaves a bad naming defect unaddressed.
  - _Rationale ID_: Menghindari mode gelap di produk inti membiarkan cacat penamaan terus berlanjut.
- [KEY] `opt_2`: **EN:** Rename it by functional role (`--color-surface-default`) mapped per theme. | **ID:** Namai ulang menurut peran (`--color-surface-default`) yang dipetakan per tema.
  - _Rationale EN_: Correct: Role-based naming stays truthful across light, dark, and high-contrast themes.
  - _Rationale ID_: Benar: Penamaan berbasis peran tetap konsisten dan logis pada mode terang, gelap, maupun kontras tinggi.
- [   ] `opt_3`: **EN:** Create `--surface-dark-white` specifically for dark mode overrides inside every CSS media query. | **ID:** Buat `--surface-dark-white` khusus untuk menimpa mode gelap di dalam setiap media query CSS.
  - _Rationale EN_: Compounding contradictory color names increases cognitive load and defeats single-token theming.
  - _Rationale ID_: Menggabungkan dua nama warna yang bertentangan justru membingungkan pengembang.

- **Explanation (EN)**: Semantic tokens describe purpose, hierarchy, or feedback state (`surface-default`, `border-subtle`, `text-critical`), ensuring names never contradict their rendered values when themes switch.
- **Explanation (ID)**: Token semantik mendeskripsikan peran, tingkat permukaan, atau status umpan balik agar penamaannya tidak pernah bertentangan dengan warna aktual saat tema berubah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0016 — ui_design_sys | L2 (Apply / situational_judgment)

- **EN Stem**: A checkout modal built in Figma looks crisp in English ("Pay Now"), but breaks and clips text when localized into Indonesian ("Lanjutkan Pembayaran") or resized to 320px mobile width. Which Auto Layout setting combination prevents this breakage?
- **ID Stem**: Modal pembayaran di Figma tampak rapi dalam bahasa Inggris ("Pay Now"), namun terpotong saat diterjemahkan ke bahasa Indonesia ("Lanjutkan Pembayaran") atau diperkecil ke lebar seluler 320px. Kombinasi pengaturan Auto Layout mana yang mencegah kerusakan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 1.4.10 Reflow & Flexible Layout Adaptation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pin CTA buttons with absolute bottom-right pixel coordinates. | **ID:** Pasang tombol CTA memakai koordinat piksel absolut kanan bawah.
  - _Rationale EN_: Absolute positioning ignores sibling content height changes and causes overlapping text when copy wraps.
  - _Rationale ID_: Posisi absolut mengabaikan perubahan tinggi elemen lain sehingga teks berisiko saling menumpuk.
- [KEY] `opt_1`: **EN:** Set the wrapper to Fill container with wrap, and buttons to Hug contents. | **ID:** Atur wadah ke Fill container dengan wrap, serta tombol ke Hug contents.
  - _Rationale EN_: Correct: Hug contents lets labels expand naturally while wrapping and Fill container adapt cleanly to narrow viewports.
  - _Rationale ID_: Benar: Hug contents memberi ruang ekspansi bagi teks panjang sementara wrap dan Fill container beradaptasi di layar sempit.
- [   ] `opt_2`: **EN:** Lock every button and label frame to Fixed width 120px and enable Truncate text with ellipsis. | **ID:** Kunci setiap bingkai tombol dan label ke lebar tetap 120px lalu aktifkan pemotongan teks dengan elipsis.
  - _Rationale EN_: Truncating primary action labels hides critical checkout instructions across languages.
  - _Rationale ID_: Memotong label tombol aksi utama menyembunyikan instruksi penting pembayaran bagi pengguna.
- [   ] `opt_3`: **EN:** Detatch the modal instance and convert button text layers into flattened vector outlines. | **ID:** Lepas keterkaitan instance modal dan ubah lapisan teks tombol menjadi kurva vektor statis.
  - _Rationale EN_: Flattening text destroys editability, localization parity, and responsive reflow.
  - _Rationale ID_: Mengubah teks menjadi vektor merusak keterkelolaan sistem desain, lokalisasi, dan reflow responsif.

- **Explanation (EN)**: Responsive design systems combine `Hug contents` on text-driven controls, `Fill container` on flexible regions, and wrap/stack behaviors so longer translations and WCAG 1.4.10 Reflow (320px width) hold without clipping.
- **Explanation (ID)**: Sistem desain responsif memadukan `Hug contents` pada kontrol berbasis teks, `Fill container` pada wadah fleksibel, dan opsi wrap agar terjemahan panjang maupun reflow 320px tetap utuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0017 — ui_design_sys | L1 (Understand / conceptual)

- **EN Stem**: A mobile design team shrinks all icon-only toolbar buttons to 24x24 CSS pixels because WCAG 2.2 Level AA mentions 24x24. How should a senior product designer advise them for touch-first mobile apps?
- **ID Stem**: Tim desain seluler mengecilkan seluruh tombol ikon bilah alat menjadi 24x24 piksel CSS karena WCAG 2.2 Level AA menyebut angka 24x24. Saran apa yang tepat diberikan desainer produk senior untuk aplikasi seluler sentuh?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 2.5.8 Target Size (Minimum) & SC 2.5.5 Target Size (Enhanced) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use 24x24 CSS px as a legal floor and design 44x44–48x48 px touch hit areas. | **ID:** Jadikan 24x24 px batas minimal dan targetkan area sentuh 44x44–48x48 px.
  - _Rationale EN_: Correct: WCAG 2.2 SC 2.5.8 is a baseline minimum; mobile platform ergonomics and motor-impairment comfort call for 44–48px touch hit areas.
  - _Rationale ID_: Benar: WCAG 2.2 SC 2.5.8 adalah batas minimum; ergonomi layar sentuh dan pengguna dengan hambatan motorik memerlukan area sentuh 44–48px.
- [   ] `opt_1`: **EN:** Keep 24x24 px visual icons without padding to fit more tabs. | **ID:** Pertahankan ikon 24x24 px tanpa padding agar muat banyak tombol.
  - _Rationale EN_: Crowding 24x24 controls increases mis-taps and hurts usability on handheld devices.
  - _Rationale ID_: Memadatkan kontrol 24x24 meningkatkan salah ketuk dan menyulitkan navigasi di perangkat genggam.
- [   ] `opt_2`: **EN:** WCAG 2.2 strictly prohibits any touch target larger than 36x36 CSS pixels on responsive websites. | **ID:** WCAG 2.2 melarang keras target sentuh yang lebih besar dari 36x36 piksel CSS pada situs web responsif.
  - _Rationale EN_: WCAG sets minimum thresholds, never maximum caps on touch target size.
  - _Rationale ID_: WCAG menetapkan batas minimum ukuran target, bukan batas maksimum.
- [   ] `opt_3`: **EN:** Shrink targets to 16x16 CSS px because modern capacitive screens automatically snap taps to icons. | **ID:** Kecilkan target ke 16x16 piksel CSS karena layar kapasitif modern otomatis menepatkan ketukan ke ikon.
  - _Rationale EN_: 16x16 violates both mobile ergonomic guidance and WCAG 2.2 SC 2.5.8 unless wide spacing offsets apply.
  - _Rationale ID_: Ukuran 16x16 melanggar pedoman ergonomi seluler sekaligus WCAG 2.2 SC 2.5.8.

- **Explanation (EN)**: WCAG 2.2 SC 2.5.8 Target Size (Minimum) requires 24x24 CSS px (with spacing exceptions), while WCAG 2.5.5 (AAA) and mobile OS guidelines recommend 44x44–48x48 CSS px via generous invisible hit-area padding.
- **Explanation (ID)**: WCAG 2.2 SC 2.5.8 menetapkan batas minimal 24x24 piksel CSS, sedangkan ergonomi seluler dan AAA SC 2.5.5 merekomendasikan area sentuh 44x44–48x48 piksel CSS termasuk lewat padding tak terlihat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0018 — ui_design_sys | L2 (Apply / conceptual)

- **EN Stem**: In a multi-currency treasury dashboard, portfolio balances in a right-aligned table column fail to line up vertically across rows ("1,111.00" appears narrower than "8,888.00"), slowing visual scanning. Which CSS typographic adjustment resolves this?
- **ID Stem**: Pada dasbor perbendaharaan multi-mata uang, kolom saldo yang rata kanan tidak sejajar secara vertikal antarbaris ("1,111.00" tampak lebih sempit daripada "8,888.00") sehingga memperlambat pemindaian mata. Pengaturan tipografi CSS mana yang mengatasi hal ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Readable Typography — Alignment, Scannability & Numeric Clarity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch the entire table to center-aligned italic serif typography with 1.0 line height. | **ID:** Ubah seluruh tabel menjadi tipografi serif miring rata tengah dengan tinggi baris 1,0.
  - _Rationale EN_: Center alignment and tight 1.0 line height worsen scannability and row differentiation.
  - _Rationale ID_: Perataan tengah dan tinggi baris 1,0 justru memperburuk keterbacaan tabel keuangan.
- [   ] `opt_1`: **EN:** Increase letter-spacing to `0.25em` across all numeric cells instead of changing numeral metrics. | **ID:** Perbesar jarak huruf menjadi `0.25em` pada seluruh sel angka tanpa mengubah metrik angka.
  - _Rationale EN_: Uniform letter-spacing still preserves proportional glyph width differences between `1` and `8`.
  - _Rationale ID_: Penambahan letter-spacing tetap mempertahankan perbedaan lebar antara angka `1` dan `8`.
- [   ] `opt_2`: **EN:** Left-align all currency columns so users read leading digits from the left border. | **ID:** Buat seluruh kolom mata uang rata kiri agar pengguna membaca angka awal dari tepi kiri.
  - _Rationale EN_: Left-aligning numbers hides order-of-magnitude differences between 100 and 10,000.
  - _Rationale ID_: Perataan kiri pada angka menyulitkan perbandingan besaran nilai antara ratusan dan puluhan ribu.
- [KEY] `opt_3`: **EN:** Apply `font-variant-numeric: tabular-nums` for uniform digit widths. | **ID:** Pakai `font-variant-numeric: tabular-nums` agar lebar tiap angka seragam.
  - _Rationale EN_: Correct: Tabular (monospaced) numerals keep decimal points, commas, and magnitude columns strictly aligned.
  - _Rationale ID_: Benar: Angka tabular memberi lebar seragam tiap digit sehingga koma, titik desimal, dan nilai tempat sejajar rapi.

- **Explanation (EN)**: Right-aligned numeric columns paired with `tabular-nums` allow analysts to scan thousands, decimals, and live-updating tickers without visual jitter.
- **Explanation (ID)**: Kolom angka rata kanan yang dipadukan dengan `tabular-nums` memudahkan analis membandingkan ribuan dan desimal tanpa pergeseran visual saat nilai diperbarui.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0019 — ui_design_sys | L4 (Evaluate / short_case)

- **EN Stem**: Your design system’s `ListRow` component now has 192 Figma variants because every combination of avatar, badge, secondary line, trailing toggle, and status icon was saved as a distinct variant. How should you refactor the component API?
- **ID Stem**: Komponen `ListRow` di sistem desain Anda membengkak menjadi 192 varian Figma karena setiap kombinasi avatar, lencana, baris kedua, sakelar kanan, dan ikon status disimpan sebagai varian terpisah. Bagaimana Anda sebaiknya merefaktor API komponen ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Component Architecture — Predictable Patterns & Maintainable APIs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Require designers to detach `ListRow` instances whenever they need a trailing toggle or badge. | **ID:** Wajibkan desainer melepas keterkaitan instance `ListRow` setiap kali membutuhkan sakelar atau lencana di sisi kanan.
  - _Rationale EN_: Routine detaching destroys design-system token propagation and handoff fidelity.
  - _Rationale ID_: Melepas instance secara rutin memutus pembaruan token desain dan konsistensi serah terima.
- [   ] `opt_1`: **EN:** Keep all 192 variants but hide 150 of them by prefixing their property names with underscores. | **ID:** Pertahankan seluruh 192 varian namun sembunyikan 150 di antaranya dengan memberi garis bawah pada nama properti.
  - _Rationale EN_: Hiding bloated variants still leaves Figma memory overhead and code-parity mismatches intact.
  - _Rationale ID_: Menyembunyikan varian gemuk tetap membebani kinerja berkas dan tidak menyelesaikan kesenjangan kode.
- [KEY] `opt_2`: **EN:** Replace combinatorial variants with orthogonal boolean props and composable slots. | **ID:** Ganti varian kombinatorial dengan properti boolean terpisah dan slot komposabel.
  - _Rationale EN_: Correct: Composable slots and independent props scale linearly and mirror clean React/Web Component APIs.
  - _Rationale ID_: Benar: Slot komposabel dan properti independen tumbuh secara linear serta selaras dengan API komponen di kode.
- [   ] `opt_3`: **EN:** Split `ListRow` into twelve separate disconnected components named `ListRow_V1` through `ListRow_V12`. | **ID:** Pecah `ListRow` menjadi dua belas komponen terpisah bernama `ListRow_V1` hingga `ListRow_V12`.
  - _Rationale EN_: Forking into twelve detached components fragments updates and causes visual drift.
  - _Rationale ID_: Memecah menjadi dua belas komponen terpisah menyulitkan pembaruan massal dan memicu inkonsistensi.

- **Explanation (EN)**: Combinatorial variant trees grow exponentially (2x2x3x4x4 = 192). Composable slots (`leadingSlot`, `trailingSlot`) plus independent boolean props reduce variants dramatically while aligning Figma and production code.
- **Explanation (ID)**: Varian kombinatorial tumbuh eksponensial. Memakai slot komposabel dan properti independen memangkas jumlah varian sekaligus menyelaraskan struktur Figma dengan komponen produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0020 — ui_design_sys | L2 (Apply / situational_judgment)

- **EN Stem**: Applicants complain that a job application form screams "Invalid email address" in bright red as soon as they type the first letter of their email. Which inline validation timing creates the smoothest user experience?
- **ID Stem**: Pelamar mengeluhkan formulir lamaran kerja langsung memunculkan pesan merah "Alamat email tidak valid" begitu mereka mengetik huruf pertama email. Pengaturan waktu validasi sebaris mana yang menghasilkan pengalaman terbaik?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 3.3.1 Error Identification & SC 3.3.3 Error Suggestion | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable the Submit button permanently with no explanation until every field passes regex quietly. | **ID:** Nonaktifkan tombol Kirim secara diam-diam tanpa penjelasan hingga seluruh kolom lolos validasi regex.
  - _Rationale EN_: Silent disabled submit buttons leave keyboard and screen-reader users guessing what is missing.
  - _Rationale ID_: Tombol kirim nonaktif tanpa keterangan membuat pengguna bingung mencari bagian yang keliru.
- [KEY] `opt_1`: **EN:** Validate format on blur and clear resolved error states live during re-typing. | **ID:** Validasi format saat on blur dan hapus status galat langsung saat diperbaiki.
  - _Rationale EN_: Correct: "Validate on blur, clear immediately when fixed" avoids premature error noise while giving instant confirmation of repair.
  - _Rationale ID_: Benar: Memvalidasi saat keluar kolom lalu segera membersihkan pesan ketika sudah benar mencegah gangguan dini dan mempercepat perbaikan.
- [   ] `opt_2`: **EN:** Validate on every single keystroke from character one so errors surface with zero millisecond delay. | **ID:** Validasi di setiap ketukan tombol mulai karakter pertama agar kesalahan muncul tanpa jeda sedikit pun.
  - _Rationale EN_: Keystroke-level error triggering interrupts typing mid-word and increases cognitive friction.
  - _Rationale ID_: Validasi per ketukan sejak karakter awal mengganggu pengetikan sebelum pengguna selesai.
- [   ] `opt_3`: **EN:** Remove all inline messages and display a generic alert banner at the top only after full form submission. | **ID:** Hapus semua pesan sebaris dan tampilkan satu spanduk peringatan umum di atas hanya setelah seluruh formulir dikirim.
  - _Rationale EN_: Deferring all feedback until final submit forces users to hunt across long forms to locate broken fields.
  - _Rationale ID_: Menunda seluruh umpan balik hingga tombol kirim memaksa pengguna mencari ulang kolom yang bermasalah.

- **Explanation (EN)**: Reward early, validate late: wait until field blur (or submit) before showing a format error, then clear the error immediately once valid input is entered so users feel immediate resolution.
- **Explanation (ID)**: Tunggu hingga pengguna berpindah kolom sebelum menandai kesalahan format, namun segera hapus status error begitu isian sudah memenuhi syarat agar perbaikan terasa responsif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0021 — ui_design_sys | L1 (Understand / conceptual)

- **EN Stem**: First-time users opening a project-tracking app wait 1.5 seconds on a blank white screen before seeing "0 rows found". What pairing of loading and empty-state patterns best guides new users?
- **ID Stem**: Pengguna baru yang membuka aplikasi pelacak proyek menunggu 1,5 detik di layar putih kosong sebelum melihat teks "0 baris ditemukan". Paduan pola pemuatan dan status kosong mana yang paling membimbing pengguna baru?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Status & Onboarding Clarity — Preventing Dead Ends | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Render matched skeleton placeholders while fetching, then an actionable empty state. | **ID:** Tampilkan kerangka skeleton saat memuat, lalu status kosong dengan aksi buat baru.
  - _Rationale EN_: Correct: Skeletons anchor visual expectation without layout shift, and constructive empty states turn dead ends into onboarding momentum.
  - _Rationale ID_: Benar: Skeleton menjaga kestabilan tata letak saat pemuatan, sedangkan status kosong yang konstruktif mengarahkan langkah pertama.
- [   ] `opt_1`: **EN:** Show a full-screen blocking modal spinner for 3 seconds minimum so data finishes loading cleanly. | **ID:** Tampilkan spinner modal yang memblokir seluruh layar minimal 3 detik agar data selesai dimuat dengan bersih.
  - _Rationale EN_: Artificial minimum delays and blocking overlays heighten perceived wait time and block navigation.
  - _Rationale ID_: Penundaan buatan dan overlay pemblokir memperpanjang rasa menunggu dan menghalangi navigasi.
- [   ] `opt_2`: **EN:** Keep the table completely blank until the user creates at least five projects via the top settings gear. | **ID:** Biarkan tabel kosong melompong sampai pengguna membuat minimal lima proyek melalui ikon pengaturan atas.
  - _Rationale EN_: Hiding guidance behind a blank table leaves new users uncertain whether the page failed to load.
  - _Rationale ID_: Membiarkan layar kosong membuat pengguna ragu apakah halaman gagal dimuat atau memang belum ada data.
- [   ] `opt_3`: **EN:** Populate fake sample invoices labeled as real overdue payments so the dashboard looks active on Day 1. | **ID:** Isi tabel dengan faktur palsu berlabel tunggakan nyata agar dasbor tampak aktif pada hari pertama.
  - _Rationale EN_: Unlabeled fake urgent data deceives users and causes alarm rather than helping them start.
  - _Rationale ID_: Data palsu yang menyerupai tunggakan nyata menyesatkan dan menimbulkan kepanikan pengguna.

- **Explanation (EN)**: Skeleton screens signal layout structure during data fetches (preventing CLS spikes), while tailored empty states clarify why nothing appears and offer a clear primary action.
- **Explanation (ID)**: Skeleton menstabilkan struktur visual selama pemuatan, sementara status kosong yang informatif menjelaskan kondisi terkini dan menyediakan tombol aksi awal yang jelas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0022 — ui_design_sys | L2 (Apply / quantitative)

- **EN Stem**: A desktop design system uses a 1440px frame with 80px left/right outer margins, 12 columns, and 24px gutters between columns. What is the exact width of a single column, and how wide is a 4-column card (spanning 4 columns plus 3 internal gutters)?
- **ID Stem**: Sistem desain desktop memakai bingkai 1440px dengan margin luar kiri/kanan masing-masing 80px, 12 kolom, dan jarak antar-kolom (gutter) 24px. Berapa lebar tepat satu kolom, dan berapa lebar kartu 4-kolom (mencakup 4 kolom dan 3 gutter internal)?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Responsive Grid Geometry — Consistent Spacing & Layout Proportions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Single column = 82.67px; 4-column card = 402.67px. | **ID:** Satu kolom = 82,67px; kartu 4-kolom = 402,67px.
  - _Rationale EN_: 82.67px subtracts 12 gutters (288px) instead of 11 internal gutters between 12 columns.
  - _Rationale ID_: 82,67px mengurangi 12 gutter (288px), padahal di antara 12 kolom hanya terdapat 11 gutter internal.
- [   ] `opt_1`: **EN:** Single column = 106.67px; 4-column card = 426.67px. | **ID:** Satu kolom = 106,67px; kartu 4-kolom = 426,67px.
  - _Rationale EN_: 106.67px divides 1280px by 12 without subtracting any gutter widths.
  - _Rationale ID_: 106,67px membagi 1280px dengan 12 tanpa mengurangkan total lebar gutter.
- [   ] `opt_2`: **EN:** Single column = 84.67px; 4-column card = 434.67px. | **ID:** Satu kolom = 84,67px; kartu 4-kolom = 434,67px.
  - _Rationale EN_: 434.67px adds 4 gutters (96px) to a 4-column span instead of 3 internal gutters (72px).
  - _Rationale ID_: 434,67px menambahkan 4 gutter (96px) pada rentang 4 kolom, seharusnya hanya 3 gutter internal (72px).
- [KEY] `opt_3`: **EN:** Single column = 84.67px; 4-column card = 410.67px. | **ID:** Satu kolom = 84,67px; kartu 4-kolom = 410,67px.
  - _Rationale EN_: Correct: Net grid = 1440 - 160 = 1280px; 11 gutters = 264px; 1280 - 264 = 1016px; 1016 / 12 = 84.67px; 4-col card = 4*(84.67) + 3*24 = 410.67px.
  - _Rationale ID_: Benar: Lebar bersih = 1440 - 160 = 1280px; 11 gutter = 264px; 1280 - 264 = 1016px; 1016 / 12 = 84,67px; kartu 4-kolom = 4*(84,67) + 72 = 410,67px.

- **Explanation (EN)**: Inside 1440px with two 80px margins, the content region is 1280px. Twelve columns create 11 gutters (11 x 24 = 264px), leaving 1016px / 12 = 84.67px per column. A 4-column span covers 4 columns + 3 gutters = 338.67 + 72 = 410.67px.
- **Explanation (ID)**: Dalam bingkai 1440px dengan dua margin 80px, area isi adalah 1280px. Dua belas kolom memiliki 11 gutter (264px), menyisakan 1016px / 12 = 84,67px per kolom. Rentang 4 kolom mencakup 4 kolom + 3 gutter = 410,67px.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0023 — ui_design_sys | L2 (Apply / situational_judgment)

- **EN Stem**: Users filling out a multi-field shipping form frequently type their postal code into the City box because every element—label, input, and next label—has an identical 12px vertical gap. Which visual spacing change fixes the ambiguity?
- **ID Stem**: Pengguna yang mengisi formulir pengiriman sering mengetik kode pos di kotak Kota karena jarak vertikal antar-elemen—label, kotak isian, dan label berikutnya—sama-sama 12px. Perubahan jarak visual mana yang menghilangkan kerancuan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 3.3.2 Labels or Instructions — Clear Visual Association | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Draw 3px solid black borders around every character typed. | **ID:** Gambar garis hitam tebal 3px di sekeliling tiap huruf ketikan.
  - _Rationale EN_: Heavy character dividers add visual clutter without solving label-to-field grouping.
  - _Rationale ID_: Kotak pembatas per huruf justru menambah kebisingan visual tanpa membenahi pengelompokan label.
- [   ] `opt_1`: **EN:** Use bright neon red text on all form labels so users slow down before entering postal codes. | **ID:** Gunakan warna teks merah neon terang pada semua label agar pengguna lebih berhati-hati sebelum mengetik.
  - _Rationale EN_: Red labels falsely imply every field is already in an error state.
  - _Rationale ID_: Label berwarna merah memberi sinyal keliru seolah seluruh kolom sedang bermasalah.
- [KEY] `opt_2`: **EN:** Set label-to-input spacing at 4–6px and inter-field group gaps at 20–24px. | **ID:** Atur jarak label ke input 4–6px dan jarak antarkelompok kolom menjadi 20–24px.
  - _Rationale EN_: Correct: Gestalt proximity visually binds each label to its corresponding input while separating distinct fields.
  - _Rationale ID_: Benar: Prinsip kedekatan Gestalt mengikat label secara visual ke kotak isiannya dan memisahkan antar-kolom dengan jelas.
- [   ] `opt_3`: **EN:** Place every label inside the input as placeholder text and remove visible labels entirely. | **ID:** Masukkan setiap label ke dalam kotak sebagai teks placeholder lalu hapus label terlihat sepenuhnya.
  - _Rationale EN_: Placeholder-only inputs vanish once typing starts and fail WCAG SC 3.3.2 Labels or Instructions.
  - _Rationale ID_: Placeholder menghilang saat pengguna mengetik dan melanggar WCAG SC 3.3.2.

- **Explanation (EN)**: By the Gestalt law of proximity, items spaced closer together are perceived as a single unit. Using a 4–6px label-to-control gap and 20–24px between fields resolves pairing errors immediately.
- **Explanation (ID)**: Berdasarkan hukum kedekatan Gestalt, elemen yang berjarak lebih rapat dipersepsikan sebagai satu kesatuan. Jarak 4–6px antara label-input dan 20–24px antarkolom langsung meniadakan salah pasang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0024 — ui_design_sys | L3 (Analyze / situational_judgment)

- **EN Stem**: After a brand refresh, designers updated Figma color styles two months ago, yet production web and Android apps still ship mismatched legacy colors because engineers copy hex values manually from inspect panels. What structural fix prevents ongoing drift?
- **ID Stem**: Setelah pembaruan merek, desainer telah memperbarui gaya warna di Figma dua bulan lalu, namun aplikasi web dan Android produksi masih memakai warna lama karena insinyur menyalin kode hex secara manual. Perbaikan struktural apa yang mencegah ketidaksinkronan berulang?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Design Engineering — Single Source of Truth for Accessible Themes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Require designers to open pull requests directly on compiled binary APK files. | **ID:** Wajibkan desainer membuat pull request langsung pada berkas biner APK yang sudah dikompilasi.
  - _Rationale EN_: Compiled binaries cannot be edited cleanly for token diffs or multi-platform sharing.
  - _Rationale ID_: Berkas biner terkompilasi tidak dapat disunting untuk berbagi token lintas platform.
- [KEY] `opt_1`: **EN:** Sync versioned token JSON from Figma via CI/CD into CSS, Android, and iOS outputs. | **ID:** Sinkronkan JSON token terversi dari Figma lewat CI/CD ke keluaran CSS, Android, dan iOS.
  - _Rationale EN_: Correct: Automated token pipelines establish a single source of truth across design tools and multi-platform codebases.
  - _Rationale ID_: Benar: Jalur otomatisasi token menciptakan satu sumber kebenaran antara alat desain dan basis kode lintas platform.
- [   ] `opt_2`: **EN:** Send a weekly PDF screenshot of the Figma palette page to mobile engineers via email. | **ID:** Kirim tangkapan layar PDF halaman palet Figma setiap minggu kepada insinyur seluler lewat surel.
  - _Rationale EN_: Static PDFs remain manual, error-prone, and unversioned.
  - _Rationale ID_: Berkas PDF statis tetap mengandalkan penyalinan manual yang rawan keliru.
- [   ] `opt_3`: **EN:** Ban engineering teams from using CSS variables and inspect raw RGB sliders inside Figma daily. | **ID:** Larang tim rekayasa memakai variabel CSS dan minta mereka memeriksa penggeser RGB di Figma setiap hari.
  - _Rationale EN_: Eliminating CSS variables worsens drift and blocks systematic theming.
  - _Rationale ID_: Menghapus variabel CSS justru memperparah ketidaksinkronan dan memutus manajemen tema.

- **Explanation (EN)**: A token transformation pipeline (Figma -> versioned JSON -> Style Dictionary -> platform outputs) makes design updates reviewable via standard pull requests and eliminates manual hex transcription errors.
- **Explanation (ID)**: Pipeline transformasi token dari Figma ke JSON terversi lalu ke keluaran platform menjadikan pembaruan visual dapat ditinjau melalui pull request tanpa penyalinan manual.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0025 — ui_design_sys | L2 (Apply / conceptual)

- **EN Stem**: When porting a light-mode design system to dark mode (`#111318` canvas), designers notice dropdown menus and dialogs blend invisibly into underlying cards because light-mode drop shadows vanish on dark surfaces. What design adjustment restores clear layer separation?
- **ID Stem**: Saat mengadaptasi sistem desain mode terang ke mode gelap (kanvas `#111318`), menu tarik-turun dan dialog tampak menyatu dengan kartu di belakangnya karena bayangan mode terang menghilang di latar gelap. Penyesuaian desain mana yang memulihkan pemisahan lapisan secara jelas?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 1.4.11 Non-text Contrast — Component Boundaries & Focus Separation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Step surface lightness slightly higher per layer and add visible perimeter borders. | **ID:** Tingkatkan kecerahan permukaan tiap lapisan dan beri garis batas tepi yang jelas.
  - _Rationale EN_: Correct: Lightness stepping plus clear borders preserves figure-ground separation and non-text contrast in dark themes.
  - _Rationale ID_: Benar: Peningkatan kecerahan bertahap dan garis tepi menjaga pemisahan bidang serta kontras komponen di tema gelap.
- [   ] `opt_1`: **EN:** Increase drop-shadow blur to 80px using `#000000` opacity 100%. | **ID:** Perbesar blur bayangan menjadi 80px memakai `#000000` penuh.
  - _Rationale EN_: Black shadows over near-black `#111318` backgrounds remain low-contrast and muddy.
  - _Rationale ID_: Bayangan hitam di atas latar hampir hitam tetap minim kontras dan tampak kotor.
- [   ] `opt_2`: **EN:** Paint every elevated modal bright `#FFFFFF` while keeping the underlying dashboard dark. | **ID:** Warnai seluruh modal bertingkat menjadi putih terang `#FFFFFF` sementara dasbor di belakangnya tetap gelap.
  - _Rationale EN_: Blinding full-white modal flashes negate the eye-comfort purpose of dark mode.
  - _Rationale ID_: Modal putih menyilaukan merusak kenyamanan visual yang menjadi tujuan utama mode gelap.
- [   ] `opt_3`: **EN:** Disable modal backdrops and let dropdowns overlap card text with transparent backgrounds. | **ID:** Nonaktifkan latar belakang modal dan biarkan menu menimpa teks kartu dengan latar transparan.
  - _Rationale EN_: Transparent overlays collide with underlying text and destroy legibility.
  - _Rationale ID_: Lapisan transparan bertabrakan dengan teks di bawahnya dan merusak keterbacaan.

- **Explanation (EN)**: Dark-mode elevation relies on tonal surface stepping (higher layers slightly lighter) paired with clear border contrast rather than soft drop shadows that lose contrast on dark canvases.
- **Explanation (ID)**: Elevasi mode gelap bertumpu pada tingkatan kecerahan permukaan (lapisan lebih tinggi sedikit lebih terang) bersama garis batas yang jelas, bukan bayangan gelap.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0026 — ui_design_sys | L4 (Evaluate / analytical)

- **EN Stem**: An enterprise cloud console currently shows a blocking "Are you sure?" modal when archiving a draft note, yet deletes an active production API key on a single toolbar click without confirmation. How should the UX team align friction with action severity?
- **ID Stem**: Konsol cloud perusahaan saat ini memunculkan modal pemblokir "Apakah Anda yakin?" saat mengarsipkan catatan draf, namun menghapus kunci API produksi aktif hanya dengan satu klik tanpa konfirmasi. Bagaimana tim UX menyelaraskan tingkat konfirmasi dengan dampak tindakan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 3.3.4 Error Prevention — Reversible & Checked Critical Actions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add identical "Yes / No" confirmation modals to every single click including opening folders and archiving drafts. | **ID:** Tambahkan modal konfirmasi "Ya / Tidak" yang identik pada setiap klik termasuk membuka folder dan mengarsipkan draf.
  - _Rationale EN_: Overusing identical modals trains users to reflexively click "Yes", defeating safety when a real hazard occurs.
  - _Rationale ID_: Modal konfirmasi yang berlebihan melatih pengguna mengeklik "Ya" secara refleks sehingga gagal mencegah kesalahan fatal.
- [   ] `opt_1`: **EN:** Make both actions single-click with no Undo so experienced DevOps engineers work faster. | **ID:** Jadikan kedua tindakan cukup satu klik tanpa fitur Urungkan agar insinyur DevOps berpengalaman bekerja lebih cepat.
  - _Rationale EN_: Unprotected irreversible deletion violates WCAG SC 3.3.4 Error Prevention on high-consequence actions.
  - _Rationale ID_: Penghapusan permanen tanpa pengaman melanggar prinsip pencegahan kesalahan fatal.
- [   ] `opt_2`: **EN:** Hide the delete API key button inside an unlabeled three-pixel hover target. | **ID:** Sembunyikan tombol hapus kunci API di dalam area sorot tiga piksel tanpa label.
  - _Rationale EN_: Obscuring critical controls harms keyboard accessibility and fails target-size requirements.
  - _Rationale ID_: Menyembunyikan kontrol penting merusak aksesibilitas papan ketik dan ukuran target sentuh.
- [KEY] `opt_3`: **EN:** Pair reversible archives with an Undo toast, and guard permanent key deletion with typed confirmation. | **ID:** Beri toast Urungkan untuk arsip ringan, dan konfirmasi ketik untuk hapus kunci permanen.
  - _Rationale EN_: Correct: Friction should scale with irreversibility and blast radius, avoiding confirmation fatigue on routine tasks.
  - _Rationale ID_: Benar: Hambatan konfirmasi harus sebanding dengan risiko permanen agar pengguna tidak mengalami kelelahan dialog.

- **Explanation (EN)**: Routine reversible edits flow best with an Undo toast, saving deliberate friction (explicit confirmation or name-typing) for irreversible, high-impact operations—preventing confirmation habituation.
- **Explanation (ID)**: Tindakan ringan yang bisa dipulihkan lebih nyaman memakai tombol Urungkan, sedangkan penghapusan permanen berisiko tinggi memerlukan konfirmasi eksplisit agar kewaspadaan pengguna terjaga.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0027 — ux_a11y_wcag | L2 (Apply / quantitative)

- **EN Stem**: On a white card (`L1 = 1.00`), a muted slate text token has relative luminance `L2 = 0.23`. What is the exact contrast ratio `(L1 + 0.05) / (L2 + 0.05)`, and does it pass WCAG 2.2 Level AA for 16px regular body text and 24px regular headings?
- **ID Stem**: Di atas kartu putih (`L1 = 1,00`), token teks abu-abu kebiruan memiliki luminansi relatif `L2 = 0,23`. Berapa rasio kontras tepatnya `(L1 + 0,05) / (L2 + 0,05)`, dan apakah lolos WCAG 2.2 Level AA untuk teks isi reguler 16px serta judul reguler 24px?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 1.4.3 Contrast (Minimum) — Level AA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 3.75:1 — Passes both 16px normal text and 24px large text because 3.5:1 is the universal AA floor. | **ID:** 3,75:1 — Lolos untuk teks normal 16px dan judul 24px karena 3,5:1 adalah batas umum AA.
  - _Rationale EN_: Normal text requires at least 4.5:1 under WCAG 2.2 SC 1.4.3 Level AA, not 3.5:1.
  - _Rationale ID_: Teks normal mewajibkan minimal 4,5:1 pada WCAG 2.2 SC 1.4.3 Level AA, bukan 3,5:1.
- [   ] `opt_1`: **EN:** 4.75:1 — Passes both 16px normal text and 24px large text comfortably. | **ID:** 4,75:1 — Lolos nyaman untuk teks normal 16px maupun teks besar 24px.
  - _Rationale EN_: 1.05 / 0.28 evaluates to 3.75, not 4.75.
  - _Rationale ID_: Hasil bagi 1,05 / 0,28 adalah 3,75, bukan 4,75.
- [KEY] `opt_2`: **EN:** 3.75:1 — Fails 16px normal text (needs 4.5:1), passes 24px large text (needs 3:1). | **ID:** 3,75:1 — Gagal untuk teks normal 16px (butuh 4,5:1), lolos untuk teks besar 24px (butuh 3:1).
  - _Rationale EN_: Correct: (1.00 + 0.05) / (0.23 + 0.05) = 1.05 / 0.28 = 3.75:1, which meets 3:1 large text but falls short of 4.5:1 normal text.
  - _Rationale ID_: Benar: (1,00 + 0,05) / (0,23 + 0,05) = 1,05 / 0,28 = 3,75:1, memenuhi ambang teks besar 3:1 namun kurang dari 4,5:1 untuk teks normal.
- [   ] `opt_3`: **EN:** 4.35:1 — Fails both 16px normal text and 24px large text under WCAG 2.2 AA. | **ID:** 4,35:1 — Gagal untuk teks normal 16px maupun teks besar 24px pada WCAG 2.2 AA.
  - _Rationale EN_: 4.35 divides 1.00 by 0.23 without adding the 0.05 flare offset to numerator and denominator.
  - _Rationale ID_: 4,35 membagi 1,00 dengan 0,23 tanpa menambahkan konstanta 0,05 pada pembilang dan penyebut.

- **Explanation (EN)**: WCAG contrast ratio equals (L1 + 0.05) / (L2 + 0.05) = 1.05 / 0.28 = 3.75:1. Under SC 1.4.3 (AA), 24px (18pt) regular qualifies as large text (3:1 minimum), whereas 16px regular requires 4.5:1.
- **Explanation (ID)**: Rasio kontras WCAG = (L1 + 0,05) / (L2 + 0,05) = 1,05 / 0,28 = 3,75:1. Pada SC 1.4.3 (AA), ukuran 24px reguler termasuk teks besar (minimal 3:1), sedangkan 16px reguler wajib minimal 4,5:1.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0028 — ux_a11y_wcag | L2 (Apply / situational_judgment)

- **EN Stem**: A minimalist fintech onboarding form styles text inputs with a `#FFFFFF` background and ultra-light `#E2E8F0` borders (1.28:1 contrast) with no background fill difference. Why does this fail WCAG 2.2 Level AA, and what fixes it?
- **ID Stem**: Formulir pendaftaran fintech bergaya minimalis memakai latar putih `#FFFFFF` dengan garis tepi kotak isian `#E2E8F0` yang sangat tipis (rasio kontras 1,28:1) tanpa perbedaan warna isi. Mengapa desain ini gagal WCAG 2.2 Level AA dan apa perbaikannya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 1.4.11 Non-text Contrast — Level AA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Adding `aria-label` to `<input>` satisfies SC 1.4.11 boundaries. | **ID:** Menambah `aria-label` pada `<input>` sudah memenuhi batas SC 1.4.11.
  - _Rationale EN_: Screen-reader labels help non-visual users, not sighted low-vision users locating the input.
  - _Rationale ID_: Atribut ARIA membantu pengguna pembaca layar, bukan pengguna berpenglihatan rendah yang melihat antarmuka.
- [KEY] `opt_1`: **EN:** SC 1.4.11 requires at least 3:1 contrast on active input borders or fills. | **ID:** SC 1.4.11 mewajibkan kontras minimal 3:1 pada batas kotak isian aktif.
  - _Rationale EN_: Correct: Users with low vision or glare need >= 3:1 visual boundary contrast to identify where interactive controls live.
  - _Rationale ID_: Benar: Pengguna berpenglihatan rendah membutuhkan batas komponen minimal 3:1 agar area input terlihat jelas.
- [   ] `opt_2`: **EN:** SC 1.4.11 requires every decorative box border to meet a strict 7:1 Level AAA text-contrast ratio. | **ID:** SC 1.4.11 mewajibkan setiap garis tepi kotak memenuhi rasio kontras teks Level AAA sebesar 7:1.
  - _Rationale EN_: Non-text UI component contrast under AA is 3:1, not 7:1, and purely decorative borders are exempt.
  - _Rationale ID_: Ambang kontras komponen non-teks di AA adalah 3:1, bukan 7:1.
- [   ] `opt_3`: **EN:** Borders are exempt from contrast rules as long as placeholder text meets 4.5:1 inside the box. | **ID:** Garis tepi bebas dari aturan kontras selama teks placeholder di dalam kotak memenuhi rasio 4,5:1.
  - _Rationale EN_: Placeholder text disappears on input and does not exempt the control boundary itself from SC 1.4.11.
  - _Rationale ID_: Teks placeholder tidak membebaskan garis batas kontrol dari kewajiban kontras 3:1.

- **Explanation (EN)**: WCAG 2.2 SC 1.4.11 Non-text Contrast mandates a minimum 3:1 contrast ratio for visual information required to identify active UI components (input outlines, toggle tracks, checkboxes, focus rings) and their states.
- **Explanation (ID)**: WCAG 2.2 SC 1.4.11 mewajibkan rasio kontras minimal 3:1 bagi batas visual komponen antarmuka aktif (kotak isian, sakelar, kotak centang, cincin fokus) terhadap warna di sebelahnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0029 — ux_a11y_wcag | L2 (Apply / situational_judgment)

- **EN Stem**: Keyboard-only testers navigating a long pricing page press Tab and discover that several focused "Select Plan" buttons scroll completely behind the 84px sticky top navigation bar. Which WCAG 2.2 criterion fails, and what CSS property solves it cleanly?
- **ID Stem**: Penguji papan ketik yang menelusuri halaman harga panjang menekan Tab dan mendapati beberapa tombol "Pilih Paket" yang sedang fokus tersembunyi sepenuhnya di balik bilah navigasi tempel 84px. Kriteria WCAG 2.2 mana yang dilanggar dan properti CSS apa yang mengatasinya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 2.4.11 Focus Not Obscured (Minimum) — Level AA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Fails SC 2.4.11 Focus Not Obscured; add `scroll-margin-top` above header height. | **ID:** Melanggar SC 2.4.11 Focus Not Obscured; pasang `scroll-margin-top` setinggi header.
  - _Rationale EN_: Correct: SC 2.4.11 prohibits author overlays from completely hiding focused elements, and `scroll-margin-top` keeps scrolled targets clear.
  - _Rationale ID_: Benar: SC 2.4.11 melarang lapisan penutup menyembunyikan elemen yang fokus sepenuhnya, dan `scroll-margin-top` menjaga posisi gulir tetap terlihat.
- [   ] `opt_1`: **EN:** Fails SC 3.3.7; disable `Tab` navigation below the fold. | **ID:** Melanggar SC 3.3.7; matikan navigasi `Tab` di bawah lipatan.
  - _Rationale EN_: Removing keyboard access breaks SC 2.1.1 Keyboard, and SC 3.3.7 concerns repeated form entry, not sticky headers.
  - _Rationale ID_: Menonaktifkan akses Tab melanggar SC 2.1.1, sementara SC 3.3.7 membahas pengisian berulang.
- [   ] `opt_2`: **EN:** Fails SC 1.4.1 Use of Color; change the sticky header opacity from 100% to 85% glassmorphism. | **ID:** Melanggar SC 1.4.1 Use of Color; ubah opasitas bilah tempel dari 100% menjadi efek kaca 85%.
  - _Rationale EN_: Semi-transparent overlays still obscure clarity and violate Enhanced 2.4.12 while cluttering legibility.
  - _Rationale ID_: Lapisan semi-transparan tetap mengaburkan keterlihatan fokus dan mengganggu keterbacaan.
- [   ] `opt_3`: **EN:** Passes WCAG 2.2 automatically because sticky headers are standard browser chrome outside page content. | **ID:** Otomatis lolos WCAG 2.2 karena bilah navigasi tempel dianggap bagian standar peramban di luar konten.
  - _Rationale EN_: Author-created sticky headers and floating chat widgets are explicitly covered by WCAG 2.2 SC 2.4.11.
  - _Rationale ID_: Bilah tempel dan widget obrolan buatan pengembang termasuk cakupan langsung WCAG 2.2 SC 2.4.11.

- **Explanation (EN)**: WCAG 2.2 introduced SC 2.4.11 Focus Not Obscured (Minimum, AA) specifically for sticky headers, footers, and floating banners hiding keyboard focus. Setting `scroll-margin-top` (or `scroll-padding-top` on the scroll root) keeps focused controls visible.
- **Explanation (ID)**: WCAG 2.2 menambahkan SC 2.4.11 Focus Not Obscured (Minimum, AA) agar elemen fokus papan ketik tidak tertutup header tempel atau banner. Properti `scroll-margin-top` memastikan elemen tetap tampak saat digulir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0030 — ux_a11y_wcag | L2 (Apply / situational_judgment)

- **EN Stem**: To stop credential-stuffing bots, an engineering team blocks `onPaste` on both the password and 6-digit OTP inputs, breaking password managers. Under WCAG 2.2 SC 3.3.8 Accessible Authentication (Minimum), why is this non-compliant?
- **ID Stem**: Untuk menahan bot peretas kredensial, tim rekayasa memblokir `onPaste` pada kolom kata sandi dan OTP 6 digit sehingga pengelola kata sandi gagal mengisi otomatis. Menurut WCAG 2.2 SC 3.3.8 Accessible Authentication (Minimum), mengapa kebijakan ini melanggar standar?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 3.3.8 Accessible Authentication (Minimum) — Level AA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** SC 3.3.8 bans 6-digit OTPs and passwords on public sites. | **ID:** SC 3.3.8 melarang OTP 6 digit dan kata sandi di situs publik.
  - _Rationale EN_: Passwords and OTPs remain permitted provided users can paste or autofill them without manual memory transcription.
  - _Rationale ID_: Kata sandi dan OTP tetap diperbolehkan selama pengguna dapat menempel atau memakai pengisi otomatis.
- [   ] `opt_1`: **EN:** Blocking paste violates SC 2.5.7 Dragging Movements because users cannot drag text into the box. | **ID:** Memblokir tempel teks melanggar SC 2.5.7 Dragging Movements karena pengguna tidak bisa menyeret teks ke kotak.
  - _Rationale EN_: Dragging movements address pointer drag gestures, whereas password/OTP transcription falls under SC 3.3.8.
  - _Rationale ID_: SC 2.5.7 membahas gerakan seret penunjuk, sedangkan penyalinan sandi diatur dalam SC 3.3.8.
- [   ] `opt_2`: **EN:** Replacing paste with a mandatory twisted-text CAPTCHA automatically satisfies SC 3.3.8 Level AA. | **ID:** Mengganti fitur tempel dengan CAPTCHA teks melengkung wajib otomatis memenuhi SC 3.3.8 Level AA.
  - _Rationale EN_: Distorted text CAPTCHAs fail both accessibility perception and cognitive authentication rules; object recognition CAPTCHAs are only a narrow exception at AA.
  - _Rationale ID_: CAPTCHA teks terdistorsi justru menciptakan hambatan persepsi dan kognitif tambahan.
- [KEY] `opt_3`: **EN:** Blocking paste forces manual transcription, creating an unassisted cognitive test. | **ID:** Memblokir tempel memaksa salin manual sehingga menjadi tes kognitif tanpa bantuan.
  - _Rationale EN_: Correct: SC 3.3.8 requires allowing copy-paste/password managers or providing a non-cognitive auth alternative such as passkeys or magic links.
  - _Rationale ID_: Benar: SC 3.3.8 mewajibkan dukungan tempel/pengelola sandi atau metode alternatif non-kognitif seperti passkey atau tautan masuk.

- **Explanation (EN)**: WCAG 2.2 SC 3.3.8 mandates that login must not rely solely on a cognitive function test (remembering or transcribing secrets). Supporting paste, password manager autofill, passkeys (WebAuthn), or email magic links resolves this while keeping security strong.
- **Explanation (ID)**: WCAG 2.2 SC 3.3.8 mewajibkan alur masuk tidak bergantung pada tes daya ingat semata. Mengizinkan tempel teks, pengelola kata sandi, passkey, atau tautan masuk menjaga aksesibilitas sekaligus keamanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0031 — ux_a11y_wcag | L1 (Understand / conceptual)

- **EN Stem**: In a three-step checkout process, Step 1 collects the customer’s full shipping address, and Step 3 forces the customer to manually retype the entire address again for billing without a checkbox or autofill. Which WCAG 2.2 criterion does this violate?
- **ID Stem**: Dalam proses pembayaran tiga langkah, Langkah 1 meminta alamat pengiriman lengkap, lalu Langkah 3 memaksa pelanggan mengetik ulang seluruh alamat untuk penagihan tanpa kotak centang atau pengisian otomatis. Kriteria WCAG 2.2 mana yang dilanggar?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 3.3.7 Redundant Entry — Level A | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** SC 1.4.3 Contrast, because repeated text lowers luminance. | **ID:** SC 1.4.3 Contrast, karena teks berulang menurunkan luminansi.
  - _Rationale EN_: Data repetition relates to cognitive/motor entry rules, not color contrast.
  - _Rationale ID_: Pengulangan isian berkaitan dengan aturan kognitif input, bukan rasio kontras warna.
- [   ] `opt_1`: **EN:** SC 4.1.2 Name, Role, Value, because billing inputs cannot share field labels with shipping inputs. | **ID:** SC 4.1.2 Name, Role, Value, karena kolom tagihan tidak boleh memakai label yang mirip dengan kolom pengiriman.
  - _Rationale EN_: Distinct programmatic field names can coexist cleanly with a "Same as shipping" autofill mechanism.
  - _Rationale ID_: Nama programatik yang berbeda tetap dapat diisi otomatis lewat opsi "Sama dengan alamat pengiriman".
- [KEY] `opt_2`: **EN:** SC 3.3.7 Redundant Entry (Level A) requires auto-populating or selecting prior data. | **ID:** SC 3.3.7 Redundant Entry (Level A) mewajibkan pengisian otomatis atau pilih ulang.
  - _Rationale EN_: Correct: SC 3.3.7 reduces memory strain and motor effort by preventing forced re-entry of already supplied information.
  - _Rationale ID_: Benar: SC 3.3.7 meringankan beban ingatan dan ketikan dengan mencegah pengisian ulang data yang sudah diberikan.
- [   ] `opt_3`: **EN:** SC 2.4.11 Focus Not Obscured (Minimum), because Step 3 hides Step 1 fields off-screen. | **ID:** SC 2.4.11 Focus Not Obscured (Minimum), karena Langkah 3 menyembunyikan kolom Langkah 1 dari layar.
  - _Rationale EN_: Multi-step pagination is normal and does not violate Focus Not Obscured.
  - _Rationale ID_: Pembagian formulir menjadi beberapa langkah tidak melanggar kriteria Focus Not Obscured.

- **Explanation (EN)**: WCAG 2.2 SC 3.3.7 Redundant Entry (Level A) requires that information previously entered by the user in the same process is either auto-populated or available for selection—except where re-entry is essential for security (such as confirming a new password).
- **Explanation (ID)**: WCAG 2.2 SC 3.3.7 Redundant Entry (Level A) mewajibkan data yang sudah diisikan dalam alur yang sama terisi otomatis atau dapat dipilih kembali, kecuali bila pengulangan penting untuk verifikasi keamanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0032 — ux_a11y_wcag | L2 (Apply / analytical)

- **EN Stem**: A roadmap prioritization board lets users reorder backlog items solely by clicking, holding, and dragging cards up or down a list. What addition makes this component conform to WCAG 2.2 SC 2.5.7 Dragging Movements (Level AA)?
- **ID Stem**: Papan prioritas peta jalan hanya mengizinkan pengurutan item dengan mengeklik, menahan, dan menyeret kartu naik atau turun. Tambahan apa yang membuat komponen ini patuh terhadap WCAG 2.2 SC 2.5.7 Dragging Movements (Level AA)?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 2.5.7 Dragging Movements — Level AA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace single-finger drag with a mandatory two-finger pinch-and-drag gesture on mobile. | **ID:** Ganti seret satu jari dengan gerakan cubit-dan-seret dua jari wajib di perangkat seluler.
  - _Rationale EN_: Multipoint gestures violate SC 2.5.1 Pointer Gestures as well as SC 2.5.7.
  - _Rationale ID_: Gerakan multi-jari justru melanggar SC 2.5.1 Pointer Gestures sekaligus SC 2.5.7.
- [KEY] `opt_1`: **EN:** Add single-click Move Up/Down buttons alongside drag-and-drop. | **ID:** Tambahkan tombol klik tunggal Naik/Turun di samping fitur seret.
  - _Rationale EN_: Correct: Single-pointer alternatives (taps/clicks without holding and moving) satisfy SC 2.5.7 for users with tremors or switch devices.
  - _Rationale ID_: Benar: Alternatif satu ketukan tanpa menahan dan menyeret memenuhi SC 2.5.7 bagi pengguna dengan keterbatasan kontrol motorik.
- [   ] `opt_2`: **EN:** Slow down the drag animation duration to 500ms so cards move smoothly while held. | **ID:** Perlambat durasi animasi seret menjadi 500ms agar kartu bergerak mulus saat ditahan.
  - _Rationale EN_: Animation timing does not help users who physically cannot sustain a press-and-drag pointer gesture.
  - _Rationale ID_: Kecepatan animasi tidak membantu pengguna yang tidak mampu menahan dan menggeser penunjuk.
- [   ] `opt_3`: **EN:** Increase the drag handle border contrast to 4.5:1 while keeping dragging as the sole interaction. | **ID:** Naikkan kontras garis pegangan seret menjadi 4,5:1 sambil tetap menjadikan seret sebagai satu-satunya interaksi.
  - _Rationale EN_: Visual contrast satisfies SC 1.4.11, not SC 2.5.7 pointer operability.
  - _Rationale ID_: Kontras visual memenuhi SC 1.4.11, bukan alternatif pengoperasian SC 2.5.7.

- **Explanation (EN)**: WCAG 2.2 SC 2.5.7 Dragging Movements ensures users who operate trackballs, head pointers, or touchscreens with tremors can complete sliders, map pans, and list reordering via discrete single clicks/taps.
- **Explanation (ID)**: WCAG 2.2 SC 2.5.7 memastikan pengguna perangkat penunjuk alternatif atau pengguna dengan tremor dapat mengurutkan daftar maupun menggeser peta melalui klik/ketukan tunggal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0033 — ux_a11y_wcag | L2 (Apply / situational_judgment)

- **EN Stem**: When a screen-reader user clicks "Edit Tax ID" inside row 18 of a data table, a modal opens; after saving and closing the modal, keyboard focus resets to the very top of the page. What focus management behavior fixes this?
- **ID Stem**: Saat pengguna pembaca layar menekan "Ubah NPWP" pada baris ke-18 tabel data, sebuah modal terbuka; setelah menyimpan dan menutup modal, fokus papan ketik kembali ke puncak halaman. Pengelolaan fokus mana yang memperbaiki masalah ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 2.1.2 No Keyboard Trap & SC 2.4.3 Focus Order | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Trap focus inside the open modal, close via Escape, and restore focus to row 18. | **ID:** Jaga fokus dalam modal saat buka, tutup dengan Escape, dan kembalikan ke baris 18.
  - _Rationale EN_: Correct: Returning focus to the invoking element preserves user orientation and avoids forced re-tabbing across 18 rows.
  - _Rationale ID_: Benar: Mengembalikan fokus ke tombol pemicu menjaga orientasi pengguna agar tidak perlu menekan Tab ulang dari atas.
- [   ] `opt_1`: **EN:** Keep focus trapped inside the modal even after it closes. | **ID:** Tahan fokus di dalam modal meski modal sudah tertutup.
  - _Rationale EN_: Failing to release focus creates a severe keyboard trap violating WCAG SC 2.1.2.
  - _Rationale ID_: Menahan fokus setelah modal tertutup menciptakan jebakan papan ketik yang melanggar SC 2.1.2.
- [   ] `opt_2`: **EN:** Set `tabindex="-1"` on every button in the table so Tab skips straight to the footer. | **ID:** Pasang `tabindex="-1"` pada setiap tombol di tabel agar Tab langsung melompat ke footer.
  - _Rationale EN_: Negative tabindex removes interactive row buttons from sequential keyboard navigation.
  - _Rationale ID_: Nilai `tabindex="-1"` mengeluarkan tombol aksi tabel dari urutan navigasi papan ketik.
- [   ] `opt_3`: **EN:** Reload the full browser tab whenever any modal dialog is dismissed so DOM focus resets cleanly. | **ID:** Muat ulang seluruh tab peramban setiap kali dialog modal ditutup agar fokus DOM bersih kembali.
  - _Rationale EN_: Full page reloads reset focus to the top and wipe unsaved table filters.
  - _Rationale ID_: Memuat ulang halaman mengembalikan fokus ke puncak dan menghapus filter tabel pengguna.

- **Explanation (EN)**: Proper modal dialog accessibility moves focus in upon open, scopes Tab cycling while open (inert background), allows Escape dismissal, and restores focus directly to the original trigger button upon close.
- **Explanation (ID)**: Modal dialog yang aksesibel memindahkan fokus masuk saat terbuka, membatasi siklus Tab selama terbuka, menerima tombol Escape, lalu mengembalikan fokus tepat ke elemen pemicunya saat ditutup.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0034 — ux_a11y_wcag | L3 (Analyze / analytical)

- **EN Stem**: A collaborative document editor displays a toast saying "Draft saved" every 10 seconds using `role="alert"` (`aria-live="assertive"`). Screen-reader users report being interrupted mid-paragraph continuously. How should the component be corrected?
- **ID Stem**: Editor dokumen kolaboratif menampilkan toast "Draf tersimpan" setiap 10 detik memakai `role="alert"` (`aria-live="assertive"`). Pengguna pembaca layar mengeluh pembacaan paragraf mereka terus terpotong. Bagaimana komponen ini harus diperbaiki?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 4.1.3 Status Messages — Level AA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move keyboard focus programmatically onto the "Draft saved" toast every 10 seconds. | **ID:** Pindahkan fokus papan ketik secara programatik ke toast "Draf tersimpan" setiap 10 detik.
  - _Rationale EN_: Stealing focus interrupts typing and violates WCAG SC 3.2.2 On Input / 2.4.3 Focus Order.
  - _Rationale ID_: Merebut fokus ke toast merusak alur mengetik dan navigasi papan ketik.
- [   ] `opt_1`: **EN:** Remove ARIA live attributes from all error and status messages across the entire application. | **ID:** Hapus atribut ARIA live dari seluruh pesan kesalahan maupun status di seluruh aplikasi.
  - _Rationale EN_: Removing live regions altogether violates SC 4.1.3 Status Messages for dynamic updates.
  - _Rationale ID_: Menghapus seluruh live region melanggar SC 4.1.3 Status Messages.
- [   ] `opt_2`: **EN:** Set `aria-hidden="true"` on the document textarea while the "Draft saved" toast is visible. | **ID:** Pasang `aria-hidden="true"` pada area ketik dokumen selama toast "Draf tersimpan" tampil di layar.
  - _Rationale EN_: Hiding the active editor from the accessibility tree disrupts screen-reader editing.
  - _Rationale ID_: Menyembunyikan editor aktif dari pohon aksesibilitas mengacaukan penyuntingan pembaca layar.
- [KEY] `opt_3`: **EN:** Use `aria-live="polite"` (`role="status"`) for routine save confirmations, saving `assertive` solely for urgent error alerts. | **ID:** Gunakan `aria-live="polite"` (`role="status"`) untuk konfirmasi simpan rutin, serta simpan `assertive` untuk galat mendesak.
  - _Rationale EN_: Correct: Polite live regions wait for a natural pause in speech output instead of cutting off active reading.
  - _Rationale ID_: Benar: Region `polite` menunggu jeda alami pembaca layar tanpa memotong kalimat yang sedang dibacakan.

- **Explanation (EN)**: WCAG 2.2 SC 4.1.3 Status Messages is satisfied cleanly when non-critical confirmations ("Draft saved", "3 results filtered") use `role="status"` / `aria-live="polite"`, preserving flow while keeping updates perceivable.
- **Explanation (ID)**: WCAG 2.2 SC 4.1.3 terpenuhi dengan rapi bila konfirmasi rutin menggunakan `role="status"` atau `aria-live="polite"`, sehingga pembaruan terdengar tanpa menginterupsi pembacaan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0035 — ux_a11y_wcag | L1 (Remember / conceptual)

- **EN Stem**: During an accessibility code review, you see `<div class="cta" onClick={submitOrder}>Submit Order</div>`. Why is replacing it with a native `<button type="button">` superior to patching the `<div>` with custom attributes?
- **ID Stem**: Saat tinjauan kode aksesibilitas, Anda menemukan `<div class="cta" onClick={submitOrder}>Kirim Pesanan</div>`. Mengapa menggantinya dengan `<button type="button">` bawaan lebih unggul daripada menambal `<div>` dengan atribut manual?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 4.1.2 Name, Role, Value & Native HTML Semantics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Screen readers ignore CSS background colors applied to `<div>` elements unless converted to `<button>`. | **ID:** Pembaca layar mengabaikan warna latar CSS pada `<div>` kecuali diubah menjadi `<button>`.
  - _Rationale EN_: The issue with `<div>` is missing interactive role and keyboard operability, not CSS background rendering.
  - _Rationale ID_: Masalah `<div>` adalah ketiadaan peran interaktif dan operasi papan ketik, bukan warna latar.
- [   ] `opt_1`: **EN:** Using `<div>` with `onClick` is blocked from rendering by modern mobile browsers. | **ID:** Penggunaan `<div>` dengan `onClick` diblokir agar tidak tampil oleh peramban seluler modern.
  - _Rationale EN_: Browsers still render clickable `<div>` elements visually, which is why accessibility defects slip into production.
  - _Rationale ID_: Peramban tetap menampilkan `<div>` secara visual sehingga cacat aksesibilitas kerap lolos ke produksi.
- [KEY] `opt_2`: **EN:** Native `<button>` provides button role, Tab focus, and Enter/Space activation built in. | **ID:** Elemen `<button>` asli memberi peran tombol, fokus Tab, dan aktivasi Enter/Spasi.
  - _Rationale EN_: Correct: Native HTML controls guarantee consistent accessibility tree mapping and keyboard behavior across browsers and assistive tech.
  - _Rationale ID_: Benar: Kontrol HTML asli menjamin semantik tombol dan dukungan papan ketik bawaan tanpa skrip tambahan yang rapuh.
- [   ] `opt_3`: **EN:** Native `<button>` elements automatically calculate WCAG 4.5:1 color contrast in CSS. | **ID:** Elemen `<button>` bawaan otomatis menghitung rasio kontras warna WCAG 4,5:1 di dalam CSS.
  - _Rationale EN_: Color contrast still depends on author CSS token choices regardless of element tag.
  - _Rationale ID_: Kontras warna tetap bergantung pada token CSS penulis, bukan pada jenis tag HTML.

- **Explanation (EN)**: No ARIA is better than bad ARIA: native `<button>` gives built-in keyboard handling (Enter and Space), focusability, disabled state support, and screen-reader role announcement reliably.
- **Explanation (ID)**: Elemen HTML semantik bawaan seperti `<button>` langsung menyediakan dukungan Tab, Enter, Spasi, serta peran aksesibilitas tanpa menambal ulang perilaku standar secara manual.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0036 — ux_a11y_wcag | L2 (Apply / situational_judgment)

- **EN Stem**: A server-health table displays service status using only a 10px green circle for Healthy and a 10px red circle for Outage, with no text or icon variation. Why does this fail WCAG SC 1.4.1 Use of Color even if both colors exceed 3:1 contrast against white?
- **ID Stem**: Tabel kesehatan server menampilkan status layanan hanya memakai lingkaran hijau 10px untuk Sehat dan lingkaran merah 10px untuk Gangguan tanpa teks atau variasi ikon. Mengapa desain ini melanggar WCAG SC 1.4.1 Use of Color meskipun kedua warna memiliki kontras di atas 3:1 terhadap putih?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 1.4.1 Use of Color — Level A | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mouseover tooltips saying "Outage" satisfy SC 1.4.1. | **ID:** Tooltip sorot bertuliskan "Gangguan" sudah memenuhi SC 1.4.1.
  - _Rationale EN_: Hover-only tooltips fail touch users and SC 1.4.13 Content on Hover, leaving color as the initial cue.
  - _Rationale ID_: Tooltip hover tidak bekerja di layar sentuh dan gagal memberi pembeda langsung di layar.
- [KEY] `opt_1`: **EN:** Identical red and green dots fail color-blind users when hue is the sole cue. | **ID:** Titik merah dan hijau identik menyulitkan buta warna bila warna jadi satu-satunya sinyal.
  - _Rationale EN_: Correct: SC 1.4.1 requires pairing hue with non-color cues such as distinct shapes (checkmark vs triangle), patterns, or visible text.
  - _Rationale ID_: Benar: SC 1.4.1 mewajibkan pasangan petunjuk non-warna seperti bentuk ikon berbeda atau teks status yang terbaca.
- [   ] `opt_2`: **EN:** Circles smaller than 24px cannot be colored red or green under WCAG 2.2 Level AA. | **ID:** Lingkaran berukuran lebih kecil dari 24px dilarang diberi warna merah atau hijau dalam WCAG 2.2 Level AA.
  - _Rationale EN_: 24px applies to interactive target size (SC 2.5.8), not static status dots.
  - _Rationale ID_: Batas 24px berlaku untuk ukuran target kontrol interaktif (SC 2.5.8), bukan titik status statis.
- [   ] `opt_3`: **EN:** SC 1.4.1 requires every status table cell to reach 7:1 contrast between red and green hues directly. | **ID:** SC 1.4.1 mewajibkan setiap sel tabel status mencapai kontras 7:1 antara warna merah dan hijau secara langsung.
  - _Rationale EN_: Even high luminance contrast does not fix hue confusion; secondary non-color indicators are required.
  - _Rationale ID_: Kontras luminansi tinggi pun tetap tidak memadai bila hanya mengandalkan warna tanpa bentuk atau teks.

- **Explanation (EN)**: Roughly 8% of men have red-green color vision deficiency. Pairing status colors with distinct icons (circle check vs warning triangle) and concise text labels satisfies SC 1.4.1 for all users.
- **Explanation (ID)**: Sekitar 8% pria mengalami defisiensi penglihatan warna merah-hijau. Memadukan warna dengan bentuk ikon yang berbeda serta label teks singkat memenuhi SC 1.4.1.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0037 — ux_a11y_wcag | L4 (Evaluate / quantitative)

- **EN Stem**: A compact pagination toolbar renders 18x18 CSS px square page buttons separated by a 4px horizontal gap (`margin-right: 4px`). What is the center-to-center distance between adjacent buttons, and does this layout pass WCAG 2.2 SC 2.5.8 Target Size (Minimum)?
- **ID Stem**: Bilah paginasi ringkas menampilkan tombol halaman persegi 18x18 piksel CSS yang dipisahkan jarak horizontal 4px (`margin-right: 4px`). Berapa jarak pusat-ke-pusat antar-tombol bersebelahan, dan apakah tata letak ini lolos WCAG 2.2 SC 2.5.8 Target Size (Minimum)?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-WCAG22` — Web Content Accessibility Guidelines (WCAG) 2.2 — W3C Recommendation (Section: SC 2.5.8 Target Size (Minimum) — Spacing Exception | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 22px center-to-center — Fails SC 2.5.8 as 24px spacing circles overlap. | **ID:** 22px pusat-ke-pusat — Gagal SC 2.5.8 karena lingkaran 24px saling bertumpuk.
  - _Rationale EN_: Correct: Center distance = 18 + 4 = 22px (< 24px). A 24px circle (radius 12px) around button A extends 3px past its edge and overlaps button B’s 24px circle.
  - _Rationale ID_: Benar: Jarak pusat = 18 + 4 = 22px (< 24px). Lingkaran 24px (jari-jari 12px) melampaui tepi tombol dan memotong lingkaran tombol sebelah.
- [   ] `opt_1`: **EN:** 22px center-to-center — Passes SC 2.5.8 because 18px + 4px exceeds 20px. | **ID:** 22px pusat-ke-pusat — Lolos SC 2.5.8 karena 18px + 4px melebihi 20px.
  - _Rationale EN_: The WCAG 2.2 spacing diameter threshold is 24 CSS px, not 20 CSS px.
  - _Rationale ID_: Ambang diameter jarak pada WCAG 2.2 adalah 24 piksel CSS, bukan 20 piksel CSS.
- [   ] `opt_2`: **EN:** 26px center-to-center — Passes SC 2.5.8 with 2px margin to spare. | **ID:** 26px pusat-ke-pusat — Lolos SC 2.5.8 dengan sisa ruang 2px.
  - _Rationale EN_: 18 + 4 equals 22px; 26px would require an 8px gap (`18 + 8 = 26`).
  - _Rationale ID_: 18 + 4 sama dengan 22px; jarak 26px baru tercapai jika celah antartombol 8px.
- [   ] `opt_3`: **EN:** 18px center-to-center — Passes SC 2.5.8 because inline pagination links are exempt as block-level prose. | **ID:** 18px pusat-ke-pusat — Lolos SC 2.5.8 karena tombol paginasi sebaris dianggap teks paragraf biasa.
  - _Rationale EN_: The inline exception applies to links constrained by line-height inside running sentences of text, not UI pagination toolbars.
  - _Rationale ID_: Pengecualian sebaris hanya berlaku untuk tautan di dalam paragraf teks, bukan bilah alat paginasi.

- **Explanation (EN)**: For two adjacent 18x18px buttons with a 4px gap, center-to-center distance is 18/2 + 4 + 18/2 = 22px. Because each 24px spacing circle has radius 12px, two adjacent circles need at least 24px center spacing (or an 18px button needs >= 6px gap, wait: 18/2 + 12 = 21px vs 24px? Actually SC 2.5.8 states the 24px circle centered on an undersized target must not intersect another target OR the 24px circle of any other undersized target! Since both are undersized, center-to-center must be >= 12 + 12 = 24px, so gap >= 6px).
- **Explanation (ID)**: Untuk dua tombol 18x18px bersebelahan dengan jarak 4px, jarak pusat ke pusat adalah 18 + 4 = 22px. Karena masing-masing target kurang dari 24px dan lingkaran jarak 24px berjari-jari 12px tidak boleh saling memotong, jarak pusat minimal harus 24px (celah minimal 6px).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0038 — ux_a11y_wcag | L2 (Evaluate / conceptual)

- **EN Stem**: Before launch, a product team runs an automated accessibility scanner (such as axe-core) on its checkout page, gets "0 critical errors", and declares full WCAG 2.2 AA compliance. Why is this conclusion premature?
- **ID Stem**: Sebelum rilis, tim produk menjalankan pemindai aksesibilitas otomatis (seperti axe-core) pada halaman pembayaran, memperoleh "0 galat kritis", lalu menyatakan patuh penuh WCAG 2.2 AA. Mengapa kesimpulan ini terlalu dini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Conformance Evaluation — Combining Automated Checks & Human Review | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Automated accessibility scanners cannot detect missing `alt` attributes or invalid color contrast ratios. | **ID:** Pemindai aksesibilitas otomatis tidak dapat mendeteksi atribut `alt` yang hilang maupun rasio kontras warna yang gagal.
  - _Rationale EN_: Missing `alt` attributes and static CSS contrast are precisely the checks automated tools catch well.
  - _Rationale ID_: Atribut `alt` yang kosong dan rasio kontras CSS statis justru termasuk temuan andalan pemindai otomatis.
- [   ] `opt_1`: **EN:** WCAG 2.2 legally requires every web page to pass automated scans with zero JavaScript frameworks. | **ID:** WCAG 2.2 mewajibkan setiap halaman web lulus pemindaian otomatis tanpa memakai kerangka kerja JavaScript.
  - _Rationale EN_: WCAG is technology-agnostic and permits JavaScript frameworks when semantics and focus are handled properly.
  - _Rationale ID_: WCAG bersifat netral teknologi dan mengizinkan JavaScript selama semantik serta fokus dikelola benar.
- [   ] `opt_2`: **EN:** Automated tools only evaluate desktop viewports and cannot inspect mobile DOM trees. | **ID:** Alat otomatis hanya memeriksa tampilan desktop dan tidak dapat memindai pohon DOM seluler.
  - _Rationale EN_: Automated engines can run at mobile viewport widths too; the limitation is semantic and experiential judgment.
  - _Rationale ID_: Alat otomatis dapat dijalankan pada ukuran layar seluler; batasannya adalah penilaian makna dan alur kerja.
- [KEY] `opt_3`: **EN:** Automated scanners check DOM rules but miss focus order, meaningful alt text, keyboard traps, and live-region clarity. | **ID:** Pemindai otomatis memeriksa aturan DOM dasar namun melewatkan urutan fokus, ketepatan alt, jebakan keyboard, dan kejelasan suara.
  - _Rationale EN_: Correct: Manual keyboard walkthroughs and screen-reader testing are essential alongside automated checks to verify real usability.
  - _Rationale ID_: Benar: Uji manual papan ketik dan pembaca layar wajib melengkapi pemindai otomatis untuk memastikan kegunaan nyata.

- **Explanation (EN)**: Automated tools cannot judge whether `alt="image12.jpg"` actually describes a chart, whether a sticky header obscures focus on Tab, or whether a screen reader hears meaningful toast updates. Combine automation with manual keyboard and AT testing.
- **Explanation (ID)**: Alat otomatis tidak bisa menilai apakah teks alt bermakna, apakah header tempel menutupi fokus saat menekan Tab, atau apakah pengumuman pembaca layar jelas. Gabungkan otomasi dengan uji manual.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0039 — ux_validation | L2 (Apply / situational_judgment)

- **EN Stem**: A hospital software team wants to test an early mid-fidelity Figma prototype for ICU shift handoffs, where nurses frequently pause over unfamiliar abbreviations. Which study format gives the deepest diagnostic clarity?
- **ID Stem**: Tim perangkat lunak rumah sakit ingin menguji prototipe Figma tingkat menengah untuk serah terima jaga ICU, yang membuat perawat sering berhenti saat menemui singkatan asing. Format studi mana yang memberi kejelasan diagnostik terdalam?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Usability Evaluation — Facilitated Observation & Domain Context | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** An automated lighthouse performance audit measuring Time to First Byte on the prototype link. | **ID:** Audit performa Lighthouse otomatis untuk mengukur Time to First Byte pada tautan prototipe.
  - _Rationale EN_: Network speed metrics do not evaluate clinical terminology comprehension or handoff safety.
  - _Rationale ID_: Metrik kecepatan jaringan tidak menguji pemahaman istilah klinis maupun keselamatan serah terima.
- [   ] `opt_1`: **EN:** A post-launch NPS email asking hospital directors to rate vendor onboarding. | **ID:** Surel NPS pasca-rilis yang meminta direktur rumah sakit menilai proses pengadaan vendor.
  - _Rationale EN_: Executive vendor satisfaction scores miss nurse-level usability defects prior to launch.
  - _Rationale ID_: Skor kepuasan eksekutif tidak mendeteksi cacat kegunaan di tingkat perawat sebelum rilis.
- [KEY] `opt_2`: **EN:** Moderated think-aloud sessions to probe pauses and handle prototype gaps live. | **ID:** Sesi think-aloud bermoderator untuk menggali jeda dan menangani batas prototipe.
  - _Rationale EN_: Correct: Moderated sessions uncover the "why" behind pauses and let researchers observe domain terminology friction safely.
  - _Rationale ID_: Benar: Sesi bermoderator menggali alasan di balik keraguan dan menjaga kelancaran saat prototipe belum sepenuhnya interaktif.
- [   ] `opt_3`: **EN:** Unmoderated 100-person crowd-panel benchmark without screen recording or follow-up questions. | **ID:** Tolok ukur panel daring 100 orang tanpa moderator, tanpa rekaman layar, dan tanpa pertanyaan lanjutan.
  - _Rationale EN_: Unmoderated general panels lack ICU nursing context and fail when an early prototype hits dead links.
  - _Rationale ID_: Panel umum tanpa moderator tidak memahami konteks keperawatan ICU dan gagal menafsirkan keraguan.

- **Explanation (EN)**: Moderated usability testing shines for complex domain workflows, early non-exhaustive prototypes, and assistive-technology evaluations where live observation and neutral follow-up probing are critical.
- **Explanation (ID)**: Uji kegunaan bermoderator unggul untuk alur kerja kompleks, prototipe awal yang belum lengkap, serta evaluasi teknologi bantu karena fasilitator dapat mengamati dan bertanya netral secara langsung.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0040 — ux_validation | L2 (Apply / situational_judgment)

- **EN Stem**: Forty seconds into a usability task, a participant hovers over a menu, turns to the moderator, and asks, "Is the Export button inside Reports?" Which response preserves test validity?
- **ID Stem**: Empat puluh detik dalam tugas uji kegunaan, seorang partisipan mengarahkan kursor ke sebuah menu lalu bertanya kepada moderator, "Apakah tombol Ekspor ada di dalam menu Laporan?" Tanggapan mana yang menjaga validitas pengujian?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Usability Testing Protocol — Unbiased Facilitation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Immediately terminate the recording and mark the entire participant unusable. | **ID:** Hentikan rekaman seketika dan tandai seluruh sesi partisipan tidak layak pakai.
  - _Rationale EN_: Hesitation and questions are valuable diagnostic signals, not reasons to discard the session.
  - _Rationale ID_: Keraguan dan pertanyaan partisipan justru menjadi sinyal temuan yang berharga.
- [KEY] `opt_1`: **EN:** Respond neutrally: "What do you expect to find there, and what would you try next on your own?" | **ID:** Jawab secara netral: "Menurut Anda apa yang biasanya ada di sana, dan langkah apa yang akan Anda coba sendiri?"
  - _Rationale EN_: Correct: Reflecting the question uncovers the user’s mental model without confirming or rescuing the path.
  - _Rationale ID_: Benar: Memantulkan pertanyaan mengungkap model mental pengguna tanpa memberi bocoran atau arahan.
- [   ] `opt_2`: **EN:** Reply "Yes, click Reports then click the gear icon at the bottom right" to keep the session moving quickly. | **ID:** Jawab "Ya, klik Laporan lalu klik ikon roda gigi di kanan bawah" agar sesi cepat selesai.
  - _Rationale EN_: Coaching the user invalidates task success and conceals a genuine findability failure.
  - _Rationale ID_: Membimbing partisipan memalsukan keberhasilan tugas dan menutupi cacat keterlihatan fitur.
- [   ] `opt_3`: **EN:** Say "Actually our designers moved Export under Settings yesterday because users complained." | **ID:** Katakan "Sebenarnya kemarin desainer memindahkan Ekspor ke Pengaturan karena banyak pengguna mengeluh."
  - _Rationale EN_: Defending or explaining design choices biases all subsequent tasks in the session.
  - _Rationale ID_: Membela atau menjelaskan alasan desain merusak objektivitas partisipan pada tugas berikutnya.

- **Explanation (EN)**: Think-aloud moderation requires neutral echoing ("What are you looking for right now?"). Rescuing users inflates task completion rates and hides exact navigation dead ends.
- **Explanation (ID)**: Moderasi think-aloud menuntut respons pantulan netral. Membantu partisipan menaikkan skor keberhasilan secara semu dan menyembunyikan titik buntu navigasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0041 — ux_validation | L2 (Apply / quantitative)

- **EN Stem**: A participant completes the 10-item System Usability Scale (1–5 scale). Their odd-numbered positive items (Q1, Q3, Q5, Q7, Q9) score `[4, 5, 4, 4, 5]` and their even-numbered negative items (Q2, Q4, Q6, Q8, Q10) score `[2, 1, 2, 2, 1]`. What is this participant’s exact SUS score?
- **ID Stem**: Seorang partisipan mengisi 10 butir System Usability Scale (skala 1–5). Butir ganjil positif (Q1, Q3, Q5, Q7, Q9) bernilai `[4, 5, 4, 4, 5]` dan butir genap negatif (Q2, Q4, Q6, Q8, Q10) bernilai `[2, 1, 2, 2, 1]`. Berapa skor SUS tepat partisipan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Usability Metrics — Perceived Usability & Composite Scoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 85.0 | **ID:** 85,0
  - _Rationale EN_: Correct: Odd contributions = (4-1)+(5-1)+(4-1)+(4-1)+(5-1) = 3+4+3+3+4 = 17; Even contributions = (5-2)+(5-1)+(5-2)+(5-2)+(5-1) = 3+4+3+3+4 = 17; Total = (17 + 17) * 2.5 = 85.0.
  - _Rationale ID_: Benar: Kontribusi ganjil = 3+4+3+3+4 = 17; Kontribusi genap = 3+4+3+3+4 = 17; Total = (17 + 17) * 2,5 = 85,0.
- [   ] `opt_1`: **EN:** 75.0 | **ID:** 75,0
  - _Rationale EN_: 75.0 results from summing all raw items (22 + 8 = 30) and multiplying by 2.5 without inverting negative items.
  - _Rationale ID_: 75,0 berasal dari penjumlahan mentah (22 + 8 = 30) dikali 2,5 tanpa membalik skor item genap.
- [   ] `opt_2`: **EN:** 68.0 | **ID:** 68,0
  - _Rationale EN_: 68.0 is the historical industry average SUS benchmark, not this participant’s calculated score.
  - _Rationale ID_: 68,0 adalah patokan rata-rata industri SUS, bukan hasil perhitungan responden ini.
- [   ] `opt_3`: **EN:** 92.5 | **ID:** 92,5
  - _Rationale EN_: 92.5 corresponds to a contribution sum of 37, whereas this respondent scored 34 * 2.5 = 85.0.
  - _Rationale ID_: 92,5 setara total kontribusi 37, sedangkan responden ini memiliki jumlah kontribusi 34 * 2,5 = 85,0.

- **Explanation (EN)**: For SUS, subtract 1 from each odd item (`22 - 5 = 17`) and subtract each even item from 5 (`25 - 8 = 17`), then multiply the combined sum (`34`) by `2.5` to place the score on a 0–100 scale (`85.0`).
- **Explanation (ID)**: Pada SUS, kurangi 1 dari setiap item ganjil (`22 - 5 = 17`) dan kurangkan setiap item genap dari 5 (`25 - 8 = 17`), lalu kalikan jumlahnya (`34`) dengan `2,5` untuk memperoleh skor `85,0` pada rentang 0–100.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0042 — ux_validation | L4 (Evaluate / short_case)

- **EN Stem**: After a visual redesign, a tax-reporting portal earns a mean SUS score of 79 (well above the 68 benchmark), yet 7 out of 18 test participants fail to locate and submit the final declaration button. How should the UX lead report readiness?
- **ID Stem**: Setelah desain ulang visual, portal pelaporan pajak meraih skor rata-rata SUS 79 (jauh di atas patokan 68), namun 7 dari 18 partisipan uji gagal menemukan dan mengirim tombol deklarasi akhir. Bagaimana pimpinan UX melaporkan kesiapan rilis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Effectiveness & Satisfaction — Triangulating Behavioral vs Attitudinal Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Approve launch immediately because any SUS above 75 proves usability risk has been resolved. | **ID:** Setujui rilis seketika karena skor SUS di atas 75 membuktikan seluruh risiko kegunaan telah teratasi.
  - _Rationale EN_: Ignoring a 39% core submission failure based on a single attitude score invites massive post-launch support collapse.
  - _Rationale ID_: Mengabaikan kegagalan tugas inti 39% karena skor sikap memicu lonjakan keluhan pengguna setelah rilis.
- [   ] `opt_1`: **EN:** Drop the 7 failed participants from the task metric so objective success aligns with the 79 SUS score. | **ID:** Keluarkan 7 partisipan yang gagal dari metrik tugas agar angka keberhasilan selaras dengan skor SUS 79.
  - _Rationale EN_: Trimming failing users falsifies usability benchmarks and hides severe defects.
  - _Rationale ID_: Menghapus partisipan yang gagal memalsukan hasil tolok ukur dan menyembunyikan cacat kritis.
- [   ] `opt_2`: **EN:** Replace task completion testing in future sprints with a shorter 3-question SUS poll. | **ID:** Ganti pengujian penyelesaian tugas pada sprint mendatang dengan jajak pendapat SUS ringkas 3 pertanyaan.
  - _Rationale EN_: Truncating SUS breaks validated scoring and dropping task metrics eliminates behavioral verification.
  - _Rationale ID_: Memotong butir SUS merusak validitas instrumen dan meniadakan pengukuran keberhasilan perilaku.
- [KEY] `opt_3`: **EN:** Flag a release blocker on the submission flow; high SUS cannot excuse 39% task failure. | **ID:** Tandai pemblokir rilis pada alur kirim; skor SUS tinggi tidak meniadakan gagal tugas 39%.
  - _Rationale EN_: Correct: Effectiveness (task completion) and perceived usability (SUS) measure distinct dimensions; aesthetic goodwill can buoy SUS even when critical tasks break.
  - _Rationale ID_: Benar: Efektivitas penyelesaian tugas dan persepsi kegunaan mengukur dimensi berbeda; tampilan rapi tidak menggantikan keberhasilan alur inti.

- **Explanation (EN)**: Perceived usability (SUS) often reflects polish and early-step smoothness, whereas task completion measures actual goal attainment. Critical task failures always block readiness regardless of attitudinal scores.
- **Explanation (ID)**: Skor SUS mencerminkan persepsi keseluruhan, sementara tingkat penyelesaian tugas mengukur pencapaian tujuan nyata. Kegagalan tinggi pada tugas utama tetap harus diperbaiki sebelum rilis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0043 — ux_validation | L2 (Apply / quantitative)

- **EN Stem**: In an unmoderated benchmark (`n = 20`), 16 participants successfully complete a mobile insurance renewal task (`80%` raw completion). Using the Adjusted-Wald 95% confidence interval (`z = 1.96`, adding 2 successes and 2 failures so `n_adj = 24`), what is the adjusted proportion `p_adj` and approximate 95% interval?
- **ID Stem**: Dalam tolok ukur tanpa moderator (`n = 20`), 16 partisipan berhasil menyelesaikan tugas perpanjangan polis seluler (`80%` mentah). Memakai interval kepercayaan 95% Adjusted-Wald (`z = 1,96`, menambah 2 sukses dan 2 gagal sehingga `n_adj = 24`), berapa proporsi terajuste `p_adj` dan rentang 95% kira-kiranya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Quantitative Benchmarking — Confidence Bounds on Small Samples | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** p_adj = 75.0%; 95% CI is approximately 68.5% to 81.5%. | **ID:** p_adj = 75,0%; rentang CI 95% kira-kira 68,5% hingga 81,5%.
  - _Rationale EN_: 6.5% margin underestimates the standard error by failing to multiply by `z = 1.96` or using too large an `n`.
  - _Rationale ID_: Margin 6,5% terlalu sempit untuk n = 20 pada tingkat kepercayaan 95%.
- [   ] `opt_1`: **EN:** p_adj = 83.3%; 95% CI is approximately 66.0% to 100.0%. | **ID:** p_adj = 83,3%; rentang CI 95% kira-kira 66,0% hingga 100,0%.
  - _Rationale EN_: 83.3% (20/24) adds 4 successes instead of 2 successes and 2 failures.
  - _Rationale ID_: 83,3% (20/24) menambahkan 4 sukses alih-alih 2 sukses dan 2 gagal.
- [KEY] `opt_2`: **EN:** p_adj = 75.0%; 95% CI is approximately 57.7% to 92.3%. | **ID:** p_adj = 75,0%; rentang CI 95% kira-kira 57,7% hingga 92,3%.
  - _Rationale EN_: Correct: p_adj = (16+2)/(20+4) = 18/24 = 0.75; SE = sqrt(0.75*0.25/24) = 0.0884; margin = 1.96*0.0884 = 0.1732 -> 57.7% to 92.3%.
  - _Rationale ID_: Benar: p_adj = (16+2)/(20+4) = 18/24 = 0,75; SE = sqrt(0,75*0,25/24) = 0,0884; margin = 1,96*0,0884 = 17,3% -> 57,7% hingga 92,3%.
- [   ] `opt_3`: **EN:** p_adj = 80.0%; 95% CI is approximately 76.0% to 84.0%. | **ID:** p_adj = 80,0%; rentang CI 95% kira-kira 76,0% hingga 84,0%.
  - _Rationale EN_: 80% uses unadjusted p and a +/-4% margin that falsely assumes a sample of roughly 400 users, not 20.
  - _Rationale ID_: 80% memakai proporsi mentah dan margin +/-4% yang keliru karena n = 20 memiliki lebar ketidakpastian jauh lebih besar.

- **Explanation (EN)**: Small usability samples have wide uncertainty. Adjusted-Wald (`(x + 2)/(n + 4)`) prevents optimistic collapse near 0% or 100%, giving `p_adj = 18/24 = 75%` and `+/- 17.3%` (`57.7%–92.3%`)—warning teams not to over-interpret small percentage swings.
- **Explanation (ID)**: Sampel uji kegunaan berukuran kecil memiliki rentang ketidakpastian lebar. Metode Adjusted-Wald menghasilkan `p_adj = 75%` dengan margin `+/- 17,3%` (`57,7%–92,3%`), mencegah tim salah menyimpulkan selisih kecil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0044 — ux_validation | L3 (Analyze / analytical)

- **EN Stem**: Nine participants complete an expense approval task in `[22s, 24s, 25s, 28s, 30s, 31s, 34s, 36s, 420s]` because the ninth user paused to answer a phone call while recording. Which summary choice best represents typical task efficiency?
- **ID Stem**: Sembilan partisipan menyelesaikan tugas persetujuan biaya dalam `[22d, 24d, 25d, 28d, 30d, 31d, 34d, 36d, 420d]` karena partisipan kesembilan sempat mengangkat telepon di tengah sesi. Pilihan ringkasan mana yang paling akurat menggambarkan efisiensi tugas tipikal?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Efficiency Metrics — Interpreting Time-on-Task Distributions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assume shorter time-on-task is always superior even on legal consent screens users are meant to read. | **ID:** Anggap waktu tersingkat selalu lebih unggul meskipun pada layar persetujuan hukum yang seharusnya dibaca pengguna.
  - _Rationale EN_: On high-stakes consent or financial review screens, ultra-fast times can indicate blind clicking rather than comprehension.
  - _Rationale ID_: Pada layar persetujuan penting, waktu terlalu singkat bisa menandakan pengguna mengeklik tanpa membaca.
- [KEY] `opt_1`: **EN:** Report the median (30s) or geometric mean alongside noting the interrupted outlier separately. | **ID:** Laporkan median (30d) atau rata-rata geometrik sambil mencatat pencilan gangguan tersebut secara terpisah.
  - _Rationale EN_: Correct: Time-on-task is right-skewed; median/geometric mean resists single extreme outliers while preserving honest reporting.
  - _Rationale ID_: Benar: Waktu penyelesaian miring ke kanan; median atau rata-rata geometrik tahan terhadap satu pencilan ekstrem sekaligus menjaga transparansi catatan.
- [   ] `opt_2`: **EN:** Report only the arithmetic mean (72.2s) and redesign the whole approval workflow around a 72-second delay. | **ID:** Laporkan hanya rata-rata aritmetika (72,2d) lalu desain ulang seluruh alur persetujuan seolah rata-rata memakan 72 detik.
  - _Rationale EN_: Arithmetic mean is distorted heavily by the single 420s interruption (more than double every normal user’s time).
  - _Rationale ID_: Rata-rata aritmetika terdistorsi tajam oleh satu gangguan 420 detik hingga melebihi dua kali lipat waktu normal.
- [   ] `opt_3`: **EN:** Include failed tasks as 0 seconds so the average time looks faster for executive sponsors. | **ID:** Masukkan tugas yang gagal sebagai 0 detik agar rata-rata waktu tampak lebih cepat di laporan manajemen.
  - _Rationale EN_: Counting fast abandonments as zero seconds falsely rewards broken flows.
  - _Rationale ID_: Menghitung penghentian tugas yang cepat sebagai 0 detik memberi penghargaan palsu pada alur bermasalah.

- **Explanation (EN)**: Because task times cannot fall below zero and have long right tails, arithmetic means overestimate typical duration. Reporting median (30s) or geometric mean on successful tasks—plus transparently documenting external interruptions—keeps analysis rigorous.
- **Explanation (ID)**: Karena waktu tugas memiliki batas bawah nol dan ekor panjang ke kanan, rata-rata aritmetika membesar-besarkan durasi tipikal. Median atau rata-rata geometrik memberi tolok ukur efisiensi yang jauh lebih jujur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0045 — ux_validation | L2 (Apply / quantitative)

- **EN Stem**: Out of 10,000 users starting digital bank KYC: 9,000 pass Step 1 (Phone OTP), 5,400 pass Step 2 (ID Photo Upload), 4,860 pass Step 3 (Liveness Selfie), and 4,374 complete Step 4 (PIN Setup). Which step has the largest relative drop-off rate, and what is the overall end-to-end completion rate?
- **ID Stem**: Dari 10.000 pengguna yang memulai KYC bank digital: 9.000 lolos Langkah 1 (OTP Ponsel), 5.400 lolos Langkah 2 (Unggah Foto KTP), 4.860 lolos Langkah 3 (Swafoto Liveness), dan 4.374 menuntaskan Langkah 4 (Atur PIN). Langkah mana yang memiliki laju gugur relatif terbesar, dan berapa tingkat penyelesaian ujung-ke-ujung?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Funnel Telemetry — Isolating Step-Level Friction | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Step 2 (ID Photo Upload) loses 40% of entrants; overall completion is 43.74%. | **ID:** Langkah 2 (Unggah Foto KTP) kehilangan 40% peserta; penyelesaian total 43,74%.
  - _Rationale EN_: Correct: Step 1 drops 10% (1,000/10,000), Step 2 drops 40% (3,600/9,000), Step 3 drops 10% (540/5,400), Step 4 drops 10% (486/4,860); overall = 4,374/10,000 = 43.74%.
  - _Rationale ID_: Benar: Langkah 1 gugur 10%, Langkah 2 gugur 40% (3.600/9.000), Langkah 3 gugur 10%, Langkah 4 gugur 10%; total akhir = 4.374/10.000 = 43,74%.
- [   ] `opt_1`: **EN:** Step 2 loses 36% of entrants; overall completion is 48.60%. | **ID:** Langkah 2 kehilangan 36% peserta; penyelesaian total 48,60%.
  - _Rationale EN_: 36% (3,600/10,000) divides Step 2 drop-off by initial starters rather than the 9,000 entrants who reached Step 2, and 48.60% ignores Step 4.
  - _Rationale ID_: 36% membagi kehilangan Langkah 2 dengan 10.000 pendaftar awal, bukan 9.000 pengguna yang masuk Langkah 2.
- [   ] `opt_2`: **EN:** Step 4 (PIN Setup) loses 56.26% of entrants; overall completion is 43.74%. | **ID:** Langkah 4 (Atur PIN) kehilangan 56,26% peserta; penyelesaian total 43,74%.
  - _Rationale EN_: 56.26% is cumulative total attrition across all four steps, whereas Step 4 itself loses only 10% (486/4,860).
  - _Rationale ID_: 56,26% adalah akumulasi gugur seluruh alur, sedangkan Langkah 4 sendiri hanya kehilangan 10%.
- [   ] `opt_3`: **EN:** Step 3 (Liveness Selfie) loses 40% of entrants; overall completion is 54.00%. | **ID:** Langkah 3 (Swafoto Liveness) kehilangan 40% peserta; penyelesaian total 54,00%.
  - _Rationale EN_: Step 3 loses 540 of 5,400 (10%), whereas Step 2 loses 3,600 of 9,000 (40%).
  - _Rationale ID_: Langkah 3 kehilangan 10% (540/5.400), sedangkan kehilangan 40% terjadi pada Langkah 2.

- **Explanation (EN)**: Calculating conditional step drop-off (`3,600 / 9,000 = 40%`) pinpoints Step 2 (ID Photo Upload) as the clear bottleneck—four times worse than the 10% loss at Steps 1, 3, and 4—while end-to-end completion is `4,374 / 10,000 = 43.74%`.
- **Explanation (ID)**: Menghitung laju gugur kondisional per langkah (`3.600 / 9.000 = 40%`) menunjukkan Langkah 2 sebagai sumbatan terbesar dibanding 10% pada langkah lain, dengan penyelesaian total `43,74%`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0046 — ux_validation | L4 (Evaluate / situational_judgment)

- **EN Stem**: After usability testing a B2B procurement portal, you have two defects: (A) an inconsistent corner radius on the profile avatar noticed by the VP, and (B) a hidden "Apply Tax Exemption" toggle inside a collapsed accordion that causes 45% of buyers to abandon checkout. Which triage framework justifies fixing Defect B first?
- **ID Stem**: Seusai uji kegunaan portal pengadaan B2B, terdapat dua temuan: (A) radius sudut avatar profil yang kurang seragam menurut Wakil Presiden, dan (B) sakelar "Terapkan Bebas Pajak" tersembunyi di akordeon tertutup yang memicu 45% pembeli membatalkan pesanan. Kerangka triase mana yang membuktikan cacat B harus diprioritaskan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Issue Prioritization — Impact & Recovery Severity Criteria | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rank defects strictly by the title of the executive requester. | **ID:** Urutkan perbaikan semata menurut jabatan eksekutif pengusul.
  - _Rationale EN_: HiPPO prioritization wastes sprint capacity on cosmetic tweaks while conversion bleeds.
  - _Rationale ID_: Prioritas berbasis jabatan mengorbankan konversi nyata demi polesan kosmetik.
- [   ] `opt_1`: **EN:** Batch fixes by alphabetical component name (`Avatar` before `CheckoutAccordion`) across engineering teams. | **ID:** Kelompokkan perbaikan berdasarkan urutan abjad nama komponen (`Avatar` sebelum `CheckoutAccordion`).
  - _Rationale EN_: Alphabetical sorting ignores user harm and revenue impact completely.
  - _Rationale ID_: Pengurutan abjad mengabaikan dampak nyata terhadap pengguna dan bisnis.
- [   ] `opt_2`: **EN:** Defer both fixes until an annual redesign so Sprint velocity metrics stay predictable. | **ID:** Tunda kedua perbaikan hingga perancangan ulang tahunan agar metrik kecepatan sprint tetap terjaga.
  - _Rationale EN_: Leaving a 45% checkout abandonment defect live for months causes severe avoidable business and user harm.
  - _Rationale ID_: Membiarkan cacat pembatalan 45% tetap aktif berbulan-bulan merugikan pengguna sekaligus bisnis.
- [KEY] `opt_3`: **EN:** Rank defects by Impact, Frequency, and Persistence to prioritize critical blockers. | **ID:** Urutkan temuan memakai Dampak, Frekuensi, dan Persistensi demi mendahulukan pemblokir.
  - _Rationale EN_: Correct: Impact x Frequency x Persistence gives product and engineering an objective severity rubric.
  - _Rationale ID_: Benar: Kombinasi Dampak, Frekuensi, dan Persistensi memberi matriks keparahan objektif bagi tim produk.

- **Explanation (EN)**: Evaluating usability issues across Impact (does it block completion?), Frequency (how many users hit it?), and Persistence (can users recover?) converts subjective design debates into evidence-backed sprint priorities.
- **Explanation (ID)**: Menilai temuan lewat Dampak, Frekuensi, dan Persistensi (apakah pengguna bisa pulih sendiri?) mengubah perdebatan selera menjadi prioritas perbaikan berbasis bukti.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0047 — ux_validation | L4 (Evaluate / analytical)

- **EN Stem**: A streaming service lets users subscribe in two mobile taps, yet hides "Cancel Subscription" behind four nested menus and forces subscribers to call a phone line open only on weekdays—plus shows "No thanks, I hate saving money" on promo opt-outs. Which ethical UX violations are present?
- **ID Stem**: Layanan streaming memungkinkan pelanggan berlangganan dalam dua ketukan seluler, namun menyembunyikan "Batalkan Langganan" di balik empat menu bertingkat dan mewajibkan telepon ke pusat panggilan hari kerja—disertai tombol "Tidak, saya benci berhemat". Pelanggaran etika UX apa yang terjadi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Ethical Interaction Design — Avoiding Deceptive Patterns | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Redundant entry mitigation paired with helpful contextual microcopy. | **ID:** Mitigasi pengisian berulang yang dipadukan dengan mikrokopi kontekstual yang membantu.
  - _Rationale EN_: Mocking users on opt-out buttons and forcing phone cancellation increase friction intentionally.
  - _Rationale ID_: Mengejek pilihan pengguna dan memaksa panggilan telepon justru sengaja menaikkan hambatan.
- [   ] `opt_1`: **EN:** Symmetric choice architecture compliant with consumer transparency standards. | **ID:** Arsitektur pilihan simetris yang patuh terhadap standar transparansi konsumen.
  - _Rationale EN_: Symmetric choice requires making cancellation and opt-out equally direct and respectful as signup.
  - _Rationale ID_: Pilihan simetris menuntut pembatalan semudah pendaftaran dengan bahasa netral.
- [KEY] `opt_2`: **EN:** Obstruction / Roach Motel (asymmetric cancellation friction) paired with confirmshaming copy. | **ID:** Obstruction / Roach Motel (hambatan pembatalan asimetris) yang dipadukan dengan teks confirmshaming.
  - _Rationale EN_: Correct: Easy entry with obstructed exit is a Roach Motel pattern, and guilt-inducing opt-out wording is confirmshaming.
  - _Rationale ID_: Benar: Kemudahan masuk yang dibalas kesulitan keluar adalah pola Roach Motel, sedangkan kalimat menyindir adalah confirmshaming.
- [   ] `opt_3`: **EN:** Progressive disclosure paired with WCAG 2.2 Accessible Authentication safeguards. | **ID:** Progressive disclosure yang dipadukan dengan pengamanan Accessible Authentication WCAG 2.2.
  - _Rationale EN_: Progressive disclosure simplifies complexity helpfully; hiding cancellation behind phone-only barriers is deceptive obstruction.
  - _Rationale ID_: Progressive disclosure membantu kejelasan, bukan mempersulit pembatalan secara sepihak.

- **Explanation (EN)**: Ethical product design enforces symmetry: if signup takes two online taps, cancellation must also be self-serve online with clear, neutral language—avoiding Roach Motels, confirmshaming, pre-checked add-ons, and hidden fees.
- **Explanation (ID)**: Desain produk beretika menerapkan prinsip simetri: jika mendaftar cukup dua ketukan daring, pembatalan juga harus tersedia mandiri secara daring dengan bahasa netral bebas manipulasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0048 — ux_validation | L2 (Synthesize / conceptual)

- **EN Stem**: After streamlining a utility bill-payment flow from five screens down to two screens, a PM worries that total pageviews dropped by 45% and calls the redesign a regression. Using the HEART framework (Goals-Signals-Metrics), how should the UX team reframe success?
- **ID Stem**: Setelah meringkas alur bayar tagihan dari lima layar menjadi dua layar, seorang manajer produk khawatir karena jumlah pageview turun 45% dan menganggap desain ulang gagal. Menggunakan kerangka HEART (Goals-Signals-Metrics), bagaimana tim UX meluruskan ukuran keberhasilannya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Outcome Measurement — Aligning Metrics to User Task Goals | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Track Engagement by counting Help FAQ clicks during errors. | **ID:** Ukur Engagement lewat jumlah klik FAQ Bantuan saat gagal.
  - _Rationale EN_: Help clicks during checkout indicate confusion, not healthy engagement.
  - _Rationale ID_: Klik menu bantuan saat pembayaran menandakan kebingungan, bukan keterlibatan positif.
- [KEY] `opt_1`: **EN:** Track Task Success and retries, since fewer screens naturally lower pageviews. | **ID:** Ukur Task Success dan ulangan, karena alur ringkas wajar menurunkan pageview.
  - _Rationale EN_: Correct: Utility flows succeed by reducing unnecessary screens; measuring Goal-aligned Task Success prevents vanity-metric misreads.
  - _Rationale ID_: Benar: Alur utilitas berhasil bila memangkas langkah tak perlu; metrik Task Success sesuai tujuan mencegah salah baca metrik semu.
- [   ] `opt_2`: **EN:** Re-insert three interstitial confirmation screens so total pageviews climb back to pre-redesign levels. | **ID:** Sisipkan kembali tiga layar konfirmasi tambahan agar total pageview kembali setinggi sebelum desain ulang.
  - _Rationale EN_: Inflating pageviews by re-adding friction degrades real Task Success and user satisfaction.
  - _Rationale ID_: Menambah layar sisipan demi mendongkrak pageview merusak keberhasilan tugas dan kepuasan pengguna.
- [   ] `opt_3`: **EN:** Switch exclusively to Happiness (annual brand awareness survey) and stop tracking behavioral payment completion. | **ID:** Beralih sepenuhnya ke metrik Happiness (survei kesadaran merek tahunan) dan hentikan pelacakan penyelesaian pembayaran.
  - _Rationale EN_: Dropping behavioral Task Success leaves the team blind to conversion and error rates.
  - _Rationale ID_: Menghentikan pelacakan Task Success membuat tim buta terhadap keberhasilan pembayaran nyata.

- **Explanation (EN)**: In HEART, selecting metrics without first stating the Goal leads to optimizing the wrong signal. When streamlining a transactional flow, fewer pageviews paired with higher completion and lower error rates proves success.
- **Explanation (ID)**: Dalam kerangka HEART, menentukan metrik tanpa menetapkan Tujuan (Goal) memicu kesalahan tafsir. Pada alur transaksi yang diringkas, turunnya pageview yang disertai naiknya penyelesaian pembayaran membuktikan peningkatan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0049 — ux_validation | L4 (Evaluate / situational_judgment)

- **EN Stem**: A rail booking site passes every technical WCAG 2.2 AA checklist item during QA, yet a blind NVDA user invited to a moderated test takes 8 minutes just to compare departure times because every seat-availability cell announces a 20-word paragraph. What lesson does this highlight?
- **ID Stem**: Situs pemesanan kereta lulus seluruh daftar periksa teknis WCAG 2.2 AA saat QA, namun pengguna tunanetra pemakai NVDA dalam uji bermoderator butuh 8 menit hanya untuk membandingkan jadwal keberangkatan karena setiap sel kursi membacakan paragraf 20 kata. Pelajaran apa yang terungkap?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Involving Users with Disabilities — Beyond Technical Conformance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Technical conformance is baseline; testing with assistive-tech users uncovers verbosity and workflow fatigue. | **ID:** Kepatuhan teknis adalah dasar; pengujian bersama pengguna teknologi bantu mengungkap kelelahan baca dan alur.
  - _Rationale EN_: Correct: Real AT users expose verbose ARIA labels, awkward heading levels, and exhausting listening time that checklists miss.
  - _Rationale ID_: Benar: Pengguna teknologi bantu nyata menyingkap label ARIA bertele-tele dan beban pendengaran yang luput dari daftar periksa.
- [   ] `opt_1`: **EN:** Screen-reader users should be tested only by sighted engineers toggling mute on VoiceOver for five minutes. | **ID:** Pengguna pembaca layar cukup diwakili insinyur berpenglihatan yang menyalakan VoiceOver tanpa suara selama lima menit.
  - _Rationale EN_: Sighted developers listening briefly lack the navigation strategies and expectations of daily AT users.
  - _Rationale ID_: Pengembang berpenglihatan tidak memiliki kebiasaan navigasi dan kecepatan pendengaran pengguna harian pembaca layar.
- [   ] `opt_2`: **EN:** Remove departure comparison tables completely for screen-reader users using `aria-hidden="true"`. | **ID:** Sembunyikan tabel perbandingan jadwal sepenuhnya dari pembaca layar memakai `aria-hidden="true"`.
  - _Rationale EN_: Hiding core booking content excludes disabled users completely rather than tightening cell labels.
  - _Rationale ID_: Menyembunyikan konten utama melanggar kesetaraan akses; solusinya adalah meringkas dan menstrukturkan sel secara bersih.
- [   ] `opt_3`: **EN:** Switch from NVDA testing to running Lighthouse contrast checks twice as frequently. | **ID:** Alihkan pengujian NVDA menjadi pemeriksaan kontras Lighthouse dua kali lebih sering.
  - _Rationale EN_: Contrast scores have zero visibility into screen-reader verbosity or table navigation speed.
  - _Rationale ID_: Pemeriksaan kontras visual tidak mendeteksi panjang pengumuman suara pembaca layar.

- **Explanation (EN)**: Accessibility compliance creates the baseline; inclusive usability testing with people who rely on screen readers, magnifiers, or voice control daily ensures the experience is genuinely efficient and dignified.
- **Explanation (ID)**: Kepatuhan WCAG membangun fondasi minimum; uji kegunaan inklusif bersama penyandang disabilitas pemakai teknologi bantu memastikan alur kerja benar-benar efisien dan nyaman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UIUX-PRODUCT-DESIGN-0050 — ux_validation | L5 (Synthesize / short_case)

- **EN Stem**: Analytics reveal a sharp 28% cart abandonment spike specifically on the Shipping Method step of an e-commerce checkout, but click data does not explain why shoppers quit there. Which mixed-methods validation sequence resolves this most effectively?
- **ID Stem**: Analitik menunjukkan lonjakan pengabaian keranjang sebesar 28% tepat pada langkah Metode Pengiriman di checkout e-niaga, namun data klik tidak menjelaskan alasan pembeli berhenti di sana. Urutan validasi metode campuran mana yang paling efektif?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-9241-HCD` — ISO 9241-11:2018 Usability — Definitions and Concepts & ISO 9241-210:2019 Human-Centred Design for Interactive Systems (Section: Iterative Evaluation — Combining Qualitative Insight & Empirical Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run 14 button-color A/B tests without talking to any shoppers. | **ID:** Jalankan 14 uji A/B warna tombol tanpa mewawancarai pembeli.
  - _Rationale EN_: Blind multivariate tweaking wastes traffic when the actual blocker is hidden shipping fees or unclear delivery dates.
  - _Rationale ID_: Mengubah warna secara acak membuang trafik bila akar masalahnya adalah biaya kirim tak terduga atau estimasi tanggal kabur.
- [   ] `opt_1`: **EN:** Ship a complete checkout rewrite immediately to 100% of traffic based on a single three-person internal brainstorm. | **ID:** Luncurkan penulisan ulang checkout ke 100% trafik langsung berdasarkan diskusi tiga orang internal.
  - _Rationale EN_: Unvalidated full rollouts risk breaking working steps and give zero causal measurement.
  - _Rationale ID_: Peluncuran menyeluruh tanpa validasi berisiko merusak langkah lain tanpa ukuran dampak kausal.
- [   ] `opt_2`: **EN:** Delete the Shipping Method step completely and auto-charge every shopper express courier rates. | **ID:** Hapus langkah Metode Pengiriman sepenuhnya dan kenakan tarif kurir ekspres otomatis untuk semua pembeli.
  - _Rationale EN_: Forcing higher hidden costs introduces deceptive pricing and spikes post-purchase cancellations.
  - _Rationale ID_: Memaksakan tarif tinggi tersembunyi menciptakan pola manipulatif dan memicu pembatalan pesanan.
- [KEY] `opt_3`: **EN:** Diagnose root causes via moderated tests, prototype the fix, then A/B validate lift. | **ID:** Cari akar masalah lewat uji bermoderator, buat prototipe perbaikan, lalu validasi A/B.
  - _Rationale EN_: Correct: Telemetry pinpoints *where*, qualitative testing uncovers *why*, and controlled experimentation proves *how much* impact the redesigned UI achieves.
  - _Rationale ID_: Benar: Telemetri menandai *di mana*, riset kualitatif mengungkap *mengapa*, dan eksperimen A/B membuktikan *seberapa besar* perbaikan.

- **Explanation (EN)**: Combining quantitative funnel detection ("where") with qualitative comprehension diagnosis ("why") and controlled A/B validation ("did it work?") prevents guesswork and isolates true UX value.
- **Explanation (ID)**: Menggabungkan deteksi corong kuantitatif ("di mana"), diagnosis kualitatif ("mengapa"), dan validasi A/B terkontrol ("seberapa efektif") menghindarkan tim dari tebakan buta.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

