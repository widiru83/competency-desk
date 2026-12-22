# Panduan Pengaturan Papan Skor Komunitas (Google Sheet + Apps Script, OPEX Rp 0)

Panduan ringkas (~5 menit) untuk mengaktifkan fitur **opt-in** papan skor komunitas pada **Competency Desk Free Web Edition** tanpa biaya server (`IDR 0 / USD 0 OPEX`).

> **Prinsip Privasi & Keamanan**:
> - Gunakan **Google Sheet baru yang terpisah khusus** untuk Competency Desk (jangan dicampur dengan file kerja, data gaji, atau Google Drive sensitif).
> - Semua kiriman baru otomatis masuk berstatus **`PENDING`** (antrean moderasi). Skor tidak akan muncul ke publik sampai pengelola mengubah kolom `status` menjadi **`APPROVED`**.
> - Tidak ada email, nomor HP, NIK, maupun riwayat jawaban yang dikirim atau ditampilkan.

---

## Langkah 1 — Buat Google Sheet Baru & Tempel `Code.gs`
1. Buka Google Drive dengan akun pengelola, lalu buat **Spreadsheet baru** (beri nama misalnya `Competency-Desk-Community-Scoreboard`).
2. Di menu Spreadsheet, klik **Extensions → Apps Script**.
3. Hapus isi awal `Code.gs`, lalu salin-tempel seluruh isi file [Code.gs](./Code.gs) ke editor Apps Script dan simpan (`Ctrl/Cmd + S`).

## Langkah 2 — Inisialisasi Header & Dropdown Moderasi
1. Di dropdown fungsi di toolbar atas Apps Script, pilih **`setupScoreboardSheet`**.
2. Klik **Run**, lalu beri izin akses ke spreadsheet tersebut.
3. Sheet bernama `Submissions` otomatis terbentuk lengkap dengan header standar dan dropdown moderasi **`PENDING` / `APPROVED` / `REJECTED`** pada kolom `C`.

## Langkah 3 — Deploy sebagai Web App
1. Klik **Deploy → New deployment** (ikon roda gigi → **Web app**).
2. Atur konfigurasi persis sebagai berikut:
   - **Description**: `Competency Desk Scoreboard API v1`
   - **Execute as**: `Me (akun pengelola)`
   - **Who has access**: `Anyone` *(wajib `Anyone` agar learner di browser tanpa login Google bisa mengirim & membaca feed publik yang sudah `APPROVED`)*
3. Klik **Deploy**, lalu salin **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## Langkah 4 — Pasang URL ke GitHub Repository Variables
1. Buka repositori GitHub `competency-desk` → **Settings → Secrets and variables → Actions → Variables**.
2. Klik **New repository variable**:
   - **Name**: `VITE_COMMUNITY_SCOREBOARD_ENDPOINT`
   - **Value**: *(tempel Web app URL dari Langkah 3)*
3. Buka tab **Actions** → jalankan ulang workflow **Deploy Competency Desk to GitHub Pages** (`workflow_dispatch` atau push ke `main`).
4. Setelah deploy selesai, aplikasi otomatis mengaktifkan tombol **Bagikan Skor ke Publik** dan memuat skor `APPROVED` pada halaman Beranda.

## Langkah 5 — Moderasi & Pemeliharaan Berkala
- **Moderasi Harian/Mingguan**: Periksa baris baru dengan status `PENDING`.
  - Pastikan kolom `alias` bebas dari PII (email, nomor HP/NIK, nama asli orang lain) atau spam, lalu ubah `status` menjadi **`APPROVED`** (atau `REJECTED` dengan catatan di `moderatorNote`).
  - Catatan: Cache publik `CacheService` berdurasi `300 detik` (5 menit), jadi baris `APPROVED` baru akan tampil dalam ~5 menit.
- **Pengarsipan Berkala**: Jika baris melebihi beberapa ribu entri, pindahkan baris lama ke sheet arsip (`Archive-YYYY`) agar kinerja Google Sheet dan respons JSON tetap cepat.
