# SME Offline Review Sheet — EXCEL-SQL-MODELING (v1.2.0)

- **Generated**: `2026-12-24T06:16:57.035Z`
- **Package Version**: `v1.2.0`
- **Package SHA-256**: `6a27694ab0df4b4c87efa961aca0b4d0d83f3b7119863ad181ec0fa164e64ed7`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## EXCEL-SQL-MODELING-0001 — ex_formulas | L2 (Apply / conceptual)

- **EN Stem**: A sales operations analyst needs to assign a commission percentage from an unsorted lookup table listing minimum revenue thresholds (0, 50,000, 120,000, 250,000) to exact deal values such as 84,500. Which XLOOKUP configuration handles this reliably without requiring the table to be sorted ascending?
- **ID Stem**: Seorang analis operasi penjualan perlu menentukan persentase komisi dari tabel referensi yang belum diurutkan berisi ambang pendapatan minimum (0, 50.000, 120.000, 250.000) untuk nilai transaksi seperti 84.500. Konfigurasi XLOOKUP mana yang menanganinya secara akurat tanpa mewajibkan pengurutan menaik?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Lookup & Reference Functions — XLOOKUP match_mode | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Set match_mode to 1 (exact match or next larger item) inside XLOOKUP. | **ID:** Atur match_mode menjadi 1 (cocok persis atau nilai lebih besar berikutnya) di dalam XLOOKUP.
  - _Rationale EN_: match_mode = 1 steps upward to the 120,000 tier for an 84,500 deal, overpaying commission.
  - _Rationale ID_: match_mode = 1 naik ke ambang 120.000 untuk transaksi 84.500 sehingga komisi terlalu tinggi.
- [   ] `opt_1`: **EN:** Omit match_mode so XLOOKUP defaults to approximate VLOOKUP matching behavior. | **ID:** Kosongkan match_mode agar XLOOKUP otomatis memakai pencocokan perkiraan seperti VLOOKUP.
  - _Rationale EN_: Unlike VLOOKUP, XLOOKUP defaults match_mode to 0 (exact match), returning #N/A for 84,500.
  - _Rationale ID_: Berbeda dari VLOOKUP, nilai bawaan match_mode pada XLOOKUP adalah 0 (kecocokan persis) sehingga mengembalikan #N/A.
- [   ] `opt_2`: **EN:** Set search_mode to 2 (binary search ascending) while leaving match_mode at 0. | **ID:** Atur search_mode ke 2 (pencarian biner menaik) sambil membiarkan match_mode tetap 0.
  - _Rationale EN_: search_mode = 2 requires ascending sorted data and match_mode = 0 still rejects non-exact values with #N/A.
  - _Rationale ID_: search_mode = 2 mewajibkan data terurut menaik dan match_mode = 0 tetap menolak nilai non-persis dengan #N/A.
- [KEY] `opt_3`: **EN:** Set match_mode to -1 (exact match or next smaller item) inside XLOOKUP. | **ID:** Atur match_mode ke -1 (cocok persis atau nilai lebih kecil terdekat) di XLOOKUP.
  - _Rationale EN_: Correct: match_mode = -1 finds exact matches or steps down to the next smaller bracket threshold regardless of table sort order.
  - _Rationale ID_: Benar: match_mode = -1 mencari kecocokan persis atau turun ke ambang batas lebih kecil terdekat tanpa bergantung urutan tabel.

- **Explanation (EN)**: Unlike VLOOKUP (which defaults to TRUE approximate match and fails silently on unsorted tables), XLOOKUP defaults to exact match (0) and uses match_mode = -1 to find the exact value or next smaller threshold even on unsorted ranges.
- **Explanation (ID)**: Berbeda dari VLOOKUP yang bawaannya perkiraan dan rusak jika tabel tidak urut, XLOOKUP bawaannya mencari kecocokan persis (0) dan menggunakan match_mode = -1 untuk turun ke ambang lebih kecil terdekat meski tabel belum diurutkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0002 — ex_formulas | L2 (Apply / situational_judgment)

- **EN Stem**: An import cost workbook appends weekly supplier price revisions chronologically to the bottom of a ledger table without removing historical rows. Standard VLOOKUP keeps returning the outdated initial price at the top. Which XLOOKUP argument pulls the newest revision for each SKU?
- **ID Stem**: Sebuah buku kerja biaya impor menambahkan revisi harga pemasok mingguan secara kronologis ke bagian bawah tabel tanpa menghapus baris historis. VLOOKUP standar terus mengambil harga awal yang usang di baris atas. Argumen XLOOKUP mana yang menarik revisi terbaru untuk tiap SKU?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Lookup & Reference Functions — XLOOKUP search_mode | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Pass -1 as the sixth argument (search_mode) so XLOOKUP searches from last to first. | **ID:** Isi argumen keenam (search_mode) dengan -1 agar XLOOKUP memindai dari bawah ke atas.
  - _Rationale EN_: Correct: search_mode = -1 scans bottom-up and returns the last matching occurrence in the appended table.
  - _Rationale ID_: Benar: search_mode = -1 memindai dari bawah ke atas sehingga langsung mengembalikan baris cocok paling akhir.
- [   ] `opt_1`: **EN:** Pass 2 as the fifth argument (match_mode) to enable wildcard reverse matching. | **ID:** Isi argumen kelima (match_mode) dengan 2 untuk mengaktifkan pencocokan terbalik wildcard.
  - _Rationale EN_: match_mode = 2 enables wildcard characters (* and ?) while still scanning top-to-bottom.
  - _Rationale ID_: match_mode = 2 mengaktifkan karakter wildcard (* dan ?) tetapi tetap memindai dari atas ke bawah.
- [   ] `opt_2`: **EN:** Wrap XLOOKUP inside INDEX(..., 0) to invert row evaluation order dynamically. | **ID:** Bungkus XLOOKUP di dalam INDEX(..., 0) untuk membalik urutan evaluasi baris secara dinamis.
  - _Rationale EN_: INDEX(..., 0) returns whole row/column slices rather than reversing XLOOKUP scan direction.
  - _Rationale ID_: INDEX(..., 0) mengambil seluruh irisan baris/kolom, bukan membalik arah pencarian XLOOKUP.
- [   ] `opt_3`: **EN:** Use search_mode = -2 (binary search descending) on an unsorted append-only ledger. | **ID:** Gunakan search_mode = -2 (pencarian biner menurun) pada buku besar tambahan yang belum diurutkan.
  - _Rationale EN_: Binary search (-2) requires the lookup array to be sorted in descending order and gives corrupt matches on unsorted SKU logs.
  - _Rationale ID_: Pencarian biner (-2) mensyaratkan kolom pencarian terurut menurun dan menghasilkan kecocokan salah pada log SKU tak terurut.

- **Explanation (EN)**: In XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode]), setting search_mode = -1 performs a linear reverse search from bottom to top, retrieving the latest appended entry cleanly.
- **Explanation (ID)**: Pada XLOOKUP, mengisi argumen keenam search_mode dengan -1 menjalankan pencarian linear dari bawah ke atas sehingga entri revisi terbaru langsung ditemukan tanpa menyortir ulang tabel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0003 — ex_formulas | L3 (Analyze / analytical)

- **EN Stem**: Whenever finance inserts a mid-year column into a multi-region quarterly budget matrix, legacy VLOOKUP formulas with hardcoded column index numbers silently return the wrong quarter’s figures. Which formula pattern remains immune to inserted columns and rows?
- **ID Stem**: Setiap kali tim keuangan menyisipkan kolom baru di tengah matriks anggaran kuartalan lintas wilayah, rumus VLOOKUP lama dengan angka indeks kolom statis diam-diam mengembalikan angka kuartal yang keliru. Pola rumus mana yang kebal terhadap penyisipan kolom maupun baris?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Lookup & Reference Functions — Two-Way INDEX/MATCH | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** OFFSET(BudgetGrid, 1, 3) wrapped inside SUMIFS to anchor the third quarter dynamically. | **ID:** OFFSET(BudgetGrid, 1, 3) yang dibungkus SUMIFS untuk mengunci kuartal ketiga secara dinamis.
  - _Rationale EN_: OFFSET with fixed integers (1, 3) breaks identically when rows or columns are inserted and adds volatile recalculation overhead.
  - _Rationale ID_: OFFSET dengan angka tetap (1, 3) tetap bergeser salah saat kolom disisipkan sekaligus bersifat volatil.
- [KEY] `opt_1`: **EN:** INDEX(BudgetGrid, MATCH(RegionCell, RegionHeaders, 0), MATCH(QuarterCell, QuarterHeaders, 0)). | **ID:** INDEX(BudgetGrid, MATCH(RegionCell, RegionHeaders, 0), MATCH(QuarterCell, QuarterHeaders, 0)).
  - _Rationale EN_: Correct: Both row and column positions are resolved dynamically by matching header labels rather than hardcoded column offsets.
  - _Rationale ID_: Benar: Posisi baris maupun kolom ditentukan secara dinamis dari nama tajuk sehingga penyisipan kolom tidak merusak referensi.
- [   ] `opt_2`: **EN:** VLOOKUP(RegionCell, BudgetTable, COLUMN(D1), FALSE) so the column offset adjusts automatically. | **ID:** VLOOKUP(RegionCell, BudgetTable, COLUMN(D1), FALSE) agar angka indeks kolom otomatis menyesuaikan.
  - _Rationale EN_: COLUMN(D1) tracks sheet column D rather than the moving Quarter header inside the table.
  - _Rationale ID_: COLUMN(D1) hanya melacak posisi huruf kolom D di lembar kerja, bukan pergeseran judul kuartal yang dicari.
- [   ] `opt_3`: **EN:** HLOOKUP(QuarterCell, BudgetTable, 2, TRUE) paired with absolute column locks. | **ID:** HLOOKUP(QuarterCell, BudgetTable, 2, TRUE) yang dipasangkan dengan penguncian kolom absolut.
  - _Rationale EN_: Hardcoding row 2 fails for any region below row 2 and TRUE approximate match risks wrong quarter hits.
  - _Rationale ID_: Angka baris statis 2 gagal untuk wilayah lain dan pencocokan perkiraan TRUE berisiko menarik kuartal yang salah.

- **Explanation (EN)**: Replacing static column numbers with two-way INDEX/MATCH (or nested XLOOKUP) resolves both the row index and column index from header names, surviving row or column insertions without silent drift.
- **Explanation (ID)**: Mengganti angka indeks kolom statis dengan INDEX/MATCH dua arah (atau XLOOKUP bersarang) mencari posisi baris dan kolom berdasarkan judulnya sehingga tetap akurat walau kolom atau baris disisipkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0004 — ex_formulas | L1 (Understand / conceptual)

- **EN Stem**: A pricing model contains thousands of rows repeating the formula =IF(XLOOKUP(...)>1000, XLOOKUP(...)*0.9, XLOOKUP(...)), causing sluggish recalculation. How does refactoring with Excel’s LET function solve both readability and compute overhead?
- **ID Stem**: Sebuah model penetapan harga memiliki ribuan baris yang mengulang rumus =IF(XLOOKUP(...)>1000, XLOOKUP(...)*0.9, XLOOKUP(...)), sehingga kalkulasi ulang berjalan lambat. Bagaimana refaktor memakai fungsi LET Excel mengatasi keterbacaan sekaligus beban komputasi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Logical & Functional Modeling — LET Function | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** LET converts volatile functions like INDIRECT into non-volatile static values until manual F9 refresh. | **ID:** LET mengubah fungsi volatil seperti INDIRECT menjadi nilai statis non-volatil sampai tombol F9 ditekan manual.
  - _Rationale EN_: LET does not disable recalculation volatility of functions like INDIRECT or TODAY; it prevents redundant sub-expression calls.
  - _Rationale ID_: LET tidak menghilangkan sifat volatil fungsi seperti INDIRECT atau TODAY; manfaatnya adalah mencegah evaluasi ulang sub-ekspresi.
- [   ] `opt_1`: **EN:** LET delegates formula execution from Excel’s calculation engine to Power Query M background threads. | **ID:** LET mendelegasikan eksekusi rumus dari mesin kalkulasi Excel ke thread latar belakang Power Query M.
  - _Rationale EN_: LET executes natively inside Excel’s worksheet calculation engine, completely independent of Power Query.
  - _Rationale ID_: LET berjalan langsung di mesin kalkulasi lembar kerja Excel tanpa melibatkan Power Query.
- [KEY] `opt_2`: **EN:** LET binds XLOOKUP once to a local variable and reuses that stored result across branches. | **ID:** LET mengikat hasil XLOOKUP sekali ke variabel lokal lalu memakai ulang nilai tersebut di tiap cabang.
  - _Rationale EN_: Correct: Variables declared in LET are evaluated once per formula invocation and scoped locally to that cell.
  - _Rationale ID_: Benar: Variabel yang didefinisikan di LET hanya dievaluasi satu kali per sel dan berlaku lokal di dalam rumus tersebut.
- [   ] `opt_3`: **EN:** LET turns XLOOKUP into a persistent workbook-wide global constant shared automatically across every worksheet. | **ID:** LET mengubah hasil XLOOKUP menjadi konstanta global persisten yang otomatis dibagikan ke seluruh lembar kerja.
  - _Rationale EN_: LET names are strictly local to the single formula cell where LET is written, not global Name Manager constants.
  - _Rationale ID_: Nama variabel LET hanya berlaku lokal di sel tempat rumus tersebut ditulis, bukan variabel global Name Manager.

- **Explanation (EN)**: The LET function binds intermediate expressions to readable local names inside a single formula, ensuring an expensive lookup or FILTER runs once rather than multiple times per cell.
- **Explanation (ID)**: Fungsi LET mengikat ekspresi perantara ke nama lokal yang jelas di dalam satu rumus, sehingga pencarian berat seperti XLOOKUP cukup dievaluasi satu kali per sel alih-alih berulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0005 — ex_formulas | L2 (Apply / analytical)

- **EN Stem**: Cash inflows spill dynamically into range C5# (varying between 10 and 60 rows monthly). The FP&A modeler wants one spill formula in D5 that emits the running cumulative balance at every row without dragging formulas down. Which LAMBDA helper function fits this requirement?
- **ID Stem**: Arus kas masuk tumpah (spill) secara dinamis ke rentang C5# (bervariasi 10 hingga 60 baris per bulan). Pemodel FP&A menginginkan satu rumus spill di sel D5 yang menghasilkan saldo berjalan kumulatif di setiap baris tanpa menyeret rumus ke bawah. Fungsi pembantu LAMBDA mana yang tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Dynamic Arrays & LAMBDA Helpers — SCAN vs REDUCE | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** REDUCE(0, C5#, LAMBDA(acc, x, acc + x)), which spills every running row balance down column D. | **ID:** REDUCE(0, C5#, LAMBDA(acc, x, acc + x)), yang menumpahkan saldo berjalan tiap baris ke bawah kolom D.
  - _Rationale EN_: REDUCE returns only the single final accumulated value, not the row-by-row running progression.
  - _Rationale ID_: REDUCE hanya mengembalikan satu angka akumulasi akhir, bukan deretan saldo berjalan tiap baris.
- [   ] `opt_1`: **EN:** MAP(C5#, LAMBDA(x, SUM(C5#))) because MAP retains state from the previous row automatically. | **ID:** MAP(C5#, LAMBDA(x, SUM(C5#))) karena MAP otomatis menyimpan status dari baris sebelumnya.
  - _Rationale EN_: MAP evaluates each element independently with no accumulator state, and SUM(C5#) yields the grand total on every row.
  - _Rationale ID_: MAP memproses tiap elemen secara independen tanpa akumulator, dan SUM(C5#) menghasilkan total akhir yang sama di semua baris.
- [   ] `opt_2`: **EN:** BYCOL(C5#, LAMBDA(col, SUM(col))) to convert vertical rows into horizontal running balances. | **ID:** BYCOL(C5#, LAMBDA(col, SUM(col))) untuk mengubah baris vertikal menjadi saldo berjalan horizontal.
  - _Rationale EN_: BYCOL collapses each entire column into one single total rather than computing a row-wise cumulative balance.
  - _Rationale ID_: BYCOL merangkum seluruh kolom menjadi satu angka total, bukan menghitung saldo kumulatif baris demi baris.
- [KEY] `opt_3`: **EN:** SCAN(0, C5#, LAMBDA(acc, x, acc + x)) to spill every cumulative step. | **ID:** SCAN(0, C5#, LAMBDA(acc, x, acc + x)) untuk menumpahkan tiap langkah kumulatif.
  - _Rationale EN_: Correct: SCAN accumulates across an array and outputs every intermediate accumulator step as a dynamic spill array.
  - _Rationale ID_: Benar: SCAN mengakumulasi nilai sepanjang array dan mengeluarkan setiap langkah perantara sebagai array spill dinamis.

- **Explanation (EN)**: Both SCAN and REDUCE fold an array using a LAMBDA accumulator, but REDUCE outputs only the final scalar result whereas SCAN outputs the entire array of intermediate running values—making SCAN ideal for dynamic-array running totals.
- **Explanation (ID)**: Baik SCAN maupun REDUCE melipat array memakai akumulator LAMBDA, namun REDUCE hanya mengeluarkan satu hasil akhir sedangkan SCAN mengeluarkan seluruh nilai perantara tiap langkah sebagai array spill.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0006 — ex_formulas | L3 (Analyze / situational_judgment)

- **EN Stem**: An analyst enters =UNIQUE(tblTransactions[Customer]) inside cell F2 of a formatted Excel Table named tblSummary to create a dynamic customer list, yet F2 immediately displays #SPILL! even though F3:F100 are completely blank. Why does #SPILL! occur?
- **ID Stem**: Seorang analis mengetikkan =UNIQUE(tblTransactions[Customer]) di dalam sel F2 pada Tabel Excel terformat bernama tblSummary untuk membuat daftar pelanggan dinamis, namun F2 langsung menampilkan #SPILL! meskipun F3:F100 tampak kosong. Mengapa #SPILL! terjadi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Dynamic Arrays — #SPILL! Causes & Excel Tables | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Excel Tables block spill arrays; place the formula in standard cells outside tblSummary. | **ID:** Tabel Excel melarang array spill; pindahkan rumus ke sel biasa di luar tblSummary.
  - _Rationale EN_: Correct: Structured Excel Tables do not allow multi-cell spill formulas inside table columns, raising #SPILL! immediately.
  - _Rationale ID_: Benar: Tabel Excel terstruktur tidak mendukung rumus yang tumpah ke banyak baris di dalam kolom tabel sehingga muncul #SPILL!.
- [   ] `opt_1`: **EN:** UNIQUE requires wrapping inside CTRL+SHIFT+ENTER legacy CSE braces before Excel 365 can evaluate it. | **ID:** UNIQUE harus dibungkus kurung kurawal CSE lama lewat CTRL+SHIFT+ENTER sebelum Excel 365 dapat mengeksekusinya.
  - _Rationale EN_: Microsoft 365 dynamic arrays spill automatically without CSE braces; CSE is never needed for UNIQUE.
  - _Rationale ID_: Array dinamis Microsoft 365 menumpahkan hasil otomatis tanpa CSE.
- [   ] `opt_2`: **EN:** tblTransactions contains duplicate customer names, and UNIQUE raises #SPILL! whenever input duplicates exceed two. | **ID:** tblTransactions memiliki nama pelanggan ganda, dan UNIQUE memunculkan #SPILL! bila duplikat melebihi dua.
  - _Rationale EN_: Removing duplicates is the exact job of UNIQUE; duplicates never cause #SPILL!.
  - _Rationale ID_: Menghapus duplikat adalah tugas utama UNIQUE dan tidak pernah memicu #SPILL!.
- [   ] `opt_3`: **EN:** The workbook needs Iterative Calculation enabled under File > Options before UNIQUE can scan tables. | **ID:** Buku kerja perlu mengaktifkan Iterative Calculation di File > Options agar UNIQUE dapat memindai tabel.
  - _Rationale EN_: Iterative Calculation resolves intentional circular references and has no connection to #SPILL! inside Excel Tables.
  - _Rationale ID_: Iterative Calculation dipakai untuk referensi melingkar dan tidak berkaitan dengan galat #SPILL! di dalam Tabel Excel.

- **Explanation (EN)**: Spilled dynamic array formulas (such as UNIQUE, FILTER, and SORT) cannot reside inside an Excel structured Table because Table columns enforce single-row formula semantics. Moving the formula to an unobstructed worksheet range outside the Table resolves #SPILL!.
- **Explanation (ID)**: Rumus array dinamis seperti UNIQUE, FILTER, dan SORT tidak bisa ditempatkan di dalam kolom Tabel Excel terstruktur karena struktur Tabel mewajibkan satu nilai per sel baris. Pindahkan rumus ke area sel biasa di luar Tabel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0007 — ex_formulas | L2 (Apply / analytical)

- **EN Stem**: An analyst wants Excel’s FILTER function to return rows from tblDeals where Region equals "West" AND Status is either "Won" or "Pending". Using AND() and OR() inside FILTER fails because those functions collapse arrays into a single TRUE/FALSE. Which include expression evaluates element-by-element correctly?
- **ID Stem**: Seorang analis ingin fungsi FILTER Excel mengembalikan baris dari tblDeals dengan Region bernilai "West" DAN Status bernilai "Won" atau "Pending". Memakai AND() dan OR() di dalam FILTER gagal karena fungsi tersebut meringkas array menjadi satu nilai TRUE/FALSE. Ekspresi syarat mana yang mengevaluasi baris demi baris secara tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Dynamic Arrays — FILTER Boolean Logic (* and +) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** FILTER(tblDeals, IFS(tblDeals[Region]="West", tblDeals[Status]="Won", TRUE, tblDeals[Status]="Pending")) | **ID:** FILTER(tblDeals, IFS(tblDeals[Region]="West", tblDeals[Status]="Won", TRUE, tblDeals[Status]="Pending"))
  - _Rationale EN_: That IFS logic checks Won only for West and accepts Pending for all non-West regions.
  - _Rationale ID_: Logika IFS tersebut hanya mengecek Won untuk West dan meloloskan Pending untuk semua wilayah lain.
- [KEY] `opt_1`: **EN:** (tblDeals[Region]="West") * ((tblDeals[Status]="Won") + (tblDeals[Status]="Pending")) | **ID:** (tblDeals[Region]="West") * ((tblDeals[Status]="Won") + (tblDeals[Status]="Pending"))
  - _Rationale EN_: Correct: Element-wise * acts as logical AND, + acts as logical OR, and outer parentheses preserve operator precedence.
  - _Rationale ID_: Benar: Perkalian (*) bertindak sebagai AND per baris, penjumlahan (+) sebagai OR, dan tanda kurung menjaga prioritas logika.
- [   ] `opt_2`: **EN:** AND(tblDeals[Region]="West", OR(tblDeals[Status]="Won", tblDeals[Status]="Pending")) | **ID:** AND(tblDeals[Region]="West", OR(tblDeals[Status]="Won", tblDeals[Status]="Pending"))
  - _Rationale EN_: AND() and OR() collapse entire column arrays into one single scalar TRUE/FALSE, causing #VALUE! in FILTER.
  - _Rationale ID_: AND() dan OR() meringkas seluruh kolom menjadi satu nilai TRUE/FALSE tunggal sehingga memicu #VALUE! di FILTER.
- [   ] `opt_3`: **EN:** CHOOSECOLS(tblDeals[Region]="West", tblDeals[Status]="Won", tblDeals[Status]="Pending") | **ID:** CHOOSECOLS(tblDeals[Region]="West", tblDeals[Status]="Won", tblDeals[Status]="Pending")
  - _Rationale EN_: CHOOSECOLS selects column positions by integer index rather than evaluating boolean row inclusion masks.
  - _Rationale ID_: CHOOSECOLS memilih posisi kolom berdasarkan indeks angka, bukan mengevaluasi masker boolean per baris.

- **Explanation (EN)**: Because Excel’s AND() and OR() aggregate entire ranges into one scalar boolean, dynamic array formulas use element-wise arithmetic: * for AND, + for OR, with parentheses grouping the OR terms before multiplying by the AND condition.
- **Explanation (ID)**: Karena fungsi AND() dan OR() meringkas seluruh rentang menjadi satu nilai boolean tunggal, FILTER memakai aritmetika array per elemen: * untuk AND dan + untuk OR dengan tanda kurung pembungkus klausa OR.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0008 — ex_formulas | L3 (Analyze / short_case)

- **EN Stem**: After importing additional January rows into a manual ledger sheet, an analyst extends the sum_range in =SUMIFS(D2:D5000, B2:B4500, "Jakarta") to row 5000 while forgetting to expand criteria_range B2:B4500. What result does Excel return?
- **ID Stem**: Setelah mengimpor baris Januari tambahan ke lembar buku besar manual, seorang analis memperpanjang sum_range pada rumus =SUMIFS(D2:D5000, B2:B4500, "Jakarta") ke baris 5000 tetapi lupa memperluas criteria_range B2:B4500. Hasil apa yang dikembalikan Excel?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Math & Statistical Aggregation — SUMIFS Range Alignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** #REF!, because rows 4501 to 5000 lack matching references in column B. | **ID:** #REF!, karena baris 4501 hingga 5000 tidak memiliki referensi pasangan di kolom B.
  - _Rationale EN_: #REF! occurs from deleted cells/sheets; mismatched SUMIFS array dimensions specifically raise #VALUE!.
  - _Rationale ID_: #REF! muncul akibat sel atau lembar kerja terhapus; ketidakcocokan ukuran rentang SUMIFS menghasilkan #VALUE!.
- [   ] `opt_1`: **EN:** 0, because Excel coerces unmatched trailing criteria cells to FALSE before summing. | **ID:** 0, karena Excel memaksa sel kriteria yang tidak sejajar menjadi FALSE sebelum menjumlahkan.
  - _Rationale EN_: Excel does not pad unmatched SUMIFS ranges with FALSE; it aborts evaluation with #VALUE!.
  - _Rationale ID_: Excel tidak mengisi rentang yang kurang dengan FALSE, melainkan menghentikan perhitungan dengan #VALUE!.
- [KEY] `opt_2`: **EN:** #VALUE!, because SUMIFS requires identical dimensions for sum_range and criteria_range. | **ID:** #VALUE!, karena SUMIFS mewajibkan dimensi identik antara sum_range dan criteria_range.
  - _Rationale EN_: Correct: Unlike simple range references, SUMIFS/COUNTIFS immediately return #VALUE! whenever paired ranges differ in size.
  - _Rationale ID_: Benar: SUMIFS langsung mengembalikan galat #VALUE! jika panjang atau ukuran rentang jumlah dan rentang kriteria tidak sama persis.
- [   ] `opt_3`: **EN:** It silently sums only rows 2 to 4500 and ignores rows 4501 to 5000 without throwing an error. | **ID:** Rumus diam-diam menjumlahkan baris 2 hingga 4500 saja dan mengabaikan baris 4501 hingga 5000 tanpa galat.
  - _Rationale EN_: SUMIF (singular) could shift/extend dimensions silently in legacy cases, whereas SUMIFS strictly validates equal range sizes and throws #VALUE!.
  - _Rationale ID_: SUMIFS melakukan validasi ketat atas kesamaan ukuran rentang dan melempar #VALUE!, tidak memotong diam-diam.

- **Explanation (EN)**: In SUMIFS, COUNTIFS, and AVERAGEIFS, every criteria range must have the exact same row and column shape as sum_range. Unequal lengths trigger #VALUE!—one reason structured Excel Table columns (tbl[Amount], tbl[City]) are far safer than manual A1 ranges.
- **Explanation (ID)**: Pada SUMIFS, COUNTIFS, dan AVERAGEIFS, setiap rentang kriteria wajib memiliki dimensi baris dan kolom yang identik dengan rentang jumlah. Ketidaksamaan panjang menghasilkan #VALUE!, sehingga referensi kolom Tabel Excel jauh lebih aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0009 — ex_formulas | L2 (Apply / quantitative)

- **EN Stem**: Three product lines report quarterly revenue and gross margin % as follows: Line A ($100,000 revenue, 10% margin), Line B ($300,000 revenue, 20% margin), and Line C ($600,000 revenue, 30% margin). An analyst writes =AVERAGE(MarginRange) and reports 20.0%. Using =SUMPRODUCT(RevRange, MarginRange)/SUM(RevRange), what is the true portfolio gross margin percentage?
- **ID Stem**: Tiga lini produk mencatat pendapatan kuartalan dan margin kotor sebagai berikut: Lini A ($100.000, margin 10%), Lini B ($300.000, margin 20%), dan Lini C ($600.000, margin 30%). Seorang analis memakai =AVERAGE(MarginRange) dan melaporkan 20,0%. Menggunakan =SUMPRODUCT(RevRange, MarginRange)/SUM(RevRange), berapa persentase margin kotor portofolio yang sebenarnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Financial & Statistical Modeling — SUMPRODUCT Weighted Averages | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 20.0%, because summing percentages then dividing by revenue count yields the true portfolio ratio. | **ID:** 20,0%, karena menjumlahkan persentase lalu membaginya dengan jumlah lini produk menghasilkan rasio portofolio sebenarnya.
  - _Rationale EN_: 20.0% is the unweighted simple average (Simpson’s bias trap), ignoring that Line C generates 60% of total revenue.
  - _Rationale ID_: 20,0% adalah rata-rata sederhana tanpa bobot yang mengabaikan fakta bahwa Lini C menyumbang 60% total pendapatan.
- [   ] `opt_1`: **EN:** 23.3%, obtained by weighting margins equally after dropping the smallest $100,000 line. | **ID:** 23,3%, diperoleh dengan merata-ratakan margin setelah menyingkirkan lini terkecil $100.000.
  - _Rationale EN_: All three revenue streams belong in the portfolio numerator and denominator.
  - _Rationale ID_: Seluruh tiga lini pendapatan harus diikutsertakan dalam pembilang laba kotor dan penyebut pendapatan.
- [   ] `opt_2`: **EN:** 30.0%, because portfolio margin takes the rate of the dominant revenue contributor. | **ID:** 30,0%, karena margin portofolio selalu mengikuti tarif penyumbang pendapatan terbesar.
  - _Rationale EN_: Line A (10%) and Line B (20%) pull the composite weighted margin down from 30.0% to 25.0%.
  - _Rationale ID_: Lini A (10%) dan Lini B (20%) tetap menarik rata-rata tertimbang turun dari 30,0% menjadi 25,0%.
- [KEY] `opt_3`: **EN:** 25.0%, because $250,000 combined gross profit divided by $1,000,000 revenue equals 25.0%. | **ID:** 25,0%, karena total laba kotor $250.000 dibagi total pendapatan $1.000.000 sama dengan 25,0%.
  - _Rationale EN_: Correct: SUMPRODUCT sums the dollar gross profits ($10k + $60k + $180k = $250k), and dividing by $1,000k yields 25.0%.
  - _Rationale ID_: Benar: SUMPRODUCT menjumlahkan laba kotor ($10k + $60k + $180k = $250k), yang dibagi $1.000k menghasilkan 25,0%.

- **Explanation (EN)**: Never average percentages directly when denominators differ. Using =SUMPRODUCT(Revenue, Margin%)/SUM(Revenue) weights each product line by its dollar sales ($250,000 / $1,000,000 = 25.0%), avoiding the 500 bps distortion of simple AVERAGE.
- **Explanation (ID)**: Jangan pernah merata-ratakan angka persentase secara langsung jika penyebutnya berbeda. Rumus =SUMPRODUCT(Revenue, Margin%)/SUM(Revenue) membobot setiap lini menurut porsi pendapatannya ($250.000 / $1.000.000 = 25,0%).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0010 — ex_formulas | L3 (Analyze / quantitative)

- **EN Stem**: A capital project requires an immediate t = 0 outflow of -$1,000 and returns +$660 at t = 1 and +$605 at t = 2, with a 10% annual discount rate. An analyst mistakenly enters =NPV(10%, -1000, 660, 605) instead of = -1000 + NPV(10%, 660, 605). What is the TRUE Net Present Value, and by how much did the analyst’s formula misstate it?
- **ID Stem**: Suatu proyek membutuhkan arus kas keluar segera pada t = 0 sebesar -$1.000 dan menghasilkan +$660 pada t = 1 serta +$605 pada t = 2, dengan tingkat diskonto 10% per tahun. Seorang analis keliru menulis =NPV(10%, -1000, 660, 605) alih-alih =-1000 + NPV(10%, 660, 605). Berapa Nilai Kini Bersih (NPV) yang BENAR, dan berapa selisih salah saji rumus analis tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Financial Functions — NPV vs XNPV Period-0 Behavior | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** True NPV is +$100.00; the analyst’s formula understated NPV by $9.09 (+$90.91). | **ID:** NPV benar +$100,00; rumus analis merendahkan NPV sebesar $9,09 (+$90,91).
  - _Rationale EN_: Correct: −1,000 + 600 + 500 = +$100.00, whereas putting −1,000 inside NPV() shifts every cash flow back one extra year ($100 / 1.1 = $90.91).
  - _Rationale ID_: Benar: −1.000 + 600 + 500 = +$100,00, sedangkan memasukkan −1.000 ke dalam NPV() menggeser seluruh arus kas mundur satu tahun ($100 / 1,1 = $90,91).
- [   ] `opt_1`: **EN:** True NPV is +$90.91; Excel NPV treats the first argument as undiscounted t = 0 automatically. | **ID:** NPV benar adalah +$90,91; fungsi NPV Excel otomatis memperlakukan argumen pertama sebagai t = 0 tanpa diskonto.
  - _Rationale EN_: That describes XNPV (which ties dates to t=0), whereas standard NPV always discounts the first argument by (1 + r)^1.
  - _Rationale ID_: Sifat tersebut hanya dimiliki XNPV yang memakai tanggal eksplisit, sedangkan NPV standar selalu mendiskontokan argumen pertama.
- [   ] `opt_2`: **EN:** True NPV is +$265.00; both formulas produce identical values when only three cash flows exist. | **ID:** NPV benar adalah +$265,00; kedua rumus menghasilkan angka identik jika hanya terdapat tiga arus kas.
  - _Rationale EN_: +$265 is the undiscounted sum (−1,000 + 660 + 605), ignoring the 10% time value of money completely.
  - _Rationale ID_: +$265 adalah penjumlahan nominal tanpa diskonto, bukan nilai kini pada tingkat 10%.
- [   ] `opt_3`: **EN:** True NPV is +$100.00; the analyst’s formula overstated NPV by $10.00 (+$110.00) due to double-compounding. | **ID:** NPV benar adalah +$100,00; rumus analis melebih-lebihkan NPV sebesar $10,00 (+$110,00) karena pemajemukan ganda.
  - _Rationale EN_: Discounting an extra period divides by 1.1 (shrinking $100 to $90.91), rather than multiplying by 1.1.
  - _Rationale ID_: Mendiskontokan satu periode tambahan membagi nilai dengan 1,1 (menyusut ke $90,91), bukan mengalikannya menjadi $110.

- **Explanation (EN)**: One of Excel’s most infamous financial modeling pitfalls is that NPV(rate, v1, v2, ...) starts discounting v1 at period 1. Initial t = 0 investment must sit outside NPV(): =-1000 + NPV(10%, 660, 605) = +$100.00 (or use XNPV with exact calendar dates).
- **Explanation (ID)**: Salah satu jebakan klasik pemodelan keuangan di Excel adalah fungsi NPV() mulai mendiskontokan argumen pertamanya di t = 1. Investasi awal t = 0 wajib diletakkan di luar NPV(): =-1000 + NPV(10%, 660, 605) = +$100,00 (atau gunakan XNPV dengan kolom tanggal).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0011 — ex_formulas | L4 (Evaluate / situational_judgment)

- **EN Stem**: During a model audit, reviewers discover that wrapping =IFERROR(INDEX(...)/BudgetUnits, 0) hid a #REF! error caused by a deleted lookup tab for two quarters, silently reporting zero cost across 40 stores. What best practice prevents masking structural errors while still handling legitimate missing SKUs?
- **ID Stem**: Saat audit model keuangan, peninjau menemukan bahwa pembungkusan =IFERROR(INDEX(...)/BudgetUnits, 0) menyembunyikan galat #REF! akibat terhapusnya tab referensi selama dua kuartal sehingga melaporkan biaya nol pada 40 toko. Praktik terbaik apa yang mencegah penyembunyian galat struktural sambil tetap menangani SKU yang sah tidak ada?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Formula Auditing — IFNA vs IFERROR | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Nest two IFERROR layers around the denominator and numerator separately to force 0 whenever any reference breaks. | **ID:** Susun dua lapis IFERROR pada pembilang dan penyebut secara terpisah agar memaksa angka 0 setiap kali referensi rusak.
  - _Rationale EN_: Layering IFERROR still masks #REF! instead of surfacing structural formula breakage.
  - _Rationale ID_: Menumpuk IFERROR tetap menutupi galat struktural #REF! dengan angka nol palsu.
- [KEY] `opt_1`: **EN:** Wrap only the lookup in IFNA (or XLOOKUP if_not_found) so #REF! and #DIV/0! surface. | **ID:** Bungkus pencariannya saja dengan IFNA (atau if_not_found XLOOKUP) agar #REF! dan #DIV/0! tetap terlihat.
  - _Rationale EN_: Correct: IFNA intercepts only #N/A missing keys without swallowing broken references or division-by-zero bugs.
  - _Rationale ID_: Benar: IFNA hanya menangkap #N/A (kunci tidak ditemukan) tanpa membungkam galat #REF! atau pembagian nol.
- [   ] `opt_2`: **EN:** Replace IFERROR with ISERROR(..., "") across the entire model so broken tabs display blank cells instead of zeros. | **ID:** Ganti IFERROR dengan ISERROR(..., "") di seluruh model agar tab yang rusak menampilkan sel kosong alih-alih angka nol.
  - _Rationale EN_: ISERROR catches every error type identically to IFERROR, still hiding #REF! silently behind blanks.
  - _Rationale ID_: ISERROR juga menangkap seluruh jenis galat termasuk #REF! sehingga tetap menyembunyikan kerusakan model.
- [   ] `opt_3`: **EN:** Suppress worksheet background error checking triangles in Excel Options so modelers rely strictly on visual formatting. | **ID:** Matikan penanda segitiga pemeriksaan galat di Excel Options agar pemodel mengandalkan pemformatan visual semata.
  - _Rationale EN_: Disabling Excel’s error checking weakens audit detection even further.
  - _Rationale ID_: Mematikan pemeriksaan galat Excel justru melemahkan kemampuan deteksi kesalahan.

- **Explanation (EN)**: IFERROR acts as a blunt catch-all that suppresses #REF!, #NAME?, #VALUE!, and #DIV/0! alongside #N/A. Financial modeling standards favor IFNA (or XLOOKUP’s 4th parameter) exclusively around the lookup expression so structural breakage alerts analysts immediately.
- **Explanation (ID)**: IFERROR menyembunyikan semua jenis galat sekaligus (#REF!, #DIV/0!, #VALUE!) di balik nilai cadangan. Standar pemodelan menganjurkan IFNA atau parameter ke-4 XLOOKUP khusus pada pencarian agar kerusakan struktural #REF! tetap langsung terlihat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0012 — ex_formulas | L2 (Apply / conceptual)

- **EN Stem**: An ERP export packs line-item fees into one cell per invoice like " 120.50 ; 45.00 ; 18.25 ". After applying =TEXTSPLIT(A2, ";"), wrapping the output in =SUM(TEXTSPLIT(A2, ";")) returns 0 because SUM ignores text strings inside arrays. Which formula converts and sums the split numbers cleanly?
- **ID Stem**: Ekspor ERP menggabungkan biaya per item ke dalam satu sel seperti " 120.50 ; 45.00 ; 18.25 ". Setelah menerapkan =TEXTSPLIT(A2, ";"), membungkusnya dengan =SUM(TEXTSPLIT(A2, ";")) menghasilkan 0 karena SUM mengabaikan teks di dalam array. Rumus mana yang mengonversi dan menjumlahkan pecahan angka tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Text Functions — TEXTSPLIT & Numeric Coercion | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** =SUMIF(TEXTSPLIT(A2, ";"), ">0") | **ID:** =SUMIF(TEXTSPLIT(A2, ";"), ">0")
  - _Rationale EN_: SUMIF requires a true worksheet range reference (not an in-memory dynamic array from TEXTSPLIT), raising a syntax/value failure.
  - _Rationale ID_: SUMIF mewajibkan referensi rentang sel fisik (bukan array memori dari TEXTSPLIT).
- [   ] `opt_1`: **EN:** =SUM(CLEAN(TEXTSPLIT(A2, ";"))) | **ID:** =SUM(CLEAN(TEXTSPLIT(A2, ";")))
  - _Rationale EN_: CLEAN removes non-printing ASCII control characters (0–31) but outputs text strings rather than coercing numbers.
  - _Rationale ID_: CLEAN hanya menghapus karakter kontrol tak tercetak dan tetap menghasilkan tipe data teks sehingga diabaikan SUM.
- [KEY] `opt_2`: **EN:** =SUM(VALUE(TRIM(TEXTSPLIT(A2, ";")))) | **ID:** =SUM(VALUE(TRIM(TEXTSPLIT(A2, ";"))))
  - _Rationale EN_: Correct: TRIM strips surrounding spaces and VALUE (or double unary --) coerces the array of numeric text strings into real numbers for SUM.
  - _Rationale ID_: Benar: TRIM membersihkan spasi berlebih lalu VALUE (atau operator --) mengubah array teks angka menjadi angka numerik untuk dijumlahkan SUM.
- [   ] `opt_3`: **EN:** =SUM(TEXTJOIN("+", TRUE, TEXTSPLIT(A2, ";"))) | **ID:** =SUM(TEXTJOIN("+", TRUE, TEXTSPLIT(A2, ";")))
  - _Rationale EN_: TEXTJOIN returns a single concatenated string " 120.50 + 45.00 + 18.25 ", which Excel does not evaluate as arithmetic inside SUM.
  - _Rationale ID_: TEXTJOIN hanya menghasilkan satu teks gabungan berkarakter "+", bukan angka yang bisa dihitung SUM.

- **Explanation (EN)**: TEXTSPLIT always returns text elements. Wrapping the split array with TRIM (to remove extra spaces) and VALUE or double-unary negation (--) converts each array token into a numeric value that SUM aggregates properly.
- **Explanation (ID)**: TEXTSPLIT selalu mengembalikan elemen bertipe teks. Membungkus hasilnya dengan TRIM untuk membuang spasi dan VALUE atau tanda minus ganda (--) mengubah tiap elemen menjadi angka asli agar dapat dijumlahkan oleh SUM.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0013 — ex_formulas | L1 (Understand / conceptual)

- **EN Stem**: Inside a calculated column of an Excel Table named tblOrders, a modeler writes =tblOrders[Qty]*tblOrders[Price] instead of =tblOrders[@Qty]*tblOrders[@Price], triggering #SPILL! on every row. What semantic difference explains this failure?
- **ID Stem**: Di dalam kolom kalkulasi pada Tabel Excel bernama tblOrders, seorang pemodel menulis =tblOrders[Qty]*tblOrders[Price] alih-alih =tblOrders[@Qty]*tblOrders[@Price], sehingga memicu #SPILL! di setiap baris. Perbedaan semantik apa yang menjelaskan kegagalan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Excel Tables — Structured References (@ Implicit Intersection) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** [@Qty] locks the column reference like $B$2 so formulas cannot auto-fill when new rows are added. | **ID:** [@Qty] mengunci referensi kolom seperti $B$2 sehingga rumus tidak otomatis terisi saat baris baru ditambahkan.
  - _Rationale EN_: [@Qty] specifically enables automatic per-row propagation across all existing and newly appended table rows.
  - _Rationale ID_: [@Qty] justru membuat rumus otomatis terisi akurat untuk tiap baris termasuk baris baru yang ditambahkan.
- [   ] `opt_1`: **EN:** [Qty] reads values from Power Pivot DAX measures while [@Qty] reads worksheet cells. | **ID:** [Qty] membaca nilai dari measure DAX Power Pivot sedangkan [@Qty] membaca sel lembar kerja.
  - _Rationale EN_: Both syntaxes are Excel worksheet structured references; neither invokes DAX measures.
  - _Rationale ID_: Keduanya merupakan sintaks referensi terstruktur lembar kerja Excel dan tidak memanggil measure DAX.
- [   ] `opt_2`: **EN:** [@Qty] converts text quantities into integers automatically whereas [Qty] skips header formatting. | **ID:** [@Qty] mengonversi kuantitas teks menjadi bilangan bulat otomatis sementara [Qty] melewati format tajuk.
  - _Rationale EN_: The @ operator performs row-level intersection only and does not change underlying data types.
  - _Rationale ID_: Operator @ hanya mengambil elemen baris bersangkutan tanpa mengubah tipe data sel.
- [KEY] `opt_3`: **EN:** [Qty] returns the whole column vector (spilling), whereas [@Qty] takes only the current row. | **ID:** [Qty] mengambil seluruh vektor kolom (memicu spill), sedangkan [@Qty] hanya mengambil baris aktif.
  - _Rationale EN_: Correct: The @ operator denotes implicit intersection for "this row", whereas omitting @ returns the full column vector.
  - _Rationale ID_: Benar: Operator @ berarti irisan implisit untuk baris yang sama, sementara tanpa @ mengembalikan vektor seluruh kolom.

- **Explanation (EN)**: In Excel Structured References, Table[Col] evaluates to the whole column array—useful inside SUM(Table[Col])—whereas Table[@Col] resolves to the single cell on the current row, avoiding multi-row #SPILL! conflicts inside calculated Table columns.
- **Explanation (ID)**: Dalam referensi terstruktur Excel, Table[Col] merujuk seluruh array kolom (cocok untuk SUM(Table[Col])), sedangkan Table[@Col] mengambil nilai tunggal pada baris aktif sehingga tidak memicu #SPILL! di dalam kolom tabel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0014 — ex_powerquery | L2 (Apply / situational_judgment)

- **EN Stem**: A revenue controller imports a daily BillingExport table (left) and an ERP_CustomerMaster table (right) into Power Query. She needs an exception report listing exclusively the BillingExport rows whose CustomerID does not exist anywhere in ERP_CustomerMaster. Which Merge Join Kind produces this output directly?
- **ID Stem**: Seorang pengendali pendapatan mengimpor tabel BillingExport (kiri) dan ERP_CustomerMaster (kanan) ke Power Query. Ia membutuhkan laporan pengecualian yang hanya menampilkan baris BillingExport yang CustomerID-nya tidak ditemukan di ERP_CustomerMaster. Jenis penggabungan (Join Kind) Merge mana yang menghasilkan daftar ini secara langsung?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query M — Table.NestedJoin & JoinKind.LeftAnti | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Left Anti Join, returning solely BillingExport rows with no CustomerID match. | **ID:** Left Anti, mengembalikan khusus baris BillingExport tanpa pasangan.
  - _Rationale EN_: Correct: Left Anti Join filters the left table down to rows with zero matches in the right table.
  - _Rationale ID_: Benar: Left Anti Join menyaring tabel kiri agar hanya menampilkan baris yang tidak cocok dengan tabel kanan.
- [   ] `opt_1`: **EN:** Left Outer (all from first, matching from second), followed by expanding every ERP column. | **ID:** Left Outer (semua dari pertama, cocok dari kedua), diikuti ekspansi seluruh kolom ERP.
  - _Rationale EN_: Left Outer keeps both matched and unmatched rows; without filtering null right-side columns afterward, it does not isolate exceptions.
  - _Rationale ID_: Left Outer mempertahankan baris yang cocok maupun tidak cocok, bukan mengisolasi baris tak berpasangan secara langsung.
- [   ] `opt_2`: **EN:** Inner (only matching rows), because unmatched rows appear as null records at the bottom. | **ID:** Inner (hanya baris cocok), karena baris tanpa pasangan muncul sebagai catatan null di bagian bawah.
  - _Rationale EN_: Inner Join discards all unmatched rows from both tables—the exact opposite of an orphan report.
  - _Rationale ID_: Inner Join justru membuang semua baris yang tidak berpasangan dari kedua tabel.
- [   ] `opt_3`: **EN:** Right Anti (rows only in second), returning customers who made zero orders. | **ID:** Right Anti (baris hanya di tabel kedua), mengembalikan pelanggan yang belum memesan.
  - _Rationale EN_: Right Anti returns unmatched customers from ERP_CustomerMaster rather than orphan invoices in BillingExport.
  - _Rationale ID_: Right Anti menampilkan pelanggan ERP tanpa tagihan, bukan tagihan BillingExport tanpa pelanggan ERP.

- **Explanation (EN)**: Power Query’s Merge dialog supports six join kinds. Left Anti returns exclusively rows from the first (left) table that lack any match in the second (right) table—ideal for orphan-key and exception auditing.
- **Explanation (ID)**: Dialog Merge di Power Query menyediakan enam jenis join. Left Anti hanya mengembalikan baris dari tabel pertama (kiri) yang tidak memiliki kecocokan di tabel kedua (kanan), sangat efektif untuk audit anomali kunci.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0015 — ex_powerquery | L3 (Analyze / short_case)

- **EN Stem**: After appending Q1_Sales and Q2_Sales in Power Query, the combined table displays two separate columns—NetRevenue (populated for Q1, null for Q2) and netrevenue (null for Q1, populated for Q2). Why did Power Query fail to stack them into one column?
- **ID Stem**: Setelah menggabungkan (Append) Q1_Sales dan Q2_Sales di Power Query, tabel gabungan memunculkan dua kolom terpisah—NetRevenue (terisi untuk Q1, null untuk Q2) dan netrevenue (null untuk Q1, terisi untuk Q2). Mengapa Power Query gagal menumpuk keduanya ke dalam satu kolom?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query M — Table.Combine (Append) & Case Sensitivity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enabling Use First Row as Headers after the Append step automatically merges columns differing only in capitalization. | **ID:** Mengaktifkan Use First Row as Headers setelah langkah Append otomatis menyatukan kolom yang hanya berbeda kapitalisasi.
  - _Rationale EN_: Use First Row as Headers promotes row 1 data into headers and will not merge already-split columns.
  - _Rationale ID_: Use First Row as Headers mempromosikan baris pertama menjadi judul dan tidak menggabungkan kolom terpisah.
- [KEY] `opt_1`: **EN:** Power Query M matches headers case-sensitively; standardize header casing before Append. | **ID:** Power Query M mencocokkan tajuk secara case-sensitive; samakan kapitalisasi sebelum Append.
  - _Rationale EN_: Correct: M treats NetRevenue and netrevenue as distinct columns, aligning Append by exact case-sensitive name rather than column order.
  - _Rationale ID_: Benar: Bahasa M bersifat case-sensitive sehingga NetRevenue dan netrevenue dianggap dua kolom berbeda saat Append.
- [   ] `opt_2`: **EN:** Append Queries aligns columns strictly by ordinal column position (column 1 with column 1) regardless of name. | **ID:** Append Queries menyelaraskan kolom berdasarkan urutan posisi kolom (kolom 1 dengan kolom 1) tanpa melihat nama.
  - _Rationale EN_: Power Query Append matches by exact column header string, not positional column index (unlike SQL UNION ALL).
  - _Rationale ID_: Append Power Query mencocokkan nama tajuk kolom secara persis, bukan berdasarkan nomor urut posisi seperti UNION ALL SQL.
- [   ] `opt_3`: **EN:** Q1_Sales used Decimal Number while Q2_Sales used Currency, forcing Power Query to split columns by data type. | **ID:** Q1_Sales memakai tipe Decimal Number sementara Q2_Sales memakai Currency sehingga Power Query memisah kolom menurut tipe data.
  - _Rationale EN_: Differing data types become type `any` inside one column when names match identically; only header name differences split columns.
  - _Rationale ID_: Perbedaan tipe data tidak memisahkan kolom jika namanya identik (hanya berubah menjadi tipe any).

- **Explanation (EN)**: Unlike Excel formulas or SQL identifiers, Power Query M is completely case-sensitive. When appending queries, M stacks columns by exact case-sensitive header names—so "NetRevenue" and "netrevenue" become two separate columns padded with nulls until renamed consistently beforehand.
- **Explanation (ID)**: Berbeda dari rumus Excel yang tidak peka kapitalisasi, Power Query M sepenuhnya case-sensitive. Saat melakukan Append, kolom hanya menyatu jika nama tajuknya persis sama hingga huruf besar-kecilnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0016 — ex_powerquery | L4 (Evaluate / situational_judgment)

- **EN Stem**: A Power Query pipeline connecting to a 40-million-row PostgreSQL ledger takes 25 minutes to refresh after an analyst inserts an "Add Index Column" step near the top of Applied Steps, right before filtering to the current fiscal year and dropping 18 unused columns. How should the steps be restructured?
- **ID Stem**: Sebuah alur Power Query yang terhubung ke tabel buku besar PostgreSQL berisi 40 juta baris memakan waktu 25 menit untuk refresh setelah analis menyisipkan langkah "Add Index Column" di bagian atas Applied Steps, tepat sebelum memfilter tahun fiskal berjalan dan membuang 18 kolom tak terpakai. Bagaimana urutan langkah harus diperbaiki?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query M — Query Folding & Step Ordering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Change every Applied Step from M Table functions into custom Excel LAMBDA formulas after loading to the sheet. | **ID:** Ubah seluruh Applied Step dari fungsi Table M menjadi rumus LAMBDA Excel kustom setelah dimuat ke lembar kerja.
  - _Rationale EN_: Loading 40 million rows onto an Excel sheet exceeds the 1,048,576-row grid limit and eliminates pushdown entirely.
  - _Rationale ID_: Memuat 40 juta baris ke lembar kerja Excel melampaui batas 1.048.576 baris dan tidak melakukan pushdown ke server.
- [   ] `opt_1`: **EN:** Keep Add Index Column at step 2 and disable Background Data Preview so Power Query folds across the index. | **ID:** Pertahankan Add Index Column di langkah ke-2 lalu matikan Background Data Preview agar Power Query melakukan folding melewati indeks.
  - _Rationale EN_: Background Data Preview only affects IDE editor caching, not whether a step folds during refresh.
  - _Rationale ID_: Background Data Preview hanya mengatur pratinjau di editor dan tidak memulihkan Query Folding pada langkah Add Index.
- [KEY] `opt_2`: **EN:** Filter rows and remove columns before Add Index Column to preserve PostgreSQL query folding. | **ID:** Filter baris dan hapus kolom sebelum Add Index Column agar Query Folding PostgreSQL terjaga.
  - _Rationale EN_: Correct: Adding an index early breaks Query Folding, forcing full-table extraction; pushing filters and projections upstream preserves SQL pushdown.
  - _Rationale ID_: Benar: Menambah kolom indeks di awal memutus Query Folding sehingga seluruh 40 juta baris ditarik; menaruh filter dan pemilihan kolom di awal menjaga pushdown SQL.
- [   ] `opt_3`: **EN:** Wrap the entire PostgreSQL source step in Table.Buffer() before adding the index column to speed up folding. | **ID:** Bungkus seluruh langkah sumber PostgreSQL dengan Table.Buffer() sebelum menambah kolom indeks agar folding lebih cepat.
  - _Rationale EN_: Table.Buffer() eagerly materializes rows in client memory and immediately stops Query Folding.
  - _Rationale ID_: Table.Buffer() langsung mengunduh data ke memori lokal dan memutus Query Folding sepenuhnya.

- **Explanation (EN)**: Query Folding translates Power Query M steps into a single native SQL statement executed by PostgreSQL. Operations lacking a clean SQL translation (such as Add Index Column or custom M functions) break folding for all subsequent steps—so always filter rows and remove columns first, confirming "View Native Query" remains enabled.
- **Explanation (ID)**: Query Folding menerjemahkan langkah Power Query M menjadi satu kueri SQL yang dieksekusi oleh server PostgreSQL. Langkah seperti Add Index Column memutus folding untuk semua langkah setelahnya, sehingga filter baris dan pemilihan kolom wajib ditaruh di awal dan diperiksa lewat View Native Query.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0017 — ex_powerquery | L2 (Apply / analytical)

- **EN Stem**: A wide budget spreadsheet has columns Account, CostCenter, 2026-01, 2026-02, and 2026-03. Every month, finance appends a new column (2026-04, 2026-05, etc.). Which Power Query transformation normalizes the monthly columns into Attribute/Value rows while ensuring future month columns automatically unpivot on refresh?
- **ID Stem**: Sebuah spreadsheet anggaran melebar memiliki kolom Account, CostCenter, 2026-01, 2026-02, dan 2026-03. Setiap bulan, tim keuangan menambahkan kolom baru (2026-04, 2026-05, dst.). Transformasi Power Query mana yang menormalkan kolom bulanan menjadi baris Attribute/Value sekaligus otomatis meng-unpivot kolom bulan mendatang saat refresh?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query M — Table.UnpivotOtherColumns | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Select 2026-01, 2026-02, and 2026-03, then click Unpivot Only Selected Columns. | **ID:** Pilih 2026-01, 2026-02, dan 2026-03, lalu klik Unpivot Only Selected Columns.
  - _Rationale EN_: Table.Unpivot hardcodes those three month names in M, leaving 2026-04 unpivoted as a rogue wide column next month.
  - _Rationale ID_: Table.Unpivot mengunci daftar tiga bulan tersebut di kode M sehingga 2026-04 tertinggal melebar bulan depan.
- [   ] `opt_1`: **EN:** Select 2026-01 through 2026-03 and click Transpose Table before promoting headers. | **ID:** Pilih 2026-01 hingga 2026-03 lalu klik Transpose Table sebelum mempromosikan tajuk.
  - _Rationale EN_: Transpose flips the entire matrix axes rather than creating normalized [Attribute, Value] records per Account/CostCenter.
  - _Rationale ID_: Transpose hanya membalik sumbu tabel secara mentah, bukan menghasilkan pasangan baris Attribute/Value per Account.
- [   ] `opt_2`: **EN:** Apply Pivot Column on CostCenter with Values Column set to 2026-01. | **ID:** Terapkan Pivot Column pada CostCenter dengan Values Column diarahkan ke 2026-01.
  - _Rationale EN_: Pivot spreads rows wider into columns—the exact opposite of normalizing wide month columns into tall rows.
  - _Rationale ID_: Pivot justru memperlebar baris menjadi kolom baru, berlawanan dengan kebutuhan menormalkan kolom bulan menjadi baris.
- [KEY] `opt_3`: **EN:** Select Account and CostCenter, then apply Unpivot Other Columns (Table.UnpivotOtherColumns). | **ID:** Pilih Account dan CostCenter, lalu terapkan Unpivot Other Columns.
  - _Rationale EN_: Correct: Table.UnpivotOtherColumns hardcodes only the stable anchor columns in M, dynamically unpivoting any newly appearing month columns.
  - _Rationale ID_: Benar: Table.UnpivotOtherColumns hanya mencatat kolom jangkar yang tetap sehingga setiap kolom bulan baru otomatis ikut ter-unpivot.

- **Explanation (EN)**: Choosing Account and CostCenter and running "Unpivot Other Columns" generates Table.UnpivotOtherColumns(Source, {"Account", "CostCenter"}, "Attribute", "Value"). Because only the fixed key columns are listed in M, new columns added in future months are automatically unpivoted.
- **Explanation (ID)**: Memilih kolom tetap (Account, CostCenter) lalu menjalankan Unpivot Other Columns menghasilkan kode M Table.UnpivotOtherColumns yang kebal terhadap penambahan kolom bulan baru di masa mendatang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0018 — ex_powerquery | L3 (Analyze / short_case)

- **EN Stem**: An analyst in Jakarta (DD/MM/YYYY system locale) imports a US vendor CSV containing InvoiceDate values like "04/07/2026" and "04/22/2026". Standard Change Type > Date turns "04/07/2026" into July 4 and fails with DataFormat.Error on "04/22/2026". How must this column be parsed cleanly in Power Query?
- **ID Stem**: Seorang analis di Jakarta (lokal sistem DD/MM/YYYY) mengimpor berkas CSV vendor AS berisi nilai InvoiceDate seperti "04/07/2026" dan "04/22/2026". Langkah Change Type > Date standar mengubah "04/07/2026" menjadi 4 Juli dan memunculkan DataFormat.Error pada "04/22/2026". Bagaimana kolom ini harus diurai secara akurat di Power Query?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query M — Table.TransformColumnTypes & Culture/Locale | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Delete the auto-type step and apply Using Locale -> Date -> English (United States). | **ID:** Hapus langkah tipe otomatis lalu terapkan Using Locale -> Date -> English (United States).
  - _Rationale EN_: Correct: Date.FromText(..., "en-US") interprets MM/DD/YYYY accurately regardless of the analyst’s Jakarta OS locale.
  - _Rationale ID_: Benar: Mengurai menggunakan locale English (United States) membaca pola MM/DD/YYYY secara tepat terlepas dari pengaturan Windows lokal.
- [   ] `opt_1`: **EN:** Keep the automatic Date step and click Replace Errors -> 2026-04-22 on the failed rows. | **ID:** Pertahankan langkah Date otomatis lalu klik Replace Errors -> 2026-04-22 pada baris yang gagal.
  - _Rationale EN_: That leaves "04/07/2026" silently corrupted as July 4 instead of April 7 across all dates <= 12.
  - _Rationale ID_: Cara itu membiarkan "04/07/2026" diam-diam tersimpan salah sebagai 4 Juli alih-alih 7 April.
- [   ] `opt_2`: **EN:** Convert the text column to Whole Number first and then cast Whole Number to Date. | **ID:** Ubah kolom teks tersebut ke Whole Number terlebih dahulu lalu ubah Whole Number menjadi Date.
  - _Rationale EN_: Slash-delimited strings like "04/07/2026" cannot cast directly to Whole Number and produce errors on every row.
  - _Rationale ID_: Teks bertanda garis miring seperti "04/07/2026" gagal langsung dikonversi ke Whole Number.
- [   ] `opt_3`: **EN:** Split the column in Excel using Text to Columns after loading the corrupted text column into the worksheet. | **ID:** Pisahkan kolom di Excel memakai Text to Columns setelah memuat kolom teks yang bermasalah ke lembar kerja.
  - _Rationale EN_: Post-load manual Text to Columns breaks automated refresh repeatability in Power Query.
  - _Rationale ID_: Pengolahan manual setelah muat data merusak otomatisasi refresh ulang Power Query.

- **Explanation (EN)**: Ambiguous dates like "04/07/2026" silently flip month and day when parsed under the wrong OS locale. Removing Power Query’s auto-inferred type step and choosing Change Type > Using Locale > Date > English (United States) applies explicit source-culture parsing.
- **Explanation (ID)**: Tanggal ambigu seperti "04/07/2026" diam-diam menukar bulan dan hari bila diurai dengan locale sistem yang berbeda. Hapus langkah tipe otomatis lalu gunakan Change Type > Using Locale > Date > English (United States) agar pola MM/DD/YYYY dibaca benar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0019 — ex_powerquery | L4 (Evaluate / situational_judgment)

- **EN Stem**: An automated monthly GL ingestion query encounters occasional malformed amount cells (such as "TBD" or "#N/A") from regional spreadsheets. A junior analyst suggests adding a "Remove Errors" step on the Amount column so refresh stays green. Why is this risky for financial reconciliation, and what is the governed Power Query alternative?
- **ID Stem**: Sebuah kueri ingesti buku besar (GL) bulanan otomatis sesekali menemukan sel nominal bermasalah (seperti "TBD" atau "#N/A") dari spreadsheet cabang. Analis junior menyarankan langkah "Remove Errors" pada kolom Amount agar refresh tetap hijau. Mengapa ini berisiko bagi rekonsiliasi keuangan, dan apa alternatif Power Query yang terkendali?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query M — Error Handling (try/otherwise & Keep Errors) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch the Amount column type to Any so "TBD" loads as text alongside decimal numbers without raising errors. | **ID:** Ubah tipe kolom Amount menjadi Any agar "TBD" ikut dimuat sebagai teks bersama angka desimal tanpa memicu galat.
  - _Rationale EN_: Mixed text/number columns break downstream PivotTable/DAX numeric aggregations or cause model load failures later.
  - _Rationale ID_: Kolom bertipe campuran teks/angka merusak agregasi numerik pada PivotTable maupun model analitik.
- [KEY] `opt_1`: **EN:** Remove Errors hides dropped rows; fork a Keep Errors audit query and handle expected cases via try ... otherwise. | **ID:** Remove Errors menghilangkan jejak baris; buat cabang audit Keep Errors dan tangani kasus sah via try ... otherwise.
  - _Rationale EN_: Correct: Isolating error rows via Table.SelectRowsWithErrors (Keep Errors) or flagging via `try ... otherwise` preserves reconciliation completeness.
  - _Rationale ID_: Benar: Mengisolasi baris galat melalui Keep Errors atau penandaan eksplisit `try ... otherwise` menjaga jejak audit rekonsiliasi tetap utuh.
- [   ] `opt_2`: **EN:** Replace Errors with 0 on the Amount column directly in the main query so row counts match and no audit log is needed. | **ID:** Ganti Galat (Replace Errors) dengan angka 0 pada kolom Amount langsung di kueri utama agar jumlah baris cocok dan tidak perlu log audit.
  - _Rationale EN_: Coercing malformed amounts to 0 silently alters dollar totals and hides upstream data entry failures.
  - _Rationale ID_: Mengubah nominal rusak menjadi 0 diam-diam memanipulasi total saldo dan menyembunyikan kesalahan input cabang.
- [   ] `opt_3`: **EN:** Disable Load on the main GL query and enable Fast Data Load so Excel ignores malformed text cells. | **ID:** Matikan Load pada kueri GL utama dan aktifkan Fast Data Load agar Excel mengabaikan sel teks bermasalah.
  - _Rationale EN_: Disabling Load prevents outputting any data, and Fast Data Load only changes UI background threading.
  - _Rationale ID_: Disable Load menghentikan pemuatan tabel sama sekali, dan Fast Data Load hanya mengatur utas pemuatan.

- **Explanation (EN)**: Silently dropping rows with Remove Errors or masking them as 0 compromises financial completeness. Best practice in Power Query is referencing the pre-error step to create a "Keep Errors" exception table for upstream remediation while wrapping known conversions in M `try ... otherwise` expressions.
- **Explanation (ID)**: Menghapus baris diam-diam lewat Remove Errors atau menggantinya menjadi 0 merusak integritas rekonsiliasi keuangan. Praktik terbaik adalah membuat cabang kueri Keep Errors untuk menampung baris bermasalah guna ditindaklanjuti sekaligus menggunakan `try ... otherwise` bila diperlukan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0020 — ex_powerquery | L3 (Analyze / analytical)

- **EN Stem**: An engineer sorts a customer status log descending by UpdatedAt in Power Query and immediately runs Remove Duplicates on CustomerID expecting to keep the newest row per customer. Instead, random older rows survive because M’s streaming engine ignores the sort hint. Wrapping the sort step in Table.Buffer fixes this—what caveat must the engineer respect?
- **ID Stem**: Seorang insinyur mengurutkan log status pelanggan secara menurun berdasarkan UpdatedAt di Power Query lalu langsung menjalankan Remove Duplicates pada CustomerID agar hanya baris terbaru yang bertahan. Namun baris acak yang lebih lama justru tersisa karena mesin streaming M mengabaikan petunjuk urutan. Membungkus langkah pengurutan dengan Table.Buffer mengatasi hal ini—batasan apa yang harus diperhatikan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query M — Lazy Evaluation & Table.Buffer | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Table.Buffer requires placing it at step 1 before Source filtering so SQL Server caches the full table. | **ID:** Table.Buffer mewajibkan penempatan di langkah ke-1 sebelum pemfilteran Source agar SQL Server menyimpan cache tabel penuh.
  - _Rationale EN_: Placing Table.Buffer before filtering pulls the entire unfiltered table into RAM and prevents any filter folding.
  - _Rationale ID_: Menaruh Table.Buffer sebelum filter justru menarik seluruh tabel mentah ke RAM dan menggagalkan filter pushdown.
- [   ] `opt_1`: **EN:** Table.Buffer automatically converts a 1:many merge into an in-memory Left Anti Join. | **ID:** Table.Buffer otomatis mengubah penggabungan 1:banyak menjadi Left Anti Join di memori.
  - _Rationale EN_: Table.Buffer caches a table value in memory; it never alters join semantics.
  - _Rationale ID_: Table.Buffer hanya menyimpan salinan tabel di memori tanpa mengubah jenis join.
- [KEY] `opt_2`: **EN:** Table.Buffer loads data into memory and breaks downstream Query Folding, so filter on the source first. | **ID:** Table.Buffer memuat data ke memori dan memutus Query Folding berikutnya, jadi filter sumber terlebih dahulu.
  - _Rationale EN_: Correct: Table.Buffer forces eager in-memory materialization—preserving sort order for Table.Distinct—while breaking downstream folding.
  - _Rationale ID_: Benar: Table.Buffer memaksa materialisasi penuh di memori (menjaga urutan untuk Table.Distinct), namun menghentikan folding untuk langkah sesudahnya.
- [   ] `opt_3`: **EN:** Table.Buffer pushes the buffered sort permanently back into the SQL database as a clustered index. | **ID:** Table.Buffer mendorong hasil urutan buffer kembali secara permanen ke basis data SQL sebagai clustered index.
  - _Rationale EN_: Table.Buffer operates purely inside the local Power Query mashup engine memory and never alters source database indexes.
  - _Rationale ID_: Table.Buffer bekerja murni di memori mesin Power Query lokal dan tidak pernah mengubah indeks di server basis data.

- **Explanation (EN)**: Because Power Query M evaluates lazily, Table.Distinct often optimizes away an upstream Table.Sort. Calling Table.Buffer(Table.Sort(...)) forces the sorted order to materialize in memory so Table.Distinct keeps the first (latest) row—but because Table.Buffer breaks Query Folding, always filter and project on the source first.
- **Explanation (ID)**: Karena Power Query M bersifat lazy evaluation, Table.Distinct kerap mengabaikan urutan Table.Sort sebelumnya. Membungkus dengan Table.Buffer mengunci urutan di memori agar baris teratas bertahan, namun karena memutus Query Folding, pastikan semua filter server dilakukan sebelum buffer.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0021 — ex_powerquery | L3 (Analyze / situational_judgment)

- **EN Stem**: An analyst uses Power Query’s From Folder -> Combine Files wizard to consolidate monthly Excel workbooks. January’s sample file has a worksheet tab named "Jan2026", causing February’s workbook (tab named "Feb2026") to fail with "The key didn’t match any rows in the table." How should the Transform Sample File query be modified?
- **ID Stem**: Seorang analis memakai wizard From Folder -> Combine Files di Power Query untuk menggabungkan buku kerja Excel bulanan. Berkas sampel Januari memiliki tab bernama "Jan2026", menyebabkan berkas Februari (bernama tab "Feb2026") gagal dengan pesan "The key didn’t match any rows in the table." Bagaimana kueri Transform Sample File harus dimodifikasi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query M — Folder Connector & Transform Sample File | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Change the Merge Join Kind inside the main Combine query from Inner to Full Outer. | **ID:** Ubah Merge Join Kind di dalam kueri Combine utama dari Inner ke Full Outer.
  - _Rationale EN_: Combine Files uses Table.Combine (Append) via a custom function invocation, not a Merge Join Kind.
  - _Rationale ID_: Combine Files memanggil fungsi kustom per file lalu menggabungkannya secara Append, bukan memakai Merge Join Kind.
- [   ] `opt_1`: **EN:** Enable Use Original Column Name as Prefix when expanding the binary content column. | **ID:** Aktifkan Use Original Column Name as Prefix saat mengekspansi kolom konten biner.
  - _Rationale EN_: Prefix settings only change output column names after the Transform Sample File function succeeds; the error occurs inside the sample function.
  - _Rationale ID_: Pengaturan prefix tidak memperbaiki kegagalan pencarian nama tab di dalam fungsi Transform Sample File.
- [   ] `opt_2`: **EN:** Delete the fxTransformFile parameter and paste January and February sheets manually into one CSV. | **ID:** Hapus parameter fxTransformFile lalu tempel manual lembar Januari dan Februari ke satu CSV.
  - _Rationale EN_: Manual copy-pasting defeats automated folder consolidation entirely.
  - _Rationale ID_: Menyalin manual membuang seluruh tujuan otomatisasi penggabungan folder.
- [KEY] `opt_3`: **EN:** In Transform Sample File, filter [Kind] = "Sheet" and pick position {0}[Data] instead of "Jan2026". | **ID:** Pada Transform Sample File, filter [Kind] = "Sheet" dan pilih posisi {0}[Data] alih-alih nama "Jan2026".
  - _Rationale EN_: Correct: Selecting by [Kind] = "Sheet" and position {0} works regardless of what each monthly branch names its sheet tab.
  - _Rationale ID_: Benar: Memilih berdasar [Kind] = "Sheet" dan indeks posisi pertama {0} berhasil walau nama tab tiap bulan berbeda-beda.

- **Explanation (EN)**: By default, Combine Files generates a Transform Sample File query that navigates by literal sheet name (e.g., Source{[Item="Jan2026",Kind="Sheet"]}[Data]). Filtering Kind="Sheet" and selecting the first row positionally (Source{[Kind="Sheet"]}[Data] or Table.FirstN(...,1)) lets the pipeline ingest workbooks even when sheet names vary.
- **Explanation (ID)**: Secara bawaan, wizard Combine Files mengunci nama tab berkas sampel (misal "Jan2026"). Mengubah langkah di Transform Sample File agar memfilter Kind="Sheet" dan mengambil lembar pertama secara posisional membuat konsolidasi berjalan mulus walau nama tab berbeda tiap bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0022 — ex_powerquery | L1 (Understand / conceptual)

- **EN Stem**: An analyst builds one Staging_Orders query calling a slow REST API, disables Load on it, and creates three separate dimension/fact queries by clicking Reference on Staging_Orders—all three set to Load. How does Power Query behave during Refresh All?
- **ID Stem**: Seorang analis membangun satu kueri Staging_Orders yang memanggil REST API lambat, mematikan Load pada kueri tersebut, lalu membuat tiga kueri dimensi/fakta terpisah dengan mengeklik Reference pada Staging_Orders—ketiganya diatur Load aktif. Bagaimana perilaku Power Query saat Refresh All dijalankan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query Engine — Reference vs Duplicate Evaluation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Reference shares M logic, yet each loaded query still evaluates independently (3 API calls). | **ID:** Reference berbagi logika M, namun tiap kueri ter-Load tetap dievaluasi terpisah (3 panggilan API).
  - _Rationale EN_: Correct: Referencing avoids duplicating M code, but Power Query does not share persisted memory buffers across separate loaded queries during refresh.
  - _Rationale ID_: Benar: Reference menyatukan logika kode M, namun tidak berbagi cache hasil antar kueri output yang dimuat saat refresh.
- [   ] `opt_1`: **EN:** Disabling Load on Staging_Orders forces Power Query to cache the API response in RAM once and feed all three loaded queries from that single call. | **ID:** Mematikan Load pada Staging_Orders memaksa Power Query menyimpan respons API sekali di RAM untuk memasok ketiga kueri tersebut.
  - _Rationale EN_: Each loaded query runs an isolated evaluation session; disabling Load only prevents outputting Staging_Orders to a worksheet or data model.
  - _Rationale ID_: Setiap kueri output berjalan dalam sesi evaluasi terpisah; Disable Load hanya mencegah pemuatan tabel perantara ke lembar/model.
- [   ] `opt_2`: **EN:** Reference locks the three child queries into read-only mode so no downstream filters or column removals can be added. | **ID:** Reference mengunci ketiga kueri turunan ke mode baca-saja sehingga tidak ada filter atau penghapusan kolom yang bisa ditambahkan.
  - _Rationale EN_: Referenced queries freely support appending any downstream transformations independently.
  - _Rationale ID_: Kueri hasil Reference tetap bebas diberi langkah transformasi lanjutan secara terpisah.
- [   ] `opt_3`: **EN:** Duplicate shares the exact upstream cache across refreshes, whereas Reference always forces multiple source queries. | **ID:** Duplicate berbagi cache hulu yang sama antar refresh, sedangkan Reference selalu memaksa banyak kueri ke sumber.
  - _Rationale EN_: Neither Duplicate nor Reference shares persisted runtime cache across separate loaded queries in Excel/Power BI Desktop (use Dataflows/staging tables in DB for single-pull persistence).
  - _Rationale ID_: Baik Duplicate maupun Reference tidak berbagi cache persisten lintas kueri saat refresh (untuk satu kali tarikan, gunakan Dataflow atau tabel staging DB).

- **Explanation (EN)**: Referencing a query in Power Query creates a code dependency on the upstream query’s logic (so fixes to Staging_Orders propagate cleanly), unlike Duplicate which copies the script independently. However, during Refresh All, every loaded query evaluates its own lineage against the data source—meaning 3 loaded references trigger 3 REST calls unless staged in a Dataflow or database.
- **Explanation (ID)**: Reference menautkan ketergantungan kode M ke kueri hulu agar pemeliharaan terpusat (berbeda dari Duplicate yang menyalin kode secara terpisah). Namun saat Refresh All, setiap kueri output yang dimuat tetap mengeksekusi sumber secara independen kecuali disimpan dulu di tabel staging/Dataflow.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0023 — ex_powerquery | L2 (Apply / conceptual)

- **EN Stem**: An IoT machine log ordered by timestamp shows consecutive status blocks: Running (08:00–09:00), Idle (09:00–09:30), and Running again (09:30–11:00). Standard Power Query Group By merges both Running intervals into one global group. Which M parameter adjustment keeps each contiguous run separate?
- **ID Stem**: Log status mesin IoT yang diurutkan menurut waktu mencatat blok berurutan: Running (08:00–09:00), Idle (09:00–09:30), lalu Running lagi (09:30–11:00). Group By standar Power Query menggabungkan kedua interval Running menjadi satu grup global. Penyesuaian parameter M mana yang memisahkan tiap blok berurutan tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Power Query M — Table.Group & GroupKind.Local | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Apply Table.Pivot on Status before sorting the timestamp column. | **ID:** Terapkan Table.Pivot pada kolom Status sebelum mengurutkan kolom stempel waktu.
  - _Rationale EN_: Pivoting Status spreads statuses into columns and destroys sequential run boundaries.
  - _Rationale ID_: Melakukan pivot pada Status mengubah status menjadi kolom dan menghilangkan batas sesi berurutan.
- [KEY] `opt_1`: **EN:** Pass GroupKind.Local as the fourth argument in Table.Group to group only adjacent rows. | **ID:** Tambahkan GroupKind.Local sebagai argumen keempat Table.Group agar hanya baris bersebelahan digabung.
  - _Rationale EN_: Correct: Table.Group defaults to GroupKind.Global; setting GroupKind.Local creates a new group whenever the Status key changes.
  - _Rationale ID_: Benar: Bawaan Table.Group adalah GroupKind.Global; GroupKind.Local membentuk grup baru setiap kali nilai Status berubah di baris berikutnya.
- [   ] `opt_2`: **EN:** Use Table.Distinct with JoinKind.LeftOuter on the Status column. | **ID:** Gunakan Table.Distinct dengan JoinKind.LeftOuter pada kolom Status.
  - _Rationale EN_: Table.Distinct drops rows rather than aggregating min/max timestamps per run, and accepts no JoinKind parameter.
  - _Rationale ID_: Table.Distinct membuang baris alih-alih mengagregasi rentang waktu, dan tidak menerima parameter JoinKind.
- [   ] `opt_3`: **EN:** Switch Group By from Basic to Advanced and list Status twice in the grouping keys. | **ID:** Ubah Group By dari Basic ke Advanced lalu cantumkan Status dua kali sebagai kunci pengelompokan.
  - _Rationale EN_: Listing Status twice still evaluates with GroupKind.Global and collapses both Running sessions.
  - _Rationale ID_: Mencantumkan Status dua kali tetap menggunakan GroupKind.Global sehingga tetap menggabungkan kedua sesi Running.

- **Explanation (EN)**: By default, Table.Group uses GroupKind.Global (collecting all matching keys across the entire table). Passing GroupKind.Local as the 4th argument tells Power Query to group only consecutive rows sharing the key—producing three distinct sessions (Running, Idle, Running).
- **Explanation (ID)**: Secara bawaan, Table.Group memakai GroupKind.Global yang menyatukan seluruh nilai sama di seluruh tabel. Menambahkan argumen ke-4 GroupKind.Local hanya menggabungkan baris berurutan yang sama sehingga ketiga sesi (Running, Idle, Running) tetap terpisah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0024 — sql_joins_cte | L3 (Analyze / analytical)

- **EN Stem**: An analyst wants every customer in `customers`, along with their total `PAID` orders in `orders` (showing 0 or NULL for customers with no paid orders). She writes `SELECT c.id, COUNT(o.id) FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.status = 'PAID' GROUP BY c.id;`. Why do customers with zero paid orders vanish from the output, and how is it fixed?
- **ID Stem**: Seorang analis ingin menampilkan setiap pelanggan di tabel `customers` beserta jumlah pesanan berstatus `PAID` dari tabel `orders` (menampilkan 0 bagi yang belum membayar). Ia menulis `SELECT c.id, COUNT(o.id) FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.status = 'PAID' GROUP BY c.id;`. Mengapa pelanggan tanpa pesanan PAID menghilang dari hasil, dan bagaimana memperbaikinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Queries — Table Expressions & Outer Join Predicate Placement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Change `COUNT(o.id)` to `COUNT(*)` in the SELECT list so PostgreSQL retains customers rejected by WHERE. | **ID:** Ubah `COUNT(o.id)` menjadi `COUNT(*)` pada SELECT agar PostgreSQL mempertahankan pelanggan yang ditolak WHERE.
  - _Rationale EN_: WHERE executes before GROUP BY and COUNT; no aggregate change in SELECT can resurrect rows already removed by WHERE.
  - _Rationale ID_: WHERE dieksekusi sebelum GROUP BY dan COUNT; mengubah fungsi agregat tidak dapat mengembalikan baris yang sudah dibuang WHERE.
- [   ] `opt_1`: **EN:** Add `HAVING o.status = 'PAID'` instead of `WHERE o.status = 'PAID'` without altering the ON clause. | **ID:** Gunakan `HAVING o.status = 'PAID'` sebagai pengganti `WHERE` tanpa mengubah klausa ON.
  - _Rationale EN_: `o.status` is not grouped in `GROUP BY c.id`, raising an error and still failing to preserve unmatched customers.
  - _Rationale ID_: `o.status` tidak berada di GROUP BY sehingga memicu galat SQL serta tetap tidak mempertahankan pelanggan tanpa pesanan.
- [KEY] `opt_2`: **EN:** WHERE drops NULL-padded rows; move `o.status = 'PAID'` into the LEFT JOIN `ON` clause. | **ID:** WHERE membuang baris NULL; pindahkan `o.status = 'PAID'` ke dalam klausa `ON` LEFT JOIN.
  - _Rationale EN_: Correct: Moving `o.status = 'PAID'` to `ON` filters `orders` before outer-join preservation, keeping all customers with `COUNT(o.id) = 0`.
  - _Rationale ID_: Benar: Memindahkan syarat ke klausa `ON` menyaring tabel `orders` sebelum penggabungan luar sehingga semua pelanggan tetap muncul dengan nilai 0.
- [   ] `opt_3`: **EN:** Replace LEFT JOIN with RIGHT JOIN while keeping `WHERE o.status = 'PAID'` untouched. | **ID:** Ganti LEFT JOIN menjadi RIGHT JOIN sambil membiarkan `WHERE o.status = 'PAID'` apa adanya.
  - _Rationale EN_: RIGHT JOIN preserves unmatched `orders`, not `customers`, and still drops customers with no paid orders.
  - _Rationale ID_: RIGHT JOIN justru mempertahankan `orders` tanpa pelanggan dan tetap menghilangkan pelanggan tanpa pesanan PAID.

- **Explanation (EN)**: In SQL logical query processing, `FROM`/`JOIN` evaluates before `WHERE`. A `LEFT JOIN` emits unmatched `customers` with `o.status = NULL`, and `WHERE o.status = 'PAID'` evaluates `NULL = 'PAID'` as UNKNOWN, silently converting the outer join into an inner join. Moving `AND o.status = 'PAID'` into `ON` preserves all customers.
- **Explanation (ID)**: Dalam urutan eksekusi SQL, `JOIN` diproses sebelum `WHERE`. `LEFT JOIN` menghasilkan baris pelanggan dengan `o.status = NULL`, lalu `WHERE o.status = 'PAID'` menolak baris NULL tersebut sehingga berubah seperti `INNER JOIN`. Pindahkan syarat ke klausa `ON` agar semua pelanggan tetap tampil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0025 — sql_joins_cte | L3 (Analyze / short_case)

- **EN Stem**: A developer writes `SELECT id FROM users WHERE id NOT IN (SELECT manager_id FROM employees);` to list employees who manage nobody. In staging it worked, but in production it returns zero rows even though hundreds of staff are not managers. Inspection shows `employees.manager_id` is nullable for the CEO (`NULL`). Why did the query return zero rows, and what is the safest fix?
- **ID Stem**: Seorang pengembang menulis `SELECT id FROM users WHERE id NOT IN (SELECT manager_id FROM employees);` untuk mencari staf yang tidak membawahi siapa pun. Di lingkungan uji kueri berjalan normal, namun di produksi mengembalikan nol baris meski ratusan staf bukan manajer. Pemeriksaan menunjukkan kolom `manager_id` milik CEO bernilai `NULL`. Mengapa hasil menjadi nol baris, dan apa perbaikan paling aman?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Functions and Operators — Subquery Expressions (NOT IN vs NOT EXISTS) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** PostgreSQL automatically skips NULLs inside NOT IN, so the zero-row output must stem from missing B-tree indexes on `manager_id`. | **ID:** PostgreSQL otomatis mengabaikan NULL di dalam NOT IN, sehingga hasil nol baris pasti berasal dari ketiadaan indeks B-tree pada `manager_id`.
  - _Rationale EN_: Missing indexes slow queries down; they never alter boolean result sets, whereas NULL inside NOT IN always yields empty results per SQL standard.
  - _Rationale ID_: Ketiadaan indeks hanya memperlambat kinerja, bukan mengubah kebenaran hasil; nilai NULL di NOT IN sesuai standar SQL memang mengosongkan hasil.
- [   ] `opt_1`: **EN:** Wrap the outer column in `COALESCE(id, 0) NOT IN (...)` while leaving NULLs inside the subquery. | **ID:** Bungkus kolom luar dengan `COALESCE(id, 0) NOT IN (...)` sambil tetap membiarkan NULL di dalam subkueri.
  - _Rationale EN_: `0 <> NULL` still evaluates to UNKNOWN, leaving the entire NOT IN result empty.
  - _Rationale ID_: `0 <> NULL` tetap menghasilkan UNKNOWN sehingga hasil NOT IN tetap kosong.
- [   ] `opt_2`: **EN:** Replace `NOT IN` with `<> ALL` without filtering NULLs, because `<> ALL` ignores NULL rows in subqueries. | **ID:** Ganti `NOT IN` dengan `<> ALL` tanpa menyaring NULL karena `<> ALL` mengabaikan baris NULL pada subkueri.
  - _Rationale EN_: In SQL, `NOT IN` is defined identically to `<> ALL` and fails identically when any subquery row is NULL.
  - _Rationale ID_: Dalam standar SQL, `NOT IN` identik maknanya dengan `<> ALL` sehingga sama-sama mengembalikan nol baris saat ada NULL.
- [KEY] `opt_3`: **EN:** NULL inside NOT IN evaluates to UNKNOWN; rewrite using `NOT EXISTS (SELECT 1 FROM employees e WHERE e.manager_id = u.id)`. | **ID:** NULL di dalam NOT IN menghasilkan UNKNOWN; tulis ulang memakai `NOT EXISTS (SELECT 1 FROM employees e WHERE e.manager_id = u.id)`.
  - _Rationale EN_: Correct: `NOT IN` expands to `id <> v1 AND id <> NULL`, which never evaluates TRUE; `NOT EXISTS` tests row existence cleanly regardless of NULLs.
  - _Rationale ID_: Benar: `NOT IN` setara dengan `id <> v1 AND id <> NULL` yang tidak pernah TRUE; `NOT EXISTS` aman terhadap keberadaan NULL.

- **Explanation (EN)**: Under SQL three-valued logic (TRUE, FALSE, UNKNOWN), `x NOT IN (a, NULL)` means `x <> a AND x <> NULL`. Because `x <> NULL` is UNKNOWN, the `AND` expression can never be TRUE, returning zero rows. `NOT EXISTS` (or filtering `WHERE manager_id IS NOT NULL` inside the subquery) eliminates this classic trap.
- **Explanation (ID)**: Dalam logika tiga-nilai SQL, `x NOT IN (a, NULL)` berarti `x <> a AND x <> NULL`. Karena perbandingan dengan NULL selalu UNKNOWN, seluruh kondisi `WHERE` tidak pernah bernilai TRUE. Gunakan `NOT EXISTS` (atau pastikan `IS NOT NULL` pada subkueri) untuk menghindari jebakan ini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0026 — sql_joins_cte | L2 (Apply / quantitative)

- **EN Stem**: Four reps close quarterly deals totaling: Rep A = $100k, Rep B = $90k, Rep C = $90k, Rep D = $80k. A PostgreSQL query computes `ROW_NUMBER() OVER (ORDER BY rev DESC)`, `RANK() OVER (ORDER BY rev DESC)`, and `DENSE_RANK() OVER (ORDER BY rev DESC)`. What three ranking numbers are assigned to Rep D ($80k)?
- **ID Stem**: Empat tenaga penjual menutup transaksi kuartalan sebesar: Rep A = $100k, Rep B = $90k, Rep C = $90k, Rep D = $80k. Kueri PostgreSQL menghitung `ROW_NUMBER() OVER (ORDER BY rev DESC)`, `RANK() OVER (ORDER BY rev DESC)`, dan `DENSE_RANK() OVER (ORDER BY rev DESC)`. Tiga angka peringkat apa yang diterima oleh Rep D ($80k)?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Window Functions — ROW_NUMBER, RANK & DENSE_RANK | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** ROW_NUMBER = 4, RANK = 4, DENSE_RANK = 3. | **ID:** ROW_NUMBER = 4, RANK = 4, DENSE_RANK = 3.
  - _Rationale EN_: Correct: Rep D sits at row 4 (ROW_NUMBER=4), RANK leaves a gap after two #2 ties (4), and DENSE_RANK increments consecutively (3).
  - _Rationale ID_: Benar: Rep D di baris ke-4 (ROW_NUMBER=4), RANK melompati angka 3 setelah seri ganda di #2 (4), dan DENSE_RANK naik berurutan (3).
- [   ] `opt_1`: **EN:** ROW_NUMBER = 4, RANK = 3, DENSE_RANK = 3. | **ID:** ROW_NUMBER = 4, RANK = 3, DENSE_RANK = 3.
  - _Rationale EN_: RANK leaves a gap equal to the number of tied peers (1, 2, 2, 4), rather than outputting 3.
  - _Rationale ID_: RANK menyisakan celah sesuai jumlah nilai seri (1, 2, 2, 4), bukan menghasilkan 3.
- [   ] `opt_2`: **EN:** ROW_NUMBER = 3, RANK = 4, DENSE_RANK = 3. | **ID:** ROW_NUMBER = 3, RANK = 4, DENSE_RANK = 3.
  - _Rationale EN_: ROW_NUMBER never shares numbers on ties; it always assigns strictly unique integers 1, 2, 3, 4.
  - _Rationale ID_: ROW_NUMBER tidak pernah menyamakan nomor pada nilai seri; ia selalu memberi nomor unik 1, 2, 3, 4.
- [   ] `opt_3`: **EN:** ROW_NUMBER = 4, RANK = 4, DENSE_RANK = 4. | **ID:** ROW_NUMBER = 4, RANK = 4, DENSE_RANK = 4.
  - _Rationale EN_: DENSE_RANK guarantees contiguous distinct rank tiers (1, 2, 2, 3) without gaps.
  - _Rationale ID_: DENSE_RANK selalu menjaga urutan peringkat rapat tanpa lompatan angka (1, 2, 2, 3).

- **Explanation (EN)**: On [100k, 90k, 90k, 80k]: ROW_NUMBER assigns 1, 2, 3, 4; RANK assigns 1, 2, 2, 4 (skipping 3 because two rows tied at 2); DENSE_RANK assigns 1, 2, 2, 3 (no gaps). Use DENSE_RANK when filtering "top 3 distinct compensation tiers".
- **Explanation (ID)**: Pada urutan [100k, 90k, 90k, 80k]: ROW_NUMBER memberi 1, 2, 3, 4; RANK memberi 1, 2, 2, 4; dan DENSE_RANK memberi 1, 2, 2, 3 tanpa melompati angka.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0027 — sql_joins_cte | L3 (Analyze / quantitative)

- **EN Stem**: A table `tx` holds three rows ordered by `tx_date`: `(id=1, 2026-03-01, amt=100)`, `(id=2, 2026-03-02, amt=50)`, and `(id=3, 2026-03-02, amt=30)`. An engineer runs `SELECT id, SUM(amt) OVER (ORDER BY tx_date) AS run_sum FROM tx;` without specifying `ROWS` or `RANGE`. Because PostgreSQL defaults to `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, what `run_sum` value is printed for `id=2`?
- **ID Stem**: Tabel `tx` memiliki tiga baris terurut menurut `tx_date`: `(id=1, 2026-03-01, amt=100)`, `(id=2, 2026-03-02, amt=50)`, dan `(id=3, 2026-03-02, amt=30)`. Seorang insinyur menjalankan `SELECT id, SUM(amt) OVER (ORDER BY tx_date) AS run_sum FROM tx;` tanpa menuliskan `ROWS` atau `RANGE`. Karena bawaan PostgreSQL adalah `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, berapa nilai `run_sum` yang dicetak untuk baris `id=2`?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Window Functions — Frame Specification (RANGE vs ROWS) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 100, because peer ties on 2026-03-02 are excluded until the final row of the partition. | **ID:** 100, karena baris seri pada 2026-03-02 dikecualikan sampai baris terakhir partisi.
  - _Rationale EN_: RANGE includes all peer rows up to and including the current ORDER BY key, never excluding them.
  - _Rationale ID_: RANGE justru memasukkan semua baris peer pada tanggal yang sama, bukan menundanya.
- [KEY] `opt_1`: **EN:** 180, because default RANGE includes peer row id=3 sharing the same tx_date (2026-03-02). | **ID:** 180, karena mode bawaan RANGE mengikutsertakan baris peer id=3 yang bertanggal sama (2026-03-02).
  - _Rationale EN_: Correct: Under RANGE, "CURRENT ROW" means all rows with equal ORDER BY value (2026-03-02), summing 100 + 50 + 30 = 180.
  - _Rationale ID_: Benar: Pada RANGE, "CURRENT ROW" mencakup seluruh baris bernilai ORDER BY sama (2026-03-02), sehingga 100 + 50 + 30 = 180.
- [   ] `opt_2`: **EN:** 150, because PostgreSQL always processes running totals strictly one physical row at a time. | **ID:** 150, karena PostgreSQL selalu menghitung jumlah berjalan secara ketat satu baris fisik per langkah.
  - _Rationale EN_: 150 only occurs when explicitly specifying `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` or adding `, id` to `ORDER BY`.
  - _Rationale ID_: Angka 150 hanya muncul jika memakai `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` atau menambah `, id` pada `ORDER BY`.
- [   ] `opt_3`: **EN:** 80, because RANGE resets the running accumulator at each new calendar date. | **ID:** 80, karena RANGE mereset akumulator berjalan di setiap pergantian tanggal kalender.
  - _Rationale EN_: With `UNBOUNDED PRECEDING`, prior dates are not excluded; there is no `PARTITION BY tx_date` here.
  - _Rationale ID_: Dengan `UNBOUNDED PRECEDING`, tanggal sebelumnya tetap dihitung karena tidak ada klausa `PARTITION BY tx_date`.

- **Explanation (EN)**: When `ORDER BY` is present inside `OVER (...)` without an explicit frame clause, SQL defaults to `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`—grouping all tied `ORDER BY` peers together (180). Specify `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` (or include a unique tie-breaker like `ORDER BY tx_date, id`) for strict row-by-row running totals (150).
- **Explanation (ID)**: Jika klausa `ORDER BY` ditulis di dalam `OVER (...)` tanpa menyebutkan frame secara eksplisit, standar SQL memakai `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` yang menyatukan seluruh baris bernilai tanggal sama (180). Tambahkan `ROWS` atau kolom unik `, id` bila ingin penjumlahan ketat per baris (150).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0028 — sql_joins_cte | L2 (Apply / analytical)

- **EN Stem**: An analytics query computes month-over-month (MoM) percentage revenue change per SKU across a multi-SKU monthly summary table. Some SKUs recorded $0 revenue in their launch month. Which SQL expression prevents SKU boundary bleeding and avoids division-by-zero errors?
- **ID Stem**: Sebuah kueri analitik menghitung persentase pertumbuhan pendapatan bulan-ke-bulan (MoM) per SKU pada tabel ringkasan bulanan multi-SKU. Beberapa SKU mencatat pendapatan $0 pada bulan peluncurannya. Ekspresi SQL mana yang mencegah kebocoran data lintas SKU sekaligus menghindari galat pembagian nol?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Window Functions & Conditional Expressions — LAG and NULLIF | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Use `LEAD(rev) OVER (PARTITION BY yr_mo ORDER BY sku)` divided by `rev`. | **ID:** Gunakan `LEAD(rev) OVER (PARTITION BY yr_mo ORDER BY sku)` dibagi `rev`.
  - _Rationale EN_: Partitioning by `yr_mo` compares SKU A against SKU B in the same month rather than comparing one SKU across consecutive months.
  - _Rationale ID_: Mempartisi berdasarkan `yr_mo` membandingkan antar SKU berbeda pada bulan yang sama, bukan pertumbuhan bulan ke bulan.
- [   ] `opt_1`: **EN:** Self-join the table on `a.sku = b.sku AND a.yr_mo = b.yr_mo` with `SUM(rev)` inside `WHERE`. | **ID:** Lakukan self-join pada `a.sku = b.sku AND a.yr_mo = b.yr_mo` dengan `SUM(rev)` di dalam `WHERE`.
  - _Rationale EN_: Joining on the same month matches current month to itself rather than previous month, and aggregates are illegal in WHERE.
  - _Rationale ID_: Join pada bulan yang sama hanya mencocokkan bulan dengan dirinya sendiri, dan agregat dilarang di dalam WHERE.
- [KEY] `opt_2`: **EN:** `LAG(rev) OVER (PARTITION BY sku ORDER BY yr_mo)` in a CTE, divided by `NULLIF(prev_rev, 0)`. | **ID:** `LAG(rev) OVER (PARTITION BY sku ORDER BY yr_mo)` di CTE, dibagi `NULLIF(prev_rev, 0)`.
  - _Rationale EN_: Correct: PARTITION BY sku restarts LAG cleanly at each SKU boundary (returning NULL on month 1), and NULLIF(0, 0) turns zero denominators into NULL safely.
  - _Rationale ID_: Benar: PARTITION BY sku memulai ulang LAG di tiap batas SKU, dan NULLIF(prev_rev, 0) mengubah penyebut nol menjadi NULL agar tidak error.
- [   ] `opt_3`: **EN:** Compute `LAG(rev) OVER (ORDER BY sku, yr_mo)` and wrap the denominator in `COALESCE(prev_rev, 0)`. | **ID:** Hitung `LAG(rev) OVER (ORDER BY sku, yr_mo)` lalu bungkus penyebutnya dengan `COALESCE(prev_rev, 0)`.
  - _Rationale EN_: Omitting PARTITION BY leaks the previous SKU’s final month into the next SKU’s first month, and COALESCE(..., 0) creates division-by-zero crashes.
  - _Rationale ID_: Tanpa PARTITION BY, bulan terakhir SKU sebelumnya bocor ke SKU baru, dan COALESCE(..., 0) justru memicu galat pembagian nol.

- **Explanation (EN)**: `LAG(rev) OVER (PARTITION BY sku ORDER BY yr_mo)` looks back one period strictly within each SKU’s timeline, returning NULL for the first month. Wrapping the denominator in `NULLIF(prev_rev, 0)` cleanly returns NULL rather than throwing a division-by-zero exception when prior revenue is 0.
- **Explanation (ID)**: `LAG(rev) OVER (PARTITION BY sku ORDER BY yr_mo)` mengambil bulan sebelumnya khusus dalam partisi tiap SKU (menghasilkan NULL di bulan pertama). Membungkus penyebut dengan `NULLIF(prev_rev, 0)` menghasilkan NULL secara aman saat pendapatan bulan lalu bernilai nol.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0029 — sql_joins_cte | L2 (Apply / conceptual)

- **EN Stem**: To retrieve the single highest-value invoice per customer in PostgreSQL, a developer runs `SELECT customer_id, invoice_id, amount FROM invoices WHERE ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY amount DESC) = 1;`, which fails immediately with a syntax/semantic error. Why does PostgreSQL reject this, and what standard SQL pattern fixes it?
- **ID Stem**: Untuk mengambil satu faktur bernilai terbesar per pelanggan di PostgreSQL, seorang pengembang menjalankan `SELECT customer_id, invoice_id, amount FROM invoices WHERE ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY amount DESC) = 1;`, yang langsung ditolak dengan pesan galat. Mengapa PostgreSQL menolaknya, dan pola SQL standar apa yang memperbaikinya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Queries — WITH Queries (CTEs) & Window Evaluation Order | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move `ROW_NUMBER() OVER (...) = 1` from `WHERE` into `HAVING` on the same query block. | **ID:** Pindahkan `ROW_NUMBER() OVER (...) = 1` dari `WHERE` ke dalam `HAVING` pada blok kueri yang sama.
  - _Rationale EN_: Window functions execute after `HAVING` as well, so PostgreSQL rejects window functions in `HAVING` with the same error.
  - _Rationale ID_: Fungsi jendela dievaluasi sesudah `HAVING` sehingga PostgreSQL juga menolak fungsi jendela di dalam `HAVING`.
- [   ] `opt_1`: **EN:** Replace `ROW_NUMBER()` with `MAX(amount) OVER (...) = amount` inside the `WHERE` clause. | **ID:** Ganti `ROW_NUMBER()` dengan `MAX(amount) OVER (...) = amount` di dalam klausa `WHERE`.
  - _Rationale EN_: Any `OVER (...)` window expression is prohibited inside `WHERE`.
  - _Rationale ID_: Setiap ekspresi jendela berpola `OVER (...)` dilarang berada di dalam klausa `WHERE`.
- [   ] `opt_2`: **EN:** Add `GROUP BY customer_id, invoice_id, amount` before `WHERE` so window functions can execute early. | **ID:** Tambahkan `GROUP BY customer_id, invoice_id, amount` sebelum `WHERE` agar fungsi jendela dapat berjalan lebih awal.
  - _Rationale EN_: Adding `GROUP BY` never makes window functions legal inside `WHERE`.
  - _Rationale ID_: Menambahkan `GROUP BY` tidak pernah mengizinkan pemakaian fungsi jendela di klausa `WHERE`.
- [KEY] `opt_3`: **EN:** Window functions run after WHERE; compute `ROW_NUMBER()` in a CTE and filter `WHERE rn = 1` outside. | **ID:** Fungsi jendela berjalan setelah WHERE; hitung `ROW_NUMBER()` di CTE lalu filter `WHERE rn = 1` di luar.
  - _Rationale EN_: Correct: Placing the window expression in a CTE materializes `rn` before the outer query’s `WHERE` clause runs.
  - _Rationale ID_: Benar: Menaruh fungsi jendela di dalam CTE menghitung kolom `rn` terlebih dahulu sebelum disaring oleh `WHERE` kueri luar.

- **Explanation (EN)**: In SQL evaluation order (`FROM` -> `WHERE` -> `GROUP BY` -> `HAVING` -> Window Functions -> `SELECT` -> `ORDER BY`), window functions are only computed after `WHERE` and `HAVING` finish. Computing `ROW_NUMBER()` inside a CTE (or subquery) lets the outer `WHERE rn = 1` filter cleanly.
- **Explanation (ID)**: Dalam urutan eksekusi SQL, fungsi jendela baru dihitung setelah `WHERE`, `GROUP BY`, dan `HAVING` selesai. Oleh karena itu, bungkus `ROW_NUMBER()` di dalam CTE atau subkueri lalu saring `WHERE rn = 1` di kueri luar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0030 — sql_joins_cte | L5 (Synthesize / analytical)

- **EN Stem**: A manufacturing database stores parent-child Bill of Materials links in `bom(parent_part_id, child_part_id, qty)`. Data-entry errors occasionally introduce circular loops (Part A -> Part B -> Part A). How should a PostgreSQL `WITH RECURSIVE` query traverse the full explosion tree without spinning into an infinite loop?
- **ID Stem**: Basis data manufaktur menyimpan relasi induk-anak Bill of Materials pada tabel `bom(parent_part_id, child_part_id, qty)`. Kesalahan input sesekali menimbulkan siklus melingkar (Part A -> Part B -> Part A). Bagaimana kueri `WITH RECURSIVE` di PostgreSQL menelusuri seluruh pohon komponen tanpa terjebak perulangan tak berujung?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Queries — WITH RECURSIVE & CYCLE Clause | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use `UNION ALL` plus visited-path array tracking (`NOT child_part_id = ANY(path)`) or `CYCLE` clause. | **ID:** Gunakan `UNION ALL` dengan pelacakan array jalur (`NOT child_part_id = ANY(path)`) atau `CYCLE`.
  - _Rationale EN_: Correct: Tracking the ancestor path array (or using SQL-standard `CYCLE ... SET is_cycle USING path`) detects and terminates circular references immediately.
  - _Rationale ID_: Benar: Melacak array jalur leluhur (atau klausa `CYCLE`) mendeteksi perulangan melingkar dan langsung menghentikan cabang tersebut.
- [   ] `opt_1`: **EN:** Replace `WITH RECURSIVE` with three nested `LEFT JOIN` clauses so SQL automatically supports arbitrary 20-level BOM depth. | **ID:** Ganti `WITH RECURSIVE` dengan tiga `LEFT JOIN` bersarang agar SQL otomatis mendukung kedalaman BOM hingga 20 tingkat.
  - _Rationale EN_: Three fixed self-joins cap traversal strictly at 3 levels and cannot handle arbitrary depth.
  - _Rationale ID_: Tiga self-join statis hanya menjangkau maksimal 3 tingkat dan gagal pada hierarki yang lebih dalam.
- [   ] `opt_2`: **EN:** Omit the anchor query inside `WITH RECURSIVE` and use `CROSS JOIN` inside the recursive member. | **ID:** Hilangkan kueri jangkar di dalam `WITH RECURSIVE` lalu gunakan `CROSS JOIN` pada anggota rekursif.
  - _Rationale EN_: PostgreSQL requires a non-recursive term joined by `UNION`/`UNION ALL` to a recursive term; omitting the anchor is a syntax error.
  - _Rationale ID_: PostgreSQL mewajibkan anggota jangkar non-rekursif yang digabungkan dengan anggota rekursif via `UNION`/`UNION ALL`.
- [   ] `opt_3`: **EN:** Add `ORDER BY depth DESC` inside the recursive term so PostgreSQL halts automatically at circular rows. | **ID:** Tambahkan `ORDER BY depth DESC` di dalam anggota rekursif agar PostgreSQL otomatis berhenti pada baris melingkar.
  - _Rationale EN_: `ORDER BY` does not stop infinite recursion, and PostgreSQL forbids `ORDER BY` inside the recursive term of a CTE.
  - _Rationale ID_: `ORDER BY` tidak menghentikan siklus tak terbatas dan dilarang diletakkan di bagian rekursif CTE.

- **Explanation (EN)**: PostgreSQL recursive CTEs combine an initial anchor query with a recursive step via `UNION` or `UNION ALL`. Because `UNION ALL` does not deduplicate cycles automatically, you guard against corrupted circular BOM references using `NOT child_id = ANY(path)` or PostgreSQL 14+’s built-in `CYCLE` clause.
- **Explanation (ID)**: CTE rekursif PostgreSQL memadukan kueri jangkar awal dengan langkah rekursif lewat `UNION ALL`. Untuk mencegah perulangan tak terbatas akibat data melingkar, lacak jalur kunjungan lewat array (`NOT child_id = ANY(path)`) atau gunakan klausa standar `CYCLE` pada PostgreSQL.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0031 — sql_joins_cte | L2 (Apply / analytical)

- **EN Stem**: A merchant dashboard currently joins three separate aggregated CTEs over a 50-million-row `payments` table to report `total_tx`, `settled_amount`, and `refund_count` per merchant. Which standard SQL / PostgreSQL rewrite computes all three metrics in a single scan without `HAVING` conflicts?
- **ID Stem**: Sebuah dasbor merchant saat ini menggabungkan tiga CTE terpisah pada tabel `payments` berisi 50 juta baris untuk melaporkan `total_tx`, `settled_amount`, dan `refund_count` per merchant. Penulisan ulang SQL standar / PostgreSQL mana yang menghitung ketiga metrik tersebut dalam satu kali pemindaian tanpa konflik `HAVING`?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Value Expressions — Aggregate Expressions & FILTER Clause | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Use `DISTINCT ON (merchant_id)` together with `UNION` to pivot the three metrics automatically. | **ID:** Gunakan `DISTINCT ON (merchant_id)` bersama `UNION` untuk memutar ketiga metrik otomatis.
  - _Rationale EN_: `DISTINCT ON` keeps only one raw row per merchant rather than aggregating totals across all transactions.
  - _Rationale ID_: `DISTINCT ON` hanya mengambil satu baris mentah per merchant alih-alih menjumlahkan seluruh transaksi.
- [KEY] `opt_1`: **EN:** Use `COUNT(*)`, `SUM(amount) FILTER (WHERE status='SETTLED')`, and `COUNT(*) FILTER (WHERE status='REFUNDED')`. | **ID:** Gunakan `COUNT(*)`, `SUM(amount) FILTER (WHERE status='SETTLED')`, dan `COUNT(*) FILTER (WHERE status='REFUNDED')`.
  - _Rationale EN_: Correct: SQL-standard `FILTER (WHERE ...)` evaluates conditional aggregates simultaneously during one grouped pass.
  - _Rationale ID_: Benar: Klausa `FILTER (WHERE ...)` menghitung beberapa agregat bersyarat secara bersamaan dalam satu kali pemindaian `GROUP BY`.
- [   ] `opt_2`: **EN:** Add `HAVING status = 'SETTLED' OR status = 'REFUNDED'` and place all unfiltered aggregates in SELECT. | **ID:** Tambahkan `HAVING status = 'SETTLED' OR status = 'REFUNDED'` lalu taruh semua agregat tanpa syarat di SELECT.
  - _Rationale EN_: `HAVING` filters entire groups post-aggregation and discards `total_tx` rows outside those statuses.
  - _Rationale ID_: `HAVING` menyaring seluruh grup setelah agregasi dan tidak dapat memisahkan `SETTLED` dari `REFUNDED` per kolom.
- [   ] `opt_3`: **EN:** Write `WHERE status = 'SETTLED' AND status = 'REFUNDED'` before `GROUP BY merchant_id`. | **ID:** Tulis `WHERE status = 'SETTLED' AND status = 'REFUNDED'` sebelum `GROUP BY merchant_id`.
  - _Rationale EN_: A single row cannot hold two distinct `status` values simultaneously, returning zero rows.
  - _Rationale ID_: Satu baris tidak mungkin bernilai 'SETTLED' sekaligus 'REFUNDED' sehingga hasilnya kosong.

- **Explanation (EN)**: PostgreSQL supports the SQL-standard `agg(...) FILTER (WHERE condition)` syntax (equivalent to `CASE WHEN ...` inside `SUM`/`COUNT`), allowing multiple conditional metrics to be computed cleanly in a single table pass rather than joining multiple CTE scans.
- **Explanation (ID)**: PostgreSQL mendukung sintaks standar SQL `agg(...) FILTER (WHERE kondisi)` yang setara dengan `CASE WHEN`, sehingga berbagai metrik bersyarat dapat dihitung bersamaan dalam satu kali pemindaian tabel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0032 — sql_joins_cte | L2 (Apply / quantitative)

- **EN Stem**: A 6-row `leads` table has `email` values: `('a@x.com', 'b@x.com', 'a@x.com', NULL, 'c@x.com', NULL)`. What three integers does PostgreSQL return for `SELECT COUNT(*), COUNT(email), COUNT(DISTINCT email) FROM leads;`?
- **ID Stem**: Tabel `leads` berisi 6 baris dengan nilai kolom `email`: `('a@x.com', 'b@x.com', 'a@x.com', NULL, 'c@x.com', NULL)`. Tiga bilangan bulat apa yang dikembalikan PostgreSQL untuk `SELECT COUNT(*), COUNT(email), COUNT(DISTINCT email) FROM leads;`?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Aggregate Functions — COUNT(*) vs COUNT(expr) & NULL Handling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 4, 4, 3. | **ID:** 4, 4, 3.
  - _Rationale EN_: COUNT(*) counts every row in the table regardless of NULL columns, returning 6 rather than 4.
  - _Rationale ID_: COUNT(*) menghitung seluruh baris termasuk yang memiliki kolom NULL, sehingga hasilnya 6 bukan 4.
- [   ] `opt_1`: **EN:** 6, 4, 4. | **ID:** 6, 4, 4.
  - _Rationale EN_: COUNT(DISTINCT email) deduplicates the repeated `a@x.com` entry and excludes NULLs, giving 3 rather than 4.
  - _Rationale ID_: COUNT(DISTINCT email) menggabungkan entri ganda `a@x.com` dan mengecualikan NULL sehingga hasilnya 3, bukan 4.
- [KEY] `opt_2`: **EN:** 6, 4, 3. | **ID:** 6, 4, 3.
  - _Rationale EN_: Correct: COUNT(*) counts all 6 rows, COUNT(email) skips the 2 NULLs leaving 4, and COUNT(DISTINCT email) deduplicates `a@x.com` leaving 3.
  - _Rationale ID_: Benar: COUNT(*) menghitung semua 6 baris, COUNT(email) melewati 2 NULL menjadi 4, dan COUNT(DISTINCT email) menyaring duplikat menjadi 3.
- [   ] `opt_3`: **EN:** 6, 6, 4. | **ID:** 6, 6, 4.
  - _Rationale EN_: COUNT(email) never counts NULLs, and COUNT(DISTINCT email) never counts NULL as a fourth distinct value.
  - _Rationale ID_: COUNT(email) tidak menghitung NULL, dan COUNT(DISTINCT email) juga tidak menganggap NULL sebagai nilai unik keempat.

- **Explanation (EN)**: In SQL, `COUNT(*)` counts every row in the group (6), `COUNT(expr)` counts only non-NULL values (4), and `COUNT(DISTINCT expr)` counts distinct non-NULL values (3). Only `GROUP BY` or `SELECT DISTINCT` treats NULLs as a distinct bucket; aggregates ignore NULLs.
- **Explanation (ID)**: Dalam SQL, `COUNT(*)` menghitung seluruh baris (6), `COUNT(kolom)` hanya menghitung baris bukan NULL (4), sedangkan `COUNT(DISTINCT kolom)` menghitung nilai unik bukan NULL (3).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0033 — sql_joins_cte | L1 (Understand / conceptual)

- **EN Stem**: An accountant combines `journal_2025` and `journal_2026` using `UNION` instead of `UNION ALL`. Both tables include identical $50 bank-fee rows on separate unindexed import batches lacking unique IDs in the SELECT list. Why is `UNION` flawed here both functionally and computationally?
- **ID Stem**: Seorang akuntan menggabungkan tabel `journal_2025` dan `journal_2026` memakai `UNION` alih-alih `UNION ALL`. Kedua tabel memuat baris biaya bank $50 yang identik tanpa kolom ID unik di daftar SELECT. Mengapa penggunaan `UNION` bermasalah di sini baik secara fungsional maupun komputasi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Queries — Combining Queries (UNION vs UNION ALL) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** UNION requires identical column names across both SELECT lists, whereas UNION ALL fails if column types differ. | **ID:** UNION mewajibkan nama kolom yang persis sama di kedua SELECT, sementara UNION ALL gagal jika tipe kolom berbeda.
  - _Rationale EN_: Both UNION and UNION ALL align by column position and require compatible data types; first-query column names govern output headers for both.
  - _Rationale ID_: Baik UNION maupun UNION ALL menyelaraskan berdasarkan posisi kolom dan kompatibilitas tipe data.
- [   ] `opt_1`: **EN:** UNION removes NULL rows automatically from `journal_2025`, whereas UNION ALL converts NULLs to empty strings. | **ID:** UNION otomatis menghapus baris NULL dari `journal_2025`, sedangkan UNION ALL mengubah NULL menjadi string kosong.
  - _Rationale EN_: Neither UNION nor UNION ALL drops or converts NULLs (though UNION deduplicates two all-NULL rows down to one).
  - _Rationale ID_: Baik UNION maupun UNION ALL tidak menghapus maupun mengonversi nilai NULL.
- [   ] `opt_2`: **EN:** UNION ALL triggers an error whenever two tables share identical values across non-key columns. | **ID:** UNION ALL memunculkan galat setiap kali dua tabel memiliki nilai yang identik pada kolom non-kunci.
  - _Rationale EN_: Preserving identical rows without error or deduplication is the exact design purpose of UNION ALL.
  - _Rationale ID_: Mempertahankan baris identik tanpa galat dan tanpa deduplikasi justru merupakan fungsi utama UNION ALL.
- [KEY] `opt_3`: **EN:** UNION incurs a deduplication sort/hash and drops duplicate $50 rows; UNION ALL keeps all rows. | **ID:** UNION memicu pengurutan deduplikasi dan menghapus baris $50 kembar; UNION ALL menjaga seluruh baris.
  - _Rationale EN_: Correct: UNION eliminates duplicate projected rows across and within inputs, whereas UNION ALL appends rows in linear pass.
  - _Rationale ID_: Benar: UNION menghapus baris identik (baik di dalam satu tabel maupun lintas tabel), sedangkan UNION ALL menumpuk semua baris secara langsung.

- **Explanation (EN)**: In SQL, `UNION` behaves like `UNION ALL` followed by `SELECT DISTINCT` across the full result set—requiring an extra HashAggregate or Sort/Unique pass and collapsing identical legitimate records (such as two identical $50 fees). Always default to `UNION ALL` unless duplicate elimination is explicitly intended.
- **Explanation (ID)**: Dalam SQL, `UNION` menjalankan deduplikasi global atas seluruh kolom hasil—yang membebani memori serta diam-diam menghapus transaksi kembar yang sah seperti dua biaya bank $50. Selalu gunakan `UNION ALL` kecuali Anda memang sengaja ingin membuang duplikat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0034 — sql_joins_cte | L4 (Evaluate / situational_judgment)

- **EN Stem**: A PostgreSQL table `orders` holds 100 million rows and has a composite B-tree index on `(customer_id, order_date DESC)`. An endpoint needs the 3 most recent orders for a filtered set of 200 VIP customers (including VIPs with 0 orders). Which query strategy leverages the index most effectively?
- **ID Stem**: Tabel PostgreSQL `orders` menampung 100 juta baris dengan indeks B-tree komposit pada `(customer_id, order_date DESC)`. Sebuah endpoint membutuhkan 3 pesanan terbaru untuk 200 pelanggan VIP tertentu (termasuk VIP yang belum memiliki pesanan). Strategi kueri mana yang memanfaatkan indeks tersebut secara paling efisien?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Queries — LATERAL Subqueries & Top-N Per Group | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Filter the 200 VIPs and use `LEFT JOIN LATERAL (... ORDER BY o.order_date DESC LIMIT 3) sub ON true`. | **ID:** Saring 200 VIP lalu gunakan `LEFT JOIN LATERAL (... ORDER BY o.order_date DESC LIMIT 3) sub ON true`.
  - _Rationale EN_: Correct: LATERAL probes the `(customer_id, order_date DESC)` index 200 times stopping after 3 rows per VIP, while LEFT preserves VIPs with zero orders.
  - _Rationale ID_: Benar: LEFT JOIN LATERAL langsung memindai indeks `(customer_id, order_date DESC)` untuk 200 VIP dan berhenti tiap 3 baris, sambil tetap menjaga VIP tanpa pesanan.
- [   ] `opt_1`: **EN:** Use `SELECT DISTINCT ON (customer_id) ... FROM orders ORDER BY customer_id, order_date DESC` wrapped in a full-table CTE. | **ID:** Gunakan `SELECT DISTINCT ON (customer_id) ... FROM orders ORDER BY customer_id, order_date DESC` dalam CTE tabel penuh.
  - _Rationale EN_: `DISTINCT ON` returns strictly 1 row per customer (not 3), and scanning all 100M rows before joining VIPs wastes massive I/O.
  - _Rationale ID_: `DISTINCT ON` hanya mengembalikan tepat 1 baris per pelanggan (bukan 3) dan memindai jauh lebih banyak data.
- [   ] `opt_2`: **EN:** Use `CROSS JOIN LATERAL (... LIMIT 3)` without `LEFT`, because `CROSS JOIN LATERAL` preserves VIPs who have 0 orders. | **ID:** Gunakan `CROSS JOIN LATERAL (... LIMIT 3)` tanpa `LEFT`, karena `CROSS JOIN LATERAL` tetap mempertahankan VIP dengan 0 pesanan.
  - _Rationale EN_: If the lateral subquery returns 0 rows, `CROSS JOIN LATERAL` drops that VIP customer from the result (behaving like an inner join).
  - _Rationale ID_: Jika subkueri lateral menghasilkan 0 baris, `CROSS JOIN LATERAL` menghilangkan pelanggan VIP tersebut.
- [   ] `opt_3`: **EN:** Compute `ROW_NUMBER()` across all 100 million `orders` rows in an unpartitioned subquery before filtering VIP IDs. | **ID:** Hitung `ROW_NUMBER()` di seluruh 100 juta baris `orders` tanpa penyaringan awal sebelum memfilter ID VIP.
  - _Rationale EN_: Evaluating `ROW_NUMBER()` across 100M rows before filtering forces a full-table sort instead of 200 tiny index lookups.
  - _Rationale ID_: Menghitung `ROW_NUMBER()` pada 100 juta baris lebih dulu memaksa pengurutan seluruh tabel alih-alih 200 pencarian indeks.

- **Explanation (EN)**: `LEFT JOIN LATERAL (...) ON true` executes a correlated subquery per outer VIP row. Paired with an index on `(customer_id, order_date DESC)` and `LIMIT 3`, PostgreSQL performs 200 ultra-fast index probes instead of scanning 100 million rows—and `LEFT` keeps VIPs with zero orders.
- **Explanation (ID)**: `LEFT JOIN LATERAL (...) ON true` menjalankan subkueri berkorelasi untuk setiap baris VIP. Dengan indeks `(customer_id, order_date DESC)` dan `LIMIT 3`, PostgreSQL cukup melakukan 200 pencarian indeks cepat serta tetap mempertahankan VIP tanpa pesanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0035 — sql_joins_cte | L2 (Apply / analytical)

- **EN Stem**: An audit script reconciles `snapshot_yday` against `snapshot_today` using `FULL OUTER JOIN` on `sku` and filters changed discounts with `WHERE y.discount <> t.discount`. When a SKU’s discount changes from `NULL` yesterday to `10` today, the script fails to flag it. Which predicate detects every added, removed, and NULL-to-value change?
- **ID Stem**: Skrip audit membandingkan `snapshot_yday` dengan `snapshot_today` memakai `FULL OUTER JOIN` pada `sku` lalu menyaring perubahan diskon dengan `WHERE y.discount <> t.discount`. Saat diskon SKU berubah dari `NULL` kemarin menjadi `10` hari ini, skrip gagal mendeteksinya. Predikat mana yang mendeteksi seluruh perubahan termasuk transisi NULL?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Functions and Operators — Comparison Predicates (IS DISTINCT FROM) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Use `WHERE y.discount = t.discount IS NOT TRUE` across a `CROSS JOIN`. | **ID:** Gunakan `WHERE y.discount = t.discount IS NOT TRUE` pada `CROSS JOIN`.
  - _Rationale EN_: CROSS JOIN pairs every yesterday SKU with every today SKU rather than matching by `sku`.
  - _Rationale ID_: CROSS JOIN memasangkan setiap SKU kemarin dengan semua SKU hari ini tanpa mencocokkan kunci `sku`.
- [KEY] `opt_1`: **EN:** Use `WHERE y.discount IS DISTINCT FROM t.discount OR y.sku IS NULL OR t.sku IS NULL`. | **ID:** Gunakan `WHERE y.discount IS DISTINCT FROM t.discount OR y.sku IS NULL OR t.sku IS NULL`.
  - _Rationale EN_: Correct: `IS DISTINCT FROM` treats NULLs as equal to NULL and distinct from any non-NULL value, while `y.sku IS NULL OR t.sku IS NULL` catches added/deleted SKUs.
  - _Rationale ID_: Benar: `IS DISTINCT FROM` memperlakukan NULL sama dengan NULL dan berbeda dari nilai bukan NULL, sementara cek `sku IS NULL` menangkap SKU baru atau terhapus.
- [   ] `opt_2`: **EN:** Use `WHERE y.discount != t.discount` because `!=` evaluates NULL comparisons as TRUE. | **ID:** Gunakan `WHERE y.discount != t.discount` karena operator `!=` mengevaluasi perbandingan NULL sebagai TRUE.
  - _Rationale EN_: `!=` is merely an alias for `<>`; both return UNKNOWN when either side is NULL.
  - _Rationale ID_: `!=` hanyalah alias bagi `<>`; keduanya sama-sama menghasilkan UNKNOWN bila salah satu sisi bernilai NULL.
- [   ] `opt_3`: **EN:** Replace `FULL OUTER JOIN` with `INNER JOIN` and `COALESCE(y.discount, 0) <> COALESCE(t.discount, 0)`. | **ID:** Ganti `FULL OUTER JOIN` menjadi `INNER JOIN` dan `COALESCE(y.discount, 0) <> COALESCE(t.discount, 0)`.
  - _Rationale EN_: INNER JOIN drops brand-new or deleted SKUs, and `COALESCE(..., 0)` treats a transition from NULL (no discount) to 0% explicit discount as unchanged.
  - _Rationale ID_: INNER JOIN membuang SKU baru atau terhapus, dan `COALESCE(..., 0)` mengaburkan perbedaan antara NULL dan diskon 0%.

- **Explanation (EN)**: Unlike `<>`, which returns UNKNOWN whenever either operand is NULL, the SQL-standard `IS DISTINCT FROM` operator always returns a strict boolean (TRUE if one side is NULL and the other is not, FALSE if both are NULL). Combined with `FULL OUTER JOIN`, it cleanly catches inserts, deletes, and NULL-to-value mutations.
- **Explanation (ID)**: Berbeda dari `<>` yang menghasilkan UNKNOWN bila menyentuh NULL, operator standar SQL `IS DISTINCT FROM` selalu mengembalikan TRUE/FALSE murni (menganggap NULL berbeda dari nilai non-NULL). Dipadukan dengan `FULL OUTER JOIN`, seluruh mutasi data tertangkap akurat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0036 — sql_joins_cte | L3 (Analyze / analytical)

- **EN Stem**: A financial summary query uses `GROUP BY ROLLUP(region, channel)` on a sales table where some transactions legitimately have `channel IS NULL` (unassigned). As a result, each region prints two rows showing `channel` as NULL: one for unassigned sales and one for the regional subtotal. Which SQL function reliably distinguishes the subtotal row from real unassigned data?
- **ID Stem**: Kueri ringkasan keuangan memakai `GROUP BY ROLLUP(region, channel)` pada tabel penjualan di mana sebagian transaksi memang memiliki `channel IS NULL` (belum dikategorikan). Akibatnya tiap wilayah menampilkan dua baris dengan `channel` bernilai NULL: satu untuk data belum terkategori dan satu untuk subtotal wilayah. Fungsi SQL mana yang membedakan baris subtotal dari data NULL asli?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Queries — GROUPING SETS, CUBE, ROLLUP & GROUPING() | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** `COUNT(channel) = 0`, because ROLLUP subtotals always set channel counts to zero. | **ID:** `COUNT(channel) = 0`, karena subtotal ROLLUP selalu mengatur hitungan channel menjadi nol.
  - _Rationale EN_: The regional subtotal row aggregates all non-null channels across the region, so `COUNT(channel)` is positive, not zero.
  - _Rationale ID_: Baris subtotal wilayah justru menjumlahkan seluruh channel di wilayah tersebut sehingga `COUNT(channel)` bernilai positif.
- [   ] `opt_1`: **EN:** `DENSE_RANK() OVER (PARTITION BY region ORDER BY channel NULLS LAST)` inside `HAVING`. | **ID:** `DENSE_RANK() OVER (PARTITION BY region ORDER BY channel NULLS LAST)` di dalam `HAVING`.
  - _Rationale EN_: Window functions cannot run in `HAVING` and do not differentiate synthesized ROLLUP NULLs from table NULLs.
  - _Rationale ID_: Fungsi jendela tidak boleh berada di `HAVING` dan tidak membedakan NULL sintetis dari NULL asli.
- [KEY] `opt_2`: **EN:** `GROUPING(channel)`, which returns 1 for aggregated subtotal rows and 0 for genuine source-data rows (including real NULLs). | **ID:** `GROUPING(channel)`, yang mengembalikan 1 untuk baris subtotal hasil agregasi dan 0 untuk baris data sumber asli (termasuk NULL asli).
  - _Rationale EN_: Correct: `CASE WHEN GROUPING(channel) = 1 THEN 'All Channels' ELSE COALESCE(channel, 'Unassigned') END` separates subtotals cleanly.
  - _Rationale ID_: Benar: `GROUPING(channel) = 1` menandai baris subtotal ROLLUP sedangkan 0 menandai nilai NULL bawaan tabel sumber.
- [   ] `opt_3`: **EN:** `COALESCE(channel, 'Subtotal')`, which automatically labels only the ROLLUP subtotal row and leaves real NULLs blank. | **ID:** `COALESCE(channel, 'Subtotal')`, yang otomatis melabeli baris subtotal ROLLUP saja dan membiarkan NULL asli tetap kosong.
  - _Rationale EN_: COALESCE cannot tell whether a NULL came from ROLLUP synthesis or source data, so it labels both rows "Subtotal".
  - _Rationale ID_: COALESCE tidak bisa membedakan asal NULL sehingga kedua baris sama-sama dilabeli "Subtotal".

- **Explanation (EN)**: When using `ROLLUP`, `CUBE`, or `GROUPING SETS`, synthesized subtotal columns appear as `NULL`. The SQL-standard `GROUPING(col)` function returns `1` when `col` is aggregated away into a subtotal and `0` when `col` is an actual grouping value (even if that value is `NULL`).
- **Explanation (ID)**: Saat memakai `ROLLUP`, `CUBE`, atau `GROUPING SETS`, kolom pembentuk subtotal ditampilkan sebagai `NULL`. Fungsi standar SQL `GROUPING(kolom)` mengembalikan `1` jika baris tersebut adalah subtotal agregasi dan `0` jika berasal dari nilai asli tabel (meskipun bernilai `NULL`).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0037 — sql_joins_cte | L3 (Analyze / situational_judgment)

- **EN Stem**: A marketing query in PostgreSQL runs `SELECT campaign_id, converted_cnt / total_cnt * 100.0 AS conv_pct FROM stats;` where both `converted_cnt` (45) and `total_cnt` (100) are `INTEGER` columns. Every campaign under 100% prints `0.0`. Why does this happen, and how should it be corrected?
- **ID Stem**: Kueri pemasaran di PostgreSQL menjalankan `SELECT campaign_id, converted_cnt / total_cnt * 100.0 AS conv_pct FROM stats;` dengan kolom `converted_cnt` (45) dan `total_cnt` (100) bertipe `INTEGER`. Setiap kampanye di bawah 100% menghasilkan `0.0`. Mengapa ini terjadi, dan bagaimana memperbaikinya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Data Types & Mathematical Operators — Integer Division | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wrap the outer result in `ROUND(converted_cnt / total_cnt * 100.0, 2)` without changing the division. | **ID:** Bungkus hasil luar dengan `ROUND(converted_cnt / total_cnt * 100.0, 2)` tanpa mengubah pembagiannya.
  - _Rationale EN_: Rounding `0.0` still produces `0.00` because truncation already occurred inside `converted_cnt / total_cnt`.
  - _Rationale ID_: Membulatkan `0.0` tetap menghasilkan `0.00` karena pemotongan bilangan bulat sudah terjadi di pembagian awal.
- [   ] `opt_1`: **EN:** Switch `100.0` to `100` so PostgreSQL promotes the expression to IEEE-754 double precision automatically. | **ID:** Ubah `100.0` menjadi `100` agar PostgreSQL otomatis mempromosikan ekspresi ke tipe presisi ganda.
  - _Rationale EN_: Using integer `100` keeps the entire expression as `integer`, yielding `0` instead of `0.0`.
  - _Rationale ID_: Memakai `100` bertipe integer justru membuat seluruh perhitungan tetap bilangan bulat dan menghasilkan `0`.
- [   ] `opt_2`: **EN:** Use `SUM(converted_cnt) / SUM(total_cnt)` because aggregate functions automatically bypass PostgreSQL integer division. | **ID:** Gunakan `SUM(converted_cnt) / SUM(total_cnt)` karena fungsi agregat otomatis menonaktifkan pembagian bilangan bulat PostgreSQL.
  - _Rationale EN_: `SUM(integer)` returns `bigint`, and `bigint / bigint` still performs truncating integer division (`45 / 100 = 0`).
  - _Rationale ID_: `SUM(integer)` bertipe `bigint`, dan pembagian `bigint / bigint` tetap memotong pecahan menjadi `0`.
- [KEY] `opt_3`: **EN:** `integer / integer` truncates (`45 / 100 = 0`) before multiplying; cast via `converted_cnt::numeric / NULLIF(total_cnt, 0) * 100`. | **ID:** `integer / integer` memotong pecahan (`45 / 100 = 0`) sebelum dikali; cast via `converted_cnt::numeric / NULLIF(total_cnt, 0) * 100`.
  - _Rationale EN_: Correct: Left-to-right evaluation performs integer truncation (`45 / 100 = 0`), then `0 * 100.0 = 0.0`. Casting one operand to `numeric` preserves decimals.
  - _Rationale ID_: Benar: Urutan evaluasi kiri-ke-kanan menjalankan pembagian bilangan bulat (`45 / 100 = 0`) sebelum dikali `100.0`. Cast ke `numeric` menjaga angka desimal.

- **Explanation (EN)**: Unlike Excel or JavaScript, PostgreSQL treats `integer / integer` (and `bigint / bigint`) as truncating integer division. Because `/` and `*` share equal precedence and evaluate left-to-right, `45 / 100 * 100.0` computes `0 * 100.0 = 0.0`. Multiply by `100.0` first or explicitly cast (`::numeric`) alongside `NULLIF(..., 0)`.
- **Explanation (ID)**: Berbeda dari Excel, PostgreSQL melakukan pembagian bilangan bulat berpemotongan saat membagi dua tipe `integer` atau `bigint`. Karena `/` dan `*` dievaluasi dari kiri ke kanan, `45 / 100 * 100.0` menghasilkan `0 * 100.0 = 0.0`. Lakukan cast `::numeric` lebih dahulu dan gunakan `NULLIF`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0038 — sql_joins_cte | L4 (Evaluate / situational_judgment)

- **EN Stem**: A legacy HR report runs `SELECT e.emp_id, e.salary, (SELECT AVG(e2.salary) FROM employees e2 WHERE e2.dept_id = e.dept_id) AS dept_avg FROM employees e;` and times out when run across a 5-million-row historical payroll snapshot. Which refactor preserves identical output semantics while cutting table passes?
- **ID Stem**: Sebuah laporan HR lawas menjalankan `SELECT e.emp_id, e.salary, (SELECT AVG(e2.salary) FROM employees e2 WHERE e2.dept_id = e.dept_id) AS dept_avg FROM employees e;` dan mengalami timeout saat dijalankan pada arsip penggajian 5 juta baris. Refaktor mana yang mempertahankan hasil identik sekaligus memangkas pemindaian tabel?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Window Functions — Replacing Correlated Subqueries | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Replace with a single-pass window function: `AVG(salary) OVER (PARTITION BY dept_id)`. | **ID:** Ganti memakai fungsi jendela satu lintasan: `AVG(salary) OVER (PARTITION BY dept_id)`.
  - _Rationale EN_: Correct: Window `AVG(...) OVER (PARTITION BY dept_id)` computes per-department averages in a single pass without collapsing employee rows.
  - _Rationale ID_: Benar: `AVG(...) OVER (PARTITION BY dept_id)` menghitung rata-rata per departemen dalam satu alur tanpa menghilangkan baris karyawan.
- [   ] `opt_1`: **EN:** Move the correlated subquery from the SELECT list into a `HAVING` clause on `emp_id`. | **ID:** Pindahkan subkueri berkorelasi dari daftar SELECT ke klausa `HAVING` pada `emp_id`.
  - _Rationale EN_: `HAVING` filters groups rather than projecting a computed `dept_avg` column.
  - _Rationale ID_: `HAVING` hanya menyaring grup dan tidak menghasilkan kolom `dept_avg` di output.
- [   ] `opt_2`: **EN:** Add `GROUP BY dept_id` directly to the outer query without changing the SELECT list. | **ID:** Tambahkan `GROUP BY dept_id` langsung pada kueri luar tanpa mengubah daftar SELECT.
  - _Rationale EN_: Grouping by `dept_id` fails because `e.emp_id` and `e.salary` are ungrouped, and collapses individual employee rows.
  - _Rationale ID_: Menambah `GROUP BY dept_id` gagal karena `emp_id` tidak dikelompokkan dan menghilangkan rincian tiap karyawan.
- [   ] `opt_3`: **EN:** Convert the subquery into a `CROSS JOIN` against the entire `employees` table. | **ID:** Ubah subkueri menjadi `CROSS JOIN` terhadap seluruh tabel `employees`.
  - _Rationale EN_: A `CROSS JOIN` produces 5M × 5M = 25 trillion rows, worsening performance catastrophically.
  - _Rationale ID_: `CROSS JOIN` menghasilkan perkalian kartesian 5 juta × 5 juta baris yang justru menghancurkan kinerja.

- **Explanation (EN)**: When a correlated scalar subquery in SELECT merely computes a group summary (`AVG`, `SUM`, `COUNT`) at a coarser grain (`dept_id`), replacing it with `AVG(salary) OVER (PARTITION BY dept_id)` (or a pre-aggregated CTE joined once on `dept_id`) eliminates repeated lookups and scales cleanly.
- **Explanation (ID)**: Saat subkueri skalar berkorelasi hanya menghitung ringkasan grup per departemen, menggantinya dengan fungsi jendela `AVG(salary) OVER (PARTITION BY dept_id)` atau CTE pra-agregasi mengurangi pemindaian berulang dan mempertahankan setiap baris karyawan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0039 — bi_recon_perf | L3 (Analyze / quantitative)

- **EN Stem**: Order `#1042` has an `order_total` of `$500` in `orders`. In `shipments`, order `#1042` was split into 3 partial boxes; in `payments`, it was settled via 2 installment transactions. An analyst runs `SELECT SUM(o.order_total) FROM orders o JOIN shipments s ON o.id = s.order_id JOIN payments p ON o.id = p.order_id WHERE o.id = 1042;`. What inflated total does SQL return, and how is fan-out prevented?
- **ID Stem**: Pesanan `#1042` memiliki nilai `order_total` sebesar `$500` di tabel `orders`. Pada tabel `shipments`, pesanan `#1042` terpecah menjadi 3 pengiriman parsial; pada tabel `payments`, pesanan tersebut dilunasi lewat 2 transaksi cicilan. Seorang analis menjalankan `SELECT SUM(o.order_total) FROM orders o JOIN shipments s ON o.id = s.order_id JOIN payments p ON o.id = p.order_id WHERE o.id = 1042;`. Berapa total tergelembung yang dikembalikan SQL, dan bagaimana mencegah fan-out tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Analytical SQL Patterns — Avoiding Join Fan-Out Traps | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $500, because PostgreSQL automatically deduplicates `orders.order_total` when joining child tables. | **ID:** $500, karena PostgreSQL otomatis mendeduplikasi `orders.order_total` saat menggabungkan tabel anak.
  - _Rationale EN_: SQL never deduplicates repeated parent attributes in a join; `SUM` blindly adds all 6 rows.
  - _Rationale ID_: SQL tidak pernah otomatis mendeduplikasi nilai tabel induk pada hasil join; `SUM` tetap menjumlahkan seluruh 6 baris.
- [KEY] `opt_1`: **EN:** $3,000 (6× fan-out); pre-aggregate child tables per `order_id` in CTEs before joining. | **ID:** $3.000 (fan-out 6×); agregasikan tabel anak per `order_id` di CTE sebelum join.
  - _Rationale EN_: Correct: 3 × 2 = 6 rows × $500 = $3,000; aggregating child tables down to the `order_id` grain first keeps cardinality 1:1.
  - _Rationale ID_: Benar: 3 × 2 = 6 baris × $500 = $3.000; menyusutkan tabel anak ke grain `order_id` terlebih dahulu menjaga relasi 1:1.
- [   ] `opt_2`: **EN:** $1,500 (3× fan-out); prevent it by switching from INNER JOIN to LEFT JOIN. | **ID:** $1.500 (fan-out 3×); cegah dengan mengganti INNER JOIN menjadi LEFT JOIN.
  - _Rationale EN_: LEFT JOIN still multiplies 3 × 2 = 6 rows ($3,000) when matches exist on both sides.
  - _Rationale ID_: LEFT JOIN tetap mengalikan 3 × 2 = 6 baris ($3.000) selama pasangan di kedua sisi ada.
- [   ] `opt_3`: **EN:** $2,500 (5× fan-out from 3 + 2); prevent it by using UNION ALL across shipments and payments. | **ID:** $2.500 (fan-out 5× dari 3 + 2); cegah dengan memakai UNION ALL pada shipments dan payments.
  - _Rationale EN_: Joins multiply cardinalities (3 × 2 = 6), never add them (3 + 2 = 5).
  - _Rationale ID_: Join mengalikan kardinalitas (3 × 2 = 6), bukan menjumlahkannya (3 + 2 = 5).

- **Explanation (EN)**: Joining two independent 1:N child tables (`shipments` and `payments`) onto `orders` creates a Cartesian fan-out per order (3 × 2 = 6 rows), inflating `SUM(o.order_total)` sixfold to $3,000. Always aggregate child metrics to `order_id` grain in separate CTEs before joining, or keep separate fact tables in a Star Schema.
- **Explanation (ID)**: Menggabungkan dua tabel anak 1:N secara bersamaan ke tabel induk `orders` menimbulkan perkalian kartesian lokal per pesanan (3 × 2 = 6 baris), menggelembungkan `SUM(o.order_total)` 6 kali lipat menjadi $3.000. Selalu agregasikan tabel anak ke grain `order_id` di CTE sebelum join.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0040 — bi_recon_perf | L4 (Evaluate / quantitative)

- **EN Stem**: At month-end close, the Accounts Receivable (AR) subledger totals $1,250,000 while the General Ledger (GL) control account stands at $1,285,000 (a $35,000 raw gap). Investigation verifies two valid reconciling items: (1) a $20,000 manual top-side journal entry booked directly to the GL awaiting next month’s subledger import, and (2) an erroneous $8,000 duplicate invoice posted in the GL only. What remaining unexplained variance must still be investigated?
- **ID Stem**: Pada tutup buku akhir bulan, subledger Piutang Usaha (AR) berjumlah $1.250.000 sementara akun kontrol Buku Besar (GL) tercatat $1.285.000 (selisih mentah $35.000). Investigasi memverifikasi dua item rekonsiliasi: (1) jurnal penyesuaian manual $20.000 yang dibukukan langsung ke GL menunggu impor subledger bulan depan, dan (2) duplikasi faktur keliru sebesar $8.000 yang hanya tercatat di GL. Berapa sisa selisih tak terjelaskan yang masih harus diinvestigasi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality & Financial Reconciliation Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $15,000 unexplained variance, ignoring the $8,000 error because errors cannot serve as reconciling items. | **ID:** $15.000 selisih tak terjelaskan, mengabaikan kesalahan $8.000 karena galat tidak boleh menjadi item rekonsiliasi.
  - _Rationale EN_: Identifying a known posting error accounts for $8,000 of the $35,000 tie-out variance while scheduling a reversing GL entry.
  - _Rationale ID_: Kesalahan pembukuan yang sudah teridentifikasi menjelaskan $8.000 dari selisih $35.000 sambil menunggu jurnal pembalik.
- [   ] `opt_1`: **EN:** $0 unexplained variance, because $20,000 timing differences always cover any remaining subledger rounding. | **ID:** $0 selisih tak terjelaskan, karena perbedaan waktu $20.000 otomatis menutup sisa pembulatan subledger.
  - _Rationale EN_: $7,000 exceeds immaterial rounding and remains completely unaccounted for.
  - _Rationale ID_: $7.000 terlalu besar untuk pembulatan dan tetap belum memiliki penjelasan transaksi.
- [KEY] `opt_2`: **EN:** $7,000 unexplained variance ($35,000 raw gap minus $28,000 verified GL items). | **ID:** $7.000 selisih tak terjelaskan (selisih mentah $35.000 dikurangi $28.000 item GL terverifikasi).
  - _Rationale EN_: Correct: Subtracting both GL-side excesses ($20k timing + $8k duplicate = $28k) from $1,285k gives $1,257k vs $1,250k subledger = $7,000.
  - _Rationale ID_: Benar: Mengurangi selisih awal $35.000 dengan $20.000 jurnal manual dan $8.000 duplikat GL menyisakan $7.000 yang belum terjawab.
- [   ] `opt_3`: **EN:** $23,000 unexplained variance, obtained by adding the $8,000 duplicate instead of subtracting it from GL. | **ID:** $23.000 selisih tak terjelaskan, diperoleh dengan menambahkan duplikat $8.000 alih-alih menguranginya dari GL.
  - _Rationale EN_: Because the $8,000 duplicate inflated the GL, reversing it reduces the GL excess toward the subledger rather than widening the unexplained gap.
  - _Rationale ID_: Karena duplikat $8.000 menggelembungkan sisi GL, koreksinya memperkecil selisih terhadap subledger, bukan memperbesar menjadi $23.000.

- **Explanation (EN)**: In a structured GL-to-Subledger reconciliation schedule, raw GL ($1,285,000) minus verified GL-only items ($20,000 timing + $8,000 duplicate posting) yields an adjusted GL of $1,257,000 against $1,250,000 subledger—isolating an unresolved $7,000 gap for drill-down.
- **Explanation (ID)**: Dalam jadwal rekonsiliasi GL-ke-Subledger, GL mentah ($1.285.000) dikurangi item khusus GL terverifikasi ($20.000 selisih waktu + $8.000 duplikat pembukuan) menghasilkan GL tersesuaikan $1.257.000 dibanding subledger $1.250.000, menyisakan $7.000 yang harus ditelusuri.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0041 — bi_recon_perf | L3 (Analyze / short_case)

- **EN Stem**: After bulk-loading 2 million new invoices into PostgreSQL, a BI extract slows from 2 seconds to 9 minutes. Running `EXPLAIN (ANALYZE, BUFFERS)` reveals `Nested Loop ... (cost=... rows=12) (actual time=... rows=480000)`. What root cause explains the terrible Nested Loop choice, and what immediately restores accurate cardinality estimation?
- **ID Stem**: Setelah memuat massal 2 juta faktur baru ke PostgreSQL, ekstraksi BI melambat dari 2 detik menjadi 9 menit. Hasil `EXPLAIN (ANALYZE, BUFFERS)` menunjukkan `Nested Loop ... (cost=... rows=12) (actual time=... rows=480000)`. Akar masalah apa yang menyebabkan pilihan Nested Loop yang buruk tersebut, dan apa yang langsung memulihkan estimasi kardinalitas yang akurat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Performance Tips — Using EXPLAIN & ANALYZE Statistics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Set `enable_hashjoin = off` globally in `postgresql.conf` so Nested Loop runs in parallel. | **ID:** Atur `enable_hashjoin = off` secara global di `postgresql.conf` agar Nested Loop berjalan paralel.
  - _Rationale EN_: Disabling Hash Join forces Nested Loops even more aggressively, worsening bulk-join throughput.
  - _Rationale ID_: Mematikan Hash Join justru memaksa Nested Loop lebih sering dan memperlambat penggabungan data besar.
- [   ] `opt_1`: **EN:** Drop all B-tree indexes on the invoice table because B-tree indexes cause EXPLAIN to miscount row estimates. | **ID:** Hapus semua indeks B-tree pada tabel faktur karena indeks B-tree menyebabkan EXPLAIN salah menaksir jumlah baris.
  - _Rationale EN_: Indexes accelerate lookups; cardinality estimates come from `pg_statistic` populated by `ANALYZE` / autovacuum, not from dropping indexes.
  - _Rationale ID_: Estimasi jumlah baris berasal dari tabel statistik `pg_statistic` yang diperbarui `ANALYZE`, bukan kesalahan keberadaan indeks.
- [   ] `opt_2`: **EN:** Replace `EXPLAIN (ANALYZE, BUFFERS)` with `SELECT DISTINCT` to force PostgreSQL to recalculate table row counts automatically. | **ID:** Ganti kueri dengan `SELECT DISTINCT` agar PostgreSQL menghitung ulang jumlah baris tabel secara otomatis.
  - _Rationale EN_: `SELECT DISTINCT` only deduplicates query output and never refreshes planner `pg_statistic` histograms.
  - _Rationale ID_: `SELECT DISTINCT` hanya menyaring baris keluaran dan tidak memperbarui statistik perencana kueri.
- [KEY] `opt_3`: **EN:** Stale planner stats misestimated 480k rows as 12; run `ANALYZE` on those tables. | **ID:** Statistik perencana usang menaksir 480rb baris sebagai 12; jalankan `ANALYZE` pada tabel terkait.
  - _Rationale EN_: Correct: The huge `rows=12` vs `actual rows=480000` gap shows out-of-date histograms; updating stats lets the planner pick a Hash Join instead of 480k Nested Loop probes.
  - _Rationale ID_: Benar: Selisih tajam `rows=12` dibanding `actual rows=480000` menandakan histogram usang; `ANALYZE` memicu perencana beralih ke Hash Join yang cepat.

- **Explanation (EN)**: Comparing estimated `rows` against `actual rows` in `EXPLAIN (ANALYZE, BUFFERS)` is the primary way to spot bad PostgreSQL plans. A 40,000× underestimate (`12` vs `480,000`) right after a bulk load points directly to stale planner statistics—fixed immediately with `ANALYZE` (and `CREATE STATISTICS` when multi-column predicates correlate).
- **Explanation (ID)**: Membandingkan angka estimasi `rows` dengan `actual rows` pada `EXPLAIN (ANALYZE, BUFFERS)` adalah langkah utama mendiagnosis rencana kueri buruk. Selisih ekstrem (12 vs 480.000) pasca-muat massal menandakan statistik usang yang diatasi dengan `ANALYZE`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0042 — bi_recon_perf | L2 (Apply / analytical)

- **EN Stem**: A PostgreSQL `ledger` table (80 million rows) has a B-tree index on `posted_at` (`TIMESTAMPTZ`), yet `WHERE EXTRACT(YEAR FROM posted_at) = 2026` triggers a full Sequential Scan. Which predicate rewrite makes the query SARGable so it uses the existing `posted_at` B-tree index without building a new index?
- **ID Stem**: Tabel `ledger` PostgreSQL (80 juta baris) memiliki indeks B-tree pada kolom `posted_at` (`TIMESTAMPTZ`), tetapi `WHERE EXTRACT(YEAR FROM posted_at) = 2026` tetap memicu Sequential Scan penuh. Penulisan ulang predikat mana yang membuat kueri SARGable sehingga langsung memakai indeks B-tree `posted_at` yang sudah ada tanpa membuat indeks baru?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Indexes — B-Tree Range Predicates & SARGability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Rewrite to a half-open range: `WHERE posted_at >= '2026-01-01 00:00:00+00' AND posted_at < '2027-01-01 00:00:00+00'`. | **ID:** Ubah menjadi rentang setengah terbuka: `WHERE posted_at >= '2026-01-01 00:00:00+00' AND posted_at < '2027-01-01 00:00:00+00'`.
  - _Rationale EN_: Correct: Leaving `posted_at` unwrapped on the left side allows PostgreSQL to execute an Index Range Scan directly on the existing B-tree index.
  - _Rationale ID_: Benar: Membiarkan kolom `posted_at` bersih tanpa fungsi memungkinkan PostgreSQL menjalankan Index Range Scan langsung pada indeks B-tree.
- [   ] `opt_1`: **EN:** Rewrite to `WHERE DATE_TRUNC('year', posted_at) = '2026-01-01'` so PostgreSQL strips the time component via index. | **ID:** Ubah menjadi `WHERE DATE_TRUNC('year', posted_at) = '2026-01-01'` agar PostgreSQL memotong komponen waktu lewat indeks.
  - _Rationale EN_: `DATE_TRUNC` still wraps `posted_at` in a function call, remaining non-SARGable against a raw `(posted_at)` B-tree index.
  - _Rationale ID_: `DATE_TRUNC` tetap membungkus kolom `posted_at` dengan fungsi sehingga indeks B-tree biasa tetap tidak terpakai.
- [   ] `opt_2`: **EN:** Cast the column via `WHERE posted_at::text LIKE '2026%'` to leverage B-tree prefix matching. | **ID:** Ubah tipe kolom lewat `WHERE posted_at::text LIKE '2026%'` untuk memanfaatkan pencocokan prefiks B-tree.
  - _Rationale EN_: Casting `timestamptz` to `text` invalidates the timestamp B-tree index and triggers a Sequential Scan.
  - _Rationale ID_: Mengonversi `timestamptz` ke `text` membuat indeks tipe waktu tidak dapat digunakan dan memicu Sequential Scan.
- [   ] `opt_3`: **EN:** Keep `EXTRACT(YEAR FROM posted_at) = 2026` and add `ORDER BY posted_at` to force an Index Scan. | **ID:** Pertahankan `EXTRACT(YEAR FROM posted_at) = 2026` lalu tambahkan `ORDER BY posted_at` untuk memaksa Index Scan.
  - _Rationale EN_: Adding `ORDER BY` cannot make a non-SARGable filter inspect only 2026 index entries; it still scans or sorts the whole table.
  - _Rationale ID_: Menambah `ORDER BY` tidak membuat filter ber-fungsi menjadi SARGable dan tetap memindai terlalu banyak baris.

- **Explanation (EN)**: Search ARGument-able (SARGable) predicates keep indexed columns raw on one side of comparison operators (`>=` and `<`). Replacing `EXTRACT(YEAR FROM posted_at) = 2026` with a half-open timestamp boundary lets PostgreSQL traverse the existing B-tree index immediately and avoids midnight-precision bugs of `BETWEEN`.
- **Explanation (ID)**: Predikat SARGable menjaga kolom berindeks tetap murni tanpa dibungkus fungsi (`EXTRACT`, `DATE_TRUNC`, atau cast). Menggunakan batas rentang setengah terbuka `>=` dan `<` memungkinkan PostgreSQL langsung memanfaatkan indeks B-tree yang sudah ada.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0043 — bi_recon_perf | L4 (Evaluate / analytical)

- **EN Stem**: An API executes `SELECT id, amount FROM events WHERE tenant_id = 42 AND status = 'FAILED' AND created_at >= NOW() - INTERVAL '7 days'` thousands of times per minute. Currently, the table only has an index on `(created_at, tenant_id, status)`, which scans across all tenants’ last 7 days. Which composite B-tree index order minimizes scanned index pages?
- **ID Stem**: Sebuah API menjalankan `SELECT id, amount FROM events WHERE tenant_id = 42 AND status = 'FAILED' AND created_at >= NOW() - INTERVAL '7 days'` ribuan kali per menit. Saat ini tabel hanya memiliki indeks `(created_at, tenant_id, status)`, yang memindai seluruh tenant selama 7 hari terakhir. Urutan indeks B-tree komposit mana yang paling meminimalkan halaman indeks yang dipindai?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Indexes — Multicolumn B-Tree Indexes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Create the index on `(id, amount, tenant_id)` so the SELECT columns sit at the front of the B-tree. | **ID:** Buat indeks pada `(id, amount, tenant_id)` agar kolom SELECT berada di depan B-tree.
  - _Rationale EN_: Leading with `id, amount` (unused in WHERE) cannot seek on `tenant_id = 42`; `id, amount` belong in `INCLUDE` if covering is desired.
  - _Rationale ID_: Menaruh `id, amount` di depan menggagalkan pencarian `tenant_id = 42`; kolom output seharusnya masuk klausa `INCLUDE`.
- [KEY] `opt_1`: **EN:** Create the B-tree index on `(tenant_id, status, created_at)` so equality filters narrow first before the date range scan. | **ID:** Buat indeks B-tree pada `(tenant_id, status, created_at)` agar filter kesamaan (`=`) menyaring lebih dulu sebelum pemindaian rentang tanggal.
  - _Rationale EN_: Correct: Equality-first `(tenant_id, status, created_at)` jumps straight to tenant 42’s FAILED entries and scans only the 7-day tail.
  - _Rationale ID_: Benar: Menaruh kolom kesamaan di depan `(tenant_id, status, created_at)` langsung menuju tenant 42 status FAILED lalu menyisir rentang 7 hari.
- [   ] `opt_2`: **EN:** Create the index on `(created_at, status, tenant_id)` so the narrowest 7-day window sits at the leftmost root. | **ID:** Buat indeks pada `(created_at, status, tenant_id)` agar jendela waktu 7 hari berada di posisi paling kiri.
  - _Rationale EN_: Putting the range predicate `created_at` first prevents seeking directly to `tenant_id = 42` in the B-tree.
  - _Rationale ID_: Menaruh kolom rentang `created_at` di depan membuat B-tree tidak bisa melompat langsung ke `tenant_id = 42`.
- [   ] `opt_3`: **EN:** Create three separate single-column indexes and avoid composite indexes because PostgreSQL ignores multi-column indexes on `>=`. | **ID:** Buat tiga indeks satu-kolom terpisah dan hindari indeks komposit karena PostgreSQL mengabaikan indeks multi-kolom pada `>=`.
  - _Rationale EN_: Composite indexes support equality columns followed by one range column natively and avoid expensive BitmapAnd merges across 3 separate indexes.
  - _Rationale ID_: Indeks komposit sangat optimal memadukan kolom `=` di depan dengan satu kolom rentang di belakang tanpa perlu menggabungkan 3 indeks.

- **Explanation (EN)**: In composite B-tree indexing, place equality predicates (`=`) first and range predicates (`>=`, `<`, `BETWEEN`) after them. Ordering `(tenant_id, status, created_at)` lets PostgreSQL jump straight to `(42, 'FAILED')` and read only the contiguous 7-day slice—and adding `INCLUDE (id, amount)` makes it an Index-Only Scan.
- **Explanation (ID)**: Dalam desain indeks B-tree komposit, tempatkan kolom filter kesamaan (`=`) di depan dan kolom rentang (`>=`, `<`) di belakang. Urutan `(tenant_id, status, created_at)` langsung mengarah ke blok tenant 42 berstatus FAILED lalu memindai 7 hari terakhir saja.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0044 — bi_recon_perf | L4 (Evaluate / situational_judgment)

- **EN Stem**: A retail BI modeler designs `fact_sales` at the individual order line-item grain (one row per SKU per order), but also copies the order-level flat `shipping_fee` column directly onto every line-item row of that order. When executives sum `shipping_fee` by month, multi-item orders double- or triple-count shipping revenue. How does Star Schema governance resolve this?
- **ID Stem**: Seorang pemodel BI ritel merancang `fact_sales` pada tingkat butir (grain) per baris item pesanan (satu baris per SKU per pesanan), tetapi menyalin langsung kolom `shipping_fee` tingkat pesanan ke setiap baris item di pesanan tersebut. Saat eksekutif menjumlahkan `shipping_fee` bulanan, pesanan multi-item menghitung ganda biaya pengiriman. Bagaimana tata kelola Star Schema mengatasi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Modeling & Design — Dimensional Star Schema Grain | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Place `shipping_fee` inside `dim_customer` so customer attributes deduplicate shipping charges automatically. | **ID:** Masukkan `shipping_fee` ke dalam `dim_customer` agar atribut pelanggan mendeduplikasi biaya kirim secara otomatis.
  - _Rationale EN_: Shipping fee is a transactional numerical fact per order, not a customer master dimension attribute.
  - _Rationale ID_: Biaya kirim adalah metrik transaksi per pesanan, bukan atribut master di dimensi pelanggan.
- [   ] `opt_1`: **EN:** Use `SUM(DISTINCT shipping_fee)` inside BI measures to eliminate duplicate shipping fees per month. | **ID:** Gunakan `SUM(DISTINCT shipping_fee)` pada measure BI untuk menghilangkan duplikasi biaya kirim bulanan.
  - _Rationale EN_: `SUM(DISTINCT ...)` collapses all legitimate $10 shipping fees across different customers into a single $10 total.
  - _Rationale ID_: `SUM(DISTINCT ...)` justru menggabungkan semua ongkos kirim $10 dari ratusan pesanan berbeda menjadi satu angka $10 saja.
- [KEY] `opt_2`: **EN:** Move `shipping_fee` into an order-grain `fact_order_header` table (or allocate proportionally to lines). | **ID:** Pindahkan `shipping_fee` ke tabel `fact_order_header` ber-grain pesanan (atau alokasikan proporsional).
  - _Rationale EN_: Correct: Never mix facts of different grains in the same unallocated column; separate header facts or allocate proportionally to preserve additivity.
  - _Rationale ID_: Benar: Jangan mencampur fakta berbeda grain dalam satu kolom tanpa alokasi; pisahkan ke tabel fakta header atau alokasikan secara proporsional.
- [   ] `opt_3`: **EN:** Replace `SUM(shipping_fee)` with `AVERAGE(shipping_fee)` on the dashboard so multi-item orders average out. | **ID:** Ganti `SUM(shipping_fee)` menjadi `AVERAGE(shipping_fee)` di dasbor agar pesanan multi-item terhitung rata-ratanya.
  - _Rationale EN_: Taking an average returns the mean fee per line rather than total shipping revenue across the business.
  - _Rationale ID_: Menggunakan rata-rata hanya menghasilkan nilai rata-rata per baris, bukan total pendapatan ongkos kirim.

- **Explanation (EN)**: Per DAMA-DMBOK2 dimensional modeling principles, every fact table must declare and enforce a single atomic grain. Repeating header-level facts (`shipping_fee`) across line-item rows destroys additivity—either store header facts in an order-grain fact table or allocate them cleanly across lines.
- **Explanation (ID)**: Sesuai prinsip pemodelan dimensional DAMA-DMBOK2, setiap tabel fakta wajib menjaga satu grain yang konsisten. Menaruh angka tingkat pesanan (`shipping_fee`) pada tabel ber-grain baris item merusak sifat aditif; pisahkan ke tabel fakta header atau alokasikan secara proporsional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0045 — bi_recon_perf | L2 (Apply / conceptual)

- **EN Stem**: A sales representative moves from the Jakarta region to Surabaya on July 1, 2026. When the warehouse updates `dim_rep` in place (SCD Type 1), Q1 2026 Jakarta revenue suddenly shifts under Surabaya in historical reports. Which dimension design preserves accurate historical regional attribution?
- **ID Stem**: Seorang tenaga penjual dipindahkan dari wilayah Jakarta ke Surabaya pada 1 Juli 2026. Ketika data warehouse menimpa barisnya di tempat pada `dim_rep` (SCD Type 1), pendapatan Q1 2026 milik Jakarta tiba-tiba berpindah ke Surabaya pada laporan historis. Desain dimensi mana yang menjaga keakuratan atribusi wilayah historis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Warehousing & Business Intelligence — Slowly Changing Dimensions (SCD Type 2) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** SCD Type 0 (Retain Original), locking the rep’s attributes forever so Surabaya sales always report under Jakarta. | **ID:** SCD Type 0 (Retain Original), mengunci atribut rep selamanya sehingga penjualan Surabaya tetap dilaporkan di bawah Jakarta.
  - _Rationale EN_: SCD Type 0 ignores legitimate changes after July 1, misreporting Q3 Surabaya revenue.
  - _Rationale ID_: SCD Type 0 mengabaikan mutasi setelah 1 Juli sehingga pendapatan Q3 di Surabaya ikut tercatat salah di Jakarta.
- [   ] `opt_1`: **EN:** Using natural `rep_employee_id` directly as the fact foreign key alongside SCD Type 1 updates. | **ID:** Memakai `rep_employee_id` alami langsung sebagai foreign key tabel fakta bersama pembaruan SCD Type 1.
  - _Rationale EN_: Joining on the natural key with Type 1 overwrites still rewrites Q1 history whenever the single row changes.
  - _Rationale ID_: Join lewat natural key pada SCD Type 1 tetap mengubah seluruh riwayat Q1 saat atribut wilayah ditimpa.
- [   ] `opt_2`: **EN:** Enabling `ON UPDATE CASCADE` on `fact_sales.region_name` whenever HR edits `dim_rep`. | **ID:** Mengaktifkan `ON UPDATE CASCADE` pada `fact_sales.region_name` setiap kali HR mengubah `dim_rep`.
  - _Rationale EN_: Cascading updates rewrite historical fact rows to Surabaya, causing the exact same historical distortion.
  - _Rationale ID_: Pembaruan berantai justru menimpa baris fakta historis menjadi Surabaya dan mengulangi distorsi yang sama.
- [KEY] `opt_3`: **EN:** SCD Type 2, inserting a new `dim_rep` row with a new surrogate key, `effective_from`, `effective_to`, and `is_current` flags. | **ID:** SCD Type 2, menyisipkan baris `dim_rep` baru dengan surrogate key baru, `effective_from`, `effective_to`, serta penanda `is_current`.
  - _Rationale EN_: Correct: SCD Type 2 preserves prior surrogate keys linked to Q1 fact rows while linking post-July facts to the new Surabaya surrogate key.
  - _Rationale ID_: Benar: SCD Type 2 menjaga surrogate key lama tetap terhubung ke fakta Q1 (Jakarta) sementara transaksi mulai Juli terhubung ke surrogate key baru (Surabaya).

- **Explanation (EN)**: SCD Type 1 overwrites attributes in place, destroying point-in-time history. SCD Type 2 closes out the previous dimension version (`effective_to`, `is_current = false`) and inserts a new row with a distinct surrogate key so Q1 facts point to Jakarta and Q3 facts point to Surabaya.
- **Explanation (ID)**: SCD Type 1 menimpa atribut di tempat sehingga menghapus riwayat titik-waktu. SCD Type 2 menutup versi dimensi lama dan membuat baris versi baru dengan surrogate key tersendiri agar fakta Q1 tetap merujuk Jakarta dan fakta Q3 merujuk Surabaya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0046 — bi_recon_perf | L1 (Understand / conceptual)

- **EN Stem**: An executive dashboard displays Units Sold (from `fact_sales`) side-by-side with Ending On-Hand Stock (from `fact_inventory_snapshot`) sliced by Month and Category. Rather than joining `fact_sales` directly to `fact_inventory_snapshot` on `product_key`, how should the warehouse model support accurate drill-across?
- **ID Stem**: Sebuah dasbor eksekutif menampilkan Unit Terjual (dari `fact_sales`) berdampingan dengan Stok Akhir (dari `fact_inventory_snapshot`) menurut Bulan dan Kategori. Alih-alih menggabungkan `fact_sales` langsung dengan `fact_inventory_snapshot` pada `product_key`, bagaimana model warehouse mendukung drill-across secara akurat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Warehousing & Business Intelligence — Conformed Dimensions & Drill-Across | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Link both facts to shared Conformed Dimensions (`dim_date`, `dim_product`) and aggregate separately. | **ID:** Tautkan kedua fakta ke Conformed Dimensions bersama (`dim_date`, `dim_product`) lalu agregasi terpisah.
  - _Rationale EN_: Correct: Conformed Dimensions allow independent aggregation per fact table (avoiding fact-to-fact M:N fan-out) and clean drill-across alignment.
  - _Rationale ID_: Benar: Conformed Dimensions memungkinkan tiap fakta diagregasi terpisah (menghindari ledakan M:N antar fakta) lalu disejajarkan berdasarkan dimensi bersama.
- [   ] `opt_1`: **EN:** Perform a `FULL OUTER JOIN` directly between `fact_sales` and `fact_inventory_snapshot` on `product_key` without any dimension tables. | **ID:** Lakukan `FULL OUTER JOIN` langsung antara `fact_sales` dan `fact_inventory_snapshot` pada `product_key` tanpa tabel dimensi.
  - _Rationale EN_: Joining two multi-row fact tables directly on `product_key` causes severe many-to-many multiplication of sales and inventory values.
  - _Rationale ID_: Menggabungkan langsung dua tabel fakta pada `product_key` menimbulkan perkalian banyak-ke-banyak yang melambungkan angka penjualan dan stok.
- [   ] `opt_2`: **EN:** Merge both tables into a single `fact_all` table with `NULL` values in `units_sold` on inventory snapshot rows. | **ID:** Satukan kedua tabel menjadi satu `fact_all` dengan nilai `NULL` pada `units_sold` untuk baris snapshot stok.
  - _Rationale EN_: Mixing additive transaction facts and semi-additive snapshot balances in one table creates confusing grain violations.
  - _Rationale ID_: Mencampur fakta transaksi aditif dengan saldo snapshot semi-aditif dalam satu tabel mengacaukan definisi grain.
- [   ] `opt_3`: **EN:** Duplicate `dim_product` into two incompatible tables (`dim_sales_prod` and `dim_inv_prod`) with different category hierarchies. | **ID:** Gandakan `dim_product` menjadi dua tabel terpisah (`dim_sales_prod` dan `dim_inv_prod`) dengan hierarki kategori berbeda.
  - _Rationale EN_: Non-conformed inconsistent hierarchies prevent unified drill-across reporting.
  - _Rationale ID_: Dimensi yang tidak seragam justru mencegah penyelarasan laporan lintas proses bisnis.

- **Explanation (EN)**: Conformed Dimensions (such as shared `dim_date`, `dim_product`, and `dim_store` across the Enterprise Data Warehouse Bus Matrix) provide identical keys and labels across business processes so BI tools aggregate each fact separately and merge results cleanly by dimension without fact-to-fact fan-out.
- **Explanation (ID)**: Conformed Dimensions menyediakan kunci dan definisi seragam di seluruh tabel fakta sehingga alat BI dapat mengagregasi `fact_sales` dan `fact_inventory_snapshot` secara terpisah lalu menggabungkannya menurut dimensi bersama tanpa fan-out.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0047 — bi_recon_perf | L2 (Apply / situational_judgment)

- **EN Stem**: Before publishing a daily treasury model, a SQL data-quality gate detects three issues: (A) 140 invoice rows reference `customer_id` values absent from `dim_customer`, (B) 12% of customer records lack mandatory `tax_id`, and (C) duplicate `journal_line_id` keys appear in staging. Which DAMA-DMBOK2 Data Quality dimensions correspond to A, B, and C respectively?
- **ID Stem**: Sebelum menerbitkan model kas harian, gerbang kualitas data SQL mendeteksi tiga masalah: (A) 140 baris faktur merujuk `customer_id` yang tidak ada di `dim_customer`, (B) 12% data pelanggan tidak memiliki `tax_id` wajib, dan (C) kunci `journal_line_id` ganda muncul di staging. Dimensi Kualitas Data DAMA-DMBOK2 mana yang sesuai untuk A, B, dan C secara berurutan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality — Dimensions of Data Quality | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A: Completeness, B: Integrity, C: Currency. | **ID:** A: Completeness, B: Integrity, C: Currency.
  - _Rationale EN_: A and B are swapped, and Currency relates to up-to-dateness rather than duplicate identifiers.
  - _Rationale ID_: A dan B tertukar, sedangkan Currency berkaitan dengan kemutakhiran waktu data, bukan keunikan ID.
- [KEY] `opt_1`: **EN:** A: Integrity, B: Completeness, C: Uniqueness. | **ID:** A: Integrity, B: Completeness, C: Uniqueness.
  - _Rationale EN_: Correct: Orphan FKs break Integrity, missing mandatory attributes break Completeness, and repeated entity keys break Uniqueness.
  - _Rationale ID_: Benar: Foreign key yatim melanggar Integrity, nilai wajib kosong melanggar Completeness, dan kunci ganda melanggar Uniqueness.
- [   ] `opt_2`: **EN:** A: Timeliness, B: Uniqueness, C: Validity. | **ID:** A: Timeliness, B: Uniqueness, C: Validity.
  - _Rationale EN_: Timeliness measures data currency/latency rather than orphan foreign keys, and missing `tax_id` is Completeness rather than Uniqueness.
  - _Rationale ID_: Timeliness mengukur ketepatan waktu ketersediaan data, bukan foreign key yatim atau kolom wajib yang kosong.
- [   ] `opt_3`: **EN:** A: Accuracy, B: Timeliness, C: Consistency (cross-system). | **ID:** A: Accuracy, B: Timeliness, C: Consistency (lintas-sistem).
  - _Rationale EN_: Accuracy compares values against real-world ground truth; duplicate PKs violate Uniqueness specifically.
  - _Rationale ID_: Accuracy mengukur kesesuaian nilai dengan dunia nyata, sedangkan duplikasi kunci utama merupakan pelanggaran Uniqueness.

- **Explanation (EN)**: DAMA-DMBOK2 classifies data quality into distinct measurable dimensions: Integrity (valid relational links across datasets), Completeness (presence of expected non-null values), and Uniqueness (zero unintended duplicate entities).
- **Explanation (ID)**: DAMA-DMBOK2 membagi kualitas data menjadi dimensi terukur yang jelas: Integrity (keutuhan tautan relasional), Completeness (kelengkapan atribut wajib), dan Uniqueness (bebas duplikasi identitas entitas).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0048 — bi_recon_perf | L3 (Analyze / analytical)

- **EN Stem**: A PostgreSQL query runs `SELECT SUM(amount_cents) FROM ledger WHERE account_id = $1 AND posted_date >= $2` on a 120M-row table. Even with an index on `(account_id, posted_date)`, `EXPLAIN (ANALYZE, BUFFERS)` shows thousands of random heap page reads (`shared read`). How does adding `INCLUDE (amount_cents)` optimize this query, and what PostgreSQL requirement keeps heap fetches near zero?
- **ID Stem**: Kueri PostgreSQL menjalankan `SELECT SUM(amount_cents) FROM ledger WHERE account_id = $1 AND posted_date >= $2` pada tabel 120 juta baris. Meskipun indeks `(account_id, posted_date)` sudah ada, `EXPLAIN (ANALYZE, BUFFERS)` menunjukkan ribuan pembacaan acak halaman heap (`shared read`). Bagaimana penambahan `INCLUDE (amount_cents)` mengoptimalkan kueri ini, dan prasyarat PostgreSQL apa yang menjaga `Heap Fetches` mendekati nol?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: Indexes — Index-Only Scans & Covering Indexes (INCLUDE) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Putting `amount_cents` inside `INCLUDE` sorts the index primarily by `amount_cents` ahead of `account_id`. | **ID:** Menaruh `amount_cents` di dalam `INCLUDE` mengurutkan indeks terutama berdasarkan `amount_cents` mendahului `account_id`.
  - _Rationale EN_: Non-key `INCLUDE` columns are stored only as payload in leaf pages and do not participate in B-tree sort order or key searches.
  - _Rationale ID_: Kolom `INCLUDE` tidak masuk ke kunci pengurutan B-tree dan hanya disimpan sebagai data pendamping di daun indeks.
- [   ] `opt_1`: **EN:** Disabling `autovacuum` prevents heap fetches by freezing all visibility checks permanently. | **ID:** Menonaktifkan `autovacuum` mencegah heap fetches dengan membekukan seluruh pemeriksaan visibilitas secara permanen.
  - _Rationale EN_: Disabling `autovacuum` lets Visibility Map bits remain unset after writes, forcing `Index-Only Scan` to fall back to heap fetches on every row.
  - _Rationale ID_: Mematikan `autovacuum` membuat Visibility Map tidak terbarui sehingga `Index-Only Scan` justru terpaksa mengunjungi tabel heap terus-menerus.
- [KEY] `opt_2`: **EN:** `INCLUDE (amount_cents)` enables an `Index-Only Scan`, provided `VACUUM` maintains the Visibility Map. | **ID:** `INCLUDE (amount_cents)` mengaktifkan `Index-Only Scan` selama `VACUUM` menjaga Visibility Map.
  - _Rationale EN_: Correct: Covering indexes satisfy `SELECT amount_cents` straight from index leaves, and PostgreSQL skips heap visits when the Visibility Map marks pages all-visible.
  - _Rationale ID_: Benar: Covering index mengambil `amount_cents` langsung dari daun indeks, dan PostgreSQL hanya dapat melewati heap bila halaman ditandai all-visible di Visibility Map oleh `VACUUM`.
- [   ] `opt_3`: **EN:** `INCLUDE (amount_cents)` compresses the heap table itself so Sequential Scans skip Visibility Map checks. | **ID:** `INCLUDE (amount_cents)` mengompresi tabel heap itu sendiri sehingga Sequential Scan melewati pemeriksaan Visibility Map.
  - _Rationale EN_: `INCLUDE` adds payload columns solely to B-tree index leaf pages and never compresses the underlying heap table.
  - _Rationale ID_: `INCLUDE` hanya menambahkan kolom muatan ke halaman daun indeks B-tree, bukan mengompresi tabel heap.

- **Explanation (EN)**: PostgreSQL’s `CREATE INDEX ... ON ledger (account_id, posted_date) INCLUDE (amount_cents)` attaches `amount_cents` to index leaf pages without bloating upper B-tree search nodes. That unlocks `Index-Only Scan`—and healthy `autovacuum`/`VACUUM` updates the Visibility Map so PostgreSQL skips reading the heap table.
- **Explanation (ID)**: Klausa `INCLUDE (amount_cents)` menyimpan kolom tersebut di halaman daun indeks agar kueri cukup melakukan `Index-Only Scan` tanpa menyentuh tabel heap—dengan syarat `VACUUM` rutin memperbarui Visibility Map.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0049 — bi_recon_perf | L2 (Apply / situational_judgment)

- **EN Stem**: Every hour at :00, a cron job runs `REFRESH MATERIALIZED VIEW mv_exec_kpis;` in PostgreSQL, causing live BI dashboards to stall for 90 seconds under an AccessExclusiveLock. When the engineer changes the command to `REFRESH MATERIALIZED VIEW CONCURRENTLY mv_exec_kpis;`, PostgreSQL throws an error. What prerequisite is missing on `mv_exec_kpis`?
- **ID Stem**: Setiap jam tepat pukul :00, cron job menjalankan `REFRESH MATERIALIZED VIEW mv_exec_kpis;` di PostgreSQL, menyebabkan dasbor BI macet selama 90 detik akibat AccessExclusiveLock. Ketika insinyur mengubah perintah menjadi `REFRESH MATERIALIZED VIEW CONCURRENTLY mv_exec_kpis;`, PostgreSQL memunculkan galat. Prasyarat apa yang belum ada pada `mv_exec_kpis`?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-EXCEL-SQL-PG` — ISO/IEC 9075 SQL Standard Reference, PostgreSQL Documentation & Microsoft Excel Formula Specification (Section: SQL Commands — REFRESH MATERIALIZED VIEW CONCURRENTLY | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A `FOREIGN KEY` constraint linking `mv_exec_kpis` directly back to the source fact table. | **ID:** Konstrain `FOREIGN KEY` yang menautkan `mv_exec_kpis` langsung kembali ke tabel fakta sumber.
  - _Rationale EN_: PostgreSQL does not support foreign keys on materialized views, and foreign keys are unrelated to `CONCURRENTLY` refresh.
  - _Rationale ID_: PostgreSQL tidak mendukung foreign key pada materialized view dan hal itu bukan syarat `CONCURRENTLY`.
- [   ] `opt_1`: **EN:** Converting `mv_exec_kpis` into a regular non-materialized SQL `VIEW` before adding `CONCURRENTLY`. | **ID:** Mengubah `mv_exec_kpis` menjadi `VIEW` SQL biasa non-materialized sebelum memakai `CONCURRENTLY`.
  - _Rationale EN_: Regular views store no physical data and cannot be refreshed with `REFRESH MATERIALIZED VIEW`.
  - _Rationale ID_: `VIEW` biasa tidak menyimpan data fisik sehingga tidak memiliki operasi `REFRESH`.
- [   ] `opt_2`: **EN:** Adding `WITH NO DATA` to the `REFRESH MATERIALIZED VIEW CONCURRENTLY` statement. | **ID:** Menambahkan `WITH NO DATA` pada perintah `REFRESH MATERIALIZED VIEW CONCURRENTLY`.
  - _Rationale EN_: `CONCURRENTLY` and `WITH NO DATA` are incompatible, and `WITH NO DATA` empties the view so dashboards cannot query it.
  - _Rationale ID_: `CONCURRENTLY` tidak boleh digabung dengan `WITH NO DATA`, dan `WITH NO DATA` justru mengosongkan isi view.
- [KEY] `opt_3`: **EN:** Create at least one `UNIQUE` index on `mv_exec_kpis` so PostgreSQL can diff old and new rows. | **ID:** Buat minimal satu indeks `UNIQUE` pada `mv_exec_kpis` agar PostgreSQL dapat membandingkan selisih baris.
  - _Rationale EN_: Correct: `CONCURRENTLY` computes a row-level diff between the existing materialized view and the new query result, which strictly requires a unique index.
  - _Rationale ID_: Benar: Mode `CONCURRENTLY` melakukan perbandingan selisih baris antara data lama dan baru sehingga mewajibkan indeks `UNIQUE`.

- **Explanation (EN)**: Standard `REFRESH MATERIALIZED VIEW` acquires an `AccessExclusiveLock`, blocking all `SELECT` queries until finished. Using `REFRESH MATERIALIZED VIEW CONCURRENTLY` permits uninterrupted BI reads during refresh, provided the materialized view already holds at least one qualifying `UNIQUE` index.
- **Explanation (ID)**: Perintah standar `REFRESH MATERIALIZED VIEW` mengunci pembacaan (`AccessExclusiveLock`) hingga selesai. Mode `CONCURRENTLY` menjaga dasbor BI tetap bisa membaca selama pembaruan berlangsung, dengan syarat view tersebut sudah memiliki minimal satu indeks `UNIQUE`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## EXCEL-SQL-MODELING-0050 — bi_recon_perf | L5 (Synthesize / quantitative)

- **EN Stem**: A SQL summary exports two rows to an Excel PivotTable: Factory North (`inspected_units = 9,000`, `defects = 90`, `defect_rate = 1.0%`) and Factory South (`inspected_units = 1,000`, `defects = 50`, `defect_rate = 5.0%`). If the PivotTable averages `defect_rate` directly (giving 3.0%) instead of computing `SUM(defects) / SUM(inspected_units)`, what is the TRUE combined defect rate and the magnitude of the PivotTable’s distortion?
- **ID Stem**: Ringkasan SQL mengekspor dua baris ke PivotTable Excel: Pabrik Utara (`inspected_units = 9.000`, `defects = 90`, `defect_rate = 1,0%`) dan Pabrik Selatan (`inspected_units = 1.000`, `defects = 50`, `defect_rate = 5,0%`). Jika PivotTable merata-ratakan kolom `defect_rate` secara langsung (menghasilkan 3,0%) alih-alih menghitung `SUM(defects) / SUM(inspected_units)`, berapa tingkat cacat gabungan yang BENAR dan berapa besar distorsi PivotTable tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Warehousing & Business Intelligence — Additive vs Non-Additive Facts | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** True combined defect rate is 1.4%; averaging pre-computed rates overstated the defect rate by 1.6 percentage points (3.0% vs 1.4%). | **ID:** Tingkat cacat gabungan benar adalah 1,4%; merata-ratakan rasio pra-hitung melebihkan tingkat cacat sebesar 1,6 poin persentase (3,0% vs 1,4%).
  - _Rationale EN_: Correct: 140 / 10,000 = 1.4%. Storing raw additive `defects` and `inspected_units` for a PivotTable Calculated Field or DAX measure avoids the 1.6 pp bias.
  - _Rationale ID_: Benar: 140 / 10.000 = 1,4%. Menyimpan pembilang `defects` dan penyebut `inspected_units` secara terpisah menghindari bias 1,6 poin persentase.
- [   ] `opt_1`: **EN:** True combined defect rate is 3.0%; unweighted factory averages remain exact whenever both factories share identical reporting periods. | **ID:** Tingkat cacat gabungan benar adalah 3,0%; rata-rata tanpa bobot antar pabrik selalu tepat selama periode laporannya sama.
  - _Rationale EN_: Same period does not equalize production volume (9,000 vs 1,000); averaging rates treats a small 1,000-unit plant as equal to a 9,000-unit plant.
  - _Rationale ID_: Kesamaan periode tidak menyamakan volume produksi (9.000 vs 1.000); merata-ratakan rasio membobot pabrik kecil setara pabrik besar.
- [   ] `opt_2`: **EN:** True combined defect rate is 1.8%; North’s 90% share pulls the rate down by 1.2 percentage points. | **ID:** Tingkat cacat gabungan benar adalah 1,8%; porsi 90% milik Utara menarik angka turun sebesar 1,2 poin persentase.
  - _Rationale EN_: (0.9 × 1.0%) + (0.1 × 5.0%) = 0.9% + 0.5% = 1.4%, not 1.8%.
  - _Rationale ID_: (0,9 × 1,0%) + (0,1 × 5,0%) = 0,9% + 0,5% = 1,4%, bukan 1,8%.
- [   ] `opt_3`: **EN:** True combined defect rate is 6.0%; adding pre-computed factory percentages matches additive aggregation. | **ID:** Tingkat cacat gabungan benar adalah 6,0%; menjumlahkan persentase tiap pabrik setara dengan agregasi aditif.
  - _Rationale EN_: Ratios are non-additive; summing 1.0% + 5.0% = 6.0% is invalid.
  - _Rationale ID_: Rasio bersifat non-aditif; menjumlahkan 1,0% + 5,0% = 6,0% tidak valid.

- **Explanation (EN)**: Ratios, percentages, and averages are non-additive metrics: you cannot sum or average pre-computed rates across unequal denominators. Always materialize additive numerator (`defects`) and denominator (`inspected_units`) columns from SQL and evaluate `SUM(defects)/SUM(inspected_units)` at query/report time (`140 / 10,000 = 1.4%`).
- **Explanation (ID)**: Rasio dan persentase bersifat non-aditif sehingga tidak boleh dijumlahkan atau dirata-ratakan ulang ketika penyebutnya berbeda ukuran. Ekspor kolom pembilang (`defects`) dan penyebut (`inspected_units`) dari SQL agar BI menghitung `SUM(defects)/SUM(inspected_units)` menjadi `1,4%`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

