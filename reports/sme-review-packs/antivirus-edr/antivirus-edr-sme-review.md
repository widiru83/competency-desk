# SME Offline Review Sheet — ANTIVIRUS-EDR (v1.2.0)

- **Generated**: `2026-12-24T06:16:57.072Z`
- **Package Version**: `v1.2.0`
- **Package SHA-256**: `d52a4cf4c7a6d8ece7538478a48476b57a863c58535e2c5104f10d635c65ea81`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## ANTIVIRUS-EDR-0001 — av_detection | L1 (Understand / conceptual)

- **EN Stem**: A security operations team blocks 400 SHA-256 hashes from a threat bulletin, yet the exact same trojan family executes on workstations two hours later with a new digest. Why do static SHA-256 signatures break against simple binary repacking?
- **ID Stem**: Sebuah tim operasi keamanan memblokir 400 hash SHA-256 dari buletin ancaman, namun keluarga trojan yang sama tetap berjalan di stasiun kerja dua jam kemudian dengan nilai hash baru. Mengapa tanda tangan statis SHA-256 rapuh terhadap pengemasan ulang biner sederhana?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Malware Detection Capabilities — Signature Limitations & Polymorphism | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Windows NTFS caches old file hashes permanently so renamed binaries bypass on-access minifilter callbacks. | **ID:** Windows NTFS menyimpan cache hash lama permanen sehingga biner yang diganti nama melewati callback minifilter.
  - _Rationale EN_: Renaming does not change file content or SHA-256 digest, and minifilters inspect file open/create operations regardless of name.
  - _Rationale ID_: Mengganti nama tidak mengubah isi atau hash berkas, dan minifilter tetap memindai operasi pembukaan berkas.
- [KEY] `opt_1`: **EN:** Even a one-byte edit or timestamp change alters the entire SHA-256 hash via avalanche. | **ID:** Suntingan satu byte atau perubahan cap waktu langsung mengubah seluruh hash SHA-256.
  - _Rationale EN_: Correct: Cryptographic hashes are exact-match identifiers; minor packing or byte padding creates an unseen SHA-256 digest.
  - _Rationale ID_: Benar: Hash kriptografis menuntut kecocokan mutlak; perubahan kecil pada padding atau kompilasi langsung menghasilkan hash baru.
- [   ] `opt_2`: **EN:** SHA-256 collisions allow attackers to craft malicious executables sharing identical hashes with signed OS drivers. | **ID:** Tabrakan SHA-256 memungkinkan penyerang membuat biner jahat berhash identik dengan driver OS bertanda tangan.
  - _Rationale EN_: SHA-256 remains collision-resistant; attackers bypass hash blocklists by generating different hashes, not matching clean ones.
  - _Rationale ID_: SHA-256 masih tahan tabrakan; penyerang menghindari daftar blokir dengan menghasilkan hash berbeda, bukan menyamai file bersih.
- [   ] `opt_3`: **EN:** Endpoint antivirus engines skip SHA-256 checks on files larger than 2 MB to preserve disk I/O latency. | **ID:** Mesin antivirus titik akhir melewati pemeriksaan SHA-256 pada berkas di atas 2 MB demi menjaga latensi I/O disk.
  - _Rationale EN_: AV engines hash multi-megabyte executables routinely; the issue is that the repacked binary produces an unrecognized digest.
  - _Rationale ID_: Antivirus rutin menghitung hash biner berukuran besar; kendalanya adalah biner baru memiliki nilai hash yang belum tercatat.

- **Explanation (EN)**: Exact SHA-256 indicators are brittle because any trivial modification (byte padding, timestamp change, packer wrapper) produces an entirely new digest, requiring fuzzy hashing, YARA patterns, and behavioral EDR rules.
- **Explanation (ID)**: Indikator SHA-256 persis bersifat rapuh karena modifikasi kecil apa pun menghasilkan hash baru sepenuhnya, sehingga pertahanan modern memadukannya dengan fuzzy hashing, aturan YARA, dan deteksi perilaku EDR.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0002 — av_detection | L2 (Apply / analytical)

- **EN Stem**: Incident responders collect 18 loader samples across branch offices where each binary embeds a unique victim-specific config string at the end of `.rdata`, breaking exact SHA-256 clustering. Which hashing technique measures byte-level structural similarity across these variants?
- **ID Stem**: Tim respons insiden mengumpulkan 18 sampel pemuat di kantor cabang yang masing-masing menyisipkan string konfigurasi unik di akhir `.rdata`, mematahkan pengelompokan SHA-256 persis. Teknik hashing mana yang mengukur kemiripan struktural tingkat byte antar varian ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Malware Analysis Techniques — Fuzzy Hashing & Variant Identification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** CRC-32 polynomial checksums computed solely over the first 512-byte DOS stub header. | **ID:** Checksum polinomial CRC-32 yang dihitung semata-mata pada 512-byte header DOS awal.
  - _Rationale EN_: The standard PE DOS stub is nearly identical across clean and malicious Windows compilers, causing massive false positives.
  - _Rationale ID_: Stub DOS awal hampir identik di semua biner Windows bersih maupun berbahaya sehingga memicu banyak salah deteksi.
- [   ] `opt_1`: **EN:** Argon2id memory-hard key derivation applied to the filename string before quarantine. | **ID:** Derivasi kunci Argon2id yang diterapkan pada string nama berkas sebelum dikarantina.
  - _Rationale EN_: Argon2id is a password KDF, and hashing filenames reveals nothing about binary code similarity.
  - _Rationale ID_: Argon2id adalah fungsi derivasi kata sandi, dan memproses nama berkas tidak mengukur kemiripan struktur biner.
- [KEY] `opt_2`: **EN:** Fuzzy piecewise hashing (SSDEEP) to score shared byte sequences across variants. | **ID:** Fuzzy hashing potong-potong (SSDEEP) guna menilai kemiripan urutan byte varian.
  - _Rationale EN_: Correct: SSDEEP computes rolling piecewise digests so localized config edits preserve a high similarity percentage across unchanged sections.
  - _Rationale ID_: Benar: SSDEEP menghitung ringkasan per potongan sehingga suntingan lokal tetap mempertahankan skor kemiripan tinggi pada bagian utuh.
- [   ] `opt_3`: **EN:** HMAC-SHA512 keyed hashing using the endpoint TPM Endorsement Key as a per-host secret. | **ID:** Hashing berkunci HMAC-SHA512 memakai TPM Endorsement Key titik akhir sebagai rahasia tiap host.
  - _Rationale EN_: HMAC exhibits the same avalanche sensitivity as SHA-256 and varies across hosts rather than measuring similarity.
  - _Rationale ID_: HMAC memiliki efek longsor sama seperti SHA-256 dan justru menghasilkan nilai unik tak sebanding antar host.

- **Explanation (EN)**: Unlike cryptographic hashes that change completely on a 1-bit edit, context-triggered piecewise hashing (SSDEEP) partitions files at rolling-hash boundaries and outputs a 0–100 similarity score for variant triage.
- **Explanation (ID)**: Berbeda dari hash kriptografis yang berubah total akibat suntingan 1-bit, fuzzy hashing SSDEEP membagi berkas pada batas blok bergulir untuk menghasilkan skor kemiripan 0–100 dalam triase varian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0003 — av_detection | L2 (Apply / analytical)

- **EN Stem**: A detection engineer deploys a YARA rule containing one generic ASCII string (`"UpdateService"`), triggering thousands of false alarms on clean PDFs and installers while spiking endpoint CPU. Which structural improvement makes the YARA rule both faster and more precise?
- **ID Stem**: Seorang insinyur deteksi menerapkan aturan YARA berisi satu string ASCII umum (`"UpdateService"`), memicu ribuan alarm palsu pada PDF dan pemasang bersih sembari melonjakkan CPU endpoint. Perbaikan struktur mana yang membuat aturan YARA lebih cepat dan presisi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Indicator-Based Detection & Custom Signature Tuning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add the `nocase` and `wide` modifiers onto `"UpdateService"` while removing file-type checks. | **ID:** Tambahkan pengubah `nocase` dan `wide` pada `"UpdateService"` sambil menghapus pemeriksaan tipe berkas.
  - _Rationale EN_: Broadening a generic string with case-insensitive and UTF-16 matching multiplies false positives across clean files.
  - _Rationale ID_: Memperluas pencocokan string umum dengan `nocase` dan `wide` justru melipatgandakan positif palsu.
- [   ] `opt_1`: **EN:** Restrict the rule to scan only files located directly inside `C:\Windows\System32`. | **ID:** Batasi aturan agar hanya memindai berkas yang berada langsung di dalam `C:\Windows\System32`.
  - _Rationale EN_: User-space malware commonly drops into `%APPDATA%` or `%TEMP%`, so restricting scans to System32 misses real payloads.
  - _Rationale ID_: Malware umumnya diletakkan di `%APPDATA%` atau `%TEMP%`, sehingga membatasi ke System32 melewatkan payload nyata.
- [   ] `opt_2`: **EN:** Replace all hex patterns with a wildcard-only regular expression matching any 4-byte ASCII word. | **ID:** Ganti seluruh pola heksadesimal dengan ekspresi reguler wildcard yang cocok dengan sembarang kata ASCII 4-byte.
  - _Rationale EN_: Unbounded regular expressions degrade YARA scan performance severely and match nearly every file on disk.
  - _Rationale ID_: Ekspresi reguler tak terbatas memperlambat pemindaian YARA secara parah dan memicu pencocokan massal.
- [KEY] `opt_3`: **EN:** Require PE magic header bytes (`uint16(0) == 0x5A4D`) plus multiple unique byte atoms. | **ID:** Wajibkan byte header PE (`uint16(0) == 0x5A4D`) disertai beberapa pola byte unik.
  - _Rationale EN_: Correct: Short-circuiting non-PE files cuts scan overhead, and combining unique hex opcode sequences with rare strings curbs false hits.
  - _Rationale ID_: Benar: Memeriksa magic bytes PE menyaring file non-eksekusi dengan cepat, sedangkan kombinasi pola opcode unik menekan alarm palsu.

- **Explanation (EN)**: Well-engineered YARA rules place cheap structural checks first (`uint16(0) == 0x5A4D`, filesize bounds) so the engine skips non-executables early, and combine multiple invariant opcode/string atoms to minimize false positives.
- **Explanation (ID)**: Aturan YARA yang baik menempatkan pemeriksaan struktur ringan lebih dulu (`uint16(0) == 0x5A4D`, batas ukuran) dan menggabungkan beberapa pola byte/string unik agar cepat sekaligus rendah alarm palsu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0004 — av_detection | L3 (Analyze / short_case)

- **EN Stem**: Static inspection of a suspect unsigned PE binary shows a `.text` section Shannon entropy of 7.82 bits/byte, raw size 240 KB with virtual size 1.4 MB, and an Import Address Table listing solely `LoadLibraryA`, `GetProcAddress`, and `VirtualAlloc`. What does this static profile indicate?
- **ID Stem**: Inspeksi statis atas biner PE tak bertanda tangan menunjukkan entropi Shannon seksi `.text` sebesar 7,82 bit/byte, ukuran mentah 240 KB dengan ukuran virtual 1,4 MB, dan Import Address Table yang hanya berisi `LoadLibraryA`, `GetProcAddress`, serta `VirtualAlloc`. Apa indikasi profil statis ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Heuristic & Structural Executable Anomaly Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** The binary is packed or encrypted and dynamically unpacks hidden payload code at runtime. | **ID:** Biner terkompresi atau terenkripsi lalu membongkar muatan tersembunyi saat runtime.
  - _Rationale EN_: Correct: Near-maximum entropy (~7.8/8.0), expanded virtual size, and dynamic API resolution imports are classic packer traits.
  - _Rationale ID_: Benar: Entropi mendekati batas maksimum 8,0, ukuran virtual membengkak, dan impor resolusi API dinamis merupakan ciri khas packer.
- [   ] `opt_1`: **EN:** An unoptimized C# .NET assembly compiled with full PDB debug symbols. | **ID:** Rakitan C# .NET tanpa optimasi yang dikompilasi dengan simbol debug PDB.
  - _Rationale EN_: Unpacked binaries with debug symbols contain readable strings, moderate entropy (~5.5–6.5), and normal CLR/framework imports.
  - _Rationale ID_: Biner normal bersimbol debug memiliki entropi sedang (~5,5–6,5), string terbaca, dan tabel impor kerangka kerja lengkap.
- [   ] `opt_2`: **EN:** A Shannon entropy of 7.82 proves the binary was digitally signed with an EV Authenticode certificate. | **ID:** Entropi Shannon 7,82 membuktikan bahwa biner tersebut telah ditandatangani secara digital memakai sertifikat EV Authenticode.
  - _Rationale EN_: Authenticode signatures reside in the security directory outside `.text` and do not raise `.text` section entropy.
  - _Rationale ID_: Tanda tangan Authenticode disimpan di direktori keamanan terpisah dan tidak menaikkan entropi seksi kode `.text`.
- [   ] `opt_3`: **EN:** Virtual size exceeding raw size proves the binary is a corrupted zero-byte sparse log file. | **ID:** Ukuran virtual melampaui ukuran mentah membuktikan berkas adalah log jarang berisi byte nol yang rusak.
  - _Rationale EN_: Packed stubs reserve large uninitialized virtual memory buffers to decompress code into at runtime.
  - _Rationale ID_: Stub packer mencadangkan ruang memori virtual besar untuk menampung hasil dekompresi kode saat dijalankan.

- **Explanation (EN)**: Random-looking compressed or encrypted payloads exhibit Shannon entropy near 7.5–8.0, expand from small disk sections into larger virtual buffers, and import `LoadLibrary`/`GetProcAddress`/`VirtualAlloc` to resolve real APIs after unpacking.
- **Explanation (ID)**: Muatan yang dipampatkan atau dienkripsi memiliki entropi mendekati 7,5–8,0, mengembang dari ukuran disk kecil ke memori virtual besar, dan hanya mengimpor fungsi resolusi memori/API dinamis untuk membongkar dirinya saat runtime.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0005 — av_detection | L2 (Analyze / conceptual)

- **EN Stem**: An advanced payload maps a fresh disk copy of `ntdll.dll` inside its own user-mode address space to overwrite EDR inline hooks before allocating remote memory. Which defensive telemetry layer remains intact against user-mode DLL unhooking?
- **ID Stem**: Sebuah muatan lanjutan memetakan salinan bersih `ntdll.dll` dari disk ke ruang alamat mode penggunanya sendiri untuk menimpa kait inline EDR sebelum mengalokasikan memori jarak jauh. Lapisan telemetri pertahanan mana yang tetap utuh terhadap pelepasan kait DLL mode pengguna?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Host-Based Behavioral Monitoring & Kernel Telemetry | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disabling Defender via Group Policy so the process skips DLL loading. | **ID:** Menonaktifkan Defender via Group Policy agar proses melewatkan muat DLL.
  - _Rationale EN_: Disabling defender services weakens protection and does not stop direct kernel syscall invocations.
  - _Rationale ID_: Menonaktifkan layanan pertahanan justru melemahkan proteksi dan tidak mencegah panggilan sistem langsung.
- [KEY] `opt_1`: **EN:** Kernel process/thread creation callbacks paired with ETW-Ti telemetry inside Ring 0. | **ID:** Callback pembuatan proses/utas mode kernel disertai telemetri ETW-Ti di dalam Ring 0.
  - _Rationale EN_: Correct: Kernel callbacks and ETW-Ti fire inside OS kernel transitions regardless of whether user-mode `ntdll.dll` hooks are bypassed.
  - _Rationale ID_: Benar: Callback kernel dan ETW-Ti terpicu saat transisi ke kernel OS, terlepas dari manipulasi kait pada `ntdll.dll` mode pengguna.
- [   ] `opt_2`: **EN:** Browser extension DOM observers inspecting HTTP headers prior to TLS socket encryption. | **ID:** Pengamat DOM ekstensi peramban yang memeriksa header HTTP sebelum enkripsi soket TLS.
  - _Rationale EN_: Browser extensions lack visibility into native process memory allocations and cross-process syscall activity.
  - _Rationale ID_: Ekstensi peramban tidak memiliki visibilitas ke alokasi memori proses asli dan aktivitas panggilan sistem lintas proses.
- [   ] `opt_3`: **EN:** Moving the same `ntdll.dll` trampoline hooks into `kernel32.dll` inside the identical user process. | **ID:** Memindahkan kait trampolin `ntdll.dll` yang sama ke `kernel32.dll` di dalam proses pengguna yang identik.
  - _Rationale EN_: Any hook living inside user-mode virtual memory can be patched or bypassed by that same process.
  - _Rationale ID_: Semua kait yang berada di memori virtual mode pengguna dapat ditambal atau dilewati oleh proses itu sendiri.

- **Explanation (EN)**: Because user-mode hooks reside in writable process memory, modern EDR sensors pair user-mode inspection with Ring-0 kernel notification callbacks and Protected Process Light (PPL) ETW-Ti streams that capture cross-process allocation and thread events directly inside the kernel.
- **Explanation (ID)**: Karena kait mode pengguna berada di memori proses itu sendiri, sensor EDR modern memadukannya dengan callback kernel Ring-0 serta telemetri ETW-Ti yang merekam alokasi memori lintas proses langsung dari dalam kernel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0006 — av_detection | L1 (Understand / conceptual)

- **EN Stem**: When a user double-clicks a newly downloaded executable on Windows, how does a modern endpoint AV agent inspect and block a known-malicious binary before its first instruction executes?
- **ID Stem**: Saat pengguna mengklik dua kali berkas eksekusi yang baru diunduh di Windows, bagaimana agen AV titik akhir modern memeriksa dan memblokir biner berbahaya sebelum instruksi pertamanya berjalan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Real-Time On-Access Scanning Architecture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The NIC driver strips PE headers from every TCP segment before packets assemble in RAM. | **ID:** Driver NIC memotong header PE dari setiap segmen TCP sebelum paket dirakit di dalam RAM.
  - _Rationale EN_: Fragmented or TLS-encrypted network streams cannot be reliably parsed as raw PE headers at the NIC frame layer.
  - _Rationale ID_: Aliran jaringan terenkripsi TLS atau terfragmentasi tidak dapat diurai sebagai header PE mentah di lapisan NIC.
- [   ] `opt_1`: **EN:** The BIOS interrupts every user-mode thread switch to hash the entire NTFS MFT table. | **ID:** BIOS menyela setiap pergantian utas mode pengguna untuk menghitung hash seluruh tabel MFT NTFS.
  - _Rationale EN_: Legacy BIOS plays no role in runtime OS file-access mediation, and hashing the entire MFT per context switch would halt the system.
  - _Rationale ID_: BIOS tidak terlibat dalam mediasi akses berkas saat OS berjalan dan hashing seluruh MFT akan melumpuhkan sistem.
- [KEY] `opt_2`: **EN:** Its kernel minifilter driver intercepts file-open IRPs synchronously via Filter Manager. | **ID:** Driver minifilter kernel mencegat IRP buka-berkas secara sinkron via Filter Manager.
  - _Rationale EN_: Correct: Minifilter callbacks pause the IRP_MJ_CREATE or image-load path until the user-mode scan service returns an allow/block verdict.
  - _Rationale ID_: Benar: Minifilter menahan alur pembukaan berkas atau pemuatan citra secara sinkron hingga layanan pemindai mengembalikan keputusan.
- [   ] `opt_3`: **EN:** A scheduled task polls the Downloads folder once per minute and kills running processes afterward. | **ID:** Tugas terjadwal memindai folder Downloads satu menit sekali lalu mematikan proses yang sudah terlanjur berjalan.
  - _Rationale EN_: Periodic polling leaves a 60-second execution window during which ransomware or stealers complete damage.
  - _Rationale ID_: Pemindaian berkala menyisakan celah eksekusi puluhan detik yang cukup bagi ransomware untuk merusak data.

- **Explanation (EN)**: On-access real-time protection registers a kernel filesystem minifilter with the OS Filter Manager (`FltMgr`), intercepting file creation and executable section mapping synchronously before code runs.
- **Explanation (ID)**: Proteksi real-time mendaftarkan minifilter sistem berkas ke Filter Manager kernel untuk mencegat pembukaan berkas dan pemetaan citra eksekusi secara sinkron sebelum kode sempat dijalankan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0007 — av_detection | L2 (Apply / quantitative)

- **EN Stem**: Over a 30-day purple-team evaluation, a behavioral EDR rule triggers 120 alerts: 45 represent verified malicious attempts (True Positives) and 75 are benign IT admin scripts (False Positives), while 5 genuine attack simulations went undetected (False Negatives). What are the rule’s Precision and Recall?
- **ID Stem**: Selama evaluasi purple-team 30 hari, aturan perilaku EDR memicu 120 peringatan: 45 merupakan percobaan berbahaya terverifikasi (True Positives) dan 75 adalah skrip admin TI yang sah (False Positives), sementara 5 simulasi serangan tidak terdeteksi (False Negatives). Berapa nilai Precision dan Recall aturan tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: DE.AE — Adverse Event Analysis & Detection Efficacy Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Precision = 90.0%, Recall = 37.5% | **ID:** Precision = 90,0%, Recall = 37,5%
  - _Rationale EN_: This swaps Precision and Recall definitions.
  - _Rationale ID_: Pilihan ini menukar definisi Precision dan Recall.
- [   ] `opt_1`: **EN:** Precision = 60.0%, Recall = 83.3% | **ID:** Precision = 60,0%, Recall = 83,3%
  - _Rationale EN_: 60.0% divides 45 / 75 (TP/FP) instead of TP / (TP + FP), and 83.3% uses wrong totals.
  - _Rationale ID_: 60,0% membagi 45 / 75 (TP/FP) alih-alih TP / (TP + FP).
- [   ] `opt_2`: **EN:** Precision = 37.5%, Recall = 81.8% | **ID:** Precision = 37,5%, Recall = 81,8%
  - _Rationale EN_: 81.8% computes 45 / 55 instead of 45 / (45 + 5) = 45 / 50.
  - _Rationale ID_: 81,8% menghitung 45 / 55 alih-alih 45 / (45 + 5) = 45 / 50.
- [KEY] `opt_3`: **EN:** Precision = 37.5%, Recall = 90.0% | **ID:** Precision = 37,5%, Recall = 90,0%
  - _Rationale EN_: Correct: Precision = 45 / (45 + 75) = 45 / 120 = 37.5%; Recall = 45 / (45 + 5) = 45 / 50 = 90.0%.
  - _Rationale ID_: Benar: Precision = 45 / (45 + 75) = 45 / 120 = 37,5%; Recall = 45 / (45 + 5) = 45 / 50 = 90,0%.

- **Explanation (EN)**: Precision (TP / (TP + FP) = 45 / 120 = 37.5%) reveals that over 62% of alerts are noisy false alarms, whereas Recall (TP / (TP + FN) = 45 / 50 = 90.0%) shows strong coverage of actual attacks.
- **Explanation (ID)**: Precision (TP / (TP + FP) = 45 / 120 = 37,5%) menunjukkan lebih dari 62% alarm merupakan kebisingan, sedangkan Recall (TP / (TP + FN) = 45 / 50 = 90,0%) menunjukkan cakupan serangan yang tinggi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0008 — av_detection | L4 (Evaluate / quantitative)

- **EN Stem**: An enterprise monitors 100,000 endpoints with an EDR heuristic showing 98% True Positive Rate and a 0.5% False Positive Rate. If actual malware prevalence is 0.05% (50 infected endpoints and 99,950 clean endpoints), roughly what percentage of alerts are true infections (Positive Predictive Value)?
- **ID Stem**: Sebuah perusahaan memantau 100.000 endpoint dengan heuristik EDR berkinerja True Positive Rate 98% dan False Positive Rate 0,5%. Jika prevalensi malware aktual 0,05% (50 endpoint terinfeksi dan 99.950 endpoint bersih), kira-kira berapa persen peringatan yang merupakan infeksi sejati (Positive Predictive Value)?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: DE.AE — Base-Rate Tuning & False Positive Suppression | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** About 8.9% (49 true positives out of ~549 total alerts) | **ID:** Sekitar 8,9% (49 positif sejati dari ~549 total peringatan)
  - _Rationale EN_: Correct: TP = 50 * 0.98 = 49; FP = 99,950 * 0.005 = 499.75 (~500); PPV = 49 / (49 + 499.75) = 8.93%.
  - _Rationale ID_: Benar: TP = 50 * 0,98 = 49; FP = 99.950 * 0,005 = 499,75 (~500); PPV = 49 / (49 + 499,75) = 8,93%.
- [   ] `opt_1`: **EN:** About 98.0% matching the detector True Positive Rate | **ID:** Sekitar 98,0% menyamai True Positive Rate detektor
  - _Rationale EN_: Equating TPR with PPV is the classic base-rate fallacy, ignoring the 99,950 clean endpoints generating false alerts.
  - _Rationale ID_: Menyamakan TPR dengan PPV adalah kekeliruan laju dasar klasik yang mengabaikan 99.950 endpoint bersih.
- [   ] `opt_2`: **EN:** About 49.5% due to balanced positive and negative populations | **ID:** Sekitar 49,5% karena populasi positif dan negatif dianggap berimbang
  - _Rationale EN_: At 0.05% prevalence, clean hosts outnumber infected hosts nearly 2,000-to-1.
  - _Rationale ID_: Pada prevalensi 0,05%, perangkat bersih melebihi perangkat terinfeksi hampir 2.000 banding 1.
- [   ] `opt_3`: **EN:** About 16.4% by dividing 98% by 6 alerts per thousand hosts | **ID:** Sekitar 16,4% dengan membagi 98% terhadap 6 alarm per seribu host
  - _Rationale EN_: 16.4% does not follow Bayes’ conditional probability across TP and FP counts.
  - _Rationale ID_: 16,4% tidak mengikuti probabilitas bersyarat Bayes dari jumlah TP dan FP aktual.

- **Explanation (EN)**: Due to the Base-Rate Fallacy on large fleets, 0.5% FPR across 99,950 clean hosts creates ~500 false positives versus 49 true positives (0.98 * 50), yielding PPV = 49 / 548.75 ≈ 8.9%. High-volume fleet rules therefore demand stricter FP suppression.
- **Explanation (ID)**: Akibat Base-Rate Fallacy pada armada besar, FPR 0,5% pada 99.950 host bersih menghasilkan ~500 alarm palsu berbanding 49 positif sejati sehingga PPV hanya ~8,9%, menuntut penyaringan FP yang jauh lebih ketat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0009 — av_detection | L2 (Apply / situational_judgment)

- **EN Stem**: An EDR console displays four process-creation events within one finance department subnet. Which parent-child execution lineage warrants immediate high-severity investigation?
- **ID Stem**: Konsol EDR menampilkan empat peristiwa pembuatan proses pada satu subnet departemen keuangan. Silsilah eksekusi induk-anak mana yang menuntut investigasi segera tingkat tinggi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Behavioral & Heuristic Malware Detection Rules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** `msiexec.exe` running a signed vendor update started by the MDM agent. | **ID:** `msiexec.exe` menjalankan pembaruan vendor bertanda tangan dari MDM.
  - _Rationale EN_: Signed vendor MSI packages launched by enterprise MDM represent routine patch management.
  - _Rationale ID_: Paket MSI vendor bertanda tangan yang dipicu MDM perusahaan adalah pemeliharaan tambalan rutin.
- [KEY] `opt_1`: **EN:** `excel.exe` spawning `cmd.exe` that immediately launches encoded `powershell.exe`. | **ID:** `excel.exe` melahirkan `cmd.exe` yang langsung memanggil `powershell.exe` tersandi.
  - _Rationale EN_: Correct: Office applications rarely need to launch shells or encoded scripts; this signals macro or exploit payload staging.
  - _Rationale ID_: Benar: Aplikasi perkantoran semestinya tidak meluncurkan shell atau skrip tersandi; ini menandakan pemuatan makro/eksploitasi.
- [   ] `opt_2`: **EN:** `services.exe` starting `svchost.exe` with `-k netsvcs` during scheduled OS startup. | **ID:** `services.exe` menjalankan `svchost.exe` dengan `-k netsvcs` saat startup OS terjadwal.
  - _Rationale EN_: `services.exe` is the legitimate Windows Service Control Manager parent for `svchost.exe` service groups.
  - _Rationale ID_: `services.exe` memang induk sah Service Control Manager Windows bagi kelompok layanan `svchost.exe`.
- [   ] `opt_3`: **EN:** `explorer.exe` launching a signed accounting ERP desktop client from `Program Files`. | **ID:** `explorer.exe` meluncurkan klien desktop ERP akuntansi bertanda tangan dari `Program Files`.
  - _Rationale EN_: Interactive user launches from `explorer.exe` of signed binaries in `Program Files` reflect normal workstation activity.
  - _Rationale ID_: Peluncuran interaktif dari `explorer.exe` atas aplikasi bertanda tangan di `Program Files` adalah aktivitas normal.

- **Explanation (EN)**: Behavioral EDR rules heavily weight impossible or rare parent-child relationships—such as Microsoft Office (`winword.exe`/`excel.exe`) spawning script interpreters (`cmd.exe`, `powershell.exe`, `wscript.exe`)—regardless of script obfuscation.
- **Explanation (ID)**: Aturan perilaku EDR memberi bobot tinggi pada hubungan induk-anak yang janggal—seperti aplikasi Office meluncurkan penerjemah skrip (`cmd.exe`, `powershell.exe`)—tanpa bergantung pada hash berkas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0010 — av_detection | L3 (Analyze / short_case)

- **EN Stem**: An EDR memory scanner alerts on a running `svchost.exe` instance whose active thread start address points inside a `MEM_PRIVATE` region marked `PAGE_EXECUTE_READWRITE` (RWX) with no disk-backed file mapping. What technique does this memory artifact indicate?
- **ID Stem**: Pemindai memori EDR memberi peringatan pada instans `svchost.exe` yang alamat awal utas aktifnya menunjuk ke wilayah `MEM_PRIVATE` bertanda `PAGE_EXECUTE_READWRITE` (RWX) tanpa pemetaan berkas disk. Teknik apa yang ditunjukkan artefak memori ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: In-Memory Threat Detection & Process Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hardware TPM 2.0 sealing encrypting the process heap inside kernel-mode page tables. | **ID:** Penyegelan TPM 2.0 perangkat keras yang mengenkripsi heap proses di dalam tabel halaman kernel.
  - _Rationale EN_: TPM 2.0 does not execute inside `svchost.exe` user heaps or allocate RWX private memory regions.
  - _Rationale ID_: TPM 2.0 tidak berjalan di dalam heap pengguna `svchost.exe` maupun mengalokasikan memori RWX privat.
- [   ] `opt_1`: **EN:** Read-only NTFS compression reducing memory footprint for unused system service libraries. | **ID:** Kompresi NTFS hanya-baca yang menekan jejak memori bagi pustaka layanan sistem yang tidak terpakai.
  - _Rationale EN_: NTFS compression operates on disk clusters and never produces unbacked `PAGE_EXECUTE_READWRITE` thread starts.
  - _Rationale ID_: Kompresi NTFS bekerja pada klaster disk dan tidak menghasilkan titik awal utas `PAGE_EXECUTE_READWRITE` tanpa citra.
- [KEY] `opt_2`: **EN:** In-memory process injection or reflective DLL loading inside a trusted host process. | **ID:** Injeksi proses di memori atau pemuatan reflektif DLL di dalam proses induk tepercaya.
  - _Rationale EN_: Correct: Standard signed Windows DLLs map as `MEM_IMAGE` (not RWX `MEM_PRIVATE`), making unbacked executable threads strong injection evidence.
  - _Rationale ID_: Benar: DLL Windows sah dipetakan sebagai `MEM_IMAGE`, sehingga utas eksekusi pada `MEM_PRIVATE` RWX tanpa berkas menandakan injeksi.
- [   ] `opt_3`: **EN:** Standard Windows Prefetch caching preloading signed System32 DLLs ahead of user logon. | **ID:** Caching Prefetch Windows standar yang memuat lebih awal DLL System32 bertanda tangan sebelum logon.
  - _Rationale EN_: Prefetch optimizes file-backed `MEM_IMAGE` disk reads and does not launch unbacked `MEM_PRIVATE` RWX execution threads.
  - _Rationale ID_: Prefetch mengoptimalkan pembacaan berkas `MEM_IMAGE` dan tidak menjalankan utas pada memori `MEM_PRIVATE` RWX.

- **Explanation (EN)**: Normal executable modules are file-backed (`MEM_IMAGE`) and separate read-only code from writable data. An active thread executing from unbacked `MEM_PRIVATE` RWX pages strongly points to reflective DLL injection, process hollowing, or shellcode execution.
- **Explanation (ID)**: Modul eksekusi normal selalu berpemetaan berkas (`MEM_IMAGE`) dengan pemisahan izin baca-eksekusi dan tulis. Utas aktif yang berjalan dari halaman `MEM_PRIVATE` RWX tanpa berkas merupakan ciri kuat injeksi memori atau process hollowing.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0011 — av_detection | L4 (Evaluate / situational_judgment)

- **EN Stem**: An engineering consultancy deploys field laptops to remote mining sites lacking reliable internet access. An architect proposes disabling local AV heuristic engines and relying exclusively on real-time cloud hash lookups to cut endpoint RAM usage. Why should security leadership reject this design?
- **ID Stem**: Sebuah konsultan rekayasa mengerahkan laptop lapangan ke lokasi tambang terpencil tanpa internet stabil. Seorang arsitek mengusulkan mematikan mesin heuristik AV lokal dan mengandalkan pemeriksaan reputasi hash cloud semata demi menghemat RAM. Mengapa pimpinan keamanan harus menolak rancangan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Enterprise Malware Prevention — Local & Cloud Hybrid Architecture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cloud lookups cannot check SHA-256 hashes over HTTPS without leaking files. | **ID:** Pencarian cloud tidak bisa memeriksa SHA-256 lewat HTTPS tanpa bocor.
  - _Rationale EN_: Cloud reputation queries transmit compact cryptographic file hashes and metadata rather than full user documents.
  - _Rationale ID_: Kueri reputasi cloud hanya mengirim ringkasan hash dan metadata ringan, bukan isi dokumen pengguna.
- [   ] `opt_1`: **EN:** Disabling local engines forces Windows NTFS to disable BitLocker encryption whenever Wi-Fi disconnects. | **ID:** Mematikan mesin lokal memaksa Windows NTFS menonaktifkan enkripsi BitLocker setiap kali Wi-Fi terputus.
  - _Rationale EN_: BitLocker disk encryption operates independently of antivirus cloud connectivity.
  - _Rationale ID_: Enkripsi disk BitLocker beroperasi terpisah dan tidak bergantung pada konektivitas cloud antivirus.
- [   ] `opt_2`: **EN:** Cloud reputation feeds take 48 hours per hash lookup, blocking local executable launches completely. | **ID:** Umpan reputasi cloud memakan 48 jam per kueri hash sehingga memblokir seluruh peluncuran aplikasi lokal.
  - _Rationale EN_: Cloud reputation lookups complete in milliseconds when online; the flaw is zero offline coverage on remote sites.
  - _Rationale ID_: Kueri reputasi cloud selesai dalam milidetik saat daring; kelemahannya adalah kekosongan proteksi ketika luring.
- [KEY] `opt_3`: **EN:** Offline hosts lose protection unless local static signatures and behavioral engines run. | **ID:** Host luring kehilangan proteksi kecuali tanda tangan statis dan mesin perilaku lokal aktif.
  - _Rationale EN_: Correct: Defense-in-depth requires local signatures, ML classifiers, and behavioral rules alongside cloud reputation telemetry.
  - _Rationale ID_: Benar: Pertahanan berlapis menuntut deteksi statis/perilaku lokal tetap beroperasi otonom ketika koneksi cloud terputus.

- **Explanation (EN)**: Cloud threat intelligence excels at blocking newly seen binaries within minutes worldwide, but endpoints operating offline or in segmented environments require autonomous local static, ML, and behavioral prevention.
- **Explanation (ID)**: Intelijen ancaman cloud unggul memblokir biner baru dalam hitungan menit secara global, tetapi perangkat yang bekerja luring tetap memerlukan mesin statis, ML, dan perilaku lokal agar tidak terbuka terhadap media USB.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0012 — av_detection | L2 (Apply / situational_judgment)

- **EN Stem**: An EDR behavioral sensor quarantines an internally compiled payroll exporter (`pay_sync.exe`) across 15 HR workstations. HR demands immediate exclusion of `C:\Users\*\Downloads` across the entire company so operations resume. What is the secure triage response?
- **ID Stem**: Sensor perilaku EDR mengarantina pengekspor penggajian buatan internal (`pay_sync.exe`) di 15 stasiun kerja HR. Tim HR menuntut pengecualian folder `C:\Users\*\Downloads` di seluruh perusahaan agar operasi berjalan lagi. Apa langkah triase yang aman?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: False-Positive Triage & Exception Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Verify build hash and signer provenance first, then scope an HR-only hash exclusion. | **ID:** Validasi hash build dan penanda tangan dahulu, lalu batasi pengecualian hash khusus HR.
  - _Rationale EN_: Correct: Confirming CI/CD provenance prevents releasing lookalike malware, and narrow signer+hash scoping avoids creating a Downloads blind spot.
  - _Rationale ID_: Benar: Memastikan asal build CI/CD mencegah pelepasan malware menyamar, sementara pengecualian sempit menjaga keamanan folder Downloads.
- [   ] `opt_1`: **EN:** Exclude `C:\Users\*\Downloads` for 90 days and email the binary to IT. | **ID:** Kecualikan `C:\Users\*\Downloads` 90 hari dan kirim berkas lewat email.
  - _Rationale EN_: Excluding user Downloads folders enterprise-wide gives every phishing attachment an unmonitored execution landing zone.
  - _Rationale ID_: Mengecualikan folder Downloads secara global membuka zona aman bagi setiap lampiran phishing di seluruh organisasi.
- [   ] `opt_2`: **EN:** Disable behavioral EDR monitoring on all 15 HR workstations until the next quarterly software release. | **ID:** Nonaktifkan pemantauan perilaku EDR pada ke-15 stasiun kerja HR hingga rilis perangkat lunak triwulan berikutnya.
  - _Rationale EN_: Turning off EDR on high-privilege HR endpoints exposes sensitive payroll and PII systems to unmonitored compromise.
  - _Rationale ID_: Mematikan EDR pada perangkat HR yang sensitif memaparkan data penggajian dan PII tanpa perlindungan.
- [   ] `opt_3`: **EN:** Restore the quarantined file on all 10,000 corporate laptops without inspecting why the rule triggered. | **ID:** Pulihkan berkas karantina di seluruh 10.000 laptop perusahaan tanpa memeriksa pemicu aturan deteksi.
  - _Rationale EN_: Blind restoration could propagate an actually compromised build or trojanized binary enterprise-wide.
  - _Rationale ID_: Pemulihan massal tanpa verifikasi berisiko menyebarkan biner yang benar-benar disusupi ke seluruh jaringan.

- **Explanation (EN)**: False-positive triage requires verifying build provenance (hash, CI/CD origin, valid Authenticode signature) and understanding the exact behavioral trigger before scoping minimal exceptions—never excluding broad user-writable directories.
- **Explanation (ID)**: Triase positif palsu menuntut verifikasi asal build (hash, CI/CD, sertifikat tanda tangan) sebelum membuat pengecualian seminimal mungkin—dan tidak pernah mengecualikan folder yang dapat ditulis bebas oleh pengguna.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0013 — av_detection | L5 (Synthesize / short_case)

- **EN Stem**: An isolated endpoint log shows a signed system tool running under a finance analyst session, while standalone VPN logs show a new residential IP login and DNS logs record periodic TXT queries to a 3-day-old domain. How does XDR correlation elevate detection fidelity over standalone AV alerts?
- **ID Stem**: Log endpoint terpisah mencatat alat sistem bertanda tangan berjalan di sesi analis keuangan, sementara log VPN mencatat login IP residensial baru dan log DNS merekam kueri TXT berkala ke domain berumur 3 hari. Bagaimana korelasi XDR meningkatkan ketepatan deteksi dibanding peringatan AV tunggal?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: DE.CM & DE.AE — Continuous Monitoring & Multi-Source Correlation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It strips signatures from OS binaries so static scanners flag them. | **ID:** Melepas tanda tangan biner OS agar pemindai statis menandainya malware.
  - _Rationale EN_: Altering OS binary signatures breaks OS integrity and causes mass false positives.
  - _Rationale ID_: Merusak tanda tangan biner OS menghancurkan integritas sistem dan memicu positif palsu massal.
- [KEY] `opt_1`: **EN:** Correlate identity anomalies, fresh DNS beacons, and process trees into one incident. | **ID:** Kaitkan anomali identitas, suar DNS baru, dan pohon proses menjadi satu insiden terpadu.
  - _Rationale EN_: Correct: Correlating weak signals across identity, network DNS, and endpoint telemetry overcomes single-sensor blind spots.
  - _Rationale ID_: Benar: Korelasi sinyal lemah lintas identitas, jaringan DNS, dan proses endpoint menutup titik buta sensor tunggal.
- [   ] `opt_2`: **EN:** It hashes all DNS TXT packets into local YARA signatures so the filesystem minifilter blocks future logins. | **ID:** Mengubah seluruh paket DNS TXT menjadi tanda tangan YARA lokal agar minifilter sistem berkas memblokir login berikutnya.
  - _Rationale EN_: Filesystem minifilters inspect disk/section I/O, not network DNS payloads or cloud identity sessions.
  - _Rationale ID_: Minifilter sistem berkas memeriksa I/O berkas lokal, bukan paket DNS jaringan atau sesi identitas cloud.
- [   ] `opt_3`: **EN:** It automatically deletes the finance user Active Directory account on the first TXT query without validation. | **ID:** Menghapus otomatis akun Active Directory pengguna keuangan pada kueri TXT pertama tanpa validasi.
  - _Rationale EN_: Destructive account deletion on a single DNS TXT event causes severe operational outage from routine software updates.
  - _Rationale ID_: Penghapusan akun otomatis pada satu kueri DNS TXT memicu gangguan operasional parah akibat lalu lintas normal.

- **Explanation (EN)**: Extended Detection and Response (XDR) fuses endpoint telemetry with identity provider (IdP) and DNS/network signals so subtle living-off-the-land chains form an actionable, high-confidence attack narrative.
- **Explanation (ID)**: XDR memadukan telemetri endpoint dengan sinyal penyedia identitas (IdP) serta jaringan/DNS sehingga rangkaian penyalahgunaan alat sah yang halus terhubung menjadi satu narasi serangan berkeyakinan tinggi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0014 — sandbox_analysis | L1 (Understand / conceptual)

- **EN Stem**: An attacker wraps a malicious PowerShell script in three layers of Base64 and XOR obfuscation inside a single-line command so disk-based file scanners see nothing recognizable. How does Windows Antimalware Scan Interface (AMSI) catch the underlying payload?
- **ID Stem**: Seorang penyerang membungkus skrip PowerShell berbahaya dalam tiga lapis obfuskasi Base64 dan XOR pada satu baris perintah sehingga pemindai berkas disk tidak menemukan pola dikenal. Bagaimana Antimalware Scan Interface (AMSI) Windows menangkap muatan aslinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: In-Memory & Script Interpreter Inspection Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** AMSI compiles PowerShell scripts into unsigned C++ machine code on disk. | **ID:** AMSI mengompilasi skrip PowerShell menjadi kode mesin C++ ke disk.
  - _Rationale EN_: AMSI inspects in-memory buffers synchronously without compiling PowerShell scripts to C++ executables on disk.
  - _Rationale ID_: AMSI memeriksa buffer memori secara sinkron tanpa mengompilasi skrip menjadi berkas C++ di disk.
- [   ] `opt_1`: **EN:** AMSI blocks all PowerShell execution globally whenever any Base64 character appears on the command line. | **ID:** AMSI memblokir seluruh eksekusi PowerShell secara global setiap kali karakter Base64 muncul di baris perintah.
  - _Rationale EN_: AMSI evaluates decoded buffer semantics via the AV engine rather than blindly blocking Base64 characters.
  - _Rationale ID_: AMSI menilai semantik buffer hasil dekode melalui mesin AV, bukan memblokir sembarang karakter Base64.
- [KEY] `opt_2`: **EN:** Script interpreters send decoded memory buffers to AV/EDR right before code execution. | **ID:** Interpreter skrip mengirim buffer terdekode di memori ke AV/EDR tepat sebelum eksekusi.
  - _Rationale EN_: Correct: Regardless of disk encoding, the interpreter must decode scripts into plain executable syntax in memory, where AMSI hooks inspect them.
  - _Rationale ID_: Benar: Apa pun lapisan sandinya di disk, interpreter harus mendekode skrip ke sintaks polos di memori, tempat AMSI memeriksanya.
- [   ] `opt_3`: **EN:** AMSI intercepts outbound HTTPS packets on port 443 and decrypts TLS payloads inside the NIC firmware. | **ID:** AMSI mencegat paket HTTPS keluar pada port 443 dan mendekripsi muatan TLS di dalam firmware NIC.
  - _Rationale EN_: AMSI is a host-level script/memory scanning API integrated into interpreters (PowerShell, WSH, VBA), not NIC TLS decryption.
  - _Rationale ID_: AMSI adalah API inspeksi memori interpreter pada host, bukan dekripsi lalu lintas TLS di firmware kartu jaringan.

- **Explanation (EN)**: Because interpreters must ultimately unpack obfuscated scripts into readable syntax to parse and run them, AMSI inserts an inspection checkpoint (`AmsiScanBuffer`) directly inside the runtime prior to execution.
- **Explanation (ID)**: Karena interpreter pada akhirnya wajib membuka obfuskasi skrip menjadi sintaks terbaca agar dapat dijalankan, AMSI menyisipkan titik pemeriksaan (`AmsiScanBuffer`) tepat di dalam runtime sebelum eksekusi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0015 — sandbox_analysis | L3 (Analyze / short_case)

- **EN Stem**: A suspicious PowerShell session alters memory page permissions inside `amsi.dll` within its own process to suppress subsequent AMSI scan verdicts before loading further modules. Which telemetry combination catches this tampering attempt reliably?
- **ID Stem**: Sebuah sesi PowerShell mencurigakan mengubah izin halaman memori pada `amsi.dll` di dalam prosesnya sendiri untuk menekan hasil pemindaian AMSI sebelum memuat modul lanjutan. Kombinasi telemetri mana yang menangkap upaya perusakan ini secara andal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Sensor Integrity — Detecting Script Engine & Memory Tampering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Relying solely on disk file-integrity hashing of `amsi.dll` in System32. | **ID:** Mengandalkan pemeriksaan hash integritas `amsi.dll` di dalam System32.
  - _Rationale EN_: In-memory patching alters the loaded DLL copy inside process RAM without touching the `amsi.dll` file on disk.
  - _Rationale ID_: Penambalan memori hanya mengubah salinan DLL di RAM proses tanpa menyentuh berkas `amsi.dll` pada disk.
- [   ] `opt_1`: **EN:** Disabling PowerShell Constrained Language Mode so AMSI skips scanning local administrative profiles. | **ID:** Menonaktifkan PowerShell Constrained Language Mode agar AMSI melewati pemindaian profil administratif lokal.
  - _Rationale EN_: Disabling Constrained Language Mode expands attacker scripting surface rather than detecting AMSI tampering.
  - _Rationale ID_: Menonaktifkan Constrained Language Mode justru memperluas permukaan serangan skrip alih-alih mendeteksi perusakan AMSI.
- [   ] `opt_2`: **EN:** Inspecting Windows Update installation logs to see whether `amsi.dll` was downgraded by a hotfix. | **ID:** Memeriksa log pemasangan Windows Update untuk melihat apakah `amsi.dll` diturunkan versinya oleh hotfix.
  - _Rationale EN_: Process-memory tampering leaves Windows Update component store versions completely untouched.
  - _Rationale ID_: Manipulasi memori proses tidak mengubah versi komponen di catatan Windows Update.
- [KEY] `opt_3`: **EN:** ETW-Ti `VirtualProtect` tampering alerts on `amsi.dll` plus Script Block Logging (4104). | **ID:** Peringatan ETW-Ti `VirtualProtect` pada `amsi.dll` disertai Script Block Logging (4104).
  - _Rationale EN_: Correct: Kernel-side memory-protection telemetry catches the `amsi.dll` permission change while Event 4104 logs the bootstrap code.
  - _Rationale ID_: Benar: Telemetri kernel ETW-Ti mencatat perubahan proteksi memori `amsi.dll`, sedangkan Event 4104 merekam blok skrip pemulainya.

- **Explanation (EN)**: Modifying `amsi.dll` memory requires changing page permissions from execute-read to writable inside the process—an action directly visible to kernel ETW-Ti memory events and initial PowerShell Script Block Logging (4104).
- **Explanation (ID)**: Mengubah memori `amsi.dll` memerlukan pengubahan izin halaman menjadi dapat ditulis—suatu operasi yang terekam langsung oleh telemetri kernel ETW-Ti serta PowerShell Script Block Logging (Event 4104).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0016 — sandbox_analysis | L3 (Analyze / analytical)

- **EN Stem**: An email gateway sandbox detonates a suspicious invoice executable for 180 seconds, observes zero network or file drops, and releases it—yet endpoints are encrypted 20 minutes later. Investigation shows the binary executed a loop checking `GetTickCount64()` until 15 minutes elapsed. How do hardened sandboxes defeat time-stalling evasion?
- **ID Stem**: Sebuah sandbox gerbang email meledakkan biner faktur mencurigakan selama 180 detik, tidak melihat aktivitas jaringan atau berkas, lalu meloloskannya—namun endpoint terenkripsi 20 menit kemudian. Investigasi menemukan biner mengecek `GetTickCount64()` hingga 15 menit berlalu. Bagaimana sandbox tangguh menggagalkan penghindaran tunda-waktu ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Dynamic Analysis — Sandbox Time-Evasion Countermeasures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Hook sleep timer APIs and accelerate virtual clocks coherently across kernel and user space. | **ID:** Kait API pewaktu tidur dan majukan jam virtual secara koheren di ruang kernel dan pengguna.
  - _Rationale EN_: Correct: Coherent time-acceleration advances `Sleep`, `GetTickCount64`, and kernel ticks together so consistency checks still pass while forcing payload execution.
  - _Rationale ID_: Benar: Percepatan waktu koheren memajukan `Sleep`, `GetTickCount64`, dan tick kernel serempak sehingga pemeriksaan konsistensi lolos dan muatan aktif.
- [   ] `opt_1`: **EN:** Extend every user email attachment sandbox hold to 24 real-time hours before delivery. | **ID:** Perpanjang penahanan tiap lampiran email di sandbox menjadi 24 jam waktu nyata sebelum dikirim.
  - _Rationale EN_: Delaying all corporate email attachments by 24 hours makes email unusable for normal business operations.
  - _Rationale ID_: Menahan seluruh lampiran email selama 24 jam melumpuhkan komunikasi bisnis sehari-hari.
- [   ] `opt_2`: **EN:** Kill any executable that calls `Sleep()` even once during the first 10 seconds of startup. | **ID:** Matikan sembarang berkas eksekusi yang memanggil `Sleep()` meski satu kali dalam 10 detik pertama startup.
  - _Rationale EN_: Nearly all benign installers and GUI applications call short sleeps for thread/UI synchronization.
  - _Rationale ID_: Hampir semua pemasang dan aplikasi GUI sah memanggil jeda singkat untuk sinkronisasi antarmuka.
- [   ] `opt_3`: **EN:** Strip the import for `kernel32.dll` completely from the PE header before launching inside the VM. | **ID:** Hapus impor `kernel32.dll` sepenuhnya dari header PE sebelum menjalankan berkas di dalam VM.
  - _Rationale EN_: Removing `kernel32.dll` breaks Windows binary loading immediately so the sample crashes without revealing any behavior.
  - _Rationale ID_: Menghapus `kernel32.dll` membuat biner gagal dimuat oleh Windows sehingga perilaku aslinya tidak pernah terlihat.

- **Explanation (EN)**: Malware checks elapsed time via `GetTickCount64` or `QueryPerformanceCounter` to detect naive `Sleep()` skipping. Modern sandboxes apply coherent clock acceleration across user and kernel time sources to trigger delayed payloads within seconds.
- **Explanation (ID)**: Malware membandingkan selisih waktu lewat `GetTickCount64` atau counter performa untuk mendeteksi pelompatan `Sleep()` sederhana. Sandbox modern mempercepat jam kernel dan pengguna secara selaras agar muatan tertunda langsung aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0017 — sandbox_analysis | L2 (Apply / analytical)

- **EN Stem**: A sandbox analyst notices several recent banking-trojan submissions exit cleanly with status 0 inside a 1-vCPU, 2 GB RAM sandbox VM that lacks mouse input or recent browser history. Which guest-image hardening change forces these environment-aware samples to detonate?
- **ID Stem**: Seorang analis sandbox melihat beberapa sampel trojan perbankan terbaru keluar bersih dengan status 0 di dalam VM sandbox 1-vCPU, 2 GB RAM tanpa gerak tetikus maupun riwayat peramban. Perubahan pengerasan citra tamu mana yang memaksa sampel peka-lingkungan ini meledak?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Dynamic Analysis — Defeating Environment-Aware Malware | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rename sandbox processes to `mimikatz.exe` so malware assumes a testbed. | **ID:** Ganti nama proses sandbox menjadi `mimikatz.exe` agar dikira lingkungan uji.
  - _Rationale EN_: Exposing security-tool process names causes malware to abort execution immediately.
  - _Rationale ID_: Menampilkan nama alat keamanan justru membuat malware langsung membatalkan eksekusi.
- [KEY] `opt_1`: **EN:** Assign >= 4 vCPU and 8 GB RAM, mask VM artifacts, and simulate user mouse/document activity. | **ID:** Beri >= 4 vCPU serta 8 GB RAM, samarkan artefak VM, dan simulasikan aktivitas tetikus/dokumen.
  - _Rationale EN_: Correct: Realistic hardware sizing, non-default MAC/BIOS strings, and human-like UI interaction satisfy sandbox evasion gates.
  - _Rationale ID_: Benar: Kapasitas perangkat keras wajar, penyamaran string hypervisor, serta simulasi gerak pengguna menembus pengecekan anti-sandbox.
- [   ] `opt_2`: **EN:** Connect the sandbox guest directly to the corporate Active Directory domain controller with live admin shares. | **ID:** Hubungkan tamu sandbox langsung ke pengendali domain Active Directory produksi beserta berbagi admin aktif.
  - _Rationale EN_: Connecting a detonation sandbox to production AD risks worm propagation and credential theft across the real enterprise.
  - _Rationale ID_: Menyambungkan sandbox detonasi ke AD produksi berisiko menyebarkan malware ke seluruh jaringan nyata.
- [   ] `opt_3`: **EN:** Shrink VM disk size to 10 GB and disable graphics adapters completely to speed snapshot rollbacks. | **ID:** Perkecil ukuran disk VM ke 10 GB dan matikan adaptor grafis sepenuhnya demi mempercepat pengembalian snapshot.
  - _Rationale EN_: Tiny disks and headless/missing display drivers are unmistakable sandbox fingerprints that trigger immediate sample exit.
  - _Rationale ID_: Disk sangat kecil dan ketiadaan adaptor grafis justru menjadi sidik jari sandbox yang memicu sampel berhenti.

- **Explanation (EN)**: Environment-aware payloads probe CPU/RAM counts, disk sizes, hypervisor vendor strings, recent user files, and cursor displacement. Realistic guest hardware specs and synthetic human interaction defeat these checks safely.
- **Explanation (ID)**: Muatan peka-lingkungan memeriksa jumlah CPU/RAM, ukuran disk, string vendor VM, berkas terbaru, dan gerak kursor. Spesifikasi tamu realistis dan simulasi interaksi manusia memicu eksekusi penuh secara aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0018 — sandbox_analysis | L2 (Apply / situational_judgment)

- **EN Stem**: An attacker avoids dropping custom downloaders and instead uses native signed `certutil.exe` with `-urlcache -split -f` to pull a second-stage payload from an external IP. Why do hash-based allowlists miss this activity, and what detection logic catches it?
- **ID Stem**: Seorang penyerang menghindari menjatuhkan pengunduh khusus dan memakai `certutil.exe` bawaan bertanda tangan dengan argumen `-urlcache -split -f` untuk mengambil muatan tahap kedua dari IP eksternal. Mengapa allowlist berbasis hash melewatkan aktivitas ini, dan logika deteksi apa yang menangkapnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Dual-Use Utility Monitoring & Command-Line Telemetry | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Flag `certutil.exe` with a static SHA-256 signature in the local antivirus engine. | **ID:** Tandai `certutil.exe` dengan tanda tangan SHA-256 statis di dalam mesin antivirus lokal.
  - _Rationale EN_: Quarantining the legitimate `certutil.exe` binary causes widespread administrative and TLS/PKI breakage.
  - _Rationale ID_: Mengarantina berkas `certutil.exe` asli menimbulkan gangguan luas pada fungsi manajemen sertifikat dan PKI.
- [   ] `opt_1`: **EN:** Block all outbound TCP port 443 traffic from every workstation process unconditionally. | **ID:** Blokir seluruh lalu lintas TCP port 443 keluar dari setiap proses stasiun kerja tanpa syarat.
  - _Rationale EN_: Unconditionally blocking port 443 cuts off web browsers, SaaS apps, and OS/EDR cloud telemetry.
  - _Rationale ID_: Pemblokiran total port 443 memutus peramban, aplikasi cloud bisnis, dan telemetri EDR.
- [KEY] `opt_2`: **EN:** Signed OS tools pass trust checks; inspect command-line arguments and egress network sockets. | **ID:** Alat OS bertanda tangan lolos cek; pantau argumen baris perintah dan soket jaringan keluar.
  - _Rationale EN_: Correct: LOLBins are legitimate Microsoft-signed executables, so command-line auditing and process-network correlation are essential.
  - _Rationale ID_: Benar: LOLBins adalah berkas sah bertanda tangan resmi sehingga audit baris perintah dan korelasi jaringan proses menjadi kunci.
- [   ] `opt_3`: **EN:** Delete `certutil.exe` and `mshta.exe` from all domain controllers and workstations using startup scripts. | **ID:** Hapus `certutil.exe` dan `mshta.exe` dari seluruh pengendali domain dan stasiun kerja lewat skrip startup.
  - _Rationale EN_: Deleting Windows System32 files breaks PKI certificate troubleshooting/OS updates and triggers Windows File Protection repair.
  - _Rationale ID_: Menghapus berkas System32 merusak utilitas PKI OS serta dipulihkan otomatis oleh proteksi berkas Windows.

- **Explanation (EN)**: Living-off-the-Land Binaries (`certutil`, `mshta`, `rundll32`, `bitsadmin`) are genuine signed OS executables, bypassing file reputation. Enabling full command-line process auditing (Event 4688 / Sysmon 1 / EDR) detects suspicious download/execution flags.
- **Explanation (ID)**: Living-off-the-Land Binaries adalah utilitas OS sah bertanda tangan resmi sehingga lolos dari reputasi biner. Audit argumen baris perintah lengkap dan telemetri jaringan proses menangkap flag penyalahgunaan tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0019 — sandbox_analysis | L1 (Understand / conceptual)

- **EN Stem**: Running `strings` on a suspect 90 KB dropper yields zero readable URLs or registry paths, yet detonating it in an isolated sandbox immediately logs DNS lookups and `WinHttpSendRequest` calls. Why did dynamic analysis reveal indicators invisible to static string extraction?
- **ID Stem**: Menjalankan `strings` pada dropper mencurigakan 90 KB tidak menampilkan satu pun URL atau jalur registri terbaca, tetapi meledakkannya di sandbox terisolasi langsung mencatat kueri DNS dan panggilan `WinHttpSendRequest`. Mengapa analisis dinamis mengungkap indikator yang tak terlihat pada ekstraksi string statis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Static vs Dynamic Malware Analysis Capabilities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Static `strings` tools skip Unicode characters unless the binary carries an active Authenticode timestamp. | **ID:** Alat `strings` statis melewatkan karakter Unicode kecuali biner memiliki cap waktu Authenticode aktif.
  - _Rationale EN_: `strings -el` extracts UTF-16LE Unicode trivially without any relation to Authenticode timestamps.
  - _Rationale ID_: Alat `strings` mendukung ekstraksi UTF-16LE secara langsung tanpa bergantung pada cap waktu Authenticode.
- [   ] `opt_1`: **EN:** The sandbox guest OS automatically translates IPv4 hex integers into readable domain names before running the file. | **ID:** OS tamu sandbox otomatis menerjemahkan bilangan bulat heksadesimal IPv4 menjadi nama domain sebelum menjalankan berkas.
  - _Rationale EN_: Sandbox monitors capture actual DNS/HTTP calls invoked by the malware at runtime rather than pre-translating integers.
  - _Rationale ID_: Pemantau sandbox merekam panggilan DNS/HTTP nyata yang dijalankan malware saat aktif.
- [   ] `opt_2`: **EN:** PE `.rdata` sections compress themselves with NTFS LZNT1 whenever copied onto an analyst workstation. | **ID:** Seksi `.rdata` PE memampatkan dirinya dengan NTFS LZNT1 setiap kali disalin ke stasiun kerja analis.
  - _Rationale EN_: NTFS compression is transparent to user-mode tools like `strings` and does not obscure plaintext binary contents.
  - _Rationale ID_: Kompresi NTFS bersifat transparan bagi alat pembaca berkas dan tidak menyembunyikan string dari `strings`.
- [KEY] `opt_3`: **EN:** Obfuscated or stack-constructed strings are decrypted at runtime right before being passed into OS APIs. | **ID:** String yang disamarkan atau dirakit di stack baru didekripsi saat runtime sesaat sebelum dikirim ke API OS.
  - _Rationale EN_: Correct: Malware routinely stores encrypted/stack-assembled C2 strings that only materialize in memory during execution.
  - _Rationale ID_: Benar: Malware kerap menyimpan string C2 terenkripsi yang hanya terbentuk utuh di memori saat dieksekusi.

- **Explanation (EN)**: Malware authors hide C2 domains using XOR decryption, AES config blobs, or character-by-character stack construction. Detonation forces the sample to decode those strings before passing them to DNS or HTTP APIs.
- **Explanation (ID)**: Pembuat malware menyembunyikan domain C2 lewat dekripsi XOR/AES atau perakitan karakter di stack. Detonasi dinamis memaksa sampel mendekode string tersebut sebelum memanggil API jaringan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0020 — sandbox_analysis | L2 (Apply / situational_judgment)

- **EN Stem**: An analyst sets up an internal malware detonation VM to inspect an unverified trojan sample tied to a targeted intrusion. Which network configuration safely captures C2 protocol behavior without alerting the adversary or risking lateral propagation?
- **ID Stem**: Seorang analis menyiapkan VM detonasi malware internal untuk memeriksa sampel trojan tak terverifikasi terkait intrusi tertarget. Konfigurasi jaringan mana yang aman menangkap perilaku protokol C2 tanpa memberi tahu penyerang atau berisiko menyebar secara lateral?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Safe Malware Detonation & Lab Network Isolation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Place sandbox guests on an isolated host-only VLAN with simulated `INetSim` network services. | **ID:** Taruh tamu sandbox di VLAN host-only terisolasi dengan layanan jaringan simulasi `INetSim`.
  - _Rationale EN_: Correct: Simulated local services answer DNS/HTTP probes so malware reveals request formats without touching real C2 or LAN hosts.
  - _Rationale ID_: Benar: Layanan simulasi lokal menjawab permintaan DNS/HTTP agar malware menampakkan format pesannya tanpa menghubungi C2 asli atau LAN.
- [   ] `opt_1`: **EN:** Bridge the detonation VM onto office Wi-Fi behind the main NAT firewall. | **ID:** Jembatani VM detonasi ke Wi-Fi kantor di belakang firewall NAT utama.
  - _Rationale EN_: Bridging onto corporate Wi-Fi allows worms to scan internal workstations and leaks the organization’s public NAT IP to attackers.
  - _Rationale ID_: Menjembatani ke Wi-Fi kantor memungkinkan cacing memindai stasiun kerja dan membocorkan IP publik organisasi ke penyerang.
- [   ] `opt_2`: **EN:** Remove all virtual network adapters completely so the sample crashes before initializing Winsock. | **ID:** Lepas semua adaptor jaringan virtual sepenuhnya agar sampel gagal sebelum menginisialisasi Winsock.
  - _Rationale EN_: Many samples check `InternetGetConnectedState` or adapter presence and terminate immediately with no behavioral telemetry.
  - _Rationale ID_: Banyak sampel memeriksa status adaptor jaringan dan langsung keluar tanpa menampilkan jejak perilaku C2.
- [   ] `opt_3`: **EN:** Route sandbox egress through the CISO’s personal corporate VPN profile for realistic geolocation. | **ID:** Arahkan keluaran sandbox melalui profil VPN pribadi CISO demi geolokasi yang realistis.
  - _Rationale EN_: Routing malware detonation through corporate VPN tunnels exposes internal resources and attributes traffic to executive credentials.
  - _Rationale ID_: Menyalurkan detonasi malware lewat VPN perusahaan membahayakan sumber daya internal dan mengaitkannya ke kredensial eksekutif.

- **Explanation (EN)**: Targeted samples must never reach live corporate networks or real attacker infrastructure prematurely. Host-only isolation paired with `INetSim` or `FakeNet-NG` elicits network indicators safely.
- **Explanation (ID)**: Sampel insiden tertarget tidak boleh terhubung ke jaringan produksi atau server penyerang asli secara sembrono. Isolasi host-only dengan `INetSim` atau `FakeNet-NG` memancing indikator jaringan dengan aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0021 — sandbox_analysis | L2 (Apply / quantitative)

- **EN Stem**: An enterprise mail gateway forwards 360 suspicious executable/macro attachments per hour during peak morning traffic to an on-prem sandbox cluster. Each detonation run plus VM snapshot revert takes 150 seconds (2.5 minutes) on average. What minimum number of concurrent sandbox VM workers is needed just to match peak arrival throughput without growing a backlog?
- **ID Stem**: Sebuah gerbang email perusahaan meneruskan 360 lampiran eksekusi/makro mencurigakan per jam pada jam sibuk pagi ke kluster sandbox on-prem. Tiap proses detonasi plus pemulihan snapshot VM memakan rata-rata 150 detik (2,5 menit). Berapa jumlah minimum pekerja VM sandbox paralel yang dibutuhkan sekadar untuk mengimbangi laju kedatangan puncak tanpa menumpuk antrean?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: DE.CM — Detonation Pipeline Capacity & SLA Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 90 concurrent VM workers | **ID:** 90 pekerja VM paralel
  - _Rationale EN_: 90 multiplies 360 * 0.25 hours instead of converting 150 seconds into hours (150 / 3,600 = 1/24 hour).
  - _Rationale ID_: 90 mengalikan 360 * 0,25 jam alih-alih mengonversi 150 detik menjadi 1/24 jam.
- [KEY] `opt_1`: **EN:** 15 concurrent VM workers | **ID:** 15 pekerja VM paralel
  - _Rationale EN_: Correct: Arrival rate = 360 / 60 = 6 samples/min; per Little’s Law, L = 6 * 2.5 min = 15 concurrent workers.
  - _Rationale ID_: Benar: Laju kedatangan = 360 / 60 = 6 sampel/menit; menurut Hukum Little, L = 6 * 2,5 menit = 15 pekerja paralel.
- [   ] `opt_2`: **EN:** 6 concurrent VM workers | **ID:** 6 pekerja VM paralel
  - _Rationale EN_: 6 workers matches 1 sample per minute only if each detonation took 60 seconds instead of 150 seconds.
  - _Rationale ID_: 6 pekerja hanya cukup jika tiap detonasi selesai dalam 60 detik, bukan 150 detik.
- [   ] `opt_3`: **EN:** 24 concurrent VM workers | **ID:** 24 pekerja VM paralel
  - _Rationale EN_: 24 workers corresponds to dividing 360 by 15 or assuming a 4-minute cycle time.
  - _Rationale ID_: 24 pekerja sesuai dengan siklus waktu 4 menit, bukan 2,5 menit.

- **Explanation (EN)**: By Little’s Law (L = lambda * W), 360 attachments/hour = 6 per minute (or 0.1 per second). Multiplying by 2.5 minutes (150 seconds) yields 6 * 2.5 = 15 concurrent VM workers to sustain parity.
- **Explanation (ID)**: Berdasarkan Hukum Little (L = lambda * W), 360 lampiran/jam = 6 sampel/menit. Dikali waktu proses 2,5 menit menghasilkan 6 * 2,5 = 15 pekerja VM paralel sebagai kapasitas minimum imbang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0022 — sandbox_analysis | L3 (Analyze / short_case)

- **EN Stem**: After deleting a malicious scheduled task and cleaning Registry Run keys, responders find the payload still respawns silently 5 minutes after every reboot with no binary in Startup folders. Sysmon Event IDs 19–21 fire right after startup. What persistence mechanism is active?
- **ID Stem**: Setelah menghapus tugas terjadwal berbahaya dan membersihkan kunci Run Registri, tim respons mendapati muatan tetap hidup kembali 5 menit usai tiap reboot tanpa berkas di folder Startup. Sysmon Event ID 19–21 terpicu tepat setelah startup. Mekanisme persistensi apa yang aktif?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Fileless Persistence Hunting — WMI Subscriptions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A browser service worker executing JavaScript inside Edge when closed. | **ID:** Service worker peramban menjalankan JavaScript di Edge saat tertutup.
  - _Rationale EN_: Browser service workers execute in sandboxed JS contexts and cannot trigger WMI consumer Sysmon events or spawn OS shells.
  - _Rationale ID_: Service worker peramban terkungkung dalam sandbox JS dan tidak memicu event WMI Sysmon maupun shell OS.
- [   ] `opt_1`: **EN:** An unpatched SMBv1 network share remapping `C:\Windows\Temp` over a remote domain controller. | **ID:** Berbagi jaringan SMBv1 tak tertambal yang memetakan ulang `C:\Windows\Temp` melalui pengendali domain jarak jauh.
  - _Rationale EN_: SMBv1 shares relate to lateral movement rather than local WMI CIM database persistence events.
  - _Rationale ID_: Berbagi SMBv1 terkait pergerakan lateral, bukan peristiwa persistensi basis data WMI CIM lokal.
- [KEY] `opt_2`: **EN:** A persistent WMI Event Subscription stored inside the CIM repository (`OBJECTS.DATA`). | **ID:** Langganan Peristiwa WMI persisten yang tersimpan di dalam repositori CIM (`OBJECTS.DATA`).
  - _Rationale EN_: Correct: WMI event consumers execute commands or scripts natively via `scrcons.exe`/`wmiprvse.exe` stored inside `OBJECTS.DATA`.
  - _Rationale ID_: Benar: Konsumer peristiwa WMI mengeksekusi perintah atau skrip dari basis data CIM (`OBJECTS.DATA`) tanpa entri Run Registri.
- [   ] `opt_3`: **EN:** A BIOS MBR bootkit overwriting the UEFI firmware NVRAM boot variable order before Windows loads. | **ID:** Bootkit MBR BIOS yang menimpa urutan variabel boot NVRAM firmware UEFI sebelum Windows dimuat.
  - _Rationale EN_: Bootkits execute pre-OS rather than firing Windows user-space WMI EventConsumer logs (Sysmon 19–21) 5 minutes post-boot.
  - _Rationale ID_: Bootkit berjalan sebelum OS aktif, bukan memicu event WMI Sysmon 19–21 beberapa menit sesudah startup Windows.

- **Explanation (EN)**: Fileless WMI persistence stores three linked CIM objects (`__EventFilter`, `__EventConsumer`, `__FilterToConsumerBinding`) in the WMI repository. Removing the threat requires purging those WMI objects directly, logged via Sysmon 19/20/21.
- **Explanation (ID)**: Persistensi WMI tanpa berkas menyimpan tiga objek CIM tertaut di repositori WMI (`OBJECTS.DATA`). Pemberantasan menuntut penghapusan objek WMI tersebut yang tercatat melalui Sysmon 19/20/21.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0023 — sandbox_analysis | L2 (Apply / conceptual)

- **EN Stem**: An incoming `.xlsm` purchase order fails static VBA string extraction because its macro project uses unreadable p-code stomping. What behavioral indicator inside an instrumented Office sandbox confirms malicious intent during detonation?
- **ID Stem**: Sebuah lampiran pesanan `.xlsm` gagal diekstrak string VBA statisnya karena proyek makronya memakai p-code stomping yang tak terbaca. Indikator perilaku mana di dalam sandbox Office terinstrumentasi yang mengonfirmasi niat berbahaya saat detonasi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Document-Borne Malware & Dynamic Macro Inspection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The `.xlsm` archive containing standard `xl/workbook.xml` XML entries. | **ID:** Arsip `.xlsm` memuat entri skema XML standar `xl/workbook.xml`.
  - _Rationale EN_: Those XML files belong to every valid OOXML Excel workbook, benign or malicious.
  - _Rationale ID_: Berkas XML tersebut merupakan struktur wajib standar setiap dokumen Excel OOXML yang sah maupun berbahaya.
- [   ] `opt_1`: **EN:** Excel rendering more than 500 financial rows inside Sheet1 using built-in `SUMIF` formulas. | **ID:** Excel merender lebih dari 500 baris data keuangan di Sheet1 memakai rumus bawaan `SUMIF`.
  - _Rationale EN_: Normal spreadsheet formulas like `SUMIF` reflect routine accounting data without external execution.
  - _Rationale ID_: Rumus lembar kerja biasa seperti `SUMIF` merupakan penggunaan akuntansi rutin tanpa eksekusi eksternal.
- [   ] `opt_2`: **EN:** The workbook opening in Protected View with macros disabled by default Trust Center settings. | **ID:** Buku kerja terbuka dalam Protected View dengan makro dinonaktifkan oleh pengaturan standar Trust Center.
  - _Rationale EN_: Protected View is a host defense feature; inside a detonation sandbox, macros are enabled intentionally to observe payload behavior.
  - _Rationale ID_: Protected View adalah fitur pengaman host; di sandbox detonasi makro sengaja diuji untuk mengamati efeknya.
- [KEY] `opt_3`: **EN:** Excel invoking `WScript.Shell` COM, dropping payloads in `%TEMP%`, and launching `curl`. | **ID:** Excel memanggil COM `WScript.Shell`, menulis muatan ke `%TEMP%`, dan memicu `curl`.
  - _Rationale EN_: Correct: Regardless of VBA source obfuscation, runtime Office instrumentation logs COM execution, file writes, and anomalous child processes.
  - _Rationale ID_: Benar: Terlepas dari obfuskasi kode VBA, instrumentasi runtime mencatat pemanggilan COM, penulisan berkas, dan proses anak janggal.

- **Explanation (EN)**: Techniques like VBA p-code stomping defeat naive static source inspection, but behavioral detonation inside an Office-instrumented sandbox exposes COM object calls, `%TEMP%` drops, and child shells.
- **Explanation (ID)**: Teknik seperti VBA p-code stomping mengelabui pembacaan kode sumber statis, namun detonasi perilaku di sandbox tetap menangkap panggilan objek COM, penulisan ke `%TEMP%`, dan peluncuran proses anak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0024 — sandbox_analysis | L4 (Evaluate / situational_judgment)

- **EN Stem**: Phishing emails arrive carrying AES-encrypted `.zip` archives with the extraction password printed inside the HTML email body, allowing the archive to bypass the perimeter mail-gateway sandbox unscanned. Which layered defense strategy closes this blind spot without breaking legitimate partner exchanges?
- **ID Stem**: Email phishing datang membawa arsip `.zip` terenkripsi AES dengan kata sandi tertera di badan HTML email sehingga arsip lolos dari pemindaian sandbox gerbang email. Strategi pertahanan berlapis mana yang menutup titik buta ini tanpa memutus pertukaran mitra sah?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Perimeter-to-Endpoint Defense-in-Depth Against Obfuscated Delivery | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Hold encrypted archives at the gateway, enforce ASR/WDAC, and scan unpacked drops on endpoint. | **ID:** Tahan arsip terenkripsi di gerbang, tegakkan ASR/WDAC, dan pindai hasil ekstrak di endpoint.
  - _Rationale EN_: Correct: Quarantining unexpected encrypted archives at mail perimeter while backing up endpoints with on-access AV, ASR, and EDR blocks extracted payloads.
  - _Rationale ID_: Benar: Menahan arsip terenkripsi mencurigakan di gerbang serta melapisinya dengan AV on-access, ASR, dan EDR saat ekstraksi menutup celah.
- [   ] `opt_1`: **EN:** Forward encrypted archives at the gateway and turn off AV to save CPU. | **ID:** Teruskan arsip terenkripsi di gerbang dan matikan AV demi hemat CPU.
  - _Rationale EN_: Removing endpoint protection ensures that whatever extracts from the archive runs completely unhindered.
  - _Rationale ID_: Mematikan proteksi endpoint memastikan berkas berbahaya hasil ekstraksi berjalan tanpa hambatan sama sekali.
- [   ] `opt_2`: **EN:** Attempt brute-force cracking of every incoming AES-256 ZIP file at the mail gateway using GPU clusters. | **ID:** Coba pecahkan paksa setiap berkas ZIP AES-256 masuk di gerbang email memakai kluster GPU.
  - _Rationale EN_: Brute-forcing strong AES-256 archives is computationally infeasible and violates mail latency SLAs.
  - _Rationale ID_: Pemecahan paksa AES-256 tidak layak secara komputasi dan melumpuhkan antrean pengiriman email.
- [   ] `opt_3`: **EN:** Strip all ZIP headers so endpoints receive raw encrypted ciphertext renamed as `.docx` attachments. | **ID:** Hapus seluruh header ZIP agar endpoint menerima teks sandi mentah yang diganti ekstensinya menjadi `.docx`.
  - _Rationale EN_: Corrupting legitimate partner ZIP attachments renders valid business files unusable without stopping social engineering.
  - _Rationale ID_: Merusak header ZIP mitra membuat dokumen bisnis sah tidak terbaca tanpa menyelesaikan ancaman rekayasa sosial.

- **Explanation (EN)**: Adversaries encrypt attachments specifically to blind perimeter scanners. Blocking or quarantining unsolicited password-protected archives at the mail gateway—combined with endpoint on-access minifilters, ASR, and EDR—ensures payloads are inspected as soon as decrypted to disk.
- **Explanation (ID)**: Penyerang mengenkripsi lampiran untuk membutakan pemindai perimeter. Menahan arsip terenkripsi tak diminta di gerbang email serta mengandalkan minifilter on-access, ASR, dan EDR saat dekripsi ke disk menutup celah tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0025 — sandbox_analysis | L4 (Evaluate / short_case)

- **EN Stem**: Before deploying ransomware, an intrusion operator loads a legitimate 2016 signed hardware-monitoring `.sys` driver containing a kernel arbitrary-write flaw (BYOVD) to zero out EDR kernel notification callbacks. Which control prevents signed vulnerable drivers from loading into Ring 0?
- **ID Stem**: Sebelum menyebarkan ransomware, operator intrusi memuat driver `.sys` pemantau perangkat keras bertanda tangan tahun 2016 yang memiliki celah tulis-bebas kernel (BYOVD) untuk menghapus callback notifikasi kernel EDR. Kendali mana yang mencegah driver rentan bertanda tangan ini dimuat ke Ring 0?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Kernel Integrity — Protecting EDR Sensors Against Driver Abuse | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move EDR kernel callbacks into a user-mode `.bat` script every 5 minutes. | **ID:** Pindahkan callback kernel EDR ke skrip `.bat` mode pengguna tiap 5 menit.
  - _Rationale EN_: User-mode batch scripts cannot monitor Ring-0 driver loads or kernel memory structures.
  - _Rationale ID_: Skrip batch mode pengguna tidak dapat memantau pemuatan driver Ring-0 ataupun struktur memori kernel.
- [KEY] `opt_1`: **EN:** Enforce the Microsoft Vulnerable Driver Blocklist alongside HVCI Memory Integrity checks. | **ID:** Tegakkan Daftar Blokir Driver Rentan Microsoft bersama pemeriksaan HVCI Memory Integrity.
  - _Rationale EN_: Correct: Driver blocklists ban known vulnerable signed `.sys` hashes, and HVCI enforces kernel code integrity from VTL1 hypervisor.
  - _Rationale ID_: Benar: Daftar blokir menolak hash driver rentan yang sudah diketahui, dan HVCI menegakkan integritas kode kernel dari hypervisor VTL1.
- [   ] `opt_2`: **EN:** Enable user-mode SmartScreen warnings inside Microsoft Edge solely for `.exe` browser downloads. | **ID:** Aktifkan peringatan SmartScreen mode pengguna di Microsoft Edge hanya untuk unduhan peramban `.exe`.
  - _Rationale EN_: Browser `.exe` SmartScreen checks do not govern Ring-0 `NtLoadDriver` calls from already-elevated processes.
  - _Rationale ID_: Peringatan peramban untuk `.exe` tidak mengatur pemuatan driver kernel `.sys` oleh proses berhak akses tinggi.
- [   ] `opt_3`: **EN:** Require Authenticode code signing without any revocation or vulnerable-driver hash blocklist. | **ID:** Wajibkan tanda tangan kode Authenticode tanpa daftar pencabutan atau pemblokiran hash driver rentan.
  - _Rationale EN_: The core BYOVD trick is precisely that the vulnerable 2016 driver still carries a valid legacy Authenticode signature.
  - _Rationale ID_: Trik inti BYOVD justru memanfaatkan fakta bahwa driver rentan lama masih memiliki tanda tangan Authenticode yang sah.

- **Explanation (EN)**: BYOVD attacks exploit validly signed yet buggy third-party drivers to tamper with kernel structures and blind EDR sensors. Enabling the Microsoft Vulnerable Driver Blocklist and VBS/HVCI blocks known-bad drivers and locks kernel memory.
- **Explanation (ID)**: Serangan BYOVD menyalahgunakan driver pihak ketiga bertanda tangan sah namun bercacat untuk membutakan sensor EDR di kernel. Mengaktifkan Vulnerable Driver Blocklist dan VBS/HVCI memblokir driver rentan sebelum dimuat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0026 — sandbox_analysis | L5 (Synthesize / analytical)

- **EN Stem**: After detonating a new stealer variant in a sandbox, an analyst extracts: (1) one disposable VPS IP address, (2) the sample’s SHA-256 hash, (3) a hardcoded mutex + unique named-pipe format, and (4) an unusual `reg.exe` + `esentutl` credential staging chain. Which artifacts yield the most durable enterprise detections?
- **ID Stem**: Usai meledakkan varian pencuri kredensial baru di sandbox, analis mengekstrak: (1) satu IP VPS sekali pakai, (2) hash SHA-256 sampel, (3) format mutex dan named-pipe tertanam, serta (4) rantai penyiapan kredensial `reg.exe` + `esentutl` yang janggal. Artefak mana yang menghasilkan deteksi perusahaan paling tahan lama?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Operationalizing Sandbox Artifacts into Durable Detections | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Only the single SHA-256 hash distributed as an urgent IOC without inspecting execution mechanics. | **ID:** Hanya hash SHA-256 tunggal yang disebarkan sebagai IOC darurat tanpa meneliti mekanisme eksekusi.
  - _Rationale EN_: Single file hashes fail immediately on the next victim build with a different timestamp or packer.
  - _Rationale ID_: Satu hash berkas langsung gugur pada kompilasi korban berikutnya yang memiliki cap waktu berbeda.
- [   ] `opt_1`: **EN:** The sandbox VM MAC address and guest hostname logged inside the local Windows Event Viewer. | **ID:** Alamat MAC VM sandbox dan nama host tamu yang tercatat di Windows Event Viewer lokal.
  - _Rationale EN_: Sandbox VM MACs and hostnames are lab infrastructure identifiers absent on real employee endpoints.
  - _Rationale ID_: Alamat MAC dan nama host VM sandbox hanya milik lingkungan lab dan tidak muncul di endpoint karyawan.
- [KEY] `opt_2`: **EN:** Behavioral command chains and invariant mutex/named-pipe patterns translated into Sigma and EDR rules. | **ID:** Rantai perintah perilaku serta pola mutex/named-pipe invarian yang diterjemahkan menjadi aturan Sigma dan EDR.
  - _Rationale EN_: Correct: High-pyramid behavioral TTPs and invariant IPC artifacts survive attacker recompilation and VPS rotation.
  - _Rationale ID_: Benar: Perilaku TTP dan artefak IPC yang konsisten tetap bertahan meski penyerang mengompilasi ulang biner atau mengganti IP.
- [   ] `opt_3`: **EN:** The single disposable VPS IP address blocked indefinitely at the perimeter firewall without behavioral rules. | **ID:** Alamat IP VPS sekali pakai tunggal yang diblokir selamanya di firewall perimeter tanpa aturan perilaku.
  - _Rationale EN_: Cloud VPS IPs rotate every campaign or hour, making IP-only blocks short-lived and prone to collateral SaaS overlap.
  - _Rationale ID_: IP VPS mudah diganti tiap jam atau kampanye sehingga pemblokiran IP semata cepat kedaluwarsa.

- **Explanation (EN)**: Per threat-informed detection principles, IP addresses and exact file hashes are cheap for adversaries to rotate, while behavioral TTP chains and structural IPC/mutex conventions force costly tooling rewrites.
- **Explanation (ID)**: Berdasarkan ketahanan indikator ancaman, IP dan hash tunggal sangat murah diganti penyerang, sedangkan aturan perilaku TTP serta pola IPC/mutex memaksa penyerang merombak ulang perkakasnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0027 — prevention_hardening | L2 (Evaluate / conceptual)

- **EN Stem**: A core banking settlement server runs a fixed set of 14 signed middleware packages that change only during scheduled monthly maintenance. Why does application allowlisting outperform traditional blocklisting on this tier?
- **ID Stem**: Sebuah server penyelesaian perbankan inti menjalankan himpunan tetap 14 paket middleware bertanda tangan yang hanya berubah saat pemeliharaan bulanan terjadwal. Mengapa allowlisting aplikasi lebih unggul dibanding blocklisting tradisional pada lapisan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.PS & PR.AA — Platform Security & Execution Allowlisting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Allowlisting replaces TLS encryption across database connections so firewall ports can stay open. | **ID:** Allowlisting menggantikan enkripsi TLS pada koneksi basis data agar port firewall dapat dibiarkan terbuka.
  - _Rationale EN_: Allowlisting governs local code execution, not network transport encryption or firewall segmentation.
  - _Rationale ID_: Allowlisting mengatur eksekusi kode lokal pada host, bukan enkripsi transpor jaringan maupun segmentasi firewall.
- [   ] `opt_1`: **EN:** Blocklisting guarantees zero false negatives because threat intelligence feeds know every future binary beforehand. | **ID:** Blocklisting menjamin nol negatif palsu karena umpan intelijen ancaman sudah mengetahui setiap biner masa depan.
  - _Rationale EN_: Blocklisting can only block previously observed indicators or known heuristics; unseen binaries pass by default.
  - _Rationale ID_: Blocklisting hanya memblokir indikator yang sudah dikenal; biner baru yang belum terlihat lolos secara bawaan.
- [   ] `opt_2`: **EN:** Allowlisting eliminates the need for OS security patching because patched vulnerabilities become unreachable. | **ID:** Allowlisting menghapus kebutuhan penambalan keamanan OS karena seluruh kerentanan otomatis tidak terjangkau.
  - _Rationale EN_: Vulnerabilities inside approved services (e.g., network parsers) still require timely patching.
  - _Rationale ID_: Kerentanan di dalam layanan yang justru diizinkan tetap membutuhkan pembaruan tambalan keamanan rutin.
- [KEY] `opt_3`: **EN:** Application allowlisting defaults to deny for unsigned or unapproved binaries, stopping zero-days. | **ID:** Allowlisting aplikasi menolak baku biner tak bertanda tangan sehingga menahan serangan zero-day.
  - _Rationale EN_: Correct: Default-deny execution stops unknown binaries, custom packers, and unauthorized scripts before any signature exists.
  - _Rationale ID_: Benar: Eksekusi tolak-baku mencegah biner tak dikenal dan skrip liar berjalan bahkan sebelum tanda tangan ancaman tersedia.

- **Explanation (EN)**: On predictable server workloads, zero-trust application allowlisting shifts from "allow everything unless known bad" (blocklist) to "deny everything unless verified good" (allowlist), neutralizing unseen executables.
- **Explanation (ID)**: Pada beban kerja server yang stabil, allowlisting berprinsip tolak-baku (default-deny) membalik model tradisional dari "izinkan semua kecuali yang buruk" menjadi "tolak semua kecuali yang terverifikasi sah".

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0028 — prevention_hardening | L3 (Analyze / analytical)

- **EN Stem**: An infrastructure hardening team compares Windows Defender Application Control (WDAC) against legacy AppLocker on developer workstations where users hold limited local administrative privileges for driver testing. Why does signed WDAC provide stronger tamper resistance than AppLocker?
- **ID Stem**: Tim pengerasan infrastruktur membandingkan Windows Defender Application Control (WDAC) dengan AppLocker lama pada stasiun kerja pengembang yang penggunanya memegang hak admin lokal terbatas untuk uji driver. Mengapa WDAC bertanda tangan memberi ketahanan anti-rusak lebih kuat dibanding AppLocker?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.PS — Kernel Code Integrity & Application Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Signed WDAC enforces kernel-level Code Integrity locked via UEFI against local administrators. | **ID:** WDAC bertanda tangan menegakkan integritas kode tingkat kernel terkunci UEFI dari admin lokal.
  - _Rationale EN_: Correct: WDAC covers kernel drivers, DLLs, and scripts at `ci.dll`/HVCI level and resists admin registry edits when signed.
  - _Rationale ID_: Benar: WDAC mengawasi driver kernel, DLL, serta skrip pada tingkat `ci.dll` dan kebal terhadap suntingan registri admin saat ditandatangani.
- [   ] `opt_1`: **EN:** AppLocker encrypts files with BitLocker whereas WDAC disables NTFS writes. | **ID:** AppLocker mengenkripsi berkas BitLocker sedangkan WDAC mematikan tulis NTFS.
  - _Rationale EN_: Neither AppLocker nor WDAC encrypts files via BitLocker or removes NTFS write permissions globally.
  - _Rationale ID_: Baik AppLocker maupun WDAC tidak mengenkripsi berkas dengan BitLocker ataupun mencabut izin tulis NTFS.
- [   ] `opt_2`: **EN:** WDAC skips checking DLLs and kernel drivers so developer toolchains load without policy evaluation. | **ID:** WDAC melewati pemeriksaan DLL dan driver kernel agar rantai alat pengembang dimuat tanpa evaluasi kebijakan.
  - _Rationale EN_: Unlike user-mode AppLocker (which often skips DLL checks for performance), WDAC enforces both UMCI and KMCI.
  - _Rationale ID_: Berbeda dari AppLocker yang kerap melewatkan DLL demi kinerja, WDAC menegakkan integritas mode pengguna dan mode kernel.
- [   ] `opt_3`: **EN:** AppLocker relies on TPM 2.0 PCR measurements whereas WDAC stores rules inside plain browser cookies. | **ID:** AppLocker bergantung pada pengukuran PCR TPM 2.0 sedangkan WDAC menyimpan aturan di dalam cookie peramban.
  - _Rationale EN_: Signed WDAC policies integrate with Secure Boot/UEFI variables, whereas AppLocker policies live in mutable local Group Policy stores.
  - _Rationale ID_: Kebijakan WDAC bertanda tangan terikat pada Secure Boot/UEFI, sedangkan AppLocker berada pada penyimpanan GPO lokal.

- **Explanation (EN)**: AppLocker relies primarily on the user-mode Application Identity (`AppIDSvc`) service that local administrators can stop or bypass. Signed WDAC executes inside kernel Code Integrity (`ci.dll`) and cannot be disabled without a properly signed policy update.
- **Explanation (ID)**: AppLocker bertumpu pada layanan mode pengguna yang dapat dihentikan oleh administrator lokal. WDAC bertanda tangan berjalan di dalam Code Integrity kernel (`ci.dll`) dan terlindung dari pengubahan tanpa tanda tangan sah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0029 — prevention_hardening | L2 (Apply / situational_judgment)

- **EN Stem**: A mid-sized hospital needs immediate protection against malicious email attachments spawning child processes, credential dumping from `lsass.exe`, and untrusted executables running directly from USB flash drives before a multi-month WDAC rollout completes. Which endpoint control targets these behaviors directly?
- **ID Stem**: Sebuah rumah sakit menengah membutuhkan proteksi segera terhadap lampiran email berbahaya yang melahirkan proses anak, pencurian kredensial dari `lsass.exe`, serta eksekusi biner tak tepercaya dari flashdisk USB sebelum penerapan WDAC selesai. Kendali endpoint mana yang menyasar perilaku ini langsung?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Host Hardening — Behavioral Attack Surface Reduction | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable Windows Event Forwarding and rely strictly on monthly full-disk offline virus scans. | **ID:** Nonaktifkan Windows Event Forwarding dan andalkan semata-mata pemindaian virus luring penuh sebulan sekali.
  - _Rationale EN_: Monthly offline scans leave a 30-day window for credential theft and ransomware deployment.
  - _Rationale ID_: Pemindaian bulanan menyisakan celah 30 hari penuh bagi pencurian kredensial dan penyebaran ransomware.
- [KEY] `opt_1`: **EN:** Enable ASR rules targeting Office child processes, LSASS memory dumps, and untrusted USB binaries. | **ID:** Aktifkan aturan ASR bagi proses anak Office, dump memori LSASS, dan biner USB tak tepercaya.
  - _Rationale EN_: Correct: ASR rules enforce behavioral prevention immediately across known abuse vectors without requiring full app inventory.
  - _Rationale ID_: Benar: Aturan ASR menegakkan pencegahan perilaku segera pada vektor penyalahgunaan utama tanpa menunggu inventarisasi penuh.
- [   ] `opt_2`: **EN:** Lower firewall logging verbosity to Errors Only so SOC analysts receive fewer network alerts. | **ID:** Turunkan detail pencatatan firewall ke Errors Only agar analis SOC menerima lebih sedikit peringatan jaringan.
  - _Rationale EN_: Reducing logging hides attack evidence and provides zero preventive blocking.
  - _Rationale ID_: Mengurangi pencatatan menyembunyikan bukti serangan tanpa memberi efek pencegahan apa pun.
- [   ] `opt_3`: **EN:** Configure every clinical workstation user as a domain administrator so AV exclusions apply universally. | **ID:** Jadikan setiap pengguna stasiun kerja klinis sebagai administrator domain agar pengecualian AV berlaku merata.
  - _Rationale EN_: Granting domain admin rights to clinical workstations turns any phishing click into total domain compromise.
  - _Rationale ID_: Memberi hak admin domain pada pengguna klinis mengubah satu klik phishing menjadi penguasaan total domain.

- **Explanation (EN)**: Attack Surface Reduction (ASR) rules block specific high-risk exploit behaviors—such as Office creating child processes, unauthorized processes reading LSASS memory, and unsigned USB executables—bridging the gap quickly before full allowlisting.
- **Explanation (ID)**: Aturan Attack Surface Reduction (ASR) memblokir perilaku berisiko tinggi—seperti Office melahirkan proses anak, akses tak sah ke memori LSASS, dan biner USB tak bertanda tangan—sebelum allowlisting penuh tuntas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0030 — prevention_hardening | L2 (Apply / situational_judgment)

- **EN Stem**: Before flipping a strict ASR rule blocking unsigned scripts in `%APPDATA%` to Block Mode across 4,000 endpoints, an endpoint engineer notices a legacy warehouse barcode scanner syncs via a locally generated VBScript. Which rollout discipline prevents a warehouse halt?
- **ID Stem**: Sebelum mengubah aturan ASR ketat yang memblokir skrip tak bertanda tangan di `%APPDATA%` ke Mode Blokir di 4.000 endpoint, insinyur mendapati pemindai kode batang gudang lama melakukan sinkronisasi memakai VBScript lokal. Disiplin peluncuran mana yang mencegah terhentinya operasi gudang?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.PS — Configuration Change Validation & Phased Enforcement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Exempt the warehouse Active Directory OU from all AV and EDR checks. | **ID:** Bebaskan seluruh OU Active Directory gudang dari pemantauan AV dan EDR.
  - _Rationale EN_: Leaving warehouse endpoints completely unmonitored creates an easy lateral-movement entry point.
  - _Rationale ID_: Membiarkan endpoint gudang tanpa pengawasan membuka jalur masuk mudah bagi pergerakan lateral.
- [   ] `opt_1`: **EN:** Convert the legacy VBScript into an unsigned `.bat` wrapper inside `C:\Temp` without testing policy telemetry. | **ID:** Ubah VBScript lama menjadi pembungkus `.bat` tak bertanda tangan di `C:\Temp` tanpa menguji telemetri kebijakan.
  - _Rationale EN_: Wrapping unsigned scripts in `.bat` files inside world-writable `C:\Temp` remains bad practice and may still fail allowlisting.
  - _Rationale ID_: Membungkus skrip tak bertanda tangan di `C:\Temp` tetap berisiko tinggi dan melanggar praktik pengendalian skrip.
- [KEY] `opt_2`: **EN:** Stage in Audit Mode first, sign legitimate legacy scripts, then switch to Block. | **ID:** Uji di Mode Audit dulu, tandatangani skrip sah yang terdata, lalu aktifkan Blokir.
  - _Rationale EN_: Correct: Audit Mode reveals business-critical dependencies safely so teams can sign scripts or scope exceptions prior to blocking.
  - _Rationale ID_: Benar: Mode Audit mengungkap ketergantungan bisnis secara aman agar skrip sah dapat ditandatangani atau dikecualikan sebelum diblokir.
- [   ] `opt_3`: **EN:** Enable Block Mode immediately across all 4,000 hosts on Monday morning and instruct staff to reboot twice. | **ID:** Aktifkan Mode Blokir seketika di seluruh 4.000 host pada Senin pagi dan minta staf melakukan reboot dua kali.
  - _Rationale EN_: Rebooting does not bypass a deterministic block policy and guarantees operational downtime at the warehouse.
  - _Rationale ID_: Reboot tidak meniadakan kebijakan blokir dan langsung menyebabkan gangguan operasional gudang.

- **Explanation (EN)**: Always stage ASR and WDAC rules in Audit Mode first. Analyzing audit logs across pilot rings lets engineers code-sign internal scripts or replace insecure patterns without disrupting line-of-business workflows.
- **Explanation (ID)**: Selalu jalankan aturan ASR dan WDAC dalam Mode Audit terlebih dahulu. Tinjauan log audit memungkinkan tim menandatangani skrip internal atau membenahi alur kerja lama tanpa mengganggu operasional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0031 — prevention_hardening | L1 (Understand / conceptual)

- **EN Stem**: After escalating to local `SYSTEM` privileges on a workstation, an intruder runs `sc stop` and attempts to flip the antivirus real-time monitoring registry key to disabled. Which endpoint defense specifically blocks even `SYSTEM`-level commands from turning off the sensor?
- **ID Stem**: Usai meningkatkan hak akses ke `SYSTEM` lokal pada stasiun kerja, penyusup menjalankan `sc stop` dan mencoba menonaktifkan kunci registri pemantauan real-time antivirus. Pertahanan endpoint mana yang secara spesifik memblokir perintah setingkat `SYSTEM` agar tidak mematikan sensor?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Agent Tamper Resistance & Protected Process Architecture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hiding the antivirus system tray icon from the Windows taskbar notification area. | **ID:** Menyembunyikan ikon baki sistem antivirus dari area notifikasi bilah tugas Windows.
  - _Rationale EN_: Hiding GUI tray icons is cosmetic and leaves service control and registry permissions wide open to `sc stop`.
  - _Rationale ID_: Menyembunyikan ikon antarmuka bersifat kosmetik dan tetap membiarkan layanan dimatikan via CLI.
- [   ] `opt_1`: **EN:** Setting the antivirus configuration `.xml` file attribute to Windows Hidden (`+H`). | **ID:** Mengatur atribut berkas konfigurasi `.xml` antivirus menjadi Tersembunyi (`+H`) di Windows.
  - _Rationale EN_: Filesystem hidden attributes provide zero access control against `SYSTEM` or administrative processes.
  - _Rationale ID_: Atribut berkas tersembunyi tidak memberi kendali akses terhadap proses berhak `SYSTEM`.
- [   ] `opt_2`: **EN:** Running the EDR telemetry agent inside an unprivileged standard user Windows scheduled task. | **ID:** Menjalankan agen telemetri EDR di dalam tugas terjadwal Windows pengguna standar tanpa hak istimewa.
  - _Rationale EN_: Unprivileged agents lack system visibility and can be terminated effortlessly by any administrator.
  - _Rationale ID_: Agen tanpa hak istimewa tidak mampu memantau sistem penuh dan sangat mudah dihentikan.
- [KEY] `opt_3`: **EN:** Protected Process Light (PPL) plus Anti-Tamper locking service and registry edits. | **ID:** Protected Process Light (PPL) dan Anti-Tamper pengunci layanan serta registri.
  - _Rationale EN_: Correct: Anti-tamper + PPL prevents local administrators or `SYSTEM` processes from stopping, uninstalling, or modifying AV policies without a central token.
  - _Rationale ID_: Benar: Anti-Tamper dan PPL menolak penghentian layanan maupun suntingan registri oleh admin lokal/`SYSTEM` tanpa token otorisasi pusat.

- **Explanation (EN)**: Because attackers routinely escalate privileges prior to ransomware deployment, AV/EDR agents rely on Protected Process Light (PPL) and Anti-Tamper controls to reject local registry modifications, task kills, and service stops.
- **Explanation (ID)**: Karena penyerang lazim meningkatkan hak akses sebelum meluncurkan ransomware, agen AV/EDR memakai Protected Process Light (PPL) dan Anti-Tamper untuk menolak penghentian layanan maupun perubahan registri lokal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0032 — prevention_hardening | L1 (Understand / conceptual)

- **EN Stem**: A persistent kernel rootkit attempts to register itself as an early boot-start driver so it can hook OS tables before the endpoint antivirus initializes. How do UEFI Secure Boot and Early Launch Anti-Malware (ELAM) neutralize this race?
- **ID Stem**: Sebuah rootkit kernel persisten berupaya mendaftarkan dirinya sebagai driver awal boot agar dapat mengait tabel OS sebelum antivirus titik akhir aktif. Bagaimana UEFI Secure Boot dan Early Launch Anti-Malware (ELAM) mematahkan balapan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Boot Integrity — Secure Boot & Early Launch Anti-Malware | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Secure Boot validates boot binaries first, and ELAM starts AV ahead of third-party kernel drivers. | **ID:** Secure Boot memvalidasi biner boot lebih awal, lalu ELAM memuat AV sebelum driver pihak ketiga.
  - _Rationale EN_: Correct: Secure Boot blocks unsigned bootloaders, while ELAM ensures the Microsoft-signed AV boot driver evaluates every subsequent driver.
  - _Rationale ID_: Benar: Secure Boot menolak bootloader tak bertanda tangan, dan ELAM memastikan driver AV menilai seluruh driver lain sebelum dimuat.
- [   ] `opt_1`: **EN:** ELAM postpones antivirus startup until the user opens a browser and SSO. | **ID:** ELAM menunda startup antivirus sampai pengguna membuka peramban dan SSO.
  - _Rationale EN_: Delaying AV initialization until user logon gives boot-start rootkits complete kernel control first.
  - _Rationale ID_: Menunda inisialisasi AV hingga logon pengguna justru memberi kendali penuh kernel kepada rootkit sejak awal.
- [   ] `opt_2`: **EN:** Secure Boot disables all PCIe NVMe storage DMA channels once the Windows desktop login screen appears. | **ID:** Secure Boot menonaktifkan seluruh saluran DMA penyimpanan PCIe NVMe begitu layar masuk desktop Windows tampil.
  - _Rationale EN_: Disabling storage DMA after boot would freeze disk I/O completely.
  - _Rationale ID_: Mematikan DMA penyimpanan setelah boot akan menghentikan seluruh baca-tulis disk.
- [   ] `opt_3`: **EN:** ELAM forces every third-party driver to execute inside unprivileged browser sandboxes rather than Ring 0. | **ID:** ELAM memaksa setiap driver pihak ketiga berjalan di dalam sandbox peramban tanpa hak istimewa alih-alih Ring 0.
  - _Rationale EN_: Kernel drivers execute in Ring 0; ELAM classifies drivers as known-good, known-bad, or unknown prior to initialization.
  - _Rationale ID_: Driver kernel tetap berjalan di Ring 0; peran ELAM adalah mengklasifikasikan keabsahan driver sebelum diinisialisasi.

- **Explanation (EN)**: Secure Boot cryptographically verifies firmware-to-kernel handoff, and ELAM starts the signed antivirus boot driver ahead of all non-Microsoft third-party drivers so malicious drivers are blocked before loading.
- **Explanation (ID)**: Secure Boot memverifikasi rantai boot secara kriptografis hingga kernel, lalu ELAM menjalankan driver antivirus bertanda tangan sebelum driver pihak ketiga mana pun diinisialisasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0033 — prevention_hardening | L3 (Analyze / short_case)

- **EN Stem**: During a red-team exercise, operators obtain local administrator access on a Windows 11 laptop and try reading `lsass.exe` process memory to harvest domain NTLM hashes and Kerberos tickets, yet both `OpenProcess` memory reads and extracted secrets fail. Which pair of hardware-assisted OS controls blocked them?
- **ID Stem**: Dalam latihan red-team, operator memperoleh akses administrator lokal pada laptop Windows 11 dan mencoba membaca memori proses `lsass.exe` untuk memanen hash NTLM domain dan tiket Kerberos, namun baik pembacaan memori `OpenProcess` maupun ekstraksi rahasia gagal. Pasangan kendali OS berbantuan perangkat keras mana yang memblokir mereka?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.AA & PR.DS — Hardware-Isolated Credential Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Configuring Windows Firewall to block inbound ICMP echo ping packets on the corporate Wi-Fi profile. | **ID:** Mengonfigurasi Windows Firewall untuk memblokir paket ping ICMP masuk pada profil Wi-Fi perusahaan.
  - _Rationale EN_: Blocking ICMP ping does not protect local LSASS process handles or credential isolation.
  - _Rationale ID_: Pemblokiran ICMP tidak membatasi akses memori proses LSASS secara lokal.
- [KEY] `opt_1`: **EN:** Configure LSASS `RunAsPPL` paired with VBS Credential Guard isolating secrets inside VTL1. | **ID:** Terapkan LSASS `RunAsPPL` disertai VBS Credential Guard yang mengisolasi rahasia di dalam VTL1.
  - _Rationale EN_: Correct: RunAsPPL blocks non-PPL user processes from reading LSASS, while VBS Credential Guard moves secrets out of normal OS Ring-0/user memory into VTL1.
  - _Rationale ID_: Benar: RunAsPPL menolak akses baca proses tak ber-PPL ke LSASS, dan Credential Guard memindahkan rahasia ke ruang terisolasi VTL1.
- [   ] `opt_2`: **EN:** Clearing the Windows DNS resolver cache (`ipconfig /flushdns`) every 10 minutes via Group Policy. | **ID:** Mengosongkan cache resolver DNS Windows (`ipconfig /flushdns`) setiap 10 menit melalui Group Policy.
  - _Rationale EN_: DNS resolver caches store domain-to-IP records, not LSASS authentication credentials or Kerberos tickets.
  - _Rationale ID_: Cache DNS hanya menyimpan pemetaan domain ke IP, bukan kredensial autentikasi di memori LSASS.
- [   ] `opt_3`: **EN:** Moving local user profiles from `C:\Users` onto a secondary FAT32 USB partition. | **ID:** Memindahkan profil pengguna lokal dari `C:\Users` ke partisi USB FAT32 sekunder.
  - _Rationale EN_: User profile storage location has no protective isolation over `lsass.exe` process memory.
  - _Rationale ID_: Lokasi penyimpanan profil tidak melindungi isi memori proses `lsass.exe` di RAM.

- **Explanation (EN)**: Enabling `RunAsPPL` prevents unsigned administrative tools from attaching to `lsass.exe`, while Virtualization-Based Security (VBS) Credential Guard stores derived credentials in an isolated VTL1 container inaccessible even to the normal OS kernel.
- **Explanation (ID)**: Mengaktifkan `RunAsPPL` mencegah alat admin tak bertanda tangan membuka memori `lsass.exe`, sementara VBS Credential Guard memindahkan rahasia kredensial ke kontainer VTL1 yang terisolasi bahkan dari kernel OS biasa.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0034 — prevention_hardening | L4 (Evaluate / situational_judgment)

- **EN Stem**: An audit reveals that 18 IT engineers read daily email and browse the web using laptops where they hold standing local admin rights and occasionally authenticate directly to Domain Controllers via RDP. Which architectural hardening breaks this lateral compromise chain?
- **ID Stem**: Sebuah audit mengungkap 18 insinyur TI membaca email harian dan menjelajah web memakai laptop dengan hak admin lokal tetap serta sesekali masuk langsung ke Pengendali Domain lewat RDP. Pengerasan arsitektur mana yang memutus rantai kompromi lateral ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.AA-05 — Least Privilege & Tiered Administrative Separation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Configure a shared local administrator password across all laptops and rotate it annually. | **ID:** Terapkan satu kata sandi administrator lokal yang sama di seluruh laptop dan putar setahun sekali.
  - _Rationale EN_: Shared identical local admin passwords enable effortless lateral movement (Pass-the-Hash) across the entire fleet; LAPS is required.
  - _Rationale ID_: Kata sandi admin lokal seragam justru mempermudah pergerakan lateral ke seluruh armada; LAPS wajib dipakai.
- [   ] `opt_1`: **EN:** Allow engineers to administer Domain Controllers directly from personal smartphones over public cellular hotspots. | **ID:** Izinkan insinyur mengelola Pengendali Domain langsung dari ponsel pribadi lewat hotspot seluler publik.
  - _Rationale EN_: Unmanaged personal devices lack enterprise EDR, WDAC, and hardware attestation controls.
  - _Rationale ID_: Perangkat pribadi tak terkelola tidak memiliki kendali EDR, WDAC, maupun atestasi perangkat keras perusahaan.
- [KEY] `opt_2`: **EN:** Remove daily local admin rights and isolate Tier-0 tasks onto hardened Privileged Access Workstations. | **ID:** Cabut hak admin lokal harian dan batasi tugas Tier-0 pada Privileged Access Workstation terkeras.
  - _Rationale EN_: Correct: Standard user accounts curb initial workstation persistence, and dedicated PAWs keep Tier-0 credentials off risky web-browsing endpoints.
  - _Rationale ID_: Benar: Akun standar membatasi eskalasi pada laptop harian, sedangkan PAW khusus menjauhkan kredensial Tier-0 dari risiko peramban.
- [   ] `opt_3`: **EN:** Keep standing local admin active but mandate changing Domain Admin passwords every 14 days. | **ID:** Pertahankan hak admin lokal tetap namun wajibkan penggantian kata sandi Domain Admin tiap 14 hari.
  - _Rationale EN_: Attackers who steal cached Tier-0 sessions or deploy persistence during day 1 do not wait 14 days to compromise the domain.
  - _Rationale ID_: Penyerang yang mencuri token Tier-0 langsung memanfaatkannya dalam hitungan menit tanpa menunggu siklus 14 hari.

- **Explanation (EN)**: Mixing general web browsing and email with Tier-0 administration exposes Domain Admin credentials to commodity phishing. Removing standing local admin (paired with LAPS) and requiring dedicated, internet-isolated PAWs enforces clean tier separation.
- **Explanation (ID)**: Mencampur aktivitas email/peramban harian dengan administrasi Tier-0 memaparkan kredensial Domain Admin pada phishing. Mencabut hak admin lokal tetap serta mewajibkan PAW khusus menjaga pemisahan lapisan hak istimewa.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0035 — prevention_hardening | L3 (Analyze / analytical)

- **EN Stem**: During a red-team check, a standard non-admin user drops an arbitrary executable into `C:\VendorSync\update.exe` and runs it despite an active AppLocker policy. Reviewing the policy shows a rule allowing `C:\VendorSync\*` because the vendor installer writes updates there. What makes this path rule vulnerable?
- **ID Stem**: Saat uji red-team, pengguna standar non-admin meletakkan biner sembarang ke `C:\VendorSync\update.exe` dan menjalankannya meski kebijakan AppLocker aktif. Peninjauan menunjukkan aturan mengizinkan `C:\VendorSync\*` karena pemasang vendor menulis pembaruan di sana. Mengapa aturan jalur ini rentan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.PS — Secure Software Execution & ACL Alignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** AppLocker cannot evaluate Windows drive letters unless the folder sits on an external USB volume. | **ID:** AppLocker tidak dapat mengevaluasi huruf drive Windows kecuali folder berada di volume USB eksternal.
  - _Rationale EN_: AppLocker evaluates local NTFS drive paths natively; the flaw is weak NTFS ACLs on the allowed directory.
  - _Rationale ID_: AppLocker mendukung penuh jalur NTFS lokal; cacatnya terletak pada izin tulis direktori tersebut.
- [   ] `opt_1`: **EN:** Wildcard `*` characters disable Secure Boot validation inside UEFI firmware variables. | **ID:** Karakter wildcard `*` menonaktifkan validasi Secure Boot di dalam variabel firmware UEFI.
  - _Rationale EN_: AppLocker path wildcards have no effect on UEFI firmware Secure Boot configuration.
  - _Rationale ID_: Karakter wildcard aturan AppLocker tidak memengaruhi validasi Secure Boot pada firmware UEFI.
- [   ] `opt_2`: **EN:** Signing the vendor app with a publisher certificate prevents future vendor updates from installing cleanly. | **ID:** Menandatangani aplikasi vendor dengan sertifikat penerbit mencegah pembaruan vendor di masa depan terpasang bersih.
  - _Rationale EN_: Publisher rules anchored to the vendor’s Authenticode signing certificate allow seamless signed updates while blocking unsigned malware.
  - _Rationale ID_: Aturan Publisher berbasis sertifikat resmi vendor justru mengizinkan pembaruan bertanda tangan tanpa membuka celah biner liar.
- [KEY] `opt_3`: **EN:** Standard users hold write ACLs on `C:\VendorSync`, allowing untrusted unsigned apps to execute. | **ID:** Pengguna biasa memiliki izin tulis pada `C:\VendorSync` sehingga aplikasi tak bertanda tangan lolos.
  - _Rationale EN_: Correct: Path-based allowlisting is only safe when standard users lack write/modify ACLs; otherwise use Publisher certificate or hash rules.
  - _Rationale ID_: Benar: Aturan jalur hanya aman bila folder tak bisa ditulis pengguna biasa; gunakan aturan sertifikat Publisher atau hash.

- **Explanation (EN)**: Path allowlist rules must never cover directories writable by standard users (such as user-created root folders or `%APPDATA%`). Replacing broad path rules with Authenticode Publisher certificate rules (plus strict ACLs) blocks unauthorized drops even inside update folders.
- **Explanation (ID)**: Aturan allowlist berbasis jalur tidak boleh mencakup direktori yang bisa ditulis pengguna biasa. Menggantinya dengan aturan sertifikat Publisher Authenticode dan memperketat ACL mencegah eksekusi biner tak resmi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0036 — prevention_hardening | L2 (Apply / conceptual)

- **EN Stem**: An unknown zero-day executable slips past static hashes and immediately attempts to overwrite hundreds of files inside `Documents` and `Desktop` with `.locked` extensions. Which two endpoint prevention mechanisms halt this mass encryption within milliseconds?
- **ID Stem**: Sebuah biner zero-day tak dikenal lolos dari hash statis dan langsung mencoba menimpa ratusan berkas di dalam `Documents` dan `Desktop` dengan ekstensi `.locked`. Dua mekanisme pencegahan endpoint mana yang menghentikan enkripsi massal ini dalam hitungan milidetik?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Ransomware Behavioral Blocking & Protected Data Directories | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Enforce Controlled Folder Access combined with behavioral canary-file monitoring on user folders. | **ID:** Terapkan Controlled Folder Access dipadukan pemantauan berkas umpan canary perilaku pada folder.
  - _Rationale EN_: Correct: Kernel minifilter folder protection denies unapproved processes write access, and canary/entropy heuristics kill rapid encryption bursts.
  - _Rationale ID_: Benar: Proteksi folder minifilter menolak penulisan oleh proses tak dikenal, sementara umpan canary dan deteksi entropi langsung memutus proses.
- [   ] `opt_1`: **EN:** Setting all user files in `Documents` to NTFS Read-Only while keeping `Write` permissions enabled for everyone. | **ID:** Mengatur semua berkas pengguna di `Documents` menjadi NTFS Read-Only sambil membiarkan izin Tulis tetap aktif.
  - _Rationale EN_: Processes running under the user’s token simply clear the DOS read-only attribute in one API call before encrypting.
  - _Rationale ID_: Proses di bawah token pengguna dapat langsung menghapus atribut read-only dalam satu panggilan API sebelum mengenkripsi.
- [   ] `opt_2`: **EN:** Compressing the `Desktop` folder with ZIP daily at midnight without restricting active runtime processes. | **ID:** Memampatkan folder `Desktop` menjadi ZIP tiap tengah malam tanpa membatasi proses aktif saat runtime.
  - _Rationale EN_: Midnight archiving neither blocks daytime encryption nor prevents ransomware from encrypting the local `.zip` archive too.
  - _Rationale ID_: Pengarsipan tengah malam tidak memblokir enkripsi siang hari dan arsip lokal pun ikut terenkripsi.
- [   ] `opt_3`: **EN:** Disabling Windows File Explorer thumbnails so `.locked` icons fail to render visually on screen. | **ID:** Mematikan gambar mini Windows File Explorer agar ikon `.locked` gagal tampil secara visual di layar.
  - _Rationale EN_: Thumbnail rendering is purely cosmetic and has zero effect on filesystem encryption calls.
  - _Rationale ID_: Pengaturan tampilan ikon bersifat kosmetik dan tidak mencegah operasi enkripsi sistem berkas.

- **Explanation (EN)**: Controlled Folder Access enforces an application allowlist specifically for protected data directories via the AV minifilter, while hidden canary files and high-entropy write-rate heuristics immediately suspend encrypting processes.
- **Explanation (ID)**: Controlled Folder Access menerapkan daftar izin khusus aplikasi untuk menulis ke direktori data penting melalui minifilter, sementara berkas canary dan heuristik laju tulis entropi tinggi langsung menangguhkan proses enkripsi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0037 — prevention_hardening | L4 (Evaluate / short_case)

- **EN Stem**: An operator with elevated access edits `C:\Windows\System32\drivers\etc\hosts` and inserts outbound Windows Firewall block rules for the EDR cloud telemetry domain so alerts never reach the SOC console. How should a resilient EDR deployment counter local sinkholing?
- **ID Stem**: Seorang operator berhak akses tinggi menyunting berkas `hosts` dan menambah aturan blokir Windows Firewall keluar terhadap domain telemetri cloud EDR agar peringatan tidak pernah sampai ke konsol SOC. Bagaimana penerapan EDR yang tangguh menanggulangi pemblokiran lokal ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Sensor Telemetry Integrity & Heartbeat Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Grant `Everyone` full-control permissions on the EDR local cache folder so cloud sync tools can copy logs manually. | **ID:** Berikan izin kontrol penuh `Everyone` pada folder cache lokal EDR agar alat sinkronisasi dapat menyalin log manual.
  - _Rationale EN_: Opening ACLs on EDR log buffers allows attackers to wipe or forge forensic telemetry effortlessly.
  - _Rationale ID_: Membuka izin ACL folder log EDR memampukan penyerang menghapus atau memalsukan bukti telemetri.
- [KEY] `opt_1`: **EN:** Alert on SOC heartbeat silence, buffer logs locally, and flag `hosts` edits. | **ID:** Peringatkan kesunyian detak agen di SOC, simpan log lokal, dan tandai suntingan `hosts`.
  - _Rationale EN_: Correct: Sensor health heartbeat monitoring catches silenced endpoints quickly while local encrypted ring buffers preserve evidence.
  - _Rationale ID_: Benar: Pemantauan detak jantung agen segera mendeteksi endpoint yang dibungkam sembari mempertahankan bukti di buffer terenkripsi.
- [   ] `opt_2`: **EN:** Treat silent sensors automatically as healthy offline endpoints for 30 days before logging an informational notice. | **ID:** Anggap sensor yang sunyi otomatis sebagai endpoint luring sehat selama 30 hari sebelum mencatat pemberitahuan.
  - _Rationale EN_: Ignoring silent sensors for 30 days lets active compromises operate completely unobserved while online.
  - _Rationale ID_: Mengabaikan sensor yang mendadak sunyi selama 30 hari memberi ruang bebas bagi penyusupan aktif.
- [   ] `opt_3`: **EN:** Route EDR telemetry over unauthenticated plaintext UDP port 53 so local firewall rules skip TCP checks. | **ID:** Salurkan telemetri EDR lewat UDP port 53 teks polos tanpa autentikasi agar aturan firewall melewati pemeriksaan TCP.
  - _Rationale EN_: Plaintext UDP lacks integrity/confidentiality and is equally trivial to block via outbound firewall rules.
  - _Rationale ID_: UDP teks polos tidak aman dan sama mudahnya diblokir oleh aturan firewall lokal.

- **Explanation (EN)**: When adversaries sinkhole EDR cloud domains via `hosts` edits or firewall blocks, SOC correlation should pair tamper rules on `hosts`/firewall policy with heartbeat anomaly alerts on endpoints that still communicate on the network while going silent to the EDR console.
- **Explanation (ID)**: Ketika penyusup memutus pelaporan EDR lewat berkas `hosts` atau firewall lokal, pertahanan menggabungkan peringatan perubahan `hosts`/firewall, penyimpanan buffer lokal terlindungi, dan korelasi detak jantung EDR.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0038 — prevention_hardening | L4 (Evaluate / quantitative)

- **EN Stem**: A regional logistics company estimates each endpoint ransomware incident incurs a Single Loss Expectancy (SLE) of $240,000 in downtime and recovery. Prior to hardening, historical telemetry indicated an Annualized Rate of Occurrence (ARO) of 0.50 (one incident every 2 years). Enforcing WDAC and ASR rules cuts ARO by 80% to 0.10. What is the annual risk reduction (ALE savings)?
- **ID Stem**: Sebuah perusahaan logistik regional memperkirakan tiap insiden ransomware endpoint menelan Single Loss Expectancy (SLE) sebesar $240.000 untuk waktu henti dan pemulihan. Sebelum pengerasan, telemetri historis menunjukkan Annualized Rate of Occurrence (ARO) 0,50 (satu insiden tiap 2 tahun). Penerapan WDAC dan ASR memangkas ARO 80% menjadi 0,10. Berapa pengurangan risiko tahunan (penghematan ALE)?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.RM & PR.PS — Quantifying Preventive Hardening Value | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $24,000 per year | **ID:** $24.000 per tahun
  - _Rationale EN_: $24,000 is the residual post-hardening ALE, not the annual risk reduction achieved.
  - _Rationale ID_: $24.000 adalah nilai risiko sisa ALE sesudah pengerasan, bukan penghematan penurunannya.
- [   ] `opt_1`: **EN:** $120,000 per year | **ID:** $120.000 per tahun
  - _Rationale EN_: $120,000 is the entire pre-hardening baseline ALE, assuming ARO dropped completely to 0.0.
  - _Rationale ID_: $120.000 adalah total ALE sebelum pengerasan dengan asumsi risiko turun menjadi nol mutlak.
- [KEY] `opt_2`: **EN:** $96,000 per year | **ID:** $96.000 per tahun
  - _Rationale EN_: Correct: ALE_before = $240,000 * 0.50 = $120,000; ALE_after = $240,000 * 0.10 = $24,000; Savings = $120,000 - $24,000 = $96,000/yr.
  - _Rationale ID_: Benar: ALE_sebelum = $240.000 * 0,50 = $120.000; ALE_sesudah = $240.000 * 0,10 = $24.000; Penghematan = $96.000/tahun.
- [   ] `opt_3`: **EN:** $192,000 per year | **ID:** $192.000 per tahun
  - _Rationale EN_: $192,000 takes 80% of SLE ($240,000 * 0.80), forgetting that baseline ARO was 0.50 rather than 1.0.
  - _Rationale ID_: $192.000 mengambil 80% dari SLE ($240.000 * 0,80) tanpa memperhitungkan ARO awal 0,50.

- **Explanation (EN)**: Baseline Annualized Loss Expectancy is $240,000 * 0.50 = $120,000/yr. Cutting ARO to 0.10 lowers residual ALE to $24,000/yr, yielding $96,000/yr in risk reduction.
- **Explanation (ID)**: ALE awal adalah $240.000 * 0,50 = $120.000/tahun. Menurunkan ARO menjadi 0,10 menekan ALE sisa ke $24.000/tahun, menghasilkan pengurangan risiko tahunan sebesar $96.000.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0039 — ransomware_ir | L4 (Evaluate / situational_judgment)

- **EN Stem**: An EDR alert confirms active ransomware file modification on an accounts-payable workstation connected to shared corporate drives. Helpdesk offers to immediately pull the power cord and reboot the PC. Why should the incident commander trigger EDR network host isolation first instead of rebooting?
- **ID Stem**: Peringatan EDR mengonfirmasi modifikasi berkas ransomware aktif pada stasiun kerja utang usaha yang terhubung ke drive bersama perusahaan. Meja bantuan menawarkan segera mencabut kabel daya dan me-reboot PC tersebut. Mengapa komandan insiden harus memicu isolasi jaringan host EDR lebih dulu alih-alih me-reboot?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Containment, Eradication, and Recovery — Evidence Preservation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pulling the power plug triggers Windows BitLocker to permanently wipe all encrypted user partitions. | **ID:** Mencabut kabel daya memicu BitLocker Windows menghapus seluruh partisi pengguna terenkripsi secara permanen.
  - _Rationale EN_: Power loss does not wipe BitLocker partitions; the forensic loss from rebooting is wiping volatile DRAM contents.
  - _Rationale ID_: Hilangnya daya tidak menghapus partisi BitLocker; kerugian forensiknya adalah hilangnya isi RAM volatil.
- [   ] `opt_1`: **EN:** EDR network isolation automatically decrypts all modified user files over the cloud management channel. | **ID:** Isolasi jaringan EDR otomatis mendekripsi seluruh berkas pengguna yang termodifikasi lewat saluran manajemen cloud.
  - _Rationale EN_: Network isolation stops further spread and external communication; it does not magically decrypt already-encrypted files.
  - _Rationale ID_: Isolasi jaringan menghentikan penyebaran lanjutan, bukan mendekripsi otomatis berkas yang sudah terenkripsi.
- [   ] `opt_2`: **EN:** Rebooting forces the malware to overwrite its own C2 IP configuration inside UEFI NVRAM variables. | **ID:** Reboot memaksa malware menimpa konfigurasi IP C2 miliknya sendiri di dalam variabel NVRAM UEFI.
  - _Rationale EN_: Standard user-space ransomware does not rewrite UEFI NVRAM on normal power loss.
  - _Rationale ID_: Ransomware ruang pengguna biasa tidak menulis ulang NVRAM UEFI saat listrik mati.
- [KEY] `opt_3`: **EN:** Network isolation halts SMB/C2 spread immediately while keeping RAM intact. | **ID:** Isolasi jaringan memutus SMB/C2 seketika sembari menjaga RAM tetap utuh.
  - _Rationale EN_: Correct: EDR containment severs lateral/C2 traffic while leaving volatile memory and live process artifacts available for IR acquisition.
  - _Rationale ID_: Benar: Isolasi EDR memutus lalu lintas lateral dan C2 namun membiarkan memori RAM tetap hidup untuk akuisisi forensik.

- **Explanation (EN)**: Triggering EDR host isolation blocks SMB, RDP, and external C2 traffic in seconds while keeping the endpoint reachable exclusively by the SOC IR console—allowing responders to inspect or dump volatile RAM before shutting down or rebuilding.
- **Explanation (ID)**: Mengaktifkan isolasi host di konsol EDR langsung memblokir lalu lintas SMB, RDP, dan C2 dalam hitungan detik sembari tetap memberi jalur bagi tim IR untuk mengambil memori RAM volatil sebelum penutupan sistem.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0040 — ransomware_ir | L3 (Analyze / situational_judgment)

- **EN Stem**: An analyst uses EDR live response to terminate `enc_worker.exe` (PID 6412), yet 15 seconds later a new PID 7098 launches from `svchost_helper.exe` (PID 4120) and resumes encrypting local folders. Why did single-PID termination fail, and what action stops the respawn loop?
- **ID Stem**: Seorang analis memakai live response EDR untuk menghentikan `enc_worker.exe` (PID 6412), namun 15 detik kemudian PID baru 7098 lahir dari `svchost_helper.exe` (PID 4120) dan melanjutkan enkripsi folder lokal. Mengapa penghentian satu PID gagal, dan tindakan apa yang menghentikan siklus hidup ulang ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Containment & Eradication — Complete Process Tree Disruption | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Terminate the whole process tree from parent PID 4120 and remove persistence. | **ID:** Putus seluruh pohon proses mulai induk PID 4120 dan hapus persistensinya.
  - _Rationale EN_: Correct: Terminating the parent watchdog and disabling its scheduled task/service prevents immediate child respawn.
  - _Rationale ID_: Benar: Memutus proses induk pengawas beserta tugas terjadwal/layanannya mencegah kelahiran kembali proses anak.
- [   ] `opt_1`: **EN:** Delete only the newly created `.ransom_note.txt` files while leaving PID 4120 running in memory. | **ID:** Hapus hanya berkas `.ransom_note.txt` yang baru terbentuk sembari membiarkan PID 4120 tetap berjalan di memori.
  - _Rationale EN_: Removing ransom notes does not stop active parent processes from spawning encryption threads.
  - _Rationale ID_: Menghapus catatan tebusan tidak menghentikan proses induk di RAM untuk melahirkan pekerja enkripsi baru.
- [   ] `opt_2`: **EN:** Lower the CPU priority of PID 6412 to Below Normal inside Task Manager before closing the console. | **ID:** Turunkan prioritas CPU PID 6412 ke Below Normal di Task Manager sebelum menutup konsol.
  - _Rationale EN_: PID 6412 is already terminated, and lowering CPU priority still allows background threads to encrypt files whenever idle.
  - _Rationale ID_: PID 6412 sudah mati, dan menurunkan prioritas CPU tetap membiarkan enkripsi berjalan pada siklus luang.
- [   ] `opt_3`: **EN:** Rename `enc_worker.exe` on disk while PID 4120 stays active and connected to its local C2 pipe. | **ID:** Ganti nama `enc_worker.exe` di disk saat PID 4120 tetap aktif dan terhubung ke pipa C2 lokalnya.
  - _Rationale EN_: Windows locks or permits renaming running binaries without terminating active parent memory or respawn paths.
  - _Rationale ID_: Mengganti nama berkas di disk tidak menghentikan proses induk yang sudah berjalan di memori.

- **Explanation (EN)**: Adversaries use parent watchdogs, services, or scheduled tasks to respawn terminated worker threads. Effective live containment inspects the full parent-child tree, kills from the root malicious ancestor down, and disables the persistence launcher.
- **Explanation (ID)**: Penyerang memakai proses induk pengawas, layanan, atau tugas terjadwal untuk menghidupkan ulang proses yang dimatikan. Kontainmen efektif memutus seluruh pohon dari induk teratas sekaligus menonaktifkan peluncur persistensinya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0041 — ransomware_ir | L2 (Apply / conceptual)

- **EN Stem**: An isolated server shows signs of a fileless memory-resident implant and active encryption activity. According to standard forensic order-of-volatility principles, which artifact should responders acquire first after isolating the network?
- **ID Stem**: Sebuah server terisolasi menunjukkan tanda implan tanpa berkas di memori dan aktivitas enkripsi aktif. Menurut prinsip urutan volatilitas forensik standar, artefak mana yang harus diakuisisi tim respons terlebih dahulu setelah isolasi jaringan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Evidence Gathering & Order of Volatility | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Extracting archived tape backups from three months prior before touching the live host. | **ID:** Mengekstrak cadangan pita arsip dari tiga bulan sebelumnya sebelum menyentuh host yang aktif.
  - _Rationale EN_: Historical backups help later recovery, not capturing ephemeral runtime forensic artifacts on the live compromised server.
  - _Rationale ID_: Cadangan lama berguna untuk pemulihan nanti, bukan menyelamatkan bukti memori sesaat pada server terinfeksi.
- [KEY] `opt_1`: **EN:** Full volatile physical memory (RAM) image alongside live network socket and process listings. | **ID:** Citra penuh memori fisik volatil (RAM) beserta daftar soket jaringan dan proses yang sedang berjalan.
  - _Rationale EN_: Correct: Physical RAM is the most volatile high-value evidence holding decrypted payloads, keys, and unbacked shellcode.
  - _Rationale ID_: Benar: RAM fisik adalah bukti paling volatil yang menyimpan muatan terdekripsi, kunci, dan shellcode tanpa berkas disk.
- [   ] `opt_2`: **EN:** Bit-for-bit cold imaging of the offline RAID storage array after powering off the chassis. | **ID:** Pencitraan dingin bit-demi-bit array penyimpanan RAID setelah mematikan daya sasis.
  - _Rationale EN_: Powering off for cold disk imaging permanently destroys volatile RAM before memory artifacts are saved.
  - _Rationale ID_: Mematikan mesin demi pencitraan disk dingin langsung memusnahkan seluruh bukti di RAM volatil.
- [   ] `opt_3`: **EN:** Running Windows Disk Cleanup to shrink `pagefile.sys` before copying forensic log directories. | **ID:** Menjalankan Windows Disk Cleanup untuk mengecilkan `pagefile.sys` sebelum menyalin direktori log forensik.
  - _Rationale EN_: Running cleanup tools actively overwrites unallocated clusters and wipes useful swap memory evidence.
  - _Rationale ID_: Menjalankan pembersihan disk merusak bukti forensik pada klaster bebas dan berkas halaman memori.

- **Explanation (EN)**: Per forensic order of volatility, responders capture volatile memory (RAM) and live OS state (processes, open handles, sockets) before performing disk imaging or shutting down hardware.
- **Explanation (ID)**: Berdasarkan urutan volatilitas forensik, tim mengambil citra memori RAM dan status proses/soket hidup lebih dahulu sebelum pencitraan disk atau mematikan perangkat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0042 — ransomware_ir | L2 (Apply / analytical)

- **EN Stem**: At 02:14 UTC, an EDR sensor logs `vssadmin.exe delete shadows /all /quiet` followed immediately by `wbadmin delete catalog -quiet` on a file server. Why should automated playbooks treat this sequence as an immediate host-isolation trigger rather than waiting for `.locked` file renames?
- **ID Stem**: Pada pukul 02:14 UTC, sensor EDR mencatat `vssadmin.exe delete shadows /all /quiet` diikuti langsung oleh `wbadmin delete catalog -quiet` pada server berkas. Mengapa buku pedoman otomatis harus memicu isolasi host seketika alih-alih menunggu pengubahan nama berkas `.locked`?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Detection & Rapid Containment of Pre-Encryption Actions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deleting shadow copies immediately repairs corrupted NTFS master file tables during ransomware recovery. | **ID:** Menghapus salinan bayangan langsung memperbaiki tabel berkas utama NTFS yang rusak selama pemulihan ransomware.
  - _Rationale EN_: Deleting shadow copies permanently destroys local previous-version rollback recovery points.
  - _Rationale ID_: Menghapus salinan bayangan justru memusnahkan titik pemulihan versi sebelumnya pada disk lokal.
- [   ] `opt_1`: **EN:** Waiting for 10,000 encrypted files reduces false-positive risk without increasing server recovery costs. | **ID:** Menunggu 10.000 berkas terenkripsi menurunkan risiko alarm palsu tanpa menambah biaya pemulihan server.
  - _Rationale EN_: Allowing 10,000 files to encrypt causes catastrophic data loss and prolonged restore downtime.
  - _Rationale ID_: Membiarkan 10.000 berkas terenkripsi mengakibatkan kehilangan data dan waktu pemulihan yang sangat mahal.
- [KEY] `opt_2`: **EN:** Shadow-copy wipes occur seconds before mass encryption; isolate immediately. | **ID:** Penghapusan shadow copy terjadi sesaat sebelum enkripsi massal; isolasi segera.
  - _Rationale EN_: Correct: Isolating on VSS/catalog wipe interrupts ransomware before bulk encryption sweeps across shared volumes.
  - _Rationale ID_: Benar: Isolasi pada fase penghapusan VSS memutus serangan sebelum enkripsi massal menyapu volume bersama.
- [   ] `opt_3`: **EN:** Windows Update executes `vssadmin delete shadows /all /quiet` automatically every night at 02:00 UTC. | **ID:** Windows Update mengeksekusi `vssadmin delete shadows /all /quiet` otomatis setiap malam pukul 02:00 UTC.
  - _Rationale EN_: Automated OS maintenance prunes old shadows via VSS storage limits rather than running quiet all-shadow and backup-catalog wipes.
  - _Rationale ID_: Pemeliharaan OS tidak menghapus seluruh shadow copy dan katalog cadangan secara paksa lewat argumen `/all /quiet`.

- **Explanation (EN)**: Destroying Volume Shadow Copies (`vssadmin`, `wmic shadowcopy delete`) and backup catalogs (`wbadmin`) is a classic precursor executed right before ransomware encrypts files; triggering automated host isolation here saves shares from widespread encryption.
- **Explanation (ID)**: Penghancuran Volume Shadow Copy dan katalog cadangan adalah pendahulu khas tepat sebelum enkripsi massal ransomware; isolasi otomatis pada tahap ini menyelamatkan sebagian besar data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0043 — ransomware_ir | L1 (Understand / conceptual)

- **EN Stem**: An enterprise maintains backups on a secondary NAS joined to the same Active Directory domain as its file servers, and attackers with stolen Domain Admin credentials wipe both production servers and the NAS before encrypting endpoints. Which backup principle (3-2-1-1-0) specifically defeats credentialed backup deletion?
- **ID Stem**: Sebuah perusahaan menyimpan cadangan pada NAS sekunder yang tergabung ke domain Active Directory yang sama dengan server berkasnya, lalu penyerang berbekal kredensial Domain Admin curian menghapus server produksi sekaligus NAS sebelum enkripsi. Prinsip cadangan (3-2-1-1-0) mana yang mematahkan penghapusan berbasis kredensial ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.DS & RC.RP — Immutable Backups & Recovery Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replicating NAS snapshots synchronously to a second domain-joined SMB share inside the same AD forest. | **ID:** Mereplikasi snapshot NAS secara sinkron ke berbagi SMB kedua yang tergabung dalam forest AD yang sama.
  - _Rationale EN_: Synchronous domain-joined replication immediately propagates deletions or encryption triggered by stolen Domain Admin tokens.
  - _Rationale ID_: Replikasi sinkron di dalam domain yang sama justru ikut meneruskan penghapusan dari kredensial Domain Admin curian.
- [   ] `opt_1`: **EN:** Renaming the backup NAS share with a trailing `$` hidden share suffix so ransomware scanners skip it. | **ID:** Mengganti nama berbagi NAS dengan akhiran `$` tersembunyi agar pemindai ransomware melewatinya.
  - _Rationale EN_: Hidden `$` administrative shares are trivial to enumerate via `NetShareEnum` and provide zero access protection.
  - _Rationale ID_: Berbagi tersembunyi berakhiran `$` sangat mudah didaftar oleh alat enumerasi jaringan dan bukan pengaman.
- [   ] `opt_2`: **EN:** Storing plaintext backup encryption keys inside a local text file on the primary domain controller. | **ID:** Menyimpan kunci enkripsi cadangan dalam berkas teks polos di pengendali domain utama.
  - _Rationale EN_: Leaving recovery keys on the domain controller guarantees attackers control both backups and decryption keys.
  - _Rationale ID_: Meletakkan kunci pemulihan di pengendali domain mempermudah penyerang menguasai seluruh cadangan.
- [KEY] `opt_3`: **EN:** Keep an air-gapped or WORM-immutable copy outside AD trust and test restores. | **ID:** Simpan salinan luring atau WORM di luar domain AD disertai uji pemulihan.
  - _Rationale EN_: Correct: Out-of-band IAM/MFA + WORM object locks or offline air-gapped tapes prevent even compromised Domain Admins from deleting backups.
  - _Rationale ID_: Benar: Isolasi identitas di luar AD dan penguncian WORM/luring mencegah Domain Admin yang disusupi menghapus cadangan.

- **Explanation (EN)**: In the 3-2-1-1-0 framework (3 copies, 2 media types, 1 offsite, 1 offline/immutable, 0 restore errors), separating backup management credentials from corporate Active Directory and enforcing WORM immutability stops adversaries from wiping recovery media.
- **Explanation (ID)**: Dalam kerangka 3-2-1-1-0 (3 salinan, 2 media, 1 offsite, 1 luring/tak terubah WORM, 0 galat uji pemulihan), memisahkan kredensial manajemen cadangan dari Active Directory dan mengunci WORM menggagalkan penghapusan oleh penyerang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0044 — ransomware_ir | L3 (Analyze / short_case)

- **EN Stem**: Within 12 minutes of a workstation phishing compromise, SIEM/EDR logs show that single host requesting 38 Kerberos TGS tickets with RC4 (`0x17`) encryption (Event 4769), followed 4 minutes later by a service account creating `PSEXESVC` services over TCP 445 on six database servers. Which sequence occurred and what immediate account action is required?
- **ID Stem**: Dalam 12 menit usai kompromi phishing di satu stasiun kerja, log SIEM/EDR mencatat host tersebut meminta 38 tiket Kerberos TGS berenkripsi RC4 (`0x17`) (Event 4769), disusul 4 menit kemudian akun layanan membuat layanan `PSEXESVC` lewat TCP 445 di enam server basis data. Rangkaian apa yang terjadi dan tindakan akun segera apa yang diperlukan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Incident Analysis & Containment — Lateral Movement & Credential Reset | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Kerberoasting cracked a service account for PsExec; isolate and reset it. | **ID:** Kerberoasting membobol akun layanan untuk PsExec; isolasi host dan reset akun.
  - _Rationale EN_: Correct: Burst 0x17 TGS requests indicate offline ticket cracking, and subsequent `PSEXESVC` confirms active lateral movement using the cracked service account.
  - _Rationale ID_: Benar: Lonjakan permintaan TGS 0x17 menandakan Kerberoasting, dan kemunculan `PSEXESVC` membuktikan pergerakan lateral memakai akun layanan tersebut.
- [   ] `opt_1`: **EN:** Normal Windows Defender signature updates pulled via SMB; whitelist the workstation across all database servers. | **ID:** Pembaruan tanda tangan Windows Defender normal via SMB; masukkan stasiun kerja ke daftar putih di seluruh server basis data.
  - _Rationale EN_: Defender updates do not request 38 RC4 TGS tickets or spawn remote `PSEXESVC` services on database servers.
  - _Rationale ID_: Pembaruan Defender tidak meminta 38 tiket TGS RC4 maupun memasang layanan jarak jauh `PSEXESVC`.
- [   ] `opt_2`: **EN:** Hardware TPM PCR mismatch triggered automatic Kerberos RC4 fallback; re-enable SMBv1 across the database subnet. | **ID:** Ketidakcocokan PCR TPM perangkat keras memicu fallback RC4 Kerberos; aktifkan kembali SMBv1 di subnet basis data.
  - _Rationale EN_: TPM PCR state has no link to Kerberos RC4 TGS blasts, and re-enabling SMBv1 introduces severe worm risk.
  - _Rationale ID_: Status PCR TPM tidak menyebabkan lonjakan tiket TGS RC4, dan mengaktifkan SMBv1 sangat berbahaya.
- [   ] `opt_3`: **EN:** Expired TLS certificates on the mail server forced workstations into PsExec remote administration. | **ID:** Sertifikat TLS kedaluwarsa di server email memaksa stasiun kerja beralih ke administrasi jarak jauh PsExec.
  - _Rationale EN_: Expired mail TLS certs never trigger Kerberos SPN harvesting or remote PsExec execution on database hosts.
  - _Rationale ID_: Sertifikat TLS email yang kedaluwarsa tidak memicu pemanenan SPN Kerberos maupun eksekusi PsExec pada server basis data.

- **Explanation (EN)**: Adversaries harvest RC4-encrypted TGS tickets (`0x17`) for service accounts (Kerberoasting), crack weak passwords offline, and pivot laterally via SMB/PsExec/WMI. Responders must isolate touched hosts and rotate the compromised service account immediately (with strong 25+ char or gMSA passwords).
- **Explanation (ID)**: Penyerang memanen tiket TGS terenkripsi RC4 (`0x17`) untuk memecahkan sandi akun layanan secara luring (Kerberoasting), lalu bergerak lateral memakai SMB/PsExec. Tim wajib mengisolasi host terkait serta merotasi akun layanan yang bocor.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0045 — ransomware_ir | L4 (Evaluate / quantitative)

- **EN Stem**: Before deploying automated EDR containment, a SOC averaged 6.5 hours to detect lateral ransomware staging and 3.5 hours to manually locate and isolate affected servers (10.0 hours total exposure). After integrating automated EDR isolation playbooks, detection averages 0.5 hours and containment takes 0.25 hours (15 minutes). By what percentage did total exposure duration decrease?
- **ID Stem**: Sebelum menerapkan kontainmen EDR otomatis, SOC membutuhkan rata-rata 6,5 jam untuk mendeteksi tahap awal ransomware lateral dan 3,5 jam untuk melacak serta mengisolasi server terdampak secara manual (total paparan 10,0 jam). Setelah mengintegrasikan buku pedoman isolasi EDR otomatis, deteksi rata-rata 0,5 jam dan kontainmen 0,25 jam (15 menit). Berapa persentase penurunan total durasi paparan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Incident Response Metrics — Detection & Containment Timeliness | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 85.0% reduction (subtracting only manual containment hours) | **ID:** Penurunan 85,0% (hanya mengurangkan jam kontainmen manual)
  - _Rationale EN_: 85.0% miscalculates the combined detection + containment baseline ratio.
  - _Rationale ID_: 85,0% keliru menghitung rasio gabungan deteksi dan kontainmen awal.
- [KEY] `opt_1`: **EN:** 92.5% reduction (from 10.0 hours down to 0.75 hours) | **ID:** Penurunan 92,5% (dari 10,0 jam menjadi 0,75 jam)
  - _Rationale EN_: Correct: New total = 0.5 + 0.25 = 0.75 h; Reduction = ((10.0 - 0.75) / 10.0) * 100 = 92.5%.
  - _Rationale ID_: Benar: Total baru = 0,5 + 0,25 = 0,75 jam; Penurunan = ((10,0 - 0,75) / 10,0) * 100 = 92,5%.
- [   ] `opt_2`: **EN:** 95.0% reduction (considering detection improvement only) | **ID:** Penurunan 95,0% (hanya menghitung perbaikan deteksi)
  - _Rationale EN_: 95.0% omits the 0.25-hour containment step from total exposure.
  - _Rationale ID_: 95,0% mengabaikan langkah kontainmen 0,25 jam dari total durasi paparan.
- [   ] `opt_3`: **EN:** 75.0% reduction (using 2.5 hours post-automation exposure) | **ID:** Penurunan 75,0% (memakai paparan pasca-otomatisasi 2,5 jam)
  - _Rationale EN_: 0.5 + 0.25 equals 0.75 hours (45 minutes), not 2.5 hours.
  - _Rationale ID_: 0,5 + 0,25 sama dengan 0,75 jam (45 menit), bukan 2,5 jam.

- **Explanation (EN)**: Total exposure time combines Mean Time to Detect (MTTD) and Mean Time to Contain (MTTC). Dropping from 10.0 hours (6.5 + 3.5) to 0.75 hours (0.5 + 0.25) cuts total exposure by (9.25 / 10.0) * 100 = 92.5%.
- **Explanation (ID)**: Total waktu paparan menggabungkan MTTD dan MTTC. Penurunan dari 10,0 jam (6,5 + 3,5) menjadi 0,75 jam (0,5 + 0,25) memangkas total durasi paparan sebesar (9,25 / 10,0) * 100 = 92,5%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0046 — ransomware_ir | L5 (Synthesize / short_case)

- **EN Stem**: After a domain-wide ransomware breach where attackers compromised Domain Admin, an IT team restores VM snapshots taken 5 days before encryption and resets user passwords once—only for attackers to re-enter within 48 hours. Which recovery oversight allowed immediate re-compromise?
- **ID Stem**: Pasca pelanggaran ransomware lintas domain saat penyerang menguasai Domain Admin, tim TI memulihkan snapshot VM 5 hari sebelum enkripsi dan mereset sandi pengguna satu kali—namun penyerang masuk kembali dalam 48 jam. Kelalaian pemulihan mana yang memicu kompromi ulang segera ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Eradication & Recovery — Eliminating Dormant Access & Re-Infection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Leaving EDR agents installed and updated inside the restored clean gold virtual machine images. | **ID:** Membiarkan agen EDR terpasang dan terbarui di dalam citra VM emas bersih yang dipulihkan.
  - _Rationale EN_: Having active, updated EDR inside restored images helps detect any residual sleeper activity.
  - _Rationale ID_: Keberadaan agen EDR terbarui di citra pulihan justru membantu mendeteksi sisa aktivitas berbahaya.
- [   ] `opt_1`: **EN:** Restoring the Domain Controllers inside a quarantined recovery VLAN before reconnecting user subnets. | **ID:** Memulihkan Pengendali Domain di dalam VLAN pemulihan terkarantina sebelum menyambungkan kembali subnet pengguna.
  - _Rationale EN_: Staging restores in a quarantined recovery VLAN is best practice; skipping clean verification causes re-infection.
  - _Rationale ID_: Memulihkan di VLAN karantina adalah praktik terbaik; yang keliru adalah tidak membersihkan tiket dan backdoor.
- [KEY] `opt_2`: **EN:** Skipped double `KRBTGT` reset and left pre-staged backdoors in 5-day snapshots. | **ID:** Melewatkan reset ganda `KRBTGT` dan menyisakan backdoor pada snapshot 5 hari.
  - _Rationale EN_: Correct: Dwell time often precedes encryption by days/weeks, so snapshots may hold persistence and unrotated KRBTGT keeps forged TGTs valid.
  - _Rationale ID_: Benar: Waktu diam sering mendahului enkripsi sehingga snapshot lama mungkin memuat backdoor dan KRBTGT tak terotasi menjaga Golden Ticket tetap sah.
- [   ] `opt_3`: **EN:** Using AES-256 encryption on the offline backup tape vault rather than plaintext tape storage. | **ID:** Memakai enkripsi AES-256 pada brankas pita cadangan luring alih-alih penyimpanan tanpa enkripsi.
  - _Rationale EN_: Encrypting offline backup tapes protects confidentiality and does not introduce Active Directory re-infection.
  - _Rationale ID_: Mengenkripsi pita cadangan luring menjaga kerahasiaan data dan tidak menyebabkan infeksi ulang AD.

- **Explanation (EN)**: Because attackers often dwell for days or weeks before triggering encryption, 5-day-old snapshots may already contain web shells or scheduled tasks, and stolen Domain Admin credentials let them forge Golden Tickets until `KRBTGT` is rotated twice.
- **Explanation (ID)**: Karena penyerang sering bersembunyi berhari-hari sebelum enkripsi, snapshot lama berisiko masih menyimpan backdoor dan kredensial Domain Admin memungkinkan pemalsuan Golden Ticket sampai akun `KRBTGT` dirotasi dua kali.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0047 — ransomware_ir | L3 (Analyze / situational_judgment)

- **EN Stem**: A company restores 100% of encrypted servers cleanly from immutable backups within 18 hours and prepares to close the ransomware ticket without external reporting. Before closing, what telemetry check must the IR team complete to verify whether double-extortion data theft occurred?
- **ID Stem**: Sebuah perusahaan memulihkan 100% server terenkripsi secara bersih dari cadangan tak terubah dalam 18 jam dan bersiap menutup tiket ransomware tanpa pelaporan eksternal. Sebelum menutup, pemeriksaan telemetri apa yang wajib dituntaskan tim IR untuk memastikan ada tidaknya pencurian data pemerasan ganda?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Post-Incident Impact Assessment — Exfiltration & Notification Scope | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Check solely whether any `.locked` files remain visible inside user Desktop folders after VM restore. | **ID:** Periksa semata-mata apakah masih ada berkas `.locked` yang terlihat di folder Desktop pengguna pasca-pemulihan VM.
  - _Rationale EN_: Cleanly restored VMs show zero `.locked` files regardless of how many gigabytes were stolen days earlier.
  - _Rationale ID_: VM yang dipulihkan bersih tidak akan menampilkan berkas `.locked` meski puluhan gigabyte data sempat dicuri sebelumnya.
- [   ] `opt_1`: **EN:** Verify that every restored workstation screen displays the corporate wallpaper rather than the ransom note. | **ID:** Pastikan layar setiap stasiun kerja yang dipulihkan menampilkan gambar latar perusahaan, bukan catatan tebusan.
  - _Rationale EN_: Visual desktop appearance gives zero evidence about pre-encryption outbound network exfiltration.
  - _Rationale ID_: Tampilan visual desktop sama sekali tidak memberi bukti tentang eksfiltrasi jaringan sebelum enkripsi.
- [   ] `opt_2`: **EN:** Delete older firewall NetFlow logs immediately so restored network interfaces start with clean counters. | **ID:** Hapus log NetFlow firewall lama seketika agar antarmuka jaringan pulihan mulai dengan pencacah bersih.
  - _Rationale EN_: Purging historical NetFlow logs destroys the exact evidence needed to prove or rule out exfiltration.
  - _Rationale ID_: Menghapus log NetFlow lama justru memusnahkan bukti utama untuk menguji ada tidaknya kebocoran data.
- [KEY] `opt_3`: **EN:** Audit outbound proxy/NetFlow spikes, `rclone` runs, and pre-encryption archives. | **ID:** Audit lonjakan proxy/NetFlow keluar, eksekusi `rclone`, dan arsip pra-enkripsi.
  - _Rationale EN_: Correct: Confirming whether PII or trade secrets left the perimeter dictates legal/regulatory data breach notifications even when backups succeed.
  - _Rationale ID_: Benar: Kepastian apakah data sensitif keluar dari perimeter menentukan kewajiban notifikasi pelanggaran regulasi meski pemulihan berhasil.

- **Explanation (EN)**: Modern ransomware routinely pairs encryption with data exfiltration ("double extortion"). Even with 100% backup recovery, IR teams must audit pre-encryption staging (`.7z`/`.rar`), `rclone`/Mega activity, and egress spikes to assess legal breach duties.
- **Explanation (ID)**: Ransomware modern lazim menggabungkan enkripsi dan pencurian data (pemerasan ganda). Meski cadangan pulih 100%, tim IR wajib mengaudit pengarsipan awal, alat sinkronisasi keluar, dan lonjakan egress untuk menilai dampak kebocoran data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0048 — ransomware_ir | L4 (Evaluate / situational_judgment)

- **EN Stem**: While investigating an active workstation compromise, a responder proposes logging onto the infected machine via interactive RDP using a Domain Admin account to inspect Task Scheduler manually. Why is interactive Domain Admin logon to a compromised host dangerous, and what alternative is safer?
- **ID Stem**: Saat menginvestigasi kompromi stasiun kerja aktif, seorang petugas mengusulkan masuk ke mesin terinfeksi melalui RDP interaktif memakai akun Domain Admin untuk memeriksa Task Scheduler secara manual. Mengapa logon interaktif Domain Admin ke host terkompromi berbahaya, dan alternatif apa yang lebih aman?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Containment Hygiene — Protecting Administrative Credentials | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Interactive logon leaks Domain Admin hashes in LSASS; use EDR live response. | **ID:** Logon interaktif membocorkan hash Domain Admin di LSASS; pakai live response EDR.
  - _Rationale EN_: Correct: EDR remote shell runs as the local agent without injecting Domain Admin credentials into compromised host memory.
  - _Rationale ID_: Benar: Shell jarak jauh EDR berjalan melalui agen lokal tanpa menyuntikkan kredensial Domain Admin ke memori host terinfeksi.
- [   ] `opt_1`: **EN:** RDP automatically clears local Windows Event Logs upon logon, erasing all ransomware timestamps. | **ID:** RDP otomatis menghapus Log Peristiwa Windows lokal saat logon sehingga seluruh cap waktu ransomware lenyap.
  - _Rationale EN_: RDP does not wipe Windows Event Logs; the acute hazard is exposing high-tier credentials inside compromised RAM.
  - _Rationale ID_: RDP tidak menghapus log peristiwa; bahaya utamanya adalah kebocoran kredensial puncak ke dalam RAM terinfeksi.
- [   ] `opt_2`: **EN:** Domain Admin RDP sessions disable Windows Defender real-time scanning across the entire Active Directory forest. | **ID:** Sesi RDP Domain Admin menonaktifkan pemindaian real-time Windows Defender di seluruh forest Active Directory.
  - _Rationale EN_: An RDP session does not globally disable AV across the forest, though stolen credentials let attackers do so later.
  - _Rationale ID_: Sesi RDP tidak otomatis mematikan AV satu forest, melainkan membocorkan kredensial yang kelak dipakai penyerang.
- [   ] `opt_3`: **EN:** Using Domain Admin over RDP encrypts the local C: drive with the responder’s personal EFS certificate. | **ID:** Memakai Domain Admin lewat RDP mengenkripsi drive C: lokal dengan sertifikat EFS pribadi milik petugas.
  - _Rationale EN_: Interactive RDP does not trigger automatic EFS volume encryption.
  - _Rationale ID_: Logon RDP interaktif tidak otomatis memicu enkripsi EFS pada drive lokal.

- **Explanation (EN)**: Authenticating interactively with privileged domain accounts onto an infected machine leaves NTLM/Kerberos secrets in memory where active malware can harvest them and escalate domain-wide. Use cloud EDR live-response consoles or unique per-host LAPS passwords instead.
- **Explanation (ID)**: Masuk secara interaktif memakai akun domain berhak tinggi ke mesin terinfeksi meninggalkan token NTLM/Kerberos di memori untuk dipanen malware. Gunakan konsol live-response EDR atau kredensial LAPS unik per host.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0049 — ransomware_ir | L2 (Synthesize / conceptual)

- **EN Stem**: Following successful eradication of a ransomware incident that began via an unmonitored macro launcher and spread via local admin reuse, what characterizes a mature NIST SP 800-61 post-incident Lessons Learned closure?
- **ID Stem**: Usai pemberantasan sukses insiden ransomware yang bermula dari peluncur makro tak terpantau dan menyebar lewat pemakaian ulang admin lokal, apa ciri penutupan Pelajaran yang Dipetik pasca-insiden NIST SP 800-61 yang matang?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Post-Incident Activity — Lessons Learned & Control Hardening | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deleting all local security rules that triggered during the attack so future reports appear cleaner. | **ID:** Menghapus semua aturan keamanan lokal yang sempat berbunyi saat serangan agar laporan mendatang tampak lebih bersih.
  - _Rationale EN_: Suppressing triggered detections hides real threat visibility rather than improving defensive coverage.
  - _Rationale ID_: Menghapus deteksi yang berbunyi justru membutakan visibilitas ancaman nyata.
- [KEY] `opt_1`: **EN:** Turn observed TTPs into Sigma/EDR rules, enforce ASR/LAPS, and purple-team test. | **ID:** Ubah TTP menjadi aturan Sigma/EDR, tegakkan ASR/LAPS, dan uji purple-team.
  - _Rationale EN_: Correct: Closing root-cause gaps (macro ASR + LAPS) and testing new detections ensures the same attack chain cannot succeed again.
  - _Rationale ID_: Benar: Menutup celah akar (ASR makro + LAPS) serta menguji ulang deteksi memastikan rantai serangan serupa gagal di masa depan.
- [   ] `opt_2`: **EN:** Publishing only the attacker’s temporary IP addresses in an executive PDF while leaving endpoint policies untouched. | **ID:** Hanya menerbitkan alamat IP sementara penyerang dalam PDF eksekutif sembari membiarkan kebijakan endpoint tak berubah.
  - _Rationale EN_: Leaving root-cause gaps unaddressed guarantees vulnerability to the next campaign using fresh IPs.
  - _Rationale ID_: Membiarkan celah akar tetap terbuka memastikan kerentanan berulang pada kampanye berikutnya dengan IP baru.
- [   ] `opt_3`: **EN:** Archiving all EDR process trees permanently offline without updating detection engineering backlogs. | **ID:** Mengarsipkan seluruh pohon proses EDR secara luring permanen tanpa memperbarui backlog rekayasa deteksi.
  - _Rationale EN_: Failing to feed confirmed TTPs back into detection engineering wastes the hardest-won telemetry from the breach.
  - _Rationale ID_: Tidak memasukkan TTP nyata ke rekayasa deteksi menyia-nyiakan pelajaran paling bernilai dari insiden.

- **Explanation (EN)**: NIST SP 800-61 Rev. 2 emphasizes turning every incident into measurable resilience: translating attacker TTPs into durable behavioral detections, closing privilege/hardening gaps, and re-testing via purple-team validation.
- **Explanation (ID)**: NIST SP 800-61 Rev. 2 menekankan pengubahan tiap insiden menjadi peningkatan ketahanan nyata: menerjemahkan TTP ke deteksi perilaku baru, menutup celah hak akses, dan memverifikasi ulang dengan simulasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ANTIVIRUS-EDR-0050 — ransomware_ir | L5 (Synthesize / short_case)

- **EN Stem**: Ransomware begins encrypting 14 Windows servers and 60 workstations inside a manufacturing plant. Which end-to-end incident orchestration sequence minimizes blast radius, preserves evidence, and ensures clean restoration?
- **ID Stem**: Ransomware mulai mengenkripsi 14 server Windows dan 60 stasiun kerja di sebuah pabrik manufaktur. Urutan orkestrasi insiden ujung-ke-ujung mana yang meminimalkan radius ledakan, menjaga bukti, dan memastikan pemulihan bersih?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Coordinated Incident Handling — Containment Through Clean Recovery | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Format the immutable offline backup storage first to make room for cloning infected workstation disks onto tape. | **ID:** Format penyimpanan cadangan luring tak terubah lebih dulu guna memberi ruang menyalin disk stasiun kerja terinfeksi ke pita.
  - _Rationale EN_: Destroying clean immutable backups eliminates the organization’s guaranteed clean recovery anchor.
  - _Rationale ID_: Menghapus cadangan luring bersih memusnahkan jangkar pemulihan paling aman milik organisasi.
- [   ] `opt_1`: **EN:** Uninstall EDR sensors across unaffected plant servers to avoid CPU contention during emergency file copies. | **ID:** Copot sensor EDR di seluruh server pabrik yang belum terkena agar tidak membebani CPU saat penyalinan berkas darurat.
  - _Rationale EN_: Removing EDR from clean servers blinds defenders precisely while lateral movement is actively probing.
  - _Rationale ID_: Mencopot EDR dari server bersih membutakan pertahanan tepat ketika pergerakan lateral sedang mengintai.
- [KEY] `opt_2`: **EN:** Isolate via EDR, dump RAM/logs, rotate AD keys, rebuild OS, and restore WORM. | **ID:** Isolasi via EDR, ambil RAM/log, putar kunci AD, bangun ulang OS, pulihkan WORM.
  - _Rationale EN_: Correct: Immediate EDR containment halts spread while preserving RAM, identity rotation prevents re-entry, and clean OS rebuilds + immutable restores ensure integrity.
  - _Rationale ID_: Benar: Isolasi EDR cepat menahan penyebaran sembari menjaga RAM, rotasi identitas menutup akses ulang, dan bangun ulang bersih menjamin integritas.
- [   ] `opt_3`: **EN:** Unlock all servers immediately, decrypt files in place on infected OS disks, and reconnect to the plant LAN without password resets. | **ID:** Buka kunci semua server segera, dekripsi berkas langsung di disk OS terinfeksi, dan sambung ulang ke LAN pabrik tanpa reset sandi.
  - _Rationale EN_: Running production workloads on un-rebuilt compromised OS disks without credential rotation invites immediate re-encryption.
  - _Rationale ID_: Menjalankan produksi di disk OS terinfeksi tanpa bangun ulang maupun rotasi sandi mengundang enkripsi ulang seketika.

- **Explanation (EN)**: Effective enterprise ransomware orchestration follows strict phase discipline: contain spread (EDR isolation + segment blocks), preserve volatile evidence, eradicate persistence and rotate compromised identity secrets, rebuild OS disks from verified clean images, and restore verified immutable backups.
- **Explanation (ID)**: Orkestrasi ransomware tingkat perusahaan mengikuti disiplin fase ketat: tahan penyebaran (isolasi EDR), amankan bukti volatil, bersihkan persistensi dan rotasi kredensial, bangun ulang OS dari citra bersih, lalu pulihkan data dari cadangan tak terubah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

