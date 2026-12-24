# SME Offline Review Sheet — BSMR-BANK-RISK (v1.1.0)

- **Generated**: `2026-12-23T23:56:30.512Z`
- **Package Version**: `v1.1.0`
- **Package SHA-256**: `a4aaf1c87b4e78cc6ec83ee8d43bdefa5c4c9f59365684b662c391934bd6900f`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## BSMR-BANK-RISK-0001 — bank_credit_market | L2 (Apply / analytical)

- **EN Stem**: An Indonesian commercial bank reports total gross loans of Rp 40 trillion. Its non-performing portfolio comprises Kurang Lancar (Col 3) = Rp 900 billion, Diragukan (Col 4) = Rp 500 billion, and Macet (Col 5) = Rp 600 billion, while Stage 3 CKPN allowance specifically for those impaired loans totals Rp 1.2 trillion. What are the bank’s NPL Gross and NPL Net ratios?
- **ID Stem**: Sebuah bank umum di Indonesia mencatat total kredit bruto Rp 40 triliun. Portofolio kredit bermasalah terdiri atas Kurang Lancar (Kol 3) = Rp 900 miliar, Diragukan (Kol 4) = Rp 500 miliar, dan Macet (Kol 5) = Rp 600 miliar, sedangkan cadangan CKPN Stage 3 khusus kredit bermasalah tersebut sebesar Rp 1,2 triliun. Berapa rasio NPL Gross dan NPL Net bank?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Pengukuran Kualitas Aset & Rasio NPL Gross/Net | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** NPL Gross = 5.00% and NPL Net = 3.00%. | **ID:** NPL Gross = 5,00% dan NPL Net = 3,00%.
  - _Rationale EN_: Reports the CKPN ratio (1.2T / 40T = 3.00%) instead of subtracting CKPN from gross NPL before dividing.
  - _Rationale ID_: Menuliskan rasio CKPN (1,2T/40T = 3,00%) alih-alih mengurangkan CKPN dari kredit bermasalah bruto.
- [   ] `opt_1`: **EN:** NPL Gross = 5.26% and NPL Net = 2.06%. | **ID:** NPL Gross = 5,26% dan NPL Net = 2,06%.
  - _Rationale EN_: Incorrectly subtracts NPL from Total Loans in the denominator instead of using Total Gross Loans (Rp 40T).
  - _Rationale ID_: Keliru mengurangi penyebut dengan nilai NPL sehingga tidak memakai total kredit bruto Rp 40 triliun.
- [KEY] `opt_2`: **EN:** NPL Gross = 5.00% and NPL Net = 2.00%. | **ID:** NPL Gross = 5,00% dan NPL Net = 2,00%.
  - _Rationale EN_: Correct: NPL Gross = (900+500+600)/40,000 = 2,000/40,000 = 5.00%; NPL Net = (2,000 - 1,200)/40,000 = 800/40,000 = 2.00%.
  - _Rationale ID_: Benar: NPL Gross = (900+500+600)/40.000 = 5,00%; NPL Net = (2.000 - 1.200)/40.000 = 2,00%.
- [   ] `opt_3`: **EN:** NPL Gross = 2.75% and NPL Net = 1.50%. | **ID:** NPL Gross = 2,75% dan NPL Net = 1,50%.
  - _Rationale EN_: Excludes Kurang Lancar (Col 3) from NPL Gross instead of summing Collectibility 3, 4, and 5.
  - _Rationale ID_: Keliru mengeluarkan kredit Kurang Lancar (Kol 3) dari cakupan NPL Gross, padahal NPL mencakup Kol 3, 4, dan 5.

- **Explanation (EN)**: OJK classifies Collectibility 3, 4, and 5 (KL, D, M) as Non-Performing Loans. Gross NPL = 2,000B / 40,000B = 5.00%. Subtracting specific Stage 3 CKPN (1,200B) leaves 800B net unprovisioned NPL, or 2.00% NPL Net.
- **Explanation (ID)**: OJK mengelompokkan Kolektibilitas 3, 4, dan 5 sebagai NPL. NPL Gross = Rp 2 triliun / Rp 40 triliun = 5,00%. Setelah dikurangi CKPN khusus kredit bermasalah Rp 1,2 triliun, tersisa Rp 800 miliar atau NPL Net = 2,00%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0002 — bank_credit_market | L3 (Analyze / situational_judgment)

- **EN Stem**: A corporate textile borrower remains current on interest payments (0 days past due), yet internal credit monitoring flags a two-notch rating downgrade, sharp export margin collapse, and covenant breach indicating Significant Increase in Credit Risk (SICR). How must the credit risk unit classify this facility under PSAK 71?
- **ID Stem**: Seorang debitur korporasi tekstil masih membayar bunga tepat waktu (0 hari tunggakan), namun pemantauan kredit internal mencatat penurunan peringkat dua tingkat, anjloknya margin ekspor, dan pelanggaran kovenan yang menandakan Peningkatan Risiko Kredit Signifikan (SICR). Bagaimana unit risiko kredit mengklasifikasikan fasilitas ini menurut PSAK 71?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: PSAK 71 / IFRS 9 Three-Stage ECL & SICR Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep the facility in Stage 1 with 12-month ECL until arrears formally cross 90 days past due. | **ID:** Pertahankan fasilitas di Stage 1 dengan ECL 12 bulan hingga tunggakan resmi melewati 90 hari.
  - _Rationale EN_: Waiting for 90+ DPD ignores forward-looking SICR triggers and under-provisions credit deterioration.
  - _Rationale ID_: Menunggu tunggakan 90 hari mengabaikan pemicu SICR berpandangan ke depan dan membuat cadangan CKPN terlalu rendah.
- [   ] `opt_1`: **EN:** Reclassify directly into Stage 3 write-off and halt accrual interest. | **ID:** Reklasifikasi langsung ke hapus buku Stage 3 dan hentikan akrual bunga.
  - _Rationale EN_: Stage 3 applies to credit-impaired/defaulted assets, whereas a performing loan with SICR enters Stage 2.
  - _Rationale ID_: Stage 3 berlaku untuk aset yang sudah macet/impaired, sedangkan kredit lancar dengan SICR masuk Stage 2.
- [   ] `opt_2`: **EN:** Offset the borrower’s rating downgrade with general reserves without adjusting individual stage models. | **ID:** Tutup penurunan peringkat debitur memakai cadangan umum tanpa mengubah pengelompokan Stage model.
  - _Rationale EN_: PSAK 71 mandates explicit stage migration tracking and lifetime PD/LGD modeling upon SICR.
  - _Rationale ID_: PSAK 71 mewajibkan migrasi Stage secara eksplisit serta perhitungan parameter PD/LGD sepanjang umur.
- [KEY] `opt_3`: **EN:** Migrate to Stage 2 and recognize Lifetime Expected Credit Loss (ECL). | **ID:** Pindahkan ke Stage 2 dan akui Kerugian Kredit Ekspektasian Sepanjang Umur (Lifetime ECL).
  - _Rationale EN_: Correct: SICR triggers migration to Stage 2 (Lifetime ECL) even before arrears reach 90+ DPD default.
  - _Rationale ID_: Benar: Indikasi SICR memicu perpindahan ke Stage 2 (Lifetime ECL) meskipun debitur belum menunggak pembayaran.

- **Explanation (EN)**: PSAK 71 uses a forward-looking three-stage Expected Credit Loss model. A Significant Increase in Credit Risk (SICR) moves performing exposures from Stage 1 (12-month ECL) to Stage 2 (Lifetime ECL) prior to default.
- **Explanation (ID)**: PSAK 71 memakai model tiga tahap berbasis ekspektasi masa depan. Adanya Peningkatan Risiko Kredit Signifikan (SICR) memindahkan kredit ke Stage 2 (Lifetime ECL) sebelum terjadi gagal bayar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0003 — bank_credit_market | L2 (Apply / analytical)

- **EN Stem**: A defaulting corporate debtor owes Rp 50 billion in principal. Its pledged commercial warehouse holds an independent market appraisal of Rp 60 billion, but bank credit policy enforces a 35% liquidation haircut for distressed sale costs and market illiquidity. What are the adjusted collateral value and uncovered exposure?
- **ID Stem**: Seorang debitur korporasi wanprestasi memiliki baki debet pokok Rp 50 miliar. Gudang komersial yang diagunkan memiliki nilai pasar wajar independen Rp 60 miliar, namun kebijakan kredit bank menetapkan haircut likuidasi 35% untuk biaya eksekusi lelang dan risiko likuiditas. Berapa nilai agunan setelah haircut dan sisa eksposur yang tidak terjamin?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Mitigasi Risiko Kredit & Penilaian Agunan (Haircut) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Adjusted collateral = Rp 39 billion; uncovered exposure = Rp 11 billion. | **ID:** Nilai agunan terkoreksi = Rp 39 miliar; eksposur tak terjamin = Rp 11 miliar.
  - _Rationale EN_: Correct: 60B × (1 - 0.35) = Rp 39 billion; Uncovered exposure = 50B - 39B = Rp 11 billion.
  - _Rationale ID_: Benar: 60M × (1 - 0,35) = Rp 39 miliar; sisa eksposur tak terjamin = 50M - 39M = Rp 11 miliar.
- [   ] `opt_1`: **EN:** Adjusted collateral = Rp 32.5 billion; uncovered exposure = Rp 17.5 billion. | **ID:** Nilai agunan terkoreksi = Rp 32,5 miliar; eksposur tak terjamin = Rp 17,5 miliar.
  - _Rationale EN_: Applies the 35% haircut mistakenly to the Rp 50B loan principal instead of the Rp 60B appraised warehouse value.
  - _Rationale ID_: Keliru mengenakan haircut 35% pada nilai baki debet kredit Rp 50 miliar alih-alih nilai pasar agunan Rp 60 miliar.
- [   ] `opt_2`: **EN:** Adjusted collateral = Rp 60 billion; uncovered exposure = Rp 0 billion. | **ID:** Nilai agunan terkoreksi = Rp 60 miliar; eksposur tak terjamin = Rp 0 miliar.
  - _Rationale EN_: Assumes 100% gross appraisal realization during distressed foreclosure without haircut deductions.
  - _Rationale ID_: Mengasumsikan hasil lelang agunan selalu cair penuh 100% nilai pasar tanpa biaya maupun diskon likuidasi.
- [   ] `opt_3`: **EN:** Adjusted collateral = Rp 21 billion; uncovered exposure = Rp 29 billion. | **ID:** Nilai agunan terkoreksi = Rp 21 miliar; eksposur tak terjamin = Rp 29 miliar.
  - _Rationale EN_: Uses the haircut amount itself (35% × 60B = 21B) as recoverable collateral instead of (1 - 35%) × 60B.
  - _Rationale ID_: Menggunakan besarnya potongan (35% × 60M = 21M) sebagai nilai agunan, bukan sisa nilai (65% × 60M).

- **Explanation (EN)**: Conservative collateral valuation reduces appraised market value by the liquidation haircut: Rp 60B × (1 - 35%) = Rp 39B. Subtracting from the Rp 50B debt leaves Rp 11B unsecured exposure requiring CKPN.
- **Explanation (ID)**: Penilaian agunan pruden mengurangkan haircut likuidasi dari nilai pasar: Rp 60M × 65% = Rp 39M, sehingga tersisa Rp 11 miliar eksposur bersih yang wajib dicadangkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0004 — bank_credit_market | L3 (Analyze / analytical)

- **EN Stem**: An Indonesian bank holds Modal Inti (Tier 1) = Rp 8 trillion and Modal Pelengkap (Tier 2) = Rp 2 trillion (Total Modal = Rp 10 trillion). Under OJK BMPK concentration caps (25% of Tier 1 for a non-related borrower group; 10% of Total Modal for related parties), what are the two statutory ceilings?
- **ID Stem**: Sebuah bank memiliki Modal Inti (Tier 1) = Rp 8 triliun dan Modal Pelengkap (Tier 2) = Rp 2 triliun (Total Modal = Rp 10 triliun). Sesuai ketentuan batas konsentrasi BMPK OJK (25% dari Modal Inti untuk kelompok peminjam selain pihak terkait; 10% dari Total Modal untuk pihak terkait), berapa batas plafon maksimal masing-masing?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Pengendalian Risiko Konsentrasi Kredit & BMPK | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rp 2.0 trillion for a non-related borrower group and Rp 2.0 trillion for related parties. | **ID:** Rp 2,0 triliun untuk kelompok peminjam non-terkait dan Rp 2,0 triliun untuk pihak terkait.
  - _Rationale EN_: Erroneously grants related parties the 25% non-related ceiling, creating acute connected-lending risk.
  - _Rationale ID_: Menyamakan plafon pihak terkait dengan batas 25% non-terkait sehingga melanggar aturan pengendalian benturan kepentingan.
- [KEY] `opt_1`: **EN:** Rp 2.0 trillion for a non-related borrower group and Rp 1.0 trillion for related parties. | **ID:** Rp 2,0 triliun untuk kelompok peminjam non-terkait dan Rp 1,0 triliun untuk pihak terkait.
  - _Rationale EN_: Correct: Non-related group cap = 25% × Rp 8T (Tier 1) = Rp 2.0T; Related-party cap = 10% × Rp 10T (Total Modal) = Rp 1.0T.
  - _Rationale ID_: Benar: Plafon non-terkait = 25% × Rp 8T (Modal Inti) = Rp 2,0T; Plafon pihak terkait = 10% × Rp 10T (Total Modal) = Rp 1,0T.
- [   ] `opt_2`: **EN:** Rp 2.5 trillion for a non-related borrower group and Rp 0.8 trillion for related parties. | **ID:** Rp 2,5 triliun untuk kelompok peminjam non-terkait dan Rp 0,8 triliun untuk pihak terkait.
  - _Rationale EN_: Swaps the capital bases by applying 25% to Total Modal and 10% to Tier 1 Capital.
  - _Rationale ID_: Menukar dasar modal perhitungan antara 25% Total Modal dan 10% Modal Inti.
- [   ] `opt_3`: **EN:** Rp 2.5 trillion for a non-related borrower group and Rp 1.0 trillion for related parties. | **ID:** Rp 2,5 triliun untuk kelompok peminjam non-terkait dan Rp 1,0 triliun untuk pihak terkait.
  - _Rationale EN_: Uses Total Modal (Rp 10T) instead of Tier 1 Modal Inti (Rp 8T) for non-related large exposures under POJK 32/2018.
  - _Rationale ID_: Memakai Total Modal (Rp 10T) alih-alih Modal Inti (Rp 8T) untuk batas penyediaan dana pihak tidak terkait.

- **Explanation (EN)**: OJK BMPK (POJK 32/POJK.03/2018) ties single/group non-related credit ceilings strictly to higher-quality Tier 1 Capital (25% × 8T = Rp 2.0T), while tightening related-party exposures to 10% of Total Bank Capital (10% × 10T = Rp 1.0T).
- **Explanation (ID)**: Ketentuan BMPK OJK mengikat batas kredit peminjam selain pihak terkait sebesar 25% dari Modal Inti (Rp 2,0T), dan membatasi ketat eksposur pihak terkait paling tinggi 10% dari Total Modal Bank (Rp 1,0T).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0005 — bank_credit_market | L5 (Evaluate / complex_case)

- **EN Stem**: A regional developer applies for a Rp 120 billion commercial loan backed by suburban land appraised at Rp 195 billion (162% collateral coverage). However, independent cash-flow stress modeling yields a Debt Service Coverage Ratio (DSCR) of 0.82x across the next three years. What should the Risk Committee recommend?
- **ID Stem**: Sebuah pengembang daerah mengajukan kredit komersial Rp 120 miliar dengan agunan tanah senilai Rp 195 miliar (rasio agunan 162%). Namun pemodelan arus kas independen menunjukkan Debt Service Coverage Ratio (DSCR) hanya 0,82x selama tiga tahun mendatang. Apa rekomendasi paling tepat dari Komite Risiko?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Prinsip Kehati-hatian Kredit & Analisis Kelayakan 5C | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Approve at an elevated interest margin of +300 bps so higher pricing compensates for the 0.82x cash deficit. | **ID:** Setujui dengan menaikkan margin bunga +300 bps agar premi harga menutup defisit arus kas 0,82x.
  - _Rationale EN_: Raising interest rates worsens debt service burden and pushes DSCR even lower below 0.82x.
  - _Rationale ID_: Menaikkan suku bunga justru memperberat cicilan debitur sehingga rasio DSCR semakin memburuk.
- [   ] `opt_1`: **EN:** Add a junior director’s personal guarantee without adjusting loan terms. | **ID:** Tambahkan jaminan pribadi direktur tanpa mengubah jadwal pokok kredit.
  - _Rationale EN_: Personal guarantees do not fix an underlying project’s inability to generate operating cash flow.
  - _Rationale ID_: Jaminan pribadi tidak memperbaiki ketidaksanggupan arus kas proyek dalam membayar angsuran.
- [KEY] `opt_2`: **EN:** Decline or restructure facility terms until operating cash flow achieves DSCR > 1.0x. | **ID:** Tolak atau restrukturisasi fasilitas hingga arus kas operasional menghasilkan DSCR > 1,0x.
  - _Rationale EN_: Correct: Cash flow (Capacity) is the primary repayment engine; relying on land foreclosure creates workout costs and NPL buildup.
  - _Rationale ID_: Benar: Arus kas operasional (Capacity) adalah sumber pelunasan utama; mengandalkan sita tanah memicu kredit bermasalah dan beban litigasi.
- [   ] `opt_3`: **EN:** Approve the full Rp 120 billion immediately because 162% collateral coverage eliminates ultimate principal loss. | **ID:** Setujui penuh Rp 120 miliar segera karena cakupan agunan 162% meniadakan risiko kerugian pokok kredit.
  - _Rationale EN_: Illiquid land foreclosure takes years, incurs legal/carrying costs, and violates prudent cash-flow-first lending.
  - _Rationale ID_: Eksekusi lahan tidak likuid memakan waktu bertahun-tahun dan melanggar prinsip dasar pemberian kredit berbasis arus kas.

- **Explanation (EN)**: Across the 5C framework (Character, Capacity, Capital, Collateral, Condition), Capacity—measured by sustainable cash flow and DSCR > 1.0x—is paramount. Collateral serves only as a secondary buffer.
- **Explanation (ID)**: Dalam prinsip 5C, Capacity (arus kas operasional dan DSCR > 1,0x) merupakan sumber utama pembayaran kembali kredit, sedangkan agunan hanyalah jalan keluar kedua.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0006 — bank_credit_market | L2 (Apply / situational_judgment)

- **EN Stem**: Quarterly credit MIS shows Collectibility 2 (Dalam Perhatian Khusus / DPK) loans in coal-hauling contractors jumped from 4% to 9.5% of the segment over two quarters, though Collectibility 3–5 NPL remains flat at 1.8%. What proactive credit risk response should the Chief Risk Officer initiate?
- **ID Stem**: Laporan SIMR kredit triwulanan mencatat kredit Kolektibilitas 2 (Dalam Perhatian Khusus / DPK) pada segmen kontraktor angkutan batu bara melonjak dari 4% menjadi 9,5% dalam dua kuartal, meskipun NPL Kolektibilitas 3–5 masih datar di 1,8%. Respons proaktif apa yang harus dijalankan Chief Risk Officer?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Pemantauan Kualitas Kredit Dini (DPK / Kol 2) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Maintain unchanged sector expansion targets because statutory NPL remains safely under the 5% regulatory threshold. | **ID:** Pertahankan target ekspansi segmen tanpa perubahan karena rasio NPL resmi masih aman di bawah ambang batas 5%.
  - _Rationale EN_: NPL is a lagging indicator; ignoring a surging Col 2 pipeline guarantees delayed credit losses.
  - _Rationale ID_: NPL adalah indikator terlambat (lagging); mengabaikan lonjakan DPK memicu gelombang kredit macet beberapa kuartal berikutnya.
- [   ] `opt_1`: **EN:** Extend automatic 12-month grace periods to all DPK borrowers indiscriminately so accounts stay performing on paper. | **ID:** Berikan perpanjangan masa tenggang 12 bulan otomatis kepada seluruh akun DPK agar catatan tampak lancar di sistem.
  - _Rationale EN_: Blanket evergreening masks credit distress without verifying borrower viability or restructuring terms.
  - _Rationale ID_: Perpanjangan membabi buta (evergreening) menutupi penurunan kualitas debitur tanpa menguji kelayakan pemulihan usaha.
- [   ] `opt_2`: **EN:** Assign DPK monitoring solely to branch sales officers without risk oversight. | **ID:** Serahkan pemantauan DPK ke tenaga pemasaran cabang tanpa unit risiko.
  - _Rationale EN_: Sales/RM teams carry origination incentives that conflict with objective credit downgrade enforcement.
  - _Rationale ID_: Tim pemasaran memiliki konflik kepentingan target ekspansi sehingga memerlukan pengawasan independen unit manajemen risiko.
- [KEY] `opt_3`: **EN:** Tighten coal-hauling caps, review DPK cash flows, and verify Stage 2 CKPN. | **ID:** Perketat limit segmen, telaah arus kas DPK, dan uji kecukupan CKPN Stage 2.
  - _Rationale EN_: Correct: Acting on Col 2 migration prevents a sudden future cliff into Col 3–5 NPL and under-provisioned losses.
  - _Rationale ID_: Benar: Menindaklanjuti lonjakan Kol 2 mencegah lonjakan mendadak menjadi NPL Kol 3–5 serta menjaga kecukupan cadangan.

- **Explanation (EN)**: Surging Collectibility 2 (DPK) exposures warn of impending NPL migration. Effective risk governance tightens sector underwriting criteria, initiates early workout/cashflow diagnostics, and verifies forward-looking Stage 2 ECL.
- **Explanation (ID)**: Lonjakan kredit Dalam Perhatian Khusus (Kol 2) merupakan indikator peringatan dini sebelum kredit jatuh ke NPL. Bank perlu memperketat limit sektor, mengaudit arus kas debitur DPK, dan meninjau kecukupan CKPN Stage 2.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0007 — bank_credit_market | L1 (Understand / conceptual)

- **EN Stem**: A commercial bank enters an uncollateralized 5-year USD/IDR cross-currency swap with a corporate exporter. Why does Risk Management track Potential Future Exposure (PFE) and Credit Valuation Adjustment (CVA) rather than treating exposure purely as a fixed face notional?
- **ID Stem**: Sebuah bank umum menandatangani kontrak swap lintas mata uang USD/IDR 5 tahun tanpa agunan kas dengan eksportir korporasi. Mengapa Manajemen Risiko memantau Potential Future Exposure (PFE) dan Credit Valuation Adjustment (CVA) alih-alih memakai nilai nosional tetap?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel III Counterparty Credit Risk (CCR) & CVA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Because derivative exposure fluctuates bilaterally with FX/rates, and CVA prices counterparty default risk. | **ID:** Karena eksposur derivatif berfluktuasi dua arah sesuai kurs/suku bunga, dan CVA menilai risiko gagal bayar mitra.
  - _Rationale EN_: Correct: Mark-to-market positive replacement cost plus PFE measures fluctuating bilateral risk, while CVA adjusts fair value for default risk.
  - _Rationale ID_: Benar: Nilai pasar positif ditambah PFE mengukur fluktuasi eksposur derivatif, sementara CVA memperhitungkan risiko wanprestasi mitra.
- [   ] `opt_1`: **EN:** Because cross-currency swaps eliminate credit risk completely once swap notional principal exchanges at inception. | **ID:** Karena swap lintas mata uang menghapus risiko kredit sepenuhnya segera setelah pertukaran pokok awal dilakukan.
  - _Rationale EN_: Final principal re-exchange at maturity under wide FX swings creates substantial bilateral replacement risk.
  - _Rationale ID_: Pertukaran kembali pokok pada jatuh tempo di tengah gejolak kurs justru menciptakan eksposur gagal bayar yang signifikan.
- [   ] `opt_2`: **EN:** Because CVA represents the statutory corporate income tax levied on treasury foreign exchange desk profits. | **ID:** Karena CVA merupakan pajak penghasilan badan resmi atas keuntungan transaksi valas meja tresuri.
  - _Rationale EN_: CVA is a risk valuation adjustment on derivative fair value, not a corporate income tax.
  - _Rationale ID_: CVA adalah penyesuaian nilai wajar risiko kredit lawan transaksi, bukan pajak penghasilan korporasi.
- [   ] `opt_3`: **EN:** Because derivative notional value is always paid upfront in cash just like a fully funded term loan. | **ID:** Karena nilai nosional derivatif selalu dicairkan tunai penuh di awal seperti kredit investasi berjangka.
  - _Rationale EN_: Notional is a reference benchmark for cashflow calculations, whereas replacement risk depends on net mark-to-market value.
  - _Rationale ID_: Nosional hanya nilai acuan perhitungan arus kas, sementara eksposur kreditnya ditentukan oleh selisih nilai pasar bersih.

- **Explanation (EN)**: OTC derivatives expose the bank to Counterparty Credit Risk whenever the contract has positive mark-to-market value (Current Exposure + PFE). CVA incorporates the expected counterparty credit loss into fair value.
- **Explanation (ID)**: Instrumen derivatif OTC menimbulkan Counterparty Credit Risk saat nilai kontrak bernilai positif bagi bank. Perhitungan PFE dan CVA memodelkan potensi eksposur masa depan serta penyesuaian nilai wajar akibat risiko gagal bayar mitra.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0008 — bank_credit_market | L2 (Apply / analytical)

- **EN Stem**: An Indonesian foreign-exchange bank holds Total Modal = Rp 5 trillion and operates solely in USD foreign currency. At day-end, USD balance-sheet assets total Rp 2.4 trillion, USD balance-sheet liabilities total Rp 1.1 trillion, and off-balance-sheet USD forward sell obligations exceed USD forward purchase claims by Rp 0.2 trillion. What is the bank’s PDN ratio and compliance status against the 20% cap?
- **ID Stem**: Sebuah bank devisa memiliki Total Modal Rp 5 triliun dan hanya memiliki posisi valas dalam mata uang USD. Pada akhir hari, aset neraca USD tercatat Rp 2,4 triliun, liabilitas neraca USD Rp 1,1 triliun, dan rekening administratif mencatat kewajiban forward jual USD bersih Rp 0,2 triliun di atas tagihan forward beli. Berapa rasio PDN bank dan status kepatuhannya terhadap batas 20%?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Pengendalian Risiko Nilai Tukar & Posisi Devisa Neto (PDN Maks 20%) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** PDN = 30.0% (Long Rp 1.5 trillion / Rp 5 trillion), adding forward sell obligations to long exposure. | **ID:** PDN = 30,0% (Long Rp 1,5 triliun / Rp 5 triliun), karena menambahkan kewajiban jual forward ke posisi long.
  - _Rationale EN_: A net forward sell obligation offsets a long FX balance-sheet position rather than increasing it.
  - _Rationale ID_: Kewajiban jual forward bersih mengurangi posisi long neraca valas, bukan menambahkannya.
- [KEY] `opt_1`: **EN:** PDN = 22.0% (Long Rp 1.1 trillion / Rp 5 trillion), breaching the 20% regulatory ceiling. | **ID:** PDN = 22,0% (Long Rp 1,1 triliun / Rp 5 triliun), melampaui batas maksimal regulasi 20%.
  - _Rationale EN_: Correct: Net On-Balance = 2.4 - 1.1 = +1.3T; Off-Balance = -0.2T; Net PDN = 1.1T; 1.1 / 5.0 = 22.0% > 20%.
  - _Rationale ID_: Benar: Neraca bersih = 2,4 - 1,1 = +1,3T; Rekening administratif = -0,2T; PDN bersih = 1,1T; 1,1 / 5,0 = 22,0% (melampaui batas 20%).
- [   ] `opt_2`: **EN:** PDN = 26.0% (Long Rp 1.3 trillion / Rp 5 trillion), ignoring off-balance-sheet forward hedges. | **ID:** PDN = 26,0% (Long Rp 1,3 triliun / Rp 5 triliun), dengan mengabaikan posisi forward di rekening administratif.
  - _Rationale EN_: Omits off-balance-sheet FX derivatives, which are mandatory components of Indonesian PDN calculation.
  - _Rationale ID_: Mengabaikan transaksi derivatif forward pada rekening administratif yang wajib diperhitungkan dalam rumus PDN.
- [   ] `opt_3`: **EN:** PDN = 18.0% (Long Rp 0.9 trillion / Rp 5 trillion), remaining compliant inside the 20% limit. | **ID:** PDN = 18,0% (Long Rp 0,9 triliun / Rp 5 triliun), sehingga masih patuh di bawah batas 20%.
  - _Rationale EN_: Erroneously subtracts Rp 0.2T twice or miscomputes 2.4 - 1.1 as 1.1 instead of 1.3.
  - _Rationale ID_: Keliru menghitung selisih neraca atau mengurangkan kewajiban forward secara ganda sehingga tampak di bawah 20%.

- **Explanation (EN)**: PDN combines on-balance-sheet net FX position (2.4T - 1.1T = +1.3T Long) with off-balance-sheet net FX position (-0.2T Short forward), yielding +1.1T Long. Divided by Rp 5T Capital equals 22.0%, exceeding the 20% OJK cap and requiring immediate squaring.
- **Explanation (ID)**: PDN menggabungkan selisih bersih neraca valas (+1,3T Long) dengan rekening administratif (-0,2T Short forward jual), menghasilkan posisi bersih +1,1T. Dibagi Modal Rp 5T = 22,0%, melampaui batas maksimal 20% sehingga harus segera disesuaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0009 — bank_credit_market | L1 (Understand / conceptual)

- **EN Stem**: A treasury trading desk reports a 99% 1-day Value at Risk (VaR) of Rp 15 billion. During an ALCO briefing, a board member states that daily trading losses can therefore never exceed Rp 15 billion. How should the Market Risk Head clarify this metric?
- **ID Stem**: Meja tresuri melaporkan Value at Risk (VaR) 1 hari pada tingkat keyakinan 99% sebesar Rp 15 miliar. Dalam rapat ALCO, seorang pengurus menyatakan kerugian harian tidak akan pernah melebihi Rp 15 miliar. Bagaimana Kepala Risiko Pasar harus meluruskan pemahaman metrik tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel Market Risk — VaR vs Expected Shortfall (ES) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Explain that switching from 99% VaR to 95% VaR eliminates tail risk by tightening daily desk stop-loss triggers. | **ID:** Jelaskan bahwa beralih dari VaR 99% ke VaR 95% menghilangkan risiko ekor karena memperketat pemicu cut-loss harian.
  - _Rationale EN_: Lowering confidence from 99% to 95% produces a smaller VaR number that gets breached more frequently (5% of days).
  - _Rationale ID_: Menurunkan keyakinan ke 95% justru mengecilkan angka VaR dan meningkatkan frekuensi pelanggaran menjadi 5% hari.
- [   ] `opt_1`: **EN:** Note that Rp 15 billion represents cumulative annual expected profit rather than a single-day downside quantile. | **ID:** Jelaskan bahwa Rp 15 miliar adalah proyeksi laba tahunan kumulatif, bukan kuantil risiko penurunan satu hari.
  - _Rationale EN_: 1-day VaR measures potential mark-to-market downside loss over a 1-day horizon, not annual expected profit.
  - _Rationale ID_: VaR 1 hari mengukur potensi kerugian mark-to-market harian, bukan target laba tahunan.
- [KEY] `opt_2`: **EN:** VaR sets a 1% exceedance quantile without bounding tail severity, requiring Expected Shortfall. | **ID:** VaR menandai kuantil 1% tanpa membatasi keparahan ekor distribusi sehingga memerlukan Expected Shortfall.
  - _Rationale EN_: Correct: VaR is a quantile boundary, not a maximum loss cap; Expected Shortfall measures average loss beyond VaR.
  - _Rationale ID_: Benar: VaR merupakan batas kuantil probabilitas, bukan batas kerugian maksimal; keparahan di ekor distribusi diukur lewat Expected Shortfall.
- [   ] `opt_3`: **EN:** Confirm that 99% VaR guarantees statutory zero-loss protection above Rp 15 billion except during central bank holidays. | **ID:** Benarkan bahwa VaR 99% menjamin kerugian tidak pernah menembus Rp 15 miliar kecuali saat hari libur bank sentral.
  - _Rationale EN_: VaR offers no loss guarantee; extreme tail shocks can easily produce multiples of the VaR number.
  - _Rationale ID_: VaR tidak menjamin batas rugi maksimal; gejolak pasar ekstrem dapat menimbulkan rugi berkali lipat di atas nilai VaR.

- **Explanation (EN)**: A 99% 1-day VaR of Rp 15B indicates a 99% confidence that single-day losses will not exceed Rp 15B—leaving a 1% tail (~2.5 trading days/year) where losses can be far larger. Banks pair VaR with Expected Shortfall (ES) and stress scenarios.
- **Explanation (ID)**: VaR 1 hari 99% sebesar Rp 15 miliar berarti masih ada peluang 1% kerugian harian menembus Rp 15 miliar tanpa batas atas. Oleh sebab itu, bank melengkapi VaR dengan Expected Shortfall dan stress testing.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0010 — bank_credit_market | L3 (Analyze / situational_judgment)

- **EN Stem**: Over the past 250 trading days, a bank’s actual daily trading losses exceeded its 99% 1-day VaR estimate on 11 separate days (well above the 2.5 statistical expectation). Under Basel market-risk backtesting standards, what does 11 exceptions signal?
- **ID Stem**: Selama 250 hari perdagangan terakhir, kerugian aktual harian bank melampaui estimasi VaR 1 hari 99% sebanyak 11 kali (jauh di atas ekspektasi statistik 2,5 kali). Menurut standar backtesting risiko pasar Basel, apa arti 11 kali pelanggaran tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel Market Risk Backtesting Framework (Traffic Light Zones) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The model sits in the Green Zone because 11 breaches represent under 5% of total annual trading days. | **ID:** Model masih berada di Zona Hijau karena 11 pelanggaran masih di bawah 5% dari total hari perdagangan tahunan.
  - _Rationale EN_: A 99% VaR allows ~1% exceptions (0–4 Green, 5–9 Yellow), not 5%; 11 exceptions (4.4%) breaks 99% calibration.
  - _Rationale ID_: VaR 99% hanya mengizinkan sekitar 1% pelanggaran (0–4 Hijau, 5–9 Kuning); 11 kali (4,4%) membuktikan model gagal.
- [   ] `opt_1`: **EN:** The model is overly conservative and should reduce its volatility lookback window to produce smaller VaR numbers. | **ID:** Model terlalu konservatif sehingga jendela historis volatilitas perlu dipersempit agar angka VaR menjadi lebih kecil.
  - _Rationale EN_: Frequent actual losses exceeding VaR prove the model under-predicted risk, not over-predicted it.
  - _Rationale ID_: Seringnya kerugian melampaui VaR menunjukkan model meremehkan risiko, bukan terlalu konservatif.
- [   ] `opt_2`: **EN:** Replace daily backtesting with annual checks to smooth volatility. | **ID:** Ganti backtesting harian menjadi tahunan agar volatilitas tersaring.
  - _Rationale EN_: Masking daily exceptions destroys market-risk model validation integrity.
  - _Rationale ID_: Menghilangkan pengamatan pengecualian harian merusak validasi ketepatan model risiko pasar.
- [KEY] `opt_3`: **EN:** Red Zone (10+ exceptions), signaling flawed VaR and triggering capital add-ons. | **ID:** Zona Merah (10+ pelanggaran), menandakan VaR cacat dan memicu tambahan modal.
  - _Rationale EN_: Correct: 10 or more exceptions in 250 days fall into the Basel Red Zone, invalidating model reliability and raising capital multipliers.
  - _Rationale ID_: Benar: Sepuluh atau lebih pelanggaran dalam 250 hari masuk Zona Merah Basel sehingga mewajibkan perbaikan model dan penalti pengali modal.

- **Explanation (EN)**: Basel backtesting over 250 days at 99% VaR designates 0–4 exceptions as Green, 5–9 as Yellow, and >=10 as Red Zone—indicating serious model misspecification requiring remediation and higher capital charges.
- **Explanation (ID)**: Dalam kerangka backtesting Basel (250 hari pada VaR 99%), 0–4 pengecualian adalah Zona Hijau, 5–9 Zona Kuning, dan >=10 Zona Merah yang mengindikasikan kesalahan spesifikasi model serta tambahan beban modal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0011 — bank_credit_market | L2 (Apply / analytical)

- **EN Stem**: A bank treasury holds Rp 2 trillion of fixed-rate Indonesian government bonds (SBN) classified at Fair Value Through Other Comprehensive Income (FVOCI) with a portfolio Modified Duration of 4.5 years. If benchmark market yields surge uniformly by +100 bps (+1.00%), what is the approximate mark-to-market valuation decline?
- **ID Stem**: Divisi tresuri bank memegang Rp 2 triliun Surat Berharga Negara (SBN) kupon tetap pada kategori FVOCI dengan Modified Duration portofolio sebesar 4,5 tahun. Jika imbal hasil acuan pasar naik merata +100 bps (+1,00%), berapa perkiraan penurunan nilai pasar portofolio tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Interest Rate Sensitivity — Modified Duration Valuation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Approximately Rp 90 billion decline (-4.50% price change). | **ID:** Penurunan sekitar Rp 90 miliar (perubahan harga -4,50%).
  - _Rationale EN_: Correct: Delta P / P ≈ -4.5 × (+0.01) = -4.50%; -4.50% × Rp 2,000B = -Rp 90 billion.
  - _Rationale ID_: Benar: Perubahan harga ≈ -4,5 × (+1,00%) = -4,50%; -4,50% × Rp 2.000 miliar = -Rp 90 miliar.
- [   ] `opt_1`: **EN:** Approximately Rp 90 billion gain (+4.50% price increase). | **ID:** Kenaikan sekitar Rp 90 miliar (perubahan harga +4,50%).
  - _Rationale EN_: Reverses bond pricing mathematics: rising yields push fixed-rate bond prices downward, not upward.
  - _Rationale ID_: Membalik hukum harga obligasi: kenaikan yield menurunkan harga pasar obligasi berbunga tetap, bukan menaikkannya.
- [   ] `opt_2`: **EN:** Approximately Rp 20 billion decline (-1.00% matching the 100 bps yield hike). | **ID:** Penurunan sekitar Rp 20 miliar (-1,00% mengikuti besarnya kenaikan yield 100 bps).
  - _Rationale EN_: Ignores the 4.5-year Modified Duration multiplier on interest-rate sensitivity.
  - _Rationale ID_: Mengabaikan faktor pengali Modified Duration sebesar 4,5 tahun terhadap sensitivitas suku bunga.
- [   ] `opt_3`: **EN:** Approximately Rp 45 billion decline (-2.25% assuming semi-annual coupon halving). | **ID:** Penurunan sekitar Rp 45 miliar (-2,25% dengan membagi dua durasi akibat kupon semesteran).
  - _Rationale EN_: Modified Duration already incorporates coupon frequency adjustment; halving it again understates price risk by 50%.
  - _Rationale ID_: Modified Duration sudah memperhitungkan frekuensi kupon sehingga tidak perlu dibagi dua lagi.

- **Explanation (EN)**: Using first-order duration approximation, Delta Price / Price ≈ -Modified Duration × Delta Yield = -4.5 × 0.01 = -4.50%. Applied to Rp 2 trillion equals a Rp 90 billion OCI valuation decline.
- **Explanation (ID)**: Dengan pendekatan durasi orde pertama, persentase perubahan harga ≈ -Modified Duration × perubahan yield = -4,5 × 1,00% = -4,50%, sehingga portofolio Rp 2 triliun turun sekitar Rp 90 miliar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0012 — bank_credit_market | L3 (Analyze / analytical)

- **EN Stem**: In its 1-year Banking Book repricing bucket, a commercial bank holds Rate-Sensitive Assets (RSA) of Rp 12 trillion and Rate-Sensitive Liabilities (RSL) of Rp 18 trillion. Assuming parallel rate pass-through, what is the annual Net Interest Income (NII) impact if policy interest rates increase by +150 bps (+1.50%)?
- **ID Stem**: Pada kelompok repricing 1 tahun di Banking Book, bank mencatat Aset Sensitif Suku Bunga (RSA) sebesar Rp 12 triliun dan Liabilitas Sensitif Suku Bunga (RSL) sebesar Rp 18 triliun. Dengan asumsi transmisi suku bunga paralel, berapa dampak terhadap Pendapatan Bunga Bersih (NII) tahunan jika suku bunga naik +150 bps (+1,50%)?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Risiko Suku Bunga Banking Book (IRRBB) & Repricing Gap | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** NII remains completely unchanged at Rp 0 because Banking Book instruments are held at amortized cost. | **ID:** NII tidak berubah sama sekali (Rp 0) karena instrumen Banking Book dicatat pada biaya perolehan diamortisasi.
  - _Rationale EN_: Amortized cost avoids mark-to-market equity swings, not actual cash interest margin compression when deposits reprice.
  - _Rationale ID_: Pencatatan amortized cost memang tidak mengubah nilai pasar ekuitas harian, tetapi tetap menggerus arus kas NII saat bunga deposito naik.
- [KEY] `opt_1`: **EN:** NII decreases by Rp 90 billion (Negative Gap of -Rp 6 trillion × +1.50%). | **ID:** NII turun sebesar Rp 90 miliar (Gap Negatif -Rp 6 triliun × +1,50%).
  - _Rationale EN_: Correct: Gap = 12T - 18T = -Rp 6T; Delta NII = -6,000B × 0.015 = -Rp 90 billion.
  - _Rationale ID_: Benar: Gap = 12T - 18T = -Rp 6T; Perubahan NII = -6.000M × 1,50% = -Rp 90 miliar.
- [   ] `opt_2`: **EN:** NII increases by Rp 90 billion because rising policy rates automatically widen lending spreads. | **ID:** NII naik sebesar Rp 90 miliar karena kenaikan suku bunga otomatis memperlebar margin kredit.
  - _Rationale EN_: With RSL > RSA (liability-sensitive negative gap), funding costs reprice upward faster than asset yields, squeezing NII.
  - _Rationale ID_: Saat RSL melampaui RSA (gap negatif), biaya dana deposito naik lebih cepat daripada bunga kredit sehingga NII tergerus.
- [   ] `opt_3`: **EN:** NII decreases by Rp 180 billion based on total Rp 12 trillion assets repricing downward. | **ID:** NII turun sebesar Rp 180 miliar berdasarkan total aset Rp 12 triliun yang mengalami penurunan bunga.
  - _Rationale EN_: Assets earn higher rates (+12T × 1.5% = +180B), partially offsetting liability cost hikes (-18T × 1.5% = -270B).
  - _Rationale ID_: Aset tetap memperoleh tambahan bunga (+180M) yang sebagian mengimbangi lonjakan beban bunga dana (-270M).

- **Explanation (EN)**: Repricing Gap = RSA - RSL = 12T - 18T = -Rp 6 trillion (liability-sensitive). Under a +1.50% parallel rate increase, interest expense rises faster than interest income: Delta NII = -6T × 1.50% = -Rp 90 billion.
- **Explanation (ID)**: Repricing Gap = RSA - RSL = 12T - 18T = -Rp 6 triliun (sensitif liabilitas). Kenaikan bunga +1,50% menaikkan biaya dana lebih cepat daripada pendapatan bunga aset sehingga NII menyusut Rp 90 miliar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0013 — bank_credit_market | L1 (Understand / conceptual)

- **EN Stem**: An ALCO committee notices that a bank’s 1-year Net Interest Income (Delta NII) looks resilient to a +200 bps interest rate shock, yet its Economic Value of Equity (Delta EVE) drops sharply by 14% of Tier 1 capital. What explains this divergence between the two IRRBB metrics?
- **ID Stem**: Komite ALCO mendapati proyeksi NII 1 tahun bank cukup kebal terhadap kejutan kenaikan suku bunga +200 bps, namun Economic Value of Equity (Delta EVE) anjlok tajam sebesar 14% dari Modal Inti. Apa yang menjelaskan perbedaan tajam kedua metrik IRRBB tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel IRRBB Standards — Delta NII & Delta EVE | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delta EVE double-counts Stage 1 CKPN loan provisions inside Tier 1 Capital denominators. | **ID:** Delta EVE menghitung ganda cadangan CKPN Stage 1 ke dalam penyebut Modal Inti.
  - _Rationale EN_: EVE evaluates discounted future principal and interest cash flows of banking-book items against interest shocks.
  - _Rationale ID_: EVE menghitung sensitivitas nilai kini bersih arus kas aset dan liabilitas banking book terhadap perubahan suku bunga.
- [   ] `opt_1`: **EN:** Delta NII becomes legally obsolete whenever a bank holds any zero-coupon corporate bonds. | **ID:** Delta NII menjadi tidak berlaku secara hukum apabila bank memegang obligasi korporasi tanpa kupon.
  - _Rationale EN_: Regulators require both Delta NII (earnings view) and Delta EVE (economic value view) in tandem.
  - _Rationale ID_: Regulator mewajibkan bank memantau baik perspektif pendapatan jangka pendek (NII) maupun nilai ekonomis (EVE) secara berpasangan.
- [KEY] `opt_2`: **EN:** Delta NII tracks 1-year earnings; Delta EVE discounts long-dated fixed assets across full maturity. | **ID:** Delta NII mengukur laba 1 tahun; Delta EVE mendiskontokan arus kas jangka panjang hingga jatuh tempo.
  - _Rationale EN_: Correct: Long-term fixed-rate loans/bonds lose economic present value immediately under higher discount rates even if 1-year cash coupons stay steady.
  - _Rationale ID_: Benar: Kenaikan bunga langsung menekan nilai kini ekonomis aset berbunga tetap jangka panjang pada Delta EVE meski kupon tahun pertama belum berubah.
- [   ] `opt_3`: **EN:** Delta EVE measures trading-desk foreign exchange gains, whereas Delta NII measures operational fraud losses. | **ID:** Delta EVE mengukur laba valas meja tresuri, sedangkan Delta NII mengukur kerugian fraud operasional.
  - _Rationale EN_: Both Delta NII and Delta EVE measure interest-rate risk in the banking book, not FX trading or operational fraud.
  - _Rationale ID_: Baik Delta NII maupun Delta EVE sama-sama mengukur risiko suku bunga pada banking book.

- **Explanation (EN)**: OJK/Basel IRRBB standards require complementary metrics: Delta NII captures 12-month earnings sensitivity, while Delta EVE measures present-value equity changes across the entire maturity spectrum (flagging hidden long-duration mismatch).
- **Explanation (ID)**: Standar IRRBB memadukan dua sudut pandang: Delta NII untuk sensitivitas laba bunga jangka pendek dan Delta EVE untuk nilai kini ekuitas di seluruh horizon jatuh tempo.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0014 — bank_credit_market | L2 (Apply / situational_judgment)

- **EN Stem**: After sharp sovereign yield spikes generate mark-to-market losses on actively traded SBN bonds in the Trading Book, the treasury desk requests moving those loss-making securities into the Banking Book Hold-to-Collect (Amortized Cost) portfolio so unrealized losses vanish from P&L. How should Risk Governance respond?
- **ID Stem**: Setelah lonjakan imbal hasil SBN menimbulkan rugi mark-to-market pada surat berharga di Trading Book, meja tresuri meminta agar aset merugi tersebut dipindahkan ke portofolio Hold-to-Collect (Amortized Cost) Banking Book agar rugi belum terealisasi hilang dari laba rugi. Bagaimana Tata Kelola Risiko harus bersikap?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel Trading Book vs Banking Book Boundary Rules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Approve immediate transfer at original historical purchase cost without notifying Risk Oversight or OJK. | **ID:** Setujui pemindahan seketika menggunakan harga beli historis awal tanpa memberitahu pengawasan risiko maupun OJK.
  - _Rationale EN_: Hiding mark-to-market losses via unapproved reclassification breaches financial reporting and prudential governance.
  - _Rationale ID_: Menyembunyikan kerugian mark-to-market lewat reklasifikasi tak sah melanggar prinsip pelaporan keuangan dan kehati-hatian bank.
- [   ] `opt_1`: **EN:** Split the bond positions 50/50 daily between Trading and Banking Books depending on end-of-day yield direction. | **ID:** Bagi posisi obligasi 50/50 setiap hari antara Trading dan Banking Book mengikuti arah pergerakan yield harian.
  - _Rationale EN_: Daily switching undermines portfolio intent integrity and creates un-auditable capital calculations.
  - _Rationale ID_: Pemindahan harian merusak keutuhan intensi bisnis portofolio dan mengacaukan perhitungan permodalan.
- [   ] `opt_2`: **EN:** Revalue Banking Book bonds at 105% par to offset trading losses. | **ID:** Nilai ulang aset Banking Book 105% par guna menutup rugi trading.
  - _Rationale EN_: Fabricating fair-value premiums above market price violates accounting and risk standards.
  - _Rationale ID_: Menciptakan selisih nilai wajar semu di atas harga pasar melanggar standar akuntansi dan manajemen risiko.
- [KEY] `opt_3`: **EN:** Reject arbitrary book switching; uphold strict boundary policy and market-risk capital. | **ID:** Tolak pemindahan buku arbitrer; tegakkan batas portofolio dan beban modal pasar.
  - _Rationale EN_: Correct: Boundary arbitrage solely to hide mark-to-market losses violates Basel/OJK rules and PSAK 71 business-model discipline.
  - _Rationale ID_: Benar: Perpindahan portofolio sekadar menyembunyikan rugi mark-to-market melanggar aturan batas buku OJK/Basel serta model bisnis PSAK 71.

- **Explanation (EN)**: Strict Trading Book vs Banking Book boundary governance forbids reclassifying positions merely to avoid mark-to-market losses or lower regulatory capital requirements; exceptional switches require documented business-model change and supervisory oversight.
- **Explanation (ID)**: Batas antara Trading Book dan Banking Book melarang pemindahan posisi semata-mata untuk menghindari kerugian mark-to-market atau arbitrase modal; pengecualian hanya dimungkinkan jika model bisnis berubah nyata dan disetujui ketat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0015 — bank_credit_market | L5 (Evaluate / complex_case)

- **EN Stem**: An Indonesian domestic consumer-goods distributor earning 100% Rupiah revenues takes a large unhedged USD working-capital loan and pledges shares of its own parent importing group as collateral. How does a sharp 18% Rupiah depreciation illustrate Wrong-Way Risk across Credit and Market factors?
- **ID Stem**: Seorang distributor barang konsumsi domestik yang 100% pendapatannya dalam Rupiah menerima kredit modal kerja USD tanpa lindung nilai serta menjaminkan saham induk usahanya yang juga importir. Bagaimana pelemahan Rupiah sebesar 18% mencerminkan Wrong-Way Risk antara Risiko Kredit dan Risiko Pasar?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Keterkaitan Risiko Terintegrasi (Kredit & Pasar / Wrong-Way Risk) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** IDR drop swells debt burden, raises borrower PD, and cuts pledged share value together. | **ID:** Pelemahan kurs memperbesar utang, menaikkan PD, sekaligus menekan harga saham agunan.
  - _Rationale EN_: Correct: Exposure rises precisely when borrower creditworthiness and collateral value deteriorate together (Wrong-Way Risk).
  - _Rationale ID_: Benar: Nilai eksposur kredit membengkak tepat saat kemampuan bayar debitur dan nilai agunan sama-sama memburuk (Wrong-Way Risk).
- [   ] `opt_1`: **EN:** IDR depreciation reduces the bank’s credit exposure automatically because foreign-currency loans shrink in nominal USD terms. | **ID:** Depresiasi Rupiah otomatis menurunkan eksposur kredit bank karena nilai nominal pinjaman dalam USD berkurang.
  - _Rationale EN_: Nominal USD principal stays fixed while IDR-translated liability and borrower repayment burden surge 18%.
  - _Rationale ID_: Pokok pinjaman USD tetap, sedangkan beban kewajiban debitur dalam Rupiah melonjak 18%.
- [   ] `opt_2`: **EN:** Pledging parent-group shares eliminates market-credit correlation because equity valuations move independently of FX costs. | **ID:** Penjaminan saham induk usaha memutus korelasi pasar-kredit karena harga saham selalu bergerak independen dari kurs.
  - _Rationale EN_: Parent importer equity falls alongside currency-driven margin compression, exhibiting high positive default-collateral correlation.
  - _Rationale ID_: Saham grup importir justru tertekan saat kurs melemah sehingga agunan turun bersamaan dengan kenaikan risiko gagal bayar.
- [   ] `opt_3`: **EN:** Credit and Market risks remain separate inside POJK 18/2016 reporting. | **ID:** Risiko Kredit dan Pasar terpisah pada tabel laporan POJK 18/2016.
  - _Rationale EN_: Regulatory categorization never prevents real-world correlation between FX volatility and unhedged borrower default.
  - _Rationale ID_: Pengelompokan tabel regulasi tidak menghapus korelasi nyata antara gejolak nilai tukar dan gagal bayar debitur.

- **Explanation (EN)**: Wrong-Way Risk arises when credit exposure and counterparty default probability move adversely together. Unhedged FX borrowing by IDR-earning firms paired with correlated parent-stock collateral creates acute integrated credit-market loss amplification.
- **Explanation (ID)**: Wrong-Way Risk terjadi ketika besaran eksposur dan probabilitas gagal bayar memburuk bersamaan. Kredit valas tanpa hedging bagi debitur berpendapatan Rupiah dengan agunan saham grupnya memperparah kerugian gabungan kredit dan pasar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0016 — bank_liq_capital | L2 (Apply / analytical)

- **EN Stem**: An Indonesian commercial bank reports Common Equity Tier 1 (CET1) = Rp 12 trillion, Additional Tier 1 (AT1) = Rp 1 trillion, and Tier 2 Capital = Rp 2 trillion. Its Risk-Weighted Assets consist of ATMR Kredit = Rp 70 trillion, ATMR Pasar = Rp 10 trillion, and ATMR Operasional = Rp 20 trillion. What is the bank’s KPMM (CAR) ratio?
- **ID Stem**: Sebuah bank umum mencatat Modal Inti Utama (CET1) = Rp 12 triliun, Modal Inti Tambahan (AT1) = Rp 1 triliun, dan Modal Pelengkap (Tier 2) = Rp 2 triliun. Sementara itu, Aset Tertimbang Menurut Risiko terdiri atas ATMR Kredit = Rp 70 triliun, ATMR Pasar = Rp 10 triliun, dan ATMR Operasional = Rp 20 triliun. Berapa rasio KPMM (CAR) bank tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel III / KPMM Capital Adequacy Ratio Formula | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 21.43% (Total Modal Rp 15 trillion / Credit ATMR Rp 70 trillion alone). | **ID:** 21,43% (Total Modal Rp 15 triliun / ATMR Kredit Rp 70 triliun saja).
  - _Rationale EN_: Divides solely by Credit ATMR, ignoring both Market and Operational risk charges.
  - _Rationale ID_: Hanya membagi terhadap ATMR Kredit tanpa memasukkan beban risiko pasar dan risiko operasional.
- [KEY] `opt_1`: **EN:** 15.00% (Total Modal Rp 15 trillion / Total ATMR Rp 100 trillion). | **ID:** 15,00% (Total Modal Rp 15 triliun / Total ATMR Rp 100 triliun).
  - _Rationale EN_: Correct: Modal = 12+1+2 = Rp 15T; Total ATMR = 70+10+20 = Rp 100T; KPMM = 15 / 100 = 15.00%.
  - _Rationale ID_: Benar: Total Modal = 12+1+2 = Rp 15T; Total ATMR = 70+10+20 = Rp 100T; KPMM = 15 / 100 = 15,00%.
- [   ] `opt_2`: **EN:** 13.00% (Tier 1 Modal Rp 13 trillion / Total ATMR Rp 100 trillion). | **ID:** 13,00% (Modal Inti Tier 1 Rp 13 triliun / Total ATMR Rp 100 triliun).
  - _Rationale EN_: Computes Tier 1 Ratio (13.00%) rather than Total KPMM / CAR which includes Tier 2 Capital.
  - _Rationale ID_: Menghitung rasio Modal Inti Tier 1 (13,00%), bukan rasio KPMM Total yang mencakup Modal Pelengkap Tier 2.
- [   ] `opt_3`: **EN:** 18.75% (Total Modal Rp 15 trillion / Credit & Market ATMR Rp 80 trillion). | **ID:** 18,75% (Total Modal Rp 15 triliun / ATMR Kredit & Pasar Rp 80 triliun).
  - _Rationale EN_: Omits ATMR Operasional (Rp 20T) from the Basel/OJK CAR denominator.
  - _Rationale ID_: Menghilangkan komponen ATMR Operasional (Rp 20 triliun) dari penyebut perhitungan KPMM.

- **Explanation (EN)**: Under OJK KPMM / Basel III rules, Total Regulatory Capital (CET1 + AT1 + Tier 2 = Rp 15T) is divided by Total ATMR across Credit, Market, and Operational risks (70 + 10 + 20 = Rp 100T), yielding CAR = 15.00%.
- **Explanation (ID)**: Berdasarkan ketentuan KPMM OJK/Basel III, Total Modal (CET1 + AT1 + Tier 2 = Rp 15T) dibagi total ATMR Kredit, Pasar, dan Operasional (Rp 100T) menghasilkan CAR sebesar 15,00%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0017 — bank_liq_capital | L1 (Understand / conceptual)

- **EN Stem**: Following the acquisition of a regional rural bank, an acquiring bank books Rp 400 billion of accounting Goodwill on its balance sheet. When computing regulatory Common Equity Tier 1 (CET1) under OJK KPMM rules, how must Goodwill be treated?
- **ID Stem**: Setelah mengakuisisi bank perkreditan rakyat daerah, bank pengakuisisi mencatat Goodwill akuntansi sebesar Rp 400 miliar di neraca. Saat menghitung Modal Inti Utama (CET1) menurut aturan KPMM OJK, bagaimana perlakuan atas Goodwill tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel III Capital Quality & CET1 Regulatory Deductions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Reclassify Rp 400 billion as Tier 2 general loan-loss reserves up to 1.25% of Credit ATMR. | **ID:** Reklasifikasikan Rp 400 miliar sebagai cadangan umum Tier 2 hingga batas 1,25% dari ATMR Kredit.
  - _Rationale EN_: Only eligible general allowance for credit losses counts toward Tier 2 up to 1.25%, never acquisition goodwill.
  - _Rationale ID_: Batas 1,25% Tier 2 berlaku bagi cadangan umum aset produktif, bukan goodwill hasil akuisisi.
- [   ] `opt_1`: **EN:** Assign 0% risk weight in Credit ATMR without adjusting capital. | **ID:** Kenakan bobot ATMR 0% tanpa mengurangi komponen modal bank.
  - _Rationale EN_: Zero-risk weighting still leaves inflated retained equity in CET1; Basel III requires full CET1 deduction.
  - _Rationale ID_: Memberi bobot ATMR 0% tetap membuat modal CET1 menggelembung semu; Basel III mewajibkan pengurangan langsung dari CET1.
- [KEY] `opt_2`: **EN:** Deduct Rp 400 billion from CET1 since goodwill lacks loss-absorption capacity. | **ID:** Kurangkan Rp 400 miliar dari CET1 karena goodwill tidak mampu menyerap rugi.
  - _Rationale EN_: Correct: Goodwill and intangible assets are deducted directly from CET1 to preserve genuine going-concern loss-absorbing capital.
  - _Rationale ID_: Benar: Goodwill wajib menjadi faktor pengurang langsung Modal Inti Utama (CET1) agar modal benar-benar mampu menyerap kerugian.
- [   ] `opt_3`: **EN:** Include Rp 400 billion inside Additional Tier 1 capital as perpetual acquisition equity. | **ID:** Masukkan Rp 400 miliar ke dalam Modal Inti Tambahan (AT1) sebagai ekuitas akuisisi permanen.
  - _Rationale EN_: Goodwill cannot qualify as regulatory capital in any tier; it is a mandatory deduction.
  - _Rationale ID_: Goodwill bukan instrumen modal yang diakui pada tier mana pun melainkan pengurang modal.

- **Explanation (EN)**: Under Basel III and OJK KPMM capital regulations, goodwill and intangible assets are deducted directly from CET1 because they lack independent liquidation value or loss-absorption capacity under bank stress.
- **Explanation (ID)**: Sesuai aturan permodalan Basel III dan OJK, goodwill serta aset tak berwujud wajib menjadi pengurang langsung CET1 karena tidak memiliki daya serap kerugian riil saat bank mengalami tekanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0018 — bank_liq_capital | L2 (Apply / analytical)

- **EN Stem**: Under the Standardized Approach for Credit Risk, a bank holds three balance-sheet exposures: (1) Rp 100 billion in IDR Indonesian Government SBN (0% risk weight), (2) Rp 200 billion in rated corporate loans (100% risk weight), and (3) Rp 100 billion in qualifying residential mortgages (35% risk weight). What is total Credit ATMR?
- **ID Stem**: Menggunakan Pendekatan Standar Risiko Kredit, suatu bank memiliki tiga eksposur neraca: (1) Rp 100 miliar SBN Pemerintah RI berdenominasi Rupiah (bobot risiko 0%), (2) Rp 200 miliar kredit korporasi (bobot risiko 100%), dan (3) Rp 100 miliar KPR rumah tinggal memenuhi syarat (bobot risiko 35%). Berapa total ATMR Kredit?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Standardized Approach Credit Risk-Weighted Assets (ATMR) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rp 400 billion. | **ID:** Rp 400 miliar.
  - _Rationale EN_: Sums unweighted nominal principal (100+200+100) without applying regulatory risk weights.
  - _Rationale ID_: Menjumlahkan seluruh nominal eksposur bruto tanpa mengalikan bobot risiko masing-masing aset.
- [   ] `opt_1`: **EN:** Rp 335 billion. | **ID:** Rp 335 miliar.
  - _Rationale EN_: Applies a 100% risk weight to IDR sovereign government securities instead of 0%.
  - _Rationale ID_: Keliru memberi bobot risiko 100% pada SBN Pemerintah RI dalam Rupiah yang semestinya berbobot 0%.
- [   ] `opt_2`: **EN:** Rp 250 billion. | **ID:** Rp 250 miliar.
  - _Rationale EN_: Applies a 50% weight to qualifying residential mortgages instead of 35%.
  - _Rationale ID_: Mengenakan bobot 50% pada KPR memenuhi syarat alih-alih 35%.
- [KEY] `opt_3`: **EN:** Rp 235 billion. | **ID:** Rp 235 miliar.
  - _Rationale EN_: Correct: (100×0%) + (200×100%) + (100×35%) = 0 + 200 + 35 = Rp 235 billion.
  - _Rationale ID_: Benar: (100×0%) + (200×100%) + (100×35%) = 0 + 200 + 35 = Rp 235 miliar.

- **Explanation (EN)**: Credit ATMR multiplies each net exposure by its regulatory risk weight: SBN IDR (100B × 0% = 0), Corporate (200B × 100% = 200B), and Residential Mortgages (100B × 35% = 35B), totaling Rp 235 billion.
- **Explanation (ID)**: ATMR Kredit mengalikan nilai eksposur dengan bobot risikonya: SBN Rupiah (100M × 0% = 0), Korporasi (200M × 100% = 200M), dan KPR memenuhi syarat (100M × 35% = 35M), total Rp 235 miliar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0019 — bank_liq_capital | L3 (Analyze / situational_judgment)

- **EN Stem**: An OJK supervisory review lowers a mid-sized bank’s Composite Risk Profile rating from Grade 2 to Grade 3 due to rising operational and credit vulnerabilities. Under OJK KPMM regulations, the minimum base CAR floor shifts from 9%–<10% upward to 10%–<11%, plus an existing 2.5% Capital Conservation Buffer (CCB). The bank currently operates at 12.2% CAR and proposes a 60% cash dividend payout. What should Risk Management advise?
- **ID Stem**: Evaluasi OJK menurunkan peringkat Profil Risiko bank menengah dari Peringkat 2 menjadi Peringkat 3 akibat meningkatnya kerentanan kredit dan operasional. Sesuai aturan KPMM OJK, batas dasar CAR minimum naik dari 9%–<10% menjadi 10%–<11%, ditambah Capital Conservation Buffer (CCB) 2,5%. Saat ini CAR bank berada di 12,2% dan direksi mengusulkan pembagian dividen tunai 60%. Apa saran Manajemen Risiko?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: KPMM Berbasis Profil Risiko & Pembatasan Distribusi Modal | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Restrict dividends and retain earnings because 12.2% CAR enters the minimum-plus-CCB buffer band. | **ID:** Tahan dividen dan perkuat laba ditahan karena CAR 12,2% masuk ke zona penyangga wajib minimum plus CCB 2,5%.
  - _Rationale EN_: Correct: Falling below the base floor plus 2.5% CCB activates mandatory capital conservation limits restricting dividends.
  - _Rationale ID_: Benar: Ketika CAR berada di bawah batas dasar ditambah CCB 2,5%, pembatasan distribusi dividen berlaku demi pemulihan permodalan.
- [   ] `opt_1`: **EN:** Approve the 60% dividend payout because 12.2% still exceeds the absolute 8% Basel Pillar 1 baseline. | **ID:** Setujui pembagian dividen 60% karena rasio 12,2% masih melampaui ambang batas dasar 8% Pilar 1 Basel.
  - _Rationale EN_: OJK enforces higher risk-profile-adjusted floors (10%–<11% for Grade 3) plus CCB, making 8% insufficient.
  - _Rationale ID_: OJK mewajibkan CAR sesuai profil risiko (10%–<11% untuk Peringkat 3) ditambah CCB, bukan sekadar 8%.
- [   ] `opt_2`: **EN:** Issue short-term 6-month money market deposits to lift Tier 1 equity above 14% prior to dividend payout. | **ID:** Terbitkan deposito pasar uang 6 bulan guna mendongkrak modal inti Tier 1 di atas 14% sebelum dividen dibagikan.
  - _Rationale EN_: Short-term deposits are liabilities, not loss-absorbing regulatory capital.
  - _Rationale ID_: Deposito jangka pendek merupakan kewajiban dana pihak ketiga, bukan instrumen modal bank.
- [   ] `opt_3`: **EN:** Request an exemption waiving the 2.5% Capital Conservation Buffer whenever Risk Profile reaches Grade 3. | **ID:** Ajukan pengecualian penghapusan kewajiban Capital Conservation Buffer 2,5% khusus ketika Profil Risiko turun ke Peringkat 3.
  - _Rationale EN_: Deteriorating risk profiles heighten the need for capital buffers rather than justifying buffer waivers.
  - _Rationale ID_: Penurunan profil risiko justru menuntut penguatan bantalan modal, bukan penghapusan buffer.

- **Explanation (EN)**: OJK KPMM links minimum capital directly to Risk Profile ratings (Grade 3 requires 10%–<11%) plus applicable buffers such as the 2.5% CCB. Operating inside the buffer band triggers automatic dividend payout restrictions to preserve CET1.
- **Explanation (ID)**: Ketentuan KPMM OJK mensyaratkan CAR minimum sesuai Profil Risiko (Peringkat 3: 10%–<11%) ditambah buffer seperti CCB 2,5%. Penurunan CAR masuk ke zona buffer mewajibkan pembatasan dividen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0020 — bank_liq_capital | L1 (Understand / conceptual)

- **EN Stem**: Under OJK’s adoption of Basel III Operational Risk capital standards replacing legacy Basic Indicator and AMA methods, why does maintaining an accurate multi-year Operational Loss Event Database directly influence a large bank’s Operational ATMR?
- **ID Stem**: Dalam penerapan standar modal Risiko Operasional Basel III oleh OJK yang menggantikan pendekatan lama BIA dan AMA, mengapa pemeliharaan basis data kejadian kerugian operasional (Loss Event Database) multi-tahun berdampak langsung pada ATMR Operasional bank besar?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel III Operational Risk Standardized Approach (BIC & ILM) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Because internal loss records allow large banks to build proprietary black-box AMA models overriding OJK parameters. | **ID:** Karena catatan kerugian internal memberi hak bank membangun model AMA mandiri yang menggantikan parameter OJK.
  - _Rationale EN_: Basel III retired the Advanced Measurement Approach (AMA) precisely to improve cross-bank comparability under the Standardized Approach.
  - _Rationale ID_: Basel III justru menghapus pendekatan AMA untuk menggantikannya dengan Pendekatan Standar yang lebih terkomparasi.
- [KEY] `opt_1`: **EN:** The Standardized Approach combines BIC with a loss-history ILM multiplier. | **ID:** Pendekatan Standar memadukan BIC dengan pengali histori kerugian ILM.
  - _Rationale EN_: Correct: The Basel III Standardized Approach incorporates historical internal operational losses through the Internal Loss Multiplier (ILM).
  - _Rationale ID_: Benar: Pendekatan Standar Basel III menggunakan komponen pendapatan/bisnis (BIC) serta pengali kerugian internal historis (ILM).
- [   ] `opt_2`: **EN:** Because every logged operational loss event automatically reduces Tier 2 capital without affecting ATMR denominators. | **ID:** Karena setiap kejadian kerugian operasional otomatis mengurangi Modal Tier 2 tanpa mengubah penyebut ATMR.
  - _Rationale EN_: Operational losses hit P&L/retained earnings (CET1) when incurred and also feed forward-looking ATMR Operasional calibration via ILM.
  - _Rationale ID_: Kerugian operasional membebani laba rugi serta memengaruhi besaran ATMR Operasional melalui ILM.
- [   ] `opt_3`: **EN:** Zero-loss banks qualify for automatic 0% Operational ATMR exemption. | **ID:** Bank dengan nol kerugian mendapat pembebasan ATMR Operasional 0%.
  - _Rationale EN_: Even banks with minimal historical losses carry non-zero BIC capital requirements based on business volume.
  - _Rationale ID_: Sekalipun histori kerugian rendah, komponen Business Indicator tetap menghasilkan beban modal minimum.

- **Explanation (EN)**: Basel III / OJK Operational Risk rules unify capital calculation under a Standardized Approach using the financial-statement Business Indicator Component (BIC) adjusted by an Internal Loss Multiplier (ILM) derived from multi-year loss data.
- **Explanation (ID)**: Standar Risiko Operasional Basel III / OJK menyatukan metode menjadi Pendekatan Standar berbasis Business Indicator Component (BIC) yang dikalikan Internal Loss Multiplier (ILM) dari data kerugian historis bank.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0021 — bank_liq_capital | L2 (Apply / analytical)

- **EN Stem**: An Indonesian bank’s 30-day LCR liquidity position contains Level 1 HQLA (cash, BI reserve placements, SBN) = Rp 24 trillion (0% haircut) and Level 2A HQLA (high-grade corporate bonds) = Rp 10 trillion (15% haircut). Stressed 30-day Gross Cash Outflows equal Rp 35 trillion and eligible Cash Inflows equal Rp 10 trillion. What is the bank’s LCR?
- **ID Stem**: Posisi likuiditas LCR 30 hari sebuah bank terdiri atas HQLA Level 1 (kas, giro BI, SBN) = Rp 24 triliun (haircut 0%) dan HQLA Level 2A (obligasi korporasi peringkat tinggi) = Rp 10 triliun (haircut 15%). Proyeksi Arus Kas Keluar Bruto 30 hari kondisi stres sebesar Rp 35 triliun dan Arus Kas Masuk yang memenuhi syarat sebesar Rp 10 triliun. Berapa rasio LCR bank tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel III Liquidity Coverage Ratio (LCR) & HQLA Haircuts | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 92.9% (Adjusted HQLA Rp 32.5 trillion / Gross Outflows Rp 35 trillion). | **ID:** 92,9% (HQLA Terkoreksi Rp 32,5 triliun / Arus Kas Keluar Bruto Rp 35 triliun).
  - _Rationale EN_: Divides by Gross Outflows (Rp 35T) without deducting eligible Cash Inflows (Rp 10T).
  - _Rationale ID_: Membagi dengan Arus Kas Keluar Bruto tanpa mengurangkan arus kas masuk yang diakui (Rp 10T).
- [   ] `opt_1`: **EN:** 116.0% (applying a 50% haircut to Level 2A HQLA = Rp 29 trillion / Rp 25 trillion). | **ID:** 116,0% (mengenakan haircut 50% pada HQLA Level 2A = Rp 29 triliun / Rp 25 triliun).
  - _Rationale EN_: Applies the Level 2B equity/lower-grade haircut (50%) instead of the Level 2A haircut (15%).
  - _Rationale ID_: Menggunakan tarif haircut Level 2B (50%) alih-alih tarif resmi Level 2A sebesar 15%.
- [KEY] `opt_2`: **EN:** 130.0% (Adjusted HQLA Rp 32.5 trillion / Net Cash Outflows Rp 25 trillion). | **ID:** 130,0% (HQLA Terkoreksi Rp 32,5 triliun / Arus Kas Keluar Bersih Rp 25 triliun).
  - _Rationale EN_: Correct: HQLA = 24 + 0.85×10 = 32.5T; Net Outflows = 35 - 10 = 25T; LCR = 32.5 / 25 = 130.0%.
  - _Rationale ID_: Benar: HQLA = 24 + (0,85×10) = 32,5T; Arus Kas Keluar Bersih = 35 - 10 = 25T; LCR = 32,5 / 25 = 130,0%.
- [   ] `opt_3`: **EN:** 136.0% (Unadjusted HQLA Rp 34 trillion / Net Cash Outflows Rp 25 trillion). | **ID:** 136,0% (HQLA Bruto Rp 34 triliun / Arus Kas Keluar Bersih Rp 25 triliun).
  - _Rationale EN_: Forgets to apply the mandatory 15% regulatory haircut onto Level 2A assets.
  - _Rationale ID_: Lupa mengenakan potongan haircut wajib 15% atas aset HQLA Level 2A.

- **Explanation (EN)**: LCR requires Adjusted HQLA >= 100% of 30-day Net Cash Outflows. Level 2A assets take a 15% haircut (10 × 0.85 = 8.5T), giving total HQLA = 32.5T (Level 2 share = 26.2% <= 40% cap). Net Outflows = 35 - 10 = 25T, so LCR = 32.5 / 25 = 130.0%.
- **Explanation (ID)**: Perhitungan LCR mengalikan aset HQLA Level 2A dengan faktor 85% (haircut 15%) menjadi Rp 8,5T sehingga total HQLA = Rp 32,5T. Arus kas keluar bersih = 35 - 10 = Rp 25T, menghasilkan LCR = 32,5 / 25 = 130,0% (patuh >= 100%).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0022 — bank_liq_capital | L3 (Analyze / analytical)

- **EN Stem**: A wholesale-oriented bank holds HQLA of Rp 6 trillion. Over the next 30 stressed days, Total Gross Cash Outflows equal Rp 20 trillion, while scheduled contractual Cash Inflows equal Rp 18 trillion. Applying the regulatory 75% inflow cap, what is the bank’s actual LCR?
- **ID Stem**: Sebuah bank berorientasi korporasi memiliki HQLA sebesar Rp 6 triliun. Dalam 30 hari kondisi stres, Total Arus Kas Keluar Bruto tercatat Rp 20 triliun, sedangkan jadwal Arus Kas Masuk kontraktual sebesar Rp 18 triliun. Dengan menerapkan batas maksimal pengakuan arus kas masuk 75%, berapa rasio LCR aktual bank tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel III LCR — 75% Cash Inflow Cap Rule | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 300.0% (uncapped inflows = Rp 18 trillion; Net Cash Outflows = Rp 2 trillion). | **ID:** 300,0% (arus kas masuk penuh Rp 18 triliun; Arus Kas Keluar Bersih = Rp 2 triliun).
  - _Rationale EN_: Ignores the mandatory 75% inflow cap, vastly overstating true LCR liquidity resilience.
  - _Rationale ID_: Mengabaikan batas maksimal pengakuan kas masuk 75% sehingga rasio LCR tampak melambung semu.
- [   ] `opt_1`: **EN:** 100.0% (capped inflows = Rp 14 trillion; Net Cash Outflows = Rp 6 trillion). | **ID:** 100,0% (arus kas masuk dibatasi Rp 14 triliun; Arus Kas Keluar Bersih = Rp 6 triliun).
  - _Rationale EN_: Applies a 70% cap (14T) instead of the Basel/OJK 75% inflow cap (15T).
  - _Rationale ID_: Menggunakan batas 70% alih-alih aturan resmi 75% dari total arus kas keluar bruto.
- [   ] `opt_2`: **EN:** 30.0% (ignoring all scheduled inflows because wholesale repayments turn zero under stress). | **ID:** 30,0% (mengabaikan seluruh arus kas masuk karena pembayaran debitur dianggap nol saat stres).
  - _Rationale EN_: LCR permits counting contractual inflows up to 75% of gross outflows rather than zeroing them completely.
  - _Rationale ID_: Aturan LCR tetap mengakui arus kas masuk kontraktual hingga batas maksimal 75% dari arus keluar bruto.
- [KEY] `opt_3`: **EN:** 120.0% (capped inflows = Rp 15 trillion; Net Cash Outflows = Rp 5 trillion). | **ID:** 120,0% (arus kas masuk dibatasi Rp 15 triliun; Arus Kas Keluar Bersih = Rp 5 triliun).
  - _Rationale EN_: Correct: Capped inflows = min(18, 0.75×20) = Rp 15T; Net Outflows = 20 - 15 = Rp 5T; LCR = 6 / 5 = 120.0%.
  - _Rationale ID_: Benar: Arus kas masuk maksimal = min(18, 75%×20) = Rp 15T; Arus Keluar Bersih = 20 - 15 = Rp 5T; LCR = 6 / 5 = 120,0%.

- **Explanation (EN)**: Because counterparties may delay repayments during systemic crises, LCR caps recognized Cash Inflows at 75% of Gross Outflows (0.75 × 20T = 15T). Minimum Net Cash Outflows therefore equal 20 - 15 = Rp 5T, yielding LCR = 6 / 5 = 120.0%.
- **Explanation (ID)**: Guna mencegah ketergantungan penuh pada janji pelunasan pihak lain saat krisis, LCR membatasi pengakuan arus kas masuk maksimal 75% dari arus keluar bruto (75% × 20T = 15T). Arus kas keluar bersih minimal 20 - 15 = Rp 5T sehingga LCR = 6 / 5 = 120,0%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0023 — bank_liq_capital | L2 (Apply / analytical)

- **EN Stem**: An Indonesian bank calculates its 1-year structural funding metrics as follows: Regulatory Capital + >1-year wholesale debt + sticky retail deposits yield weighted Available Stable Funding (ASF) of Rp 92 trillion, while illiquid long-term corporate loans + fixed assets require Required Stable Funding (RSF) of Rp 100 trillion. What is the bank’s NSFR and required strategic remediation?
- **ID Stem**: Sebuah bank menghitung rasio pendanaan stabil 1 tahun sebagai berikut: Modal + utang grosir >1 tahun + simpanan ritel stabil menghasilkan Available Stable Funding (ASF) tertimbang Rp 92 triliun, sedangkan kredit korporasi jangka panjang dan aset tetap membutuhkan Required Stable Funding (RSF) sebesar Rp 100 triliun. Berapa rasio NSFR dan langkah pembenahan yang diperlukan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel III Net Stable Funding Ratio (NSFR) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** NSFR = 92.0% (< 100%), needing longer-tenor debt, core retail CASA, or shorter assets. | **ID:** NSFR = 92,0% (< 100%), menuntut dana jangka panjang, CASA inti, atau tenor pendek.
  - _Rationale EN_: Correct: NSFR = 92 / 100 = 92.0% (< 100% floor), signaling excessive reliance on unstable short-term funding for long-term loans.
  - _Rationale ID_: Benar: NSFR = 92 / 100 = 92,0% (< batas minimal 100%), menunjukkan ketimpangan pendanaan jangka pendek untuk kredit jangka panjang.
- [   ] `opt_1`: **EN:** NSFR = 108.7% (compliant > 100%), allowing further expansion of 1-month interbank borrowing to fund 10-year infrastructure loans. | **ID:** NSFR = 108,7% (patuh > 100%), sehingga bank bebas menambah pinjaman pasar uang 1 bulan untuk membiayai kredit infrastruktur 10 tahun.
  - _Rationale EN_: Inverts RSF/ASF (100/92 = 108.7%) and recommends worsening the exact maturity mismatch NSFR forbids.
  - _Rationale ID_: Membalik rumus menjadi RSF/ASF dan justru memperparah ketimpangan tenor yang dilarang NSFR.
- [   ] `opt_2`: **EN:** NSFR = 92.0%, which automatically passes provided the bank maintains 30-day LCR above 105%. | **ID:** NSFR = 92,0%, yang otomatis dinyatakan patuh selama rasio LCR 30 hari tetap di atas 105%.
  - _Rationale EN_: LCR and NSFR are independent mandatory minimums (>=100% each); high 30-day LCR does not waive a 1-year NSFR breach.
  - _Rationale ID_: LCR dan NSFR merupakan dua batas minimal wajib yang terpisah (>=100% masing-masing); LCR tinggi tidak membebaskan kewajiban NSFR.
- [   ] `opt_3`: **EN:** NSFR = 92.0%, remediated immediately by converting 3-year time deposits into overnight interbank call money. | **ID:** NSFR = 92,0%, yang langsung membaik bila bank menukar deposito 3 tahun menjadi pinjaman call money antarbank semalam.
  - _Rationale EN_: Overnight interbank funding carries a 0% ASF factor, lowering NSFR even further below 92%.
  - _Rationale ID_: Pinjaman antarbank semalam berbobot ASF 0%, sehingga justru menjatuhkan NSFR lebih jauh.

- **Explanation (EN)**: NSFR = ASF / RSF = 92 / 100 = 92.0%, breaching the 100% Basel III / OJK minimum. To close the Rp 8 trillion ASF gap, the bank must grow stable retail deposits, issue >=1-year senior bonds/capital, or moderate long-dated illiquid credit.
- **Explanation (ID)**: NSFR = ASF / RSF = 92 / 100 = 92,0%, di bawah ketentuan minimal 100%. Bank harus menutup defisit Rp 8 triliun ASF melalui penghimpunan dana ritel stabil, penerbitan obligasi >=1 tahun, atau penataan ulang tenor aset.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0024 — bank_liq_capital | L1 (Understand / conceptual)

- **EN Stem**: A treasury desk satisfies a 115% 30-day LCR by parking proceeds from 35-day corporate money-market borrowings into BI liquidity facilities, just outside the 30-day LCR outflow window. Why do OJK and Basel III enforce NSFR alongside LCR?
- **ID Stem**: Sebuah meja tresuri mencatat LCR 30 hari sebesar 115% dengan memarkir dana pinjaman pasar uang korporasi bertenor 35 hari ke instrumen likuiditas BI—tepat di luar jendela 30 hari LCR. Mengapa OJK dan Basel III tetap mewajibkan NSFR berdampingan dengan LCR?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel III Liquidity Architecture (LCR + NSFR) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** NSFR measures intraday BI-RTGS payment queue bottlenecks occurring within a single 8-hour business day. | **ID:** NSFR mengukur antrean penyelesaian pembayaran BI-RTGS secara intraday dalam satu hari kerja 8 jam.
  - _Rationale EN_: NSFR uses a 1-year structural horizon, whereas intraday payment monitoring tracks same-day settlement buffers.
  - _Rationale ID_: NSFR mengukur keseimbangan pendanaan struktural 1 tahun, bukan antrean transaksi harian BI-RTGS.
- [KEY] `opt_1`: **EN:** NSFR blocks 31–365 day cliff-risk arbitrage and aligns funding with long assets. | **ID:** NSFR menutup celah jatuh tempo 31–365 hari dan menyelaraskan pendanaan aset.
  - _Rationale EN_: Correct: Without NSFR, banks could inflate 30-day LCR using 35-day wholesale debt that collapses right after Day 30.
  - _Rationale ID_: Benar: Tanpa NSFR, bank dapat mengakali LCR dengan utang jangka 35 hari yang menciptakan risiko gagal gulir tepat setelah hari ke-30.
- [   ] `opt_2`: **EN:** NSFR replaces credit capital charges once NSFR exceeds 120%. | **ID:** NSFR menggantikan modal risiko kredit jika NSFR melampaui 120%.
  - _Rationale EN_: Liquidity ratios (LCR/NSFR) never substitute for solvency capital (CAR/ATMR).
  - _Rationale ID_: Rasio likuiditas tidak pernah menggantikan kewajiban kecukupan modal KPMM/ATMR.
- [   ] `opt_3`: **EN:** NSFR restricts only foreign-currency cash outflows while leaving Rupiah funding unconstrained. | **ID:** NSFR hanya membatasi arus keluar valuta asing dan membebaskan struktur pendanaan Rupiah sepenuhnya.
  - _Rationale EN_: NSFR applies across the entire consolidated Rupiah and foreign-currency balance sheet.
  - _Rationale ID_: NSFR berlaku menyeluruh atas seluruh neraca konsolidasi bank baik Rupiah maupun valas.

- **Explanation (EN)**: LCR and NSFR reinforce one another: LCR enforces an immediate 30-day HQLA survival buffer, while NSFR prevents rolling 35-day wholesale liabilities from backing multi-year illiquid loan books.
- **Explanation (ID)**: LCR dan NSFR saling melengkapi: LCR menjamin ketahanan kas 30 hari kondisi stres, sedangkan NSFR mencegah ketergantungan pada utang jangka pendek 35 hari untuk membiayai aset kredit jangka panjang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0025 — bank_liq_capital | L3 (Analyze / situational_judgment)

- **EN Stem**: A regional bank’s Loan-to-Deposit Ratio (LDR) stands comfortably at 84%, within target intermediation bounds. However, a funding audit reveals that the top 8 institutional SOE/municipal depositors hold 48% of total Third-Party Funds (DPK) in callable 1-month deposits. Which liquidity risk metric and mitigation should ALCO prioritize?
- **ID Stem**: Rasio LDR sebuah bank daerah berada nyaman di 84%, tepat dalam rentang target intermediasi. Namun audit pendanaan mengungkap bahwa 8 deposan institusi BUMN/pemda teratas menguasai 48% total Dana Pihak Ketiga (DPK) dalam deposito 1 bulan yang mudah ditarik. Risiko dan mitigasi apa yang harus diprioritaskan ALCO?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Pengendalian Konsentrasi Pendanaan & Risiko Likuiditas | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Eliminate secondary SBN liquidity reserves because institutional depositors rarely withdraw during fiscal year-end. | **ID:** Kurangi cadangan obligasi SBN sekunder karena nasabah institusi jarang menarik dana pada akhir tahun anggaran.
  - _Rationale EN_: Municipal and SOE depositors routinely draw down large balances simultaneously at fiscal year-end or rate shifts.
  - _Rationale ID_: Nasabah pemerintah/BUMN justru sering menarik dana besar secara bersamaan menjelang akhir tahun anggaran.
- [   ] `opt_1`: **EN:** Report only aggregate monthly LDR to the Board. | **ID:** Laporkan hanya LDR agregat bulanan kepada Direksi.
  - _Rationale EN_: Hiding single-depositor concentration from ALCO/Board violates Pillar 3 MIS risk transparency.
  - _Rationale ID_: Menyembunyikan risiko konsentrasi deposan dari Direksi melanggar kecukupan SIMR Manajemen Risiko.
- [KEY] `opt_2`: **EN:** Enforce Top-10 depositor limits, stressed run-off weights, and retail CASA growth. | **ID:** Terapkan limit Top-10 deposan, bobot penarikan stres tinggi, dan perluasan CASA ritel.
  - _Rationale EN_: Correct: Concentrated institutional deposits behave like volatile wholesale funds under stress and require strict limits and diversification.
  - _Rationale ID_: Benar: Dana institusi terpusat memiliki risiko penarikan serentak yang tinggi sehingga perlu pembatasan konsentrasi serta perluasan CASA ritel.
- [   ] `opt_3`: **EN:** Accelerate long-term infrastructure lending because an 84% LDR proves ample unused funding capacity. | **ID:** Percepat penyaluran kredit infrastruktur jangka panjang karena LDR 84% membuktikan ruang pendanaan masih longgar.
  - _Rationale EN_: Funding long-term illiquid assets using concentrated 1-month institutional deposits worsens run-off vulnerability.
  - _Rationale ID_: Membiayai kredit jangka panjang dari deposito institusi 1 bulan yang terpusat justru memperbesar risiko krisis likuiditas.

- **Explanation (EN)**: Headline LDR ignores liability granularity. When a handful of institutional depositors comprise nearly half of DPK, ALCO must enforce depositor concentration limits, realistic run-off haircuts, and retail CASA diversification.
- **Explanation (ID)**: Rasio LDR agregat tidak menunjukkan sebaran sumber dana. Ketika segelintir deposan besar menguasai hampir separuh DPK, ALCO wajib menerapkan limit konsentrasi deposan dan memperluas basis dana ritel CASA.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0026 — bank_liq_capital | L5 (Evaluate / complex_case)

- **EN Stem**: A bank’s annual liquidity stress test assumes retail deposit outflows of 15% over two weeks while simultaneously assuming 100% of corporate bonds liquidate at zero discount in one day and interbank credit lines remain fully open. Why must Risk Governance reject this stress model?
- **ID Stem**: Uji ketahanan likuiditas tahunan sebuah bank mengasumsikan penarikan dana ritel 15% dalam dua minggu, namun di saat yang sama mengasumsikan 100% obligasi korporasi dapat dicairkan dalam sehari tanpa diskon harga dan fasilitas kredit antarbank tetap terbuka penuh. Mengapa Tata Kelola Risiko wajib menolak model uji stres ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Uji Ketahanan Likuiditas (Liquidity Stress Testing) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It overstates retail deposit run-off severity because insured LPS retail deposits can never exit a commercial bank. | **ID:** Model terlalu membesar-besarkan penarikan dana ritel karena simpanan yang dijamin LPS tidak mungkin keluar dari bank.
  - _Rationale EN_: Even insured depositors withdraw rapidly during confidence shocks, and stress tests intentionally test severe tails.
  - _Rationale ID_: Nasabah ritel tetap dapat memindahkan dana secara digital saat terjadi krisis kepercayaan, dan uji stres memang menguji skenario berat.
- [   ] `opt_1`: **EN:** It violates accounting rules by mixing corporate bond liquidity assumptions with retail liability behavioral models. | **ID:** Model melanggar aturan akuntansi karena mencampur asumsi likuiditas obligasi dengan perilaku simpanan ritel.
  - _Rationale EN_: Integrated ALM stress testing explicitly models assets and liabilities simultaneously.
  - _Rationale ID_: Uji stres likuiditas terintegrasi memang harus memodelkan sisi aset dan liabilitas secara serentak.
- [   ] `opt_2`: **EN:** It omits the 20% PDN foreign-exchange trading ratio inside the domestic Rupiah retail deposit calculation. | **ID:** Model melewatkan rasio PDN 20% transaksi valas dalam perhitungan penarikan deposito Rupiah domestik.
  - _Rationale EN_: The core flaw is assuming frictionless asset sales and open interbank lines during stress, not Rupiah PDN.
  - _Rationale ID_: Kelemahan utama skenario ini adalah asumsi pencairan aset tanpa diskon dan akses antarbank terbuka penuh saat krisis.
- [KEY] `opt_3`: **EN:** It omits joint deposit-run and repo-freeze haircuts, inflating survival horizons under severe liquidity stress. | **ID:** Model mengabaikan korelasi penarikan DPK dan diskon aset pasar, sehingga proyeksi ketahanan tampak optimistis semu.
  - _Rationale EN_: Correct: Combined stress scenarios must model distressed liquidation haircuts and curtailed wholesale credit lines alongside deposit runs.
  - _Rationale ID_: Benar: Skenario stres gabungan wajib memperhitungkan diskon pencairan aset serta penutupan jalur antarbank saat terjadi penarikan dana.

- **Explanation (EN)**: Effective liquidity stress testing captures combined idiosyncratic and market-wide shocks: accelerated deposit outflows, credit-line drawdowns, interbank market contraction, and steep market haircuts on non-sovereign securities.
- **Explanation (ID)**: Uji ketahanan likuiditas yang kredibel menggabungkan guncangan spesifik bank dan guncangan pasar: percepatan penarikan DPK, penarikan kelonggaran kredit, penyusutan pasar uang antarbank, serta diskon likuidasi surat berharga.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0027 — bank_liq_capital | L2 (Apply / situational_judgment)

- **EN Stem**: Over five business days, a bank’s daily LCR slides from 124% to 107% (breaching its internal 110% Amber EWI threshold) while interbank overnight borrowing spreads widen +75 bps. Which action demonstrates disciplined Contingency Funding Plan (CFP) execution?
- **ID Stem**: Dalam lima hari kerja, rasio LCR harian bank turun dari 124% menjadi 107% (menembus ambang batas peringatan dini Amber internal 110%) disertai pelebaran spread pinjaman antarbank semalam sebesar +75 bps. Tindakan mana yang mencerminkan eksekusi Contingency Funding Plan (CFP) yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Rencana Pendanaan Darurat (CFP) & Indikator Peringatan Dini | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Activate CFP Amber ALCO, ready SBN repo lines, and curb uncommitted outflows. | **ID:** Aktifkan ALCO status Amber CFP, siapkan repo SBN, dan kendalikan penarikan baru.
  - _Rationale EN_: Correct: Pre-emptive CFP activation at Amber EWI secures funding buffers well before LCR falls under 100%.
  - _Rationale ID_: Benar: Aktivasi CFP pada pemicu Amber mengamankan likuiditas melalui kesiapan repo SBN dan pengendalian arus keluar sebelum LCR turun di bawah 100%.
- [   ] `opt_1`: **EN:** Delay CFP convening until actual LCR drops below 90% so treasury avoids alarming Board members prematurely. | **ID:** Tunda rapat CFP hingga LCR aktual turun di bawah 90% agar direksi dan komisaris tidak cemas terlalu dini.
  - _Rationale EN_: Waiting until regulatory breach (90%) forces fire-sale asset liquidation and signals reactive governance failure.
  - _Rationale ID_: Menunggu hingga menembus 90% memaksa penjualan aset rugi besar dan menunjukkan kegagalan respons dini.
- [   ] `opt_2`: **EN:** Launch aggressive above-market promotional deposit rates publicly overnight without ALCO liquidity pricing approval. | **ID:** Tawarkan suku bunga deposito promosi jauh di atas pasar secara terbuka malam ini tanpa persetujuan harga ALCO.
  - _Rationale EN_: Sudden uncoordinated desperation deposit rates can signal distress to competitors and trigger panic rumors.
  - _Rationale ID_: Kenaikan bunga deposito mendadak secara agresif tanpa koordinasi dapat memicu sinyal kepanikan di pasar.
- [   ] `opt_3`: **EN:** Sell branch real estate immediately to raise same-day Level 1 HQLA. | **ID:** Jual gedung cabang seketika guna menambah HQLA Level 1 hari ini.
  - _Rationale EN_: Real estate is non-HQLA and takes months to settle, providing zero immediate 30-day liquidity relief.
  - _Rationale ID_: Aset properti bukan HQLA dan membutuhkan waktu berbulan-bulan untuk cair sehingga tidak menolong likuiditas jangka pendek.

- **Explanation (EN)**: A robust CFP pairs forward-looking EWIs (Amber/Red triggers) with staged governance: convening ALCO early, verifying pre-pledged repo collateral at Bank Indonesia/counterparties, and pacing discretionary outflows.
- **Explanation (ID)**: CFP yang efektif menghubungkan indikator peringatan dini (EWI) dengan tindakan bertahap: rapat ALCO segera, aktivasi fasilitas repo SBN yang siap pakai, dan pengelolaan arus kas keluar sebelum melanggar batas minimal LCR.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0028 — bank_liq_capital | L1 (Understand / conceptual)

- **EN Stem**: Under Basel Pillar 2 and OJK capital adequacy regulations, how do ICAAP (Internal Capital Adequacy Assessment Process) and SREP (Supervisory Review and Evaluation Process) interact?
- **ID Stem**: Dalam kerangka Pilar 2 Basel dan ketentuan kecukupan modal OJK, bagaimana hubungan antara ICAAP (Internal Capital Adequacy Assessment Process) dan SREP (Supervisory Review and Evaluation Process)?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel Pillar 2 — ICAAP & Supervisory Review (SREP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both ICAAP and SREP measure only 30-day cash outflows and exclude concentration or IRRBB capital needs. | **ID:** Baik ICAAP maupun SREP hanya mengukur arus kas keluar 30 hari dan mengecualikan kebutuhan modal konsentrasi atau IRRBB.
  - _Rationale EN_: ICAAP explicitly captures Pillar 2 risks omitted or under-captured by Pillar 1, notably credit concentration and IRRBB.
  - _Rationale ID_: ICAAP justru dirancang untuk menangkap risiko material Pilar 2 seperti risiko konsentrasi kredit, IRRBB, dan risiko stratejik.
- [KEY] `opt_1`: **EN:** The bank conducts ICAAP across Pillar 1–2 risks; OJK evaluates ICAAP credibility via SREP. | **ID:** Bank menyusun ICAAP atas seluruh risiko Pilar 1–2; OJK menilai kelayakannya lewat SREP.
  - _Rationale EN_: Correct: ICAAP is the bank’s internal forward-looking capital assessment; SREP is OJK’s supervisory review that can require extra capital.
  - _Rationale ID_: Benar: ICAAP adalah penilaian internal bank atas modal vs risiko menyeluruh, sedangkan SREP adalah evaluasi pengawas (OJK) atas hasil ICAAP tersebut.
- [   ] `opt_2`: **EN:** OJK prepares ICAAP spreadsheets for every commercial bank quarterly, while external auditors perform SREP. | **ID:** OJK menyusun dokumen ICAAP untuk seluruh bank umum setiap triwulan, sementara auditor eksternal menjalankan SREP.
  - _Rationale EN_: Ownership of ICAAP rests strictly with the bank’s Board and management, while OJK performs SREP.
  - _Rationale ID_: Penyusunan ICAAP adalah tanggung jawab Direksi dan manajemen bank, sedangkan SREP dilaksanakan oleh otoritas pengawas (OJK).
- [   ] `opt_3`: **EN:** ICAAP replaces Pillar 1 CAR/ATMR ratios entirely once a bank receives an unqualified audit opinion. | **ID:** ICAAP menggantikan seluruh perhitungan CAR/ATMR Pilar 1 segera setelah bank meraih opini audit wajar tanpa pengecualian.
  - _Rationale EN_: Pillar 2 ICAAP supplements—never replaces—Pillar 1 minimum CAR rules.
  - _Rationale ID_: Pilar 2 ICAAP melengkapi perhitungan Pilar 1, tidak pernah menggantikannya.

- **Explanation (EN)**: Basel Pillar 2 divides responsibility cleanly: banks design and govern ICAAP to measure capital needs across Pillar 1 and Pillar 2 risks (IRRBB, concentration, strategic/reputational), while OJK evaluates ICAAP credibility through SREP.
- **Explanation (ID)**: Pilar 2 membagi peran secara tegas: bank menyusun ICAAP guna menilai kebutuhan modal terhadap seluruh risiko material (termasuk IRRBB dan konsentrasi), sementara OJK menguji kewajarannya melalui proses SREP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0029 — bank_liq_capital | L3 (Analyze / situational_judgment)

- **EN Stem**: Although a bank closes every day with a 128% LCR, its treasury operations repeatedly face BI-RTGS settlement queues at 10:30 WIB because large corporate outbound transfers execute in the morning while expected incoming interbank repayments arrive only after 14:30 WIB. Which intraday liquidity control resolves this timing gap?
- **ID Stem**: Meskipun menutup hari dengan LCR 128%, operasional tresuri bank berulang kali mengalami antrean pembayaran BI-RTGS pukul 10.30 WIB karena transfer korporasi keluar terjadi pagi hari sedangkan penerimaan antarbank baru masuk setelah pukul 14.30 WIB. Kontrol likuiditas intraday mana yang mengatasi kesenjangan waktu ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basel BCBS 248 Monitoring Tools for Intraday Liquidity Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hold all customer outbound transfers manually until 15:30 WIB every day regardless of time-critical tax or clearing cutoffs. | **ID:** Tahan seluruh transfer keluar nasabah secara manual hingga pukul 15.30 WIB setiap hari tanpa memandang tenggat kliring.
  - _Rationale EN_: Delaying time-critical obligations risks market reputation, counterparty penalty fees, and systemic payment disruption.
  - _Rationale ID_: Menahan pembayaran genting hingga sore memicu penalti keterlambatan, merusak reputasi, dan mengganggu sistem pembayaran.
- [   ] `opt_1`: **EN:** Transfer SBN holdings into non-marketable corporate loans so treasury ceases morning BI-RTGS clearing traffic. | **ID:** Pindahkan kepemilikan SBN menjadi kredit korporasi jangka panjang agar tresuri mengurangi lalu lintas kliring BI-RTGS pagi.
  - _Rationale EN_: Replacing liquid SBN collateral with illiquid loans destroys intraday repo/FLI capacity.
  - _Rationale ID_: Menukar SBN likuid menjadi kredit tidak likuid justru menghilangkan agunan pendukung likuiditas intraday.
- [KEY] `opt_2`: **EN:** Monitor peak intraday usage, pledge BI FLI collateral, and sequence priority payments. | **ID:** Pantau puncak intraday, siapkan agunan FLI BI, dan atur prioritas pembayaran.
  - _Rationale EN_: Correct: Intraday monitoring, pre-pledged BI FLI/repo capacity, and outflow pacing eliminate intraday settlement gridlock.
  - _Rationale ID_: Benar: Pemantauan posisi puncak intraday, kesiapan agunan FLI BI, dan penjadwalan arus keluar mencegah macetnya antrean BI-RTGS.
- [   ] `opt_3`: **EN:** Rely solely on closing 128% LCR to resolve morning stalls. | **ID:** Andalkan saja LCR akhir hari 128% untuk hambatan pagi.
  - _Rationale EN_: End-of-day LCR cannot resolve a real-time 10:30 WIB settlement queue during active payment hours.
  - _Rationale ID_: Angka LCR akhir hari tidak menyelesaikan kekurangan kas waktu nyata pada pukul 10.30 WIB saat jam kliring berjalan.

- **Explanation (EN)**: Intraday liquidity risk arises when timing of morning outflows mismatches afternoon inflows. Banks manage this via real-time payment-system monitoring, pre-pledged central bank intraday liquidity (FLI/repo), and throughput sequencing.
- **Explanation (ID)**: Risiko likuiditas intraday muncul akibat ketidaksinkronan waktu arus kas keluar pagi dan masuk sore hari. Mitigasinya meliputi pemantauan arus kas real-time, kesiapan agunan Fasilitas Likuiditas Intraday (FLI), dan pengaturan urutan penyelesaian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0030 — bank_liq_capital | L4 (Evaluate / analytical)

- **EN Stem**: Before stress testing, a bank holds Total Modal = Rp 18 trillion and Total ATMR = Rp 120 trillion (Starting CAR = 15.00%). Under a severe macro shock, surge in CKPN provisions reduces Total Modal by Rp 3.6 trillion, while corporate rating downgrades inflate Total ATMR by Rp 10 trillion. What is the bank’s stressed CAR?
- **ID Stem**: Sebelum uji stres, sebuah bank memiliki Total Modal = Rp 18 triliun dan Total ATMR = Rp 120 triliun (CAR awal = 15,00%). Dalam skenario guncangan makro berat, lonjakan cadangan CKPN menggerus Total Modal sebesar Rp 3,6 triliun, sementara penurunan peringkat kredit korporasi menaikkan Total ATMR sebesar Rp 10 triliun. Berapa rasio CAR bank setelah skenario stres?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Uji Ketahanan Permodalan (Capital Stress Testing) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 12.00% (Stressed Modal Rp 14.4 trillion / Static ATMR Rp 120 trillion). | **ID:** 12,00% (Modal Stres Rp 14,4 triliun / ATMR Statis Rp 120 triliun).
  - _Rationale EN_: Ignores the Rp 10T RWA inflation caused by corporate credit downgrades during recession.
  - _Rationale ID_: Mengabaikan kenaikan ATMR Rp 10 triliun akibat penurunan peringkat debitur selama resesi.
- [   ] `opt_1`: **EN:** 13.85% (Static Modal Rp 18 trillion / Stressed ATMR Rp 130 trillion). | **ID:** 13,85% (Modal Statis Rp 18 triliun / ATMR Stres Rp 130 triliun).
  - _Rationale EN_: Omits the Rp 3.6T capital erosion from higher CKPN credit impairment charges.
  - _Rationale ID_: Melupakan pengurangan modal Rp 3,6 triliun akibat lonjakan beban pencadangan CKPN.
- [   ] `opt_2`: **EN:** 13.09% (Stressed Modal Rp 14.4 trillion / Reduced ATMR Rp 110 trillion). | **ID:** 13,09% (Modal Stres Rp 14,4 triliun / ATMR Berkurang Rp 110 triliun).
  - _Rationale EN_: Subtracts Rp 10T instead of adding RWA inflation when ratings deteriorate.
  - _Rationale ID_: Mengurangkan ATMR sebesar Rp 10T alih-alih menambahkannya saat peringkat kredit memburuk.
- [KEY] `opt_3`: **EN:** 11.08% (Stressed Modal Rp 14.4 trillion / Stressed ATMR Rp 130 trillion). | **ID:** 11,08% (Modal Stres Rp 14,4 triliun / ATMR Stres Rp 130 triliun).
  - _Rationale EN_: Correct: Stressed Modal = 18 - 3.6 = 14.4T; Stressed ATMR = 120 + 10 = 130T; CAR = 14.4 / 130 = 11.08%.
  - _Rationale ID_: Benar: Modal Stres = 18 - 3,6 = 14,4T; ATMR Stres = 120 + 10 = 130T; CAR = 14,4 / 130 = 11,08%.

- **Explanation (EN)**: Macroeconomic downturns squeeze CAR simultaneously from both sides: higher CKPN provisions cut the numerator to Rp 14.4T while credit rating downgrades push ATMR up to Rp 130T, pulling CAR down nearly 4 percentage points to 11.08%.
- **Explanation (ID)**: Guncangan makro menekan rasio CAR dari dua arah sekaligus: kenaikan CKPN memangkas pembilang Modal menjadi Rp 14,4T, sedangkan penurunan peringkat debitur menaikkan penyebut ATMR menjadi Rp 130T sehingga CAR turun menjadi 11,08%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0031 — bank_ops_gov | L1 (Understand / conceptual)

- **EN Stem**: Under POJK No. 18/POJK.03/2016, every Indonesian commercial bank must embed four foundational pillars across all risk categories. Which combination accurately states those four statutory Risk Management Pillars?
- **ID Stem**: Sesuai POJK No. 18/POJK.03/2016, setiap bank umum di Indonesia wajib menerapkan empat pilar dasar di seluruh jenis risiko. Kombinasi manakah yang tepat menggambarkan keempat Pilar Manajemen Risiko tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: 4 Pilar Penerapan Manajemen Risiko Bank Umum | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Active BOD/BOC oversight; policies, procedures & limits; identification/measurement & SIMR; and internal control. | **ID:** Pengawasan aktif Direksi/Komisaris; kebijakan, prosedur & limit; proses identifikasi/pengukuran & SIMR; pengendalian intern.
  - _Rationale EN_: Correct: These four items match the exact statutory pillars stipulated in POJK No. 18/POJK.03/2016.
  - _Rationale ID_: Benar: Keempat unsur tersebut merupakan empat pilar wajib penerapan manajemen risiko bank dalam POJK No. 18/POJK.03/2016.
- [   ] `opt_1`: **EN:** Sales revenue budgeting; Collateral auctioning; External tax auditing; and Marketing brand surveys. | **ID:** Anggaran target penjualan; Pelelangan agunan; Audit pajak eksternal; serta Survei citra pemasaran.
  - _Rationale EN_: Commercial business budgets and tax audits do not constitute the four statutory OJK risk governance pillars.
  - _Rationale ID_: Target penjualan bisnis dan audit pajak bukan merupakan empat pilar tata kelola manajemen risiko OJK.
- [   ] `opt_2`: **EN:** Credit scoring only; FX trading limits only; Retail branch cash counts; and Annual shareholder AGMs. | **ID:** Skoring kredit saja; Limit transaksi valas saja; Hitung kas cabang ritel; dan Rapat Umum Pemegang Saham tahunan.
  - _Rationale EN_: Isolated operational tasks omit enterprise policy architecture, SIMR systems, and comprehensive internal control.
  - _Rationale ID_: Daftar aktivitas parsial tersebut melewatkan kerangka kebijakan, sistem SIMR, dan pengendalian intern menyeluruh.
- [   ] `opt_3`: **EN:** Asset securitization; Derivative hedging; Offshore branch licensing; and Whistleblower hotlines. | **ID:** Sekuritisasi aset; Lindung nilai derivatif; Perizinan cabang luar negeri; dan Saluran pelaporan pelanggaran.
  - _Rationale EN_: Specific financial transactions and hotlines are tactical instruments rather than the four overarching POJK 18/2016 pillars.
  - _Rationale ID_: Transaksi sekuritisasi dan hotline pelanggaran adalah instrumen taktis, bukan empat pilar utama POJK 18/2016.

- **Explanation (EN)**: POJK No. 18/POJK.03/2016 Pasal 2 mandates four Risk Management Pillars: (1) Active oversight of Board of Directors & Board of Commissioners; (2) Adequacy of policies, procedures, and risk limits; (3) Identification, measurement, monitoring, control processes & Risk MIS (SIMR); and (4) Comprehensive internal control.
- **Explanation (ID)**: POJK No. 18/POJK.03/2016 menetapkan empat pilar utama: Pengawasan aktif Direksi & Dewan Komisaris; Kecukupan kebijakan, prosedur & limit; Proses identifikasi, pengukuran, pemantauan, pengendalian & SIMR; serta Sistem pengendalian intern yang menyeluruh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0032 — bank_ops_gov | L3 (Analyze / situational_judgment)

- **EN Stem**: To streamline governance meetings, a commercial bank’s CEO proposes merging the Board of Commissioners’ Komite Pemantau Risiko (KPR) into the Board of Directors’ Komite Manajemen Risiko (KMR), letting the CEO chair the combined body. Why does POJK 18/2016 Pillar 1 prohibit this merger?
- **ID Stem**: Untuk merampingkan rapat tata kelola, Direktur Utama sebuah bank mengusulkan peleburan Komite Pemantau Risiko (KPR) milik Dewan Komisaris ke dalam Komite Manajemen Risiko (KMR) milik Direksi, dipimpin langsung oleh Direktur Utama. Mengapa Pilar 1 POJK 18/2016 melarang peleburan tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Pilar 1 — Pengawasan Aktif Direksi & Dewan Komisaris (KMR vs KPR) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Merging KMR and KPR is prohibited only for regional development banks (BPD) and allowed for private national banks. | **ID:** Penggabungan KMR dan KPR hanya dilarang bagi Bank Pembangunan Daerah dan bebas dilakukan oleh bank swasta nasional.
  - _Rationale EN_: Two-tier oversight independence under POJK 18/2016 and OJK GCG applies to all Indonesian commercial banks.
  - _Rationale ID_: Pemisahan pengawasan Direksi dan Dewan Komisaris dalam POJK 18/2016 serta GCG OJK berlaku bagi seluruh bank umum.
- [KEY] `opt_1`: **EN:** It breaks two-tier independence by making management oversee its own risk acts. | **ID:** Melebur keduanya merusak independensi dua dewan karena manajemen mengawasi diri sendiri.
  - _Rationale EN_: Correct: KMR advises Direksi on execution, whereas KPR supports Dewan Komisaris in independent oversight of Direksi.
  - _Rationale ID_: Benar: KMR membantu tugas operasional Direksi, sedangkan KPR membantu Dewan Komisaris mengawasi pelaksanaan oleh Direksi secara independen.
- [   ] `opt_2`: **EN:** It violates tax law because Commissioners and Directors cannot review identical financial statements. | **ID:** Melanggar aturan pajak karena Dewan Komisaris dan Direksi dilarang meninjau laporan keuangan yang sama.
  - _Rationale EN_: Both boards examine risk and financial reports, but from distinct executive vs independent supervisory mandates.
  - _Rationale ID_: Kedua dewan menelaah laporan keuangan dan risiko yang sama, namun dengan peran eksekutif vs pengawasan independen yang terpisah.
- [   ] `opt_3`: **EN:** Only the Compliance Director may chair risk committees. | **ID:** Hanya Direktur Kepatuhan yang boleh memimpin komite risiko.
  - _Rationale EN_: KPR is chaired by an Independent Commissioner, while KMR operates at the executive Director/risk-committee level.
  - _Rationale ID_: KPR dipimpin oleh Komisaris Independen, sedangkan KMR berada di tingkat Direksi dan pejabat eksekutif risiko.

- **Explanation (EN)**: Indonesia’s two-tier corporate structure mandates separate roles: Direksi executes risk strategy aided by Komite Manajemen Risiko (KMR), while Dewan Komisaris independently oversees Direksi aided by Komite Pemantau Risiko (KPR).
- **Explanation (ID)**: Struktur tata kelola dua tingkat memisahkan eksekusi dan pengawasan: Direksi menjalankan strategi risiko bersama KMR, sedangkan Dewan Komisaris mengawasi independensi Direksi dibantu oleh KPR.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0033 — bank_ops_gov | L2 (Apply / situational_judgment)

- **EN Stem**: Under Pillar 2 risk limit cascading, a commercial lending unit exceeds its monthly unsecured fintech-partner exposure limit by 4% (104% utilization). The business head asks Risk Control to silently raise the desk limit internally so the breach disappears before month-end Board reporting. What is the compliant Pillar 2 action?
- **ID Stem**: Dalam penurunan limit risiko Pilar 2, unit kredit komersial melampaui limit bulanan penyaluran kepada mitra fintech tanpa agunan sebesar 4% (utilisasi 104%). Kepala bisnis meminta Pengendalian Risiko menaikkan limit meja kerja secara diam-diam agar pelampauan tidak terlihat pada laporan Direksi akhir bulan. Langkah Pillar 2 mana yang patuh?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Pilar 2 — Kecukupan Kebijakan, Prosedur & Penetapan Limit | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Re-book the excess 4% fintech loans temporarily under agricultural SME codes until next month’s cycle resets. | **ID:** Catatkan sementara kelebihan 4% tersebut ke kode kredit UMKM pertanian hingga siklus limit bulan depan dibuka kembali.
  - _Rationale EN_: Misclassifying exposure codes falsifies regulatory risk data and violates Pillar 3 MIS accuracy.
  - _Rationale ID_: Memindahkan kode eksposur secara fiktif memalsukan data risiko dan merusak keandalan SIMR.
- [   ] `opt_1`: **EN:** Abolish segment-level limits altogether and monitor solely the bank-wide Total CAR ratio quarterly. | **ID:** Hapus limit tingkat segmen secara keseluruhan dan pantau hanya rasio CAR total bank secara triwulanan.
  - _Rationale EN_: Waiting for bank-wide CAR deterioration misses localized concentration and operational blowups.
  - _Rationale ID_: Menunggu rasio CAR agregat turun mengabaikan penumpukan risiko segmen yang dapat meledak lebih cepat.
- [KEY] `opt_2`: **EN:** Log the breach formally, freeze new utilization, and seek KMR/Board remediation. | **ID:** Catat pelampauan resmi, hentikan penambahan, dan ajukan pemulihan ke KMR/Direksi.
  - _Rationale EN_: Correct: Pillar 2 limits carry binding force; exceptions and limit revisions require formal governance approval and transparent reporting.
  - _Rationale ID_: Benar: Limit Pilar 2 bersifat mengikat; pelampauan wajib dicatat, ditindaklanjuti, serta dilaporkan secara transparan kepada komite berwenang.
- [   ] `opt_3`: **EN:** Grant a verbal unit waiver since 4% stays within normal monthly noise. | **ID:** Berikan pengecualian lisan sementara karena selisih 4% tergolong wajar.
  - _Rationale EN_: Informal waivers erode limit discipline and invite progressive limit creep.
  - _Rationale ID_: Pengecualian lisan tanpa catatan resmi meruntuhkan disiplin batas risiko dan memicu pelanggaran berulang.

- **Explanation (EN)**: Pillar 2 mandates written policies, procedures, and cascading risk limits aligned with Board Risk Appetite. Limit breaches must trigger immediate logging, exposure freeze or cure plans, and escalation to authorized governance committees.
- **Explanation (ID)**: Pilar 2 mewajibkan kebijakan tertulis dan limit risiko yang diturunkan dari Risk Appetite. Setiap pelampauan limit harus dicatat resmi, dikendalikan eksposurnya, dan dieskalasikan ke komite berwenang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0034 — bank_ops_gov | L3 (Analyze / situational_judgment)

- **EN Stem**: Before a monthly Risk Committee meeting, the CRO discovers that the Treasury system reports Rp 320 billion exposure to a corporate conglomerate while the Credit Core system reports Rp 1.1 trillion—and Risk Analysts spend four days manually reconciling Excel macros without audit trails. Which Pillar 3 deficiency must be prioritized?
- **ID Stem**: Menjelang rapat Komite Risiko bulanan, CRO menemukan sistem Tresuri mencatat eksposur Rp 320 miliar pada suatu grup konglomerasi sementara sistem Inti Kredit mencatat Rp 1,1 triliun, dan analis menghabiskan empat hari melakukan rekonsiliasi manual Excel tanpa jejak audit. Kelemahan Pilar 3 apa yang harus diprioritaskan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Pilar 3 — Proses Manajemen Risiko & Sistem Informasi (SIMR) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Instruct Treasury and Credit teams to present only whichever spreadsheet yields the lower exposure number. | **ID:** Instruksikan tim Tresuri dan Kredit hanya menyajikan angka dari lembar kerja yang menunjukkan eksposur lebih kecil.
  - _Rationale EN_: Selecting lower unverified numbers risks hidden BMPK breaches and regulatory misstatement.
  - _Rationale ID_: Memilih angka lebih kecil tanpa rekonsiliasi berisiko menutupi pelampauan BMPK serta salah saji laporan.
- [   ] `opt_1`: **EN:** Reduce Risk Committee reporting frequency from monthly to semi-annual so analysts gain time for manual Excel edits. | **ID:** Turunkan frekuensi pelaporan Komite Risiko dari bulanan menjadi semesteran agar analis punya waktu mengedit Excel manual.
  - _Rationale EN_: Reducing reporting cadence delays visibility into fast-moving credit and market exposures.
  - _Rationale ID_: Mengurangi frekuensi pelaporan justru memperlambat pengambilan keputusan atas risiko yang bergerak cepat.
- [   ] `opt_2`: **EN:** Eliminate Treasury derivative exposures from group concentration tracking so core loan systems stand alone. | **ID:** Keluarkan eksposur derivatif tresuri dari pemantauan konsentrasi grup agar sistem kredit inti berdiri sendiri.
  - _Rationale EN_: OJK BMPK and risk aggregation explicitly require combining loans, bonds, and derivatives per counterparty group.
  - _Rationale ID_: Aturan BMPK mewajibkan penggabungan eksposur kredit, surat berharga, dan derivatif dalam satu grup peminjam.
- [KEY] `opt_3`: **EN:** Remediate SIMR data lineage, single borrower group IDs, and automated core-to-risk reconciliation. | **ID:** Benahi tata kelola data SIMR, ID grup debitur tunggal, serta rekonsiliasi otomatis dari sistem inti.
  - _Rationale EN_: Correct: Reliable Pillar 3 SIMR requires single-source group identifiers, automated reconciliation, and auditable aggregation.
  - _Rationale ID_: Benar: SIMR Pilar 3 menuntut keseragaman identitas grup debitur, rekonsiliasi otomatis, dan keterlacakan audit data.

- **Explanation (EN)**: Pillar 3 (Identification, Measurement, Monitoring, Control & SIMR) and BCBS 239 risk data aggregation principles demand standardized group identifiers, automated reconciliation, and auditable MIS so management sees unified exposures on time.
- **Explanation (ID)**: Pilar 3 POJK 18/2016 serta prinsip agregasi data risiko menuntut SIMR terpadu dengan identitas grup debitur seragam dan rekonsiliasi otomatis guna memastikan keakuratan serta ketepatan waktu pelaporan risiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0035 — bank_ops_gov | L4 (Evaluate / situational_judgment)

- **EN Stem**: To cut headcount expenses, a bank’s Operations Director suggests placing the Internal Audit unit (SKAI) under the Credit & Risk Management Unit (SKMR) and letting SKMR managers sign off on routine branch loan approvals as first-line co-underwriters. Which Pillar 4 / Three Lines violation does this create?
- **ID Stem**: Untuk menghemat biaya pegawai, Direktur Operasional mengusulkan agar Satuan Kerja Audit Intern (SKAI) ditempatkan di bawah Satuan Kerja Manajemen Risiko (SKMR), sekaligus menugaskan staf SKMR ikut menandatangani persetujuan kredit cabang sebagai pemutus lini pertama. Pelanggaran Pilar 4 / Three Lines apa yang terjadi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Three Lines Model & Internal Control Independence (SKMR vs SKAI) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Compromises 3rd Line SKAI audit independence and 2nd Line SKMR objectivity. | **ID:** Merusak independensi audit Lini ke-3 (SKAI) serta objektivitas Lini ke-2 (SKMR).
  - _Rationale EN_: Correct: SKAI must remain independent of 1st/2nd lines, and SKMR must advise/challenge without taking 1st-line commercial sign-off ownership.
  - _Rationale ID_: Benar: SKAI wajib independen dari Lini 1 & 2, sedangkan SKMR memberikan opini risiko independen tanpa menjadi pemutus bisnis Lini 1.
- [   ] `opt_1`: **EN:** Creates no governance defect provided SKMR officers hold active BSMR risk certification cards. | **ID:** Tidak menimbulkan cacat tata kelola selama petugas SKMR memegang sertifikat kompetensi BSMR yang masih berlaku.
  - _Rationale EN_: Individual professional certification cannot cure structural organizational conflicts of interest.
  - _Rationale ID_: Sertifikat kompetensi individu tidak menghilangkan konflik kepentingan struktural antar lini pertahanan.
- [   ] `opt_2`: **EN:** Violates only HR payroll rules while speeding credit turnaround. | **ID:** Hanya menyalahi aturan SDM namun mempercepat proses kredit.
  - _Rationale EN_: Compromising independent challenge and audit assurance breeds systemic credit and fraud blind spots.
  - _Rationale ID_: Mengorbankan pengawasan independen dan fungsi audit internal menimbulkan titik buta kredit dan fraud sistemik.
- [   ] `opt_3`: **EN:** Breaches POJK rules solely if the bank fails to hold annual branch physical cash counts. | **ID:** Hanya melanggar ketentuan POJK apabila bank tidak melakukan penghitungan fisik kas cabang tahunan.
  - _Rationale EN_: Functional independence across SKMR and SKAI is a core statutory requirement regardless of cash-count schedules.
  - _Rationale ID_: Independensi struktural SKMR dan SKAI merupakan mandat tata kelola pokok di seluruh lini bank.

- **Explanation (EN)**: Under POJK 18/2016 Pillar 4 and COSO/IIA Three Lines governance, 1st Line owns risks and revenues, 2nd Line (SKMR & Compliance) sets policies and challenges risk decisions independently, and 3rd Line (SKAI) provides objective assurance reporting to top leadership and the Audit Committee.
- **Explanation (ID)**: Berdasarkan Pilar 4 POJK 18/2016 dan model Three Lines, Lini 1 mengelola bisnis/risiko operasional, Lini 2 (SKMR & Kepatuhan) memantau secara objektif tanpa mengambil alih persetujuan bisnis, dan Lini 3 (SKAI) mengaudit secara independen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0036 — bank_ops_gov | L2 (Apply / situational_judgment)

- **EN Stem**: During a quarterly branch Risk & Control Self-Assessment (RCSA), vault cash handling carries "High" Inherent Risk. Branch managers mark Residual Risk as "Low" assuming dual-custody combination locks exist—yet a recent audit revealed vault supervisors routinely share safe PINs and branch CCTV recordings were offline for 18 days. How must Operational Risk adjust the RCSA rating?
- **ID Stem**: Dalam lokakarya RCSA triwulanan cabang, pengelolaan kas brankas memiliki Risiko Inheren "Tinggi". Manajer cabang menilai Risiko Residual menjadi "Rendah" dengan mengandalkan kunci kombinasi ganda—padahal audit terbaru menemukan pengawas kerap saling meminjamkan PIN brankas dan rekaman CCTV mati selama 18 hari. Bagaimana unit Risiko Operasional harus menyesuaikan peringkat RCSA tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Perangkat Manajemen Risiko Operasional — RCSA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Close RCSA without logging the outage since zero cash went missing. | **ID:** Tutup RCSA tanpa mencatat gangguan karena kas tetap utuh.
  - _Rationale EN_: Control failures without immediate financial loss represent critical near-miss vulnerabilities requiring remediation.
  - _Rationale ID_: Kegagalan kontrol meskipun belum menimbulkan kerugian uang nyata merupakan kerentanan kritis yang harus segera ditangani.
- [KEY] `opt_1`: **EN:** Rate Residual Risk High due to failed controls and enforce dated remediation. | **ID:** Tetapkan Risiko Residual Tinggi akibat kontrol gagal dan wajibkan perbaikan bertenggat.
  - _Rationale EN_: Correct: Paper controls that fail in practice offer zero risk reduction; Residual Risk must reflect true control effectiveness.
  - _Rationale ID_: Benar: Kontrol di atas kertas yang gagal berjalan di lapangan tidak menurunkan risiko sehingga Risiko Residual tetap Tinggi dan wajib diperbaiki.
- [   ] `opt_2`: **EN:** Retain the Low Residual Risk rating because written dual-custody SOP manuals remain stored in the branch binder. | **ID:** Pertahankan peringkat Risiko Residual Rendah karena buku SOP kendali ganda tertulis masih tersimpan rapi di cabang.
  - _Rationale EN_: Control effectiveness depends on actual operating compliance, not the mere existence of unread SOP documents.
  - _Rationale ID_: Efektivitas pengendalian diukur dari kepatuhan nyata di lapangan, bukan sekadar keberadaan dokumen SOP.
- [   ] `opt_3`: **EN:** Downgrade Inherent Risk from High to Low so the branch stays aligned with annual zero-incident targets. | **ID:** Turunkan Risiko Inheren dari Tinggi menjadi Rendah agar cabang tetap selaras dengan target tahunan nol insiden.
  - _Rationale EN_: Inherent Risk reflects intrinsic business vulnerability regardless of controls and cannot be lowered arbitrarily.
  - _Rationale ID_: Risiko Inheren mencerminkan kerentanan bawaan proses bisnis kas tanpa memperhitungkan kontrol sehingga tidak boleh diturunkan sepihak.

- **Explanation (EN)**: In RCSA methodology, Residual Risk reflects Inherent Risk mitigated by verified Control Effectiveness. Non-functioning dual-custody PIN discipline and offline CCTV mean control effectiveness is weak, keeping Residual Risk High.
- **Explanation (ID)**: Dalam metodologi RCSA, Risiko Residual bergantung pada efektivitas pengendalian aktual. Berbagi PIN brankas dan matinya CCTV berarti kontrol tidak efektif, sehingga Risiko Residual tetap Tinggi dan memicu action plan perbaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0037 — bank_ops_gov | L1 (Understand / conceptual)

- **EN Stem**: An Operational Risk team designs Key Risk Indicators (KRIs) for corporate treasury payment operations to detect insider-fraud and outage risks before monetary losses occur. Which metric functions best as a forward-looking leading KRI?
- **ID Stem**: Tim Risiko Operasional menyusun Key Risk Indicators (KRI) untuk operasional pembayaran tresuri korporasi guna mendeteksi risiko fraud internal dan gangguan sistem sebelum kerugian finansial terjadi. Metrik manakah yang paling tepat berfungsi sebagai leading KRI berorientasi peringatan dini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Operational Risk Management — Key Risk Indicators (KRI) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Total number of corporate wire transfers processed successfully during normal monthly payroll dates. | **ID:** Total jumlah transaksi transfer korporasi yang berhasil diproses lancar saat tanggal penggajian bulanan.
  - _Rationale EN_: Normal transaction volume is a business KPI (Key Performance Indicator), not a risk-vulnerability indicator.
  - _Rationale ID_: Volume transaksi lancar merupakan KPI kinerja bisnis, bukan indikator kerentanan risiko operasional.
- [   ] `opt_1`: **EN:** Annual corporate stationery and office utility spending. | **ID:** Total anggaran alat tulis kantor dan listrik cabang.
  - _Rationale EN_: Routine office overhead has no causal link to payment fraud or system stability.
  - _Rationale ID_: Biaya utilitas kantor tidak memiliki korelasi kausal dengan risiko fraud pembayaran maupun keandalan sistem.
- [KEY] `opt_2`: **EN:** Share of payment staff with >30 days untaken leave or unrevoked admin access. | **ID:** Persentase staf pembayaran dengan cuti >30 hari tertunda atau akses admin aktif.
  - _Rationale EN_: Correct: Untaken mandatory block-leave and unrevoked admin overrides are classic leading indicators of concealment fraud and control decay.
  - _Rationale ID_: Benar: Penumpukan cuti wajib (mandatory block leave) dan akses admin berlebih merupakan indikator peringatan dini kerentanan fraud internal.
- [   ] `opt_3`: **EN:** Total annual rupiah value of confirmed fraud settlements finalized after court verdicts. | **ID:** Total nilai rupiah kerugian fraud terkonfirmasi yang sudah berkekuatan hukum tetap di pengadilan.
  - _Rationale EN_: Post-litigation loss totals are lagging historical outcomes arriving years too late for prevention.
  - _Rationale ID_: Nilai kerugian pascaputusan pengadilan adalah indikator tertinggal (lagging) yang terlambat untuk pencegahan dini.

- **Explanation (EN)**: Unlike KPIs (performance) or lagging Loss Event totals, strong KRIs measure upstream control degradation—such as bypassed mandatory block leave, unpatched critical vulnerabilities, or reconciliation backlog age.
- **Explanation (ID)**: Berbeda dari KPI kinerja atau data kerugian historis (lagging), KRI yang efektif mengukur gejala pelemahan kontrol di hulu seperti pelanggaran cuti wajib (block leave), penumpukan rekonsiliasi tertunda, atau celah hak akses.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0038 — bank_ops_gov | L2 (Apply / situational_judgment)

- **EN Stem**: A payment operations officer accidentally routes a Rp 1.8 billion corporate settlement to an incorrect beneficiary account due to a manual CSV upload bypass, but treasury recalls the funds intact within two hours with Rp 0 net loss. How should the Operational Risk unit handle this incident in the Loss Event Database (LED)?
- **ID Stem**: Seorang petugas operasional pembayaran keliru mengirim dana penyelesaian korporasi Rp 1,8 miliar akibat pemrosesan CSV manual tanpa verifikasi ganda, namun tresuri berhasil menarik kembali dana utuh dalam dua jam dengan kerugian bersih Rp 0. Bagaimana unit Risiko Operasional memperlakukan insiden ini dalam Loss Event Database (LED)?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Basis Data Kejadian Risiko Operasional (LED & Near-Miss) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Omit the incident from LED since same-day recovery yielded zero net loss. | **ID:** Abaikan pencatatan di LED karena dana kembali hari itu tanpa rugi.
  - _Rationale EN_: Ignoring near-misses leaves the manual CSV bypass unfixed and distorts operational control assessment.
  - _Rationale ID_: Tidak mencatat near-miss membiarkan celah upload CSV tetap terbuka dan menyesatkan evaluasi efektivitas kontrol.
- [   ] `opt_1`: **EN:** Record the Rp 1.8 billion gross sum as an unrecoverable Credit Loss Stage 3 write-off on the income statement. | **ID:** Catat nilai bruto Rp 1,8 miliar sebagai kerugian kredit macet Stage 3 yang dihapus buku pada laporan laba rugi.
  - _Rationale EN_: A recovered operational payment mistake is neither a credit loan default nor an unrecovered financial write-off.
  - _Rationale ID_: Kesalahan operasional transfer yang telah pulih penuh bukan merupakan gagal bayar kredit maupun kerugian hapus buku.
- [   ] `opt_2`: **EN:** Impose a silent personal salary deduction on the officer without updating payment verification workflows. | **ID:** Kenakan pemotongan gaji pribadi secara diam-diam kepada petugas tanpa memperbaiki alur verifikasi sistem pembayaran.
  - _Rationale EN_: Punitive blame without fixing the broken manual CSV workflow suppresses incident reporting and repeats system risk.
  - _Rationale ID_: Pendekatan hukuman diam-diam tanpa perbaikan sistem justru membungkam pelaporan insiden dan melestarikan celah teknis.
- [KEY] `opt_3`: **EN:** Log as Near-Miss in LED, probe the CSV bypass, and enforce automated maker-checker. | **ID:** Catat Near-Miss di LED, telusuri celah CSV, dan terapkan maker-checker otomatis.
  - _Rationale EN_: Correct: Capturing near-misses uncovers systemic process weaknesses before an unrecoverable Rp 1.8B loss occurs.
  - _Rationale ID_: Benar: Pencatatan near-miss mengungkap celah kontrol proses sebelum terjadi kesalahan serupa yang dananya tidak dapat ditarik kembali.

- **Explanation (EN)**: Basel/OJK operational risk standards differentiate gross losses, recoveries, and near-misses. Logging near-misses in the LED drives root-cause remediation (automated maker-checker) without distorting financial P&L.
- **Explanation (ID)**: Praktik manajemen risiko operasional membedakan kerugian bruto, pemulihan, dan near-miss. Pencatatan near-miss di LED memungkinkan perbaikan akar masalah (otomasi maker-checker) sebelum kerugian nyata terjadi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0039 — bank_ops_gov | L5 (Evaluate / complex_case)

- **EN Stem**: At 02:15 WIB, SOC monitoring detects abnormal automated transfers draining customer e-wallet top-up balances through a compromised API key belonging to a third-party payment aggregator vendor. What coordinated operational risk sequence must the bank execute first?
- **ID Stem**: Pada pukul 02.15 WIB, pemantauan SOC mendeteksi transfer otomatis mencurigakan yang menguras saldo top-up nasabah melalui kunci API milik vendor agregator pembayaran pihak ketiga yang diretas. Urutan respons risiko operasional terpadu apa yang harus dijalankan bank terlebih dahulu?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Risiko Operasional TI, Keamanan Siber & Alih Daya | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Isolate the compromised API keys, preserve forensic logs, size customer exposure, and report to OJK. | **ID:** Isolasi kunci API yang diretas, amankan log forensik utuh, hitung dampak nasabah, dan lapor OJK.
  - _Rationale EN_: Correct: Immediate containment stops financial bleeding while preserving forensic proof, customer protection, and OJK regulatory compliance.
  - _Rationale ID_: Benar: Isolasi akses segera menghentikan kerugian, sementara pengamanan log forensik melindungi investigasi, nasabah, dan kepatuhan pelaporan OJK.
- [   ] `opt_1`: **EN:** Leave the compromised API active until 09:00 WIB so vendor account managers confirm whether traffic represents a promotion. | **ID:** Biarkan koneksi API tetap aktif hingga pukul 09.00 WIB agar manajer akun vendor memastikan apakah trafik tersebut program promo.
  - _Rationale EN_: Waiting nearly seven hours during active unauthorized fund drainage multiplies customer losses catastrophically.
  - _Rationale ID_: Membiarkan gerbang terbobol aktif hingga pagi hari memperbesar pengurasan dana nasabah secara masif.
- [   ] `opt_2`: **EN:** Wipe the API server logs immediately and reboot virtual machines so customer balances appear unaffected on daytime dashboards. | **ID:** Hapus log server API seketika dan mulai ulang mesin virtual agar saldo dasbor siang hari terlihat bersih kembali.
  - _Rationale EN_: Destroying forensic logs violates incident response evidence rules, obstructs root-cause analysis, and breaches OJK audit governance.
  - _Rationale ID_: Menghapus log forensik menghancurkan barang bukti investigasi dan melanggar kewajiban pelaporan serta audit OJK.
- [   ] `opt_3`: **EN:** Disclaim all bank accountability to affected customers because the vendor contract includes a third-party IT indemnification clause. | **ID:** Lepaskan seluruh tanggung jawab bank kepada nasabah karena kontrak vendor sudah memuat klausul ganti rugi pihak ketiga.
  - _Rationale EN_: Regulatory and customer obligations stay with the licensed bank regardless of contractual vendor sub-indemnities.
  - _Rationale ID_: Tanggung jawab perlindungan nasabah dan regulasi tetap melekat pada bank sekalipun layanan dialihdayakan ke vendor.

- **Explanation (EN)**: Cyber operational resilience requires immediate containment (isolating compromised API keys), preserving forensic trails, verifying customer financial exposure, and executing regulatory OJK reporting—remembering outsourcing never shifts regulatory accountability off the bank.
- **Explanation (ID)**: Ketahanan siber perbankan menuntut isolasi segera atas akses terkompromi, pengamanan bukti forensik, verifikasi dampak nasabah, dan pelaporan ke OJK—karena alih daya teknologi tidak memindahkan tanggung jawab regulasi bank.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0040 — bank_ops_gov | L3 (Analyze / situational_judgment)

- **EN Stem**: A bank’s Tier-1 Core Banking policy sets Recovery Time Objective (RTO) <= 2 hours and Recovery Point Objective (RPO) <= 15 minutes. For three straight years, IT conducted only 2-hour conference-room tabletop walk-throughs without ever cutting live transaction load over to its Surabaya Disaster Recovery Center (DRC). What operational risk flaw does this expose?
- **ID Stem**: Kebijakan Core Banking Tier-1 suatu bank menetapkan Recovery Time Objective (RTO) <= 2 jam dan Recovery Point Objective (RPO) <= 15 menit. Selama tiga tahun berturut-turut, TI hanya menjalankan simulasi diskusi meja (tabletop) tanpa pernah melakukan uji alih beban nyata ke Disaster Recovery Center (DRC) di Surabaya. Cacat risiko operasional apa yang muncul?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Keberlangsungan Bisnis (BCP/DRP) & Pengujian RTO/RPO | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** RTO/RPO targets cover only HR payroll rather than core banking. | **ID:** Target RTO/RPO hanya berlaku bagi sistem SDM, bukan core banking.
  - _Rationale EN_: Tier-1 customer payment and core ledger platforms carry the strictest RTO/RPO continuity mandates.
  - _Rationale ID_: Sistem inti perbankan dan pembayaran nasabah justru memegang kewajiban RTO/RPO paling ketat.
- [KEY] `opt_1`: **EN:** Unproven failover leaves true RTO/RPO unverified, risking major outage and data loss. | **ID:** Alih-sistem tak teruji membuat RTO/RPO belum terbukti dan berisiko henti layanan.
  - _Rationale EN_: Correct: Only functional/live DRC failover tests validate database replication lag (RPO) and cutover speed (RTO).
  - _Rationale ID_: Benar: Hanya uji failover fungsional yang membuktikan kecepatan pemulihan sistem (RTO) dan kesesuaian replikasi data (RPO).
- [   ] `opt_2`: **EN:** Tabletop reviews satisfy all OJK BCP requirements permanently provided attendance sign-in sheets are notarized. | **ID:** Diskusi tabletop sudah memenuhi seluruh syarat BCP OJK secara permanen selama daftar hadir peserta didokumentasikan.
  - _Rationale EN_: Tabletop exercises test communication roles, never actual network bandwidth, batch dependencies, or database replication speed.
  - _Rationale ID_: Tabletop hanya menguji alur koordinasi lisan, bukan kesiapan jaringan, replikasi data, dan ketahanan kapasitas DRC.
- [   ] `opt_3`: **EN:** Having a Surabaya DRC automatically guarantees RPO = 0 minutes even if asynchronous backups run once nightly. | **ID:** Memiliki gedung DRC di Surabaya otomatis menjamin RPO = 0 menit meskipun cadangan asinkron hanya berjalan sekali tiap malam.
  - _Rationale EN_: Nightly backups create an RPO up to 24 hours—violating the <= 15-minute RPO mandate.
  - _Rationale ID_: Backup sekali semalam menghasilkan potensi kehilangan data hingga 24 jam, jauh melanggar batas RPO <= 15 menit.

- **Explanation (EN)**: BCP/DRP assurance under POJK 18/2016 requires regular live/functional DRC failover exercises—especially for Tier-1 payment and ledger systems—to empirically prove actual recovery time (RTO) and maximum tolerable data loss (RPO).
- **Explanation (ID)**: Pengujian BCP/DRP menuntut simulasi pengalihan beban nyata ke DRC secara berkala bagi sistem kritikal Tier-1 guna membuktikan secara empiris bahwa RTO dan RPO benar-benar tercapai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0041 — bank_comp_rep | L1 (Understand / conceptual)

- **EN Stem**: An Indonesian bank compliance officer updates the bank’s internal Risk & Product Governance Policy to reflect POJK No. 13/POJK.03/2021 on Bank Product Implementation. How does POJK No. 13/POJK.03/2021 Pasal 37 modify POJK No. 18/POJK.03/2016?
- **ID Stem**: Seorang pejabat kepatuhan bank memperbarui Kebijakan Manajemen Risiko & Produk internal untuk menyesuaikan dengan POJK No. 13/POJK.03/2021 tentang Penyelenggaraan Produk Bank Umum. Bagaimana ketentuan Pasal 37 POJK No. 13/POJK.03/2021 mengubah keberlakuan POJK No. 18/POJK.03/2016?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: POJK 13/POJK.03/2021 Pasal 37 — Pencabutan Pasal 20, 21, 22, 24 POJK 18/2016 | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It repeals Articles 1 through 5 on credit and market risk measurement while retaining Articles 20–24 exclusively for digital products. | **ID:** Pasal 37 mencabut Pasal 1 sampai Pasal 5 tentang risiko kredit/pasar dan mempertahankan Pasal 20–24 khusus untuk produk digital.
  - _Rationale EN_: This reverses the exact statutory scope of POJK 13/2021 Pasal 37.
  - _Rationale ID_: Pernyataan ini membalik cakupan pencabutan; justru Pasal 20, 21, 22, dan 24 yang dicabut dan dialihkan pengaturannya ke POJK 13/2021.
- [   ] `opt_1`: **EN:** It eliminates OJK supervisory oversight over new banking products, allowing immediate launches without internal risk assessment. | **ID:** Pasal 37 menghapus seluruh pengawasan OJK atas produk baru sehingga bank bebas meluncurkan produk tanpa kajian risiko internal.
  - _Rationale EN_: POJK 13/2021 modernized and replaced product governance rules (Basic vs Advanced products), still requiring strict risk evaluation.
  - _Rationale ID_: POJK 13/2021 menggantikan dengan tata kelola penyelenggaraan produk (Produk Dasar vs Lanjutan) yang tetap mewajibkan kajian risiko.
- [KEY] `opt_2`: **EN:** Specifically repeals Articles 20, 21, 22, and 24 of POJK 18/2016 while leaving core risk rules in force. | **ID:** Secara khusus mencabut Pasal 20, 21, 22, dan 24 POJK 18/2016 sementara aturan inti manajemen risiko tetap berlaku.
  - _Rationale EN_: Correct: POJK 13/POJK.03/2021 Pasal 37 partially repealed Articles 20, 21, 22, and 24 of POJK 18/2016 without revoking the entire risk framework.
  - _Rationale ID_: Benar: POJK 13/POJK.03/2021 Pasal 37 mencabut Pasal 20, 21, 22, dan 24 POJK 18/2016 tanpa membatalkan keseluruhan kerangka manajemen risiko.
- [   ] `opt_3`: **EN:** It revokes POJK 18/POJK.03/2016 in its entirety, abolishing all 8 banking risk categories and the 4 governance pillars. | **ID:** Pasal 37 mencabut seluruh isi POJK 18/POJK.03/2016 secara total beserta penghapusan 8 jenis risiko dan 4 pilar tata kelola.
  - _Rationale EN_: Only Articles 20, 21, 22, and 24 were repealed; core 8 risks and 4 pillars under POJK 18/2016 remain fully binding.
  - _Rationale ID_: Hanya Pasal 20, 21, 22, dan 24 yang dicabut; seluruh ketentuan pokok 8 risiko dan 4 pilar dalam POJK 18/2016 tetap berlaku.

- **Explanation (EN)**: POJK No. 13/POJK.03/2021 Pasal 37 expressly repealed Articles 20, 21, 22, and 24 of POJK No. 18/POJK.03/2016 regarding new product/activity governance, transferring product classification and launch rules into POJK 13/2021 while leaving the remainder of POJK 18/2016 in force.
- **Explanation (ID)**: POJK No. 13/POJK.03/2021 Pasal 37 mencabut Pasal 20, 21, 22, dan 24 dari POJK No. 18/POJK.03/2016 yang sebelumnya mengatur produk dan aktivitas baru, sedangkan pasal-pasal utama manajemen risiko lainnya pada POJK 18/2016 tetap berlaku.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0042 — bank_comp_rep | L2 (Apply / situational_judgment)

- **EN Stem**: Preparing to launch an automated multi-currency wealth-management feature, a bank’s product team drafts its compliance checklist citing only legacy Articles 20–24 of POJK 18/POJK.03/2016. Why must the Risk & Compliance reviewer return the submission for revision?
- **ID Stem**: Saat menyiapkan peluncuran fitur pengelolaan kekayaan (wealth management) otomatis multi-mata uang, tim produk menyusun daftar periksa kepatuhan yang hanya merujuk Pasal 20–24 POJK 18/POJK.03/2016 versi lama. Mengapa penelaah Risiko & Kepatuhan wajib mengembalikan dokumen tersebut untuk diperbaiki?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Implementasi Penyelenggaraan Produk Bank (POJK 13/2021 Pasal 37) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Multi-currency wealth features are governed exclusively by Ministry of Trade futures rules outside OJK banking authority. | **ID:** Fitur wealth management multi-mata uang diatur sepenuhnya oleh otoritas perdagangan berjangka di luar kewenangan perbankan OJK.
  - _Rationale EN_: Commercial bank product launches remain strictly regulated under OJK POJK 13/POJK.03/2021.
  - _Rationale ID_: Penyelenggaraan produk oleh bank umum tetap berada di bawah pengawasan dan ketentuan POJK 13/POJK.03/2021.
- [   ] `opt_1`: **EN:** POJK 18/2016 waives risk reviews when core banking handles settlements. | **ID:** POJK 18/2016 membebaskan kajian risiko saat memakai core banking lama.
  - _Rationale EN_: New complex product features always require comprehensive risk, legal, IT, and consumer-protection review.
  - _Rationale ID_: Produk baru berfitur kompleks tetap wajib melewati kajian risiko, hukum, TI, dan perlindungan konsumen.
- [   ] `opt_2`: **EN:** Compliance teams must seek written waivers from LPS before evaluating any product under POJK 13/POJK.03/2021. | **ID:** Tim kepatuhan wajib meminta dispensasi tertulis dari LPS sebelum menilai produk apa pun di bawah POJK 13/POJK.03/2021.
  - _Rationale EN_: LPS administers deposit insurance, whereas OJK regulates bank product implementation under POJK 13/2021.
  - _Rationale ID_: LPS mengelola penjaminan simpanan, sedangkan regulasi penyelenggaraan produk bank berada di bawah OJK melalui POJK 13/2021.
- [KEY] `opt_3`: **EN:** Articles 20–24 of POJK 18/2016 were repealed by POJK 13/2021 Pasal 37; cite POJK 13/2021. | **ID:** Pasal 20–24 POJK 18/2016 dicabut POJK 13/2021 Pasal 37; gunakan acuan POJK 13/2021.
  - _Rationale EN_: Correct: Product checklists relying on repealed Articles 20–24 miss updated POJK 13/2021 product-tier and RPPB rules.
  - _Rationale ID_: Benar: Daftar periksa yang mengacu pada pasal yang sudah dicabut tidak memenuhi ketentuan klasifikasi serta RPPB pada POJK 13/2021.

- **Explanation (EN)**: Because POJK 13/POJK.03/2021 Pasal 37 repealed Articles 20, 21, 22, and 24 of POJK 18/2016, new bank products must be assessed under POJK 13/2021 (Basic vs Advanced products, RPPB inclusion, and risk analysis) alongside active risk-management standards.
- **Explanation (ID)**: Mengingat POJK 13/POJK.03/2021 Pasal 37 mencabut Pasal 20–24 POJK 18/2016, penilaian peluncuran produk baru bank wajib mengikuti klasifikasi produk dan ketentuan penyelenggaraan pada POJK 13/2021.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0043 — bank_comp_rep | L3 (Analyze / situational_judgment)

- **EN Stem**: To meet quarter-end loan booking targets, a corporate branch disburses a Rp 45 billion term facility backed by factory machinery and land—relying on an unnotarized promissory commitment to register Fidusia and Hak Tanggungan "within 60 days post-disbursement." Three months later, the debtor files for PKPU debt restructuring while registrations remain incomplete. Which risk materialized?
- **ID Stem**: Demi mengejar target penyaluran kredit akhir kuartal, sebuah cabang mencairkan kredit berjangka Rp 45 miliar dengan agunan mesin pabrik dan tanah hanya berbekal surat pernyataan janji pengurusan Fidusia dan Hak Tanggungan dalam 60 hari pascacair. Tiga bulan kemudian debitur masuk proses PKPU sebelum pengikatan selesai. Risiko apa yang terealisasi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Risiko Hukum — Kelemahan Aspek Yuridis & Pengikatan Agunan | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Legal Risk (juridical defect), stripping secured-creditor standing in PKPU. | **ID:** Risiko Hukum (cacat yuridis), menghilangkan status kreditur separatis dalam PKPU.
  - _Rationale EN_: Correct: Unperfected Hak Tanggungan/Fidusia is a classic juridical defect converting secured credit into unsecured concurrent claims.
  - _Rationale ID_: Benar: Pengikatan agunan yang tidak sempurna merupakan cacat yuridis Risiko Hukum yang menurunkan posisi bank menjadi kreditur konkuren.
- [   ] `opt_1`: **EN:** Market Risk (IRRBB), as PKPU shifts floating sovereign bond yields. | **ID:** Risiko Pasar (IRRBB), karena PKPU mengubah imbal hasil SBN.
  - _Rationale EN_: Unregistered security deeds stem from flawed legal documentation, not market yield fluctuations.
  - _Rationale ID_: Ketiadaan pengikatan jaminan yang sah bersumber dari kelalaian aspek hukum kontrak, bukan fluktuasi suku bunga pasar.
- [   ] `opt_2`: **EN:** Strategic Risk, because expanding factory machinery lending always violates OJK licensing scopes. | **ID:** Risiko Stratejik, karena pembiayaan mesin pabrik selalu melampaui izin usaha bank umum.
  - _Rationale EN_: Lending against factory assets is permissible when legally perfected; the defect here is unperfected collateral registration.
  - _Rationale ID_: Pembiayaan aset mesin sah dilakukan; kegagalannya terletak pada pencairan dana sebelum pengikatan jaminan selesai.
- [   ] `opt_3`: **EN:** Liquidity Risk (NSFR), because unperfected Fidusia increases 30-day retail deposit run-off factors. | **ID:** Risiko Likuiditas (NSFR), karena Fidusia belum terbit otomatis menaikkan faktor penarikan simpanan ritel 30 hari.
  - _Rationale EN_: Unperfected collateral weakens recovery and legal standing, rather than directly changing retail deposit run-off factors.
  - _Rationale ID_: Cacat pengikatan jaminan melemahkan hak eksekusi hukum, bukan menaikkan faktor penarikan simpanan nasabah ritel.

- **Explanation (EN)**: Under POJK 18/2016, Legal Risk stems from litigation and juridical defects—including unperfected collateral (Hak Tanggungan/Fidusia) or missing corporate approvals—leaving the bank downgraded from preferred secured creditor to unsecured concurrent creditor in PKPU/bankruptcy.
- **Explanation (ID)**: Risiko Hukum dalam POJK 18/2016 mencakup kelemahan aspek yuridis seperti tidak sempurnanya pengikatan agunan (Hak Tanggungan/Fidusia) yang mengakibatkan bank kehilangan hak preferen dalam PKPU atau kepailitan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0044 — bank_comp_rep | L5 (Evaluate / complex_case)

- **EN Stem**: After a 6-hour mobile-banking login disruption, false viral posts claim a commercial bank suffered a complete core-system collapse and froze customer deposits, triggering long ATM queues across major cities. What coordinated Reputational Risk response best restores confidence?
- **ID Stem**: Setelah gangguan login mobile banking selama 6 jam, unggahan viral hoaks mengeklaim suatu bank mengalami keruntuhan sistem inti dan membekukan simpanan nasabah sehingga memicu antrean ATM panjang di kota besar. Respons Risiko Reputasi terpadu mana yang paling efektif memulihkan kepercayaan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Risiko Reputasi — Manajemen Krisis & Kepercayaan Pemangku Kepentingan | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Threaten individual retail depositors posting queue photos with criminal defamation suits prior to restoring login stability. | **ID:** Ancam nasabah ritel yang mengunggah foto antrean ATM dengan gugatan pencemaran nama baik sebelum layanan pulih stabil.
  - _Rationale EN_: Hostile legal threats against anxious customers escalate viral outrage and deepen reputational harm.
  - _Rationale ID_: Ancaman hukum terhadap nasabah yang cemas memperbesar kemarahan publik dan memperburuk krisis reputasi.
- [KEY] `opt_1`: **EN:** Issue factual briefings via official channels, stock ATM cash, and notify OJK/LPS. | **ID:** Terbitkan klarifikasi resmi faktual, perkuat kas ATM, dan lapor OJK/LPS.
  - _Rationale EN_: Correct: Prompt factual transparency paired with visible cash availability and supervisory coordination halts rumor-driven panic.
  - _Rationale ID_: Benar: Keterbukaan informasi faktual secara cepat disertai ketersediaan uang tunai ATM dan koordinasi OJK/LPS meredam kepanikan nasabah.
- [   ] `opt_2`: **EN:** Silence all official social-media accounts for 72 hours so rumors fade naturally without acknowledging the 6-hour login glitch. | **ID:** Hentikan seluruh komentar pada kanal media sosial resmi selama 72 jam agar isu mereda sendiri tanpa mengakui gangguan 6 jam.
  - _Rationale EN_: Information vacuums during banking rumors accelerate panic withdrawals and confirm suspicion.
  - _Rationale ID_: Kekosongan informasi saat beredar isu bank justru memperparah kepanikan dan memicu penarikan dana massal.
- [   ] `opt_3`: **EN:** Lower daily ATM cash limits to Rp 500,000 without explanation. | **ID:** Turunkan batas tarik ATM menjadi Rp 500.000 tanpa penjelasan.
  - _Rationale EN_: Unexplained withdrawal caps convince depositors that the bank truly froze funds, turning rumors into a self-fulfilling run.
  - _Rationale ID_: Pembatasan tarik tunai mendadak tanpa penjelasan justru meyakinkan nasabah bahwa rumor pembekuan dana itu benar.

- **Explanation (EN)**: POJK 18/2016 defines Reputational Risk as loss of stakeholder trust caused by negative public perception. Effective crisis management combines verified rapid communication, operational cash visibility, and proactive OJK/LPS alignment.
- **Explanation (ID)**: POJK 18/2016 mendefinisikan Risiko Reputasi sebagai menurunnya tingkat kepercayaan pemangku kepentingan akibat persepsi negatif. Penanganannya menuntut komunikasi transparan terverifikasi, kecukupan pasokan kas ATM, dan koordinasi OJK/LPS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0045 — bank_comp_rep | L3 (Analyze / situational_judgment)

- **EN Stem**: Despite three years of declining physical foot traffic and rising digital mobile onboarding across competitors, a bank commits 70% of its three-year Rencana Bisnis Bank (RBB) capital expenditure to opening 45 high-rent physical retail branches—yielding 40% below-plan deposit growth and high fixed overhead. Which risk category primarily governs this failure?
- **ID Stem**: Meskipun kunjungan fisik menurun tiga tahun berturut-turut dan pesaing beralih cepat ke akuisisi digital, suatu bank mengucurkan 70% belanja modal Rencana Bisnis Bank (RBB) tiga tahun untuk membuka 45 cabang fisik berbiaya sewa tinggi—mengakibatkan pertumbuhan DPK meleset 40% di bawah target. Jenis risiko apa yang paling utama terwujud?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Risiko Stratejik — Ketepatan RBB & Adaptasi Lingkungan Bisnis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Legal Risk, because opening physical branches requires external notary deeds for property leases. | **ID:** Risiko Hukum, karena pembukaan cabang fisik membutuhkan akta sewa properti di hadapan notaris.
  - _Rationale EN_: Valid lease contracts carry no juridical defect; the loss stems from uneconomic strategic positioning.
  - _Rationale ID_: Kontrak sewa yang sah secara hukum bukan cacat yuridis; kerugian timbul dari kekeliruan arah strategi bisnis.
- [   ] `opt_1`: **EN:** Market Risk, because physical branch property rentals fluctuate with daily Jakarta Interbank Spot USD rates. | **ID:** Risiko Pasar, karena tarif sewa cabang fisik berfluktuasi mengikuti kurs harian USD antarbank.
  - _Rationale EN_: Domestic Rupiah office leases and missed RBB deposit targets sit outside Market Risk trading/FX portfolios.
  - _Rationale ID_: Kegagalan target RBB cabang fisik domestik bukan merupakan eksposur portofolio trading atau valas Risiko Pasar.
- [KEY] `opt_2`: **EN:** Strategic Risk, due to flawed business-strategy decisions and failure to adapt to industry shifts. | **ID:** Risiko Stratejik, akibat ketidaktepatan keputusan strategi bisnis dan kegagalan mengantisipasi perubahan lingkungan industri.
  - _Rationale EN_: Correct: Misallocating long-term RBB capex against structural industry shifts exemplifies Strategic Risk under POJK 18/2016.
  - _Rationale ID_: Benar: Ketidaktepatan alokasi modal RBB dalam membaca pergeseran pasar merupakan inti Risiko Stratejik sesuai POJK 18/2016.
- [   ] `opt_3`: **EN:** Operational Risk, because high commercial lease rents represent internal branch teller embezzlement. | **ID:** Risiko Operasional, karena mahalnya sewa gedung cabang termasuk bentuk penggelapan kas oleh teller.
  - _Rationale EN_: Paying high rent on approved strategic leases is a flawed strategic allocation, not teller fraud.
  - _Rationale ID_: Biaya sewa tinggi akibat ekspansi cabang yang disetujui direksi bukan kecurangan operasional pegawai.

- **Explanation (EN)**: POJK 18/2016 defines Strategic Risk as risk arising from inaccuracy in making and/or executing strategic decisions and failing to anticipate changes in the business environment—monitored continuously against RBB realization.
- **Explanation (ID)**: POJK 18/2016 mendefinisikan Risiko Stratejik sebagai risiko akibat ketidaktepatan dalam pengambilan dan/atau pelaksanaan suatu keputusan stratejik serta kegagalan mengantisipasi perubahan lingkungan bisnis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0046 — bank_comp_rep | L2 (Apply / situational_judgment)

- **EN Stem**: Compliance transaction monitoring detects a three-month-old trading shell company receiving structured cash deposits repeatedly just under Rp 500 million across multiple branches, followed by immediate wire transfers offshore, while refusing to identify its true Beneficial Owner. What action must the Compliance unit execute?
- **ID Stem**: Pemantauan transaksi kepatuhan mendeteksi perusahaan dagang baru berusia tiga bulan menerima setoran tunai terstruktur berulang kali tepat di bawah Rp 500 juta di beberapa cabang, lalu langsung ditransfer ke luar negeri, serta menolak mengungkap Pemilik Manfaat (Beneficial Owner) sebenarnya. Tindakan apa yang wajib dilakukan unit Kepatuhan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Risiko Kepatuhan — Penerapan APU-PPT & Pelaporan LTKM | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ignore the pattern since each cash deposit stays under Rp 500 million. | **ID:** Abaikan pola tersebut karena tiap setoran di bawah Rp 500 juta.
  - _Rationale EN_: Structured smurfing designed specifically to stay under cash thresholds is a classic indicator triggering mandatory LTKM/STR.
  - _Rationale ID_: Pemecahan transaksi (structuring) agar lolos batas tunai justru merupakan indikator utama transaksi keuangan mencurigakan (LTKM).
- [   ] `opt_1`: **EN:** Ask the branch relationship manager to warn the client that PPATK scrutiny will trigger if deposits continue next week. | **ID:** Minta manajer hubungan cabang memperingatkan nasabah bahwa PPATK akan memeriksa jika setoran berlanjut minggu depan.
  - _Rationale EN_: Warning a customer about an impending AML investigation/LTKM filing constitutes illegal tipping-off.
  - _Rationale ID_: Memberi tahu nasabah tentang rencana pelaporan LTKM melanggar larangan tegas anti-tipping-off dalam hukum APU-PPT.
- [   ] `opt_2`: **EN:** Accept the corporate secretary’s name as Beneficial Owner automatically without checking underlying ownership structure. | **ID:** Catat nama sekretaris perusahaan otomatis sebagai Pemilik Manfaat tanpa menelusuri struktur kepemilikan saham sebenarnya.
  - _Rationale EN_: Beneficial Owner rules require tracing natural persons holding ultimate ownership or control, never nominee clerks.
  - _Rationale ID_: Verifikasi Pemilik Manfaat wajib menelusuri orang perseorangan pengendali akhir, bukan sekadar staf nominee.
- [KEY] `opt_3`: **EN:** Execute EDD, exit opaque BO relationships, and file LTKM to PPATK without tipping off. | **ID:** Jalankan EDD, putus hubungan jika BO buram, dan lapor LTKM tanpa tipping-off.
  - _Rationale EN_: Correct: Indonesian APU-PPT rules require EDD, Beneficial Owner transparency, confidential LTKM filing, and strict anti-tipping-off compliance.
  - _Rationale ID_: Benar: Ketentuan APU-PPT mewajibkan EDD, kejelasan Pemilik Manfaat, pelaporan LTKM rahasia ke PPATK, serta larangan membocorkan (anti-tipping-off).

- **Explanation (EN)**: Preventing Compliance Risk under OJK APU-PPT mandates verifying true Beneficial Owners, applying EDD to high-risk shell entities, filing confidential LTKM reports to PPATK on structured transfers, and strictly prohibiting tipping-off.
- **Explanation (ID)**: Pengendalian Risiko Kepatuhan APU-PPT mewajibkan identifikasi Pemilik Manfaat (Beneficial Owner) asli, penerapan EDD pada entitas berisiko tinggi, pelaporan LTKM rahasia kepada PPATK atas indikasi structuring, serta kepatuhan larangan tipping-off.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0047 — bank_comp_rep | L1 (Understand / conceptual)

- **EN Stem**: Every semi-annual reporting cycle, Indonesian commercial banks submit self-assessments of Tingkat Kesehatan Bank berbasis Risiko (RBBR / TKS) to OJK. Which four core assessment factors form the RBBR composite framework?
- **ID Stem**: Setiap periode pelaporan semesteran, bank umum di Indonesia menyampaikan penilaian mandiri Tingkat Kesehatan Bank berbasis Risiko (RBBR / TKS) kepada OJK. Empat faktor penilaian utama manakah yang membentuk kerangka komposit RBBR tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Tingkat Kesehatan Bank Berbasis Risiko (RBBR / RGEC) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Profil Risiko, Good Corporate Governance (GCG), Rentabilitas, and Permodalan. | **ID:** Profil Risiko, Good Corporate Governance, Rentabilitas, dan Permodalan.
  - _Rationale EN_: Correct: Risk Profile, GCG, Earnings, and Capital constitute the four statutory RBBR (RGEC) pillars in Indonesia.
  - _Rationale ID_: Benar: Keempat faktor tersebut (RGEC: Risk Profile, GCG, Earnings, Capital) merupakan komponen resmi TKS berbasis risiko OJK.
- [   ] `opt_1`: **EN:** Capital, Asset Quality, Management, Earnings, and Liquidity excluding GCG and Strategic Risk. | **ID:** Permodalan, Kualitas Aset, Manajemen, Rentabilitas, dan Likuiditas tanpa GCG serta Risiko Stratejik.
  - _Rationale EN_: CAMELS was replaced by the modern Risk-Based Bank Rating (RGEC) framework incorporating GCG and all 8 risks.
  - _Rationale ID_: Pendekatan CAMELS lama telah digantikan kerangka RGEC berbasis risiko yang memasukkan GCG serta profil 8 jenis risiko.
- [   ] `opt_2`: **EN:** Share Price Volatility, Market Capitalization, Branch Headcount, and Net Fee Income. | **ID:** Volatilitas Harga Saham, Kapitalisasi Pasar, Jumlah Pegawai Cabang, dan Pendapatan Berbasis Komisi.
  - _Rationale EN_: Equity market capitalization and headcount are not statutory OJK soundness assessment factors.
  - _Rationale ID_: Kapitalisasi pasar saham dan jumlah pegawai bukan faktor penentu peringkat kesehatan bank OJK.
- [   ] `opt_3`: **EN:** LCR Ratio, PDN Ratio, Loan Disbursement Volume, and Marketing Customer NPS Score. | **ID:** Rasio LCR, Rasio PDN, Volume Penyaluran Kredit, dan Skor Kepuasan Pelanggan NPS.
  - _Rationale EN_: LCR and PDN feed inside Risk Profile sub-metrics rather than representing the four overarching RBBR factors.
  - _Rationale ID_: Rasio LCR dan PDN adalah indikator di dalam faktor Profil Risiko, bukan empat faktor utama RBBR.

- **Explanation (EN)**: OJK Risk-Based Bank Rating (RBBR / RGEC) integrates four pillars on a 1 (strongest) to 5 (weakest) scale: Risk Profile (8 risk types), Good Corporate Governance (GCG), Earnings (Rentabilitas), and Capital (Permodalan).
- **Explanation (ID)**: Penilaian Tingkat Kesehatan Bank berbasis Risiko (RBBR / RGEC) OJK menilai empat faktor utama pada skala Peringkat Komposit 1–5: Profil Risiko (8 jenis risiko), Tata Kelola (GCG), Rentabilitas, dan Permodalan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0048 — bank_comp_rep | L3 (Analyze / situational_judgment)

- **EN Stem**: Assessing Compliance Risk for its semi-annual RBBR profile, a bank records Inherent Risk as "Moderate-to-High" due to complex cross-border remittance volume, while recent OJK sanctions over late AML/STR filings push Kualitas Penerapan Manajemen Risiko (KPMR) down to "Unsatisfactory" (Grade 4). How does weak KPMR affect the resulting Compliance Net Risk rating?
- **ID Stem**: Saat menilai Profil Risiko Kepatuhan untuk laporan RBBR semesteran, suatu bank mencatat Risiko Inheren "Sedang-Tinggi" akibat tingginya volume remitansi lintas negara, sementara sanksi OJK atas keterlambatan laporan APU-PPT menurunkan Kualitas Penerapan Manajemen Risiko (KPMR) ke "Kurang Memadai" (Peringkat 4). Bagaimana dampak KPMR lemah tersebut terhadap Peringkat Risiko Kepatuhan Neto?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Matriks Risiko Inheren vs Kualitas Penerapan Manajemen Risiko (KPMR) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The bank may average its Strong Credit KPMR with Unsatisfactory Compliance KPMR to maintain a Grade 2 rating. | **ID:** Bank dapat merata-ratakan KPMR Kredit yang kuat dengan KPMR Kepatuhan yang lemah agar peringkat tetap bertahan di Peringkat 2.
  - _Rationale EN_: Severe compliance failures and regulatory sanctions prevent averaging away Compliance KPMR weaknesses.
  - _Rationale ID_: Kelemahan serius di fungsi kepatuhan dan sanksi regulator tidak dapat ditutupi secara mekanis oleh nilai kredit.
- [KEY] `opt_1`: **EN:** Weak KPMR pushes Net Compliance Risk to High (4), triggering supervisory action. | **ID:** KPMR lemah menaikkan Risiko Neto ke Tinggi (4) dan memicu perbaikan wajib.
  - _Rationale EN_: Correct: Unsatisfactory KPMR cannot offset Moderate-to-High inherent exposure and worsens the resulting Net Risk grade.
  - _Rationale ID_: Benar: KPMR yang kurang memadai gagal meredam eksposur inheren sehingga memperburuk peringkat risiko neto bank.
- [   ] `opt_2`: **EN:** Strong branch remittance fee revenue cancels out Unsatisfactory KPMR so Net Risk drops to Low (Grade 1). | **ID:** Tingginya pendapatan komisi remitansi cabang menghapus dampak KPMR lemah sehingga Risiko Neto turun menjadi Rendah (Peringkat 1).
  - _Rationale EN_: Profitability sits in the Earnings factor and never masks defective Risk Management Quality (KPMR).
  - _Rationale ID_: Keuntungan komisi masuk faktor Rentabilitas dan tidak pernah menutupi kelemahan KPMR dalam Profil Risiko.
- [   ] `opt_3`: **EN:** Net Compliance Risk stays strictly equal to Inherent Risk because KPMR carries zero weight inside RBBR scoring. | **ID:** Risiko Neto selalu sama persis dengan Risiko Inheren karena KPMR tidak memiliki bobot dalam penilaian RBBR.
  - _Rationale EN_: RBBR Risk Profile explicitly synthesizes both Inherent Risk and KPMR across all 8 banking risks.
  - _Rationale ID_: Penilaian Profil Risiko RBBR secara eksplisit memadukan tingkat Risiko Inheren dan kualitas KPMR.

- **Explanation (EN)**: Within the OJK RBBR Risk Profile matrix, each of the 8 risks pairs Inherent Risk (1–5) with KPMR (1–5: Strong to Unsatisfactory). When Inherent Risk is elevated and KPMR is Unsatisfactory (4), Net Risk escalates toward High (4) and requires Board-monitored corrective actions.
- **Explanation (ID)**: Dalam matriks Profil Risiko RBBR OJK, setiap jenis risiko menggabungkan Risiko Inheren dan KPMR. Ketika Risiko Inheren tinggi dan KPMR dinilai Kurang Memadai (4), Peringkat Risiko Neto meningkat ke Tinggi dan mewajibkan rencana tindak perbaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0049 — bank_comp_rep | L1 (Understand / conceptual)

- **EN Stem**: A mid-sized commercial bank proposes assigning its Compliance Director (Direktur Kepatuhan) concurrent leadership over Corporate Loan Origination and Treasury Sales to save one Board seat. Why does OJK banking governance prohibit this dual assignment?
- **ID Stem**: Sebuah bank menengah mengusulkan agar Direktur Kepatuhan merangkap sebagai pimpinan Penyaluran Kredit Korporasi dan Penjualan Tresuri guna menghemat satu kursi Direksi. Mengapa tata kelola perbankan OJK melarang rangkap jabatan tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Independensi Fungsi & Direktur Kepatuhan Bank | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Because Compliance Directors oversee only physical branch security guards rather than regulatory banking compliance. | **ID:** Karena Direktur Kepatuhan hanya membawahi keamanan fisik cabang, bukan kepatuhan regulasi perbankan.
  - _Rationale EN_: The Compliance Director governs enterprise compliance culture, APU-PPT, and regulatory adherence across all bank activities.
  - _Rationale ID_: Direktur Kepatuhan bertanggung jawab atas budaya kepatuhan, APU-PPT, dan ketaatan regulasi di seluruh lini bank.
- [   ] `opt_1`: **EN:** Because Indonesian corporate law limits all commercial banks to a maximum of two Board Directors total. | **ID:** Karena hukum perseroan Indonesia membatasi setiap bank umum maksimal hanya memiliki dua orang Direksi.
  - _Rationale EN_: Commercial banks require at least three Board Directors under OJK GCG rules, not a two-director ceiling.
  - _Rationale ID_: Ketentuan GCG OJK justru mensyaratkan jumlah minimal anggota Direksi bank umum paling sedikit tiga orang.
- [KEY] `opt_2`: **EN:** Compliance Director must stay independent of lending, treasury, and revenue units. | **ID:** Direktur Kepatuhan wajib independen dari fungsi kredit, tresuri, dan pencetak laba.
  - _Rationale EN_: Correct: Commercial revenue targets conflict directly with the Compliance Director’s duty to halt non-compliant transactions.
  - _Rationale ID_: Benar: Target pendapatan bisnis komersial berbenturan langsung dengan tugas Direktur Kepatuhan dalam mencegah pelanggaran regulasi.
- [   ] `opt_3`: **EN:** Because the Compliance Director is prohibited from attending Board of Directors meetings alongside credit directors. | **ID:** Karena Direktur Kepatuhan dilarang menghadiri rapat Direksi bersama direktur yang menangani perkreditan.
  - _Rationale EN_: The Compliance Director participates actively in BOD meetings to challenge compliance risks; the ban covers commercial operational authority.
  - _Rationale ID_: Direktur Kepatuhan justru wajib hadir di rapat Direksi untuk memberi pandangan kepatuhan; larangannya adalah merangkap fungsi komersial.

- **Explanation (EN)**: OJK Compliance and GCG rules safeguard Compliance Director independence by prohibiting concurrent supervision of business/revenue-generating operations such as lending, treasury funding/trading, or accounting/operations.
- **Explanation (ID)**: Ketentuan Fungsi Kepatuhan & GCG OJK menjaga independensi Direktur Kepatuhan dengan melarang perangkapan jabatan atas fungsi bisnis pencetak pendapatan seperti perkreditan, tresuri, maupun akuntansi keuangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BSMR-BANK-RISK-0050 — bank_comp_rep | L5 (Evaluate / complex_case)

- **EN Stem**: An unapproved core-database script corrupts two days of customer clearing settlements and exposes unencrypted customer account statements externally. Within 48 hours, OJK issues a regulatory sanction notice, corporate clients file breach-of-contract claims, negative press triggers institutional deposit withdrawals, and LCR falls by 18 percentage points. Which integrated risk governance conclusion is most accurate?
- **ID Stem**: Skrip basis data inti tanpa persetujuan merusak penyelesaian kliring nasabah selama dua hari sekaligus membocorkan data rekening tak terenkripsi ke pihak luar. Dalam 48 jam, OJK melayangkan sanksi administratif, nasabah korporasi mengajukan gugatan wanprestasi, pemberitaan negatif memicu penarikan dana institusi, dan rasio LCR anjlok 18 poin persentase. Kesimpulan tata kelola risiko terintegrasi manakah yang paling tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OJK-POJK18-RISK` — POJK No. 18/POJK.03/2016 tentang Penerapan Manajemen Risiko bagi Bank Umum (dengan Pencabutan Parsial Pasal 20, 21, 22, 24 oleh POJK No. 13/POJK.03/2021) (Section: Integrasi 8 Jenis Risiko & Penanganan Krisis Lintas Risiko | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Treat the episode strictly as an isolated IT Operational bug handled solely by database engineers without involving ALCO or Legal. | **ID:** Perlakukan peristiwa ini semata sebagai gangguan operasional TI biasa yang cukup ditangani teknisi basis data tanpa melibatkan ALCO atau Legal.
  - _Rationale EN_: Silently keeping an 18-point LCR drop and corporate lawsuits inside IT creates catastrophic enterprise blind spots.
  - _Rationale ID_: Mengisolasi penurunan LCR 18 poin dan gugatan korporasi hanya di tim TI menciptakan kegagalan koordinasi krisis yang fatal.
- [   ] `opt_1`: **EN:** Classify the 18-point LCR decline purely as Strategic Risk so Treasury need not mobilize HQLA Contingency Funding. | **ID:** Klasifikasikan penurunan LCR 18 poin hanya sebagai Risiko Stratejik agar Tresuri tidak perlu mengaktifkan Rencana Pendanaan Darurat HQLA.
  - _Rationale EN_: Relabeling an acute deposit run does not stop cash outflows or remove the need for CFP liquidity execution.
  - _Rationale ID_: Mengganti label jenis risiko tidak menghentikan penarikan DPK maupun kebutuhan likuiditas darurat CFP.
- [   ] `opt_2`: **EN:** Offset OJK fines and claims against Stage 1 credit reserves. | **ID:** Tutup denda OJK dan klaim korporasi memakai cadangan Stage 1.
  - _Rationale EN_: Stage 1 ECL reserves exclusively cover expected loan losses under PSAK 71, never operational/legal fines.
  - _Rationale ID_: Cadangan CKPN Stage 1 khusus untuk ekspektasi kerugian kredit PSAK 71, bukan untuk membayar denda kepatuhan atau tuntutan hukum.
- [KEY] `opt_3`: **EN:** Operational outage cascaded into Compliance, Legal, Reputational, and Liquidity risk. | **ID:** Kegagalan operasional merambat ke risiko Kepatuhan, Hukum, Reputasi, dan Likuiditas.
  - _Rationale EN_: Correct: Risk contagion demonstrates why POJK 18/2016 requires enterprise-wide integrated governance across all 8 risk types.
  - _Rationale ID_: Benar: Efek rambatan risiko membuktikan pentingnya pengelolaan terpadu seluruh 8 jenis risiko POJK 18/2016 secara bersamaan.

- **Explanation (EN)**: Banking risks rarely remain siloed. An Operational IT change-control breakdown routinely triggers Compliance penalties, Legal liability, Reputational damage, and Liquidity stress—requiring integrated BOD/CRO, ALCO, Compliance, Legal, and BCP execution.
- **Explanation (ID)**: Delapan jenis risiko perbankan saling terhubung erat. Kegagalan kontrol operasional TI dapat segera memicu Risiko Kepatuhan (sanksi), Risiko Hukum (gugatan), Risiko Reputasi (hilangnya kepercayaan), hingga Risiko Likuiditas (penarikan DPK) yang harus dikendalikan terpadu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

