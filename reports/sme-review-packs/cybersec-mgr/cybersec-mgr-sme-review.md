# SME Offline Review Sheet — CYBERSEC-MGR (v1.7.0)

- **Generated**: `2026-12-31T00:42:39.539Z`
- **Package Version**: `v1.7.0`
- **Package SHA-256**: `f63339a40c413594b74f2aecd0ff49d2a94db511beda6a3665526ad2fde15b64`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## CYBERSEC-MGR-0001 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: A diversified holding conglomerate plans two cross-border fintech acquisitions over the next 18 months, yet the security manager submits a budget focused strictly on upgrading internal firewall appliances. How should the plan be restructured?
- **ID Stem**: Sebuah konglomerat induk berencana melakukan dua akuisisi fintech lintas batas dalam 18 bulan ke depan, namun manajer keamanan mengajukan anggaran yang semata-mata memperbarui firewall internal. Bagaimana rencana tersebut harus disusun ulang?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Organizational Context & Cybersecurity Strategy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Anchor funding initiatives to acquisition due diligence, API exposure, and licensing compliance targets. | **ID:** Tambatkan pendanaan pada uji tuntas akuisisi, paparan API, dan target kepatuhan lisensi regulator.
  - _Rationale EN_: Correct: Linking investments to strategic business initiatives demonstrates value creation and addresses the highest-impact risks introduced by expansion.
  - _Rationale ID_: Benar: Menautkan investasi pada inisiatif bisnis strategis menunjukkan penciptaan nilai sekaligus menutup risiko terbesar dari ekspansi.
- [   ] `opt_1`: **EN:** Freeze all security capital spending until both acquired entities finish their first external audit. | **ID:** Bekukan seluruh belanja modal keamanan hingga kedua entitas yang diakuisisi menuntaskan audit eksternal pertama.
  - _Rationale EN_: Deferring controls until post-close audits lets critical inherited vulnerabilities persist during high-value integration.
  - _Rationale ID_: Menunda kontrol hingga audit pasca-akuisisi membiarkan kerentanan bawaan bertahan selama fase integrasi bernilai tinggi.
- [   ] `opt_2`: **EN:** Submit an expanded hardware refresh quote justified through industry-average breach headline figures. | **ID:** Ajukan penawaran pembaruan perangkat keras lebih besar dengan alasan angka rata-rata kebocoran global.
  - _Rationale EN_: Generic industry averages rarely persuade CFOs when spending ignores the organization’s specific strategic roadmap.
  - _Rationale ID_: Angka rata-rata industri yang generik jarang meyakinkan CFO bila belanja mengabaikan peta jalan strategis perusahaan.
- [   ] `opt_3`: **EN:** Delegate security budgeting independently to each subsidiary CEO without holding-level risk priorities. | **ID:** Delegasikan penganggaran keamanan secara terpisah ke tiap CEO anak usaha tanpa prioritas risiko tingkat induk.
  - _Rationale EN_: Fragmented subsidiary budgets create uneven security baselines and blind spots across shared acquisition liabilities.
  - _Rationale ID_: Anggaran anak usaha yang terpecah menciptakan standar keamanan timpang dan titik buta pada liabilitas akuisisi bersama.

- **Explanation (EN)**: Under NIST CSF 2.0 Govern outcomes, cybersecurity strategy must directly derive from enterprise context, business mission, and expansion plans so executives fund outcomes that enable safe growth.
- **Explanation (ID)**: Berdasarkan luaran Govern pada NIST CSF 2.0, strategi keamanan siber harus diturunkan langsung dari misi bisnis dan rencana ekspansi agar eksekutif mendanai perlindungan pertumbuhan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0002 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: At a consumer bank, the board risk committee criticizes quarterly security decks showing 14 million blocked port scans and 3,400 open low-severity CVEs. Which reporting redesign best supports director oversight?
- **ID Stem**: Di sebuah bank ritel, komite risiko dewan mengkritik laporan triwulanan keamanan yang memuat 14 juta pemindaian port terblokir dan 3.400 CVE rendah terbuka. Desain ulang laporan mana yang paling mendukung pengawasan direksi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Risk Communication & Executive Oversight | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace quantitative trends with a single green traffic-light badge covering every banking unit. | **ID:** Ganti tren kuantitatif dengan satu lencana lampu hijau tunggal yang mewakili seluruh unit perbankan.
  - _Rationale EN_: Over-aggregated green badges hide localized high-risk pockets and impair board challenge.
  - _Rationale ID_: Lencana hijau yang terlalu diringkas menyembunyikan kantong risiko tinggi lokal dan menghambat evaluasi dewan.
- [   ] `opt_1`: **EN:** Report monthly counts of phishing emails quarantined by the secure email gateway vendor. | **ID:** Laporkan jumlah bulanan surel phishing yang dikarantina oleh vendor gateway surel aman perusahaan.
  - _Rationale EN_: Blocked spam counts indicate baseline hygiene activity, not whether residual exposure stays acceptable.
  - _Rationale ID_: Jumlah spam terblokir hanya menunjukkan aktivitas rutin, bukan apakah risiko sisa masih dalam batas wajar.
- [KEY] `opt_2`: **EN:** Present payment-service loss exposure, remediation SLA progress, and tolerance exceptions. | **ID:** Sajikan paparan kerugian pembayaran, laju remediasi SLA, dan celah toleransi.
  - _Rationale EN_: Correct: Framing cyber metrics around business impact, SLA performance, and risk tolerance enables informed fiduciary resource decisions.
  - _Rationale ID_: Benar: Membingkai metrik siber ke dalam dampak bisnis, capaian SLA, dan toleransi risiko mendukung keputusan fidusia dewan.
- [   ] `opt_3`: **EN:** Expand the deck appendix with raw SIEM log extracts and packet-capture graphs from branch firewalls. | **ID:** Perluas lampiran dengan ekstrak log SIEM mentah serta grafik tangkapan paket dari firewall cabang.
  - _Rationale EN_: Adding deeper packet-level volume data overwhelms directors without clarifying material business risk.
  - _Rationale ID_: Menambah volume data tingkat paket justru membanjiri direksi tanpa memperjelas risiko bisnis yang material.

- **Explanation (EN)**: Effective board reporting abstracts operational noise into risk exposure, control performance against agreed targets, material exceptions, and investment decisions needed to stay within risk appetite.
- **Explanation (ID)**: Pelaporan dewan yang efektif mengubah kebisingan operasional menjadi paparan risiko, kinerja kontrol terhadap target, pengecualian material, dan kebutuhan investasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0003 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: Before deploying an automated API abuse-defense platform, a payment processor estimates annual loss expectancy (ALE) of $2,400,000. The platform costs $450,000 per year and cuts residual ALE to $600,000. What is its ROSI?
- **ID Stem**: Sebelum menerapkan platform pertahanan penyalahgunaan API otomatis, pemroses pembayaran memperkirakan ALE tahunan sebesar $2.400.000. Platform berbiaya $450.000 per tahun dan menekan ALE sisa menjadi $600.000. Berapa nilai ROSI platform tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Assessment & Cost-Benefit Evaluation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 400% net return ($1,800,000 gross loss avoided divided by $450,000 cost). | **ID:** Imbal hasil bersih 400% (kerugian bruto terhindar $1.800.000 dibagi biaya $450.000).
  - _Rationale EN_: Dividing gross risk reduction by cost omits subtracting the $450,000 annual investment from the numerator.
  - _Rationale ID_: Membagi penurunan risiko bruto dengan biaya mengabaikan pengurangan investasi tahunan $450.000 di pembilang.
- [   ] `opt_1`: **EN:** 200% net return ($900,000 residual adjustment divided by $450,000 annual cost). | **ID:** Imbal hasil bersih 200% (penyesuaian sisa $900.000 dibagi biaya tahunan $450.000).
  - _Rationale EN_: This understates risk reduction by confusing net benefit math with an arbitrary half-mitigation assumption.
  - _Rationale ID_: Angka ini mengecilkan penurunan risiko dengan mencampurkan asumsi mitigasi parsial yang keliru.
- [   ] `opt_2`: **EN:** 75% net return ($1,800,000 loss avoided divided by $2,400,000 baseline ALE). | **ID:** Imbal hasil bersih 75% (kerugian terhindar $1.800.000 dibagi ALE awal $2.400.000).
  - _Rationale EN_: 75% measures the percentage of baseline risk reduced, not Return on Security Investment relative to control cost.
  - _Rationale ID_: Angka 75% mengukur persentase penurunan risiko awal, bukan imbal hasil terhadap biaya kontrol (ROSI).
- [KEY] `opt_3`: **EN:** 300% net return ($1,350,000 net savings divided by $450,000 annual cost). | **ID:** Imbal hasil bersih 300% (manfaat bersih $1.350.000 dibagi biaya tahunan $450.000).
  - _Rationale EN_: Correct: Risk mitigated = $2,400,000 − $600,000 = $1,800,000. Subtracting $450,000 cost leaves $1,350,000 net benefit; $1,350,000 / $450,000 = 3.00 (300%).
  - _Rationale ID_: Benar: Risiko yang ditekan = $2.400.000 − $600.000 = $1.800.000. Dikurangi biaya $450.000 tersisa $1.350.000; $1.350.000 / $450.000 = 3,00 (300%).

- **Explanation (EN)**: ROSI evaluates capital efficiency by dividing net annual risk savings by control cost: (($2,400,000 − $600,000) − $450,000) / $450,000 = 300%, meaning every dollar spent returns three net dollars in avoided expected loss.
- **Explanation (ID)**: ROSI menilai efisiensi modal dengan membagi penghematan risiko bersih tahunan terhadap biaya kontrol: (($2.400.000 − $600.000) − $450.000) / $450.000 = 300%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0004 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: An airline suffers a $6.5M cyber incident: $3.8M ransomware extortion, $2.2M flight-outage business interruption, and $0.5M unapproved brand-PR campaign. Its $5.0M policy has a $2.0M extortion sublimit, $0.4M retention, and excludes brand-PR spend. What loss does the airline retain?
- **ID Stem**: Sebuah maskapai mengalami insiden siber $6,5 juta: pemerasan ransomware $3,8 juta, gangguan operasional penerbangan $2,2 juta, dan kampanye PR merek tanpa izin $0,5 juta. Polis $5,0 juta memiliki sublimit pemerasan $2,0 juta, retensi $0,4 juta, dan mengecualikan biaya PR. Berapa kerugian yang ditanggung sendiri?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Financing & Transfer Evaluation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $2.3M retained by applying the sublimit and PR exclusion while omitting the $0.4M retention. | **ID:** $2,3 juta ditanggung sendiri dengan menghitung sublimit dan pengecualian PR tanpa memotong retensi $0,4 juta.
  - _Rationale EN_: Policyholders must satisfy the $0.4M self-insured retention before receiving remaining covered proceeds.
  - _Rationale ID_: Pemegang polis tetap wajib menanggung retensi $0,4 juta sebelum menerima pembayaran klaim sisa.
- [KEY] `opt_1`: **EN:** $2.7M retained after subtracting $3.8M net insurance payout from the $6.5M incident loss. | **ID:** $2,7 juta ditanggung sendiri setelah mengurangi klaim bersih $3,8 juta dari total kerugian $6,5 juta.
  - _Rationale EN_: Correct: Covered loss = min($3.8M, $2.0M) + $2.2M = $4.2M. Minus $0.4M retention yields $3.8M payout; $6.5M − $3.8M = $2.7M retained.
  - _Rationale ID_: Benar: Kerugian terjamin = min($3,8 juta; $2,0 juta) + $2,2 juta = $4,2 juta. Dikurangi retensi $0,4 juta menghasilkan klaim $3,8 juta; $6,5 juta − $3,8 juta = $2,7 juta.
- [   ] `opt_2`: **EN:** $1.5M retained by assuming the entire $5.0M headline policy limit reimburses the loss. | **ID:** $1,5 juta ditanggung sendiri dengan mengasumsikan seluruh pagu polis $5,0 juta dapat diklaim.
  - _Rationale EN_: Using the headline aggregate limit ignores the $2.0M extortion sublimit, PR exclusion, and retention deductible.
  - _Rationale ID_: Menggunakan batas agregat polis mengabaikan sublimit pemerasan $2,0 juta, pengecualian PR, dan retensi.
- [   ] `opt_3`: **EN:** $0.9M retained by counting the $0.5M excluded PR cost plus the $0.4M retention deductible. | **ID:** $0,9 juta ditanggung sendiri dari gabungan biaya PR $0,5 juta yang dikecualikan dan retensi $0,4 juta.
  - _Rationale EN_: This overlooks the $1.8M uninsured extortion gap above the $2.0M sublimit cap.
  - _Rationale ID_: Perhitungan ini melupakan selisih pemerasan $1,8 juta yang melampaui batas sublimit $2,0 juta.

- **Explanation (EN)**: Cyber policies rarely transfer 100% of incident costs. Capping extortion at $2.0M, adding $2.2M business interruption, excluding $0.5M PR, and subtracting the $0.4M retention results in a $3.8M payout and $2.7M net retained loss.
- **Explanation (ID)**: Polis siber jarang menanggung 100% kerugian. Pembatasan pemerasan $2,0 juta, gangguan bisnis $2,2 juta, pengecualian PR $0,5 juta, dan retensi $0,4 juta menghasilkan klaim $3,8 juta dan beban sendiri $2,7 juta.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0005 — governance_risk | L5 (Synthesize / complex_case)

- **EN Stem**: Two weeks before closing, a global insurer’s due-diligence team uncovers exposed legacy claims databases, flat internal routing, and six months of missing audit logs at the target firm, while executive sponsors resist cancelling the deal. Which integrated recommendation should the cybersecurity manager deliver?
- **ID Stem**: Dua minggu sebelum penutupan transaksi, tim uji tuntas perusahaan asuransi global menemukan basis data klaim lama yang terekspos, jaringan datar tanpa segmentasi, dan hilangnya log audit enam bulan di perusahaan target, sementara sponsor menolak membatalkan akuisisi. Rekomendasi terpadu apa yang tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Enterprise Risk Integration & Third-Party Transitions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Merge Active Directory forests immediately on Day 1 so corporate endpoint agents monitor target hosts. | **ID:** Gabungkan forest Active Directory sejak hari pertama agar agen endpoint korporat memantau host target.
  - _Rationale EN_: Direct directory federation with an unvetted network lets latent attackers pivot straight into parent infrastructure.
  - _Rationale ID_: Federasi direktori langsung dengan jaringan belum terverifikasi membuka jalur lompatan penyerang ke infrastruktur induk.
- [   ] `opt_1`: **EN:** Accept the target’s verbal assurance of zero prior breaches and schedule routine review after integration. | **ID:** Terima pernyataan lisan target tentang nihil insiden sebelumnya dan jadwalkan tinjauan rutin pasca-integrasi.
  - _Rationale EN_: Missing six months of audit logs makes verbal breach assurances unverifiable and exposes the buyer to undisclosed liabilities.
  - _Rationale ID_: Hilangnya log enam bulan membuat pernyataan lisan tak dapat diverifikasi dan menyembunyikan liabilitas tersembunyi.
- [   ] `opt_2`: **EN:** Require the target IT team to rewrite its entire claims application before releasing any signing memo. | **ID:** Wajibkan tim TI target menulis ulang seluruh aplikasi klaim sebelum memo penandatanganan dirilis.
  - _Rationale EN_: Demanding a multi-year application rewrite stalls M&A unnecessarily when targeted containment and escrow pricing manage risk.
  - _Rationale ID_: Menuntut penulisan ulang aplikasi bertahun-tahun menghambat transaksi padahal isolasi dan klausul escrow lebih proporsional.
- [KEY] `opt_3`: **EN:** Quantify fixes into escrow terms, demand forensics, and quarantine Day-1 links. | **ID:** Masukkan biaya remediasi ke escrow, minta forensik, dan isolasi jalur hari pertama.
  - _Rationale EN_: Correct: Translating findings into purchase-price protection, historical breach verification, and isolated Day-1 containment preserves deal value without importing unexamined risk.
  - _Rationale ID_: Benar: Mengonversi temuan menjadi proteksi harga, verifikasi insiden historis, dan isolasi hari pertama menjaga nilai transaksi tanpa menularkan risiko.

- **Explanation (EN)**: Mature M&A security management blends legal-financial levers (indemnities, escrow holdbacks, reps & warranties) with operational isolation until forensic checks and baseline hardening succeed.
- **Explanation (ID)**: Manajemen keamanan M&A yang matang memadukan instrumen hukum-finansial (ganti rugi, penahanan escrow) dengan isolasi jaringan hingga forensik dan penguatan dasar selesai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0006 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: An automated haul-truck dispatch platform at a mining firm requires a legacy cipher until a vendor patch arrives in nine months. Operations requests an indefinite security policy waiver to avoid halting ore shipments. What decision should the cybersecurity manager authorize?
- **ID Stem**: Platform pengaturan truk tambang otomatis memerlukan sandi lama hingga patch vendor rilis sembilan bulan lagi. Operasi meminta pengecualian kebijakan tanpa batas waktu agar pengiriman bijih tidak berhenti. Keputusan apa yang layak disetujui manajer keamanan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Risk Acceptance & Compensating Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Approve a nine-month exception signed by the operations VP with VLAN isolation and close monitoring. | **ID:** Setujui pengecualian sembilan bulan bertanda tangan VP operasi dengan isolasi VLAN dan pemantauan ketat.
  - _Rationale EN_: Correct: Time-bound acceptance transfers accountability to the business risk owner while compensating controls reduce likelihood until remediation.
  - _Rationale ID_: Benar: Penerimaan berbatas waktu menetapkan akuntabilitas pada pemilik risiko bisnis sembari kontrol kompensasi menekan peluang insiden.
- [   ] `opt_1`: **EN:** Grant a permanent written waiver inside the policy wiki so operations avoids renewing paperwork. | **ID:** Berikan pembebasan tertulis permanen di wiki kebijakan agar operasi tidak repot memperpanjang dokumen.
  - _Rationale EN_: Permanent waivers erase remediation pressure and allow obsolete cryptographic exposure to compound silently.
  - _Rationale ID_: Pembebasan permanen menghilangkan dorongan remediasi dan membiarkan paparan kriptografi usang menumpuk.
- [   ] `opt_2`: **EN:** Order an immediate unscheduled shutdown of the dispatch platform until the vendor ships the update. | **ID:** Perintahkan penghentian mendadak platform pengaturan truk hingga vendor merilis pembaruan resmi.
  - _Rationale EN_: Unilateral operational shutdowns violate risk-proportionate decision making when compensating isolation can maintain uptime safely.
  - _Rationale ID_: Penghentian sepihak melanggar prinsip proporsionalitas risiko bila isolasi kompensasi mampu menjaga operasi secara aman.
- [   ] `opt_3`: **EN:** Leave the exception verbal in team chat so external auditors do not flag the legacy cipher finding. | **ID:** Biarkan pengecualian sebatas lisan di obrolan tim agar auditor eksternal tidak mencatat temuan sandi lama.
  - _Rationale EN_: Concealing known deviations destroys audit integrity and prevents centralized tracking of compensating safeguards.
  - _Rationale ID_: Menyembunyikan penyimpangan merusak integritas audit dan menghambat pelacakan kontrol kompensasi secara terpusat.

- **Explanation (EN)**: Exception handling balances business continuity with rigor: document residual risk, mandate compensating controls, assign a sunset date tied to vendor patching, and obtain accountable executive sign-off.
- **Explanation (ID)**: Pengelolaan pengecualian menyeimbangkan kelangsungan bisnis dan disiplin: dokumentasikan risiko sisa, pasang kontrol kompensasi, tetapkan tanggal kedaluwarsa, dan minta persetujuan pemilik risiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0007 — governance_risk | L5 (Synthesize / expert_judgment)

- **EN Stem**: A university hospital discovers unauthorized export of joint genomic-study records covering patients in Indonesia, Germany, and the United States. Forensics will take ten days to verify exact record counts, yet statutory clocks differ sharply. How should the cybersecurity manager orchestrate notifications?
- **ID Stem**: Sebuah rumah sakit universitas menemukan ekspor ilegal data studi genomik pasien di Indonesia, Jerman, dan Amerika Serikat. Forensik butuh sepuluh hari untuk memastikan jumlah tepat, sementara batas waktu regulasi berbeda tajam. Bagaimana manajer keamanan mengoordinasikan pelaporan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: External Coordination & Notification Protocols | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Send a single informal email to US grant officers and let them forward summaries abroad when convenient. | **ID:** Kirim satu surel informal ke petugas hibah AS lalu biarkan mereka meneruskan ringkasan ke luar negeri.
  - _Rationale EN_: Each data controller holds direct legal filing duties to applicable supervisory authorities and cannot outsource accountability informally.
  - _Rationale ID_: Setiap pengendali data memegang kewajiban pelaporan langsung ke otoritas terkait dan tak dapat mengalihkannya secara informal.
- [KEY] `opt_1`: **EN:** Convene privacy counsel to file phased preliminary notices against the shortest 72-hour statutory window. | **ID:** Libatkan penasihat privasi untuk mengirim laporan awal bertahap mengikuti tenggat hukum tersingkat 72 jam.
  - _Rationale EN_: Correct: Phased reporting meets strict regulatory deadlines (GDPR/UU PDP) using verified facts while avoiding speculative counts or late-filing penalties.
  - _Rationale ID_: Benar: Pelaporan bertahap memenuhi tenggat regulasi ketat (GDPR/UU PDP) dengan fakta terverifikasi tanpa spekulasi atau denda keterlambatan.
- [   ] `opt_2`: **EN:** Wait until day ten completes full forensic verification before informing any regulator or counsel. | **ID:** Tunggu hingga hari kesepuluh selesai verifikasi forensik penuh sebelum memberi tahu regulator atau kuasa hukum.
  - _Rationale EN_: Delaying past mandatory 72-hour / 3×24-hour clocks triggers statutory non-compliance even when investigations continue.
  - _Rationale ID_: Menunggu melewati batas 72 jam / 3×24 jam memicu pelanggaran hukum meski investigasi masih berlangsung.
- [   ] `opt_3`: **EN:** Publish full patient cohort identifiers and draft technical root causes immediately on the hospital website. | **ID:** Publikasikan identitas lengkap kohort pasien dan draf akar masalah teknis segera di situs web rumah sakit.
  - _Rationale EN_: Releasing unverified root causes and sensitive identifiers worsens privacy harm and compromises active legal privilege.
  - _Rationale ID_: Membuka akar masalah belum pasti dan identitas sensitif memperparah pelanggaran privasi serta melemahkan hak istimewa hukum.

- **Explanation (EN)**: Cross-border incident coordination requires maintaining a unified legal-incident matrix tracked to the strictest deadline, issuing substantiated preliminary disclosures, and updating authorities as forensic evidence matures.
- **Explanation (ID)**: Koordinasi insiden lintas yurisdiksi menuntut matriks kewajiban hukum yang mengikuti tenggat tersingkat melalui pelaporan awal berbasis bukti serta pembaruan berkala.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0008 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: At a regional power utility, the executive security steering committee spends 90% of its meetings debating individual firewall rules instead of strategic tradeoffs. Which core purpose should its formal charter reinforce?
- **ID Stem**: Di perusahaan listrik regional, komite pengarah keamanan eksekutif menghabiskan 90% waktu rapat membahas aturan firewall individu ketimbang pertukaran strategis. Tujuan inti mana yang harus dipertegas dalam piagam resminya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Roles, Responsibilities & Authorities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replacing internal audit independence by certifying its own security control testing results. | **ID:** Menggantikan independensi audit internal dengan mengesahkan sendiri hasil pengujian kontrol keamanan.
  - _Rationale EN_: Management committees oversee risk execution and must remain distinct from independent third-line audit assurance.
  - _Rationale ID_: Komite manajemen mengawasi pelaksanaan risiko dan harus terpisah dari asuransi independen audit internal.
- [   ] `opt_1`: **EN:** Operating as a technical vendor-sales forum where suppliers demonstrate unvetted product betas. | **ID:** Berfungsi sebagai forum penjualan vendor tempat pemasok memamerkan produk beta yang belum disaring.
  - _Rationale EN_: Turning oversight meetings into vendor demos dilutes decision focus and invites procurement bias.
  - _Rationale ID_: Menjadikan rapat pengawasan sebagai demo vendor mengaburkan fokus keputusan dan memicu bias pengadaan.
- [KEY] `opt_2`: **EN:** Arbitrate cross-unit risk priorities, policies, and enterprise budgets. | **ID:** Putuskan prioritas risiko lintas unit, kebijakan, dan alokasi anggaran.
  - _Rationale EN_: Correct: Steering committees align business leaders on funding, policy exceptions, and enterprise priorities rather than tactical rule edits.
  - _Rationale ID_: Benar: Komite pengarah menyelaraskan pimpinan bisnis pada pendanaan, pengecualian kebijakan, dan prioritas korporat.
- [   ] `opt_3`: **EN:** Approving daily SIEM correlation queries and reviewing each junior analyst ticket closure note. | **ID:** Menyetujui kueri korelasi SIEM harian dan meninjau catatan penutupan tiket tiap analis junior.
  - _Rationale EN_: Micro-reviewing daily alert queries belongs inside SOC engineering operations, not an executive committee.
  - _Rationale ID_: Peninjauan kueri harian berada di ranah operasional teknik SOC, bukan forum eksekutif.

- **Explanation (EN)**: A well-chartered steering committee convenes business, legal, finance, and IT leaders to resolve competing priorities, ratify policies, endorse exception tolerances, and allocate security budgets across the enterprise.
- **Explanation (ID)**: Piagam komite pengarah yang kuat mempertemukan pimpinan bisnis, hukum, keuangan, dan TI untuk memutuskan prioritas, mengesahkan kebijakan, serta mengalokasikan anggaran keamanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0009 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: A Series-C SaaS scale-up employs three overburdened security engineers and needs 24×7 alert triage within 90 days to close enterprise contracts, yet lacks budget for a full 10-person internal SOC. Which resourcing model offers the strongest balance?
- **ID Stem**: Sebuah perusahaan SaaS tahap Series-C memiliki tiga insinyur keamanan yang kewalahan dan membutuhkan triase peringatan 24×7 dalam 90 hari demi menutup kontrak korporasi, tanpa anggaran untuk SOC internal 10 orang. Model sumber daya mana yang paling seimbang?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Program Budgeting & Staffing Models | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Retain product AppSec and risk leadership internally while contracting an MSSP for 24×7 Tier-1 triage. | **ID:** Pertahankan AppSec produk internal sambil mengontrak MSSP untuk triase Tier-1 24×7.
  - _Rationale EN_: Correct: Co-management accelerates round-the-clock coverage rapidly while keeping proprietary architecture context and final decisions in-house.
  - _Rationale ID_: Benar: Model kelola bersama mempercepat cakupan 24×7 sembari menjaga konteks arsitektur inti dan keputusan akhir di internal.
- [   ] `opt_1`: **EN:** Outsource 100% of security authority including risk acceptance and customer breach notices to an MSSP. | **ID:** Alihdayakan 100% wewenang keamanan termasuk penerimaan risiko dan pemberitahuan kebocoran ke MSSP.
  - _Rationale EN_: Accountability for enterprise risk decisions and regulatory disclosures cannot be delegated away to a third party.
  - _Rationale ID_: Akuntabilitas keputusan risiko dan pelaporan regulasi tidak dapat dilimpahkan sepenuhnya ke pihak ketiga.
- [   ] `opt_2`: **EN:** Assign the three existing engineers rotating overnight on-call shifts indefinitely with no hiring plan. | **ID:** Tugaskan tiga insinyur yang ada ke piket malam bergilir tanpa batas waktu dan tanpa rencana rekrutmen.
  - _Rationale EN_: Continuous overnight rotation across three people causes rapid burnout, errors, and costly attrition.
  - _Rationale ID_: Piket malam terus-menerus pada tiga orang memicu kelelahan ekstrem, kelalaian, dan pengunduran diri.
- [   ] `opt_3`: **EN:** Purchase an enterprise SIEM license alone and defer staffing until after two major enterprise renewals. | **ID:** Beli lisensi SIEM korporasi saja dan tunda penambahan staf hingga setelah dua perpanjangan kontrak besar.
  - _Rationale EN_: Shelfware without tuned analysts produces unmonitored alerts and fails enterprise customer security reviews.
  - _Rationale ID_: Perangkat tanpa analis terlatih hanya menumpuk peringatan tak terpantau dan gagal melewati tinjauan pelanggan.

- **Explanation (EN)**: Hybrid build-and-buy allocates scarce internal talent to business-specific risk, architecture, and incident authority while leveraging specialized external providers for round-the-clock triage scale.
- **Explanation (ID)**: Pendekatan hibrida memfokuskan talenta internal pada risiko inti, arsitektur, dan wewenang insiden sembari memanfaatkan penyedia eksternal untuk skala triase 24×7.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0010 — governance_risk | L2 (Apply / conceptual)

- **EN Stem**: To cut headcount, a reinsurance broker asks its cybersecurity manager to administer production cloud IAM, approve risk policy exceptions, and issue the annual internal audit opinion on those controls. Which flaw violates the Three Lines Model?
- **ID Stem**: Demi memangkas staf, pialang reasuransi meminta manajer keamanan mengelola IAM cloud produksi, menyetujui pengecualian kebijakan, sekaligus menerbitkan opini audit internal tahunan. Celah mana yang melanggar Three Lines Model?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Assurance Boundaries & Organizational Accountability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Audit committees should merge permanently into IT helpdesk workflows to accelerate daily ticket triage. | **ID:** Komite audit sebaiknya bergabung permanen dengan alur helpdesk TI untuk mempercepat triase tiket harian.
  - _Rationale EN_: Embedding audit committees into daily IT operations erodes strategic oversight and independence.
  - _Rationale ID_: Memasukkan komite audit ke operasi TI harian mengikis pengawasan strategis dan independensi.
- [KEY] `opt_1`: **EN:** Merging first-line execution with third-line audit removes independent review. | **ID:** Menggabungkan eksekusi lini satu dengan audit menghapus tinjauan independen.
  - _Rationale EN_: Correct: Independent assurance requires the third line to report outside operational management so control assessments remain credible.
  - _Rationale ID_: Benar: Asuransi independen mewajibkan lini ketiga melapor di luar manajemen operasional agar penilaian kontrol kredibel.
- [   ] `opt_2`: **EN:** Cybersecurity managers are banned from drafting security standards or advising business-unit risk owners. | **ID:** Manajer keamanan dilarang menyusun standar keamanan atau memberi nasihat kepada pemilik risiko unit bisnis.
  - _Rationale EN_: Guiding standards and challenging business risk decisions are core second-line responsibilities.
  - _Rationale ID_: Menyusun standar dan meninjau keputusan risiko bisnis merupakan tanggung jawab inti lini kedua.
- [   ] `opt_3`: **EN:** Operational teams may never remediate control gaps found by audit without hiring an external law firm. | **ID:** Tim operasional tidak boleh memperbaiki celah kontrol temuan audit tanpa menyewa firma hukum eksternal.
  - _Rationale EN_: First-line management is explicitly responsible for executing controls and remediating identified deficiencies.
  - _Rationale ID_: Manajemen lini pertama justru bertugas menjalankan kontrol dan memperbaiki kekurangan yang ditemukan.

- **Explanation (EN)**: Under the Three Lines Model, Line 1 owns control operation, Line 2 sets risk frameworks and monitors compliance, and Line 3 (Internal Audit) provides independent assurance directly to the board.
- **Explanation (ID)**: Dalam Three Lines Model, Lini 1 menjalankan kontrol, Lini 2 menetapkan kerangka dan memantau risiko, sementara Lini 3 (Audit Internal) memberi asuransi independen kepada dewan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0011 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: A logistics network stores 50,000 shipper records with a cloud tracking vendor whose contract caps liability at $600,000. A modeled breach carries $16/record notification and remediation expense plus 12 hours of freight outage penalized at $25,000/hour. What residual exposure exceeds the vendor cap?
- **ID Stem**: Sebuah jaringan logistik menyimpan 50.000 data pengirim pada vendor pelacakan cloud dengan batas tanggung jawab kontrak $600.000. Simulasi kebocoran menimbulkan biaya notifikasi $16/rekord ditambah 12 jam henti angkutan berpenalti $25.000/jam. Berapa paparan sisa di atas batas kontrak vendor?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Supply Chain Exposure & Residual Risk Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $300,000 excess exposure calculated solely from the 12 hours of freight SLA downtime penalties. | **ID:** Paparan sisa $300.000 yang dihitung semata dari penalti henti angkutan 12 jam.
  - _Rationale EN_: This counts outage penalties alone while leaving out the $800,000 record-level notification obligation.
  - _Rationale ID_: Angka ini hanya menghitung penalti gangguan dan melupakan kewajiban biaya notifikasi data $800.000.
- [   ] `opt_1`: **EN:** $800,000 excess exposure by adding vendor cap proceeds and ignoring record notification offsets. | **ID:** Paparan sisa $800.000 karena mengabaikan pengurangan batas ganti rugi kontrak vendor $600.000.
  - _Rationale EN_: Reporting gross record loss ignores the contractual $600,000 cap that partially offsets incident costs.
  - _Rationale ID_: Melaporkan kerugian data bruto mengabaikan plafon kontrak $600.000 yang menutup sebagian biaya.
- [KEY] `opt_2`: **EN:** $500,000 excess exposure ($1,100,000 modeled incident loss minus the $600,000 contract cap). | **ID:** Paparan sisa $500.000 (total simulasi kerugian $1.100.000 dikurangi batas vendor $600.000).
  - _Rationale EN_: Correct: Record cost = 50,000 × $16 = $800,000. Outage penalty = 12 × $25,000 = $300,000. Total = $1,100,000; $1,100,000 − $600,000 = $500,000.
  - _Rationale ID_: Benar: Biaya data = 50.000 × $16 = $800.000. Penalti henti = 12 × $25.000 = $300.000. Total = $1.100.000; $1.100.000 − $600.000 = $500.000.
- [   ] `opt_3`: **EN:** $200,000 excess exposure ($800,000 record notification cost minus the $600,000 vendor cap). | **ID:** Paparan sisa $200.000 (biaya notifikasi data $800.000 dikurangi batas vendor $600.000).
  - _Rationale EN_: Omitting the $300,000 freight-outage SLA penalty underestimates total breach financial impact.
  - _Rationale ID_: Mengabaikan penalti SLA henti angkutan $300.000 mengecilkan total dampak finansial kebocoran.

- **Explanation (EN)**: Vendor tiering should compare modeled loss against contractual recovery ceilings. Here, $800,000 in record costs plus $300,000 in SLA penalties ($1,100,000) leaves $500,000 above the $600,000 cap, prompting higher indemnity, cyber insurance, or data minimization.
- **Explanation (ID)**: Pengelompokan vendor perlu membandingkan kerugian terproyeksi dengan batas ganti rugi kontrak. Total $1.100.000 menyisakan $500.000 di atas batas $600.000 untuk dinegosiasikan atau ditutup asuransi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0012 — governance_risk | L4 (Evaluate / analytical)

- **EN Stem**: A national pension fund’s board writes that it maintains "low risk appetite for unauthorized payout diversion," yet operational teams disagree on whether a 14-day MFA gap or an unreviewed beneficiary script triggers intervention. How should the security manager operationalize this appetite?
- **ID Stem**: Dewan dana pensiun nasional menyatakan "selera risiko rendah atas pengalihan pembayaran ilegal," namun tim berbeda pendapat apakah celah MFA 14 hari atau skrip penerima manfaat tanpa tinjauan memicu tindakan. Bagaimana manajer keamanan mengoperasionalkannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Appetite, Criteria & Tolerance Thresholds | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Distribute the qualitative policy paragraph during annual compliance training with no numeric metrics. | **ID:** Sebarkan paragraf kebijakan kualitatif saat pelatihan kepatuhan tahunan tanpa indikator angka.
  - _Rationale EN_: Repeating vague adjectives does not help engineers prioritize daily defects or distinguish minor from critical gaps.
  - _Rationale ID_: Mengulang kata sifat kabur tidak membantu insinyur memilah celah kritis dari temuan kecil.
- [   ] `opt_1`: **EN:** Set zero tolerance across every office desktop, test sandbox, and public marketing brochure equally. | **ID:** Tetapkan toleransi nol setara bagi seluruh komputer kantor, sandbox uji coba, dan brosur pemasaran publik.
  - _Rationale EN_: Uniform zero tolerance wastes resources on low-value assets and leaves high-value payout systems underfunded.
  - _Rationale ID_: Toleransi nol seragam memboroskan sumber daya pada aset bernilai rendah dan melemahkan fokus pada sistem pembayaran inti.
- [   ] `opt_2`: **EN:** Let individual IT leads select their own quarterly risk thresholds without informing executive finance. | **ID:** Biarkan tiap pimpinan TI menetapkan sendiri ambang risiko kuartalan tanpa melapor ke direktur keuangan.
  - _Rationale EN_: Bottom-up unilateral thresholds detach operational execution from board-approved risk appetite.
  - _Rationale ID_: Ambang batas sepihak dari bawah melepaskan eksekusi operasional dari selera risiko yang disahkan dewan.
- [KEY] `opt_3`: **EN:** Convert the statement into numeric KRI bands tied to mandatory remediation. | **ID:** Ubah pernyataan menjadi pita KRI numerik dengan tindakan korektif wajib.
  - _Rationale EN_: Correct: Measurable thresholds (e.g., 0 privileged accounts without phishing-resistant MFA beyond 24h) remove ambiguity and force timely action.
  - _Rationale ID_: Benar: Ambang batas terukur (misal 0 akun istimewa tanpa MFA tahan phishing lebih dari 24 jam) menghilangkan ambiguitas dan memicu aksi tepat waktu.

- **Explanation (EN)**: Risk appetite expresses high-level willingness to accept uncertainty; risk tolerance translates it into bounded, measurable KRIs and predefined response triggers tied to asset criticality.
- **Explanation (ID)**: Selera risiko menyatakan batas kesediaan menerima ketidakpastian di tingkat atas; toleransi risiko menerjemahkannya menjadi KRI terukur dan pemicu respons yang jelas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0013 — governance_risk | L5 (Synthesize / complex_case)

- **EN Stem**: At a defense components supplier, DLP alerts show a senior CAD engineer who submitted notice last week copying 4 GB of proprietary turbine drawings to an encrypted personal drive after midnight. Junior analysts urge deploying covert screen recording immediately. What process should the cybersecurity manager initiate?
- **ID Stem**: Di pemasok komponen pertahanan, peringatan DLP mendeteksi insinyur CAD senior yang baru mengajukan pengunduran diri menyalin 4 GB gambar turbin paten ke drive pribadi terenkripsi lewat tengah malam. Analis junior mendesak perekaman layar tersembunyi seketika. Proses apa yang harus dijalankan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Personnel Security & Insider Threat Coordination | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Close the DLP ticket automatically because the engineer already held authorized read access to the schematics. | **ID:** Tutup tiket DLP otomatis karena insinyur tersebut memang memegang hak baca resmi atas gambar teknis itu.
  - _Rationale EN_: Legitimate access does not authorize bulk exfiltration of export-controlled IP upon resignation.
  - _Rationale ID_: Akses resmi tidak membenarkan penyalinan massal kekayaan intelektual terkendali saat pengunduran diri.
- [KEY] `opt_1`: **EN:** Preserve forensic logs discreetly and convene HR and Legal to approve proportionate containment and review. | **ID:** Amankan log forensik dan libatkan SDM serta Hukum guna penahanan proporsional.
  - _Rationale EN_: Correct: Joint HR-Legal-Security oversight safeguards evidentiary chain of custody, respects labor-privacy law, and prevents tipping off a potentially malicious insider.
  - _Rationale ID_: Benar: Kolaborasi SDM-Hukum-Keamanan menjaga rantai bukti forensik, mematuhi hukum privasi ketenagakerjaan, dan mencegah kebocoran investigasi.
- [   ] `opt_2`: **EN:** Install unapproved covert spyware on the engineer’s personal smartphone before notifying Legal. | **ID:** Pasang perangkat mata-mata rahasia tanpa izin pada ponsel pribadi insinyur sebelum memberi tahu tim Hukum.
  - _Rationale EN_: Unauthorized surveillance of personal devices violates wiretap and privacy laws and taints courtroom admissibility.
  - _Rationale ID_: Pengintaian tanpa izin pada perangkat pribadi melanggar hukum privasi dan merusak keabsahan bukti di pengadilan.
- [   ] `opt_3`: **EN:** Send a direct warning email to the engineer and copy the whole CAD department to deter file copying. | **ID:** Kirim surel peringatan langsung ke insinyur tersebut dan salin ke seluruh departemen CAD untuk efek jera.
  - _Rationale EN_: Public confrontation alerts the subject to destroy evidence and risks defamation liability if the transfer had a benign explanation.
  - _Rationale ID_: Teguran terbuka memicu penghancuran bukti dan risiko pencemaran nama baik bila ternyata ada alasan sah.

- **Explanation (EN)**: Insider-risk investigations balance asset protection with labor law, fairness, and evidentiary rigor. Security preserves immutable telemetry while partnering with Legal and HR to authorize containment and next steps.
- **Explanation (ID)**: Investigasi risiko orang dalam menyeimbangkan perlindungan aset dengan hukum ketenagakerjaan dan integritas bukti melalui koordinasi terpadu keamanan, SDM, dan hukum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0014 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: Forty cloud product squads at a national telecom wait 19 business days for a central security team to review routine Terraform IAM requests, pushing three squads to open unmanaged credit-card accounts. Which operating model resolves both risk and velocity?
- **ID Stem**: Empat puluh squad produk cloud di operator telekomunikasi menunggu 19 hari kerja demi tinjauan manual tim keamanan atas permintaan IAM Terraform rutin, memicu tiga squad membuka akun kartu kredit liar. Model operasi mana yang mengatasi risiko sekaligus kecepatan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Platform Security & Safeguard Automation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Provide automated landing-zone policy guardrails while delegating low-risk changes to product pipelines. | **ID:** Terapkan pagar otomatis di landing zone bagi perubahan pipeline berisiko rendah.
  - _Rationale EN_: Correct: Preventive policy-as-code guardrails enforce baselines consistently at machine speed, cutting queue friction and removing incentives for shadow IT.
  - _Rationale ID_: Benar: Pagar policy-as-code preventif menegakkan standar otomatis berkecepatan mesin sehingga menekan antrean dan shadow IT.
- [   ] `opt_1`: **EN:** Double manual approval signatures inside the ticketing tool to discourage frequent deployment requests. | **ID:** Gandakan tanda tangan persetujuan manual di sistem tiket agar squad mengurangi frekuensi rilis.
  - _Rationale EN_: Adding friction accelerates shadow-cloud evasion without improving technical baseline enforcement.
  - _Rationale ID_: Menambah birokrasi justru mempercepat penggunaan cloud bayangan tanpa memperbaiki kepatuhan teknis.
- [   ] `opt_2`: **EN:** Grant every developer full organization-root privileges so security stops delaying release schedules. | **ID:** Berikan hak penuh root organisasi ke semua pengembang agar keamanan tidak lagi menghambat jadwal rilis.
  - _Rationale EN_: Removing least-privilege boundaries exposes all production workloads to misconfiguration and lateral compromise.
  - _Rationale ID_: Menghapus batas hak istimewa minimum membuka seluruh beban produksi terhadap salah konfigurasi dan pergerakan lateral.
- [   ] `opt_3`: **EN:** Ban all cloud infrastructure-as-code automation and revert deployments to quarterly manual console scripts. | **ID:** Larang seluruh otomasi infrastruktur sebagai kode dan kembalikan rilis ke skrip konsol manual triwulanan.
  - _Rationale EN_: Reverting to manual console clicks increases configuration drift and forfeits auditable repeatability.
  - _Rationale ID_: Kembali ke konfigurasi konsol manual memperbesar penyimpangan setelan dan menghilangkan keterlacakan audit.

- **Explanation (EN)**: Scalable cloud security shifts from manual ticket bottlenecks to "paved roads": pre-hardened modules, automated SCP/policy-as-code checks, and federated engineering ownership inside monitored boundaries.
- **Explanation (ID)**: Keamanan cloud yang skalabel beralih dari hambatan tiket manual ke pagar otomatis terstandar, modul aman siap pakai, dan tanggung jawab terfederasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0015 — architecture_eng | L5 (Synthesize / complex_case)

- **EN Stem**: A maritime port operator faces a capped Year-1 budget for its three-year Zero Trust transition. Vendors pitch replacing all dockyard switches with hardware microsegmentation immediately, yet the port lacks accurate asset inventories, SSO federation, or MFA across crane controllers. How should leadership sequence the roadmap?
- **ID Stem**: Operator pelabuhan menghadapi anggaran tahun pertama terbatas untuk transisi Zero Trust tiga tahun. Vendor menawarkan penggantian seluruh switch dermaga dengan mikrosegmentasi perangkat keras segera, padahal inventaris aset, federasi SSO, dan MFA operator derek belum akurat. Bagaimana urutan peta jalan yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Zero Trust Migration Strategy & Foundational Tenets | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Retire all perimeter controls on Day 1 under the premise that Zero Trust makes firewalls obsolete immediately. | **ID:** Cabut seluruh kontrol perimeter sejak hari pertama dengan anggapan Zero Trust otomatis meniadakan firewall.
  - _Rationale EN_: Zero Trust layers defense-in-depth progressively; premature removal of existing barriers expands immediate exposure.
  - _Rationale ID_: Zero Trust menambah lapisan pertahanan bertahap; pencabutan dini kontrol lama langsung memperluas paparan.
- [   ] `opt_1`: **EN:** Deploy a single blanket VPN concentrator for cranes and office PCs to avoid multi-year transition planning. | **ID:** Pasang satu konsentrator VPN tunggal bagi derek dan PC kantor demi menghindari perencanaan bertahap.
  - _Rationale EN_: Merging operational crane control and corporate IT onto a shared flat VPN magnifies blast radius.
  - _Rationale ID_: Menyatukan kendali derek dan PC kantor pada satu VPN datar memperbesar jangkauan dampak serangan.
- [KEY] `opt_2`: **EN:** Harden identity controls, critical asset discovery, and telemetry before staged segmentation. | **ID:** Perkuat identitas, inventaris aset, dan telemetri sebelum segmentasi bertahap.
  - _Rationale EN_: Correct: Zero Trust policy enforcement depends on knowing who and what connects; starting with identity and asset visibility prevents costly blind-switch deployments.
  - _Rationale ID_: Benar: Penegakan kebijakan Zero Trust bertumpu pada kejelasan identitas dan aset sehingga fondasi ini wajib mendahului segmentasi bertahap.
- [   ] `opt_3`: **EN:** Purchase the switch replacement upfront and leave SSO and asset discovery until Year 3. | **ID:** Beli penggantian switch di muka lalu tunda SSO dan penemuan aset hingga tahun ketiga.
  - _Rationale EN_: Microsegmentation without accurate asset maps either blocks vital crane traffic or collapses into overly broad allow rules.
  - _Rationale ID_: Mikrosegmentasi tanpa peta aset akurat berisiko memutus lalu lintas derek atau jatuh ke aturan izin longgar.

- **Explanation (EN)**: Per NIST SP 800-207, Zero Trust is a phased transformation. Establish foundational identity assurance, asset inventory, and baseline logging around crown-jewel processes before investing in granular policy enforcement points.
- **Explanation (ID)**: Menurut NIST SP 800-207, Zero Trust adalah transformasi bertahap yang dimulai dari kepastian identitas, inventaris aset kritis, dan telemetri sebelum segmentasi mendalam.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0016 — architecture_eng | L5 (Synthesize / expert_judgment)

- **EN Stem**: A petroleum refinery discovers unpatchable HMI workstations inside a continuous hydrocracker unit sharing routed access with corporate ERP reporting. IT proposes running aggressive vulnerability scans and forced Sunday reboots. How should the cybersecurity manager balance safety and risk?
- **ID Stem**: Sebuah kilang minyak menemukan workstation HMI yang tak dapat di-patch pada unit hydrocracker kontinu yang masih terhubung dengan pelaporan ERP korporat. TI mengusulkan pemindaian kerentanan agresif dan restart paksa hari Minggu. Bagaimana manajer keamanan menyeimbangkan keselamatan dan risiko?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System Boundary Protection & Industrial Overlays | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run credentialed active exploit scanners at peak throughput to prove which HMI services crash. | **ID:** Jalankan pemindai eksploitasi aktif saat kapasitas puncak guna menguji layanan HMI mana yang macet.
  - _Rationale EN_: Legacy PLCs and HMIs can freeze on malformed probe packets, creating severe physical safety hazards.
  - _Rationale ID_: PLC dan HMI lama rentan berhenti bekerja akibat paket pemindaian aktif sehingga memicu bahaya keselamatan fisik.
- [   ] `opt_1`: **EN:** Force automated monthly Windows Update reboots directly across live refinery control consoles. | **ID:** Paksa restart pembaruan sistem bulanan otomatis langsung pada konsol kendali kilang yang aktif.
  - _Rationale EN_: Unscheduled console reboots disrupt operator visibility during hazardous chemical reactions.
  - _Rationale ID_: Restart mendadak menghilangkan pengawasan operator saat reaksi kimia bertekanan tinggi berlangsung.
- [   ] `opt_2`: **EN:** Connect corporate remote-desktop tools directly to HMIs so vendors can patch quickly from the internet. | **ID:** Sambungkan alat remote desktop korporat langsung ke HMI agar vendor cepat memasang patch dari internet.
  - _Rationale EN_: Direct internet-exposed remote access is a primary ransomware entry vector into critical industrial sites.
  - _Rationale ID_: Akses jarak jauh langsung dari internet merupakan vektor utama masuknya ransomware ke fasilitas industri vital.
- [KEY] `opt_3`: **EN:** Insert unidirectional gateways, deploy passive OT monitoring, and align patching with planned shutdowns. | **ID:** Pasang gateway satu arah, aktifkan pemantauan OT pasif, dan jadwalkan patch saat penghentian terencana.
  - _Rationale EN_: Correct: Isolating IT-OT conduits and monitoring passively mitigates exploit paths without risking physical safety trips or unsafe process interruptions.
  - _Rationale ID_: Benar: Isolasi jalur IT-OT dan pemantauan pasif menekan jalur eksploitasi tanpa memicu gangguan fisik atau bahaya keselamatan proses.

- **Explanation (EN)**: Unlike standard enterprise IT, OT/ICS prioritizes human safety and continuous physical control. Compensating zone-conduit isolation, unidirectional telemetry flows, and turnaround-window maintenance protect assets responsibly.
- **Explanation (ID)**: Berbeda dari TI perkantoran, OT/ICS mengutamakan keselamatan manusia dan keandalan proses fisik melalui isolasi zona, aliran satu arah, dan pemeliharaan terencana.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0017 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: A national freight carrier compares two 3-year SIEM options. Self-hosted SIEM needs $240k upfront hardware, $160k/yr licenses, and 3 FTEs ($110k/yr each). Cloud SaaS SIEM needs $80k migration, $310k/yr subscription, $35k/yr overage, and 1 FTE ($110k/yr). Which option has lower 3-year TCO and by how much?
- **ID Stem**: Operator kargo nasional membandingkan dua opsi SIEM 3 tahun. SIEM swakelola butuh perangkat keras awal $240k, lisensi $160k/thn, dan 3 FTE ($110k/thn per orang). SaaS cloud butuh migrasi $80k, langganan $310k/thn, kelebihan kuota $35k/thn, dan 1 FTE ($110k/thn). Opsi mana yang lebih hemat dan berapa selisihnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Operations Architecture & Lifecycle Costing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Cloud SaaS SIEM saves $265,000 over three years ($1,445,000 vs $1,710,000). | **ID:** SIEM SaaS cloud menghemat $265.000 selama tiga tahun ($1.445.000 dibanding $1.710.000).
  - _Rationale EN_: Correct: Self-hosted = $240k + 3×($160k + $330k) = $1,710k. Cloud SaaS = $80k + 3×($310k + $35k + $110k) = $1,445k. Savings = $265k.
  - _Rationale ID_: Benar: Swakelola = $240k + 3×($160k + $330k) = $1.710k. SaaS = $80k + 3×($310k + $35k + $110k) = $1.445k. Hemat = $265k.
- [   ] `opt_1`: **EN:** Self-hosted SIEM saves $290,000 over three years ($720,000 vs $1,010,000). | **ID:** SIEM swakelola menghemat $290.000 selama tiga tahun ($720.000 dibanding $1.010.000).
  - _Rationale EN_: This compares license and CapEx lines only while omitting loaded FTE labor and cloud ingestion overages.
  - _Rationale ID_: Perhitungan ini hanya melihat lisensi dan perangkat keras tanpa memasukkan biaya FTE serta kelebihan ingestion cloud.
- [   ] `opt_2`: **EN:** Cloud SaaS SIEM saves $370,000 over three years ($1,340,000 vs $1,710,000). | **ID:** SIEM SaaS cloud menghemat $370.000 selama tiga tahun ($1.340.000 dibanding $1.710.000).
  - _Rationale EN_: Omitting the $35k/yr overage fee ($105k over 3 years) overstates SaaS savings.
  - _Rationale ID_: Menghilangkan biaya kelebihan kuota $35k/thn ($105k selama 3 tahun) membesarkan penghematan SaaS.
- [   ] `opt_3`: **EN:** Self-hosted SIEM saves $65,000 over three years ($1,380,000 vs $1,445,000). | **ID:** SIEM swakelola menghemat $65.000 selama tiga tahun ($1.380.000 dibanding $1.445.000).
  - _Rationale EN_: Forgetting the 3-year labor difference or counting 2 FTEs instead of 3 distorts the comparison.
  - _Rationale ID_: Kesalahan terjadi akibat hanya menghitung sebagian beban FTE pada opsi swakelola.

- **Explanation (EN)**: Software quote comparisons frequently miss hidden operating labor. Including 3 FTEs for cluster patching, storage, and scaling drives self-hosted SIEM to $1.71M versus $1.445M for Cloud SaaS — a $265k 3-year advantage.
- **Explanation (ID)**: Perbandingan penawaran perangkat lunak kerap melewatkan beban staf operasional. Memasukkan 3 FTE menjadikan SIEM swakelola $1,71 juta dibanding $1,445 juta untuk SaaS cloud.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0018 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Six months after launch, half the volunteer Security Champions at a digital wallet fintech drop out, noting security tasks are treated as uncompensated extra hours atop full sprint commitments. How should the manager revive the program?
- **ID Stem**: Enam bulan pasca-peluncuran, separuh relawan Security Champions di fintech dompet digital mengundurkan diri karena tugas keamanan dianggap jam tambahan di atas komitmen sprint penuh. Bagaimana manajer menghidupkan kembali program tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Application Security Architecture & Developer Enablement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Make champion participation mandatory for every squad while keeping delivery velocity targets unchanged. | **ID:** Wajibkan peran champion di tiap squad sembari mempertahankan target kecepatan pengiriman tanpa berubah.
  - _Rationale EN_: Unresourced mandates breed resentment and shallow checkbox reviews rather than real vulnerability reduction.
  - _Rationale ID_: Kewajiban tanpa sumber daya memicu penolakan dan tinjauan formalitas belaka tanpa menekan kerentanan.
- [   ] `opt_1`: **EN:** Transfer production code-fix ownership out of squads directly into the central security analyst queue. | **ID:** Pindahkan kepemilikan perbaikan kode produksi dari squad langsung ke antrean analis keamanan pusat.
  - _Rationale EN_: Centralizing code fixes severs developer learning and creates unsustainable engineering bottlenecks.
  - _Rationale ID_: Memusatkan perbaikan kode memutus pembelajaran pengembang dan memicu kemacetan rilis.
- [   ] `opt_2`: **EN:** Replace developer champions with quarterly PDF security newsletters sent across all engineering Slack channels. | **ID:** Ganti champion pengembang dengan buletin keamanan PDF triwulanan di seluruh kanal Slack teknik.
  - _Rationale EN_: Passive newsletters fail to provide hands-on design review or contextual guidance inside sprints.
  - _Rationale ID_: Buletin pasif gagal menyediakan tinjauan desain langsung dan panduan kontekstual di dalam sprint.
- [KEY] `opt_3`: **EN:** Negotiate dedicated sprint capacity, tailored threat-modeling coaching, and clear promotion-rubric credit. | **ID:** Alokasikan kapasitas sprint khusus, pendampingan threat modeling, dan poin karier.
  - _Rationale EN_: Correct: Formal time allocation and career recognition sustain developer engagement and keep application security embedded organically.
  - _Rationale ID_: Benar: Alokasi waktu resmi dan pengakuan karier menjaga keterlibatan pengembang sehingga keamanan melekat secara alami.

- **Explanation (EN)**: High-performing Security Champions networks rely on leadership sponsorship for reserved sprint hours (e.g., 10–15%), direct mentorship from AppSec specialists, and visible recognition in engineering career ladders.
- **Explanation (ID)**: Program Security Champions efektif menuntut dukungan pimpinan atas jam sprint khusus, pendampingan spesialis AppSec, dan pengakuan pada jenjang karier teknik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0019 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: Expense audits at a biotech lab uncover 62 unvetted cloud tools adopted by scientists uploading assay tables, largely because formal IT security review takes 12 weeks. Which approach brings SaaS sprawl under control?
- **ID Stem**: Audit pengeluaran laboratorium biotek menemukan 62 alat cloud tanpa izin tempat ilmuwan mengunggah tabel uji, terutama karena tinjauan keamanan TI memakan 12 minggu. Pendekatan mana yang efektif mengendalikan penyebaran SaaS tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Asset Discovery & Technology Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep the 12-week review queue intact and add a mandatory VP signature for every free trial. | **ID:** Pertahankan antrean tinjauan 12 minggu dan tambah tanda tangan VP wajib bagi tiap uji coba gratis.
  - _Rationale EN_: Extra approval gates worsen friction and incentivize even deeper unsanctioned workarounds.
  - _Rationale ID_: Lapisan persetujuan tambahan memperparah hambatan dan mendorong jalan pintas tersembunyi lebih jauh.
- [KEY] `opt_1`: **EN:** Deploy CASB discovery, offer a tiered 5-day low-risk intake track, and provide sanctioned safe tools. | **ID:** Padukan CASB dengan jalur tinjauan 5 hari serta alat resmi yang aman.
  - _Rationale EN_: Correct: Visibility paired with rapid risk-proportional vetting and usable approved alternatives addresses the root friction behind shadow IT.
  - _Rationale ID_: Benar: Visibilitas disertai peninjauan proporsional cepat dan alternatif resmi yang nyaman menyelesaikan akar masalah shadow IT.
- [   ] `opt_2`: **EN:** Block every newly observed SaaS domain immediately at the web proxy without notifying lab directors. | **ID:** Blokir seluruh domain SaaS baru seketika di proxy web tanpa memberi tahu direktur laboratorium.
  - _Rationale EN_: Sudden uncommunicated blocks halt active lab research and push scientists toward personal hotspots and laptops.
  - _Rationale ID_: Pemblokiran mendadak menghentikan riset aktif dan mendorong ilmuwan memakai perangkat serta koneksi pribadi.
- [   ] `opt_3`: **EN:** Allow unrestricted SaaS spending below $500 monthly regardless of data sensitivity uploaded by staff. | **ID:** Izinkan belanja SaaS bebas di bawah $500 per bulan tanpa mempedulikan sensitivitas data yang diunggah.
  - _Rationale EN_: Dollar spend thresholds ignore exposure severity: free or cheap tools can still ingest regulated proprietary IP.
  - _Rationale ID_: Batas biaya mengabaikan sensitivitas data: alat gratis atau murah tetap dapat menyerap kekayaan intelektual rahasia.

- **Explanation (EN)**: Shadow IT signals unmet business speed demands. Effective governance pairs automated discovery (SSO logs, CASB, finance feeds) with right-sized review SLAs and sanctioned alternatives that protect sensitive data.
- **Explanation (ID)**: Shadow IT mencerminkan kebutuhan kecepatan bisnis yang belum terpenuhi; tata kelola sehat memadukan deteksi otomatis, SLA tinjauan proporsional, dan opsi resmi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0020 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: A cooperative credit union suffered two weekend card-switching outages after manually tracked TLS certificates expired silently across five disconnected certificate authorities. What should the modernization program prioritize first?
- **ID Stem**: Sebuah koperasi kredit mengalami dua gangguan switch kartu akhir pekan setelah sertifikat TLS yang dilacak manual kedaluwarsa di lima otoritas sertifikat terpisah. Apa prioritas pertama program modernisasi tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Public Key Infrastructure & Key Management Lifecycle | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Export root private keys onto encrypted shared spreadsheets so night operators can renew manually. | **ID:** Ekspor kunci privat root ke spreadsheet terenkripsi bersama agar operator malam dapat memperpanjang manual.
  - _Rationale EN_: Copying root keys outside HSM protection destroys PKI trust integrity and invites total forgery.
  - _Rationale ID_: Menyalin kunci privat root ke luar proteksi HSM menghancurkan integritas kepercayaan PKI.
- [   ] `opt_1`: **EN:** Disable mutual TLS checks on internal switching APIs whenever a renewal ticket nears expiration. | **ID:** Nonaktifkan verifikasi TLS dua arah pada API switching internal saat tiket perpanjangan mendekati jatuh tempo.
  - _Rationale EN_: Disabling certificate validation opens man-in-the-middle interception across financial payment traffic.
  - _Rationale ID_: Mematikan validasi sertifikat membuka penyadapan di jalur lalu lintas pembayaran keuangan.
- [KEY] `opt_2`: **EN:** Build a unified certificate inventory with automated renewal workflows and named system owners. | **ID:** Bangun inventaris sertifikat terpadu dengan alur perpanjangan otomatis dan pemilik sistem yang jelas.
  - _Rationale EN_: Correct: Eliminating blind spots and manual calendar renewals prevents recurring outages and prepares infrastructure for shorter certificate lifetimes.
  - _Rationale ID_: Benar: Menghapus titik buta dan perpanjangan manual mencegah gangguan berulang serta menyiapkan masa berlaku sertifikat yang lebih singkat.
- [   ] `opt_3`: **EN:** Issue ten-year static wildcard certificates across every payment server to avoid renewal dates. | **ID:** Terbitkan sertifikat wildcard statis sepuluh tahun di seluruh server pembayaran untuk menghindari perpanjangan.
  - _Rationale EN_: Long-lived wildcards violate modern standards, widen compromise blast radius, and fail browser/compliance policies.
  - _Rationale ID_: Wildcard jangka panjang melanggar standar modern, memperluas dampak kompromi, dan gagal memenuhi kebijakan kepatuhan.

- **Explanation (EN)**: PKI outages are management failures rooted in fragmented visibility and manual lifecycles. Consolidating discovery, automated issuance/rotation, and clear ownership creates operational resilience.
- **Explanation (ID)**: Gangguan PKI berakar dari visibilitas terpecah dan siklus manual. Konsolidasi inventaris, rotasi otomatis, dan kepemilikan jelas membangun ketahanan operasional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0021 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A commercial satellite operator encrypts orbital telemetry that must remain confidential for 20 years, yet lacks a register of where legacy asymmetric algorithms sit inside ground systems. What is the foundational first step in a post-quantum cryptography (PQC) readiness roadmap?
- **ID Stem**: Operator satelit komersial mengenkripsi telemetri orbit yang wajib rahasia selama 20 tahun, namun belum memiliki daftar lokasi algoritma asimetris lama di stasiun bumi. Apa langkah awal mendasar pada peta jalan kesiapan kriptografi pasca-kuantum (PQC)?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Cryptographic Agility & Lifecycle Planning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Swap every production cipher immediately to custom unproven algorithms drafted by internal developers. | **ID:** Ganti seluruh sandi produksi segera dengan algoritma kustom buatan internal yang belum teruji.
  - _Rationale EN_: Homegrown ciphers introduce severe exploitable flaws compared with vetted standardized PQC releases.
  - _Rationale ID_: Sandi buatan sendiri membawa celah kritis dibandingkan standar PQC resmi yang telah ditinjau luas.
- [   ] `opt_1`: **EN:** Replace symmetric AES-256 data-at-rest encryption first because quantum computers break it fastest. | **ID:** Ganti enkripsi simetris AES-256 terlebih dahulu karena komputer kuantum memecahkannya paling cepat.
  - _Rationale EN_: Shor’s algorithm threatens asymmetric RSA/ECC exponentially; AES-256 retains strong margin against Grover’s speedup.
  - _Rationale ID_: Algoritma Shor mengancam RSA/ECC asimetris secara eksponensial, sementara AES-256 tetap tangguh terhadap algoritma Grover.
- [   ] `opt_2`: **EN:** Defer all inventory planning until fault-tolerant quantum computers become commercially sold in stores. | **ID:** Tunda seluruh perencanaan inventaris hingga komputer kuantum toleran kesalahan dijual luas di pasaran.
  - _Rationale EN_: Harvest-now-decrypt-later threats affect 20-year secrets today if adversaries archive encrypted traffic.
  - _Rationale ID_: Ancaman rekam-sekarang-dekripsi-nanti mengancam rahasia 20 tahun sejak hari ini.
- [KEY] `opt_3`: **EN:** Build a crypto inventory mapping algorithms, keys, and durable sensitive data. | **ID:** Susun inventaris algoritma, kunci, vendor, dan data sensitif berumur panjang.
  - _Rationale EN_: Correct: Organizations must know where vulnerable asymmetric crypto protects durable secrets before sequencing hybrid PQC upgrades.
  - _Rationale ID_: Benar: Organisasi wajib mengetahui lokasi kriptografi asimetris yang melindungi rahasia jangka panjang sebelum mengurutkan migrasi PQC.

- **Explanation (EN)**: PQC transitions span years across hardware and vendors. Building a CBOM/cryptographic inventory lets managers prioritize "harvest-now, decrypt-later" exposure and adopt crypto-agile designs methodically.
- **Explanation (ID)**: Transisi PQC berlangsung bertahun-tahun lintas vendor. Inventaris kriptografi (CBOM) memandu prioritas data berumur panjang dan desain arsitektur yang lincah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0022 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: A regional clinical diagnostics chain wants to centralize raw patient lab images from three countries into a single overseas cloud data lake for AI research, despite strict domestic health-data residency rules. Which architectural approach reconciles compliance and research goals?
- **ID Stem**: Jaringan diagnostik klinis regional ingin memusatkan citra lab pasien mentah dari tiga negara ke satu data lake cloud luar negeri demi riset AI, meski ada aturan residensi data kesehatan ketat. Arsitektur mana yang menyelaraskan kepatuhan dan riset?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Jurisdictional Compliance & Architectural Risk Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Halt every research collaboration permanently across all countries without assessing anonymization options. | **ID:** Hentikan seluruh kolaborasi riset selamanya di semua negara tanpa menilai opsi anonimisasi data.
  - _Rationale EN_: Total shutdown forfeits clinical innovation when federated or properly anonymized architectures satisfy regulatory intent.
  - _Rationale ID_: Penghentian total membuang manfaat riset padahal arsitektur terfederasi atau anonimisasi mampu memenuhi aturan.
- [KEY] `opt_1`: **EN:** Keep identifiable patient files in domestic regional vaults and share de-identified aggregates centrally. | **ID:** Simpan berkas pasien di brankas lokal dan kirim agregat anonim ke pusat.
  - _Rationale EN_: Correct: Regional storage with strong local key custody honors residency statutes while supporting compliant statistical research.
  - _Rationale ID_: Benar: Penyimpanan regional dengan kendali kunci lokal mematuhi hukum residensi sembari tetap memungkinkan riset agregat.
- [   ] `opt_2`: **EN:** Copy all raw patient scans offshore behind TLS encryption and classify encryption as full legal residency. | **ID:** Salin seluruh citra pasien mentah ke luar negeri dengan TLS lalu anggap enkripsi setara residensi hukum.
  - _Rationale EN_: Encryption protects confidentiality in transit but does not automatically override statutory cross-border storage prohibitions.
  - _Rationale ID_: Enkripsi menjaga kerahasiaan transit namun tidak menggantikan larangan penyimpanan lintas batas oleh regulasi.
- [   ] `opt_3`: **EN:** Delete patient consent records before transfer so regulators cannot trace which country generated each scan. | **ID:** Hapus catatan persetujuan pasien sebelum transfer agar regulator tak dapat melacak negara asal citra.
  - _Rationale EN_: Destroying provenance records constitutes severe statutory violation and invalidates clinical auditability.
  - _Rationale ID_: Menghapus catatan asal data melanggar hukum berat serta merusak keterlacakan audit klinis.

- **Explanation (EN)**: Data sovereignty requires aligning logical data planes, backup replicas, metadata, and encryption key locations with applicable jurisdictions—often combining regional data stores with federated or de-identified analytics.
- **Explanation (ID)**: Kedaulatan data menuntut penempatan data, cadangan, metadata, serta kunci enkripsi sesuai yurisdiksi, sering kali memadukan brankas lokal dan analitik teranonimisasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0023 — architecture_eng | L2 (Apply / conceptual)

- **EN Stem**: A municipal rail transit operator proposes giving its public promotional blog and its live train-scheduling database identical hot-standby DR funding. Using Business Impact Analysis (BIA) principles, how should funding be corrected?
- **ID Stem**: Operator kereta komuter kota mengusulkan anggaran DR hot-standby setara bagi blog promosi publik dan basis data jadwal kereta aktif. Menggunakan prinsip Business Impact Analysis (BIA), bagaimana alokasi anggaran harus dikoreksi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Impact Determination & Resilience Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Allocate active failover for live train scheduling and lower-cost backups for the promotional blog. | **ID:** Danai failover untuk jadwal kereta dan cadangan hemat bagi blog promosi.
  - _Rationale EN_: Correct: Matching recovery investments to outage cost and MTPD concentrates budget where disruption threatens safety and passenger operations.
  - _Rationale ID_: Benar: Menyesuaikan investasi pemulihan dengan biaya henti dan MTPD memusatkan dana pada sistem kritis keselamatan dan operasi.
- [   ] `opt_1`: **EN:** Apply a uniform 15-minute RTO target across every IT system to simplify procurement spreadsheets. | **ID:** Terapkan target RTO seragam 15 menit pada semua sistem TI demi menyederhanakan tabel pengadaan.
  - _Rationale EN_: Uniform aggressive RTOs waste capital on non-critical apps and strain testing bandwidth.
  - _Rationale ID_: Target RTO agresif seragam memboroskan modal pada aplikasi non-kritis dan membebani kapasitas uji coba.
- [   ] `opt_2`: **EN:** Assign DR funding purely by server disk size so the media-heavy blog receives the largest budget share. | **ID:** Bagikan dana DR semata berdasar ukuran disk server sehingga blog penuh media mendapat porsi terbesar.
  - _Rationale EN_: Storage volume bears no reliable relationship to operational outage severity or safety risk.
  - _Rationale ID_: Volume penyimpanan tidak mencerminkan tingkat keparahan gangguan operasional maupun risiko keselamatan.
- [   ] `opt_3`: **EN:** Fund backup restoration strictly after an actual derailment outage validates exact downtime losses. | **ID:** Danai pemulihan cadangan hanya setelah gangguan nyata terjadi untuk membuktikan nilai kerugian pasti.
  - _Rationale EN_: Waiting for a catastrophic outage to fund DR leaves essential public infrastructure exposed without recovery capability.
  - _Rationale ID_: Menunggu gangguan nyata baru mendanai DR membiarkan infrastruktur publik tanpa kemampuan pulih.

- **Explanation (EN)**: BIA quantifies financial, regulatory, and safety consequences over time, defining realistic Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO) so DR capital targets crown-jewel services.
- **Explanation (ID)**: BIA memetakan konsekuensi finansial, regulasi, dan keselamatan dari waktu ke waktu agar target RTO/RPO dan belanja DR fokus pada layanan terpenting.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0024 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: An e-learning publisher configured its CI/CD pipeline to fail builds on any SAST finding regardless of confidence or severity. Builds fail 68% of the time on false positives, prompting leads to enable bypass flags. Which gate adjustment restores real risk reduction?
- **ID Stem**: Penerbit e-learning menyetel pipeline CI/CD gagal pada setiap temuan SAST tanpa memandang tingkat keyakinan atau keparahan. Build gagal 68% karena positif palsu hingga tim mengaktifkan bypass. Penyesuaian gerbang mana yang memulihkan penurunan risiko?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Verification Gates & Secure Development Integration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Turn off SAST, SCA, and secret scanning permanently so CI/CD builds maintain 100% green status. | **ID:** Matikan SAST, SCA, dan pemindai rahasia permanen agar seluruh build CI/CD berstatus hijau 100%.
  - _Rationale EN_: Eliminating automated checks sacrifices early defect discovery and exposes leaked keys and injection bugs.
  - _Rationale ID_: Menghilangkan pemeriksaan otomatis menghapus deteksi dini bug injeksi dan kebocoran kunci.
- [   ] `opt_1`: **EN:** Escalate every blocked low-severity warning directly to the CEO before letting developers merge code. | **ID:** Arahkan tiap peringatan rendah yang terblokir langsung ke CEO sebelum pengembang diizinkan menggabungkan kode.
  - _Rationale EN_: Flooding executive leadership with unverified SAST noise destroys credibility and halts delivery.
  - _Rationale ID_: Membanjiri pimpinan puncak dengan kebisingan SAST merusak kredibilitas dan melumpuhkan pengiriman.
- [KEY] `opt_2`: **EN:** Block builds on high-confidence critical flaws while routing noisy low items to triaged sprint backlogs. | **ID:** Hentikan build pada celah kritis berkeyakinan tinggi dan arahkan temuan rendah bising ke backlog sprint terpilah.
  - _Rationale EN_: Correct: Risk-calibrated gates preserve developer trust, eliminate habitual bypasses, and stop genuinely exploitable issues from reaching production.
  - _Rationale ID_: Benar: Gerbang terkalibrasi risiko menjaga kepercayaan pengembang, menghapus bypass rutin, dan menahan celah eksploitabel.
- [   ] `opt_3`: **EN:** Remove security managers from pipeline config and disable bypass logs to hide broken deploys. | **ID:** Keluarkan manajer keamanan dari konfigurasi pipeline dan matikan log bypass untuk menyembunyikan rilis bermasalah.
  - _Rationale EN_: Removing oversight visibility destroys assurance over whether exploitable flaws enter production.
  - _Rationale ID_: Menghapus visibilitas pengawasan merusak kepastian apakah celah eksploitabel masuk ke produksi.

- **Explanation (EN)**: When shift-left gates drown teams in false positives, bypass culture defeats security. Tune rule precision first, fail builds on high-confidence criticals/secrets, and track lower-severity debt transparently.
- **Explanation (ID)**: Bila gerbang shift-left dibanjiri positif palsu, budaya bypass akan meruntuhkan keamanan. Kalibrasi akurasi aturan, blokir temuan kritis pasti, dan kelola sisanya di backlog.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0025 — architecture_eng | L4 (Evaluate / analytical)

- **EN Stem**: A manufacturing robotics firm requires all 80 firmware vendors to email static PDF SBOM spreadsheets once a year, storing them in an archive folder. During a critical open-source library exploit, the firm spends ten days checking exposure manually. What upgrade fixes this gap?
- **ID Stem**: Produsen robotika manufaktur mewajibkan 80 vendor firmware mengirim SBOM PDF statis setahun sekali ke folder arsip. Saat eksploitasi pustaka sumber terbuka kritis terjadi, verifikasi manual memakan sepuluh hari. Pembaruan apa yang menutup celah tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Third-Party Component Integrity & Supply Chain Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ban all third-party firmware libraries internally and write industrial robot kernels completely from scratch. | **ID:** Larang seluruh pustaka firmware pihak ketiga dan tulis ulang kernel robot industri sepenuhnya dari nol.
  - _Rationale EN_: Rebuilding mature libraries in-house multiplies engineering defect risk and stalls product competitiveness.
  - _Rationale ID_: Membangun ulang pustaka matang di internal memperbanyak bug baru dan menghambat daya saing produk.
- [KEY] `opt_1`: **EN:** Mandate machine-readable CycloneDX/SPDX SBOMs per release linked to automated VEX reachability tracking. | **ID:** Wajibkan SBOM CycloneDX/SPDX per rilis dengan pelacakan VEX otomatis.
  - _Rationale EN_: Correct: Standardized, release-bound SBOMs paired with VEX exploitability data slash blast-radius triage from weeks to minutes.
  - _Rationale ID_: Benar: SBOM terstandar per rilis disertai data VEX memangkas waktu pemetaan dampak dari berminggu-minggu menjadi menit.
- [   ] `opt_2`: **EN:** Request vendors attach larger PDF tables every six months while keeping manual email archival. | **ID:** Minta vendor melampirkan tabel PDF lebih tebal tiap enam bulan dengan arsip surel manual yang sama.
  - _Rationale EN_: Larger static PDFs remain unsearchable during urgent zero-day response windows.
  - _Rationale ID_: PDF statis lebih tebal tetap tidak mudah dicari saat respons cepat zero-day berlangsung.
- [   ] `opt_3`: **EN:** Drop SBOM clauses altogether and rely purely on vendors’ annual marketing security brochures. | **ID:** Hapus seluruh klausul SBOM dan andalkan semata brosur keamanan pemasaran tahunan milik vendor.
  - _Rationale EN_: Marketing brochures provide zero component visibility when transitive open-source flaws emerge.
  - _Rationale ID_: Brosur pemasaran tidak memberi visibilitas komponen saat kerentanan pustaka turunan muncul.

- **Explanation (EN)**: SBOMs are operational assets, not audit binder artifacts. Requiring machine-readable formats tied to every build, plus VEX attestations clarifying whether vulnerable components are actually reachable, enables swift supply-chain response.
- **Explanation (ID)**: SBOM adalah aset operasional, bukan sekadar arsip audit. Format terbaca mesin per rilis disertai atestasi VEX mempercepat triase rantai pasok perangkat lunak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0026 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: An automated container terminal’s single-region dispatch faces a 25% annual chance of an 18-hour outage costing $80,000/hour. Active-passive failover costs $190,000/year and lowers expected outage risk to a 5% annual chance of a 4-hour outage. What is the net annual benefit?
- **ID Stem**: Sistem pengaturan terminal peti kemas satu wilayah berpeluang 25% per tahun mengalami henti 18 jam senilai $80.000/jam. Failover aktif-pasif berbiaya $190.000/tahun dan menekan risiko menjadi peluang 5% henti 4 jam. Berapa manfaat bersih tahunannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Quantitative Risk Reduction & Countermeasure Economics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $170,000 net annual benefit ($360,000 baseline loss minus $190,000 failover cost). | **ID:** Manfaat bersih tahunan $170.000 (kerugian awal $360.000 dikurangi biaya failover $190.000).
  - _Rationale EN_: Subtracting cost from baseline ALE forgets that $16,000 of residual outage risk still remains.
  - _Rationale ID_: Mengurangkan biaya langsung dari ALE awal melupakan $16.000 risiko henti sisa yang masih ada.
- [   ] `opt_1`: **EN:** $344,000 net annual benefit calculated from avoided expected downtime losses alone. | **ID:** Manfaat bersih tahunan $344.000 dihitung dari penurunan kerugian henti yang diharapkan saja.
  - _Rationale EN_: $344,000 is gross risk reduction before deducting the $190,000 annual architecture cost.
  - _Rationale ID_: $344.000 adalah penurunan risiko bruto sebelum memotong biaya arsitektur tahunan $190.000.
- [   ] `opt_2`: **EN:** Negative $10,000 annual loss assuming failover cuts outage duration proportionally without probability gains. | **ID:** Rugi bersih $10.000 per tahun dengan asumsi probabilitas gangguan tetap 25% meski ada failover.
  - _Rationale EN_: Holding probability at 25% ignores the scenario’s reduced 5% annual failover-outage probability.
  - _Rationale ID_: Mempertahankan peluang 25% mengabaikan penurunan probabilitas menjadi 5% sesuai skenario.
- [KEY] `opt_3`: **EN:** $154,000 net annual benefit ($344,000 risk reduction minus $190,000 failover cost). | **ID:** Manfaat bersih tahunan $154.000 (penurunan risiko $344.000 dikurangi biaya failover $190.000).
  - _Rationale EN_: Correct: Baseline ALE = 0.25 × 18 × $80k = $360k. Residual ALE = 0.05 × 4 × $80k = $16k. Net benefit = $360k − $16k − $190k = $154k.
  - _Rationale ID_: Benar: ALE awal = 0,25 × 18 × $80k = $360k. ALE sisa = 0,05 × 4 × $80k = $16k. Manfaat bersih = $360k − $16k − $190k = $154k.

- **Explanation (EN)**: Comparing architecture cost against expected annual loss quantifies resilience value objectively. Reducing expected loss from $360,000 to $16,000 yields $344,000 gross savings; minus $190,000 cost delivers $154,000 net annual value.
- **Explanation (ID)**: Membandingkan biaya arsitektur dengan kerugian tahunan terproyeksi mengukur nilai ketahanan secara objektif: $360.000 turun ke $16.000 dikurangi biaya $190.000 menghasilkan $154.000 bersih.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0027 — iam_network | L5 (Synthesize / complex_case)

- **EN Stem**: Following two acquisitions, an agribusiness cooperative operates three conflicting Active Directory forests with duplicate employee emails, orphaned contractor accounts, and incompatible ERP roles. Business units demand single-portal access next month. Which IAM consolidation strategy minimizes outage and lateral-movement risk?
- **ID Stem**: Pasca dua akuisisi, koperasi agribisnis mengelola tiga forest Active Directory yang tumpang tindih dengan surel duplikat, akun kontraktor yatim, dan peran ERP tak kompatibel. Unit bisnis menuntut akses portal tunggal bulan depan. Strategi konsolidasi IAM mana yang menekan gangguan dan risiko lompatan lateral?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Cross-Domain Federation & Identity Consolidation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Cleanse HR identity records first, deploy brokered SAML/OIDC federation, and migrate apps in waves. | **ID:** Rapikan data SDM dahulu, terapkan federasi SAML/OIDC, dan migrasi bertahap.
  - _Rationale EN_: Correct: Authoritative data hygiene plus brokered app federation enables seamless portal login while containing trust boundaries before directory retirement.
  - _Rationale ID_: Benar: Higiene data SDM serta federasi berbroker menghadirkan login tunggal aman tanpa mewariskan kepercayaan berlebihan antardirektori.
- [   ] `opt_1`: **EN:** Establish bidirectional domain trusts across all three forests overnight so every account accesses shared ERP. | **ID:** Bangun kepercayaan domain dua arah antar ketiga forest semalaman agar semua akun mengakses ERP bersama.
  - _Rationale EN_: Two-way blanket trusts turn any compromised legacy contractor account into a direct parent-network pivot path.
  - _Rationale ID_: Kepercayaan dua arah menyeluruh menjadikan satu akun kontraktor lama yang bocor sebagai jalur lompatan ke induk.
- [   ] `opt_2`: **EN:** Delete both acquired directories immediately and ask regional managers to rebuild accounts via email. | **ID:** Hapus kedua forest akuisisi seketika lalu minta manajer regional membangun ulang akun melalui surel.
  - _Rationale EN_: Abrupt directory deletion halts grain dispatch, billing, and payroll across newly acquired operations.
  - _Rationale ID_: Penghapusan direktori mendadak melumpuhkan pengiriman, penagihan, dan penggajian unit akuisisi.
- [   ] `opt_3`: **EN:** Issue identical shared regional login passwords while deferring identity cleanup for three years. | **ID:** Terbitkan kata sandi regional bersama yang identik sembari menunda pembersihan identitas selama tiga tahun.
  - _Rationale EN_: Shared credentials eliminate non-repudiation and compound audit findings post-merger.
  - _Rationale ID_: Kredensial bersama menghilangkan akuntabilitas individu dan memperparah temuan audit pasca-akuisisi.

- **Explanation (EN)**: Zero Trust M&A integration favors federation over flat bidirectional trusts. Establishing one authoritative HR source of truth, pruning orphans, and migrating workloads iteratively achieves unified UX safely.
- **Explanation (ID)**: Integrasi IAM pasca-akuisisi mengutamakan federasi terukur dibanding kepercayaan dua arah datar, dimulai dari pembersihan sumber data SDM lalu migrasi bertahap.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0028 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: Veteran Unix administrators at a semiconductor foundry threaten to bypass a newly purchased PAM vault, arguing ticket-based credential check-out slows emergency cleanroom troubleshooting at 3 AM. How should the cybersecurity manager drive adoption?
- **ID Stem**: Administrator Unix senior di pabrik semikonduktor mengancam melewati vault PAM baru dengan alasan pengambilan kredensial berbasis tiket memperlambat penanganan darurat ruang bersih jam 3 pagi. Bagaimana manajer keamanan mendorong adopsi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Privileged Account Lifecycle & Least Privilege | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cut off all standing root keys overnight with no break-glass runbook or after-hours support desk. | **ID:** Cabut seluruh kunci root tetap semalaman tanpa panduan break-glass maupun tim dukungan di luar jam kerja.
  - _Rationale EN_: Sudden lockouts during a foundry fab outage halt high-value wafers and trigger executive rollback of PAM.
  - _Rationale ID_: Penguncian mendadak saat gangguan pabrik menghentikan produksi wafer dan memicu pembatalan program PAM.
- [   ] `opt_1`: **EN:** Allow root SSH keys inside a shared wiki folder so admins promise to log changes manually afterward. | **ID:** Biarkan kunci SSH root tersimpan di folder wiki bersama dengan janji admin mencatat perubahan sesudahnya.
  - _Rationale EN_: Shared static keys with honor-system logs cannot stop credential theft or attribute malicious sessions.
  - _Rationale ID_: Kunci statis bersama tanpa penegakan teknis tak mampu menahan pencurian kredensial atau mengatribusikan sesi.
- [KEY] `opt_2`: **EN:** Co-design rapid JIT and break-glass flows before removing standing root. | **ID:** Rancang bersama JIT cepat dan break-glass sebelum mencabut akses root tetap.
  - _Rationale EN_: Correct: Involving veteran admins builds operational buy-in, validates emergency speed, and removes excuses for keeping risky standing credentials.
  - _Rationale ID_: Benar: Melibatkan admin senior membangun dukungan nyata, memvalidasi kecepatan darurat, dan menghapus alasan menyimpan kredensial root tetap.
- [   ] `opt_3`: **EN:** Exempt veteran administrators permanently from PAM while applying vault controls to junior hires. | **ID:** Bebaskan administrator senior selamanya dari PAM sembari menerapkan kontrol vault bagi staf junior.
  - _Rationale EN_: Exempting the highest-privileged accounts leaves the most damaging credential targets completely unprotected.
  - _Rationale ID_: Membebaskan akun paling berkuasa justru membiarkan target kredensial paling berbahaya tanpa perlindungan.

- **Explanation (EN)**: PAM succeeds as a joint operations-security upgrade. Pre-approved break-glass access with automated alerts and rapid JIT elevation protects emergency recovery speed while retiring standing privilege.
- **Explanation (ID)**: PAM berhasil sebagai pembaruan bersama operasi-keamanan: akses break-glass teraudit dan elevasi JIT cepat menjaga kecepatan darurat sekaligus menghapus hak istimewa permanen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0029 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A multi-campus university system plans to migrate 40,000 staff and faculty from SMS OTP codes to phishing-resistant passkeys and FIDO2 keys before fall registration. Which rollout approach prevents helpdesk paralysis while lifting security?
- **ID Stem**: Sistem universitas multikampus berencana memigrasikan 40.000 staf dan dosen dari OTP SMS ke passkey dan kunci FIDO2 tahan phishing sebelum registrasi semester. Pendekatan peluncuran mana yang mencegah kelumpuhan helpdesk sekaligus memperkuat keamanan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Identity Lifecycle & Authentication Transition | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch off SMS OTP for all 40,000 accounts simultaneously on the morning of fall course registration. | **ID:** Matikan OTP SMS untuk seluruh 40.000 akun serentak pada pagi hari pembukaan registrasi mata kuliah.
  - _Rationale EN_: Big-bang cutovers during peak business events maximize disruption and drive emergency security exceptions.
  - _Rationale ID_: Peralihan serentak saat puncak layanan memaksimalkan gangguan dan memicu pencabutan keamanan darurat.
- [   ] `opt_1`: **EN:** Let helpdesk agents reset MFA locks via caller-ID verification and birthdates with zero extra checks. | **ID:** Izinkan agen helpdesk mereset kunci MFA berdasar nomor telepon penelpon dan tanggal lahir tanpa cek lain.
  - _Rationale EN_: Weak recovery verification turns the helpdesk into a trivial social-engineering bypass around FIDO2.
  - _Rationale ID_: Verifikasi pemulihan lemah menjadikan helpdesk celah rekayasa sosial yang mudah menembus FIDO2.
- [   ] `opt_2`: **EN:** Keep SMS OTP enabled indefinitely alongside FIDO2 as an equally valid fallback for all admins. | **ID:** Pertahankan OTP SMS aktif selamanya sejajar dengan FIDO2 sebagai cadangan setara bagi seluruh admin.
  - _Rationale EN_: Keeping phishable fallback active undermines phishing resistance because attackers simply trigger downgrades.
  - _Rationale ID_: Mempertahankan cadangan rentan phishing merusak perlindungan karena penyerang cukup memaksa penurunan metode.
- [KEY] `opt_3`: **EN:** Roll out in risk-tiered waves requiring backup authenticators and verified in-person recovery support. | **ID:** Luncurkan per gelombang berbasis risiko dengan autentikator cadangan wajib serta dukungan pemulihan terverifikasi.
  - _Rationale EN_: Correct: Starting with privileged staff and dual-key enrollment builds readiness while preventing lost-device lockouts from flooding helpdesk queues.
  - _Rationale ID_: Benar: Memulai dari staf berhak istimewa dan pendaftaran dua kunci mencegah antrean helpdesk akibat perangkat hilang.

- **Explanation (EN)**: Authentication modernization is a user-experience project as much as a technical control. Phased waves, secondary backup tokens, and hardened recovery workflows achieve phishing resistance smoothly.
- **Explanation (ID)**: Modernisasi autentikasi sama pentingnya secara pengalaman pengguna dan teknis: gelombang bertahap, kunci cadangan, dan pemulihan ketat menjamin adopsi mulus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0030 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: An automotive tier-1 supplier connects 35 parts-design partners via federated SSO to a CAD portal, yet audit tests find 11 former vendors still accessing blueprints two years post-contract. What governance flaw caused this persistence?
- **ID Stem**: Pemasok otomotif tier-1 menghubungkan 35 mitra desain komponen lewat federasi SSO ke portal CAD, namun audit menemukan 11 mantan vendor masih mengakses cetak biru dua tahun pasca-kontrak berakhir. Celah mana yang menyebabkan kondisi ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Partner Trust Boundaries & Continuous Evaluation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Mappings lacked contract expiry dates, sponsors, and periodic reviews. | **ID:** Pemetaan tanpa batas kontrak, sponsor internal, dan tinjauan berkala.
  - _Rationale EN_: Correct: B2B identities live outside corporate HR feeds, so automated end-dates and sponsor reviews are essential to prevent stale access.
  - _Rationale ID_: Benar: Identitas B2B berada di luar sistem SDM korporat sehingga batas kontrak otomatis dan tinjauan sponsor wajib menutup akses basi.
- [   ] `opt_1`: **EN:** SAML assertions cannot carry role claims or restrict external organizations to specific project folders. | **ID:** Asersi SAML tidak dapat memuat atribut peran atau membatasi organisasi luar pada folder proyek tertentu.
  - _Rationale EN_: Modern SAML/OIDC federation explicitly supports fine-grained claims for ABAC/RBAC authorization.
  - _Rationale ID_: Federasi SAML/OIDC modern mendukung penuh klaim terperinci untuk pembatasan otorisasi ABAC/RBAC.
- [   ] `opt_2`: **EN:** Giving partners shared generic local database accounts eliminates stale federated session persistence. | **ID:** Memberikan akun basis data lokal generik bersama kepada mitra menghilangkan persistensi sesi federasi.
  - _Rationale EN_: Replacing federation with shared local passwords worsens revocation difficulty and removes partner attribution.
  - _Rationale ID_: Mengganti federasi dengan kata sandi lokal bersama mempersulit pencabutan akses dan menghapus akuntabilitas.
- [   ] `opt_3`: **EN:** Relying on partners’ annual verbal assurances guarantees automatic termination of ex-vendor engineers. | **ID:** Mengandalkan pernyataan lisan tahunan mitra menjamin pencabutan otomatis insinyur mantan vendor.
  - _Rationale EN_: Passive reliance on former vendors offers zero enforceable technical assurance over blueprint access.
  - _Rationale ID_: Ketergantungan pasif pada mantan vendor tidak memberi jaminan teknis atas penghentian akses.

- **Explanation (EN)**: Because supplier staff do not sit in the buyer’s HR system, B2B federation must tie trust lifecycle directly to procurement contract validity, named internal sponsors, and quarterly access reviews.
- **Explanation (ID)**: Karena staf pemasok tidak tercatat di SDM perusahaan, federasi B2B wajib menautkan masa berlaku akses pada kontrak pengadaan, sponsor internal, dan tinjauan berkala.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0031 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Audits at a construction conglomerate find 28% of site subcontractors still retain cloud BIM and email tokens 45 days after contract completion because HR tracks employees while procurement closes vendor POs manually. What fix closes this root gap?
- **ID Stem**: Audit di konglomerat konstruksi menemukan 28% subkontraktor proyek masih memegang token email dan BIM cloud 45 hari setelah kontrak selesai karena SDM melacak karyawan sementara pengadaan menutup PO manual. Perbaikan apa yang menutup akar masalah itu?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Account Management & Automated Termination | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Grant subcontractors permanent alumni accounts so returning workers skip future onboarding reviews. | **ID:** Berikan akun alumni permanen bagi subkontraktor agar pekerja yang kembali melewati peninjauan ulang.
  - _Rationale EN_: Dormant permanent accounts invite hijacking and retain unapproved access across unrelated client sites.
  - _Rationale ID_: Akun permanen tidak aktif rentan dibajak dan menyimpan hak akses lintas proyek tanpa izin.
- [   ] `opt_1`: **EN:** Require security analysts to check physical site badges nightly against cloud sign-in logs manually. | **ID:** Wajibkan analis keamanan mencocokkan kartu akses fisik tiap malam secara manual dengan log login cloud.
  - _Rationale EN_: Manual nightly reconciliation does not scale across dozens of remote construction sites and still lags real-time exits.
  - _Rationale ID_: Rekonsiliasi manual malam hari tak skalabel untuk puluhan lokasi konstruksi dan tetap tertinggal dari keluarnya staf.
- [KEY] `opt_2`: **EN:** Link IAM expiration automatically to vendor contract end-dates with manager renewal confirmation SLAs. | **ID:** Tautkan kedaluwarsa IAM otomatis pada akhir kontrak vendor dengan SLA konfirmasi perpanjangan oleh manajer.
  - _Rationale EN_: Correct: Default-deny expiration tied directly to the procurement system of record stops orphaned tokens even when tickets are forgotten.
  - _Rationale ID_: Benar: Kedaluwarsa otomatis yang terhubung ke sistem kontrak mencegah akun yatim meski tiket pencabutan lupa dibuat.
- [   ] `opt_3`: **EN:** Send quarterly reminder posters asking site supervisors to email IT whenever subcontractors leave. | **ID:** Kirim poster pengingat triwulanan agar pengawas proyek mengirim surel ke TI tiap subkontraktor selesai.
  - _Rationale EN_: Manual email reminders routinely fail during busy site demobilizations and miss strict offboarding SLAs.
  - _Rationale ID_: Pengingat surel manual kerap terlewat saat demobilisasi proyek sibuk dan melanggar SLA pencabutan.

- **Explanation (EN)**: Effective offboarding removes human memory from critical security workflows. Integrating procurement contract registries into IAM ensures accounts auto-suspend at term end unless explicitly renewed.
- **Explanation (ID)**: Offboarding efektif menghilangkan ketergantungan pada ingatan manusia: integrasi sistem kontrak ke IAM menangguhkan akun otomatis saat masa tugas berakhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0032 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A global engineering consultancy routes 6,000 remote staff through two regional headquarters VPN appliances to reach cloud SaaS tools, causing slow video calls and broad internal subnet reachability. What primary advantage justifies migrating to SASE/ZTNA?
- **ID Stem**: Sebuah konsultan rekayasa global menyalurkan 6.000 pekerja jarak jauh melalui dua VPN kantor pusat untuk membuka alat SaaS cloud, memicu panggilan lambat dan akses subnet internal luas. Keunggulan utama apa yang membenarkan migrasi ke SASE/ZTNA?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Remote Access & Policy Enforcement Points | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Traditional subnet VPNs isolate individual application APIs more granularly than identity-aware proxies. | **ID:** VPN subnet tradisional mengisolasi API aplikasi individu lebih rinci dibanding proxy sadar identitas.
  - _Rationale EN_: Legacy VPNs grant network-layer access broadly, whereas identity-aware proxies scope requests per application.
  - _Rationale ID_: VPN lama memberi akses lapisan jaringan secara luas, sedangkan proxy sadar identitas membatasi tiap aplikasi.
- [KEY] `opt_1`: **EN:** App-level least-privilege brokering enforced at distributed edge PoPs cuts lateral risk and latency. | **ID:** Akses hak minimum tingkat aplikasi lewat PoP tepi terdistribusi menekan risiko lateral dan latensi.
  - _Rationale EN_: Correct: ZTNA exposes specific authorized apps instead of whole subnets, while SASE edge inspection removes costly headquarters hair-pinning.
  - _Rationale ID_: Benar: ZTNA membuka aplikasi terotorisasi ketimbang subnet penuh, sementara inspeksi tepi SASE menghapus hambatan rute kantor pusat.
- [   ] `opt_2`: **EN:** Moving to ZTNA removes any requirement for endpoint device health checks or user authentication. | **ID:** Beralih ke ZTNA menghapus seluruh kebutuhan pemeriksaan kesehatan perangkat maupun autentikasi pengguna.
  - _Rationale EN_: ZTNA strengthens continuous posture and identity verification on every session rather than removing them.
  - _Rationale ID_: ZTNA justru memperkuat verifikasi kesehatan perangkat dan identitas secara kontinu di setiap sesi.
- [   ] `opt_3`: **EN:** SASE guarantees zero cloud vendor outages because it replaces all local ISP broadband connections. | **ID:** SASE menjamin nol gangguan vendor cloud karena menggantikan seluruh koneksi internet ISP lokal.
  - _Rationale EN_: Users still depend on local ISP connectivity and cloud service resilience outside the SASE overlay.
  - _Rationale ID_: Pengguna tetap bergantung pada koneksi ISP lokal dan keandalan layanan cloud di luar lapisan SASE.

- **Explanation (EN)**: SASE/ZTNA replaces hub-and-spoke VPN backhauling with identity- and context-aware per-application access enforced near remote workers, simultaneously boosting user experience and shrinking blast radius.
- **Explanation (ID)**: SASE/ZTNA menggantikan VPN terpusat dengan akses per-aplikasi berbasis identitas di dekat pengguna sehingga mempercepat koneksi dan memperkecil radius dampak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0033 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: After deploying aggressive blocking rules across all email attachments, a law firm partnership sees urgent court filings delayed by false positives and receives staff complaints about monitoring personal webmail. Which rollout adjustment restores effectiveness and trust?
- **ID Stem**: Usai menerapkan blokir agresif pada seluruh lampiran surel, firma hukum mengalami penundaan berkas pengadilan akibat positif palsu dan keluhan staf soal pemantauan surel pribadi. Penyesuaian mana yang memulihkan efektivitas dan kepercayaan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Data Boundary Enforcement & Privacy Safeguards | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Tune classifiers in coach mode, targeting blocks at corporate data. | **ID:** Setel klasifikasi mode edukasi dan batasi blokir pada data kerja sensitif.
  - _Rationale EN_: Correct: Phased tuning with user justification prompts catches genuine leaks accurately while keeping employee privacy monitoring strictly scoped to work channels.
  - _Rationale ID_: Benar: Penyetelan bertahap dengan pesan edukasi menangkap kebocoran nyata secara akurat sembari membatasi pemantauan pada kanal kerja.
- [   ] `opt_1`: **EN:** Disable DLP permanently across client-matter folders so partners never see alert banners again. | **ID:** Matikan DLP secara permanen pada folder perkara klien agar rekanan tidak lagi melihat pemberitahuan.
  - _Rationale EN_: Turning off protection removes safeguards against misdirected confidential filings and insider copying.
  - _Rationale ID_: Mematikan proteksi menghapus pengaman dari salah kirim dokumen rahasia dan penyalinan orang dalam.
- [   ] `opt_2`: **EN:** Decrypt and archive every attorney’s private banking and medical webmail sessions indefinitely. | **ID:** Dekripsi dan arsipkan sesi surel pribadi perbankan serta medis seluruh pengacara tanpa batas waktu.
  - _Rationale EN_: Overbroad TLS inspection of personal communications triggers severe privacy-law liability and destroys morale.
  - _Rationale ID_: Inspeksi TLS berlebihan atas komunikasi pribadi memicu pelanggaran hukum privasi dan meruntuhkan moral kerja.
- [   ] `opt_3`: **EN:** Approve blanket auto-bypass flags for senior partners while keeping strict blocks on paralegals. | **ID:** Setujui pembebasan otomatis menyeluruh bagi mitra senior namun tetap blokir ketat seluruh paralegal.
  - _Rationale EN_: Exempting senior staff leaves the highest-sensitivity client deal documents unprotected from accidental loss.
  - _Rationale ID_: Membebaskan staf senior justru membiarkan dokumen klien paling sensitif tanpa pengaman dari salah kirim.

- **Explanation (EN)**: DLP fails when launched straight into blunt blocking. Start in monitor/coach mode, align classification labels with actual client-risk tiers, publish transparent acceptable-use privacy boundaries, and enforce precision blocks.
- **Explanation (ID)**: DLP gagal bila langsung memblokir secara kaku. Mulailah dengan mode pantau-edukasi, selaraskan label sensitivitas, umumkan batas privasi, lalu terapkan blokir presisi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0034 — iam_network | L2 (Apply / analytical)

- **EN Stem**: An identity review at a broadcast media group discovers 94 employee-authorized third-party SaaS apps holding persistent read-write OAuth grants to corporate mailboxes and shared drives. Which control balances agility with phishing defense?
- **ID Stem**: Tinjauan identitas di grup media penyiaran menemukan 94 aplikasi SaaS pihak ketiga disetujui karyawan dengan izin OAuth baca-tulis permanen ke kotak surat dan drive bersama. Kontrol mana yang menyeimbangkan kelincahan dan pertahanan phishing?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: API Authorization & OAuth Token Scoping | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Trust any OAuth app displaying a familiar brand logo on the browser permission screen. | **ID:** Percayai setiap aplikasi OAuth yang menampilkan logo merek terkenal pada layar izin peramban.
  - _Rationale EN_: Consent-phishing attackers routinely spoof logos and app names on unverified publisher registrations.
  - _Rationale ID_: Penyerang phishing izin rutin memalsukan logo dan nama pada pendaftaran aplikasi tak terverifikasi.
- [   ] `opt_1`: **EN:** Permit unrestricted user consent because corporate MFA blocks unauthorized API refresh tokens. | **ID:** Izinkan persetujuan pengguna tanpa batas karena MFA korporat otomatis memblokir refresh token API ilegal.
  - _Rationale EN_: Once granted, OAuth refresh tokens operate directly via APIs bypassing future interactive MFA prompts.
  - _Rationale ID_: Setelah diberikan, refresh token OAuth bekerja langsung lewat API melewati tantangan MFA berikutnya.
- [   ] `opt_2`: **EN:** Revoke all enterprise identity SSO connections including payroll and HRIS mid-shift with zero notice. | **ID:** Cabut seluruh koneksi SSO perusahaan termasuk penggajian dan SDM di tengah jam kerja tanpa pemberitahuan.
  - _Rationale EN_: Indiscriminate revocation interrupts legitimate core systems instead of targeting risky unverified OAuth scopes.
  - _Rationale ID_: Pencabutan membabi buta melumpuhkan sistem inti sah alih-alih menargetkan izin OAuth berisiko.
- [KEY] `opt_3`: **EN:** Require admin approval for high-risk data scopes; pre-approve verified low-scope apps. | **ID:** Saring izin data berisiko tinggi; setujui otomatis aplikasi berizin rendah.
  - _Rationale EN_: Correct: Risk-tiered consent stops illicit mailbox exfiltration grants without forcing admins to review harmless sign-in integrations.
  - _Rationale ID_: Benar: Persetujuan bertingkat risiko mencegah pengambilalihan kotak surat tanpa membebani admin dengan integrasi login ringan.

- **Explanation (EN)**: OAuth consent phishing bypasses passwords and MFA via persistent API tokens. Tiered consent policies allow low-risk sign-in apps while gating high-impact mail/drive scopes behind publisher vetting and periodic revocation.
- **Explanation (ID)**: Phishing izin OAuth menembus sandi dan MFA lewat token API persisten. Kebijakan bertingkat menahan izin surat/drive berisiko tinggi untuk verifikasi admin.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0035 — iam_network | L2 (Apply / conceptual)

- **EN Stem**: At a commodity trading house, a senior developer can edit settlement logic, approve the same pull request, and trigger production release without peer intervention. Which control addresses this Segregation of Duties (SoD) exposure directly?
- **ID Stem**: Di perusahaan dagang komoditas, seorang pengembang senior dapat mengubah logika penyelesaian dana, menyetujui pull request sendiri, dan merilis ke produksi tanpa tinjauan rekan. Kontrol mana yang langsung mengatasi paparan Segregation of Duties (SoD) tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Separation of Duties & Change Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Restrict code repository access strictly to the single senior developer so fewer people view logic. | **ID:** Batasi akses repositori kode hanya kepada pengembang senior tersebut agar lebih sedikit orang melihat logika.
  - _Rationale EN_: Concentrating sole access eliminates peer oversight and heightens insider fraud and bus-factor risk.
  - _Rationale ID_: Memusatkan akses tunggal menghapus pengawasan rekan dan memperbesar risiko kecurangan maupun ketergantungan orang.
- [   ] `opt_1`: **EN:** Schedule an external code audit every three years without changing daily pull-request permissions. | **ID:** Jadwalkan audit kode eksternal tiga tahun sekali tanpa mengubah izin pull request harian.
  - _Rationale EN_: Infrequent retrospective reviews fail to catch unauthorized live changes during daily settlement runs.
  - _Rationale ID_: Tinjauan mundur yang jarang gagal menahan perubahan langsung tak sah pada transaksi harian.
- [KEY] `opt_2`: **EN:** Enforce independent peer approval and separate CI/CD release rights from code-authoring permissions. | **ID:** Wajibkan persetujuan rekan independen dan pisahkan hak rilis CI/CD dari izin penulisan kode.
  - _Rationale EN_: Correct: Splitting authoring, review, and deployment stops unilateral fraud or unvetted defects from silently altering financial settlements.
  - _Rationale ID_: Benar: Memisahkan penulisan, tinjauan, dan rilis mencegah kecurangan sepihak maupun cacat kode mengubah penyelesaian keuangan.
- [   ] `opt_3`: **EN:** Require the developer to sign an annual ethics acknowledgment while preserving combined prod rights. | **ID:** Minta pengembang menandatangani pernyataan etika tahunan sembari mempertahankan hak gabungan produksi.
  - _Rationale EN_: Paper attestations do not prevent unauthorized manipulation when technical separation is absent.
  - _Rationale ID_: Pernyataan etika di atas kertas tak mencegah manipulasi bila pemisahan teknis absen.

- **Explanation (EN)**: SoD reduces fraud and catastrophic error by ensuring no single person controls end-to-end creation, approval, and production execution of sensitive business or code changes.
- **Explanation (ID)**: SoD menekan kecurangan dan kesalahan fatal dengan memastikan tak ada satu individu memegang kendali penuh pembuatan, persetujuan, dan eksekusi produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0036 — iam_network | L5 (Synthesize / expert_judgment)

- **EN Stem**: Following a peer ransomware breach, leadership demands a hospital pharmacy group segment automated drug-dispensing robots from billing and corporate PCs before month-end. Network maps are outdated and miss quarterly batch jobs. Which execution plan prevents patient-medication delays?
- **ID Stem**: Usai kasus ransomware di jaringan sejawat, pimpinan menuntut grup farmasi rumah sakit memisahkan robot peracik obat dari server penagihan dan PC kantor sebelum akhir bulan. Peta jaringan usang dan melewatkan batch kuartalan. Rencana eksekusi mana yang mencegah keterlambatan obat pasien?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Incremental Segmentation & Policy Simulation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Place dispensing robots directly on public Wi-Fi VLANs so vendor engineers troubleshoot quickly. | **ID:** Tempatkan robot peracik pada VLAN Wi-Fi publik agar teknisi vendor mudah mendiagnosis gangguan.
  - _Rationale EN_: Exposing clinical automation to shared Wi-Fi maximizes unauthorized tampering and ransomware exposure.
  - _Rationale ID_: Menempatkan otomatisasi klinis di Wi-Fi bersama memaksimalkan paparan perusakan dan ransomware.
- [KEY] `opt_1`: **EN:** Capture live flows, run alert-only policy simulation over full cycles, and enforce zones incrementally. | **ID:** Rekam arus lalu lintas nyata, jalankan simulasi kebijakan mode pantau, lalu tegakkan zona secara bertahap.
  - _Rationale EN_: Correct: Observe-before-enforce validates hidden dependencies safely, keeping critical medication dispensing online while closing flat lateral paths quickly.
  - _Rationale ID_: Benar: Mode pantau-sebelum-blokir memvalidasi ketergantungan tersembunyi sehingga distribusi obat tetap berjalan saat jalur lateral ditutup.
- [   ] `opt_2`: **EN:** Deploy strict deny-all ACLs across every pharmacy VLAN Friday night without flow baselines. | **ID:** Pasang ACL tolak-semua ketat di seluruh VLAN farmasi Jumat malam tanpa basis data arus lalu lintas.
  - _Rationale EN_: Blind deny-all cuts undocumented dispensing callbacks and risks patient safety disruptions during weekend shifts.
  - _Rationale ID_: Aturan tolak-semua buta memutus komunikasi robot obat tak terdokumentasi dan membahayakan keselamatan pasien.
- [   ] `opt_3`: **EN:** Cancel network segmentation indefinitely because automated robots run on proprietary vendor protocols. | **ID:** Batalkan segmentasi jaringan selamanya karena robot otomatis memakai protokol khusus milik vendor.
  - _Rationale EN_: Proprietary legacy devices actually benefit most from enclosing network boundaries and strict allow-listing.
  - _Rationale ID_: Perangkat lama berprotokol khusus justru paling membutuhkan isolasi jaringan dan daftar izin ketat.

- **Explanation (EN)**: Staged segmentation protects availability: instrument flow telemetry, baseline policy rules in non-blocking log mode across peak and batch windows, confirm with clinical owners, and enforce tier by tier.
- **Explanation (ID)**: Segmentasi bertahap menjaga ketersediaan layanan: kumpulkan telemetri arus, uji kebijakan tanpa blokir melintasi jadwal batch, konfirmasi pemilik klinis, lalu tegakkan bertahap.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0037 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: Contract drivers and field ops staff at a ride-mobility platform protest a proposed BYOD policy requiring full-device MDM enrollment that enables remote wipe of personal phones. Which alternative protects company data while winning employee acceptance?
- **ID Stem**: Pengemudi kontrak dan staf lapangan platform mobilitas memprotes kebijakan BYOD baru yang mewajibkan MDM penuh dengan hak hapus seluruh ponsel pribadi. Alternatif mana yang melindungi data perusahaan sekaligus diterima pekerja?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Mobile Device Governance & Privacy-Preserving Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Allow corporate email and customer phone logs on unmanaged phones with zero screen-lock requirements. | **ID:** Izinkan surel korporat dan nomor telepon pelanggan di ponsel tak terkelola tanpa kewajiban kunci layar.
  - _Rationale EN_: Unprotected work data on lost or shared personal devices creates immediate privacy-breach liability.
  - _Rationale ID_: Data kerja tanpa proteksi pada perangkat pribadi yang hilang memicu paparan pelanggaran privasi langsung.
- [   ] `opt_1`: **EN:** Mandate continuous GPS tracking and personal photo-library indexing across off-duty hours. | **ID:** Wajibkan pelacakan GPS kontinu dan pengindeksan galeri foto pribadi sepanjang jam di luar tugas.
  - _Rationale EN_: Excessive off-duty monitoring breaches labor privacy standards and accelerates worker churn.
  - _Rationale ID_: Pemantauan berlebihan di luar jam kerja melanggar standar privasi ketenagakerjaan dan memicu keluarnya pekerja.
- [   ] `opt_2`: **EN:** Require personal phone holders to sign away legal claims over accidental wiping of family data. | **ID:** Wajibkan pemilik ponsel pribadi melepaskan tuntutan hukum atas terhapusnya data keluarga secara tak sengaja.
  - _Rationale EN_: Coercive liability waivers erode workforce trust without fixing the over-intrusive technical design.
  - _Rationale ID_: Pelepasan tuntutan merusak kepercayaan pekerja tanpa memperbaiki desain kontrol yang terlalu intrusif.
- [KEY] `opt_3`: **EN:** Use MAM work containers enabling selective wipe of corporate data plus local device encryption. | **ID:** Gunakan wadah kerja MAM dengan hapus selektif khusus data perusahaan.
  - _Rationale EN_: Correct: Containerization enforces encryption, PIN, and remote wipe inside the work boundary while preserving employee trust and personal privacy.
  - _Rationale ID_: Benar: Kontainerisasi menegakkan enkripsi dan penghapusan selektif di batas kerja sembari menjaga kepercayaan dan privasi pribadi pekerja.

- **Explanation (EN)**: Least-intrusive control wins sustainable compliance. Work-profile containers / MAM secure corporate apps and allow selective offboarding wipes without exposing private personal media or communications.
- **Explanation (ID)**: Kontrol paling tidak intrusif menghasilkan kepatuhan berkelanjutan: wadah kerja / MAM mengamankan aplikasi bisnis dan mendukung hapus selektif tanpa menyentuh data pribadi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0038 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: An IT asset project at a specialty chemicals maker stalls after spending nine months tagging office printers and conference displays, while formula databases and plant batch-control servers remain unmapped. How should the cybersecurity manager redirect the program?
- **ID Stem**: Proyek inventaris aset TI produsen bahan kimia khusus macet usai sembilan bulan melabeli printer kantor dan layar rapat, sementara basis data formula dan server kendali batch pabrik belum terpetakan. Bagaimana manajer keamanan mengarahkan ulang program?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Asset Management & Criticality Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete existing asset registers and rely solely on annual accounting depreciation spreadsheets. | **ID:** Hapus daftar aset berjalan dan andalkan semata lembar penyusutan akuntansi tahunan.
  - _Rationale EN_: Depreciation ledgers omit cloud instances, ephemeral APIs, software dependencies, and data sensitivity.
  - _Rationale ID_: Buku penyusutan mengabaikan instans cloud, API sementara, dependensi perangkat lunak, dan sensitivitas data.
- [   ] `opt_1`: **EN:** Assign all unmapped plant servers a uniform low-impact tag to close the project milestone quickly. | **ID:** Beri label dampak rendah seragam pada seluruh server pabrik belum terpetakan demi menutup tonggak proyek.
  - _Rationale EN_: Mislabeling critical plant assets masks true risk exposure and misallocates monitoring controls.
  - _Rationale ID_: Salah melabeli aset pabrik kritis menyamarkan risiko nyata dan salah mengalokasikan kontrol pemantauan.
- [KEY] `opt_2`: **EN:** Pivot scope to crown-jewel formula repositories, plant controllers, and dependency links with named owners. | **ID:** Alihkan fokus ke repositori formula utama, pengendali pabrik, dan tautan dependensi dengan pemilik jelas.
  - _Rationale EN_: Correct: Risk-prioritized discovery maps the assets whose loss threatens IP, safety, or revenue before cataloging low-impact office peripherals.
  - _Rationale ID_: Benar: Penemuan berbasis risiko memetakan aset pengancam HKI, keselamatan, atau pendapatan sebelum periferal kantor bernilai rendah.
- [   ] `opt_3`: **EN:** Halt formula discovery until barcode labels exist on every keyboard, mouse, and desk phone globally. | **ID:** Tunda pemetaan formula hingga stiker kode batang terpasang di setiap papan ketik, tetikus, dan telepon meja.
  - _Rationale EN_: Completing low-risk peripheral tagging first leaves critical manufacturing assets blind during active threats.
  - _Rationale ID_: Menuntaskan label periferal berisiko rendah membiarkan aset manufaktur kritis tak terlihat saat ancaman aktif.

- **Explanation (EN)**: Asset inventory is a means to risk management, not an accounting exercise. Start with business-impact crown jewels, map their upstream dependencies and data flows, then expand discovery iteratively.
- **Explanation (ID)**: Inventaris aset bertujuan mengelola risiko, bukan sekadar akuntansi. Mulailah dari aset mahkota bernilai tinggi beserta dependensinya sebelum meluas ke aset pinggiran.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0039 — secops_testing | L2 (Apply / analytical)

- **EN Stem**: A solar grid operator requires 2 analysts on duty continuously across 24×7 shifts (365 days/year). Each full-time analyst averages 1,752 net productive shift-hours annually after subtracting PTO, holidays, sick leave, and training. Purely to fill those scheduled seats before adding a separate SOC lead, how many FTEs are needed?
- **ID Stem**: Operator jaringan surya membutuhkan 2 analis aktif terus-menerus pada shift 24×7 (365 hari/tahun). Tiap analis penuh waktu rata-rata menghasilkan 1.752 jam shift produktif bersih per tahun setelah dipotong cuti, libur, sakit, dan pelatihan. Murni untuk mengisi kursi shift tersebut sebelum menambah pimpinan SOC terpisah, berapa FTE yang dibutuhkan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISC2-CISSP-CBK-6ED` — Official (ISC)² Guide to the CISSP CBK — Sixth Edition (Section: Security Operations Staffing & Resilience Planning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 10 FTEs (17,520 annual seat-hours divided by 1,752 net productive shift-hours per FTE). | **ID:** 10 FTE (17.520 jam shift wajib dibagi 1.752 jam produktif bersih per FTE).
  - _Rationale EN_: Correct: 2 seats × 24 hours × 365 days = 17,520 annual seat-hours; 17,520 / 1,752 = 10 FTEs (5 FTEs per 24×7 seat).
  - _Rationale ID_: Benar: 2 kursi × 24 jam × 365 hari = 17.520 jam kursi/tahun; 17.520 / 1.752 = 10 FTE (5 FTE per satu kursi 24×7).
- [   ] `opt_1`: **EN:** 6 FTEs (three 8-hour shifts per day multiplied by 2 seats with zero leave allowance). | **ID:** 6 FTE (tiga shift 8 jam per hari dikali 2 kursi tanpa memperhitungkan cuti dan libur).
  - _Rationale EN_: 6 FTEs works only if employees work 7 days a week all year with zero days off, triggering instant burnout.
  - _Rationale ID_: Angka 6 FTE hanya cukup jika analis bekerja 7 hari penuh setahun tanpa libur sehingga langsung memicu kelelahan.
- [   ] `opt_2`: **EN:** 8 FTEs (dividing 17,520 seat-hours by gross 2,080 nominal paid hours minus small breaks). | **ID:** 8 FTE (membagi 17.520 jam kursi dengan 2.080 jam dibayar nominal tanpa potongan cuti penuh).
  - _Rationale EN_: Using nominal 2,080 paid hours ignores PTO, holidays, sick days, and mandatory training time.
  - _Rationale ID_: Memakai 2.080 jam nominal mengabaikan cuti, hari libur, izin sakit, dan waktu pelatihan wajib.
- [   ] `opt_3`: **EN:** 12 FTEs (adding an unrequested 20% overtime surcharge on top of the calculated 10 FTE baseline). | **ID:** 12 FTE (menambahkan cadangan lembur ekstra 20% di luar kebutuhan dasar 10 FTE terhitung).
  - _Rationale EN_: 12 FTEs exceeds the stated formulaic seat coverage before any separate SOC lead or tier-3 role is requested.
  - _Rationale ID_: 12 FTE melampaui perhitungan dasar kursi terjadwal sebelum penambahan peran pimpinan atau Tier-3 terpisah.

- **Explanation (EN)**: A classic SOC management error is assuming three 8-hour shifts equal 3 FTEs. Accounting for weekends, holidays, PTO, and training yields roughly 5 FTEs per 24×7 seat — here, 10 FTEs for 2 seats.
- **Explanation (ID)**: Kesalahan klasik manajemen SOC adalah menganggap tiga shift 8 jam cukup 3 FTE. Memperhitungkan akhir pekan, cuti, dan pelatihan membutuhkan sekitar 5 FTE per kursi 24×7, yakni 10 FTE untuk 2 kursi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0040 — secops_testing | L2 (Apply / analytical)

- **EN Stem**: After deploying automated containment playbooks, a courier express network cuts mean time to detect (MTTD) from 7.5 hours to 3.0 hours and mean time to remediate post-detection (MTTR) from 12.5 hours to 9.0 hours. What is the percentage reduction in combined detect-plus-remediate time?
- **ID Stem**: Usai menerapkan playbook penahanan otomatis, jaringan kurir ekspres memangkas rata-rata waktu deteksi (MTTD) dari 7,5 jam ke 3,0 jam dan waktu remediasi pasca-deteksi (MTTR) dari 12,5 jam ke 9,0 jam. Berapa persen penurunan total waktu deteksi-plus-remediasi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Incident Metrics & Program Measurement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 28% reduction reflecting the remediation drop from 12.5 hours down to 9.0 hours. | **ID:** Penurunan 28% yang mencerminkan perbaikan fase remediasi dari 12,5 jam ke 9,0 jam.
  - _Rationale EN_: 28% omits the substantial 4.5-hour improvement achieved in detection speed.
  - _Rationale ID_: Angka 28% mengabaikan penghematan besar 4,5 jam yang dicapai pada kecepatan deteksi.
- [KEY] `opt_1`: **EN:** 40% reduction (combined mean time dropped from 20.0 hours down to 12.0 hours total). | **ID:** Penurunan 40% (total waktu rata-rata turun dari 20,0 jam menjadi 12,0 jam).
  - _Rationale EN_: Correct: Baseline total = 7.5 + 12.5 = 20.0 h; new total = 3.0 + 9.0 = 12.0 h; (20.0 − 12.0) / 20.0 = 40%.
  - _Rationale ID_: Benar: Total awal = 7,5 + 12,5 = 20,0 jam; total baru = 3,0 + 9,0 = 12,0 jam; (20,0 − 12,0) / 20,0 = 40%.
- [   ] `opt_2`: **EN:** 44% reduction calculated by averaging the 60% MTTD drop and the 28% MTTR drop. | **ID:** Penurunan 44% hasil merata-ratakan penurunan MTTD 60% dan penurunan MTTR 28%.
  - _Rationale EN_: Averaging component percentages weights the shorter 7.5-hour MTTD phase equally with the longer 12.5-hour MTTR phase.
  - _Rationale ID_: Merata-ratakan persentase menyamakan bobot fase MTTD 7,5 jam dengan fase MTTR 12,5 jam yang jauh lebih panjang.
- [   ] `opt_3`: **EN:** 60% reduction reflecting the faster detection phase drop from 7.5 hours to 3.0 hours. | **ID:** Penurunan 60% yang mencerminkan perbaikan fase deteksi dari 7,5 jam ke 3,0 jam.
  - _Rationale EN_: 60% captures detection improvement alone and ignores that remediation remains 9.0 hours long.
  - _Rationale ID_: Angka 60% hanya mengukur fase deteksi dan mengabaikan fase remediasi yang masih 9,0 jam.

- **Explanation (EN)**: Executive KPI reporting must avoid Simpson-style percentage averaging. Summing hours first gives total containment dropping from 20.0 h to 12.0 h — an accurate 40% reduction (8.0 h saved per incident).
- **Explanation (ID)**: Pelaporan KPI eksekutif harus menjumlahkan jam lebih dulu agar tidak terjebak rata-rata persentase yang bias: 20,0 jam ke 12,0 jam berarti penurunan akurat 40%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0041 — secops_testing | L5 (Synthesize / expert_judgment)

- **EN Stem**: During a suspected intrusion touching a stock exchange’s clearing engine, engineers begin posting speculative fault statements in an open company chat while sales directors draft reassurance notes to brokers. How must the Incident Commander restore command discipline?
- **ID Stem**: Saat dugaan intrusi menyentuh mesin kliring bursa saham, insinyur mulai menulis spekulasi kesalahan di obrolan terbuka perusahaan sementara direktur penjualan menyusun catatan penenangan ke pialang. Bagaimana Incident Commander memulihkan disiplin komando?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Incident Coordination, Legal Counsel & External Communications | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete every engineering chat message immediately once suspicion arises to remove legal discovery risks. | **ID:** Hapus seluruh pesan obrolan teknik seketika saat dugaan muncul guna menghilangkan risiko bukti hukum.
  - _Rationale EN_: Destroying active incident communications violates litigation-hold duties and triggers severe spoliation sanctions.
  - _Rationale ID_: Menghapus komunikasi insiden melanggar kewajiban penahanan bukti hukum dan memicu sanksi berat.
- [   ] `opt_1`: **EN:** Assign sales directors to answer regulator inquiries directly while IT focuses quietly on server rebuilds. | **ID:** Tugaskan direktur penjualan menjawab pertanyaan regulator langsung sementara TI fokus membangun ulang server.
  - _Rationale EN_: Unbriefed commercial staff lack verified facts and regulatory nuance, risking contradictory disclosures.
  - _Rationale ID_: Staf komersial tanpa pengarahan fakta berisiko menyampaikan pernyataan keliru dan saling bertentangan ke regulator.
- [KEY] `opt_2`: **EN:** Place forensics under counsel, keep factual logs, and unify messaging. | **ID:** Arahkan forensik lewat hukum, catat fakta, dan satukan suara komunikasi.
  - _Rationale EN_: Correct: Attorney-directed forensic engagement, disciplined factual records, and a single spokesperson protect legal privilege and market confidence.
  - _Rationale ID_: Benar: Forensik terarah kuasa hukum, pencatatan fakta disiplin, dan juru bicara tunggal menjaga hak istimewa hukum serta kepercayaan pasar.
- [   ] `opt_3`: **EN:** Encourage open company-wide Slack brainstorming so market brokers read live troubleshooting hypotheses. | **ID:** Dorong diskusi terbuka di Slack perusahaan agar pialang pasar membaca hipotesis investigasi langsung.
  - _Rationale EN_: Broadcasting unverified hypotheses fuels market panic, creates discoverable inaccuracies, and risks insider tipping.
  - _Rationale ID_: Menyiarkan hipotesis belum pasti memicu kepanikan pasar dan meninggalkan catatan tidak akurat yang rawan gugatan.

- **Explanation (EN)**: Effective Incident Command distinguishes factual technical containment from speculation, establishes counsel-led privilege early where appropriate, preserves records under legal hold, and enforces one unified communications voice.
- **Explanation (ID)**: Komando insiden efektif memisahkan fakta dari spekulasi, menjaga hak istimewa hukum bersama penasihat hukum sejak dini, menyimpan bukti, dan menyatukan suara komunikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0042 — secops_testing | L5 (Synthesize / complex_case)

- **EN Stem**: Ransomware encrypts refrigeration-routing servers at a cold-chain food distributor holding perishable vaccines. The operations VP offers to wire $450,000 in cryptocurrency tonight from contingency funds to get a decryptor key fast. What action must the cybersecurity manager take?
- **ID Stem**: Ransomware mengenkripsi server perutean pendingin distributor pangan rantai dingin yang menyimpan vaksin mudah rusak. VP operasi menawarkan transfer kripto $450.000 malam ini dari dana darurat demi kunci dekripsi cepat. Tindakan apa yang wajib diambil manajer keamanan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Malware Incident Response & Recovery Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Block unilateral payment, verify clean backup restoration speed, and convene CEO, Legal, and insurer review. | **ID:** Tahan tebusan, uji pulih cadangan, dan gelar rapat CEO, Hukum, serta asuransi.
  - _Rationale EN_: Correct: Ransom payments risk sanctions violations, policy forfeiture, and unreliable decryptors; formal executive-legal review weighs verified recovery options lawfully.
  - _Rationale ID_: Benar: Pembayaran tebusan berisiko melanggar sanksi, menggugurkan polis, dan dekriptor gagal; tinjauan eksekutif-hukum menilai opsi pemulihan sah.
- [   ] `opt_1`: **EN:** Approve the direct cryptocurrency transfer immediately without screening the threat group against sanctions lists. | **ID:** Setujui transfer kripto langsung segera tanpa menyaring kelompok penyerang terhadap daftar sanksi resmi.
  - _Rationale EN_: Paying a sanctioned entity carries severe criminal and civil penalties regardless of operational urgency.
  - _Rationale ID_: Membayar entitas terkena sanksi membawa ancaman pidana dan perdata berat terlepas dari urgensi operasi.
- [   ] `opt_2`: **EN:** Notify the attacker that police were called before confirming backup integrity or containment status. | **ID:** Beri tahu penyerang bahwa polisi telah dipanggil sebelum memastikan keutuhan cadangan dan penahanan.
  - _Rationale EN_: Premature adversarial taunts can trigger immediate data publication or destruction of remaining recovery paths.
  - _Rationale ID_: Provokasi dini ke penyerang berisiko memicu publikasi data seketika atau penghancuran sisa akses pemulihan.
- [   ] `opt_3`: **EN:** Wipe every encrypted server immediately without preserving forensic images or checking offline backups. | **ID:** Hapus seluruh server terenkripsi segera tanpa menyimpan citra forensik atau memeriksa cadangan luring.
  - _Rationale EN_: Premature wiping erases decryption keys, entry-vector evidence, and proof needed for cyber insurance claims.
  - _Rationale ID_: Penghapusan dini menghilangkan bukti vektor masuk dan dokumentasi yang diperlukan untuk klaim asuransi.

- **Explanation (EN)**: Paying extortion never guarantees functional decryption or deletion of stolen data, and may breach sanctions laws or void cyber insurance if executed without carrier consent. Structured board-legal-insurer governance is mandatory.
- **Explanation (ID)**: Membayar pemerasan tak menjamin dekripsi berhasil atau data terhapus, dan berpotensi melanggar sanksi maupun polis asuransi bila dilakukan tanpa persetujuan eksekutif dan hukum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0043 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: A global hotel chain’s co-managed MSSP meets its 15-minute alert-acknowledgment SLA 99% of the time by forwarding raw vendor alerts to internal IT with zero enrichment. During a breach simulation, lateral movement went unrecognized for 36 hours. How should the contract be tightened?
- **ID Stem**: MSSP kelola bersama jaringan hotel global memenuhi SLA konfirmasi peringatan 15 menit sebesar 99% dengan meneruskan peringatan mentah ke TI internal tanpa pengayaan. Saat simulasi intrusi, pergerakan lateral tak dikenali 36 jam. Bagaimana kontrak harus diperketat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Outsourced Monitoring & Service Coordination | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace breach-simulation exercises with quarterly vendor PowerPoint slide decks celebrating uptime. | **ID:** Ganti latihan simulasi intrusi dengan presentasi PowerPoint vendor triwulanan tentang waktu aktif.
  - _Rationale EN_: Self-reported uptime slides offer zero objective proof of live detection or response competence.
  - _Rationale ID_: Presentasi swaklaim tak memberi bukti objektif atas kesiapan deteksi maupun respons nyata.
- [KEY] `opt_1`: **EN:** Add triage-quality KPIs, pre-authorized containment playbooks, and joint purple-team tests. | **ID:** Tambahkan KPI mutu triase, playbook isolasi, dan uji ungu bersama.
  - _Rationale EN_: Correct: Outcome-focused SLAs tied to true-positive validation, enrichment depth, and live purple-team testing eliminate shallow pass-through ticketing.
  - _Rationale ID_: Benar: SLA berbasis hasil pada validasi positif benar, pengayaan konteks, dan uji ungu bersama menghapus praktik lempar tiket mentah.
- [   ] `opt_2`: **EN:** Tighten the alert-acknowledgment auto-responder window from 15 minutes down to 3 minutes. | **ID:** Perketat batas waktu balasan otomatis konfirmasi peringatan dari 15 menit menjadi 3 menit.
  - _Rationale EN_: Faster forwarding of un-triaged noise increases internal fatigue without catching stealthy lateral activity.
  - _Rationale ID_: Mempercepat penerusan peringatan mentah hanya menambah kelelahan tim internal tanpa menangkap pergerakan tersembunyi.
- [   ] `opt_3`: **EN:** Drop all internal SOC contacts so the MSSP works independently with zero property context. | **ID:** Hapus seluruh kontak SOC internal agar MSSP bekerja mandiri tanpa konteks properti hotel.
  - _Rationale EN_: Cutting context leaves external analysts unable to distinguish authorized maintenance from intrusion.
  - _Rationale ID_: Memutus konteks membuat analis luar tak mampu membedakan pemeliharaan sah dari intrusi.

- **Explanation (EN)**: An MSSP contract measuring acknowledgement speed rewards ticket forwarding, not security. Mature oversight binds fees to verified triage precision, clear isolation authority, and blind detection testing.
- **Explanation (ID)**: Kontrak MSSP yang hanya mengukur kecepatan konfirmasi mendorong penerusan tiket mentah. Pengawasan matang menautkan biaya pada presisi triase, wewenang isolasi, dan uji deteksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0044 — secops_testing | L4 (Evaluate / analytical)

- **EN Stem**: An aviation MRO provider spends $140,000 yearly on blind red-team engagements that routinely reach domain admin and deliver dramatic debrief decks, yet SOC alert coverage barely improves year over year. Which testing change delivers stronger ROI?
- **ID Stem**: Penyedia perawatan pesawat (MRO) menghabiskan $140.000 per tahun untuk uji tim merah rahasia yang rutin menembus admin domain dan mempresentasikan laporan dramatis, namun cakupan deteksi SOC nyaris stagnan. Perubahan uji mana yang memberi ROI lebih kuat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Detection Validation & Continuous Exercise Improvement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Expand the red-team budget to surprise night-shift analysts with unannounced physical tailgating weekly. | **ID:** Perbesar anggaran tim merah untuk mengejutkan analis malam dengan penyusupan fisik mendadak tiap minggu.
  - _Rationale EN_: Repeating surprise tests without fixing logged telemetry gaps drains morale without strengthening controls.
  - _Rationale ID_: Mengulang uji mendadak tanpa menutup celah telemetri menguras moral tim tanpa memperkuat kontrol.
- [   ] `opt_1`: **EN:** Restrict testers strictly to non-production sandboxes so the live SOC never gets disturbed by alerts. | **ID:** Batasi penguji hanya pada sandbox non-produksi agar SOC produksi tidak pernah terganggu oleh peringatan.
  - _Rationale EN_: Testing isolated sandboxes fails to validate production logging pipelines, alert routing, and response playbooks.
  - _Rationale ID_: Menguji sandbox terisolasi gagal memvalidasi alur log produksi, perutean peringatan, dan playbook respons.
- [   ] `opt_2`: **EN:** Tie analyst annual bonuses strictly to preventing red-teamers from ever publishing report findings. | **ID:** Tautkan bonus tahunan analis semata pada kegagalan tim merah menemukan celah dalam laporan.
  - _Rationale EN_: Punitive targets incentivize suppressing findings rather than surfacing and repairing real blind spots.
  - _Rationale ID_: Target hukuman justru mendorong penyembunyian temuan alih-alih mengungkap dan memperbaiki titik buta.
- [KEY] `opt_3`: **EN:** Run scoped purple-team cycles converting tested ATT&CK techniques into tuned detections verified on re-test. | **ID:** Jalankan siklus tim ungu terarah yang mengubah teknik ATT&CK uji menjadi deteksi terkalibrasi dan terverifikasi ulang.
  - _Rationale EN_: Correct: Collaborative red-blue iteration builds lasting telemetry and measures ROI via net new verified detections rather than dramatic break-in trophies.
  - _Rationale ID_: Benar: Iterasi merah-biru bersama membangun telemetri permanen dan mengukur ROI lewat deteksi baru terverifikasi, bukan sekadar trofi intrusi.

- **Explanation (EN)**: Offensive testing creates value only when blue teams gain durable detection and prevention capability. Purple teaming pairs threat-informed emulation directly with rule engineering and verification metrics.
- **Explanation (ID)**: Pengujian ofensif bernilai hanya jika tim biru memperoleh peningkatan deteksi dan pencegahan nyata melalui kolaborasi tim ungu dan verifikasi ulang aturan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0045 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: Water-utility engineering teams reject a blanket 7-day patch SLA after scanners dump 1,900 "Critical" CVSS findings spanning isolated test labs and internet-facing billing APIs. Which SLA model earns engineering buy-in while cutting real breach risk?
- **ID Stem**: Tim teknik utilitas air menolak SLA patch seragam 7 hari usai pemindai memuntahkan 1.900 temuan CVSS "Kritis" di lab uji terisolasi sekaligus API tagihan terbuka internet. Model SLA mana yang meraih dukungan tim teknik dan menekan risiko nyata?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Flaw Remediation Prioritization & Vulnerability SLAs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Tier SLAs by internet exposure, KEV/EPSS activity, and asset criticality with compensating fixes. | **ID:** Tingkatkan SLA sesuai paparan, KEV/EPSS, dan kekritisan aset.
  - _Rationale EN_: Correct: Risk-based prioritization focuses scarce sprint capacity on actively exploited exposed targets instead of drowning engineers in unreachable lab scores.
  - _Rationale ID_: Benar: Prioritas berbasis risiko memusatkan kapasitas sprint pada target terbuka yang dieksploitasi aktif ketimbang temuan lab tak terjangkau.
- [   ] `opt_1`: **EN:** Keep the blanket 7-day mandate across every environment and report non-compliant teams publicly. | **ID:** Pertahankan mandat 7 hari seragam di semua lingkungan dan umumkan tim yang melanggar secara terbuka.
  - _Rationale EN_: Public shaming over impossible unprioritized backlogs creates adversarial friction without clearing true exposures.
  - _Rationale ID_: Mempermalukan tim atas backlog mustahil memicu konflik tanpa menuntaskan paparan paling berbahaya.
- [   ] `opt_2`: **EN:** Extend all patch timelines uniformly to 180 days including internet-exposed actively exploited flaws. | **ID:** Perpanjang seluruh tenggat patch seragam menjadi 180 hari termasuk celah terbuka yang sedang dieksploitasi.
  - _Rationale EN_: Half-year windows on actively exploited perimeter bugs expose the utility to rapid automated compromise.
  - _Rationale ID_: Tenggat enam bulan pada celah perimeter aktif membuka utilitas pada eksploitasi otomatis cepat.
- [   ] `opt_3`: **EN:** Pause vulnerability scanning until IT clears the entire historical 1,900-item spreadsheet backlog. | **ID:** Hentikan pemindaian kerentanan hingga TI menyelesaikan seluruh 1.900 item backlog historis di spreadsheet.
  - _Rationale EN_: Suspending discovery hides newly disclosed zero-days appearing on internet-facing systems.
  - _Rationale ID_: Menghentikan pemindaian menyembunyikan celah zero-day baru yang muncul pada sistem terbuka.

- **Explanation (EN)**: Raw CVSS measures intrinsic severity, not situational risk. Integrating reachability, CISA KEV / EPSS exploitation probability, and business criticality makes vulnerability SLAs defensible and achievable.
- **Explanation (ID)**: CVSS mentah mengukur keparahan intrinsik, bukan risiko situasional. Menambahkan keterjangkauan, KEV/EPSS, dan kekritisan aset membuat SLA remediasi realistis dan efektif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0046 — secops_testing | L2 (Apply / analytical)

- **EN Stem**: A 24×7 SOC at a freight-forwarding alliance triages 200 alerts daily (365 days/yr). Of those, 75% are false positives taking 4 minutes each to clear. A detection-tuning sprint eliminates 60% of false positives. At 1,825 net productive hours/FTE annually, how much analyst capacity is freed?
- **ID Stem**: SOC 24×7 pada aliansi pengiriman kargo memilah 200 peringatan per hari (365 hari/thn), dengan 75% positif palsu masing-masing memakan 4 menit. Sprint penyetelan deteksi menghapus 60% positif palsu. Dengan 1.825 jam produktif bersih/FTE per tahun, berapa kapasitas analis yang dibebaskan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Detection Tuning & Operational Efficiency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 0.82 FTE freed (1,500 hours saved using a 250-day office calendar for a 24×7 SOC). | **ID:** 0,82 FTE dibebaskan (1.500 jam hemat akibat memakai kalender kantor 250 hari pada SOC 24×7).
  - _Rationale EN_: Using 250 business days undercounts weekend and holiday alert triage inside a continuous 365-day SOC.
  - _Rationale ID_: Memakai 250 hari kerja mengabaikan triase akhir pekan dan hari libur pada SOC 365 hari.
- [   ] `opt_1`: **EN:** 2.0 FTE freed (3,650 hours saved assuming detection tuning eliminates 100% of false positives). | **ID:** 2,0 FTE dibebaskan (3.650 jam hemat dengan asumsi penyetelan menghapus 100% positif palsu).
  - _Rationale EN_: This ignores the 60% tuning effectiveness rate and assumes zero residual false-positive alerts.
  - _Rationale ID_: Angka ini mengabaikan tingkat efektivitas penyetelan 60% dan mengasumsikan nol positif palsu tersisa.
- [KEY] `opt_2`: **EN:** 1.2 FTE freed (2,190 hours saved annually from clearing 90 fewer false positives per day). | **ID:** 1,2 FTE dibebaskan (2.190 jam hemat tahunan dari berkurangnya 90 positif palsu per hari).
  - _Rationale EN_: Correct: 200 × 0.75 × 0.60 = 90 alerts/day; 90 × 4 min = 360 min (6 h/day); 6 × 365 = 2,190 h/yr; 2,190 / 1,825 = 1.2 FTE.
  - _Rationale ID_: Benar: 200 × 0,75 × 0,60 = 90 peringatan/hari; 90 × 4 mnt = 6 jam/hari; 6 × 365 = 2.190 jam/thn; 2.190 / 1.825 = 1,2 FTE.
- [   ] `opt_3`: **EN:** 1.6 FTE freed (2,920 hours saved by applying the 60% cut to all 200 daily alerts). | **ID:** 1,6 FTE dibebaskan (2.920 jam hemat karena menerapkan potongan 60% ke seluruh 200 peringatan).
  - _Rationale EN_: Applying 60% to all 200 alerts wrongly trims true-positive alerts instead of the 150 false positives.
  - _Rationale ID_: Mengalikan 60% ke semua 200 peringatan keliru memotong positif benar, bukan 150 positif palsu.

- **Explanation (EN)**: Detection engineering often outperforms linear headcount growth. Eliminating 90 daily false positives recovers 6 analyst hours every day (2,190 hours/year), freeing 1.2 FTE for threat hunting and incident depth.
- **Explanation (ID)**: Rekayasa deteksi kerap lebih efisien dibanding menambah kepala. Menghapus 90 positif palsu harian menghemat 6 jam/hari (2.190 jam/thn) atau 1,2 FTE.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0047 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Executives at a commercial airline catering provider ask why the CEO, CFO, and PR lead should join an annual cyber tabletop exercise when the SOC already tests firewall failovers quarterly. What core gap do executive tabletops address?
- **ID Stem**: Eksekutif penyedia katering maskapai mempertanyakan mengapa CEO, CFO, dan pimpinan PR perlu ikut latihan tabletop siber tahunan padahal SOC sudah menguji failover firewall tiap kuartal. Celah inti apa yang dijembatani tabletop eksekutif?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Incident Response Training & Executive Exercises | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Issuing formal clean audit opinions attesting zero software vulnerabilities remain in kitchen ERPs. | **ID:** Menerbitkan opini audit bersih yang menyatakan nol kerentanan tersisa pada sistem ERP dapur.
  - _Rationale EN_: Discussion-based exercises test decision readiness, not code-level vulnerability absence.
  - _Rationale ID_: Latihan berbasis diskusi menguji kesiapan keputusan, bukan membuktikan ketiadaan kerentanan kode.
- [KEY] `opt_1`: **EN:** Rehearsing crisis decision rights, customer breach notices, and emergency executive spend choices. | **ID:** Melatih wewenang keputusan, notifikasi luar, dan pilihan dana darurat.
  - _Rationale EN_: Correct: Technical failover drills cannot verify whether executives align smoothly on disclosure timing, ransom policy, or emergency spend authority.
  - _Rationale ID_: Benar: Uji failover teknis tak menguji keselarasan eksekutif dalam jadwal pengumuman, kebijakan tebusan, dan wewenang dana darurat.
- [   ] `opt_2`: **EN:** Training the CFO to run command-line memory dumps and write Snort signatures during outages. | **ID:** Melatih CFO menjalankan dump memori baris perintah dan menulis signature Snort saat gangguan.
  - _Rationale EN_: Hands-on forensic acquisition belongs to technical incident responders, not finance executives.
  - _Rationale ID_: Akuisisi forensik teknis berada di tugas tim respons insiden, bukan eksekutif keuangan.
- [   ] `opt_3`: **EN:** Replacing external legal counsel retainers permanently with informal role-play summary notes. | **ID:** Menggantikan kontrak penasihat hukum eksternal secara permanen dengan catatan ringkasan simulasi.
  - _Rationale EN_: Tabletop exercises expose reliance on specialist counsel rather than eliminating qualified legal support.
  - _Rationale ID_: Latihan tabletop justru menguji kesiapan kolaborasi bersama penasihat hukum spesialis, bukan menggantikannya.

- **Explanation (EN)**: Most major cyber crises break down in executive coordination, legal hesitation, and conflicting external messaging—not firewall syntax. Tabletop exercises surface those friction points safely before real incidents hit.
- **Explanation (ID)**: Sebagian besar krisis siber gagal di koordinasi eksekutif, keraguan hukum, dan pesan luar yang saling bertolak belakang; latihan tabletop mengurai hambatan itu sebelum krisis nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0048 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: A pharmaceutical manufacturer renews six commercial indicator feeds dumping 40,000 IP addresses weekly, yet analysts still missed a spear-phishing campaign targeting clinical-trial R&D staff. How should threat intelligence investments be refocused?
- **ID Stem**: Produsen farmasi memperpanjang enam langganan feed indikator komersial berisi 40.000 alamat IP mingguan, namun analis tetap melewatkan kampanye spear-phishing terhadap staf R&D uji klinis. Bagaimana investasi intelijen ancaman harus difokuskan ulang?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-83-MALWARE` — NIST SP 800-83 Rev. 1: Guide to Malware Incident Prevention and Handling & CIS Control 10 (Section: Threat-Informed Prevention & Indicator Context | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Buy four additional generic IP-reputation feeds to double weekly indicator volume inside the SIEM. | **ID:** Beli empat feed reputasi IP generik tambahan untuk menggandakan volume indikator mingguan di SIEM.
  - _Rationale EN_: Unfiltered IOC volume adds lookup latency and noise without identifying novel targeted TTPs.
  - _Rationale ID_: Volume IOC tanpa saringan memperbanyak kebisingan tanpa menangkap taktik serangan terarah yang baru.
- [   ] `opt_1`: **EN:** Auto-block every IP address listed in commercial feeds permanently across supplier VPN ranges. | **ID:** Blokir otomatis permanen seluruh alamat IP dari feed komersial pada rentang VPN pemasok.
  - _Rationale EN_: Stale shared cloud IPs inside raw feeds cause widespread collateral outages across legitimate partners.
  - _Rationale ID_: IP cloud bersama yang usang pada feed mentah memicu gangguan luas pada mitra yang sah.
- [   ] `opt_2`: **EN:** Forward raw threat-actor dossiers untouched to every lab employee weekly without executive curation. | **ID:** Teruskan berkas mentah aktor ancaman tanpa suntingan ke seluruh staf lab tiap minggu.
  - _Rationale EN_: Uncurated technical briefs overwhelm non-security researchers and rarely change risky click habits.
  - _Rationale ID_: Berkas teknis tanpa kurasi membanjiri peneliti non-keamanan tanpa memperbaiki kebiasaan klik berisiko.
- [KEY] `opt_3`: **EN:** Define biotech-sector PIRs and translate relevant adversary TTP analysis into defensive controls. | **ID:** Tetapkan PIR sektor dan ubah analisis TTP ancaman menjadi kontrol nyata.
  - _Rationale EN_: Correct: Tailoring intelligence to specific sector threats (IP theft, trial disruption) turns insights into durable detections and user briefings.
  - _Rationale ID_: Benar: Menyesuaikan intelijen pada ancaman spesifik sektor mengubah wawasan menjadi deteksi tahan lama dan kewaspadaan pengguna.

- **Explanation (EN)**: Actionable threat intelligence is driven by Priority Intelligence Requirements (PIRs) aligned to industry crown jewels, favoring resilient adversary TTP context over ephemeral high-churn IP lists.
- **Explanation (ID)**: Intelijen ancaman bernilai bertumpu pada PIR sesuai sektor dan aset utama, mengutamakan analisis taktik/TTP jangka panjang ketimbang daftar IP sementara.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0049 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: After two separate ransomware scares at a municipal transit agency traced to the same unsegmented backup network, executives discipline the night-shift admin and archive the post-mortem PDF. How should the cybersecurity manager redesign post-incident reviews?
- **ID Stem**: Usai dua ancaman ransomware berbeda di dinas transit kota yang sama-sama berakar dari jaringan cadangan tak tersegmentasi, eksekutif memberi sanksi ke admin malam dan mengarsipkan PDF pasca-insiden. Bagaimana manajer merancang ulang tinjauan pasca-insiden?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Incident Improvement & Capital Risk Integration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Run blameless systemic reviews assigning funded owners, target dates, and capital-budget linkage. | **ID:** Jalankan tinjauan sistemik tanpa menyalahkan dengan pemilik berdana, tenggat target, dan tautan anggaran modal.
  - _Rationale EN_: Correct: Fixing underlying architectural debt (immutable isolated backups) prevents repeat incidents far better than scapegoating individuals.
  - _Rationale ID_: Benar: Memperbaiki utang arsitektur (cadangan terisolasi tak terubah) mencegah insiden berulang jauh lebih efektif daripada mencari kambing hitam.
- [   ] `opt_1`: **EN:** Shorten post-incident reports to one-page disciplinary memos filed strictly inside HR folders. | **ID:** Ringkas laporan pasca-insiden menjadi memo disiplin satu halaman yang disimpan di folder SDM.
  - _Rationale EN_: Burying root causes in HR files hides repeat systemic failures from engineering and capital oversight.
  - _Rationale ID_: Mengubur akar masalah di berkas SDM menyembunyikan kegagalan sistemik berulang dari pengawasan teknik dan anggaran.
- [   ] `opt_2`: **EN:** Require external press release approval before documenting technical backup-network lessons internally. | **ID:** Wajibkan persetujuan siaran pers luar sebelum mendokumentasikan pelajaran teknis jaringan cadangan di internal.
  - _Rationale EN_: Tying internal engineering learning to PR delays stalls urgent corrective actions on live vulnerabilities.
  - _Rationale ID_: Menunggu persetujuan PR menghambat perbaikan teknis mendesak pada kerentanan jaringan yang masih aktif.
- [   ] `opt_3`: **EN:** Skip lessons-learned sessions whenever backups eventually recover data within three business days. | **ID:** Lewati sesi pelajaran pasca-insiden kapan pun cadangan berhasil memulihkan data dalam tiga hari kerja.
  - _Rationale EN_: Near-misses often share identical root causes with future catastrophic outages and deserve full analysis.
  - _Rationale ID_: Insiden nyaris fatal kerap menyimpan akar masalah sama dengan gangguan besar mendatang sehingga wajib dianalisis.

- **Explanation (EN)**: Blameless post-incident analysis encourages honest root-cause disclosure, turning real failures and near-misses into prioritized, funded architectural upgrades tracked to verified closure.
- **Explanation (ID)**: Tinjauan tanpa menyalahkan mendorong kejujuran mengungkap akar masalah sehingga insiden nyata berubah menjadi peningkatan arsitektur berdana yang terpantau tuntas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CYBERSEC-MGR-0050 — secops_testing | L2 (Apply / conceptual)

- **EN Stem**: A national mortgage lender pays for an annual external penetration test that checks its static informational website, skips authenticated loan-underwriting APIs, and accepts developer emails stating findings are fixed without retesting. What contract requirement fixes both assurance gaps?
- **ID Stem**: Lembaga kredit perumahan nasional membayar uji penetrasi eksternal tahunan yang hanya memeriksa situs informasi statis, melewatkan API persetujuan pinjaman terautentikasi, dan menerima surel pengembang tanpa uji ulang. Persyaratan kontrak mana yang menutup kedua celah itu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: Authenticated API Testing & Retest Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Conduct tests without written rules of engagement or emergency stop contacts to boost realism. | **ID:** Lakukan uji tanpa aturan keterlibatan tertulis atau kontak henti darurat demi meningkatkan realisme.
  - _Rationale EN_: Unauthorized-style testing risks accidental outages, legal exposure, and uncontrolled data damage.
  - _Rationale ID_: Uji tanpa aturan tertulis memicu gangguan tak sengaja, risiko hukum, dan kerusakan data tak terkendali.
- [KEY] `opt_1`: **EN:** Scope authenticated loan-underwriting APIs and mandate independent retesting on critical fixes. | **ID:** Uji API pinjaman dan wajibkan uji ulang independen atas celah tinggi/kritis.
  - _Rationale EN_: Correct: Meaningful pentests target real business logic and close the loop by verifying remediations independently before claiming risk closure.
  - _Rationale ID_: Benar: Uji penetrasi bermakna menyasar logika bisnis nyata dan menutup siklus dengan verifikasi ulang independen.
- [   ] `opt_2`: **EN:** Restrict testers to automated unauthenticated homepage scans so production APIs remain unexamined. | **ID:** Batasi penguji pada pemindaian beranda otomatis tanpa login agar API produksi tak tersentuh.
  - _Rationale EN_: Unauthenticated scans miss authorization breaks (BOLA/IDOR) inside core loan workflows.
  - _Rationale ID_: Pemindaian tanpa autentikasi melewatkan celah otorisasi (BOLA/IDOR) di alur inti pinjaman.
- [   ] `opt_3`: **EN:** Accept verbal developer promises from sprint stand-ups as sufficient proof of critical patch closure. | **ID:** Terima janji lisan pengembang saat rapat sprint sebagai bukti cukup penutupan celah kritis.
  - _Rationale EN_: Unverified closure promises frequently leave partial fixes or regressed logic exploitable online.
  - _Rationale ID_: Janji penutupan tanpa uji ulang sering menyisakan perbaikan parsial yang masih dapat dieksploitasi.

- **Explanation (EN)**: Effective annual testing prioritizes high-value authenticated flows under clear rules of engagement and mandates independent retesting before closing high or critical findings for regulators and clients.
- **Explanation (ID)**: Pengujian tahunan efektif memprioritaskan alur terautentikasi bernilai tinggi di bawah aturan jelas serta mewajibkan uji ulang independen sebelum menutup temuan tinggi/kritis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

