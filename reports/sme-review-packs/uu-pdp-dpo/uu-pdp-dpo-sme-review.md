# SME Offline Review Sheet — UU-PDP-DPO (v1.0.11)

- **Generated**: `2026-12-23T13:07:28.932Z`
- **Package Version**: `v1.0.11`
- **Package SHA-256**: `164bbbe8a8ecbe3cd01caee4d361eda8c7f11a860873009e4f7cbe80dc8c112a`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## UU-PDP-DPO-0001 — pdp_principles | L2 (Apply / situational_judgment)

- **EN Stem**: A Singapore SaaS CRM platform with no physical Jakarta branch tracks billing profiles of 80,000 Indonesian SME subscribers. Under Article 2 of UU No. 27/2022 and PP No. 33/2026, does Indonesian privacy law govern this controller?
- **ID Stem**: Penyedia SaaS CRM di Singapura tanpa kantor cabang di Jakarta mengolah profil tagihan 80.000 pelanggan UMKM Indonesia. Berdasarkan Pasal 2 UU No. 27/2022 jo. PP No. 33/2026, apakah hukum privasi Indonesia mengikat pengendali asing tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Keberlakuan Ekstrateritorial & Masa Transisi PP | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Yes, Article 2 reaches foreign firms whose processing affects Indonesian subjects. | **ID:** Ya, Pasal 2 menjangkau entitas luar negeri bila berdampak bagi subjek data di RI.
  - _Rationale EN_: Correct: Article 2 binds both onshore and offshore legal subjects processing data with domestic legal impact or targeting persons in Indonesia.
  - _Rationale ID_: Benar: Pasal 2 UU PDP berlaku ekstrateritorial terhadap siapa pun di luar wilayah RI yang pemrosesannya berdampak hukum bagi subjek data di Indonesia.
- [   ] `opt_1`: **EN:** No, UU 27/2022 exempts offshore SaaS lacking a domestic NIB. | **ID:** Tidak, UU 27/2022 mengecualikan vendor asing tanpa NIB RI.
  - _Rationale EN_: Incorrect: Physical branch registration is unnecessary to trigger Article 2 extraterritorial compliance duties.
  - _Rationale ID_: Salah: Ketiadaan kantor cabang maupun NIB di Indonesia tidak melepaskan kewajiban hukum Pasal 2.
- [   ] `opt_2`: **EN:** Exempt under ASEAN accords when database backups sit offshore. | **ID:** Dikecualikan perjanjian ASEAN selama cadangan server di luar.
  - _Rationale EN_: Incorrect: Server physical placement does not defeat Indonesian data subject statutory protections.
  - _Rationale ID_: Salah: Lokasi server tidak menghapus berlakunya hak pelindungan data warga/subjek data di Indonesia.
- [   ] `opt_3`: **EN:** Deferred completely until bilateral tax treaties ratify cross-border electronic consumer privacy enforcement. | **ID:** Ditunda menunggu ratifikasi perjanjian perpajakan bilateral antarnegara mengenai penegakan aturan data digital.
  - _Rationale EN_: Incorrect: UU 27/2022 took full effect October 2024 and PP 33/2026 enters into force January 16, 2027.
  - _Rationale ID_: Salah: UU PDP telah berlaku penuh sejak Oktober 2024 sedangkan aturan pelaksananya PP 33/2026 mulai berlaku efektif 16 Januari 2027.

- **Explanation (EN)**: UU No. 27/2022 Article 2 establishes extraterritorial jurisdiction over processing outside Indonesia that produces legal consequences in Indonesia or affects Indonesian data subjects; PP No. 33/2026 (promulgated July 16, 2026; 225 articles) enters into force January 16, 2027 after its six-month transition.
- **Explanation (ID)**: Pasal 2 UU 27/2022 menjangkau subjek di luar yurisdiksi RI bila pemrosesan berdampak hukum di Indonesia; PP No. 33/2026 (225 pasal, diundangkan 16 Juli 2026) mulai berlaku efektif pada 16 Januari 2027 setelah masa peralihan enam bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0002 — pdp_principles | L3 (Analyze / analytical)

- **EN Stem**: An Indonesian fintech onboarding portal gathers: (1) full ID card name, (2) selfie liveness facial biometrics, (3) mobile number, and (4) digital bank statement balances. Under Article 4 UU PDP, which items count as Data Pribadi Spesifik?
- **ID Stem**: Portal onboarding fintech mengumpulkan: (1) nama lengkap KTP, (2) biometrik wajah liveness selfie, (3) nomor ponsel, serta (4) data saldo keuangan pribadi. Berdasarkan Pasal 4 UU PDP, mana yang masuk Data Pribadi Spesifik?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Data Pribadi Spesifik vs Umum | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** ID name (1) and mobile number (3), treating balances as general. | **ID:** Nama KTP (1) dan nomor HP (3), sedang saldo data komersial biasa.
  - _Rationale EN_: Incorrect: Full name and mobile number belong to General data; biometrics and financial records are Specific.
  - _Rationale ID_: Salah: Nama dan nomor HP masuk data pribadi bersifat umum, sedangkan biometrik dan data keuangan bersifat spesifik.
- [   ] `opt_1`: **EN:** All four items classify as general data upon signup clicks. | **ID:** Keempat butir digabung menjadi data umum begitu nasabah setuju.
  - _Rationale EN_: Incorrect: Consent cannot downgrade legally classified Specific personal data into General tier.
  - _Rationale ID_: Salah: Persetujuan pengguna tidak menghapus status hukum Data Pribadi Spesifik.
- [   ] `opt_2`: **EN:** Biometrics classify as specific data whereas personal finance figures remain unregulated banking secrets. | **ID:** Biometrik masuk data spesifik sedangkan catatan saldo keuangan pribadi berada di luar aturan UU PDP.
  - _Rationale EN_: Incorrect: Article 4(2)(f) explicitly places personal financial records (data keuangan pribadi) inside Specific Personal Data.
  - _Rationale ID_: Salah: Pasal 4 ayat (2) huruf f memasukkan secara eksplisit data keuangan pribadi ke kategori data spesifik.
- [KEY] `opt_3`: **EN:** Facial biometrics (2) and personal financial account records (4) under Article 4(2). | **ID:** Biometrik wajah (2) serta data keuangan pribadi (4) sesuai klasifikasi Pasal 4(2).
  - _Rationale EN_: Correct: Article 4(2) defines biometrics, health, genetics, criminal records, child data, and personal financial data as Specific Personal Data.
  - _Rationale ID_: Benar: Pasal 4 ayat (2) mengklasifikasikan data kesehatan, biometrik, genetika, catatan kejahatan, anak, dan data keuangan pribadi sebagai Data Pribadi Spesifik.

- **Explanation (EN)**: UU PDP Article 4(2) protects health, biometric, genetic, criminal records, child data, personal financial data, and other statutory items as Data Pribadi yang Bersifat Spesifik.
- **Explanation (ID)**: Pasal 4 ayat (2) UU PDP menetapkan data kesehatan, biometrik, genetika, catatan kejahatan, data anak, dan data keuangan pribadi sebagai Data Pribadi Spesifik dengan kewajiban proteksi lebih ketat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0003 — pdp_principles | L2 (Apply / situational_judgment)

- **EN Stem**: An HR team prepares privacy notices asking employees to sign revocable "marketing consent" covering mandatory BPJS Kesehatan deductions and DJP PPh 21 tax filings. What legal design error should Legal flag?
- **ID Stem**: Tim HR menyiapkan formulir persetujuan sukarela (yang sewaktu-waktu dapat dicabut karyawan) sebagai dasar hukum pemotongan wajib BPJS Kesehatan dan pelaporan pajak PPh 21 ke DJP. Kesalahan hukum apa yang harus dikoreksi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Enam Dasar Pemrosesan Sah | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Halt payroll PPh 21 remittances upon any staff opt-out note. | **ID:** Hentikan setor pajak PPh 21 pegawai begitu izin ditarik staf.
  - _Rationale EN_: Incorrect: Withdrawing improper consent cannot suspend binding national tax laws.
  - _Rationale ID_: Salah: Pencabutan persetujuan yang salah dasar tidak membebaskan kewajiban penyetoran pajak negara.
- [   ] `opt_1`: **EN:** Exclude staff NPWP tax records from UU PDP compliance whenever payroll archives stay in paper binders. | **ID:** Mengecualikan NPWP pegawai dari aturan UU PDP karena arsip kepegawaian disimpan pada map cetak fisik.
  - _Rationale EN_: Incorrect: Article 2 covers both electronic and non-electronic (manual structured) personal data processing.
  - _Rationale ID_: Salah: UU PDP berlaku atas pemrosesan data pribadi baik secara elektronik maupun nonelektronik.
- [KEY] `opt_2`: **EN:** Rely on Article 20 Legal Obligation and Contract bases rather than revocable consent. | **ID:** Gunakan Kewajiban Hukum dan Perjanjian Kerja Pasal 20 alih-alih izin yang bisa dicabut.
  - _Rationale EN_: Correct: Asking revocable consent for mandatory statutory reporting creates false choice; Article 20 provides Contract & Legal Obligation bases.
  - _Rationale ID_: Benar: Persetujuan harus bebas dan dapat ditarik kembali; pelaporan PPh/BPJS wajib hukum menggunakan dasar Kewajiban Hukum dan Perjanjian.
- [   ] `opt_3`: **EN:** Keep consent slips as the single statutory HR payroll basis. | **ID:** Pertahankan persetujuan sebagai satu-satunya dasar hukum gaji.
  - _Rationale EN_: Incorrect: Article 20 establishes six equal lawful bases; consent is inappropriate when refusal is impossible.
  - _Rationale ID_: Salah: Pasal 20 menetapkan enam dasar pemrosesan sah; persetujuan tidak tepat bila subjek tak punya opsi menolak tanpa melanggar UU.

- **Explanation (EN)**: Article 20 provides six lawful bases: explicit consent, contract fulfillment, legal obligation, vital interest, public interest mandate, and balanced legitimate interest. Mandatory payroll/tax compliance uses Legal Obligation and Contract bases.
- **Explanation (ID)**: Pasal 20 menyediakan 6 dasar pemrosesan sah. Pemotongan gaji wajib dan pelaporan pajak karyawan menggunakan dasar Kewajiban Hukum dan Pelaksanaan Perjanjian Kerja, bukan persetujuan yang dapat ditarik kembali.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0004 — pdp_principles | L2 (Apply / situational_judgment)

- **EN Stem**: Mobile commerce developers design account signup with a pre-checked box saying "I agree to terms, cookies, and sharing phone data with 40 ad affiliates." Why does this violate Article 22 UU PDP?
- **ID Stem**: Pengembang e-commerce merancang registrasi akun dengan kotak centang otomatis berbunyi "Saya menyetujui syarat layanan serta pembagian nomor HP kepada 40 mitra periklanan." Mengapa desain ini melanggar Pasal 22 UU PDP?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Syarat Persetujuan Eksplisit | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Firms may sell phone records to 40 affiliates freely once customer mobile numbers populate local directories. | **ID:** Perusahaan bebas membagikan nomor kepada 40 mitra bila nomor ponsel sudah terisi dalam daftar kontak.
  - _Rationale EN_: Incorrect: Sharing personal identifiers with third-party ad brokers requires transparent affirmative legal basis.
  - _Rationale ID_: Salah: Penyerahan data pelanggan kepada pihak ketiga iklan memerlukan dasar pemrosesan yang sah dan transparan.
- [KEY] `opt_1`: **EN:** Valid consent must be unbundled, explicit per purpose, and affirmatively opted in. | **ID:** Persetujuan harus terpisah per tujuan, eksplisit, aktif dipilih, serta bebas pracetak.
  - _Rationale EN_: Correct: Article 22 requires affirmative, separate, plain-language consent before third-party marketing sharing.
  - _Rationale ID_: Benar: Pasal 22 melarang kotak pracetak dan penggabungan paksa tujuan komersial pihak ketiga ke syarat utama layanan.
- [   ] `opt_2`: **EN:** Marketing consent mandates wet ink deeds filed with regulators. | **ID:** Izin promosi wajib memakai tanda tangan basah ke lembaga pengawas.
  - _Rationale EN_: Incorrect: Electronic opt-in click records suffice provided they are explicit, granular, and unbundled.
  - _Rationale ID_: Salah: Persetujuan elektronik eksplisit sah selama memenuhi syarat keterpisahan, kejelasan informasi, dan keterrekaman.
- [   ] `opt_3`: **EN:** Pre-checked boxes stay valid with PDF links in page footers. | **ID:** Kotak centang pracetak sah bila tautan PDF ada di kaki halaman.
  - _Rationale EN_: Incorrect: Passive pre-ticked boxes do not represent valid affirmative consent.
  - _Rationale ID_: Salah: Adanya tautan kebijakan di footer tidak mengubah kotak tercentang otomatis menjadi persetujuan eksplisit.

- **Explanation (EN)**: Article 22 mandates valid consent be recorded clearly, expressed in understandable Indonesian/language, free from coercion/bundling, and specific to stated purposes.
- **Explanation (ID)**: Pasal 22 mewajibkan persetujuan eksplisit yang sah, terekam, berbahasa jelas, tidak digabung paksa (unbundled), dan terpisah bagi masing-masing tujuan pemrosesan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0005 — pdp_principles | L1 (Understand / conceptual)

- **EN Stem**: An educational gaming startup builds interactive profiles collecting voice recordings and school locations from primary school learners aged 8–11. What mandatory prerequisite applies under Article 25 UU PDP?
- **ID Stem**: Startup gim edukasi membuat profil interaktif yang merekam suara dan lokasi sekolah bagi siswa SD usia 8–11 tahun. Prasyarat hukum wajib apa yang berlaku sesuai Pasal 25 UU PDP?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Persetujuan Orang Tua dan Wali | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Obtain verifiable parental or legal guardian consent prioritizing child protection. | **ID:** Wajib memperoleh persetujuan terverifikasi orang tua atau wali demi perlindungan anak.
  - _Rationale EN_: Correct: Article 25 specifically binds controllers processing children data to parental/guardian authorization.
  - _Rationale ID_: Benar: Pasal 25 mewajibkan persetujuan orang tua dan/atau wali anak serta perlindungan khusus atas pemrosesan data anak.
- [   ] `opt_1`: **EN:** Allow eight-year-old students to accept voice telemetry terms. | **ID:** Izinkan siswa usia delapan tahun menyetujui telemetri suaranya.
  - _Rationale EN_: Incorrect: Minors lack full legal capacity to grant standalone consent for commercial tracking.
  - _Rationale ID_: Salah: Anak di bawah umur belum cakap hukum memberi persetujuan mandiri atas pemrosesan data.
- [   ] `opt_2`: **EN:** Skip parent checks if homeroom teachers endorse software orally. | **ID:** Lewati izin wali murid bila guru kelas menyetujui secara lisan.
  - _Rationale EN_: Incorrect: Classroom verbal approval does not substitute for parental/legal guardian consent under non-public commercial features.
  - _Rationale ID_: Salah: Persetujuan lisan guru tidak serta-merta menggantikan hak persetujuan orang tua atau wali.
- [   ] `opt_3`: **EN:** Collect continuous voice geolocation unencrypted provided marketing ads stay turned off on paid tiers. | **ID:** Mengumpulkan geolokasi suara tanpa enkripsi selama iklan pemasaran dimatikan pada paket berlangganan.
  - _Rationale EN_: Incorrect: Child data qualifies as Specific personal data requiring strict security regardless of ad tier.
  - _Rationale ID_: Salah: Data anak termasuk data pribadi spesifik yang wajib diamankan maksimal tanpa memandang model langganan.

- **Explanation (EN)**: UU PDP Article 25 requires verifiable consent of parents/guardians when processing child personal data, reinforced by Specific Data classification under Article 4(2)(e).
- **Explanation (ID)**: Pasal 25 UU PDP mewajibkan persetujuan orang tua dan/atau wali anak atas pemrosesan data pribadi anak yang tergolong data pribadi spesifik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0006 — pdp_principles | L2 (Apply / situational_judgment)

- **EN Stem**: Hospital patients submit mobile numbers solely for clinic queue SMS alerts. Six months later, hospital management considers selling that phone list to an outside pharmaceutical credit card affiliate. Why is this barred under Article 16?
- **ID Stem**: Pasien rumah sakit memberikan nomor ponsel semata-mata untuk notifikasi antrean poli. Enam bulan kemudian manajemen hendak menjual daftar nomor tersebut ke afiliasi kartu kredit farmasi eksternal. Mengapa hal ini dilarang Pasal 16?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pembatasan Tujuan & Minimisasi Data | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Lawful if privacy notices use broad "partner health" text. | **ID:** Boleh asal kebijakan menyebut frasa "untuk mitra kesehatan".
  - _Rationale EN_: Incorrect: Vague catch-all marketing clauses violate UU PDP specificity and transparency mandates.
  - _Rationale ID_: Salah: Frasa kabur umum tidak memenuhi syarat transparansi tujuan yang spesifik.
- [   ] `opt_1`: **EN:** Permitted because outpatient phone CSV lacks clinical codes. | **ID:** Diizinkan karena daftar nomor ponsel tanpa kode diagnosis klinis.
  - _Rationale EN_: Incorrect: Even general mobile numbers remain protected personal data tied to healthcare clinic attendance.
  - _Rationale ID_: Salah: Nomor HP merupakan data pribadi dan keterkaitannya dengan pasien klinik tetap dilindungi ketat.
- [   ] `opt_2`: **EN:** Valid under legitimate hospital business interest once outpatient invoices clear. | **ID:** Sah atas dasar kepentingan usaha rumah sakit sesudah pasien melunasi tagihan.
  - _Rationale EN_: Incorrect: Settling bills does not grant legitimate-interest authority to monetize patient phone lists externally.
  - _Rationale ID_: Salah: Pelunasan tagihan pasien tidak memberi dasar kepentingan sah untuk menjual kontak ke pihak ketiga.
- [KEY] `opt_3`: **EN:** Breaches Article 16 Purpose Limitation by diverting queue contacts to external sales. | **ID:** Melanggar pembatasan tujuan Pasal 16 karena membelokkan nomor antrean ke jual-beli luar.
  - _Rationale EN_: Correct: Article 16(2) requires limited, specific, transparent processing compatible with declared collection purposes.
  - _Rationale ID_: Benar: Pasal 16 ayat (2) mewajibkan pemrosesan dilakukan secara terbatas, spesifik, transparan, dan sesuai tujuan pengumpulan awal.

- **Explanation (EN)**: Article 16(2) establishes core privacy principles: limited/specific, legally fair, purpose-consistent, accurate, secure, transparent, and accountable disposal.
- **Explanation (ID)**: Pasal 16 ayat (2) mewajibkan prinsip pemrosesan data pribadi: terbatas/spesifik, sah dan transparan, akurat, aman, serta pemusnahan tepat waktu bila tujuan berakhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0007 — pdp_principles | L3 (Analyze / situational_judgment)

- **EN Stem**: An Indonesian logistics enterprise contracts a cloud payroll SaaS provider to compute monthly salaries according to the logistics firm schedules, rules, and tax inputs. Under UU PDP, who acts as Pengendali vs Prosesor?
- **ID Stem**: Perusahaan logistik mengontrak penyedia SaaS payroll cloud untuk menghitung gaji bulanan mengikuti jadwal, kebijakan, dan data pajak dari perusahaan logistik tersebut. Menurut UU PDP, siapa Pengendali dan siapa Prosesornya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Tanggung Jawab Pengendali dan Prosesor | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Employment contracts waive Article 51 written DPA requirements between corporate units. | **ID:** Perjanjian kerja pegawai menggantikan kewajiban kontrak pemrosesan Pasal 51.
  - _Rationale EN_: Incorrect: Controllers remain accountable and must bind Processors contractually under Article 51.
  - _Rationale ID_: Salah: Pengendali tetap bertanggung jawab penuh dan wajib mengikat Prosesor lewat perjanjian pemrosesan data.
- [   ] `opt_1`: **EN:** SaaS payroll vendors may train outside credit models on wages. | **ID:** Vendor payroll bebas melatih model skor kredit memakai data gaji.
  - _Rationale EN_: Incorrect: A Processor acting beyond Controller instructions assumes unauthorized Controller liability and breaches Art. 51.
  - _Rationale ID_: Salah: Prosesor yang mengolah data di luar instruksi Pengendali untuk tujuan komersial sendiri melanggar Pasal 51.
- [KEY] `opt_2`: **EN:** The logistics firm is Pengendali; the payroll SaaS provider acts strictly as Prosesor. | **ID:** Perusahaan logistik berstatus Pengendali; penyedia SaaS payroll berstatus Prosesor.
  - _Rationale EN_: Correct: Article 1 & 51 define Controller (purpose setter) vs Processor (instructed executor); Processor cannot repurpose payroll files.
  - _Rationale ID_: Benar: Pasal 1 dan 51 mendefinisikan Pengendali sebagai penentu tujuan pemrosesan, sedangkan Prosesor bertindak berdasar perintah Pengendali.
- [   ] `opt_3`: **EN:** The SaaS vendor becomes sole Pengendali holding database disks. | **ID:** Vendor SaaS jadi Pengendali tunggal karena menyimpan basis data.
  - _Rationale EN_: Incorrect: Hosting location does not confer Controller status unless the vendor independently determines purposes (unlawfully).
  - _Rationale ID_: Salah: Pengelolaan infrastruktur server tidak menjadikan Prosesor sebagai Pengendali selama tujuan ditentukan klien.

- **Explanation (EN)**: Controller (Pengendali) establishes why and how data is processed; Processor (Prosesor) acts strictly under written Controller contract/instructions (Article 51).
- **Explanation (ID)**: Pengendali menentukan tujuan dan mengendalikan pemrosesan, sedangkan Prosesor melaksanakan pemrosesan atas nama serta sesuai perintah Pengendali berdasar kontrak tertulis (Pasal 51).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0008 — pdp_principles | L2 (Apply / situational_judgment)

- **EN Stem**: An airline and a commercial bank co-design a joint co-branded loyalty app, jointly deciding what passenger tier metrics to collect and how targeted travel credit offers trigger. What governance mechanism does Article 50 mandate?
- **ID Stem**: Maskapai dan bank komersial merancang aplikasi loyalti co-branded bersama, menentukan bersama jenis data perjalanan dan aturan penawaran kartu kredit. Kewajiban apa yang diatur Pasal 50?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Kesepakatan Pengendali Data Bersama | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Exempt co-branding telemetry under corporate banking accords. | **ID:** Data co-branding dikecualikan atas dasar sinergi antarkorporasi.
  - _Rationale EN_: Incorrect: Synergized customer behavioral profiles remain personal data subject to full UU PDP rules.
  - _Rationale ID_: Salah: Profil transaksi nasabah co-branding tetap merupakan data pribadi yang tunduk penuh pada UU PDP.
- [KEY] `opt_1`: **EN:** Execute a written Pengendali Bersama agreement defining clear duties and contact channels. | **ID:** Buat perjanjian Pengendali Bersama yang mengatur pembagian tugas serta titik kontak.
  - _Rationale EN_: Correct: Article 50 governs two or more Controllers jointly determining processing purpose and means.
  - _Rationale ID_: Benar: Pasal 50 mewajibkan Pengendali Data Pribadi Bersama memiliki kesepakatan jelas atas peran, kewajiban, dan titik kontak layanan hak subjek.
- [   ] `opt_2`: **EN:** Assign 100% fine liability informally onto the smaller partner. | **ID:** Bebankan 100% denda secara lisan ke mitra kecil tanpa perjanjian.
  - _Rationale EN_: Incorrect: Lack of transparent role delineation breaches Article 50 joint controllership requirements.
  - _Rationale ID_: Salah: Pengendali bersama wajib menetapkan kejelasan pembagian tanggung jawab yang dapat diakses subjek data.
- [   ] `opt_3`: **EN:** Require customers to file duplicate deletion requests separately across two disconnected corporate desks. | **ID:** Mewajibkan pengguna mengirim dua permohonan hapus terpisah ke departemen hukum kedua perusahaan secara manual.
  - _Rationale EN_: Incorrect: Joint Controllers must establish clear contact points honoring data subject rights smoothly.
  - _Rationale ID_: Salah: Pengendali Bersama wajib menyediakan mekanisme koordinasi yang memudahkan pemenuhan hak subjek data.

- **Explanation (EN)**: Article 50 requires Joint Controllers (Pengendali Data Pribadi Bersama) who co-determine purpose/means to establish clear written role allocation and designated contact points.
- **Explanation (ID)**: Pasal 50 mewajibkan dua Pengendali atau lebih yang menentukan tujuan pemrosesan bersama (Pengendali Bersama) menyepakati pembagian peran serta titik kontak layanan subjek secara jelas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0009 — pdp_principles | L5 (Evaluate / complex_case)

- **EN Stem**: An e-wallet closes a merchant account and receives an immediate Article 8 deletion request covering all transaction invoices from six months ago. Indonesian tax/AML laws mandate retaining financial transaction records for statutory audit periods. How should DPO advise?
- **ID Stem**: Sebuah dompet digital menerima permintaan penghapusan data total sesuai Pasal 8 dari merchant yang baru menutup akun enam bulan lalu, sementara UU perpajakan/TPPU mewajibkan simpan arsip transaksi bertahun-tahun. Bagaimana saran DPO yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Batasan Penghapusan vs Kewajiban Hukum | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Delete marketing profiles while isolating statutory tax invoices solely for audit laws. | **ID:** Hapus profil pemasaran dan isolasi terbatas arsip transaksi guna kepatuhan hukum.
  - _Rationale EN_: Correct: Right to deletion does not override statutory legal retention duties; non-essential processing must halt and retained logs restricted.
  - _Rationale ID_: Benar: Hak penghapusan dikecualikan sepanjang diwajibkan oleh peraturan perundang-undangan (pajak/APU-PPT); data diisolasi khusus arsip hukum dan pemasaran dihentikan.
- [   ] `opt_1`: **EN:** Shred financial tax invoices in 72h overriding DJP audit rules. | **ID:** Musnahkan faktur transaksi dalam 72 jam mengabaikan audit DJP.
  - _Rationale EN_: Incorrect: Destroying mandatory tax/AML records breaches KUP and AML compliance.
  - _Rationale ID_: Salah: Menghancurkan bukti pembukuan pajak dan transaksi APU-PPT yang masih wajib simpan melanggar undang-undang terkait.
- [   ] `opt_2`: **EN:** Refuse deletion entirely and keep broadcasting merchant promotional fintech banners to the closed email. | **ID:** Menolak seluruh permohonan hapus dan tetap mengirimkan kampanye promosi fintech ke alamat email merchant.
  - _Rationale EN_: Incorrect: Statutory invoice archiving cannot justify continuing active commercial marketing.
  - _Rationale ID_: Salah: Kewajiban arsip transaksi hukum tidak membenarkan pelanjutan pemasaran komersial.
- [   ] `opt_3`: **EN:** Bill closed merchants archival fees prior to deleting ads. | **ID:** Tagih biaya arsip ke bekas merchant sebelum hapus data promosi.
  - _Rationale EN_: Incorrect: Fulfilling lawful data subject requests cannot impose coercive fees for routine deletion.
  - _Rationale ID_: Salah: Pemenuhan hak subjek data harus disediakan tanpa pembebanan biaya yang menghambat.

- **Explanation (EN)**: Article 43–44 destruction duties and deletion rights yield to statutory legal retention obligations (taxation, AML); Controllers restrict retained logs strictly to legal archive purposes and delete superfluous profiles.
- **Explanation (ID)**: Hak penghapusan dibatasi oleh kewajiban penyimpanan menurut undang-undang lain (pajak/TPPU); Pengendali menghapus profil pemasaran tak perlu serta mengisolasi arsip hukum secara terbatas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0010 — pdp_principles | L1 (Remember / conceptual)

- **EN Stem**: Supervisory inspectors request proof documenting every personal dataset category, lawful basis, cross-border recipient, and retention window maintained across a hospital group. Which statutory obligation in Article 31 satisfies this?
- **ID Stem**: Lembaga pengawas meminta dokumen yang merinci seluruh kategori data pribadi, dasar pemrosesan, pihak penerima transfer, dan masa retensi lintas unit rumah sakit. Kewajiban Pasal 31 mana yang menjawab permintaan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Inventarisasi Aktivitas Pemrosesan (RoPA) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Quarterly public legal notices printed in business newspapers. | **ID:** Pengumuman iklan triwulanan di lembaran hukum surat kabar.
  - _Rationale EN_: Incorrect: Public ads do not constitute internal RoPA inventories required under Article 31.
  - _Rationale ID_: Salah: Pengumuman surat kabar tidak menggantikan catatan inventaris internal pemrosesan data Pasal 31.
- [   ] `opt_1`: **EN:** Erase user opt-in consent logs quarterly to save storage. | **ID:** Hapus log persetujuan tiap tiga bulan untuk hemat ruang server.
  - _Rationale EN_: Incorrect: Article 24/31 demands preserving proof of consent and processing records while data stays processed.
  - _Rationale ID_: Salah: Pengendali justru wajib menyimpan bukti persetujuan serta jejak pemrosesan selama data masih diproses.
- [   ] `opt_2`: **EN:** Uploading plaintext unmasked patient identity tables onto regional treasury expenditure ledgers. | **ID:** Mengunggah tabel mentah identitas pasien terbuka ke dalam portal akuntansi keuangan pemerintah daerah.
  - _Rationale EN_: Incorrect: RoPA catalogs categories, purposes, and retention rules—never copies raw patient records into unrelated portals.
  - _Rationale ID_: Salah: RoPA mencatat peta aliran dan aturan pemrosesan, bukan menyalin data mentah pasien secara tidak aman.
- [KEY] `opt_3`: **EN:** Mandatory written recording of processing operations (RoPA) under Article 31. | **ID:** Kewajiban perekaman tertulis seluruh kegiatan pemrosesan data pribadi (RoPA).
  - _Rationale EN_: Correct: Article 31 requires Controllers to maintain auditable documentation of processing operations.
  - _Rationale ID_: Benar: Pasal 31 mewajibkan Pengendali Data Pribadi melakukan perekaman (inventarisasi) seluruh kegiatan pemrosesan data pribadi.

- **Explanation (EN)**: Article 31 obligates Controllers to keep comprehensive written records of processing operations (RoPA), essential both for DPIA triggers and supervisory accountability.
- **Explanation (ID)**: Pasal 31 mewajibkan Pengendali mencatat seluruh aktivitas pemrosesan data pribadi (RoPA) meliputi tujuan, kategori subjek/data, pihak penerima, transfer, serta masa retensi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0011 — pdp_principles | L1 (Understand / conceptual)

- **EN Stem**: Before collecting credit-application documents on a web form, an Indonesian lender displays a link mentioning its company name and contact email while omitting retention period, legal basis, and subject rights. What does Article 21 require?
- **ID Stem**: Sebelum formulir pengajuan kredit mengumpulkan dokumen nasabah, perusahaan pembiayaan hanya menampilkan nama PT dan email kontak tanpa mencantumkan masa retensi, legalitas pemrosesan, serta hak subjek data. Apa tuntutan Pasal 21?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Unsur Wajib Pemberitahuan Privasi | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Omit privacy rights explanations across offline branch operations relying on physical printed loan papers. | **ID:** Menghilangkan informasi hak subjek data apabila pengajuan kredit memakai formulir kertas cetak kantor cabang.
  - _Rationale EN_: Incorrect: UU PDP transparency duties bind physical paper forms identically to digital web forms.
  - _Rationale ID_: Salah: Formulir cetak tetap wajib memuat informasi pemrosesan transparan sebagaimana formulir elektronik.
- [   ] `opt_1`: **EN:** Substitute vague corporate vision phrases covering undisclosed future mergers or partner analytics sales. | **ID:** Mengganti tujuan spesifik dengan pernyataan luas tentang rencana merger serta kerja sama analitik masa depan.
  - _Rationale EN_: Incorrect: Article 21 strictly requires specific clarity of collection purposes.
  - _Rationale ID_: Salah: Pengungkapan tujuan wajib bersifat jelas dan terperinci.
- [KEY] `opt_2`: **EN:** Disclose legality, specific purpose, data type, retention, duration, and subject rights upfront. | **ID:** Informasikan legalitas, tujuan, jenis data, retensi, masa proses, dan hak subjek sejak awal.
  - _Rationale EN_: Correct: Article 21 enumerates concrete mandatory notice elements so users give informed consent and exercise rights.
  - _Rationale ID_: Benar: Pasal 21 merinci elemen informasi wajib (legalitas, tujuan, jenis data, masa retensi, periode pemrosesan, dan hak subjek data) sejak pengumpulan.
- [   ] `opt_3`: **EN:** Disclose retention post-denial strictly on written appeal. | **ID:** Beri tahu masa simpan bila nasabah ajukan protes tertulis.
  - _Rationale EN_: Incorrect: Transparency information must precede collection rather than waiting for post-hoc disputes.
  - _Rationale ID_: Salah: Informasi pemrosesan wajib disampaikan secara transparan sebelum atau pada saat pengumpulan data.

- **Explanation (EN)**: Article 21 obligates Controllers to inform data subjects transparently regarding legality, purpose, type/relevance of collected data, retention window, detailed information, processing timeframe, and subject rights.
- **Explanation (ID)**: Pasal 21 mewajibkan Pengendali memberi informasi lengkap mengenai legalitas, tujuan, jenis dan relevansi data, jangka waktu retensi, rincian data, masa pemrosesan, serta hak subjek data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0012 — pdp_principles | L4 (Evaluate / situational_judgment)

- **EN Stem**: An e-marketplace claims Legitimate Interest (Kepentingan Sah Terukur) under Article 20(2)(f) for two initiatives: (A) velocity-fraud IP device checks preventing credential-stuffing account takeovers, and (B) scraping private chat threads for external broker sale. Assess A and B.
- **ID Stem**: Lokapasar mengklaim dasar Kepentingan Sah Terukur Pasal 20(2)(f) untuk dua hal: (A) pemeriksaan pola IP pencegah pembajakan akun, dan (B) penjualan hasil pemindaian pesan pribadi pengguna ke broker data luar. Evaluasi A dan B.
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Uji Keseimbangan Kepentingan Sah | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Initiative B becomes lawful once transcripts mask bank digits. | **ID:** Inisiatif B sah asal hasil pindai menghapus digit nomor HP.
  - _Rationale EN_: Incorrect: Unconsented surveillance and commercial sale of personal message texts remains unlawful.
  - _Rationale ID_: Salah: Penyadapan dan penjualan isi percakapan pribadi tetap tidak memiliki dasar pemrosesan yang sah.
- [KEY] `opt_1`: **EN:** Fraud check A passes Kepentingan Sah balancing; chat sale B violates subject expectations. | **ID:** Cegah penipuan A sah sesuai Kepentingan Sah; jual pesan privat B melanggar hak subjek.
  - _Rationale EN_: Correct: Fraud security protection passes necessity & proportionality balancing; harvesting private messages for external resale fails.
  - _Rationale ID_: Benar: Keamanan transaksi anti-penipuan yang proporsional memenuhi uji keseimbangan kepentingan sah, sedangkan komersialisasi pesan privat merugikan hak subjek.
- [   ] `opt_2`: **EN:** Both initiatives violate Article 20 because cyber defense demands fresh consent from suspected hackers. | **ID:** Keduanya gugur karena log keamanan pun wajib mengantongi persetujuan eksplisit dari pelaku peretasan akun.
  - _Rationale EN_: Incorrect: Requiring opt-in consent for cybersecurity defense defeats anti-fraud controls; Kepentingan Sah supports proportionate defense.
  - _Rationale ID_: Salah: Pengendalian penipuan siber memakai dasar Kepentingan Sah dan keamanan sistem, bukan izin pelaku serangan.
- [   ] `opt_3`: **EN:** Both pass if general terms mention marketplace monetization. | **ID:** Keduanya sah bila syarat menyebut monetisasi pesan lokapasar.
  - _Rationale EN_: Incorrect: Overriding fundamental confidentiality rights fails Article 20(2)(f) balancing.
  - _Rationale ID_: Salah: Kebijakan umum tidak dapat melegitimasi penggerusan hak kerahasiaan komunikasi pribadi untuk penjualan data.

- **Explanation (EN)**: Article 20(2)(f) mandates weighing the Controller legitimate interest (such as proportionate fraud prevention) carefully against the fundamental rights and reasonable expectations of data subjects.
- **Explanation (ID)**: Pasal 20 ayat (2) huruf f mewajibkan uji keseimbangan antara kebutuhan sah Pengendali (misal pencegahan penipuan proporsional) dengan hak dan kepentingan subjek data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0013 — pdp_principles | L2 (Apply / situational_judgment)

- **EN Stem**: Hospital Group Alpha acquires Clinic Network Beta, transferring 240,000 patient clinical records to Alpha integrated IT systems. What statutory duty applies toward Beta patients under Article 48 UU PDP?
- **ID Stem**: Grup Rumah Sakit Alpha mengakuisisi Jaringan Klinik Beta dan memindahkan 240.000 rekam medis pasien ke sistem TI Alpha. Kewajiban hukum apa yang berlaku terhadap pasien Beta sesuai Pasal 48 UU PDP?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pemberitahuan Merger dan Akuisisi | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Deliver clear acquisition notification to subjects before and/or after corporate transfer. | **ID:** Sampaikan pemberitahuan resmi ke subjek data sebelum dan/atau sesudah pengambilalihan.
  - _Rationale EN_: Correct: Article 48 mandates notification to data subjects during mergers, consolidations, acquisitions, separations, or liquidations.
  - _Rationale ID_: Benar: Pasal 48 mewajibkan Pengendali menyampaikan pemberitahuan kepada subjek data dalam peristiwa penggabungan, pemisahan, pengambilalihan, atau pembubaran.
- [   ] `opt_1`: **EN:** Migrate all files quietly as equity deals pass patient rights. | **ID:** Pindah diam-diam karena akuisisi saham otomatis mengalihkan hak.
  - _Rationale EN_: Incorrect: Silent asset transfers violate Article 48 notification mandates.
  - _Rationale ID_: Salah: Pengalihan kendali akibat aksi korporasi tetap wajib diberitahukan kepada subjek data menurut Pasal 48.
- [   ] `opt_2`: **EN:** Re-collect fresh handwritten consent across 240,000 past clinical patients ahead of legal closing dates. | **ID:** Mengumpulkan ulang seluruh tanda tangan persetujuan 240.000 pasien historis sebelum tanggal akta penutupan.
  - _Rationale EN_: Incorrect: Legal continuity respects statutory notices and purpose preservation rather than invalidating historical medical archives.
  - _Rationale ID_: Salah: Pasal 48 mensyaratkan pemberitahuan resmi transparan dan perlindungan keberlanjutan tujuan, bukan penolakan arsip medis masa lalu.
- [   ] `opt_3`: **EN:** Delete Clinic Network Beta historical clinical archives at close. | **ID:** Hapus permanen seluruh riwayat pasien Klinik Beta saat akuisisi.
  - _Rationale EN_: Incorrect: Deleting active clinical records harms patient safety and violates healthcare record retention statutes.
  - _Rationale ID_: Salah: Pemusnahan rekam medis aktif melanggar hukum kesehatan dan membahayakan keselamatan pasien.

- **Explanation (EN)**: Article 48 requires Controllers undergoing mergers, acquisitions, consolidations, spin-offs, or dissolution to notify affected data subjects transparently.
- **Explanation (ID)**: Pasal 48 mewajibkan Pengendali yang melakukan penggabungan, peleburan, pengambilalihan, pemisahan, atau pembubaran menyampaikan pemberitahuan kepada subjek data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0014 — pdp_rights | L1 (Remember / conceptual)

- **EN Stem**: A borrower submits official Dukcapil family card proof requesting correction of a misspelled birth date on her loan bureau file. Under Article 30 UU PDP, within what maximum timeframe must the lender update and confirm correction?
- **ID Stem**: Seorang debitur menyerahkan bukti resmi Dukcapil untuk memperbaiki kesalahan tanggal lahir pada profil kreditnya. Sesuai Pasal 30 UU PDP, paling lambat kapan perusahaan pembiayaan wajib memperbarui data tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Batas Waktu Perbaikan 3×24 Jam | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Within 30 business days following monthly SLIK OJK financial batch updates. | **ID:** Maksimal 30 hari kerja mengikuti jadwal pelaporan bulanan SLIK OJK.
  - _Rationale EN_: Incorrect: 30 days mirrors foreign GDPR benchmarks rather than the stricter Indonesian 3×24 hour statutory window.
  - _Rationale ID_: Salah: Batas 30 hari bukan standar UU PDP Indonesia yang mewajibkan 3 × 24 jam.
- [   ] `opt_1`: **EN:** Within 14 calendar days excluding statutory public holidays and bank settlement days. | **ID:** Paling lambat 14 hari kalender tidak termasuk hari libur nasional maupun akhir pekan operasional bank.
  - _Rationale EN_: Incorrect: UU PDP explicitly writes 3 × 24 hours, not 14 days.
  - _Rationale ID_: Salah: Jangka waktu di dalam UU PDP dinyatakan eksplisit sebagai 3 × 24 jam.
- [   ] `opt_2`: **EN:** Within 90 calendar days unless birth-date errors interfere directly with monthly repayment billing. | **ID:** Paling lambat 90 hari kecuali kekeliruan tanggal lahir mengganggu penagihan cicilan bulanan nasabah.
  - _Rationale EN_: Incorrect: 90 days fails statutory timeliness regardless of billing impact.
  - _Rationale ID_: Salah: Tenggat 90 hari melanggar kewajiban ketepatan waktu pemutakhiran data Pasal 30.
- [KEY] `opt_3`: **EN:** Within 3 × 24 hours (72 hours) from verified request. | **ID:** Maksimal 3 × 24 jam (72 jam) sejak permintaan sah.
  - _Rationale EN_: Correct: Articles 30, 32, and related procedural duties codify the 3 × 24 hour SLA.
  - _Rationale ID_: Benar: Pasal 30 UU PDP menetapkan batas waktu maksimal pembaruan dan perbaikan kesalahan data selama 3 × 24 jam.

- **Explanation (EN)**: UU No. 27/2022 requires Controllers to execute verified personal data updates/corrections (Art. 30), access (Art. 32), and restriction/withdrawal requests within 3 × 24 hours.
- **Explanation (ID)**: UU PDP mewajibkan pembaruan/perbaikan ketidakakuratan data pribadi (Pasal 30) serta pemenuhan akses dan penghentian pemrosesan dilakukan paling lambat 3 × 24 jam sejak permohonan diterima.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0015 — pdp_rights | L2 (Apply / situational_judgment)

- **EN Stem**: An unauthenticated caller from a brand-new prepaid number emails customer service demanding a complete export of Customer X credit history under Article 7 without logging into her registered portal. How should DPO advise the support desk?
- **ID Stem**: Seseorang menggunakan email anonim baru meminta salinan lengkap riwayat pinjaman Nasabah X sesuai Pasal 7 tanpa masuk ke akun terverifikasi. Bagaimana saran DPO kepada tim layanan pelanggan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Verifikasi Identitas Pemohon DSAR | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Freeze Customer X portal access under suspected DSAR abuse. | **ID:** Bekukan portal Nasabah X atas dugaan penyalahgunaan hak akses.
  - _Rationale EN_: Incorrect: Suspect impersonation warrants verification prompts without punishing the legitimate account holder.
  - _Rationale ID_: Salah: Permintaan akses yang meragukan dijawab dengan permintaan verifikasi, bukan penghukuman akun.
- [   ] `opt_1`: **EN:** Demand physical notarized Supreme Court power-of-attorney documents mailed to Jakarta ahead of reviewing. | **ID:** Mewajibkan surat kuasa notaris tingkat Mahkamah Agung secara fisik sebelum memproses permintaan akses.
  - _Rationale EN_: Incorrect: Disproportionate barriers unlawfully obstruct Article 7 rights; standard portal 2FA/KYC matches risk cleanly.
  - _Rationale ID_: Salah: Persyaratan berlebihan menghambat hak subjek data secara tidak proporsional.
- [KEY] `opt_2`: **EN:** Verify caller identity proportionately first to block third-party impersonation breaches. | **ID:** Verifikasi identitas pemohon secara proporsional agar tidak memicu kebocoran pihak ketiga.
  - _Rationale EN_: Correct: Releasing copies without verification risks Article 35 security breach; proportionate verification protects the true subject.
  - _Rationale ID_: Benar: Penyerahan salinan data tanpa verifikasi identitas berisiko kebocoran data; verifikasi wajar wajib dilakukan secara cepat dalam batas 3×24 jam.
- [   ] `opt_3`: **EN:** Send loan PDFs immediately avoiding any 72-hour SLA misses. | **ID:** Kirim lampiran pinjaman langsung tanpa verifikasi demi SLA.
  - _Rationale EN_: Incorrect: Sending private credit files to an unverified address causes an immediate confidentiality breach.
  - _Rationale ID_: Salah: Mengirim data pribadi ke pemohon tak terverifikasi merupakan insiden kebocoran data.

- **Explanation (EN)**: Controllers must honor Article 7 access requests within 3×24h while applying proportionate identity authentication so personal data never leaks to impersonators.
- **Explanation (ID)**: Pengendali memenuhi hak akses Pasal 7 dalam 3×24 jam sekaligus melakukan verifikasi identitas secara wajar dan proporsional demi keamanan data subjek.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0016 — pdp_rights | L3 (Analyze / situational_judgment)

- **EN Stem**: A consumer bank deploys an AI credit underwriter that rejects mortgage applications instantaneously with zero loan-officer review. An applicant invokes Article 10 UU PDP challenging the automated rejection. How must the bank accommodate this right?
- **ID Stem**: Bank konsumer memakai model AI kredit yang langsung menolak KPR tanpa campur tangan manusia. Seorang pemohon mengajukan keberatan sesuai Pasal 10 UU PDP terhadap keputusan otomatis tersebut. Bagaimana bank wajib merespons?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Keberatan atas Pemrofilan Otomatis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Limit Article 10 objections to digital ads excluding credit. | **ID:** Batasi keberatan Pasal 10 ke iklan daring di luar kredit KPR.
  - _Rationale EN_: Incorrect: Financial loan denial represents the textbook "significant legal/economic consequence" covered by Article 10.
  - _Rationale ID_: Salah: Penolakan kredit KPR merupakan dampak hukum/signifikan yang justru menjadi fokus utama Pasal 10.
- [KEY] `opt_1`: **EN:** Provide human-in-the-loop review enabling contestation of automated profiling. | **ID:** Sediakan peninjauan ulang manusia dan hak keberatan atas keputusan otomatis.
  - _Rationale EN_: Correct: Article 10 protects subjects from solely automated decisions producing legal or significant personal impact.
  - _Rationale ID_: Benar: Pasal 10 memberi hak subjek data untuk mengajukan keberatan atas tindakan pengambilan keputusan yang didasarkan semata-mata pada pemrosesan otomatis.
- [   ] `opt_2`: **EN:** Deny appeals citing copyright on proprietary scoring models. | **ID:** Tolak tinjauan manusia dengan alasan rahasia dagang algoritma.
  - _Rationale EN_: Incorrect: Trade secret protections preserve raw model weights while still requiring human appeal procedures.
  - _Rationale ID_: Salah: Perlindungan rahasia dagang algoritma tidak menghapus kewajiban menyediakan mekanisme peninjauan manusia.
- [   ] `opt_3`: **EN:** Turn off automated underwriting statewide even inside banks maintaining manual officer escalation paths. | **ID:** Menonaktifkan total seluruh perangkat bantu skor kredit otomatis meski sudah ada fitur eskalasi analis manusia.
  - _Rationale EN_: Incorrect: UU PDP allows automated tools when transparent safeguards and contest/human-review rights are provided.
  - _Rationale ID_: Salah: UU PDP tidak melarang pemakaian alat bantu otomatis selama hak keberatan dan peninjauan ulang dijamin.

- **Explanation (EN)**: Article 10 grants data subjects the right to object to decisions based solely on automated processing, including profiling, that trigger legal or significant personal consequences.
- **Explanation (ID)**: Pasal 10 menjamin hak subjek data mengajukan keberatan atas keputusan yang semata-mata didasarkan pada pemrosesan otomatis termasuk pemrofilan yang berdampak hukum atau signifikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0017 — pdp_rights | L4 (Evaluate / situational_judgment)

- **EN Stem**: An e-commerce subscriber previously opted into promotional SMS alerts alongside owning an active paid delivery plan. She now withdraws marketing consent under Article 9. What must the platform ensure within 3 × 24 hours?
- **ID Stem**: Pelanggan e-commerce yang pernah menyetujui SMS promosi kini menarik kembali persetujuan pemasaran berdasarkan Pasal 9 sembari mempertahankan paket langganan pengirimannya. Apa yang wajib dipastikan platform dalam 3 × 24 jam?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Penghentian Pemrosesan 3×24 Jam | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Halt promotional SMS within 3 × 24h while keeping her paid delivery service active. | **ID:** Hentikan SMS promosi maksimal 3 × 24 jam tanpa mengganggu layanan paket berbayar.
  - _Rationale EN_: Correct: Article 40 triggers 3×24h termination of consented marketing processing without harming unrelated core contracts.
  - _Rationale ID_: Benar: Pasal 40 mewajibkan penghentian pemrosesan atas penarikan persetujuan maksimal 3×24 jam serta menjaga layanan utama berjalan wajar.
- [   ] `opt_1`: **EN:** Purge her paid parcel account upon SMS promo withdrawal. | **ID:** Tutup akun berbayar seketika akibat penolakan pesan promosi.
  - _Rationale EN_: Incorrect: Punishing users for withdrawing optional marketing consent constitutes unlawful coercive bundling.
  - _Rationale ID_: Salah: Menghentikan layanan utama akibat penarikan izin promosi terpisah termasuk praktik pemaksaan persetujuan.
- [   ] `opt_2`: **EN:** Shred all past statutory sales tax invoices created legitimately prior to her marketing withdrawal click. | **ID:** Menghapus seluruh arsip faktur penjualan masa lalu yang sudah terbit sebelum tanggal penarikan persetujuan.
  - _Rationale EN_: Incorrect: Revoking consent operates prospectively; past processing based on valid prior consent/tax law stays valid.
  - _Rationale ID_: Salah: Penarikan persetujuan berlaku ke depan dan tidak membatalkan keabsahan pemrosesan pajak masa lalu.
- [   ] `opt_3`: **EN:** Wait 30 business days for outside agency queues to expire. | **ID:** Tunggu 30 hari kerja agar antrean agensi luar habis alami.
  - _Rationale EN_: Incorrect: Statutory termination ceiling is strictly 3 × 24 hours including downstream processors.
  - _Rationale ID_: Salah: Penghentian wajib tuntas paling lama 3 × 24 jam termasuk instruksi kepada prosesor mitra.

- **Explanation (EN)**: Under Articles 9 and 40, Controllers must terminate consented processing within 3 × 24 hours after withdrawal without interfering with independent contractual services or invalidating past lawful acts.
- **Explanation (ID)**: Pasal 9 dan 40 mewajibkan penghentian pemrosesan paling lambat 3 × 24 jam sejak penarikan persetujuan diterima, tanpa mengganggu layanan utama atau menghapus keabsahan masa lalu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0018 — pdp_rights | L1 (Understand / conceptual)

- **EN Stem**: A chronic-care patient invokes Article 13 requesting her wearable glucose readings and visit summaries to migrate to another clinic app. Which export satisfies "struktur dan format yang lazim digunakan" / machine-readable requirements?
- **ID Stem**: Pasien klinik kronis memakai hak Pasal 13 meminta ekspor riwayat pengukuran glukosa dan ringkasan kunjungan untuk dipindahkan ke aplikasi klinik lain. Format ekspor mana yang memenuhi standar keterbacaan mesin UU PDP?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Format Terstruktur & Interoperabilitas | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Low-resolution watermarked JPEG screenshots pasted into copy-locked unsearchable PDF documents. | **ID:** Tangkapan layar JPEG beresolusi rendah bermarkah air yang disematkan pada berkas PDF terkunci.
  - _Rationale EN_: Incorrect: Flat rasterized images block machine-readable parsing and frustrate portability.
  - _Rationale ID_: Salah: Gambar pindaian datar menghambat keterbacaan mesin dan menyalahi tujuan interoperabilitas Pasal 13.
- [   ] `opt_1`: **EN:** Printed physical thermal clinic receipts queued weekly at hospital reception desks. | **ID:** Struk kertas termal tercetak yang diambil langsung di loket resepsionis klinik setiap hari Jumat sore.
  - _Rationale EN_: Incorrect: Thermal paper lacks electronic interoperability across automated systems.
  - _Rationale ID_: Salah: Kertas cetak tidak mendukung pemindahan elektronik antar sistem aplikasi.
- [   ] `opt_2`: **EN:** Proprietary binary encrypted database files readable inside a single vendor legacy terminal license. | **ID:** Ekspor biner hak milik berbayar yang terbaca pada satu lisensi perangkat lunak klinik lama tertentu.
  - _Rationale EN_: Incorrect: Proprietary closed formats undermine open interoperability.
  - _Rationale ID_: Salah: Format tertutup khusus vendor tidak memenuhi kriteria format lazim antar sistem.
- [KEY] `opt_3`: **EN:** Structured open machine-readable UTF-8 CSV or JSON files. | **ID:** Format terbuka terstruktur terbaca mesin seperti CSV atau JSON standar.
  - _Rationale EN_: Correct: CSV and JSON represent interoperable, structured, commonly used machine-readable schemas per Article 13.
  - _Rationale ID_: Benar: CSV dan JSON terstruktur memudahkan interoperabilitas lintas sistem sesuai hak portabilitas Pasal 13.

- **Explanation (EN)**: Article 13 guarantees the right to obtain and transmit personal data in a structured, commonly used, and electronic machine-readable format (e.g., CSV, JSON, XML).
- **Explanation (ID)**: Pasal 13 memberikan hak memperoleh dan mengirimkan data pribadi dalam bentuk terstruktur, format yang lazim digunakan, serta dapat dibaca oleh sistem elektronik seperti CSV/JSON.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0019 — pdp_rights | L3 (Analyze / situational_judgment)

- **EN Stem**: An employee disputes her disciplinary attendance timestamp accuracy with HR while her civil labor appeal awaits hearing. She invokes Article 11 asking to freeze algorithmic promotion penalties without deleting audit records yet. How does HR comply?
- **ID Stem**: Seorang pegawai memprotes keakuratan log absensi disipliner sembari menunggu penyelesaian perselisihan hubungan industrial, lalu mengajukan Pasal 11 agar pemrosesan skor penalti dibekukan sementara arsipnya tidak dihapus. Bagaimana HR mematuhinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pembatasan Sementara vs Penghapusan | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Continue executing monthly penalty deduction scripts until appellate court verdicts resolve months later. | **ID:** Tetap menjalankan pemotongan tunjangan promosi berbulan-bulan hingga putusan pengadilan berkekuatan tetap.
  - _Rationale EN_: Incorrect: Continuing disputed automated processing breaches Article 11 protection.
  - _Rationale ID_: Salah: Melanjutkan pemrosesan aktif ketika pembatasan sah diajukan melanggar hak Pasal 11.
- [   ] `opt_1`: **EN:** Mandate prior employment resignation since payroll staff hold zero Article 11 restriction protections. | **ID:** Meminta pegawai mengundurkan diri lebih dulu karena pekerja aktif tidak memiliki hak Pasal 11.
  - _Rationale EN_: Incorrect: Active employees hold full UU PDP data subject rights identically to consumers.
  - _Rationale ID_: Salah: Karyawan aktif berstatus penuh sebagai Subjek Data Pribadi di mata UU PDP.
- [KEY] `opt_2`: **EN:** Flag records to halt active penalty scoring while retaining dispute logs intact. | **ID:** Bekukan sementara pemrosesan skor penalti sembari menyimpan keutuhan arsip sengketa.
  - _Rationale EN_: Correct: Article 11 enables temporary restriction/suspension of active processing without destroying disputed evidence.
  - _Rationale ID_: Benar: Pasal 11 membolehkan subjek menunda/membatasi pemrosesan sementara data tetap tersimpan aman menunggu kepastian akurasi atau sengketa.
- [   ] `opt_3`: **EN:** Purge disputed HR attendance tables before court checks. | **ID:** Hapus tabel absensi dari server sebelum diperiksa pengadilan.
  - _Rationale EN_: Incorrect: Permanent deletion destroys litigation evidence contrary to Article 11 restriction logic.
  - _Rationale ID_: Salah: Menghapus log saat sengketa berlangsung menghilangkan barang bukti; Pasal 11 justru membatasi penggunaan sementara.

- **Explanation (EN)**: Article 11 lets data subjects request temporary restriction/delay of processing (proportionate freeze without erasure) while contesting accuracy or legal claims.
- **Explanation (ID)**: Pasal 11 memberikan hak untuk menunda atau membatasi pemrosesan data secara proporsional (menyimpan tanpa memproses aktif) selama verifikasi akurasi atau sengketa berlangsung.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0020 — pdp_rights | L5 (Evaluate / complex_case)

- **EN Stem**: Under UU TPPU anti-money-laundering law, a bank files a confidential Suspicious Financial Transaction Report (LTKM) to PPATK regarding Customer Z. Customer Z sends an Article 7 DSAR demanding immediate copies of every AML alert memo filed against him. Should the bank disclose the PPATK filing?
- **ID Stem**: Sesuai UU TPPU, bank melaporkan Transaksi Keuangan Mencurigakan (LTKM) Nasabah Z secara rahasia ke PPATK. Nasabah Z mengirim permohonan akses Pasal 7 menuntut salinan lengkap dokumen pelaporan AML atas dirinya. Apakah bank harus menyerahkan dokumen LTKM tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Kepentingan Penegakan Hukum & Keuangan | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wipe all KYC transaction audit trails immediately so neither PPATK nor Customer Z accesses logs. | **ID:** Menghapus seluruh jejak audit KYC serta transaksi agar baik PPATK maupun Nasabah Z tidak dapat memeriksanya.
  - _Rationale EN_: Incorrect: Destroying AML audit evidence breaches banking regulation and criminal obstruction rules.
  - _Rationale ID_: Salah: Pemusnahan bukti transaksi keuangan melanggar ketentuan pengawasan OJK dan UU TPPU.
- [KEY] `opt_1`: **EN:** Deny LTKM release citing Article 15 financial-stability exemptions and AML anti-tipping-off. | **ID:** Tolak membuka LTKM berdasarkan pengecualian penegakan hukum Pasal 15 serta anti-tipping-off.
  - _Rationale EN_: Correct: Article 15 shields statutory AML/law-enforcement confidentiality while still fulfilling non-exempt routine KYC requests.
  - _Rationale ID_: Benar: Pasal 15 mengecualikan pemenuhan hak akses demi kepentingan penegakan hukum dan pengawasan sektor jasa keuangan serta larangan membocorkan LTKM.
- [   ] `opt_2`: **EN:** Supply PPATK report copies within 72 hours since Article 7 overrides anti-money-laundering secrecy rules. | **ID:** Menyerahkan salinan laporan PPATK dalam 72 jam karena Pasal 7 mengesampingkan aturan kerahasiaan UU TPPU.
  - _Rationale EN_: Incorrect: Tipping off suspicious-activity suspects is a criminal AML violation anticipated cleanly by Article 15 exemptions.
  - _Rationale ID_: Salah: Membocorkan laporan LTKM kepada pihak terlapor dilarang oleh UU TPPU dan telah dikecualikan di Pasal 15 UU PDP.
- [   ] `opt_3`: **EN:** Freeze all routine Customer Z address edits indefinitely. | **ID:** Bekukan perbaikan alamat Nasabah Z di semua kanal perbankan.
  - _Rationale EN_: Incorrect: Article 15 exceptions operate narrowly and cannot suspend unrelated routine administrative rights.
  - _Rationale ID_: Salah: Pengecualian Pasal 15 diterapkan secara sempit dan proporsional, bukan membatalkan seluruh hak administratif nasabah.

- **Explanation (EN)**: Article 15 narrows data subject rights strictly when required for defense/security, law enforcement, state administrative public interest, financial sector stability, or academic research with adequate safeguards.
- **Explanation (ID)**: Pasal 15 mengecualikan pelaksanaan hak tertentu demi pertahanan/keamanan, penegakan hukum, kepentingan umum penyelenggaraan negara, stabilitas sektor jasa keuangan, dan statistik/ilmiah yang terjaga.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0021 — pdp_rights | L1 (Understand / conceptual)

- **EN Stem**: Aside from state administrative penalties assessed by the Data Protection Authority, what legal recourse does Article 12 of UU PDP provide directly to consumers harmed by negligent exposure of financial IDs?
- **ID Stem**: Selain sanksi administratif negara dari otoritas pengawas, upaya hukum perdata apa yang diberikan Pasal 12 UU PDP secara langsung bagi konsumen yang dirugikan akibat kelalaian kebocoran identitas keuangannya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Kompensasi Perdata Subjek Data | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Right to sue and claim civil damages (ganti rugi) for proven unlawful violations. | **ID:** Hak menggugat serta memperoleh ganti rugi perdata atas pelanggaran pemrosesan.
  - _Rationale EN_: Correct: Article 12 guarantees private civil remedy rights for proven breach harm.
  - _Rationale ID_: Benar: Pasal 12 memberikan hak subjek data untuk menggugat dan menerima ganti rugi apabila terjadi pelanggaran pemrosesan data pribadinya.
- [   ] `opt_1`: **EN:** Mandatory statutory payout equal to 2% of corporate annual revenue per user. | **ID:** Hak memperoleh bagian langsung 2% omzet korporasi bagi tiap nasabah terdampak.
  - _Rationale EN_: Incorrect: Up to 2% annual revenue is the maximum administrative fine payable to the state, not automatic consumer payout.
  - _Rationale ID_: Salah: Batas maksimal 2% adalah denda administratif negara (Pasal 57), bukan nominal kompensasi otomatis perorangan.
- [   ] `opt_2`: **EN:** Authority allowing injured individuals to seize company office hardware ahead of civil trials. | **ID:** Wewenang menyita perangkat keras komputer kantor perusahaan secara sepihak sebelum sidang pengadilan.
  - _Rationale EN_: Incorrect: Individuals claim damages via civil court/ADR rather than extrajudicial hardware seizure.
  - _Rationale ID_: Salah: Penuntutan ganti rugi ditempuh lewat jalur hukum atau mediasi sah, bukan penyitaan aset sepihak.
- [   ] `opt_3`: **EN:** Civil lawsuit immunity for any Controller filing timely 72-hour regulatory breach notices. | **ID:** Gugatan perdata gugur otomatis apabila pengendali telah melapor insiden tepat waktu dalam 3×24 jam.
  - _Rationale EN_: Incorrect: Timely notification satisfies reporting duties yet never extinguishes civil liability for security negligence.
  - _Rationale ID_: Salah: Kepatuhan melapor insiden 3×24 jam tidak menghapus hak subjek menuntut ganti rugi kerugian nyata akibat kelalaian pengamanan.

- **Explanation (EN)**: Article 12 complements administrative enforcement (Article 57) by giving harmed data subjects standing to claim civil compensation for unlawful data violations.
- **Explanation (ID)**: Pasal 12 melengkapi pengawasan administratif dengan hak langsung subjek data untuk mengajukan gugatan ganti rugi atas pelanggaran pemrosesan data pribadinya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0022 — pdp_rights | L2 (Apply / situational_judgment)

- **EN Stem**: An insurance portal renders its UU PDP privacy consent popup inside an unlabelled raster PNG image lacking keyboard focus or screen-reader text. Why should Compliance block launch?
- **ID Stem**: Portal asuransi menampilkan pop-up persetujuan privasi UU PDP berupa gambar PNG statis tanpa teks alternatif pembaca layar maupun navigasi papan ketik. Mengapa tim kepatuhan wajib menahan rilisnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Keteraksesan Penyandang Disabilitas | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Raster PNG graphics consume excessive cellular 4G mobile bandwidth across rural provinces. | **ID:** Gambar PNG memakan kuota data seluler 4G terlalu besar bagi pelanggan asuransi di daerah terpencil.
  - _Rationale EN_: Incorrect: Network bandwidth optimization is engineering, whereas legal non-compliance stems from disability exclusion and illegibility.
  - _Rationale ID_: Salah: Masalah hukum utamanya adalah pelanggaran keteraksesan disabilitas dan kejelasan informasi pemrosesan, bukan sekadar ukuran file.
- [   ] `opt_1`: **EN:** UUID opt-in audit timestamps fail to embed inside compressed lossless image textures. | **ID:** Stempel waktu persetujuan UUID tidak dapat disematkan di dalam file ekspor gambar grafis statis.
  - _Rationale EN_: Incorrect: Audit timestamps reside server-side; the defect is inaccessible user-facing communication.
  - _Rationale ID_: Salah: Rekaman log persetujuan tersimpan di backend; hambatan utamanya terletak pada aksesibilitas bagi subjek data.
- [   ] `opt_2`: **EN:** Insurance laws ban digital consent overlays surpassing 200 words regardless of HTML tags. | **ID:** Regulasi asuransi melarang kotak dialog melebihi dua ratus kata tanpa memandang atribut aksesibilitas.
  - _Rationale EN_: Incorrect: Regulatory guidance encourages layered plain notices without arbitrary 200-word bans.
  - _Rationale ID_: Salah: Tidak ada larangan batas dua ratus kata; informasi justru boleh disajikan berlapis selama jelas dan lengkap.
- [KEY] `opt_3`: **EN:** Articles 21 & 26 mandate intelligible, disability-accessible text rather than flat images. | **ID:** Pasal 21 & 26 menuntut bahasa jelas yang dapat diakses penyandang disabilitas.
  - _Rationale EN_: Correct: Screen-reader accessibility and plain-language disclosures fulfill statutory clear-format and disability safeguards.
  - _Rationale ID_: Benar: Keterbacaan bagi penyandang disabilitas serta kejelasan informasi mengharuskan format teks HTML semantik yang dapat diakses pembaca layar.

- **Explanation (EN)**: UU PDP requires transparent disclosures in clear understandable language (Art. 21) and specific communication care for persons with disabilities (Art. 26).
- **Explanation (ID)**: Pasal 21 dan 26 menuntut keterbukaan bahasa yang mudah dipahami serta tata cara penyampaian khusus yang menjangkau penyandang disabilitas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0023 — pdp_rights | L2 (Apply / situational_judgment)

- **EN Stem**: A telehealth app rectifies a wrong blood-type value under Article 6 after previously sharing that clinical summary with an external partner pharmacy lab. What follow-up obligation applies?
- **ID Stem**: Aplikasi telehealth memperbaiki kesalahan golongan darah pasien sesuai Pasal 6, padahal ringkasan klinis salah tersebut sebelumnya sempat dikirim ke laboratorium mitra eksternal. Kewajiban lanjutan apa yang berlaku?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Sinkronisasi Pembaruan ke Prosesor/Mitra | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Purge both patient medical portals and cut off pharmacy dispensing permanently to prevent risk. | **ID:** Menghapus permanen seluruh akun pasien serta menghentikan layanan farmasi untuk menghindari risiko hukum.
  - _Rationale EN_: Incorrect: Fixing the wrong blood type accurately solves the error without cutting care.
  - _Rationale ID_: Salah: Koreksi akurasi adalah perbaikan data, bukan penghentian layanan medis pasien.
- [   ] `opt_1`: **EN:** Wait for annual physical exams before syncing partner caches. | **ID:** Tunggu pemeriksaan fisik tahunan sebelum sinkronkan data lab.
  - _Rationale EN_: Incorrect: Delayed clinical synchronization violates statutory timeliness and creates medical safety risk.
  - _Rationale ID_: Salah: Menunda koreksi data klinis melanggar batas waktu 3 × 24 jam serta mengancam keselamatan pasien.
- [KEY] `opt_2`: **EN:** Notify the partner lab promptly to synchronize fixed records within 3 × 24 hours. | **ID:** Teruskan pembaruan koreksi segera ke laboratorium mitra dalam tenggat 3 × 24 jam.
  - _Rationale EN_: Correct: Accuracy and downstream integrity prevent dangerous clinical dispensing based on stale partner caches.
  - _Rationale ID_: Benar: Pembaruan informasi kesalahan wajib diteruskan kepada prosesor/pihak penerima terkait agar data tetap akurat dan tidak membahayakan pasien.
- [   ] `opt_3`: **EN:** Leave external partner labs untouched to alert patients. | **ID:** Biarkan data mitra apa adanya dan minta pasien menelepon.
  - _Rationale EN_: Incorrect: Placing remediation burden onto harmed patients violates Controller accuracy accountability.
  - _Rationale ID_: Salah: Pengendali bertanggung jawab menindaklanjuti perbaikan ke mitra yang menerima data atas perintahnya.

- **Explanation (EN)**: Controllers bear ongoing Article 29/30 accuracy duties, requiring prompt propagation of verified corrections to Processors and connected recipients.
- **Explanation (ID)**: Kewajiban keakuratan Pasal 29 dan pembaruan Pasal 30 menuntut Pengendali memastikan prosesor maupun mitra penerima data turut menyesuaikan koreksi tepat waktu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0024 — pdp_rights | L3 (Analyze / analytical)

- **EN Stem**: Compare (A) a public PT company generic office landline `+62-21-5550100` & generic `info@company.co.id`, versus (B) the Procurement Director personal mobile number & home NIK saved inside the vendor file. How does Article 1 classify them?
- **ID Stem**: Bandingkan (A) nomor telepon kantor umum PT `+62-21-5550100` & `info@company.co.id`, dengan (B) nomor HP pribadi & NIK Direktur Pengadaan di berkas vendor. Bagaimana Pasal 1 UU PDP membedakannya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Data Orang Perseorangan vs Badan Hukum | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Generic `info@` mailboxes convert permanently into personal data whenever clerical teams view tickets. | **ID:** Alamat umum `info@` otomatis berubah menjadi data pribadi setiap kali staf membuka kotak masuk layanan.
  - _Rationale EN_: Incorrect: Shared generic role mailboxes without personal names do not convert into individual identifiers.
  - _Rationale ID_: Salah: Alamat email peran fungsional umum tanpa identitas individu bukan data pribadi orang perseorangan.
- [KEY] `opt_1`: **EN:** Item B identifies a natural person under UU PDP; generic hotline A alone does not. | **ID:** Butir B mengidentifikasi individu orang perseorangan; kontak umum PT A saja bukan.
  - _Rationale EN_: Correct: Article 1(1)&(6) define Personal Data around identified/identifiable natural persons (orang perseorangan), not corporate entities themselves.
  - _Rationale ID_: Benar: Pasal 1 mendefinisikan Data Pribadi merujuk pada orang perseorangan yang teridentifikasi/dapat diidentifikasi, bukan badan hukum korporat semata.
- [   ] `opt_2`: **EN:** Both PT hotlines and executive NIK fall under child protections. | **ID:** Nomor kantor PT maupun NIK direktur masuk kategori spesifik.
  - _Rationale EN_: Incorrect: Generic B2B office contact strings do not identify natural individuals.
  - _Rationale ID_: Salah: Informasi korporat umum perusahaan tidak otomatis menjadi data pribadi orang perseorangan.
- [   ] `opt_3`: **EN:** Neither qualifies because corporate vendor onboarding folders count strictly as B2B commercial contracts. | **ID:** Keduanya di luar cakupan UU PDP karena berkas onboarding pemasok termasuk kontrak niaga B2B.
  - _Rationale EN_: Incorrect: Individual employee/director IDs inside B2B contracts remain protected UU PDP Personal Data.
  - _Rationale ID_: Salah: Data pribadi individu karyawan atau direksi di dalam dokumen B2B tetap dilindungi penuh oleh UU PDP.

- **Explanation (EN)**: UU PDP Article 1 covers data concerning identified or identifiable living natural persons (orang perseorangan). Pure corporate entity addresses without individual identifiers lie outside personal data, whereas individual staff/director contacts inside B2B folders are protected.
- **Explanation (ID)**: Pasal 1 UU PDP melindungi data tentang orang perseorangan yang teridentifikasi atau dapat diidentifikasi. Identitas badan usaha umum di luar cakupan tersebut, namun data pribadi pengurus/karyawan di berkas B2B tetap dilindungi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0025 — pdp_rights | L2 (Apply / analytical)

- **EN Stem**: An insurance platform logged 200 valid verified DSAR tickets (rectification, copies, consent withdrawals) in Q3: 164 closed within 48 hours, 22 closed at 68 hours, and 14 closed at 96 hours due to manual ERP handoffs. What percentage complied with the 3 × 24h SLA?
- **ID Stem**: Perusahaan asuransi mencatat 200 tiket DSAR terverifikasi (perbaikan, akses salinan, tarik izin) di kuartal III: 164 selesai dalam 48 jam, 22 selesai di 68 jam, dan 14 molor hingga 96 jam. Berapa persentase tiket yang memenuhi SLA wajib 3 × 24 jam?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pengukuran Kepatuhan Waktu Layanan DSAR | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 93.0% compliant (186 of 200 within 72h) | **ID:** 93,0% patuh (186 dari 200 tuntas <= 72 jam)
  - _Rationale EN_: Correct: 164 (48h) + 22 (68h) = 186 within the 72h (3×24h) ceiling; 186 / 200 = 93.0%, leaving 7.0% non-compliant backlog to remediate.
  - _Rationale ID_: Benar: 164 + 22 = 186 tiket selesai sebelum batas 72 jam (3×24 jam); 186 / 200 = 93,0%, sisanya 14 tiket melampaui batas hukum.
- [   ] `opt_1`: **EN:** 82.0% compliant (counting strictly 48h closes) | **ID:** 82,0% patuh (hanya menghitung batas 48 jam)
  - _Rationale EN_: Incorrect: Statutory UU PDP cap is 3 × 24 hours (72h), so 68-hour tickets remain compliant.
  - _Rationale ID_: Salah: Batas hukum UU PDP adalah 3 × 24 jam (72 jam), sehingga penyelesaian 68 jam masih patuh.
- [   ] `opt_2`: **EN:** 100.0% compliant assuming 30-day statutory caps | **ID:** 100,0% patuh memakai acuan batas 30 hari
  - _Rationale EN_: Incorrect: UU PDP enforces strict 3×24 hour caps rather than GDPR 30-day windows.
  - _Rationale ID_: Salah: UU PDP menetapkan tenggat jauh lebih ketat (3 × 24 jam) dibanding 30 hari pada GDPR.
- [   ] `opt_3`: **EN:** 89.0% compliant subtracting 22 tickets cleanly | **ID:** 89,0% patuh (keliru mengurangkan 22 tiket)
  - _Rationale EN_: Incorrect: Arithmetic error; 164 + 22 = 186 compliant tickets out of 200.
  - _Rationale ID_: Salah: Kekeliruan hitung numerik karena 164 + 22 = 186 dari total 200 tiket.

- **Explanation (EN)**: UU PDP DSAR fulfillment limits sit strictly at 3 × 24 hours (72h). Both 48h (164) and 68h (22) pass -> 186 / 200 = 93.0%, leaving 14 breaching tickets requiring automation.
- **Explanation (ID)**: SLA pemenuhan hak DSAR di UU PDP ialah maksimal 3 × 24 jam (72 jam). Tiket 48 jam (164) dan 68 jam (22) seluruhnya patuh -> 186 / 200 = 93,0%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0026 — pdp_rights | L5 (Analyze / complex_case)

- **EN Stem**: Analytics teams replace customer NIKs with salted SHA-256 tokens using an internal secret salt key stored on a separate vault so BI dashboards can link returning buyers across years. Does that dataset escape UU PDP regulation as "anonymous data"?
- **ID Stem**: Tim analitik mengganti NIK pelanggan dengan token SHA-256 bergaram rahasia yang disimpan di vault terpisah agar dasbor BI masih dapat menghubungkan transaksi berulang individu lintas tahun. Apakah himpunan data ini lepas dari cakupan UU PDP sebagai data anonim?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Data Pseudonim vs Data Anonim Sejati | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Any SHA-256 hash removes Personal Data status immediately. | **ID:** Fungsi hash SHA-256 menghapus status Data Pribadi seketika.
  - _Rationale EN_: Incorrect: Deterministic salted hashes enabling persistent longitudinal singling-out count as pseudonymization.
  - _Rationale ID_: Salah: Hashing deterministik yang masih mengizinkan pelacakan perilaku satu individu tetap masuk kategori pseudonimisasi.
- [   ] `opt_1`: **EN:** Yes, if SQL hides real name columns outside BI dashboards. | **ID:** Ya, sepanjang nama asli disembunyikan di luar tampilan SQL.
  - _Rationale EN_: Incorrect: Holding linkage tables elsewhere on company servers preserves identifiability.
  - _Rationale ID_: Salah: Penyimpanan tabel pemetaan di server lain perusahaan membuat data tersebut masih dapat diidentifikasi kembali.
- [   ] `opt_2`: **EN:** Exempt whenever analytics dashboards generate BI trend charts strictly inside executive boardrooms. | **ID:** Dikecualikan apabila dasbor analitik dipakai khusus untuk laporan tren internal jajaran direksi perusahaan.
  - _Rationale EN_: Incorrect: Internal executive processing still relies on lawful basis and security obligations under UU PDP.
  - _Rationale ID_: Salah: Pemrosesan internal perusahaan tetap memerlukan dasar hukum sah dan kendali pengamanan UU PDP.
- [KEY] `opt_3`: **EN:** No; linkable pseudonymous tokens tracking individuals remain governed Personal Data. | **ID:** Tidak; token pseudonim yang masih dapat ditautkan ke individu tetap merupakan Data Pribadi.
  - _Rationale EN_: Correct: As long as an individual remains identifiable directly or indirectly via held salts or linkage tables, UU PDP applies.
  - _Rationale ID_: Benar: Selama individu masih dapat diidentifikasi atau ditautkan ulang melalui kunci/tabel penghubung, statusnya tetap Data Pribadi (pseudonim), bukan anonim sejati.

- **Explanation (EN)**: Pseudonymization reduces exposure risk yet preserves indirect identifiability (still governed by UU PDP). True anonymization irreversibly strips re-identification paths even with auxiliary keys.
- **Explanation (ID)**: Pseudonimisasi meningkatkan pengamanan namun tetap berstatus Data Pribadi selama tautan identifikasi masih dimungkinkan; anonimisasi sejati meniadakan keterkaitan ke individu secara tidak dapat dipulihkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0027 — pdp_breach | L1 (Remember / conceptual)

- **EN Stem**: At 09:00 Monday, security analysts confirm attackers exfiltrated 15,000 unencrypted customer KYC files. Under Article 46 UU PDP, who must receive written breach notification within 3 × 24 hours and what three core details belong inside?
- **ID Stem**: Pada Senin pukul 09.00, tim keamanan mengonfirmasi peretas mencuri 15.000 berkas KYC nasabah tanpa enkripsi. Menurut Pasal 46 UU PDP, siapa pihak yang wajib menerima pemberitahuan tertulis dalam 3 × 24 jam beserta tiga muatan wajibnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Notifikasi Tertulis 3×24 Jam & Muatan Wajib | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Issue one generic press notice post-forensics at Day 45 rather than tracking 72-hour timelines. | **ID:** Menerbitkan siaran pers umum setelah investigasi forensik tuntas dalam 45 hari menggantikan notifikasi 72 jam.
  - _Rationale EN_: Incorrect: Waiting 45 days misses the binding 3 × 24 hour legal notification window.
  - _Rationale ID_: Salah: Penundaan 45 hari melampaui batas tegas maksimal 3 × 24 jam setelah kegagalan terdeteksi.
- [   ] `opt_1`: **EN:** Notify corporate software vendors internally while keeping executive reviews private. | **ID:** Memberitahukan penyedia perangkat lunak prosesor secara internal tanpa laporan eksternal.
  - _Rationale EN_: Incorrect: External breach notification to Authority and impacted subjects is non-negotiable under Article 46.
  - _Rationale ID_: Salah: Notifikasi internal ke vendor tidak menggantikan kewajiban pelaporan hukum eksternal Pasal 46.
- [KEY] `opt_2`: **EN:** Data Subjects and Supervisory Authority: exposed data, when/how, and handling steps. | **ID:** Subjek Data dan Lembaga Pengawas: data terungkap, waktu/cara, serta upaya penanganan.
  - _Rationale EN_: Correct: Article 46 specifies written delivery within 3×24h to both Data Subjects and the Lembaga with those exact 3 disclosures.
  - _Rationale ID_: Benar: Pasal 46 mewajibkan notifikasi tertulis paling lambat 3×24 jam kepada Subjek Data dan Lembaga berisi data yang terungkap, kapan/bagaimana terjadi, dan upaya penanganannya.
- [   ] `opt_3`: **EN:** Notify Regulators silently hiding alerts from consumers. | **ID:** Lapor Lembaga Pengawas diam-diam tanpa memberi tahu subjek.
  - _Rationale EN_: Incorrect: Article 46 mandates notifying BOTH Data Subjects and the Authority.
  - _Rationale ID_: Salah: Pasal 46 mewajibkan penyampaian pemberitahuan kepada Subjek Data Pribadi sekaligus Lembaga Pengawas.

- **Explanation (EN)**: Article 46 mandates written notice within 3 × 24 hours upon personal data protection failure to BOTH impacted Data Subjects and the Supervisory Authority covering exposed data, when/how, and remediation measures.
- **Explanation (ID)**: Pasal 46 mewajibkan pemberitahuan tertulis maksimal 3 × 24 jam sejak diketahui terjadi kegagalan pelindungan data kepada Subjek Data Pribadi dan Lembaga, memuat jenis data, waktu/cara kejadian, dan langkah penanganannya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0028 — pdp_breach | L2 (Apply / situational_judgment)

- **EN Stem**: An outsourced email marketing Processor detects misconfigured S3 storage exposing an Indonesian bank customer campaign list for six hours. How should the Data Processing Agreement govern notification between Processor and Bank?
- **ID Stem**: Vendor email pemasaran (Prosesor) mendeteksi kerentanan penyimpanan S3 yang mengekspos daftar nasabah bank selama enam jam. Bagaimana perjanjian pemrosesan data wajib mengatur pelaporan antara Prosesor dan Bank (Pengendali)?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Kewajiban Eskalasi Prosesor ke Pengendali | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Instruct the marketing Processor to notify bank account holders straight away bypassing Bank sign-off. | **ID:** Meminta Prosesor menyurati nasabah bank langsung secara sepihak tanpa konfirmasi maupun persetujuan Bank.
  - _Rationale EN_: Incorrect: Unauthorized vendor notices fragment incident accuracy and breach Controller governance.
  - _Rationale ID_: Salah: Prosesor tidak boleh bertindak melampaui instruksi tertulis Pengendali dalam komunikasi insiden nasabah.
- [KEY] `opt_1`: **EN:** Require rapid Processor notice (e.g., <= 12–24h) so Bank satisfies its 72h deadline. | **ID:** Wajibkan Prosesor segera melapor (misal <= 12–24 jam) agar Bank tetap memenuhi 3×24 jam.
  - _Rationale EN_: Correct: Because legal responsibility to Authority/Subjects sits with Controller under 72h clock, Contracts force rapid Processor reporting.
  - _Rationale ID_: Benar: Tenggat hukum 3×24 jam dihitung saat Pengendali mengetahui/menangani kegagalan; kontrak DPA wajib memaksa Prosesor melapor secepatnya.
- [   ] `opt_2`: **EN:** Let Processors take 72h internally before calling Bank. | **ID:** Izinkan Prosesor memakai 72 jam penuh sebelum lapor ke Bank.
  - _Rationale EN_: Incorrect: Holding an incident for 72h leaves zero window for the Bank to fulfill its own 3×24h statutory notice.
  - _Rationale ID_: Salah: Jika Prosesor menunda laporan hingga 72 jam, Bank kehilangan waktu untuk mengirim notifikasi Pasal 46.
- [   ] `opt_3`: **EN:** Restrict Bank security reviewers from viewing Processor logs citing multi-tenant SaaS architecture privacy. | **ID:** Melarang Bank mengakses kronologi insiden Prosesor atas alasan isolasi sistem SaaS multi-tenant.
  - _Rationale EN_: Incorrect: Article 51 / Controller oversight preserves audit and breach telemetry cooperation rights.
  - _Rationale ID_: Salah: Pengendali berhak menerima fakta kronologis yang dibutuhkan untuk pelaporan kegagalan pelindungan data.

- **Explanation (EN)**: Controllers bear statutory Article 46 reporting deadlines; binding Data Processing Agreements compel Processors to escalate detected security failures rapidly (e.g., <= 24h) alongside cooperation.
- **Explanation (ID)**: Pengendali memikul kewajiban pelaporan 3×24 jam ke otoritas dan subjek; karenanya perjanjian tertulis dengan Prosesor wajib mengatur eskalasi insiden secepatnya (misal <= 24 jam).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0029 — pdp_breach | L2 (Apply / situational_judgment)

- **EN Stem**: An auditor backpack carrying an HR work laptop is stolen at a Jakarta train station. Full BitLocker AES-256 volume encryption paired with TPM lock and enforced screen-lock stood verified on the device, with keys absent from the bag. How does encryption mitigate exposure?
- **ID Stem**: Laptop staf SDM hilang dicuri di stasiun kereta Jakarta, namun perangkat terbukti terenkripsi penuh BitLocker AES-256 berbasis TPM dengan layar terkunci otomatis dan kunci pemulihan terpisah. Bagaimana enkripsi ini memengaruhi dampak kebocoran?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Enkripsi & Penilaian Risiko Pencurian Aset | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Strong disk encryption with isolated keys proves Article 35 control and lowers harm risk. | **ID:** Enkripsi disk ber-kunci terpisah membuktikan kontrol Pasal 35 serta menekan dampak paparan.
  - _Rationale EN_: Correct: Article 35 demands proportional technical safeguards; verified strong encryption materially limits data compromise harm.
  - _Rationale ID_: Benar: Penerapan enkripsi kuat sesuai Pasal 35 menekan risiko terungkapnya data pribadi secara nyata sehingga mendukung penilaian dampak insiden.
- [   ] `opt_1`: **EN:** Encryption waives all internal lost-laptop incident logging. | **ID:** Enkripsi menghapus kewajiban pencatatan pada log insiden.
  - _Rationale EN_: Incorrect: Physical theft still requires logging inside security registers, remote wipe commands, and DPO risk evaluation.
  - _Rationale ID_: Salah: Kehilangan perangkat tetap harus dicatat dalam register insiden, di-remote-wipe, dan dikaji risiko aktualnya oleh DPO.
- [   ] `opt_2`: **EN:** Full-disk encryption incurs identical automatic 2% turnover penalties matching open plaintext leaks. | **ID:** Perusahaan tetap otomatis dikenai denda 2% secara seragam tanpa membedakan disk terenkripsi atau terbuka.
  - _Rationale EN_: Incorrect: Article 57 sanction assessment weighs implemented technical security controls (encryption, minimization) as key factors.
  - _Rationale ID_: Salah: Tingkat kepatuhan kontrol pengamanan Pasal 35 (termasuk enkripsi) menjadi pertimbangan penting dalam penilaian pelanggaran.
- [   ] `opt_3`: **EN:** Unencrypted Excel sheets locked via 4-digit legacy ZIP codes carry equal legal cryptographic safety. | **ID:** File Excel terbuka berproteksi sandi ZIP 4 digit dinilai memiliki kekuatan pengamanan hukum yang setara.
  - _Rationale EN_: Incorrect: Weak 4-digit legacy archive locks are trivially cracked offline and fail modern cryptographic standards.
  - _Rationale ID_: Salah: Sandi ZIP 4 digit mudah dijebol dan tidak setara dengan enkripsi AES-256 berbasis TPM.

- **Explanation (EN)**: Article 35 obligates Controllers to deploy appropriate technical & operational protections against unlawful disclosure. Verified AES-256 encryption with isolated keys strongly reduces breach exposure during hardware theft while still requiring formal incident evaluation.
- **Explanation (ID)**: Pasal 35 mewajibkan pengamanan teknis dan organisasional yang proporsional; enkripsi AES-256 terverifikasi beserta kunci aman secara signifikan menekan risiko keterbacaan data walau pencatatan insiden internal tetap wajib.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0030 — pdp_breach | L3 (Analyze / situational_judgment)

- **EN Stem**: Hospital reception clerks frequently look up inpatient files belonging to public figures who visited different clinic wards out of curiosity, as every clerk holds shared read access nationwide. Which UU PDP safeguards are violated?
- **ID Stem**: Petugas administrasi loket rumah sakit kerap membuka rekam pasien figur publik dari bangsal lain sekadar rasa ingin tahu karena seluruh staf memiliki hak baca penuh nasional. Pengamanan UU PDP mana yang dilanggar?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Kontrol Akses Karyawan & RBAC | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Permitted if clerks verbally avoid monitor snapshots. | **ID:** Boleh selama petugas berjanji lisan tidak memotret layar.
  - _Rationale EN_: Incorrect: Unauthorized curiosity queries already constitute unlawful internal access breaches regardless of photos.
  - _Rationale ID_: Salah: Mengakses rekam pasien tanpa keperluan layanan klinis sah sudah merupakan akses tidak sah meskipun tanpa memotret.
- [   ] `opt_1`: **EN:** Constitutes actionable violation strictly if outside journalists broadcast clinical histories publicly. | **ID:** Baru melanggar UU PDP apabila wartawan media cetak menerbitkan riwayat pasien tersebut di surat kabar.
  - _Rationale EN_: Incorrect: Internal unauthorized access inside hospital systems already breaches confidentiality and access control duties.
  - _Rationale ID_: Salah: Pengungkapan tidak sah internal pegawai sudah melanggar ketentuan keamanan Pasal 35-39 walau belum masuk media.
- [   ] `opt_2`: **EN:** Remediated efficiently by purging clerk lookup timestamps nightly so audit databases stay clean. | **ID:** Diselesaikan efisien dengan menonaktifkan log waktu akses petugas setiap malam agar catatan tetap bersih.
  - _Rationale EN_: Incorrect: Turning off audit trails obstructs forensics and violates Article 31 accountability.
  - _Rationale ID_: Salah: Menghapus jejak audit justru menghilangkan akuntabilitas pengawasan serta melanggar kewajiban pengamanan.
- [KEY] `opt_3`: **EN:** Violates Articles 35–39 least-privilege RBAC and staff supervision duties. | **ID:** Melanggar kontrol akses minimum RBAC dan pengawasan pegawai Pasal 35–39.
  - _Rationale EN_: Correct: Allowing unrestricted nationwide lookups violates access limitation and active internal personnel supervision duties.
  - _Rationale ID_: Benar: Hak baca bebas lintas bangsal melanggar kewajiban pengendalian akses terbatas serta pengawasan pegawai di bawah kendali Pengendali.

- **Explanation (EN)**: Articles 35–39 oblige Controllers to prevent unlawful processing via RBAC least-privilege controls, access audit trails, and ongoing supervision of employees under their authority.
- **Explanation (ID)**: Pasal 35–39 mewajibkan Pengendali mencegah pemrosesan tidak sah lewat kontrol akses minimum (RBAC), audit log, serta pengawasan langsung terhadap staf yang mengakses data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0031 — pdp_breach | L1 (Remember / conceptual)

- **EN Stem**: Compare Article 57 administrative sanctions issued by Indonesia Data Protection Authority after sustained non-compliance and negligence. What are the four statutory administrative sanctions and maximum monetary cap?
- **ID Stem**: Tinjau sanksi administratif Pasal 57 UU PDP yang dapat dijatuhkan lembaga pengawas atas ketidakpatuhan pengendali. Apa empat bentuk sanksi administratif dan batas denda maksimalnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Jenis Sanksi & Plafon Denda 2% | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Flat Rp 50M fine identical across micro shops and clouds. | **ID:** Denda tetap Rp 50 juta sama rata bagi warung serta korporasi.
  - _Rationale EN_: Incorrect: Fines scale as up to 2% of annual revenue/income variables rather than flat Rp 50M sums.
  - _Rationale ID_: Salah: Denda administratif dihitung berbasis persentase hingga maks 2% pendapatan tahunan sesuai proporsionalitas pelanggaran.
- [   ] `opt_1`: **EN:** Mandatory three-month shutdown of storefronts paired with 4% EU GDPR equivalent turnover fines. | **ID:** Penutupan toko fisik tiga bulan penuh ditambah denda setara 4% omzet mengikuti pola EU GDPR.
  - _Rationale EN_: Incorrect: 4% reflects EU GDPR tiers, whereas Indonesia UU PDP sets its maximum administrative cap at 2%.
  - _Rationale ID_: Salah: Angka 4% merujuk GDPR Uni Eropa, sedangkan batas maksimal denda administratif UU PDP Indonesia ialah 2%.
- [KEY] `opt_2`: **EN:** Written warning, suspension, deletion order, and fines up to 2% annual revenue. | **ID:** Peringatan tertulis, penghentian sementara, perintah hapus, serta denda maks 2% omzet.
  - _Rationale EN_: Correct: Article 57(2)-(3) codifies those exact four graduated administrative penalties capped at 2% annual revenue/variable.
  - _Rationale ID_: Benar: Pasal 57 ayat (2)-(3) menetapkan keempat sanksi administratif berjenjang tersebut dengan batas denda maksimal 2% dari pendapatan tahunan.
- [   ] `opt_3`: **EN:** Immediate corporate bankruptcy liquidation alongside 10% total balance-sheet asset forfeiture penalties. | **ID:** Pembubaran perusahaan secara otomatis ditambah penyitaan 10% total kekayaan aset korporasi.
  - _Rationale EN_: Incorrect: Monetary fines cap at 2% annual revenue; dissolution is not among Art. 57(2) administrative penalties.
  - _Rationale ID_: Salah: Batas denda administratif Pasal 57 adalah 2% pendapatan tahunan dan pembubaran paksa bukan sanksi standar ayat (2).

- **Explanation (EN)**: Article 57 specifies four administrative sanctions—written reprimand, temporary processing freeze, deletion/destruction order, and administrative fine capped at maximum 2% of annual revenue/income.
- **Explanation (ID)**: Pasal 57 ayat (2) memuat 4 sanksi administratif: peringatan tertulis, penghentian sementara pemrosesan, penghapusan/pemusnahan data, dan denda administratif paling tinggi 2% dari pendapatan/penerimaan tahunan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0032 — pdp_breach | L2 (Apply / analytical)

- **EN Stem**: Briefing the Board Audit Committee on worst-case Article 57(3) administrative penalty ceilings for a company posting Rp 450 billion in annual audited revenue, what is the statutory administrative fine cap?
- **ID Stem**: Dalam paparan kepada Komite Audit mengenai skenario batas atas sanksi administratif Pasal 57 ayat (3) bagi korporasi berpendapatan tahunan Rp 450 miliar, berapa nilai plafon denda administratif maksimalnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Perhitungan Plafon Denda 2% | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rp 900,000,000 (0.2% misapplied ceiling) | **ID:** Rp 900.000.000 (salah hitung 0,2%)
  - _Rationale EN_: Incorrect: Drops a factor of ten by multiplying 0.002 instead of 0.02.
  - _Rationale ID_: Salah: Mengalikan 0,002 (0,2%) alih-alih 0,02 (2%).
- [KEY] `opt_1`: **EN:** Rp 9,000,000,000 (2% statutory ceiling) | **ID:** Rp 9.000.000.000 (batas maksimal 2%)
  - _Rationale EN_: Correct: 2% × Rp 450,000,000,000 = Rp 9,000,000,000 maximum administrative fine exposure.
  - _Rationale ID_: Benar: 2% × Rp 450.000.000.000 = Rp 9.000.000.000 sebagai plafon denda administratif tertinggi Pasal 57 ayat (3).
- [   ] `opt_2`: **EN:** Rp 18,000,000,000 (4% statutory ceiling) | **ID:** Rp 18.000.000.000 (plafon 4%)
  - _Rationale EN_: Incorrect: Applies GDPR 4% multiplier instead of UU PDP Article 57 2% ceiling.
  - _Rationale ID_: Salah: Memakai pengali 4% GDPR, bukan batas maksimal 2% UU PDP RI.
- [   ] `opt_3`: **EN:** Rp 4,500,000,000 (1% flat deduction cap) | **ID:** Rp 4.500.000.000 (potongan rata 1%)
  - _Rationale EN_: Incorrect: Halves the statutory maximum 2% upper bound.
  - _Rationale ID_: Salah: Hanya menghitung setengah dari batas maksimal 2% dalam Pasal 57.

- **Explanation (EN)**: Article 57(3) sets the maximum administrative monetary fine at 2% of annual revenue against affected variables: 0.02 × Rp 450B = Rp 9 billion.
- **Explanation (ID)**: Pasal 57 ayat (3) menetapkan denda administratif paling tinggi 2% dari pendapatan tahunan: 0,02 × Rp 450 miliar = Rp 9 miliar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0033 — pdp_breach | L3 (Analyze / situational_judgment)

- **EN Stem**: An insider broker deliberately steals 50,000 banking KYC profiles to sell them on an underground marketplace for financial gain. Beyond administrative corporate audits, which legal category in Articles 67–70 addresses this deliberate act?
- **ID Stem**: Seorang oknum dalam sengaja mencuri 50.000 data KYC nasabah bank lalu memperjualbelikannya di forum gelap demi keuntungan pribadi. Di luar audit administratif korporasi, ketentuan Pasal 67–70 mana yang menjerat tindakan sengaja tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pidana Pencurian & Penjualan Data Pribadi | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Criminal offenses carrying prison terms and up to 10× corporate fine multipliers. | **ID:** Tindak pidana berancaman penjara serta pemberatan denda korporasi hingga 10 kali.
  - _Rationale EN_: Correct: Intentional theft, unlawful sale, or forgery of personal data invokes serious criminal sanctions under Chapter XIV.
  - _Rationale ID_: Benar: Perolehan dan pengungkapan/penjualan data pribadi secara melawan hukum dengan sengaja diancam pidana penjara serta denda Pasal 67–70.
- [   ] `opt_1`: **EN:** Mild non-punitive compliance notices granting thirty days of procedural cure. | **ID:** Hanya sanksi peringatan administratif tertulis ringan dengan masa perbaikan 30 hari tanpa unsur pidana.
  - _Rationale EN_: Incorrect: Intentional malicious data theft and sale trigger direct criminal prosecution.
  - _Rationale ID_: Salah: Pencurian dan jual-beli data pribadi dengan sengaja merupakan tindak pidana murni, bukan pelanggaran administratif ringan.
- [   ] `opt_2`: **EN:** Exempt from prosecution once banks compensate clients via free credit monitoring. | **ID:** Bebas dari tuntutan pidana bila bank memberi layanan pemantauan kredit gratis.
  - _Rationale EN_: Incorrect: Victim compensation reduces civil tension without erasing statutory criminal prosecution for intentional theft.
  - _Rationale ID_: Salah: Pemulihan ganti rugi kepada korban tidak menghapus pertanggungjawaban tindak pidana pelaku.
- [   ] `opt_3`: **EN:** Prosecuted criminally strictly if stolen records contain foreign citizen passport IDs. | **ID:** Hanya dipidana apabila data curian tersebut berasal dari warga negara asing pemegang paspor luar negeri.
  - _Rationale EN_: Incorrect: Articles 67–70 protect all protected data subjects without foreign nationality conditions.
  - _Rationale ID_: Salah: Ketentuan pidana UU PDP melindungi seluruh subjek data di dalam cakupan undang-undang.

- **Explanation (EN)**: UU PDP Chapter XIV (Articles 67–70) criminalizes intentional unlawful acquisition, unlawful disclosure, misuse, and fabrication of personal data—with prison/fines for individuals and up to 10× criminal fine multipliers plus asset sanctions for corporations.
- **Explanation (ID)**: Bab XIV (Pasal 67–70) UU PDP mengancam pidana penjara dan denda berat bagi perolehan, pengungkapan, penyalahgunaan, serta pemalsuan data pribadi secara sengaja, termasuk pemberatan korporasi maksimal 10 kali denda pidana.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0034 — pdp_breach | L3 (Analyze / situational_judgment)

- **EN Stem**: SOC alerts spot anomalous SQL database exports Friday evening; by Saturday 10:00 forensics confirm customer table rows containing NIKs exited to an external IP. Executives suggest deferring official "discovery date" two weeks until full root-cause code fixes end. Is that compliant?
- **ID Stem**: Tim SOC mendeteksi ekspor SQL mencurigakan Jumat malam dan Sabtu pukul 10.00 forensik memastikan tabel berisi NIK nasabah keluar ke IP asing. Manajemen mengusulkan menunda tanggal "diketahui" dua minggu hingga perbaikan kode selesai. Apakah langkah itu sah?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pemicu Awal Tenggat 3×24 Jam | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Compliant since legal precision prohibits alerts before signing completed two-week penetration audit drafts. | **ID:** Sah karena asas kepastian hukum melarang pemberitahuan sebelum laporan audit forensik final dua minggu selesai.
  - _Rationale EN_: Incorrect: Waiting weeks leaves exposed customers vulnerable to identity fraud during the silent delay.
  - _Rationale ID_: Salah: Menunda berminggu-minggu membahayakan nasabah terhadap penipuan dan melanggar tenggat tegas 3 × 24 jam.
- [   ] `opt_1`: **EN:** Compliant if internal calendars skip Saturday and Sunday. | **ID:** Sah apabila penghitungan batas jam melewatkan akhir pekan.
  - _Rationale EN_: Incorrect: Article 46 specifies 3 × 24 hours continuously rather than 3 working days.
  - _Rationale ID_: Salah: Ketentuan tertulis "3 × 24 jam" berjalan terus-menerus, berbeda dengan satuan hari kerja.
- [   ] `opt_2`: **EN:** Compliant whenever external cyber-insurance contracts bar public disclosures prior to claims sign-off. | **ID:** Sah setiap kali kontrak polis asuransi siber membatasi pengungkapan insiden sebelum pencairan klaim.
  - _Rationale EN_: Incorrect: Private commercial insurance clauses never override mandatory public statute reporting deadlines.
  - _Rationale ID_: Salah: Klausul kontrak asuransi swasta tidak boleh mengesampingkan kewajiban hukum undang-undang.
- [KEY] `opt_3`: **EN:** Non-compliant; the 72h clock starts upon confirmed Saturday breach awareness, not post-fix. | **ID:** Melanggar; batas 3×24 jam dihitung saat kegagalan diketahui (Sabtu), bukan usai penambalan.
  - _Rationale EN_: Correct: Staged notification delivers verified known facts within 72h followed by supplemental updates as root-cause forensics continue.
  - _Rationale ID_: Benar: Pasal 46 menghitung 3 × 24 jam sejak terjadinya kegagalan diketahui; perkembangan investigasi dapat menyusul bila masih berproses.

- **Explanation (EN)**: Article 46 triggers 3 × 24h notification as soon as a personal data protection failure becomes known ("paling lambat 3 x 24 jam" upon awareness). Controllers submit initial verified facts promptly rather than stalling until full forensic closure.
- **Explanation (ID)**: Arloji 3 × 24 jam Pasal 46 berjalan sejak kegagalan pelindungan data pribadi diketahui (bukan setelah seluruh penambalan selesai); rincian lanjutan dapat disampaikan bertahap.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0035 — pdp_breach | L2 (Apply / situational_judgment)

- **EN Stem**: Responding to a suspected web-portal breach exposing user emails, an eager infrastructure engineer proposes immediately wiping and re-imaging the web VM before snapshot capture. Why should DPO and IR Lead halt disk wiping?
- **ID Stem**: Saat menangani dugaan peretasan portal web, insinyur sistem mengusulkan langsung memformat ulang VM sebelum mengambil snapshot. Mengapa DPO dan pemimpin tanggap insiden harus menahan penghapusan disk tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Preservasi Bukti Digital Insiden | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Snapshot disk backups fulfill regulatory security duties without external breach notices. | **ID:** Pencadangan snapshot disk menggantikan kewajiban notifikasi ke otoritas pengawas.
  - _Rationale EN_: Incorrect: Forensic snapshots guide accurate written reports rather than replacing Article 46 notice.
  - _Rationale ID_: Salah: Snapshot forensik menjadi bahan bukti penyusunan laporan tertulis, bukan pengganti notifikasi.
- [   ] `opt_1`: **EN:** Infrastructure engineers lose cloud console backup access once VMs enter quarantine. | **ID:** Insinyur kehilangan akses pencadangan saat VM masuk karantina jaringan internal.
  - _Rationale EN_: Incorrect: Host isolation stops lateral attacker traffic while preserving controlled offline snapshot access.
  - _Rationale ID_: Salah: Isolasi jaringan justru menjaga host aman untuk pencitraan forensik tanpa menghapus data.
- [KEY] `opt_2`: **EN:** Wiping destroys forensic evidence proving breach timing, method, and scope for Article 46. | **ID:** Pemformatan menghapus bukti forensik waktu, cara, dan cakupan data bagi laporan Pasal 46.
  - _Rationale EN_: Correct: Network-isolate and snapshot first so investigators verify accurately whether personal data exited and fulfill Art. 46.
  - _Rationale ID_: Benar: Isolasi jaringan dan ambil snapshot terlebih dahulu untuk membuktikan kronologi kejadian serta cakupan data bagi pelaporan resmi.
- [   ] `opt_3`: **EN:** Re-imaging servers clears corporate criminal liability neatly whenever rebuilt prior to midnight. | **ID:** Format ulang server sebelum tengah malam akan membebaskan korporasi dari potensi sanksi denda pidana.
  - _Rationale EN_: Incorrect: Destroying breach logs looks like evidence tampering and worsens regulatory standing.
  - _Rationale ID_: Salah: Menghancurkan log sistem justru memperberat dugaan kelalaian dan menghilangkan barang bukti.

- **Explanation (EN)**: Article 46 requires documenting how and when exposure occurred alongside impacted data types. Preserving forensic snapshots before rebuilding hosts ensures defensible regulatory reporting.
- **Explanation (ID)**: Pasal 46 menuntut rincian kapan dan bagaimana data terungkap; isolasi dan pencitraan forensik mendahului pemulihan bersih agar bukti laporan akurat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0036 — pdp_breach | L5 (Evaluate / complex_case)

- **EN Stem**: Compare Incident 1 (HR emails unencrypted 200-staff salary spreadsheet to a competing external agency inbox) vs Incident 2 (IT emails a securely password-protected archive to a trusted fellow auditor missing the decryption passphrase, immediately recalled/confirmed deleted). How do Articles 35 & 46 apply?
- **ID Stem**: Bandingkan Insiden 1 (HR salah kirim spreadsheet gaji 200 staf tanpa sandi ke email agensi luar) vs Insiden 2 (TI salah kirim arsip terenkripsi AES-256 ke auditor internal lain yang tidak punya passphrase lalu langsung dikonfirmasi terhapus). Bagaimana analisis Pasal 35 & 46?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Triage Dampak Kebocoran & Enkripsi | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Penalize both employees with equal summary termination ignoring cryptographic disk protection completely. | **ID:** Perlakukan keduanya persis sama dengan memecat kedua pegawai tanpa mengevaluasi faktor enkripsi kuat.
  - _Rationale EN_: Incorrect: Risk-calibrated privacy governance evaluates actual technical protection and harm rather than punitive guesswork.
  - _Rationale ID_: Salah: Tata kelola privasi berbasis risiko menilai status pengamanan teknis dan dampak nyata insiden.
- [KEY] `opt_1`: **EN:** Log both internally; Incident 1 triggers 72h external notification due to unencrypted financial leak. | **ID:** Catat keduanya; Insiden 1 wajib notifikasi 3×24 jam karena bocornya data gaji tanpa enkripsi.
  - _Rationale EN_: Correct: Plaintext leakage of 200 Specific salary records carries clear financial harm requiring Art. 46 notice; encrypted sealed transmission with no key exposure poses negligible harm while staying logged.
  - _Rationale ID_: Benar: Insiden 1 membocorkan data gaji (spesifik) ke luar secara terbuka sehingga wajib lapor Pasal 46, sedangkan Insiden 2 tetap dicatat dengan tingkat risiko jauh lebih terkendali.
- [   ] `opt_2`: **EN:** Skip logging Incident 2 as email recall succeeded quickly. | **ID:** Abaikan Insiden 2 karena fitur tarik email berhasil cepat.
  - _Rationale EN_: Incorrect: Internal security registers must track all near-misses/misdirected sends for DPO pattern tracking.
  - _Rationale ID_: Salah: Seluruh insiden salah kirim tetap wajib tercatat pada log insiden internal untuk tinjauan DPO dan audit.
- [   ] `opt_3`: **EN:** Withhold Incident 1 alerts when agencies promise deletion. | **ID:** Tutup-tutupi Insiden 1 bila pihak luar berjanji menghapusnya.
  - _Rationale EN_: Incorrect: Unencrypted external financial data leakage cannot be swept privately via casual deletion promises.
  - _Rationale ID_: Salah: Kebocoran data keuangan spesifik keluar organisasi secara terbuka tetap wajib dilaporkan sesuai hukum.

- **Explanation (EN)**: All security incidents belong inside internal incident logs; risk triage assesses encryption integrity, recipient trustworthiness, and data sensitivity (Specific financial data in plaintext clearly demands Article 46 3×24h notification).
- **Explanation (ID)**: Setiap insiden wajib tercatat dalam log internal; penilaian dampak menilai keberadaan enkripsi kuat serta sensitivitas data untuk mengeksekusi notifikasi wajib Pasal 46 dalam 3×24 jam.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0037 — pdp_breach | L2 (Apply / situational_judgment)

- **EN Stem**: To troubleshoot checkout UI formatting bugs quickly, developers copy raw production PostgreSQL backups holding 400,000 real KTP numbers and phone records directly into an unauthenticated staging cluster. Which Privacy-by-Design remediation should DPO & Security mandate?
- **ID Stem**: Untuk menguji bug tampilan UI secara cepat, pengembang menyalin langsung basis data produksi berisi 400.000 nomor KTP dan ponsel asli ke server staging yang lemah autentikasinya. Kontrol Privacy-by-Design mana yang wajib ditegakkan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Data Uji Sintetis vs PII Produksi | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Ban production PII in staging and mandate synthetic or masked seed fixtures. | **ID:** Larang PII produksi asli di server uji dan gunakan data sintetis atau tersamar.
  - _Rationale EN_: Correct: Minimizing test environment PII prevents frequent staging data leaks while maintaining QA realism.
  - _Rationale ID_: Benar: Penggunaan data sintetis/masked di staging memutus risiko kebocoran data produksi lewat server pengujian.
- [   ] `opt_1`: **EN:** Permit raw PostgreSQL clones behind corporate office VPNs. | **ID:** Izinkan salinan produksi terbuka di balik jaringan VPN.
  - _Rationale EN_: Incorrect: Violation of purpose limitation & minimization persists across staging exposure.
  - _Rationale ID_: Salah: Menaruh data asli pelanggan di lingkungan uji yang tak diperlukan melanggar prinsip minimisasi dan keamanan.
- [   ] `opt_2`: **EN:** Have QA testers sign standard corporate NDAs prior to browsing raw customer NIK identity rows. | **ID:** Meminta setiap staf penguji menandatangani NDA internal untuk mengakses tabel KTP asli pelanggan.
  - _Rationale EN_: Incorrect: Administrative NDAs never substitute for technical data masking or synthetic separation.
  - _Rationale ID_: Salah: NDA administratif tidak menggantikan kontrol teknis pengamanan dan penyamaran data.
- [   ] `opt_3`: **EN:** Rename SQL schema columns generically as `col_a` while keeping unmasked KTP numbers intact. | **ID:** Mengganti nama kolom basis data menjadi `col_a` sementara nilai isi KTP tetap disimpan utuh terbuka.
  - _Rationale EN_: Incorrect: Security-by-obscurity column renaming leaves real 16-digit KTP strings fully exposed.
  - _Rationale ID_: Salah: Sekadar mengubah nama kolom tidak mengamankan isi nilai KTP asli.

- **Explanation (EN)**: Under Article 16 & 35 Privacy-by-Design principles, non-production staging/dev tiers should strictly operate on synthetic or masked datasets rather than raw customer PII.
- **Explanation (ID)**: Berdasarkan prinsip keamanan Pasal 35 dan pembatasan tujuan Pasal 16, lingkungan pengembangan dan pengujian wajib memakai data sintetis atau tersamar alih-alih menyalin PII produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0038 — pdp_breach | L3 (Analyze / situational_judgment)

- **EN Stem**: A courier API endpoint checks parcel delivery progress by returning a massive JSON payload containing not just delivery status, but also sender KTP, recipient birthdate, and home GPS coordinates to any logged partner client. What UU PDP risk requires immediate code hardening?
- **ID Stem**: Sebuah API pengecekan resi kurir mengembalikan respons JSON raksasa berisi tidak hanya status kirim, namun juga nomor KTP pengirim, tanggal lahir penerima, serta koordinat GPS rumah ke klien mitra mana pun. Risiko UU PDP apa yang wajib segera ditutup?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pengamanan Integrasi API Pihak Ketiga | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Preserve wide JSON payloads while hiding GPS in UI views. | **ID:** Biarkan field JSON utuh lalu tutup koordinat di layar UI.
  - _Rationale EN_: Incorrect: Server API leakage remains trivially scriptable by any partner client regardless of UI hiding.
  - _Rationale ID_: Salah: Kebocoran pada respons mentah API dapat dipanen otomatis walaupun disembunyikan di antarmuka aplikasi.
- [   ] `opt_1`: **EN:** Encode raw API attributes via Base64 leaving KTP intact. | **ID:** Samarkan atribut JSON memakai Base64 sementara KTP tetap ada.
  - _Rationale EN_: Incorrect: Base64 is trivial reversible encoding, not cryptographic security or data minimization.
  - _Rationale ID_: Salah: Base64 bukan teknik enkripsi dan tidak mengurangi risiko pengungkapan berlebih.
- [   ] `opt_2`: **EN:** Leave KTP numbers intact provided gateway rate limits cap queries at 50 calls daily. | **ID:** Membolehkan pengembalian nomor KTP terbuka selama pembatasan tarif API dijaga 50 panggilan per hari.
  - _Rationale EN_: Incorrect: Rate limits slow bulk scraping yet fail fundamental necessity & confidentiality duties.
  - _Rationale ID_: Salah: Pembatasan kuota panggilan API tidak membenarkan pengiriman KTP ke pihak yang tidak berhak.
- [KEY] `opt_3`: **EN:** Excessive exposure violates minimization; apply scoped field auth to trim JSON. | **ID:** Paparan berlebih melanggar minimisasi; pangkas output JSON dengan otorisasi ketat.
  - _Rationale EN_: Correct: API responses must expose strictly necessary fields per requester privilege (Article 16(2)(a) & 35).
  - _Rationale ID_: Benar: API hanya boleh mengembalikan atribut data yang benar-benar diperlukan oleh mitra dengan otentikasi lingkup terbatas.

- **Explanation (EN)**: Excessive API Data Exposure fails Article 16 data minimization and Article 35 technical security. Strip superfluous PII from API responses and enforce granular authorization.
- **Explanation (ID)**: Pengiriman atribut data berlebih lewat API melanggar asas minimisasi Pasal 16 serta keamanan sistem Pasal 35; batasi skema respons seminimal mungkin sesuai kewenangan klien.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0039 — pdp_dpo | L4 (Evaluate / situational_judgment)

- **EN Stem**: An appellate compliance audit evaluates which Indonesian institutions are legally obligated to appoint a Pejabat Pelindungan Data Pribadi (DPO) under Article 53(1) UU PDP. Which criterion mandates DPO designation?
- **ID Stem**: Audit kepatuhan menilai organisasi mana di Indonesia yang wajib menunjuk Pejabat Pelindungan Data Pribadi (PPDP/DPO) menurut Pasal 53 ayat (1) UU PDP. Kriteria mana yang mewajibkan penunjukan tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Tiga Kriteria Wajib Penunjukan DPO | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Applies strictly to foreign multinational commercial banks while exempting domestic ministries completely. | **ID:** Diwajibkan khusus bagi bank multinasional asing serta mengecualikan penuh instansi kementerian pemerintah.
  - _Rationale EN_: Incorrect: Public service agencies (Art. 53(1)(a)) sit at the top of mandatory DPO obligations.
  - _Rationale ID_: Salah: Penyelenggara pelayanan publik (Pasal 53 huruf a) termasuk kelompok pertama yang wajib menunjuk DPO.
- [   ] `opt_1`: **EN:** Optional across clinical hospitals nationwide since healthcare facilities treat medical triage flexibly. | **ID:** Bersifat sukarela bagi seluruh rumah sakit daerah karena Pasal 53 mengecualikan fasilitas darurat kesehatan.
  - _Rationale EN_: Incorrect: Large-scale hospital health records count as Specific Data triggering mandatory Article 53(1)(c) DPO rules.
  - _Rationale ID_: Salah: Rumah sakit memproses data kesehatan (data spesifik) dalam skala besar sehingga wajib menunjuk PPDP.
- [KEY] `opt_2`: **EN:** Public services, OR regular systematic large-scale monitoring, OR large-scale Specific data. | **ID:** Pelayanan publik, ATAU pemantauan sistematis rutin skala besar, ATAU data spesifik skala besar.
  - _Rationale EN_: Correct: Article 53(1)(a)-(c) codifies those exact three legal triggers regardless of whether the entity hires external or internal DPOs.
  - _Rationale ID_: Benar: Pasal 53 ayat (1) huruf a-c menetapkan secara persis ketiga kriteria pemicu kewajiban penunjukan DPO/PPDP.
- [   ] `opt_3`: **EN:** Mandatory for mid-sized e-commerce SMEs logging routine daily parcel addresses. | **ID:** Wajib bagi toko daring UMKM yang sekadar mencatat alamat pengiriman pesanan.
  - _Rationale EN_: Incorrect: Small routine guest logs do not constitute "large-scale systematic monitoring or public service."
  - _Rationale ID_: Salah: Pengumpulan log ringan kafe kecil tidak termasuk pemantauan sistematis skala besar maupun layanan publik.

- **Explanation (EN)**: UU PDP Article 53(1) requires designating a DPO (PPDP) when processing serves public services, involves core regular/systematic large-scale monitoring, or processes Specific/crime personal data on a large scale.
- **Explanation (ID)**: Pasal 53 ayat (1) mewajibkan penunjukan PPDP/DPO bagi pemrosesan untuk kepentingan pelayanan publik, kegiatan inti pemantauan sistematis teratur skala besar, atau pemrosesan data spesifik/kejahatan skala besar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0040 — pdp_dpo | L4 (Evaluate / situational_judgment)

- **EN Stem**: To economize headcount, a fintech CEO appoints the Head of Growth Marketing—who decides ad-broker targeting campaigns and bonus KPIs—as corporate Data Protection Officer (PPDP). Why does this breach Article 53 governance?
- **ID Stem**: Untuk menghemat pos jabatan, CEO fintech mengangkat Kepala Divisi Pertumbuhan Pemasaran—yang menentukan sendiri target broker iklan serta bonus penjualan data—sebagai DPO perusahaan. Mengapa penunjukan rangkap ini menyalahi tata kelola Pasal 53?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Larangan Benturan Kepentingan Rangkap Jabatan | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Authorized because Article 53 empowers commercial chiefs to self-verify client ad consent lists. | **ID:** Diizinkan karena Pasal 53 mendorong direktur komersial merangkap audit kepatuhan izin pemasaran.
  - _Rationale EN_: Incorrect: Article 53/54 standards demand independence without self-reviewing commercial roles.
  - _Rationale ID_: Salah: Tata kelola DPO mensyaratkan objektivitas tanpa menilai kepatuhan atas kebijakan yang ditetapkannya sendiri.
- [KEY] `opt_1`: **EN:** Creates structural conflict since the marketing head cannot objectively police her own campaigns. | **ID:** Memicu benturan kepentingan karena pimpinan pemasaran tak dapat mengawasi kampanyenya secara objektif.
  - _Rationale EN_: Correct: DPOs may wear multiple hats ONLY if other duties pose zero conflict determining processing purpose and means.
  - _Rationale ID_: Benar: Rangkap jabatan DPO dilarang bila tugas lain tersebut menentukan tujuan/cara pemrosesan data pribadi seperti kepala pemasaran atau TI eksekutif.
- [   ] `opt_2`: **EN:** Breaches rules solely if marketing leaders lack formal undergraduate computer science engineering credits. | **ID:** Menyalahi aturan semata-mata bila pimpinan pemasaran berlatar pendidikan non-teknik informatika.
  - _Rationale EN_: Incorrect: Law, privacy, and risk skills qualify alongside tech skills; the fatal flaw is role conflict of interest.
  - _Rationale ID_: Salah: DPO memerlukan kompetensi hukum, praktik PDP, dan tugas pengawasan; cacat utamanya ialah benturan kepentingan struktural.
- [   ] `opt_3`: **EN:** Compliant whenever weekly marketing compliance emails include CEO sign-off in CC header fields. | **ID:** Diperbolehkan selama setiap memo rekomendasi DPO selalu mencantumkan tanda tangan CEO pada kolom tembusan.
  - _Rationale EN_: Incorrect: CEO CC lines fail to cure structural self-auditing conflicts.
  - _Rationale ID_: Salah: Tembusan CEO tidak menghapus konflik pengawasan terhadap keputusan pemasaran diri sendiri.

- **Explanation (EN)**: Article 53–54 requires DPO independence, competence, and freedom from conflicts of interest—barring executives who set processing goals (CMO, CTO, HR Head) from simultaneously acting as DPO.
- **Explanation (ID)**: Pasal 53–54 mensyaratkan DPO kompeten dan bebas benturan kepentingan; eksekutif yang menentukan tujuan dan cara pemrosesan (Kepala Pemasaran, Kepala TI, Kepala HR) tidak boleh merangkap sebagai DPO.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0041 — pdp_dpo | L2 (Apply / situational_judgment)

- **EN Stem**: A municipal transit authority plans deploying real-time facial-recognition cameras across 60 bus terminals matching commuter faces against watchlists. What statutory assessment must finish BEFORE turn-on under Article 34?
- **ID Stem**: Otoritas transportasi kota berencana memasang kamera pengenalan wajah (facial recognition) real-time di 60 terminal bus guna mencocokkan wajah penumpang otomatis. Penilaian wajib apa yang harus diselesaikan SEBELUM sistem diaktifkan menurut Pasal 34?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pemicu Penilaian Dampak Risiko Tinggi | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Data Protection Impact Assessment (DPIA) addressing biometric necessity and safeguards. | **ID:** Penilaian Dampak Pelindungan Data Pribadi (DPIA) atas risiko biometrik serta kontrol mitigasinya.
  - _Rationale EN_: Correct: Biometrics + large-scale public monitoring + new automated matching trigger mandatory Article 34 DPIA beforehand.
  - _Rationale ID_: Benar: Penggunaan teknologi biometrik baru serta pemantauan sistematis publik skala besar wajib didahului DPIA sesuai Pasal 34.
- [   ] `opt_1`: **EN:** Routine procurement hardware price quote comparisons endorsed by bus terminal electrical technicians. | **ID:** Daftar perbandingan harga lelang kamera CCTV yang ditandatangani staf teknisi pemeliharaan terminal.
  - _Rationale EN_: Incorrect: Price selection never satisfies statutory high-risk privacy impact evaluations.
  - _Rationale ID_: Salah: Perbandingan harga vendor tidak menggantikan kewajiban kajian risiko privasi DPIA Pasal 34.
- [   ] `opt_2`: **EN:** Post-launch commuter opinion polling conducted six months after facial scanners capture live video. | **ID:** Survei kepuasan penumpang bus yang dijalankan enam bulan sesudah sistem kamera pengenalan wajah aktif.
  - _Rationale EN_: Incorrect: DPIA is an ex-ante assessment performed *prior* to launching high-risk processing.
  - _Rationale ID_: Salah: DPIA wajib dilaksanakan sebelum pemrosesan berisiko tinggi dimulai, bukan setelah berjalan.
- [   ] `opt_3`: **EN:** Informal ticket-booth announcements claiming passengers agree implicitly by boarding public buses. | **ID:** Pengumuman lisan petugas loket bahwa pembeli karcis dianggap menyetujui pemindaian wajah otomatis.
  - _Rationale EN_: Incorrect: Coerced implied ticket entry neither establishes valid consent nor waives Article 34 DPIA.
  - _Rationale ID_: Salah: Pembelian tiket transportasi tidak melepaskan pengelola dari kewajiban menyusun DPIA.

- **Explanation (EN)**: Article 34 obligates Controllers to conduct a Data Protection Impact Assessment (DPIA) prior to high-risk activities such as biometric/new technologies, systematic public surveillance, large-scale Specific data, or automated legal profiling.
- **Explanation (ID)**: Pasal 34 mewajibkan penyusunan Penilaian Dampak Pelindungan Data Pribadi (DPIA) sebelum menjalankan pemrosesan berisiko tinggi seperti pengawasan publik sistematis, biometrik baru, data spesifik skala besar, atau pemrofilan otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0042 — pdp_dpo | L3 (Analyze / situational_judgment)

- **EN Stem**: An Indonesian fintech plans hosting backup CRM data in a jurisdiction where the Supervisory Authority has NOT confirmed equal/higher adequacy protection under Article 56(2). Which mechanism lawfully unlocks transfer at Tier 2 before seeking fallback consent?
- **ID Stem**: Sebuah fintech di Indonesia hendak mencadangkan data CRM ke negara tujuan yang belum ditetapkan memiliki tingkat pelindungan setara oleh lembaga pengawas (Pasal 56 ayat 2). Instrumen lapis kedua mana yang sah ditempuh sebelum beralih ke persetujuan subjek?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Skema Berjenjang Transfer Lintas Batas | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rely on the vendor ISO/IEC 27001 certification alone as full statutory Article 56 equivalence. | **ID:** Menjadikan sertifikat ISO/IEC 27001 vendor cloud saja sebagai pemenuhan otomatis kesetaraan Pasal 56.
  - _Rationale EN_: Incorrect: ISO 27001 certifies security management, not legal binding enforceable data subject safeguards.
  - _Rationale ID_: Salah: Sertifikat keamanan informasi tidak otomatis memenuhi prasyarat hukum transfer lintas batas Pasal 56.
- [   ] `opt_1`: **EN:** Move CRM tables first and audit country laws at year-end. | **ID:** Pindah data lebih dulu lalu uji kesetaraan hukum akhir tahun.
  - _Rationale EN_: Incorrect: Compliance prerequisites must precede cross-border transmission.
  - _Rationale ID_: Salah: Persyaratan Pasal 56 wajib dipenuhi sebelum data pribadi dikirimkan keluar wilayah hukum Indonesia.
- [   ] `opt_2`: **EN:** Shard exported tables across two offshore regions so single data centers lack full KYC records. | **ID:** Memecah file CSV ke dua negara berbeda agar masing-masing lokasi tidak menyimpan atribut lengkap.
  - _Rationale EN_: Incorrect: Transferring subsets of identifiable data abroad remains a cross-border transfer requiring Article 56 compliance.
  - _Rationale ID_: Salah: Pemecahan sebagian data yang masih dapat diidentifikasi tetap termasuk transfer data lintas batas.
- [KEY] `opt_3`: **EN:** Establish adequate legally binding data protection safeguards (such as SCCs or BCRs). | **ID:** Pastikan jaminan pelindungan memadai yang mengikat (seperti kontrak baku SCC/BCR).
  - _Rationale EN_: Correct: Article 56(3) Tier 2 allows transfers where enforceable binding safeguards protect data subjects abroad.
  - _Rationale ID_: Benar: Pasal 56 ayat (3) membolehkan transfer lintas batas bila Pengendali memastikan jaminan pelindungan memadai yang bersifat mengikat secara hukum.

- **Explanation (EN)**: Article 56 creates a sequential 3-step ladder for cross-border transfers: (1) Equal/higher legal adequacy in destination country, (2) Adequate and legally binding safeguards (e.g., SCC/BCR), or (3) Informed data subject consent as fallback.
- **Explanation (ID)**: Pasal 56 menyusun urutan transfer lintas batas: (1) Negara tujuan setara/lebih tinggi pelindungannya, (2) Pelindungan memadai yang mengikat (klausul kontrak baku/BCR), atau (3) Persetujuan subjek data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0043 — pdp_dpo | L1 (Understand / conceptual)

- **EN Stem**: Drafting the job charter for a newly hired corporate Data Protection Officer (PPDP), executives try transferring database encryption coding and daily firewall patching responsibilities onto the DPO. Which duties actually belong to DPO under Article 54?
- **ID Stem**: Saat menyusun piagam tugas PPDP/DPO baru, manajemen ingin melimpahkan pekerjaan penulisan kode enkripsi dan pembaruan firewall harian kepada DPO. Tugas manakah yang sesungguhnya menjadi mandat hukum DPO sesuai Pasal 54?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Empat Fungsi Wajib DPO | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Author commercial marketing sales scripts alongside mobile HTML consent interface components. | **ID:** Menyetujui diskon komersial bisnis sekaligus menulis langsung kode komponen antarmuka aplikasi seluler.
  - _Rationale EN_: Incorrect: Engineering builds controls; DPO advises and verifies compliance independently.
  - _Rationale ID_: Salah: Implementasi teknis kode aplikasi dikerjakan tim rekayasa, bukan tanggung jawab operasional DPO.
- [   ] `opt_1`: **EN:** Reject subject privacy complaints prior to checking processing basis registers. | **ID:** Menolak pengaduan subjek data sebelum memeriksa daftar dasar pemrosesan resmi.
  - _Rationale EN_: Incorrect: DPOs facilitate responsive rights resolution and regulatory cooperation.
  - _Rationale ID_: Salah: DPO bertugas memastikan aduan ditangani patuh terhadap prosedur dan tenggat undang-undang.
- [KEY] `opt_2`: **EN:** Advise staff, monitor compliance, guide DPIA execution, and liaise with the Authority. | **ID:** Beri saran kepatuhan, pantau pelaksanaan UU PDP, kawal DPIA, serta hubungi otoritas.
  - _Rationale EN_: Correct: Article 54 defines advisory, monitoring, DPIA review, and regulatory liaison duties—not IT hands-on engineering execution.
  - _Rationale ID_: Benar: Pasal 54 menempatkan DPO sebagai pemberi nasihat, pemantau kepatuhan, peninjau DPIA, dan koordinator resmi ke otoritas pengawas.
- [   ] `opt_3`: **EN:** Assume personal financial indemnification paying corporate fines whenever engineers delay server OS patches. | **ID:** Menanggung pribadi denda administratif korporasi apabila insinyur keamanan TI terlambat menambal celah.
  - _Rationale EN_: Incorrect: Legal compliance accountability sits with the Controller entity, never personally on the DPO.
  - _Rationale ID_: Salah: Tanggung jawab hukum tetap melekat pada korporasi sebagai Pengendali, bukan dibebankan ke harta pribadi DPO.

- **Explanation (EN)**: Article 54 defines four DPO mandates: informing/advising Controllers & staff, monitoring compliance, providing DPIA advice/monitoring, and coordinating/liaising on personal data processing issues.
- **Explanation (ID)**: Pasal 54 merinci empat fungsi DPO: memberi informasi dan saran kepatuhan, memantau kepatuhan pemrosesan, memberi saran/memantau pelaksanaan DPIA, serta berkoordinasi dan bertindak sebagai penghubung otoritas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0044 — pdp_dpo | L1 (Understand / conceptual)

- **EN Stem**: A regional cooperative hospital group lacks full-time internal privacy counsel and asks whether Article 53 allows engaging an accredited external privacy specialist consultant under service contract as its official DPO. What does UU PDP stipulate?
- **ID Stem**: Jaringan rumah sakit koperasi daerah belum memiliki konsultan privasi internal penuh waktu dan bertanya apakah Pasal 53 mengizinkan penunjukan tenaga ahli eksternal berkontrak jasa sebagai DPO resmi. Apa ketentuan UU PDP?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: DPO Internal vs Eksternal | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Permitted on condition external consultants assume corporate 2% fine liability. | **ID:** Boleh asalkan konsultan eksternal mengambil alih tanggung jawab denda 2%.
  - _Rationale EN_: Incorrect: Statutory responsibility for compliance and fines stays strictly with the Controller.
  - _Rationale ID_: Salah: Tanggung jawab hukum atas pemrosesan dan potensi sanksi tetap berada di pundak Pengendali Data Pribadi.
- [KEY] `opt_1`: **EN:** Permitted under Article 53(3), allowing qualified internal and/or external DPOs. | **ID:** Boleh menurut Pasal 53(3), yakni PPDP dapat berasal dari dalam atau luar Pengendali.
  - _Rationale EN_: Correct: External/fractional DPOs are legal provided professionalism, availability, and zero conflict of interest stand maintained.
  - _Rationale ID_: Benar: Pasal 53 ayat (3) membuka opsi penunjukan DPO baik internal maupun eksternal sepanjang kompeten dan bebas benturan kepentingan.
- [   ] `opt_2`: **EN:** Barred entirely because Indonesian statutory PPDP officers must serve as full-time corporate payroll staff. | **ID:** Dilarang karena seluruh PPDP di Indonesia wajib berstatus pegawai tetap penuh waktu internal perusahaan.
  - _Rationale EN_: Incorrect: Article 53(3) explicitly mentions "dari dalam dan/atau dari luar".
  - _Rationale ID_: Salah: Pasal 53 ayat (3) jelas membolehkan PPDP berasal dari dalam maupun luar organisasi.
- [   ] `opt_3`: **EN:** Restricted strictly to foreign offshore banks while Indonesian hospitals must select internal civil doctors. | **ID:** Diizinkan hanya bagi bank asing sedangkan rumah sakit dalam negeri wajib memakai tenaga medis tetap.
  - _Rationale EN_: Incorrect: External DPO sourcing applies evenly across public and private Controllers when properly contracted.
  - _Rationale ID_: Salah: Penunjukan DPO eksternal berlaku umum sepanjang memenuhi kualifikasi profesional dan kontrak yang jelas.

- **Explanation (EN)**: Article 53(3) affirms that DPOs may originate from within or outside the Controller/Processor organization, appointed based on professional competence and law/PDP practice knowledge.
- **Explanation (ID)**: Pasal 53 ayat (3) memperbolehkan pejabat/petugas PDP (DPO) berasal dari internal maupun eksternal Pengendali/Prosesor dengan syarat memiliki kualitas profesional serta pengetahuan hukum dan praktik PDP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0045 — pdp_dpo | L4 (Evaluate / situational_judgment)

- **EN Stem**: Before migrating 120,000 HR talent assessment records onto a low-cost HR SaaS lacking SOC 2 / ISO 27001 controls, sub-processor lists, or Data Processing Agreement addenda, what duty obligates the hiring firm to pause onboarding?
- **ID Stem**: Sebelum memindahkan 120.000 data asesmen pegawai ke SaaS HR murah yang menolak memberi daftar sub-prosesor, bukti keamanan SOC 2 / ISO 27001, maupun kontrak DPA, kewajiban apa yang mengharuskan perusahaan menahan pemakaian?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Uji Tuntas Vendor & DPA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Article 51 requires Controllers to vet Processor security and sign written DPAs upfront. | **ID:** Pasal 51 mewajibkan Pengendali menilai keamanan Prosesor serta meneken perjanjian tertulis.
  - _Rationale EN_: Correct: Controllers cannot abdicate compliance by choosing unvetted Processors without contractual & security guarantees.
  - _Rationale ID_: Benar: Pengendali bertanggung jawab penuh memilih Prosesor yang memiliki jaminan keamanan memadai dan menyepakati batasan sub-prosesor secara tertulis.
- [   ] `opt_1`: **EN:** Signed pricing quotes transfer statutory UU PDP compliance fines onto SaaS vendors. | **ID:** Penandatanganan penawaran harga memindahkan tanggung jawab hukum UU PDP ke vendor.
  - _Rationale EN_: Incorrect: Price quotes never shield a Controller from primary accountability over Processor negligence.
  - _Rationale ID_: Salah: Ketiadaan kontrol dan perjanjian DPA justru membebankan risiko kepatuhan langsung kepada Pengendali.
- [   ] `opt_2`: **EN:** HR psychometric talent scores lie outside UU PDP whenever saved as percentiles. | **ID:** Data psikometri bakat pegawai berada di luar lingkup UU PDP apabila disimpan sebagai nilai persentil.
  - _Rationale EN_: Incorrect: Talent evaluations tied to identifiable employees remain Personal Data.
  - _Rationale ID_: Salah: Hasil penilaian psikologis maupun kinerja yang terhubung ke nama karyawan merupakan Data Pribadi.
- [   ] `opt_3`: **EN:** Sub-processor lists operate as protected vendor trade secrets concealed from client audit. | **ID:** Daftar sub-prosesor cloud merupakan rahasia dagang vendor yang tertutup bagi klien.
  - _Rationale EN_: Incorrect: Controllers must authorize and maintain visibility over downstream sub-processors holding their subjects data.
  - _Rationale ID_: Salah: Prosesor tidak boleh menunjuk sub-prosesor lain secara diam-diam tanpa persetujuan Pengendali.

- **Explanation (EN)**: Article 51 makes Controllers responsible for selecting Processors providing sufficient technical/organizational safeguards and binding Processors/sub-processors strictly via written DPAs.
- **Explanation (ID)**: Pasal 51 mengatur hubungan Pengendali–Prosesor, mewajibkan Pengendali menilai kecukupan kontrol Prosesor dan memastikan penunjukan sub-prosesor tunduk pada persetujuan tertulis Pengendali.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0046 — pdp_dpo | L3 (Analyze / situational_judgment)

- **EN Stem**: Under Articles 58–60 of UU PDP (with institutional establishment governed by a dedicated Perpres per Art. 58(5)/61, alongside general implementing rules in PP No. 33/2026 effective Jan 16, 2027), how is the Indonesian Supervisory Authority positioned and what enforcement powers does it hold?
- **ID Stem**: Mengacu Pasal 58–60 UU PDP (yang pembentukan kelembagaannya ditetapkan melalui Perpres tersendiri sesuai Pasal 58 ayat (5) & Pasal 61, berdampingan dengan PP No. 33/2026 efektif 16 Januari 2027), bagaimana kedudukan Lembaga Penyelenggara PDP dan apa wewenangnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Kedudukan & Kewenangan Lembaga Pengawas | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Operates inside a Komdigi technical directorate lacking independent administrative fine power. | **ID:** Berada di bawah direktorat teknis kementerian tanpa kewenangan sanksi administratif mandiri.
  - _Rationale EN_: Incorrect: Statutory Articles 58–60 establish an independent institution reporting directly to the President with binding Article 57 enforcement authority.
  - _Rationale ID_: Salah: Pasal 58–60 menetapkan lembaga yang berada di bawah Presiden langsung dengan kewenangan audit serta sanksi administratif mandiri.
- [   ] `opt_1`: **EN:** Delegates audit and Article 57 administrative fining to provincial Diskominfo offices. | **ID:** Melimpahkan penyidikan kepatuhan dan denda Pasal 57 kepada Dinas Kominfo pemerintah daerah.
  - _Rationale EN_: Incorrect: National PDP supervision is mandated to the central Presidential Supervisory Body rather than decentralized to provincial Diskominfo offices.
  - _Rationale ID_: Salah: Penegakan sanksi administratif PDP dilaksanakan lembaga pengawas nasional di bawah Presiden, bukan didesentralisasikan ke dinas daerah.
- [   ] `opt_2`: **EN:** Imposes criminal prison sentences and civil compensation directly bypassing courts. | **ID:** Menjatuhkan pidana penjara sekaligus ganti rugi perdata secara langsung tanpa pengadilan.
  - _Rationale EN_: Incorrect: Criminal violations follow law enforcement investigation and judicial courts, while the Authority enforces administrative sanctions.
  - _Rationale ID_: Salah: Lembaga Pengawas mengeksekusi sanksi administratif, sedangkan proses pidana dan gugatan perdata ditempuh melalui peradilan.
- [KEY] `opt_3`: **EN:** Reports directly to the President with audit, summons, and Art. 57 sanctioning authority. | **ID:** Bertanggung jawab ke Presiden dengan wewenang audit, pemanggilan, dan sanksi Pasal 57.
  - _Rationale EN_: Correct: Articles 58–60 anchor the authority directly under Presidential oversight holding full supervisory and sanctioning jurisdiction (instituted by Perpres under Art. 58(5)).
  - _Rationale ID_: Benar: Pasal 58–60 menempatkan lembaga pengawas PDP di bawah dan bertanggung jawab kepada Presiden untuk mengawasi, mengaudit, memediasi aduan, hingga menjatuhkan sanksi administratif.

- **Explanation (EN)**: Articles 58–60 designate a Presidentially appointed supervisory institution tasked with policy formulation, compliance audits, cross-authority enforcement, dispute mediation, and Article 57 administrative sanctions. Its institutional establishment requires a separate Perpres (Art. 58(5) & 61), distinct from PP No. 33/2026 (promulgated Jul 16, 2026; effective Jan 16, 2027).
- **Explanation (ID)**: Pasal 58–60 menetapkan lembaga pengawas yang bertanggung jawab kepada Presiden untuk perumusan kebijakan, pengawasan kepatuhan, penyidikan administratif, serta penjatuhan sanksi Pasal 57. Pembentukan lembaganya diatur melalui Perpres tersendiri (Pasal 58 ayat (5) & Pasal 61), terpisah dari PP No. 33/2026 (berlaku 16 Jan 2027).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0047 — pdp_dpo | L2 (Apply / situational_judgment)

- **EN Stem**: Following promulgation of Government Regulation PP No. 33 Tahun 2026 on July 16, 2026 (225 articles, entering into force January 16, 2027 per its six-month transition), a bank CEO suggests waiting until February 2027 to start updating RoPA and vendor contracts. What should DPO advise?
- **ID Stem**: Pasca diundangkannya PP No. 33 Tahun 2026 pada 16 Juli 2026 (225 pasal, mulai berlaku efektif 16 Januari 2027 setelah masa peralihan enam bulan), direksi bank mengusulkan menunggu Februari 2027 baru mulai membenahi RoPA dan perjanjian vendor. Bagaimana saran DPO?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Kesiapan Kepatuhan Menuju 16 Januari 2027 | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Limit bank readiness strictly to footer policy phrasing since PP 33/2026 skips backend DPIA records. | **ID:** Batasi pembenahan khusus di teks footer situs sebab PP 33/2026 menghapus kewajiban inventaris DPIA.
  - _Rationale EN_: Incorrect: Implementing rules operationalize RoPA, DPIA, controller/processor rules, and rights procedures in detail.
  - _Rationale ID_: Salah: PP 33/2026 justru merinci tata cara operasional RoPA, DPIA, kewajiban pengendali/prosesor, dan hak subjek data.
- [   ] `opt_1`: **EN:** Delegate PP 33/2026 milestone tracking solely onto external SaaS hosting vendors. | **ID:** Serahkan pemantauan tenggat PP 33/2026 kepada vendor hosting SaaS eksternal.
  - _Rationale EN_: Incorrect: Board and DPO governance remains non-delegable across the six-month transition.
  - _Rationale ID_: Salah: Tanggung jawab kepatuhan transisi PP tetap berada di pengawasan internal pengurus serta DPO.
- [KEY] `opt_2`: **EN:** Close RoPA, DPIA, DSAR, and vendor DPA gaps actively prior to January 16, 2027. | **ID:** Tuntaskan RoPA, DPIA, DSAR, dan DPA vendor secara aktif sebelum 16 Januari 2027.
  - _Rationale EN_: Correct: Waiting until after the January 16, 2027 effective date guarantees non-compliance under both UU 27/2022 and PP 33/2026.
  - _Rationale ID_: Benar: Masa peralihan 6 bulan bertujuan menuntaskan kesiapan sebelum PP 33/2026 efektif berlaku pada 16 Januari 2027, bukan menunda pekerjaan hingga tenggat lewat.
- [   ] `opt_3`: **EN:** Delay compliance spending until after January 16, 2027 when PP 33/2026 first applies. | **ID:** Tunda belanja kepatuhan hingga PP 33/2026 mulai berlaku efektif pada 16 Januari 2027.
  - _Rationale EN_: Incorrect: UU No. 27/2022 itself took effect October 2024; the 6-month transition exists to finish readiness before Jan 16, 2027.
  - _Rationale ID_: Salah: UU PDP No. 27/2022 telah efektif sejak Oktober 2024 dan masa peralihan 6 bulan diberikan untuk penyesuaian sebelum 16 Januari 2027.

- **Explanation (EN)**: Promulgated July 16, 2026, PP No. 33/2026 sets out operational UU PDP obligations across 225 articles and enters into force January 16, 2027—leaving six months for closing RoPA, DPIA, DSAR, and vendor DPA gaps.
- **Explanation (ID)**: PP No. 33 Tahun 2026 (225 pasal, diundangkan 16 Juli 2026) mulai berlaku efektif 16 Januari 2027 setelah masa peralihan 6 bulan untuk menuntaskan RoPA, DPIA, DSAR, dan adendum DPA vendor.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0048 — pdp_dpo | L3 (Analyze / analytical)

- **EN Stem**: Launching a predictive health triage mobile app collecting heart-rate telemetry across 1 million users, which DPIA artifact must be validated BEFORE deployment if residual high risk persists after technical mitigations?
- **ID Stem**: Meluncurkan aplikasi triase kesehatan prediktif yang mengumpulkan telemetri detak jantung bagi 1 juta pengguna, tahapan DPIA manakah yang wajib ditempuh SEBELUM rilis apabila risiko tinggi sisa tetap bertahan meski kontrol teknis sudah dipasang?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Evaluasi Risiko Residual & Eskalasi | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Archive DPIA spreadsheets unreviewed until a public consumer security leak sparks regulatory scrutiny. | **ID:** Menyimpan berkas DPIA tanpa peninjauan sampai kelak terjadi insiden kebocoran data pada publik.
  - _Rationale EN_: Incorrect: DPIAs exist proactively to arrest high risk prior to harmful breaches.
  - _Rationale ID_: Salah: DPIA merupakan mekanisme preventif sebelum risiko membahayakan masyarakat.
- [KEY] `opt_1`: **EN:** Escalate documented high residual risk for redesign or prior supervisory consultation. | **ID:** Eskalasi risiko sisa tinggi untuk redesain arsitektur atau konsultasi pengawas sebelum rilis.
  - _Rationale EN_: Correct: Proceeding blindly with unmitigated high residual risk undermines Article 34 DPIA accountability.
  - _Rationale ID_: Benar: Jika risiko sisa tetap tinggi meski mitigasi diterapkan, peluncuran ditunda guna konsultasi otoritas atau redesain arsitektur meminimalkan dampak.
- [   ] `opt_2`: **EN:** Re-label numeric risk tiers downward arbitrarily so regional app-store launch campaigns hit schedules. | **ID:** Mengubah skor risiko menjadi rendah secara artifisial agar jadwal peluncuran aplikasi tetap tepat waktu.
  - _Rationale EN_: Incorrect: Falsifying DPIA risk scoring breaches governance integrity and invalidates statutory compliance.
  - _Rationale ID_: Salah: Memanipulasi tingkat risiko DPIA menghancurkan keabsahan kepatuhan serta berisiko sanksi.
- [   ] `opt_3`: **EN:** Embed liability disclaimers shifting telemetry exposure risks neatly inside user onboarding popups. | **ID:** Menyisipkan klausul pelepasan tanggung jawab atas risiko kebocoran di layar syarat pendaftaran awal.
  - _Rationale EN_: Incorrect: Contractual waivers cannot shift statutory Article 34 privacy duties away from Controllers.
  - _Rationale ID_: Salah: Klausul sepihak tidak dapat meniadakan tanggung jawab hukum Pengendali menurut undang-undang.

- **Explanation (EN)**: An effective DPIA evaluates architecture, necessity, proportionality, and controls. Where high residual risk persists, Controllers escalate to leadership and/or supervisory consultation rather than ignoring risk.
- **Explanation (ID)**: DPIA mengevaluasi alur data, proporsionalitas, dan pengendalian risiko. Jika risiko tinggi sisa bertahan, diperlukan desain ulang atau konsultasi pengawas sebelum sistem dioperasikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0049 — pdp_dpo | L2 (Apply / situational_judgment)

- **EN Stem**: An enterprise office campus deploys high-definition entrance CCTVs capturing visitor faces for security defense while avoiding covert locker-room coverage. Which operational controls ensure Article 16, 21, and 42 compliance?
- **ID Stem**: Gedung perkantoran memasang kamera CCTV definisi tinggi di lobi masuk demi keamanan fisik tanpa menaruh kamera di area privat. Pengendalian operasional apa yang menjaga kepatuhan terhadap Pasal 16, 21, dan 42 UU PDP?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Tata Kelola CCTV & Masa Simpan Rekaman | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Post clear entrance CCTV signage, restrict playback access, and enforce rolling deletion. | **ID:** Pasang papan info CCTV yang jelas, batasi akses pemutaran, serta hapus berkala.
  - _Rationale EN_: Correct: Identifiable CCTV video is regulated personal data needing visible transparency notices, RBAC viewing, and finite retention.
  - _Rationale ID_: Benar: Rekaman wajah di CCTV adalah data pribadi; papan informasi transparan, kontrol akses rekaman, dan jadwal timpa otomatis menjaga kepatuhan.
- [   ] `opt_1`: **EN:** Keep continuous plaintext entrance camera loops archived for seven years supporting broad future reviews. | **ID:** Menyimpan rekaman video lobi terus-menerus selama tujuh tahun penuh sebagai cadangan arsip jangka panjang.
  - _Rationale EN_: Incorrect: Indefinite retention without incident-specific legal holds violates Article 16/42 data minimization.
  - _Rationale ID_: Salah: Penyimpanan tak berbatas waktu atas rekaman rutin bertentangan dengan asas pembatasan masa retensi.
- [   ] `opt_2`: **EN:** Mount concealed ambient voice microphones inside break kitchens alongside entrance surveillance. | **ID:** Memasang mikrofon penyadap tersembunyi di ruang makan karyawan bersamaan dengan sistem keamanan lobi.
  - _Rationale EN_: Incorrect: Covert breakroom audio interception exceeds proportionate legitimate interest and breaches employee privacy.
  - _Rationale ID_: Salah: Perekaman audio tersembunyi di ruang istirahat bersifat berlebihan dan tidak proporsional.
- [   ] `opt_3`: **EN:** Stream live lobby camera feeds onto public foyer monitors showing identifiable guest faces broadly. | **ID:** Menayangkan umpan langsung wajah pengunjung pada layar besar ruang lobi publik gedung perkantoran.
  - _Rationale EN_: Incorrect: Rebroadcasting raw identifiable surveillance clips breaches purpose limitation and confidentiality.
  - _Rationale ID_: Salah: Menampilkan wajah pengunjung secara terbuka melanggar tujuan keamanan serta kerahasiaan data pribadi.

- **Explanation (EN)**: Surveillance CCTV captures identifiable personal data governed by UU PDP—requiring clear visible signage (Art. 21), restricted security viewing (Art. 35), and finite automated overwrite windows (Art. 42) unless flagged for specific legal incidents.
- **Explanation (ID)**: Rekaman CCTV yang dapat mengenali wajah individu tunduk pada UU PDP—mewajibkan papan pengumuman jelas di area pemantauan, kontrol akses rekaman ketat, serta penghapusan berkala otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## UU-PDP-DPO-0050 — pdp_dpo | L4 (Evaluate / situational_judgment)

- **EN Stem**: Auditing 18 cloud SaaS vendors storing Indonesian consumer data overseas, a DPO finds 12 sit covered by signed cross-border contractual safeguards, 4 operate in jurisdictions awaiting adequacy confirmation without executed SCCs, and 2 allow regional Singapore backups alongside explicit opt-in notices. Which subset poses immediate Article 56 remediation priority?
- **ID Stem**: Mengaudit 18 vendor SaaS cloud penyimpan data konsumen RI di luar negeri, DPO menemukan 12 sudah terikat klausul pengamanan lintas batas mengikat, 4 belum memiliki penetapan kesetaraan negara maupun klausul kontrak (SCC), dan 2 memakai persetujuan eksplisit. Kelompok mana yang menjadi prioritas perbaikan segera Pasal 56?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Prioritas Mitigasi Vendor Lintas Batas | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The 12 contractually covered vendors need immediate disconnection ahead of PP 33/2026 transition end. | **ID:** Kedua belas vendor yang sudah menandatangani klausul perlindungan kontrak wajib segera dihentikan layanannya.
  - _Rationale EN_: Incorrect: Binding contractual safeguards specifically satisfy Article 56 Tier 2 legality.
  - _Rationale ID_: Salah: Pelindungan memadai yang bersifat mengikat justru merupakan mekanisme sah pada Pasal 56 ayat (3).
- [   ] `opt_1`: **EN:** Wait for bilateral accords across 190 states bypassing SCCs. | **ID:** Tunggu traktat seluruh negara agar bebas meneken kontrak SCC.
  - _Rationale EN_: Incorrect: Controllers bear proactive duty securing Tier 2 binding safeguards where adequacy rulings are absent.
  - _Rationale ID_: Salah: Ketiadaan penetapan kesetaraan negara tetap mewajibkan Pengendali menyiapkan jaminan mengikat sebelum transfer dilakukan.
- [   ] `opt_2`: **EN:** Disable cross-border encryption evading Article 56 audits. | **ID:** Matikan enkripsi lintas batas agar terlepas dari Pasal 56.
  - _Rationale EN_: Incorrect: Lowering transport encryption undermines Article 35 security while physical offshore storage still triggers Article 56.
  - _Rationale ID_: Salah: Melemahkan enkripsi justru melanggar Pasal 35 tanpa mengubah lokasi penyimpanan fisik data.
- [KEY] `opt_3`: **EN:** The 4 unguarded vendors lacking adequacy rulings and SCCs need urgent addenda or migration. | **ID:** Keempat vendor tanpa penetapan setara maupun SCC wajib segera meneken adendum atau migrasi.
  - _Rationale EN_: Correct: Passing Tier 1 and Tier 2 checks isolates the 4 completely unguarded offshore pipelines posing direct Article 56 non-compliance.
  - _Rationale ID_: Benar: Vendor tanpa ketetapan negara setara maupun kontrak mengikat (4 vendor) melanggar skema berjenjang Pasal 56.

- **Explanation (EN)**: An Article 56 transfer audit prioritizes any offshore Processor lacking both official adequacy standing and legally binding contractual safeguards (or explicit fallback consent where lawful), executing enforceable SCC/BCR addenda promptly.
- **Explanation (ID)**: Audit transfer lintas batas Pasal 56 memprioritaskan vendor luar negeri yang tidak memiliki status kesetaraan maupun klausul pelindungan mengikat untuk segera menandatangani kontrak pengamanan baku atau mengalihkan lokasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

