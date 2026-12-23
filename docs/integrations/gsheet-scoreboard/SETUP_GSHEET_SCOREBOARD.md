# Panduan Pengaturan Hub Komunitas Terpadu (Skor + Rating Bintang & Ulasan, OPEX Rp 0)

Panduan ringkas (~5 menit) untuk mengelola **satu Google Sheet terpisah** yang melayani tiga tab sekaligus tanpa biaya server (`IDR 0 / USD 0 OPEX`):
- **`Submissions`**: Papan Skor Komunitas opsional (`APPROVED` otomatis saat `Config.AUTO_APPROVE_SCORES = TRUE`; bila `FALSE`, masuk antrean `PENDING`).
- **`Reviews`**: Rating Bintang 1–5 & Komentar per topik/soal (kiriman selalu masuk antrean moderasi **`PENDING`** dengan status tindak lanjut **`OPEN`**).
- **`Config`**: Tab *runtime kill-switch* (`AUTO_APPROVE_SCORES`, `ACCEPT_SUBMISSIONS`, `ACCEPT_REVIEWS` yang dibaca lewat cache 60 detik sehingga pengelola bisa menghentikan asupan data kapan saja tanpa rebuild GitHub Pages).

> **Prinsip Privasi & Keamanan (`Code.gs` v4)**:
> - Gunakan **Google Sheet baru yang terpisah khusus** (`Competency-Desk-Community-Scoreboard`), jangan dicampur dengan file kerja/pribadi.
> - Server & aplikasi menolak email standar maupun *obfuscated* (`[at]` / `(at)` / `at ... dot`), nomor HP/NIK (8+ digit termasuk yang dipisah spasi/tanda hubung), tautan/shortlink (`wa.me`, `t.me`, `bit.ly`), domain polos (`.com`, `.id`, dll.), kata kasar/spam, serta menetralisasi injeksi formula (`=`, `+`, `-`, `@`).
> - Pembatasan laju (*rate limit*) granular: maksimal `30` skor/jam, `20` ulasan/jam, dan `5` kiriman per alias/jam.

---

## Langkah 1 — Tempel `Code.gs` (v4) ke Apps Script
1. Buka spreadsheet khusus Competency Desk, klik **Extensions → Apps Script**.
2. Ganti seluruh isi `Code.gs` dengan isi [Code.gs](./Code.gs) dan simpan (`Ctrl/Cmd + S`).

## Langkah 2 — Inisialisasi Tab `Submissions`, `Reviews` & `Config`
1. Di dropdown fungsi toolbar atas Apps Script, pilih **`setupScoreboardSheet`**.
2. Klik **Run** dan beri izin akses jika diminta.
3. Tiga tab otomatis terbentuk/divalidasi:
   - `Submissions` dengan dropdown **`PENDING` / `APPROVED` / `REJECTED`** pada kolom `C`.
   - `Reviews` dengan dropdown status **`PENDING` / `APPROVED` / `REJECTED`** (kolom `C`) dan **`OPEN` / `FIXED_IN_VERSION` / `WONTFIX`** (kolom `O`).
   - `Config` berisi baris default `AUTO_APPROVE_SCORES=TRUE`, `ACCEPT_SUBMISSIONS=TRUE`, dan `ACCEPT_REVIEWS=TRUE`.

## Langkah 3 — Deploy Versi Baru pada Deployment Web App yang Ada
1. Klik **Deploy → Manage deployments → Edit (ikon pensil) → Version: New version** (isi deskripsi misalnya `Competency Desk Hub v4: Config kill-switch & hardened filters`).
2. Pastikan konfigurasi:
   - **Execute as**: `Me (akun pengelola)`
   - **Who has access**: `Anyone`
3. Klik **Deploy** agar **Web app URL** yang sama tetap aktif (`https://script.google.com/macros/s/.../exec`).

## Langkah 4 — Penggunaan Kill-Switch & Alur Kerja Founder Solo
1. **Kill-Switch Darurat (~60 detik tanpa rebuild)**:
   - Ubah nilai `ACCEPT_SUBMISSIONS` atau `ACCEPT_REVIEWS` di tab `Config` menjadi **`FALSE`** untuk menjeda asupan baru seketika; atau ubah `AUTO_APPROVE_SCORES` menjadi **`FALSE`** agar skor baru ikut dimoderasi manual (`PENDING`).
2. **Moderasi `Reviews` (`PENDING` → `APPROVED` / `REJECTED`)**:
   - Periksa kolom `alias` dan `comment` agar bebas dari PII atau spam, lalu ubah kolom `C` menjadi **`APPROVED`** (atau `REJECTED` dengan catatan di `moderatorNote`).
3. **Prioritas Perbaikan Soal dari Rating Rendah (`1–3` Bintang & `OPEN`)**:
   - Filter tab `Reviews` untuk `rating <= 3` dan `resolutionStatus = OPEN`, lalu serahkan `trackId`, `questionId`, `category`, dan `comment` untuk perbaikan bertarget **1–2 jalur per batch** sesuai [ANTI_REPETITION_PROTOCOL.md](../../academic/ANTI_REPETITION_PROTOCOL.md).
4. **Tutup Siklus Perbaikan**:
   - Setelah rilis perbaikan deploy ke live (misalnya `v1.0.11`), ubah `resolutionStatus` menjadi **`FIXED_IN_VERSION`** dan isi `resolvedNote`.
