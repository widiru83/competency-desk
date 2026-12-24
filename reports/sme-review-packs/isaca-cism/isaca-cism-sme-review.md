# SME Offline Review Sheet — ISACA-CISM (v1.2.0)

- **Generated**: `2026-12-24T06:16:57.046Z`
- **Package Version**: `v1.2.0`
- **Package SHA-256**: `4b4a8d3f493dd36b24dc89f76a9a56a64cf1c46c4cdf8c4e7d515466f85c6e72`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## ISACA-CISM-0001 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: A regional bank announces a two-year push into instant cross-border payments, yet the current security roadmap only funds legacy endpoint upgrades. What should the Information Security Manager do first to realign the security program?
- **ID Stem**: Sebuah bank regional mengumumkan ekspansi dua tahun ke layanan pembayaran lintas batas instan, sementara peta jalan keamanan saat ini hanya mendanai pembaruan endpoint lama. Apa langkah pertama yang harus diambil Manajer Keamanan Informasi untuk menyelaraskan ulang program keamanan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.OC — Organizational Context & Strategic Alignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Procure an automated API firewall and fraud engine ahead of the first pilot. | **ID:** Segera membeli firewall API otomatis dan mesin anti-penipuan sebelum uji coba.
  - _Rationale EN_: Buying point tools before understanding business architecture, threat exposure, and budget governance risks wasted spend and misaligned controls.
  - _Rationale ID_: Membeli perangkat sebelum memahami arsitektur bisnis, paparan ancaman, dan tata kelola anggaran berisiko memicu pemborosan dan kontrol yang tidak tepat sasaran.
- [   ] `opt_1`: **EN:** Freeze all instant-payment architecture reviews until endpoint upgrades reach 100% completion across branches. | **ID:** Membekukan seluruh tinjauan arsitektur pembayaran instan hingga pembaruan endpoint mencapai 100% di semua cabang.
  - _Rationale EN_: Blocking strategic business initiatives unilaterally violates value delivery; security enables managed risk rather than imposing blanket freezes.
  - _Rationale ID_: Memblokir inisiatif strategis bisnis secara sepihak menghambat penciptaan nilai; keamanan berfungsi mengelola risiko, bukan menghentikan bisnis secara sepihak.
- [   ] `opt_2`: **EN:** Delegate payment security compliance criteria solely to the third-party clearing vendor contract team. | **ID:** Menyerahkan kriteria kepatuhan keamanan pembayaran sepenuhnya kepada tim kontrak vendor kliring pihak ketiga.
  - _Rationale EN_: Accountability for enterprise risk and regulatory alignment cannot be outsourced to a vendor contract team.
  - _Rationale ID_: Akuntabilitas atas risiko perusahaan dan keselarasan regulasi tidak dapat dialihkan sepenuhnya kepada tim kontrak vendor.
- [KEY] `opt_3`: **EN:** Map business expansion milestones and regulatory duties with executives to reset security goals. | **ID:** Memetakan tonggak ekspansi bisnis dan kewajiban regulasi bersama eksekutif untuk menyelaraskan sasaran keamanan.
  - _Rationale EN_: Correct: Governance requires aligning security objectives and resource priorities directly to business goals and regulatory context before selecting technical solutions.
  - _Rationale ID_: Benar: Tata kelola menuntut penyelarasan sasaran keamanan dan prioritas sumber daya secara langsung dengan tujuan bisnis serta konteks regulasi sebelum memilih solusi teknis.

- **Explanation (EN)**: Under NIST CSF 2.0 Govern (GV.OC and GV.RM), an effective security strategy translates organizational mission, stakeholder expectations, and legal requirements into prioritized security outcomes before procuring technologies.
- **Explanation (ID)**: Berdasarkan NIST CSF 2.0 Govern (GV.OC dan GV.RM), strategi keamanan yang efektif menerjemahkan misi organisasi, ekspektasi pemangku kepentingan, dan ketentuan hukum menjadi sasaran keamanan terprioritas sebelum pengadaan teknologi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0002 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: Repeated policy waivers are eroding security standards at a manufacturing group because plant directors view the rules as IT bureaucracy. Which governance adjustment best restores enterprise-wide enforcement and buy-in?
- **ID Stem**: Pengecualian kebijakan yang berulang melemahkan standar keamanan di sebuah grup manufaktur karena direktur pabrik menganggap aturan tersebut sekadar birokrasi TI. Penyesuaian tata kelola mana yang paling tepat memulihkan penegakan dan dukungan lintas perusahaan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.RR — Roles, Responsibilities, and Authorities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Charter a cross-functional steering committee with business leaders to co-own policy waivers. | **ID:** Membentuk komite pengarah lintas fungsi bersama pimpinan bisnis untuk ikut memiliki pengecualian kebijakan.
  - _Rationale EN_: Correct: Shared executive governance converts IT-perceived mandates into business-owned risk decisions with clear accountability.
  - _Rationale ID_: Benar: Tata kelola eksekutif bersama mengubah mandat yang dianggap milik TI menjadi keputusan risiko milik bisnis dengan akuntabilitas jelas.
- [   ] `opt_1`: **EN:** Revoke all existing plant exception authority and route every technical rule violation directly to internal audit. | **ID:** Mencabut seluruh wewenang pengecualian pabrik dan meneruskan setiap pelanggaran aturan teknis langsung ke audit internal.
  - _Rationale EN_: Routing operational friction straight to audit without executive business alignment increases resistance and bypass behavior.
  - _Rationale ID_: Mengalihkan gesekan operasional langsung ke audit tanpa penyelarasan eksekutif bisnis justru memperbesar resistensi dan upaya menghindar.
- [   ] `opt_2`: **EN:** Rewrite policies using technical firewall configuration syntax so engineers enforce controls without plant input. | **ID:** Menulis ulang kebijakan memakai sintaks konfigurasi firewall teknis agar insinyur menegakkan kontrol tanpa masukan pabrik.
  - _Rationale EN_: Embedding low-level technical syntax into enterprise policy worsens business disconnect and ignores operational constraints.
  - _Rationale ID_: Memasukkan sintaks teknis rinci ke kebijakan korporat memperparah jarak dengan bisnis dan mengabaikan kendala operasional.
- [   ] `opt_3`: **EN:** Convert plant baselines into voluntary guides managed locally by supervisors. | **ID:** Mengubah baseline pabrik menjadi panduan sukarela yang dikelola lokal.
  - _Rationale EN_: Downgrading mandatory baselines to voluntary guidelines weakens assurance and leaves material risk unmanaged.
  - _Rationale ID_: Menurunkan baseline wajib menjadi panduan sukarela melemahkan kepastian kontrol dan membiarkan risiko material tidak terkelola.

- **Explanation (EN)**: An information security steering committee unites business, legal, risk, and technology leaders to approve strategy, resolve competing priorities, and govern policy exceptions transparently.
- **Explanation (ID)**: Komite pengarah keamanan informasi menyatukan pimpinan bisnis, hukum, risiko, dan teknologi untuk menyetujui strategi, menyelesaikan prioritas yang bersaing, dan menata kelola pengecualian kebijakan secara transparan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0003 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: Before a quarterly audit committee briefing, an Information Security Manager separates metrics into outcome, process, and early-warning categories. Which metric functions as a Key Risk Indicator (KRI) rather than a KPI or KGI?
- **ID Stem**: Menjelang paparan komite audit kuartalan, Manajer Keamanan Informasi memisahkan metrik ke kategori hasil, proses, dan peringatan dini. Metrik mana yang berfungsi sebagai Key Risk Indicator (KRI) alih-alih KPI atau KGI?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.OV — Oversight & Performance Measurement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Total count of awareness workshops delivered to branch managers in Q2. | **ID:** Jumlah total lokakarya kesadaran yang diadakan untuk manajer cabang.
  - _Rationale EN_: Workshop delivery count is an activity output KPI that says little about changing threat exposure.
  - _Rationale ID_: Jumlah lokakarya adalah KPI keluaran aktivitas yang belum menunjukkan perubahan tingkat paparan risiko.
- [KEY] `opt_1`: **EN:** Share of public payment APIs with unpatched critical flaws past 14 days. | **ID:** Porsi API pembayaran publik dengan celah kritis belum ditambal lewat 14 hari.
  - _Rationale EN_: Correct: Aging unpatched critical vulnerabilities on exposed assets warn of rising likelihood of compromise against risk tolerance.
  - _Rationale ID_: Benar: Kerentanan kritis yang menumpuk belum ditambal pada aset publik memberi sinyal dini meningkatnya peluang kompromi terhadap toleransi risiko.
- [   ] `opt_2`: **EN:** Average hours required by Tier-1 analysts to close routine endpoint phishing tickets each month. | **ID:** Rata-rata jam yang dibutuhkan analis Tier-1 untuk menutup tiket phishing endpoint rutin setiap bulan.
  - _Rationale EN_: Ticket closure speed measures operational workflow efficiency (KPI), not rising exposure against risk appetite.
  - _Rationale ID_: Kecepatan penutupan tiket mengukur efisiensi proses operasional (KPI), bukan peningkatan paparan terhadap selera risiko.
- [   ] `opt_3`: **EN:** Achievement of zero material customer-data regulatory sanctions across the fiscal year. | **ID:** Pencapaian nol sanksi regulasi material terkait data nasabah sepanjang tahun fiskal.
  - _Rationale EN_: Attaining an overarching compliance outcome reflects a lagging business goal (KGI), not a forward-looking risk indicator.
  - _Rationale ID_: Pencapaian hasil kepatuhan menyeluruh mencerminkan sasaran bisnis tertinggal (KGI), bukan indikator risiko ke depan.

- **Explanation (EN)**: KRIs act as early-warning thresholds tied to risk appetite (such as overdue critical exposures on public assets), whereas KPIs track process execution and KGIs confirm whether strategic business objectives were achieved.
- **Explanation (ID)**: KRI berfungsi sebagai ambang peringatan dini yang terkait selera risiko (seperti paparan kritis yang terlambat ditangani), sedangkan KPI memantau efisiensi proses dan KGI memverifikasi pencapaian sasaran strategis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0004 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: A core billing platform has an Asset Value (AV) of $1,200,000. A credential-stuffing breach carries an Exposure Factor (EF) of 25% and an ARO of 0.40 before controls. Implementing phishing-resistant MFA costs $45,000 annually and reduces ARO to 0.05. What is the Return on Security Investment (ROSI)?
- **ID Stem**: Sebuah platform penagihan inti memiliki Asset Value (AV) $1.200.000. Pelanggaran credential-stuffing memiliki Exposure Factor (EF) 25% dan ARO 0,40 sebelum kontrol. Penerapan MFA tahan-phishing berbiaya $45.000 per tahun dan menurunkan ARO menjadi 0,05. Berapa Return on Security Investment (ROSI)?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Evaluation & Cost-Benefit Treatment Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 166.7% annual return | **ID:** Imbal hasil tahunan 166,7%
  - _Rationale EN_: Uses ALE_before ($120,000) instead of risk reduction ($105,000) minus cost ($45,000), ignoring residual risk ($15,000).
  - _Rationale ID_: Memakai ALE_awal ($120.000) alih-alih pengurangan risiko ($105.000) dikurangi biaya, sehingga mengabaikan risiko residual ($15.000).
- [   ] `opt_1`: **EN:** 57.1% annual return | **ID:** Imbal hasil tahunan 57,1%
  - _Rationale EN_: Divides net savings ($60,000) by gross risk reduction ($105,000) instead of dividing by annual control cost ($45,000).
  - _Rationale ID_: Membagi penghematan bersih ($60.000) dengan pengurangan risiko bruto ($105.000) alih-alih biaya kontrol tahunan ($45.000).
- [KEY] `opt_2`: **EN:** 133.3% return on investment | **ID:** Imbal hasil investasi 133,3%
  - _Rationale EN_: Correct: SLE = $300k; ALE_before = $120k; ALE_after = $15k; Risk Reduction = $105k; ROSI = ($105k - $45k) / $45k = 1.333 (133.3%).
  - _Rationale ID_: Benar: SLE = $300 rb; ALE_awal = $120 rb; ALE_akhir = $15 rb; Pengurangan Risiko = $105 rb; ROSI = ($105 rb - $45 rb) / $45 rb = 133,3%.
- [   ] `opt_3`: **EN:** 233.3% annual return | **ID:** Imbal hasil tahunan 233,3%
  - _Rationale EN_: Divides gross risk reduction ($105,000) by $45,000 without subtracting the $45,000 annual control cost in the numerator.
  - _Rationale ID_: Membagi pengurangan risiko bruto ($105.000) dengan $45.000 tanpa mengurangkan biaya kontrol tahunan $45.000 pada pembilang.

- **Explanation (EN)**: SLE = $1,200,000 × 0.25 = $300,000. ALE_before = $300,000 × 0.40 = $120,000. ALE_after = $300,000 × 0.05 = $15,000. Annualized risk reduction = $105,000. ROSI = ($105,000 − $45,000) / $45,000 = 1.333 or 133.3%.
- **Explanation (ID)**: SLE = $1.200.000 × 0,25 = $300.000. ALE_awal = $300.000 × 0,40 = $120.000. ALE_akhir = $300.000 × 0,05 = $15.000. Pengurangan risiko = $105.000. ROSI = ($105.000 − $45.000) / $45.000 = 133,3%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0005 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: Prior to a product launch, a divisional vice president asks the Information Security Manager to sign a formal acceptance form for delaying database encryption for six months to meet revenue targets. How should the security manager respond?
- **ID Stem**: Menjelang peluncuran produk, seorang wakil presiden divisi meminta Manajer Keamanan Informasi menandatangani formulir penerimaan risiko untuk menunda enkripsi basis data selama enam bulan demi target pendapatan. Bagaimana manajer keamanan seharusnya merespons?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Ownership & Risk Acceptance Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Co-sign the acceptance form alongside the IT operations lead to expedite the scheduled commercial launch. | **ID:** Ikut menandatangani formulir penerimaan bersama pimpinan operasi TI agar peluncuran komersial berjalan tepat waktu.
  - _Rationale EN_: Security signing off on business risk creates a conflict of interest and misplaces operational accountability.
  - _Rationale ID_: Penandatanganan penerimaan risiko bisnis oleh keamanan menimbulkan konflik kepentingan dan mengaburkan akuntabilitas operasional.
- [   ] `opt_1`: **EN:** Reject the launch unilaterally and revoke production deployment credentials until encryption is finished. | **ID:** Menolak peluncuran secara sepihak dan mencabut kredensial deployment produksi sampai enkripsi selesai.
  - _Rationale EN_: Unilateral blocking bypasses risk governance when senior business leadership may formally accept time-bound residual risk with compensating controls.
  - _Rationale ID_: Pemblokiran sepihak mengabaikan tata kelola risiko saat pimpinan bisnis dapat menandatangani penerimaan risiko berbatas waktu dengan kontrol kompensasi.
- [   ] `opt_2`: **EN:** Log the unencrypted feed as an informational audit note and defer formal ownership until the next annual cycle. | **ID:** Mencatat feed tanpa enkripsi sebagai catatan audit informasional dan menunda kepemilikan formal hingga siklus tahunan berikutnya.
  - _Rationale EN_: Leaving material unencrypted exposure without formal risk acceptance leaves accountability undefined.
  - _Rationale ID_: Membiarkan paparan data tanpa enkripsi tanpa persetujuan formal membuat akuntabilitas risiko menjadi kabur.
- [KEY] `opt_3`: **EN:** Document the residual exposure and require the accountable business executive to sign the risk acceptance. | **ID:** Mendokumentasikan paparan residual dan mewajibkan eksekutif bisnis yang berwenang menandatangani penerimaan risiko tersebut.
  - _Rationale EN_: Correct: Risk acceptance belongs to the accountable business risk owner, while security quantifies the impact and verifies compensating controls.
  - _Rationale ID_: Benar: Penerimaan risiko berada pada pemilik risiko bisnis yang berwenang, sedangkan tim keamanan mengkuantifikasi dampak dan memverifikasi kontrol kompensasi.

- **Explanation (EN)**: Per ISO 31000 and NIST CSF 2.0 GV.RM, risk owners—senior business executives with authority over the asset and budget—hold accountability for accepting residual risk, informed by security risk analysis.
- **Explanation (ID)**: Menurut ISO 31000 dan NIST CSF 2.0 GV.RM, pemilik risiko—eksekutif bisnis yang menguasai aset dan anggaran—memegang akuntabilitas menerima risiko residual berdasarkan analisis risiko keamanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0006 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: An enterprise sets a KRI red threshold requiring escalation if more than 8% of active third-party vendor accounts lack quarterly manager recertification. An audit of 450 vendor accounts reveals 387 are certified on time while 63 remain overdue. What is the overdue rate and required governance action?
- **ID Stem**: Sebuah perusahaan menetapkan ambang merah KRI yang mewajibkan eskalasi jika lebih dari 8% akun vendor pihak ketiga yang aktif belum disertifikasi ulang secara kuartalan. Audit atas 450 akun vendor menunjukkan 387 tersertifikasi tepat waktu sementara 63 terlambat. Berapa tingkat keterlambatan dan tindakan tata kelola yang diperlukan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.RM-02 & GV.OV-02 — Risk Appetite Thresholds & Oversight | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 14.0% overdue; trigger formal KRI breach escalation to the Risk Committee. | **ID:** 14,0% terlambat; memicu eskalasi pelanggaran KRI resmi ke Komite Risiko.
  - _Rationale EN_: Correct: 63 / 450 = 14.0%, which exceeds the 8% tolerance threshold and requires formal governance escalation.
  - _Rationale ID_: Benar: 63 / 450 = 14,0%, melampaui batas toleransi 8% sehingga wajib memicu eskalasi tata kelola resmi ke Komite Risiko.
- [   ] `opt_1`: **EN:** 8.6% overdue; retain inside routine IAM backlog without committee reporting. | **ID:** 8,6% terlambat; simpan di backlog IAM rutin tanpa pelaporan ke komite.
  - _Rationale EN_: 63 / 450 equals 14.0%, not 8.6%; even 8.6% would breach an 8% threshold.
  - _Rationale ID_: 63 / 450 sama dengan 14,0%, bukan 8,6%; lagi pula 8,6% tetap melampaui ambang 8%.
- [   ] `opt_2`: **EN:** 16.3% overdue; suspend every third-party integration across production immediately. | **ID:** 16,3% terlambat; hentikan seluruh integrasi pihak ketiga di produksi seketika.
  - _Rationale EN_: Divides 63 by 387 (16.3%) instead of total 450 accounts, and recommends disruptive shutdown over risk-committee remediation.
  - _Rationale ID_: Membagi 63 dengan 387 (16,3%) alih-alih total 450 akun, serta memilih penghentian total yang mengganggu bisnis.
- [   ] `opt_3`: **EN:** 7.1% overdue; remain within tolerance until next quarter review cycle. | **ID:** 7,1% terlambat; tetap berada dalam batas toleransi hingga tinjauan kuartal berikutnya.
  - _Rationale EN_: Miscalculates the overdue share below 8%; 63 out of 450 is 14.0%.
  - _Rationale ID_: Salah menghitung rasio keterlambatan di bawah 8%; 63 dari 450 adalah 14,0%.

- **Explanation (EN)**: Overdue percentage = 63 / 450 = 0.14 = 14.0%. Because 14.0% exceeds the board-approved 8% KRI red threshold, the security manager must escalate to the Risk Committee and drive overdue recertification.
- **Explanation (ID)**: Persentase keterlambatan = 63 / 450 = 14,0%. Karena melampaui ambang merah KRI sebesar 8%, manajer keamanan wajib melakukan eskalasi ke Komite Risiko dan menuntaskan sertifikasi ulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0007 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: Legal and security reviews show a proposed retail facial-recognition kiosk generates minimal revenue while introducing severe statutory privacy fines and class-action exposure that cyber insurers explicitly exclude. Which risk treatment option best aligns with enterprise governance?
- **ID Stem**: Tinjauan hukum dan keamanan menunjukkan kios pengenalan wajah ritel yang diusulkan menghasilkan pendapatan minim namun memicu denda privasi berat serta gugatan hukum yang dikecualikan oleh asuransi siber. Opsi penanganan risiko mana yang paling selaras dengan tata kelola perusahaan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment — Selecting Risk Response Options | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mitigate the risk solely by shortening kiosk screen timeout to 15 seconds between visitors. | **ID:** Memitigasi risiko semata dengan mempersingkat batas waktu layar kios menjadi 15 detik antar pengunjung.
  - _Rationale EN_: UI timeout does not address unlawful biometric collection or statutory penalty exposure.
  - _Rationale ID_: Batas waktu layar tidak mengatasi pelanggaran pengumpulan data biometrik maupun paparan denda regulasi.
- [KEY] `opt_1`: **EN:** Cancel the biometric kiosk feature and deploy non-biometric check-in workflows. | **ID:** Membatalkan fitur kios biometrik dan menerapkan alur check-in non-biometrik.
  - _Rationale EN_: Correct: Risk avoidance is warranted when exposure far outweighs business value and neither mitigation nor transfer makes the activity viable.
  - _Rationale ID_: Benar: Penghindaran risiko tepat ketika paparan jauh melampaui nilai bisnis dan mitigasi maupun transfer tidak membuat inisiatif layak dijalankan.
- [   ] `opt_2`: **EN:** Transfer the risk by adding an indemnity clause into store signage displayed to retail shoppers. | **ID:** Mentransfer risiko dengan menambahkan klausul pelepasan tanggung jawab pada papan toko bagi pembeli.
  - _Rationale EN_: Storefront disclaimers cannot lawfully transfer statutory privacy penalties or replace insurance coverage.
  - _Rationale ID_: Pemberitahuan di toko tidak dapat secara sah mengalihkan sanksi privasi hukum maupun menggantikan asuransi.
- [   ] `opt_3`: **EN:** Accept residual risk at the branch manager level to hit the launch date. | **ID:** Menerima risiko residual di tingkat manajer cabang demi tanggal rilis.
  - _Rationale EN_: Branch managers lack authority to accept enterprise-threatening statutory liability exceeding corporate risk appetite.
  - _Rationale ID_: Manajer cabang tidak berwenang menerima liabilitas hukum tingkat korporat yang melampaui selera risiko perusahaan.

- **Explanation (EN)**: When inherent risk exceeds appetite, insurance excludes the peril, and business value is low, Risk Avoidance—discontinuing or redesigning the initiative without the hazardous element—is the sound governance choice.
- **Explanation (ID)**: Ketika risiko inheren melampaui selera risiko, asuransi mengecualikan risiko tersebut, dan nilai bisnis rendah, Penghindaran Risiko dengan menghentikan fitur berisiko merupakan pilihan tata kelola terbaik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0008 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: Hospital radiology equipment runs a vendor-locked operating system that breaks if standard endpoint protection agents are installed, violating corporate policy. What should the security governance team require before allowing clinical operation?
- **ID Stem**: Peralatan radiologi rumah sakit menjalankan sistem operasi terkunci vendor yang rusak jika agen proteksi endpoint standar dipasang, sehingga melanggar kebijakan korporat. Apa yang harus diwajibkan tim tata kelola keamanan sebelum mengizinkan operasional klinis?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: PM-9 & PL-2 — Risk Management Strategy & System Security Plan Exceptions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Removal of the endpoint protection standard from enterprise policy across all clinical workstations. | **ID:** Penghapusan standar proteksi endpoint dari kebijakan korporat untuk seluruh stasiun kerja klinis.
  - _Rationale EN_: Weakening enterprise standards for general workstations exposes the whole network because of one specialized device.
  - _Rationale ID_: Melemahkan standar perusahaan bagi semua stasiun kerja membuka risiko luas hanya demi satu perangkat khusus.
- [   ] `opt_1`: **EN:** Decommission the scanner unit immediately until a rewritten OS ships. | **ID:** Menonaktifkan unit pemindai seketika hingga OS baru tersedia.
  - _Rationale EN_: Halting patient care when effective compensating network controls exist violates balanced risk management.
  - _Rationale ID_: Menghentikan layanan pasien padahal kontrol kompensasi jaringan tersedia bertentangan dengan manajemen risiko yang seimbang.
- [KEY] `opt_2`: **EN:** Issue a formal time-bound exception with VLAN isolation, ACLs, and clinical sign-off. | **ID:** Menerbitkan pengecualian resmi berbatas waktu dengan isolasi VLAN, ACL, dan persetujuan klinis.
  - _Rationale EN_: Correct: Time-bound exceptions with compensating controls, scheduled re-evaluation, and accountable owner approval preserve risk governance.
  - _Rationale ID_: Benar: Pengecualian berbatas waktu dengan kontrol kompensasi, peninjauan berkala, dan persetujuan pemilik risiko menjaga tata kelola risiko.
- [   ] `opt_3`: **EN:** A permanent policy exemption granted verbally by the radiology vendor technician during installation. | **ID:** Pengecualian kebijakan permanen yang diberikan secara lisan oleh teknisi vendor radiologi saat instalasi.
  - _Rationale EN_: Verbal and permanent exemptions remove visibility, accountability, and remediation tracking.
  - _Rationale ID_: Pengecualian lisan dan permanen menghilangkan visibilitas, akuntabilitas, dan pemantauan perbaikan.

- **Explanation (EN)**: Per NIST SP 800-53 and CSF 2.0, valid security exceptions are never indefinite; they document the gap, implement compensating controls (such as micro-segmentation), secure risk-owner approval, and enforce expiration/review dates.
- **Explanation (ID)**: Berdasarkan NIST SP 800-53 dan CSF 2.0, pengecualian kebijakan tidak boleh tanpa batas waktu; harus mencatat celah, menerapkan kontrol kompensasi, mendapat persetujuan pemilik risiko, dan memiliki tanggal kedaluwarsa.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0009 — governance_risk | L4 (Evaluate / short_case)

- **EN Stem**: Shortlisted to process payroll for 18,000 employees, a cloud SaaS finalist declines to share a SOC 2 Type II report or accept breach-notification timelines, offering only a self-completed questionnaire and marketing security brochure. Which governance recommendation should the security manager present to procurement?
- **ID Stem**: Terpilih sebagai finalis pemroses penggajian 18.000 karyawan, penyedia SaaS cloud menolak membagikan laporan SOC 2 Type II atau menyepakati tenggat notifikasi insiden, dan hanya memberi kuesioner mandiri serta brosur keamanan. Rekomendasi tata kelola mana yang harus disampaikan manajer keamanan kepada tim pengadaan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.SC — Cybersecurity Supply Chain Risk Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Accept the marketing brochure for year one and schedule an informal security call after contract signature. | **ID:** Menerima brosur pemasaran untuk tahun pertama dan menjadwalkan panggilan keamanan informal setelah kontrak ditandatangani.
  - _Rationale EN_: Deferring assurance until after signing forfeits contractual leverage and exposes employee PII from day one.
  - _Rationale ID_: Menunda kepastian hingga pasca-penandatanganan menghilangkan daya tawar kontrak dan memaparkan PII sejak hari pertama.
- [   ] `opt_1`: **EN:** Onboard the SaaS tool immediately while restricting HR administrators to using corporate VPN tunnels. | **ID:** Segera memakai alat SaaS tersebut sambil membatasi admin HR untuk mengaksesnya hanya lewat terowongan VPN korporat.
  - _Rationale EN_: VPN tunnels protect transit from corporate laptops but do nothing to assure server-side SaaS controls or breach reporting.
  - _Rationale ID_: Terowongan VPN melindungi transmisi dari laptop namun tidak menjamin kontrol sisi server SaaS atau pelaporan insiden.
- [   ] `opt_2`: **EN:** Buy extra cyber insurance so vendor security reviews become optional. | **ID:** Membeli polis asuransi siber tambahan sehingga tinjauan vendor tak perlu.
  - _Rationale EN_: Insurance never replaces statutory due diligence or third-party governance over payroll PII.
  - _Rationale ID_: Asuransi tidak pernah menggantikan uji tuntas hukum maupun tata kelola pihak ketiga atas data gaji karyawan.
- [KEY] `opt_3`: **EN:** Require independent audit proof, binding breach SLAs, and audit rights—or disqualify the vendor. | **ID:** Mewajibkan bukti audit independen, SLA notifikasi insiden mengikat, dan hak audit—atau diskualifikasi.
  - _Rationale EN_: Correct: Self-attestation is insufficient for high-impact PII processors; contractual assurance and independent evidence are mandatory before onboarding.
  - _Rationale ID_: Benar: Klaim mandiri tidak memadai bagi pemroses PII berdampak tinggi; bukti audit independen dan SLA kontraktual wajib sebelum onboarding.

- **Explanation (EN)**: NIST CSF 2.0 GV.SC (Cybersecurity Supply Chain Risk Management) mandates establishing supplier risk criteria, independent verification (e.g., SOC 2 Type II), and binding incident notification SLAs prior to integration.
- **Explanation (ID)**: NIST CSF 2.0 GV.SC mewajibkan penetapan kriteria risiko pemasok, verifikasi independen (seperti SOC 2 Type II), serta SLA notifikasi insiden yang mengikat sebelum integrasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0010 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: An online brokerage loses $60,000 per hour during trading outages, and historical disruptions occur at ARO = 0.50 (once every 2 years). Option X (cold standby) incurs a 12-hour outage and costs $80,000/year. Option Y (warm standby) incurs a 2-hour outage and costs $260,000/year. Which option yields the lower total expected annual cost?
- **ID Stem**: Sebuah pialang daring merugi $60.000 per jam saat gangguan perdagangan, dan gangguan historis terjadi pada ARO = 0,50 (sekali tiap 2 tahun). Opsi X (cold standby) menimbulkan jeda 12 jam dan berbiaya $80.000/tahun. Opsi Y (warm standby) menimbulkan jeda 2 jam dan berbiaya $260.000/tahun. Opsi mana yang menghasilkan total biaya tahunan ekspektasian lebih rendah?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment — Cost-Benefit Comparison of Resilience Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Option Y ($320,000 total expected annual cost vs $440,000 for Option X). | **ID:** Opsi Y ($320.000 biaya tahunan ekspektasian dibanding $440.000 Opsi X).
  - _Rationale EN_: Correct: Option X = ($60k × 12 × 0.5) + $80k = $360k + $80k = $440k. Option Y = ($60k × 2 × 0.5) + $260k = $60k + $260k = $320k.
  - _Rationale ID_: Benar: Opsi X = ($60 rb × 12 × 0,5) + $80 rb = $440 rb. Opsi Y = ($60 rb × 2 × 0,5) + $260 rb = $320 rb.
- [   ] `opt_1`: **EN:** Option X ($260,000 total expected annual cost vs $320,000 for Option Y). | **ID:** Opsi X (total biaya tahunan ekspektasian $260.000 dibanding $320.000 pada Opsi Y).
  - _Rationale EN_: Understates Option X outage loss by multiplying $60,000 × 6 hours × 0.5 = $180,000 instead of 12 hours.
  - _Rationale ID_: Meremehkan kerugian gangguan Opsi X karena hanya menghitung 6 jam alih-alih 12 jam.
- [   ] `opt_2`: **EN:** Option X ($440,000 total expected annual cost vs $500,000 for Option Y). | **ID:** Opsi X ($440.000 biaya tahunan ekspektasian dibanding $500.000 Opsi Y).
  - _Rationale EN_: Miscalculates Option Y outage loss without multiplying by ARO = 0.50 ($120k instead of $60k) and overstates DR cost.
  - _Rationale ID_: Salah menghitung kerugian Opsi Y tanpa dikalikan ARO 0,50 serta melebihkan biaya DR.
- [   ] `opt_3`: **EN:** Both options produce equal expected annual cost of $380,000. | **ID:** Kedua opsi menghasilkan total biaya tahunan ekspektasian yang sama sebesar $380.000.
  - _Rationale EN_: Fails to compute Option X ($440,000) and Option Y ($320,000) accurately.
  - _Rationale ID_: Gagal menghitung biaya Opsi X ($440.000) dan Opsi Y ($320.000) dengan benar.

- **Explanation (EN)**: Option X total annual expected cost = ($60,000 × 12 × 0.50) + $80,000 = $360,000 + $80,000 = $440,000. Option Y = ($60,000 × 2 × 0.50) + $260,000 = $60,000 + $260,000 = $320,000. Option Y saves $120,000/year in expected total cost.
- **Explanation (ID)**: Total biaya tahunan ekspektasian Opsi X = ($60.000 × 12 × 0,50) + $80.000 = $440.000. Opsi Y = ($60.000 × 2 × 0,50) + $260.000 = $320.000. Opsi Y menghemat $120.000/tahun.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0011 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: After an annual statutory exam, external auditors deliver 28 findings ranging from missing log-retention headers on test servers to unauthenticated production API endpoints exposing customer tax IDs. How should the Information Security Manager govern remediation sequencing?
- **ID Stem**: Setelah pemeriksaan tahunan resmi, auditor eksternal menyerahkan 28 temuan mulai dari kurangnya header retensi log pada server uji hingga endpoint API produksi tanpa autentikasi yang memaparkan NPWP pelanggan. Bagaimana Manajer Keamanan Informasi harus menata kelola urutan perbaikannya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CA-5 — Plan of Action and Milestones (POA&M) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assign all 28 findings equally to the SOC team with a uniform 90-day remediation deadline across environments. | **ID:** Menugaskan seluruh 28 temuan secara merata kepada tim SOC dengan batas waktu seragam 90 hari di semua lingkungan.
  - _Rationale EN_: SOC analysts do not own application code fixes, and a 90-day delay on exposed tax IDs is unacceptable.
  - _Rationale ID_: Analis SOC bukan pemilik perbaikan kode aplikasi, dan penundaan 90 hari atas paparan NPWP tidak dapat diterima.
- [KEY] `opt_1`: **EN:** Rank findings by residual business impact and exploitability, assigning owners to high-risk items first. | **ID:** Mengurutkan temuan menurut dampak bisnis dan eksploitabilitas, lalu menugaskan pemilik pada risiko tinggi.
  - _Rationale EN_: Correct: Risk-based remediation targets critical customer-data and statutory exposures first with accountable ownership and tracked milestones.
  - _Rationale ID_: Benar: Perbaikan berbasis risiko mendahulukan paparan data pelanggan kritis dan regulasi dengan akuntabilitas pemilik serta target terukur.
- [   ] `opt_2`: **EN:** Resolve the 20 quickest low-severity documentation findings first so closure metrics reach 70% before the next board meeting. | **ID:** Menyelesaikan 20 temuan dokumentasi ringan tercepat terlebih dahulu agar metrik penutupan mencapai 70% sebelum rapat dewan berikutnya.
  - _Rationale EN_: Optimizing raw closure counts leaves severe unauthenticated production tax-ID exposure open.
  - _Rationale ID_: Mengejar persentase penutupan jumlah temuan membiarkan celah produksi berisiko tinggi tetap terbuka.
- [   ] `opt_3`: **EN:** Ask auditors to downgrade the API finding since no breach occurred. | **ID:** Meminta auditor menurunkan peringkat temuan API karena tiada kebocoran.
  - _Rationale EN_: Absence of an observed breach does not eliminate high inherent vulnerability or statutory risk.
  - _Rationale ID_: Tidak adanya insiden selama masa audit tidak menghapus kerentanan inheren maupun kewajiban kepatuhan.

- **Explanation (EN)**: Effective audit governance anchors corrective action plans (CAPs) to risk severity, compensating controls during remediation, and accountable business/engineering owners rather than vanity closure percentages.
- **Explanation (ID)**: Tata kelola audit yang efektif menambatkan rencana tindak lanjut pada tingkat keparahan risiko, kontrol kompensasi sementara, serta pemilik bisnis/rekayasa yang akuntabel, bukan persentase penutupan semu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0012 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: During annual budgeting, the CFO questions a $900,000 security capital request because the slide deck lists technical tools like SOAR and micro-segmentation without explaining business outcomes. Which revision most effectively supports executive funding approval?
- **ID Stem**: Saat penyusunan anggaran tahunan, CFO mempertanyakan pengajuan modal keamanan $900.000 karena presentasi hanya mencantumkan perangkat teknis seperti SOAR dan segmentasi mikro tanpa menjelaskan hasil bisnis. Revisi mana yang paling efektif mendukung persetujuan pendanaan eksekutif?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.OC-05 & GV.RM-03 — Resource Prioritization & Risk Communication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cite high-profile breaches at unrelated foreign corporations to warn the board of imminent existential collapse. | **ID:** Mengutip kebocoran besar di perusahaan asing yang tidak terkait untuk memperingatkan dewan soal kehancuran mendadak.
  - _Rationale EN_: Fear-based rhetoric without organization-specific risk analysis undermines credibility with financial executives.
  - _Rationale ID_: Retorika ketakutan tanpa analisis risiko spesifik organisasi mengurangi kredibilitas di hadapan eksekutif keuangan.
- [   ] `opt_1`: **EN:** Split the $900,000 request into nine sub-$100,000 purchases routed through department expense lines to skip CFO review. | **ID:** Memecah pengajuan $900.000 menjadi sembilan pembelian di bawah $100.000 lewat pos biaya departemen agar lolos tinjauan CFO.
  - _Rationale EN_: Splitting purchases to evade capital governance violates procurement controls and destroys executive trust.
  - _Rationale ID_: Memecah pengadaan untuk menghindari pengawasan anggaran melanggar tata kelola dan merusak kepercayaan eksekutif.
- [KEY] `opt_2`: **EN:** Tie each capital investment to quantified risk reduction, regulatory compliance continuity, and revenue. | **ID:** Mengaitkan tiap investasi modal ke pengurangan risiko terukur, kepatuhan regulasi, dan pendapatan.
  - _Rationale EN_: Correct: Framing security spend in terms of risk appetite, financial exposure reduction, and business continuity equips executives to weigh trade-offs.
  - _Rationale ID_: Benar: Membingkai belanja keamanan dalam pengurangan paparan finansial, kepatuhan, dan kelangsungan layanan memudahkan eksekutif menimbang prioritas.
- [   ] `opt_3`: **EN:** Expand the technical appendix with packet-capture benchmarks and vendor Gartner quadrant rankings for every tool. | **ID:** Memperluas lampiran teknis dengan tolok ukur tangkapan paket dan peringkat kuadran Gartner vendor untuk setiap perangkat.
  - _Rationale EN_: More technical product comparisons do not answer the CFO question on enterprise financial return and risk reduction.
  - _Rationale ID_: Menambah detail teknis produk tidak menjawab pertanyaan CFO mengenai nilai finansial dan pengurangan risiko korporat.

- **Explanation (EN)**: Security governance translates technical safeguards into business risk-reduction cases: quantified loss avoidance, compliance continuity, and alignment with strategic enterprise initiatives.
- **Explanation (ID)**: Tata kelola keamanan menerjemahkan kontrol teknis menjadi kasus bisnis pengurangan risiko: penghindaran kerugian terukur, keberlanjutan kepatuhan, dan dukungan terhadap inisiatif strategis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0013 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: An insurance firm records 99% completion on annual cybersecurity slides, yet two finance clerks recently approved fraudulent vendor bank changes via email. Which metric overhaul best reflects true security awareness program effectiveness?
- **ID Stem**: Sebuah perusahaan asuransi mencatat tingkat penyelesaian 99% pada materi e-learning keamanan tahunan, namun dua staf keuangan baru saja menyetujui perubahan rekening vendor palsu lewat surel. Pembaruan metrik mana yang paling mencerminkan efektivitas nyata program kesadaran keamanan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AT-2 & AT-3 — Role-Based Literacy and Training Effectiveness | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Double the annual e-learning video length and require a 95% score on generic password-hygiene quizzes. | **ID:** Menggandakan durasi video e-learning tahunan dan mewajibkan skor 95% pada kuis kebersihan kata sandi umum.
  - _Rationale EN_: Longer generic modules increase fatigue without fixing finance-specific business email compromise behaviors.
  - _Rationale ID_: Modul umum yang lebih panjang memicu kejenuhan tanpa memperbaiki perilaku verifikasi pada kasus penipuan transfer.
- [   ] `opt_1`: **EN:** Publish a monthly leaderboard naming individual clerks who failed simulated phishing drills to deter mistakes. | **ID:** Menerbitkan papan peringkat bulanan berisi nama staf yang gagal simulasi phishing untuk memberi efek jera.
  - _Rationale EN_: Public shaming discourages employees from promptly reporting real suspicious emails, worsening detection time.
  - _Rationale ID_: Mempermalukan pegawai membuat staf takut melapor cepat saat menghadapi surel mencurigakan, sehingga memperburuk deteksi.
- [   ] `opt_2`: **EN:** Replace human awareness training entirely with stricter spam filters. | **ID:** Mengganti pelatihan kesadaran manusia sepenuhnya dengan filter spam ketat.
  - _Rationale EN_: Technical filters cannot catch every social-engineering pretext or replace human verification controls.
  - _Rationale ID_: Filter teknis tidak mampu menyaring seluruh rekayasa sosial maupun menggantikan kontrol verifikasi manusia.
- [KEY] `opt_3`: **EN:** Measure role-based phishing reporting speed and adherence to out-of-band wire callbacks. | **ID:** Mengukur kecepatan pelaporan phishing per peran dan kepatuhan verifikasi transfer.
  - _Rationale EN_: Correct: Behavioral outcomes and verification adherence measure actual human risk reduction in high-risk roles.
  - _Rationale ID_: Benar: Hasil perilaku dan kepatuhan verifikasi mengukur penurunan risiko manusia secara nyata pada peran berisiko tinggi.

- **Explanation (EN)**: Effective human-risk governance pairs role-tailored training (e.g., finance out-of-band callback rules) with behavioral metrics such as phishing reporting speed and verification compliance, rather than attendance counts alone.
- **Explanation (ID)**: Tata kelola risiko manusia yang efektif memadukan pelatihan berbasis peran dengan metrik perilaku—seperti kecepatan pelaporan phishing dan kepatuhan verifikasi—alih-alih sekadar persentase kehadiran.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0014 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: Three weeks before go-live, a business unit invites security to inspect a newly built customer portal that stores unencrypted attachments in public object buckets. What governance change prevents this recurring late-stage friction?
- **ID Stem**: Tiga minggu menjelang peluncuran, sebuah unit bisnis mengundang tim keamanan untuk memeriksa portal pelanggan baru yang menyimpan lampiran tanpa enkripsi di bucket objek publik. Perubahan tata kelola apa yang mencegah gesekan tahap akhir seperti ini terulang?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.OC & PR.PS — Platform Security in System Lifecycle | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Mandate security architecture review gates during initiation and procurement prior to funding. | **ID:** Mewajibkan gerbang tinjauan arsitektur keamanan saat inisiasi dan pengadaan sebelum dana cair.
  - _Rationale EN_: Correct: Placing architecture checkpoints at initiation and procurement aligns security requirements with design before rework becomes costly.
  - _Rationale ID_: Benar: Menempatkan titik periksa arsitektur pada inisiasi dan pengadaan memastikan kebutuhan keamanan masuk ke desain sebelum biaya perbaikan membengkak.
- [   ] `opt_1`: **EN:** Instruct penetration testers to scan every portal 48 hours prior to marketing launch without design involvement. | **ID:** Meminta penguji penetrasi memindai setiap portal 48 jam sebelum peluncuran pemasaran tanpa keterlibatan desain.
  - _Rationale EN_: Last-minute testing detects flaws too late, causing expensive delays or forced risk acceptances.
  - _Rationale ID_: Pengujian mendadak menjelang rilis mendeteksi cacat terlalu terlambat sehingga memicu penundaan mahal atau penerimaan risiko terpaksa.
- [   ] `opt_2`: **EN:** Require project managers to sign a post-launch checklist certifying the portal satisfies corporate standards. | **ID:** Mewajibkan manajer proyek menandatangani daftar periksa pasca-peluncuran yang menyatakan portal memenuhi standar korporat.
  - _Rationale EN_: Post-launch self-attestation detects non-compliance only after customer data is already exposed.
  - _Rationale ID_: Pernyataan mandiri pasca-peluncuran baru menemukan pelanggaran setelah data pelanggan terlanjur terpapar.
- [   ] `opt_3`: **EN:** Centralize all portal builds inside the SOC so business units cannot hire vendors. | **ID:** Memusatkan seluruh pembangunan portal di SOC agar bisnis tak menyewa vendor.
  - _Rationale EN_: Moving software delivery into the SOC destroys segregation of duties and operational scalability.
  - _Rationale ID_: Memindahkan pengembangan aplikasi ke SOC merusak pemisahan tugas dan skalabilitas operasional.

- **Explanation (EN)**: Integrating security architecture checkpoints into capital gating, procurement, and SDLC initiation enforces security-by-design and avoids high-cost late-stage remediation.
- **Explanation (ID)**: Mengintegrasikan gerbang arsitektur keamanan ke persetujuan anggaran, pengadaan, dan inisiasi SDLC memastikan keamanan sejak desain serta menghindari perbaikan mahal di akhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0015 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: Developers at a fintech lender routinely toggle off blocking CI/CD vulnerability checks to hit Friday deployment deadlines, leaving critical dependency flaws in production. Which governance control balances delivery speed with risk assurance?
- **ID Stem**: Pengembang di perusahaan pembiayaan fintech rutin menonaktifkan pemeriksaan kerentanan pemblokir pada CI/CD demi mengejar tenggat rilis Jumat, sehingga celah dependensi kritis lolos ke produksi. Kontrol tata kelola mana yang menyeimbangkan kecepatan rilis dan kepastian risiko?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SA-11 & CM-3 — Developer Testing and Configuration Change Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move production vulnerability budgets into developer performance bonuses. | **ID:** Memindahkan anggaran perbaikan produksi langsung ke bonus tim pengembang.
  - _Rationale EN_: Shifting budgets into bonuses without pipeline enforcement or accountability does not stop vulnerable releases.
  - _Rationale ID_: Mengalihkan anggaran ke bonus tanpa penegakan pipeline dan akuntabilitas tidak mencegah rilis kode rentan.
- [KEY] `opt_1`: **EN:** Block critical exploitable flaws in CI/CD while routing rare overrides through risk-owner sign-off. | **ID:** Memblokir celah kritis di CI/CD sambil menyalurkan pengecualian lewat persetujuan pemilik risiko.
  - _Rationale EN_: Correct: Risk-tiered automated gates avoid blocking trivial noise while ensuring severe flaws require explicit business risk acceptance.
  - _Rationale ID_: Benar: Gerbang otomatis bertingkat risiko tidak menghambat temuan sepele namun memastikan celah berat memerlukan persetujuan eksplisit pemilik risiko.
- [   ] `opt_2`: **EN:** Switch all pipeline scanners to passive warning mode so developers never experience deployment delays. | **ID:** Mengubah seluruh pemindai pipeline ke mode peringatan pasif agar pengembang tidak pernah mengalami penundaan rilis.
  - _Rationale EN_: Passive warnings without enforcement allow critical vulnerabilities to accumulate unchecked in production.
  - _Rationale ID_: Peringatan pasif tanpa penegakan membiarkan kerentanan kritis menumpuk bebas di produksi.
- [   ] `opt_3`: **EN:** Eliminate automated CI/CD scanning in favor of an annual manual code audit conducted by an external firm. | **ID:** Menghapus pemindaian CI/CD otomatis dan menggantinya dengan audit kode manual tahunan oleh firma eksternal.
  - _Rationale EN_: Annual reviews leave biweekly code releases unverified for up to twelve months.
  - _Rationale ID_: Tinjauan tahunan membiarkan rilis kode dua mingguan tanpa verifikasi hingga dua belas bulan.

- **Explanation (EN)**: Secure SDLC governance aligns CI/CD gates with risk severity—blocking critical exploitable flaws automatically, tracking non-critical findings against SLAs, and requiring audited risk-owner sign-off for any temporary override.
- **Explanation (ID)**: Tata kelola SDLC aman menyelaraskan gerbang CI/CD dengan tingkat keparahan risiko: memblokir celah kritis secara otomatis, memantau temuan menengah lewat SLA, dan mewajibkan persetujuan pemilik risiko atas setiap pengecualian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0016 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A global logistics enterprise launches an enterprise data classification program across 140 file shares and cloud buckets. Who holds primary accountability for determining the appropriate classification tier of each dataset?
- **ID Stem**: Sebuah perusahaan logistik global meluncurkan program klasifikasi data di 140 file share dan bucket cloud. Siapa yang memegang akuntabilitas utama untuk menetapkan tingkat klasifikasi yang tepat bagi setiap himpunan data?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: ID.AM & PR.DS — Asset Classification and Accountability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The DLP tool vendor engineers who configure default regular-expression templates. | **ID:** Insinyur vendor alat DLP yang mengonfigurasi templat ekspresi reguler bawaan.
  - _Rationale EN_: Automated DLP rules assist discovery but cannot replace business ownership of classification decisions.
  - _Rationale ID_: Aturan DLP otomatis membantu penemuan namun tidak dapat menggantikan kepemilikan bisnis atas klasifikasi.
- [   ] `opt_1`: **EN:** The internal audit team during its annual compliance sample. | **ID:** Tim audit internal saat pengambilan sampel kepatuhan tahunan.
  - _Rationale EN_: Internal audit provides independent assurance over classification compliance; owning classification would impair independence.
  - _Rationale ID_: Audit internal memberi kepastian independen atas kepatuhan klasifikasi; menjadi pemilik akan merusak independensi audit.
- [KEY] `opt_2`: **EN:** Business data owners accountable for legal sensitivity and impact. | **ID:** Pemilik data bisnis yang bertanggung jawab atas dampak dan regulasi.
  - _Rationale EN_: Correct: Data owners bear governance accountability for classifying data based on sensitivity, legal obligations, and business criticality.
  - _Rationale ID_: Benar: Pemilik data memikul akuntabilitas tata kelola untuk mengklasifikasikan data menurut sensitivitas, kewajiban hukum, dan kekritisan bisnis.
- [   ] `opt_3`: **EN:** The database administrators who manage daily backup schedules and storage capacity. | **ID:** Administrator basis data yang mengelola jadwal pencadangan harian dan kapasitas penyimpanan.
  - _Rationale EN_: DBAs act as data custodians implementing technical safeguards, not business owners defining data sensitivity.
  - _Rationale ID_: DBA berperan sebagai kustodian data yang menjalankan kontrol teknis, bukan pemilik bisnis penentu sensitivitas.

- **Explanation (EN)**: Data classification governance separates business Data Owners (who classify datasets and authorize access) from IT Data Custodians (who enforce encryption, retention, and access technical controls).
- **Explanation (ID)**: Tata kelola klasifikasi data memisahkan Pemilik Data bisnis (yang menetapkan klasifikasi dan akses) dari Kustodian Data TI (yang menerapkan enkripsi, retensi, dan kontrol akses teknis).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0017 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: After migrating customer billing databases to an IaaS cloud provider, an operations director proposes eliminating the internal OS patching and IAM governance team because the provider holds ISO 27001 certification. Why must the security manager challenge this assumption?
- **ID Stem**: Setelah memigrasi basis data penagihan pelanggan ke penyedia cloud IaaS, seorang direktur operasi mengusulkan penghapusan tim penambalan OS dan tata kelola IAM internal karena penyedia memiliki sertifikasi ISO 27001. Mengapa manajer keamanan harus mengoreksi asumsi tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SA-9 & SR-3 — External System Services & Shared Control Boundaries | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** ISO 27001 certification expires automatically whenever a customer deploys relational databases onto virtual machines. | **ID:** Sertifikasi ISO 27001 kedaluwarsa otomatis setiap kali pelanggan memasang basis data relasional pada mesin virtual.
  - _Rationale EN_: Provider certifications remain valid; the gap is misunderstanding the boundary of customer-managed controls.
  - _Rationale ID_: Sertifikasi penyedia tetap berlaku; kekeliruannya terletak pada pemahaman batas kendali milik pelanggan.
- [   ] `opt_1`: **EN:** Cloud providers restrict customer IAM visibility unless the customer purchases a dedicated private data center. | **ID:** Penyedia cloud membatasi visibilitas IAM pelanggan kecuali pelanggan membeli pusat data privat khusus.
  - _Rationale EN_: Customers have full control and duty over IAM configuration in public IaaS.
  - _Rationale ID_: Pelanggan justru memiliki kendali dan kewajiban penuh atas konfigurasi IAM di IaaS publik.
- [   ] `opt_2`: **EN:** Shared responsibility applies strictly to SaaS mail and excludes IaaS servers. | **ID:** Model tanggung jawab bersama hanya berlaku untuk surel SaaS, bukan server IaaS.
  - _Rationale EN_: Shared responsibility governs IaaS, PaaS, and SaaS, with customer control duties highest in IaaS.
  - _Rationale ID_: Tanggung jawab bersama berlaku pada IaaS, PaaS, dan SaaS, dengan porsi kewajiban pelanggan terbesar pada IaaS.
- [KEY] `opt_3`: **EN:** Customer teams retain duty for IaaS guest OS patching, IAM configuration, and data protection. | **ID:** Pelanggan tetap wajib menambal OS tamu IaaS, mengatur konfigurasi IAM, dan melindungi data.
  - _Rationale EN_: Correct: Cloud certifications cover provider-managed physical and hypervisor layers, while customer OS, IAM, and data governance remain internal duties.
  - _Rationale ID_: Benar: Sertifikasi penyedia mencakup lapisan fisik dan hypervisor, sedangkan OS tamu, IAM, dan tata kelola data tetap menjadi kewajiban pelanggan.

- **Explanation (EN)**: Cloud adoption shifts infrastructure operations, never governance accountability. In IaaS, the customer must govern guest OS patching, network security groups, IAM least privilege, and encryption keys.
- **Explanation (ID)**: Adopsi cloud memindahkan operasi infrastruktur, bukan akuntabilitas tata kelola. Pada IaaS, pelanggan tetap wajib mengelola penambalan OS tamu, keamanan jaringan, IAM least privilege, dan kunci enkripsi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0018 — architecture_eng | L4 (Evaluate / analytical)

- **EN Stem**: An internal architecture review discovers that three business units store customer-managed encryption keys inside the same cloud administrator account that holds database snapshots. Which governance mandate addresses the core systemic flaw?
- **ID Stem**: Tinjauan arsitektur internal menemukan tiga unit bisnis menyimpan kunci enkripsi yang dikelola pelanggan di dalam akun administrator cloud yang sama dengan snapshot basis data. Mandat tata kelola mana yang mengatasi cacat sistemik utama tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-12 & AC-5 — Cryptographic Key Management & Separation of Duties | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Separate key custody from storage admins using isolated HSM/KMS and key rotation. | **ID:** Memisahkan kustodi kunci dari admin penyimpanan memakai HSM/KMS terisolasi serta rotasi.
  - _Rationale EN_: Correct: Isolating cryptographic key custody from storage administrators prevents single-account compromise from exposing encrypted backups.
  - _Rationale ID_: Benar: Memisahkan kustodi kunci kriptografi dari admin penyimpanan mencegah kompromi satu akun membuka cadangan terenkripsi.
- [   ] `opt_1`: **EN:** Upgrade AES-256 keys to 4096-bit symmetric strings while keeping keys inside the existing snapshot storage account. | **ID:** Meningkatkan kunci AES-256 menjadi string simetris 4096-bit sambil tetap menyimpan kunci di akun penyimpanan snapshot.
  - _Rationale EN_: AES does not use 4096-bit keys, and co-locating keys with data defeats encryption regardless of key length.
  - _Rationale ID_: AES tidak memakai kunci 4096-bit, dan menyatukan kunci bersama data membatalkan manfaat enkripsi berapa pun panjang kuncinya.
- [   ] `opt_2`: **EN:** Allow unit leads to store plaintext keys on USB drives in branch safes. | **ID:** Mengizinkan kepala unit menyimpan salinan kunci pada USB di brankas cabang.
  - _Rationale EN_: Decentralized physical USB key storage introduces loss, theft, and un-audited recovery risks.
  - _Rationale ID_: Penyimpanan kunci terdesentralisasi di USB fisik memicu risiko kehilangan, pencurian, dan pemulihan tanpa jejak audit.
- [   ] `opt_3`: **EN:** Disable automated key rotation permanently so older disaster recovery snapshots remain readable without key versioning. | **ID:** Mematikan rotasi kunci otomatis secara permanen agar snapshot pemulihan bencana lama tetap terbaca tanpa versi kunci.
  - _Rationale EN_: KMS key versioning preserves decryption of historical snapshots while rotating active keys safely.
  - _Rationale ID_: Penomoran versi kunci KMS tetap memungkinkan dekripsi snapshot lama sambil merotasi kunci aktif secara aman.

- **Explanation (EN)**: Per NIST SP 800-53 SC-12, cryptographic governance requires separating key management roles from data storage administrators, protecting keys in dedicated KMS/HSM boundaries, and enforcing documented rotation and escrow procedures.
- **Explanation (ID)**: Berdasarkan NIST SP 800-53 SC-12, tata kelola kriptografi mewajibkan pemisahan peran pengelola kunci dari admin penyimpanan data, perlindungan kunci pada KMS/HSM terisolasi, serta prosedur rotasi dan escrow terdokumentasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0019 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: When a critical open-source logging vulnerability breaks publicly, a software enterprise spends nine days manually emailing product teams to learn which releases are affected. Which architectural governance control eliminates this blind spot?
- **ID Stem**: Saat kerentanan logging sumber terbuka yang kritis mencuat ke publik, sebuah perusahaan perangkat lunak menghabiskan sembilan hari mengirim surel manual ke tim produk untuk mengetahui rilis mana yang terdampak. Kontrol tata kelola arsitektur mana yang menghilangkan titik buta tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.SC-07 & ID.AM-02 — Software Inventory & Supply Chain Visibility | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move production logs onto offline tape archives after every release. | **ID:** Memindahkan log produksi ke arsip pita luring setelah setiap rilis.
  - _Rationale EN_: Archiving logs offline does not identify or remediate vulnerable software libraries.
  - _Rationale ID_: Mengarsipkan log secara luring tidak mengidentifikasi maupun memperbaiki pustaka perangkat lunak yang rentan.
- [KEY] `opt_1`: **EN:** Require automated SBOM generation in build pipelines and vendor deals linked to tracking. | **ID:** Mewajibkan pembuatan SBOM otomatis di pipeline build dan pengadaan vendor ke pelacakan.
  - _Rationale EN_: Correct: Standardized SBOM inventories link transitive components to deployed products so exposure can be queried in minutes.
  - _Rationale ID_: Benar: Inventaris SBOM terstandar memetakan komponen transitif ke produk terpasang sehingga paparan dapat ditelusuri dalam hitungan menit.
- [   ] `opt_2`: **EN:** Prohibit engineering teams from adopting any open-source packages across new customer-facing applications. | **ID:** Melarang tim rekayasa memakai paket sumber terbuka apa pun di seluruh aplikasi baru yang menghadap pelanggan.
  - _Rationale EN_: Blanket bans on open-source software are commercially unviable and shift risk into unvetted custom code.
  - _Rationale ID_: Larangan total perangkat lunak sumber terbuka tidak realistis secara komersial dan mendorong penulisan kode khusus yang belum teruji.
- [   ] `opt_3`: **EN:** Schedule quarterly spreadsheet surveys asking product managers to list known libraries in their repositories. | **ID:** Menjadwalkan survei spreadsheet kuartalan yang meminta manajer produk mendaftar pustaka yang diketahui di repositori mereka.
  - _Rationale EN_: Quarterly manual spreadsheets go stale immediately and miss nested transitive dependencies.
  - _Rationale ID_: Spreadsheet manual kuartalan langsung kedaluwarsa dan melewatkan dependensi transitif bersarang.

- **Explanation (EN)**: NIST CSF 2.0 GV.SC and ID.AM call for maintaining machine-readable Software Bills of Materials (SBOMs) across internal builds and third-party software so organizations can rapidly assess supply-chain vulnerability impact.
- **Explanation (ID)**: NIST CSF 2.0 GV.SC dan ID.AM menekankan pemeliharaan Software Bill of Materials (SBOM) yang terbaca mesin pada build internal maupun perangkat lunak pihak ketiga agar dampak kerentanan rantai pasok cepat teridentifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0020 — architecture_eng | L2 (Apply / quantitative)

- **EN Stem**: Deploying an automated cloud configuration and patching platform requires a one-time setup cost of $180,000 and $30,000/year in licensing. It eliminates $150,000/year in manual patching overtime and cuts expected exploit loss by $90,000/year. What is the net annual benefit and payback period on the setup cost?
- **ID Stem**: Penerapan platform konfigurasi dan penambalan cloud otomatis membutuhkan biaya penyiapan satu kali $180.000 serta lisensi $30.000/tahun. Platform ini menghemat lembur penambalan manual $150.000/tahun dan menekan perkiraan kerugian eksploitasi $90.000/tahun. Berapa manfaat bersih tahunan dan masa balik modal (payback) atas biaya penyiapan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment Economics & Investment Justification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $120,000 net annual benefit; 18.0-month payback period | **ID:** Manfaat bersih tahunan $120.000; masa balik modal 18,0 bulan
  - _Rationale EN_: Includes only overtime savings ($150k − $30k) while omitting the $90,000/year exploit-loss reduction.
  - _Rationale ID_: Hanya menghitung penghematan lembur ($150 rb − $30 rb) tanpa memasukkan penurunan kerugian eksploitasi $90.000/tahun.
- [   ] `opt_1`: **EN:** $180,000 net annual benefit; 12.0-month payback period | **ID:** Manfaat bersih tahunan $180.000; masa balik modal 12,0 bulan
  - _Rationale EN_: Subtracts an extra $30,000 twice or understates gross benefit at $210,000.
  - _Rationale ID_: Mengurangkan biaya lisensi dua kali atau salah menjumlahkan manfaat bruto.
- [KEY] `opt_2`: **EN:** $210,000 net annual benefit; 10.3-month payback period | **ID:** Manfaat bersih tahunan $210.000; balik modal 10,3 bulan
  - _Rationale EN_: Correct: Gross annual benefit = $150k + $90k = $240k; Net = $240k - $30k = $210k/yr; Payback = ($180k / $210k) × 12 = 10.29 months.
  - _Rationale ID_: Benar: Manfaat bruto = $150 rb + $90 rb = $240 rb; Bersih = $240 rb - $30 rb = $210 rb/thn; Payback = ($180 rb / $210 rb) × 12 = 10,3 bulan.
- [   ] `opt_3`: **EN:** $240,000 net annual benefit; 9.0-month payback period | **ID:** Manfaat bersih tahunan $240.000; masa balik modal 9,0 bulan
  - _Rationale EN_: Omits the $30,000/year recurring licensing cost when computing net annual benefit.
  - _Rationale ID_: Mengabaikan biaya lisensi berulang $30.000/tahun saat menghitung manfaat bersih tahunan.

- **Explanation (EN)**: Gross annual benefit = $150,000 (overtime saved) + $90,000 (expected exploit loss reduced) = $240,000. Subtracting $30,000 recurring license cost yields $210,000 net annual benefit. Payback = $180,000 / $210,000 = 0.857 years × 12 = 10.3 months.
- **Explanation (ID)**: Manfaat bruto tahunan = $150.000 + $90.000 = $240.000. Dikurangi biaya lisensi $30.000 menjadi manfaat bersih $210.000/tahun. Payback = $180.000 / $210.000 × 12 = 10,3 bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0021 — architecture_eng | L4 (Evaluate / short_case)

- **EN Stem**: A core warehouse execution server runs on an operating system whose vendor ended security patches 18 months ago, yet replacing it requires a 14-month ERP transition. Which governance package best manages risk during the transition?
- **ID Stem**: Sebuah server eksekusi gudang inti berjalan pada sistem operasi yang dukungan patch keamanannya telah dihentikan vendor 18 bulan lalu, namun penggantiannya membutuhkan transisi ERP 14 bulan. Paket tata kelola mana yang paling tepat mengelola risiko selama masa transisi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SA-22 — Unsupported System Components Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deploy an unsupported community-maintained kernel patch repository onto the production warehouse cluster. | **ID:** Memasang repositori patch kernel tidak resmi milik komunitas ke kluster produksi gudang.
  - _Rationale EN_: Unofficial patches risk breaking mission-critical warehouse uptime and voiding software warranties.
  - _Rationale ID_: Patch tidak resmi berisiko merusak ketersediaan sistem gudang kritis dan membatalkan jaminan perangkat lunak.
- [   ] `opt_1`: **EN:** Classify the server as low-risk internal infrastructure so vulnerability scanners exclude it from monthly reports. | **ID:** Mengklasifikasikan server sebagai infrastruktur internal berisiko rendah agar pemindai kerentanan mengecualikannya dari laporan bulanan.
  - _Rationale EN_: Hiding known vulnerabilities from reporting destroys risk transparency and misleads leadership.
  - _Rationale ID_: Menyembunyikan kerentanan yang diketahui dari laporan merusak transparansi risiko dan menyesatkan pimpinan.
- [   ] `opt_2`: **EN:** Power off the warehouse server immediately and revert shipping centers to handwritten paper manifests for 14 months. | **ID:** Mematikan server gudang seketika dan mengembalikan pusat pengiriman ke manifes kertas tulisan tangan selama 14 bulan.
  - _Rationale EN_: Forcing 14 months of manual paper operations creates severe business disruption disproportionate to manageable risk.
  - _Rationale ID_: Memaksakan operasi kertas manual selama 14 bulan menimbulkan gangguan bisnis besar yang tidak proporsional.
- [KEY] `opt_3`: **EN:** Isolate via micro-segmentation and enhanced monitoring, lock risk sign-off, and fund retirement. | **ID:** Mengisolasi lewat segmentasi mikro dan pemantauan ketat, mengunci izin risiko, lalu mendanai tanggal tutup.
  - _Rationale EN_: Correct: Compensating isolation plus executive risk acceptance and a funded migration schedule mitigates exposure without halting warehouse operations.
  - _Rationale ID_: Benar: Isolasi kompensasi disertai penerimaan risiko eksekutif dan jadwal migrasi terdanai menekan paparan tanpa melumpuhkan operasi gudang.

- **Explanation (EN)**: NIST SP 800-53 SA-22 (Unsupported System Components) prescribes replacing unsupported components—or, while replacement is underway, applying formal risk acceptance, strict network/access isolation, and a funded retirement milestone.
- **Explanation (ID)**: NIST SP 800-53 SA-22 menetapkan penggantian komponen yang habis masa dukungannya—atau selama transisi, menerapkan penerimaan risiko formal, isolasi akses/jaringan ketat, dan jadwal penghentian terdanai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0022 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: Monitoring reveals analysts across claims and engineering teams are pasting sensitive customer records and proprietary algorithms into free public generative AI websites to speed up drafting. What governance response addresses both security risk and productivity demand?
- **ID Stem**: Pemantauan mengungkap analis klaim dan tim rekayasa menempelkan catatan pelanggan sensitif serta algoritma milik perusahaan ke situs AI generatif publik gratis demi mempercepat penyusunan dokumen. Respons tata kelola apa yang menjawab risiko keamanan sekaligus kebutuhan produktivitas?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.PO & PR.DS — Policy Governance and Data Security in Transit/Use | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Provision an enterprise-contracted zero-retention AI workspace backed by DLP controls and clear policy. | **ID:** Menyediakan ruang kerja AI kontrak korporat nol-retensi yang didukung kontrol DLP dan kebijakan jelas.
  - _Rationale EN_: Correct: Providing a sanctioned, contractually protected alternative paired with technical egress controls and policy curbs shadow AI effectively.
  - _Rationale ID_: Benar: Menyediakan alternatif resmi yang terlindungi kontrak disertai kontrol egress teknis dan kebijakan menekan shadow AI secara efektif.
- [   ] `opt_1`: **EN:** Send an all-staff reminder asking employees to anonymize customer names manually before using public websites. | **ID:** Mengirim pengingat ke seluruh staf agar menyamarkan nama pelanggan secara manual sebelum memakai situs publik.
  - _Rationale EN_: Manual redaction is error-prone and fails to protect proprietary code or re-identifiable attributes.
  - _Rationale ID_: Penyamaran manual rawan kesalahan manusia dan tidak melindungi kode milik perusahaan maupun atribut yang dapat diidentifikasi ulang.
- [   ] `opt_2`: **EN:** Purchase an enterprise cyber-insurance endorsement specifically naming shadow AI leaks without changing network egress rules. | **ID:** Membeli perluasan polis asuransi siber yang menyebut kebocoran shadow AI tanpa mengubah aturan egress jaringan.
  - _Rationale EN_: Insurance does not prevent intellectual property loss or satisfy data privacy duties.
  - _Rationale ID_: Asuransi tidak mencegah hilangnya kekayaan intelektual maupun memenuhi kewajiban pelindungan data pribadi.
- [   ] `opt_3`: **EN:** Allow unrestricted public AI access while requiring quarterly self-declarations from team leads confirming no PII was uploaded. | **ID:** Mengizinkan akses AI publik tanpa batas sambil mewajibkan pernyataan mandiri kuartalan dari pimpinan tim bahwa tiada PII diunggah.
  - _Rationale EN_: Self-declarations provide zero preventive assurance against accidental leakage of proprietary or regulated data.
  - _Rationale ID_: Pernyataan mandiri tidak memberi pencegahan nyata terhadap kebocoran tak sengaja atas data teregulasi.

- **Explanation (EN)**: Effective emerging-technology governance pairs business enablement (contracted AI instances with data-retention and training opt-outs) with policy standards and technical DLP controls.
- **Explanation (ID)**: Tata kelola teknologi baru yang efektif memadukan pemberdayaan bisnis (layanan AI korporat dengan kontrak larangan pelatihan/retensi data) dengan standar kebijakan serta kontrol DLP teknis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0023 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: An analytics squad wants full unmasked national ID numbers and medical claim diagnoses replicated into a shared development sandbox to test churn models. Which architectural governance directive best balances model utility and privacy compliance?
- **ID Stem**: Sebuah skuad analitik meminta replikasi nomor identitas nasional dan diagnosis klaim medis tanpa penyamaran ke sandbox pengembangan bersama untuk menguji model churn. Arahan tata kelola arsitektur mana yang paling menyeimbangkan kegunaan model dan kepatuhan privasi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: PM-25 & SI-18 — Minimization of Personally Identifiable Information | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Defer privacy architecture review until the churn model finishes training and enters customer marketing campaigns. | **ID:** Menunda tinjauan arsitektur privasi hingga model churn selesai dilatih dan masuk ke kampanye pemasaran pelanggan.
  - _Rationale EN_: Waiting until after training means sensitive medical data has already been copied unlawfully into insecure sandboxes.
  - _Rationale ID_: Menunggu hingga selesai pelatihan berarti data medis sensitif sudah terlanjur disalin ke sandbox tanpa dasar kebutuhan.
- [KEY] `opt_1`: **EN:** Mandate synthetic data or irreversible tokens in dev sandboxes and isolate re-ID keys in prod. | **ID:** Mewajibkan data sintetis atau token satu arah di sandbox dev serta mengisolasi kunci identifikasi di prod.
  - _Rationale EN_: Correct: Data minimization and de-identification preserve statistical signal for modeling while eliminating PII exposure in non-production.
  - _Rationale ID_: Benar: Minimisasi data dan de-identifikasi menjaga sinyal statistik untuk pemodelan sekaligus menghilangkan paparan PII di non-produksi.
- [   ] `opt_2`: **EN:** Replicate raw production tables into the sandbox provided every analyst signs a standard employee NDA. | **ID:** Mereplikasi tabel produksi mentah ke sandbox asalkan setiap analis menandatangani perjanjian kerahasiaan karyawan standar.
  - _Rationale EN_: NDAs do not reduce technical attack surface or justify unnecessary PII proliferation in development environments.
  - _Rationale ID_: NDA tidak mengurangi permukaan serangan teknis maupun membenarkan penyebaran PII yang tidak perlu di lingkungan pengembangan.
- [   ] `opt_3`: **EN:** Keep raw national IDs in the sandbox while disabling CSV file exports inside the BI portal. | **ID:** Menyimpan nomor identitas mentah di sandbox sambil mematikan ekspor CSV pada portal BI.
  - _Rationale EN_: Blocking CSV export fails to stop SQL queries, API reads, or lateral compromise inside the sandbox.
  - _Rationale ID_: Memblokir ekspor CSV tidak mencegah kueri SQL, pembacaan API, maupun kompromi lateral di dalam sandbox.

- **Explanation (EN)**: NIST SP 800-53 PT/SI controls and privacy-by-design require minimizing personally identifiable data in development and testing via synthetic or tokenized datasets.
- **Explanation (ID)**: Kontrol privasi NIST SP 800-53 serta prinsip privacy-by-design menuntut minimisasi data pribadi pada lingkungan pengembangan dan uji coba melalui data sintetis atau tokenisasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0024 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: During a data center resilience audit, facilities engineers note that both primary and secondary utility power feeds and telecom fibers run side by side through a single street trench. What architectural governance principle is violated?
- **ID Stem**: Dalam audit ketahanan pusat data, insinyur fasilitas mencatat bahwa jalur listrik utilitas primer dan sekunder serta serat optik telekomunikasi berjalan berdampingan dalam satu parit jalan yang sama. Prinsip tata kelola arsitektur apa yang dilanggar?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: PE-9 & PE-11 — Power Equipment, Cabling Redundancy & Path Diversity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enforcing zero-trust micro-segmentation between hypervisor management planes. | **ID:** Penegakan segmentasi mikro zero-trust di antara bidang manajemen hypervisor.
  - _Rationale EN_: Logical hypervisor segmentation does not mitigate shared physical utility trenches.
  - _Rationale ID_: Segmentasi logis hypervisor tidak memitigasi risiko parit utilitas fisik yang menyatu.
- [   ] `opt_1`: **EN:** Applying least-privilege role separation inside the badge access management console. | **ID:** Penerapan pemisahan peran least-privilege pada konsol manajemen akses kartu fisik.
  - _Rationale EN_: Access control administration for physical badges is unrelated to underground utility route diversity.
  - _Rationale ID_: Administrasi kartu akses fisik tidak berkaitan dengan keragaman rute utilitas bawah tanah.
- [KEY] `opt_2`: **EN:** Maintain true physical path diversity eliminating common-cause single points of failure. | **ID:** Memelihara keragaman jalur fisik nyata yang menghilangkan titik kegagalan tunggal bersama.
  - _Rationale EN_: Correct: Dual feeds sharing one trench fail simultaneously during a single dig-up or localized flood, defeating redundancy.
  - _Rationale ID_: Benar: Dua jalur dalam satu parit akan putus bersamaan saat terjadi penggalian atau banjir lokal, sehingga redundansi menjadi semu.
- [   ] `opt_3`: **EN:** Maintaining cryptographic non-repudiation across telecommunication carrier handshakes. | **ID:** Pemeliharaan non-repudiation kriptografis pada jabat tangan operator telekomunikasi.
  - _Rationale EN_: Physical trench co-location is a physical availability vulnerability, not a cryptographic handshake flaw.
  - _Rationale ID_: Penyatuan jalur parit fisik merupakan kerentanan ketersediaan fisik, bukan cacat kriptografi.

- **Explanation (EN)**: Resilience governance requires verifying physical path diversity (separate entry points, substations, and carriers) so redundant links do not share a common single point of failure.
- **Explanation (ID)**: Tata kelola ketahanan mewajibkan verifikasi keragaman jalur fisik (titik masuk, gardu, dan operator terpisah) agar jalur cadangan tidak berbagi titik kegagalan tunggal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0025 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: An external financial controls audit flags that lead engineers at a digital lender can commit application code, approve their own pull requests, and deploy straight into production banking clusters. Which governance fix preserves CI/CD agility while restoring separation of duties?
- **ID Stem**: Audit pengendalian keuangan eksternal menyoroti bahwa insinyur utama di perusahaan pinjaman digital dapat mengirim kode, menyetujui pull request mereka sendiri, lalu merilis langsung ke kluster perbankan produksi. Perbaikan tata kelola mana yang menjaga kelincahan CI/CD sekaligus memulihkan pemisahan tugas?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-5 & CM-5 — Separation of Duties & Access Restrictions for Change | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Require ZIP uploads emailed to IT helpdesk for manual server deployment. | **ID:** Mewajibkan arsip ZIP dikirim ke helpdesk TI untuk unggahan manual.
  - _Rationale EN_: Manual ZIP uploads reintroduce human error and bypass automated testing and provenance.
  - _Rationale ID_: Unggahan ZIP manual mengembalikan risiko kesalahan manusia dan melewatkan pengujian serta pelacakan otomatis.
- [   ] `opt_1`: **EN:** Grant the lead engineer exception rights provided an internal auditor reviews random commits once per quarter. | **ID:** Memberikan hak pengecualian kepada insinyur utama asalkan auditor internal memeriksa sampel commit secara acak tiap kuartal.
  - _Rationale EN_: Quarterly sampling is detective long after unauthorized code could alter financial transactions.
  - _Rationale ID_: Pengambilan sampel kuartalan bersifat detektif terlambat setelah kode tidak sah berpeluang mengubah transaksi keuangan.
- [   ] `opt_2`: **EN:** Restrict pull-request self-approval solely during month-end financial closing weeks. | **ID:** Membatasi persetujuan mandiri pull-request hanya selama pekan penutupan keuangan akhir bulan.
  - _Rationale EN_: Malicious or flawed changes merged mid-month remain active during month-end financial closes.
  - _Rationale ID_: Perubahan cacat atau berbahaya yang digabung di pertengahan bulan tetap berjalan saat penutupan akhir bulan.
- [KEY] `opt_3`: **EN:** Require independent peer approval on protected branches and immutable CI/CD release logs. | **ID:** Mewajibkan persetujuan rekan independen pada branch terlindungi dan log rilis CI/CD tahan-ubah.
  - _Rationale EN_: Correct: Independent code review plus automated, tamper-evident CI/CD promotion enforces dual control without reverting to slow manual tickets.
  - _Rationale ID_: Benar: Tinjauan kode independen dan promosi CI/CD otomatis berjejak audit menegakkan kendali ganda tanpa kembali ke tiket manual yang lambat.

- **Explanation (EN)**: NIST SP 800-53 AC-5 and CM-5 require separation of duties and access restrictions for changes: no single individual should author, approve, and deploy unreviewed changes into production.
- **Explanation (ID)**: NIST SP 800-53 AC-5 dan CM-5 mewajibkan pemisahan tugas dan pembatasan akses perubahan: satu individu tidak boleh menulis, menyetujui, dan merilis perubahan tanpa tinjauan ke produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0026 — architecture_eng | L5 (Synthesize / short_case)

- **EN Stem**: Following a merger, an insurer inherits 45 applications but has capital to upgrade only eight systems to multi-region active-active failover this fiscal year. How should the Information Security Manager guide architecture prioritization with business leaders?
- **ID Stem**: Pasca-merger, sebuah perusahaan asuransi mewarisi 45 aplikasi namun hanya memiliki modal untuk meningkatkan delapan sistem ke failover multi-wilayah aktif-aktif pada tahun fiskal ini. Bagaimana Manajer Keamanan Informasi harus memandu prioritas arsitektur bersama pimpinan bisnis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: GV.OC & PR.IR — Critical Service Prioritization and Technology Resilience | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use BIA criticality tiers and regulatory downtime penalties to fund active-active for Tier-1 services. | **ID:** Memakai tingkatan kekritisan BIA dan penalti gangguan regulasi untuk mendanai aktif-aktif layanan Tier-1.
  - _Rationale EN_: Correct: Risk- and BIA-driven tiering directs scarce capital where outage costs and regulatory impacts are highest.
  - _Rationale ID_: Benar: Pemeringkatan berbasis BIA dan risiko mengarahkan modal terbatas ke layanan dengan biaya gangguan dan dampak regulasi tertinggi.
- [   ] `opt_1`: **EN:** Upgrade the eight newest cloud-native microservices first because their engineering teams can implement failover fastest. | **ID:** Meningkatkan delapan layanan mikro cloud-native terbaru terlebih dahulu karena tim rekayasanya paling cepat menerapkan failover.
  - _Rationale EN_: Technical ease of implementation does not equate to business criticality or downtime impact.
  - _Rationale ID_: Kemudahan teknis implementasi tidak selalu sejalan dengan kekritisan bisnis atau besarnya dampak gangguan.
- [   ] `opt_2`: **EN:** Distribute the resilience budget evenly across all 45 applications so every department receives partial backup enhancements. | **ID:** Membagi anggaran ketahanan secara merata ke seluruh 45 aplikasi agar setiap departemen memperoleh peningkatan cadangan sebagian.
  - _Rationale EN_: Spreading funds evenly leaves Tier-1 systems underprotected while over-engineering low-impact tools.
  - _Rationale ID_: Membagi dana rata membuat sistem Tier-1 tetap rentan sementara alat berdampak rendah dibiayai berlebih.
- [   ] `opt_3`: **EN:** Prioritize legacy internal HR intranet portals whose executive sponsors submitted budget requests earliest. | **ID:** Memprioritaskan portal intranet HR internal lama yang sponsor eksekutifnya mengajukan anggaran paling awal.
  - _Rationale EN_: First-come budgeting undermines objective risk and business-impact governance.
  - _Rationale ID_: Penganggaran berbasis siapa cepat dia dapat merusak tata kelola risiko dan dampak bisnis yang objektif.

- **Explanation (EN)**: Governance aligns resilience architecture spend with Business Impact Analysis (BIA) tiers—matching high-availability engineering to Tier-1 services while assigning lower-cost recovery tiers to non-critical workloads.
- **Explanation (ID)**: Tata kelola menyelaraskan belanja arsitektur ketahanan dengan tingkatan Business Impact Analysis (BIA)—menerapkan ketersediaan tinggi bagi layanan Tier-1 dan opsi pemulihan berbiaya lebih hemat untuk beban kerja non-kritis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0027 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: An audit uncovers 42 former contractors and transferred staff who retained active ERP approval access because managers forgot to email IT service desk upon role changes. Which strategic IAM control eliminates this systemic gap?
- **ID Stem**: Sebuah audit menemukan 42 mantan kontraktor dan staf pindahan masih memiliki akses persetujuan ERP aktif karena manajer lupa mengirim surel ke service desk TI saat perubahan peran. Kontrol IAM strategis mana yang menghilangkan celah sistemik ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-2 — Account Management & Automated Lifecycle Deprovisioning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask contractors to submit a signed exit form promising not to log into corporate ERP systems after contract end. | **ID:** Meminta kontraktor menandatangani formulir keluar yang menyatakan janji tidak masuk ke sistem ERP setelah kontrak berakhir.
  - _Rationale EN_: Contractual promises without technical account revocation leave systems open to misuse or stolen credentials.
  - _Rationale ID_: Janji tertulis tanpa pencabutan akun teknis tetap membuka sistem terhadap penyalahgunaan atau kredensial bocor.
- [KEY] `opt_1`: **EN:** Integrate automated IAM Joiner-Mover-Leaver workflows directly with the authoritative HR system of record. | **ID:** Mengintegrasikan alur kerja otomatis Joiner-Mover-Leaver IAM secara langsung dengan sistem pencatatan SDM otoritatif.
  - _Rationale EN_: Correct: Binding identity state to HR termination and transfer events removes reliance on ad-hoc manager emails and stops privilege creep.
  - _Rationale ID_: Benar: Mengikat status identitas ke peristiwa pemutusan dan mutasi SDM menghapus ketergantungan pada surel manual serta mencegah penumpukan hak akses.
- [   ] `opt_2`: **EN:** Mandate that IT helpdesk staff call department heads every Friday to confirm whether anyone resigned. | **ID:** Mewajibkan staf helpdesk TI menelepon kepala departemen setiap hari Jumat untuk menanyakan apakah ada pegawai yang mengundurkan diri.
  - _Rationale EN_: Manual weekly phone checks remain slow, unscalable, and prone to human omission.
  - _Rationale ID_: Konfirmasi telepon mingguan manual tetap lambat, sulit diskalakan, dan rawan kelalaian manusia.
- [   ] `opt_3`: **EN:** Increase ERP user password expiration frequency from 90 days to 30 days across all finance teams. | **ID:** Mempercepat kedaluwarsa kata sandi pengguna ERP dari 90 hari menjadi 30 hari di seluruh tim keuangan.
  - _Rationale EN_: Password rotation does not revoke access for active accounts until expiration, leaving a 30-day window of unauthorized use.
  - _Rationale ID_: Rotasi kata sandi tidak langsung mencabut akses akun aktif hingga masa berlaku habis, sehingga menyisakan celah 30 hari.

- **Explanation (EN)**: NIST SP 800-53 AC-2 requires automated account management tied to authoritative HR termination and transfer triggers so access is disabled promptly when employment or role scope changes.
- **Explanation (ID)**: NIST SP 800-53 AC-2 menuntut pengelolaan akun otomatis yang terhubung ke pemicu SDM otoritatif agar akses dinonaktifkan seketika saat kontrak berakhir atau peran berganti.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0028 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: A multinational defense contractor maintains over 2,400 static RBAC roles to combine country residency, project assignment, and document classification, causing frequent misassignments. Which governance shift addresses role explosion while enforcing fine-grained policy?
- **ID Stem**: Sebuah kontraktor pertahanan multinasional mengelola lebih dari 2.400 peran RBAC statis untuk menggabungkan domisili negara, penugasan proyek, dan klasifikasi dokumen, sehingga sering terjadi salah pemberian akses. Pergeseran tata kelola mana yang mengatasi ledakan peran sekaligus menegakkan kebijakan rinci?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-3 — Policy-Based & Attribute-Based Access Enforcement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch to Discretionary Access Control (DAC) so individual project engineers can share classified folders directly. | **ID:** Beralih ke Discretionary Access Control (DAC) agar masing-masing insinyur proyek dapat membagikan folder rahasia secara langsung.
  - _Rationale EN_: DAC permits ad-hoc sharing by file creators and undermines centralized statutory classification governance.
  - _Rationale ID_: DAC mengizinkan pembagian ad-hoc oleh pembuat berkas sehingga merusak tata kelola klasifikasi wajib terpusat.
- [   ] `opt_1`: **EN:** Double IAM staff to audit all 2,400 static roles manually twice monthly. | **ID:** Menggandakan staf IAM untuk mengaudit 2.400 peran secara manual.
  - _Rationale EN_: Adding manual reviewers treats symptoms rather than fixing the underlying architectural model limitation.
  - _Rationale ID_: Menambah peninjau manual hanya menangani gejala tanpa memperbaiki keterbatasan model arsitektur yang mendasarinya.
- [KEY] `opt_2`: **EN:** Adopt ABAC policies evaluating clearance, citizenship, project tag, and device posture dynamically. | **ID:** Menerapkan kebijakan ABAC yang mengevaluasi izin, kewarganegaraan, tag proyek, dan postur perangkat.
  - _Rationale EN_: Correct: ABAC replaces thousands of brittle static combinations with auditable policy rules driven by authoritative attributes.
  - _Rationale ID_: Benar: ABAC menggantikan ribuan kombinasi peran statis yang rapuh dengan aturan kebijakan teraudit berbasis atribut otoritatif.
- [   ] `opt_3`: **EN:** Consolidate the 2,400 roles into 12 broad regional administrator groups so assignment tickets drop. | **ID:** Menggabungkan 2.400 peran menjadi 12 grup administrator regional luas agar tiket pemberian akses menurun.
  - _Rationale EN_: Coarse broad groups violate least privilege and breach export-control and classification boundaries.
  - _Rationale ID_: Grup luas melanggar prinsip least privilege dan berisiko menabrak batas kendali ekspor serta klasifikasi.

- **Explanation (EN)**: When authorization depends on combinations of user nationality, project membership, data sensitivity, and environment context, ABAC scales far cleaner than static RBAC while enforcing fine-grained least privilege.
- **Explanation (ID)**: Saat otorisasi bergantung pada kombinasi kewarganegaraan, keanggotaan proyek, sensitivitas data, dan konteks perangkat, ABAC jauh lebih terukur daripada RBAC statis sekaligus menegakkan least privilege secara presisi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0029 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Auditors discover that infrastructure engineers hold permanent standing root credentials and retrieve shared break-glass passwords from a team wiki. Which PAM governance architecture best reduces blast radius and restores accountability?
- **ID Stem**: Auditor menemukan insinyur infrastruktur memegang kredensial root permanen sepanjang waktu dan mengambil kata sandi darurat bersama dari wiki tim. Arsitektur tata kelola PAM mana yang paling tepat menekan dampak insiden dan memulihkan akuntabilitas?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-6(2) & AC-6(5) — Privileged Accounts & Just-in-Time Least Privilege | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move the shared wiki spreadsheet onto an encrypted SharePoint library accessible only to senior engineers. | **ID:** Memindahkan lembar kerja wiki bersama ke pustaka SharePoint terenkripsi yang hanya dapat diakses insinyur senior.
  - _Rationale EN_: Shared passwords still break individual accountability and leave standing privilege active 24/7.
  - _Rationale ID_: Kata sandi bersama tetap menghilangkan akuntabilitas individu dan membiarkan hak istimewa aktif 24/7.
- [   ] `opt_1`: **EN:** Enforce 24-character complexity on the shared root account while keeping permanent root login enabled. | **ID:** Mewajibkan kompleksitas 24 karakter pada akun root bersama sambil tetap mengaktifkan login root permanen.
  - _Rationale EN_: Longer shared passwords do not address standing privilege, non-repudiation, or credential compromise.
  - _Rationale ID_: Kata sandi bersama yang lebih panjang tidak menyelesaikan masalah hak permanen maupun non-repudiation.
- [   ] `opt_2`: **EN:** Rotate the shared root password manually once every quarter after change-control board meetings. | **ID:** Mengganti kata sandi root bersama secara manual setiap kuartal setelah rapat dewan kendali perubahan.
  - _Rationale EN_: Quarterly manual rotation leaves a 90-day exposure window whenever an engineer departs or a workstation is compromised.
  - _Rationale ID_: Rotasi manual kuartalan menyisakan jendela paparan 90 hari saat insinyur keluar atau perangkatnya terkompromi.
- [KEY] `opt_3`: **EN:** Eliminate standing privilege via vaulted credentials, JIT approval flows, and recorded sessions. | **ID:** Menghapus hak istimewa permanen lewat kredensial vault, alur izin JIT, dan perekaman sesi individu.
  - _Rationale EN_: Correct: JIT elevation plus vaulted auto-rotated secrets and individual session attribution enforce least privilege and non-repudiation.
  - _Rationale ID_: Benar: Elevasi JIT disertai rotasi rahasia otomatis di vault dan perekaman sesi per individu menegakkan least privilege serta akuntabilitas.

- **Explanation (EN)**: PAM governance replaces standing shared admin access with individual identity attribution, vaulted auto-rotated credentials, time-bound just-in-time elevation, and tamper-evident session logging.
- **Explanation (ID)**: Tata kelola PAM mengganti akses admin bersama yang permanen dengan atribusi identitas individu, penyimpanan kredensial terotasi di vault, elevasi just-in-time berbatas waktu, dan perekaman sesi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0030 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: Analytics show business managers complete quarterly user access recertifications by clicking "Approve All" across 300 cryptic group names like `GRP_FIN_09A` in under 90 seconds. Which governance redesign produces genuine entitlement oversight?
- **ID Stem**: Analitik menunjukkan manajer bisnis menuntaskan sertifikasi ulang akses pengguna kuartalan dengan mengeklik "Setujui Semua" atas 300 nama grup samar seperti `GRP_FIN_09A` dalam waktu kurang dari 90 detik. Rancangan ulang tata kelola mana yang menghasilkan pengawasan hak akses yang nyata?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-2(3) & AC-6(7) — Periodic Review of Privileges | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Show business-readable labels, highlight SoD anomalies, and disable bulk Approve-All. | **ID:** Menampilkan label bahasa bisnis, menyorot anomali SoD, dan mematikan tombol Setujui-Semua.
  - _Rationale EN_: Correct: Business-readable descriptions, risk-prioritized diffs, and explicit per-line decisions enable managers to spot inappropriate access.
  - _Rationale ID_: Benar: Deskripsi yang dipahami bisnis, penyorotan anomali berisiko, dan persetujuan eksplisit memampukan manajer mendeteksi akses tak wajar.
- [   ] `opt_1`: **EN:** Increase review frequency from quarterly to monthly using the existing group-code spreadsheet export. | **ID:** Meningkatkan frekuensi tinjauan dari kuartalan menjadi bulanan dengan tetap memakai ekspor spreadsheet kode grup yang ada.
  - _Rationale EN_: Higher review frequency without readable context or anomaly surfacing increases reviewer fatigue and worsens rubber-stamping.
  - _Rationale ID_: Frekuensi lebih sering tanpa konteks bisnis yang terbaca justru memperparah kelelahan dan persetujuan asal-asalan.
- [   ] `opt_2`: **EN:** Move recertification duties away from managers to the IT helpdesk team. | **ID:** Memindahkan sertifikasi akses dari manajer ke tim helpdesk TI.
  - _Rationale EN_: Helpdesk staff lack business context to judge whether an employee still requires specific financial entitlements.
  - _Rationale ID_: Staf helpdesk tidak memiliki konteks bisnis untuk menilai apakah pegawai masih membutuhkan hak keuangan tertentu.
- [   ] `opt_3`: **EN:** Limit access reviews strictly to newly hired employees during their initial 90-day probation. | **ID:** Membatasi tinjauan akses hanya bagi pegawai baru selama masa percobaan 90 hari pertama.
  - _Rationale EN_: Long-tenured employees accumulate the most privilege creep across internal transfers and projects.
  - _Rationale ID_: Pegawai lama justru paling banyak menumpuk hak akses berlebih seiring perpindahan peran dan proyek.

- **Explanation (EN)**: Effective entitlement governance combines readable business permission descriptions, automated Segregation of Duties (SoD) conflict highlighting, and removal of effortless bulk-approve shortcuts.
- **Explanation (ID)**: Tata kelola hak akses yang efektif memadukan deskripsi izin dalam bahasa bisnis, penyorotan otomatis konflik pemisahan tugas (SoD), dan penghapusan pintasan persetujuan massal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0031 — iam_network | L4 (Evaluate / short_case)

- **EN Stem**: Day-one merger integration requires employees from an acquired subsidiary—whose legacy Active Directory has weak password controls—to access the parent company collaboration suite immediately. Which IAM governance approach safely bridges trust?
- **ID Stem**: Integrasi hari pertama merger menuntut karyawan anak perusahaan yang baru diakuisisi—yang Active Directory lamanya memiliki kontrol kata sandi lemah—segera mengakses aplikasi kolaborasi induk. Pendekatan tata kelola IAM mana yang menjembatani kepercayaan secara aman?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.AA — Identity Management, Authentication, and Access Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable authentication checks on internal collaboration portals for subsidiary IP subnets during integration. | **ID:** Menonaktifkan pemeriksaan autentikasi pada portal kolaborasi internal bagi subnet IP anak perusahaan selama integrasi.
  - _Rationale EN_: Allowing unauthenticated subnet access removes identity accountability and exposes sensitive data to compromised hosts.
  - _Rationale ID_: Mengizinkan akses subnet tanpa autentikasi menghapus akuntabilitas identitas dan memaparkan data ke host terkompromi.
- [KEY] `opt_1`: **EN:** Deploy scoped SAML/OIDC federation enforcing parent-controlled MFA and device posture checks. | **ID:** Menerapkan federasi SAML/OIDC terbatas yang menegakkan MFA kendali induk dan pemeriksaan perangkat.
  - _Rationale EN_: Correct: Scoped federation isolates the weak legacy directory behind parent-enforced MFA, conditional access, and explicit authorization claims.
  - _Rationale ID_: Benar: Federasi terbatas mengisolasi direktori lama yang lemah di balik MFA dan akses bersyarat yang dikendalikan induk.
- [   ] `opt_2`: **EN:** Configure a bidirectional Active Directory forest trust immediately so users log in with existing legacy credentials. | **ID:** Segera mengonfigurasi kepercayaan forest Active Directory dua arah agar pengguna masuk dengan kredensial lama yang ada.
  - _Rationale EN_: A bidirectional AD trust extends lateral movement paths and weak legacy posture straight into the parent directory.
  - _Rationale ID_: Kepercayaan AD dua arah memperluas jalur pergerakan lateral dari lingkungan lemah langsung ke direktori induk.
- [   ] `opt_3`: **EN:** Issue shared guest contractor passwords by email to all 1,200 subsidiary staff for the first 60 days. | **ID:** Membagikan kata sandi tamu kontraktor bersama lewat surel ke seluruh 1.200 staf anak perusahaan selama 60 hari pertama.
  - _Rationale EN_: Shared passwords sent by email destroy individual audit trails and create mass credential exposure.
  - _Rationale ID_: Kata sandi bersama yang dikirim lewat surel merusak jejak audit individu dan memicu paparan kredensial massal.

- **Explanation (EN)**: During M&A onboarding, scoped SAML/OIDC identity federation paired with parent-enforced MFA and conditional access prevents inheriting unvetted directory weaknesses while delivering rapid day-one access.
- **Explanation (ID)**: Saat integrasi M&A, federasi identitas SAML/OIDC yang dibatasi serta dipadukan dengan MFA dan akses bersyarat milik induk mencegah penularan kelemahan direktori lama sekaligus tetap mendukung akses hari pertama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0032 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Discovery scans locate 310 non-expiring API keys embedded across microservices, many created by departed engineers with broad database write permissions. What governance standard prevents future non-human identity sprawl?
- **ID Stem**: Pemindaian penemuan mendapati 310 kunci API tanpa masa kedaluwarsa tertanam di berbagai layanan mikro, banyak yang dibuat insinyur lama dengan izin tulis basis data luas. Standar tata kelola apa yang mencegah penyebaran identitas non-manusia di masa depan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: IA-5 & AC-2 — Authenticator Management for Non-Person Entities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move hardcoded API keys into unencrypted config files on shared build servers. | **ID:** Memindahkan kunci API tertanam ke berkas konfigurasi biasa di server build bersama.
  - _Rationale EN_: Storing plaintext secrets on shared build servers merely shifts credential exposure from repos to build hosts.
  - _Rationale ID_: Menyimpan rahasia plaintext di server build bersama hanya memindahkan paparan kredensial ke host build.
- [   ] `opt_1`: **EN:** Consolidate all 310 microservices onto three shared master API keys managed by the enterprise architecture team. | **ID:** Menggabungkan seluruh 310 layanan mikro ke tiga kunci API induk bersama yang dikelola tim arsitektur korporat.
  - _Rationale EN_: Shared master keys expand blast radius so one leaked microservice key compromises a third of the platform.
  - _Rationale ID_: Kunci induk bersama memperbesar dampak kebocoran sehingga satu kunci bocor membahayakan sepertiga platform.
- [KEY] `opt_2`: **EN:** Mandate registered human owners, short-lived workload tokens, vaults, and repo secret blocking. | **ID:** Mewajibkan pemilik manusia terdaftar, token beban kerja singkat, vault rahasia, dan pemblokiran repo.
  - _Rationale EN_: Correct: Binding every service credential to an accountable owner, short TTLs, and automated secret governance eliminates orphaned permanent keys.
  - _Rationale ID_: Benar: Mengikat setiap kredensial layanan ke pemilik terdaftar, masa berlaku singkat, dan tata kelola rahasia otomatis menghilangkan kunci permanen yatim piatu.
- [   ] `opt_3`: **EN:** Exclude service accounts from password-rotation policies because automated APIs break during secret changes. | **ID:** Mengecualikan akun layanan dari kebijakan rotasi kata sandi karena API otomatis terganggu saat perubahan rahasia.
  - _Rationale EN_: Modern secret managers and workload federation rotate or issue ephemeral tokens without downtime; exempting them leaves permanent risks.
  - _Rationale ID_: Pengelola rahasia modern dan federasi beban kerja merotasi token tanpa henti layanan; pengecualian membiarkan risiko permanen.

- **Explanation (EN)**: Non-human identities outnumber human users in modern architectures. Governance requires an accountable owner per service identity, least-privilege scoping, ephemeral tokens or automated vault rotation, and CI/CD secret scanning.
- **Explanation (ID)**: Identitas non-manusia melampaui jumlah pengguna manusia dalam arsitektur modern. Tata kelola mewajibkan pemilik terdaftar per layanan, cakupan least-privilege, token singkat atau rotasi vault otomatis, serta pemindaian rahasia CI/CD.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0033 — iam_network | L5 (Synthesize / short_case)

- **EN Stem**: Following a lateral-movement ransomware scare, the board approves a multi-year Zero Trust Architecture initiative. Which phased governance roadmap delivers measurable risk reduction fastest without disrupting daily operations?
- **ID Stem**: Setelah ancaman ransomware dengan pergerakan lateral, dewan menyetujui inisiatif Zero Trust Architecture multi-tahun. Peta jalan tata kelola bertahap mana yang menghasilkan pengurangan risiko terukur paling cepat tanpa mengganggu operasi harian?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.AA & PR.IR — Identity-Centric Access & Micro-Segmentation Roadmap | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Decommission every corporate perimeter firewall in Q1 before deploying identity telemetry or device health checks. | **ID:** Menonaktifkan seluruh firewall perimeter korporat pada Q1 sebelum menerapkan telemetri identitas atau pemeriksaan kesehatan perangkat.
  - _Rationale EN_: Removing perimeter defenses prematurely creates massive exposure before Zero Trust policy enforcement points exist.
  - _Rationale ID_: Menghapus pertahanan perimeter terlalu dini membuka paparan besar sebelum titik penegakan kebijakan Zero Trust siap.
- [   ] `opt_1`: **EN:** Mandate mutual TLS rewrites for every legacy mainframe protocol before inventorying critical business assets. | **ID:** Mewajibkan penulisan ulang mutual TLS untuk seluruh protokol mainframe lama sebelum menginventarisasi aset bisnis kritis.
  - _Rationale EN_: Forcing legacy protocol rewrites before asset discovery stalls the program in multi-year technical debt.
  - _Rationale ID_: Memaksakan penulisan ulang protokol lama sebelum inventarisasi aset membuat program macet dalam utang teknis bertahun-tahun.
- [   ] `opt_2`: **EN:** Purchase a single SASE marketing bundle and consider Zero Trust complete once remote laptops route through it. | **ID:** Membeli satu paket SASE dan menganggap Zero Trust tuntas begitu laptop jarak jauh melaluinya.
  - _Rationale EN_: Routing remote traffic through SASE leaves east-west lateral movement inside data centers unaddressed.
  - _Rationale ID_: Mengarahkan lalu lintas jarak jauh lewat SASE membiarkan pergerakan lateral east-west di pusat data tetap terbuka.
- [KEY] `opt_3`: **EN:** Identify crown-jewel protect surfaces, enforce strong identity/MFA posture first, and expand micro-segmentation iteratively. | **ID:** Mengidentifikasi permukaan lindung aset mahkota, menegakkan identitas/MFA kuat terlebih dahulu, lalu memperluas segmentasi mikro secara bertahap.
  - _Rationale EN_: Correct: Prioritizing critical data flows, phishing-resistant identity verification, and iterative micro-segmentation delivers rapid containment gains.
  - _Rationale ID_: Benar: Memprioritaskan aliran data kritis, verifikasi identitas tahan-phishing, dan segmentasi mikro bertahap memberi dampak penahanan cepat.

- **Explanation (EN)**: Zero Trust is an incremental architectural strategy—not a single appliance. Governance begins by inventorying crown-jewel assets/flows, strengthening identity and device assurance, and incrementally isolating critical zones.
- **Explanation (ID)**: Zero Trust adalah strategi arsitektur bertahap, bukan satu produk tunggal. Tata kelola dimulai dengan inventarisasi aset mahkota, penguatan identitas dan postur perangkat, lalu isolasi zona kritis secara bertahap.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0034 — iam_network | L2 (Apply / quantitative)

- **EN Stem**: An enterprise estimates a single privileged-account takeover costs $450,000 (SLE). Historically, orphaned and unvaulted admin credentials carry an ARO of 0.30/year. Deploying automated PAM reduces the ARO to 0.04/year for an annual subscription of $65,000. What is the net annual risk-adjusted financial savings?
- **ID Stem**: Sebuah perusahaan memperkirakan satu pengambilalihan akun istimewa merugikan $450.000 (SLE). Secara historis, kredensial admin tanpa vault memiliki ARO 0,30/tahun. Penerapan PAM otomatis menurunkan ARO menjadi 0,04/tahun dengan biaya langganan $65.000/tahun. Berapa penghematan finansial bersih tahunan setelah disesuaikan risiko?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Quantitative Risk Reduction & IAM Control Valuation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** $52,000 net savings/yr | **ID:** Hemat bersih $52.000/thn
  - _Rationale EN_: Correct: ALE_before = $450k × 0.30 = $135k; ALE_after = $450k × 0.04 = $18k; Gross savings = $117k; Net = $117k − $65k = $52,000.
  - _Rationale ID_: Benar: ALE_awal = $450 rb × 0,30 = $135 rb; ALE_akhir = $450 rb × 0,04 = $18 rb; Penghematan bruto = $117 rb; Bersih = $117 rb − $65 rb = $52.000.
- [   ] `opt_1`: **EN:** $117,000 net annual savings | **ID:** Penghematan bersih tahunan $117.000
  - _Rationale EN_: Reports gross ALE reduction ($135,000 − $18,000) without subtracting the $65,000 annual PAM subscription.
  - _Rationale ID_: Melaporkan penurunan ALE bruto ($135.000 − $18.000) tanpa mengurangkan biaya langganan PAM $65.000/tahun.
- [   ] `opt_2`: **EN:** $70,000 net annual savings | **ID:** Penghematan bersih tahunan $70.000
  - _Rationale EN_: Subtracts subscription cost ($65,000) directly from ALE_before ($135,000), ignoring residual ALE_after ($18,000).
  - _Rationale ID_: Mengurangkan biaya langganan ($65.000) langsung dari ALE_awal ($135.000) dan mengabaikan ALE residual ($18.000).
- [   ] `opt_3`: **EN:** $88,000 net savings | **ID:** Hemat bersih $88.000
  - _Rationale EN_: Miscalculates ALE_after or applies an incorrect ARO reduction factor.
  - _Rationale ID_: Salah menghitung ALE_akhir atau memakai faktor penurunan ARO yang keliru.

- **Explanation (EN)**: ALE_before = $450,000 × 0.30 = $135,000. ALE_after = $450,000 × 0.04 = $18,000. Gross risk reduction = $135,000 − $18,000 = $117,000. Subtracting the $65,000 annual PAM cost yields $52,000 net annual savings.
- **Explanation (ID)**: ALE_awal = $450.000 × 0,30 = $135.000. ALE_akhir = $450.000 × 0,04 = $18.000. Penurunan risiko bruto = $117.000. Dikurangi biaya tahunan PAM $65.000 menghasilkan penghematan bersih $52.000/tahun.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0035 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Third-party refrigeration vendors currently maintain 24/7 split-tunnel VPN connections into a supermarket chain corporate network to monitor store thermostats. Which governance control reduces supply-chain lateral movement risk without blocking maintenance?
- **ID Stem**: Vendor pendingin pihak ketiga saat ini memakai koneksi VPN split-tunnel 24/7 ke jaringan korporat jaringan ritel swalayan untuk memantau termostat toko. Kontrol tata kelola mana yang menekan risiko pergerakan lateral rantai pasok tanpa menghambat pemeliharaan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-17 & IA-2 — Remote Access Governance & Multi-Factor Authentication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable external connectivity entirely and instruct store cashiers to adjust chiller compressors manually. | **ID:** Mematikan konektivitas eksternal sepenuhnya dan meminta kasir toko menyetel kompresor pendingin secara manual.
  - _Rationale EN_: Forcing untrained store staff to manage industrial chillers creates food-safety and operational hazards.
  - _Rationale ID_: Memaksa staf toko yang tidak terlatih mengelola mesin pendingin industri memicu risiko keselamatan pangan dan operasional.
- [KEY] `opt_1`: **EN:** Route vendor connections via an MFA jump broker scoped to OT endpoints on approved windows. | **ID:** Menyalurkan koneksi vendor lewat jump broker MFA terbatas ke endpoint OT pada jendela terjadwal.
  - _Rationale EN_: Correct: Brokered, MFA-backed, time-bound access to isolated OT subnets eliminates flat corporate LAN exposure and logs vendor actions.
  - _Rationale ID_: Benar: Akses berjadwal melalui perantara bermandat MFA ke subnet OT terisolasi menghilangkan paparan LAN korporat sekaligus mencatat aktivitas vendor.
- [   ] `opt_2`: **EN:** Require vendor technicians to sign an annual acceptable-use form while leaving 24/7 corporate VPN tunnels unchanged. | **ID:** Mewajibkan teknisi vendor menandatangani formulir penggunaan wajar tahunan sambil membiarkan terowongan VPN korporat 24/7 tetap aktif.
  - _Rationale EN_: Administrative forms do not block attackers exploiting compromised vendor laptops over persistent flat VPNs.
  - _Rationale ID_: Formulir administratif tidak menghentikan penyerang yang mengeksploitasi laptop vendor terkompromi melalui VPN datar 24/7.
- [   ] `opt_3`: **EN:** Filter vendor VPN traffic solely by checking the MAC address reported by each technician laptop. | **ID:** Menyaring lalu lintas VPN vendor semata dengan memeriksa alamat MAC yang dilaporkan masing-masing laptop teknisi.
  - _Rationale EN_: MAC addresses are trivially spoofed and do not authenticate identity or restrict corporate routing.
  - _Rationale ID_: Alamat MAC sangat mudah dipalsukan dan tidak memverifikasi identitas maupun membatasi perutean korporat.

- **Explanation (EN)**: NIST SP 800-53 AC-17 and IA-2 govern remote vendor access: avoid persistent flat VPNs by mediating external connections through MFA-authenticated jump brokers limited to segmented OT/target systems and active maintenance windows.
- **Explanation (ID)**: NIST SP 800-53 AC-17 dan IA-2 mengatur akses jarak jauh vendor: hindari VPN datar permanen dengan mewajibkan broker berautentikasi MFA yang dibatasi ke segmen target dan jendela pemeliharaan aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0036 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A regional hospital operates guest patient Wi-Fi, clinical infusion pumps, and electronic health record databases on a single routable VLAN scheme. Beyond containing lateral attacks, what strategic governance benefit does network segmentation provide?
- **ID Stem**: Sebuah rumah sakit regional menjalankan Wi-Fi tamu pasien, pompa infus klinis, dan basis data rekam medis elektronik dalam satu skema VLAN yang saling terhubung bebas. Selain menahan serangan lateral, manfaat tata kelola strategis apa yang diberikan segmentasi jaringan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-7 — Boundary Protection & Architectural Zone Isolation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It removes the need for endpoint patching on clinical infusion pumps permanently. | **ID:** Menghilangkan kebutuhan penambalan endpoint pada pompa infus klinis secara permanen.
  - _Rationale EN_: Segmentation acts as a compensating layer but does not waive ongoing vulnerability management.
  - _Rationale ID_: Segmentasi bertindak sebagai lapisan kompensasi, bukan penghapus kewajiban manajemen kerentanan.
- [   ] `opt_1`: **EN:** It prevents internal privileged administrators from requiring multi-factor authentication. | **ID:** Mencegah administrator istimewa internal dari kewajiban memakai autentikasi multi-faktor.
  - _Rationale EN_: Zero Trust and NIST controls still mandate MFA for privileged access across segmented zones.
  - _Rationale ID_: Zero Trust dan standar NIST tetap mewajibkan MFA bagi akses istimewa lintas zona terisolasi.
- [KEY] `opt_2`: **EN:** Isolating regulated data zones narrows audit scope and clarifies control baselines. | **ID:** Isolasi zona data teregulasi mempersempit cakupan audit dan memperjelas baseline.
  - _Rationale EN_: Correct: Segmentation bounds compliance scope (e.g., HIPAA/PCI zones) and enforces tailored controls matched to asset criticality.
  - _Rationale ID_: Benar: Segmentasi membatasi cakupan kepatuhan dan menegakkan kontrol yang disesuaikan dengan kekritisan aset per zona.
- [   ] `opt_3`: **EN:** It eliminates the legal requirement to encrypt sensitive clinical records stored inside databases. | **ID:** Menghapus kewajiban hukum untuk mengenkripsi catatan klinis sensitif yang tersimpan di dalam basis data.
  - _Rationale EN_: Network isolation complements encryption at rest; it never removes data-protection encryption duties.
  - _Rationale ID_: Isolasi jaringan melengkapi enkripsi data diam, tidak pernah menghapus kewajiban enkripsi data klinis.

- **Explanation (EN)**: Network segmentation is both a defensive containment control and a governance tool: separating guest, OT/medical, and regulated EHR zones clarifies trust boundaries and narrows statutory compliance scope.
- **Explanation (ID)**: Segmentasi jaringan merupakan kontrol penahanan sekaligus instrumen tata kelola: memisahkan zona tamu, perangkat medis, dan rekam medis teregulasi memperjelas batas kepercayaan serta mempersempit cakupan kepatuhan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0037 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Attackers spoofed the CEO domain twice this quarter, nearly convincing subsidiary controllers to wire $650,000 for a fictitious acquisition. Which combined technical and governance control best prevents future Business Email Compromise losses?
- **ID Stem**: Penyerang memalsukan domain CEO dua kali pada kuartal ini dan hampir meyakinkan pengontrol anak perusahaan untuk mentransfer $650.000 bagi akuisisi fiktif. Gabungan kontrol teknis dan tata kelola mana yang paling tepat mencegah kerugian Business Email Compromise di masa depan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: PR.AA & PR.AT — Communications Integrity & High-Risk Process Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Publish DMARC in monitoring mode (`p=none`) permanently and ask subsidiaries to verify suspicious emails by replying directly. | **ID:** Menerapkan DMARC dalam mode pantau (`p=none`) secara permanen dan meminta anak perusahaan mengecek surel mencurigakan dengan membalas langsung.
  - _Rationale EN_: Monitoring mode does not block spoofed emails, and replying to an attacker-controlled thread merely confirms the hoax.
  - _Rationale ID_: Mode pantau tidak memblokir surel palsu, dan membalas langsung ke utas surel penyerang justru memperkuat tipuan.
- [   ] `opt_1`: **EN:** Ban executive officers from sending financial guidance over corporate email during quarterly reporting months. | **ID:** Melarang pejabat eksekutif mengirim arahan keuangan melalui surel korporat selama bulan pelaporan kuartalan.
  - _Rationale EN_: Blanket email bans disrupt legitimate governance and leave non-quarter-end transfers unprotected.
  - _Rationale ID_: Larangan surel menyeluruh mengganggu operasional sah dan membiarkan transfer di luar akhir kuartal tetap rentan.
- [   ] `opt_2`: **EN:** Lower treasury single-wire approval limits without introducing secondary callback verification. | **ID:** Menurunkan batas persetujuan transfer tunggal bendahara tanpa menambah verifikasi panggilan balik sekunder.
  - _Rationale EN_: Attackers simply split fraudulent instructions into smaller batches below the lowered threshold.
  - _Rationale ID_: Penyerang cukup memecah instruksi penipuan menjadi beberapa transfer kecil di bawah ambang baru.
- [KEY] `opt_3`: **EN:** Enforce SPF, DKIM, and DMARC at reject policy alongside mandatory out-of-band dual-signoff rules for wire transfers. | **ID:** Menegakkan SPF, DKIM, dan DMARC pada kebijakan reject disertai aturan wajib tanda tangan ganda di luar kanal untuk transfer dana.
  - _Rationale EN_: Correct: Email authentication blocks exact-domain spoofing while dual-control out-of-band callbacks defeat lookalike-domain pretexts.
  - _Rationale ID_: Benar: Autentikasi surel memblokir pemalsuan domain persis sementara verifikasi ganda di luar kanal menggagalkan domain tiruan.

- **Explanation (EN)**: Governance against executive impersonation pairs technical boundary controls (SPF/DKIM/DMARC `p=reject`) with financial separation of duties and verified out-of-band voice callbacks on known directory numbers.
- **Explanation (ID)**: Tata kelola terhadap peniruan eksekutif memadukan kontrol teknis (SPF/DKIM/DMARC `p=reject`) dengan pemisahan tugas keuangan serta panggilan balik di luar kanal memakai nomor direktori terverifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0038 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: A post-incident review finds an attacker used stolen SSO tokens from an unfamiliar foreign ASN for four days before detection because IAM logs were collected only for compliance archiving. How should the security manager govern identity telemetry going forward?
- **ID Stem**: Tinjauan pasca-insiden menemukan penyerang memakai token SSO curian dari ASN asing tak dikenal selama empat hari sebelum terdeteksi karena log IAM hanya dikumpulkan untuk arsip kepatuhan. Bagaimana manajer keamanan harus menata kelola telemetri identitas ke depan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: DE.CM-01 & DE.CM-03 — Continuous Network and Personnel Activity Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Stream IAM events into real-time anomaly rules triggering auto-revocation and SOC triage. | **ID:** Mengalirkan peristiwa IAM ke aturan anomali waktu nyata untuk pencabutan otomatis dan triase SOC.
  - _Rationale EN_: Correct: Connecting IAM telemetry to real-time risk policies turns passive compliance logs into active containment.
  - _Rationale ID_: Benar: Menghubungkan telemetri IAM ke kebijakan risiko waktu nyata mengubah log kepatuhan pasif menjadi penahanan aktif.
- [   ] `opt_1`: **EN:** Extend compliance log archive retention from one year to seven years inside cold object storage. | **ID:** Memperpanjang retensi arsip log kepatuhan dari satu tahun menjadi tujuh tahun di penyimpanan objek dingin.
  - _Rationale EN_: Longer cold storage helps post-breach forensics but does nothing to shorten detection or stop active session abuse.
  - _Rationale ID_: Penyimpanan dingin yang lebih lama membantu forensik pasca-kejadian namun tidak mempercepat deteksi maupun menghentikan penyalahgunaan aktif.
- [   ] `opt_2`: **EN:** Instruct users to check their personal login-history page every Monday morning for unfamiliar IP addresses. | **ID:** Meminta pengguna memeriksa halaman riwayat login pribadi mereka setiap Senin pagi untuk mencari alamat IP tak dikenal.
  - _Rationale EN_: Relying on end users for weekly manual log review is unreliable and leaves four-to-seven-day attack windows.
  - _Rationale ID_: Mengandalkan pemeriksaan log manual mingguan oleh pengguna tidak andal dan menyisakan jendela serangan berhari-hari.
- [   ] `opt_3`: **EN:** Require SSO session re-authentication every 15 minutes across every employee workstation regardless of risk score. | **ID:** Mewajibkan autentikasi ulang sesi SSO setiap 15 menit pada seluruh stasiun kerja pegawai tanpa memandang skor risiko.
  - _Rationale EN_: Constant 15-minute prompts cause severe MFA fatigue and drive users to approve unauthorized push prompts.
  - _Rationale ID_: Permintaan login tiap 15 menit memicu kejenuhan MFA berat yang mendorong pengguna menyetujui notifikasi palsu.

- **Explanation (EN)**: NIST CSF 2.0 DE.CM (Continuous Monitoring) shifts identity logging from passive audit archiving to active behavioral correlation—revoking anomalous sessions and alerting SOC analysts in real time.
- **Explanation (ID)**: NIST CSF 2.0 DE.CM menggeser pencatatan identitas dari arsip audit pasif ke korelasi perilaku aktif—mencabut sesi anomali dan memberi peringatan ke SOC secara waktu nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0039 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: SOC analysts confirm ransomware has encrypted billing servers and exfiltrated customer PII, yet IT operations delays informing legal counsel while attempting silent restoration. Which IRP governance failure is occurring?
- **ID Stem**: Analis SOC mengonfirmasi ransomware telah mengenkripsi server penagihan dan mengeksfiltrasi PII pelanggan, namun operasi TI menunda memberi tahu penasihat hukum sambil mencoba pemulihan diam-diam. Kegagalan tata kelola IRP mana yang sedang terjadi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 2 & 3 — Incident Response Policy, Escalation & Coordination | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Lack of an automated customer press release drafted and published autonomously by SOC monitoring tools. | **ID:** Tidak adanya siaran pers pelanggan otomatis yang disusun dan diterbitkan secara mandiri oleh alat pemantauan SOC.
  - _Rationale EN_: External breach statements must be vetted by legal and executive communications, never auto-published by SOC tooling.
  - _Rationale ID_: Pernyataan kebocoran eksternal harus ditinjau tim hukum dan komunikasi eksekutif, bukan diterbitkan otomatis oleh alat SOC.
- [KEY] `opt_1`: **EN:** Breakdown of predefined severity escalation thresholds integrating legal, privacy, and executive decision authority. | **ID:** Kegagalan ambang eskalasi keparahan yang ditetapkan sebelumnya untuk melibatkan kewenangan hukum, privasi, dan eksekutif.
  - _Rationale EN_: Correct: Suspected PII exfiltration requires immediate governance escalation to legal, DPO/privacy, and executive leadership for statutory timelines.
  - _Rationale ID_: Benar: Dugaan eksfiltrasi PII mewajibkan eskalasi tata kelola seketika ke tim hukum, privasi, dan eksekutif demi tenggat pelaporan wajib.
- [   ] `opt_2`: **EN:** Failure to allow frontline network administrators to negotiate ransom terms directly with threat actors. | **ID:** Kegagalan mengizinkan administrator jaringan lini depan bernegosiasi langsung perihal tebusan dengan pelaku ancaman.
  - _Rationale EN_: Frontline technicians must never make ransom or legal commitments; such decisions belong strictly to executive and legal crisis leadership.
  - _Rationale ID_: Teknisi lini depan tidak boleh membuat komitmen hukum atau tebusan; hal itu wewenang pimpinan krisis eksekutif dan hukum.
- [   ] `opt_3`: **EN:** Missing technical runbooks instructing tier-1 analysts to format infected servers immediately upon detection. | **ID:** Ketiadaan buku panduan teknis yang memerintahkan analis tier-1 memformat server terinfeksi seketika saat terdeteksi.
  - _Rationale EN_: Immediate formatting destroys forensic evidence needed to confirm breach scope and regulatory notification duties.
  - _Rationale ID_: Pemformatan seketika menghancurkan bukti forensik yang dibutuhkan untuk memastikan cakupan kebocoran dan kewajiban pelaporan.

- **Explanation (EN)**: Per NIST SP 800-61 Rev. 2, incident response is an enterprise governance process: predefined severity criteria must immediately engage legal counsel, privacy officers, and executive leadership when sensitive data exfiltration is suspected.
- **Explanation (ID)**: Berdasarkan NIST SP 800-61 Rev. 2, respons insiden adalah proses tata kelola lintas organisasi: kriteria keparahan yang jelas wajib segera melibatkan penasihat hukum, petugas privasi, dan eksekutif saat PII diduga bocor.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0040 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: During a Business Impact Analysis (BIA), treasury leadership sets Maximum Tolerable Downtime (MTD) for wire settlement at 6 hours and maximum tolerable data loss at 15 minutes. Which DRP specification satisfies governance alignment?
- **ID Stem**: Dalam Business Impact Analysis (BIA), pimpinan perbendaharaan menetapkan Maximum Tolerable Downtime (MTD) penyelesaian transfer dana sebesar 6 jam dan kehilangan data maksimum yang dapat ditoleransi sebesar 15 menit. Spesifikasi DRP mana yang memenuhi keselarasan tata kelola?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CP-2 — Contingency Plan Objectives (RTO, RPO, MTD Alignment) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** RTO of 15 minutes and RPO of 6 hours implemented through daily midnight batch snapshots. | **ID:** RTO 15 menit dan RPO 6 jam yang diterapkan lewat snapshot batch tengah malam harian.
  - _Rationale EN_: Conflates RTO with RPO and fails the 15-minute RPO mandate using midnight snapshots.
  - _Rationale ID_: Menukar definisi RTO dan RPO serta melanggar mandat RPO 15 menit dengan snapshot tengah malam.
- [   ] `opt_1`: **EN:** RTO of 8 hours and RPO of 15 minutes compensated by manual spreadsheet reconciliation. | **ID:** RTO 8 jam dan RPO 15 menit yang dikompensasi melalui rekonsiliasi spreadsheet manual.
  - _Rationale EN_: An 8-hour RTO exceeds the 6-hour Maximum Tolerable Downtime ceiling.
  - _Rationale ID_: RTO 8 jam sudah melampaui batas maksimum waktu henti yang dapat ditoleransi (MTD 6 jam).
- [KEY] `opt_2`: **EN:** RTO of 4 hours (plus 2 hours business checks) and RPO of 15 minutes via near-sync replication. | **ID:** RTO 4 jam (plus 2 jam verifikasi bisnis) dan RPO 15 menit via replikasi hampir-sinkron.
  - _Rationale EN_: Correct: System RTO plus business Work Recovery Time (WRT) must fit within the 6-hour MTD, and RPO cannot exceed the 15-minute data-loss tolerance.
  - _Rationale ID_: Benar: RTO sistem ditambah waktu pemulihan kerja bisnis (WRT) harus berada di dalam MTD 6 jam, dan RPO tidak boleh melampaui 15 menit.
- [   ] `opt_3`: **EN:** RTO of 6 hours and RPO of 6 hours backed by quarterly full-tape off-site shipments. | **ID:** RTO 6 jam dan RPO 6 jam dengan dukungan pengiriman pita penuh kuartalan ke luar lokasi.
  - _Rationale EN_: A 6-hour RPO exceeds the 15-minute transaction loss tolerance, and a 6-hour system RTO leaves zero time for business validation before MTD breaches.
  - _Rationale ID_: RPO 6 jam melampaui toleransi kehilangan data 15 menit, serta RTO 6 jam tidak menyisakan waktu verifikasi bisnis sebelum MTD terlewati.

- **Explanation (EN)**: In continuity governance, RTO defines maximum system restoration duration (with RTO + WRT <= MTD), whereas RPO defines the maximum acceptable data-loss window measured backward from the disruption.
- **Explanation (ID)**: Dalam tata kelola kelangsungan bisnis, RTO menentukan durasi pemulihan sistem maksimum (dengan RTO + WRT <= MTD), sedangkan RPO menentukan jendela kehilangan data maksimum yang dapat diterima.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0041 — secops_testing | L2 (Apply / quantitative)

- **EN Stem**: An order-fulfillment hub loses $40,000 per hour of system downtime and incurs $25,000 per hour of lost transactions that must be manually reconstructed (governed by RPO). Under a single major outage, Tier A provides RTO = 5 hours and RPO = 4 hours. Tier B provides RTO = 2 hours and RPO = 0.5 hours. How much single-event loss does Tier B save compared with Tier A?
- **ID Stem**: Sebuah pusat pemenuhan pesanan merugi $40.000 per jam saat sistem mati dan menanggung $25.000 per jam transaksi hilang yang harus direkonstruksi manual (ditentukan RPO). Pada satu gangguan besar, Tier A memberi RTO = 5 jam dan RPO = 4 jam, sedangkan Tier B memberi RTO = 2 jam dan RPO = 0,5 jam. Berapa penghematan kerugian per kejadian dari Tier B dibanding Tier A?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Business Impact Analysis — RTO & RPO Loss Modeling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $120,000 saved per outage event | **ID:** Penghematan $120.000 per kejadian gangguan
  - _Rationale EN_: Counts only the 3-hour RTO downtime savings (3 × $40,000) while ignoring the 3.5-hour RPO data reconstruction savings ($87,500).
  - _Rationale ID_: Hanya menghitung penghematan RTO 3 jam (3 × $40.000) tanpa memasukkan penghematan rekonstruksi data RPO 3,5 jam ($87.500).
- [   ] `opt_1`: **EN:** $240,000 saved per outage event | **ID:** Penghematan $240.000 per kejadian gangguan
  - _Rationale EN_: Miscalculates Tier B RPO reconstruction cost as zero or applies $40,000/hr to RPO hours as well.
  - _Rationale ID_: Salah menganggap biaya rekonstruksi RPO Tier B nol atau mengenakan tarif $40.000/jam pada jam RPO.
- [   ] `opt_2`: **EN:** $185,000 saved per outage event | **ID:** Penghematan $185.000 per kejadian gangguan
  - _Rationale EN_: Applies incorrect RPO hours or subtracts Tier B downtime inconsistently.
  - _Rationale ID_: Memakai jam RPO keliru atau mengurangi biaya waktu henti Tier B secara tidak tepat.
- [KEY] `opt_3`: **EN:** $207,500 saved per outage | **ID:** Hemat $207.500 per gangguan
  - _Rationale EN_: Correct: Tier A = (5 × $40k) + (4 × $25k) = $200k + $100k = $300k; Tier B = (2 × $40k) + (0.5 × $25k) = $80k + $12.5k = $92.5k; Savings = $300k − $92.5k = $207,500.
  - _Rationale ID_: Benar: Tier A = (5 × $40 rb) + (4 × $25 rb) = $300 rb; Tier B = (2 × $40 rb) + (0,5 × $25 rb) = $92,5 rb; Penghematan = $207.500.

- **Explanation (EN)**: Tier A single-event loss = (5 × $40,000) + (4 × $25,000) = $300,000. Tier B single-event loss = (2 × $40,000) + (0.5 × $25,000) = $92,500. Net single-event savings = $300,000 − $92,500 = $207,500.
- **Explanation (ID)**: Kerugian Tier A per kejadian = (5 × $40.000) + (4 × $25.000) = $300.000. Kerugian Tier B = (2 × $40.000) + (0,5 × $25.000) = $92.500. Penghematan per kejadian = $207.500.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0042 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: During a regional power and fiber outage, IT recovers core databases at the secondary cloud region inside its 4-hour RTO, yet customer claims processing stalls for two days because branch staff lack alternate communication protocols and manual fallback scripts. What governance gap caused this failure?
- **ID Stem**: Saat pemadaman listrik dan serat optik regional, TI berhasil memulihkan basis data inti di wilayah cloud sekunder dalam RTO 4 jam, namun pemrosesan klaim pelanggan terhenti dua hari karena staf cabang tidak memiliki protokol komunikasi alternatif maupun prosedur darurat manual. Celah tata kelola apa yang menyebabkan kegagalan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CP-2 & CP-4 — Contingency Plan Integration and Testing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Siloed DRP recovery disconnected from BCP operational workflows and staff fallback readiness. | **ID:** Eksekusi pemulihan DRP terisolasi yang terputus dari alur operasional BCP serta kesiapan cadangan staf.
  - _Rationale EN_: Correct: Technical IT recovery (DRP) alone cannot sustain operations unless integrated with BCP people, site, and manual process plans.
  - _Rationale ID_: Benar: Pemulihan teknis TI (DRP) saja tidak dapat menjaga operasional bila tidak terintegrasi dengan rencana SDM, fasilitas, dan proses BCP.
- [   ] `opt_1`: **EN:** Setting an overly aggressive 4-hour database RTO instead of extending system recovery to 48 hours. | **ID:** Menetapkan RTO basis data 4 jam yang terlalu agresif alih-alih memperpanjang pemulihan sistem menjadi 48 jam.
  - _Rationale EN_: IT met its 4-hour target; the bottleneck was missing business-side continuity procedures.
  - _Rationale ID_: TI sudah memenuhi target 4 jam; sumbatannya justru pada ketiadaan prosedur kelangsungan di sisi bisnis.
- [   ] `opt_2`: **EN:** Using secondary cloud failover instead of storing paper claims archives inside the primary data center. | **ID:** Memakai failover cloud sekunder alih-alih menyimpan arsip klaim kertas di pusat data primer.
  - _Rationale EN_: Cloud failover succeeded; storing paper inside a primary site hit by outage would worsen availability.
  - _Rationale ID_: Failover cloud justru berhasil; menyimpan kertas di lokasi primer yang mati akan memperburuk ketersediaan.
- [   ] `opt_3`: **EN:** Failing to encrypt database replication streams between primary and secondary cloud availability zones. | **ID:** Gagal mengenkripsi aliran replikasi basis data antara zona ketersediaan cloud primer dan sekunder.
  - _Rationale EN_: Replication encryption is a confidentiality control, not the reason branch staff lacked operational continuity playbooks.
  - _Rationale ID_: Enkripsi replikasi adalah kontrol kerahasiaan, bukan penyebab staf cabang tidak memiliki prosedur kelangsungan operasi.

- **Explanation (EN)**: DRP is a technical subset of BCP. True organizational resilience requires joint BCP/DRP validation so business units can reconnect to recovered IT systems and execute manual workarounds during transition.
- **Explanation (ID)**: DRP adalah bagian teknis dari BCP. Ketahanan organisasi yang nyata menuntut validasi gabungan BCP dan DRP agar unit bisnis mampu terhubung kembali ke sistem TI pulih serta menjalankan prosedur darurat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0043 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: After two years of paper tabletop exercises, an audit committee wants live technical evidence that the payment clearing platform can process transactions at its disaster recovery site without risking disruption to active customer payments. Which test type should the security manager authorize?
- **ID Stem**: Setelah dua tahun melakukan latihan tabletop di atas kertas, komite audit meminta bukti teknis nyata bahwa platform kliring pembayaran dapat memproses transaksi di lokasi pemulihan bencana tanpa mengganggu pembayaran pelanggan aktif. Jenis pengujian mana yang harus disetujui manajer keamanan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CP-4 — Contingency Plan Testing Methodologies | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A checklist verification confirming backup storage invoices were paid to the cloud provider each month. | **ID:** Verifikasi daftar periksa yang memastikan faktur penyimpanan cadangan dibayar ke penyedia cloud setiap bulan.
  - _Rationale EN_: Invoice checks prove billing status, not recoverability or transaction processing readiness.
  - _Rationale ID_: Pemeriksaan faktur hanya membuktikan pembayaran, bukan kesiapan pemulihan maupun pemrosesan transaksi.
- [KEY] `opt_1`: **EN:** A parallel test processing representative workloads at the DR site while primary production remains live. | **ID:** Pengujian paralel yang memproses beban kerja representatif di lokasi DR sementara sistem produksi primer tetap berjalan.
  - _Rationale EN_: Correct: Parallel testing validates technical failover and transaction throughput end-to-end without shutting down active production.
  - _Rationale ID_: Benar: Pengujian paralel memvalidasi failover teknis dan kapasitas transaksi secara menyeluruh tanpa mematikan sistem produksi aktif.
- [   ] `opt_2`: **EN:** An unannounced full-interruption test cutting power to the primary clearing data center during peak Friday volume. | **ID:** Pengujian interupsi penuh mendadak dengan memutus listrik pusat data kliring primer saat volume puncak hari Jumat.
  - _Rationale EN_: Unannounced full-interruption testing during peak traffic exposes the firm to severe operational and regulatory outage risk.
  - _Rationale ID_: Pengujian interupsi penuh mendadak saat jam sibuk memaparkan perusahaan pada risiko gangguan operasional dan sanksi regulasi.
- [   ] `opt_3`: **EN:** Another structured walkthrough reading checklists in a conference room with updated binder signatures. | **ID:** Penelusuran terstruktur berikutnya dengan membaca daftar periksa di ruang rapat disertai tanda tangan dokumen baru.
  - _Rationale EN_: Walkthroughs and tabletop exercises do not supply the live technical proof requested by the audit committee.
  - _Rationale ID_: Penelusuran dokumen tidak memberikan bukti teknis operasional nyata yang diminta komite audit.

- **Explanation (EN)**: Parallel testing progresses continuity assurance beyond tabletop walkthroughs—proving secondary systems operate and handle realistic workloads while protecting live production continuity.
- **Explanation (ID)**: Pengujian paralel meningkatkan kepastian pemulihan melampaui latihan tabletop—membuktikan sistem sekunder mampu berjalan dan memproses beban kerja realistis sambil tetap menjaga layanan produksi aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0044 — secops_testing | L4 (Evaluate / short_case)

- **EN Stem**: An EDR alert reveals active lateral-movement beacons originating from a hospital billing server that shares a data center switch with emergency-room telemetry systems. A junior analyst urges pulling the core switch uplink immediately. How should the Information Security Manager direct containment?
- **ID Stem**: Peringatan EDR mengungkap sinyal pergerakan lateral aktif yang berasal dari server penagihan rumah sakit yang berbagi switch pusat data dengan sistem telemetri unit gawat darurat. Analis junior mendesak pemutusan uplink switch inti seketika. Bagaimana Manajer Keamanan Informasi harus mengarahkan penahanan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.3.1 — Choosing a Containment Strategy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Leave the billing server fully connected for two weeks to observe every tool the attacker deploys. | **ID:** Membiarkan server penagihan terhubung penuh selama dua minggu demi mengamati seluruh perangkat yang dipakai penyerang.
  - _Rationale EN_: Leaving active lateral movement uncontained invites ransomware encryption across adjacent hospital servers.
  - _Rationale ID_: Membiarkan pergerakan lateral aktif tanpa penahanan mengundang enkripsi ransomware ke server rumah sakit lainnya.
- [   ] `opt_1`: **EN:** Defer all isolation until the monthly safety committee meets. | **ID:** Menunda isolasi hingga rapat bulanan komite keselamatan tiba.
  - _Rationale EN_: Waiting weeks for a monthly committee allows catastrophic compromise spread.
  - _Rationale ID_: Menunggu rapat bulanan memberi waktu berminggu-minggu bagi penyebaran serangan yang fatal.
- [KEY] `opt_2`: **EN:** Isolate the billing server with host/ACL blocks while keeping clinical telemetry intact. | **ID:** Mengisolasi server penagihan lewat blokir host/ACL tanpa mengganggu telemetri klinis.
  - _Rationale EN_: Correct: Surgical containment stops attacker movement immediately without risking patient-safety telemetry outages.
  - _Rationale ID_: Benar: Penahanan terarah menghentikan pergerakan penyerang seketika tanpa mempertaruhkan telemetri keselamatan pasien.
- [   ] `opt_3`: **EN:** Pull the entire data center switch uplink immediately because stopping all traffic overrides clinical uptime. | **ID:** Mencabut seluruh uplink switch pusat data seketika karena penghentian total lalu lintas lebih utama daripada ketersediaan klinis.
  - _Rationale EN_: Indiscriminate core shutdown endangers emergency-room operations and violates proportional crisis management.
  - _Rationale ID_: Pemutusan switch inti secara membabi buta membahayakan operasi gawat darurat dan melanggar manajemen krisis yang proporsional.

- **Explanation (EN)**: Per NIST SP 800-61 Rev. 2, containment strategy balances damage control, evidence preservation, and service availability—preferring surgical host/VLAN containment over disruptive infrastructure shutdowns.
- **Explanation (ID)**: Berdasarkan NIST SP 800-61 Rev. 2, strategi penahanan menyeimbangkan pengendalian kerusakan, pelestarian bukti, dan ketersediaan layanan—memilih isolasi host/VLAN terarah daripada mematikan infrastruktur inti.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0045 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: Suspecting intellectual-property theft by a departing engineer, a department head wants IT to boot the engineer laptop directly and copy suspicious folders to a shared folder for HR review. Why must the security manager intervene?
- **ID Stem**: Karena mencurigai pencurian kekayaan intelektual oleh insinyur yang keluar, seorang kepala departemen meminta TI menyalakan laptop insinyur tersebut secara langsung dan menyalin folder mencurigakan ke folder bersama untuk ditinjau SDM. Mengapa manajer keamanan harus turun tangan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.3.2 — Evidence Gathering and Handling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** HR lacks technical rights to view employee laptops unless the departing engineer signs a consent form first. | **ID:** SDM tidak berhak meninjau laptop karyawan kecuali insinyur yang keluar menandatangani formulir persetujuan terlebih dahulu.
  - _Rationale EN_: Corporate-owned device inspection is governed by employment policy and legal counsel, not suspect consent.
  - _Rationale ID_: Pemeriksaan perangkat milik perusahaan diatur oleh kebijakan kerja dan tim hukum, bukan persetujuan terduga.
- [   ] `opt_1`: **EN:** Shared folders automatically strip file ownership metadata unless archived inside encrypted ZIP packages. | **ID:** Folder bersama otomatis menghapus metadata kepemilikan berkas kecuali diarsipkan dalam paket ZIP terenkripsi.
  - _Rationale EN_: The primary forensic failure is modifying the suspect drive before bit-stream imaging and lacking chain of custody.
  - _Rationale ID_: Kegagalan forensik utama adalah mengubah media terduga sebelum pencitraan bit-stream serta ketiadaan rantai kustodi.
- [   ] `opt_2`: **EN:** Forensic acquisition must begin by wiping free disk space so unrelated personal caches do not distract HR. | **ID:** Akuisisi forensik harus diawali penghapusan ruang disk bebas agar cache pribadi tidak mengganggu peninjauan SDM.
  - _Rationale EN_: Wiping free disk space destroys critical deleted-file artifacts and constitutes spoliation of evidence.
  - _Rationale ID_: Menghapus ruang disk bebas memusnahkan artefak berkas terhapus yang krusial dan merusak barang bukti.
- [KEY] `opt_3`: **EN:** Direct booting alters timestamps; acquire write-blocked images, hashes, and chain-of-custody logs. | **ID:** Menyalakan langsung merusak stempel waktu; ambil citra write-blocked, hash, dan log rantai kustodi.
  - _Rationale EN_: Correct: Forensic integrity and legal admissibility depend on preserving original media untouched, verifying cryptographic hashes, and logging custody.
  - _Rationale ID_: Benar: Integritas forensik dan kelayakan bukti hukum bergantung pada pelestarian media asli, verifikasi hash kriptografis, dan pencatatan rantai kustodi.

- **Explanation (EN)**: Forensic governance requires isolating suspect systems under legal-counsel direction, acquiring bit-stream copies through hardware write blockers, computing SHA-256 hashes, and maintaining unbroken chain-of-custody logs.
- **Explanation (ID)**: Tata kelola forensik menuntut isolasi perangkat terduga di bawah arahan penasihat hukum, akuisisi salinan bit-stream memakai write blocker, penghitungan hash SHA-256, dan pemeliharaan rantai kustodi tanpa putus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0046 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: Six months after a major cloud outage caused by an unreviewed firewall script, a nearly identical misconfiguration recurs because the prior post-mortem stopped once an operator was reprimanded. How should the security manager overhaul post-incident governance?
- **ID Stem**: Enam bulan setelah gangguan cloud besar akibat skrip firewall tanpa tinjauan, salah konfigurasi yang hampir identik terulang karena evaluasi insiden sebelumnya berhenti setelah seorang operator ditegur. Bagaimana manajer keamanan harus membenahi tata kelola pasca-insiden?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.4 — Post-Incident Activity & Lessons Learned | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Run structured blameless root-cause reviews converting systemic gaps into tracked control upgrades. | **ID:** Menjalankan tinjauan akar masalah terstruktur tanpa menyalahkan guna memperbaiki kontrol dan pipeline.
  - _Rationale EN_: Correct: Fixing systemic validation, peer review, and alerting gaps with tracked owners prevents human mistakes from recurring.
  - _Rationale ID_: Benar: Memperbaiki celah validasi sistemik, tinjauan rekan, dan peringatan berpemilik jelas mencegah kesalahan berulang.
- [   ] `opt_1`: **EN:** Escalate disciplinary sanctions so any engineer triggering a firewall outage faces automatic termination. | **ID:** Meningkatkan sanksi disiplin sehingga insinyur yang memicu gangguan firewall langsung menghadapi pemutusan kerja.
  - _Rationale EN_: Punitive blame drives cover-ups and delayed incident reporting while leaving broken deployment controls intact.
  - _Rationale ID_: Sanksi menghukum mendorong penyembunyian kesalahan dan pelaporan lambat sementara kontrol deployment tetap rapuh.
- [   ] `opt_2`: **EN:** Archive post-incident summaries internally without sharing findings across adjacent cloud engineering squads. | **ID:** Mengarsipkan ringkasan pasca-insiden secara internal tanpa membagikan temuan ke skuad rekayasa cloud lainnya.
  - _Rationale EN_: Restricting lessons learned prevents other engineering teams from fixing identical pipeline weaknesses.
  - _Rationale ID_: Membatasi pembelajaran membuat tim rekayasa lain tidak memperbaiki kelemahan pipeline yang sama.
- [   ] `opt_3`: **EN:** Limit post-incident meetings solely to major ransomware breaches rather than operational misconfigurations. | **ID:** Membatasi rapat pasca-insiden hanya untuk insiden ransomware besar, bukan salah konfigurasi operasional.
  - _Rationale EN_: Recurring availability and misconfiguration outages frequently precede severe security breaches.
  - _Rationale ID_: Gangguan ketersediaan dan salah konfigurasi berulang kerap menjadi pintu awal pelanggaran keamanan besar.

- **Explanation (EN)**: NIST SP 800-61 Rev. 2 Section 3.4 highlights Lessons Learned meetings to examine systemic detection, process, and control weaknesses, assigning formal corrective actions rather than individual blame.
- **Explanation (ID)**: NIST SP 800-61 Rev. 2 Bagian 3.4 menekankan rapat Lessons Learned untuk mengkaji kelemahan deteksi, proses, dan kontrol sistemik serta menetapkan tindak lanjut perbaikan resmi alih-alih menyalahkan individu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0047 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: Weekly scans flood infrastructure teams with 40,000 vulnerabilities prioritized strictly by raw CVSS base score, causing engineers to patch isolated lab servers ahead of internet-facing payment gateways with known active exploits. Which SLA governance adjustment fixes prioritization?
- **ID Stem**: Pemindaian mingguan membanjiri tim infrastruktur dengan 40.000 kerentanan yang diurutkan semata menurut skor dasar CVSS mentah, sehingga insinyur menambal server lab terisolasi sebelum gerbang pembayaran publik yang memiliki eksploit aktif. Penyesuaian tata kelola SLA mana yang memperbaiki prioritas?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: ID.RA-01 & ID.RA-08 — Risk-Based Vulnerability Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Set a uniform 60-day SLA for every severity tier so infrastructure teams have predictable sprint planning. | **ID:** Menetapkan SLA seragam 60 hari untuk seluruh tingkat keparahan agar tim infrastruktur memiliki perencanaan sprint yang stabil.
  - _Rationale EN_: A 60-day wait for actively exploited internet-facing flaws guarantees elevated breach risk.
  - _Rationale ID_: Penundaan 60 hari bagi celah publik yang aktif dieksploitasi membuka peluang kebocoran tinggi.
- [KEY] `opt_1`: **EN:** Adopt risk-based SLAs combining CVSS severity, active exploits, exposure, and asset criticality. | **ID:** Mengadopsi SLA berbasis risiko memakai keparahan CVSS, eksploit aktif, paparan, dan kekritisan aset.
  - _Rationale EN_: Correct: Contextual prioritization ensures actively exploited vulnerabilities on critical external assets receive immediate remediation.
  - _Rationale ID_: Benar: Prioritas kontekstual memastikan kerentanan yang aktif dieksploitasi pada aset eksternal kritis ditambal paling awal.
- [   ] `opt_2`: **EN:** Raise the patching threshold so only CVSS 10.0 flaws require remediation across all environments. | **ID:** Menaikkan ambang penambalan sehingga hanya celah CVSS 10,0 yang wajib diperbaiki di seluruh lingkungan.
  - _Rationale EN_: Many actively exploited ransomware vulnerabilities score between 7.0 and 9.8 and would be ignored under a 10.0 cutoff.
  - _Rationale ID_: Banyak kerentanan ransomware yang aktif dieksploitasi memiliki skor 7,0–9,8 dan akan terabaikan bila batasnya 10,0.
- [   ] `opt_3`: **EN:** Exclude non-production lab subnets from scanning completely while retaining raw CVSS sorting for production. | **ID:** Mengecualikan subnet lab non-produksi dari pemindaian sepenuhnya sambil tetap memakai urutan CVSS mentah di produksi.
  - _Rationale EN_: Raw CVSS sorting still fails to distinguish internet-exposed production payment APIs from internal low-impact servers.
  - _Rationale ID_: Pengurutan CVSS mentah tetap gagal membedakan API pembayaran publik dari server internal berisiko rendah.

- **Explanation (EN)**: NIST CSF 2.0 ID.RA and DE.CM support risk-based vulnerability management—combining base severity with threat intelligence (known exploited vulnerabilities), reachability, and asset criticality.
- **Explanation (ID)**: NIST CSF 2.0 ID.RA dan DE.CM mendukung manajemen kerentanan berbasis risiko—memadukan skor dasar dengan intelijen ancaman, keterjangkauan jaringan, dan kekritisan aset.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0048 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Before an external red team begins simulating attacks against cloud workloads and partner-hosted payment APIs, what foundational governance document must executive management and counsel finalize?
- **ID Stem**: Sebelum tim merah eksternal mulai menyimulasikan serangan terhadap beban kerja cloud dan API pembayaran yang dihosting mitra, dokumen tata kelola mendasar apa yang harus difinalisasi manajemen eksekutif dan penasihat hukum?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CA-8 — Penetration Testing Authorization & Rules of Engagement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A post-test invoice schedule deferring scope definition until vulnerabilities are documented in the final report. | **ID:** Jadwal tagihan pasca-uji yang menunda penetapan cakupan hingga kerentanan didokumentasikan dalam laporan akhir.
  - _Rationale EN_: Undefined scope risks unauthorized testing, legal liability, and unplanned outages.
  - _Rationale ID_: Cakupan yang tidak jelas berisiko memicu pengujian tanpa izin, tanggung jawab hukum, dan gangguan layanan.
- [   ] `opt_1`: **EN:** A SOC alert suppression whitelist turning off all production IDS logging during the two-week test. | **ID:** Daftar putih peredam peringatan SOC yang mematikan seluruh pencatatan IDS produksi selama dua minggu pengujian.
  - _Rationale EN_: Disabling IDS logging creates dangerous blind spots against real attackers and prevents evaluating SOC detection capability.
  - _Rationale ID_: Mematikan pencatatan IDS menciptakan titik buta terhadap serangan nyata dan menggagalkan evaluasi deteksi SOC.
- [KEY] `opt_2`: **EN:** Signed Rules of Engagement defining scope boundaries, methods, emergency stops, and partner approvals. | **ID:** Rules of Engagement tertandatangani yang menetapkan batas cakupan, metode, kontak darurat, dan izin mitra.
  - _Rationale EN_: Correct: Formal Rules of Engagement establish legal authorization, protect fragile systems, and coordinate cloud/partner boundaries.
  - _Rationale ID_: Benar: Rules of Engagement resmi menetapkan otorisasi hukum, melindungi sistem sensitif, dan menyelaraskan batas dengan mitra/penyedia cloud.
- [   ] `opt_3`: **EN:** A non-disclosure agreement alone so testers may independently probe any partner infrastructure they discover. | **ID:** Perjanjian kerahasiaan saja agar penguji bebas menguji infrastruktur mitra mana pun yang mereka temukan.
  - _Rationale EN_: An NDA protects confidentiality but grants zero legal authorization to attack partner-owned networks.
  - _Rationale ID_: NDA menjaga kerahasiaan namun tidak memberikan otorisasi hukum untuk menguji jaringan milik mitra.

- **Explanation (EN)**: Penetration test governance requires formal executive authorization through Rules of Engagement (RoE)—specifying in-scope targets, excluded systems, testing windows, escalation contacts, and external hosting clearances.
- **Explanation (ID)**: Tata kelola uji penetrasi menuntut otorisasi eksekutif resmi melalui Rules of Engagement (RoE)—menetapkan target masuk cakupan, sistem yang dikecualikan, jadwal pengujian, kontak eskalasi, serta izin penyedia eksternal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0049 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: Quarterly SOC metrics boast 100% SIEM log ingestion coverage, yet analysts face 18,000 daily alerts with 94% false positives, driving Mean Time to Detect (MTTD) up to 11 days. Which governance action restores operational effectiveness?
- **ID Stem**: Metrik kuartalan SOC membanggakan cakupan penarikan log SIEM 100%, namun analis menghadapi 18.000 peringatan harian dengan 94% positif palsu sehingga Mean Time to Detect (MTTD) melonjak ke 11 hari. Tindakan tata kelola mana yang memulihkan efektivitas operasional?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: DE.AE & RS.MA — Adverse Event Analysis and Incident Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Route low-priority SIEM alerts directly into an unmonitored archive index so analyst queues appear empty. | **ID:** Mengarahkan peringatan SIEM prioritas rendah langsung ke indeks arsip tak terpantau agar antrean analis tampak kosong.
  - _Rationale EN_: Hiding queues without fixing rule fidelity masks real compromises inside suppressed alerts.
  - _Rationale ID_: Menyembunyikan antrean tanpa menyetel kualitas aturan menutupi insiden nyata di balik peringatan yang dibuang.
- [   ] `opt_1`: **EN:** Require every Tier-1 analyst to close at least 400 alerts per shift under strict individual speed quotas. | **ID:** Mewajibkan setiap analis Tier-1 menutup minimal 400 peringatan per shift dengan kuota kecepatan individu yang ketat.
  - _Rationale EN_: Per-analyst closure quotas incentivize blind ticket closing without investigating true-positive threats.
  - _Rationale ID_: Kuota penutupan cepat mendorong analis menutup tiket tanpa menyelidiki ancaman positif sejati.
- [   ] `opt_2`: **EN:** Disconnect non-critical firewall and endpoint telemetry sources permanently to cut SIEM license volume. | **ID:** Memutus sumber telemetri firewall dan endpoint non-kritis secara permanen demi menekan volume lisensi SIEM.
  - _Rationale EN_: Removing endpoint visibility impairs forensic correlation across lateral movement paths.
  - _Rationale ID_: Menghapus visibilitas endpoint melemahkan korelasi forensik di sepanjang jalur pergerakan lateral.
- [KEY] `opt_3`: **EN:** Track alert precision, MTTD, and MTTR while tuning noisy detection rules. | **ID:** Melacak presisi peringatan, MTTD, dan MTTR sambil menyetel aturan deteksi bising.
  - _Rationale EN_: Correct: Measuring fidelity and response latency shifts SOC governance from raw log volume to actionable detection speed.
  - _Rationale ID_: Benar: Mengukur akurasi dan kecepatan respons menggeser tata kelola SOC dari sekadar volume log ke ketangkasan deteksi nyata.

- **Explanation (EN)**: Effective SOC governance pairs MTTD and MTTR targets with false-positive reduction and detection engineering—ensuring log ingestion translates into rapid, accurate threat response.
- **Explanation (ID)**: Tata kelola SOC yang efektif memadukan target MTTD dan MTTR dengan penurunan positif palsu serta rekayasa deteksi—memastikan pengumpulan log berujung pada respons ancaman yang cepat dan akurat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CISM-0050 — secops_testing | L4 (Evaluate / short_case)

- **EN Stem**: Forty-eight hours into investigating confirmed unauthorized access to a customer portal, forensics has verified database exfiltration but needs three more days to finalize the exact affected user list, while statutory privacy rules enforce a 72-hour notice deadline. What should the security manager advise crisis leadership?
- **ID Stem**: Empat puluh delapan jam sejak investigasi akses tidak sah terkonfirmasi pada portal pelanggan, tim forensik memverifikasi adanya eksfiltrasi basis data namun butuh tiga hari lagi untuk memfinalkan daftar pengguna terdampak, sementara aturan privasi mewajibkan batas notifikasi 72 jam. Apa saran manajer keamanan kepada pimpinan krisis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 2.3.4 — External Information Sharing & Crisis Coordination | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Submit a preliminary 72-hour regulatory notice with verified facts and update once forensics completes. | **ID:** Mengajukan notifikasi regulasi awal 72 jam berisi fakta terverifikasi lalu pembaruan pasca-forensik.
  - _Rationale EN_: Correct: Phased statutory reporting satisfies legal deadlines without publishing speculative or inaccurate conclusions.
  - _Rationale ID_: Benar: Pelaporan bertahap memenuhi tenggat hukum tanpa memublikasikan spekulasi atau kesimpulan yang belum akurat.
- [   ] `opt_1`: **EN:** Delay any regulatory communication for five days until every single forensic hash and user record is finalized. | **ID:** Menunda seluruh komunikasi ke regulator selama lima hari hingga setiap hash forensik dan catatan pengguna rampung.
  - _Rationale EN_: Missing statutory 72-hour deadlines when exfiltration is already confirmed compounds regulatory sanctions.
  - _Rationale ID_: Melewati tenggat wajib 72 jam saat eksfiltrasi sudah terkonfirmasi memperberat sanksi regulasi.
- [   ] `opt_2`: **EN:** Issue an immediate public social-media apology estimating maximum database size before legal counsel reviews the scope. | **ID:** Menerbitkan permintaan maaf publik di media sosial seketika dengan memperkirakan ukuran maksimum basis data sebelum tinjauan penasihat hukum.
  - _Rationale EN_: Unverified public speculation creates severe legal liability and stakeholder panic.
  - _Rationale ID_: Spekulasi publik tanpa verifikasi memicu liabilitas hukum berat dan kepanikan pemangku kepentingan.
- [   ] `opt_3`: **EN:** Ask the forensic retainer firm to classify the incident as an unconfirmed internal test until remediation ends. | **ID:** Meminta firma forensik eksternal mengklasifikasikan insiden sebagai uji coba internal tak terkonfirmasi hingga pemulihan selesai.
  - _Rationale EN_: Misrepresenting a confirmed breach breaches ethics, governance integrity, and statutory reporting laws.
  - _Rationale ID_: Memanipulasi klasifikasi kebocoran terkonfirmasi melanggar etika, integritas tata kelola, dan hukum pelaporan wajib.

- **Explanation (EN)**: NIST SP 800-61 Rev. 2 and modern privacy frameworks support phased breach reporting: communicate confirmed facts, containment status, and next-update timelines within statutory deadlines in partnership with legal counsel.
- **Explanation (ID)**: NIST SP 800-61 Rev. 2 serta kerangka privasi modern mendukung pelaporan insiden bertahap: menyampaikan fakta terkonfirmasi, status penahanan, dan jadwal pembaruan berikutnya dalam tenggat hukum bersama penasihat hukum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

