# Panduan Pengaturan Hub Komunitas Terpadu (Skor + Rating Bintang & Ulasan, OPEX Rp 0)

Panduan ringkas (~5 menit) untuk mengelola **satu Google Sheet terpisah** yang melayani dua tab sekaligus tanpa biaya server (`IDR 0 / USD 0 OPEX`):
- **`Submissions`**: Papan Skor Komunitas opsional (kiriman valid otomatis berstatus **`APPROVED`** sesuai keputusan PO).
- **`Reviews`**: Rating Bintang 1–5 & Komentar per topik/soal (kiriman masuk antrean moderasi **`PENDING`** dan status tindak lanjut **`OPEN`**).

> **Prinsip Privasi & Keamanan**:
> - Gunakan **Google Sheet baru yang terpisah khusus** (`Competency-Desk-Community-Scoreboard`), jangan dicampur dengan file kerja/pribadi.
> - Ulasan baru masuk berstatus **`PENDING`** dan hanya tampil ke publik setelah pengelola mengubah `status` menjadi **`APPROVED`**.
> - Server & aplikasi menolak email, nomor HP/NIK (8+ digit), tautan/URL, serta menetralisasi injeksi formula (`=`, `+`, `-`, `@`).

---

## Langkah 1 — Tempel `Code.gs` ke Apps Script
1. Buka spreadsheet khusus Competency Desk, klik **Extensions → Apps Script**.
2. Ganti seluruh isi `Code.gs` dengan isi [Code.gs](./Code.gs) dan simpan (`Ctrl/Cmd + S`).

## Langkah 2 — Inisialisasi Tab `Submissions` & `Reviews`
1. Di dropdown fungsi toolbar atas Apps Script, pilih **`setupScoreboardSheet`**.
2. Klik **Run** dan beri izin akses jika diminta.
3. Dua tab otomatis terbentuk:
   - `Submissions` dengan dropdown **`PENDING` / `APPROVED` / `REJECTED`** pada kolom `C`.
   - `Reviews` dengan dropdown status **`PENDING` / `APPROVED` / `REJECTED`** (kolom `C`) dan **`OPEN` / `FIXED_IN_VERSION` / `WONTFIX`** (kolom `O`).

## Langkah 3 — Deploy sebagai Web App
1. Klik **Deploy → Manage deployments → Edit (ikon pensil) → Version: New version** (atau **New deployment → Web app** jika belum pernah deploy).
2. Pastikan konfigurasi:
   - **Execute as**: `Me (akun pengelola)`
   - **Who has access**: `Anyone`
3. Klik **Deploy** dan salin **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## Langkah 4 — Pasang ke GitHub Repository Variables
1. Buka repo GitHub `competency-desk` → **Settings → Secrets and variables → Actions → Variables**.
2. Pastikan variabel **`VITE_COMMUNITY_SCOREBOARD_ENDPOINT`** berisi Web app URL tersebut.
3. Jalankan ulang workflow **Deploy Competency Desk to GitHub Pages** bila Web app URL berubah.

## Langkah 5 — Alur Kerja Founder Solo: Moderasi & Perbaikan Soal Berkala
1. **Moderasi `Reviews` (`PENDING` → `APPROVED` / `REJECTED`)**:
   - Periksa kolom `alias` dan `comment` agar bebas dari PII atau spam, lalu ubah kolom `C` menjadi **`APPROVED`** (atau `REJECTED` dengan catatan di `moderatorNote`).
2. **Prioritas Perbaikan Soal dari Rating Rendah (`1–3` Bintang & `OPEN`)**:
   - Filter tab `Reviews` untuk `rating <= 3` dan `resolutionStatus = OPEN`.
   - Salin daftar `trackId`, `questionId`, `category`, dan `comment`, lalu serahkan ke Gemini PM / Antigravity untuk membuat prompt perbaikan bertarget pada **1–2 jalur per batch** sesuai [ANTI_REPETITION_PROTOCOL.md](../../academic/ANTI_REPETITION_PROTOCOL.md).
3. **Tutup Siklus Perbaikan**:
   - Setelah rilis perbaikan deploy ke live, ubah `resolutionStatus` pada baris terkait menjadi **`FIXED_IN_VERSION`** dan isi `resolvedNote` (misalnya `Diperbaiki di v1.0.11`).
