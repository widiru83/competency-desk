# SME Offline Review Sheet — ISC2-SSCP (v1.7.0)

- **Generated**: `2026-12-31T00:42:39.524Z`
- **Package Version**: `v1.7.0`
- **Package SHA-256**: `b136794be5cf83239d0caeb40aeb6cefff69178b81bd1ad409323aef7d087a2a`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## ISC2-SSCP-0001 — governance_risk | L5 (Synthesize / expert_judgment)

- **EN Stem**: Days before a municipal bond vote, a water-utility practitioner confirms an exposed telemetry flaw allowing remote chemical-dosing changes. An executive orders the report buried until next quarter to avoid bad press. Under the ISC2 Code of Ethics, which course of action takes precedence?
- **ID Stem**: Beberapa hari sebelum pemungutan suara obligasi kota, praktisi utilitas air memastikan celah telemetri terbuka yang memungkinkan pengubahan dosis kimia jarak jauh. Pimpinan meminta laporan itu ditunda hingga kuartal depan agar citra terjaga. Menurut Kode Etik ISC2, langkah mana yang paling utama?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-ETHICS` — ISC2 Code of Ethics (Section: Four Mandatory Canons & Conflict Precedence | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Close the ticket as accepted risk while waiting for the annual audit. | **ID:** Tutup tiket sebagai risiko diterima sambil menunggu audit tahunan.
  - _Rationale EN_: Silently concealing an active life-safety exposure violates both Canon 1 and Canon 2 honorable conduct duties.
  - _Rationale ID_: Menyembunyikan celah keselamatan publik melanggar Kanon 1 sekaligus kewajiban berperilaku jujur pada Kanon 2.
- [KEY] `opt_1`: **EN:** Report the hazard to internal oversight—and regulators if buried—so public safety comes first. | **ID:** Laporkan bahaya ke pengawas internal—lalu regulator bila ditutupi—demi keselamatan publik.
  - _Rationale EN_: Correct: Canon 1 obligates practitioners to protect society and critical infrastructure above organizational convenience or employer secrecy.
  - _Rationale ID_: Benar: Kanon 1 mewajibkan praktisi melindungi masyarakat dan infrastruktur kritis di atas kepentingan citra atau kerahasiaan atasan.
- [   ] `opt_2`: **EN:** Delay reporting until next quarter to uphold employer loyalty quietly. | **ID:** Tunda laporan hingga kuartal depan demi menjaga kesetiaan atasan.
  - _Rationale EN_: Loyalty to a principal (Canon 3) cannot override an immediate threat to public safety under Canon 1.
  - _Rationale ID_: Loyalitas kepada pemberi kerja (Kanon 3) tidak boleh mengalahkan ancaman langsung terhadap keselamatan publik pada Kanon 1.
- [   ] `opt_3`: **EN:** Post full exploit details publicly to pressure executives into patching. | **ID:** Publikasikan detail eksploitasi di forum publik agar pimpinan segera menambal.
  - _Rationale EN_: Disclosing weaponizable details publicly recklessly endangers the very infrastructure Canon 1 requires protecting.
  - _Rationale ID_: Membuka detail serangan secara publik justru membahayakan infrastruktur kritis yang wajib dilindungi Kanon 1.

- **Explanation (EN)**: The four ISC2 canons are ranked in strict priority order: (1) protect society, the common good, and the infrastructure; (2) act honorably, honestly, justly, responsibly, and legally; (3) provide diligent and competent service to principals; (4) advance and protect the profession. When public dosing safety is threatened, Canon 1 governs over suppressing news for an employer.
- **Explanation (ID)**: Keempat kanon ISC2 tersusun berurutan: (1) lindungi masyarakat dan infrastruktur; (2) bertindak jujur, adil, bertanggung jawab, dan sah; (3) berikan layanan kompeten kepada prinsipal; (4) majukan profesi. Saat keselamatan publik terancam, Kanon 1 mengungguli tekanan untuk menutupi temuan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0002 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: A regional airline mandates AES-256 disk encryption on every crew tablet, leaving the exact vendor tool flexible. In the security documentation hierarchy, which artifact defines the mandatory AES-256 requirement itself?
- **ID Stem**: Maskapai regional mewajibkan enkripsi disk AES-256 pada seluruh tablet kru dengan pilihan alat vendor yang fleksibel. Dalam hierarki dokumen keamanan, artefak mana yang menetapkan persyaratan wajib AES-256 tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Policies, Standards, Procedures & Guidelines | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A standard operating procedure detailing sequential button clicks inside one technician console. | **ID:** Prosedur operasi standar yang merinci urutan klik tombol pada satu konsol teknisi tertentu.
  - _Rationale EN_: Procedures provide low-level execution steps for a specific task rather than setting vendor-neutral mandatory specs.
  - _Rationale ID_: Prosedur memuat langkah eksekusi rinci untuk tugas spesifik, bukan spesifikasi wajib netral vendor.
- [   ] `opt_1`: **EN:** An informal chat memo reminding dispatchers to lock unattended tablets. | **ID:** Memo obrolan informal yang mengingatkan petugas mengunci tablet.
  - _Rationale EN_: Ad hoc reminders carry awareness value but lack formal authority or enforceable compliance status.
  - _Rationale ID_: Pengingat informal berguna bagi kesadaran pengguna, namun tidak memiliki kekuatan aturan resmi.
- [KEY] `opt_2`: **EN:** A security standard defining mandatory, auditable technical rules. | **ID:** Standar keamanan yang memuat aturan teknis wajib dan terukur.
  - _Rationale EN_: Correct: Standards translate high-level policy mandates into binding, auditable specifications such as minimum cipher strength.
  - _Rationale ID_: Benar: Standar menerjemahkan kebijakan tingkat atas menjadi spesifikasi mengikat yang dapat diaudit, seperti kekuatan sandi minimum.
- [   ] `opt_3`: **EN:** A discretionary guideline offering optional encryption tips. | **ID:** Pedoman sukarela berisi saran praktik enkripsi.
  - _Rationale EN_: Guidelines are advisory recommendations rather than enforceable baseline requirements.
  - _Rationale ID_: Pedoman bersifat anjuran fleksibel, bukan persyaratan wajib yang harus dipatuhi saat audit.

- **Explanation (EN)**: Security documentation descends from strategic intent to daily execution: policies establish binding organizational goals, standards set mandatory measurable criteria (like AES-256), baselines capture exact starting builds, procedures give repeatable step-by-step tasks, and guidelines supply optional best-practice advice.
- **Explanation (ID)**: Hierarki dokumen keamanan bergerak dari arah strategis ke eksekusi harian: kebijakan menetapkan tujuan wajib, standar menetapkan kriteria teknis terukur seperti AES-256, prosedur memuat langkah kerja rinci, dan pedoman bersifat rekomendasi opsional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0003 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: Hospital radiology values its imaging archive server at $400,000. A historical ransomware scenario damages 35% of that value (EF = 0.35), and insurers estimate one occurrence every four years (ARO = 0.25). What are the SLE and ALE?
- **ID Stem**: Unit radiologi rumah sakit menilai server arsip citra senilai $400.000. Skenario ransomware diperkirakan menurunkan 35% nilainya (EF = 0,35), dengan estimasi kejadian sekali tiap empat tahun (ARO = 0,25). Berapakah nilai SLE dan ALE?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Determination & Loss Expectancy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** SLE is $100,000 per incident, yielding an expected ALE of $25,000 per year. | **ID:** SLE sebesar $100.000 per insiden, menghasilkan perkiraan ALE sebesar $25.000 per tahun.
  - _Rationale EN_: That mistakenly multiplies Asset Value by ARO (0.25) instead of Exposure Factor (0.35) to compute SLE.
  - _Rationale ID_: Hitungan ini keliru mengalikan nilai aset dengan ARO (0,25), bukan faktor paparan EF (0,35).
- [   ] `opt_1`: **EN:** SLE is $140,000 per incident, yielding an expected ALE of $560,000 per year. | **ID:** SLE sebesar $140.000 per insiden, menghasilkan perkiraan ALE sebesar $560.000 per tahun.
  - _Rationale EN_: Multiplying SLE by 4 instead of 0.25 treats a once-per-four-years event as occurring four times annually.
  - _Rationale ID_: Mengalikan SLE dengan 4 keliru menganggap kejadian empat tahunan berlangsung empat kali setiap tahun.
- [   ] `opt_2`: **EN:** SLE is $260,000 per incident, yielding an expected ALE of $65,000 per year. | **ID:** SLE sebesar $260.000 per insiden, menghasilkan perkiraan ALE sebesar $65.000 per tahun.
  - _Rationale EN_: Subtracting EF (1 − 0.35 = 0.65) measures surviving asset value rather than the loss portion.
  - _Rationale ID_: Memakai 1 − EF (0,65) menghitung nilai aset yang tersisa, bukan bagian kerugian insiden.
- [KEY] `opt_3`: **EN:** SLE is $140,000 and expected ALE is $35,000 per year. | **ID:** SLE $140.000 dengan perkiraan ALE $35.000 per tahun.
  - _Rationale EN_: Correct: SLE = $400,000 × 0.35 = $140,000, and ALE = $140,000 × 0.25 = $35,000 annually.
  - _Rationale ID_: Benar: SLE = $400.000 × 0,35 = $140.000, lalu ALE = $140.000 × 0,25 = $35.000 per tahun.

- **Explanation (EN)**: Quantitative risk analysis separates impact per event (SLE = AV × EF) from annualized frequency (ARO). Here SLE = $400,000 × 0.35 = $140,000, and ALE = $140,000 × 0.25 = $35,000/year. Qualitative ratings (High/Medium/Low) complement this when monetary inputs remain uncertain.
- **Explanation (ID)**: Analisis risiko kuantitatif memisahkan dampak per insiden (SLE = AV × EF) dan frekuensi tahunan (ARO). Di sini SLE = $400.000 × 0,35 = $140.000 dan ALE = $140.000 × 0,25 = $35.000 per tahun.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0004 — governance_risk | L4 (Evaluate / analytical)

- **EN Stem**: Before deploying a privileged-access bundle, a freight rail firm faced $180,000 in annual expected outage losses (ALE). The bundle cuts ALE to $36,000 and costs $48,000 per year to operate (ACS). What are the annual net value and ROSI?
- **ID Stem**: Sebelum menerapkan paket akses istimewa, operator kereta barang menanggung perkiraan kerugian tahunan (ALE) $180.000. Paket tersebut menekan ALE menjadi $36.000 dengan biaya operasional $48.000 per tahun (ACS). Berapakah nilai bersih tahunan dan ROSI?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Response Cost-Benefit Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Net benefit is $96,000 per year with a 200% ROSI. | **ID:** Manfaat bersih $96.000 per tahun dengan ROSI 200%.
  - _Rationale EN_: Correct: Risk reduction = $180,000 − $36,000 = $144,000; net benefit = $144,000 − $48,000 = $96,000; ROSI = $96,000 / $48,000 = 200%.
  - _Rationale ID_: Benar: Penurunan risiko = $180.000 − $36.000 = $144.000; manfaat bersih = $96.000; ROSI = $96.000 / $48.000 = 200%.
- [   ] `opt_1`: **EN:** Net gain reaches $132,000 (275% ROSI) by omitting remaining ALE. | **ID:** Nilai bersih $132.000 (ROSI 275%) dengan mengabaikan sisa ALE.
  - _Rationale EN_: Subtracting ACS directly from ALE_before assumes complete risk elimination instead of subtracting remaining ALE_after.
  - _Rationale ID_: Mengurangi ACS langsung dari ALE awal keliru mengasumsikan risiko turun ke nol tanpa sisa kerugian.
- [   ] `opt_2`: **EN:** Gross avoided loss is $144,000 (300% ROSI) before control fees. | **ID:** Kerugian terhindar kotor $144.000 (ROSI 300%) sebelum biaya kontrol.
  - _Rationale EN_: $144,000 represents gross loss avoidance rather than net savings after paying the $48,000 annual safeguard cost.
  - _Rationale ID_: $144.000 adalah penurunan risiko kotor, bukan penghematan bersih setelah dikurangi biaya kontrol $48.000.
- [   ] `opt_3`: **EN:** Operating costs exceed residual loss by $12,000 each year. | **ID:** Biaya operasional melampaui kerugian residual $12.000 tiap tahun.
  - _Rationale EN_: Comparing ACS to ALE_after confuses the residual risk ($36,000) with the amount of risk actually avoided ($144,000).
  - _Rationale ID_: Membandingkan ACS terhadap ALE sisa menukar risiko residual ($36.000) dengan nilai risiko yang berhasil dihindari.

- **Explanation (EN)**: A control makes financial sense when risk avoided exceeds annual operating cost. Avoiding $144,000 ($180,000 − $36,000) for $48,000 creates $96,000 in annual net benefit and a 200% ROSI ($96,000 / $48,000).
- **Explanation (ID)**: Investasi kontrol layak secara finansial apabila penurunan ALE melampaui biaya tahunannya. Pengurangan $144.000 dengan biaya $48.000 menghasilkan nilai bersih $96.000 dan ROSI 200%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0005 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: Operating clinical trials in Europe and North America, a biotech lab faces a 72-hour breach-notification deadline in one region, a 30-day rule in another, and a 5-year versus 2-year log retention rule. How should the compliance matrix harmonize them?
- **ID Stem**: Mengelola uji klinis di Eropa dan Amerika Utara, laboratorium bioteknologi menghadapi batas pelaporan insiden 72 jam di satu wilayah, 30 hari di wilayah lain, serta retensi log 5 tahun dibanding 2 tahun. Bagaimana matriks kepatuhan menyelaraskannya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.OC Organizational Context & Legal Obligations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Treat home-country headquarters law as automatically superseding every foreign trial-site requirement. | **ID:** Anggap hukum negara kantor pusat otomatis membatalkan seluruh kewajiban lokasi uji klinis di luar negeri.
  - _Rationale EN_: Operating data processing inside foreign jurisdictions subjects the lab to local statutory enforcement regardless of headquarters.
  - _Rationale ID_: Pemrosesan data di wilayah asing tetap tunduk pada penegakan hukum lokal terlepas dari lokasi kantor pusat.
- [KEY] `opt_1`: **EN:** Meet the 72-hour notice clock and 5-year log retention, tracking regional rules. | **ID:** Penuhi tenggat 72 jam dan retensi log 5 tahun sembari mencatat variasi regional.
  - _Rationale EN_: Correct: Meeting the shortest lawful notification clock and longest required retention window prevents accidental violation across both markets, with legal counsel tracking exceptions.
  - _Rationale ID_: Benar: Memenuhi tenggat laporan terpendek dan retensi terpanjang yang tidak bertentangan mencegah pelanggaran lintas wilayah sembari mencatat pengecualian hukum.
- [   ] `opt_2`: **EN:** Default to the 30-day clock and 2-year logs to reduce storage cost. | **ID:** Pilih tenggat 30 hari dan log 2 tahun demi hemat penyimpanan.
  - _Rationale EN_: Defaulting to the weakest rule guarantees regulatory breach in the stricter jurisdiction.
  - _Rationale ID_: Memilih aturan paling longgar memastikan terjadinya pelanggaran regulasi di yurisdiksi yang lebih ketat.
- [   ] `opt_3`: **EN:** Pause security logging until one global statute takes effect. | **ID:** Hentikan pencatatan log hingga satu aturan global berlaku.
  - _Rationale EN_: Suspending logging creates severe visibility blind spots and breaches statutory record-keeping rules immediately.
  - _Rationale ID_: Menghentikan pencatatan log menciptakan titik buta pemantauan sekaligus langsung melanggar kewajiban audit.

- **Explanation (EN)**: Cross-border programs map obligations into a single crosswalk: adopt the most protective non-conflicting requirement (shortest notification clock, longest compliant retention), isolate personal data where erasure rights conflict with archiving, and maintain counsel-reviewed triggers.
- **Explanation (ID)**: Program lintas negara memetakan kewajiban ke satu matriks terpadu: terapkan ketentuan terketat yang tidak bertentangan (tenggat laporan tersingkat dan retensi terlama), sambil menandai konflik hak hapus dengan penasihat hukum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0006 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: After an undocumented midnight kernel tweak broke a university exam portal, leadership demands faster hotfix handling without losing configuration stability. Which workflow best balances speed and control?
- **ID Stem**: Setelah perubahan kernel tengah malam tanpa dokumentasi melumpuhkan portal ujian universitas, pimpinan meminta penanganan perbaikan darurat yang cepat namun stabil. Alur kerja mana yang paling tepat menyeimbangkan kecepatan dan kontrol?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CM-3 Configuration Change Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Allow senior administrators unrestricted production edits whenever they notify colleagues afterward in chat. | **ID:** Izinkan administrator senior mengubah produksi secara bebas asalkan mereka memberi tahu rekan di obrolan sesudahnya.
  - _Rationale EN_: Unlogged informal edits destroy baseline integrity, break reproducibility, and hide root causes during incidents.
  - _Rationale ID_: Perubahan informal tanpa catatan merusak integritas baseline serta menyulitkan penelusuran akar masalah.
- [   ] `opt_1`: **EN:** Disable configuration drift scans so patches skip noisy alerts. | **ID:** Matikan pindai drift konfigurasi agar patch bebas peringatan ramai.
  - _Rationale EN_: Turning off drift detection masks unauthorized tampering alongside valid hotfixes.
  - _Rationale ID_: Mematikan deteksi drift justru menyembunyikan perubahan tidak sah di antara perbaikan yang sah.
- [KEY] `opt_2`: **EN:** Use expedited approval with rollback notes plus a post-implementation review. | **ID:** Pakai persetujuan darurat, catatan rollback, dan tinjauan pascaimplementasi.
  - _Rationale EN_: Correct: Emergency change procedures maintain accountability, rollback safety, and baseline updates without stalling urgent fixes.
  - _Rationale ID_: Benar: Prosedur perubahan darurat menjaga akuntabilitas, keamanan rollback, serta pembaruan baseline tanpa menghambat perbaikan mendesak.
- [   ] `opt_3`: **EN:** Force urgent fixes through the biweekly change board first. | **ID:** Paksa perbaikan mendesak menunggu dewan perubahan dua mingguan.
  - _Rationale EN_: Forcing active outages to wait weeks increases downtime and incentivizes shadow bypasses by engineers.
  - _Rationale ID_: Memaksa perbaikan kritis menunggu dua minggu memperpanjang gangguan dan mendorong teknisi memotong prosedur.

- **Explanation (EN)**: Change management keeps urgent fixes disciplined through an emergency change advisory track: rapid authorization by designated owners, peer check where feasible, tested back-out plan, updated CMDB baseline, and a formal post-implementation review.
- **Explanation (ID)**: Manajemen perubahan menjaga perbaikan mendesak tetap terkendali lewat jalur darurat: otorisasi cepat pemilik resmi, rencana rollback teruji, pembaruan baseline konfigurasi, dan tinjauan pascaimplementasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0007 — governance_risk | L5 (Evaluate / complex_case)

- **EN Stem**: Before transferring employee banking records to a new payroll SaaS provider, review reveals zero independent SOC 2 Type II report, an unvetted subprocessor list, and no breach-notice clause. Which action provides defensible assurance?
- **ID Stem**: Sebelum mengirim data rekening karyawan ke penyedia SaaS penggajian baru, tinjauan menemukan ketiadaan laporan SOC 2 Type II independen, daftar subprosesor belum diverifikasi, dan tanpa klausul notifikasi insiden. Tindakan mana yang paling dapat dipertanggungjawabkan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.SC Cybersecurity Supply Chain Risk Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mix sample payroll rows with live bank accounts to hit quarter-end deadlines. | **ID:** Campur data contoh dan rekening aktif demi mengejar target akhir kuartal.
  - _Rationale EN_: Mixing live employee bank numbers defeats masking and exposes sensitive financial data before vetting.
  - _Rationale ID_: Mencampur nomor rekening asli menggagalkan penyamaran dan tetap memaparkan data finansial sensitif.
- [   ] `opt_1`: **EN:** Accept the vendor marketing deck on firewalls instead of external assurance. | **ID:** Terima salindia pemasaran firewall vendor sebagai pengganti audit eksternal.
  - _Rationale EN_: Self-promotional brochures lack independent sampling and cannot verify operational control effectiveness.
  - _Rationale ID_: Materi pemasaran tidak memiliki pengujian independen sehingga tidak membuktikan efektivitas kontrol operasional.
- [   ] `opt_2`: **EN:** Waive bank liability for payroll breaches while finishing full data migration. | **ID:** Lepaskan tanggung jawab bank atas kebocoran gaji sembari melanjutkan migrasi.
  - _Rationale EN_: Banks retain statutory accountability to regulators and employees regardless of internal waiver language.
  - _Rationale ID_: Bank tetap bertanggung jawab di mata regulator dan karyawan meskipun menyisipkan klausul pelepasan internal.
- [KEY] `opt_3`: **EN:** Hold live data until audit rights, SLAs, subprocessor vetting, and attestations close gaps. | **ID:** Tahan data produksi hingga hak audit, SLA, subprosesor, dan atestasi independen terpenuhi.
  - _Rationale EN_: Correct: Gating production data until formal assurances and contractual protections exist prevents unmitigated third-party liability.
  - _Rationale ID_: Benar: Menahan data produksi sampai jaminan independen dan klausul kontrak berlaku mencegah paparan risiko pihak ketiga yang tak terkendali.

- **Explanation (EN)**: Outsourcing processing transfers operational work, never accountability. High-impact vendors must pass due diligence—independent audit reports (or targeted testing), clear subprocessor obligations, breach-notification windows, exit/data-return terms, and right-to-audit rights—prior to ingesting sensitive production data.
- **Explanation (ID)**: Alih daya memindahkan eksekusi teknis, bukan akuntabilitas. Vendor berdampak tinggi wajib melewati uji tuntas—laporan audit independen, kejelasan subprosesor, tenggat notifikasi insiden, hak audit, serta klausul pengembalian data—sebelum menerima data sensitif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0008 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: A municipal billing database takes nightly full backups at 00:00 UTC and ships transaction logs every two hours on even hours (02:00, 04:00, 06:00, 08:00 UTC). Storage fails at 09:30 UTC while averaging 400 writes/hour. Against a 30-minute RPO, what is the loss exposure?
- **ID Stem**: Basis data pajak kota menjalankan pencadangan penuh pukul 00:00 UTC dan mengirim log transaksi tiap dua jam pada jam genap (02:00, 04:00, 06:00, 08:00 UTC). Penyimpanan rusak pukul 09:30 UTC dengan rata-rata 400 transaksi/jam. Dibanding RPO 30 menit, berapakah paparan kehilangannya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CP-9 System Backup & RPO Objectives | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 90 minutes lost (600 writes), 60 minutes beyond RPO. | **ID:** 90 menit hilang (600 transaksi), 60 menit lewat RPO.
  - _Rationale EN_: Correct: The last recoverable checkpoint is 08:00 UTC, so 1.5 hours (90 min) × 400 writes/hr = 600 lost transactions, 60 min past RPO.
  - _Rationale ID_: Benar: Titik pulih terakhir pukul 08:00 UTC sehingga 1,5 jam (90 menit) × 400 transaksi/jam = 600 transaksi hilang, melewati RPO 60 menit.
- [   ] `opt_1`: **EN:** 30 minutes of writes are lost (200 transactions), matching the approved 30-minute RPO target exactly. | **ID:** 30 menit penulisan data hilang (200 transaksi), tepat memenuhi target RPO 30 menit yang disetujui.
  - _Rationale EN_: Log shipping runs every 120 minutes, not every 30 minutes, so a crash at 09:30 UTC cannot roll forward past 08:00 UTC.
  - _Rationale ID_: Pengiriman log berlangsung setiap 120 menit sehingga kerusakan pukul 09:30 UTC tidak bisa memulihkan data lewat 08:00 UTC.
- [   ] `opt_2`: **EN:** 120 minutes of writes are lost (800 transactions), because log backups never survive midday failures. | **ID:** 120 menit penulisan data hilang (800 transaksi), karena cadangan log tidak bertahan saat gangguan siang hari.
  - _Rationale EN_: The interval between shipments is 120 minutes, yet the failure happened 90 minutes—not 120—after the 08:00 UTC transfer.
  - _Rationale ID_: Jarak antarpengiriman memang 120 menit, namun kegagalan terjadi 90 menit setelah pengiriman pukul 08:00 UTC.
- [   ] `opt_3`: **EN:** 9.5 hours of writes are lost (3,800 transactions), reverting entirely to the 00:00 UTC full backup. | **ID:** 9,5 jam penulisan data hilang (3.800 transaksi), mundur sepenuhnya ke cadangan penuh pukul 00:00 UTC.
  - _Rationale EN_: Reverting to 00:00 UTC ignores the intact shipped transaction logs from 02:00 through 08:00 UTC.
  - _Rationale ID_: Kembali ke 00:00 UTC mengabaikan log transaksi utuh yang telah dikirim mulai 02:00 hingga 08:00 UTC.

- **Explanation (EN)**: Recovery Point Objective (RPO) defines maximum acceptable data loss measured in time. With intact 2-hour log shipping at 08:00 UTC and failure at 09:30 UTC, actual loss reaches 90 minutes (600 transactions at 400/hr)—breaching a 30-minute RPO by 60 minutes. Meeting RPO requires more frequent or synchronous replication.
- **Explanation (ID)**: Recovery Point Objective (RPO) menetapkan batas maksimum kehilangan data dalam satuan waktu. Log terakhir pukul 08:00 UTC dan gangguan pukul 09:30 UTC mengakibatkan kehilangan 90 menit (600 transaksi), melebihi target RPO 30 menit sebesar 60 menit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0009 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: Attendance hits 100% on a port authority’s annual awareness slides, yet shift dispatchers still click 19% of simulated credential lures. Which redesign plus KPI set best demonstrates genuine behavioral reduction?
- **ID Stem**: Kehadiran pelatihan kesadaran tahunan otoritas pelabuhan mencapai 100%, tetapi petugas pengiriman masih mengeklik 19% simulasi phising kredensial. Desain ulang beserta KPI mana yang paling akurat mengukur penurunan risiko perilaku?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.AT Awareness and Training | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cancel phishing drills to avoid stress during busy port shifts. | **ID:** Hapus simulasi phising agar staf tidak stres saat shift sibuk.
  - _Rationale EN_: Eliminating realistic practice leaves shift staff unprepared while removing measurable readiness telemetry.
  - _Rationale ID_: Menghapus latihan realistis membuat staf tidak siap sekaligus menghilangkan data pengukuran kesiapan.
- [KEY] `opt_1`: **EN:** Run brief role drills with one-click reporting; track report and repeat-click rates. | **ID:** Gelar latihan peran singkat dan lapor satu klik; pantau rasio lapor serta klik ulang.
  - _Rationale EN_: Correct: Tailored micro-drills plus actionable outcome metrics measure real detection behavior rather than passive slide completion.
  - _Rationale ID_: Benar: Latihan mikro relevan serta metrik hasil mengukur perilaku deteksi nyata, bukan sekadar kehadiran pasif.
- [   ] `opt_2`: **EN:** Extend the annual slide deck length and count video views as training impact. | **ID:** Perpanjang durasi video tahunan dan anggap persentase tontonan sebagai dampak.
  - _Rationale EN_: Longer passive videos still fail to build muscle memory and conflate attendance with risk reduction.
  - _Rationale ID_: Video pasif yang lebih panjang gagal melatih kebiasaan nyata dan menyamakan kehadiran dengan penurunan risiko.
- [   ] `opt_3`: **EN:** Post a monthly leaderboard naming dispatchers who failed simulations so embarrassment discourages future clicks. | **ID:** Pasang papan peringkat bulanan berisi nama petugas yang gagal simulasi agar rasa malu menekan klik berikutnya.
  - _Rationale EN_: Public shaming suppresses honest incident reporting when real phishing strikes later.
  - _Rationale ID_: Mempermalukan pegawai justru membuat mereka enggan melapor saat serangan phising sesungguhnya terjadi.

- **Explanation (EN)**: Completion rates track activity, not protection. Mature awareness programs pair brief role-based exercises, instant non-punitive feedback, and frictionless reporting with outcome metrics such as click rate, repeat-click decay, benign-vs-malicious reporting ratio, and time-to-report.
- **Explanation (ID)**: Tingkat kehadiran hanya mencatat aktivitas, bukan ketahanan. Program efektif memadukan latihan singkat sesuai tugas, umpan balik konstruktif tanpa menyalahkan, serta metrik hasil seperti rasio klik berulang dan kecepatan pelaporan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0010 — governance_risk | L2 (Apply / conceptual)

- **EN Stem**: Proprietary drug-synthesis drafts sit beside public brochures inside one unlabeled pharmaceutical cloud share. Who holds authority to assign sensitivity tiers, and how should controls follow?
- **ID Stem**: Draf sintesis obat rahasia bercampur dengan brosur publik di satu folder cloud farmasi tanpa label. Siapakah yang berwenang menetapkan tingkat sensitivitas, dan bagaimana kontrol harus diterapkan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Data Classification, Roles & Retention Lifecycle | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask external auditors to label every corporate draft directly. | **ID:** Minta auditor eksternal memberi label tiap draf perusahaan.
  - _Rationale EN_: Auditors assess control design independently rather than performing day-to-day operational data ownership.
  - _Rationale ID_: Auditor bertugas menilai keandalan kontrol secara independen, bukan menjalankan peran pemilik data harian.
- [   ] `opt_1`: **EN:** Encrypt public brochures and formula drafts identically at the highest cost tier to avoid labeling effort. | **ID:** Enkripsi brosur publik dan draf formula pada tingkat biaya tertinggi yang sama untuk menghindari pekerjaan pelabelan.
  - _Rationale EN_: Over-classifying public content wastes licensing budget, breaks legitimate sharing, and weakens focus on genuine secrets.
  - _Rationale ID_: Klasifikasi berlebihan memboroskan anggaran kontrol, menghambat distribusi publik, dan mengaburkan fokus proteksi rahasia.
- [KEY] `opt_2`: **EN:** Data owners assign impact tiers; custodians apply matching encryption and retention. | **ID:** Pemilik data menetapkan tingkat dampak; kustodian memasang enkripsi dan retensi.
  - _Rationale EN_: Correct: Owners decide sensitivity and business rules; custodians implement and monitor the technical safeguards tied to each tier.
  - _Rationale ID_: Benar: Pemilik menentukan sensitivitas dan aturan bisnis, sementara kustodian menjalankan kontrol teknis pada tiap tingkatan.
- [   ] `opt_3`: **EN:** Classify corporate files by folder size and purge older copies automatically. | **ID:** Kelompokkan berkas berdasarkan ukuran folder dan hapus arsip lama otomatis.
  - _Rationale EN_: File size and age ignore trade-secret impact and statutory clinical-record retention obligations.
  - _Rationale ID_: Ukuran dan umur berkas mengabaikan nilai rahasia dagang serta kewajiban retensi dokumen uji klinis.

- **Explanation (EN)**: Effective information handling separates roles cleanly: data owners determine classification tiers, authorized access, and retention/disposal periods based on confidentiality, integrity, and availability impact; data custodians configure matching technical controls.
- **Explanation (ID)**: Pengelolaan informasi memisahkan tanggung jawab dengan jelas: pemilik data menetapkan tingkat klasifikasi dan masa simpan sesuai dampak bisnis, sedangkan kustodian menerapkan kontrol teknis pendukungnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0011 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: A packaging plant’s validated sealing controller cannot run TLS 1.3 until a hardware replacement in nine months. What makes a policy exception defensible during upcoming customer audits?
- **ID Stem**: Pengendali segel tervalidasi di pabrik kemasan tidak mampu menjalankan TLS 1.3 hingga penggantian perangkat sembilan bulan lagi. Unsur apa yang membuat pengecualian kebijakan tetap dapat dipertanggungjawabkan saat audit pelanggan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: PM-9 Risk Management Strategy & Control Waivers | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Approve a permanent factory-subnet waiver to skip annual exception paperwork. | **ID:** Setujui pembebasan permanen subnet pabrik agar bebas pengajuan ulang tahunan.
  - _Rationale EN_: Blanket permanent waivers remove review cadence and allow newer unapproved equipment to inherit lax controls.
  - _Rationale ID_: Pembebasan permanen menghilangkan evaluasi berkala serta membiarkan perangkat baru ikut memakai kontrol lemah.
- [   ] `opt_1`: **EN:** Rely on a verbal technician handover note without any tracked expiry date. | **ID:** Andalkan catatan lisan serah terima teknisi tanpa tanggal kedaluwarsa.
  - _Rationale EN_: Line technicians lack risk-acceptance authority, and verbal unrecorded waivers fail audit traceability.
  - _Rationale ID_: Teknisi lini tidak berwenang menerima risiko bisnis, dan persetujuan lisan tanpa catatan gagal lolos audit.
- [   ] `opt_2`: **EN:** Weaken corporate TLS standards so every legacy factory controller looks compliant. | **ID:** Turunkan standar TLS perusahaan agar semua pengendali lama terlihat patuh.
  - _Rationale EN_: Weakening enterprise-wide baselines exposes thousands of healthy endpoints solely to accommodate one legacy asset.
  - _Rationale ID_: Melemahkan standar global memaparkan ribuan perangkat lain demi menutupi keterbatasan satu aset lama.
- [KEY] `opt_3`: **EN:** Document the gap, isolate via compensating ACLs, set a 9-month expiry, and get owner sign-off. | **ID:** Catat celah, isolasi dengan ACL kompensasi, batasi 9 bulan, dan sahkan oleh pemilik risiko.
  - _Rationale EN_: Correct: Time-bound exceptions with verifiable compensating controls and accountable authorization prevent unmanaged permanent debt.
  - _Rationale ID_: Benar: Pengecualian bertenggat waktu dengan kontrol kompensasi terverifikasi dan tanda tangan pemilik risiko mencegah utang keamanan permanen.

- **Explanation (EN)**: When technical reality temporarily blocks policy compliance, exceptions must capture business justification, compensating controls reducing exposure, tracking KRI thresholds, a concrete sunset date for re-review, and formal sign-off from leadership authorized to accept residual risk.
- **Explanation (ID)**: Bila kendala teknis menghalangi kepatuhan sementara, pengecualian wajib mencatat justifikasi bisnis, kontrol kompensasi, tanggal kedaluwarsa peninjauan ulang, dan persetujuan resmi pemilik risiko yang berwenang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0012 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: A credit union exports firewall and database logs for an internal embezzlement inquiry heading to external counsel. Which handling practice best preserves evidentiary integrity?
- **ID Stem**: Koperasi kredit mengekspor log firewall dan basis data untuk investigasi penggelapan menuju penasihat hukum eksternal. Praktik penanganan mana yang paling menjaga integritas barang bukti?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AU-9 Protection of Audit Information | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** SHA-256 hash exports, write-once originals, analyze copies, and log custody handoffs. | **ID:** Hash SHA-256 ekspor, segel asli tulis-sekali, analisis salinan, dan catat serah terima.
  - _Rationale EN_: Correct: Cryptographic checksums, immutable originals, and continuous transfer records prove logs were neither altered nor unaccounted for.
  - _Rationale ID_: Benar: Checksum kriptografis, penyimpanan asli yang tak dapat diubah, serta catatan serah terima membuktikan keutuhan bukti.
- [   ] `opt_1`: **EN:** Edit exported CSV logs in spreadsheets and email them unhashed to counsel. | **ID:** Sunting berkas CSV ekspor di spreadsheet lalu kirim tanpa hash via email.
  - _Rationale EN_: Saving logs through spreadsheets alters formatting, timestamps, and metadata, destroying hash verifiability.
  - _Rationale ID_: Menyimpan ulang log lewat spreadsheet mengubah format, penanda waktu, dan metadata sehingga merusak keabsahan bukti.
- [   ] `opt_2`: **EN:** Forward active database log files directly by giving counsel temporary edit access to the live production console. | **ID:** Berikan penasihat hukum akses ubah sementara langsung ke konsol produksi aktif untuk meninjau berkas log secara langsung.
  - _Rationale EN_: Live production access creates alteration risk, widens privilege exposure, and breaks separation between evidence and active systems.
  - _Rationale ID_: Akses langsung ke produksi membuka risiko perubahan data, memperluas hak istimewa, dan merusak pemisahan barang bukti.
- [   ] `opt_3`: **EN:** Purge old log files once analysts summarize IPs in a short memo. | **ID:** Hapus log lama setelah analis merangkum alamat IP dalam memo.
  - _Rationale EN_: Discarding primary artifacts leaves analysts with uncorroborated hearsay rather than reproducible forensic evidence.
  - _Rationale ID_: Menghapus artefak asli hanya menyisakan rangkuman tanpa bukti primer yang dapat diverifikasi ulang.

- **Explanation (EN)**: Chain of custody documents who collected, transported, accessed, and stored evidence from capture through legal review. Pairing hash generation (e.g., SHA-256), write-once retention, and working-copy analysis ensures opposing counsel can verify unaltered provenance.
- **Explanation (ID)**: Rantai pengawasan (chain of custody) merekam siapa yang mengumpulkan, memindahkan, mengakses, dan menyimpan bukti. Penggabungan hash SHA-256, media tulis-sekali, dan analisis pada salinan kerja menjaga keutuhan bukti di mata hukum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0013 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: Before publishing a municipal library reminder app, privacy review finds it harvests continuous background GPS location and national ID photos even though overdue notices need only an email or card number. What is the proper remediation?
- **ID Stem**: Sebelum merilis aplikasi pengingat perpustakaan kota, tinjauan privasi menemukan aplikasi mengumpulkan lokasi GPS latar belakang dan foto KTP padahal notifikasi keterlambatan cukup memakai email atau nomor kartu. Perbaikan mana yang paling tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.PO & PR.DS Data Privacy Safeguards | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep gathering background GPS traces so engineers might build an unapproved café recommendation tool next year. | **ID:** Pertahankan pengumpulan GPS latar belakang agar pengembang bisa merancang fitur rekomendasi kafe yang belum disetujui tahun depan.
  - _Rationale EN_: Speculative future features contravene purpose limitation unless separately justified, approved, and consented to.
  - _Rationale ID_: Penyimpanan spekulatif untuk fitur masa depan melanggar prinsip pembatasan tujuan tanpa dasar hukum dan persetujuan baru.
- [KEY] `opt_1`: **EN:** Drop GPS and ID scans, keep data only while borrowing, and disable optional telemetry. | **ID:** Hapus GPS dan foto KTP, simpan selama masa pinjam, serta matikan telemetri opsional.
  - _Rationale EN_: Correct: Data minimization and purpose limitation reduce breach blast radius directly by eliminating excess personal data.
  - _Rationale ID_: Benar: Minimisasi data dan pembatasan tujuan langsung mengecilkan dampak kebocoran dengan menghilangkan data pribadi berlebih.
- [   ] `opt_2`: **EN:** Retain full GPS and ID scans indefinitely inside encrypted storage after rewriting the privacy notice in clearer prose. | **ID:** Tetap simpan lokasi GPS dan foto KTP tanpa batas waktu dalam penyimpanan terenkripsi setelah memperjelas bahasa pemberitahuan privasi.
  - _Rationale EN_: Transparent wording and encryption do not legitimize collecting unrelated sensitive data lacking functional necessity.
  - _Rationale ID_: Bahasa pemberitahuan yang jelas maupun enkripsi tidak membenarkan pengumpulan data sensitif di luar kebutuhan fungsi.
- [   ] `opt_3`: **EN:** Mandate privacy waivers before showing book due dates to users. | **ID:** Wajibkan pelepasan hak privasi sebelum menampilkan tanggal pinjam.
  - _Rationale EN_: Forced over-broad waivers violate consent fairness principles and do not excuse excessive collection.
  - _Rationale ID_: Persetujuan paksa yang terlalu luas melanggar prinsip kewajaran privasi dan tidak membenarkan pengumpulan berlebih.

- **Explanation (EN)**: Data you never collect cannot leak. Applying privacy-by-design aligns collection, permissions, retention schedules, and default settings with strictly necessary functions (purpose limitation and data minimization).
- **Explanation (ID)**: Data yang tidak dikumpulkan tidak akan bocor. Prinsip privacy-by-design menyelaraskan izin aplikasi, retensi, dan pengaturan bawaan agar terbatas pada fungsi layanan yang benar-benar diperlukan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0014 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A regional telecom proposes dropping internal server patching and badge racks after buying a flagship next-generation perimeter firewall. Which principle directly refutes this proposal?
- **ID Stem**: Operator telekomunikasi regional mengusulkan penghentian patching server internal dan penguncian rak setelah membeli firewall perimeter baru. Prinsip keamanan mana yang secara langsung menolak usulan tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Architecture & Defense-in-Depth | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Single-vendor consolidation, trusting one gateway appliance to unify routing, storage, and identity checks. | **ID:** Konsolidasi satu vendor dengan mempercayai satu perangkat gerbang untuk seluruh perutean, penyimpanan, dan identitas.
  - _Rationale EN_: Putting every safeguard into one appliance creates a critical single point of failure rather than layered resilience.
  - _Rationale ID_: Menumpuk seluruh kontrol pada satu perangkat justru menciptakan titik kegagalan tunggal yang berbahaya.
- [   ] `opt_1`: **EN:** Fail open without user authentication during gateway CPU saturation spikes. | **ID:** Jalankan fail-open tanpa autentikasi saat CPU gerbang mengalami saturasi.
  - _Rationale EN_: Failing open trades confidentiality and integrity for uptime during active stress or attack.
  - _Rationale ID_: Fail-open mengorbankan kerahasiaan dan integritas demi ketersediaan saat sistem berada di bawah tekanan.
- [KEY] `opt_2`: **EN:** Defense-in-depth using independent layered controls without single points of failure. | **ID:** Pertahanan berlapis dengan kontrol independen tanpa satu titik kegagalan.
  - _Rationale EN_: Correct: Independent layers protect against misconfigurations, insider threats, stolen credentials, and physical entry bypassing the perimeter.
  - _Rationale ID_: Benar: Lapisan independen melindungi sistem dari salah konfigurasi, ancaman dalam, kredensial bocor, dan akses fisik yang melewati perimeter.
- [   ] `opt_3`: **EN:** Obscure internal server hostnames to deter casual external scans. | **ID:** Samarkan nama host server internal untuk menghambat pemindaian luar.
  - _Rationale EN_: Hiding names delays casual discovery briefly but provides zero reliable barrier once discovered.
  - _Rationale ID_: Menyamarkan nama server hanya menunda penemuan sesaat dan tidak memberi perlindungan nyata.

- **Explanation (EN)**: Perimeter firewalls cannot stop valid stolen credentials, malicious USB drives, unpatched internal apps, or insider tampering. Defense-in-depth combines physical, administrative, network, host, application, and data layers so remaining controls contain any single breach.
- **Explanation (ID)**: Firewall perimeter tidak dapat menghentikan kredensial curian, aplikasi internal yang belum dipatch, atau akses fisik orang dalam. Defense-in-depth menggabungkan lapisan independen sehingga kegagalan satu kontrol tetap tertahan oleh lapisan lain.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0015 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: An insurer replaces its flat corporate VPN with a NIST SP 800-207 Zero Trust gateway. Device posture, identity risk, and resource sensitivity must be recalculated per session before a proxy forwards traffic. Which component split matches the standard?
- **ID Stem**: Perusahaan asuransi mengganti VPN datar dengan gerbang Zero Trust NIST SP 800-207 yang menilai postur perangkat, risiko identitas, dan sensitivitas aplikasi per sesi sebelum proxy meneruskan trafik. Pemisahan komponen mana yang sesuai standar?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Logical Components: PDP (PE/PA) & PEP | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Let the PEP grant week-long subnet leases after each domain login. | **ID:** Biarkan PEP memberi akses subnet mingguan usai setiap login domain.
  - _Rationale EN_: Granting persistent subnet trust violates per-request continuous verification central to Zero Trust.
  - _Rationale ID_: Memberi kepercayaan subnet jangka panjang bertentangan dengan verifikasi berkelanjutan per permintaan pada Zero Trust.
- [   ] `opt_1`: **EN:** Reuse internal DNS routing tables to decide dynamic entitlements. | **ID:** Gunakan tabel rute DNS internal untuk menentukan hak akses dinamis.
  - _Rationale EN_: DNS resolution and routing tables cannot evaluate dynamic user posture, telemetry, or fine-grained application policies.
  - _Rationale ID_: Resolusi DNS dan tabel rute tidak mampu menilai postur pengguna dinamis maupun kebijakan aplikasi secara rinci.
- [   ] `opt_2`: **EN:** Score trust on client laptops and forward signed approval cookies. | **ID:** Nilai skor kepercayaan di laptop lalu kirim cookie persetujuan.
  - _Rationale EN_: Moving authorization decisions onto untrusted endpoints allows compromised hosts to forge access grants.
  - _Rationale ID_: Meletakkan keputusan otorisasi di endpoint memungkinkan perangkat terkompromi memalsukan izin akses.
- [KEY] `opt_3`: **EN:** The PDP computes trust per request and directs the PEP to allow, watch, or block traffic. | **ID:** PDP menghitung kepercayaan per akses dan memerintahkan PEP mengizinkan atau memblokir.
  - _Rationale EN_: Correct: Decoupling PDP (PE + PA) control-plane logic from PEP data-plane enforcement prevents implicit trust based on IP location.
  - _Rationale ID_: Benar: Memisahkan logika PDP (bidang kontrol) dari eksekusi PEP (bidang data) menghapus kepercayaan implisit berbasis lokasi jaringan.

- **Explanation (EN)**: NIST SP 800-207 divides Zero Trust into the control plane—the Policy Decision Point containing the Policy Engine (computes trust) and Policy Administrator (establishes session tokens)—and the data plane, where the Policy Enforcement Point brokers every connection.
- **Explanation (ID)**: NIST SP 800-207 memisahkan bidang kontrol—Policy Decision Point yang berisi Policy Engine dan Policy Administrator—dari bidang data, yaitu Policy Enforcement Point yang mengeksekusi izin pada tiap koneksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0016 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Smart-meter telemetry is currently protected with raw AES-CBC and no integrity tag, enabling bit-flipping modifications undetected by receivers. Which cryptographic upgrade resolves both confidentiality and tampering risks cleanly?
- **ID Stem**: Telemetri meter pintar saat ini memakai AES-CBC polos tanpa tag integritas sehingga modifikasi bit tidak terdeteksi penerima. Peningkatan kriptografi mana yang menyelesaikan risiko kerahasiaan dan manipulasi sekaligus?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: FIPS 197 & SP 800-38D (GCM / AEAD) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Adopt AES-256-GCM with unique nonces per key and verify tags before parsing. | **ID:** Pakai AES-256-GCM bernonce unik per kunci dan verifikasi tag sebelum proses.
  - _Rationale EN_: Correct: AEAD provides confidentiality plus cryptographic authenticity in one construction, rejecting altered ciphertexts before processing.
  - _Rationale ID_: Benar: AEAD memberi kerahasiaan sekaligus keaslian kriptografis dalam satu konstruksi dan menolak ciphertext yang diubah.
- [   ] `opt_1`: **EN:** Switch to AES-256-ECB so identical meter readings avoid chaining delays across constrained wireless links. | **ID:** Beralih ke AES-256-ECB agar pembacaan meter yang sama tidak terhambat proses chaining pada tautan nirkabel terbatas.
  - _Rationale EN_: ECB leaks plaintext patterns deterministically and offers zero protection against replay or bit modification.
  - _Rationale ID_: ECB membocorkan pola plaintext secara deterministik dan sama sekali tidak mencegah manipulasi atau replay.
- [   ] `opt_2`: **EN:** Keep unauthenticated AES-CBC while appending a plain CRC32 checksum inside the payload header. | **ID:** Pertahankan AES-CBC tanpa autentikasi sambil menambahkan checksum CRC32 biasa pada header muatan.
  - _Rationale EN_: CRC32 detects accidental line noise, not intentional adversaries who can recompute valid CRCs easily.
  - _Rationale ID_: CRC32 hanya mendeteksi gangguan transmisi acak, bukan penyerang yang mudah menghitung ulang nilai CRC.
- [   ] `opt_3`: **EN:** Reuse a fixed static nonce under AES-GCM so meters save CPU cycles between consecutive telemetry frames. | **ID:** Gunakan ulang nonce statis pada AES-GCM agar meter menghemat siklus CPU antarbingkai telemetri.
  - _Rationale EN_: Reusing a nonce with the same key catastrophically compromises GCM confidentiality and tag forgery resistance.
  - _Rationale ID_: Memakai ulang nonce pada kunci yang sama menghancurkan kerahasiaan AES-GCM dan ketahanan pemalsuan tag.

- **Explanation (EN)**: Encryption without authentication permits active ciphertext manipulation (e.g., padding oracle or bit-flip attacks). AEAD constructions like AES-256-GCM or ChaCha20-Poly1305 protect both secrecy and integrity—provided nonces never repeat under the same key.
- **Explanation (ID)**: Enkripsi tanpa autentikasi memungkinkan manipulasi ciphertext secara diam-diam. Mode AEAD seperti AES-256-GCM atau ChaCha20-Poly1305 menjamin kerahasiaan sekaligus integritas selama nonce tidak pernah dipakai ulang pada kunci yang sama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0017 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: An event-ticketing portal worries an adversary recording encrypted traffic today could later steal the server’s long-term RSA key and decrypt historical bookings. Which transport configuration directly prevents retroactive decryption?
- **ID Stem**: Portal tiket acara khawatir penyerang yang merekam trafik terenkripsi hari ini kelak mencuri kunci RSA jangka panjang server lalu mendekripsi riwayat pemesanan. Konfigurasi transpor mana yang secara langsung mencegah dekripsi retroaktif?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 8446 TLS 1.3 Handshake & Forward Secrecy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable HTTP compression over TLS to obscure credit-card field lengths inside captured packet streams. | **ID:** Aktifkan kompresi HTTP di atas TLS untuk menyamarkan panjang kolom kartu kredit pada aliran paket.
  - _Rationale EN_: TLS-layer compression introduces side-channel length leaks (CRIME/BREACH) rather than forward secrecy.
  - _Rationale ID_: Kompresi di lapisan TLS justru membuka kerentanan saluran samping (CRIME/BREACH), bukan forward secrecy.
- [KEY] `opt_1`: **EN:** Enforce TLS 1.3 with ephemeral ECDHE key exchange and disable static RSA key-transport cipher suites. | **ID:** Wajibkan TLS 1.3 dengan pertukaran kunci efemeral ECDHE dan nonaktifkan suite sandi transpor kunci RSA statis.
  - _Rationale EN_: Correct: Ephemeral session keys discarded after each handshake provide forward secrecy even if the server identity key is compromised later.
  - _Rationale ID_: Benar: Kunci sesi efemeral yang dihapus usai sesi menjamin forward secrecy meskipun kunci identitas server bocor di masa depan.
- [   ] `opt_2`: **EN:** Double the static RSA key size while keeping TLS 1.1 fallback enabled for legacy kiosk browsers. | **ID:** Gandakan panjang kunci RSA statis sembari mempertahankan dukungan TLS 1.1 bagi peramban kios lama.
  - _Rationale EN_: Larger static RSA keys still allow past traffic decryption once stolen, and TLS 1.1 is deprecated.
  - _Rationale ID_: Kunci RSA statis yang lebih panjang tetap membuka dekripsi rekaman lama bila dicuri, sedangkan TLS 1.1 sudah usang.
- [   ] `opt_3`: **EN:** Extend server TLS leaf-certificate validity to five years so fewer key rotations risk handshake errors. | **ID:** Perpanjang masa berlaku sertifikat daun TLS menjadi lima tahun agar rotasi kunci tidak memicu kesalahan koneksi.
  - _Rationale EN_: Longer certificate lifetimes lengthen exposure windows without establishing ephemeral per-session secrecy.
  - _Rationale ID_: Masa berlaku sertifikat yang panjang memperbesar jendela paparan tanpa menghadirkan kerahasiaan sesi efemeral.

- **Explanation (EN)**: TLS 1.3 (RFC 8446) removes insecure static RSA key exchange, CBC, and RC4 ciphers, requiring ephemeral Diffie-Hellman (ECDHE/DHE) so every session derives unique session keys erased after disconnect—protecting archived traffic from future key theft.
- **Explanation (ID)**: TLS 1.3 (RFC 8446) menghapus transpor kunci RSA statis dan sandi usang, serta mewajibkan ECDHE efemeral agar tiap sesi memakai kunci unik yang dihancurkan setelah koneksi berakhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0018 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: Airport check-in kiosks face periodic timeouts downloading multi-megabyte CRLs, and live OCSP lookups expose kiosk endpoints to external responders. Which PKI enhancement resolves both latency and privacy issues?
- **ID Stem**: Kios check-in bandara sering mengalami timeout saat mengunduh CRL berukuran besar, sedangkan kueri OCSP langsung mengekspos koneksi ke responder eksternal. Peningkatan PKI mana yang mengatasi masalah latensi sekaligus privasi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 6066 / 6961 OCSP Stapling & PKI Revocation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch all kiosks to plain HTTP inside airport terminals and trust self-signed root certificates permanently. | **ID:** Alihkan kios ke HTTP polos di area terminal dan percayai sertifikat akar tanda tangan sendiri secara permanen.
  - _Rationale EN_: Plain HTTP exposes passenger records in transit and removes cryptographic server authentication.
  - _Rationale ID_: HTTP polos memaparkan data penumpang di jaringan serta menghilangkan autentikasi server.
- [   ] `opt_1`: **EN:** Download CRLs once per year onto USB drives and copy them manually during scheduled terminal shutdowns. | **ID:** Unduh CRL setahun sekali ke flash drive lalu salin manual ke kios selama penutupan terjadwal terminal.
  - _Rationale EN_: Annual manual updates miss revoked keys for months, leaving wide windows for impersonation.
  - _Rationale ID_: Pembaruan tahunan manual membiarkan sertifikat yang dicabut tetap diterima selama berbulan-bulan.
- [KEY] `opt_2`: **EN:** Enable OCSP stapling on TLS servers paired with short-lived certificates and clear monitoring for staple freshness. | **ID:** Aktifkan OCSP stapling pada server TLS dipadukan sertifikat berumur pendek dan pemantauan kesegaran stempel.
  - _Rationale EN_: Correct: Servers fetch and cache signed OCSP responses periodically, embedding them in the handshake with zero external client lookup.
  - _Rationale ID_: Benar: Server mengambil dan menyimpan respons OCSP bertanda tangan secara berkala untuk disisipkan dalam handshake tanpa kueri keluar oleh klien.
- [   ] `opt_3`: **EN:** Disable certificate revocation checks completely across kiosks so check-in never waits on external CAs. | **ID:** Nonaktifkan seluruh pemeriksaan pencabutan sertifikat di kios agar proses check-in tidak pernah menunggu CA eksternal.
  - _Rationale EN_: Skipping revocation checks leaves kiosks trusting compromised certificates until natural expiration.
  - _Rationale ID_: Melewati pemeriksaan pencabutan membuat kios tetap mempercayai sertifikat yang sudah dicabut.

- **Explanation (EN)**: OCSP stapling shifts revocation fetching from every client to the server: the server caches a short-lived, CA-signed status proof and delivers it inline during TLS negotiation. Combined with shorter certificate lifetimes, this reduces bandwidth overhead, latency, and privacy leaks.
- **Explanation (ID)**: OCSP stapling memindahkan beban kueri pencabutan ke server: server menyimpan bukti status bertanda tangan CA dan mengirimkannya langsung saat handshake TLS, sehingga latensi turun dan privasi klien terjaga.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0019 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: An aerospace lab evaluates replacing uniformly random 8-character hexadecimal API tokens (alphabet size 16) with 12-character Base64url tokens (alphabet size 64). How many bits of entropy does each carry, and what is the gain?
- **ID Stem**: Laboratorium dirgantara mengevaluasi penggantian token API heksadesimal acak seragam 8 karakter (alfabet 16) dengan token Base64url 12 karakter (alfabet 64). Berapakah entropi masing-masing dalam bit dan kenaikannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-90A CSPRNG & Keyspace Entropy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hex carries 16 bits and Base64url carries 64 bits, gaining 48 bits across the longer token. | **ID:** Hex membawa 16 bit dan Base64url membawa 64 bit, meningkat 48 bit pada token yang lebih panjang.
  - _Rationale EN_: That conflates alphabet size directly with total entropy instead of multiplying length by log2(alphabet).
  - _Rationale ID_: Hitungan itu menyamakan ukuran alfabet dengan total entropi tanpa mengalikan panjang karakter dengan log2(alfabet).
- [   ] `opt_1`: **EN:** Hex carries 32 bits and Base64url carries 48 bits, gaining 16 bits solely from extra length. | **ID:** Hex membawa 32 bit dan Base64url membawa 48 bit, meningkat 16 bit semata dari tambahan panjang.
  - _Rationale EN_: Treating Base64url as 4 bits per character ignores that 64 symbols encode 6 bits per position.
  - _Rationale ID_: Menghitung Base64url sebagai 4 bit/karakter mengabaikan bahwa 64 simbol menyimpan 6 bit per karakter.
- [   ] `opt_2`: **EN:** Hex carries 64 bits and Base64url carries 128 bits, doubling total cryptographic resistance. | **ID:** Hex membawa 64 bit dan Base64url membawa 128 bit sehingga menggandakan ketahanan kriptografi total.
  - _Rationale EN_: Byte counts or ASCII bits (8 per character) greatly overstate entropy drawn from smaller character alphabets.
  - _Rationale ID_: Memakai ukuran byte ASCII (8 bit/karakter) melebih-lebihkan entropi sebenarnya dari alfabet yang terbatas.
- [KEY] `opt_3`: **EN:** Hex carries 32 bits and Base64url carries 72 bits, gaining 40 bits (2⁴⁰ times larger keyspace). | **ID:** Hex membawa 32 bit dan Base64url membawa 72 bit, meningkat 40 bit (ruang kunci 2⁴⁰ kali lebih besar).
  - _Rationale EN_: Correct: 8 × log2(16) = 8 × 4 = 32 bits; 12 × log2(64) = 12 × 6 = 72 bits; 72 − 32 = 40 additional bits.
  - _Rationale ID_: Benar: 8 × log2(16) = 32 bit; 12 × log2(64) = 72 bit; selisih 72 − 32 = 40 bit tambahan.

- **Explanation (EN)**: Token strength depends on both character set size (R) and length (L): H = L × log₂(R). Hex tokens (16 = 2⁴) deliver 4 bits/char → 32 bits, far too weak for bearer secrets. Base64url (64 = 2⁶) delivers 6 bits/char → 72 bits, adding 40 bits (over 1 trillion times larger).
- **Explanation (ID)**: Kekuatan token ditentukan ukuran alfabet (R) dan panjang (L): H = L × log₂(R). Token hex 8 karakter hanya 32 bit, sedangkan Base64url 12 karakter mencapai 72 bit—tambahan 40 bit atau 2⁴⁰ kali lebih luas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0020 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: A lending cooperative encrypts 8 TB of loan agreements with one static key stored in app configuration files for seven years. Which KMS design modernizes rotation without re-encrypting every terabyte immediately?
- **ID Stem**: Koperasi simpan pinjam mengenkripsi 8 TB akad pinjaman memakai satu kunci statis di berkas konfigurasi selama tujuh tahun. Desain KMS mana yang memodernisasi rotasi tanpa mengenkripsi ulang seluruh terabyte seketika?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 Key Management & Crypto-Periods | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Adopt envelope encryption in KMS, wrapping DEKs under rotated KEKs. | **ID:** Terapkan envelope encryption di KMS, membungkus DEK memakai KEK berotasi.
  - _Rationale EN_: Correct: Wrapping DEKs lets teams rotate the master KEK efficiently, audit key usage centrally, and keep raw keys out of app configs.
  - _Rationale ID_: Benar: Membungkus DEK memungkinkan rotasi KEK secara efisien, audit penggunaan terpusat, serta menjauhkan kunci mentah dari berkas aplikasi.
- [   ] `opt_1`: **EN:** Base64-encode the static key inside a private Git branch and push changes every quarter to match compliance notes. | **ID:** Kodekan kunci statis dengan Base64 di cabang Git privat dan perbarui tiap kuartal demi catatan kepatuhan.
  - _Rationale EN_: Base64 is reversible encoding, and storing keys in source control exposes secrets to every clone and CI log.
  - _Rationale ID_: Base64 hanyalah pengodean yang mudah dibalik, dan menyimpan kunci di repositori kode memperluas paparan kebocoran.
- [   ] `opt_2`: **EN:** Disable encryption on archived agreements older than three years so rotation scripts run faster on active loans. | **ID:** Nonaktifkan enkripsi pada akad arsip berumur lebih dari tiga tahun agar skrip rotasi berjalan cepat pada pinjaman aktif.
  - _Rationale EN_: Signed loan contracts still contain regulated borrower identity records requiring continued confidentiality.
  - _Rationale ID_: Akad pinjaman lama tetap memuat data pribadi debitur yang wajib terlindungi kerahasiaannya.
- [   ] `opt_3`: **EN:** Delete older master keys right after rotating to a new KEK without keeping old versions for decrypting wrapped DEKs. | **ID:** Hapus kunci utama lama segera setelah rotasi KEK tanpa menyimpan versi sebelumnya untuk membuka DEK terbungkus.
  - _Rationale EN_: Prematurely destroying prior key versions renders existing wrapped DEKs—and the loan archive—permanently unreadable.
  - _Rationale ID_: Menghancurkan versi kunci lama terlalu cepat menyebabkan arsip DEK terbungkus tidak dapat didekripsi lagi.

- **Explanation (EN)**: NIST SP 800-57 recommends limiting key exposure through defined crypto-periods. Envelope encryption lets workloads generate unique DEKs locally and wrap them with a KMS-held KEK, supporting rapid KEK rotation, dual-control recovery, and tamper-logged HSM backing.
- **Explanation (ID)**: NIST SP 800-57 menyarankan pembatasan masa pakai kunci. Envelope encryption membungkus DEK unik per data memakai KEK di KMS sehingga rotasi kunci cepat, teraudit, dan aman dari kebocoran konfigurasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0021 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: Code review flags an HR payroll portal storing employee passwords with single-round salted SHA-256. If the database leaks, modern GPUs test billions of guesses per second. Which replacement best slows offline cracking?
- **ID Stem**: Tinjauan kode menemukan portal penggajian SDM menyimpan sandi karyawan memakai SHA-256 bersalt satu putaran yang mudah diuji miliaran kali per detik oleh GPU. Pengganti mana yang paling efektif menghambat peretasan luring?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: ASVS V2.4 Credential Storage Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Encrypt employee passwords reversibly using AES so helpdesk technicians can read forgotten values verbally. | **ID:** Enkripsi sandi karyawan secara reversibel dengan AES agar petugas bantuan dapat membacakan sandi yang lupa.
  - _Rationale EN_: Passwords should be hashed one-way; reversible storage exposes every plaintext credential if the key leaks.
  - _Rationale ID_: Sandi wajib di-hash satu arah; penyimpanan reversibel membuka seluruh sandi asli bila kunci bocor.
- [KEY] `opt_1`: **EN:** Use Argon2id with unique per-user salts and tuned memory and time costs. | **ID:** Gunakan Argon2id bersalt unik per pengguna dengan biaya memori dan waktu.
  - _Rationale EN_: Correct: Memory-hard key derivation sharply throttles GPU/ASIC parallelism, while per-user salts neutralize rainbow tables and duplicate detection.
  - _Rationale ID_: Benar: Fungsi derivasi padat memori menekan kecepatan GPU/ASIC secara drastis, sedangkan salt unik menggagalkan rainbow table.
- [   ] `opt_2`: **EN:** Swap SHA-256 for raw SHA-512 to lengthen stored digests. | **ID:** Ganti SHA-256 dengan SHA-512 polos demi digest lebih panjang.
  - _Rationale EN_: Digest length does not fix compute speed; GPUs still evaluate raw SHA-512 massively in parallel.
  - _Rationale ID_: Panjang digest tidak mengatasi kecepatan komputasi; GPU tetap dapat menghitung SHA-512 secara paralel masif.
- [   ] `opt_3`: **EN:** Share one fixed salt across all employees to speed cached database lookups. | **ID:** Pakai satu salt tetap bagi semua pegawai agar pencarian tembolok lebih cepat.
  - _Rationale EN_: A shared salt lets attackers target identical passwords simultaneously and test precomputed tables once.
  - _Rationale ID_: Salt yang sama membuat sandi identik terlihat sama dan mempermudah serangan tabel pra-hitung serentak.

- **Explanation (EN)**: Passwords require deliberately slow, memory-hard hashing—Argon2id (preferred), scrypt, or tuned bcrypt—paired with unique random salts and optional server-side peppering. Fast cryptographic hashes (SHA-256/512) belong to file integrity checks, not credential storage.
- **Explanation (ID)**: Penyimpanan sandi menuntut fungsi hash yang lambat dan padat memori seperti Argon2id atau scrypt disertai salt acak unik. Hash cepat seperti SHA-256/512 cocok untuk integritas berkas, bukan perlindungan kredensial.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0022 — architecture_eng | L5 (Evaluate / complex_case)

- **EN Stem**: Before release, tests on an agricultural marketplace API uncover concatenated SQL filters plus endpoints returning another cooperative’s invoices when callers swap numeric IDs. Which combined fix belongs in the secure SDLC release gate?
- **ID Stem**: Menjelang rilis, pengujian API pasar pertanian menemukan penyambungan string SQL serta endpoint yang menampilkan faktur koperasi lain ketika pemanggil menukar ID angka. Perbaikan gabungan mana yang wajib masuk gerbang rilis SDLC aman?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: API1 BOLA & ASVS V5 Input Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run a log-only WAF right now and patch invoice endpoints after launch day. | **ID:** Pasang WAF mode catat saja sekarang lalu tambal endpoint seusai hari rilis.
  - _Rationale EN_: Log-only monitoring provides zero blocking protection and leaves known authorization flaws exploitable in production.
  - _Rationale ID_: Mode pencatatan tidak memblokir serangan dan membiarkan celah otorisasi aktif tereksploitasi di produksi.
- [   ] `opt_1`: **EN:** Block users whose IP address submits more than two sequential invoice lookups while keeping query strings unchanged. | **ID:** Blokir alamat IP yang mengirim lebih dari dua kueri faktur berurutan tanpa mengubah konstruksi string kueri.
  - _Rationale EN_: Rate limiting slows enumeration slightly but neither prevents injection nor enforces object ownership rules.
  - _Rationale ID_: Pembatasan laju hanya memperlambat enumerasi tanpa menutup celah injeksi maupun otorisasi objek.
- [KEY] `opt_2`: **EN:** Apply parameterized queries, schema allowlists, and server-side ownership checks. | **ID:** Pakai kueri berparameter, allowlist skema, dan cek kepemilikan di sisi server.
  - _Rationale EN_: Correct: Binding parameters separates code from data, while verifying caller ownership closes broken object-level authorization (BOLA).
  - _Rationale ID_: Benar: Kueri berparameter memisahkan data dari kode, sementara cek kepemilikan menutup celah otorisasi tingkat objek (BOLA).
- [   ] `opt_3`: **EN:** Strip SQL words in JavaScript and Base64-encode invoice IDs. | **ID:** Saring kata SQL di JavaScript dan kodekan ID dengan Base64.
  - _Rationale EN_: Client-side filtering is trivially bypassed by direct API calls, and Base64 fails to enforce authorization.
  - _Rationale ID_: Penyaringan sisi klien mudah dilewati pemanggilan API langsung, dan Base64 bukanlah mekanisme otorisasi.

- **Explanation (EN)**: OWASP API Security Top 10 highlights Broken Object Level Authorization (API1) alongside injection flaws. Secure SDLC gates require fixing root causes directly in code—parameterized queries, strict server-side schema validation, and authenticated ownership verification on every resource access.
- **Explanation (ID)**: OWASP API Security menyoroti kelemahan otorisasi tingkat objek (BOLA) serta injeksi. Gerbang SDLC aman mewajibkan perbaikan akar masalah di kode: kueri berparameter, validasi skema sisi server, dan verifikasi kepemilikan di setiap akses.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0023 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A video-production studio shifts rendering workloads from IaaS virtual machines to a SaaS editing suite. Under the shared responsibility model, which duties remain with the studio across both models?
- **ID Stem**: Studio produksi video memindahkan beban kerja rendering dari mesin virtual IaaS ke aplikasi penyuntingan SaaS. Menurut model tanggung jawab bersama, tugas mana yang tetap berada di pihak studio pada kedua model?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Cloud Shared Responsibility (IaaS/PaaS/SaaS) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Physical data-center perimeter guards, rack cooling, and underlying hypervisor microcode patching. | **ID:** Penjagaan perimeter fisik pusat data, pendinginan rak, serta penambalan mikrokode hypervisor dasar.
  - _Rationale EN_: Physical facilities and hypervisors belong to the cloud provider in IaaS, PaaS, and SaaS.
  - _Rationale ID_: Fasilitas fisik dan hypervisor merupakan tanggung jawab penyedia cloud pada IaaS, PaaS, maupun SaaS.
- [   ] `opt_1`: **EN:** Patch the SaaS vendor’s underlying Linux kernels and video database binaries. | **ID:** Menambal kernel Linux dasar serta biner basis data milik penyedia SaaS.
  - _Rationale EN_: OS and application runtime patching shift to the provider in SaaS, unlike self-managed IaaS VMs.
  - _Rationale ID_: Penambalan sistem operasi dan aplikasi SaaS dikelola penyedia, berbeda dengan mesin virtual IaaS.
- [   ] `opt_2`: **EN:** Replace failed fiber optics inside cloud backbone hubs. | **ID:** Mengganti serat optik rusak di pusat tulang punggung cloud.
  - _Rationale EN_: Underground network hardware maintenance is strictly a cloud-provider obligation.
  - _Rationale ID_: Perawatan perangkat keras jaringan tulang punggung sepenuhnya menjadi kewajiban penyedia cloud.
- [KEY] `opt_3`: **EN:** Data classification, user IAM access, permissions, and connecting endpoints. | **ID:** Klasifikasi data, identitas pengguna, izin akses, dan keamanan endpoint.
  - _Rationale EN_: Correct: Regardless of service model, customers remain accountable for their data, accounts, authorizations, and client endpoints.
  - _Rationale ID_: Benar: Pada model layanan mana pun, pelanggan tetap bertanggung jawab atas data, akun, otorisasi, dan endpoint miliknya.

- **Explanation (EN)**: Cloud service models shift operational layers—hardware, hypervisors, OS, and application runtimes—from customer to provider as organizations adopt PaaS or SaaS. However, accountability for information classification, IAM entitlements, and connected endpoints stays permanently with the customer.
- **Explanation (ID)**: Model layanan cloud memindahkan pengelolaan perangkat keras, hypervisor, OS, dan aplikasi ke penyedia pada PaaS/SaaS. Namun, tanggung jawab klasifikasi data, manajemen identitas, izin akses, dan keamanan perangkat akhir tetap di tangan pelanggan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0024 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: Partner researchers run custom Python analytics notebooks on a shared biotech platform inside root containers configured with `--privileged`. Why is this hazardous, and what isolation architecture lowers escape risk?
- **ID Stem**: Peneliti mitra menjalankan notebook analitik Python kustom di platform bioteknologi bersama dalam kontainer root dengan opsi `--privileged`. Mengapa hal ini berisiko, dan arsitektur isolasi mana yang menekan risiko pelarian kontainer?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-39 Process Isolation & SC-7 Boundary Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Shared kernels enable breakout; run non-root read-only containers in microVMs. | **ID:** Kernel bersama rawan ditembus; jalankan non-root baca-saja di dalam microVM.
  - _Rationale EN_: Correct: Dropping privileges, restricting syscalls, and adding hardware-virtualized microVM boundaries isolate untrusted partner workloads properly.
  - _Rationale ID_: Benar: Menghapus hak istimewa, membatasi syscall, serta memakai batas virtualisasi microVM mengisolasi beban kerja tak tepercaya dengan kuat.
- [   ] `opt_1`: **EN:** Keep `--privileged` mode and rename container hostnames. | **ID:** Pertahankan `--privileged` lalu ubah nama host kontainer.
  - _Rationale EN_: Friendly labels provide visual clarity only and do not stop full host kernel compromise.
  - _Rationale ID_: Penamaan host hanya membantu tampilan dasbor tanpa menghalangi pengambilalihan kernel host.
- [   ] `opt_2`: **EN:** Mount the host Docker socket inside each partner notebook so scripts restart crashed jobs autonomously. | **ID:** Pasang soket Docker host di dalam tiap notebook mitra agar skrip dapat menghidupkan ulang proses yang gagal secara otomatis.
  - _Rationale EN_: Exposing the container runtime socket grants trivial root control over every sibling workload on the host.
  - _Rationale ID_: Membuka soket runtime kontainer memberi kendali root penuh atas seluruh kontainer lain pada host tersebut.
- [   ] `opt_3`: **EN:** Disable Linux kernel namespaces to simplify memory limit troubleshooting. | **ID:** Nonaktifkan namespace kernel Linux guna mempermudah pelacakan batas memori.
  - _Rationale EN_: Namespaces provide fundamental process, PID, and mount isolation; removing them collapses container separation entirely.
  - _Rationale ID_: Namespace adalah fondasi isolasi proses dan mount; menghapusnya menghilangkan seluruh batas pemisahan kontainer.

- **Explanation (EN)**: Unlike hypervisor-backed VMs, standard containers share the host OS kernel. Privileged root flags effectively bypass isolation. Untrusted multi-tenant execution requires defense-in-depth: non-root users, dropped Linux capabilities, seccomp/AppArmor profiles, read-only filesystems, and VM or microVM isolation.
- **Explanation (ID)**: Berbeda dari VM berbasis hypervisor, kontainer berbagi kernel host. Flag istimewa membuka jalan pelarian ke host sehingga beban kerja tak tepercaya menuntut non-root, profil seccomp, sistem berkas baca-saja, serta isolasi VM atau microVM.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0025 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: An ATM operator wants to stop thieves from pulling SSDs from remote kiosks or injecting unsigned bootloaders to capture encryption keys. Which hardware security pairing defends against both attacks?
- **ID Stem**: Operator ATM ingin mencegah pencuri melepas SSD dari kios terpencil atau menyisipkan bootloader tak bertanda tangan untuk mengambil kunci enkripsi. Pasangan keamanan perangkat keras mana yang menangkal kedua serangan itu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SI-7 Software, Firmware & Information Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable disk encryption so ATM operating systems boot quickly after local branch power flickers. | **ID:** Nonaktifkan enkripsi disk agar sistem operasi ATM menyala cepat setelah gangguan listrik singkat di cabang.
  - _Rationale EN_: Unencrypted drives expose software configs, credentials, and logs immediately upon physical theft.
  - _Rationale ID_: Disk tanpa enkripsi langsung membuka konfigurasi, kredensial, dan log begitu perangkat dicuri secara fisik.
- [KEY] `opt_1`: **EN:** Enable UEFI Secure Boot paired with TPM 2.0 full-disk encryption sealing keys to measured boot PCR values. | **ID:** Aktifkan UEFI Secure Boot dipadukan enkripsi disk penuh TPM 2.0 yang mengikat kunci ke nilai PCR measured boot.
  - _Rationale EN_: Correct: Secure Boot rejects tampered boot code, and TPM PCR sealing refuses to release disk keys if firmware or boot state changes.
  - _Rationale ID_: Benar: Secure Boot menolak kode boot yang diubah, sedangkan penyegelan PCR TPM menolak melepas kunci bila status boot berubah.
- [   ] `opt_2`: **EN:** Store plaintext disk unlock keys inside a hidden FAT partition labeled with random hexadecimal characters. | **ID:** Simpan kunci pembuka disk tanpa enkripsi di partisi FAT tersembunyi yang diberi nama heksadesimal acak.
  - _Rationale EN_: Offline drive inspection reads hidden partitions effortlessly regardless of obfuscated naming.
  - _Rationale ID_: Pemeriksaan disk luring dapat membaca partisi tersembunyi dengan mudah terlepas dari nama yang disamarkan.
- [   ] `opt_3`: **EN:** Switch BIOS to legacy CSM boot mode and rely on a shared 6-digit power-on password known by couriers. | **ID:** Alihkan BIOS ke mode boot CSM lama dan andalkan sandi penyalaan 6 digit bersama yang diketahui kurir.
  - _Rationale EN_: Legacy boot disables signature verification, and shared weak passwords offer minimal physical or insider defense.
  - _Rationale ID_: Mode boot lama mematikan verifikasi tanda tangan, sedangkan sandi lemah bersama mudah bocor atau ditebak.

- **Explanation (EN)**: A Trusted Platform Module (TPM) provides a hardware root of trust. During UEFI Secure Boot, measured boot hashes each stage into tamper-evident PCRs; sealing disk keys to expected PCR states prevents silent tampering or offline drive decryption.
- **Explanation (ID)**: Trusted Platform Module (TPM) menyediakan akar kepercayaan perangkat keras. Saat UEFI Secure Boot berjalan, measured boot merekam hash tiap tahap ke register PCR; kunci disk tidak akan terbuka bila komponen boot dimodifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0026 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: Floor technicians at a parts plant connect barcode scanners over a single shared Wi-Fi passphrase that routes straight into PLC assembly subnets. Which architecture redesign best hardens both wireless and OT exposure?
- **ID Stem**: Teknisi lantai pabrik suku cadang menghubungkan pemindai barcode melalui satu sandi Wi-Fi bersama yang langsung terhubung ke subnet PLC perakitan. Desain ulang mana yang paling mengamankan paparan nirkabel dan OT?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-7 Boundary Protection & Wireless Isolation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Bridge plant guest Wi-Fi into the OT control VLAN so vendor maintenance tablets avoid VPN timeouts. | **ID:** Hubungkan Wi-Fi tamu pabrik ke VLAN kontrol OT agar tablet perawatan vendor terhindar dari timeout VPN.
  - _Rationale EN_: Bridging untrusted guest devices onto PLC networks directly exposes industrial safety processes.
  - _Rationale ID_: Menghubungkan perangkat tamu ke jaringan PLC membuka jalur gangguan langsung ke proses keselamatan industri.
- [   ] `opt_1`: **EN:** Use MAC allowlists alone without encrypting wireless frames. | **ID:** Pakai daftar izin MAC semata tanpa mengenkripsi trafik Wi-Fi.
  - _Rationale EN_: Unencrypted MAC addresses are trivially spoofed and offer zero confidentiality for wireless traffic.
  - _Rationale ID_: Alamat MAC mudah dipalsukan dan tidak menyediakan enkripsi apa pun untuk melindungi trafik nirkabel.
- [KEY] `opt_2`: **EN:** Use WPA3-Enterprise (802.1X/EAP-TLS) and isolate OT PLCs behind a Purdue DMZ. | **ID:** Pakai WPA3-Enterprise (802.1X) dan isolasi PLC OT di balik DMZ Purdue.
  - _Rationale EN_: Correct: Individual device certificates eliminate shared-key leakage, while an industrial DMZ blocks direct IT-to-OT lateral movement.
  - _Rationale ID_: Benar: Sertifikat perangkat individual menghapus risiko kebocoran sandi bersama, sedangkan DMZ industri memblokir pergerakan lateral dari IT ke OT.
- [   ] `opt_3`: **EN:** Hide the Wi-Fi SSID broadcast and rotate that shared key once per year. | **ID:** Sembunyikan siaran SSID Wi-Fi lalu ganti sandi bersama sekali tiap tahun.
  - _Rationale EN_: Hidden SSIDs remain trivially visible in probe frames, and one shared key still exposes PLCs for up to a year.
  - _Rationale ID_: SSID tersembunyi tetap terbaca pada bingkai manajemen, dan satu sandi bersama terus memaparkan PLC sepanjang tahun.

- **Explanation (EN)**: Shared Wi-Fi passphrases fail at scale because any departure or stolen device forces global rotation. Pairing WPA3-Enterprise (802.1X with EAP-TLS certificates) and strict IT/OT segmentation via an industrial DMZ (Purdue Model) contains wireless compromise away from safety-critical PLCs.
- **Explanation (ID)**: Sandi Wi-Fi bersama rapuh saat perangkat hilang atau staf keluar. WPA3-Enterprise berbasis sertifikat 802.1X/EAP-TLS yang dipadukan segmentasi IT/OT melalui DMZ industri (Model Purdue) mengisolasi risiko nirkabel dari PLC kritis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0027 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: Pharmacists across six hospital sites need access to controlled-substance charts only during assigned shifts, on managed workstations, inside their home ward. Static RBAC alone spawned 400 brittle roles. Which access design maintains least privilege cleanly?
- **ID Stem**: Apoteker di enam lokasi rumah sakit hanya boleh membuka catatan obat terkendali saat shift aktif, dari perangkat terkelola, dan di bangsal tugasnya. RBAC statis saja memicu 400 peran yang rumit. Desain akses mana yang paling rapi menjaga least privilege?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-3 Access Enforcement & AC-6 Least Privilege | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assign every licensed pharmacist global read-write rights across all six hospitals and rely on quarterly HR reviews. | **ID:** Berikan seluruh apoteker berlisensi hak baca-tulis global di enam rumah sakit dengan mengandalkan tinjauan SDM kuartalan.
  - _Rationale EN_: Global permanent access directly violates least privilege and expands misuse exposure for months.
  - _Rationale ID_: Akses global permanen melanggar prinsip least privilege dan memperpanjang jendela penyalahgunaan hingga berbulan-bulan.
- [   ] `opt_1`: **EN:** Switch to DAC so outgoing nurses share access rights informally. | **ID:** Beralih ke DAC agar perawat membagi izin akses secara informal.
  - _Rationale EN_: Ad hoc peer permission sharing weakens centralized oversight and breaks clinical regulatory accountability.
  - _Rationale ID_: Berbagi izin secara informal antarpersonel melemahkan pengawasan terpusat dan akuntabilitas regulasi klinis.
- [   ] `opt_2`: **EN:** Build static shift-date roles manually every weekend schedule. | **ID:** Buat peran statis per tanggal shift manual tiap jadwal akhir pekan.
  - _Rationale EN_: Manual micro-role churn causes human error, stale permissions, and severe administrative fatigue.
  - _Rationale ID_: Pembuatan peran mikro manual memicu salah konfigurasi, hak akses basi, dan beban administrasi berlebihan.
- [KEY] `opt_3`: **EN:** Pair lean RBAC roles with ABAC rules checking shift, ward, and device posture. | **ID:** Padukan peran RBAC ramping dengan aturan ABAC untuk shift, bangsal, dan perangkat.
  - _Rationale EN_: Correct: Hybrid RBAC+ABAC scales cleanly while enforcing precise context-aware least privilege without creating hundreds of redundant roles.
  - _Rationale ID_: Benar: Hibrida RBAC+ABAC mudah diskalakan dan menegakkan least privilege berbasis konteks tanpa ledakan jumlah peran.

- **Explanation (EN)**: Least privilege restricts users to the minimum access required for current duties. Combining RBAC (job function baseline) with ABAC (shift, location, device trust attributes) delivers fine-grained contextual access without unmanageable role sprawl.
- **Explanation (ID)**: Least privilege membatasi akses sebatas kebutuhan tugas saat ini. Menggabungkan RBAC (dasar jabatan) dan ABAC (atribut shift, bangsal, serta perangkat) menghadirkan kontrol akurat tanpa ledakan peran statis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0028 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: Two SaaS release engineers entered passwords and 6-digit authenticator codes into a convincing lookalike proxy site, giving attackers live session cookies. Which upgrade eliminates replayable phished factors?
- **ID Stem**: Dua insinyur rilis SaaS memasukkan sandi dan kode autentikator 6 digit ke situs tiruan proxy sehingga penyerang memperoleh cookie sesi aktif. Peningkatan mana yang menghentikan faktor autentikasi yang dapat diteruskan phising?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: WebAuthn / FIDO2 Origin-Bound Authentication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Roll out FIDO2/WebAuthn security keys or passkeys bound to the TLS origin. | **ID:** Terapkan kunci FIDO2/WebAuthn atau passkey yang terikat pada origin TLS.
  - _Rationale EN_: Correct: WebAuthn refuses to sign challenges for mismatched lookalike domains, neutralizing adversary-in-the-middle proxy relays.
  - _Rationale ID_: Benar: WebAuthn menolak menandatangani tantangan untuk domain palsu sehingga memutus serangan proxy perantara.
- [   ] `opt_1`: **EN:** Switch authenticator codes to SMS messages on staff phones. | **ID:** Ganti kode autentikator ke pesan SMS pada ponsel staf.
  - _Rationale EN_: SMS remains vulnerable to real-time relay phishing as well as SIM-swapping interception.
  - _Rationale ID_: SMS tetap rentan terhadap penerusan phising waktu nyata maupun pembajakan kartu SIM.
- [   ] `opt_2`: **EN:** Increase TOTP token length from six digits to eight digits while keeping typed browser entry unchanged. | **ID:** Perpanjang kode TOTP dari enam menjadi delapan digit sambil mempertahankan pengetikan manual di peramban.
  - _Rationale EN_: Longer one-time digits are relayed just as effortlessly by automated phishing reverse proxies.
  - _Rationale ID_: Digit sekali pakai yang lebih panjang tetap mudah diteruskan secara instan oleh proxy phising otomatis.
- [   ] `opt_3`: **EN:** Use push approvals without number matching for faster logins. | **ID:** Pakai notifikasi push tanpa cocok angka agar login cepat.
  - _Rationale EN_: Plain push approvals heighten MFA fatigue risks without binding authentication to the requesting origin.
  - _Rationale ID_: Persetujuan push polos justru memicu kelelahan MFA tanpa mengikat sesi ke domain asli.

- **Explanation (EN)**: Adversary-in-the-middle phishing transparently forwards typed passwords and OTPs to real login servers. Phishing-resistant MFA (FIDO2/WebAuthn) uses public-key assertions bound directly to the browser-verified origin, failing closed on lookalike domains.
- **Explanation (ID)**: Phising perantara meneruskan sandi dan OTP yang diketik pengguna ke server asli. MFA tahan phising (FIDO2/WebAuthn) mengikat tanda tangan kunci publik langsung ke origin resmi sehingga otomatis gagal pada situs tiruan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0029 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: A university mobile app abuses raw OAuth 2.0 access tokens as proof of user login while keeping the legacy Implicit flow enabled. Which protocol pattern correctly handles federated authentication and authorization?
- **ID Stem**: Aplikasi seluler universitas menyalahgunakan token akses OAuth 2.0 mentah sebagai bukti login pengguna sambil mempertahankan alur Implicit lama. Pola protokol mana yang benar untuk autentikasi dan otorisasi terfederasi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 6749 OAuth 2.0 & RFC 7636 PKCE | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Trust unsigned JWT claims ending in the university domain. | **ID:** Percayai klaim JWT tak bertanda tangan berakhiran domain kampus.
  - _Rationale EN_: Skipping signature verification allows anyone to forge arbitrary identities and privileges trivially.
  - _Rationale ID_: Melewati verifikasi tanda tangan memungkinkan siapa pun memalsukan identitas dan hak akses secara bebas.
- [KEY] `opt_1`: **EN:** Use OIDC ID tokens for login and Authorization Code with PKCE for API tokens. | **ID:** Gunakan ID token OIDC untuk login dan Authorization Code PKCE untuk API.
  - _Rationale EN_: Correct: OIDC verifies identity claims securely, while Authorization Code + PKCE prevents intercepted code reuse on public mobile clients.
  - _Rationale ID_: Benar: OIDC memvalidasi identitas secara resmi, sedangkan Authorization Code + PKCE mencegah penyalahgunaan kode pada aplikasi seluler.
- [   ] `opt_2`: **EN:** Embed a static client secret directly inside the compiled mobile APK binary. | **ID:** Tanamkan client secret statis langsung ke dalam biner APK aplikasi seluler.
  - _Rationale EN_: Mobile binaries can be reverse-engineered, turning embedded static secrets into publicly exposed credentials.
  - _Rationale ID_: Biner aplikasi seluler dapat dibongkar balik sehingga rahasia statis di dalamnya mudah diekstrak.
- [   ] `opt_3`: **EN:** Pass API access tokens in URL query parameters across campus Wi-Fi portals to simplify session debugging. | **ID:** Kirim token akses API melalui parameter kueri URL di portal Wi-Fi kampus untuk memudahkan pelacakan sesi.
  - _Rationale EN_: Tokens inside URLs leak into browser history, proxy logs, and Referer headers immediately.
  - _Rationale ID_: Token di dalam URL langsung bocor ke riwayat peramban, log proxy, dan header Referer.

- **Explanation (EN)**: OAuth 2.0 authorizes API calls, whereas OpenID Connect (OIDC) adds the identity layer via signed ID tokens (and SAML 2.0 serves similar XML federation for enterprise web apps). Public clients should use Authorization Code flow with PKCE rather than deprecated Implicit flow.
- **Explanation (ID)**: OAuth 2.0 mengatur otorisasi akses API, sedangkan OpenID Connect (OIDC) menyediakan autentikasi identitas melalui ID token bertanda tangan. Aplikasi seluler wajib memakai Authorization Code dengan PKCE, bukan alur Implicit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0030 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Database engineers at a regional bank use standing root-level logins from their daily email laptops around the clock. Which control change cuts blast radius immediately without slowing legitimate maintenance?
- **ID Stem**: Insinyur basis data bank regional memakai akun hak tinggi permanen dari laptop email harian sepanjang hari. Perubahan kontrol mana yang langsung mengecilkan dampak risiko tanpa menghambat pemeliharaan sah?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-6(2) Non-Privileged Access & PAM Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Grant permanent elevated rights while instructing engineers to open phishing emails only on Friday afternoons. | **ID:** Pertahankan hak tinggi permanen sambil mengimbau insinyur lebih berhati-hati terhadap email lampiran asing.
  - _Rationale EN_: Behavioral reminders cannot substitute for technical separation removing standing privileges.
  - _Rationale ID_: Imbauan kewaspadaan tidak mampu menggantikan pemisahan teknis yang menghapus hak istimewa permanen.
- [   ] `opt_1`: **EN:** Disable remote session logging so vault checkouts run without storing large video files on archive servers. | **ID:** Nonaktifkan perekaman sesi jarak jauh agar pengambilan kredensial brankas tidak memenuhi kapasitas server arsip.
  - _Rationale EN_: Removing audit visibility blinds incident investigators after privileged misuse occurs.
  - _Rationale ID_: Menghapus rekaman sesi membutakan tim investigasi saat terjadi penyalahgunaan hak istimewa.
- [KEY] `opt_2`: **EN:** Separate daily accounts from vaulted JIT admin elevation with session logs. | **ID:** Pisahkan akun harian dari admin brankas JIT lengkap dengan rekaman sesi.
  - _Rationale EN_: Correct: Zero standing privilege ensures phishing a daily account never yields persistent administrative access.
  - _Rationale ID_: Benar: Tanpa hak istimewa permanen, phising pada akun harian tidak memberi akses administratif jangka panjang.
- [   ] `opt_3`: **EN:** Share one rotating root password among all database engineers via an encrypted team spreadsheet refreshed quarterly. | **ID:** Bagikan satu sandi root yang diganti tiap kuartal kepada seluruh insinyur melalui spreadsheet tim terenkripsi.
  - _Rationale EN_: Shared accounts break non-repudiation and hide which individual executed destructive changes.
  - _Rationale ID_: Akun bersama menghilangkan atribusi individu sehingga sulit mengetahui pelaku perubahan berbahaya.

- **Explanation (EN)**: Standing admin access turns everyday phishing or malware into domain-wide compromise. Privileged Access Management (PAM) vaults credentials, isolates admin workstations, issues short-lived Just-in-Time elevation tied to tickets, and logs session actions for accountability.
- **Explanation (ID)**: Hak admin permanen membuat satu insiden phising berubah menjadi kompromi penuh. PAM memisahkan akun harian, menyimpan kredensial di brankas, memberi elevasi JIT sementara sesuai tiket, dan merekam sesi demi akuntabilitas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0031 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: An insurance audit flags two findings: a transferred adjuster kept prior claims-approval rights, and an ex-contractor’s VPN worked 40 days past contract end. Which lifecycle fix addresses both root causes?
- **ID Stem**: Audit asuransi menemukan dua masalah: penilai klaim yang pindah divisi masih memegang hak persetujuan lama, dan VPN mantan kontraktor aktif 40 hari setelah kontrak berakhir. Perbaikan siklus mana yang menuntaskan kedua akar masalah?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-2 Account Management & Lifecycle Triggers | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Clone outgoing employees’ group rights straight onto new hires. | **ID:** Salin langsung grup hak pegawai lama ke setiap karyawan baru.
  - _Rationale EN_: Cloning peer memberships propagates accumulated privilege creep across generations of staff.
  - _Rationale ID_: Menyalin izin rekan kerja justru mewariskan penumpukan hak akses berlebih dari waktu ke waktu.
- [   ] `opt_1`: **EN:** Rely on managers emailing IT whenever contractors finish work. | **ID:** Andalkan email manual manajer saat kontraktor selesai kerja.
  - _Rationale EN_: Manual memory-based emails guarantee missed terminations and prolonged orphan account exposure.
  - _Rationale ID_: Proses manual berbasis ingatan hampir pasti menimbulkan keterlambatan pencabutan dan akun terbengkalai.
- [   ] `opt_2`: **EN:** Suspend password resets for transferred staff while leaving their existing role memberships active indefinitely. | **ID:** Tangguhkan penggantian sandi bagi staf yang berpindah divisi namun biarkan keanggotaan peran lamanya tetap aktif.
  - _Rationale EN_: Active old memberships let transferred staff continue executing unauthorized cross-department transactions.
  - _Rationale ID_: Keanggotaan peran lama tetap memungkinkan staf menjalankan transaksi lintas divisi tanpa hak sah.
- [KEY] `opt_3`: **EN:** Tie HR/contract dates to automated IAM revocation plus manager access reviews. | **ID:** Hubungkan data SDM/kontrak ke pencabutan IAM otomatis dan tinjauan manajer.
  - _Rationale EN_: Correct: Treating HR/contract records as the authoritative source eliminates orphan accounts and additive privilege creep.
  - _Rationale ID_: Benar: Menjadikan data SDM dan kontrak sebagai sumber otoritatif menghapus akun yatim serta penumpukan hak akses.

- **Explanation (EN)**: Joiner-Mover-Leaver (JML) governance binds account creation, role changes, and termination directly to authoritative HR and contractor lifecycle records. Movers must lose obsolete permissions rather than merely accumulating new ones, backed by regular recertification.
- **Explanation (ID)**: Tata kelola Joiner-Mover-Leaver (JML) mengikat siklus akun ke sistem SDM dan kontrak resmi. Pegawai yang pindah wajib dicabut hak lamanya untuk mencegah privilege creep, disertai tinjauan berkala.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0032 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Hospital biomedical infusion pumps currently sit on the same flat Ethernet VLAN as hallway jacks used by visitors. What combination closes unauthorized plug-in access and lateral reachability?
- **ID Stem**: Pompa infus biomedis rumah sakit saat ini berada pada VLAN Ethernet datar yang sama dengan colokan koridor pengunjung. Kombinasi kontrol mana yang menutup akses colok liar dan pergerakan lateral?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-18/SC-7 Network Segmentation & Port Access | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use 802.1X NAC, isolated medical VLANs, strict ACLs, and disabled idle ports. | **ID:** Terapkan NAC 802.1X, VLAN medis terisolasi, ACL ketat, dan matikan port kosong.
  - _Rationale EN_: Correct: Port admission control stops rogue plug-ins, while VLAN segmentation and firewall ACLs isolate sensitive clinical devices.
  - _Rationale ID_: Benar: Kontrol port 802.1X menangkal perangkat liar, sedangkan segmentasi VLAN dan ACL mengisolasi alat klinis sensitif.
- [   ] `opt_1`: **EN:** Use static private pump IPs while leaving hallway Ethernet DHCP jacks open. | **ID:** Pakai IP privat statis pompa sambil membiarkan colokan DHCP koridor terbuka.
  - _Rationale EN_: Any visitor connected to the same L2 VLAN can still discover and reach static IP neighbors easily.
  - _Rationale ID_: Perangkat pengunjung pada VLAN L2 yang sama tetap dapat menemukan serta menghubungi IP statis di sebelahnya.
- [   ] `opt_2`: **EN:** Throttle hallway switch link speeds below clinical ports. | **ID:** Turunkan kecepatan port koridor di bawah port ruang medis.
  - _Rationale EN_: Throttling bandwidth slows transfers slightly without restricting reachability to pump interfaces.
  - _Rationale ID_: Membatasi kecepatan hanya memperlambat trafik tanpa menutup akses jaringan menuju antarmuka pompa.
- [   ] `opt_3`: **EN:** Place paper warning stickers above vacant Ethernet jacks asking visitors not to plug in personal laptops. | **ID:** Tempelkan stiker peringatan di atas colokan Ethernet kosong yang meminta pengunjung tidak menyambungkan laptop pribadi.
  - _Rationale EN_: Administrative signs deter honest errors lightly yet provide zero technical containment against intruders.
  - _Rationale ID_: Stiker peringatan hanya mengimbau kesadaran pengguna tanpa menyediakan pembatasan teknis apa pun.

- **Explanation (EN)**: Flat Layer-2 networks let any compromised or rogue plug-in reach critical devices. Combining physical port deactivation, 802.1X Network Access Control (with profiling fallback for headless medical gear), isolated VLANs, and stateful ACLs strictly bounds lateral movement.
- **Explanation (ID)**: Jaringan Layer-2 datar memudahkan perangkat liar menjangkau aset kritis. Menutup port kosong, menerapkan NAC 802.1X, memisahkan VLAN, dan memasang ACL antar-zona menghentikan pergerakan lateral secara teknis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0033 — iam_network | L5 (Evaluate / complex_case)

- **EN Stem**: A regional telecom’s self-service portal faces a 45 Gbps UDP amplification flood saturating its 10 Gbps uplink alongside malformed HTTP attack requests. Which layered defense sustains availability and blocks exploits?
- **ID Stem**: Portal layanan mandiri telekomunikasi regional menghadapi banjir amplifikasi UDP 45 Gbps yang memadati tautan 10 Gbps sekaligus permintaan HTTP berbahaya. Pertahanan berlapis mana yang menjaga ketersediaan dan memblokir eksploitasi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-5 Denial-of-Service Protection & SC-7 | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Swap the stateful firewall for a passive traffic-mirror IDS. | **ID:** Ganti firewall stateful dengan IDS pasif penyalin trafik.
  - _Rationale EN_: Passive IDS detects and records attacks but lacks inline blocking needed to drop malicious flows.
  - _Rationale ID_: IDS pasif hanya mendeteksi dan mencatat serangan tanpa kemampuan pemblokiran inline.
- [KEY] `opt_1`: **EN:** Use upstream anycast DDoS scrubbing, then local stateful firewall and inline IPS. | **ID:** Gunakan scrubbing DDoS anycast hulu, lalu firewall stateful dan IPS inline lokal.
  - _Rationale EN_: Correct: Upstream scrubbing protects circuit capacity before packets arrive, leaving local IPS/WAF healthy to inspect application payloads.
  - _Rationale ID_: Benar: Scrubbing hulu melindungi kapasitas jalur sebelum paket tiba sehingga IPS/WAF lokal tetap sehat memeriksa muatan aplikasi.
- [   ] `opt_2`: **EN:** Drop spoofed UDP packets locally after the uplink saturates. | **ID:** Buang paket UDP palsu di lokal usai tautan utama penuh.
  - _Rationale EN_: Once 45 Gbps hits a 10 Gbps link, local dropping occurs too late to restore uplink bandwidth.
  - _Rationale ID_: Saat trafik 45 Gbps memenuhi jalur 10 Gbps, pemblokiran lokal sudah terlambat memulihkan lebar pita.
- [   ] `opt_3`: **EN:** Set inline IPS to fail-open mode until packet loss subsides. | **ID:** Ubah IPS inline ke mode fail-open hingga banjir trafik mereda.
  - _Rationale EN_: Disabling application inspection during a flood lets attackers hide active exploitation behind the volumetric noise.
  - _Rationale ID_: Mematikan inspeksi aplikasi saat banjir trafik membiarkan serangan eksploitasi menyelinap di balik kebisingan.

- **Explanation (EN)**: Volumetric floods exhaust uplink capacity upstream of local hardware, so ISP/cloud scrubbing centers absorb excess packets before forwarding clean flows. Surviving traffic then traverses stateful firewalls and inline IPS/WAF to block malformed Layer-7 exploits.
- **Explanation (ID)**: Banjir volumetrik menghabiskan kapasitas sebelum mencapai perangkat lokal sehingga perlu scrubbing di hulu. Trafik bersih yang tersisa kemudian diperiksa oleh firewall stateful dan IPS/WAF inline terhadap eksploitasi aplikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0034 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A customs brokerage encrypts WAN traffic between regional branch routers and headquarters while also authenticating internal microservices directly regardless of IP location. Which protocol pairing fits each need?
- **ID Stem**: Pialang kepabeanan mengenkripsi trafik WAN antar-router cabang dan kantor pusat sekaligus mengautentikasi layanan mikro internal secara langsung tanpa bergantung alamat IP. Pasangan protokol mana yang paling tepat untuk tiap kebutuhan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 4301 IPsec & RFC 8446 mTLS | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Use one-way TLS between branch routers while trusting plain internal API calls once packets enter headquarters. | **ID:** Gunakan TLS satu arah antar-router cabang sambil mempercayai panggilan API internal polos begitu paket masuk kantor pusat.
  - _Rationale EN_: One-way authentication skips client identity proof, and plaintext internal traffic exposes payloads to sniffing inside HQ.
  - _Rationale ID_: Autentikasi satu arah melewatkan pembuktian identitas klien dan trafik internal polos rawan penyadapan.
- [   ] `opt_1`: **EN:** Use Telnet over GRE tunnels so branch offices avoid certificate rotation overhead across microservices. | **ID:** Gunakan Telnet di atas terowongan GRE agar cabang terhindar dari beban rotasi sertifikat pada layanan mikro.
  - _Rationale EN_: Plain GRE offers no encryption, and Telnet exposes credentials in cleartext over the link.
  - _Rationale ID_: GRE polos tidak mengenkripsi trafik, sedangkan Telnet mengirim kredensial secara terbuka.
- [KEY] `opt_2`: **EN:** IPsec (IKEv2/ESP) for branch tunnels and mTLS for workload identity. | **ID:** IPsec (IKEv2/ESP) untuk terowongan cabang dan mTLS untuk layanan mikro.
  - _Rationale EN_: Correct: IPsec operates at Layer 3 to link sites cleanly, while mTLS verifies mutual certificate identity at the service level.
  - _Rationale ID_: Benar: IPsec bekerja pada Layer 3 untuk menghubungkan lokasi, sedangkan mTLS memverifikasi sertifikat dua arah pada tingkat layanan.
- [   ] `opt_3`: **EN:** Use PPTP for regional branch tunnels and unencrypted HTTP with IP allowlists between microservices. | **ID:** Gunakan PPTP untuk terowongan cabang regional dan HTTP tanpa enkripsi dengan daftar izin IP antar-layanan mikro.
  - _Rationale EN_: PPTP uses broken authentication ciphers, and IP allowlists lack cryptographic workload identity or confidentiality.
  - _Rationale ID_: PPTP memakai autentikasi usang yang mudah ditembus, dan daftar izin IP tidak melindungi kerahasiaan data.

- **Explanation (EN)**: IPsec (Layer 3) establishes authenticated encrypted tunnels between gateways or hosts across untrusted WAN links. Mutual TLS (mTLS) authenticates both endpoints via X.509 certificates at Layer 4+, enabling fine-grained identity between microservices even inside private networks.
- **Explanation (ID)**: IPsec (Layer 3) membangun terowongan terenkripsi antar-gerbang melalui WAN tak tepercaya. Mutual TLS (mTLS) memverifikasi sertifikat kedua sisi pada level layanan mikro meski berada di jaringan privat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0035 — iam_network | L4 (Evaluate / analytical)

- **EN Stem**: Residents report phishing emails forged to appear from a city revenue domain (`@citytax.gov`) alongside concern over forged DNS answers. After monitoring aggregate reports for legitimate senders, which rollout stops spoofing effectively?
- **ID Stem**: Warga melaporkan email phising yang memalsukan domain pajak kota (`@citytax.gov`) serta kekhawatiran atas jawaban DNS palsu. Setelah memantau laporan agregat pengirim resmi, penerapan mana yang paling efektif menghentikan pemalsuan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 7489 DMARC, SPF, DKIM & DNSSEC | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep DMARC pinned at `p=none` and skip cryptographic SMTP message signing. | **ID:** Biarkan DMARC tetap di `p=none` tanpa tanda tangan kriptografis pesan SMTP.
  - _Rationale EN_: Monitoring mode (`p=none`) reports abuse without instructing receiving servers to quarantine or reject forged emails.
  - _Rationale ID_: Mode `p=none` hanya memantau laporan tanpa memerintahkan server penerima membuang email palsu.
- [   ] `opt_1`: **EN:** Rely on DNSSEC alone to verify legitimate mail relays. | **ID:** Andalkan DNSSEC saja untuk memvalidasi pengirim email sah.
  - _Rationale EN_: DNSSEC prevents DNS record tampering but does not authenticate SMTP envelope or message sender identity.
  - _Rationale ID_: DNSSEC menjaga integritas catatan DNS tetapi tidak mengautentikasi pengirim pesan email.
- [   ] `opt_2`: **EN:** Configure SPF with `+all` so every legitimate third-party billing contractor avoids accidental delivery bounce. | **ID:** Konfigurasikan SPF dengan `+all` agar setiap kontraktor penagihan pihak ketiga tidak mengalami penolakan pengiriman.
  - _Rationale EN_: A `+all` qualifier explicitly permits any IP address worldwide to send email claiming the domain.
  - _Rationale ID_: Kualifier `+all` secara terbuka mengizinkan alamat IP mana pun di dunia mengaku mengirim dari domain tersebut.
- [KEY] `opt_3`: **EN:** Sign zones with DNSSEC, align SPF/DKIM, and enforce DMARC `p=reject`. | **ID:** Tanda tangani DNSSEC, selaraskan SPF/DKIM, lalu terapkan DMARC `p=reject`.
  - _Rationale EN_: Correct: DNSSEC validates DNS response authenticity, while SPF+DKIM aligned under DMARC `p=reject` instructs receivers to discard spoofed mail.
  - _Rationale ID_: Benar: DNSSEC memvalidasi keaslian respons DNS, sedangkan SPF dan DKIM selaras di bawah DMARC `p=reject` menolak email palsu.

- **Explanation (EN)**: DNSSEC authenticates DNS records cryptographically against cache poisoning, yet stops at resolution. Email spoofing defense requires SPF (sender IP allowlist), DKIM (cryptographic message signing), and DMARC alignment advancing safely from `p=none` monitoring through `p=quarantine` to `p=reject`.
- **Explanation (ID)**: DNSSEC melindungi catatan DNS dari manipulasi dengan tanda tangan digital. Pencegahan pemalsuan email memerlukan SPF, DKIM, serta kebijakan DMARC yang dinaikkan bertahap dari `p=none` menuju `p=reject` setelah seluruh pengirim sah diverifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0036 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A courier network equips 2,500 drivers with handheld tablets accessing customer addresses offline. What unified endpoint baseline best contains loss, tampering, and sideloaded malware?
- **ID Stem**: Jaringan kurir membekali 2.500 pengemudi dengan tablet yang menyimpan alamat pelanggan secara luring. Baseline endpoint terpadu mana yang paling tepat menahan risiko kehilangan, manipulasi, dan aplikasi berbahaya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.PS Platform Security & Endpoint Hardening | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use MDM for disk encryption, app allowlists, posture gating, and remote wipe. | **ID:** Pakai MDM untuk enkripsi disk, allowlist aplikasi, cek postur, dan hapus jarak jauh.
  - _Rationale EN_: Correct: Automated MDM controls keep fleets hardened, block jailbroken devices from syncing, and protect lost offline manifests.
  - _Rationale ID_: Benar: Kontrol MDM otomatis menjaga perangkat tetap aman, memblokir tablet melanggar kebijakan, serta mengamankan data luring yang hilang.
- [   ] `opt_1`: **EN:** Drop PIN locks so dock barcode scans finish faster. | **ID:** Hapus kunci PIN agar pindai barcode di dermaga lebih cepat.
  - _Rationale EN_: Removing lock screens and app restrictions exposes customer manifests immediately upon theft or malware install.
  - _Rationale ID_: Menghapus kunci layar dan batas aplikasi langsung memaparkan data pelanggan saat tablet hilang atau terinfeksi.
- [   ] `opt_2`: **EN:** Use printed asset stickers and update field driver tablets once per year. | **ID:** Pasang stiker aset cetak dan perbarui tablet pengemudi sekali dalam setahun.
  - _Rationale EN_: Annual manual updates leave mobile browsers and kernels unpatched against active exploits for months.
  - _Rationale ID_: Pembaruan tahunan manual membiarkan celah keamanan aktif terbuka selama berbulan-bulan di lapangan.
- [   ] `opt_3`: **EN:** Block offline address caching without providing encryption, causing lost shipments whenever cellular towers drop. | **ID:** Hapus penyimpanan alamat luring tanpa memasang enkripsi sehingga pengiriman terhenti saat sinyal seluler hilang.
  - _Rationale EN_: Hurting core operational continuity without hardening the device fails both security and business goals.
  - _Rationale ID_: Mengorbankan operasi lapangan tanpa memperkuat keamanan perangkat gagal memenuhi tujuan bisnis maupun proteksi.

- **Explanation (EN)**: Mobile fleets operate outside office perimeters and face elevated theft risk. Unified Endpoint Management / MDM centralizes configuration baselines, hardware-backed encryption, approved app catalogs, OS patch compliance gates, and rapid remote wipe.
- **Explanation (ID)**: Perangkat lapangan rentan hilang atau dicuri di luar perimeter kantor. MDM/UEM memusatkan baseline konfigurasi, enkripsi penuh, daftar aplikasi resmi, pengecekan kepatuhan patch, serta penghapusan jarak jauh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0037 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: CCTV inside a semiconductor server lobby shows parcel couriers slipping behind badged engineers before the magnetic door closes. Which physical upgrade eliminates tailgating reliably?
- **ID Stem**: CCTV lobi server semikonduktor merekam kurir paket menyelinap di belakang insinyur berbadge sebelum pintu magnetik menutup. Peningkatan fisik mana yang paling andal menghilangkan tailgating?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Physical Security, Mantraps & Access Vestibules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Install dummy dome cameras mounted directly above the vault doorway entrance. | **ID:** Pasang kamera kubah palsu tepat di atas pintu masuk menuju ruang server.
  - _Rationale EN_: Dummy cameras deter minimally and leave investigators zero usable footage after an intrusion.
  - _Rationale ID_: Kamera palsu tidak memberikan bukti rekaman saat insiden penyusupan benar-benar terjadi.
- [KEY] `opt_1`: **EN:** Install an interlocking mantrap with anti-passback, CCTV, and visitor escorts. | **ID:** Pasang mantrap interlock, anti-passback, CCTV, serta pengawalan tamu.
  - _Rationale EN_: Correct: Physical interlocks enforce one-entry-per-credential mechanically while anti-passback defeats badge hand-backs.
  - _Rationale ID_: Benar: Pintu ganda interlock membatasi satu orang per kredensial secara mekanis dan anti-passback mencegah peminjaman badge.
- [   ] `opt_2`: **EN:** Issue brighter colored badge lanyards visible across the bay. | **ID:** Pakai tali badge berwarna terang yang terlihat di area muat.
  - _Rationale EN_: Visual lanyards help spotting slightly yet do not physically stop unauthorized visitors from slipping through.
  - _Rationale ID_: Warna tali badge hanya membantu pandangan mata tanpa menghalangi penyusup masuk secara fisik.
- [   ] `opt_3`: **EN:** Extend the door-close timer by 15 seconds so engineers holding heavy server boxes move through smoothly. | **ID:** Perpanjang jeda penutupan pintu sebesar 15 detik agar insinyur yang membawa kotak server berat mudah lewat.
  - _Rationale EN_: Longer door-open delays widen tailgating opportunity instead of closing it.
  - _Rationale ID_: Menambah durasi pintu terbuka justru memperlebar kesempatan tailgating.

- **Explanation (EN)**: Single-door badge readers allow tailgating/piggybacking whenever polite staff hold doors open. Mantraps (access control vestibules), optical turnstiles, anti-passback logic, escorted visitor logs, and door-ajar alarms correlated with CCTV enforce individual accountability.
- **Explanation (ID)**: Pintu tunggal berbadge rentan tailgating saat staf menahan pintu. Mantrap berpengunci ganda, fitur anti-passback, catatan pengawalan tamu, dan CCTV terintegrasi menjamin satu identitas untuk satu orang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0038 — iam_network | L2 (Apply / analytical)

- **EN Stem**: Before decommissioning encrypted NVMe solid-state drives and printed circuit blueprints, a defense contractor wants verifiable non-recovery. Which sanitization pair matches NIST SP 800-88 Rev. 1?
- **ID Stem**: Sebelum memensiunkan SSD NVMe terenkripsi dan cetak biru sirkuit kertas, kontraktor pertahanan membutuhkan jaminan data tak dapat dipulihkan. Pasangan sanitasi mana yang sesuai NIST SP 800-88 Rev. 1?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: MP-6 Media Sanitization (referencing SP 800-88) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Quick-format the SSDs and recycle paper blueprints inside locked bins. | **ID:** Format cepat SSD lalu daur ulang cetak biru kertas di kotak terkunci biasa.
  - _Rationale EN_: Quick formatting leaves data blocks untouched inside flash sectors, allowing trivial forensic recovery.
  - _Rationale ID_: Format cepat membiarkan blok data tetap tersimpan pada chip flash sehingga mudah dipulihkan kembali.
- [   ] `opt_1`: **EN:** Run one-pass software overwrites across visible partitions. | **ID:** Timpa partisi yang terlihat satu putaran lewat perangkat.
  - _Rationale EN_: Software overwrites miss wear-leveled and remapped spare blocks hidden inside the SSD controller.
  - _Rationale ID_: Penimpaan perangkat lunak gagal menjangkau blok cadangan tersembunyi akibat mekanisme wear-leveling SSD.
- [KEY] `opt_2`: **EN:** Crypto-erase/shred SSDs and pulp blueprints with signed destruction certificates. | **ID:** Crypto-erase/hancurkan SSD dan pulping kertas disertai sertifikat pemusnahan.
  - _Rationale EN_: Correct: Flash wear-leveling defeats simple overwrites and degaussers do not affect flash cells; validated Purge or destruction ensures non-recovery.
  - _Rationale ID_: Benar: Wear-leveling SSD menggagalkan penimpaan biasa dan degaussing tidak memengaruhi chip flash; Purge teruji atau pemusnahan fisik menjamin keamanan.
- [   ] `opt_3`: **EN:** Pass the NVMe SSDs through an industrial magnetic degausser and shred the paper blueprints into wide vertical strips. | **ID:** Lewatkan SSD NVMe melalui degausser magnetik industri lalu potong kertas cetak biru menjadi strip vertikal lebar.
  - _Rationale EN_: Magnetic fields leave NAND flash charges intact, and strip-cut paper can be reassembled manually.
  - _Rationale ID_: Medan magnet tidak menghapus sel NAND flash, dan potongan strip vertikal mudah disusun ulang.

- **Explanation (EN)**: NIST SP 800-88 Rev. 1 defines three tiers—Clear, Purge, and Destroy—tailored to storage physics. Because SSDs store bytes electrically across wear-leveled chips, degaussing fails completely; use validated firmware Purge/cryptographic erase or physical disintegration/shredding, documented via destruction certificates.
- **Explanation (ID)**: NIST SP 800-88 Rev. 1 membagi sanitasi menjadi Clear, Purge, dan Destroy sesuai fisik media. SSD tidak terpengaruh degausser magnetik sehingga wajib memakai Purge/cryptographic erase tervalidasi atau penghancuran fisik bersertifikat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0039 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: A credit union SOC receives 14,000 daily low-fidelity firewall alerts, causing analysts to miss valid lateral-movement signs buried underneath. Which tuning strategy improves detection fidelity without blinding visibility?
- **ID Stem**: SOC koperasi kredit menerima 14.000 peringatan firewall bernilai rendah setiap hari sehingga analis melewatkan tanda pergerakan lateral nyata. Strategi penyetelan mana yang menaikkan ketepatan deteksi tanpa membutakan pemantauan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: DE.AE Adverse Event Analysis & Correlation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Drop firewall deny logs from SIEM ingestion queues to cut storage totals. | **ID:** Hentikan penarikan log blokir firewall ke SIEM demi menekan biaya simpan.
  - _Rationale EN_: Dropping log ingestion blinds analysts to reconnaissance, beaconing blocks, and post-incident scoping.
  - _Rationale ID_: Menghentikan pengumpulan log membutakan analis terhadap pengintaian dan pelacakan pascainsiden.
- [   ] `opt_1`: **EN:** Auto-close alerts after four hours to keep SLA gauges green. | **ID:** Tutup otomatis peringatan empat jam agar panel SLA hijau.
  - _Rationale EN_: Auto-closing unexamined alerts hides real intrusions behind artificial dashboard cleanliness.
  - _Rationale ID_: Penutupan otomatis tanpa tinjauan menyembunyikan intrusi nyata di balik angka dasbor semu.
- [   ] `opt_2`: **EN:** Raise every alert priority label to Critical so junior analysts treat noisy port scans identically to ransomware. | **ID:** Naikkan seluruh label prioritas peringatan menjadi Kritis agar analis memperlakukan pemindaian port sama seperti ransomware.
  - _Rationale EN_: Flattening priority destroys triage ordering and worsens fatigue immediately.
  - _Rationale ID_: Menyamakan seluruh prioritas justru merusak urutan triase dan memperparah kelelahan analis.
- [KEY] `opt_3`: **EN:** Keep raw logs, mute verified noise, and correlate multi-source anomaly rules. | **ID:** Simpan log mentah, redam derau sah, dan korelasikan aturan lintas sumber.
  - _Rationale EN_: Correct: Correlation chains weak isolated events into high-confidence detections while preserving raw telemetry for retrospective hunts.
  - _Rationale ID_: Benar: Korelasi merangkai sinyal lemah menjadi deteksi akurat sementara log mentah tetap tersimpan untuk penelusuran mundur.

- **Explanation (EN)**: Noise kills detection quality. Preserve raw logs for retrospective search, baseline approved scanners, prune redundant rules, and build multi-stage correlation rules tying authentication, endpoint behavior, and network egress together so analysts focus on actionable true positives.
- **Explanation (ID)**: Kebisingan menurunkan kualitas deteksi. Pertahankan log mentah, saring aktivitas rutin yang sudah diverifikasi, dan susun aturan korelasi lintas sumber identitas, endpoint, serta jaringan agar analis fokus pada ancaman nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0040 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Alert triage flags an unauthorized admin session on an airline booking server. Before wiping and rebuilding the host immediately, which NIST SP 800-61 Rev. 2 phase ensures investigators understand scope and keep evidence intact?
- **ID Stem**: Triase peringatan menemukan sesi admin tak sah pada server pemesanan maskapai. Sebelum segera menghapus dan membangun ulang host, fase NIST SP 800-61 Rev. 2 mana yang memastikan ruang lingkup diketahui dan bukti tetap terjaga?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3: Incident Response Life Cycle | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Detection/Analysis then Containment to scope access and preserve evidence. | **ID:** Deteksi/Analisis lalu Penahanan untuk membatasi akses dan menjaga bukti.
  - _Rationale EN_: Correct: Premature wiping destroys forensic clues and leaves root persistence or stolen credentials active elsewhere.
  - _Rationale ID_: Benar: Penghapusan terburu-buru melenyapkan bukti forensik dan membiarkan persistensi atau kredensial curian tetap aktif.
- [   ] `opt_1`: **EN:** Post-Incident Activity, convening executives immediately to write a retrospective memo before checking live logs. | **ID:** Aktivitas Pascainsiden dengan mengumpulkan pimpinan untuk menulis memo evaluasi sebelum memeriksa log aktif.
  - _Rationale EN_: Post-incident review follows verified containment, eradication, and recovery rather than replacing them.
  - _Rationale ID_: Tinjauan pascainsiden dilakukan setelah penahanan, pemberantasan, dan pemulihan selesai.
- [   ] `opt_2`: **EN:** Full Recovery, restoring backup snapshots on top of the active compromised subnet without revoking passwords. | **ID:** Pemulihan Penuh dengan mengembalikan cadangan ke subnet aktif yang masih terkompromi tanpa mencabut sandi.
  - _Rationale EN_: Rebuilding inside an uncontained environment invites immediate re-compromise via the original entry path.
  - _Rationale ID_: Memulihkan sistem di lingkungan yang belum steril mengundang infeksi ulang melalui celah awal.
- [   ] `opt_3`: **EN:** Preparation, pausing live response entirely for two months to rewrite corporate policy binders first. | **ID:** Persiapan dengan menghentikan respons aktif selama dua bulan guna menulis ulang buku kebijakan perusahaan terlebih dahulu.
  - _Rationale EN_: Preparation occurs continuously before incidents; active intrusions require immediate structured analysis and containment.
  - _Rationale ID_: Tahap persiapan dilakukan sebelum insiden terjadi, bukan menunda penanganan intrusi aktif.

- **Explanation (EN)**: NIST SP 800-61 Rev. 2 sequences incident response into four stages: (1) Preparation, (2) Detection & Analysis, (3) Containment, Eradication & Recovery, and (4) Post-Incident Activity. Scoping and isolating before wiping protects forensic trails and prevents rapid re-infection.
- **Explanation (ID)**: NIST SP 800-61 Rev. 2 membagi respons insiden menjadi Persiapan, Deteksi & Analisis, Penahanan/Pemberantasan/Pemulihan, serta Aktivitas Pascainsiden. Analisis dan isolasi mendahului penghapusan agar bukti terjaga.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0041 — secops_testing | L2 (Apply / conceptual)

- **EN Stem**: An investigator triages a live Linux research server actively sending anomalous beacons. Applying RFC 3227’s order of volatility, which artifact must be captured earliest?
- **ID Stem**: Investigator menangani server riset Linux aktif yang mengirim suar jaringan mencurigakan. Mengikuti urutan volatilitas RFC 3227, artefak mana yang harus diambil paling awal?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 3227 Guidelines for Evidence Collection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Physical switch port labels and server chassis photographs taken after shutting down the Linux kernel cleanly. | **ID:** Label port switch fisik dan foto sasis server yang diambil setelah mematikan kernel Linux dengan rapi.
  - _Rationale EN_: Shutting down the server cleanly flushes RAM, active sockets, and running process evidence forever.
  - _Rationale ID_: Mematikan server menghapus RAM, koneksi jaringan aktif, dan bukti proses secara permanen.
- [KEY] `opt_1`: **EN:** CPU registers/cache, active kernel routing and process tables, and live RAM before swap or local disk images. | **ID:** Register/cache CPU, tabel perutean dan proses aktif di kernel, serta RAM langsung sebelum ruang swap atau citra disk lokal.
  - _Rationale EN_: Correct: Memory and active runtime tables vanish immediately on reboot or power loss, so they precede persistent disk and backup tapes.
  - _Rationale ID_: Benar: Memori serta tabel runtime aktif lenyap seketika saat daya dimatikan sehingga wajib diambil sebelum disk dan pita arsip.
- [   ] `opt_2`: **EN:** Off-site archival backup tapes stored inside the campus library vault since last quarter. | **ID:** Pita cadangan arsip luar lokasi yang tersimpan di brankas perpustakaan kampus sejak kuartal lalu.
  - _Rationale EN_: Immutable archival tapes are among the least volatile items and remain stable long after triage.
  - _Rationale ID_: Pita arsip merupakan media paling tidak volatil sehingga dapat diperiksa paling akhir.
- [   ] `opt_3`: **EN:** Unplugged cold hard drives sitting inside an equipment cabinet after imaging historical printouts. | **ID:** Hard drive dingin yang tercabut di lemari peralatan setelah memindai cetakan log historis.
  - _Rationale EN_: Powered-off drives lose zero data across minutes, unlike volatile RAM holding unencrypted payloads.
  - _Rationale ID_: Disk mati tidak kehilangan data dalam hitungan menit, berbeda dari RAM yang menyimpan muatan aktif.

- **Explanation (EN)**: RFC 3227 prioritizes capture from most fleeting to most durable: registers/cache → routing/ARP/process tables & kernel memory/RAM → temporary files/swap → disk → remote logging/monitoring → physical topology → archival backups.
- **Explanation (ID)**: RFC 3227 mengurutkan pengambilan bukti dari paling sementara ke paling stabil: register/cache → tabel jaringan/proses dan RAM → berkas sementara/swap → disk → log jarak jauh → konfigurasi fisik → arsip cadangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0042 — secops_testing | L5 (Evaluate / complex_case)

- **EN Stem**: Three engineering PCs at a stamping plant show rapid file-encryption alerts hitting mapped SMB drives. Which containment-to-recovery sequence aligns with NIST SP 800-83 Rev. 1?
- **ID Stem**: Tiga PC teknik di pabrik pencetakan menunjukkan peringatan enkripsi berkas cepat yang mengenai drive bersama SMB. Urutan penahanan hingga pemulihan mana yang sesuai dengan NIST SP 800-83 Rev. 1?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Malware Incident Containment & Recovery | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run one quick antivirus scan on the infected PCs while leaving domain-admin sessions logged in over SMB shares. | **ID:** Jalankan satu pemindaian antivirus cepat pada PC terinfeksi sambil membiarkan sesi admin domain tetap terhubung ke SMB.
  - _Rationale EN_: Active lateral credentials and live network shares let encryption spread faster than signature scans respond.
  - _Rationale ID_: Kredensial admin aktif dan folder SMB terbuka membuat enkripsi menyebar lebih cepat dari pemindaian lokal.
- [   ] `opt_1`: **EN:** Format encrypted folders and reuse quarantined setup installers. | **ID:** Format folder terenkripsi dan pakai ulang pemasang di karantina.
  - _Rationale EN_: Reusing installers from compromised hosts risks carrying backdoors straight into rebuilt systems.
  - _Rationale ID_: Menyalin berkas dari host terkompromi berisiko membawa kembali pintu belakang ke sistem baru.
- [KEY] `opt_2`: **EN:** Network-isolate live hosts, cut SMB/accounts, patch entry, and rebuild cleanly. | **ID:** Isolasi host aktif, putus SMB/akun, tutup celah, lalu bangun ulang bersih.
  - _Rationale EN_: Correct: Isolating stops propagation without wiping memory clues, while account revocation and clean rebuilds prevent immediate re-encryption.
  - _Rationale ID_: Benar: Isolasi menghentikan penyebaran sambil menjaga bukti memori; pencabutan akun dan rebuild bersih mencegah enkripsi ulang.
- [   ] `opt_3`: **EN:** Cut power immediately, pay ransom, and reopen SMB file shares. | **ID:** Putus daya segera, bayar tebusan, lalu buka kembali folder SMB.
  - _Rationale EN_: Cutting power destroys RAM keys/evidence, paying offers zero decryption guarantee, and leaving entry paths open invites repeat attacks.
  - _Rationale ID_: Memutus daya menghapus bukti RAM, pembayaran tebusan tak menjamin pemulihan, dan celah terbuka mengundang serangan ulang.

- **Explanation (EN)**: NIST SP 800-83 Rev. 1 emphasizes disciplined malware handling: contain network propagation (EDR isolate/VLAN quarantine) while preserving volatile forensics, revoke compromised tokens/SMB paths, verify entry-vector remediation, and rebuild from trusted golden images and immutable backups.
- **Explanation (ID)**: NIST SP 800-83 Rev. 1 menekankan penahanan penyebaran (isolasi jaringan/EDR) tanpa merusak bukti volatil, pencabutan kredensial terkompromi, penutupan vektor masuk awal, serta pembangunan ulang dari citra tepercaya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0043 — secops_testing | L4 (Evaluate / analytical)

- **EN Stem**: A power utility lists 120 open critical/high findings, including 18 actively exploited KEV items due in 3 days. All 120 must close within 15 days, yet patching capacity is 6 fixes/day. Starting with KEV first, what outcome follows at day 15?
- **ID Stem**: Utilitas listrik memiliki 120 temuan kritis/tinggi terbuka, termasuk 18 item KEV aktif yang wajib selesai dalam 3 hari. Seluruh 120 harus ditutup dalam 15 hari, sementara kapasitas tim 6 perbaikan/hari. Jika KEV didahulukan, apa hasil pada hari ke-15?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: ID.RA Vulnerability Prioritization & Remediation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** All 120 findings close cleanly on day 15 once analysts sort vulnerabilities strictly by highest CVSS score. | **ID:** Seluruh 120 temuan tuntas rapi pada hari ke-15 begitu analis mengurutkan kerentanan berdasarkan skor CVSS tertinggi.
  - _Rationale EN_: Sorting changes order but cannot create capacity past 90 fixes (15 days × 6/day).
  - _Rationale ID_: Pengurutan skor mengubah prioritas namun tidak menambah kapasitas melampaui 90 perbaikan dalam 15 hari.
- [   ] `opt_1`: **EN:** All 18 KEV items close on day 3, and increasing pace to 7 fixes/day clears all 102 remaining items on day 15. | **ID:** Ke-18 item KEV tuntas hari ke-3, dan menaikkan laju menjadi 7 perbaikan/hari menuntaskan 102 item sisa tepat hari ke-15.
  - _Rationale EN_: Twelve days at 7/day closes only 84 items, leaving 18 non-KEV findings overdue past the SLA.
  - _Rationale ID_: Dua belas hari pada laju 7/hari hanya menutup 84 item sehingga 18 temuan tetap melewati tenggat.
- [   ] `opt_2`: **EN:** Deferring the 18 KEV items to week three doubles available bandwidth so all 120 findings close by day 12. | **ID:** Menunda 18 item KEV ke minggu ketiga menggandakan kapasitas sehingga seluruh 120 temuan selesai pada hari ke-12.
  - _Rationale EN_: Delaying actively exploited findings breaches the 3-day KEV SLA without increasing total patch throughput.
  - _Rationale ID_: Menunda kerentanan yang aktif dieksploitasi melanggar SLA KEV 3 hari tanpa menambah kapasitas total tim.
- [KEY] `opt_3`: **EN:** KEV closes day 3; 30 miss day 15 unless pace hits 9 fixes/day. | **ID:** KEV selesai hari ke-3; 30 terlambat kecuali naik ke 9/hari.
  - _Rationale EN_: Correct: 18/6 = 3 days meets KEV SLA; 15 × 6 = 90 closed leaves 30 overdue. Clearing 102 left in 12 days needs 102/12 = 8.5 → 9 fixes/day.
  - _Rationale ID_: Benar: 18/6 = 3 hari memenuhi SLA KEV; 15 × 6 = 90 menyisakan 30 terlambat. Menutup 102 dalam 12 hari butuh 8,5 → 9 perbaikan/hari.

- **Explanation (EN)**: Combining CVSS severity with EPSS likelihood and CISA KEV active-exploitation flags focuses limited teams on imminent threats first. Simple burn-down math exposes capacity gaps early: 6/day meets the 3-day KEV target (18/6 = 3), yet leaves 30 items past day 15 (120 − 90) unless velocity rises to ceiling(102 / 12) = 9/day.
- **Explanation (ID)**: Memadukan CVSS, EPSS, dan daftar CISA KEV mengarahkan kapasitas terbatas ke ancaman aktif lebih dulu. Hitungan burn-down menunjukkan 6/hari cukup bagi 18 KEV dalam 3 hari, namun menyisakan 30 temuan lewat hari ke-15 tanpa kenaikan menjadi 9/hari.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0044 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: Endpoint antivirus reports zero malware alerts at a shipping carrier, yet outbound DNS logs show periodic high-entropy subdomains overnight from legitimate admin scripts. Which threat-hunting approach tests whether covert command traffic exists?
- **ID Stem**: Antivirus endpoint melaporkan nol peringatan malware di perusahaan pelayaran, namun log DNS keluar menunjukkan subdomain berentropi tinggi secara berkala dari skrip admin sah. Pendekatan threat hunting mana yang paling tepat mengujinya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Detection Indicators & Behavioral Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Test a DNS-tunneling hypothesis via cadence, process tree, and rare domains. | **ID:** Uji hipotesis tunneling DNS lewat irama kueri, proses, dan domain langka.
  - _Rationale EN_: Correct: Behavioral hunting detects living-off-the-land abuse that completely evades static file-hash signatures.
  - _Rationale ID_: Benar: Perburuan berbasis perilaku mendeteksi penyalahgunaan alat bawaan OS yang luput dari tanda tangan hash statis.
- [   ] `opt_1`: **EN:** Re-run disk signature scans using last month’s static file-hash blocklist. | **ID:** Jalankan ulang pindai tanda tangan disk memakai daftar hash statis lama.
  - _Rationale EN_: Static hashes fail to catch native OS utilities repurposed for covert DNS signaling.
  - _Rationale ID_: Hash statis gagal mengenali utilitas bawaan sistem operasi yang disalahgunakan untuk saluran DNS terselubung.
- [   ] `opt_2`: **EN:** Allowlist the script filename globally to silence alerts. | **ID:** Masukkan nama skrip ke daftar izin global peredam alarm.
  - _Rationale EN_: Blanket allowlisting by filename blinds defenders to hijacked or masquerading living-off-the-land scripts.
  - _Rationale ID_: Daftar izin nama berkas membutakan tim terhadap skrip resmi yang telah dibajak atau disamarkan.
- [   ] `opt_3`: **EN:** Disable recursive DNS logging temporarily so storage queues avoid expanding from long subdomain labels. | **ID:** Nonaktifkan pencatatan DNS rekursif sementara agar antrean penyimpanan tidak membengkak oleh label subdomain panjang.
  - _Rationale EN_: Turning off DNS logs erases the primary evidence stream needed to uncover covert egress.
  - _Rationale ID_: Mematikan log DNS menghilangkan sumber bukti utama untuk membongkar komunikasi keluar terselubung.

- **Explanation (EN)**: Mature attackers abuse native administrative utilities rather than dropping custom binaries. Hypothesis-driven threat hunting investigates behavioral patterns—beacon periodicity, DNS length/entropy, rare user-agent strings, and unexpected process lineage—turning verified findings into durable detections.
- **Explanation (ID)**: Penyerang berpengalaman kerap memanfaatkan alat bawaan sistem alih-alih file malware baru. Threat hunting berbasis hipotesis memeriksa perilaku seperti irama beacon, entropi DNS, dan silsilah proses lalu mengubah temuan menjadi aturan deteksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0045 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: Before a third-party firm tests a hospital’s patient web portal, which prerequisite must be signed to prevent legal exposure and unintended disruption to clinical devices?
- **ID Stem**: Sebelum pihak ketiga menguji portal web pasien rumah sakit, prasyarat mana yang wajib ditandatangani untuk mencegah persoalan hukum serta gangguan tak sengaja pada alat klinis?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Assessment & Rules of Engagement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Giving external testers permanent unmonitored VPN credentials so repeat checks avoid asking hospital leadership twice. | **ID:** Memberi penguji eksternal kredensial VPN permanen tanpa pemantauan agar pengujian ulang tidak perlu meminta izin lagi.
  - _Rationale EN_: Standing third-party access leaves an open external path long after the assessment window closes.
  - _Rationale ID_: Akses pihak ketiga permanen meninggalkan celah masuk terbuka lama setelah jadwal pengujian berakhir.
- [KEY] `opt_1`: **EN:** Signed RoE listing hosts, excluded medical gear, windows, and halt contacts. | **ID:** RoE bertanda tangan berisi host, pengecualian alat medis, jadwal, dan kontak stop.
  - _Rationale EN_: Correct: Explicit RoE authorization draws safe legal and operational boundaries around active testing.
  - _Rationale ID_: Benar: Otorisasi RoE tertulis menetapkan batas hukum dan operasional yang aman bagi pengujian aktif.
- [   ] `opt_2`: **EN:** Use a verbal OK to scan the entire hospital block off-hours. | **ID:** Pakai izin lisan memindai blok IP rumah sakit di luar jam.
  - _Rationale EN_: Verbal blanket scanning risks crashing fragile medical hardware and lacks enforceable legal authorization.
  - _Rationale ID_: Pemindaian lisan tanpa batas berisiko mengganggu perangkat medis sensitif serta tidak sah secara hukum.
- [   ] `opt_3`: **EN:** Sign an NDA only after testers extract live patient records. | **ID:** Buat NDA baru setelah penguji menyalin data pasien aktif.
  - _Rationale EN_: Unapproved extraction of live patient records violates privacy statutes regardless of later paperwork.
  - _Rationale ID_: Pengambilan data pasien asli tanpa izin sebelumnya tetap melanggar aturan privasi meskipun dibuatkan dokumen belakangan.

- **Explanation (EN)**: No active assessment starts without written authorization and clear Rules of Engagement (RoE): in-scope assets, explicit out-of-scope exclusions (especially OT/medical equipment), allowed techniques, test hours, deconfliction contacts, emergency halt procedure, and evidence destruction terms.
- **Explanation (ID)**: Pengujian penetrasi tidak boleh dimulai tanpa izin tertulis dan Rules of Engagement (RoE): daftar aset dalam ruang lingkup, pengecualian alat medis/OT, metode yang diizinkan, jam uji, prosedur berhenti darurat, serta aturan penanganan data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0046 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: After a security alert spanned three regional rail hubs, investigators found server clocks differed by nine minutes across local time zones and local logs could be erased by admins. What telemetry fix solves both issues?
- **ID Stem**: Usai peringatan keamanan lintas tiga hub kereta regional, investigator mendapati jam server selisih sembilan menit antar-zona waktu serta log lokal mudah dihapus admin. Perbaikan telemetri mana yang menuntaskan kedua masalah?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 5425 Syslog/TLS & RFC 8915 NTS/NTP | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Send syslog messages over unencrypted UDP port 514 while granting server root accounts delete permission on central archives. | **ID:** Kirim pesan syslog melalui UDP port 514 tanpa enkripsi sambil memberi akun root server izin hapus pada arsip pusat.
  - _Rationale EN_: UDP leaks log contents without delivery guarantees, and root deletion defeats centralized tamper resistance.
  - _Rationale ID_: UDP mengirim log secara terbuka tanpa jaminan tiba, dan izin hapus membatalkan fungsi arsip tahan ubah.
- [   ] `opt_1`: **EN:** Poll one unauthenticated public time source intermittently whenever branch routers reboot after maintenance. | **ID:** Ambil waktu dari satu sumber publik tanpa autentikasi sesekali saat router cabang menyala ulang usai perawatan.
  - _Rationale EN_: Infrequent unauthenticated sync leaves clocks vulnerable to gradual drift and spoofing attacks.
  - _Rationale ID_: Sinkronisasi jarang tanpa autentikasi membuat jam rentan melenceng maupun dimanipulasi penyerang.
- [KEY] `opt_2`: **EN:** Synchronize all hosts to UTC via authenticated NTP/NTS servers and forward logs over TLS into centralized append-only storage. | **ID:** Sinkronkan seluruh host ke UTC lewat server NTP/NTS terautentikasi dan kirim log melalui TLS ke penyimpanan terpusat append-only.
  - _Rationale EN_: Correct: Authentic UTC time aligns cross-site sequences accurately, while remote TLS append-only collection thwarts local tampering.
  - _Rationale ID_: Benar: Waktu UTC terautentikasi menyelaraskan kronologi lintas lokasi, sedangkan pengiriman TLS append-only mencegah penghapusan lokal.
- [   ] `opt_3`: **EN:** Keep each hub on local daylight-saving clocks and ask operators to adjust timestamps manually during investigations. | **ID:** Pertahankan jam lokal tiap hub beserta daylight saving lalu minta operator menyesuaikan stempel waktu secara manual saat investigasi.
  - _Rationale EN_: Manual offset math introduces errors and slows containment during fast-moving cross-site incidents.
  - _Rationale ID_: Konversi zona waktu manual rawan kesalahan dan memperlambat penahanan saat insiden lintas wilayah berlangsung cepat.

- **Explanation (EN)**: Without unified timekeeping, correlating identity, firewall, and endpoint entries across regions becomes guesswork. Enforce redundant, authenticated NTP/NTS locked to UTC alongside encrypted remote syslog forwarding to restricted append-only storage.
- **Explanation (ID)**: Tanpa sinkronisasi waktu terpadu, korelasi log lintas wilayah menjadi tidak akurat. Terapkan NTP/NTS terautentikasi yang mengacu ke UTC disertai penerusan syslog terenkripsi ke penyimpanan pusat append-only.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0047 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: A municipal water authority wants IT, plant operators, legal counsel, and communications staff to rehearse a billing-and-telemetry outage without affecting live pumping. Which exercise format fits best?
- **ID Stem**: Otoritas air kota ingin melatih tim TI, operator instalasi, hukum, dan humas menghadapi gangguan penagihan serta telemetri tanpa mengganggu pompa aktif. Format latihan mana yang paling sesuai?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 2.4 Testing & Tabletop Exercises | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Unplug the live SCADA router during morning peak water demand. | **ID:** Cabut router SCADA aktif pada jam puncak kebutuhan air pagi.
  - _Rationale EN_: Unannounced live disruption endangers public water quality and emergency fire-flow capacity.
  - _Rationale ID_: Gangguan mendadak pada instalasi aktif membahayakan mutu air bersih dan keselamatan publik.
- [   ] `opt_1`: **EN:** Email the incident binder and track read receipts as validation. | **ID:** Kirim buku insiden lewat email dan catat tanda terima baca.
  - _Rationale EN_: Passive reading cannot surface conflicting assumptions or missing authority during stressful decisions.
  - _Rationale ID_: Membaca pasif gagal menemukan asumsi bertabrakan maupun ketidakjelasan wewenang saat tekanan insiden.
- [   ] `opt_2`: **EN:** Run the rehearsal exclusively inside the security team so legal and PR staff avoid hearing outage hypotheses. | **ID:** Jalankan simulasi khusus di internal tim keamanan agar bagian hukum dan humas tidak terganggu skenario gangguan.
  - _Rationale EN_: Excluding legal, PR, and operations leaves critical regulatory and public-communication handoffs untested.
  - _Rationale ID_: Mengecualikan tim hukum, humas, dan operasi membiarkan jalur pelaporan regulasi serta komunikasi publik tetap tak teruji.
- [KEY] `opt_3`: **EN:** Run a tabletop exercise with injects to test roles, contacts, and notices safely. | **ID:** Gelar latihan tabletop berjenjang untuk menguji peran, kontak, dan notifikasi.
  - _Rationale EN_: Correct: Tabletop exercises uncover coordination gaps and stale procedures with zero operational risk to live physical systems.
  - _Rationale ID_: Benar: Latihan tabletop mengungkap celah koordinasi dan prosedur usang tanpa risiko gangguan terhadap sistem pompa aktif.

- **Explanation (EN)**: Unlike full failover interruptions, tabletop exercises (TTX) bring IT, operations, legal, PR, and executives together around realistic escalating injects—safely exposing missing phone numbers, unclear shutdown authority, and slow legal approval paths before real crises hit.
- **Explanation (ID)**: Berbeda dari pemutusan sistem langsung, latihan tabletop (TTX) menyatukan TI, operasi, hukum, humas, dan manajemen pada skenario bertahap untuk menyingkap celah kontak, wewenang, dan persetujuan secara aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0048 — secops_testing | L2 (Apply / analytical)

- **EN Stem**: A telecom billing cluster records an MTBF of 1,996 hours and an MTTR of 4 hours over a 8,760-hour year. Against a 99.90% availability SLA (max 8.76 outage hours/year), how does the cluster perform?
- **ID Stem**: Kluster penagihan telekomunikasi mencatat MTBF 1.996 jam dan MTTR 4 jam sepanjang tahun 8.760 jam. Dibandingkan SLA ketersediaan 99,90% (maksimal 8,76 jam henti/tahun), bagaimanakah kinerjanya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: RC.RP & Availability Reliability Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Availability is 99.80% (~17.52 outage hours/year), missing the 99.90% SLA by 8.76 hours annually. | **ID:** Ketersediaan mencapai 99,80% (~17,52 jam henti/tahun), meleset dari SLA 99,90% sebesar 8,76 jam per tahun.
  - _Rationale EN_: Correct: 1,996 / (1,996 + 4) = 0.998 (99.80%), so expected downtime is 0.002 × 8,760 = 17.52 hr—double the 8.76 hr SLA limit.
  - _Rationale ID_: Benar: 1.996 / (1.996 + 4) = 99,80%, sehingga perkiraan waktu henti 0,002 × 8.760 = 17,52 jam—dua kali batas 8,76 jam.
- [   ] `opt_1`: **EN:** Availability is 99.95% (~4.38 outage hours/year), comfortably outperforming the 99.90% SLA target. | **ID:** Ketersediaan mencapai 99,95% (~4,38 jam henti/tahun), jauh melampaui target SLA 99,90%.
  - _Rationale EN_: That requires cutting MTTR toward 1 hour (or quadrupling MTBF) relative to the measured 4-hour recovery time.
  - _Rationale ID_: Angka 99,95% membutuhkan pemangkasan MTTR mendekati 1 jam, bukan 4 jam seperti kondisi tercatat.
- [   ] `opt_2`: **EN:** Availability is 99.79% (~18.40 outage hours/year), derived by dividing 1,996 by 2,000 minus MTTR. | **ID:** Ketersediaan sebesar 99,79% (~18,40 jam henti/tahun), hasil pembagian langsung yang dikurangi MTTR.
  - _Rationale EN_: MTTR belongs inside the denominator sum (MTBF + MTTR), never subtracted again from the ratio.
  - _Rationale ID_: MTTR masuk dalam penjumlahan penyebut (MTBF + MTTR), bukan dikurangkan ulang dari rasio.
- [   ] `opt_3`: **EN:** Availability is 99.90% exactly (~8.76 outage hours/year), because MTBF exceeds 1,000 hours. | **ID:** Ketersediaan tepat 99,90% (~8,76 jam henti/tahun), karena nilai MTBF telah melampaui 1.000 jam.
  - _Rationale EN_: Hitting 99.90% at 4-hour MTTR would require MTBF ≈ 3,996 hours, nearly twice the observed 1,996 hours.
  - _Rationale ID_: Mencapai 99,90% dengan MTTR 4 jam memerlukan MTBF ≈ 3.996 jam, hampir dua kali nilai terukur saat ini.

- **Explanation (EN)**: Availability = MTBF / (MTBF + MTTR). Shorter Mean Time to Detect (MTTD) directly lowers MTTR, boosting availability sharply. Here 1,996 / 2,000 = 99.80% (17.52 hr/yr downtime), missing the 99.90% SLA (8.76 hr/yr). Halving MTTR to 2 hours or raising MTBF fixes the gap.
- **Explanation (ID)**: Ketersediaan = MTBF / (MTBF + MTTR). Mempercepat MTTD langsung memangkas MTTR dan mendongkrak ketersediaan. Di sini 1.996 / 2.000 = 99,80% (17,52 jam/tahun), meleset dari target 99,90% (8,76 jam/tahun).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0049 — secops_testing | L5 (Synthesize / expert_judgment)

- **EN Stem**: After a logistics SaaS closed an exposed cloud storage bucket, executives propose disciplining the junior operator who misclicked the console toggle. How should the incident lead frame the post-incident review to prevent recurrence?
- **ID Stem**: Usai SaaS logistik menutup bucket penyimpanan cloud yang sempat terbuka, pimpinan mengusulkan sanksi bagi operator junior yang salah klik di konsol. Bagaimana pimpinan insiden mengarahkan tinjauan pascainsiden agar kejadian tidak berulang?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.4 Post-Incident Activity & Lessons Learned | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wait until the annual security roadmap session next year before assigning owners for automated storage policy checks. | **ID:** Tunggu rapat peta jalan keamanan tahun depan sebelum menetapkan pemilik implementasi pemeriksaan kebijakan penyimpanan otomatis.
  - _Rationale EN_: Deferring straightforward systemic fixes leaves identical exposure paths open for months.
  - _Rationale ID_: Menunda perbaikan sistemik yang jelas membiarkan jalur kesalahan yang sama tetap terbuka berbulan-bulan.
- [KEY] `opt_1`: **EN:** Run a blameless review, add automated public-block checks, and track owners. | **ID:** Gelar tinjauan tanpa menyalahkan, tambah blokir otomatis, dan pantau pemilik.
  - _Rationale EN_: Correct: Fixing systemic tooling and alerting prevents any future engineer from making the same mistake while keeping teams transparent.
  - _Rationale ID_: Benar: Memperbaiki pengaman otomatis dan sistem deteksi mencegah kesalahan serupa oleh siapa pun sekaligus menjaga keterbukaan tim.
- [   ] `opt_2`: **EN:** Terminate the junior operator publicly and close the ticket without changing manual cloud console workflows. | **ID:** Berhentikan operator junior secara terbuka lalu tutup tiket tanpa mengubah alur kerja konsol cloud manual.
  - _Rationale EN_: Punishing one person leaves the unguarded toggle in place while incentivizing future cover-ups.
  - _Rationale ID_: Menghukum individu membiarkan celah konfigurasi tetap terbuka sekaligus mendorong staf menutupi kesalahan berikutnya.
- [   ] `opt_3`: **EN:** Skip formal written lessons learned so legal discovery files hold fewer notes about the short bucket exposure. | **ID:** Lewati dokumentasi tertulis pelajaran insiden agar arsip hukum tidak menyimpan catatan paparan singkat bucket tersebut.
  - _Rationale EN_: Suppressing retrospective documentation eliminates institutional learning and weakens audit posture.
  - _Rationale ID_: Menghindari catatan evaluasi menghilangkan pembelajaran organisasi dan memperburuk posisi saat audit.

- **Explanation (EN)**: Blameless post-incident reviews focus on how systems allowed a human slip to create exposure—not who slipped. Pairing honest timelines with dated corrective owners (policy-as-code blocks, drift alerts, updated playbooks) strengthens organizational resilience far more than individual blame.
- **Explanation (ID)**: Tinjauan pascainsiden tanpa menyalahkan berfokus pada bagaimana sistem membiarkan kesalahan manusia berdampak luas. Linimasa jujur disertai pemilik perbaikan bertenggat dan kontrol policy-as-code mencegah pengulangan secara nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISC2-SSCP-0050 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: An insurance claims platform boasts green nightly cloud snapshot logs, yet no one has restored a full database into a sandbox in 18 months. Which verification program validates genuine ransomware survivability under the 3-2-1-1-0 rule?
- **ID Stem**: Platform klaim asuransi menampilkan status hijau snapshot cloud tiap malam, namun belum pernah memulihkan basis data ke sandbox selama 18 bulan. Program verifikasi mana yang membuktikan ketahanan nyata terhadap ransomware sesuai prinsip 3-2-1-1-0?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CP-4 Contingency Testing & CP-9 Immutable Backups | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep three synchronized writable snapshots inside the primary production subscription so failover copies stay identical. | **ID:** Simpan tiga snapshot tersinkron yang dapat ditulis di langganan produksi utama agar salinan cadangan tetap identik.
  - _Rationale EN_: Writable same-account replicas get deleted or encrypted alongside live workloads during credential compromise.
  - _Rationale ID_: Salinan yang bisa ditulis pada akun yang sama ikut terhapus atau terenkripsi saat kredensial produksi diretas.
- [   ] `opt_1`: **EN:** Restore test snapshots straight over live production claims tables yearly. | **ID:** Pulihkan snapshot uji langsung menimpa tabel klaim produksi aktif tahunan.
  - _Rationale EN_: Testing over live systems risks corrupting current claims transactions and violating continuity goals.
  - _Rationale ID_: Menguji pemulihan di atas sistem aktif berisiko merusak transaksi klaim berjalan dan memicu gangguan.
- [KEY] `opt_2`: **EN:** Keep an immutable/offline copy and run quarterly sandbox restores checking RTO. | **ID:** Simpan salinan immutabel/luring dan uji pulih sandbox berkala mengukur RTO.
  - _Rationale EN_: Correct: The final "1" (immutable/offline) blocks wiper tampering, and "0" (zero errors) is proven solely through live test restores.
  - _Rationale ID_: Benar: Angka "1" (immutabel/luring) menangkal penghapusan oleh penyerang, sedangkan "0" (nol galat) hanya terbukti lewat uji pulih nyata.
- [   ] `opt_3`: **EN:** Treat green snapshot emails as proof of timely RTO recovery. | **ID:** Anggap email snapshot hijau bukti pulih tepat target RTO.
  - _Rationale EN_: Unchecked snapshots frequently harbor corrupt indexes, missing encryption keys, or unmeasured multi-hour restore times.
  - _Rationale ID_: Snapshot tanpa uji kerap menyembunyikan indeks rusak, kunci enkripsi hilang, atau durasi pulih yang melampaui target.

- **Explanation (EN)**: An untested backup is an assumption, not a safeguard. The 3-2-1-1-0 framework maintains 3 copies, 2 storage types, 1 off-site copy, 1 immutable or air-gapped copy (resistant to deletion/encryption), and 0 recovery errors verified through regular isolated restore drills measuring actual RTO.
- **Explanation (ID)**: Cadangan yang tidak pernah diuji hanyalah asumsi. Prinsip 3-2-1-1-0 menjaga 3 salinan, 2 media, 1 luar lokasi, 1 immutabel/luring, dan 0 galat yang dibuktikan melalui latihan uji pulih terisolasi untuk mengukur RTO nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

