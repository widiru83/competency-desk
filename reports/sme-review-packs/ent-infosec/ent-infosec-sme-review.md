# SME Offline Review Sheet — ENT-INFOSEC (v1.9.0)

- **Generated**: `2027-01-01T22:05:21.479Z`
- **Package Version**: `v1.9.0`
- **Package SHA-256**: `e49bd8ccdbc6872b79672455d4a6180d8e69a86a368e537336751feaceec2590`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## ENT-INFOSEC-0001 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: Containerized shipping terminal executives adopt NIST CSF 2.0 across crane control rooms and booking APIs. Their operations lead asks where the new Govern (GV) function belongs relative to Identify, Protect, Detect, Respond, and Recover. Which framing fits?
- **ID Stem**: Eksekutif terminal peti kemas mengadopsi NIST CSF 2.0 untuk ruang kendali derek dan API pemesanan. Pimpinan operasi bertanya di mana posisi fungsi baru Govern (GV) dibanding Identify, Protect, Detect, Respond, dan Recover. Kerangka mana yang tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern Function — Cross-Cutting Strategic Alignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Final post-incident review stage executed right after Recover finishes. | **ID:** Tahap tinjauan pascainsiden yang dijalankan sesudah Recover selesai.
  - _Rationale EN_: Govern operates continuously ahead of and alongside operational functions rather than waiting for post-incident recovery.
  - _Rationale ID_: Govern berjalan berkelanjutan sebelum dan sepanjang fungsi operasional, bukan menunggu pemulihan pascainsiden.
- [   ] `opt_1`: **EN:** Technical firewall replacement module focused on blocking unauthorized yard radio traffic. | **ID:** Modul teknis pengganti firewall yang berfokus memblokir lalu lintas radio lapangan.
  - _Rationale EN_: Perimeter filtering belongs under Protect controls, whereas Govern addresses strategy, policy, and leadership oversight.
  - _Rationale ID_: Penyaringan perimeter masuk kontrol Protect, sedangkan Govern mengatur strategi, kebijakan, dan pengawasan pimpinan.
- [   ] `opt_2`: **EN:** Replacement label that retires Identify so asset inventories move under vendor legal teams. | **ID:** Label pengganti yang menghapus Identify agar inventaris aset berpindah ke tim hukum vendor.
  - _Rationale EN_: Identify remains a distinct CSF 2.0 function for asset discovery, risk assessment, and improvement tracking.
  - _Rationale ID_: Identify tetap menjadi fungsi terpisah di CSF 2.0 untuk pemetaan aset, penilaian risiko, dan pelacakan perbaikan.
- [KEY] `opt_3`: **EN:** Cross-cutting function setting context, roles, policy, and risk oversight for all five. | **ID:** Fungsi lintas sektor yang menetapkan konteks, peran, kebijakan, dan pengawasan risiko.
  - _Rationale EN_: Correct: CSF 2.0 places Govern across the whole framework so strategy and accountability guide every operational function.
  - _Rationale ID_: Benar: CSF 2.0 menempatkan Govern melintasi seluruh kerangka agar strategi dan akuntabilitas memandu tiap fungsi operasional.

- **Explanation (EN)**: NIST CSF 2.0 elevates Govern (GV) to a sixth, cross-cutting function encompassing organizational context, risk management strategy, roles and responsibilities, policies, oversight, and cybersecurity supply chain risk management.
- **Explanation (ID)**: NIST CSF 2.0 menetapkan Govern (GV) sebagai fungsi keenam lintas sektor yang mencakup konteks organisasi, strategi risiko, peran dan tanggung jawab, kebijakan, pengawasan, serta risiko rantai pasok siber.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0002 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: National payment clearinghouse auditors note the CISO reports directly to the VP of Platform Delivery, who routinely vetoes patching delays to protect feature release bonuses. Which charter change restores effective security oversight?
- **ID Stem**: Auditor lembaga kliring pembayaran nasional mencatat CISO melapor langsung kepada VP Platform Delivery yang kerap memveto penundaan tambalan demi bonus rilis fitur. Perubahan piagam mana yang memulihkan pengawasan keamanan efektif?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security and Risk Management — Security Charter and Reporting Independence | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Grant board risk committee reporting, clear veto power, and annual charter review. | **ID:** Beri jalur lapor komite risiko direksi, wewenang veto, dan tinjauan piagam.
  - _Rationale EN_: Correct: Independent reporting and board-ratified authority prevent delivery incentives from silencing critical control gaps.
  - _Rationale ID_: Benar: Jalur pelaporan independen dan mandat direksi mencegah insentif rilis menutupi celah kontrol kritis.
- [   ] `opt_1`: **EN:** Transfer CISO sign-off to the regional marketing director handling merchant press announcements. | **ID:** Pindahkan persetujuan CISO ke direktur pemasaran regional yang mengurus siaran pers mitra.
  - _Rationale EN_: Commercial communications leadership lacks technical risk accountability and introduces unrelated reputational incentives.
  - _Rationale ID_: Pimpinan komunikasi pemasaran tidak memegang akuntabilitas risiko teknis dan justru menimbulkan konflik baru.
- [   ] `opt_2`: **EN:** Leave reporting unchanged while instructing SOC analysts to file verbal warnings after releases. | **ID:** Biarkan struktur tetap sama sambil meminta analis SOC menyampaikan peringatan lisan usai rilis.
  - _Rationale EN_: Informal post-release remarks fail to create enforceable pre-deployment risk accountability or audit traceability.
  - _Rationale ID_: Peringatan lisan setelah rilis tidak membentuk akuntabilitas risiko sebelum penerapan maupun jejak audit resmi.
- [   ] `opt_3`: **EN:** Dissolve the charter so settlement teams write separate local standards. | **ID:** Bubarkan piagam agar tiap tim layanan kliring membuat aturan sendiri.
  - _Rationale EN_: Fragmented team-authored rules create inconsistent trust boundaries and blind spots across clearinghouse transactions.
  - _Rationale ID_: Aturan terpisah per tim memicu batas kepercayaan tidak konsisten dan titik buta pada transaksi kliring.

- **Explanation (EN)**: A formal information security charter ratified by executive leadership defines mission, scope, enforcement powers, and independent reporting lines (such as CISO-to-CRO/Audit Committee access) to eliminate delivery-vs-security conflicts.
- **Explanation (ID)**: Piagam keamanan informasi resmi yang disahkan direksi menetapkan misi, cakupan, wewenang penegakan, dan jalur pelaporan independen ke komite risiko/audit agar konflik antara target rilis dan keamanan terselesaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0003 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: Cooperative life insurer risk officers track annual fraud loss totals, yet those figures surface months after payouts vanish. They want a leading Key Risk Indicator (KRI) tied to claims-portal risk appetite. Which indicator fits best?
- **ID Stem**: Pejabat risiko asuransi jiwa koperasi memantau total kerugian penipuan tahunan, tetapi angka itu baru muncul berbulan-bulan setelah dana cair. Mereka memerlukan Key Risk Indicator (KRI) pendahulu selaras selera risiko portal klaim. Mana yang paling tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Monitoring — Leading KRIs and Appetite Thresholds | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Annual catering spend for quarterly actuarial committee meetings. | **ID:** Belanja konsumsi tahunan bagi rapat kuartalan komite aktuaria.
  - _Rationale EN_: Administrative meeting expenditure has no causal link to cybersecurity exposure or claims authorization integrity.
  - _Rationale ID_: Pengeluaran konsumsi rapat tidak memiliki hubungan kausal terhadap eksposur siber maupun integritas klaim.
- [KEY] `opt_1`: **EN:** Share of privileged adjuster accounts lacking FIDO2 MFA against a 2% ceiling. | **ID:** Porsi akun penilai klaim istimewa tanpa MFA FIDO2 terhadap ambang batas 2%.
  - _Rationale EN_: Correct: Tracking MFA coverage gaps highlights rising takeover exposure early enough to act before fraudulent payouts occur.
  - _Rationale ID_: Benar: Cakupan MFA menunjukkan naiknya eksposur pengambilalihan akun lebih dini sebelum pencairan palsu terjadi.
- [   ] `opt_2`: **EN:** Count of policyholder claim breaches already settled by legal counsel two quarters earlier. | **ID:** Jumlah pelanggaran klaim nasabah yang sudah diselesaikan tim hukum dua kuartal sebelumnya.
  - _Rationale EN_: Closed legal settlements measure historical damage rather than giving early warning of current portal risk drift.
  - _Rationale ID_: Penyelesaian hukum masa lalu mengukur kerugian historis, bukan peringatan dini atas kenaikan risiko saat ini.
- [   ] `opt_3`: **EN:** Total megabytes of archived PDF policy booklets stored in cold regional branch vaults. | **ID:** Total megabyte arsip PDF polis lama yang tersimpan dalam gudang dingin kantor cabang.
  - _Rationale EN_: Static archive volume correlates weakly with active claims-portal takeover probability or control degradation.
  - _Rationale ID_: Volume arsip statis berkorelasi lemah terhadap peluang pengambilalihan akun aktif maupun pelemahan kontrol.

- **Explanation (EN)**: Key Risk Indicators (KRIs) translate abstract risk appetite statements into quantifiable early-warning signals with amber/red thresholds—unlike lagging loss counts that document harm only after it has materialized.
- **Explanation (ID)**: Key Risk Indicator (KRI) menerjemahkan selera risiko menjadi sinyal peringatan dini terukur dengan ambang kuning/merah—berbeda dari angka kerugian lampau yang baru terlihat sesudah insiden terjadi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0004 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: Cold-chain pharmaceutical MES engineers value a sterile filling line at $4,000,000. A ransomware halt destroys 25% of that value (Exposure Factor = 0.25) and historical industry data indicates one event every 4 years (ARO = 0.25). What are SLE and ALE?
- **ID Stem**: Insinyur MES farmasi rantai dingin menilai lini pengisian steril sebesar $4.000.000. Henti ransomware menggerus 25% nilai tersebut (EF = 0,25) dan data historis menunjukkan satu kejadian tiap 4 tahun (ARO = 0,25). Berapa nilai SLE dan ALE?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Quantitative Risk Modeling — SLE, ARO, and ALE Computation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** SLE = $250,000 per event; ALE = $62,500 per year expected exposure. | **ID:** SLE = $250.000 per kejadian; ALE = $62.500 eksposur tahunan.
  - _Rationale EN_: Multiplying the exposure factor twice understates single-incident sterile-line damage by 75 percent.
  - _Rationale ID_: Mengalikan faktor eksposur dua kali mengecilkan kerugian satu insiden lini steril sebesar 75 persen.
- [   ] `opt_1`: **EN:** SLE = $1,000,000 per event; ALE = $4,000,000 per year expected exposure. | **ID:** SLE = $1.000.000 per kejadian; ALE = $4.000.000 eksposur tahunan.
  - _Rationale EN_: Multiplying SLE by 4 years instead of dividing by 4 inflates expected annual loss sixteenfold.
  - _Rationale ID_: Mengalikan SLE dengan 4 tahun alih-alih membagi 4 membesarkan kerugian tahunan enam belas kali lipat.
- [KEY] `opt_2`: **EN:** SLE = $1,000,000 per event; ALE = $250,000 per year expected exposure. | **ID:** SLE = $1.000.000 per kejadian; ALE = $250.000 eksposur tahunan.
  - _Rationale EN_: Correct: SLE = $4M × 0.25 = $1M; ALE = $1M × 0.25 = $250,000 annualized baseline risk.
  - _Rationale ID_: Benar: SLE = $4 juta × 0,25 = $1 juta; ALE = $1 juta × 0,25 = $250.000 risiko tahunan.
- [   ] `opt_3`: **EN:** SLE = $1,000,000 per event; ALE = $1,000,000 per year expected exposure. | **ID:** SLE = $1.000.000 per kejadian; ALE = $1.000.000 eksposur tahunan.
  - _Rationale EN_: Forgetting to multiply SLE by ARO = 0.25 treats a once-in-four-years loss as an annual certainty.
  - _Rationale ID_: Melupakan pengalian SLE dengan ARO = 0,25 menganggap kerugian empat tahunan terjadi setiap tahun.

- **Explanation (EN)**: Quantitative exposure calculates SLE = AV × EF = $4,000,000 × 0.25 = $1,000,000 per incident, then annualizes with ARO = 1/4 = 0.25 to yield ALE = $250,000/yr—setting the rational ceiling for safeguard investment.
- **Explanation (ID)**: Eksposur kuantitatif dihitung dari SLE = AV × EF = $4.000.000 × 0,25 = $1.000.000 per insiden, lalu dikalikan ARO = 1/4 = 0,25 sehingga ALE = $250.000/tahun sebagai patokan anggaran kontrol.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0005 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: Municipal tax portal downtime carries a baseline ALE of $600,000/year. A managed WAF and DDoS control costing $120,000/year (amortized capex plus opex) cuts residual risk by 70%. What is the resulting Return on Security Investment (ROSI)?
- **ID Stem**: Gangguan portal pajak daerah membawa ALE awal $600.000/tahun. Layanan WAF dan DDoS seharga $120.000/tahun (amortisasi capex plus opex) memangkas risiko sisa sebesar 70%. Berapa Return on Security Investment (ROSI) kontrol tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Treatment Economics — Cost-Benefit and ROSI | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** ROSI = +350% (gross risk reduction $420,000 divided directly by $120,000). | **ID:** ROSI = +350% (penurunan risiko kotor $420.000 dibagi langsung $120.000).
  - _Rationale EN_: Omitting annual control cost from the numerator overstates net return by exactly 100 percentage points.
  - _Rationale ID_: Tidak mengurangi biaya kontrol tahunan pada pembilang melebihkan imbal hasil bersih sebesar tepat 100 poin persen.
- [   ] `opt_1`: **EN:** ROSI = +50% (residual ALE $180k less $120k divided by $120k). | **ID:** ROSI = +50% (ALE sisa $180 rb − $120 rb dibagi $120 rb).
  - _Rationale EN_: Residual loss ($180k) is damage still remaining after mitigation, not the financial loss prevented by the control.
  - _Rationale ID_: Risiko sisa ($180 ribu) adalah kerugian yang masih tersisa, bukan nilai kerugian yang berhasil dicegah kontrol.
- [   ] `opt_2`: **EN:** ROSI = +400% (baseline ALE $600,000 minus $120,000 divided by $120,000). | **ID:** ROSI = +400% (ALE awal $600.000 dikurangi $120.000 dibagi $120.000).
  - _Rationale EN_: Assuming zero residual risk ignores the remaining 30% exposure ($180,000/yr) that the control does not eliminate.
  - _Rationale ID_: Menganggap risiko sisa nol mengabaikan eksposur 30% ($180.000/thn) yang tidak dapat dihapus oleh kontrol.
- [KEY] `opt_3`: **EN:** ROSI = +250% ($420,000 avoided minus $120k cost = $300k net gain). | **ID:** ROSI = +250% (hemat $420 rb − biaya $120 rb = untung $300 rb).
  - _Rationale EN_: Correct: Mitigated ALE is $420k; subtracting $120k cost leaves $300k net benefit, giving $300k ÷ $120k = +250%.
  - _Rationale ID_: Benar: ALE terhindar $420 ribu dikurangi biaya $120 ribu menyisakan $300 ribu, sehingga $300 ribu ÷ $120 ribu = +250%.

- **Explanation (EN)**: ROSI nets the annual cost of the safeguard against avoided losses: ALE_after = $600k × 0.30 = $180k, risk reduction = $420k, net benefit = $420k − $120k = $300k, and ROSI = $300k ÷ $120k = +250%.
- **Explanation (ID)**: ROSI memperhitungkan biaya tahunan kontrol terhadap kerugian yang dicegah: ALE_sisa = $600 rb × 0,30 = $180 rb, pengurangan = $420 rb, manfaat bersih = $300 rb, dan ROSI = $300 rb ÷ $120 rb = +250%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0006 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: Civil aviation MRO hangar engineers complete security testing on a new aircraft-parts tracking system under NIST SP 800-37 Rev. 2. Two medium findings remain open on a Plan of Action and Milestones (POA&M). Who holds authority to grant the Authorization to Operate (ATO)?
- **ID Stem**: Insinyur hanggar MRO penerbangan sipil menuntaskan uji keamanan sistem pelacakan suku cadang sesuai NIST SP 800-37 Rev. 2. Dua temuan sedang masih terbuka pada POA&M. Siapa yang berwenang menerbitkan Authorization to Operate (ATO)?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-37R2` — NIST SP 800-37 Rev. 2: Risk Management Framework for Information Systems and Organizations (Section: RMF Authorize Step — ATO and Authorizing Official Accountability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Designated Authorizing Official accepting documented residual risk with tracked POA&M dates. | **ID:** Authorizing Official resmi yang menerima risiko sisa terdokumentasi beserta jadwal POA&M.
  - _Rationale EN_: Correct: SP 800-37 assigns formal risk-acceptance and ATO authority to a senior executive Authorizing Official.
  - _Rationale ID_: Benar: SP 800-37 menempatkan wewenang penerimaan risiko resmi dan penerbitan ATO pada Authorizing Official eksekutif.
- [   ] `opt_1`: **EN:** External penetration tester who wrote the hangar assessment report inside the test lab. | **ID:** Penguji penetrasi eksternal yang menulis laporan penilaian hanggar dari laboratorium uji.
  - _Rationale EN_: Assessors furnish objective evidence; granting ATO would violate independence and transfer executive risk ownership.
  - _Rationale ID_: Asesor hanya menyediakan bukti objektif; menerbitkan ATO merusak independensi dan mengaburkan kepemilikan risiko.
- [   ] `opt_2`: **EN:** Parts warehouse shift lead who wants the barcode login queue opened before morning takeoff. | **ID:** Ketua sif gudang suku cadang yang ingin antrean login barcode segera dibuka sebelum pagi.
  - _Rationale EN_: Operational throughput pressure does not confer enterprise-wide risk-acceptance authority under RMF governance.
  - _Rationale ID_: Kebutuhan kecepatan operasional gudang tidak memberikan wewenang penerimaan risiko tingkat organisasi dalam RMF.
- [   ] `opt_3`: **EN:** Third-party SaaS account executive offering verbal reassurance about cloud uptime goals. | **ID:** Eksekutif akun SaaS pihak ketiga yang memberi jaminan lisan atas target waktu aktif cloud.
  - _Rationale EN_: Vendor assurances support evidence review, whereas accountability for residual hangar risk rests internally.
  - _Rationale ID_: Jaminan lisan vendor bukan dasar hukum; akuntabilitas atas risiko sisa hanggar tetap berada di internal.

- **Explanation (EN)**: NIST SP 800-37 Rev. 2 structures seven steps (Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor). Independent assessors document control effectiveness, while the Authorizing Official explicitly signs off on residual risk in the ATO.
- **Explanation (ID)**: NIST SP 800-37 Rev. 2 memuat tujuh langkah (Prepare hingga Monitor). Asesor independen menilai efektivitas kontrol, sedangkan Authorizing Official secara resmi menandatangani penerimaan risiko sisa melalui ATO.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0007 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: Regional rail ticketing operators onboard 140 vendors annually, ranging from station window cleaners to the hosted fare-card processor handling 2 million daily riders. Compliance reviewers cannot inspect all 140 equally. How should they tier assurance?
- **ID Stem**: Operator tiket kereta regional mendaftarkan 140 vendor per tahun, mulai pembersih kaca stasiun hingga pemroses kartu tarif untuk 2 juta penumpang harian. Tim kepatuhan tidak sanggup mengaudit semuanya setara. Bagaimana penjenjangan asuransinya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Cybersecurity Supply Chain Risk Management — Vendor Tiering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Select audit frequency alphabetically by vendor legal name rather than system connectivity. | **ID:** Tentukan frekuensi audit urut abjad nama hukum vendor alih-alih keterhubungan sistem.
  - _Rationale EN_: Arbitrary alphabetical rotation ignores network access privileges, regulated records, and transit outage blast radius.
  - _Rationale ID_: Rotasi abjad mengabaikan hak akses jaringan, data teregulasi, serta luas dampak gangguan transportasi.
- [KEY] `opt_1`: **EN:** Place fare processor in Tier-1 for SOC 2/ISO audits, breach SLAs, and audit rights. | **ID:** Masukkan pemroses tarif ke Tingkat-1 dengan audit SOC 2/ISO, SLA insiden, dan hak audit.
  - _Rationale EN_: Correct: Inherent risk from payment data and live availability justifies intensive continuous oversight on Tier-1 partners.
  - _Rationale ID_: Benar: Risiko bawaan dari data pembayaran dan ketersediaan layanan menuntut pengawasan intensif pada mitra Tingkat-1.
- [   ] `opt_2`: **EN:** Send an identical 300-question encryption survey to window cleaners and card processors alike. | **ID:** Kirim kuesioner enkripsi 300 butir yang sama kepada pembersih kaca dan pemroses kartu.
  - _Rationale EN_: Uniform heavy reviews waste assessor bandwidth on negligible-risk services and dilute scrutiny of critical processors.
  - _Rationale ID_: Kuesioner seragam memboroskan tenaga penilai pada layanan berisiko rendah dan mengencerkan pengawasan pemroses kritis.
- [   ] `opt_3`: **EN:** Waive security checks whenever vendors renew annual cyber insurance. | **ID:** Bebaskan tinjauan keamanan bila vendor memperbarui polis asuransi siber.
  - _Rationale EN_: Insurance transfers some financial loss after an outage but does not prevent commuter data leaks or fare halts.
  - _Rationale ID_: Asuransi mengalihkan sebagian kerugian finansial, tetapi tidak mencegah kebocoran data maupun henti layanan tiket.

- **Explanation (EN)**: Effective third-party risk management (TPRM) classifies vendors by inherent risk—data sensitivity, privileged connectivity, and service criticality—so high-tier processors carry strict contractual breach-notification, attestation, and audit clauses.
- **Explanation (ID)**: Manajemen risiko pihak ketiga yang efektif mengelompokkan vendor berdasarkan risiko bawaan—sensitivitas data, akses istimewa, dan kekritisan layanan—sehingga mitra Tingkat-1 wajib memenuhi SLA notifikasi dan hak audit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0008 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: Satellite ground station engineers learn a critical defect hit a transitive JSON parser bundled inside several vendor decoder appliances. Manual vendor emails take weeks to answer. Which governance artifact accelerates rapid blast-radius identification?
- **ID Stem**: Insinyur stasiun bumi satelit mengetahui cacat kritis menyerang pustaka JSON transitif dalam sejumlah perangkat dekoder vendor. Email manual ke vendor memakan berminggu-minggu. Artefak tata kelola mana yang mempercepat pemetaan dampak?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Supply Chain Risk Management — SBOM and Component Provenance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disabling outbound telemetry logs on dish controllers to avoid third-party tracking noise. | **ID:** Mematikan log telemetri keluar pada pengendali antena demi menekan kebisingan pemantauan.
  - _Rationale EN_: Removing visibility leaves operators unable to verify whether vulnerable parser code paths execute in production.
  - _Rationale ID_: Menghapus visibilitas membuat operator gagal memastikan apakah jalur pustaka rentan aktif dipakai di produksi.
- [   ] `opt_1`: **EN:** Freeze firmware updates permanently once tracking dishes calibrate. | **ID:** Bekukan pembaruan firmware permanen setelah antena selesai kalibrasi.
  - _Rationale EN_: Indefinite update freezes leave known remotely reachable library defects unpatched across satellite links.
  - _Rationale ID_: Pembekuan pembaruan membiarkan cacat pustaka yang dapat diakses jaringan tetap terbuka tanpa perbaikan.
- [KEY] `opt_2`: **EN:** Signed machine-readable SBOMs (CycloneDX/SPDX) ingested into continuous inventory. | **ID:** SBOM terverifikasi tanda tangan (CycloneDX/SPDX) yang diimpor ke inventaris berkelanjutan.
  - _Rationale EN_: Correct: Standardized SBOM graphs pinpoint exact transitive package versions across every appliance in minutes.
  - _Rationale ID_: Benar: Grafik SBOM terstandar menunjukkan versi paket transitif terdampak pada seluruh perangkat dalam hitungan menit.
- [   ] `opt_3`: **EN:** Annual paper attestation signed by sales reps stating code contains zero open-source bugs. | **ID:** Surat pernyataan kertas tahunan staf penjualan bahwa kode bebas dari bug sumber terbuka.
  - _Rationale EN_: Blanket assurances contain no component version metadata and cannot locate newly disclosed transitive flaws.
  - _Rationale ID_: Pernyataan umum tanpa daftar versi komponen tidak dapat melacak celah transitif yang baru diumumkan.

- **Explanation (EN)**: A Software Bill of Materials (SBOM) in SPDX or CycloneDX format, paired with build provenance signatures and vulnerability-exploitability feeds (VEX), turns multi-week vendor guessing into deterministic dependency impact queries.
- **Explanation (ID)**: Software Bill of Materials (SBOM) berformat SPDX atau CycloneDX disertai tanda tangan asal build dan data VEX mengubah penelusuran manual berminggu-minggu menjadi kueri ketergantungan yang cepat dan pasti.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0009 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: On January 2, 2027, an outpatient radiology clinic chain in Indonesia reviews readiness fourteen days before PP 33/2026 enters into force (January 16, 2027, implementing UU No. 27/2022). Health imaging is specific personal data, yet DPIA templates and 72-hour breach workflows remain drafts. What should leadership prioritize now?
- **ID Stem**: Pada 2 Januari 2027, jaringan klinik radiologi rawat jalan di Indonesia meninjau kesiapan empat belas hari sebelum PP 33/2026 berlaku efektif (16 Januari 2027, aturan pelaksana UU No. 27/2022). Citra medis adalah data spesifik, tetapi templat DPIA dan alur insiden 72 jam masih draf. Apa prioritas pimpinan sekarang?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Privacy Controls — Impact Assessments and Breach Notification Readiness | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Defer all privacy remediation until late 2028 assuming another statutory grace period exists. | **ID:** Tunda seluruh pembenahan privasi hingga akhir 2028 dengan asumsi ada masa tenggang baru.
  - _Rationale EN_: UU 27/2022 has bound controllers since October 2024 and PP 33/2026 takes effect January 16, 2027—leaving no extra grace year.
  - _Rationale ID_: UU 27/2022 mengikat sejak Oktober 2024 dan PP 33/2026 efektif 16 Januari 2027 tanpa tambahan masa tenggang panjang.
- [   ] `opt_1`: **EN:** Publish raw MRI scan headers onto a public portal to prove transparency compliance. | **ID:** Publikasikan header mentah pindaian MRI ke portal umum guna membuktikan transparansi.
  - _Rationale EN_: Exposing identifiable health records publicly violates confidentiality and data-minimization duties severely.
  - _Rationale ID_: Mempublikasikan data medis teridentifikasi secara terbuka melanggar berat kerahasiaan dan prinsip minimasi data.
- [   ] `opt_2`: **EN:** Rename the reception desk clerk as DPO verbally without independence or privacy training. | **ID:** Tunjuk lisan petugas resepsionis sebagai PPDP tanpa independensi maupun pelatihan privasi.
  - _Rationale EN_: Appointing an untrained front-desk role without authority fails competency and conflict-free oversight duties.
  - _Rationale ID_: Penunjukan lisan tanpa kompetensi dan wewenang independen gagal memenuhi standar pengawasan perlindungan data.
- [KEY] `opt_3`: **EN:** Finalize RoPA, medical DPIA, DPO charter, and tested 72-hour breach notification workflow. | **ID:** Finalisasi RoPA, DPIA medis, piagam PPDP, serta uji alur notifikasi kebocoran 72 jam.
  - _Rationale EN_: Correct: Specific health data mandates documented impact assessments, accountable DPO oversight, and proven incident reporting ahead of January 16, 2027.
  - _Rationale ID_: Benar: Data kesehatan spesifik mewajibkan penilaian dampak, tata kelola PPDP, dan pelaporan insiden teruji sebelum 16 Januari 2027.

- **Explanation (EN)**: With UU No. 27/2022 enforceable since October 2024 and PP 33/2026 entering into force on January 16, 2027, controllers handling specific health data must operationalize RoPA, DPIAs, cross-border safeguards, DPO governance, and 3×24-hour breach notification immediately.
- **Explanation (ID)**: Karena UU No. 27/2022 mengikat sejak Oktober 2024 dan PP 33/2026 berlaku efektif 16 Januari 2027, pengendali data kesehatan spesifik wajib mengoperasionalkan RoPA, DPIA, perlindungan lintas negara, tata kelola PPDP, dan notifikasi kebocoran 3×24 jam.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0010 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: Maritime crew payroll managers want to send seafarer passport scans and bank details to an overseas AI analytics SaaS for fraud scoring. No transfer assessment or contractual data-processing addendum exists yet. Which prerequisite must be completed first?
- **ID Stem**: Manajer penggajian awak kapal ingin mengirim pindaian paspor dan nomor rekening pelaut ke SaaS analitik AI luar negeri untuk skoring penipuan. Belum ada penilaian transfer maupun adendum pemrosesan data. Prasyarat mana yang wajib diselesaikan dahulu?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Data Governance — Cross-Border Transfer Controls and Minimization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Run transfer/DPIA checks, execute binding clauses, and tokenize raw passports. | **ID:** Jalankan uji transfer/DPIA, teken klausul mengikat, dan tokenisasi paspor.
  - _Rationale EN_: Correct: Combining legal transfer mechanisms with data minimization reduces both statutory violation and exposure impact.
  - _Rationale ID_: Benar: Memadukan dasar transfer sah dan minimasi data menekan risiko pelanggaran hukum sekaligus dampak kebocoran.
- [   ] `opt_1`: **EN:** Upload full unmasked passport bundles tonight and sign vendor clauses next fiscal quarter. | **ID:** Unggah pindaian paspor penuh malam ini lalu tanda tangani klausul vendor kuartal depan.
  - _Rationale EN_: Transferring regulated identity records before safeguards take effect creates immediate unlawful processing exposure.
  - _Rationale ID_: Mengirim dokumen identitas sebelum pengaman aktif langsung menimbulkan risiko pemrosesan data tidak sah.
- [   ] `opt_2`: **EN:** Compress passport images inside unencrypted ZIP files sent via chat. | **ID:** Kompres paspor ke arsip ZIP terbuka yang dikirim lewat obrolan awak.
  - _Rationale EN_: Unencrypted ad-hoc chat attachments remove access logging, retention limits, and confidentiality protection.
  - _Rationale ID_: Lampiran obrolan tak terenkripsi menghilangkan pencatatan akses, batas retensi, serta perlindungan kerahasiaan.
- [   ] `opt_3`: **EN:** Rely on a generic website banner claiming analytics vendors bear full regulatory liability. | **ID:** Andalkan spanduk situs umum yang menyatakan vendor analitik menanggung seluruh sanksi.
  - _Rationale EN_: Unilateral disclaimers cannot erase a data controller’s statutory accountability for vetting cross-border processors.
  - _Rationale ID_: Penafian sepihak tidak menghapus akuntabilitas hukum pengendali data dalam menilai prosesor lintas negara.

- **Explanation (EN)**: Before transferring sensitive crew records across borders, controllers verify adequacy or execute binding contractual safeguards, document a DPIA, and minimize exposed attributes using tokenization or pseudonymization.
- **Explanation (ID)**: Sebelum mengirim data awak kapal melintasi batas negara, pengendali wajib memverifikasi kecukupan perlindungan atau klausul kontrak mengikat, menyusun DPIA, serta meminimalkan data melalui tokenisasi atau pseudonimisasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0011 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: University genomics cluster researchers run a $1.2M DNA sequencer tied to a vendor-locked legacy Windows controller that cannot receive current OS patches for nine months. What makes a policy exception defensible?
- **ID Stem**: Peneliti kluster genomik universitas mengoperasikan mesin sekuensing DNA senilai $1,2 juta yang terikat pengendali Windows lawas tak dapat ditambal selama sembilan bulan. Syarat apa yang membuat pengecualian kebijakan dapat dipertanggungjawabkan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Policy Management — Time-Bound Exceptions and Compensating Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deleting the sequencer asset record from CMDB so quarterly vulnerability scans turn green. | **ID:** Menghapus catatan aset mesin dari CMDB supaya laporan pemindaian kuartalan tampak hijau.
  - _Rationale EN_: Hiding assets fabricates compliance metrics while leaving the unpatched controller exposed without monitoring.
  - _Rationale ID_: Menyembunyikan aset memalsukan metrik kepatuhan sambil membiarkan perangkat rentan tanpa pemantauan nyata.
- [KEY] `opt_1`: **EN:** Time-bound approval, isolated VLAN/allowlist compensating controls, and 90-day renewal reviews. | **ID:** Persetujuan berbatas waktu, kontrol kompensasi VLAN/daftar izin, dan tinjauan ulang 90 hari.
  - _Rationale EN_: Correct: Formal risk-owner sign-off, compensatory isolation, and hard expiry dates prevent temporary waivers from turning permanent.
  - _Rationale ID_: Benar: Persetujuan pemilik risiko, isolasi kompensasi, dan tenggat keras mencegah pengecualian sementara menjadi permanen.
- [   ] `opt_2`: **EN:** Indefinite waiver signed by the PhD lab student waiving future audits permanently. | **ID:** Pengecualian tanpa batas waktu yang diteken mahasiswa doktoral guna menghapus audit mendatang.
  - _Rationale EN_: Lab students lack enterprise risk-acceptance authority, and open-ended waivers normalize unmitigated exposure.
  - _Rationale ID_: Mahasiswa tidak berwenang menerima risiko institusi, dan pengecualian tanpa tenggat melanggengkan celah terbuka.
- [   ] `opt_3`: **EN:** Granting the controller direct campus Wi-Fi and outbound web browsing for convenience. | **ID:** Memberi pengendali akses Wi-Fi kampus langsung dan penjelajahan web bebas agar praktis.
  - _Rationale EN_: Connecting an unpatchable medical research instrument to open networks dramatically expands ransomware exposure.
  - _Rationale ID_: Menyambungkan perangkat riset tak tertambal ke jaringan terbuka memperluas risiko ransomware secara drastis.

- **Explanation (EN)**: Exception governance accepts unavoidable operational constraints transparently: document business justification, enforce compensating isolation controls, obtain accountable owner approval, and bind expiry dates to scheduled remediation reviews.
- **Explanation (ID)**: Tata kelola pengecualian mengakui kendala operasional secara transparan: dokumentasikan alasan bisnis, terapkan kontrol kompensasi isolasi, peroleh persetujuan pemilik risiko, dan ikat tanggal kedaluwarsa dengan jadwal perbaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0012 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: Commercial ferry reservation group directors allocate 12 minutes at the quarterly board meeting for cybersecurity. The draft deck lists 4.8 million blocked port scans and raw switch CVEs with no business tie-in. What should replace it?
- **ID Stem**: Direksi grup reservasi feri komersial menyediakan 12 menit dalam rapat kuartalan untuk keamanan siber. Draf presentasi memuat 4,8 juta pemindaian port terblokir tanpa kaitan bisnis. Apa yang seharusnya menggantikannya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Oversight — Executive Risk Reporting and Outcomes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Single slide claiming zero breaches occurred historically so current investment needs nothing. | **ID:** Satu slide berisi klaim nol insiden masa lalu sehingga program tidak butuh anggaran baru.
  - _Rationale EN_: Past absence of detected breaches confuses luck or blind spots with verified resilience against emerging threats.
  - _Rationale ID_: Ketiadaan insiden terdeteksi menyamakan keberuntungan atau titik buta dengan ketahanan nyata terhadap ancaman.
- [   ] `opt_1`: **EN:** Unedited exploit proof videos shown to demonstrate attacker tools without control context. | **ID:** Video demonstrasi serangan mentah tanpa konteks kontrol untuk menakuti jajaran direksi.
  - _Rationale EN_: Sensational demonstrations alarm directors without quantifying actual ferry exposure or prioritized remediation trade-offs.
  - _Rationale ID_: Tayangan dramatis memicu kepanikan tanpa mengukur eksposur feri nyata maupun prioritas perbaikan terukur.
- [KEY] `opt_2`: **EN:** Briefing on top booking risks, recovery proofs, appetite drift, and funding. | **ID:** Ringkasan risiko pemesanan utama, bukti pulih, tren selera, dan opsi biaya.
  - _Rationale EN_: Correct: Framing controls around revenue disruption, safety, and funding choices enables fiduciary oversight.
  - _Rationale ID_: Benar: Mengaitkan kontrol dengan gangguan pendapatan, keselamatan, dan pilihan anggaran mendukung pengawasan direksi.
- [   ] `opt_3`: **EN:** Raw CSV export of perimeter packet drops across twelve terminal routers. | **ID:** Ekspor CSV mentah paket terblokir dari dua belas router terminal.
  - _Rationale EN_: Millions of unprocessed packet rows obscure strategic priorities and waste scarce board decision time.
  - _Rationale ID_: Jutaan baris paket mentah mengaburkan prioritas strategis dan menyita waktu pengambilan keputusan dewan.

- **Explanation (EN)**: Effective board briefings replace vanity volume metrics (pings/blocks) with decision-oriented indicators: residual exposure on critical business journeys, recovery SLA proof, risk-appetite variance, and clear cost-versus-risk options.
- **Explanation (ID)**: Laporan direksi yang efektif mengganti metrik volume semu dengan indikator pengambilan keputusan: eksposur sisa pada layanan inti, bukti uji SLA pemulihan, deviasi selera risiko, dan opsi biaya terhadap risiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0013 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: Water utility SCADA office admins proudly hit 99% completion on an annual 45-minute awareness video, yet three staff still submitted passwords to a fake invoice lure last month. Which metric pair best evaluates real human-risk progress?
- **ID Stem**: Admin kantor SCADA perusahaan air minum bangga meraih 99% penyelesaian video tahunan 45 menit, namun tiga staf tetap mengirim sandi ke jebakan faktur palsu bulan lalu. Pasangan metrik mana yang paling tepat mengukur perbaikan perilaku?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Awareness and Training — Behavioral Effectiveness Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Total mouse clicks per slide deck and percent of videos played with muted office speakers. | **ID:** Total klik tetikus pada slide dan persentase video diputar dengan pengeras suara senyap.
  - _Rationale EN_: Playback mechanics measure attendance compliance rather than real judgment under plausible lure pressure.
  - _Rationale ID_: Mekanik pemutaran hanya mengukur kehadiran administratif, bukan ketepatan keputusan saat menghadapi jebakan.
- [   ] `opt_1`: **EN:** Number of printable desk posters laminated for utility breakrooms across four districts. | **ID:** Jumlah poster meja berlaminasi yang ditempel di ruang istirahat empat wilayah dinas.
  - _Rationale EN_: Poster distribution counts physical output without verifying whether staff recognize or report malicious links.
  - _Rationale ID_: Jumlah poster mengukur keluaran fisik tanpa memastikan staf mampu mengenali maupun melaporkan tautan jahat.
- [   ] `opt_2`: **EN:** Public ranking board shaming lowest-scoring water technicians by full employee name. | **ID:** Papan peringkat terbuka yang mempermalukan nama lengkap teknisi berperingkat terendah.
  - _Rationale EN_: Punitive shaming drives staff to hide mistakes instead of promptly reporting suspected credential compromises.
  - _Rationale ID_: Mempermalukan staf mendorong mereka menyembunyikan kekeliruan alih-alih cepat melaporkan dugaan kebocoran.
- [KEY] `opt_3`: **EN:** Suspicious-message report rate, credential-submission drop, and mean time to report lures. | **ID:** Rasio pelaporan pesan mencurigakan, penurunan input sandi, dan rata-rata waktu lapor.
  - _Rationale EN_: Correct: Behavioral outcomes and fast reporting show whether employees actively interrupt real phishing attempts.
  - _Rationale ID_: Benar: Perilaku nyata dan kecepatan melapor membuktikan apakah pegawai aktif memutus upaya phishing.

- **Explanation (EN)**: Completion rates track participation only. Measuring report-to-click ratio, reduction in credential submissions, and time-to-report—paired with a supportive reporting culture—captures true human-risk reduction.
- **Explanation (ID)**: Tingkat penyelesaian hanya mencatat partisipasi. Rasio lapor terhadap klik, penurunan pengiriman kredensial, dan waktu pelaporan—dengan budaya lapor tanpa menyalahkan—mencerminkan penurunan risiko manusia sesungguhnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0014 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: Multi-hospital diagnostic imaging architects deploy NIST SP 800-207 Zero Trust for radiologist workstations querying archive APIs. Which component sits directly in the data plane to establish, monitor, and tear down each session after policy approval?
- **ID Stem**: Arsitek pencitraan diagnostik lintas rumah sakit menerapkan Zero Trust NIST SP 800-207 bagi stasiun kerja radiolog yang mengakses API arsip. Komponen mana yang berada langsung di jalur data untuk membuka, memantau, dan memutus sesi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Logical Components — Control Plane vs Data Plane (PE, PA, PEP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Policy Enforcement Point (PEP), mediating traffic under signals from the control plane. | **ID:** Policy Enforcement Point (PEP) yang mengatur trafik berdasarkan sinyal bidang kendali.
  - _Rationale EN_: Correct: PEP resides in the data plane to gate every connection according to decisions relayed by the PA/PE.
  - _Rationale ID_: Benar: PEP berada di jalur data untuk mengizinkan atau memutus koneksi sesuai keputusan dari PA/PE.
- [   ] `opt_1`: **EN:** Policy Engine (PE), running continuous offline asset inventory spreadsheets overnight. | **ID:** Policy Engine (PE) yang menjalankan lembar inventaris aset luring setiap tengah malam.
  - _Rationale EN_: PE makes grant/deny decisions in the control plane; it does not forward or terminate live imaging packets directly.
  - _Rationale ID_: PE memutuskan izin di bidang kendali, bukan meneruskan atau memutus paket citra medis secara langsung.
- [   ] `opt_2`: **EN:** Certificate Revocation List (CRL) mirror storing public keys on an isolated backup tape. | **ID:** Salinan Certificate Revocation List (CRL) yang disimpan di pita cadangan terisolasi.
  - _Rationale EN_: Offline revocation records provide identity input rather than actively enforcing real-time session teardown.
  - _Rationale ID_: Daftar pencabutan luring hanya memberi informasi identitas, bukan menegakkan pemutusan sesi waktu nyata.
- [   ] `opt_3`: **EN:** Threat Intelligence Feed aggregating external advisories into a weekly PDF bulletin. | **ID:** Umpan intelijen ancaman yang merangkum buletin mingguan berbentuk berkas PDF.
  - _Rationale EN_: Threat feeds inform Policy Engine scoring, yet never sit inline to proxy or terminate radiologist sessions.
  - _Rationale ID_: Umpan ancaman memperkaya penilaian risiko PE, tetapi tidak duduk langsung memediasi koneksi radiolog.

- **Explanation (EN)**: NIST SP 800-207 splits Zero Trust into a control plane (Policy Engine making trust decisions plus Policy Administrator issuing session commands) and a data plane (Policy Enforcement Point enabling, monitoring, and shutting down resource links).
- **Explanation (ID)**: NIST SP 800-207 memisahkan Zero Trust menjadi bidang kendali (Policy Engine & Policy Administrator) serta bidang data (Policy Enforcement Point yang membuka, memantau, dan memutus koneksi sumber daya).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0015 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: Commodity trading settlement engineers run billing exporters, public quote relays, and the core trade-matching database on one flat production subnet. Any compromised pod can probe port 5432 on the core database. Which architectural change stops east-west pivoting?
- **ID Stem**: Insinyur penyelesaian perdagangan komoditas menjalankan pengekspor tagihan, relai kuotasi publik, dan basis data pencocokan inti pada satu subnet datar. Pod mana pun dapat menjangkau port 5432 basis data inti. Perubahan arsitektur apa yang menghentikan pergerakan lateral?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Deployment Variations — Micro-Segmentation for East-West Traffic | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assign all pods static IP labels inside a shared wiki without installing policy filters. | **ID:** Catat label IP statis seluruh pod pada wiki bersama tanpa memasang penyaring kebijakan.
  - _Rationale EN_: Documentation clarifies topology yet imposes zero runtime enforcement against unauthorized east-west requests.
  - _Rationale ID_: Dokumentasi memperjelas topologi, tetapi tidak memberi penegakan teknis terhadap koneksi lateral tak sah.
- [KEY] `opt_1`: **EN:** Identity-aware microsegmentation restricting port 5432 access to matching APIs. | **ID:** Mikrosegmentasi identitas yang membatasi akses port 5432 khusus API inti.
  - _Rationale EN_: Correct: Default-deny east-west policy ensures unrelated quote relays and exporters cannot reach database ports.
  - _Rationale ID_: Benar: Kebijakan tolak bawaan antarbeban memutus akses dari relai kuotasi dan pengekspor ke port basis data.
- [   ] `opt_2`: **EN:** Double perimeter NAT firewall capacity while leaving internal server traffic unrestricted. | **ID:** Gandakan kapasitas firewall NAT perimeter sambil membiarkan lalu lintas server internal bebas.
  - _Rationale EN_: North-south perimeter upgrades inspect external ingress only and ignore lateral traffic already inside the subnet.
  - _Rationale ID_: Penguatan perimeter hanya memeriksa lalu lintas luar dan tidak membatasi pergerakan lateral di dalam subnet.
- [   ] `opt_3`: **EN:** Move PostgreSQL from port 5432 to 5433 across flat-network nodes. | **ID:** Ubah port PostgreSQL dari 5432 ke 5433 pada simpul jaringan datar.
  - _Rationale EN_: Port relocation offers temporary obscurity only; internal discovery locates the active database listener quickly.
  - _Rationale ID_: Pemindahan port hanya menyamarkan sementara; pemindaian internal segera menemukan port basis data aktif.

- **Explanation (EN)**: Microsegmentation shrinks the blast radius inside datacenters and clusters by applying default-deny, identity-bound east-west rules so workloads communicate strictly with required peer services and ports.
- **Explanation (ID)**: Mikrosegmentasi memperkecil radius dampak di pusat data maupun kluster dengan menerapkan aturan timur-barat tolak-bawaan berbasis identitas sehingga beban kerja hanya berbicara ke layanan tujuan yang sah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0016 — architecture_eng | L1 (Remember / conceptual)

- **EN Stem**: Municipal library and archives directors digitize historic land-registry maps and want confidence that a single bypassed web filter cannot expose or erase originals. Which architecture principle addresses that goal?
- **ID Stem**: Direktur perpustakaan dan arsip daerah mendigitalkan peta pertanahan bersejarah dan ingin memastikan satu penyaring web yang tembus tidak langsung membocorkan atau menghapus arsip asli. Prinsip arsitektur mana yang menjawab tujuan tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Architecture and Engineering — Defense in Depth | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Three identical web proxies from the same vendor sharing one default password file. | **ID:** Tiga proksi web identik dari vendor sama yang berbagi satu berkas kata sandi bawaan.
  - _Rationale EN_: Homogeneous controls share identical defects and credentials, so one flaw defeats all three simultaneously.
  - _Rationale ID_: Kontrol seragam berbagi kelemahan dan kredensial yang sama sehingga satu celah menembus ketiganya sekaligus.
- [   ] `opt_1`: **EN:** Security through obscurity by renaming map URLs with long unreadable string suffixes. | **ID:** Keamanan lewat penyamaran dengan mengganti tautan peta menjadi akhiran huruf panjang acak.
  - _Rationale EN_: Hidden URLs leak via browser logs or bookmarks and substitute secrecy for real access control and integrity checks.
  - _Rationale ID_: Tautan tersembunyi mudah bocor lewat riwayat peramban dan tidak menggantikan kontrol akses maupun integritas.
- [KEY] `opt_2`: **EN:** Defense-in-depth combining MFA, least privilege, encrypted copies, and anomaly logging. | **ID:** Pertahanan berlapis memadukan MFA, hak minimum, salinan terenkripsi, dan log anomali.
  - _Rationale EN_: Correct: Independent safeguards across distinct layers prevent any single control flaw from becoming a total breach.
  - _Rationale ID_: Benar: Kontrol independen di lapisan berbeda mencegah satu kegagalan berubah menjadi kebocoran total.
- [   ] `opt_3`: **EN:** Single oversized gateway appliance replacing authentication, encryption, and backups. | **ID:** Satu perangkat gerbang besar yang menggantikan autentikasi, enkripsi, serta pencadangan.
  - _Rationale EN_: Concentrating trust in one device creates a catastrophic single point of failure when that gateway is bypassed.
  - _Rationale ID_: Memusatkan kepercayaan pada satu perangkat menciptakan titik kegagalan tunggal fatal bila gerbang tersebut ditembus.

- **Explanation (EN)**: Defense-in-depth layers diverse, independent controls (preventive, detective, corrective) across human, network, endpoint, application, and data domains so no single point of failure collapses security.
- **Explanation (ID)**: Pertahanan berlapis menempatkan kontrol beragam dan independen (preventif, detektif, korektif) lintas jaringan, identitas, aplikasi, dan data agar tidak ada titik kegagalan tunggal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0017 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: Electric vehicle charging payment engineers evaluate upgrading their settlement cluster from 99.9% to 99.99% availability over a 365-day year (525,600 minutes). How many allowable downtime minutes per year does that upgrade eliminate?
- **ID Stem**: Insinyur pembayaran pengisian kendaraan listrik menimbang peningkatan ketersediaan kluster dari 99,9% ke 99,99% dalam setahun 365 hari (525.600 menit). Berapa menit batas henti tahunan yang dipangkas peningkatan tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Operations & Resilience — Availability SLA Calculation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 38.88 minutes saved (computed against a 30-day billing window of 43,200 min). | **ID:** 38,88 menit terpangkas (dihitung dari siklus tagihan 30 hari sebesar 43.200 menit).
  - _Rationale EN_: Using a single 30-day month instead of a 365-day year understates annual budget reduction by twelvefold.
  - _Rationale ID_: Memakai satu bulan 30 hari alih-alih setahun 365 hari mengecilkan pengurangan batas tahunan dua belas kali lipat.
- [   ] `opt_1`: **EN:** 47.30 minutes saved (shifting the decimal one order too small). | **ID:** 47,30 menit terpangkas (tanda desimal bergeser satu tingkat).
  - _Rationale EN_: Shifting 0.0009 down to 0.00009 evaluates the gap between 99.99% and 99.999% instead of 99.9% to 99.99%.
  - _Rationale ID_: Menggeser 0,0009 menjadi 0,00009 justru menghitung selisih 99,99% ke 99,999%, bukan 99,9% ke 99,99%.
- [   ] `opt_2`: **EN:** 210.24 minutes saved (using 99.95% as the lower baseline figure mistakenly). | **ID:** 210,24 menit terpangkas (keliru memakai 99,95% sebagai angka dasar awal).
  - _Rationale EN_: 262.80 min corresponds to 99.95% availability, not the stated 99.9% baseline (525.60 min).
  - _Rationale ID_: Angka 262,80 menit milik ketersediaan 99,95%, bukan target dasar 99,9% (525,60 menit) dalam soal.
- [KEY] `opt_3`: **EN:** 473.04 minutes saved (525.60 min at 99.9% minus 52.56 min at 99.99%). | **ID:** 473,04 menit terpangkas (525,60 menit di 99,9% dikurangi 52,56 menit di 99,99%).
  - _Rationale EN_: Correct: 0.001 × 525,600 = 525.60 min; 0.0001 × 525,600 = 52.56 min; difference is 473.04 min/year.
  - _Rationale ID_: Benar: 0,001 × 525.600 = 525,60 menit; 0,0001 × 525.600 = 52,56 menit; selisihnya 473,04 menit/tahun.

- **Explanation (EN)**: Each additional nine cuts allowable downtime by 90%: 99.9% permits 525.60 min/yr (8h 45.6m), while 99.99% permits 52.56 min/yr—eliminating 473.04 minutes/yr and justifying automated failover investment.
- **Explanation (ID)**: Setiap angka sembilan tambahan memangkas batas henti 90%: 99,9% mengizinkan 525,60 menit/thn, sedangkan 99,99% hanya 52,56 menit/thn—menghemat 473,04 menit/thn untuk membenarkan failover otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0018 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: Postal parcel-sorting depot architects discover legacy load balancers still negotiate static RSA key exchange with TLS 1.2 CBC suites alongside TLS 1.3. Why must they disable static RSA and enforce TLS 1.3 ephemeral key exchange?
- **ID Stem**: Arsitek depot penyortiran paket pos menemukan penyeimbang beban lama masih mengizinkan pertukaran kunci RSA statis dengan sandi CBC TLS 1.2 di samping TLS 1.3. Mengapa RSA statis wajib dinonaktifkan demi pertukaran kunci efemeral TLS 1.3?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: TLS 1.3 Transport Security — Forward Secrecy and Cipher Deprecation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Static RSA lacks forward secrecy; leaked keys decrypt past captured traffic. | **ID:** RSA statis tanpa forward secrecy; kunci bocor mendekripsi rekaman trafik lama.
  - _Rationale EN_: Correct: Ephemeral ECDHE in TLS 1.3 generates fresh session secrets so future key theft cannot decrypt past recordings.
  - _Rationale ID_: Benar: ECDHE efemeral di TLS 1.3 menciptakan kunci sesi baru sehingga pencurian kunci nanti tidak membuka rekaman lalu.
- [   ] `opt_1`: **EN:** TLS 1.3 replaces HTTPS encryption with plaintext HTTP/2 headers to lower CPU overhead. | **ID:** TLS 1.3 mengganti enkripsi HTTPS dengan header HTTP/2 terbuka demi menghemat beban CPU.
  - _Rationale EN_: TLS 1.3 encrypts more of the handshake than TLS 1.2 while cutting round trips to 1-RTT without removing confidentiality.
  - _Rationale ID_: TLS 1.3 justru mengenkripsi lebih banyak pesan jabat tangan dengan latensi 1-RTT tanpa mengurangi kerahasiaan.
- [   ] `opt_2`: **EN:** Static RSA keys expire every 24 hours, halting scanners nightly. | **ID:** Kunci RSA statis kedaluwarsa tiap 24 jam dan memutus pemindai.
  - _Rationale EN_: Long-lived RSA certificates commonly run 90–398 days; the danger is persistent decryption exposure, not nightly expiry.
  - _Rationale ID_: Sertifikat RSA lazim berlaku berbulan-bulan; risikonya adalah pembongkaran trafik historis, bukan kedaluwarsa harian.
- [   ] `opt_3`: **EN:** Enabling TLS 1.0 fallback alongside TLS 1.3 prevents downgrade attacks on parcel APIs. | **ID:** Mengaktifkan cadangan TLS 1.0 bersama TLS 1.3 mencegah serangan penurunan versi API paket.
  - _Rationale EN_: Retaining deprecated protocol versions widens the downgrade surface rather than protecting API transport.
  - _Rationale ID_: Mempertahankan protokol usang justru membuka ruang serangan penurunan versi dan melemahkan transport API.

- **Explanation (EN)**: TLS 1.3 (RFC 8446) streamlines handshakes to 1-RTT, encrypts certificates in transit, mandates AEAD suites (AES-GCM, ChaCha20-Poly1305), and requires ephemeral key exchange so compromising a server key later cannot decrypt archived traffic.
- **Explanation (ID)**: TLS 1.3 (RFC 8446) memangkas jabat tangan ke 1-RTT, mengenkripsi sertifikat, mewajibkan sandi AEAD (AES-GCM, ChaCha20-Poly1305), dan mewajibkan pertukaran kunci efemeral demi Perfect Forward Secrecy.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0019 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: Digital escrow and notary platforms store 80 TB of signed property deeds encrypted in object storage. Auditors require annual key rotation, yet re-encrypting every deed blob in place causes multi-day downtime. Which architecture meets the mandate safely?
- **ID Stem**: Platform notaris dan escrow digital menyimpan 80 TB akta properti terenkripsi di penyimpanan objek. Auditor mewajibkan rotasi kunci tahunan, tetapi enkripsi ulang seluruh berkas menimbulkan henti layanan berhari-hari. Arsitektur mana yang tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 Key Management — Envelope Encryption and HSM Custody | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Use identical static keys forever and backdate rotation logs to match compliance sheets. | **ID:** Pakai kunci statis sama selamanya lalu mundurkan tanggal log rotasi agar sesuai daftar audit.
  - _Rationale EN_: Fabricating rotation records conceals long-term key exposure and constitutes serious audit misconduct.
  - _Rationale ID_: Memalsukan log rotasi menyembunyikan risiko kunci tua dan merupakan pelanggaran integritas audit berat.
- [KEY] `opt_1`: **EN:** Envelope encryption: wrap DEKs using HSM-backed KEKs and rotate KEK versions. | **ID:** Enkripsi amplop: bungkus DEK memakai KEK HSM lalu rotasi versi KEK rutin.
  - _Rationale EN_: Correct: Rotating the KEK re-wraps tiny DEK headers while non-exportable root keys stay sealed inside the HSM.
  - _Rationale ID_: Benar: Rotasi KEK hanya membungkus ulang tajuk DEK berukuran kecil sementara kunci akar tetap aman di HSM.
- [   ] `opt_2`: **EN:** Commit one shared plaintext AES master key into the Git repository. | **ID:** Simpan satu kunci induk AES polos bersama di repositori Git.
  - _Rationale EN_: Hardcoded repository keys expose all 80 TB of deeds to any developer, CI runner, or leaked clone immediately.
  - _Rationale ID_: Kunci di dalam repositori membocorkan seluruh 80 TB akta kepada siapa pun yang mengakses kode sumber.
- [   ] `opt_3`: **EN:** Decrypt all 80 TB temporarily onto public blob buckets until auditors confirm rotation. | **ID:** Dekripsi seluruh 80 TB sementara ke bucket publik sampai auditor menyetujui rotasi.
  - _Rationale EN_: Staging legal property deeds unencrypted destroys confidentiality and introduces severe breach liability.
  - _Rationale ID_: Menyimpan akta hukum dalam bentuk terbuka menghilangkan kerahasiaan dan menimbulkan risiko kebocoran berat.

- **Explanation (EN)**: Envelope encryption pairs unique per-object Data Encryption Keys (DEKs) with Key Encryption Keys (KEKs) protected in tamper-resistant HSMs (SP 800-57 custody), allowing rapid rotation, granular blast-radius isolation, and clean crypto-shredding.
- **Explanation (ID)**: Enkripsi amplop memisahkan DEK unik per objek dari KEK yang terlindung di HSM tahan gangguan (SP 800-57), sehingga rotasi kunci berlangsung cepat, radius dampak kecil, dan penghapusan kriptografis rapi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0020 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: Agricultural cooperative loan-ledger engineers design cryptographic defaults for field-agent tablet logins, offline receipt blobs, and signed disbursement notices. Which combination avoids critical implementation pitfalls?
- **ID Stem**: Insinyur buku pinjaman koperasi tani merancang standar kriptografi bagi login tablet petugas lapangan, berkas kwitansi luring, dan notis pencairan bertanda tangan. Kombinasi mana yang menghindari jebakan implementasi fatal?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: FIPS 197 / FIPS 186-5 — AEAD Nonces, KDFs, and Signatures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** AES-ECB block mode for receipt files, MD5 digests for passwords, and 1024-bit RSA signing. | **ID:** Mode blok AES-ECB untuk kwitansi, digest MD5 untuk sandi, dan tanda tangan RSA 1024-bit.
  - _Rationale EN_: ECB leaks plaintext patterns, MD5 faces trivial collisions, and 1024-bit RSA falls below modern security margins.
  - _Rationale ID_: ECB membocorkan pola teks, MD5 rentan kolisi mudah, dan RSA 1024-bit sudah di bawah ambang keamanan modern.
- [   ] `opt_1`: **EN:** Base64 encoding for offline receipts paired with XOR key pads reused across all agents. | **ID:** Pengodean Base64 bagi kwitansi luring dipadu pad XOR yang dipakai ulang semua petugas.
  - _Rationale EN_: Base64 is reversible encoding rather than encryption, and reused XOR pads expose plaintext differences directly.
  - _Rationale ID_: Base64 hanyalah pengodean bukan enkripsi, dan pad XOR berulang membuka selisih teks asli secara langsung.
- [KEY] `opt_2`: **EN:** AES-256-GCM with unique 96-bit nonces, Argon2id password hashes, and Ed25519 signatures. | **ID:** AES-256-GCM bernonce unik 96-bit, hash sandi Argon2id, dan tanda tangan Ed25519.
  - _Rationale EN_: Correct: Authenticated encryption, memory-hard KDF, and deterministic Ed25519 signatures defend confidentiality and integrity together.
  - _Rationale ID_: Benar: Enkripsi terautentikasi, KDF tahan memori, dan Ed25519 deterministik menjaga kerahasiaan sekaligus integritas.
- [   ] `opt_3`: **EN:** AES-GCM reusing one fixed zero nonce across every receipt, plus unsalted SHA-256 passwords. | **ID:** AES-GCM memakai ulang satu nonce nol tetap pada semua kwitansi plus SHA-256 tanpa salt.
  - _Rationale EN_: Nonce reuse in GCM collapses confidentiality and authenticity completely, while fast unsalted SHA-256 invites cracking.
  - _Rationale ID_: Pemakaian ulang nonce GCM merusak kerahasiaan dan autentisitas total, sementara SHA-256 cepat tanpa salt rentan dipecahkan.

- **Explanation (EN)**: Sound applied cryptography enforces AEAD (AES-256-GCM or ChaCha20-Poly1305) with strictly unique nonces per key, Argon2id/scrypt salted hashing for user secrets, and modern asymmetric signatures like Ed25519 or P-256/FIPS 186-5 suites.
- **Explanation (ID)**: Kriptografi terapan yang sehat memadukan AEAD (AES-256-GCM/ChaCha20-Poly1305) dengan nonce unik per kunci, hash bersalt Argon2id/scrypt untuk sandi, dan tanda tangan modern seperti Ed25519 atau P-256.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0021 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: Petrochemical refinery engineers compare two uniformly random secret policies: Policy A uses 8 characters from a 64-symbol alphabet; Policy B uses 4 words from an 8,192-word list. How do their entropy bits and brute-force keyspaces compare?
- **ID Stem**: Insinyur kilang petrokimia membandingkan dua kebijakan rahasia acak seragam: Kebijakan A memakai 8 karakter dari 64 simbol; Kebijakan B memakai 4 kata dari daftar 8.192 kata. Bagaimana perbandingan bit entropi dan ruang pencariannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Entropy Fundamentals — Uniform Random Secret Keyspace | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A = 48 bits, B = 52 bits; Policy B is 4× larger (4 bits). | **ID:** A = 48 bit, B = 52 bit; Kebijakan B hanya 4× lebih besar.
  - _Rationale EN_: Entropy bits scale exponentially rather than linearly, so +4 bits equals 2⁴ (16×), not 4×.
  - _Rationale ID_: Bit entropi berskala eksponensial bukan linear, sehingga tambahan 4 bit berarti 2⁴ (16×), bukan 4×.
- [   ] `opt_1`: **EN:** A = 64 bits, B = 32 bits; shorter character strings always resist guessing longer. | **ID:** A = 64 bit, B = 32 bit; sandi karakter pendek selalu lebih tahan terhadap tebakan.
  - _Rationale EN_: Confusing alphabet size (64) with entropy bits ignores length and misreads word-list magnitude (8,192 = 2¹³).
  - _Rationale ID_: Menyamakan ukuran alfabet (64) dengan bit entropi mengabaikan panjang serta salah menghitung log₂(8.192).
- [   ] `opt_2`: **EN:** A = 48 bits, B = 48 bits; both policies produce identical brute-force guessing effort. | **ID:** A = 48 bit, B = 48 bit; kedua kebijakan menghasilkan beban tebakan brute-force sama.
  - _Rationale EN_: An 8,192-word list carries 13 bits per word (not 12), putting 4 words at 52 bits rather than 48.
  - _Rationale ID_: Daftar 8.192 kata bernilai 13 bit per kata (bukan 12), sehingga 4 kata setara 52 bit alih-alih 48.
- [KEY] `opt_3`: **EN:** A = 48 bits, B = 52 bits; Policy B yields a 16× larger search space (2⁴). | **ID:** A = 48 bit, B = 52 bit; Kebijakan B memberi ruang pencarian 16× lebih besar (2⁴).
  - _Rationale EN_: Correct: 8×log₂(64) = 48 bits and 4×log₂(8,192) = 52 bits; 4 extra bits multiply possibilities by 2⁴ = 16.
  - _Rationale ID_: Benar: 8×log₂(64) = 48 bit dan 4×log₂(8.192) = 52 bit; tambahan 4 bit melipatgandakan ruang sebesar 2⁴ = 16.

- **Explanation (EN)**: Entropy assumes uniform random selection: Policy A = 8 × 6 = 48 bits (since 2⁶ = 64); Policy B = 4 × 13 = 52 bits (since 2¹³ = 8,192). Because search space doubles per bit, B has 2⁴ = 16× more candidates than A.
- **Explanation (ID)**: Dengan pemilihan acak seragam, Kebijakan A = 8 × 6 = 48 bit (2⁶ = 64) dan Kebijakan B = 4 × 13 = 52 bit (2¹³ = 8.192). Karena ruang tebakan berlipat dua tiap bit, B memiliki 2⁴ = 16× lebih banyak kombinasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0022 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: Airport baggage routing API teams draw a data-flow diagram linking handheld belt scanners, a message broker, and sorting PLCs before sprint coding begins. They want to find missing message integrity and operator audit trails proactively. Which practice fits?
- **ID Stem**: Tim API perutean bagasi bandara menggambar diagram aliran data yang menghubungkan pemindai genggam, broker pesan, dan PLC sortir sebelum pengkodean dimulai. Mereka ingin menemukan celah integritas pesan dan jejak audit operator secara proaktif. Praktik mana yang sesuai?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Architecture & Threat Modeling — STRIDE Across Trust Boundaries | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Run STRIDE modeling across trust boundaries to specify tamper and audit checks. | **ID:** Jalankan STRIDE tiap batas kepercayaan untuk menetapkan kontrol integritas.
  - _Rationale EN_: Correct: Design-stage STRIDE spots Tampering and Repudiation flaws while fixes cost a fraction of post-launch patches.
  - _Rationale ID_: Benar: STRIDE pada tahap desain mendeteksi celah Tampering dan Repudiation jauh lebih murah dibanding pascarilis.
- [   ] `opt_1`: **EN:** Wait for annual post-release penetration tests to check sorting-belt integrity flaws. | **ID:** Tunggu uji penetrasi tahunan pascarilis untuk memeriksa celah integritas sabuk sortir.
  - _Rationale EN_: Late testing pushes structural protocol flaws into live baggage operations where remediation disrupts flights.
  - _Rationale ID_: Uji terlambat mendorong cacat protokol struktural masuk ke operasi bagasi nyata yang mengganggu penerbangan.
- [   ] `opt_2`: **EN:** Scan third-party CSS packages alone without reviewing broker schemas or signing flows. | **ID:** Pindai paket CSS pihak ketiga saja tanpa meninjau skema broker maupun alur tanda tangan.
  - _Rationale EN_: Dependency scans catch known library issues but miss custom architecture flaws across trust boundaries.
  - _Rationale ID_: Pemindaian dependensi menangkap bug pustaka dikenal, bukan kelemahan desain pada batas kepercayaan sistem.
- [   ] `opt_3`: **EN:** Hide internal API docs from QA testers to cut accidental discovery. | **ID:** Sembunyikan dokumen API internal dari tim QA demi cegah temuan.
  - _Rationale EN_: Withholding specifications blocks verification testing and leaves trust-boundary assumptions unchallenged.
  - _Rationale ID_: Menyembunyikan spesifikasi menghambat pengujian verifikasi dan membiarkan asumsi kepercayaan tanpa uji.

- **Explanation (EN)**: Shift-left STRIDE threat modeling inspects data-flow diagrams (DFDs) across trust boundaries during design, converting Spoofing, Tampering, Repudiation, Information Disclosure, DoS, and Elevation risks into testable ASVS requirements.
- **Explanation (ID)**: Pemodelan ancaman STRIDE di awal memeriksa diagram aliran data lintas batas kepercayaan saat desain, menerjemahkan risiko Spoofing hingga Elevation of Privilege menjadi persyaratan ASVS yang dapat diuji.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0023 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: Freight broker marketplace API reviewers notice two issues: authenticated carriers can view rival invoices by changing an ID parameter, and PATCH requests bind raw JSON straight onto the database payout model including `isApproved`. Which fix resolves both?
- **ID Stem**: Peninjau API lokapasar pialang kargo menemukan dua celah: pengangkut terautentikasi dapat melihat faktur pesaing dengan mengganti parameter ID, dan permintaan PATCH mengikat JSON mentah langsung ke model pembayaran termasuk `isApproved`. Perbaikan mana yang menutup keduanya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: API Authorization — BOLA and Mass Assignment Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Require carriers to send a static shared API key header instead of per-user OAuth tokens. | **ID:** Wajibkan pengangkut mengirim satu header kunci API bersama alih-alih token OAuth per pengguna.
  - _Rationale EN_: Shared static keys collapse individual carrier identity and remove tenant-level object authorization entirely.
  - _Rationale ID_: Kunci bersama menghapus identitas tiap pengangkut sehingga mematahkan otorisasi objek tingkat tenant.
- [KEY] `opt_1`: **EN:** Verify caller ownership per object ID and bind PATCH via strict DTO allowlists. | **ID:** Verifikasi pemilik per ID objek serta ikat PATCH lewat daftar izin DTO ketat.
  - _Rationale EN_: Correct: Server-side object authorization defeats BOLA, while allowlisted DTO binding blocks Mass Assignment edits.
  - _Rationale ID_: Benar: Otorisasi objek sisi server menutup BOLA, sedangkan DTO berdaftar izin mencegah manipulasi Mass Assignment.
- [   ] `opt_2`: **EN:** Swap integer IDs for padded strings while keeping raw model binding. | **ID:** Ubah ID bilangan menjadi teks berurutan dengan pengikatan model mentah.
  - _Rationale EN_: Predictable string formatting fails object ownership checks and leaves writable `isApproved` fields exposed.
  - _Rationale ID_: Format teks berurutan tidak memverifikasi pemilik objek serta membiarkan kolom `isApproved` tetap terbuka.
- [   ] `opt_3`: **EN:** Hide the `isApproved` checkbox inside the React web client without altering API handlers. | **ID:** Sembunyikan kotak centang `isApproved` pada antarmuka React tanpa mengubah handler API.
  - _Rationale EN_: Client-side UI hiding is bypassed trivially by sending a direct HTTP PATCH request to the server.
  - _Rationale ID_: Menyembunyikan elemen di sisi klien sangat mudah dilewati melalui permintaan HTTP PATCH langsung ke server.

- **Explanation (EN)**: OWASP API Security Top 10 flags BOLA (API1) and Broken Object Property Level Authorization / Mass Assignment (API3): authorize every record against the authenticated caller server-side, and bind updates through explicit immutable property allowlists.
- **Explanation (ID)**: OWASP API Security Top 10 menyoroti BOLA (API1) dan Mass Assignment (API3): otorisasi setiap objek terhadap identitas pemanggil di sisi server serta batasi pembaruan menggunakan daftar izin properti DTO yang eksplisit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0024 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Publishing house print-on-demand services accept customer-supplied image URLs so backend workers fetch book covers. Security reviewers warn users could target internal admin hosts or cloud instance metadata addresses. Which layered fix neutralizes SSRF?
- **ID Stem**: Layanan cetak sesuai pesanan penerbit menerima URL gambar dari pelanggan agar worker backend mengunduh sampul buku. Peninjau memperingatkan URL bisa menyasar host admin internal atau alamat metadata cloud. Perbaikan berlapis mana yang menetralkan SSRF?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: SSRF Defense — Allowlists, Post-DNS Validation, and IMDSv2 | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Attach full read-write cloud administrator IAM permissions to the cover-fetch worker role. | **ID:** Pasang izin IAM administrator cloud penuh pada peran worker pengunduh sampul buku.
  - _Rationale EN_: Excessive worker privileges amplify the blast radius if any backend request reaches credential endpoints.
  - _Rationale ID_: Hak akses berlebih pada worker justru memperbesar dampak apabila permintaan mencapai titik akhir kredensial.
- [   ] `opt_1`: **EN:** Strip TLS verification on the backend HTTP client so internal self-signed certificates load. | **ID:** Matikan verifikasi TLS pada klien HTTP backend agar sertifikat internal dapat dimuat.
  - _Rationale EN_: Disabling certificate validation opens man-in-the-middle risk without blocking access to internal RFC 1918 addresses.
  - _Rationale ID_: Mematikan validasi sertifikat membuka risiko penyadapan tanpa memblokir akses ke alamat internal privat.
- [KEY] `opt_2`: **EN:** Allowlist HTTPS hosts, block private IPs post-DNS, deny redirects, use IMDSv2. | **ID:** Daftar izin HTTPS, tolak IP privat pasca-DNS, cegah redirect, wajib IMDSv2.
  - _Rationale EN_: Correct: Post-resolution IP blocking defeats DNS rebinding while strict allowlists and IMDSv2 protect metadata services.
  - _Rationale ID_: Benar: Pemblokiran IP pasca-DNS mencegah DNS rebinding sementara daftar izin dan IMDSv2 melindungi layanan metadata.
- [   ] `opt_3`: **EN:** Filter URLs using a substring check blocking literal `localhost`. | **ID:** Saring URL lewat cek teks yang menolak kata harfiah `localhost`.
  - _Rationale EN_: String filters miss alternate IP notations, DNS redirects, and cloud link-local metadata endpoints completely.
  - _Rationale ID_: Filter teks mudah terlewati oleh notasi IP alternatif, pengalihan DNS, maupun alamat metadata link-local.

- **Explanation (EN)**: Preventing SSRF demands egress isolation: validate schemes and hostnames against a strict allowlist, resolve DNS once and block private/loopback/link-local ranges, refuse unverified redirects, and enforce token-based IMDSv2.
- **Explanation (ID)**: Pencegahan SSRF menuntut isolasi keluar: validasi skema dan host dengan daftar izin ketat, periksa IP pasca-resolusi DNS terhadap rentang privat/loopback/link-local, matikan pengalihan bebas, dan wajibkan IMDSv2.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0025 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: Automated port crane edge controllers operate outdoors across remote berths and run containerized vision apps. Engineers want hardware-backed proof that firmware and app images were not altered offline before joining the yard network. Which pairing achieves this?
- **ID Stem**: Pengendali tepi derek pelabuhan otomatis beroperasi di luar ruang dan menjalankan aplikasi visi berbasis kontainer. Insinyur ingin bukti perangkat keras bahwa firmware dan citra aplikasi tidak diubah sebelum bergabung ke jaringan. Pasangan mana yang mencapainya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Architecture — Hardware Root of Trust and System Hardening | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** BIOS password sticky-note inside the cab plus SSH root auto-login for container hotfixes. | **ID:** Catatan sandi BIOS di kabin derek plus login otomatis root SSH demi perbaikan cepat.
  - _Rationale EN_: Mutable SSH hotfixes create configuration drift and physical notes nullify boot protection immediately.
  - _Rationale ID_: Perbaikan langsung lewat SSH memicu penyimpangan konfigurasi dan catatan fisik langsung membatalkan proteksi boot.
- [   ] `opt_1`: **EN:** Privileged containers mounting the host root filesystem writable with embedded compiler tools. | **ID:** Kontainer berprivilese yang memasang sistem berkas root host dapat-tulis lengkap dengan kompiler.
  - _Rationale EN_: Writable host mounts and shipped compilers allow container escapes and persistent local binary modification.
  - _Rationale ID_: Mount host dapat-tulis serta kompiler bawaan memudahkan pelarian kontainer dan modifikasi biner lokal.
- [   ] `opt_2`: **EN:** Disabling signature checks so edge cranes accept any USB image plugged in at midnight. | **ID:** Mematikan cek tanda tangan agar derek menerima citra USB apa pun yang ditancapkan malam hari.
  - _Rationale EN_: Removing cryptographic verification exposes crane control firmware directly to physical supply-chain tampering.
  - _Rationale ID_: Menghapus verifikasi kriptografi membuka firmware kendali derek terhadap modifikasi fisik tanpa izin.
- [KEY] `opt_3`: **EN:** TPM measured Secure Boot paired with signed, minimal read-only immutable container images. | **ID:** Secure Boot terukur TPM dipadu citra kontainer imutabel bertanda tangan dan hanya-baca.
  - _Rationale EN_: Correct: Hardware attestation verifies firmware provenance while read-only immutable containers block runtime drift.
  - _Rationale ID_: Benar: Atestasi perangkat keras memverifikasi keaslian firmware sementara kontainer hanya-baca mencegah perubahan liar.

- **Explanation (EN)**: Combining a hardware root of trust (UEFI Secure Boot + TPM remote attestation) with distroless, signed, read-only immutable containers guarantees that edge nodes boot verified code and resist persistent runtime modification.
- **Explanation (ID)**: Menggabungkan akar kepercayaan perangkat keras (Secure Boot + atestasi TPM) dengan kontainer imutabel bertanda tangan dan hanya-baca memastikan simpul tepi hanya menjalankan kode sah tanpa perubahan persisten.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0026 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: Power grid transmission substation engineers need corporate ERP teams (Level 4) to read hourly transformer load charts generated by control servers (Level 3). Management proposes a direct route from office laptops to substation PLCs. What matches Purdue Model safety?
- **ID Stem**: Insinyur gardu induk transmisi listrik diminta memberi akses grafik beban trafo tiap jam dari server kendali (Level 3) ke ERP korporat (Level 4). Manajemen mengusulkan rute langsung dari laptop kantor ke PLC gardu. Apa yang sesuai Model Purdue?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Boundary Protection — OT/IT Purdue Model and Level 3.5 IDMZ | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Insert a Level 3.5 IDMZ mirroring read-only historian data via strict unidirectional proxy. | **ID:** Pasang IDMZ Level 3.5 yang mereplikasi data historian hanya-baca lewat proksi searah ketat.
  - _Rationale EN_: Correct: Terminating sessions in an Industrial DMZ stops office malware or misconfigurations from touching protection relays.
  - _Rationale ID_: Benar: Pemutusan sesi pada IDMZ mencegah malware atau salah konfigurasi kantor menjangkau relai proteksi.
- [   ] `opt_1`: **EN:** Bridge office Wi-Fi subnets directly into Level 1 PLC racks to remove historian lag. | **ID:** Hubungkan subnet Wi-Fi kantor langsung ke rak PLC Level 1 demi menghapus jeda historian.
  - _Rationale EN_: Flattening corporate wireless into Level 1 exposes physical grid protection directly to phishing-borne threats.
  - _Rationale ID_: Menyatukan jaringan nirkabel kantor ke Level 1 memaparkan proteksi fisik jaringan listrik ke ancaman phishing.
- [   ] `opt_2`: **EN:** Allow corporate ERP service accounts interactive remote desktop access onto relay hosts. | **ID:** Izinkan akun layanan ERP korporat membuka remote desktop interaktif ke host relai gardu.
  - _Rationale EN_: Interactive cross-zone sessions bridge IT credential theft straight into physical substation switching functions.
  - _Rationale ID_: Sesi interaktif lintas zona menjembatani pencurian kredensial TI langsung ke fungsi pensakelaran gardu.
- [   ] `opt_3`: **EN:** Sync live engineering project files across public consumer cloud folders for quick viewing. | **ID:** Sinkronkan berkas rekayasa aktif lewat folder cloud publik konsumen agar mudah dilihat.
  - _Rationale EN_: Consumer sync tools bypass substation access logging and create unmanaged external ingress paths into OT.
  - _Rationale ID_: Alat sinkronisasi publik memotong pencatatan akses gardu dan membuka jalur masuk liar menuju jaringan OT.

- **Explanation (EN)**: The Purdue Enterprise Reference Architecture places an Industrial DMZ (Level 3.5) between IT (Levels 4–5) and OT (Levels 0–3). Brokered read-only historians or data diodes let analytics consume telemetry without exposing PLCs or safety relays.
- **Explanation (ID)**: Model Purdue menempatkan Industrial DMZ (Level 3.5) di antara TI (Level 4–5) dan OT (Level 0–3). Historian hanya-baca atau dioda data memungkinkan pembacaan telemetri tanpa membuka akses langsung ke PLC atau relai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0027 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Regional transit commuter app developers use the deprecated OAuth implicit flow, store a shared secret inside the mobile binary, and pass raw OIDC ID tokens as API bearer credentials to ticket validators. Which redesign aligns with current IETF standards?
- **ID Stem**: Pengembang aplikasi komuter transit regional memakai alur implicit OAuth usang, menyimpan rahasia bersama di biner aplikasi seluler, serta mengirim token ID OIDC mentah sebagai kredensial API validator tiket. Desain ulang mana yang sesuai standar IETF?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: OAuth 2.0 & OIDC — PKCE and Token Separation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable token expiration timestamps so riders stay logged in permanently without refresh. | **ID:** Nonaktifkan masa kedaluwarsa token agar penumpang masuk permanen tanpa token penyegar.
  - _Rationale EN_: Non-expiring tokens turn any stolen mobile session into permanent unauthorized transit-account control.
  - _Rationale ID_: Token tanpa kedaluwarsa mengubah satu pencurian sesi menjadi pengambilalihan akun penumpang permanen.
- [KEY] `opt_1`: **EN:** Authorization Code + PKCE, zero embedded secrets, scoped API access tokens. | **ID:** Authorization Code + PKCE, tanpa rahasia tertanam, token akses API berskema.
  - _Rationale EN_: Correct: PKCE binds codes to the requesting app without static secrets, separating authentication (ID) from API access tokens.
  - _Rationale ID_: Benar: PKCE mengikat kode ke aplikasi peminta tanpa rahasia statis, memisahkan token ID dari token akses API.
- [   ] `opt_2`: **EN:** Keep implicit fragment tokens while obfuscating the shared mobile secret with XOR. | **ID:** Pertahankan token fragmen implicit sambil mengaburkan rahasia seluler memakai XOR.
  - _Rationale EN_: Implicit leaks tokens via redirects/logs and client-side obfuscated secrets remain extractable from app binaries.
  - _Rationale ID_: Alur implicit membocorkan token di log/redirect dan rahasia tersamar di aplikasi tetap mudah diekstrak.
- [   ] `opt_3`: **EN:** Switch commuter phones to accept unsigned SAML assertions pasted over SMS links. | **ID:** Alihkan ponsel komuter agar menerima asersi SAML tanpa tanda tangan lewat tautan SMS.
  - _Rationale EN_: Unsigned SAML tokens allow trivial identity forgery, and SMS transport weakens federation confidentiality.
  - _Rationale ID_: Asersi SAML tanpa tanda tangan mudah dipalsukan identitasnya serta jalur SMS melemahkan keamanan federasi.

- **Explanation (EN)**: Modern mobile and SPA OAuth 2.0 deployments replace implicit flows with Authorization Code + PKCE (RFC 7636/OAuth 2.1 draft practices), omit static client secrets in public apps, and strictly separate OIDC ID tokens from audience-bound access tokens.
- **Explanation (ID)**: Implementasi OAuth 2.0 modern mengganti alur implicit dengan Authorization Code + PKCE, menghilangkan rahasia statis pada aplikasi publik, serta memisahkan token ID OIDC dari token akses API berbatas audiens.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0028 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: Telecom core Home Subscriber Server (HSS) admins currently use SMS one-time codes and mobile push prompts, yet two engineers recently approved spoofed login prompts during a red-team test. Which MFA upgrade provides true phishing resistance?
- **ID Stem**: Admin Home Subscriber Server (HSS) inti telekomunikasi kini memakai kode SMS sekali pakai dan notifikasi push, namun dua insinyur baru saja menyetujui prompt palsu dalam uji red-team. Peningkatan MFA mana yang tahan phishing?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication — Phishing-Resistant MFA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increasing push prompt timeouts from thirty seconds to five minutes for convenience. | **ID:** Memperpanjang batas waktu notifikasi push dari tiga puluh detik menjadi lima menit.
  - _Rationale EN_: Longer push windows give tired admins more time to approve spoofed prompts without verifying origin identity.
  - _Rationale ID_: Jendela waktu lebih lama justru memperbesar peluang persetujuan keliru tanpa memvalidasi asal domain.
- [   ] `opt_1`: **EN:** Switching from push prompts to memorized security questions about childhood pets. | **ID:** Beralih dari notifikasi push ke pertanyaan keamanan hafalan seputar nama hewan peliharaan.
  - _Rationale EN_: Static knowledge-based answers are easily researched or phished and offer weaker assurance than possession factors.
  - _Rationale ID_: Jawaban hafalan statis mudah ditelusuri maupun dicuri dan jauh lebih lemah dari faktor kepemilikan kriptografis.
- [KEY] `opt_2`: **EN:** FIDO2/WebAuthn security keys cryptographically bound to the real HSS origin. | **ID:** Kunci fisik FIDO2/WebAuthn yang terikat kriptografis ke domain HSS asli.
  - _Rationale EN_: Correct: Origin-bound public-key signatures refuse to respond when presented on lookalike proxy phishing domains.
  - _Rationale ID_: Benar: Tanda tangan kunci publik terikat asal menolak merespons ketika dibuka melalui domain tiruan phishing.
- [   ] `opt_3`: **EN:** Sending identical six-digit SMS codes twice to two separate carrier SIM numbers. | **ID:** Mengirim kode SMS enam digit serupa dua kali ke dua nomor SIM operator berbeda.
  - _Rationale EN_: Duplicate SMS codes remain interceptable via SIM swaps and are trivially relayed by real-time phishing proxies.
  - _Rationale ID_: Kode SMS ganda tetap rentan pembajakan SIM dan mudah diteruskan oleh proksi phishing waktu nyata.

- **Explanation (EN)**: Unlike SMS OTP, TOTP, or uncontextualized push prompts, FIDO2/WebAuthn enforces origin-bound public-key challenge-response cryptography—blocking adversary-in-the-middle proxies because the authenticator refuses mismatched domains.
- **Explanation (ID)**: Berbeda dari SMS OTP, TOTP, atau push biasa, FIDO2/WebAuthn menegakkan kriptografi tantangan-respons terikat asal domain sehingga autentikator menolak merespons situs tiruan perantara.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0029 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Aerospace CAD repository architects need access checks combining engineer clearance, export-control citizenship, project assignment, managed laptop posture, and business hours. Modeling every combination in static RBAC created 1,400 brittle roles. What scales cleanly?
- **ID Stem**: Arsitek repositori CAD dirgantara perlu memeriksa izin gabungan dari tingkat kliring, kewarganegaraan kontrol ekspor, penugasan proyek, kesehatan laptop terkelola, serta jam kerja. RBAC statis memicu 1.400 peran rapuh. Apa yang berskala rapi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Enforcement — Dynamic ABAC vs Static RBAC | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Discretionary ACLs edited manually by individual drafters sharing CAD folders via email. | **ID:** Daftar ACL diskresioner yang diubah manual oleh perancang saat berbagi folder via email.
  - _Rationale EN_: Ad-hoc owner permissions break centralized export-control consistency and obscure who holds regulated blueprints.
  - _Rationale ID_: Izin manual tiap pemilik merusak konsistensi kontrol ekspor dan mengaburkan siapa pemegang cetak biru sensitif.
- [   ] `opt_1`: **EN:** Collapsing all 1,400 entries into one single `AllEngineers` read-write group for simplicity. | **ID:** Menyatukan seluruh 1.400 peran ke satu grup tulis-baca `SemuaInsinyur` demi kepraktisan.
  - _Rationale EN_: Broad flat groups violate least privilege and breach export-control compartmentalization rules immediately.
  - _Rationale ID_: Grup datar melanggar hak minimum serta langsung melanggar kewajiban pemisahan akses kontrol ekspor.
- [   ] `opt_2`: **EN:** Generating 5,000 more static RBAC roles inside disconnected local spreadsheet macros. | **ID:** Membuat 5.000 peran RBAC statis tambahan di dalam makro lembar kerja lokal yang terpisah.
  - _Rationale EN_: Multiplying static roles worsens drift, stalls onboarding, and prevents reliable periodic entitlement recertification.
  - _Rationale ID_: Menambah peran statis memperparah penyimpangan akses dan menyulitkan tinjauan hak akses berkala.
- [KEY] `opt_3`: **EN:** Attribute-Based Access Control (ABAC) policies evaluating user, file, and context tags. | **ID:** Kebijakan ABAC yang menilai atribut pengguna, berkas CAD, serta konteks perangkat waktu nyata.
  - _Rationale EN_: Correct: ABAC replaces combinatorial role sprawl with concise, centralized policy rules evaluated dynamically per request.
  - _Rationale ID_: Benar: ABAC mengganti ledakan kombinasi peran dengan aturan kebijakan ringkas yang dinilai dinamis tiap permintaan.

- **Explanation (EN)**: When authorization decisions depend on dynamic combinations of subject, resource, and environmental attributes (location, posture, time, classification), ABAC eliminates RBAC role explosion while enforcing policy uniformly.
- **Explanation (ID)**: Saat keputusan izin bergantung pada kombinasi dinamis atribut subjek, sumber daya, dan lingkungan (lokasi, postur perangkat, waktu, klasifikasi), ABAC menghilangkan ledakan peran RBAC sekaligus menjaga konsistensi kebijakan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0030 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Municipal treasury ERP entitlement reviews flag one accountant holding both `Create Vendor Master` and `Approve Wire Release` roles during quarterly leave coverage. Why must auditors treat this combination as a critical control failure?
- **ID Stem**: Tinjauan hak akses ERP kas daerah menandai satu akuntan memegang peran `Buat Data Vendor` sekaligus `Setujui Transfer Bank` saat penggantian cuti kuartalan. Mengapa auditor menilai kombinasi ini kegagalan kontrol kritis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Identity and Access Management — Segregation of Duties | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Toxic SoD conflict lets one person create a shell payee and self-approve disbursements. | **ID:** Konflik SoD beracun memungkinkan satu orang membuat vendor fiktif dan menyetujui pencairan.
  - _Rationale EN_: Correct: Combining setup and release breaks independent dual control and enables undetected treasury diversion.
  - _Rationale ID_: Benar: Menggabungkan pendaftaran dan pencairan meruntuhkan kontrol ganda serta membuka penggelapan dana kas.
- [   ] `opt_1`: **EN:** Holding two ERP roles simultaneously slows down server CPU clock frequency on payouts. | **ID:** Memegang dua peran ERP sekaligus memperlambat frekuensi jam CPU server saat transfer.
  - _Rationale EN_: SoD addresses fraud and error risk through human accountability separation, not hardware compute throttling.
  - _Rationale ID_: SoD menanggulangi risiko kecurangan dan kekeliruan melalui pemisahan tanggung jawab, bukan beban CPU.
- [   ] `opt_2`: **EN:** Adding a third role to delete audit logs will balance the accountant workload fairly. | **ID:** Menambah peran ketiga untuk menghapus log audit akan menyeimbangkan beban kerja akuntan.
  - _Rationale EN_: Granting log-deletion powers compounds the toxic conflict by letting fraudulent wires be erased completely.
  - _Rationale ID_: Memberi hak hapus log memperparah konflik karena memungkinkan bukti transfer curang dihilangkan total.
- [   ] `opt_3`: **EN:** Temporary leave delegations sit outside internal-control scope as long as payroll balances. | **ID:** Delegasi cuti sementara berada di luar cakupan kontrol internal selama penggajian seimbang.
  - _Rationale EN_: Short-term coverage windows are prime fraud vectors and require independent backup assignees rather than merged roles.
  - _Rationale ID_: Masa penggantian sementara rawan kecurangan dan wajib memakai pelaksana cadangan independen, bukan penggabungan peran.

- **Explanation (EN)**: Segregation of Duties (SoD) prohibits toxic role pairings—such as creating payees and releasing funds, or modifying code and approving production merges—requiring preventive GRC checks even during temporary leave coverage.
- **Explanation (ID)**: Pemisahan Tugas (SoD) melarang pasangan peran beracun—seperti mendaftarkan penerima dan mencairkan dana, atau mengubah kode dan menyetujui rilis produksi—termasuk saat pelimpahan cuti sementara.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0031 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: Toll-road billing database teams share one permanent `dba_root` password stored in a wiki so on-call engineers can patch stalled lane fees at night. An auditor notes zero individual attribution and wide blast radius. Which PAM design fixes this cleanly?
- **ID Stem**: Tim basis data penagihan jalan tol berbagi satu kata sandi `dba_root` permanen di wiki agar teknisi jaga dapat memperbaiki tarif gerbang malam hari. Auditor mencatat tidak ada atribusi individu dan risiko dampak luas. Desain PAM mana yang tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Least Privilege — JIT Elevation and Privileged Session Audit | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable database audit logging during maintenance windows to reduce storage write latency. | **ID:** Matikan log audit basis data selama jendela perawatan demi mengurangi latensi penyimpanan.
  - _Rationale EN_: Suppressing audit trails right when privileged mutations occur hides malicious or erroneous toll adjustments.
  - _Rationale ID_: Menonaktifkan log saat perubahan istimewa berlangsung menyembunyikan manipulasi maupun kesalahan tarif tol.
- [KEY] `opt_1`: **EN:** Drop standing roots; enforce ticketed JIT elevation and recorded sessions. | **ID:** Hapus root permanen; wajibkan elevasi JIT bertiket dan rekaman sesi audit.
  - _Rationale EN_: Correct: Named just-in-time elevation restores accountability, auto-expires credentials, and shrinks hijack windows.
  - _Rationale ID_: Benar: Elevasi sementara bernama memulihkan atribusi, mencabut hak otomatis, serta mempersempit jendela serangan.
- [   ] `opt_2`: **EN:** Rotate the shared wiki root password monthly and ask engineers to sign paper notebooks. | **ID:** Ganti sandi root wiki bersama sebulan sekali dan minta teknisi menandatangani buku kertas.
  - _Rationale EN_: Shared passwords defeat non-repudiation regardless of rotation cadence, and paper sign-ins lack real enforcement.
  - _Rationale ID_: Sandi bersama meniadakan keterlacakan individu walau rutin diganti, dan buku kertas tanpa penegakan teknis.
- [   ] `opt_3`: **EN:** Copy the root credential into each engineer local `.bashrc` file for faster night access. | **ID:** Salin kredensial root ke berkas `.bashrc` lokal tiap teknisi agar akses malam lebih cepat.
  - _Rationale EN_: Spreading static secrets across endpoints multiplies malware theft targets without adding accountability.
  - _Rationale ID_: Menyebar rahasia statis ke endpoint memperbanyak sasaran pencurian malware tanpa menambah atribusi.

- **Explanation (EN)**: Modern Privileged Access Management replaces shared standing passwords with brokered Just-in-Time (JIT) access, short-lived ephemeral credentials tied to individual identities, dual approval for high-risk tasks, and immutable session audit logs.
- **Explanation (ID)**: Manajemen Akses Istimewa modern mengganti sandi bersama permanen dengan akses Just-in-Time (JIT), kredensial efemeral berumur pendek atas nama individu, persetujuan tiket, dan rekaman sesi imutabel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0032 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Weather radar ingestion microservices currently authenticate to central forecast storage using long-lived static API keys embedded in environment files across 300 edge nodes. Two keys leaked during disk disposal. Which workload-identity pattern eliminates static secrets?
- **ID Stem**: Layanan mikro ingesti radar cuaca kini mengautentikasi ke penyimpanan prakiraan memakai kunci API statis berumur panjang di berkas lingkungan 300 simpul tepi. Dua kunci bocor saat pembuangan disk. Pola identitas beban kerja mana yang menghapus rahasia statis?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Non-Person Entities — Cryptographic Workload Identity (SPIFFE) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Print all 300 radar keys on one laminated binder kept beside the central NOC printer. | **ID:** Cetak seluruh 300 kunci radar dalam satu map laminasi di samping pencetak pusat NOC.
  - _Rationale EN_: Physical centralization neither rotates compromised keys nor enforces cryptographic identity verification.
  - _Rationale ID_: Map cetak fisik tidak merotasi kunci bocor maupun menegakkan verifikasi identitas kriptografis.
- [   ] `opt_1`: **EN:** Allow anonymous unauthenticated uploads from any host claiming a radar hostname string. | **ID:** Izinkan unggahan anonim tanpa autentikasi dari host mana pun yang mengaku nama radar.
  - _Rationale EN_: Trusting spoofable hostname strings allows arbitrary falsification of regional storm-warning data.
  - _Rationale ID_: Memercayai teks nama host yang mudah dipalsukan membuka manipulasi data peringatan badai regional.
- [KEY] `opt_2`: **EN:** SPIFFE/SPIRE workload attestation issuing auto-rotated, short-lived X.509 SVIDs for mTLS. | **ID:** Atestasi beban kerja SPIFFE/SPIRE penerbit X.509 SVID berumur pendek otomatis bagi mTLS.
  - _Rationale EN_: Correct: Runtime-attested SVID certificates expire rapidly and remove long-lived secrets from edge disk configurations.
  - _Rationale ID_: Benar: Sertifikat SVID teratestasi cepat kedaluwarsa dan menyingkirkan rahasia statis dari disk simpul tepi.
- [   ] `opt_3`: **EN:** Encode the exact same static API keys in Base64 strings inside shared container images. | **ID:** Kodekan kunci API statis yang sama ke Base64 di dalam citra kontainer bersama.
  - _Rationale EN_: Reversible encoding inside registries remains trivially extractable and leaves disk-leak longevity unchanged.
  - _Rationale ID_: Pengodean balik pada registri mudah diekstrak dan tidak mempersingkat masa hidup kunci yang bocor.

- **Explanation (EN)**: SPIFFE defines platform-agnostic workload identity URIs while SPIRE performs node/workload attestation to mint auto-rotated short-lived SVIDs—eradicating static service-account keys across cloud and edge clusters.
- **Explanation (ID)**: SPIFFE menetapkan URI identitas beban kerja lintas platform sedangkan SPIRE menjalankan atestasi simpul untuk menerbitkan SVID berumur pendek otomatis, menghapus kebutuhan kunci akun layanan statis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0033 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: National maritime port registry admins enable DNSSEC on their vessel-clearance domain. A colleague assumes DNSSEC now encrypts every DNS lookup so eavesdroppers cannot see queried hostnames. How should the security engineer clarify DNSSEC?
- **ID Stem**: Admin registri pelabuhan maritim nasional mengaktifkan DNSSEC pada domain izin kapal. Rekan kerja mengira DNSSEC kini mengenkripsi setiap pencarian DNS agar penyadap tak melihat nama host. Bagaimana penjelasan insinyur keamanan yang akurat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: DNS Security — DNSSEC Integrity vs DoT/DoH Confidentiality | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** DNSSEC encrypts full HTTP payloads end-to-end, replacing TLS certificates on port servers. | **ID:** DNSSEC mengenkripsi seluruh muatan HTTP ujung-ke-ujung dan menggantikan sertifikat TLS.
  - _Rationale EN_: DNSSEC operates purely on DNS response authenticity and never encrypts application-layer HTTP traffic.
  - _Rationale ID_: DNSSEC bekerja khusus pada keaslian jawaban DNS dan tidak pernah mengenkripsi trafik aplikasi HTTP.
- [   ] `opt_1`: **EN:** DNSSEC blocks volumetric DDoS floods automatically without rate limits or anycast edges. | **ID:** DNSSEC memblokir banjir DDoS volumetrik otomatis tanpa pembatas laju atau tepi anycast.
  - _Rationale EN_: Signed DNS responses are actually larger than unsigned ones, so DNSSEC does not stop volumetric exhaustion.
  - _Rationale ID_: Jawaban DNS bertanda tangan justru berukuran lebih besar sehingga tidak menahan serangan banjir volumetrik.
- [   ] `opt_2`: **EN:** DNSSEC eliminates the need to review expired port-subdomain records or dangling CNAMEs. | **ID:** DNSSEC meniadakan kebutuhan tinjauan rekaman subdomain usang atau CNAME menggantung.
  - _Rationale EN_: Authoritative signatures still faithfully attest to misconfigured records pointing at abandoned external hosts.
  - _Rationale ID_: Tanda tangan resmi tetap mensahkan rekaman keliru yang mengarah ke host eksternal tak terpakai.
- [KEY] `opt_3`: **EN:** DNSSEC signs records for integrity/authenticity; pair with DoT or DoH for lookup privacy. | **ID:** DNSSEC menandatangani rekaman untuk integritas; padukan DoT atau DoH demi privasi kueri.
  - _Rationale EN_: Correct: DNSSEC stops forged cache-poisoned records without encrypting query contents on the wire.
  - _Rationale ID_: Benar: DNSSEC mencegah rekaman palsu hasil keracunan cache tanpa mengenkripsi isi kueri di jaringan.

- **Explanation (EN)**: DNSSEC builds a signed chain of trust (Root → TLD → Domain via DS, DNSKEY, and RRSIG records) to guarantee authenticity and detect tampering, whereas query confidentiality requires encrypted transports like DoT or DoH.
- **Explanation (ID)**: DNSSEC membangun rantai kepercayaan bertanda tangan (DS, DNSKEY, RRSIG) guna menjamin keaslian dan mendeteksi manipulasi rekaman DNS, sedangkan kerahasiaan kueri memerlukan DoT atau DoH.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0034 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: University alumni donation staff notice criminals spoofing the `@alumni.example.edu` domain in fake scholarship emails. Three legitimate cloud newsletter vendors also send on behalf of that domain. Which DMARC rollout stops spoofing without blocking real receipts?
- **ID Stem**: Staf donasi alumni universitas mendapati penipu memalsukan domain `@alumni.example.edu` dalam email beasiswa palsu. Tiga vendor buletin cloud sah juga mengirim atas nama domain tersebut. Tahapan DMARC mana yang menghentikan pemalsuan tanpa memblokir kuitansi asli?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: DMARC, SPF, and DKIM — Alignment and Phased Enforcement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Start at `p=none`, review RUA reports, align SPF/DKIM, advance to `p=reject`. | **ID:** Mulai `p=none`, periksa laporan RUA, selaraskan SPF/DKIM, lalu `p=reject`.
  - _Rationale EN_: Correct: Phased alignment confirms legitimate CRM senders pass before strict rejection blocks unauthorized spoofers.
  - _Rationale ID_: Benar: Penyelarasan bertahap memastikan pengirim CRM sah lolos sebelum kebijakan tolak memblokir penipu.
- [   ] `opt_1`: **EN:** Publish `p=reject` today before cataloging third-party CRM senders or configuring DKIM keys. | **ID:** Terapkan `p=reject` hari ini sebelum mendata vendor CRM pihak ketiga atau kunci DKIM.
  - _Rationale EN_: Abrupt enforcement silently drops valid donor tax receipts and event invitations lacking aligned signatures.
  - _Rationale ID_: Penegakan mendadak dapat membuang kuitansi pajak donatur asli dan undangan resmi yang belum selaras.
- [   ] `opt_2`: **EN:** Set SPF record ending with `+all` so every mail server worldwide appears authorized. | **ID:** Pasang rekaman SPF berakhiran `+all` agar semua server email dunia tampak diizinkan.
  - _Rationale EN_: Using `+all` actively authorizes any Internet host to spoof the university domain legally under SPF.
  - _Rationale ID_: Akhiran `+all` justru mengesahkan seluruh host internet untuk memalsukan domain universitas secara terbuka.
- [   ] `opt_3`: **EN:** Keep `p=none` permanently with no report mailbox configured to avoid receiving XML alerts. | **ID:** Biarkan `p=none` selamanya tanpa kotak laporan agar tidak menerima peringatan berkas XML.
  - _Rationale EN_: Monitoring-only mode without reviewed reports neither detects spoof sources nor blocks forged messages.
  - _Rationale ID_: Mode pantau tanpa evaluasi laporan tidak mengungkap sumber pemalsuan maupun memblokir pesan palsu.

- **Explanation (EN)**: DMARC requires identifier alignment between the visible `From` header domain and either a passing SPF or passing DKIM domain. Starting in `p=none` with RUA reporting ensures every legitimate SaaS mailer aligns before stepping to `quarantine` and `reject`.
- **Explanation (ID)**: DMARC menuntut keselarasan domain `From` dengan SPF atau DKIM yang lolos. Memulai dari `p=none` beserta laporan RUA memastikan semua pengirim sah selaras sebelum dinaikkan ke `quarantine` dan `reject`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0035 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: Cross-border branch customs clearance architects connect remote border offices to headquarters over untrusted ISP circuits while also enforcing client-certificate proof between two manifest APIs. Which statement accurately pairs IPsec tunnel mode and mTLS?
- **ID Stem**: Arsitek kepabeanan lintas batas menghubungkan kantor perbatasan ke kantor pusat lewat jaringan ISP tak tepercaya sambil mewajibkan bukti sertifikat klien antar dua API manifes. Pernyataan mana yang tepat memadukan IPsec tunnel mode dan mTLS?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: IPsec ESP Tunnel Mode and Mutual TLS Transport Security | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** IPsec AH alone encrypts manifest payloads cleanly across untrusted cross-border ISP routers. | **ID:** IPsec AH saja mengenkripsi muatan manifes secara penuh melewati router ISP lintas batas.
  - _Rationale EN_: Authentication Header (AH) offers integrity and origin proof only—zero payload confidentiality; ESP supplies encryption.
  - _Rationale ID_: Authentication Header (AH) hanya memberi integritas tanpa enkripsi muatan; enkripsi disediakan oleh ESP.
- [KEY] `opt_1`: **EN:** IPsec ESP tunnel hides branch IP headers gateway-to-gateway; mTLS proves both API identities. | **ID:** IPsec ESP tunnel menyembunyikan header IP antar-gerbang; mTLS membuktikan dua identitas API.
  - _Rationale EN_: Correct: Layer-3 tunneling shields full packet metadata across sites, while Layer-4/7 mTLS verifies peer services directly.
  - _Rationale ID_: Benar: Tunnel Lapisan-3 melindungi header paket lintas lokasi, sedangkan mTLS memverifikasi kedua layanan langsung.
- [   ] `opt_2`: **EN:** IPsec transport mode hides internal subnet headers better than tunnel mode over public ISPs. | **ID:** IPsec transport mode menyembunyikan header subnet internal lebih baik dari tunnel mode.
  - _Rationale EN_: Transport mode preserves original IP routing headers; tunnel mode encapsulates the entire original packet inside new headers.
  - _Rationale ID_: Transport mode mempertahankan header IP asli; tunnel mode membungkus seluruh paket asli dalam header baru.
- [   ] `opt_3`: **EN:** Standard one-way TLS authenticates customs client certificates automatically without extra config. | **ID:** TLS satu arah standar otomatis memverifikasi sertifikat klien pabean tanpa konfigurasi tambahan.
  - _Rationale EN_: One-way TLS verifies the server alone; mutual TLS expressly requires client certificate presentation and validation.
  - _Rationale ID_: TLS satu arah hanya memvalidasi server; mutual TLS secara khusus mewajibkan sertifikat dari sisi klien.

- **Explanation (EN)**: IPsec ESP tunnel mode (RFC 4303) encrypts and encapsulates entire packets between site gateways, concealing internal addresses, while mutual TLS (mTLS) enforces two-way X.509 identity verification directly between communicating APIs.
- **Explanation (ID)**: IPsec ESP tunnel mode (RFC 4303) mengenkripsi serta membungkus seluruh paket antargerbang guna menyembunyikan alamat internal, sementara mTLS memastikan verifikasi X.509 dua arah antar API.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0036 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: Distributed civil-engineering consultancy staff on construction sites connect via a legacy datacenter VPN that backhauls SaaS traffic and exposes whole internal subnets once authenticated. Management wants lower latency and smaller blast radius. What solves both?
- **ID Stem**: Staf konsultan teknik sipil di lokasi proyek terhubung lewat VPN pusat data lama yang memutar trafik SaaS dan membuka seluruh subnet internal usai login. Manajemen ingin latensi rendah dan radius dampak kecil. Solusi mana yang memenuhi keduanya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Remote Access — ZTNA and SASE Brokered Connectivity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Issue shared static PPTP VPN profiles stored across public site trailer computers. | **ID:** Terbitkan profil VPN PPTP statis bersama pada komputer kontainer proyek yang dipakai bergantian.
  - _Rationale EN_: PPTP carries severe cryptographic flaws and shared static accounts nullify attribution and device hygiene.
  - _Rationale ID_: PPTP mengandung kelemahan kriptografi berat dan akun bersama menghilangkan atribusi serta keamanan perangkat.
- [   ] `opt_1`: **EN:** Open inbound RDP port 3389 directly to the Internet on headquarters CAD jump servers. | **ID:** Buka port RDP 3389 masuk langsung dari internet ke server loncat CAD kantor pusat.
  - _Rationale EN_: Directly exposed RDP invites constant credential stuffing and remote exploitation across engineering hosts.
  - _Rationale ID_: RDP yang terbuka langsung ke internet mengundang serangan tebakan kredensial dan eksploitasi jarak jauh.
- [KEY] `opt_2`: **EN:** Adopt cloud SASE/ZTNA brokering posture-checked, per-app sessions without network-wide routes. | **ID:** Terapkan SASE/ZTNA cloud berbasis pemeriksaan postur dan sesi per aplikasi tanpa rute luas.
  - _Rationale EN_: Correct: Outbound-only app brokers hide internal topologies, avoid SaaS backhaul lag, and enforce continuous trust checks.
  - _Rationale ID_: Benar: Broker aplikasi menutup topologi internal, memangkas latensi balik SaaS, serta memeriksa postur berkelanjutan.
- [   ] `opt_3`: **EN:** Expand legacy VPN split-tunnels to drop all inspection and keep flat internal subnet access. | **ID:** Perluas split-tunnel VPN lama tanpa inspeksi sambil menjaga akses subnet internal datar.
  - _Rationale EN_: Removing inspection exposes remote laptops directly while preserving dangerous post-login subnet reachability.
  - _Rationale ID_: Menghapus inspeksi membiarkan laptop tanpa pelindung sekaligus mempertahankan akses subnet internal luas.

- **Explanation (EN)**: Secure Access Service Edge (SASE) integrates ZTNA, SWG, CASB, and FWaaS at distributed cloud PoPs—delivering direct local SaaS breakout plus identity/posture-gated, per-application access instead of flat backhauled VPN tunnels.
- **Explanation (ID)**: SASE menggabungkan ZTNA, SWG, CASB, dan FWaaS pada titik cloud tersebar—memberi jalur SaaS langsung berlatensi rendah serta akses per aplikasi berdasar identitas dan postur alih-alih VPN datar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0037 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Stadium ticketing gateway ops prepare for a 90,000-fan championship ticket drop alongside probable bot floods. Engineers want new custom WAF signatures active ten minutes before doors open without testing. What safer operational sequence protects sales?
- **ID Stem**: Tim gerbang tiket stadion bersiap menghadapi serbuan 90.000 penggemar serta ancaman banjir bot. Insinyur ingin mengaktifkan tanda tangan WAF baru sepuluh menit sebelum penjualan dibuka tanpa uji coba. Urutan aman mana yang melindungi penjualan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Boundary Protection — DDoS Rate Limiting, NACLs, and WAF Tuning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Block entire mobile-carrier IP ranges globally during peak sales to halve incoming requests. | **ID:** Blokir seluruh rentang IP operator seluler selama puncak penjualan guna memangkas separuh trafik.
  - _Rationale EN_: Carrier NAT shares IPs across thousands of legitimate fans, cutting real championship ticket revenue harshly.
  - _Rationale ID_: NAT operator seluler dipakai ribuan penonton sah sehingga pemblokiran rentang luas menghentikan penjualan nyata.
- [   ] `opt_1`: **EN:** Switch all WAF signatures directly to hard-block mode ten minutes ahead of gate opening. | **ID:** Alihkan seluruh tanda tangan WAF langsung ke mode blokir keras sepuluh menit sebelum buka.
  - _Rationale EN_: Untested regex or header rules deployed during surge traffic cause sudden checkout outages and angry fan backlogs.
  - _Rationale ID_: Aturan baru tanpa uji saat trafik puncak berisiko memutus proses pembayaran dan memicu antrean gagal.
- [   ] `opt_2`: **EN:** Disable TLS termination and rate limits so checkout servers process every request raw. | **ID:** Matikan terminasi TLS dan batas laju agar server pembayaran memproses semua permintaan mentah.
  - _Rationale EN_: Removing edge rate limiting lets bot floods saturate backend queues rapidly while exposing cardholder sessions.
  - _Rationale ID_: Menghapus batas laju membiarkan bot melumpuhkan server belakang sekaligus membahayakan sesi pembayaran.
- [KEY] `opt_3`: **EN:** Stage WAF rules in count mode, enforce adaptive DDoS/rate caps, and keep NACL hygiene rules. | **ID:** Uji aturan WAF di mode pantau, terapkan batas DDoS adaptif, dan jaga NACL dasar ketat.
  - _Rationale EN_: Correct: Observing false positives prior to blocking prevents locking out real buyers while edge controls absorb floods.
  - _Rationale ID_: Benar: Memantau positif palsu sebelum memblokir mencegah penolakan pembeli asli sementara tepi menahan banjir.

- **Explanation (EN)**: Layered edge resilience combines subnet NACLs for broad stateless hygiene, anycast/rate-limiting DDoS scrubbing, and staged WAF rules promoted from monitor/count mode to enforce mode only after verifying low false-positive rates.
- **Explanation (ID)**: Ketahanan tepi berlapis memadukan NACL untuk penyaringan dasar, mitigasi DDoS adaptif dengan batas laju, dan promosi aturan WAF dari mode hitung/pantau menuju mode blokir setelah positif palsu terverifikasi rendah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0038 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Regional property-insurance DLP sensors block 400 routine adjuster emails weekly whenever claim numbers look like card digits, yet bulk exports of Restricted underwriting spreadsheets pass unchecked via personal USB drives. How should engineers recalibrate controls?
- **ID Stem**: Sensor DLP asuransi properti regional memblokir 400 email penilai rutin tiap pekan karena nomor klaim mirip digit kartu, tetapi ekspor massal lembar kerja penjaminan berlabel Terbatas lolos lewat USB pribadi. Bagaimana insinyur menyetel ulang kontrol?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Data Protection — Classification Tagging and DLP Egress Policy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Apply owner-verified sensitivity labels, tune regex context, and enforce USB/egress blocks. | **ID:** Terapkan label sensitivitas terverifikasi, perhalus konteks regex, dan blokir ekspor USB.
  - _Rationale EN_: Correct: Label-driven policies cut email false blocks while focusing strict endpoint/cloud controls on Restricted exports.
  - _Rationale ID_: Benar: Kebijakan berbasis label menekan blokir keliru serta memusatkan proteksi endpoint pada data Terbatas.
- [   ] `opt_1`: **EN:** Turn off DLP permanently across both email gateways and laptops to eliminate support tickets. | **ID:** Matikan DLP permanen di gerbang email dan laptop demi menghilangkan keluhan dukungan.
  - _Rationale EN_: Disabling DLP removes detective and preventive visibility over genuine underwriting data exfiltration.
  - _Rationale ID_: Mematikan DLP menghilangkan visibilitas detektif maupun preventif atas pencurian data penjaminan nyata.
- [   ] `opt_2`: **EN:** Label every single corporate file `Top Secret` regardless of content to skip triage effort. | **ID:** Beri label `Sangat Rahasia` pada semua berkas kantor tanpa memilah isi demi cepat selesai.
  - _Rationale EN_: Over-classification erodes user trust, inflates storage cost, and hides genuinely critical policyholder records.
  - _Rationale ID_: Klasifikasi berlebih menggerus kepatuhan pengguna, membebani biaya, serta mengubur data yang benar-benar kritis.
- [   ] `opt_3`: **EN:** Allow adjusters to email raw Restricted spreadsheets to personal Gmail accounts when urgent. | **ID:** Izinkan penilai mengirim lembar kerja Terbatas ke akun Gmail pribadi saat kondisi mendesak.
  - _Rationale EN_: Sanctioning personal webmail transfers pushes regulated data outside enterprise audit and retention controls.
  - _Rationale ID_: Mengizinkan email pribadi mengeluarkan data teregulasi dari kendali audit dan retensi perusahaan.

- **Explanation (EN)**: Effective DLP starts with accurate data classification (Public, Internal, Confidential, Restricted) owned by business stewards, combining label metadata with contextual pattern inspection across email, cloud egress, and removable-media channels.
- **Explanation (ID)**: DLP yang efektif bermula dari klasifikasi data akurat oleh pemilik bisnis, memadukan metadata label dengan pemeriksaan pola kontekstual di saluran email, unggahan cloud, dan media lepas-pasang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0039 — secops_testing | L2 (Apply / analytical)

- **EN Stem**: Insurance claims SOC SIEM queues emitted 800 high-severity alerts last week: 20 confirmed True Positives (TP) and 780 False Positives (FP). Tuning removes 600 noisy FP alerts while keeping all 20 TP alerts intact. How do precision and false-discovery share change?
- **ID Stem**: Antrean SIEM SOC klaim asuransi mengeluarkan 800 peringatan tinggi pekan lalu: 20 True Positive (TP) dan 780 False Positive (FP). Penyetelan menghapus 600 FP bising sambil mempertahankan seluruh 20 TP. Bagaimana perubahan presisi dan porsi FP?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Detection & Analysis — SIEM Tuning and Alert Precision | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Precision stays fixed at 2.5% because the absolute TP count remained at 20 incidents. | **ID:** Presisi tetap di 2,5% karena jumlah mutlak True Positive bertahan pada 20 insiden.
  - _Rationale EN_: Precision depends on TP relative to total fired alerts; slashing total alerts from 800 to 200 quadruples precision.
  - _Rationale ID_: Presisi bergantung pada rasio TP terhadap total peringatan; memangkas 800 menjadi 200 melipatempatkan presisi.
- [KEY] `opt_1`: **EN:** Precision rises 4× from 2.5% to 10.0%; FP share drops from 97.5% to 90.0%. | **ID:** Presisi naik 4× dari 2,5% menjadi 10,0%; porsi FP turun dari 97,5% ke 90,0%.
  - _Rationale EN_: Correct: 20 ÷ 800 = 2.5% (97.5% FP); after pruning 600 FPs, 20 ÷ 200 = 10.0% (90.0% FP), a 4× precision jump.
  - _Rationale ID_: Benar: 20 ÷ 800 = 2,5% (97,5% FP); setelah memangkas 600 FP, 20 ÷ 200 = 10,0% (90,0% FP), naik 4×.
- [   ] `opt_2`: **EN:** Precision drops from 97.5% to 90.0%; analyst workload quadruples after alert tuning. | **ID:** Presisi turun dari 97,5% ke 90,0%; beban kerja analis meningkat empat kali pascapenyetelan.
  - _Rationale EN_: Inverting TP and FP mistakes noise share for precision and misreads a 75% queue drop as increased load.
  - _Rationale ID_: Menukar angka TP dan FP mengacaukan derau sebagai presisi serta salah membaca penurunan 75% antrean.
- [   ] `opt_3`: **EN:** Precision rises from 2.5% to 3.3% because 20 divided by 600 removed alerts equals 3.3%. | **ID:** Presisi naik dari 2,5% ke 3,3% karena 20 dibagi 600 peringatan terhapus setara 3,3%.
  - _Rationale EN_: Dividing TP by removed alerts (600) instead of remaining total alerts (200) miscomputes post-tuning precision.
  - _Rationale ID_: Membagi TP dengan jumlah terhapus (600) bukan sisa antrean (200) menghasilkan presisi yang keliru.

- **Explanation (EN)**: Cutting uninformative noise slashes SOC fatigue without sacrificing recall: 20 ÷ 800 = 2.5% baseline precision (97.5% FP share). Retaining all 20 TPs across 200 total alerts yields 10.0% precision (90.0% FP share) and frees 75% of triage time.
- **Explanation (ID)**: Memangkas derau tanpa mengorbankan recall menurunkan kelelahan analis: 20 ÷ 800 = 2,5% presisi awal. Menyimpan seluruh 20 TP dalam 200 peringatan memberi presisi 10,0% (90,0% FP) dan menghemat 75% volume triase.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0040 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: Architecture firm EDR sensors flag suspicious anomalous process injection attempting credential access and outbound beaconing on a senior designer CAD laptop. Help-desk staff ask to pull the power plug and reimage immediately. What should the SOC do?
- **ID Stem**: Sensor EDR firma arsitektur menandai injeksi proses anomali yang mencoba akses kredensial dan beacon keluar pada laptop CAD desainer senior. Tim bantuan ingin mencabut daya dan memasang ulang OS sekarang. Apa langkah SOC yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Malware Handling — EDR Network Isolation vs Host Wiping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mute the EDR alert rule globally so senior designers can finish exporting blueprints. | **ID:** Bisukan aturan peringatan EDR secara global agar desainer senior bebas menyelesaikan ekspor.
  - _Rationale EN_: Silencing an active behavioral detection lets credential theft and lateral staging proceed unobserved.
  - _Rationale ID_: Membisukan deteksi perilaku aktif membiarkan pencurian kredensial dan penyebaran berjalan tanpa terpantau.
- [   ] `opt_1`: **EN:** Ask the laptop user over chat to email suspicious executable copies to external colleagues. | **ID:** Minta pengguna lewat obrolan mengirim salinan berkas mencurigakan kepada rekan eksternal.
  - _Rationale EN_: Forwarding suspected malware informally spreads risk outside containment and corrupts forensic custody.
  - _Rationale ID_: Meneruskan berkas berbahaya secara informal memperluas penularan dan merusak rantai bukti forensik.
- [KEY] `opt_2`: **EN:** Isolate host via EDR, keep powered on, capture volatile RAM, then investigate. | **ID:** Isolasi lewat EDR, jaga tetap menyala, ambil RAM volatil, lalu investigasi.
  - _Rationale EN_: Correct: Logical containment halts beaconing and lateral spread while keeping RAM and process artifacts intact.
  - _Rationale ID_: Benar: Penahanan logis memutus komunikasi keluar sekaligus menjaga bukti RAM dan artefak proses tetap utuh.
- [   ] `opt_3`: **EN:** Wipe the laptop disk immediately before exporting EDR process trees or memory dumps. | **ID:** Format disk laptop segera sebelum mengekspor pohon proses EDR atau salinan memori.
  - _Rationale EN_: Premature wiping erases root-cause indicators and leaves SOC blind to whether other CAD workstations were touched.
  - _Rationale ID_: Penghapusan dini memusnahkan indikator akar masalah dan membutakan SOC atas risiko penyebaran ke laptop lain.

- **Explanation (EN)**: Modern EDR/XDR enables surgical network containment—cutting unauthorized sockets while preserving SOC management channels—so responders stop active C2/pivoting without losing volatile memory evidence.
- **Explanation (ID)**: EDR/XDR modern memungkinkan isolasi jaringan terarah—memutus koneksi liar sembari mempertahankan kanal kendali SOC—sehingga penyebaran berhenti tanpa kehilangan bukti memori volatil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0041 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: Regional bakery distributor ERP teams spot unauthorized web-shell activity on a supplier ordering node. IT ops wants to reboot the server and restore yesterday database copy immediately without checking persistence or patching the upload flaw. Which risk hits next?
- **ID Stem**: Tim ERP distributor roti regional menemukan web-shell ilegal pada simpul pemesanan pemasok. Operasi TI ingin segera menyalakan ulang server dan memulihkan basis data kemarin tanpa mengecek persistensi atau menambal celah unggahan. Risiko apa yang muncul?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Incident Response Lifecycle — Containment Before Eradication and Recovery | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rebooting clears every web-shell file permanently from disk and closes application bugs. | **ID:** Menyalakan ulang menghapus semua berkas web-shell permanen dan menutup bug aplikasi otomatis.
  - _Rationale EN_: Reboots flush RAM only; persistent files on disk and vulnerable upload endpoints remain fully intact afterward.
  - _Rationale ID_: Mulai ulang hanya mengosongkan RAM; berkas persisten di disk dan celah unggahan tetap aktif utuh.
- [   ] `opt_1`: **EN:** Restoring yesterday copy proves legal compliance automatically with zero incident documentation. | **ID:** Pemulihan cadangan kemarin otomatis membuktikan kepatuhan tanpa perlu laporan insiden.
  - _Rationale EN_: Bypassing containment, scoping, and post-incident records fails both breach assessment and audit obligations.
  - _Rationale ID_: Melewati dokumentasi cakupan dan pascainsiden gagal memenuhi penilaian kebocoran serta kewajiban audit.
- [   ] `opt_2`: **EN:** Disabling ERP backups for one week ensures future restores stay free from web-shell code. | **ID:** Mematikan cadangan ERP selama sepekan memastikan pemulihan nanti bebas kode web-shell.
  - _Rationale EN_: Suspending backups destroys recovery capability against escalation instead of scanning and isolating clean snapshots.
  - _Rationale ID_: Menghentikan cadangan menghilangkan daya pulih terhadap eskalasi lanjutan, bukan memeriksa snapshot bersih.
- [KEY] `opt_3`: **EN:** Skipping containment and root-cause eradication triggers rapid re-infection via the open flaw. | **ID:** Melewati penahanan dan pemusnahan akar memicu infeksi ulang cepat lewat celah terbuka.
  - _Rationale EN_: Correct: Restoring into an unpatched, unverified environment lets threat actors reclaim the ordering node immediately.
  - _Rationale ID_: Benar: Memulihkan ke lingkungan tak tertambal memungkinkan pelaku segera mengambil alih kembali simpul pemesanan.

- **Explanation (EN)**: NIST SP 800-61 Rev. 2 structures Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-Incident Activity. Restoring before removing persistence and closing the initial vector invites immediate re-compromise.
- **Explanation (ID)**: NIST SP 800-61 Rev. 2 mengatur Persiapan → Deteksi & Analisis → Penahanan, Pemusnahan & Pemulihan → Aktivitas Pascainsiden. Memulihkan sebelum menghapus persistensi dan menutup vektor awal memicu kompromi ulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0042 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: Municipal water billing platform servers display extortion notes encrypting 60% of customer VMs while backup appliances sit on an immutable air-gapped vault. One manager urges paying cryptocurrency immediately to beat a 48-hour timer. What aligns with NIST SP 800-83?
- **ID Stem**: Server penagihan air minum daerah menampilkan catatan pemerasan pada 60% VM pelanggan sementara cadangan tersimpan di brankas imutabel terpisah jaringan. Seorang manajer mendesak bayar kripto segera demi mengejar tenggat 48 jam. Apa yang sesuai NIST SP 800-83?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Ransomware Response — Isolation, Immutable Restore, and Coordination | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Isolate segments, verify clean vaults, engage legal, decline blind payout. | **ID:** Isolasi segmen, uji brankas bersih, libatkan hukum, tolak tebusan buta.
  - _Rationale EN_: Correct: Verified immutable recovery removes operational leverage, while legal and leadership manage notification duties.
  - _Rationale ID_: Benar: Pemulihan imutabel teruji menghilangkan tekanan pemeras sembari tim hukum dan direksi menangani notifikasi.
- [   ] `opt_1`: **EN:** Wire extortion cryptocurrency from petty cash quietly without alerting legal or regulators. | **ID:** Transfer kripto tebusan dari kas kecil diam-diam tanpa memberi tahu tim hukum atau regulator.
  - _Rationale EN_: Secret payments violate sanctions screening, offer zero decryptor guarantee, and breach public-agency governance.
  - _Rationale ID_: Pembayaran rahasia berisiko melanggar aturan sanksi, tak menjamin kunci pulih, dan melanggar tata kelola publik.
- [   ] `opt_2`: **EN:** Mount the air-gapped backup vault directly onto infected hypervisors to test file timestamps. | **ID:** Pasang brankas cadangan terpisah langsung ke hypervisor terinfeksi demi mengecek waktu berkas.
  - _Rationale EN_: Attaching offline backups to compromised hosts destroys the air gap and risks encrypting the sole recovery copy.
  - _Rationale ID_: Menyambungkan brankas luring ke host terinfeksi merusak isolasi dan berisiko mengenkripsi satu-satunya salinan.
- [   ] `opt_3`: **EN:** Keep infected billing portals online while emailing customers a generic note to ignore errors. | **ID:** Biarkan portal tagihan terinfeksi aktif sambil mengirim email agar pelanggan abaikan galat.
  - _Rationale EN_: Running active compromised servers spreads lateral impact and exposes customer records to ongoing exfiltration.
  - _Rationale ID_: Membiarkan server terkompromi aktif memperluas dampak lateral serta membuka pencurian data pelanggan lanjutan.

- **Explanation (EN)**: NIST SP 800-83 and modern ransomware playbooks prioritize rapid network isolation, preserving forensic indicators, confirming clean immutable backups on segregated rebuild infrastructure, engaging legal/law-enforcement/regulators, and resisting unvetted ransom payouts.
- **Explanation (ID)**: NIST SP 800-83 memprioritaskan isolasi jaringan cepat, pengamanan bukti, verifikasi cadangan imutabel bersih pada infrastruktur bangun-ulang terpisah, koordinasi hukum/regulator, serta menolak pembayaran tebusan tanpa dasar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0043 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: Cold-storage WMS snapshots follow a 6-hour schedule (00:00, 06:00, 12:00, 18:00), with policy targets RPO = 4.0 hr and RTO = 8.0 hr. Storage fails at 17:30, restoration starts at 18:00, and service returns at 03:30 next day. What are the actual variances?
- **ID Stem**: Snapshot WMS gudang pendingin berjalan tiap 6 jam (00.00, 06.00, 12.00, 18.00) dengan target RPO = 4,0 jam dan RTO = 8,0 jam. Penyimpanan gagal pukul 17.30, pemulihan mulai 18.00, dan layanan pulih 03.30 esok hari. Berapa selisih aktualnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Business Continuity — 3-2-1-1-0 Backups and RPO/RTO Gap Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Data loss = 3.5 hr (within RPO); downtime = 8.0 hr (meets RTO target exactly). | **ID:** Data hilang = 3,5 jam (aman RPO); henti = 8,0 jam (tepat memenuhi target RTO).
  - _Rationale EN_: Both metrics underestimate elapsed clock intervals from the 12:00 snapshot and 17:30 outage start respectively.
  - _Rationale ID_: Kedua angka mengecilkan rentang jam nyata sejak snapshot 12.00 maupun sejak gangguan 17.30.
- [KEY] `opt_1`: **EN:** Data loss = 5.5 hr (1.5 hr over RPO); downtime = 10.0 hr (2.0 hr over RTO). | **ID:** Data hilang = 5,5 jam (lewat 1,5 jam RPO); henti = 10,0 jam (lewat 2,0 jam RTO).
  - _Rationale EN_: Correct: Last clean snapshot was 12:00 (17:30−12:00 = 5.5 hr); outage lasted 17:30→03:30 (10.0 hr).
  - _Rationale ID_: Benar: Snapshot bersih terakhir 12.00 (17.30−12.00 = 5,5 jam); henti berlangsung 17.30→03.30 (10,0 jam).
- [   ] `opt_2`: **EN:** Data loss = 0.5 hr (within RPO); downtime = 9.5 hr (1.5 hr over RTO). | **ID:** Data hilang = 0,5 jam (aman RPO); henti = 9,5 jam (lewat 1,5 jam RTO).
  - _Rationale EN_: The 18:00 snapshot never completed after the 17:30 failure, and downtime begins at 17:30 rather than 18:00.
  - _Rationale ID_: Snapshot 18.00 belum tercipta saat gagal pukul 17.30, dan waktu henti dihitung sejak 17.30 bukan 18.00.
- [   ] `opt_3`: **EN:** Data loss = 5.5 hr (1.5 hr over RPO); downtime = 9.5 hr (1.5 hr over RTO). | **ID:** Data hilang = 5,5 jam (lewat 1,5 jam RPO); henti = 9,5 jam (lewat 1,5 jam RTO).
  - _Rationale EN_: Measuring restore from 18:00 omits the 30-minute outage delay between failure at 17:30 and restoration launch.
  - _Rationale ID_: Menghitung dari 18.00 mengabaikan jeda 30 menit antara kegagalan 17.30 dan dimulainya pemulihan.

- **Explanation (EN)**: Because the 6-hour snapshot cadence exceeds the 4-hour RPO, failure at 17:30 forced rollback to 12:00 (5.5 hr lost, breaching RPO by 1.5 hr). Total outage 17:30→03:30 spanned 10.0 hr (breaching RTO by 2.0 hr).
- **Explanation (ID)**: Karena jadwal snapshot 6 jam lebih longgar dari RPO 4 jam, kegagalan 17.30 memaksa kembali ke 12.00 (5,5 jam hilang, lewat 1,5 jam). Henti total 17.30→03.30 berlangsung 10,0 jam (lewat 2,0 jam RTO).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0044 — secops_testing | L2 (Apply / analytical)

- **EN Stem**: Hospital genomics lab architects must restore an 18 TB archive (decimal SI: 1 TB = 1,000 GB) across a dedicated 10 Gbps circuit sustaining 60% effective throughput (6 Gbps). Against a 6.0-hour RTO, how long does raw data transfer alone take?
- **ID Stem**: Arsitek lab genomik rumah sakit harus memulihkan arsip 18 TB (SI desimal: 1 TB = 1.000 GB) lewat jalur 10 Gbps dengan efisiensi nyata 60% (6 Gbps). Terhadap target RTO 6,0 jam, berapa lama transfer data mentahnya saja?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Disaster Recovery — Bandwidth and Restore Throughput Sizing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 4 hr 00 min (14,400 s), fitting comfortably inside the 6.0-hour RTO target. | **ID:** 4 jam 00 menit (14.400 detik), masuk nyaman di dalam batas target RTO 6,0 jam.
  - _Rationale EN_: Using theoretical 10 Gbps line speed ignores the stated 60% effective throughput caused by protocol overhead.
  - _Rationale ID_: Memakai kecepatan teoretis 10 Gbps mengabaikan efisiensi nyata 60% akibat beban protokol.
- [   ] `opt_1`: **EN:** 10 hr 00 min (36,000 s), missing the 6.0-hour RTO by four full hours. | **ID:** 10 jam 00 menit (36.000 detik), melewati RTO 6,0 jam sebesar empat jam penuh.
  - _Rationale EN_: A 10-hour transfer assumes 4 Gbps effective throughput instead of the 6 Gbps (60% of 10 Gbps) specification.
  - _Rationale ID_: Durasi 10 jam memakai asumsi 4 Gbps, bukan 6 Gbps (60% dari 10 Gbps) sebagaimana diketahui.
- [KEY] `opt_2`: **EN:** 6 hr 40 min (24,000 s), missing the 6.0-hour RTO by 40 minutes. | **ID:** 6 jam 40 menit (24.000 detik), melewati RTO 6,0 jam sebesar 40 menit.
  - _Rationale EN_: Correct: 18 TB × 8 = 144,000 Gb; divided by 6 Gbps equals 24,000 s = 400 min = 6 hr 40 min.
  - _Rationale ID_: Benar: 18 TB × 8 = 144.000 Gb; dibagi 6 Gbps menjadi 24.000 detik = 400 menit = 6 jam 40 menit.
- [   ] `opt_3`: **EN:** 50 minutes (3,000 s), finishing over five hours ahead of the 6.0-hour RTO. | **ID:** 50 menit (3.000 detik), selesai lebih dari lima jam sebelum RTO 6,0 jam.
  - _Rationale EN_: Forgetting to multiply bytes by 8 to convert to bits underestimates actual transfer duration by eightfold.
  - _Rationale ID_: Melupakan pengalian 8 untuk mengubah byte ke bit mengecilkan durasi transfer delapan kali lipat.

- **Explanation (EN)**: Converting 18 TB to bits yields 144,000 Gb. At 6 Gbps effective speed, raw transfer requires 24,000 s (6 hr 40 min)—already breaching a 6.0-hour RTO before app startup or checksum checks.
- **Explanation (ID)**: Mengubah 18 TB ke bit menghasilkan 144.000 Gb. Pada kecepatan efektif 6 Gbps, transfer mentah butuh 24.000 detik (6 jam 40 menit)—sudah melampaui RTO 6,0 jam sebelum uji checksum dan startup.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0045 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Port vessel-traffic server responders suspect in-memory tampering and must preserve legally admissible evidence. Which acquisition sequence and integrity control satisfy forensic order of volatility?
- **ID Stem**: Tim respons server lalu lintas kapal pelabuhan mencurigai manipulasi di memori dan harus menjaga bukti sah secara hukum. Urutan akuisisi dan kontrol integritas mana yang memenuhi urutan volatilitas forensik?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Evidence Handling — Order of Volatility and Chain of Custody | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pull power immediately, ship raw disk drives loose without hashing or courier receipts. | **ID:** Cabut daya segera dan kirim disk mentah lepas tanpa perhitungan hash maupun tanda terima.
  - _Rationale EN_: Hard shutdown wipes active RAM artifacts instantly, and missing hashes or receipts break legal chain of custody.
  - _Rationale ID_: Pemutusan daya menghapus RAM seketika dan ketiadaan hash atau tanda terima mematahkan rantai bukti hukum.
- [   ] `opt_1`: **EN:** Copy archived tape backups first while opening live server files directly via text editors. | **ID:** Salin pita cadangan arsip lebih dulu sambil membuka berkas server aktif lewat editor teks.
  - _Rationale EN_: Opening live files alters access timestamps and ignores ephemeral RAM contents fading during delay.
  - _Rationale ID_: Membuka berkas aktif mengubah stempel waktu akses sekaligus mengabaikan isi RAM yang cepat hilang.
- [   ] `opt_2`: **EN:** Image the secondary backup USB stick twice and overwrite original vessel server partitions. | **ID:** Citra stik USB cadangan sekunder dua kali lalu timpa partisi asli server lalu lintas kapal.
  - _Rationale EN_: Overwriting original media destroys primary evidence permanently and leaves forensic claims unverifiable.
  - _Rationale ID_: Menimpa media asli memusnahkan bukti primer secara permanen dan membuat klaim forensik tak terbantahkan gagal.
- [KEY] `opt_3`: **EN:** Capture RAM/active sockets first, then disk and logs, hashed in custody log. | **ID:** Ambil RAM/soket aktif dulu, lalu disk dan log, beserta hash dan bukti kuasa.
  - _Rationale EN_: Correct: Capturing volatile state before powering off preserves fleeting artifacts; hashes and custody logs protect admissibility.
  - _Rationale ID_: Benar: Akuisisi data volatil sebelum dimatikan menjaga bukti sementara; hash dan log menjaga keabsahan hukum.

- **Explanation (EN)**: Digital forensics acquires data from most volatile to least volatile—registers/cache, RAM, active network/process tables, local disk, remote logs, backups—using SHA-256 hashes, write-blockers, and unbroken chain-of-custody records.
- **Explanation (ID)**: Forensik digital mengumpulkan bukti dari paling volatil ke paling stabil—RAM, koneksi/proses aktif, disk lokal, log jarak jauh, cadangan—memakai hash SHA-256, write-blocker, dan rantai penguasaan tak terputus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0046 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: Biotech LIMS ops can validate and patch 3 server findings per day. The queue holds 6 Critical findings (score 9.8, EPSS 0.85, on CISA KEV; SLA 2 days) and 18 High findings (score 8.1, EPSS 0.03, not on KEV; SLA 14 days). Compare KEV-first vs High-first scheduling.
- **ID Stem**: Operasi LIMS biotek hanya mampu memvalidasi dan menambal 3 temuan per hari. Antrean memuat 6 temuan Kritis (skor 9,8, EPSS 0,85, masuk CISA KEV; SLA 2 hari) dan 18 temuan Tinggi (skor 8,1, EPSS 0,03, non-KEV; SLA 14 hari). Bandingkan urutan KEV-dulu vs Tinggi-dulu.
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Flaw Remediation — Risk-Based CVSS, EPSS, and KEV Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** KEV-first hits 100% SLA (0 breaches); High-first drops to 75% (6 KEV, 33 breach-days). | **ID:** KEV-dulu capai 100% SLA (0 lewat); Tinggi-dulu turun 75% (6 KEV, 33 hari telat).
  - _Rationale EN_: Correct: KEV-first closes 6 KEV in Days 1–2 and 18 High by Day 8; High-first pushes KEV to Days 7–8 (15+18 = 33 late days).
  - _Rationale ID_: Benar: KEV-dulu tuntas Hari 1–2 dan 18 Tinggi di Hari 8; Tinggi-dulu mendorong KEV ke Hari 7–8 (15+18 = 33 hari telat).
- [   ] `opt_1`: **EN:** KEV-first and High-first produce identical 100% SLA compliance because all finish Day 8. | **ID:** KEV-dulu dan Tinggi-dulu memberi 100% SLA identik karena keduanya selesai di Hari 8.
  - _Rationale EN_: Finishing total backlog by Day 8 still misses the strict 2-day deadline on all 6 actively exploited KEV findings.
  - _Rationale ID_: Menuntaskan total antrean pada Hari 8 tetap melanggar batas ketat 2 hari bagi keenam temuan KEV aktif.
- [   ] `opt_2`: **EN:** High-first delivers 100% SLA while KEV-first misses 18 High findings past Day 14. | **ID:** Tinggi-dulu capai 100% SLA sementara KEV-dulu meleset pada 18 temuan Tinggi lewat Hari 14.
  - _Rationale EN_: Completing 6 KEV items takes 2 days, leaving Days 3–8 (6 days early) to patch all 18 High findings within 14 days.
  - _Rationale ID_: Menutup 6 KEV hanya butuh 2 hari sehingga 18 Tinggi tuntas di Hari 8, enam hari sebelum batas Hari 14.
- [   ] `opt_3`: **EN:** High-first creates 66 overdue KEV breach-days because each finding misses Day 2 by 11 days. | **ID:** Tinggi-dulu memicu 66 hari telat KEV karena tiap temuan melewati Hari 2 sebelas hari.
  - _Rationale EN_: High items finish in 6 days (18 ÷ 3), pushing KEV to Days 7 and 8 (5 and 6 days late, totaling 33, not 66).
  - _Rationale ID_: Temuan Tinggi tuntas 6 hari (18 ÷ 3) sehingga KEV di Hari 7–8 hanya telat 5 dan 6 hari (total 33, bukan 66).

- **Explanation (EN)**: Capacity-constrained remediation rewards active-threat prioritization: clearing 6 KEV findings in Days 1–2 and 18 High items across Days 3–8 achieves 24/24 (100%) SLA compliance, whereas clearing High items first yields 18/24 (75%) and 33 overdue KEV breach-days.
- **Explanation (ID)**: Remediasi berkapasitas terbatas menuntut prioritas ancaman aktif: menutup 6 KEV pada Hari 1–2 dan 18 Tinggi pada Hari 3–8 meraih 100% SLA, sedangkan urutan Tinggi-dulu menghasilkan 75% SLA dan 33 hari keterlambatan KEV.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0047 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: Regional electric cooperative managers want a contractor to simulate adversarial tactics against their customer outage portal and confirm SOC alerts fire. No written scope boundary separates the portal from live substation dispatch. What comes first?
- **ID Stem**: Manajer koperasi listrik regional ingin kontraktor menyimulasikan taktik musuh terhadap portal laporan padam dan menguji peringatan SOC. Belum ada batas ruang lingkup tertulis yang memisahkan portal dari kendali gardu aktif. Apa yang wajib dilakukan lebih dulu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Assessment and Testing — Rules of Engagement and Purple Teaming | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hide final detection gaps from SOC analysts so the next annual audit appears spotless. | **ID:** Sembunyikan celah deteksi akhir dari analis SOC supaya audit tahunan tampak bersih.
  - _Rationale EN_: Suppressing test findings defeats the purpose of purple-teaming and leaves real blind spots open to attackers.
  - _Rationale ID_: Menyembunyikan temuan uji menggagalkan tujuan purple-team dan membiarkan titik buta tetap terbuka.
- [KEY] `opt_1`: **EN:** Sign formal RoE excluding live dispatch, set emergency stop lines, then run purple-team replay. | **ID:** Teken RoE resmi di luar kendali gardu, siapkan jalur henti darurat, lalu uji purple-team.
  - _Rationale EN_: Correct: Explicit RoE safeguards safety-critical grid hosts while purple-team collaboration closes detection blind spots.
  - _Rationale ID_: Benar: RoE tegas melindungi host keselamatan gardu sementara kolaborasi purple-team menutup celah deteksi.
- [   ] `opt_2`: **EN:** Launch unannounced live denial tests overnight across substation dispatch to maximize realism. | **ID:** Luncurkan uji pemutusan aktif tanpa pemberitahuan ke kendali gardu demi realisme penuh.
  - _Rationale EN_: Unscoped tests against operational grid systems risk real blackouts, safety hazards, and severe legal exposure.
  - _Rationale ID_: Pengujian tanpa izin pada sistem listrik aktif berisiko memicu pemadaman nyata, bahaya keselamatan, dan masalah hukum.
- [   ] `opt_3`: **EN:** Replace testing with automated port checks on a disconnected empty brochure server. | **ID:** Ganti pengujian dengan cek port otomatis pada server brosur kosong yang terpisah.
  - _Rationale EN_: Scanning unrelated brochure pages yields zero evidence on whether customer-portal SOC detections actually trigger.
  - _Rationale ID_: Memindai halaman brosur tak relevan gagal membuktikan apakah deteksi SOC portal pelanggan benar berfungsi.

- **Explanation (EN)**: Every authorized red/purple-team or BAS engagement starts with signed Rules of Engagement defining targets, prohibited safety/OT hosts, testing windows, stop-triggers, and legal authorization—followed by joint detection improvement.
- **Explanation (ID)**: Setiap uji red/purple-team atau BAS resmi dimulai dari Rules of Engagement tertulis yang menetapkan target, host OT terlarang, jendela uji, pemicu henti, dan izin hukum—dilanjutkan penyempurnaan deteksi bersama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0048 — secops_testing | L2 (Apply / analytical)

- **EN Stem**: National rail signaling SOC logged 4 confirmed incidents: (1) detect 30 min, recover +180 min; (2) detect 60 min, recover +120 min; (3) detect 45 min, recover +180 min; (4) detect 85 min, recover +120 min (recovery measured after detection). Compute MTTD and MTTR.
- **ID Stem**: SOC persinyalan kereta nasional mencatat 4 insiden: (1) deteksi 30 mnt, pulih +180 mnt; (2) deteksi 60 mnt, pulih +120 mnt; (3) deteksi 45 mnt, pulih +180 mnt; (4) deteksi 85 mnt, pulih +120 mnt (pulih dihitung pascadeteksi). Hitung MTTD dan MTTR.
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Metrics — Consistent MTTD and MTTR Reporting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** MTTD = 52.5 min; MTTR = 150 min (reporting statistical median instead of mean). | **ID:** MTTD = 52,5 mnt; MTTR = 150 mnt (melaporkan median statistik bukan rata-rata).
  - _Rationale EN_: Sorted values `[30, 45, 60, 85]` yield a median of 52.5 min, whereas arithmetic mean (MTTD) is 220 ÷ 4 = 55 min.
  - _Rationale ID_: Nilai urut `[30, 45, 60, 85]` bermedian 52,5 menit, padahal rata-rata aritmetika (MTTD) ialah 55 menit.
- [   ] `opt_1`: **EN:** MTTD = 220 min; MTTR = 600 min (reporting summed totals instead of per-incident means). | **ID:** MTTD = 220 mnt; MTTR = 600 mnt (melaporkan jumlah total bukan rata-rata per insiden).
  - _Rationale EN_: Reporting cumulative sums without dividing by 4 incidents inflates both mean metrics fourfold.
  - _Rationale ID_: Melaporkan total kumulatif tanpa membagi 4 insiden membesarkan kedua metrik rata-rata empat kali lipat.
- [KEY] `opt_2`: **EN:** MTTD = 55 min; MTTR = 150 min (205 min end-to-end total average). | **ID:** MTTD = 55 mnt; MTTR = 150 mnt (rata-rata total ujung-ke-ujung 205 mnt).
  - _Rationale EN_: Correct: (30+60+45+85)÷4 = 55 min detection; (180+120+180+120)÷4 = 150 min post-detection recovery.
  - _Rationale ID_: Benar: (30+60+45+85)÷4 = 55 menit deteksi; (180+120+180+120)÷4 = 150 menit pemulihan pascadeteksi.
- [   ] `opt_3`: **EN:** MTTD = 55 min; MTTR = 205 min (mixing total elapsed time into recovery label). | **ID:** MTTD = 55 mnt; MTTR = 205 mnt (mencampur durasi total ke label waktu pulih).
  - _Rationale EN_: 205 min sums both detection dwell and recovery; under the stated post-detection definition MTTR is 150 min.
  - _Rationale ID_: Angka 205 menit menjumlahkan deteksi dan pemulihan; sesuai definisi pascadeteksi soal, MTTR adalah 150 menit.

- **Explanation (EN)**: Consistent metric definitions prevent skewed executive trendlines: mean detection = 220 ÷ 4 = 55 min, mean post-detection recovery = 600 ÷ 4 = 150 min, and mean total lifecycle elapsed = 205 min (3 hr 25 min).
- **Explanation (ID)**: Definisi metrik konsisten mencegah bias laporan eksekutif: rata-rata deteksi = 220 ÷ 4 = 55 menit, pemulihan pascadeteksi = 600 ÷ 4 = 150 menit, dan total siklus ujung-ke-ujung = 205 menit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0049 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: Aircraft engine telemetry center hunters receive a list of six retired malware file hashes from an industry feed and return zero matches. Leadership assumes the network is clean. How should the hunt team pivot to uncover stealthy living-off-the-land activity?
- **ID Stem**: Tim pemburu ancaman pusat telemetri mesin pesawat menerima enam hash malware lama dan memperoleh nol kecocokan. Pimpinan langsung mengira jaringan bersih. Bagaimana tim seharusnya beralih untuk mengungkap aktivitas terselubung berbasis alat bawaan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Proactive Detection — Behavioral TTP Threat Hunting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Close the hunt permanently because zero hash matches prove zero adversaries entered. | **ID:** Tutup perburuan permanen karena nol kecocokan hash membuktikan tidak ada penyusup.
  - _Rationale EN_: Trivial recompilation changes file hashes immediately, making absence of IOC hits weak evidence of compromise absence.
  - _Rationale ID_: Kompilasi ulang ringan langsung mengubah hash berkas sehingga nol temuan hash bukan bukti jaringan bebas penyusup.
- [   ] `opt_1`: **EN:** Block six stale external IP addresses at the perimeter and stop reviewing internal telemetry. | **ID:** Blokir enam alamat IP eksternal lama di perimeter lalu hentikan peninjauan log internal.
  - _Rationale EN_: Expired IP blocklists ignore active internal command behavior and create a false sense of monitoring completion.
  - _Rationale ID_: Daftar IP usang mengabaikan perilaku perintah internal aktif dan menimbulkan rasa aman yang menyesatkan.
- [   ] `opt_2`: **EN:** Print monthly threat newsletters for the cafeteria without querying endpoint process history. | **ID:** Cetak buletin ancaman bulanan bagi kafetaria tanpa memeriksa riwayat proses endpoint.
  - _Rationale EN_: Passive newsletters cannot test hypotheses or surface hidden anomalous relationships inside telemetry stores.
  - _Rationale ID_: Buletin pasif tidak dapat menguji hipotesis maupun menemukan hubungan anomali tersembunyi pada data telemetri.
- [KEY] `opt_3`: **EN:** Form behavioral hypotheses across Persistence, Credential Access, and Exfiltration tactics. | **ID:** Susun hipotesis perilaku pada taktik Persistence, Credential Access, dan Exfiltration.
  - _Rationale EN_: Correct: Hunting durable TTP patterns catches rotated binaries and legitimate-tool abuse that bypass static hash lists.
  - _Rationale ID_: Benar: Berburu pola TTP menangkap biner yang berubah maupun penyalahgunaan alat sah yang lolos dari daftar hash.

- **Explanation (EN)**: Effective threat hunting moves up the Pyramid of Pain—using expired IOCs only as a fast check while centering hypotheses on durable adversary behaviors across high-level tactics such as Persistence, Credential Access, and Exfiltration.
- **Explanation (ID)**: Perburuan ancaman efektif bergerak naik pada Pyramid of Pain—memakai IOC hanya sebagai cek awal sembari memusatkan hipotesis pada perilaku bertahan lama seperti Persistence, Credential Access, dan Exfiltration.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ENT-INFOSEC-0050 — secops_testing | L5 (Synthesize / expert_judgment)

- **EN Stem**: Sovereign agricultural exchange executives finish a quarterly tabletop exercise exposing three gaps: backup restores were never timed end-to-end, two internet-facing brokers hold open KEV defects, and staff hesitated to report a fake alert fearing blame. Which integrated remediation program aligns SecOps with governance?
- **ID Stem**: Eksekutif bursa komoditas pertanian menuntaskan latihan tabletop kuartalan yang mengungkap tiga celah: pemulihan cadangan belum pernah diuji penuh, dua broker publik menyimpan cacat KEV terbuka, dan staf ragu melapor takut disalahkan. Program pembenahan terpadu mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Post-Incident Activity — Blameless Reviews and Resilience Synthesis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Close KEV brokers fast, time clean vault restores, adopt blameless reviews, update KRIs. | **ID:** Tutup celah KEV cepat, ukur pulih brankas bersih, terapkan tinjauan tanpa salah, perbarui KRI.
  - _Rationale EN_: Correct: Pairing immediate risk removal with tested recovery proof, safe reporting culture, and refreshed metrics strengthens resilience.
  - _Rationale ID_: Benar: Memadukan penutupan risiko cepat, bukti pulih terukur, budaya lapor aman, dan pembaruan KRI memperkuat ketahanan.
- [   ] `opt_1`: **EN:** Reprimand the hesitant analyst publicly, skip restore drills, and wait for annual pentests. | **ID:** Tegur analis yang ragu di depan umum, lewati uji pulih, dan tunggu uji penetrasi tahunan.
  - _Rationale EN_: Blame suppresses early reporting signals while deferring KEV patches and restore proofs prolongs severe downtime risk.
  - _Rationale ID_: Budaya menyalahkan menekan laporan dini sementara penundaan tambalan KEV memperpanjang risiko gangguan besar.
- [   ] `opt_2`: **EN:** Purchase a second redundant dashboard tool without fixing broker patches or backup proofs. | **ID:** Beli alat dasbor tambahan tanpa menambal broker publik maupun menguji waktu pulih cadangan.
  - _Rationale EN_: Adding duplicate tooling visualizes the exact same unpatched exposures without lowering actual outage probability.
  - _Rationale ID_: Alat dasbor ganda hanya menampilkan risiko sama tanpa menurunkan peluang serangan maupun mempercepat pemulihan.
- [   ] `opt_3`: **EN:** Rewrite tabletop scenarios next quarter to omit brokers and backups so scores turn green. | **ID:** Tulis ulang skenario tabletop kuartal depan tanpa broker dan cadangan agar skor tampak hijau.
  - _Rationale EN_: Softening exercise scenarios manufactures false assurance while leaving real commodity-settlement vulnerabilities untouched.
  - _Rationale ID_: Melunakkan skenario menciptakan rasa aman palsu sembari membiarkan kelemahan bursa komoditas tetap terbuka.

- **Explanation (EN)**: Blameless post-incident and tabletop reviews convert uncovered weaknesses into funded, measurable engineering work: patch actively exploited edge exposures first, prove RTO/RPO with live vault restores, foster rapid incident reporting, and update board KRIs.
- **Explanation (ID)**: Tinjauan pascainsiden dan tabletop tanpa menyalahkan mengubah temuan menjadi tindakan nyata terukur: tutup paparan KEV dulu, buktikan RTO/RPO lewat uji pulih, jaga budaya lapor cepat, serta perbarui KRI direksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

