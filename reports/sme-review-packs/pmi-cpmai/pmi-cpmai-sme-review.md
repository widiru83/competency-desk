# SME Offline Review Sheet — PMI-CPMAI (v1.6.0)

- **Generated**: `2026-12-29T22:49:58.939Z`
- **Package Version**: `v1.6.0`
- **Package SHA-256**: `d8afcf1ae131e108223ec7f1f326bc7091305f59aa663256fa862c908df7b996`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## PMI-CPMAI-0001 — Responsible AI | L3 (Analyze / situational_judgment)

- **EN Stem**: Before go-live, a small-business credit underwriting model meets its 0.87 ROC-AUC target, yet fairness testing shows minority-owned firms in legacy postal corridors receive approvals far below comparable peer firms. How should the AI project manager respond?
- **ID Stem**: Sebelum peluncuran, model penjaminan kredit UMKM melampaui target ROC-AUC 0,87, namun uji keadilan menunjukkan usaha milik kelompok minoritas di koridor pos lama disetujui jauh lebih rendah dibanding usaha sebanding. Bagaimana seharusnya manajer proyek AI bertindak?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-AI-RMF-ISO42001` — NIST AI Risk Management Framework (AI RMF 1.0), ISO/IEC 42001:2023 & OECD AI Principles (Section: Bias Testing & Fairness Risk Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Swap the model card note to omit postal-code breakdowns so underwriting launch stays on schedule. | **ID:** Ubah catatan model card untuk menghapus rincian kode pos agar jadwal peluncuran penjaminan tetap terjaga.
  - _Rationale EN_: Suppressing fairness disclosures hides known risk from oversight reviewers and violates responsible AI transparency norms.
  - _Rationale ID_: Menyembunyikan laporan bias menutupi risiko yang diketahui dari pengawas dan melanggar prinsip transparansi AI.
- [KEY] `opt_1`: **EN:** Hold launch, audit proxy features, mitigate bias, and retest subgroup parity. | **ID:** Tunda rilis, audit fitur proksi, mitigasi bias, dan uji ulang paritas.
  - _Rationale EN_: Correct: High-stakes lending requires resolving disproportionate subgroup outcomes and proxy correlations before production launch.
  - _Rationale ID_: Benar: Kredit berisiko tinggi menuntut penyelesaian ketimpangan subkelompok dan korelasi proksi sebelum rilis produksi.
- [   ] `opt_2`: **EN:** Launch now because aggregate ROC-AUC meets target and postal codes are lawful. | **ID:** Rilis sekarang karena ROC-AUC agregat terpenuhi dan kode pos legal.
  - _Rationale EN_: Aggregate metrics mask discriminatory subgroup harm, and postal codes frequently act as unlawful demographic proxies.
  - _Rationale ID_: Metrik agregat menyembunyikan dampak diskriminatif subkelompok, dan kode pos kerap menjadi proksi demografis.
- [   ] `opt_3`: **EN:** Raise the global approval score cutoff equally across all segments to shrink total default volume. | **ID:** Naikkan ambang batas skor persetujuan secara merata di semua segmen untuk menekan total gagal bayar.
  - _Rationale EN_: A stricter uniform cutoff can leave or worsen relative approval gaps between advantaged and disadvantaged groups.
  - _Rationale ID_: Ambang seragam yang lebih ketat dapat mempertahankan atau memperlebar kesenjangan persetujuan relatif antarkelompok.

- **Explanation (EN)**: Overall predictive accuracy does not establish equitable outcomes. Under responsible AI risk management, teams must halt deployment upon detecting material subgroup disparity, investigate proxy variables such as ZIP/postal codes, mitigate the root bias, and re-run fairness validation.
- **Explanation (ID)**: Akurasi prediktif agregat tidak menjamin hasil yang adil. Pada manajemen risiko AI yang bertanggung jawab, tim wajib menahan rilis saat ditemukan ketimpangan subkelompok, menelusuri variabel proksi seperti kode pos, melakukan mitigasi bias, lalu memvalidasi ulang keadilan model.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0002 — Responsible AI | L2 (Apply / analytical)

- **EN Stem**: An automated resume-screening pilot shortlists 40 of 100 applicants from Group A (highest selection rate) and 28 of 100 applicants from Group B. Using the four-fifths (0.80) adverse-impact guideline, what is Group B’s Disparate Impact Ratio (DIR) and its compliance status?
- **ID Stem**: Uji coba penyaringan CV otomatis meloloskan 40 dari 100 pelamar Kelompok A (rasio tertinggi) dan 28 dari 100 pelamar Kelompok B. Memakai pedoman dampak merugikan empat per lima (0,80), berapa Disparate Impact Ratio (DIR) Kelompok B dan status kepatuhannya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-AI-RMF-ISO42001` — NIST AI Risk Management Framework (AI RMF 1.0), ISO/IEC 42001:2023 & OECD AI Principles (Section: Quantitative Adverse Impact & Fairness Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 0.12, representing the raw percentage-point gap rather than the multiplicative selection ratio. | **ID:** 0,12, mewakili selisih poin persentase mentah bukan rasio perkalian tingkat seleksi.
  - _Rationale EN_: The four-fifths guideline uses a ratio (0.28 / 0.40), not the arithmetic difference (0.40 - 0.28).
  - _Rationale ID_: Pedoman empat per lima menggunakan rasio (0,28 / 0,40), bukan selisih aritmetika (0,40 - 0,28).
- [   ] `opt_1`: **EN:** 0.88, dividing Group B selections by the combined 68 shortlisted candidates across both groups. | **ID:** 0,88, membagi seleksi Kelompok B dengan total 68 kandidat yang lolos dari kedua kelompok.
  - _Rationale EN_: Using pooled selections as denominator ignores cohort sizes and fails to compare subgroup selection rates.
  - _Rationale ID_: Memakai total kandidat lolos mengabaikan ukuran masing-masing kohort dan gagal membandingkan tingkat seleksi antarkelompok.
- [KEY] `opt_2`: **EN:** 0.70, falling below the 0.80 guideline and flagging potential adverse impact for review. | **ID:** 0,70, berada di bawah pedoman 0,80 sehingga menandai potensi dampak merugikan untuk ditinjau.
  - _Rationale EN_: Correct: Selection rates are 28% / 40% = 0.70, which is below the 0.80 four-fifths threshold and warrants root-cause analysis.
  - _Rationale ID_: Benar: Rasio kelolosan 28% / 40% = 0,70, berada di bawah ambang 0,80 sehingga memerlukan investigasi akar masalah.
- [   ] `opt_3`: **EN:** 1.43, exceeding the 0.80 guideline because the privileged rate was placed in the numerator. | **ID:** 1,43, melampaui pedoman 0,80 karena tingkat seleksi kelompok referensi diletakkan sebagai pembilang.
  - _Rationale EN_: Inverting the ratio compares A over B instead of measuring whether the lower-selected group reaches at least 80% of A.
  - _Rationale ID_: Membalik rasio membandingkan A terhadap B alih-alih menguji apakah kelompok lebih rendah mencapai minimal 80% dari A.

- **Explanation (EN)**: Disparate Impact Ratio divides the protected group selection rate by the reference group selection rate. A ratio of 0.70 (< 0.80) signals adverse impact requiring validation of job relatedness, feature correlation, and less discriminatory alternatives.
- **Explanation (ID)**: Disparate Impact Ratio membagi tingkat seleksi kelompok terlindungi dengan kelompok referensi. Rasio 0,70 (< 0,80) menandakan potensi dampak merugikan yang menuntut evaluasi relevansi fitur dan alternatif yang lebih adil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0003 — Responsible AI | L1 (Understand / conceptual)

- **EN Stem**: Chest-radiology triage physicians distrust a pneumonia-risk classifier that surfaces a raw probability score without case cues or documented operating limits. Which explainability package best clarifies both individual predictions and overall system boundaries?
- **ID Stem**: Dokter triase radiologi dada enggan memercayai pengklasifikasi risiko pneumonia yang sekadar menampilkan angka probabilitas tanpa petunjuk kasus atau batas operasional. Paket eksplanabilitas mana yang paling tepat memperjelas prediksi individu sekaligus batasan sistem?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-AI-RMF-ISO42001` — NIST AI Risk Management Framework (AI RMF 1.0), ISO/IEC 42001:2023 & OECD AI Principles (Section: Explainability, Interpretability & Model Documentation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Publish raw neural network weight matrices in the clinical portal so physicians can inspect exact floats. | **ID:** Publikasikan matriks bobot jaringan saraf mentah di portal klinis agar dokter dapat memeriksa angka aslinya.
  - _Rationale EN_: Millions of opaque parameter weights offer zero actionable interpretability to clinicians during time-critical triage.
  - _Rationale ID_: Jutaan bobot parameter mentah tidak memberi keterbacaan praktis bagi dokter saat triase darurat.
- [   ] `opt_1`: **EN:** Replace SHAP overlays with a single headline accuracy badge asserting the model beats average readers. | **ID:** Ganti hamparan SHAP dengan lencana akurasi tunggal yang menyatakan model melampaui rata-rata pembaca.
  - _Rationale EN_: A headline badge suppresses case-specific errors and encourages dangerous automation bias in clinical workflows.
  - _Rationale ID_: Lencana akurasi tunggal menutupi kesalahan per kasus dan memicu bias otomasi berbahaya pada alur klinis.
- [   ] `opt_2`: **EN:** Claim LIME heatmaps prove biological causation for flagged scan areas. | **ID:** Klaim peta panas LIME membuktikan sebab biologis area yang ditandai.
  - _Rationale EN_: Post-hoc attribution tools approximate local model correlations rather than establishing causal medical mechanisms.
  - _Rationale ID_: Alat atribusi pasca-hoc mendekati korelasi lokal model, bukan membuktikan mekanisme kausal medis.
- [KEY] `opt_3`: **EN:** Pair local scan attributions with a concise model card documenting cohort limits. | **ID:** Padukan atribusi lokal per scan dengan model card yang memuat batas kohort.
  - _Rationale EN_: Correct: Local attributions support case-level clinical review while model cards communicate intended use, subgroup performance, and caveats.
  - _Rationale ID_: Benar: Atribusi lokal membantu peninjauan kasus individu sedangkan model card menjelaskan tujuan guna, performa kohort, dan keterbatasannya.

- **Explanation (EN)**: Local explainability methods (such as SHAP, LIME, or visual heatmaps) clarify what influenced a single prediction—though they depict correlation, not causation. Pairing them with model cards gives users transparent visibility into intended scope, evaluation cohorts, and known failure modes.
- **Explanation (ID)**: Metode eksplanabilitas lokal seperti SHAP, LIME, atau peta panas menjelaskan faktor pendorong satu prediksi meski bersifat korelatif, bukan kausal. Memadukannya dengan model card memberi transparansi atas ruang lingkup guna, kohort evaluasi, dan pola kegagalan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0004 — Responsible AI | L4 (Evaluate / situational_judgment)

- **EN Stem**: A pharmaceutical pharmacovigilance team proposes letting an NLP extraction pipeline automatically file expedited serious adverse-event reports with health regulators whenever model confidence exceeds 0.85. Which oversight pattern fits this risk profile?
- **ID Stem**: Tim farmakovigilans mengusulkan agar pipeline ekstraksi NLP langsung mengirim laporan kejadian tidak diinginkan serius secara otomatis ke regulator kesehatan bila keyakinan model melebihi 0,85. Pola pengawasan mana yang sesuai dengan profil risiko tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-AI-RMF-ISO42001` — NIST AI Risk Management Framework (AI RMF 1.0), ISO/IEC 42001:2023 & OECD AI Principles (Section: Human-AI Teaming & Risk-Tiered Oversight | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Require human-in-the-loop safety review prior to transmitting any filing. | **ID:** Wajibkan tinjauan keselamatan manusia sebelum setiap laporan dikirimkan.
  - _Rationale EN_: Correct: High-impact, regulated filings require pre-action human verification because model confidence can be miscalibrated on rare events.
  - _Rationale ID_: Benar: Pelaporan regulasi berdampak tinggi memerlukan verifikasi manusia sebelum dikirim karena skor keyakinan model bisa meleset pada kasus langka.
- [   ] `opt_1`: **EN:** Auto-submit all high-confidence filings and audit a random two-percent sample at quarter close. | **ID:** Kirim otomatis semua laporan berkeyakinan tinggi lalu audit sampel acak dua persen di akhir kuartal.
  - _Rationale EN_: Delayed quarterly audits leave false or incomplete serious safety filings uncorrected with regulators for months.
  - _Rationale ID_: Audit triwulanan yang terlambat membiarkan laporan keselamatan keliru atau tidak lengkap berada di regulator selama berbulan-bulan.
- [   ] `opt_2`: **EN:** Send filings directly and CC an intern email inbox for visibility. | **ID:** Kirim laporan langsung lalu CC kotak masuk magang sebagai info.
  - _Rationale EN_: Passive CC notifications provide no preventive gate or qualified medical accountability prior to submission.
  - _Rationale ID_: Notifikasi tembusan pasif tidak menghadirkan gerbang pencegahan ataupun akuntabilitas medis yang berkualifikasi.
- [   ] `opt_3`: **EN:** Raise the confidence cutoff from 0.85 to 0.90 to eliminate the need for safety review altogether. | **ID:** Naikkan ambang keyakinan dari 0,85 ke 0,90 agar tinjauan petugas keselamatan tidak lagi diperlukan.
  - _Rationale EN_: Neural classifiers can remain confidently wrong on out-of-distribution clinical narratives regardless of minor threshold bumps.
  - _Rationale ID_: Pengklasifikasi neural tetap bisa keliru dengan keyakinan tinggi pada narasi klinis langka walau ambang sedikit dinaikkan.

- **Explanation (EN)**: When errors carry severe patient-safety, legal, or regulatory consequences—and actions are difficult to retract—human-in-the-loop (HITL) places qualified experts in front of execution. Human-on-the-loop (monitoring exceptions) fits lower-risk, reversible workflows.
- **Explanation (ID)**: Saat kesalahan berdampak berat pada keselamatan pasien, hukum, atau regulasi serta sulit ditarik kembali, pola human-in-the-loop (HITL) menempatkan pakar sebelum eksekusi. Pola pengawasan pasca-aksi hanya cocok bagi proses berisiko rendah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0005 — Responsible AI | L2 (Apply / conceptual)

- **EN Stem**: A municipal housing-assistance program plans to categorize citizen maintenance complaints using an external cloud LLM API. Raw intake forms include national IDs, bank details, and phone numbers not needed for routing. Which privacy-by-design measure belongs first in the pipeline?
- **ID Stem**: Program bantuan perumahan daerah berencana mengelompokkan keluhan pemeliharaan warga memakai API LLM cloud eksternal. Formulir mentah memuat NIK, nomor rekening, dan telepon yang tidak relevan untuk perutean. Kontrol privacy-by-design mana yang harus ditempatkan pertama kali?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Privacy, Security & Minimization Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Collect blanket citizen waivers so every incoming form can remain unredacted for future model training. | **ID:** Kumpulkan persetujuan umum warga agar seluruh formulir tetap utuh tanpa penyamaran untuk pelatihan masa depan.
  - _Rationale EN_: Broad consent cannot replace purpose limitation or justify transmitting unneeded sensitive records to third-party APIs.
  - _Rationale ID_: Persetujuan umum tidak menggantikan pembatasan tujuan atau membenarkan pengiriman data sensitif berlebih ke API eksternal.
- [KEY] `opt_1`: **EN:** Redact direct identifiers and strip unneeded financial fields locally before any external API call. | **ID:** Samarkan pengenal langsung dan hapus kolom finansial tak perlu secara lokal sebelum memanggil API eksternal.
  - _Rationale EN_: Correct: Data minimization removes unnecessary PII upstream, sharply reducing third-party breach and unauthorized retention exposure.
  - _Rationale ID_: Benar: Minimisasi data menghapus PII yang tidak diperlukan di hulu sehingga menekan risiko kebocoran dan retensi tak sah di pihak ketiga.
- [   ] `opt_2`: **EN:** Append a system prompt asking the hosted vendor model to forget personal fields after answering. | **ID:** Tambahkan system prompt yang meminta model vendor melupakan data pribadi setelah memberikan jawaban.
  - _Rationale EN_: Prompt instructions do not prevent raw PII from traversing vendor networks, gateway logs, or abuse-review caches.
  - _Rationale ID_: Instruksi prompt tidak mencegah PII mentah mengalir ke jaringan vendor, log gateway, atau cache peninjauan.
- [   ] `opt_3`: **EN:** Encrypt the completed classification output in the city database while sending raw forms in plaintext payloads. | **ID:** Enkripsi hasil klasifikasi di basis data kota sembari tetap mengirim formulir mentah dalam payload biasa.
  - _Rationale EN_: Protecting output at rest leaves the upstream exposure of unnecessary PII to the external provider completely intact.
  - _Rationale ID_: Mengamankan output saat disimpan tidak menutup paparan PII mentah ke penyedia eksternal saat inferensi.

- **Explanation (EN)**: Privacy-by-design enforces purpose limitation and data minimization: collect and transmit the smallest attribute set required for the task. Stripping or tokenizing PII locally before invoking third-party inference prevents sensitive data from entering external logs or retention pipelines.
- **Explanation (ID)**: Privacy-by-design menegakkan pembatasan tujuan dan minimisasi data: proses hanya atribut terkecil yang dibutuhkan. Menghapus atau melakukan tokenisasi PII secara lokal sebelum inferensi mencegah data sensitif masuk ke log atau retensi eksternal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0006 — Responsible AI | L5 (Evaluate / complex_case)

- **EN Stem**: A commercial property insurer faces regulator inquiries after an AI-assisted claims tool denied 14% more water-damage claims than prior years. Investigation stalls because the third-party vendor swapped weights mid-quarter, IT logged no input snapshots or model versions, and policyholders have no appeal path. Which accountability architecture fixes these structural gaps?
- **ID Stem**: Perusahaan asuransi properti komersial menghadapi pemeriksaan regulator setelah alat klaim berbasis AI menolak 14% lebih banyak klaim kerusakan air dibanding tahun sebelumnya. Investigasi buntu karena vendor mengganti bobot di tengah kuartal, TI tidak mencatat versi model maupun snapshot input, dan nasabah tak punya jalur banding. Arsitektur akuntabilitas mana yang menutup celah ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-AI-RMF-ISO42001` — NIST AI Risk Management Framework (AI RMF 1.0), ISO/IEC 42001:2023 & OECD AI Principles (Section: Algorithmic Accountability, Audit Trails & Contestability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete older rejection records after thirty days to minimize storage overhead and avoid discovery conflicts. | **ID:** Hapus catatan penolakan lama setelah tiga puluh hari guna menekan biaya penyimpanan dan mencegah sengketa hukum.
  - _Rationale EN_: Premature destruction undermines regulatory audit obligations and prevents investigating systemic denial drift.
  - _Rationale ID_: Penghapusan prematur melanggar kewajiban audit regulasi serta menghalangi penelusuran penyimpangan penolakan.
- [   ] `opt_1`: **EN:** Distribute accountability equally across an ad-hoc Slack channel so no single leader becomes a bottleneck. | **ID:** Sebarkan tanggung jawab merata di kanal Slack lintas tim agar tidak ada satu pimpinan pun yang menjadi hambatan.
  - _Rationale EN_: Diffused group ownership without a single named decision authority leaves remediation and approvals unowned.
  - _Rationale ID_: Kepemilikan kelompok yang kabur tanpa satu otoritas jelas membuat persetujuan dan perbaikan terbengkalai.
- [KEY] `opt_2`: **EN:** Assign an accountable internal owner, enforce versioned decision audit logs, contract change-notices, and provide human appeal review. | **ID:** Tetapkan pemilik internal yang akuntabel, wajibkan log audit berversi, kontrak pemberitahuan perubahan, dan tinjauan banding manusia.
  - _Rationale EN_: Correct: Named ownership, immutable lineage logging, vendor change control, and contestability establish auditable end-to-end accountability.
  - _Rationale ID_: Benar: Pemilik yang jelas, log silsilah tak berubah, kendali perubahan vendor, dan jalur banding membentuk akuntabilitas menyeluruh.
- [   ] `opt_3`: **EN:** Transfer contractual liability for claim outcomes entirely to the SaaS vendor while keeping local logging disabled. | **ID:** Alihkan seluruh tanggung jawab hukum klaim kepada vendor SaaS sembari tetap menonaktifkan pencatatan log lokal.
  - _Rationale EN_: Regulated insurers retain non-delegable accountability for fair claims decisions and must preserve reconstructable evidence.
  - _Rationale ID_: Perusahaan asuransi teregulasi tetap memikul akuntabilitas atas keputusan klaim dan wajib menyimpan bukti rekonstruksi.

- **Explanation (EN)**: Outsourcing model execution does not outsource accountability. An auditable AI management system requires a single accountable internal owner, immutable per-decision records (model SHA, inputs, score, policy threshold, human override), vendor change-notification gates, and a timely appeal channel for affected claimants.
- **Explanation (ID)**: Mengalihdayakan eksekusi model tidak mengalihkan akuntabilitas. Sistem manajemen AI yang dapat diaudit menuntut satu pemilik internal yang bertanggung jawab, catatan keputusan berversi (versi model, input, skor, ambang kebijakan, intervensi manusia), kendali perubahan vendor, serta mekanisme banding bagi nasabah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0007 — Responsible AI | L2 (Apply / situational_judgment)

- **EN Stem**: An internal assistant for wealth advisors occasionally invents municipal-bond yield figures when clients inquire about securities outside the approved research repository. Which control combination best curtails fabricated outputs without blocking legitimate lookups?
- **ID Stem**: Asisten internal bagi penasihat kekayaan sesekali mengarang angka imbal hasil obligasi daerah saat klien menanyakan efek di luar repositori riset resmi. Kombinasi kontrol mana yang paling efektif menekan keluaran fiktif tanpa menghambat pencarian sah?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OWASP-LLM-2026` — OWASP Top 10 for Large Language Model & Generative AI Applications (2026 Release) (Section: Misinformation, Hallucination & Grounding Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increase sampling temperature to 1.2 so the model explores wider phrasing across financial disclaimers. | **ID:** Naikkan temperature sampling ke 1,2 agar model menghasilkan variasi kalimat lebih luas pada sanggahan finansial.
  - _Rationale EN_: Higher temperature increases randomness and typically worsens factual fabrication on numeric disclosures.
  - _Rationale ID_: Temperature tinggi memperbesar keacakan dan justru memperparah halusinasi fakta pada angka finansial.
- [   ] `opt_1`: **EN:** Append a tiny footer warning advisors to double-check every figure while removing source document links. | **ID:** Sematkan catatan kaki kecil agar penasihat memeriksa ulang semua angka sembari menghapus tautan sumber dokumen.
  - _Rationale EN_: Removing citations slows verification and makes advisors more likely to miss subtle numerical fabrications.
  - _Rationale ID_: Menghapus tautan sumber memperlambat verifikasi sehingga penasihat lebih sulit mendeteksi angka karangan.
- [   ] `opt_2`: **EN:** Fine-tune the base LLM on expired quarterly PDFs to memorize yields. | **ID:** Fine-tune LLM dasar pada PDF lama agar imbal hasil dihafal bobot.
  - _Rationale EN_: Static fine-tuning freezes stale bond yields and fails to prevent hallucinated numbers on new inquiries.
  - _Rationale ID_: Fine-tuning statis membekukan imbal hasil kedaluwarsa dan tidak mencegah angka fiktif pada pertanyaan baru.
- [KEY] `opt_3`: **EN:** Enforce retrieval citations, low-relevance abstention, and automated claim checks. | **ID:** Terapkan sitasi retrieval, penolakan saat relevansi rendah, dan cek klaim.
  - _Rationale EN_: Correct: Grounding, abstaining when sources lack support, and verifying claims prevent fluent fabrication while preserving valid retrieval.
  - _Rationale ID_: Benar: Penambatan sumber, penolakan jawaban tanpa bukti, dan verifikasi klaim menekan halusinasi sembari menjaga kegunaan pencarian.

- **Explanation (EN)**: Fluent misinformation in financial workflows stems from forcing parametric generation when authoritative evidence is absent. Retrieval-augmented grounding, mandatory inline citations, calibrated abstention rules ("not found in approved research"), and automated faithfulness verification substantially lower hallucination risk.
- **Explanation (ID)**: Misinformasi meyakinkan pada alur keuangan muncul saat model memaksakan jawaban tanpa bukti resmi. Penambatan retrieval, sitasi sebaris wajib, aturan penolakan ketika sumber tidak mencukupi, dan verifikasi kesetiaan klaim secara drastis menurunkan risiko halusinasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0008 — Responsible AI | L5 (Evaluate / expert_judgment)

- **EN Stem**: A customs brokerage plans to deploy an LLM copilot that reads third-party PDF bills of lading, summarizes cargo risks, and drafts tariff filings via connected APIs. Security architects worry malicious shippers could embed hidden text triggering unauthorized record lookups. What executive launch decision best balances capability and OWASP LLM risk?
- **ID Stem**: Pialang kepabeanan berencana meluncurkan kopilot LLM yang membaca PDF manifes pihak ketiga, meringkas risiko kargo, dan menyusun draf tarif via API terhubung. Arsitek keamanan khawatir pengirim jahat menyisipkan teks tersembunyi guna memicu pembacaan data tak sah. Keputusan peluncuran mana yang paling tepat menyeimbangkan kapabilitas dan risiko OWASP LLM?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OWASP-LLM-2026` — OWASP Top 10 for Large Language Model & Generative AI Applications (2026 Release) (Section: Prompt Injection, Excessive Agency & Adversarial Red-Teaming | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Isolate untrusted PDF text from system instructions, enforce least-privilege read scopes, require red-teaming, and disclose AI drafting. | **ID:** Pisahkan teks PDF tak tepercaya dari instruksi sistem, batasi izin API minimum, wajibkan red-teaming, dan ungkap draf AI.
  - _Rationale EN_: Correct: Architectural trust boundaries, minimal tool privilege, adversarial red-teaming, and transparency directly counter indirect prompt injection.
  - _Rationale ID_: Benar: Batas kepercayaan arsitektur, hak akses alat minimum, red-teaming adversarial, dan transparansi menangkal injeksi prompt tidak langsung.
- [   ] `opt_1`: **EN:** Strip exclamation marks from PDF text with regex rules while preserving full write access on all tariff APIs. | **ID:** Hapus tanda seru pada teks PDF memakai aturan regex sembari mempertahankan akses tulis penuh di semua API tarif.
  - _Rationale EN_: Surface punctuation filters are trivially bypassed by phrasing or encoding, leaving broad API permissions exposed.
  - _Rationale ID_: Penyaringan tanda baca mudah ditembus lewat parafrasa atau penyandian sehingga izin API luas tetap rentan.
- [   ] `opt_2`: **EN:** Instruct the copilot politely inside its system prompt to ignore malicious shipper commands during summarization. | **ID:** Perintahkan kopilot secara sopan dalam system prompt untuk mengabaikan instruksi berbahaya pengirim saat meringkas.
  - _Rationale EN_: Natural-language system instructions cannot enforce reliable security boundaries against adversarial indirect injections.
  - _Rationale ID_: Instruksi bahasa alami tidak mampu menegakkan batas keamanan yang andal terhadap injeksi adversarial tidak langsung.
- [   ] `opt_3`: **EN:** Disable external user disclosure of AI involvement so malicious actors cannot recognize they are targeting a model. | **ID:** Nonaktifkan pengungkapan keterlibatan AI kepada pengguna agar pihak jahat tidak menyadari sedang berinteraksi dengan model.
  - _Rationale EN_: Security by obscurity violates regulatory transparency principles and fails to deter automated prompt-injection probing.
  - _Rationale ID_: Keamanan berbasis kerahasiaan melanggar prinsip transparansi regulasi dan tidak menahan pengujian injeksi otomatis.

- **Explanation (EN)**: Indirect prompt injection mixes untrusted external data with privileged instructions. Resilient defenses treat external files strictly as data, restrict tool permissions to the minimum scope needed, require human confirmation for high-impact API actions, validate resilience with structured adversarial red-teaming, and preserve clear AI transparency disclosures.
- **Explanation (ID)**: Injeksi prompt tidak langsung mencampur data eksternal tak tepercaya dengan instruksi sistem. Pertahanan tangguh memisahkan berkas eksternal sebagai data murni, menerapkan hak akses alat minimum, mewajibkan konfirmasi manusia untuk aksi berisiko, menguji ketahanan lewat red-teaming, serta menjaga transparansi penggunaan AI.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0009 — Business Needs | L1 (Understand / conceptual)

- **EN Stem**: A maritime port sponsor requests a deep-learning model to calculate container demurrage charges, even though fees follow fixed published daily tariff brackets and grace periods with zero ambiguity. What recommendation best serves the business need?
- **ID Stem**: Sponsor pelabuhan laut meminta model deep learning untuk menghitung denda penumpukan peti kemas, padahal tarif mengikuti tabel harian resmi dan masa tenggang yang sepenuhnya pasti. Rekomendasi mana yang paling tepat melayani kebutuhan bisnis?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Business Need Framing & Solution Fit | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Buy an AutoML license for clerks to upload tariff Excel sheets. | **ID:** Beli lisensi AutoML agar staf mengunggah Excel tarif terbaru.
  - _Rationale EN_: Using AutoML for tabular bracket lookups wastes licensing budget and complicates regulatory billing audits.
  - _Rationale ID_: Memakai AutoML untuk pencarian tabel tarif memboroskan anggaran lisensi dan mempersulit audit penagihan.
- [KEY] `opt_1`: **EN:** Use deterministic rules because exact published tariffs need no probabilistic model. | **ID:** Pakai aturan deterministik karena tarif resmi pasti tanpa perkiraan model.
  - _Rationale EN_: Correct: Explicit, auditable, exact logic is cheaper, faster, and fully repeatable with deterministic rules rather than ML.
  - _Rationale ID_: Benar: Logika eksplisit yang pasti lebih murah, cepat, dan konsisten memakai aturan deterministik dibanding ML.
- [   ] `opt_2`: **EN:** Train a gradient-boosted regressor on five years of invoices so fees adapt smoothly around tariff brackets. | **ID:** Latih regressor gradient-boosted pada lima tahun faktur agar denda menyesuaikan secara mulus di sekitar tarif.
  - _Rationale EN_: Approximating statutory fee tables introduces unnecessary billing disputes, rounding errors, and maintenance cost.
  - _Rationale ID_: Memperkirakan tabel tarif resmi memicu sengketa tagihan, galat pembulatan, dan biaya pemeliharaan sia-sia.
- [   ] `opt_3`: **EN:** Deploy a generative language model with tool calls to draft each invoice amount interactively during checkout. | **ID:** Gunakan model bahasa generatif dengan panggilan alat untuk menyusun setiap jumlah faktur saat pembayaran.
  - _Rationale EN_: LLMs introduce latency, token expenses, and hallucination risk to arithmetic that simple code executes reliably.
  - _Rationale ID_: LLM menambah latensi, biaya token, dan risiko halusinasi pada perhitungan yang dapat dijalankan kode sederhana.

- **Explanation (EN)**: CPMAI emphasizes confirming whether AI is truly the right tool before funding data pipelines. Tasks governed by crisp, stable, exact rules—such as statutory demurrage fee schedules—belong in deterministic software for 100% auditability, repeatability, and lower total cost.
- **Explanation (ID)**: CPMAI menekankan verifikasi apakah AI benar-benar tepat guna sebelum mendanai proyek data. Tugas beraturan pasti dan stabil seperti tabel denda resmi lebih tepat dibangun secara deterministik agar sepenuhnya akurat, murah, dan mudah diaudit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0010 — Business Needs | L2 (Apply / conceptual)

- **EN Stem**: A regional telecom operator wants to rank active postpaid subscribers by their likelihood of canceling within 60 days, using three years of labeled contract outcomes to target retention credits. Which machine-learning problem framing fits this goal?
- **ID Stem**: Operator telekomunikasi regional ingin memeringkat pelanggan pascabayar aktif berdasarkan peluang berhenti dalam 60 hari memakai riwayat kontrak berlabel tiga tahun untuk menargetkan insentif retensi. Pembingkaian masalah ML mana yang sesuai?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Problem Framing & Value-Driven Backlogs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ordinary linear regression predicting customer ID integers ordered by subscription signup date. | **ID:** Regresi linear biasa yang memprediksi bilangan bulat ID pelanggan berdasarkan urutan tanggal pendaftaran.
  - _Rationale EN_: Customer IDs are arbitrary identifiers, not continuous target quantities representing churn likelihood.
  - _Rationale ID_: ID pelanggan adalah pengenal acak, bukan variabel target kontinu yang merepresentasikan peluang churn.
- [   ] `opt_1`: **EN:** Extractive text summarization condensing call-center transcripts into three generic bullet points. | **ID:** Peringkasan teks ekstraktif yang memadatkan transkrip call center menjadi tiga poin umum.
  - _Rationale EN_: Summarization aids human note reading but does not score or rank individual 60-day cancellation risk.
  - _Rationale ID_: Peringkasan membantu membaca catatan namun tidak memberi skor atau peringkat risiko pembatalan 60 hari.
- [KEY] `opt_2`: **EN:** Supervised binary classification producing calibrated churn probability scores per subscriber. | **ID:** Klasifikasi biner tersupervisi yang menghasilkan skor probabilitas churn terkalibrasi per pelanggan.
  - _Rationale EN_: Correct: Labeled cancel/renew outcomes with a ranked likelihood score map directly to supervised binary classification.
  - _Rationale ID_: Benar: Outcome berhenti/lanjut yang berlabel dengan skor peringkat peluang langsung memetakan ke klasifikasi biner tersupervisi.
- [   ] `opt_3`: **EN:** Unsupervised k-means clustering that ignores historical cancellation labels entirely during fitting. | **ID:** Klasterisasi k-means tak tersupervisi yang sepenuhnya mengabaikan label riwayat pembatalan saat pelatihan.
  - _Rationale EN_: Clustering discovers behavioral segments, not calibrated probabilities of a defined cancellation event.
  - _Rationale ID_: Klasterisasi menemukan segmen perilaku, bukan probabilitas terkalibrasi atas kejadian pembatalan tertentu.

- **Explanation (EN)**: Translating business goals into precise ML problem formulations prevents misaligned builds. Because the outcome is binary (canceled vs retained within 60 days) and historical labels exist, supervised binary classification with calibrated probabilities fits retention targeting.
- **Explanation (ID)**: Menerjemahkan tujuan bisnis ke formulasi masalah ML yang tepat mencegah salah bangun. Karena target bersifat biner (berhenti vs bertahan dalam 60 hari) dengan riwayat berlabel, klasifikasi biner tersupervisi berkalibrasi paling sesuai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0011 — Business Needs | L2 (Apply / situational_judgment)

- **EN Stem**: Halfway through Data Understanding for a vaccine cold-chain spoilage predictor, engineers discover sealed thermal pallets contain no internal humidity logs—the exact variable pharmacists identify as driving potency loss. What phase-gate action matches iterative AI project management?
- **ID Stem**: Di tengah fase Data Understanding untuk prediktor kerusakan rantai dingin vaksin, tim menemukan palet termal tersegel tidak memiliki log kelembapan internal—variabel utama pemicu hilangnya potensi menurut apoteker. Tindakan gerbang fase mana yang sesuai manajemen proyek AI iteratif?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Iterative Learning Loops & Phase Feedback | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Advance directly into Model Development using external city weather forecasts as a silent substitute. | **ID:** Lanjut langsung ke Model Development memakai prakiraan cuaca kota luar sebagai pengganti diam-diam.
  - _Rationale EN_: Ambient city weather poorly proxies sealed pallet microclimates and hides feasibility failure until launch.
  - _Rationale ID_: Cuaca kota luar tidak akurat mewakili iklim mikro palet tersegel dan menutupi kegagalan kelayakan.
- [   ] `opt_1`: **EN:** Freeze the charter unchanged so earned-value schedule looks green. | **ID:** Bekukan piagam awal agar varians jadwal tetap tampak hijau.
  - _Rationale EN_: Preserving cosmetic schedule status wastes downstream engineering budget on an unviable predictive target.
  - _Rationale ID_: Mempertahankan tampilan jadwal semu memboroskan anggaran rekayasa pada target prediksi yang tidak layak.
- [   ] `opt_2`: **EN:** Replace pharmacy subject-matter input with random synthetic humidity series to finish the sprint. | **ID:** Ganti masukan pakar farmasi dengan deret kelembapan sintetis acak agar sprint tetap selesai.
  - _Rationale EN_: Random synthetic targets destroy real-world validity and risk dangerous false confidence in vaccine stability.
  - _Rationale ID_: Target sintetis acak menghancurkan validitas nyata dan memicu keyakinan keliru yang membahayakan vaksin.
- [KEY] `opt_3`: **EN:** Revisit Business Understanding with pharmacy leads to reframe scope or stop. | **ID:** Kembali ke Business Understanding bersama farmasi untuk ubah cakupan atau stop.
  - _Rationale EN_: Correct: Iterative phase gates permit revisiting business assumptions when data gaps undermine the core predictive hypothesis.
  - _Rationale ID_: Benar: Gerbang fase iteratif mengizinkan peninjauan ulang asumsi bisnis saat kesenjangan data meruntuhkan hipotesis prediksi.

- **Explanation (EN)**: Unlike rigid waterfall sequences, CPMAI treats its six phases as iterative feedback loops. When Data Understanding uncovers a fatal signal gap, the PM returns to Business Understanding alongside domain experts to pivot the problem, fund telemetry capture, or terminate cleanly.
- **Explanation (ID)**: Berbeda dari waterfall kaku, CPMAI menjalankan enam fasenya secara iteratif. Saat Data Understanding mengungkap absennya sinyal inti, manajer proyek kembali ke Business Understanding bersama pakar domain untuk mengubah cakupan, menambah sensor, atau menghentikan proyek.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0012 — Business Needs | L2 (Apply / analytical)

- **EN Stem**: A contact center processes 120,000 tickets yearly at $4.50 each manually. A proposed AI triage tool resolves 50% automatically at $0.15 inference per ticket, while annual drift monitoring and label refreshes cost $81,000. Given $270,000 upfront build investment, what is the realistic net annual savings and simple payback period?
- **ID Stem**: Pusat layanan memproses 120.000 tiket per tahun dengan biaya manual $4,50 per tiket. Alat triase AI menyelesaikan 50% otomatis seharga $0,15 inferensi per tiket, sementara pemantauan drift dan pembaruan label menelan $81.000/tahun. Dengan investasi awal $270.000, berapa penghematan bersih tahunan dan masa balik modalnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Business Value, Total Cost & Investment Justification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** $180,000 net annual savings and a 1.5-year (18-month) simple payback period. | **ID:** Penghematan bersih $180.000 per tahun dan masa balik modal sederhana 1,5 tahun (18 bulan).
  - _Rationale EN_: Correct: $540k baseline minus ($270k manual + $9k inference + $81k MLOps) yields $180k/yr; $270k / $180k = 1.5 years.
  - _Rationale ID_: Benar: Baseline $540 ribu dikurangi ($270 ribu manual + $9 ribu inferensi + $81 ribu MLOps) = $180 ribu/thn; $270 ribu / $180 ribu = 1,5 tahun.
- [   ] `opt_1`: **EN:** $270,000 net annual savings and a 1.0-year (12-month) simple payback period. | **ID:** Penghematan bersih $270.000 per tahun dan masa balik modal sederhana 1,0 tahun (12 bulan).
  - _Rationale EN_: This overstates savings by omitting both the $9,000 inference spend and $81,000 recurring MLOps maintenance.
  - _Rationale ID_: Angka ini melebih-lebihkan penghematan karena mengabaikan $9.000 biaya inferensi dan $81.000 pemeliharaan MLOps.
- [   ] `opt_2`: **EN:** $261,000 net annual savings and a 1.03-year (12.4-month) simple payback period. | **ID:** Penghematan bersih $261.000 per tahun dan masa balik modal sederhana 1,03 tahun (12,4 bulan).
  - _Rationale EN_: This deducts inference tokens yet overlooks recurring $81,000 drift-monitoring and annotation refresh expenses.
  - _Rationale ID_: Hitungan ini memotong biaya inferensi namun melupakan biaya rutin pemantauan drift dan pelabelan ulang sebesar $81.000.
- [   ] `opt_3`: **EN:** $99,000 net annual savings and a 2.73-year (32.7-month) simple payback period. | **ID:** Penghematan bersih $99.000 per tahun dan masa balik modal sederhana 2,73 tahun (32,7 bulan).
  - _Rationale EN_: This mistakenly deducts the $81,000 recurring cost twice from the gross ticket-handling savings.
  - _Rationale ID_: Perhitungan ini keliru memotong biaya rutin $81.000 sebanyak dua kali dari penghematan kotor penanganan tiket.

- **Explanation (EN)**: AI business cases routinely fail because teams count gross automation savings while omitting total cost of ownership: inference compute, continuous labeling refresh, and drift monitoring. Subtracting all recurring AI run costs exposes true payback.
- **Explanation (ID)**: Proposal bisnis AI kerap meleset akibat hanya menghitung penghematan tenaga kerja kotor tanpa menyertakan total biaya kepemilikan seperti komputasi inferensi, pelabelan ulang, dan pemantauan drift.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0013 — Business Needs | L3 (Analyze / situational_judgment)

- **EN Stem**: A corporate legal-ops unit with two software engineers needs an internal assistant that answers contract-clause questions with verbatim citations over court rulings updated every week. Which build-versus-buy strategy matches these constraints?
- **ID Stem**: Unit operasional hukum korporat dengan dua insinyur perangkat lunak membutuhkan asisten internal yang menjawab pertanyaan klausul kontrak beserta sitasi verbatim atas putusan pengadilan yang diperbarui mingguan. Strategi bangun-atau-beli mana yang paling cocok?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Sourcing Trade-Offs & Technical Alternatives | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Buy an unindexed consumer chat subscription and paste whole confidential contracts manually each morning. | **ID:** Beli langganan obrolan konsumen tanpa indeks lalu salin manual seluruh kontrak rahasia setiap pagi.
  - _Rationale EN_: Manual pasting breaches confidentiality guardrails, lacks repeatable indexing, and fails enterprise citation needs.
  - _Rationale ID_: Penempelan manual melanggar kendali kerahasiaan, tidak terindeks secara rapi, dan gagal memenuhi standar sitasi.
- [KEY] `opt_1`: **EN:** Adopt a managed foundation model integrated with RAG indexing updated weekly for live citations. | **ID:** Gunakan model fondasi terkelola yang terintegrasi indeks RAG mingguan demi sitasi mutakhir.
  - _Rationale EN_: Correct: RAG refreshes fast-changing documents without retraining, supplies exact source citations, and fits a lean engineering team.
  - _Rationale ID_: Benar: RAG memperbarui dokumen dinamis tanpa melatih ulang model, menyediakan sitasi tepat, dan sesuai tim teknik kecil.
- [   ] `opt_2`: **EN:** Pretrain a proprietary 70-billion-parameter legal model from scratch across internal server racks. | **ID:** Latih pra-dasar model hukum 70 miliar parameter milik sendiri dari nol memakai rak server internal.
  - _Rationale EN_: From-scratch pretraining consumes vast capital and specialized talent while immediately growing stale after new rulings.
  - _Rationale ID_: Pra-pelatihan dari nol menyedot modal raksasa dan pakar khusus, namun langsung usang begitu putusan baru terbit.
- [   ] `opt_3`: **EN:** Fine-tune a small open model weekly so each court ruling gets baked directly into parameter weights. | **ID:** Fine-tune model terbuka kecil tiap pekan agar setiap putusan pengadilan tertanam langsung di bobot model.
  - _Rationale EN_: Frequent fine-tuning costs more, struggles with verbatim citations, and does not reliably overwrite outdated clauses.
  - _Rationale ID_: Fine-tuning berulang lebih mahal, lemah untuk sitasi verbatim, dan tidak andal menimpa klausul usang.

- **Explanation (EN)**: When knowledge changes frequently and verifiability via inline citations is critical, managed models paired with Retrieval-Augmented Generation (RAG) avoid the compute overhead and staleness of fine-tuning or pretraining from scratch. Fine-tuning primarily shapes style, format, or narrow behavioral patterns.
- **Explanation (ID)**: Ketika pengetahuan sering berubah dan keterlacakan sitasi sangat krusial, model terkelola dengan RAG menghindari biaya komputasi dan keusangan fine-tuning atau pra-pelatihan dari nol. Fine-tuning lebih tepat untuk membentuk gaya atau format keluaran khusus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0014 — Business Needs | L1 (Understand / conceptual)

- **EN Stem**: During charter sign-off, a semiconductor plant VP demands the new computer-vision wafer-defect model match deterministic test firmware with zero false positives and zero escapes before funding proceeds. What concept must the AI project manager clarify first?
- **ID Stem**: Saat pengesahan piagam, wakil presiden pabrik semikonduktor menuntut model visi komputer cacat wafer memiliki nol positif palsu dan nol lolos cacat layaknya firmware deterministik sebelum pendanaan turun. Konsep mana yang harus dijelaskan terlebih dulu oleh manajer proyek AI?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Uncertainty Framing & Acceptance Criteria | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hide recall intervals from briefings until wafer yield stabilizes. | **ID:** Sembunyikan interval recall hingga hasil uji coba wafer stabil.
  - _Rationale EN_: Withholding uncertainty masks business exposure and triggers severe trust loss once production escapes occur.
  - _Rationale ID_: Menyembunyikan ketidakpastian menutupi risiko bisnis dan merusak kepercayaan saat cacat lolos di produksi.
- [   ] `opt_1`: **EN:** Redefine every escaped defect as out-of-scope so reported test precision stays mathematically at 100%. | **ID:** Definisikan ulang setiap cacat yang lolos sebagai di luar cakupan agar presisi pengujian tercatat tepat 100%.
  - _Rationale EN_: Manipulating scope labels fabricates performance and exposes customers to severe hardware reliability failures.
  - _Rationale ID_: Memanipulasi label cakupan memalsukan performa dan memaparkan pelanggan pada kegagalan perangkat keras serius.
- [KEY] `opt_2`: **EN:** ML outputs are probabilistic; agree on error bands and human checks. | **ID:** Keluaran ML probabilistik; sepakati batas galat dan verifikasi manusia.
  - _Rationale EN_: Correct: Replacing impossible perfection guarantees with measurable confidence thresholds and layered checks aligns expectations realistically.
  - _Rationale ID_: Benar: Mengganti tuntutan kesempurnaan mustahil dengan ambang galat terukur dan pengecekan berlapis menyelaraskan ekspektasi secara realistis.
- [   ] `opt_3`: **EN:** Accept the zero-error charter pledge and plan to add more hidden convolutional layers during QA week. | **ID:** Terima janji nol galat tersebut lalu tambahkan lebih banyak lapisan konvolusi tersembunyi saat pekan pengujian.
  - _Rationale EN_: Adding layers cannot abolish irreducible statistical uncertainty and locks the team into a broken contract.
  - _Rationale ID_: Menambah lapisan tidak menghapus ketidakpastian statistik bawaan dan menjebak tim dalam target mustahil.

- **Explanation (EN)**: Unlike deterministic software that produces identical outputs for defined branches, machine-learning models operate probabilistically under data noise and real-world variance. Successful AI project charters negotiate explicit false-positive/false-negative tolerances and fallback review tiers up front.
- **Explanation (ID)**: Berbeda dari perangkat lunak deterministik, model ML beroperasi secara probabilistik menghadapi derau data dan variasi dunia nyata. Piagam proyek AI yang sehat menyepakati toleransi positif/negatif palsu secara terbuka serta lapisan tinjauan cadangan sejak awal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0015 — Business Needs | L3 (Analyze / situational_judgment)

- **EN Stem**: A regional electric utility’s load-forecasting team cuts 24-hour RMSE by 11% through better overnight predictions, yet evening peak under-forecasts still force costly emergency peaker-plant dispatches. Which metric redesign reconnects model evaluation to business value?
- **ID Stem**: Tim peramalan beban listrik utilitas regional menurunkan RMSE 24 jam sebesar 11% berkat prediksi dini hari yang lebih akurat, namun kekurangan ramalan puncak sore tetap memicu penyalaan mahal pembangkit cadangan darurat. Perancangan ulang metrik mana yang menautkan evaluasi model kembali ke nilai bisnis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Performance Measurement & Benefit Realization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch to annual R-squared averaging to smooth out evening peaks. | **ID:** Ganti ke R-squared tahunan guna meratakan lonjakan jam sore.
  - _Rationale EN_: Annual averaging dilutes the highest-cost evening peak windows even further than daily RMSE.
  - _Rationale ID_: Rata-rata tahunan makin mengaburkan jendela puncak sore berbiaya tinggi dibanding RMSE harian.
- [   ] `opt_1`: **EN:** Keep unweighted overnight improvements prioritized so quarterly data-science OKRs appear favorable. | **ID:** Pertahankan prioritas perbaikan dini hari tanpa bobot agar target OKR kuartalan ilmuwan data tampak positif.
  - _Rationale EN_: Optimizing off-peak metrics improves slide numbers while leaving emergency dispatch expenses untouched.
  - _Rationale ID_: Mengoptimalkan jam sepi memperbaiki angka laporan namun membiarkan biaya pembangkit darurat tetap tinggi.
- [   ] `opt_2`: **EN:** Remove peak-error reporting from monthly reviews since heatwaves cannot be predicted deterministically. | **ID:** Hapus laporan galat jam puncak dari tinjauan bulanan karena gelombang panas tidak dapat diprediksi pasti.
  - _Rationale EN_: Omitting peak exposure hides the single largest financial driver behind the grid-forecasting investment.
  - _Rationale ID_: Menghilangkan paparan puncak menyembunyikan pendorong finansial terbesar dari investasi peramalan jaringan.
- [KEY] `opt_3`: **EN:** Track peak-hour asymmetric error tied to peaker-dispatch costs. | **ID:** Pantau galat asimetris jam puncak terkait biaya pembangkit cadangan.
  - _Rationale EN_: Correct: Business-weighted error slices tie technical accuracy directly to the financial risk of peak shortfalls.
  - _Rationale ID_: Benar: Irisan galat berbobot bisnis menautkan akurasi teknis langsung ke risiko finansial kekurangan pasokan puncak.

- **Explanation (EN)**: A technical improvement does not automatically generate business value if error reductions concentrate in low-cost windows. Effective AI PMs construct asymmetric, business-aligned KPIs that reflect real operational costs—here, evening peak under-forecasting.
- **Explanation (ID)**: Perbaikan metrik teknis tidak otomatis menciptakan nilai bisnis bila penurunan galat hanya terjadi di jam berbiaya rendah. Manajer proyek AI menyusun KPI asimetris yang selaras dengan biaya operasional sesungguhnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0016 — Business Needs | L2 (Apply / analytical)

- **EN Stem**: An electric utility screens 1,000 suspect accounts monthly for meter tampering, where missing actual theft (FN) loses $2,000 and dispatching a field crew unnecessarily (FP) costs $150. Threshold A yields 20 FN and 120 FP; Threshold B yields 10 FN and 260 FP. Which threshold minimizes total monthly error cost, and by how much?
- **ID Stem**: Perusahaan listrik menyaring 1.000 akun mencurigakan per bulan untuk pencurian meteran; kehilangan kasus nyata (FN) merugikan $2.000 dan inspeksi lapangan sia-sia (FP) menelan $150. Ambang A menghasilkan 20 FN dan 120 FP; Ambang B menghasilkan 10 FN dan 260 FP. Ambang mana yang meminimalkan total biaya galat bulanan, dan berapa selisihnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Expected Value & Decision Cost Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Threshold A minimizes cost at $58,000 versus $59,000 for B, saving $1,000 monthly. | **ID:** Ambang A meminimalkan biaya pada $58.000 dibanding $59.000 untuk B, menghemat $1.000 per bulan.
  - _Rationale EN_: Correct: A = (20×$2,000)+(120×$150) = $58,000; B = (10×$2,000)+(260×$150) = $59,000; savings = $1,000/month.
  - _Rationale ID_: Benar: A = (20×$2.000)+(120×$150) = $58.000; B = (10×$2.000)+(260×$150) = $59.000; selisih hemat = $1.000/bulan.
- [   ] `opt_1`: **EN:** Threshold B minimizes cost at $40,500 because cutting false negatives in half dominates inspection fees. | **ID:** Ambang B meminimalkan biaya pada $40.500 karena memangkas negatif palsu separuh lebih besar dari biaya inspeksi.
  - _Rationale EN_: Threshold B actually incurs 260 truck rolls ($39,000) plus $20,000 missed theft, totaling $59,000 rather than $40,500.
  - _Rationale ID_: Ambang B justru menanggung 260 kunjungan ($39.000) ditambah kehilangan $20.000 sehingga berjumlah $59.000, bukan $40.500.
- [   ] `opt_2`: **EN:** Threshold A minimizes cost at $21,000 by comparing the 140 combined errors against 270 combined errors. | **ID:** Ambang A meminimalkan biaya pada $21.000 dengan mengalikan 140 total galat secara merata dengan tarif inspeksi.
  - _Rationale EN_: Multiplying all errors by $150 ignores the $2,000 asymmetric loss incurred on every missed theft.
  - _Rationale ID_: Mengalikan seluruh galat dengan $150 mengabaikan kerugian asimetris $2.000 pada tiap pencurian yang lolos.
- [   ] `opt_3`: **EN:** Both thresholds tie at $58,500 since lower FN offsets higher FP visits. | **ID:** Kedua ambang imbang di $58.500 karena turun FN menutup naik FP.
  - _Rationale EN_: Cutting 10 FN saves $20,000 while adding 140 FP costs $21,000, making Threshold B $1,000 costlier overall.
  - _Rationale ID_: Menurunkan 10 FN menghemat $20.000 sedangkan tambahan 140 FP menelan $21.000, membuat Ambang B $1.000 lebih mahal.

- **Explanation (EN)**: Accuracy treats false positives and false negatives identically, which rarely reflects real operations. Converting confusion-matrix counts into expected dollar loss highlights the exact operating point where marginal truck-roll costs outweigh avoided theft.
- **Explanation (ID)**: Akurasi memperlakukan positif palsu dan negatif palsu secara setara, padahal biaya nyatanya berbeda jauh. Mengubah hitungan matriks kebingungan menjadi kerugian uang menunjukkan ambang operasi yang paling menguntungkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0017 — Business Needs | L2 (Apply / situational_judgment)

- **EN Stem**: An emergency-department director requests capital funding to build an AI nurse-rostering optimizer next quarter, yet staffing shifts live in unmerged local spreadsheets, no IT integration owner exists, and charge nurses have not been consulted. Which go/no-go decision applies?
- **ID Stem**: Direktur instalasi gawat darurat mengajukan pendanaan modal untuk membangun pengoptimal jadwal perawat AI kuartal depan, namun data shift tersebar di spreadsheet lokal tak terpadu, belum ada pemilik integrasi TI, dan kepala perawat belum diajak bicara. Keputusan go/no-go mana yang tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Initiation Feasibility & Readiness Criteria | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Skip charge-nurse interviews to avoid delaying procurement deadlines before fiscal-year budget expiration. | **ID:** Lewati wawancara kepala perawat agar tenggat pengadaan tidak tertunda sebelum anggaran tahun buku berakhir.
  - _Rationale EN_: Spending expiring budget without user workflow fit produces unused shelfware and frontline workarounds.
  - _Rationale ID_: Menghabiskan sisa anggaran tanpa kecocokan alur kerja hanya menghasilkan perangkat tak terpakai.
- [KEY] `opt_1`: **EN:** Pause build funding until data, workflow fit, and ownership are ready. | **ID:** Tunda dana bangun hingga data, alur kerja, dan pemilik siap.
  - _Rationale EN_: Correct: Readiness gaps in data, integration ownership, and frontline buy-in predict pilot failure unless resolved first.
  - _Rationale ID_: Benar: Kesenjangan kesiapan data, pemilik integrasi, dan keterlibatan lini depan memicu kegagalan uji coba bila tidak ditutup dulu.
- [   ] `opt_2`: **EN:** Start algorithm build now; merge spreadsheets during final rollout. | **ID:** Mulai bangun algoritma dulu; gabung spreadsheet saat rilis akhir.
  - _Rationale EN_: Deferring data integration to rollout week guarantees blocked testing and stranded model artifacts.
  - _Rationale ID_: Menunda integrasi data hingga pekan rilis memastikan pengujian macet dan model tidak dapat dipakai.
- [   ] `opt_3`: **EN:** Hire external ML contractors to design the optimizer using anonymized benchmark data from unrelated hospitals. | **ID:** Rekrut kontraktor ML eksternal untuk merancang pengoptimal memakai data tolok ukur anonim rumah sakit lain.
  - _Rationale EN_: External benchmark rosters fail to reflect local shift regulations, union rules, or emergency acuity patterns.
  - _Rationale ID_: Data rumah sakit lain gagal mencerminkan aturan shift lokal, kesepakatan kerja, atau pola kegawatan setempat.

- **Explanation (EN)**: CPMAI feasibility gates prevent organizations from buying AI algorithms before meeting foundational readiness prerequisites: unified accessible data, clear operational ownership, frontline domain-expert participation, and baseline performance benchmarks.
- **Explanation (ID)**: Gerbang kelayakan CPMAI mencegah organisasi membeli algoritma AI sebelum prasyarat kesiapan terpenuhi: data terpadu yang dapat diakses, kepemilikan operasional jelas, partisipasi pakar lini depan, serta metrik baseline.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0018 — Business Needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: A commercial fleet deploys an AI weather-routing advisor to cut bunker fuel costs across Pacific lanes. During an atypical cyclone cluster outside historical training conditions, confidence scores plummet below charter bounds. Which contingency workflow satisfies prudent risk tolerance?
- **ID Stem**: Armada kargo komersial menerapkan penasihat rute cuaca AI guna menghemat bahan bakar di jalur Pasifik. Saat rangkaian siklon langka melampaui data latih historis, skor keyakinan anjlok di bawah batas piagam. Alur kontingensi mana yang sesuai toleransi risiko?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Risk Appetite, Contingency Planning & Fallbacks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable the confidence filter temporarily so captains see uninterrupted automated navigation suggestions. | **ID:** Matikan penyaring keyakinan sementara agar nakhoda tetap menerima saran navigasi otomatis tanpa jeda.
  - _Rationale EN_: Masking uncertainty exposes vessels, cargo, and crews to severe catastrophic routing errors.
  - _Rationale ID_: Menyembunyikan ketidakpastian memaparkan kapal, muatan, dan awak pada risiko salah arah fatal.
- [   ] `opt_1`: **EN:** Retrain the voyage model live on overnight buoy telemetry from the storm before next morning departure. | **ID:** Latih ulang model pelayaran secara langsung memakai data pelampung semalam sebelum jadwal berangkat pagi.
  - _Rationale EN_: Unvalidated hasty retraining on sparse live observations risks unstable overfitting during active emergencies.
  - _Rationale ID_: Pelatihan ulang terburu-buru pada sedikit data langsung berisiko memicu ketidakstabilan model saat darurat.
- [KEY] `opt_2`: **EN:** Switch to rule-based storm routing with licensed captain approval. | **ID:** Alihkan ke aturan rute badai dengan persetujuan nakhoda berlisensi.
  - _Rationale EN_: Correct: Out-of-envelope conditions justify deterministic safety fallbacks and direct expert command authority.
  - _Rationale ID_: Benar: Kondisi di luar cakupan data latih menuntut cadangan keselamatan deterministik dan kewenangan penuh nakhoda.
- [   ] `opt_3`: **EN:** Keep auto-issuing AI routes with an amber warning badge. | **ID:** Tetap terbitkan rute AI dengan lencana peringatan kuning.
  - _Rationale EN_: Passive warnings leave crews anchored to unreliable recommendations during rapidly evolving marine hazards.
  - _Rationale ID_: Peringatan pasif membuat kru terpaku pada rekomendasi tak andal saat bahaya laut berkembang cepat.

- **Explanation (EN)**: Defining risk tolerance in Business Understanding means agreeing up front what constitutes an acceptable operating envelope—and building tested, deterministic manual fallbacks whenever confidence falls outside that boundary.
- **Explanation (ID)**: Menetapkan toleransi risiko pada fase Business Understanding berarti menyepakati batas operasi yang aman sejak awal serta menyiapkan alur cadangan deterministik yang teruji bila keyakinan model keluar dari batas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0019 — Business Needs | L5 (Evaluate / complex_case)

- **EN Stem**: Six weeks into a targeted freight-rail yard-delay alert pilot, an executive sponsor asks the team to drop predictive alerts and ship a fully autonomous multi-region train-dispatch engine by the original quarter-end date—with no safety-certification budget, updated data contracts, or dispatcher-training runway. How should the AI project manager steer this request?
- **ID Stem**: Enam minggu setelah uji coba peringatan keterlambatan langsiran kereta barang dimulai, sponsor eksekutif meminta tim membatalkan peringatan prediktif dan langsung merilis mesin pengatur perjalanan kereta otonom lintas wilayah pada akhir kuartal yang sama—tanpa anggaran sertifikasi keselamatan, kontrak data baru, atau pelatihan operator. Bagaimana manajer proyek AI harus mengarahkan permintaan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Incremental Value Scoping & Change Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Fold autonomous dispatching into current sprint backlogs by trimming offline evaluation testing and bypassing signal-safety audits. | **ID:** Masukkan pengaturan otonom ke backlog sprint saat ini dengan memangkas uji evaluasi offline dan melewati audit keselamatan sinyal.
  - _Rationale EN_: Cutting safety verification on physical rail operations creates catastrophic collision exposure and fails regulatory duties.
  - _Rationale ID_: Memangkas verifikasi keselamatan pada operasi kereta fisik memicu risiko tabrakan fatal dan melanggar kewajiban regulasi.
- [   ] `opt_1`: **EN:** Agree to the new autonomous deadline in steering notes while silently planning to ship the original delay alerts as a temporary demo. | **ID:** Setujui tenggat otonom baru pada notulen komite sambil diam-diam merilis peringatan keterlambatan awal sebagai demo sementara.
  - _Rationale EN_: Concealing feasible scope misleads executive planners and damages credibility when operational cutover expectations fail.
  - _Rationale ID_: Menyembunyikan cakupan realistis menyesatkan perencana eksekutif dan merusak kredibilitas saat ekspektasi rilis gagal.
- [   ] `opt_2`: **EN:** Connect a general-purpose chatbot directly to locomotive control switches so dispatch requests execute from natural-language prompts. | **ID:** Hubungkan chatbot serbaguna langsung ke sakelar kendali lokomotif agar instruksi pengaturan dijalankan lewat prompt bahasa alami.
  - _Rationale EN_: Probabilistic text generators lack deterministic safety guarantees needed for real-time physical railway control.
  - _Rationale ID_: Generator teks probabilistik tidak memiliki jaminan keselamatan deterministik yang wajib bagi kendali kereta fisik.
- [KEY] `opt_3`: **EN:** Deliver the bounded delay-alert MVP to prove value, and route autonomous dispatch into a separately funded, safety-gated discovery phase. | **ID:** Selesaikan MVP peringatan keterlambatan untuk membuktikan nilai, lalu alihkan pengaturan otonom ke fase penemuan tersendiri bergerbang keselamatan.
  - _Rationale EN_: Correct: Phased delivery locks down attainable value and isolates high-stakes autonomous systems behind proper data, funding, and safety approvals.
  - _Rationale ID_: Benar: Pengiriman bertahap mengamankan nilai yang realistis dan memisahkan sistem otonom berisiko tinggi pada fase berdana dan bersertifikasi keselamatan.

- **Explanation (EN)**: Ambitious rhetoric around autonomous AI or AGI-style automation frequently derails projects mid-flight. Effective AI PMs defend bounded, measurable MVP patterns first, documenting higher-autonomy aspirations as separate future investments requiring dedicated safety cases, data readiness, and certification.
- **Explanation (ID)**: Ambisi berlebihan menuju otomasi otonom tanpa batas kerap menjerumuskan proyek AI di tengah jalan. Manajer proyek AI yang efektif menjaga MVP terukur terlebih dulu dan menempatkan visi otonomi tinggi pada fase terpisah dengan kesiapan data serta sertifikasi keselamatan khusus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0020 — Business Needs | L5 (Evaluate / complex_case)

- **EN Stem**: A mortgage lender built a laptop proof-of-concept that extracts income fields from scanned pay stubs with 95% accuracy on 300 hand-picked files. Nine months later the initiative remains shelved because core loan-origination APIs block writes, compliance refuses unlogged decisions, and no operations team owns post-launch drift. What upfront action prevents this pilot-to-production chasm?
- **ID Stem**: Pemberi pinjaman hipotek membangun purwarupa laptop yang mengekstrak kolom penghasilan dari slip gaji dengan akurasi 95% pada 300 berkas pilihan. Sembilan bulan kemudian proyek terhenti karena API sistem inti memblokir penulisan, kepatuhan menolak keputusan tanpa log, dan tak ada tim operasional pemilik drift pasca-rilis. Langkah awal mana yang mencegah jurang pilot-ke-produksi ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Transition Readiness & Value Delivery Lifecycle | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Fund core API integration, compliance logging, run-state support ownership, and shadow-mode exit criteria right inside the business case. | **ID:** Danai integrasi API inti, pencatatan kepatuhan, pemilik dukungan operasional, dan kriteria keluar shadow-mode langsung dalam proposal bisnis.
  - _Rationale EN_: Correct: Production viability hinges on solving systems integration, regulatory assurance, and ongoing MLOps ownership alongside model prototyping.
  - _Rationale ID_: Benar: Kelayakan produksi bergantung pada penyelesaian integrasi sistem, jaminan kepatuhan, dan kepemilikan MLOps sejak tahap proposal.
- [   ] `opt_1`: **EN:** Spend an additional quarter tuning optical character models on the same 300 clean files to push accuracy past 98%. | **ID:** Habiskan satu kuartal tambahan menyetel model OCR pada 300 berkas bersih yang sama untuk mendorong akurasi melampaui 98%.
  - _Rationale EN_: Marginal offline accuracy improvements do not remove integration blockers, compliance objections, or missing support teams.
  - _Rationale ID_: Peningkatan tipis akurasi offline tidak membuka hambatan integrasi, keberatan kepatuhan, atau ketiadaan tim operasional.
- [   ] `opt_2`: **EN:** Bypass core loan-origination security restrictions by asking underwriters to email unencrypted CSV exports to the prototype laptop. | **ID:** Lewati pembatasan keamanan sistem inti dengan meminta penjamin kredit mengirim ekspor CSV tanpa enkripsi ke laptop purwarupa.
  - _Rationale EN_: Shadow-IT file transfers introduce severe borrower privacy breaches and fail banking operational audits.
  - _Rationale ID_: Transfer berkas bayangan memicu kebocoran privasi debitur serius dan gagal memenuhi audit operasional perbankan.
- [   ] `opt_3`: **EN:** Declare the initiative complete once slide decks demonstrate offline accuracy and defer production funding indefinitely. | **ID:** Nyatakan proyek selesai begitu presentasi menampilkan akurasi offline lalu tunda pendanaan produksi tanpa batas waktu.
  - _Rationale EN_: Treating a notebook prototype as delivered value strands R&D investment without capturing any lending benefit.
  - _Rationale ID_: Menganggap purwarupa notebook sebagai nilai akhir membuat investasi riset mengendap tanpa manfaat bisnis.

- **Explanation (EN)**: Most enterprise AI failures occur between prototype and production—not because algorithms underperform on notebooks, but because integration engineering, security/compliance clearance, monitoring SLAs, and run-state ownership were left unfunded until after PoC demos.
- **Explanation (ID)**: Sebagian besar kegagalan AI korporat terjadi di jurang antara purwarupa dan produksi—bukan akibat buruknya algoritma, melainkan karena integrasi API, kepatuhan, SLA pemantauan, dan pemilik operasional tidak dianggarkan sejak awal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0021 — Business Needs | L1 (Understand / conceptual)

- **EN Stem**: A petrochemical refinery monitors high-speed compressor bearings where novel mechanical fault signatures appear too rarely to gather exhaustive fault labels beforehand. Which of the seven cognitive AI patterns directly fits flagging unusual vibration shifts before catastrophic seizure?
- **ID Stem**: Kilang petrokimia memantau bantalan kompresor berkecepatan tinggi di mana tanda kerusakan mekanis baru muncul terlalu jarang untuk mengumpulkan label lengkap sebelumnya. Pola kognitif AI mana dari tujuh pola yang langsung cocok menandai pergeseran getaran tak biasa sebelum macet total?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Cognitive Pattern Selection & Scope Alignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Autonomous Systems, granting AI complete unattended authority to shut down refinery valves without engineers. | **ID:** Sistem Otonom, memberi AI wewenang penuh tanpa pengawasan untuk menutup katup kilang tanpa insinyur.
  - _Rationale EN_: Unattended valve shutdown exceeds the anomaly-flagging need and adds severe hazardous-process safety risk.
  - _Rationale ID_: Penutupan katup tanpa pengawasan melampaui kebutuhan deteksi anomali dan menambah risiko keselamatan proses berbahaya.
- [KEY] `opt_1`: **EN:** Patterns and Anomalies, spotting rare deviations from normal baselines. | **ID:** Pola dan Anomali, mendeteksi penyimpangan langka dari pola normal.
  - _Rationale EN_: Correct: Anomaly detection learns healthy equipment signatures and flags unusual outliers even without labels for every failure mode.
  - _Rationale ID_: Benar: Deteksi anomali mempelajari pola peralatan sehat dan menandai penyimpangan tak lazim meski label tiap jenis rusak belum tersedia.
- [   ] `opt_2`: **EN:** Hyperpersonalization, customizing colors per shift supervisor. | **ID:** Hiperpersonalisasi, menyesuaikan warna dasbor tiap pengawas.
  - _Rationale EN_: Hyperpersonalization tailors individual user experiences rather than flagging rare physical machine deviations.
  - _Rationale ID_: Hiperpersonalisasi menyesuaikan pengalaman pengguna individu, bukan mendeteksi penyimpangan fisik mesin yang langka.
- [   ] `opt_3`: **EN:** Conversational Interaction, building a voice chatbot answering HR leave questions across plant breakrooms. | **ID:** Interaksi Percakapan, membangun chatbot suara yang menjawab pertanyaan cuti SDM di ruang istirahat pabrik.
  - _Rationale EN_: Conversational agents automate human dialogue and do not monitor continuous high-frequency telemetry streams.
  - _Rationale ID_: Agen percakapan mengotomatisasi dialog manusia dan tidak memantau aliran telemetri getaran berfrekuensi tinggi.

- **Explanation (EN)**: CPMAI organizes enterprise AI into seven core patterns: Hyperpersonalization, Autonomous Systems, Predictive Analytics & Decision Support, Conversational/Human Interaction, Recognition, Goal-Driven Systems, and Patterns & Anomalies. Novel unlabeled compressor faults fit Patterns & Anomalies.
- **Explanation (ID)**: CPMAI membagi AI bisnis ke dalam tujuh pola inti. Ketika kerusakan mekanis baru muncul jarang tanpa label lengkap, pola Pola dan Anomali (Patterns and Anomalies) menjadi pilihan paling tepat untuk mengenali penyimpangan dari kondisi operasi sehat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0022 — Data Needs | L1 (Understand / conceptual)

- **EN Stem**: An open-pit mining team plans to train a hydraulic-hose failure predictor across 80 haul trucks. Which foundational Data Understanding activity should run before scheduling feature-engineering or modeling sprints?
- **ID Stem**: Tim tambang terbuka berencana melatih prediktor kerusakan selang hidrolik pada 80 truk angkut berat. Aktivitas dasar Data Understanding mana yang seharusnya dilakukan sebelum menjadwalkan sprint rekayasa fitur atau pemodelan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Quality Assessment & Source Provenance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Finalize mobile-alert screens so mechanics approve push notices. | **ID:** Selesaikan UI peringatan ponsel agar mekanik setujui notifikasi.
  - _Rationale EN_: Designing alert interfaces assumes a viable signal exists before checking retention or sensor quality.
  - _Rationale ID_: Merancang antarmuka peringatan mengasumsikan sinyal valid tersedia sebelum memeriksa kualitas sensor.
- [   ] `opt_1`: **EN:** Benchmark five third-party deep-learning architectures using sample synthetic sine waves from vendor docs. | **ID:** Uji tolok ukur lima arsitektur deep learning vendor memakai gelombang sinus sintetis dari dokumentasi.
  - _Rationale EN_: Vendor toy benchmarks reveal nothing about whether real fleet logs contain failure precursors.
  - _Rationale ID_: Tolok ukur sintetis vendor tidak membuktikan apakah log armada nyata menyimpan gejala kerusakan.
- [KEY] `opt_2`: **EN:** Audit provenance, retention depth, timestamps, and field completeness. | **ID:** Audit asal sumber, retensi historis, stempel waktu, dan kelengkapan.
  - _Rationale EN_: Correct: Confirming history actually exists, originates reliably, and carries consistent timestamps prevents wasted downstream modeling.
  - _Rationale ID_: Benar: Memastikan riwayat benar-benar tersedia, tepercaya, dan memiliki stempel waktu selaras mencegah pemborosan pemodelan.
- [   ] `opt_3`: **EN:** Provision multi-GPU training clusters immediately so compute capacity sits idle-free for neural experiments. | **ID:** Sediakan kluster pelatihan multi-GPU segera agar kapasitas komputasi siap penuh untuk eksperimen neural.
  - _Rationale EN_: Procuring heavy compute before verifying usable historical data wastes cloud budget on unready inputs.
  - _Rationale ID_: Menyewa komputasi besar sebelum memverifikasi data historis memboroskan anggaran pada input yang belum siap.

- **Explanation (EN)**: In CPMAI Data Understanding, provenance and availability audits verify what data actually exists, where it originated, how far back logs are retained, and how clean or aligned timestamps are—often uncovering 30-day overwrite policies or missing failure markers early.
- **Explanation (ID)**: Pada tahap Data Understanding CPMAI, audit asal-usul dan ketersediaan data memastikan riwayat yang dibutuhkan benar-benar tersimpan, lengkap, dan selaras waktunya—sering kali mengungkap kebijakan penimpaan log lebih dini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0023 — Data Needs | L2 (Apply / analytical)

- **EN Stem**: Two oncology nurses independently label 200 chart notes for severe fatigue (Yes/No). Both agree Yes on 80 notes and No on 70 notes; Nurse A labels 100 Yes / 100 No total, while Nurse B labels 110 Yes / 90 No total. What is Cohen’s kappa, and what labeling action follows?
- **ID Stem**: Dua perawat onkologi memberi label secara independen pada 200 catatan medis untuk kelelahan berat (Ya/Tidak). Keduanya sepakat Ya pada 80 catatan dan Tidak pada 70 catatan; Perawat A melabeli total 100 Ya / 100 Tidak, sedangkan Perawat B 110 Ya / 90 Tidak. Berapa nilai kappa Cohen dan tindakan selanjutnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Contingency Tables & Chance-Corrected Agreement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 0.75 (strong agreement), using raw observed overlap without correcting for chance labels. | **ID:** 0,75 (kesepakatan kuat), memakai tumpang tindih mentah tanpa mengoreksi kesepakatan kebetulan.
  - _Rationale EN_: 0.75 is raw observed agreement (Po), overlooking the 0.50 baseline agreement expected by random chance.
  - _Rationale ID_: 0,75 adalah kesepakatan observasi mentah (Po), mengabaikan kesepakatan kebetulan dasar sebesar 0,50.
- [   ] `opt_1`: **EN:** 0.25 (fair), subtracting Pe from Po without normalizing by (1-Pe). | **ID:** 0,25 (cukup), mengurangkan Pe dari Po tanpa membagi (1-Pe).
  - _Rationale EN_: Omitting the denominator (1 - Pe) reports raw improvement above chance rather than normalized Cohen’s kappa.
  - _Rationale ID_: Menghilangkan penyebut (1 - Pe) hanya menunjukkan selisih mentah di atas kebetulan, bukan kappa terstandar.
- [   ] `opt_2`: **EN:** 0.88 (near-perfect agreement), pooling both nurses’ counts before dividing by 200 total notes. | **ID:** 0,88 (kesepakatan nyaris sempurna), menggabungkan hitungan kedua perawat sebelum membagi dengan 200.
  - _Rationale EN_: Kappa requires exact pairwise contingency probabilities, not pooled total label counts.
  - _Rationale ID_: Kappa membutuhkan probabilitas kontingensi pasangan penilai, bukan total gabungan label.
- [KEY] `opt_3`: **EN:** 0.50 (moderate), requiring rubric refinement before scaling labels. | **ID:** 0,50 (moderat), menuntut perbaikan rubrik sebelum perluasan skala.
  - _Rationale EN_: Correct: Po = 150/200 = 0.75; Pe = (0.50×0.55)+(0.50×0.45) = 0.50; kappa = (0.75-0.50)/(1-0.50) = 0.50.
  - _Rationale ID_: Benar: Po = 150/200 = 0,75; Pe = (0,50×0,55)+(0,50×0,45) = 0,50; kappa = (0,75-0,50)/(1-0,50) = 0,50.

- **Explanation (EN)**: High raw overlap can hide weak ground-truth consistency when class distributions skew or definitions blur. Cohen’s kappa corrects for random agreement; a score of 0.50 indicates substantial ambiguity requiring tighter annotation guidelines and calibration sessions before spending labeling budgets.
- **Explanation (ID)**: Tingginya kesepakatan mentah dapat menutupi lemahnya konsistensi label. Kappa Cohen mengoreksi faktor kebetulan; skor 0,50 menunjukkan ambiguitas cukup besar sehingga pedoman pelabelan harus dipertajam sebelum memperluas anggaran anotasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0024 — Data Needs | L3 (Analyze / situational_judgment)

- **EN Stem**: An inspection dataset of 50,000 wind-turbine blade scans contains 200 confirmed microfractures (0.4%). A preliminary classifier flags every single scan as intact and posts 99.6% validation accuracy. Which data-prep and evaluation shift fixes this blind spot?
- **ID Stem**: Himpunan data inspeksi 50.000 pemindaian bilah turbin angin memuat 200 retakan mikro terkonfirmasi (0,4%). Pengklasifikasi awal menandai seluruh pemindaian sebagai utuh dan meraih akurasi validasi 99,6%. Perubahan penyiapan data dan evaluasi mana yang menutup titik buta ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Sampling Bias, Prevalence & Evaluation Rates | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Weight training classes, track PR-AUC, and leave holdout data untouched. | **ID:** Beri bobot kelas latih, pantau PR-AUC, dan biarkan set uji asli.
  - _Rationale EN_: Correct: Training balance/weights teach minority patterns while an untouched test set reflects real-world false-alarm rates under PR-AUC.
  - _Rationale ID_: Benar: Pembobotan/resampling latih membantu mengenali kelas langka sementara set uji asli menjaga pengukuran realistis via PR-AUC.
- [   ] `opt_1`: **EN:** Oversample minority fracture scans evenly across both training and test splits before measuring overall accuracy. | **ID:** Lakukan oversampling retakan minoritas secara merata ke set latih maupun set uji sebelum mengukur akurasi total.
  - _Rationale EN_: Duplicating positives into the test set leaks near-identical scans and destroys realistic prevalence estimates.
  - _Rationale ID_: Menggandakan sampel positif ke set uji membocorkan pola identik dan merusak estimasi prevalensi nyata.
- [   ] `opt_2`: **EN:** Drop 49,500 healthy turbine scans permanently from the company archive so both classes show balanced counts. | **ID:** Hapus permanen 49.500 pemindaian bilah sehat dari arsip perusahaan agar jumlah kedua kelas tampak seimbang.
  - _Rationale EN_: Discarding legitimate healthy imagery destroys rare benign texture variation needed to curb false alarms.
  - _Rationale ID_: Menghapus citra sehat membuang variasi tekstur normal yang dibutuhkan untuk menekan alarm palsu.
- [   ] `opt_3`: **EN:** Accept 99.6% accuracy as valid proof and boost resolution later. | **ID:** Terima akurasi 99,6% sebagai bukti awal lalu naikkan resolusi.
  - _Rationale EN_: Predicting the majority class misses 100% of dangerous blade fractures and delivers zero inspection value.
  - _Rationale ID_: Memprediksi kelas mayoritas melewatkan 100% retakan berbahaya dan tidak memberi nilai inspeksi sama sekali.

- **Explanation (EN)**: When rare defects represent under 1% of rows, raw accuracy rewards trivial majority-class predictions. Teams should handle imbalance inside training via class weights or controlled resampling while keeping validation/test sets at true real-world prevalence and measuring Precision-Recall AUC and recall.
- **Explanation (ID)**: Saat cacat langka berjumlah di bawah 1%, akurasi mentah menguntungkan prediksi kelas mayoritas yang tidak berguna. Penanganan dilakukan pada data latih lewat pembobotan atau resampling terkendali, sementara data uji tetap asli dan dievaluasi memakai PR-AUC serta recall.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0025 — Data Needs | L3 (Analyze / situational_judgment)

- **EN Stem**: An outpatient hospital-readmission pipeline replaces missing blood-pressure readings with the global dataset median and scales z-scores across all 40,000 patient rows before creating the train/test split. How does this sequence affect reported validation performance?
- **ID Stem**: Pipeline prediksi rawat inap ulang pasien mengisi nilai tekanan darah kosong memakai median seluruh dataset dan menormalisasi z-score di seluruh 40.000 baris sebelum membagi data latih/uji. Bagaimana urutan ini memengaruhi performa validasi yang dilaporkan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Data Preparation, Missingness & Leakage Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It speeds live inference by skipping intake validation checks. | **ID:** Mempercepat inferensi karena API melewati cek validasi awal.
  - _Rationale EN_: Live inference handles one patient at a time and cannot see future batch medians; input checks remain essential.
  - _Rationale ID_: Inferensi langsung menangani satu pasien per waktu dan tidak memiliki median batch masa depan.
- [KEY] `opt_1`: **EN:** It leaks test stats into training; fit imputers inside train splits. | **ID:** Membocorkan statistik uji ke latih; fit imputer dalam data latih.
  - _Rationale EN_: Correct: Global preprocessing leaks holdout summary info into training, modestly inflating offline scores and breaking live-serving parity.
  - _Rationale ID_: Benar: Pra-pemrosesan global membocorkan ringkasan data uji ke pelatihan sehingga menggelembungkan skor offline secara semu.
- [   ] `opt_2`: **EN:** It preserves strict statistical independence as long as test-set labels remain dropped during scaling. | **ID:** Langkah itu menjaga independensi statistik ketat selama label set uji tetap disingkirkan saat penskalaan.
  - _Rationale EN_: Unlabeled test feature distributions still leak population mean, spread, and median cues back into training.
  - _Rationale ID_: Distribusi fitur uji tanpa label tetap membocorkan rata-rata, simpangan, dan median ke proses pelatihan.
- [   ] `opt_3`: **EN:** It eliminates missingness bias completely by ensuring imputed values appear identical across all clinics. | **ID:** Langkah itu menghilangkan bias data hilang sepenuhnya karena nilai isian seragam di seluruh klinik.
  - _Rationale EN_: If missingness itself signals care acuity (MNAR), blanket median imputation masks critical informative absence.
  - _Rationale ID_: Jika kekosongan data berkaitan dengan tingkat kegawatan pasien, pengisian median seragam justru menghapus sinyal penting.

- **Explanation (EN)**: Every transformation that learns parameters from data—imputers, outlier caps, normalizers, target encoders—must be fit strictly inside the training split (or each CV fold) and merely applied to validation/test sets, mirroring single-record live inference.
- **Explanation (ID)**: Setiap transformasi yang menghitung parameter dari data—pengisi nilai hilang, pemotong outlier, penskala, atau encoder—wajib dihitung di dalam set latih lalu diterapkan ke set uji agar mencerminkan inferensi nyata tanpa kebocoran.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0026 — Data Needs | L5 (Evaluate / complex_case)

- **EN Stem**: A multi-hospital consortium builds an ICU sepsis early-warning model achieving 0.96 AUC via random row splits. Audit reveals three flaws: identical patients appear in both train and test across hourly vitals, lab timestamps pull results posted after antibiotic administration, and holdout rows span older dates than training rows. Which split redesign yields trustworthy generalization estimates?
- **ID Stem**: Konsorsium rumah sakit membangun model peringatan dini sepsis ICU dengan AUC 0,96 lewat pembagian baris acak. Audit menemukan tiga cacat: pasien sama muncul di set latih dan uji lewat data tanda vital per jam, stempel lab menarik hasil pasca-pemberian antibiotik, dan baris uji bertanggal lebih lama dari data latih. Desain pembagian mana yang menghasilkan estimasi generalisasi tepercaya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Temporal Integrity & Analytical Dataset Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Drop patient identifiers completely before random splitting while leaving post-treatment lab columns intact. | **ID:** Hapus pengenal pasien sebelum membagi acak sambil tetap mempertahankan kolom hasil lab pasca-tindakan.
  - _Rationale EN_: Removing the ID column hides overlap without preventing identical physiological profiles or post-treatment leaks.
  - _Rationale ID_: Menghapus kolom ID hanya menyembunyikan tumpang tindih tanpa mencegah kebocoran profil pasien atau hasil pasca-tindakan.
- [   ] `opt_1`: **EN:** Train on the newest hospital quarter and test on prior years so seasonal flu surges stay isolated. | **ID:** Latih pada kuartal rumah sakit terbaru dan uji pada tahun-tahun sebelumnya agar lonjakan flu musiman terisolasi.
  - _Rationale EN_: Reverse-time testing violates deployment causality and misses changes in charting software or clinical protocols.
  - _Rationale ID_: Pengujian mundur waktu melanggar kausalitas implementasi serta mengabaikan perubahan protokol klinis terbaru.
- [KEY] `opt_2`: **EN:** Cut features strictly before prediction time, split chronologically forward, and group all hourly records per patient into one split. | **ID:** Potong fitur tepat sebelum waktu prediksi, bagi secara kronologis ke depan, dan kelompokkan semua catatan per pasien ke satu set saja.
  - _Rationale EN_: Correct: Point-in-time filtering blocks target leakage while patient-grouped chronological splits mirror unseen future admissions.
  - _Rationale ID_: Benar: Penyaringan titik waktu memblokir kebocoran target sementara pemisahan kronologis per pasien meniru pasien baru di masa depan.
- [   ] `opt_3`: **EN:** Retain random row splitting but increase test-set fraction from 20% to 40% to smooth patient overlap variance. | **ID:** Pertahankan pembagian baris acak namun perluas porsi set uji dari 20% ke 40% untuk meratakan varians pasien ganda.
  - _Rationale EN_: Enlarging a randomly split holdout still leaves returning patients and post-antibiotic signals straddling both sets.
  - _Rationale ID_: Memperbesar porsi uji acak tetap membiarkan pasien sama dan sinyal pasca-antibiotik tersebar di kedua set.

- **Explanation (EN)**: Entity leakage (same patient in train and test) plus temporal leakage (training on future quarters or post-outcome treatment artifacts) produces dramatic offline mirages that collapse at deployment. Trustworthy evaluation applies causal AS-OF feature cutoffs, group-by-entity isolation, and forward chronological holdouts.
- **Explanation (ID)**: Kebocoran entitas (pasien sama di data latih dan uji) serta kebocoran temporal (sinyal masa depan atau tindakan pasca-diagnosis) menghasilkan skor offline semu yang runtuh di produksi. Evaluasi tepercaya memadukan batas waktu AS-OF, isolasi entitas, dan pembagian kronologis ke depan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0027 — Data Needs | L1 (Understand / conceptual)

- **EN Stem**: An industrial-IoT maintenance project computes 15-second vibration rolling averages in Python notebooks during training, yet edge gateways re-implement those averages separately in C++ during live monitoring. What architectural risk does this duplication introduce?
- **ID Stem**: Proyek pemeliharaan IoT industri menghitung rata-rata bergulir getaran 15 detik di notebook Python saat pelatihan, namun gateway edge mengimplementasikan ulang perhitungan tersebut di C++ saat pemantauan langsung. Risiko arsitektur apa yang muncul akibat duplikasi ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Integration, Feature Pipelines & Parity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Label inversion that rewrites historical work-order records. | **ID:** Inversi label yang menulis ulang riwayat perintah kerja.
  - _Rationale EN_: Divergent feature logic distorts input values rather than retroactively modifying historical maintenance logs.
  - _Rationale ID_: Perbedaan logika fitur mengubah nilai input alih-alih menulis ulang riwayat perintah kerja.
- [   ] `opt_1`: **EN:** Zero-shot hallucination, where FFT numeric transforms fabricate natural-language maintenance manuals. | **ID:** Halusinasi zero-shot, di mana transformasi numerik FFT mengarang manual pemeliharaan berbahasa alami.
  - _Rationale EN_: Numeric vibration regressors output scores or anomalies rather than generating ungrounded narrative manuals.
  - _Rationale ID_: Regressor getaran numerik menghasilkan skor anomali, bukan menyusun buku manual berbahasa alami.
- [   ] `opt_2`: **EN:** Schema immutability lock, preventing any sensor firmware upgrade during the remaining hardware lifetime. | **ID:** Penguncian skema permanen yang menghalangi pembaruan firmware sensor selama sisa umur perangkat keras.
  - _Rationale EN_: Duplicated code causes silent divergence rather than physically blocking future firmware patching.
  - _Rationale ID_: Duplikasi kode menimbulkan penyimpangan senyap, bukan mengunci pembaruan firmware secara fisik.
- [KEY] `opt_3`: **EN:** Training-serving skew as rounding and windows drift across paths. | **ID:** Training-serving skew akibat pembulatan dan jendela yang menyimpang.
  - _Rationale EN_: Correct: Independent code paths diverge over time, feeding live models slightly altered distributions than training.
  - _Rationale ID_: Benar: Jalur kode terpisah lambat laun menyimpang sehingga model produksi menerima distribusi berbeda dari pelatihan.

- **Explanation (EN)**: When offline feature pipelines and live serving code evolve independently in different languages, minute discrepancies in null handling, window alignment, or rounding cause training-serving skew. Teams mitigate this via shared transformation specs, golden parity tests, or unified feature stores.
- **Explanation (ID)**: Ketika pipeline fitur offline dan kode inferensi langsung dikembangkan terpisah dalam bahasa berbeda, selisih kecil pada batas jendela atau pembulatan memicu training-serving skew. Solusinya meliputi spesifikasi bersama, uji kesetaraan, atau feature store terpadu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0028 — Data Needs | L1 (Understand / conceptual)

- **EN Stem**: An auto insurer scopes a claims-triage project using effort benchmarks from prior tabular SQL projects, even though incoming claims rely heavily on rotated smartphone photos, handwritten garage estimates, and voicemail recordings. Why must the AI project manager revise the data-preparation plan?
- **ID Stem**: Perusahaan asuransi kendaraan memperkirakan beban kerja triase klaim memakai tolok ukur proyek SQL tabular terdahulu, padahal berkas masuk didominasi foto ponsel miring, estimasi bengkel tulisan tangan, dan rekaman pesan suara. Mengapa rencana penyiapan data wajib direvisi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Document & Unstructured Content Readiness | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Media needs layout parsing, OCR/ASR checks, and larger labeling budgets. | **ID:** Media butuh uraian tata letak, cek OCR/ASR, dan anggaran label besar.
  - _Rationale EN_: Correct: Noisy multi-modal inputs introduce extraction error rates and annotation complexity absent from clean relational tables.
  - _Rationale ID_: Benar: Input multimoda yang bising memunculkan galat ekstraksi dan kerumitan anotasi yang tidak ada di tabel relasional bersih.
- [   ] `opt_1`: **EN:** SQL joins parse handwritten receipts natively without optical steps. | **ID:** Join SQL langsung membaca kwitansi tulisan tangan tanpa OCR.
  - _Rationale EN_: Standard SQL engines cannot extract semantic text or prices directly from raw pixel images or audio files.
  - _Rationale ID_: Mesin SQL standar tidak dapat membaca teks atau angka langsung dari piksel gambar maupun berkas audio mentah.
- [   ] `opt_2`: **EN:** Unstructured records eliminate privacy redaction duties because regulators restrict controls to structured databases. | **ID:** Dokumen tak terstruktur menghapus kewajiban penyamaran privasi karena regulator membatasi aturan pada basis data terstruktur.
  - _Rationale EN_: Privacy obligations cover personal data across images, scanned PDFs, and audio just as strictly as SQL tables.
  - _Rationale ID_: Kewajiban privasi mencakup data pribadi pada gambar, PDF pindaian, dan audio sama ketatnya dengan tabel SQL.
- [   ] `opt_3`: **EN:** Converting photos into JPEG thumbnails trims data-prep schedules enough to reuse tabular modeling timelines unchanged. | **ID:** Mengubah foto menjadi thumbnail JPEG memangkas jadwal penyiapan data sehingga linimasa tabular lama tetap berlaku.
  - _Rationale EN_: Downsampling degrades handwritten legibility further and worsens optical extraction accuracy.
  - _Rationale ID_: Memperkecil resolusi justru memperburuk keterbacaan tulisan tangan dan menurunkan akurasi OCR.

- **Explanation (EN)**: Unlike structured databases with explicit schemas and typed fields, unstructured claims data—photos, handwriting, voicemail—requires dedicated ingestion, OCR/speech-to-text pipelines, layout detection, error-rate testing, and extra human review budget.
- **Explanation (ID)**: Berbeda dari tabel terstruktur berskema jelas, data klaim tak terstruktur seperti foto, tulisan tangan, dan audio memerlukan pipeline OCR/transkripsi, deteksi tata letak, pengujian tingkat galat, dan anggaran tinjauan manusia lebih besar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0029 — Data Needs | L4 (Evaluate / situational_judgment)

- **EN Stem**: To overcome scarce biopsy records for a rare dermatological malignancy, a research team generates 5,000 synthetic lesion images and proposes using them inside both training and final clinical validation tests. Which guardrail should the AI project manager require?
- **ID Stem**: Untuk mengatasi langkanya rekam biopsi pada keganasan kulit langka, tim riset membuat 5.000 citra lesi sintetis dan mengusulkan pemakaiannya di set latih maupun uji validasi klinis akhir. Kontrol mana yang wajib diminta manajer proyek AI?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-AI-RMF-ISO42001` — NIST AI Risk Management Framework (AI RMF 1.0), ISO/IEC 42001:2023 & OECD AI Principles (Section: Synthetic Data Governance & Validation Rigor | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace all real biopsies with synthetic scans to speed privacy review. | **ID:** Ganti seluruh biopsi nyata dengan sintetis demi percepat privasi.
  - _Rationale EN_: Discarding real ground-truth anchors severs model calibration from actual patient physiology and skin-tone diversity.
  - _Rationale ID_: Membuang data nyata memutuskan kalibrasi model dari fisiologi pasien asli dan keragaman warna kulit.
- [KEY] `opt_1`: **EN:** Allow reviewed synthetic training samples, yet validate on real held-out biopsies. | **ID:** Izinkan sampel sintetis untuk latih, namun uji pada biopsi nyata.
  - _Rationale EN_: Correct: Real held-out test cases detect synthetic artifacts, mode collapse, and domain gaps before clinical exposure.
  - _Rationale ID_: Benar: Data uji nyata mendeteksi artefak sintetis, mode collapse, dan kesenjangan domain sebelum menyentuh pasien.
- [   ] `opt_2`: **EN:** Blend synthetic lesions into the final test split so subgroup recall metrics reach statistical target counts sooner. | **ID:** Campurkan lesi sintetis ke set uji akhir agar jumlah sampel recall subkelompok lebih cepat tercapai.
  - _Rationale EN_: Validating on generated data measures fidelity to the generator itself rather than true clinical diagnostic accuracy.
  - _Rationale ID_: Menguji pada data sintetis hanya mengukur kemiripan terhadap generator, bukan akurasi diagnosis klinis nyata.
- [   ] `opt_3`: **EN:** Skip dermatopathologist artifact checks because high-resolution diffusion generators reproduce biology identically. | **ID:** Lewati pemeriksaan artefak oleh dermatopatolog karena generator difusi resolusi tinggi meniru biologi secara identik.
  - _Rationale EN_: Generative models frequently invent subtle unrealistic textures or omit rare clinical lighting variations.
  - _Rationale ID_: Model generatif kerap menciptakan tekstur tak realistis atau melewatkan variasi pencahayaan klinis langka.

- **Explanation (EN)**: Synthetic data helps explore rare classes or protect privacy during development, yet it carries risks of mode collapse, spurious textures, and inherited bias. Final model acceptance must always benchmark strictly on real, independent held-out observations.
- **Explanation (ID)**: Data sintetis berguna menambah keragaman kelas langka selama eksperimen, namun rentan artefak dan mode collapse. Pengesahan model akhir tetap wajib diukur secara murni pada observasi dunia nyata yang independen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0030 — Data Needs | L1 (Understand / conceptual)

- **EN Stem**: A credit-bureau modernization team overwrites its shared training_snapshot.parquet file every month. Twelve months later, an internal audit asks which raw extracts and transformation steps produced the active scoring model. Which data-management discipline resolves this gap?
- **ID Stem**: Tim modernisasi biro kredit menimpa berkas training_snapshot.parquet bersama setiap bulan. Dua belas bulan kemudian, audit internal menanyakan ekstrak mentah dan langkah transformasi mana yang membentuk model penilaian aktif. Disiplin manajemen data mana yang menutup celah ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Metadata Cataloging, Lineage & Version Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Zip active Parquet files onto one encrypted team-lead laptop. | **ID:** Kompres Parquet aktif ke arsip zip di laptop ketua tim.
  - _Rationale EN_: Laptop storage creates a single point of loss, blocks automated lineage queries, and breaks enterprise access controls.
  - _Rationale ID_: Penyimpanan laptop rawan hilang, menghalangi penelusuran otomatis, dan melanggar kontrol akses perusahaan.
- [   ] `opt_1`: **EN:** Retaining model binary weights alone while discarding raw input versions to keep cloud storage invoices flat. | **ID:** Menyimpan berkas bobot model saja sembari menghapus versi input mentah demi menahan tagihan penyimpanan cloud.
  - _Rationale EN_: Weights alone cannot explain what source records, encodings, or consent flags trained the model.
  - _Rationale ID_: Bobot model saja tidak menjelaskan catatan sumber, penyandian, atau status persetujuan yang dipakai saat pelatihan.
- [KEY] `opt_2`: **EN:** Immutable dataset versions paired with automated lineage and catalog metadata. | **ID:** Versi dataset tak berubah dengan silsilah otomatis dan metadata katalog.
  - _Rationale EN_: Correct: Content-hashed immutable versions and DAG lineage allow exact point-in-time reproduction and schema traceability.
  - _Rationale ID_: Benar: Versi dataset tak berubah beserta silsilah pipeline memungkinkan reproduksi tepat dan keterlacakan skema penuh.
- [   ] `opt_3`: **EN:** Ad-hoc spreadsheet change logs maintained manually whenever analysts remember to copy monthly row totals. | **ID:** Catatan perubahan spreadsheet manual yang diisi ketika analis sempat menyalin total baris bulanan.
  - _Rationale EN_: Manual logs drift out of sync with automated ETL jobs and cannot reconstruct historical row snapshots.
  - _Rationale ID_: Catatan manual mudah tidak sinkron dengan ETL otomatis dan gagal merekonstruksi isi snapshot historis.

- **Explanation (EN)**: Reproducibility and regulatory examination demand knowing precisely which bytes trained each production model. Immutable dataset versioning paired with automated lineage graphs and catalog schemas links predictions back to upstream sources and transformation code.
- **Explanation (ID)**: Reproduksibilitas dan audit regulasi menuntut kepastian data apa yang melatih setiap model produksi. Versi dataset tak berubah yang terhubung ke grafik silsilah dan katalog data menjamin keterlacakan penuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0031 — Data Needs | L5 (Evaluate / expert_judgment)

- **EN Stem**: A retail bank’s voice-assistant team proposes fine-tuning a biometric speaker-verification model using three years of call-center recordings collected strictly for service quality assurance, supplemented with podcasts scraped from public streaming sites. As lead AI project manager facing launch pressure, what sourcing ruling is mandatory?
- **ID Stem**: Tim asisten suara bank ritel mengusulkan fine-tuning model verifikasi biometrik pembicara memakai tiga tahun rekaman call center yang dikumpulkan khusus demi jaminan mutu layanan, ditambah siniar hasil pengikisan dari situs streaming publik. Sebagai manajer proyek AI senior di bawah tekanan jadwal, putusan sumber data mana yang wajib diambil?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Rights, Consent & Regulatory Sourcing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Proceed with podcast scraping internally while keeping trained weights private so public creators cannot hear reused audio. | **ID:** Lanjutkan pengikisan siniar secara internal selama bobot model dirahasiakan agar kreator publik tidak mendengar audio daur ulang.
  - _Rationale EN_: Internal use does not automatically grant commercial training rights over copyrighted media or bypass takedown liabilities.
  - _Rationale ID_: Penggunaan internal tidak otomatis memberi hak latih komersial atas media berhak cipta maupun menghapus tanggung jawab hukum.
- [   ] `opt_1`: **EN:** Use legacy QA call recordings unchanged by adding a retroactive privacy sentence to the website FAQ next quarter. | **ID:** Pakai rekaman QA lama apa adanya sembari menambahkan kalimat privasi retroaktif di FAQ situs web kuartal depan.
  - _Rationale EN_: Retroactive webpage edits fail valid informed-consent rules for sensitive biometric processing.
  - _Rationale ID_: Suntingan FAQ retroaktif tidak memenuhi syarat persetujuan sadar sah untuk pemrosesan biometrik sensitif.
- [   ] `opt_2`: **EN:** Convert raw voice recordings into spectrogram PNG images before training so biometric statutes stop applying. | **ID:** Ubah rekaman suara mentah menjadi gambar spektrogram PNG sebelum pelatihan agar aturan biometrik tidak berlaku.
  - _Rationale EN_: Re-encoding voice prints into visual spectrograms still processes identifiable biometric attributes under legal regimes.
  - _Rationale ID_: Mengubah sidik suara menjadi spektrogram tetap merupakan pemrosesan atribut biometrik yang dapat mengidentifikasi individu.
- [KEY] `opt_3`: **EN:** Block ingestion pending explicit biometric consent, licensed commercial audio sourcing, legal copyright clearance, and deletion tracking. | **ID:** Hentikan ingesti hingga tersedia persetujuan biometrik eksplisit, sumber audio berlisensi komersial, izin hak cipta hukum, dan pelacakan penghapusan.
  - _Rationale EN_: Correct: Repurposing QA recordings for biometrics and training on unlicensed copyrighted broadcasts expose the bank to severe legal and regulatory penalties.
  - _Rationale ID_: Benar: Memakai rekaman QA untuk biometrik dan melatih dari siaran berhak cipta tanpa izin memaparkan bank pada sanksi hukum berat.

- **Explanation (EN)**: CPMAI Data Preparation treats legal rights as a hard gate. Biometric voice prints trigger heightened consent standards that legacy QA notices rarely cover, and scraped podcasts carry copyright and publicity restrictions. Block ingestion until lawful consent, commercial licenses, and deletion traceability exist.
- **Explanation (ID)**: Tahap penyiapan data CPMAI menempatkan hak hukum sebagai gerbang mutlak. Biometrik suara menuntut persetujuan eksplisit di luar pemberitahuan QA biasa, sementara siniar publik terikat hak cipta. Hentikan ingesti hingga izin sah, lisensi, dan pelacakan penghapusan terpenuhi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0032 — Data Needs | L3 (Analyze / situational_judgment)

- **EN Stem**: An agritech startup’s satellite crop-yield model performs reliably across flat, clear-sky temperate plains yet produces wild errors after expanding to misty, terraced highland farms during monsoon season. Which root cause and remedy apply?
- **ID Stem**: Model estimasi panen berbasis satelit milik startup agritech bekerja andal di dataran sedang yang datar dan cerah, namun menghasilkan galat ekstrem saat diperluas ke lahan berteras pegunungan tropis yang berkabut saat musim hujan. Akar masalah dan solusi mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-DAMA-DMBOK2` — DAMA-DMBOK2 Revised Edition & ISO/IEC 25012 Data Quality Model (Section: Data Coverage, Stratification & Fitness for Use | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Geographic covariate shift; add stratified regional labels and radar inputs. | **ID:** Covariate shift geografis; tambah label regional dan input radar.
  - _Rationale EN_: Correct: Terrain, plot geometry, and persistent cloud cover alter input distributions, requiring representative local data and radar fusion.
  - _Rationale ID_: Benar: Topografi, bentuk petak, dan awan tebal mengubah distribusi input sehingga memerlukan data lokal representatif serta sensor radar.
- [   ] `opt_1`: **EN:** Optimizer learning-rate decay; raise batch size on existing temperate imagery to force flatter global loss landscapes. | **ID:** Penurunan learning rate pengoptimal; perbesar ukuran batch citra dataran sedang yang ada agar kurva loss lebih datar.
  - _Rationale EN_: Retuning training hyperparameters on temperate images cannot teach terrain or monsoon cloud features missing from data.
  - _Rationale ID_: Menyetel ulang parameter pada citra lama tidak dapat mengajarkan karakteristik terasering atau awan hujan yang tidak ada.
- [   ] `opt_2`: **EN:** Hash coordinates to equalize predictions across every region. | **ID:** Hash koordinat agar prediksi seragam di seluruh wilayah.
  - _Rationale EN_: Removing geolocation hides climate context and leaves visual pixel mismatch completely unresolved.
  - _Rationale ID_: Menghapus koordinat menghilangkan konteks iklim dan tidak memperbaiki perbedaan visual piksel.
- [   ] `opt_3`: **EN:** User interface lag; cache last season’s temperate yield estimates as fallback numbers for highland farm dashboards. | **ID:** Kelambatan antarmuka pengguna; simpan estimasi panen musim lalu dari dataran sedang sebagai angka cadangan dataran tinggi.
  - _Rationale EN_: Serving temperate yields to tropical farmers delivers fabricated guidance that misleads fertilizer and harvest planning.
  - _Rationale ID_: Menampilkan hasil dataran sedang kepada petani tropis menyesatkan rencana pemupukan dan panen.

- **Explanation (EN)**: When a model moves into a new physical or seasonal environment whose input distribution differs from training (covariate shift), unrepresented edge cases—monsoon clouds, slopes, terraced shadows—trigger severe error spikes. Stratified regional sampling and complementary sensors (e.g., SAR) restore reliability.
- **Explanation (ID)**: Saat model berpindah ke lingkungan fisik atau musim berbeda (covariate shift), kasus tepi seperti awan hujan dan terasering yang absen dari data latih memicu lonjakan galat. Pengambilan sampel terstratifikasi dan sensor pelengkap memulihkan keandalan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0033 — Data Needs | L2 (Apply / analytical)

- **EN Stem**: An NLP project requires dual independent annotation of 6,000 vendor contracts. Junior annotators process 15 contracts/hour at $30/hour. On the expected 20% where annotators disagree, senior attorneys adjudicate at 10 contracts/hour at $80/hour. What is the total budgeted annotation hours and labor cost?
- **ID Stem**: Proyek NLP membutuhkan anotasi ganda independen atas 6.000 kontrak vendor. Anotator junior memproses 15 kontrak/jam dengan tarif $30/jam. Pada 20% kontrak yang berselisih, pengacara senior memutuskan dengan laju 10 kontrak/jam bertarif $80/jam. Berapa total jam anotasi dan biaya tenaga kerja yang dianggarkan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Resource Cost Estimation & Quality Assurance Budgeting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 1,040 hours and $43,200, doubling senior review per pass. | **ID:** 1.040 jam dan $43.200, menggandakan tinjauan senior.
  - _Rationale EN_: Tie-breaking runs once per disputed document (1,200 contracts), not twice across each annotator pass.
  - _Rationale ID_: Pemutusan sengketa dilakukan sekali per kontrak yang berbeda (1.200 kontrak), bukan dua kali.
- [KEY] `opt_1`: **EN:** 920 total hours and $33,600 in total labeling and adjudication labor cost. | **ID:** Total 920 jam dan biaya tenaga kerja pelabelan serta adjudikasi sebesar $33.600.
  - _Rationale EN_: Correct: Dual pass = 2×(6,000/15) = 800 hrs ($24,000); adjudication = 1,200/10 = 120 hrs ($9,600); total = 920 hrs, $33,600.
  - _Rationale ID_: Benar: Dua putaran = 2×(6.000/15) = 800 jam ($24.000); adjudikasi = 1.200/10 = 120 jam ($9.600); total = 920 jam, $33.600.
- [   ] `opt_2`: **EN:** 520 total hours and $21,600, counting one single junior pass plus senior disagreement review. | **ID:** Total 520 jam dan $21.600, menghitung satu putaran junior saja ditambah tinjauan perselisihan senior.
  - _Rationale EN_: Single-pass review omits the second independent pass required to measure disagreement and verify quality.
  - _Rationale ID_: Satu putaran mengabaikan putaran independen kedua yang diperlukan untuk mendeteksi perselisihan label.
- [   ] `opt_3`: **EN:** 800 total hours and $24,000, budgeting dual annotation without allocating senior adjudication time. | **ID:** Total 800 jam dan $24.000, menganggarkan anotasi ganda tanpa mengalokasikan waktu adjudikasi senior.
  - _Rationale EN_: Omitting adjudication leaves 1,200 disputed legal clauses unresolved and stalls ground-truth finalization.
  - _Rationale ID_: Melewatkan adjudikasi membiarkan 1.200 klausul berselisih tanpa keputusan dan menghambat data latih final.

- **Explanation (EN)**: Realistic AI data budgets account for quality-assurance redundancy: dual annotation catches subjective noise and senior adjudication resolves disagreements. Under-budgeting QA creates noisy labels that silently cap downstream model ceiling.
- **Explanation (ID)**: Anggaran data AI yang realistis memperhitungkan redundansi jaminan mutu berupa anotasi ganda dan adjudikasi pakar senior agar label bising tidak membatasi batas performa model.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0034 — Data Needs | L2 (Apply / analytical)

- **EN Stem**: A payment network streams 250,000 card transactions daily, of which 0.2% are fraudulent. Because 20% of fraud flags remain unconfirmed or miss the daily batch ingestion window, how many days of continuous streaming capture are required to collect a minimum viable set of 12,000 usable labeled fraud events?
- **ID Stem**: Jaringan pembayaran mengalirkan 250.000 transaksi kartu per hari dengan tingkat fraud 0,2%. Karena 20% tanda fraud belum terkonfirmasi atau terlewat dari jendela ingesti batch harian, berapa hari penangkapan streaming berkelanjutan yang diperlukan guna mengumpulkan minimum 12.000 kejadian fraud berlabel siap pakai?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Sample Sizing & Data Collection Rates | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 120 days, treating 0.2% as 0.0005 prevalence rather than 0.002 in decimal conversion. | **ID:** 120 hari, salah mengonversi 0,2% menjadi 0,0005 alih-alih 0,002 dalam bentuk desimal.
  - _Rationale EN_: Converting 0.2% properly yields 0.002 (500 events/day), not 125 events/day before retention loss.
  - _Rationale ID_: Konversi desimal 0,2% yang benar adalah 0,002 (500 kejadian/hari), bukan 125 kejadian/hari.
- [   ] `opt_1`: **EN:** 6 days, dividing the 12,000 target by 2,000 by dropping the decimal point from 0.2%. | **ID:** 6 hari, membagi target 12.000 dengan 2.000 akibat menggeser koma pada angka 0,2%.
  - _Rationale EN_: A 10× percentage-conversion error drastically underestimates the lead time needed to observe rare fraud.
  - _Rationale ID_: Kesalahan konversi persen 10× lipat jauh meremehkan waktu tunggu pengumpulan kasus fraud langka.
- [KEY] `opt_2`: **EN:** 30 days, capturing 400 usable confirmed fraud labels daily after loss. | **ID:** 30 hari, menghasilkan 400 label fraud siap pakai per hari.
  - _Rationale EN_: Correct: 250,000 × 0.002 = 500 frauds/day; 500 × 0.80 = 400 usable/day; 12,000 / 400 = 30 days.
  - _Rationale ID_: Benar: 250.000 × 0,002 = 500 fraud/hari; 500 × 0,80 = 400 layak pakai/hari; 12.000 / 400 = 30 hari.
- [   ] `opt_3`: **EN:** 24 days, multiplying daily volume by fraud prevalence while skipping the 20% loss factor. | **ID:** 24 hari, mengalikan volume harian dengan prevalensi fraud tanpa memperhitungkan kehilangan 20%.
  - _Rationale EN_: Ignoring the 20% unconfirmed/missed stream events understates the calendar window by six full days.
  - _Rationale ID_: Mengabaikan 20% peristiwa yang belum terkonfirmasi atau terlewat memendekkan jadwal enam hari lebih awal.

- **Explanation (EN)**: Rare-event timelines are often bounded by physical data-accrual speed rather than GPU runtime. Factoring in streaming latency, dropped records, and confirmation rates yields realistic schedule forecasts before promising launch dates.
- **Explanation (ID)**: Linimasa proyek kejadian langka kerap dibatasi oleh laju akumulasi data nyata, bukan kecepatan GPU. Memasukkan faktor keterlambatan streaming dan tingkat konfirmasi menghasilkan jadwal yang realistis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0035 — Model Dev | L1 (Understand / conceptual)

- **EN Stem**: Fulfillment planners commission a warehouse replenishment model. Engineers propose launching a deep transformer architecture immediately on sprint one rather than testing last-year-same-week seasonal naive rules first. Why should a simple baseline run first?
- **ID Stem**: Perencana logistik memesan model pengisian ulang gudang. Insinyur mengusulkan langsung membangun arsitektur transformer kompleks pada sprint pertama alih-alih menguji aturan naif musiman minggu sama tahun lalu. Mengapa baseline sederhana wajib dijalankan lebih dulu?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Model Comparison & Null Baselines | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It speeds neural convergence by copying lookup weights. | **ID:** Mempercepat konvergensi neural lewat salinan bobot tabel.
  - _Rationale EN_: Heuristic baselines evaluate performance benchmarks; they do not transfer neural parameter weights directly.
  - _Rationale ID_: Baseline heuristik berfungsi sebagai tolok ukur performa, bukan memasok bobot awal jaringan saraf.
- [   ] `opt_1`: **EN:** It eliminates the need for out-of-time validation splits because naive heuristics generalize across regimes. | **ID:** Langkah itu menghapus kebutuhan pembagian validasi kronologis karena heuristik naif kebal perubahan rezim.
  - _Rationale EN_: Simple baselines still suffer seasonal or structural shifts and require identical holdout validation splits.
  - _Rationale ID_: Baseline sederhana tetap terdampak perubahan musiman sehingga wajib dievaluasi pada data uji kronologis yang sama.
- [   ] `opt_2`: **EN:** It removes data-cleaning obligations since moving averages repair corrupted warehouse SKU barcodes automatically. | **ID:** Langkah itu menghilangkan kewajiban pembersihan data karena rata-rata bergerak memperbaiki kode SKU rusak secara otomatis.
  - _Rationale EN_: Averages propagate missing or corrupted SKU records and still depend on clean input pipelines.
  - _Rationale ID_: Rata-rata bergerak tetap menyerap data SKU rusak sehingga pembersihan input tidak tergantikan.
- [KEY] `opt_3`: **EN:** It checks the harness, sets a floor, and quantifies real ML lift. | **ID:** Menguji kerangka evaluasi, batas awal, dan lift nyata model ML.
  - _Rationale EN_: Correct: Without a strong simple baseline, teams cannot verify pipeline integrity or justify added compute and maintenance complexity.
  - _Rationale ID_: Benar: Tanpa baseline sederhana yang kuat, tim tidak dapat membuktikan kelayakan pipeline maupun justifikasi biaya model kompleks.

- **Explanation (EN)**: Every credible modeling phase starts with a fast, interpretable baseline—such as seasonal naive rules, medians, or logistic regression. If complex architectures cannot meaningfully outperform that baseline net of latency and run costs, ship the simpler solution.
- **Explanation (ID)**: Fase pemodelan yang kredibel dimulai dari baseline cepat dan mudah ditafsirkan seperti aturan naif musiman atau regresi sederhana. Jika model kompleks tidak unggul bermakna setelah menghitung biaya dan latensi, gunakan solusi sederhana.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0036 — Model Dev | L2 (Apply / analytical)

- **EN Stem**: A card-fraud test set of 10,000 transactions produces 60 true positives (TP), 40 false positives (FP), 20 false negatives (FN), and 9,880 true negatives (TN). What are the model’s precision, recall, and F1 score (rounded to three decimals)?
- **ID Stem**: Set uji fraud kartu sebanyak 10.000 transaksi menghasilkan 60 positif benar (TP), 40 positif palsu (FP), 20 negatif palsu (FN), dan 9.880 negatif benar (TN). Berapa nilai presisi, recall, dan skor F1 model (dibulatkan tiga desimal)?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Confusion Matrix, Sensitivity & Predictive Value | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Precision 0.600, Recall 0.750, and F1 score 0.667. | **ID:** Presisi 0,600, Recall 0,750, dan skor F1 0,667.
  - _Rationale EN_: Correct: P = 60/100 = 0.600, R = 60/80 = 0.750, and F1 = 2×(0.60×0.75)/(0.60+0.75) = 0.667.
  - _Rationale ID_: Benar: P = 60/100 = 0,600, R = 60/80 = 0,750, dan F1 = 2×(0,60×0,75)/(0,60+0,75) = 0,667.
- [   ] `opt_1`: **EN:** Precision 0.750, Recall 0.600, and F1 score 0.675. | **ID:** Presisi 0,750, Recall 0,600, dan skor F1 0,675.
  - _Rationale EN_: This swaps precision with recall and substitutes arithmetic mean (0.675) instead of harmonic mean (0.667).
  - _Rationale ID_: Opsi ini menukar presisi dengan recall serta memakai rata-rata aritmetika (0,675) alih-alih harmonik (0,667).
- [   ] `opt_2`: **EN:** Precision 0.600, Recall 0.750, and F1 score 0.675. | **ID:** Presisi 0,600, Recall 0,750, dan skor F1 0,675.
  - _Rationale EN_: F1 uses the harmonic mean 2PR/(P+R) = 0.667 rather than the simple midpoint (0.60+0.75)/2 = 0.675.
  - _Rationale ID_: F1 menggunakan rata-rata harmonik 2PR/(P+R) = 0,667, bukan titik tengah sederhana (0,60+0,75)/2 = 0,675.
- [   ] `opt_3`: **EN:** Precision 0.994, Recall 0.750, and F1 score 0.855. | **ID:** Presisi 0,994, Recall 0,750, dan skor F1 0,855.
  - _Rationale EN_: 0.994 is overall accuracy including 9,880 true negatives, not precision among flagged transactions.
  - _Rationale ID_: 0,994 adalah akurasi keseluruhan yang memuat 9.880 negatif benar, bukan presisi transaksi yang ditandai.

- **Explanation (EN)**: Precision measures how reliable fraud alerts are (60% truly fraudulent), while recall captures what share of actual fraud is caught (75%). Their harmonic mean F1 penalizes extreme imbalance between the two more tightly than an arithmetic average.
- **Explanation (ID)**: Presisi mengukur keandalan peringatan fraud (60% benar-benar fraud), sedangkan recall mengukur porsi fraud nyata yang tertangkap (75%). Rata-rata harmonik F1 memberi penalti lebih tegas bila keduanya tidak seimbang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0037 — Model Dev | L2 (Apply / analytical)

- **EN Stem**: An inventory team’s active seasonal-naive forecast averages 80 units/store-day MAE, while a straw-man global average averages 120 MAE. A new gradient-boosted candidate cuts MAE to 62 units/store-day. Production promotion demands at least 20% MAE reduction versus the active process. What is the honest relative lift, and does it qualify?
- **ID Stem**: Peramalan naif musiman yang aktif di tim inventori mencatat MAE 80 unit/toko-hari, sementara rata-rata global semu mencatat MAE 120. Kandidat gradient-boosted baru menurunkan MAE ke 62 unit/toko-hari. Promosi produksi mensyaratkan pengurangan MAE minimal 20% terhadap proses aktif. Berapa lift relatif yang jujur dan apakah lolos?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Relative Error Reduction & Incumbent Benchmarking | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 29.0% relative MAE reduction by dividing the 18-unit gain by the candidate model’s 62 MAE. | **ID:** Penurunan MAE relatif 29,0% dengan membagi selisih 18 unit terhadap MAE kandidat sebesar 62.
  - _Rationale EN_: Relative reduction divides improvement by the incumbent baseline (80), not the new candidate denominator (62).
  - _Rationale ID_: Penurunan relatif membagi perbaikan dengan baseline lama (80), bukan penyebut kandidat baru (62).
- [KEY] `opt_1`: **EN:** 22.5% relative MAE reduction versus the active baseline, clearing the 20% promotion hurdle. | **ID:** Penurunan MAE relatif 22,5% dibanding baseline aktif, melampaui syarat promosi 20%.
  - _Rationale EN_: Correct: (80 - 62) / 80 = 18 / 80 = 22.5%, which exceeds the 20% production hurdle honestly.
  - _Rationale ID_: Benar: (80 - 62) / 80 = 18 / 80 = 22,5%, melampaui batas promosi 20% secara jujur.
- [   ] `opt_2`: **EN:** 48.3% relative MAE reduction by benchmarking against the weak 120-unit global mean baseline. | **ID:** Penurunan MAE relatif 48,3% dengan membandingkan terhadap baseline lemah rata-rata global 120 unit.
  - _Rationale EN_: Comparing against a retired straw-man mean inflates reported lift and obscures true incremental gain over current operations.
  - _Rationale ID_: Membandingkan dengan rata-rata semu menggelembungkan klaim lift dan menutupi nilai tambah nyata terhadap proses aktif.
- [   ] `opt_3`: **EN:** 18.0% relative MAE reduction by treating raw unit error reduction directly as a percentage. | **ID:** Penurunan MAE relatif 18,0% dengan memperlakukan selisih unit mentah langsung sebagai persentase.
  - _Rationale EN_: 18 units is the absolute error drop; dividing by the 80-unit active baseline yields 22.5%, not 18%.
  - _Rationale ID_: 18 unit adalah penurunan absolut; membagi dengan baseline aktif 80 unit menghasilkan 22,5%, bukan 18%.

- **Explanation (EN)**: Always calculate lift against the strongest incumbent baseline already running in operations. Benchmarking against an artificially weak global average exaggerates project ROI and erodes sponsor trust after rollout.
- **Explanation (ID)**: Hitung peningkatan relatif terhadap baseline operasional terkuat yang sudah aktif. Memakai pembanding lemah melebih-lebihkan ROI proyek dan mengikis kepercayaan sponsor pasca-rilis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0038 — Model Dev | L2 (Analyze / conceptual)

- **EN Stem**: A pharmaceutical lab trains a deep regressor predicting compound solubility across 900 molecules. Training R² reaches 0.98, whereas held-out validation R² stalls at 0.52. Which diagnosis and corrective action directly address this learning curve?
- **ID Stem**: Laboratorium farmasi melatih regressor dalam untuk memprediksi kelarutan senyawa pada 900 molekul. R² pelatihan mencapai 0,98, sementara R² validasi tertahan di 0,52. Diagnosis dan tindakan korektif mana yang langsung mengatasi kurva belajar tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Generalization Error, Bias-Variance & Regularization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Label lag; freeze weights six months and re-run unchanged. | **ID:** Jeda label; bekukan bobot enam bulan lalu jalankan ulang.
  - _Rationale EN_: Lab solubility measurements already exist in both splits; waiting does not change memorization behavior.
  - _Rationale ID_: Pengukuran kelarutan sudah tersedia di kedua set; menunggu tanpa mengubah metode tidak mengurangi memorisasi.
- [   ] `opt_1`: **EN:** Hardware rounding drift; switch model arithmetic from FP32 to BF16 to force identical train and test scores. | **ID:** Pergeseran pembulatan perangkat keras; ubah aritmetika model dari FP32 ke BF16 agar skor latih dan uji identik.
  - _Rationale EN_: Numerical precision changes cannot resolve a 0.46 R² generalization gap caused by overfitting.
  - _Rationale ID_: Perubahan presisi numerik tidak dapat menutup kesenjangan generalisasi R² sebesar 0,46 akibat overfitting.
- [KEY] `opt_2`: **EN:** Overfitting; regularize strongly, prune features, or gather more data. | **ID:** Overfitting; tambah regularisasi, pangkas fitur, atau perluas data.
  - _Rationale EN_: Correct: Near-perfect training fit paired with poor unseen validation reveals memorization of noise rather than generalizable structure.
  - _Rationale ID_: Benar: Kecocokan latih nyaris sempurna disertai validasi lemah membuktikan model menghafal derau alih-alih pola umum.
- [   ] `opt_3`: **EN:** Underfitting (high bias); double layer depth and remove weight decay so training R² climbs toward 0.999. | **ID:** Underfitting (bias tinggi); gandakan kedalaman lapisan dan hapus weight decay agar R² latih mendekati 0,999.
  - _Rationale EN_: Adding unconstrained capacity worsens variance and widens the train-validation gap even further.
  - _Rationale ID_: Menambah kapasitas tanpa kendali memperparah varians dan makin memperlebar jurang latih-validasi.

- **Explanation (EN)**: When training accuracy is dramatically higher than validation accuracy, the model has high variance (overfitting)—memorizing idiosyncrasies in a small dataset. Regularization (L1/L2, dropout, early stopping), dimensionality reduction, simpler model families, and additional labeled data shrink the gap.
- **Explanation (ID)**: Ketika skor latih jauh melampaui skor validasi, model mengalami varians tinggi (overfitting) karena menghafal derau pada data terbatas. Regularisasi, pemangkasan fitur, model lebih sederhana, dan tambahan data mempersempit celah tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0039 — Model Dev | L3 (Analyze / situational_judgment)

- **EN Stem**: A regional bank trains a commercial-default model on 36 monthly financial statements per borrowing company, intending to score future quarters for brand-new corporate applicants. Which cross-validation scheme prevents optimistic score inflation?
- **ID Stem**: Bank regional melatih model gagal bayar korporasi memakai 36 laporan keuangan bulanan per perusahaan debitur untuk menilai pengajuan nasabah baru di kuartal mendatang. Skema validasi silang mana yang mencegah penggelembungan skor optimistis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Cross-Validation & Dependent Panel Structure | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Apply standard shuffled 10-fold CV across monthly statement rows so every economic cycle spreads uniformly. | **ID:** Terapkan 10-fold CV acak standar pada baris bulanan agar setiap siklus ekonomi tersebar merata.
  - _Rationale EN_: Shuffling monthly panel rows lets future statements from the exact same borrower leak into training folds.
  - _Rationale ID_: Mengacak baris panel bulanan membocorkan laporan masa depan debitur yang sama ke fold pelatihan.
- [   ] `opt_1`: **EN:** Run leave-one-month-out CV where every borrower appears inside both training and validation simultaneously. | **ID:** Jalankan leave-one-month-out CV di mana setiap debitur muncul bersamaan di data latih dan validasi.
  - _Rationale EN_: Keeping identical borrowers across splits inflates scores for new-applicant generalization tests.
  - _Rationale ID_: Menempatkan debitur sama di kedua sisi menggelembungkan skor untuk uji generalisasi nasabah baru.
- [   ] `opt_2`: **EN:** Bootstrap the training fold without holding out future data. | **ID:** Bootstrap fold latih tanpa menyisihkan kuartal mendatang.
  - _Rationale EN_: Bootstrap resampling on seen firms fails to assess unseen borrower or forward-macroeconomic shifts.
  - _Rationale ID_: Resampling bootstrap pada nasabah lama gagal menguji ketangguhan terhadap nasabah baru maupun perubahan makro.
- [KEY] `opt_3`: **EN:** Group firms into separate folds with forward expanding time windows. | **ID:** Pisahkan perusahaan per fold memakai jendela waktu maju meluas.
  - _Rationale EN_: Correct: Entity grouping tests unseen companies while forward expanding windows mirror real macroeconomic forecasting.
  - _Rationale ID_: Benar: Pengelompokan entitas menguji perusahaan baru sementara jendela maju meniru peramalan ekonomi masa depan.

- **Explanation (EN)**: Random k-fold assumes independent, identically distributed rows. Repeated panel histories violate independence across both time and entity dimensions—so expanding-window chronological splits combined with group-by-borrower isolation deliver realistic out-of-sample scores.
- **Explanation (ID)**: K-fold acak mengasumsikan tiap baris saling independen. Riwayat panel berulang melanggar asumsi waktu dan entitas, sehingga kombinasi pemisahan kronologis meluas dan isolasi per perusahaan menghasilkan skor realistis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0040 — Model Dev | L5 (Evaluate / complex_case)

- **EN Stem**: An enterprise HR-benefits RAG chatbot earned enthusiastic praise during live demos with five team members, yet post-pilot testers report invented dental deductibles, 11-second p95 delays, and surging token invoices after a prompt tweak. Which evaluation harness gates every future model or prompt release reliably?
- **ID Stem**: Chatbot RAG tunjangan SDM korporat menuai pujian saat demo langsung bersama lima anggota tim, namun penguji pasca-pilot menemukan plafon gigi karangan, latensi p95 mencapai 11 detik, dan lonjakan tagihan token pasca-perubahan prompt. Kerangka evaluasi mana yang tepat menjadi gerbang rilis setiap pembaruan model atau prompt?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OWASP-LLM-2026` — OWASP Top 10 for Large Language Model & Generative AI Applications (2026 Release) (Section: Output Reliability, Groundedness & Release Gating | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Automate regression tests over a curated Q&A suite tracking groundedness, citation match, refusal accuracy, p95 latency, and cost per query. | **ID:** Otomatiskan uji regresi pada set tanya-jawab kurasi yang memantau kesetiaan fakta, kecocokan sitasi, ketepatan penolakan, latensi p95, dan biaya per kueri.
  - _Rationale EN_: Correct: Multi-dimensional offline harnesses detect factual regressions, broken abstention, latency spikes, and cost blowups before rollout.
  - _Rationale ID_: Benar: Kerangka evaluasi multidimensi menangkap regresi fakta, kegagalan penolakan, lonjakan latensi, dan pembengkakan biaya sebelum rilis.
- [   ] `opt_1`: **EN:** Rely on BLEU overlap against one marketing FAQ sheet because lexical matches fully capture factual policy coverage. | **ID:** Andalkan skor tumpang tindih BLEU terhadap satu lembar FAQ pemasaran karena kemiripan kata sudah mewakili akurasi kebijakan.
  - _Rationale EN_: Surface word overlap misses subtle numeric hallucinations (wrong deductible caps) and ignores latency or cost budgets.
  - _Rationale ID_: Kemiripan kata permukaan gagal mendeteksi salah angka plafon serta mengabaikan anggaran latensi dan biaya.
- [   ] `opt_2`: **EN:** Expand informal Friday demo panels from five engineers to twenty volunteers rating answers with emoji thumbs-up votes. | **ID:** Perluas sesi demo santai hari Jumat dari lima insinyur ke dua puluh sukarelawan dengan suara jempol emoji.
  - _Rationale EN_: Unstructured subjective ratings lack repeatable edge-case coverage, policy ground truth, and latency/cost telemetry.
  - _Rationale ID_: Penilaian subjektif tanpa struktur tidak mencakup kasus tepi, kebenaran kebijakan, maupun telemetri latensi/biaya.
- [   ] `opt_3`: **EN:** Benchmark the underlying foundation model exclusively on public math-olympiad leaderboards prior to each prompt release. | **ID:** Uji model fondasi semata-mata pada papan peringkat olimpiade matematika publik sebelum tiap pembaruan prompt.
  - _Rationale EN_: Generic public leaderboards do not measure internal HR retrieval faithfulness, abstention behavior, or token economics.
  - _Rationale ID_: Peringkat publik umum tidak mengukur kesetiaan retrieval dokumen SDM internal, penolakan tepat, atau biaya token.

- **Explanation (EN)**: Informal "vibe checks" miss catastrophic numeric errors and operational blowups in generative AI. Production-grade LLMOps requires versioned golden evaluation datasets scoring faithfulness/groundedness, citation validity, out-of-scope refusal, latency (p95), and cost per query on every change.
- **Explanation (ID)**: Pengujian informal gagal menangkap salah angka dan lonjakan biaya pada AI generatif. Evaluasi LLM berstandar produksi memantau kesetiaan sumber, keabsahan sitasi, penolakan kasus di luar cakupan, latensi p95, dan biaya per kueri secara otomatis di setiap perubahan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0041 — Model Dev | L2 (Apply / situational_judgment)

- **EN Stem**: With two sprints remaining before a factory predictive-maintenance milestone, engineers propose burning $18,000 on an exhaustive 1,500-run grid search hoping to nudge validation AUC from 0.841 to 0.844, even though 12% of maintenance failure codes remain mislabeled. How should the AI project manager allocate the budget?
- **ID Stem**: Dengan dua sprint tersisa sebelum tonggak pemeliharaan prediktif pabrik, insinyur mengusulkan belanja $18.000 untuk grid search menyeluruh 1.500 eksperimen demi menaikkan AUC validasi dari 0,841 ke 0,844, padahal 12% kode kerusakan masih salah label. Bagaimana manajer proyek AI mengalokasikan anggaran tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Time-Boxed Experimentation & Value Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cancel hyperparameter tracking altogether and select whichever single run hits peak score on the test split. | **ID:** Batalkan pelacakan hiperparameter seluruhnya lalu pilih satu eksperimen mana pun yang mencetak skor puncak di set uji.
  - _Rationale EN_: Selecting hyperparameters on the test split leaks holdout information and discards experiment reproducibility.
  - _Rationale ID_: Memilih parameter langsung dari set uji membocorkan data uji dan menghancurkan reproduksibilitas eksperimen.
- [KEY] `opt_1`: **EN:** Cap tuning with Bayesian early stopping and fix mislabeled failure codes. | **ID:** Batasi tuning Bayesian dengan early stopping dan perbaiki label rusak.
  - _Rationale EN_: Correct: Fixing 12% label noise unlocks far higher generalization lift than spending heavily for 0.003 AUC tuning noise.
  - _Rationale ID_: Benar: Memperbaiki 12% label bising memberi lonjakan performa jauh lebih besar ketimbang memburu selisih 0,003 AUC.
- [   ] `opt_2`: **EN:** Authorize the full 1,500-run grid search first and schedule label auditing after the plant pilot finishes. | **ID:** Setujui penuh grid search 1.500 eksperimen lebih dulu dan jadwalkan audit label setelah uji coba pabrik berakhir.
  - _Rationale EN_: Exhaustive tuning over noisy labels overfits validation quirks and wastes scarce compute runway.
  - _Rationale ID_: Penyetelan menyeluruh di atas label bising hanya memicu overfitting validasi dan memboroskan komputasi.
- [   ] `opt_3`: **EN:** Double GPU size to finish the grid search over one weekend. | **ID:** Gandakan GPU agar grid search tuntas dalam akhir pekan.
  - _Rationale EN_: Spending faster fails to resolve the underlying diminishing returns or corrupted failure labels.
  - _Rationale ID_: Mempercepat belanja GPU tidak mengatasi penurunan imbal hasil maupun kerusakan label data.

- **Explanation (EN)**: Data-centric improvements routinely deliver larger, more durable gains than squeezing tiny decimal increments out of exhaustive grid searches. Agile AI teams cap tuning budgets using Bayesian/random search plus early stopping, investing freed capital in label quality and feature engineering.
- **Explanation (ID)**: Perbaikan kualitas data umumnya menghasilkan lonjakan lebih besar dan tahan lama dibanding memburu desimal tipis lewat grid search besar-besaran. Tim AI agile membatasi anggaran tuning dengan pencarian Bayesian dan early stopping.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0042 — Model Dev | L5 (Evaluate / expert_judgment)

- **EN Stem**: An aircraft-maintenance vision model posts 93% aggregate accuracy detecting fuselage micro-dents during pre-release review. Yet cohort error slicing reveals 58% recall under dim night-shift hangar lighting, and model artifacts lack pinned random seeds, Git commit SHAs, or training-set hashes. As senior AI release lead, what decision is defensible?
- **ID Stem**: Model visi perawatan pesawat meraih akurasi agregat 93% mendeteksi penyok mikro badan pesawat saat tinjauan pra-rilis. Namun analisis irisan kesalahan menunjukkan recall 58% di bawah pencahayaan hanggar malam redup, dan artefak model tidak mencatat seed acak, SHA commit Git, maupun hash dataset latih. Sebagai pimpinan rilis AI senior, keputusan mana yang dapat dipertanggungjawabkan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-AI-RMF-ISO42001` — NIST AI Risk Management Framework (AI RMF 1.0), ISO/IEC 42001:2023 & OECD AI Principles (Section: Subgroup Error Slicing & Artifact Reproducibility | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Recompute aggregate accuracy weighted by daytime hangar traffic so overall reported scores move upward toward 95%. | **ID:** Hitung ulang akurasi agregat berbobot volume hanggar siang hari agar skor laporan naik mendekati 95%.
  - _Rationale EN_: Re-weighting metrics masks hazardous night-shift blind spots rather than fixing defective illumination coverage.
  - _Rationale ID_: Membobot ulang metrik hanya menutupi titik buta shift malam tanpa memperbaiki kekurangan data pencahayaan.
- [   ] `opt_1`: **EN:** Commit final ONNX weights into the model registry without data hashes so retraining speed remains unaffected. | **ID:** Simpan bobot ONNX akhir ke registri model tanpa hash data agar kecepatan pelatihan ulang tidak terganggu.
  - _Rationale EN_: Weights detached from source dataset hashes, code SHAs, and seeds cannot pass regulatory airworthiness audits.
  - _Rationale ID_: Bobot tanpa hash dataset, commit kode, dan seed tidak dapat lolos audit kelaikudaraan regulasi.
- [KEY] `opt_2`: **EN:** Defer full rollout, restrict interim daytime trials if authorized, capture night-shift data, and lock reproducible registry lineage. | **ID:** Tunda rilis penuh, batasi uji siang hari sementara bila diizinkan, kumpulkan data shift malam, dan kunci silsilah registri yang dapat direproduksi.
  - _Rationale EN_: Correct: Critical safety slicing failures and unreproducible builds require withholding full certification until cohorts and lineage pass.
  - _Rationale ID_: Benar: Kegagalan kritis pada kohort malam dan build tak tereproduksi mewajibkan penundaan sertifikasi penuh hingga data dan silsilah tuntas.
- [   ] `opt_3`: **EN:** Approve fleetwide rollout immediately while advising night-shift mechanics to shine handheld flashlights closer to panels. | **ID:** Setujui rilis armada penuh segera sambil menyarankan mekanik malam menyalakan senter lebih dekat ke panel.
  - _Rationale EN_: Informal flashlight workarounds fail aviation safety assurance and bypass missing model-registry traceability.
  - _Rationale ID_: Siasat senter informal gagal memenuhi standar keselamatan penerbangan dan mengabaikan keterlacakan registri.

- **Explanation (EN)**: Aggregate metrics routinely conceal hazardous failure slices—such as low-light shifts, minority cohorts, or rare hardware vendors. Release sign-off demands both slice-level performance thresholds and complete reproducibility: pinned seeds, code SHAs, dataset hashes, and immutable model-registry artifacts.
- **Explanation (ID)**: Metrik agregat sering menyembunyikan irisan kegagalan berbahaya seperti pencahayaan redup atau kohort langka. Pengesahan rilis menuntut lulus uji per irisan sekaligus reproduksibilitas penuh melalui seed, SHA kode, hash dataset, dan registri model.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0043 — Operationalize AI | L2 (Apply / situational_judgment)

- **EN Stem**: A municipal mobility agency wants to evaluate a new reinforcement-learning traffic-signal model against live rush-hour sensor feeds across 40 intersections without risking real commuter gridlock or safety incidents. Which deployment strategy satisfies this zero-impact validation goal?
- **ID Stem**: Dinas perhubungan kota ingin menguji model pengatur lampu lalu lintas reinforcement-learning baru terhadap arus sensor jam sibuk nyata di 40 persimpangan tanpa risiko kemacetan atau kecelakaan. Strategi rilis mana yang memenuhi tujuan validasi tanpa dampak langsung ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Risk-Managed Incremental Release Patterns | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Big-bang cutover Monday morning to test live traffic fast. | **ID:** Peralihan serentak Senin pagi untuk uji trafik cepat.
  - _Rationale EN_: Replacing active traffic controllers immediately exposes citizens to acute safety and gridlock hazards.
  - _Rationale ID_: Mengganti pengendali lalu lintas secara serentak memaparkan warga pada bahaya keselamatan dan macet total.
- [   ] `opt_1`: **EN:** Blue-green flip sending 100% of intersections instantly to the candidate model with no prior live logging. | **ID:** Pembalikan blue-green yang memindahkan 100% persimpangan seketika ke model kandidat tanpa pencatatan langsung awal.
  - _Rationale EN_: Blue-green speeds rollback yet still exposes every intersection immediately before verifying real-time behavior.
  - _Rationale ID_: Blue-green mempercepat rollback namun tetap memaparkan seluruh persimpangan sebelum perilaku langsung terverifikasi.
- [   ] `opt_2`: **EN:** Canary rollout granting the unverified model active green-light authority on five downtown hospital corridors. | **ID:** Canary rollout yang memberi model belum teruji kendali lampu hijau aktif di lima koridor rumah sakit pusat kota.
  - _Rationale EN_: Active canary routing puts live emergency routes at risk before zero-impact shadow evaluation completes.
  - _Rationale ID_: Rilis canary aktif membahayakan jalur ambulans sebelum evaluasi shadow tanpa dampak selesai.
- [KEY] `opt_3`: **EN:** Shadow mode, logging candidate outputs silently beside live control. | **ID:** Shadow mode, mencatat keluaran kandidat diam-diam di samping sistem aktif.
  - _Rationale EN_: Correct: Shadow mode tests real production latency, payloads, and outputs with zero live risk to intersections.
  - _Rationale ID_: Benar: Mode shadow menguji latensi, payload, dan output produksi nyata tanpa risiko langsung bagi persimpangan.

- **Explanation (EN)**: Shadow deployment runs the candidate model asynchronously or in parallel on mirrored live traffic while the legacy controller continues executing actual actions. Teams verify latency, edge-case errors, and distribution fit before graduating to canary or blue-green cutovers.
- **Explanation (ID)**: Shadow deployment menjalankan model kandidat secara paralel pada trafik nyata sementara pengendali lama tetap memegang kendali. Tim memverifikasi latensi, galat tepi, dan kesesuaian distribusi sebelum naik ke canary atau blue-green.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0044 — Operationalize AI | L2 (Apply / analytical)

- **EN Stem**: A telecom credit-limit model monitors three score bins. Baseline Expected shares are [0.20 Low, 0.50 Mid, 0.30 High]; current Actual shares shifted to [0.40 Low, 0.40 Mid, 0.20 High]. Given ln(2.00) = 0.693, ln(0.80) = -0.223, and ln(0.667) = -0.405, what is the approximate PSI and monitoring tier?
- **ID Stem**: Model limit kredit telekomunikasi memantau tiga bin skor. Proporsi Harapan baseline adalah [0,20 Rendah, 0,50 Sedang, 0,30 Tinggi]; proporsi Aktual kini bergeser menjadi [0,40 Rendah, 0,40 Sedang, 0,20 Tinggi]. Diketahui ln(2,00) = 0,693, ln(0,80) = -0,223, dan ln(0,667) = -0,405. Berapa perkiraan PSI dan tingkat pemantauannya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OPENINTRO-STATS-4ED` — OpenIntro Statistics (Section: Distribution Shift & Relative Entropy Measures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 0.201, moderate shift (0.10–0.25) warranting active investigation. | **ID:** 0,201, pergeseran moderat (0,10–0,25) yang perlu diinvestigasi.
  - _Rationale EN_: Correct: Bin terms = 0.1386 + 0.0223 + 0.0405 = 0.2014 (~0.201), triggering moderate drift review rather than immediate shutdown.
  - _Rationale ID_: Benar: Nilai bin = 0,1386 + 0,0223 + 0,0405 = 0,2014 (~0,201), memicu tinjauan drift moderat.
- [   ] `opt_1`: **EN:** 0.076, negligible drift from subtracting negative logs. | **ID:** 0,076, drift diabaikan karena log negatif dikurangkan.
  - _Rationale EN_: Both (A - E) and ln(A / E) turn negative together when A < E, so every bin product contributes positively.
  - _Rationale ID_: Baik (A - E) maupun ln(A / E) sama-sama bernilai negatif saat A < E sehingga hasil kalinya positif.
- [   ] `opt_2`: **EN:** 0.400, summing raw absolute share shifts |0.20| + |-0.10| + |-0.10| without natural log weights. | **ID:** 0,400, menjumlahkan selisih proporsi absolut |0,20| + |-0,10| + |-0,10| tanpa bobot log natural.
  - _Rationale EN_: PSI weights each bin difference by ln(Actual / Expected) rather than measuring raw L1 total variation.
  - _Rationale ID_: PSI membobot setiap selisih bin dengan ln(Aktual / Harapan), bukan selisih variasi absolut mentah.
- [   ] `opt_3`: **EN:** 0.279, crossing the >0.25 severe-drift cutoff by multiplying the Mid bin gap by ln(2.00) instead. | **ID:** 0,279, melewati ambang drift berat >0,25 karena mengalikan selisih bin Sedang dengan ln(2,00).
  - _Rationale EN_: Each bin must multiply by its own log ratio ln(A_i / E_i); applying ln(2.00) to bin 2 overstates PSI.
  - _Rationale ID_: Tiap bin harus dikalikan dengan rasio log miliknya sendiri ln(A_i / E_i), bukan ln(2,00).

- **Explanation (EN)**: PSI tracks whether incoming score or feature distributions have drifted away from training baselines. Because both (A - E) and ln(A/E) share the same sign, every bin contributes non-negatively. A score of 0.201 flags moderate shift warranting root-cause checks before forced retraining.
- **Explanation (ID)**: PSI mengukur apakah distribusi skor atau fitur masuk menyimpang dari baseline pelatihan. Karena (A - E) dan ln(A/E) selalu bertanda sama, setiap kontribusi bin positif. Nilai 0,201 menandai pergeseran moderat yang memerlukan investigasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0045 — Operationalize AI | L4 (Evaluate / situational_judgment)

- **EN Stem**: An insurer plans to link nightly PSI drift alarms to an unattended pipeline that retrains its policy-pricing model and immediately overwrites production weights overnight whenever a build completes. Which refinement prevents silent regressions and data-poisoning failures?
- **ID Stem**: Perusahaan asuransi berencana menghubungkan alarm drift PSI malam hari ke pipeline otomatis yang melatih ulang model penetapan harga polis dan langsung menimpa bobot produksi begitu selesai. Penyempurnaan mana yang mencegah regresi senyap dan kegagalan keracunan data?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-AI-RMF-ISO42001` — NIST AI Risk Management Framework (AI RMF 1.0), ISO/IEC 42001:2023 & OECD AI Principles (Section: Continuous Monitoring & Change-Promotion Gates | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remove roll-back snapshots after overnight promotions so storage servers keep active production artifacts lean. | **ID:** Hapus snapshot rollback seusai promosi malam agar server penyimpanan hanya memuat artefak produksi aktif.
  - _Rationale EN_: Deleting prior champion weights prevents emergency recovery if morning claims uncover severe pricing defects.
  - _Rationale ID_: Menghapus bobot champion lama menghalangi pemulihan darurat saat pagi hari ditemukan cacat harga.
- [KEY] `opt_1`: **EN:** Automate candidate retraining, then gate promotion with fairness tests and sign-off. | **ID:** Otomatiskan latih ulang kandidat, lalu gerbang promosi dengan uji keadilan.
  - _Rationale EN_: Correct: Automated candidate builds save engineering toil while gated validation and human approval shield regulated pricing from poisoned or weaker weights.
  - _Rationale ID_: Benar: Pembuatan kandidat otomatis mempercepat kerja sementara uji validasi dan persetujuan manusia melindungi produksi dari bobot lemah atau tercemar.
- [   ] `opt_2`: **EN:** Promote new weights automatically whenever training loss drops below yesterday’s run while skipping holdout evaluation. | **ID:** Promosikan bobot baru otomatis setiap kali training loss turun dibanding kemarin tanpa evaluasi data uji.
  - _Rationale EN_: Lower training loss often signals overfitting or memorized anomalies rather than improved live pricing generalization.
  - _Rationale ID_: Penurunan training loss sering menandakan overfitting atau memorisasi anomali, bukan perbaikan generalisasi nyata.
- [   ] `opt_3`: **EN:** Disable drift alarms and freeze weights for five fiscal years. | **ID:** Matikan alarm drift dan bekukan bobot selama lima tahun.
  - _Rationale EN_: Static multi-year pricing ignores inflation, claims trends, and emerging hazard shifts, steadily eroding solvency.
  - _Rationale ID_: Penetapan harga statis multitahun mengabaikan inflasi dan pergeseran risiko klaim sehingga menggerus kesehatan bisnis.

- **Explanation (EN)**: Fully unattended auto-promotion amplifies data corruption, upstream schema bugs, and fairness regressions overnight. Mature MLOps separates automated Continuous Training (producing a tested candidate) from gated deployment requiring champion-challenger verification and authorized sign-off.
- **Explanation (ID)**: Promosi otomatis tanpa pengawasan memperbesar dampak kerusakan data atau bias semalam suntuk. Praktik MLOps matang memisahkan pelatihan kandidat otomatis dari promosi produksi yang digerbang uji champion-challenger serta persetujuan manusia.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0046 — Operationalize AI | L2 (Apply / analytical)

- **EN Stem**: A legal-research RAG service handles 200,000 queries monthly, averaging 2,000 input tokens and 500 output tokens at $2.00 per 1M input tokens and $8.00 per 1M output tokens. A retrieval tweak triples average input context to 6,000 tokens without altering output length. How much does monthly inference cost rise?
- **ID Stem**: Layanan RAG riset hukum melayani 200.000 kueri per bulan dengan rata-rata 2.000 token input dan 500 token output seharga $2,00 per 1 juta token input dan $8,00 per 1 juta token output. Perubahan retrieval melipatgandakan input menjadi 6.000 token tanpa mengubah output. Berapa kenaikan biaya inferensi bulanannya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Operational Cost Forecasting & Service Budgets | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It rises by $800/month, adding one baseline input chunk increment without doubling it. | **ID:** Biaya naik $800/bulan, menambah satu kelipatan biaya input baseline alih-alih dua kelipatan.
  - _Rationale EN_: Moving from 2,000 to 6,000 tokens adds 4,000 extra input tokens (800M × $2/M = $1,600), not 2,000 tokens.
  - _Rationale ID_: Naik dari 2.000 ke 6.000 token menambah 4.000 token ekstra (800 juta × $2/juta = $1.600), bukan 2.000 token.
- [   ] `opt_1`: **EN:** It rises by $6,400/month, multiplying the added 800M tokens by the $8.00 output token rate. | **ID:** Biaya naik $6.400/bulan, mengalikan tambahan 800 juta token dengan tarif token output $8,00.
  - _Rationale EN_: Retrieved RAG chunks are billed as input tokens ($2/1M), not output completion tokens ($8/1M).
  - _Rationale ID_: Potongan dokumen RAG ditagih sebagai token input ($2/1 juta), bukan token keluaran ($8/1 juta).
- [KEY] `opt_2`: **EN:** It rises by $1,600/month, doubling total monthly spend from $1,600 to $3,200. | **ID:** Biaya naik $1.600/bulan, menggandakan total belanja bulanan dari $1.600 menjadi $3.200.
  - _Rationale EN_: Correct: Baseline = $800 in + $800 out = $1,600; bloated input = $2,400 + $800 out = $3,200 (+$1,600/mo).
  - _Rationale ID_: Benar: Baseline = $800 input + $800 output = $1.600; input membengkak = $2.400 + $800 output = $3.200 (+$1.600/bln).
- [   ] `opt_3`: **EN:** It rises by $3,200/month, tripling total monthly spend from $1,600 to $4,800. | **ID:** Biaya naik $3.200/bulan, melipattigakan total belanja bulanan dari $1.600 menjadi $4.800.
  - _Rationale EN_: Only input tokens tripled ($800 to $2,400); output spend stayed flat at $800/month, so total doubles rather than triples.
  - _Rationale ID_: Token input saja yang naik tiga kali ($800 ke $2.400); biaya output tetap $800 sehingga total berlipat dua.

- **Explanation (EN)**: Expanding retrieved chunk counts casually can blow up both token budgets and time-to-first-token latency. Tracking input-versus-output unit economics turns prompt tuning into a measurable cost-and-SLO decision.
- **Explanation (ID)**: Menambah jumlah potongan retrieval secara sembarangan cepat membengkakkan tagihan token dan latensi. Memantau biaya per token input dan output menjadikan penyetelan prompt keputusan SLO yang terukur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0047 — Operationalize AI | L2 (Apply / situational_judgment)

- **EN Stem**: An emergency-room intake system calls a cloud ML severity scorer to assist nurse prioritization. During intermittent network spikes, inference latency exceeds 8 seconds against a 500-millisecond SLO, freezing patient registration screens. Which operational resilience pattern keeps intake safe and uninterrupted?
- **ID Stem**: Sistem penerimaan IGD memanggil penilai tingkat keparahan ML di cloud guna membantu triase perawat. Saat lonjakan jaringan, latensi inferensi menembus 8 detik melampaui SLO 500 milidetik sehingga layar registrasi membeku. Pola ketahanan operasional mana yang menjaga layanan tetap aman tanpa henti?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-AI-RMF-ISO42001` — NIST AI Risk Management Framework (AI RMF 1.0), ISO/IEC 42001:2023 & OECD AI Principles (Section: Resilience, Safe Failure & Circuit-Breaker Design | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Block the registration screen with a spinner indefinitely until the remote cloud endpoint returns a score. | **ID:** Tahan layar registrasi dengan ikon pemuatan tanpa batas waktu hingga endpoint cloud jarak jauh mengirim skor.
  - _Rationale EN_: Hard-blocking acute patient intake behind external inference outages creates direct clinical safety delays.
  - _Rationale ID_: Memblokir penerimaan pasien gawat karena gangguan cloud eksternal menciptakan risiko keterlambatan keselamatan klinis.
- [   ] `opt_1`: **EN:** Configure automatic infinite client retries every 100 milliseconds to push stalled requests through congestion. | **ID:** Atur percobaan ulang otomatis tanpa batas tiap 100 milidetik agar permintaan tertunda menembus kemacetan.
  - _Rationale EN_: Unbounded retry storms magnify congestion and risk crashing both the API gateway and healthy fallback services.
  - _Rationale ID_: Badai percobaan ulang tanpa batas memperparah kemacetan dan berisiko menjatuhkan gateway sekaligus layanan cadangan.
- [   ] `opt_2`: **EN:** Substitute a cached average risk score from the prior week silently whenever cloud latency breaches timeout. | **ID:** Ganti diam-diam skor pasien dengan rata-rata risiko pekan lalu setiap kali latensi cloud melewati batas waktu.
  - _Rationale EN_: Silently fabricating generic scores misleads triage nurses and hides critical acute warning signs.
  - _Rationale ID_: Menampilkan skor rata-rata lama secara diam-diam menyesatkan perawat triase dan menutupi tanda kegawatan akut.
- [KEY] `opt_3`: **EN:** Add a timeout circuit breaker falling back to rules with clear nurse alerts. | **ID:** Pasang circuit breaker timeout menuju aturan manual dengan peringatan jelas.
  - _Rationale EN_: Correct: Decoupling core registration from slow ML dependencies protects patient throughput and signals clearly when AI scoring is bypassed.
  - _Rationale ID_: Benar: Memisahkan registrasi inti dari ketergantungan ML yang lambat menjaga kelancaran pasien serta memberi tanda jelas saat skor AI dilewati.

- **Explanation (EN)**: Production AI systems must fail safely rather than stalling critical workflows. Strict request timeouts paired with circuit breakers automatically bypass degraded inference endpoints, engaging deterministic triage rules while visibly notifying clinicians.
- **Explanation (ID)**: Sistem AI produksi wajib gagal secara aman tanpa melumpuhkan alur kritis. Timeout ketat dan circuit breaker secara otomatis mengalihkan trafik ke aturan deterministik sambil memberi tahu klinisi secara terbuka.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0048 — Operationalize AI | L5 (Evaluate / complex_case)

- **EN Stem**: A B2B supplier deploys a credit-default classifier governing net-90 invoice terms. Because rejected buyers never receive credit, true default labels are missing for denied accounts, and approved-buyer outcomes arrive 90 days late. Which monitoring plan detects silent model decay early while avoiding biased feedback loops?
- **ID Stem**: Pemasok B2B menerapkan pengklasifikasi gagal bayar untuk syarat faktur net-90. Karena pembeli yang ditolak tidak pernah menerima kredit, label aktual mereka tidak ada, sementara hasil pembeli yang disetujui baru tiba 90 hari kemudian. Rencana pemantauan mana yang mendeteksi penurunan model lebih dini sekaligus menghindari bias umpan balik?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-AI-RMF-ISO42001` — NIST AI Risk Management Framework (AI RMF 1.0), ISO/IEC 42001:2023 & OECD AI Principles (Section: Delayed Labels, Feedback Loops & Proxy Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Monitor PSI, early 15/30-day proxies, overrides, and reject-inference samples. | **ID:** Pantau PSI, proksi 15/30 hari, override, dan sampel inferensi penolakan.
  - _Rationale EN_: Correct: Leading proxies bridge the 90-day label lag, and controlled exploration addresses missing outcome observability on denied firms.
  - _Rationale ID_: Benar: Indikator proksi menjembatani jeda label 90 hari, sedangkan sampel terkendali menutup ketiadaan label pada pemohon tertolak.
- [   ] `opt_1`: **EN:** Wait silently for finalized 90-day write-offs and treat rejected accounts automatically as confirmed non-payers. | **ID:** Tunggu diam-diam hingga penghapusan buku 90 hari selesai lalu anggap seluruh akun tertolak otomatis gagal bayar.
  - _Rationale EN_: Waiting 90 days leaves severe decay undetected, and labeling all rejections as bad locks in self-fulfilling selection bias.
  - _Rationale ID_: Menunggu 90 hari membiarkan penurunan model tak terdeteksi, sementara melabeli semua penolakan sebagai buruk mengunci bias seleksi.
- [   ] `opt_2`: **EN:** Measure precision daily using the model’s own predicted probabilities treated directly as verified ground truth. | **ID:** Ukur presisi harian memakai probabilitas prediksi model sendiri yang diperlakukan langsung sebagai kebenaran aktual.
  - _Rationale EN_: Evaluating predictions against themselves detects zero real-world concept drift or credit deterioration.
  - _Rationale ID_: Menguji prediksi terhadap dirinya sendiri tidak mendeteksi concept drift maupun memburuknya kualitas kredit.
- [   ] `opt_3`: **EN:** Retrain weekly exclusively on approved buyers who paid early so historical positive counts rise cleanly. | **ID:** Latih ulang mingguan murni memakai pembeli yang disetujui dan bayar cepat agar jumlah data bersih meningkat.
  - _Rationale EN_: Dropping delinquent and rejected segments collapses negative-class visibility and destroys default detection sensitivity.
  - _Rationale ID_: Membuang segmen macet dan tertolak menghancurkan visibilitas kelas negatif serta kepekaan deteksi gagal bayar.

- **Explanation (EN)**: Delayed ground truth and censored outcomes (rejects never observed) create blind spots in credit and fraud monitoring. Combine fast leading proxies—input PSI, early delinquency, human override trends—with periodic controlled sampling to counter self-reinforcing selection bias.
- **Explanation (ID)**: Keterlambatan label dan hasil tersensor pada penolakan menciptakan titik buta pemantauan kredit. Gabungkan indikator proksi cepat (PSI input, tunggakan awal, rasio override) dengan sampel terkendali untuk mengatasi bias seleksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0049 — Operationalize AI | L5 (Evaluate / expert_judgment)

- **EN Stem**: Minutes after promoting a new system-prompt version, a customer-support GenAI agent begins invoking a refund-issuing API excessively, disbursing unauthorized credits after misinterpreted complaints. What immediate incident-runbook sequence stops harm while preserving root-cause evidence?
- **ID Stem**: Beberapa menit setelah merilis versi system prompt baru, agen GenAI layanan pelanggan mulai memanggil API pengembalian dana secara berlebihan dan mencairkan kredit tak sah akibat salah tafsir keluhan. Urutan runbook insiden mana yang menghentikan kerugian sambil menjaga bukti akar masalah?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OWASP-LLM-2026` — OWASP Top 10 for Large Language Model & Generative AI Applications (2026 Release) (Section: Excessive Agency Containment & Incident Runbooks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wait for overnight batch reconciliation before suspending the agent so automated customer satisfaction KPIs stay green. | **ID:** Tunggu rekonsiliasi batch semalam sebelum menangguhkan agen agar KPI kepuasan pelanggan otomatis tetap hijau.
  - _Rationale EN_: Delaying containment multiplies unauthorized disbursements every minute for cosmetic metric preservation.
  - _Rationale ID_: Menunda penahanan melipatgandakan pencairan dana tak sah setiap menit demi menjaga tampilan KPI semu.
- [KEY] `opt_1`: **EN:** Trip the tool kill-switch, roll back to the previous verified prompt version, preserve full trace logs, reconcile refunds, and add regression evals. | **ID:** Aktifkan kill-switch alat, rollback ke versi prompt terverifikasi sebelumnya, amankan log jejak penuh, rekonsiliasi dana, dan tambah evaluasi regresi.
  - _Rationale EN_: Correct: Immediate containment and rollback halt financial loss while intact traces enable forensic root-cause fixes and OWASP Excessive Agency hardening.
  - _Rationale ID_: Benar: Penahanan cepat dan rollback menghentikan kerugian dana sementara jejak log utuh mendukung investigasi dan penguatan kontrol OWASP.
- [   ] `opt_2`: **EN:** Edit the live prompt text ad hoc directly inside production dashboards while keeping refund API execution unrestricted. | **ID:** Sunting teks prompt langsung secara ad hoc di dasbor produksi sembari membiarkan eksekusi API refund tetap bebas.
  - _Rationale EN_: Unverified live prompt edits risk worsening unintended calls and leave financial exposure wide open.
  - _Rationale ID_: Suntingan prompt langsung tanpa uji berisiko memperburuk panggilan liar dan membiarkan kerugian terus berjalan.
- [   ] `opt_3`: **EN:** Purge failing tool-call logs immediately to reduce gateway alert volume before informing finance and security responders. | **ID:** Hapus log panggilan alat yang gagal segera guna meredam kebisingan peringatan sebelum memberi tahu keuangan dan keamanan.
  - _Rationale EN_: Deleting traces destroys forensic evidence needed to quantify erroneous credits and diagnose prompt vulnerabilities.
  - _Rationale ID_: Menghapus log menghancurkan bukti forensik untuk menghitung kredit keliru dan menemukan celah prompt.

- **Explanation (EN)**: Agentic AI incident response prioritizes deterministic containment first: disable risky tool scopes or trip kill-switches, roll back to the last signed known-good artifact, preserve complete prompt/tool traces for forensics, reconcile financial impact, and bake failure cases into automated pre-release harnesses.
- **Explanation (ID)**: Respons insiden agen AI mendahulukan penahanan deterministik: matikan izin alat berisiko lewat kill-switch, rollback ke artefak terverifikasi terakhir, simpan jejak lengkap prompt/alat untuk forensik, rekonsiliasi dampak dana, lalu kunci kasus tersebut dalam uji regresi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-CPMAI-0050 — Operationalize AI | L1 (Understand / conceptual)

- **EN Stem**: Following product consolidation, a three-year-old collections-ranking model consumes $4,000 monthly in cloud hosting yet delivers less recovery lift than updated policy rules. Which retirement sequence reflects disciplined operational lifecycle closure?
- **ID Stem**: Usai konsolidasi produk, model pemeringkatan penagihan berusia tiga tahun menelan biaya hosting cloud $4.000 per bulan namun menghasilkan manfaat lebih rendah dari aturan kebijakan baru. Urutan penghentian mana yang mencerminkan penutupan siklus hidup operasional yang disiplin?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-PMBOK-8ED-2025` — A Guide to the Project Management Body of Knowledge (PMBOK® Guide) — Eighth Edition (incl. Apr 2026 Second Printing Errata) (Section: Operational Transition, Closure & Lifecycle Communication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep idle inference nodes running indefinitely while removing the model from internal architecture inventories. | **ID:** Biarkan node inferensi menganggur tetap menyala tanpa batas waktu sembari menghapus model dari inventaris arsitektur internal.
  - _Rationale EN_: Orphaned "zombie" endpoints waste ongoing cloud spend and create unpatched shadow attack surfaces.
  - _Rationale ID_: Endpoint terlantar memboroskan biaya cloud serta menciptakan celah keamanan tak terpantau.
- [   ] `opt_1`: **EN:** Wipe historical scoring logs and model cards completely upon shutdown so legacy predictions never surface in audits. | **ID:** Hapus tuntas log penilaian historis dan model card saat penonaktifan agar prediksi lama tak muncul di audit.
  - _Rationale EN_: Destroying records prematurely breaches financial retention duties and blocks retrospective dispute checks.
  - _Rationale ID_: Menghapus catatan secara prematur melanggar kewajiban retensi keuangan dan menghambat peninjauan sengketa.
- [KEY] `opt_2`: **EN:** Notify users, migrate flows, archive weights and logs, then revoke endpoints. | **ID:** Beri tahu pengguna, migrasikan alur, arsipkan log, lalu cabut endpoint.
  - _Rationale EN_: Correct: Orderly decommissioning prevents silent broken integrations while preserving legally mandated model audit history.
  - _Rationale ID_: Benar: Pensiun model terstruktur mencegah gangguan integrasi hilir sambil menjaga riwayat audit wajib sesuai aturan retensi.
- [   ] `opt_3`: **EN:** Terminate the inference container immediately Friday afternoon to capture next-month hosting savings right away. | **ID:** Matikan kontainer inferensi seketika pada Jumat sore demi langsung mencatat penghematan hosting bulan depan.
  - _Rationale EN_: Abrupt shutdown breaks dependent API callers unexpectedly and skips compliance archiving and user transition.
  - _Rationale ID_: Pemutusan mendadak merusak pemanggil API hilir tanpa pemberitahuan dan melewati pengarsipan kepatuhan.

- **Explanation (EN)**: Every AI model eventually reaches end-of-life due to strategy shifts, drift, or negative net ROI. Safe decommissioning avoids zombie costs and broken pipelines through coordinated consumer communication, workflow cutover, compliant archival of lineage/logs, and credential revocation.
- **Explanation (ID)**: Setiap model AI pada akhirnya memasuki akhir masa pakai akibat perubahan strategi, drift, atau ROI negatif. Penghentian aman menghindari pemborosan dan gangguan integrasi lewat komunikasi pengguna, migrasi alur, arsip log sesuai retensi, serta pencabutan akses.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

