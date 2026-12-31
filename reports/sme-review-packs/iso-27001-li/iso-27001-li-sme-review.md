# SME Offline Review Sheet — ISO-27001-LI (v1.7.0)

- **Generated**: `2026-12-31T00:42:39.534Z`
- **Package Version**: `v1.7.0`
- **Package SHA-256**: `48947915e4c3d6a1aa460b11419742105aaf6d07aa8d66c2af721e7aba3ab037`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## ISO-27001-LI-0001 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: Enterprise sales at a B2B SaaS startup pressures engineering to achieve ISO/IEC 27001:2022 certification within four months to unblock a bank deal, yet no executive has signed a budget or appointed cross-functional owners. What should the Lead Implementer establish first?
- **ID Stem**: Tim penjualan enterprise di startup SaaS B2B mendesak divisi rekayasa meraih sertifikasi ISO/IEC 27001:2022 dalam empat bulan demi kontrak bank, tetapi belum ada eksekutif yang menyetujui anggaran atau menunjuk pemilik lintas fungsi. Apa yang harus ditetapkan Lead Implementer terlebih dahulu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Organizational Strategy, Roles & Sponsorship | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delegate all control documentation and risk sign-offs solely to two DevOps engineers. | **ID:** Serahkan seluruh dokumentasi kontrol dan persetujuan risiko hanya kepada dua insinyur DevOps.
  - _Rationale EN_: DevOps teams cannot unilaterally own HR screening, legal contracts, or corporate risk appetite decisions.
  - _Rationale ID_: Tim DevOps tidak dapat menanggung sendiri penyaringan SDM, kontrak hukum, maupun keputusan selera risiko korporat.
- [KEY] `opt_1`: **EN:** Draft a formal sponsorship charter linking deal value, budget, schedule, and leaders. | **ID:** Susun piagam sponsor resmi berisi nilai kontrak, anggaran, jadwal, dan pemilik.
  - _Rationale EN_: Correct: Binding sponsorship aligns top-management commitment, realistic funding, and authority across HR, legal, and engineering before execution starts.
  - _Rationale ID_: Benar: Piagam sponsor yang mengikat menyelaraskan komitmen manajemen puncak, pendanaan realistis, dan kewenangan lintas unit sebelum implementasi dimulai.
- [   ] `opt_2`: **EN:** Purchase policy templates and publish drafted procedures directly to the company wiki. | **ID:** Beli templat kebijakan dan terbitkan draf prosedur langsung ke wiki perusahaan.
  - _Rationale EN_: Unapproved policy packs fail to secure staff adoption or resource authority needed to operate controls.
  - _Rationale ID_: Paket kebijakan tanpa persetujuan gagal memperoleh adopsi staf maupun kewenangan sumber daya untuk menjalankan kontrol.
- [   ] `opt_3`: **EN:** Book the external Stage 2 certification audit date immediately to motivate engineering. | **ID:** Pesan tanggal audit sertifikasi Tahap 2 eksternal segera untuk memacu tim rekayasa.
  - _Rationale EN_: Booking certification audits before securing scope, budget, and operational evidence causes avoidable deferrals and wasted fees.
  - _Rationale ID_: Memesan audit sertifikasi sebelum menetapkan ruang lingkup, anggaran, dan bukti operasi memicu penundaan serta biaya terbuang.

- **Explanation (EN)**: Successful ISO/IEC 27001:2022 implementation starts with Clause 5 leadership commitment translated into a funded project charter, executive sponsor, steering committee, and realistic milestones anchored to business demand.
- **Explanation (ID)**: Implementasi ISO/IEC 27001:2022 yang berhasil berawal dari komitmen kepemimpinan Klausul 5 yang dituangkan dalam piagam proyek berdana, sponsor eksekutif, komite pengarah, dan tonggak waktu realistis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0002 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: After running a baseline gap assessment at a regional bank, the Lead Implementer finds mature network firewalls for card systems, missing Clause 6 risk criteria, informal supplier agreements, and no internal audit schedule. How should the phased roadmap sequence these remediation streams?
- **ID Stem**: Setelah menjalankan analisis kesenjangan awal di bank regional, Lead Implementer menemukan firewall kartu yang matang, kriteria risiko Klausul 6 yang belum ada, perjanjian pemasok informal, dan ketiadaan jadwal audit internal. Bagaimana peta jalan bertahap harus mengurutkan aliran perbaikan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Integration, Design & Implementation Phasing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace the bank’s mature card firewalls immediately to align vendor branding uniformly. | **ID:** Ganti segera firewall kartu yang sudah matang demi menyeragamkan merek vendor keamanan.
  - _Rationale EN_: Ripping out effective controls drains budget and elevates risk while foundational compliance clauses remain unaddressed.
  - _Rationale ID_: Mengganti kontrol yang sudah efektif menguras anggaran dan menaikkan risiko saat klausul dasar belum terpenuhi.
- [   ] `opt_1`: **EN:** Close all gaps simultaneously in a single unprioritized sprint across every branch office. | **ID:** Tutup seluruh celah serentak dalam satu sprint tanpa prioritas di semua kantor cabang.
  - _Rationale EN_: Parallelizing dependent clauses without sequencing creates rework because treatment plans and SoA depend on completed risk scoring.
  - _Rationale ID_: Menjalankan seluruh klausul secara paralel tanpa urutan memicu kerja ulang karena rencana penanganan dan SoA bergantung pada penilaian risiko.
- [KEY] `opt_2`: **EN:** Establish scope and risk criteria first, treat supplier gaps, then schedule internal audits. | **ID:** Tetapkan lingkup dan kriteria risiko dulu, tangani celah pemasok, lalu jadwalkan audit.
  - _Rationale EN_: Correct: Risk criteria guide proportionate control treatment and supplier clauses, while internal audits validate implemented controls before certification.
  - _Rationale ID_: Benar: Kriteria risiko mengarahkan penanganan kontrol dan klausul pemasok secara proporsional, sedangkan audit internal menguji kontrol yang telah berjalan.
- [   ] `opt_3`: **EN:** Run internal audits during week two before drafting risk criteria or contract templates. | **ID:** Jalankan audit internal pada pekan kedua sebelum menyusun kriteria risiko atau templat kontrak.
  - _Rationale EN_: Auditing an unbuilt ISMS wastes auditor hours re-confirming obvious gaps already logged in the baseline assessment.
  - _Rationale ID_: Mengaudit ISMS yang belum dibangun membuang jam auditor untuk mengulang temuan dasar dari analisis kesenjangan.

- **Explanation (EN)**: A disciplined gap-to-roadmap transition sequences structural prerequisites (context, scope, risk methodology) before control deployment (supplier clauses, operational controls), followed by performance evaluation (internal audits, management review).
- **Explanation (ID)**: Transisi dari analisis kesenjangan ke peta jalan mengurutkan prasyarat struktural (konteks, lingkup, metodologi risiko) sebelum penerapan kontrol, lalu diakhiri evaluasi kinerja (audit internal dan tinjauan manajemen).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0003 — governance_risk | L5 (Evaluate / complex_case)

- **EN Stem**: A fintech clearinghouse seeks ISO/IEC 27001:2022 certification for its real-time settlement API. Management asks to drop its shared colocation rack, treasury admin laptops, and an outsourced KYC verification SaaS from the scope document to speed up delivery. Which scoping decision is most defensible?
- **ID Stem**: Lembaga kliring fintech membidik sertifikasi ISO/IEC 27001:2022 bagi API penyelesaian waktu nyata. Manajemen meminta menghapus rak kolokasi bersama, laptop admin tresuri, serta SaaS verifikasi KYC alih daya dari dokumen ruang lingkup agar cepat selesai. Keputusan lingkup mana yang paling kuat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Scope Boundaries, Interfaces & Dependencies | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Exclude all three elements and state in the policy that cloud and physical risks are negligible. | **ID:** Keluarkan ketiga elemen dan nyatakan di kebijakan bahwa risiko cloud serta fisik dapat diabaikan.
  - _Rationale EN_: Declaring critical settlement infrastructure negligible violates reality and guarantees rejection during Stage 1 certification review.
  - _Rationale ID_: Menyatakan infrastruktur penyelesaian kritis dapat diabaikan bertentangan dengan fakta dan pasti ditolak pada tinjauan Tahap 1.
- [   ] `opt_1`: **EN:** Add the fintech’s cafeteria catering vendor and marketing blog to prove comprehensive coverage. | **ID:** Masukkan vendor katering kantin dan blog pemasaran demi membuktikan cakupan yang luas.
  - _Rationale EN_: Unrelated business functions dilute implementation focus and inflate audit days without mitigating settlement API risks.
  - _Rationale ID_: Fungsi yang tidak berkaitan mengaburkan fokus implementasi dan memperbesar biaya audit tanpa menurunkan risiko API.
- [   ] `opt_2`: **EN:** Keep scope verbally agreed during kickoffs without publishing documented boundary statements. | **ID:** Pertahankan ruang lingkup secara lisan saat rapat awal tanpa menerbitkan dokumen batas resmi.
  - _Rationale EN_: Clause 4.3 requires the ISMS scope to be maintained as documented information available to interested parties and auditors.
  - _Rationale ID_: Klausul 4.3 mewajibkan ruang lingkup ISMS dipelihara sebagai informasi terdokumentasi bagi pihak terkait dan auditor.
- [KEY] `opt_3`: **EN:** Include treasury laptops and rack operations; manage the KYC SaaS as a monitored API interface. | **ID:** Masukkan laptop tresuri dan operasi rak; kelola SaaS KYC sebagai antarmuka resmi.
  - _Rationale EN_: Correct: Assets supporting or administering the API belong inside scope, while outsourced SaaS sits outside direct control yet stays covered via supplier and interface controls.
  - _Rationale ID_: Benar: Aset pendukung dan administrasi API wajib masuk lingkup, sedangkan SaaS eksternal dikelola sebagai antarmuka terkendali melalui kontrol pemasok.

- **Explanation (EN)**: When drafting an ISMS scope statement, Lead Implementers include internal assets and staff administering the scoped service (racks, admin endpoints) and explicitly govern external dependencies (SaaS KYC APIs) as documented interfaces with contractual and technical controls.
- **Explanation (ID)**: Saat merancang ruang lingkup ISMS, Lead Implementer memasukkan aset internal dan pengelola layanan (rak kolokasi, perangkat admin) serta mengelola ketergantungan eksternal (SaaS KYC) sebagai antarmuka terdokumentasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0004 — governance_risk | L3 (Analyze / analytical)

- **EN Stem**: An energy utility configures a 5×5 risk matrix with an approved acceptance threshold of 8. Unauthenticated telemetry modification carries an inherent Likelihood of 4 and Impact of 5. Planned mutual TLS plus segmented jump hosts are projected to cut Likelihood to 2 and Impact to 3. What is the percentage reduction in risk score, and does it meet appetite?
- **ID Stem**: Utilitas energi menyusun matriks risiko 5×5 dengan ambang penerimaan disetujui sebesar 8. Modifikasi telemetri tanpa autentikasi memiliki Kemungkinan inheren 4 dan Dampak 5. Penerapan mutual TLS dan jump host tersegmentasi diperkirakan menurunkan Kemungkinan ke 2 dan Dampak ke 3. Berapa persen penurunan skor risiko, dan apakah memenuhi selera risiko?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Determination Matrix & Control Effectiveness Estimation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 70% reduction (score 20 to 6); meets the ≤8 risk appetite threshold. | **ID:** Penurunan 70% (skor 20 ke 6); memenuhi ambang selera risiko ≤8.
  - _Rationale EN_: Correct: Inherent score 4×5=20 drops to residual 2×3=6, yielding (20−6)/20 = 70%, which sits below the 8 ceiling.
  - _Rationale ID_: Benar: Skor inheren 4×5=20 turun ke residual 2×3=6, menghasilkan (20−6)/20 = 70%, berada di bawah batas 8.
- [   ] `opt_1`: **EN:** 50% reduction (score 20 to 10); exceeds appetite and demands further controls. | **ID:** Penurunan 50% (skor 20 ke 10); melampaui selera sehingga butuh kontrol tambahan.
  - _Rationale EN_: Halving only likelihood ignores the impact drop from 5 to 3 produced by network segmentation.
  - _Rationale ID_: Memotong hanya nilai kemungkinan mengabaikan penurunan dampak dari 5 ke 3 berkat segmentasi jaringan.
- [   ] `opt_2`: **EN:** 40% reduction (score 20 to 12); requires executive risk acceptance. | **ID:** Penurunan 40% (skor 20 ke 12); memerlukan penerimaan risiko eksekutif.
  - _Rationale EN_: Using impact change alone (5 to 3 = 40%) omits the likelihood reduction from 4 to 2.
  - _Rationale ID_: Menggunakan perubahan dampak saja (5 ke 3 = 40%) melewatkan penurunan kemungkinan dari 4 ke 2.
- [   ] `opt_3`: **EN:** 30% reduction (score 20 to 14); remains unacceptable under current controls. | **ID:** Penurunan 30% (skor 20 ke 14); tetap tidak dapat diterima oleh kontrol saat ini.
  - _Rationale EN_: 30% equals the remaining residual ratio (6/20), not the percentage reduction (14/20).
  - _Rationale ID_: 30% adalah rasio skor residual tersisa (6/20), bukan persentase penurunan risiko (14/20).

- **Explanation (EN)**: Inherent risk = 4 × 5 = 20. Residual risk = 2 × 3 = 6. Reduction = (20 − 6) / 20 = 14 / 20 = 0.70 (70%). Since 6 ≤ 8, the residual risk falls within the utility’s approved appetite once controls are implemented and verified.
- **Explanation (ID)**: Risiko inheren = 4 × 5 = 20. Risiko residual = 2 × 3 = 6. Penurunan = (20 − 6) / 20 = 70%. Karena 6 ≤ 8, risiko residual berada dalam selera risiko setelah kontrol diverifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0005 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: A regional logistics carrier runs an unsupported legacy EDI server handling one minor retail customer worth $90,000 in annual margin. Refactoring it to meet modern encryption standards would cost $650,000. Which risk treatment decision should the Lead Implementer present to the risk owner?
- **ID Stem**: Perusahaan logistik regional mengoperasikan server EDI lawas tanpa dukungan vendor untuk satu pelanggan kecil bermargin $90.000 per tahun. Pembaruan agar memenuhi standar enkripsi modern membutuhkan $650.000. Opsi penanganan risiko mana yang layak diajukan Lead Implementer kepada pemilik risiko?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment Option Selection & Cost-Benefit | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mark the server risk accepted internally in the spreadsheet without consulting management. | **ID:** Tandai risiko server sebagai diterima di spreadsheet secara internal tanpa persetujuan manajemen.
  - _Rationale EN_: Implementers facilitate scoring; formal acceptance of residual risk belongs strictly to the designated risk owner.
  - _Rationale ID_: Implementer memfasilitasi penilaian; penerimaan risiko residual secara formal wajib disetujui pemilik risiko yang ditunjuk.
- [KEY] `opt_1`: **EN:** Evaluate retiring the server (avoid) or migrating the client to an insured cloud gateway. | **ID:** Evaluasi penghentian server (hindari) atau migrasi klien ke gateway cloud berasuransi.
  - _Rationale EN_: Correct: Risk avoidance or proportionate migration beats spending over seven times annual margin to retrofit an unsupported asset.
  - _Rationale ID_: Benar: Menghindari risiko atau migrasi proporsional jauh lebih rasional dibanding membelanjakan lebih dari tujuh kali margin tahunan.
- [   ] `opt_2`: **EN:** Approve the $650,000 refactoring immediately because every Annex A control is mandatory. | **ID:** Setujui pembaruan $650.000 segera karena seluruh kontrol Lampiran A bersifat wajib.
  - _Rationale EN_: Annex A controls are selected based on risk treatment justification, not applied blindly regardless of commercial viability.
  - _Rationale ID_: Kontrol Lampiran A dipilih berdasarkan justifikasi penanganan risiko, bukan dipaksakan tanpa pertimbangan nilai bisnis.
- [   ] `opt_3`: **EN:** Buy cyber insurance and eliminate firewall segmentation because financial transfer ends risk. | **ID:** Beli asuransi siber lalu hapus segmentasi firewall karena transfer finansial menghapus risiko.
  - _Rationale EN_: Insurance transfers part of financial loss but does not prevent operational disruption, breach liability, or reputational harm.
  - _Rationale ID_: Asuransi mengalihkan sebagian kerugian finansial namun tidak mencegah gangguan operasi maupun dampak reputasi.

- **Explanation (EN)**: Clause 6.1.3 allows four treatment options: modify (mitigate), avoid, share/transfer, or retain (accept). When remediation vastly exceeds business value, avoiding the activity or replatforming beats uneconomic patching.
- **Explanation (ID)**: Klausul 6.1.3 menyediakan empat opsi penanganan: modifikasi, hindari, bagi/alih, atau tahan. Saat biaya perbaikan jauh melampaui nilai bisnis, penghentian atau replatforming lebih rasional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0006 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: Reviewing a pharmaceutical manufacturer’s draft Risk Treatment Plan (RTP), the Lead Implementer notices 28 action rows assigned generically to "IT Team" with descriptions like "improve backups" and no due dates. How must this RTP be restructured before sign-off?
- **ID Stem**: Saat meninjau draf Rencana Penanganan Risiko (RTP) produsen farmasi, Lead Implementer melihat 28 baris tindakan ditugaskan secara umum ke "Tim TI" dengan deskripsi seperti "tingkatkan cadangan" tanpa tenggat. Bagaimana RTP ini harus disusun ulang sebelum disetujui?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Response Tracking & Implementation Artifacts | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep dates blank until external auditors arrive so teams avoid missing internal targets. | **ID:** Biarkan tenggat kosong sampai auditor eksternal datang agar tim tidak melewati target internal.
  - _Rationale EN_: Missing deadlines stall funding and leave unacceptable risks unmitigated during pre-certification readiness.
  - _Rationale ID_: Ketiadaan tenggat menghambat pendanaan dan membiarkan risiko tidak terkendali saat persiapan sertifikasi.
- [   ] `opt_1`: **EN:** Replace specific mitigation tasks with links to vendor marketing brochures for backup tools. | **ID:** Ganti tugas mitigasi spesifik dengan tautan brosur pemasaran vendor perangkat cadangan.
  - _Rationale EN_: Product brochures describe vendor claims rather than internal deployment steps, ownership, or tested restoration criteria.
  - _Rationale ID_: Brosur produk hanya berisi klaim vendor, bukan langkah penerapan, pemilik, maupun kriteria uji pemulihan.
- [KEY] `opt_2`: **EN:** Assign named owners, deliverables, budgets, target dates, and evidence rules in the RTP. | **ID:** Tetapkan pemilik bernama, hasil kerja, anggaran, tenggat, dan kriteria uji di RTP.
  - _Rationale EN_: Correct: Named accountability, funding, deadlines, and objective evidence transform a wish list into an auditable execution plan.
  - _Rationale ID_: Benar: Akuntabilitas bernama, pendanaan, tenggat, dan bukti objektif mengubah daftar harapan menjadi rencana kerja terukur.
- [   ] `opt_3`: **EN:** Collapse all 28 rows into one annual objective titled "strengthen factory cybersecurity." | **ID:** Gabungkan seluruh 28 baris menjadi satu sasaran tahunan berjudul "perkuat keamanan siber pabrik."
  - _Rationale EN_: Merging discrete treatments erases traceability between individual risks, Annex A controls, and completion tracking.
  - _Rationale ID_: Menggabungkan seluruh tindakan menghilangkan keterlacakan antara risiko, kontrol Lampiran A, dan pelacakan progres.

- **Explanation (EN)**: An effective RTP bridges risk assessment to delivery: each task maps back to a risk ID, specifies concrete control work, assigns one accountable person, secures resources, sets a target date, and defines how closure will be tested.
- **Explanation (ID)**: RTP efektif menjembatani penilaian risiko ke pelaksanaan: setiap baris merujuk ID risiko, pekerjaan kontrol konkret, satu pemilik akuntabel, sumber daya, tenggat, dan cara pengujian penyelesaian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0007 — governance_risk | L5 (Synthesize / expert_judgment)

- **EN Stem**: A digital insurer operates cloud-only infrastructure yet holds three conflicting SoA spreadsheets edited by different architects, with blank justifications for excluded physical controls and outdated 2013 numbering. Which SoA workflow design resolves these defects permanently?
- **ID Stem**: Perusahaan asuransi digital berbasis cloud penuh menyimpan tiga spreadsheet SoA yang saling bertentangan milik arsitek berbeda, tanpa justifikasi pengecualian kontrol fisik dan masih memakai penomoran 2013. Desain alur kerja SoA mana yang menuntaskan celah ini secara permanen?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern & Identify — Control Baseline Traceability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete excluded physical controls from the table so reviewers read a shorter document. | **ID:** Hapus kontrol fisik yang dikecualikan dari tabel agar pembaca melihat dokumen lebih ringkas.
  - _Rationale EN_: Omitting controls conceals justification decisions required by Clause 6.1.3(d) for every Annex A exclusion.
  - _Rationale ID_: Menghapus baris kontrol menyembunyikan justifikasi pengecualian yang diwajibkan Klausul 6.1.3(d).
- [   ] `opt_1`: **EN:** Allow individual squad leads to edit local SoA copies after every sprint deployment. | **ID:** Izinkan tiap pimpinan skuad menyunting salinan SoA lokal setiap selesai rilis sprint.
  - _Rationale EN_: Decentralized ad-hoc edits break version integrity and cause immediate contradictions with risk registers.
  - _Rationale ID_: Suntingan lepas terdesentralisasi merusak integritas versi dan memicu pertentangan langsung dengan daftar risiko.
- [   ] `opt_2`: **EN:** Keep ISO 27001:2013 control IDs permanently while appending a footnote referencing 2022. | **ID:** Pertahankan nomor kontrol ISO 27001:2013 secara permanen cukup dengan catatan kaki ke versi 2022.
  - _Rationale EN_: Certification under the 2022 revision requires mapping directly to the 93 restructured controls including the 11 new additions.
  - _Rationale ID_: Sertifikasi edisi 2022 mewajibkan pemetaan langsung ke 93 kontrol hasil restrukturisasi termasuk 11 kontrol baru.
- [KEY] `opt_3`: **EN:** Keep one master 93-control SoA linked to risks, status, cloud rationale, and approval. | **ID:** Kelola satu SoA induk 93 kontrol tertaut risiko, status, alasan, dan persetujuan.
  - _Rationale EN_: Correct: A single controlled 2022 SoA captures every necessary control, documents justified exclusions (even verifying provider data centers), and records formal approval.
  - _Rationale ID_: Benar: Satu SoA 2022 terkendali memuat seluruh 93 kontrol, justifikasi pengecualian yang jelas (termasuk verifikasi pusat data penyedia), dan persetujuan resmi.

- **Explanation (EN)**: An authoritative SoA maps all 93 ISO/IEC 27001:2022 Annex A controls in one version-controlled master document, specifying whether each is included/excluded, justification from risk/legal/cloud context, implementation status, owner, and dated management approval.
- **Explanation (ID)**: SoA resmi memetakan seluruh 93 kontrol Lampiran A ISO/IEC 27001:2022 pada satu dokumen induk terkendali, memuat status inklusi/eksklusi, justifikasi, status penerapan, pemilik, dan persetujuan bertanggal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0008 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: A university’s Clause 6.2 scorecard sets a 90.0% composite attainment target across three objectives: phishing-resistant MFA rollout (weight 40%, actual 95%), privileged account vaulting (weight 35%, actual 80%), and vendor clause addenda (weight 25%, actual 60%). What is the weighted composite score, and how far is it from target?
- **ID Stem**: Kartu skor Klausul 6.2 sebuah universitas menetapkan target capaian komposit 90,0% atas tiga sasaran: penerapan MFA tahan phishing (bobot 40%, aktual 95%), vaulting akun istimewa (bobot 35%, aktual 80%), dan adendum klausul vendor (bobot 25%, aktual 60%). Berapa skor komposit tertimbang dan selisihnya terhadap target?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Performance Measurement & Objective Tracking | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 81.0% weighted attainment; 9.0 percentage points below the 90.0% target. | **ID:** Capaian tertimbang 81,0%; tertinggal 9,0 poin persentase dari target 90,0%.
  - _Rationale EN_: Correct: (0.40×95)+(0.35×80)+(0.25×60) = 38.0+28.0+15.0 = 81.0%, leaving a 9.0 pp gap below 90.0%.
  - _Rationale ID_: Benar: (0,40×95)+(0,35×80)+(0,25×60) = 38,0+28,0+15,0 = 81,0%, sehingga selisihnya 9,0 poin di bawah 90,0%.
- [   ] `opt_1`: **EN:** 78.3% unweighted attainment; 11.7 percentage points below target. | **ID:** Capaian tidak tertimbang 78,3%; tertinggal 11,7 poin persentase dari target.
  - _Rationale EN_: Simple averaging ignores assigned objective weights and over-penalizes the smaller vendor stream.
  - _Rationale ID_: Rata-rata sederhana mengabaikan bobot prioritas sehingga memberi beban berlebih pada sasaran vendor.
- [   ] `opt_2`: **EN:** 85.0% blended attainment; 5.0 percentage points below the 90.0% target. | **ID:** Capaian gabungan 85,0%; tertinggal 5,0 poin persentase dari target 90,0%.
  - _Rationale EN_: Taking the midpoint between 95% and 75% drops the explicit weights summing to 100%.
  - _Rationale ID_: Mengambil titik tengah tanpa mengalikan bobot tiap sasaran menghasilkan angka keliru.
- [   ] `opt_3`: **EN:** 95.0% peak attainment; exceeds the 90.0% target by 5.0 percentage points. | **ID:** Capaian puncak 95,0%; melampaui target 90,0% sebesar 5,0 poin persentase.
  - _Rationale EN_: Reporting the highest single objective hides material shortfalls in vaulting and vendor contracting.
  - _Rationale ID_: Melaporkan satu capaian tertinggi menyembunyikan ketertinggalan signifikan pada vaulting dan kontrak vendor.

- **Explanation (EN)**: Weighted sum = (0.40 × 95) + (0.35 × 80) + (0.25 × 60) = 38 + 28 + 15 = 81.0%. Compared to the 90.0% target, the program trails by 9.0 percentage points—directing management review attention to vaulting (20% gap) and vendor addenda (40% gap).
- **Explanation (ID)**: Jumlah tertimbang = (0,40 × 95) + (0,35 × 80) + (0,25 × 60) = 38 + 28 + 15 = 81,0%. Dibanding target 90,0%, program masih tertinggal 9,0 poin persentase.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0009 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: Three months before launching a new 5G edge billing platform spanning four partner sites, a telecom operator’s product team bypasses the ISMS change forum to avoid launch delays. Which Clause 6.3 action must the Lead Implementer embed before go-live?
- **ID Stem**: Tiga bulan sebelum meluncurkan platform penagihan 5G edge di empat lokasi mitra, tim produk operator telekomunikasi melewati forum perubahan ISMS agar peluncuran tidak tertunda. Tindakan Klausul 6.3 mana yang wajib disisipkan Lead Implementer sebelum go-live?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Supply Chain & Organizational Change Integration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace engineering release milestones with generic awareness reminders sent after launch. | **ID:** Ganti tonggak rilis rekayasa dengan pengingat kesadaran umum yang dikirim setelah peluncuran.
  - _Rationale EN_: Post-launch emails cannot substitute for pre-release control design, responsibility updates, and dependency review.
  - _Rationale ID_: Surel pascarilis tidak menggantikan perancangan kontrol, pembaruan tanggung jawab, dan peninjauan ketergantungan sebelum rilis.
- [KEY] `opt_1`: **EN:** Run planned ISMS reassessment covering scope, new risks, SoA updates, and staff capacity. | **ID:** Jalankan penilaian ulang ISMS atas lingkup, risiko baru, SoA, dan kapasitas staf.
  - _Rationale EN_: Correct: Assessing security consequences, resource adequacy, and scope interfaces prior to cutover maintains ISMS integrity across major platform changes.
  - _Rationale ID_: Benar: Menilai konsekuensi keamanan, kecukupan sumber daya, dan antarmuka lingkup sebelum rilis menjaga integritas ISMS saat terjadi perubahan besar.
- [   ] `opt_2`: **EN:** Freeze the launch permanently until the next annual surveillance audit approves the design. | **ID:** Bekukan peluncuran secara permanen hingga audit pengawasan tahunan berikutnya menyetujui desain.
  - _Rationale EN_: External auditors verify conformity after planning; they do not serve as design approvers for commercial product releases.
  - _Rationale ID_: Auditor eksternal memverifikasi kesesuaian, bukan bertindak sebagai pemberi izin desain rilis komersial.
- [   ] `opt_3`: **EN:** Log the new 5G platform solely in the IT ticket queue and review it twelve months later. | **ID:** Catat platform 5G baru cukup di antrean tiket TI lalu tinjau ulang dua belas bulan kemudian.
  - _Rationale EN_: Deferring risk and boundary updates for a full year exposes live billing traffic without evaluated controls.
  - _Rationale ID_: Menunda pembaruan risiko dan batas lingkup selama setahun memaparkan trafik penagihan aktif tanpa kontrol memadai.

- **Explanation (EN)**: Added in ISO/IEC 27001:2022, Clause 6.3 prevents unmanaged drift by requiring major organizational, technology, or boundary changes to assess purpose, security consequences, ISMS integrity, resource needs, and updated role allocations before execution.
- **Explanation (ID)**: Ditambahkan pada ISO/IEC 27001:2022, Klausul 6.3 mencegah penyimpangan tak terkendali dengan mewajibkan evaluasi tujuan, dampak keamanan, integritas ISMS, sumber daya, dan peran sebelum perubahan besar dieksekusi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0010 — governance_risk | L4 (Evaluate / analytical)

- **EN Stem**: A manufacturing group budgets $180,000 in one-time transition costs to migrate from ISO/IEC 27001:2013 to 2022 (adding threat intelligence, DLP, web filtering, and IaC config monitoring). Expected annualized breach loss drops from $420,000 to $120,000, while ongoing annual tool licensing adds $60,000. What is the simple payback period?
- **ID Stem**: Grup manufaktur menganggarkan biaya transisi satu kali $180.000 untuk bermigrasi dari ISO/IEC 27001:2013 ke 2022 (menambah intelijen ancaman, DLP, filter web, dan pemantauan konfigurasi IaC). Estimasi kerugian insiden tahunan turun dari $420.000 menjadi $120.000, sementara lisensi alat tahunan menambah $60.000. Berapa masa balik modal sederhananya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment Cost-Benefit & Transition Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 12.0 months ($180,000 ÷ $15,000 net monthly reduction). | **ID:** 12,0 bulan ($180.000 ÷ penurunan bersih bulanan $15.000).
  - _Rationale EN_: Subtracting both residual loss ($120,000) and opex from $300,000 double-counts residual exposure.
  - _Rationale ID_: Mengurangkan kembali kerugian residual ($120.000) dari $300.000 menghitung ganda paparan yang tersisa.
- [   ] `opt_1`: **EN:** 5.1 months ($180,000 ÷ $35,000 prior monthly loss). | **ID:** 5,1 bulan ($180.000 ÷ kerugian awal bulanan $35.000).
  - _Rationale EN_: Using full baseline loss ($420,000) wrongly assumes controls eliminate 100% of risk at zero operating cost.
  - _Rationale ID_: Memakai seluruh kerugian awal ($420.000) mengasumsikan kontrol menghapus 100% risiko tanpa biaya operasi.
- [KEY] `opt_2`: **EN:** 9.0 months ($180,000 ÷ $20,000 monthly net benefit). | **ID:** 9,0 bulan ($180.000 ÷ manfaat bersih bulanan $20.000).
  - _Rationale EN_: Correct: Gross loss reduction $300,000 minus $60,000 annual opex equals $240,000/year ($20,000/month); $180,000 ÷ $20,000 = 9.0 months.
  - _Rationale ID_: Benar: Penurunan kerugian kotor $300.000 dikurangi biaya tahunan $60.000 menjadi $240.000/tahun ($20.000/bulan); $180.000 ÷ $20.000 = 9,0 bulan.
- [   ] `opt_3`: **EN:** 7.2 months ($180,000 ÷ $25,000 gross monthly reduction). | **ID:** 7,2 bulan ($180.000 ÷ penurunan kotor bulanan $25.000).
  - _Rationale EN_: Omitting $60,000/year recurring licensing overstates net cash savings and understates payback time.
  - _Rationale ID_: Mengabaikan biaya lisensi rutin $60.000/tahun melebih-lebihkan penghematan bersih dan memperpendek masa balik modal.

- **Explanation (EN)**: Annual risk reduction = $420,000 − $120,000 = $300,000. Net annual benefit = $300,000 − $60,000 = $240,000/yr ($20,000/month). Simple payback = $180,000 / $20,000 = 9.0 months.
- **Explanation (ID)**: Penurunan risiko tahunan = $420.000 − $120.000 = $300.000. Manfaat bersih tahunan = $300.000 − $60.000 = $240.000/tahun ($20.000/bulan). Balik modal = $180.000 / $20.000 = 9,0 bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0011 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: An aviation maintenance supplier is onboarding an external analytics firm to process flight-sensor diagnostics inside ISMS scope. Legal’s standard master services agreement contains payment terms and general confidentiality, yet omits security clauses. Which contractual addendum package should the Lead Implementer deploy?
- **ID Stem**: Pemasok perawatan penerbangan sedang merekrut firma analitik eksternal untuk mengolah diagnostik sensor dalam ruang lingkup ISMS. Kontrak induk hukum standar hanya memuat syarat pembayaran dan kerahasiaan umum tanpa klausul keamanan. Paket adendum kontrak mana yang harus diterapkan Lead Implementer?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Supply Chain Risk Management — Contractual Agreements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rely on a verbal pledge from the vendor’s sales director to follow industry best practices. | **ID:** Andalkan janji lisan direktur penjualan vendor untuk mengikuti praktik terbaik industri.
  - _Rationale EN_: Verbal assurances are unenforceable during breaches and provide zero audit evidence for supplier relationship controls.
  - _Rationale ID_: Janji lisan tidak dapat ditegakkan saat insiden dan tidak memberi bukti audit pada kontrol hubungan pemasok.
- [   ] `opt_1`: **EN:** Demand the analytics firm hand over all its employees’ personal tax records before onboarding. | **ID:** Minta firma analitik menyerahkan seluruh catatan pajak pribadi karyawannya sebelum bekerja sama.
  - _Rationale EN_: Collecting unrelated personal data creates privacy liability rather than governing sensor data security.
  - _Rationale ID_: Mengumpulkan data pribadi yang tidak relevan menimbulkan risiko privasi tanpa mengamankan data sensor.
- [   ] `opt_2`: **EN:** Permit unlimited subcontracting as long as invoices arrive through the primary vendor entity. | **ID:** Izinkan subkontrak tak terbatas selama seluruh tagihan masuk melalui entitas vendor utama.
  - _Rationale EN_: Uncontrolled fourth-party chaining hides data residency and bypasses security vetting.
  - _Rationale ID_: Rantai pihak keempat tanpa kendali menyembunyikan lokasi data dan melewati uji kelayakan keamanan.
- [KEY] `opt_3`: **EN:** Add breach-notice SLAs, audit rights, sub-processor terms, and exit data deletion measures. | **ID:** Tambahkan SLA lapor insiden, hak audit, syarat sub-prosesor, dan hapus data keluar.
  - _Rationale EN_: Correct: Enforceable clauses establish verifiable assurance, rapid incident coordination, downstream supplier control, and clean termination hygiene.
  - _Rationale ID_: Benar: Klausul mengikat menjamin bukti asuransi terverifikasi, koordinasi insiden cepat, kendali sub-prosesor, dan pembersihan data saat kontrak berakhir.

- **Explanation (EN)**: When operationalizing supplier security (Annex A 5.20), Lead Implementers collaborate with Legal and Procurement to add risk-tiered clauses covering security baselines, breach notification windows, assurance reports/audit rights, sub-processor approval, and exit data return/destruction.
- **Explanation (ID)**: Dalam menerapkan keamanan pemasok, Lead Implementer bekerja sama dengan Hukum dan Pengadaan untuk menambahkan klausul berbasis risiko terkait standar kontrol, batas lapor insiden, hak audit, persetujuan sub-prosesor, dan pemusnahan data saat keluar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0012 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: Clerks at a government civil registry continue following a retired 2023 USB-handling PDF saved on local desktop folders even after management issued a revised 2026 procedure by email. What core Clause 7.5 control failure is occurring?
- **ID Stem**: Petugas pencatatan sipil pemerintah masih mengikuti PDF penanganan USB edisi 2023 di folder komputer lokal meskipun manajemen telah mengirim prosedur revisi 2026 lewat surel. Kegagalan kontrol Klausul 7.5 apa yang terjadi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Policy Lifecycle & Controlled Documentation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Weak controlled distribution and failure to withdraw outdated policy and SOP versions. | **ID:** Lemahnya distribusi terkendali serta gagal menarik versi dokumen lama yang usang.
  - _Rationale EN_: Correct: Documented information must be hosted in an authoritative repository where outdated versions are archived away from active use.
  - _Rationale ID_: Benar: Informasi terdokumentasi wajib dikelola di repositori resmi dengan versi lama diarsipkan terpisah dari penggunaan aktif.
- [   ] `opt_1`: **EN:** Absence of biometric turnstiles at the public counter where citizens submit paper forms. | **ID:** Ketiadaan gerbang putar biometrik di loket publik tempat warga menyerahkan formulir kertas.
  - _Rationale EN_: Physical lobby turnstiles do not prevent employees from executing superseded policy files.
  - _Rationale ID_: Gerbang fisik lobi tidak mencegah pegawai menjalankan berkas prosedur yang sudah usang.
- [   ] `opt_2`: **EN:** Using portable PDF format instead of editable spreadsheets for approved security policies. | **ID:** Memakai format PDF alih-alih spreadsheet yang dapat disunting bagi kebijakan keamanan resmi.
  - _Rationale EN_: Read-only PDFs protect integrity well; the real flaw is uncontrolled local copies and lack of archival withdrawal.
  - _Rationale ID_: PDF baca-saja justru baik menjaga integritas; masalah utamanya adalah salinan lokal tak terkendali.
- [   ] `opt_3`: **EN:** Requiring management approval signatures before publishing revisions to the policy portal. | **ID:** Mewajibkan tanda tangan persetujuan manajemen sebelum mengunggah revisi ke portal kebijakan.
  - _Rationale EN_: Approval metadata is mandatory for validity and traceability, not a cause of stale local copies.
  - _Rationale ID_: Metadata persetujuan wajib untuk keabsahan dan keterlacakan, bukan penyebab beredarnya salinan lama.

- **Explanation (EN)**: Effective documented information control maintains a central master register showing ID, owner, approver, effective date, version number, and review cycle—using read-only portal links so staff never rely on emailed attachments or stale local copies.
- **Explanation (ID)**: Pengendalian informasi terdokumentasi memelihara daftar induk terpusat berisi ID, pemilik, penyetuju, tanggal berlaku, versi, dan siklus tinjauan—menggunakan tautan portal resmi agar versi lama tidak terpakai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0013 — governance_risk | L5 (Evaluate / complex_case)

- **EN Stem**: Before inviting the Certification Body for Stage 1, a healthcare clinic chain’s IT Director gives the CEO a 15-minute uptime slide deck and labels the calendar invite "ISMS Management Review," omitting internal audit nonconformities, risk-treatment delays, and interested-party feedback. What must the Lead Implementer run instead?
- **ID Stem**: Sebelum mengundang lembaga sertifikasi untuk Tahap 1, Direktur TI jaringan klinik kesehatan memaparkan salindia uptime 15 menit kepada CEO bertajuk "Tinjauan Manajemen ISMS" tanpa menyertakan temuan audit internal, keterlambatan penanganan risiko, dan umpan balik pihak terkait. Apa yang harus dijalankan Lead Implementer?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Executive Oversight & Continual Improvement Review | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Postpone the first management review until after passing Stage 2 certification successfully. | **ID:** Tunda tinjauan manajemen pertama hingga selesai lulus sertifikasi Tahap 2.
  - _Rationale EN_: Completing at least one full internal audit and management review cycle is a core prerequisite prior to Stage 2.
  - _Rationale ID_: Menuntaskan minimal satu siklus audit internal dan tinjauan manajemen penuh merupakan prasyarat sebelum Tahap 2.
- [KEY] `opt_1`: **EN:** Convene a structured management review yielding dated resourcing and improvement decisions. | **ID:** Gelarkan tinjauan terstruktur menghasilkan keputusan anggaran serta perbaikan.
  - _Rationale EN_: Correct: Clause 9.3 mandates evaluating audit results, KPI trends, nonconformities, risk status, and feedback, capturing documented leadership decisions and resource changes.
  - _Rationale ID_: Benar: Klausul 9.3 mewajibkan evaluasi hasil audit, tren KPI, ketidaksesuaian, status risiko, dan umpan balik disertai keputusan manajemen terdokumentasi.
- [   ] `opt_2`: **EN:** Attach a copy of the clinic’s firewall license invoice to the 15-minute uptime slide deck. | **ID:** Lampirkan salinan faktur lisensi firewall klinik pada salindia uptime 15 menit tersebut.
  - _Rationale EN_: Invoices verify procurement spend but do not supply audit outputs, risk progress, or continual improvement decisions.
  - _Rationale ID_: Faktur hanya menunjukkan belanja, bukan hasil audit, progres risiko, maupun keputusan peningkatan berkelanjutan.
- [   ] `opt_3`: **EN:** Have the clinic nurses countersign the slide deck so it represents clinical participation. | **ID:** Minta perawat klinik ikut menandatangani salindia sebagai bukti partisipasi layanan klinis.
  - _Rationale EN_: Broad signatures on an incomplete briefing still fail mandatory input and output documentation requirements.
  - _Rationale ID_: Tanda tangan tambahan pada paparan tidak lengkap tetap gagal memenuhi syarat masukan dan keluaran wajib.

- **Explanation (EN)**: A pre-certification management review must be chaired with top management and documented via structured minutes addressing every Clause 9.3 input (status of prior actions, internal/external issues, KPI/nonconformity/audit results, feedback, risk assessment/RTP) plus concrete decisions on continual improvement and resource allocation.
- **Explanation (ID)**: Tinjauan manajemen pra-sertifikasi harus melibatkan manajemen puncak dan dicatat dalam risalah terstruktur yang mencakup seluruh masukan Klausul 9.3 serta keputusan konkret mengenai peningkatan dan sumber daya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0014 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Developers at a B2B SaaS firm regularly open SSH ports directly in the cloud console during troubleshooting, leaving production servers drifted from the approved CIS hardening standard. Which rollout best operationalizes Annex A 8.9 configuration management?
- **ID Stem**: Pengembang di perusahaan SaaS B2B sering membuka port SSH langsung di konsol cloud saat memecahkan masalah, membuat server produksi menyimpang dari standar pengerasan CIS. Penerapan mana yang paling tepat mengoperasionalkan manajemen konfigurasi Lampiran A 8.9?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Configuration Management — Baseline Configurations & Drift | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable logging of cloud console edits so developers can troubleshoot faster without alerts. | **ID:** Nonaktifkan pencatatan perubahan konsol cloud agar pengembang bekerja cepat tanpa peringatan.
  - _Rationale EN_: Turning off change telemetry blinds configuration monitoring and violates auditability.
  - _Rationale ID_: Mematikan telemetri perubahan membutakan pemantauan konfigurasi dan melanggar keterauditan.
- [   ] `opt_1`: **EN:** Lock all production containers permanently with no emergency break-glass path or patching window. | **ID:** Kunci seluruh kontainer produksi permanen tanpa jalur darurat maupun jendela penambalan.
  - _Rationale EN_: Refusing governed change paths pushes staff toward shadow workarounds and stalls security patching.
  - _Rationale ID_: Menolak jalur perubahan terkelola mendorong jalan pintas tersembunyi dan menghambat penambalan keamanan.
- [KEY] `opt_2`: **EN:** Enforce IaC golden templates, automated drift alerts, and dated exceptions. | **ID:** Terapkan templat emas IaC, deteksi drift otomatis, dan pengecualian berbatas.
  - _Rationale EN_: Correct: Code-defined baselines, continuous drift detection, and formally tracked deviations prevent silent hardening regression.
  - _Rationale ID_: Benar: Baseline berbasis kode, deteksi drift otomatis, dan pencatatan pengecualian resmi mencegah penurunan standar secara diam-diam.
- [   ] `opt_3`: **EN:** Distribute a printable PDF checklist reminding engineers to close temporary ports manually. | **ID:** Bagikan daftar periksa PDF cetak agar insinyur mengingat penutupan port sementara secara manual.
  - _Rationale EN_: Manual reminders fail under incident pressure and generate no continuous evidence of baseline compliance.
  - _Rationale ID_: Pengingat manual gagal saat tekanan insiden dan tidak menghasilkan bukti kepatuhan konfigurasi berkelanjutan.

- **Explanation (EN)**: Operationalizing ISO/IEC 27001:2022 configuration management combines documented baselines (e.g., CIS benchmarks codified in Terraform/images), restricted console write access, automated drift detection, and an exception register with expiration dates.
- **Explanation (ID)**: Pengoperasionalan manajemen konfigurasi memadukan baseline terdokumentasi (seperti CIS dalam IaC), pembatasan akses ubah konsol, deteksi drift otomatis, dan daftar pengecualian bertanggal kedaluwarsa.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0015 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: Before rolling out Data Loss Prevention (DLP) across 4,000 regional bank employees, executives press to enable immediate hard-blocking on every external email matching numeric strings. Which phased implementation approach prevents massive false positives while achieving Annex A 8.12 readiness?
- **ID Stem**: Sebelum meluncurkan Data Loss Prevention (DLP) bagi 4.000 pegawai bank regional, eksekutif mendesak pemblokiran keras seketika pada semua surel eksternal yang memuat deret angka. Pendekatan implementasi bertahap mana yang mencegah lonjakan false positive sekaligus memenuhi kesiapan Lampiran A 8.12?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System & Information Integrity — Information Leakage Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable immediate hard-blocking day one and ask helpdesk to whitelist blocked senders ad hoc. | **ID:** Aktifkan blokir keras sejak hari pertama lalu minta helpdesk membuka daftar putih secara insidental.
  - _Rationale EN_: Uncalibrated blocks disrupt legitimate banking transfers and provoke employees into switching to personal messaging apps.
  - _Rationale ID_: Blokir tanpa kalibrasi mengganggu transaksi sah dan mendorong pegawai beralih ke aplikasi pesan pribadi.
- [   ] `opt_1`: **EN:** Exempt all VP-level and finance department mailboxes permanently from DLP inspection rules. | **ID:** Bebaskan seluruh kotak surat VP dan divisi keuangan secara permanen dari pemeriksaan DLP.
  - _Rationale EN_: High-privilege executives and finance teams handle the most sensitive payloads and must not be blind spots.
  - _Rationale ID_: Eksekutif dan keuangan menangani data paling sensitif sehingga tidak boleh menjadi titik buta kontrol.
- [   ] `opt_2`: **EN:** Block all PDF attachments company-wide indefinitely regardless of internal classification labels. | **ID:** Blokir semua lampiran PDF perusahaan tanpa batas waktu terlepas dari label klasifikasi internal.
  - _Rationale EN_: Blanket bans cripple routine contracts and statements while pushing risky sharing to shadow cloud links.
  - _Rationale ID_: Larangan menyeluruh melumpuhkan pengiriman kontrak sah dan memicu berbagi tautan cloud liar.
- [KEY] `opt_3`: **EN:** Roll out labels first, run DLP in audit-only tuning, then block confirmed sensitive patterns. | **ID:** Terapkan label dulu, setel DLP mode audit, lalu blokir pola sensitif terverifikasi.
  - _Rationale EN_: Correct: Tuning detection rules on real traffic cuts false blocks while building staff literacy around classification tiers before hard enforcement.
  - _Rationale ID_: Benar: Menyetel aturan pada trafik nyata menekan blokir keliru sekaligus membangun pemahaman klasifikasi staf sebelum penegakan keras.

- **Explanation (EN)**: Effective DLP implementation proceeds in three stages: (1) deploy simple 3–4 tier classification and user/auto labeling, (2) run monitor/coach mode to measure real exfiltration signals and cut false positives, and (3) switch verified high-risk rules (PAN, PII, source code) to block with a tracked override path.
- **Explanation (ID)**: Implementasi DLP efektif berjalan tiga tahap: (1) tetapkan 3–4 tingkat klasifikasi dan pelabelan, (2) jalankan mode pantau/edukasi guna menekan false positive, lalu (3) aktifkan blokir pada pola berisiko tinggi terverifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0016 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: A fintech clearinghouse commits to a 4.0-hour (240-minute) RTO for its 2,700 GB settlement database. Backup architecture runs at 250 MB/s sustained restore throughput (decimal: 0.25 GB/s). Environment provisioning takes 30 minutes, transaction-log replay takes 35 minutes, and integrity verification takes 25 minutes. How does total restore time compare with RTO?
- **ID Stem**: Lembaga kliring fintech berkomitmen pada RTO 4,0 jam (240 menit) bagi basis data penyelesaian 2.700 GB. Arsitektur cadangan mencapai kecepatan pemulihan stabil 250 MB/dtk (desimal: 0,25 GB/dtk). Penyediaan lingkungan butuh 30 menit, replay log transaksi 35 menit, dan verifikasi integritas 25 menit. Bagaimana total waktu pemulihan dibanding RTO?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning — System Backup & Recovery Objectives | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 4.5 hours (270 minutes); breaches the 4.0-hour RTO by 30 minutes. | **ID:** 4,5 jam (270 menit); melampaui target RTO 4,0 jam sebesar 30 menit.
  - _Rationale EN_: Correct: Transfer takes 2,700 ÷ 0.25 = 10,800 s (180 min); adding 30+35+25 min gives 270 min (4.5 h), exceeding 240 min by 30 min.
  - _Rationale ID_: Benar: Transfer memakan 2.700 ÷ 0,25 = 10.800 dtk (180 menit); ditambah 30+35+25 menit menjadi 270 menit (4,5 jam), lebih lambat 30 menit.
- [   ] `opt_1`: **EN:** 3.0 hours (180 minutes); meets RTO with 60 minutes to spare. | **ID:** 3,0 jam (180 menit); memenuhi RTO dengan sisa waktu 60 menit.
  - _Rationale EN_: Counting data copy alone omits 90 minutes of provisioning, log replay, and integrity testing.
  - _Rationale ID_: Menghitung salinan data saja mengabaikan 90 menit penyediaan infrastruktur, replay log, dan uji integritas.
- [   ] `opt_2`: **EN:** 3.5 hours (210 minutes); meets RTO with 30 minutes to spare. | **ID:** 3,5 jam (210 menit); memenuhi RTO dengan sisa waktu 30 menit.
  - _Rationale EN_: Adding only provisioning (30 min) ignores transaction-log replay and post-restore validation.
  - _Rationale ID_: Menambahkan penyediaan saja melewatkan waktu replay log transaksi dan validasi pascapemulihan.
- [   ] `opt_3`: **EN:** 4.0 hours (240 minutes); hits the exact RTO ceiling with zero margin. | **ID:** 4,0 jam (240 menit); tepat menyentuh batas RTO tanpa selisih cadangan.
  - _Rationale EN_: Leaving out provisioning overhead (30 min) creates a false impression of compliance.
  - _Rationale ID_: Melewatkan beban waktu penyediaan lingkungan (30 menit) menciptakan kesan patuh yang keliru.

- **Explanation (EN)**: Data transfer = 2,700 GB / 0.25 GB/s = 10,800 seconds = 180 minutes (3.0 hours). Total recovery time = 30 (provisioning) + 180 (transfer) + 35 (replay) + 25 (verification) = 270 minutes (4.5 hours). Because 270 > 240, the team must upgrade throughput, maintain a warm standby, or adjust recovery tiering.
- **Explanation (ID)**: Transfer data = 2.700 GB / 0,25 GB/dtk = 10.800 detik = 180 menit. Total waktu pemulihan = 30 + 180 + 35 + 25 = 270 menit (4,5 jam), melampaui RTO 240 menit sebesar 30 menit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0017 — architecture_eng | L2 (Apply / conceptual)

- **EN Stem**: A pharmaceutical manufacturer encrypts clinical batch archives using AES-256, yet database administrators store raw plaintext backup copies of the master encryption key inside the same shared folder as the database backups. Which cryptographic policy rule fixes this vulnerability?
- **ID Stem**: Produsen farmasi mengenkripsi arsip batch klinis dengan AES-256, namun administrator basis data menyimpan salinan kunci enkripsi induk dalam bentuk teks biasa di folder yang sama dengan cadangan basis data. Aturan kebijakan kriptografi mana yang memperbaiki kelemahan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 — Key Management Custody & Separation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete every key recovery backup completely so nobody can reconstruct lost master keys. | **ID:** Hapus seluruh cadangan pemulihan kunci agar tidak ada pihak yang dapat merekonstruksi kunci induk.
  - _Rationale EN_: Destroying escrow recovery risks permanent loss of regulated multi-year clinical records.
  - _Rationale ID_: Menghapus pemulihan escrow berisiko memusnahkan akses permanen terhadap arsip klinis yang wajib disimpan.
- [KEY] `opt_1`: **EN:** Store keys inside a dedicated KMS/HSM with split custody, RBAC separation, and rotation logs. | **ID:** Simpan kunci di KMS/HSM khusus dengan pemisahan wewenang, kontrol RBAC, dan log rotasi.
  - _Rationale EN_: Correct: Isolating master keys from ciphertext and restricting key administration prevents single-admin or backup-theft decryption.
  - _Rationale ID_: Benar: Memisahkan kunci induk dari ciphertext serta membatasi akses admin mencegah dekripsi akibat pencurian cadangan.
- [   ] `opt_2`: **EN:** Rename the plaintext key file to an obscure extension and hide it inside a subfolder. | **ID:** Ubah nama berkas kunci teks biasa menjadi ekstensi samaran dan sembunyikan di subfolder.
  - _Rationale EN_: Security by obscurity offers negligible resistance once attackers compromise the backup repository.
  - _Rationale ID_: Keamanan melalui penyamaran nama berkas hampir tidak memberi perlindungan saat repositori cadangan dibobol.
- [   ] `opt_3`: **EN:** Switch from AES-256 to a proprietary cipher written internally by a senior contractor. | **ID:** Ganti AES-256 dengan sandi buatan internal yang dirancang seorang kontraktor senior.
  - _Rationale EN_: Unvetted custom ciphers violate cryptographic standards and introduce fatal mathematical flaws.
  - _Rationale ID_: Algoritma buatan sendiri tanpa tinjauan publik melanggar standar kriptografi dan rawan cacat fatal.

- **Explanation (EN)**: Key custody is as critical as cipher strength: even AES-256 provides zero protection if keys sit beside ciphertext. An ISMS cryptographic policy specifies approved algorithms, hardware-backed KMS isolation, separation of duties, scheduled rotation, and dual-control recovery.
- **Explanation (ID)**: Hak asuh kunci sama pentingnya dengan kekuatan algoritma: AES-256 tidak melindungi apa pun bila kunci ditaruh bersama ciphertext. Kebijakan kriptografi mengatur algoritma baku, isolasi KMS/HSM, pemisahan tugas, rotasi, dan pemulihan terkendali.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0018 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Every night, a digital insurer clones raw production claims containing national IDs, bank accounts, and medical diagnoses directly into staging environments accessible to 45 outsourced QA testers. Which pipeline change best enforces Annex A 8.11 and 8.33?
- **ID Stem**: Setiap malam, perusahaan asuransi digital menyalin data klaim produksi berisi NIK, rekening bank, dan diagnosis medis langsung ke lingkungan staging yang diakses 45 penguji QA alih daya. Perubahan pipeline mana yang paling tepat menerapkan Lampiran A 8.11 dan 8.33?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System & Information Integrity — Test Data Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep raw production copies in staging and restrict QA work solely to weekday afternoons. | **ID:** Biarkan salinan produksi mentah di staging dan batasi akses QA hanya pada siang hari kerja.
  - _Rationale EN_: Time-of-day restrictions leave exposed regulated data sitting in less-hardened lower environments.
  - _Rationale ID_: Pembatasan jam kerja tetap membiarkan data teregulasi terekspos di lingkungan pengujian yang kurang terlindungi.
- [   ] `opt_1`: **EN:** Mask columns after QA finishes testing each sprint, right before refreshing from production. | **ID:** Samarkan kolom setelah pengujian sprint selesai, tepat sebelum penyegaran berikutnya dari produksi.
  - _Rationale EN_: Masking after testers already viewed unmasked records fails to protect data throughout the test window.
  - _Rationale ID_: Menyamarkan data setelah penguji selesai melihat data asli gagal melindungi informasi selama siklus uji.
- [KEY] `opt_2`: **EN:** Insert automated irreversible masking or synthetic generation before data leaves production. | **ID:** Sisipkan penyamaran otomatis ireversibel atau data sintetis sebelum data keluar dari produksi.
  - _Rationale EN_: Correct: Transforming sensitive fields prior to staging ingress preserves schema integrity while removing exposure to external testers.
  - _Rationale ID_: Benar: Mengubah kolom sensitif sebelum masuk staging menjaga keutuhan skema sekaligus menghilangkan paparan bagi penguji eksternal.
- [   ] `opt_3`: **EN:** Ask the 45 QA testers to click a monthly popup promising not to download staging tables. | **ID:** Minta 45 penguji QA mengeklik jendela konfirmasi bulanan agar tidak mengunduh tabel staging.
  - _Rationale EN_: Attestation popups neither sanitize live data nor prevent accidental leaks through bug trackers and screenshots.
  - _Rationale ID_: Pop-up pernyataan tidak membersihkan data nyata maupun mencegah kebocoran lewat tangkapan layar tiket bug.

- **Explanation (EN)**: Staging and dev environments normally carry looser access and logging controls than production. Implementing automated, irreversible masking, tokenization, or synthetic datasets upstream ensures test suites stay realistic without leaking live customer data.
- **Explanation (ID)**: Lingkungan staging umumnya memiliki kontrol lebih longgar dibanding produksi. Penyamaran otomatis ireversibel atau data sintetis di hulu menjaga pengujian tetap realistis tanpa membocorkan data pelanggan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0019 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A logistics carrier migrating its TMS to a managed IaaS cloud enters "provider responsible" beside user access reviews, database encryption keys, and firewall rules in its Annex A 5.23 control matrix. How should the Lead Implementer correct the matrix?
- **ID Stem**: Perusahaan logistik yang memindahkan TMS ke cloud IaaS terkelola menuliskan "tanggung jawab penyedia" pada tinjauan akses pengguna, kunci enkripsi basis data, dan aturan firewall dalam matriks Lampiran A 5.23. Bagaimana Lead Implementer mengoreksi matriks ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Supply Chain — Cloud Service Provider Responsibility Split | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mark every Annex A control as shared identically across SaaS, PaaS, and IaaS tiers. | **ID:** Tandai seluruh kontrol Lampiran A sebagai tanggung jawab bersama yang identik di SaaS, PaaS, dan IaaS.
  - _Rationale EN_: Responsibility boundaries shift sharply between SaaS, PaaS, and IaaS and must be mapped per service model.
  - _Rationale ID_: Batas tanggung jawab bergeser tajam antara SaaS, PaaS, dan IaaS sehingga wajib dipetakan per model layanan.
- [   ] `opt_1`: **EN:** Assign physical badge access to the carrier’s internal office manager inside the CSP region. | **ID:** Serahkan pengelolaan akses lencana fisik wilayah CSP kepada manajer kantor internal perusahaan.
  - _Rationale EN_: Hyperscale providers never grant customer staff operational ownership over cloud data center badge access.
  - _Rationale ID_: Penyedia cloud tidak memberikan kewenangan operasional akses fisik pusat data kepada pelanggan.
- [   ] `opt_2`: **EN:** Remove cloud workloads from the SoA until the CSP hands over its internal hypervisor code. | **ID:** Keluarkan beban kerja cloud dari SoA sampai CSP menyerahkan kode hypervisor internalnya.
  - _Rationale EN_: Customers rely on independent third-party audit reports rather than inspecting proprietary hypervisor source code.
  - _Rationale ID_: Pelanggan mengandalkan laporan audit pihak ketiga independen, bukan memeriksa kode sumber hypervisor.
- [KEY] `opt_3`: **EN:** Retain customer ownership for IAM, rules, and data; cite CSP attestations for physical/host layers. | **ID:** Tetapkan kepemilikan pelanggan atas IAM, aturan, dan data; rujuk asersi CSP bagi lapisan fisik/host.
  - _Rationale EN_: Correct: Shared-control matrices distinguish CSP-managed infrastructure (verified via SOC 2/ISO 27017) from tenant-operated identities and security rules.
  - _Rationale ID_: Benar: Matriks kontrol bersama memisahkan infrastruktur milik CSP (dibuktikan laporan asuransi) dari identitas dan konfigurasi penyewa.

- **Explanation (EN)**: Under Annex A 5.23, cloud customers cannot outsource accountability for identity governance, network policies, OS patching (in IaaS), or data classification—while CSP obligations (physical racks, hypervisor) are validated via independent certifications and SLAs.
- **Explanation (ID)**: Berdasarkan Lampiran A 5.23, pelanggan cloud tidak dapat mengalihkan akuntabilitas tata kelola identitas, aturan jaringan, patch OS (IaaS), maupun klasifikasi data, sedangkan lapisan fisik/hypervisor diverifikasi melalui sertifikasi CSP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0020 — architecture_eng | L5 (Synthesize / complex_case)

- **EN Stem**: An energy utility discovers office laptops, visitor Wi-Fi, contractor VPN pools, and substation historian databases sit on a flat routable network allowing direct TCP connections across segments. How should the Lead Implementer redesign segmentation for Annex A 8.22 compliance?
- **ID Stem**: Utilitas energi menemukan laptop kantor, Wi-Fi tamu, VPN kontraktor, dan basis data historis gardu induk berada dalam jaringan datar yang memungkinkan koneksi TCP langsung antar segmen. Bagaimana Lead Implementer merancang ulang segmentasi guna memenuhi Lampiran A 8.22?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Zero Trust Architecture — Micro-Segmentation & Policy Enforcement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Isolate OT historians behind default-deny policy zones, brokered jump paths, and monitored egress. | **ID:** Isolasi historis OT di balik zona tolak-bawaan, jalur lompat terkelola, dan pengawasan keluar.
  - _Rationale EN_: Correct: Explicit trust zones, least-privilege east-west policies, and mediated access stop ransomware or contractor breaches from pivoting into substations.
  - _Rationale ID_: Benar: Zona kepercayaan tegas, aturan east-west terbatas, dan akses berperantara mencegah pergerakan lateral ke gardu induk.
- [   ] `opt_1`: **EN:** Rename the existing flat VLAN subnet to "OT-Protected" while keeping full inter-VLAN routing. | **ID:** Ubah nama subnet jaringan datar menjadi "OT-Protected" tanpa membatasi perutean antar-VLAN.
  - _Rationale EN_: Subnet labels do not block traffic flows or lateral movement when Layer 3 routing remains wide open.
  - _Rationale ID_: Label subnet tidak memblokir trafik maupun pergerakan lateral saat perutean Layer 3 tetap terbuka.
- [   ] `opt_2`: **EN:** Assign static IP addresses manually to office laptops instead of DHCP to confuse attackers. | **ID:** Tetapkan alamat IP statis manual pada laptop kantor alih-alih DHCP untuk membingungkan penyerang.
  - _Rationale EN_: Static addressing complicates inventory while leaving every host directly reachable across flat segments.
  - _Rationale ID_: Alamat statis menyulitkan inventaris namun membiarkan seluruh perangkat tetap dapat dijangkau langsung.
- [   ] `opt_3`: **EN:** Place substation historians directly on the public internet with basic password login. | **ID:** Tempatkan basis data historis gardu induk langsung di internet publik dengan kata sandi dasar.
  - _Rationale EN_: Exposing OT historians externally massively amplifies attack surface and violates defense-in-depth.
  - _Rationale ID_: Memaparkan historis OT ke internet publik memperluas permukaan serangan secara ekstrem.

- **Explanation (EN)**: Effective segmentation aligns zones to asset criticality and risk: isolate OT/crown-jewel servers from corporate and guest Wi-Fi, allow minimal brokered ports via policy enforcement points, inspect east-west flows, and verify rules through periodic connectivity testing.
- **Explanation (ID)**: Segmentasi efektif mengelompokkan zona menurut kekritisan aset: pisahkan server OT/inti dari jaringan kantor dan tamu, izinkan port minimum lewat titik penegakan kebijakan, dan pantau trafik antar zona.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0021 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: A telecom operator deploys customer-portal microservices every week yet tests security via a single annual penetration test. How should the Lead Implementer embed Annex A 8.25–8.29 secure development controls into the delivery pipeline?
- **ID Stem**: Operator telekomunikasi merilis layanan mikro portal pelanggan tiap pekan tetapi hanya menguji keamanan lewat uji penetrasi tahunan tunggal. Bagaimana Lead Implementer menyematkan kontrol pengembangan aman Lampiran A 8.25–8.29 ke dalam pipeline?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System & Services Acquisition — Secure Development Lifecycle | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Require developers to fix every low-severity cosmetic linter warning before emergency hotfixes. | **ID:** Wajibkan pengembang memperbaiki setiap peringatan gaya kode ringan sebelum hotfix darurat.
  - _Rationale EN_: Blocking urgent patches over low-risk noise drives teams to bypass CI security controls altogether.
  - _Rationale ID_: Menahan perbaikan darurat akibat peringatan ringan mendorong tim melewati kontrol keamanan CI.
- [KEY] `opt_1`: **EN:** Add design threat modeling, PR SAST/SCA scans, staging DAST, and critical release merge gates. | **ID:** Tambahkan pemodelan ancaman, SAST/SCA PR, DAST staging, dan gerbang blokir rilis.
  - _Rationale EN_: Correct: Risk-calibrated automated gates catch defects continuously at low cost while reserving annual pentests for complex logic validation.
  - _Rationale ID_: Benar: Gerbang otomatis berbasis risiko mendeteksi cacat sejak dini, sementara uji penetrasi fokus pada validasi logika kompleks.
- [   ] `opt_2`: **EN:** Cancel weekly deployments permanently and switch back to one monolithic annual software release. | **ID:** Hentikan rilis mingguan permanen dan kembali ke rilis monolitik tahunan tunggal.
  - _Rationale EN_: Slowing releases piles up unpatched bugs and destroys delivery agility without eliminating insecure code.
  - _Rationale ID_: Memperlambat rilis menumpuk bug yang belum tertambal dan menghilangkan kelincahan bisnis.
- [   ] `opt_3`: **EN:** Run SAST scans in silent weekly email reports that nobody is required to triage or resolve. | **ID:** Jalankan pemindaian SAST sebagai laporan surel mingguan tanpa kewajiban triase atau perbaikan.
  - _Rationale EN_: Unactioned alerts build backlog debt and leave exploitable vulnerabilities shipping continuously.
  - _Rationale ID_: Peringatan tanpa tindak lanjut menumpuk utang keamanan dan tetap meloloskan kerentanan ke produksi.

- **Explanation (EN)**: Embedding security in weekly CI/CD pipelines pairs design-phase threat modeling with fast, severity-gated SAST/SCA/secret scans on PRs, DAST in staging, and documented emergency exception rules—complemented by periodic manual pentesting.
- **Explanation (ID)**: Menanamkan keamanan pada pipeline CI/CD mingguan memadukan pemodelan ancaman saat desain dengan pemindaian SAST/SCA/rahasia cepat di PR, DAST di staging, serta jalur pengecualian darurat terdokumentasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0022 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: A government civil registry’s scoped server room draws a constant 36 kW IT load protected by an online UPS rated at 90% inverter efficiency. Its installed battery bank holds 30 kWh nominal energy with an 80% maximum allowable depth-of-discharge (DoD). If Annex A 7.11 policy mandates 45 minutes of battery ride-through before orderly shutdown, what is actual runtime?
- **ID Stem**: Ruang server pencatatan sipil pemerintah menarik beban TI stabil 36 kW yang dilindungi UPS daring berefisiensi inverter 90%. Bank baterai terpasang berkapasitas nominal 30 kWh dengan batas kedalaman pengosongan (DoD) 80%. Bila kebijakan Lampiran A 7.11 mewajibkan 45 menit daya cadangan sebelum pemadaman teratur, berapa waktu operasi aktualnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Physical & Environmental Protection — Supporting Utilities (UPS) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 40 minutes actual runtime; falls 5 minutes short of the 45-minute requirement. | **ID:** Waktu operasi aktual 40 menit; kurang 5 menit dari syarat 45 menit.
  - _Rationale EN_: Dividing usable 24 kWh by 36 kW AC load ignores the 10% UPS inverter conversion loss.
  - _Rationale ID_: Membagi 24 kWh terpakai dengan beban AC 36 kW melewatkan rugi konversi inverter UPS 10%.
- [   ] `opt_1`: **EN:** 50 minutes actual runtime; exceeds the ride-through requirement by 5 minutes. | **ID:** Waktu operasi aktual 50 menit; melampaui syarat sebesar 5 menit.
  - _Rationale EN_: Using 30 kWh ÷ 36 kW skips both battery DoD limits and inverter efficiency losses.
  - _Rationale ID_: Menghitung 30 kWh ÷ 36 kW mengabaikan batas DoD maupun rugi efisiensi inverter.
- [KEY] `opt_2`: **EN:** 36 minutes actual runtime; falls 9 minutes short of the 45-minute requirement. | **ID:** Waktu operasi aktual 36 menit; kurang 9 menit dari syarat 45 menit.
  - _Rationale EN_: Correct: Usable = 30×0.80 = 24 kWh; DC draw = 36÷0.90 = 40 kW; runtime = (24÷40)×60 = 36 min, short by 9 min.
  - _Rationale ID_: Benar: Energi terpakai = 30×0,80 = 24 kWh; tarikan DC = 36÷0,90 = 40 kW; durasi = (24÷40)×60 = 36 menit, kurang 9 menit.
- [   ] `opt_3`: **EN:** 45 minutes actual runtime; meets the ride-through requirement with zero margin. | **ID:** Waktu operasi aktual 45 menit; tepat memenuhi syarat tanpa cadangan sisa.
  - _Rationale EN_: Dividing full 30 kWh nominal capacity by 40 kW ignores the 80% DoD battery-health ceiling.
  - _Rationale ID_: Membagi 30 kWh nominal penuh dengan 40 kW mengabaikan batas DoD 80% demi kesehatan baterai.

- **Explanation (EN)**: Usable battery energy = 30 kWh × 0.80 = 24 kWh. Required DC draw = 36 kW / 0.90 = 40 kW. Runtime = (24 / 40) × 60 = 36 minutes, which is 9 minutes short of the 45-minute ride-through policy.
- **Explanation (ID)**: Energi baterai terpakai = 30 × 0,80 = 24 kWh. Tarikan DC = 36 / 0,90 = 40 kW. Durasi = (24 / 40) × 60 = 36 menit, tertinggal 9 menit dari syarat 45 menit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0023 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Clinic administrators at a healthcare chain refuse to purge seven-year-old diagnostic intake forms past statutory retention because Legal worries active malpractice disputes might need archived copies. Which automated workflow satisfies Annex A 8.10 cleanly?
- **ID Stem**: Admin klinik di jaringan kesehatan menolak menghapus formulir diagnosis berumur tujuh tahun yang telah melewati masa retensi karena bagian Hukum khawatir sengketa malapraktik aktif masih memerlukan arsip. Alur kerja otomatis mana yang memenuhi Lampiran A 8.10 dengan tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Media Sanitization & Cryptographic Erasure Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Retain every patient record indefinitely across all servers and delete the retention policy. | **ID:** Simpan seluruh rekam pasien tanpa batas waktu di semua server dan hapus kebijakan retensi.
  - _Rationale EN_: Indefinite storage magnifies breach blast radius and violates statutory data-minimization duties.
  - _Rationale ID_: Penyimpanan tanpa batas memperluas dampak kebocoran dan melanggar prinsip minimasi data.
- [   ] `opt_1`: **EN:** Run unlogged batch scripts deleting entire backup vaults without notifying Legal or Privacy. | **ID:** Jalankan skrip hapus massal tanpa log atas seluruh cadangan tanpa memberi tahu Hukum atau Privasi.
  - _Rationale EN_: Blind deletion risks spoliation of evidence during active legal proceedings and destroys operational recovery.
  - _Rationale ID_: Penghapusan membabi buta berisiko memusnahkan barang bukti sengketa aktif dan merusak pemulihan operasi.
- [   ] `opt_2`: **EN:** Transfer expired patient archives to an administrator’s personal external drive for safekeeping. | **ID:** Pindahkan arsip pasien kedaluwarsa ke hard drive pribadi administrator agar tetap aman.
  - _Rationale EN_: Copying regulated medical records onto unmanaged personal media creates severe breach exposure.
  - _Rationale ID_: Menyalin rekam medis ke media pribadi tak terkelola menciptakan paparan kebocoran serius.
- [KEY] `opt_3`: **EN:** Automate purge checks against legal-hold flags and log signed deletion proof. | **ID:** Otomatiskan cek penanda legal hold dan catat bukti penghapusan bertanda tangan.
  - _Rationale EN_: Correct: Gating erasure on active legal holds balances minimization compliance with litigation preservation while generating auditable proof.
  - _Rationale ID_: Benar: Mengaitkan penghapusan dengan status legal hold menyeimbangkan minimasi data dan kewajiban sengketa sambil menghasilkan bukti audit.

- **Explanation (EN)**: Implementing Annex A 8.10 (new in 2022) links retention schedules to automated deletion workflows: classify expiry dates, verify legal/regulatory hold flags, wipe primary and replica/backup lifecycles (via crypto-erasure or approved sanitization), and retain a metadata certificate proving deletion.
- **Explanation (ID)**: Penerapan Lampiran A 8.10 (baru di 2022) menghubungkan jadwal retensi dengan penghapusan otomatis: periksa batas waktu, validasi legal hold, hapus di sistem utama maupun salinan, dan simpan sertifikat metadata pemusnahan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0024 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Rolling out Annex A 8.23 web filtering across a university network blocks phishing and command-and-control domains for 8,000 users, yet cybersecurity faculty object that the filter interrupts malware-analysis courses. How should the Lead Implementer resolve this?
- **ID Stem**: Penerapan filter web Lampiran A 8.23 di jaringan universitas berhasil memblokir domain phishing dan C2 bagi 8.000 pengguna, namun dosen keamanan siber mengeluhkan gangguan terhadap praktikum analisis malware. Bagaimana Lead Implementer menyelesaikannya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Egress Policy Enforcement & Segmented Access Paths | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Keep campus filtering active and route approved lab traffic through an isolated sandbox zone. | **ID:** Pertahankan filter kampus dan arahkan trafik praktikum yang disetujui ke zona sandbox terisolasi.
  - _Rationale EN_: Correct: Isolating sanctioned research behind documented approvals protects campus endpoints without obstructing legitimate academic teaching.
  - _Rationale ID_: Benar: Mengisolasi riset resmi dengan persetujuan terdokumentasi melindungi jaringan kampus tanpa menghambat perkuliahan.
- [   ] `opt_1`: **EN:** Disable DNS threat-feed blocking campus-wide whenever the cybersecurity department schedules class. | **ID:** Matikan pemblokiran DNS ancaman di seluruh kampus setiap kali jurusan keamanan siber membuka kelas.
  - _Rationale EN_: Dropping protection for all 8,000 users creates wide phishing exposure across unrelated departments.
  - _Rationale ID_: Mematikan proteksi bagi 8.000 pengguna memaparkan seluruh fakultas lain terhadap serangan phishing.
- [   ] `opt_2`: **EN:** Instruct students to connect personal cellular hotspots directly to university admin VLANs. | **ID:** Arahkan mahasiswa menyambungkan hotspot seluler pribadi langsung ke VLAN admin universitas.
  - _Rationale EN_: Bridging unmanaged hotspots onto administrative networks bypasses monitoring and introduces lateral risks.
  - _Rationale ID_: Menghubungkan hotspot pribadi ke jaringan admin melewati pengawasan dan membuka risiko pergerakan lateral.
- [   ] `opt_3`: **EN:** Remove newly registered domain categories permanently from the campus firewall filter list. | **ID:** Hapus permanen kategori domain baru terdaftar dari daftar filter firewall kampus.
  - _Rationale EN_: Newly registered domains host a disproportionate share of fast-flux phishing and malware callbacks.
  - _Rationale ID_: Domain baru terdaftar sering dipakai untuk kampanye phishing dan komunikasi malware aktif.

- **Explanation (EN)**: Effective web filtering (new in ISO/IEC 27001:2022 Annex A 8.23) pairs default enterprise blocking of malicious/newly registered domains and DNS tunneling with a lightweight, logged exception process routing legitimate research into segregated, non-routable sandbox VLANs.
- **Explanation (ID)**: Filter web efektif (baru di Lampiran A 8.23 edisi 2022) memadukan blokir bawaan domain berbahaya dengan mekanisme pengecualian tercatat menuju VLAN sandbox terisolasi bagi kebutuhan riset sah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0025 — architecture_eng | L5 (Evaluate / expert_judgment)

- **EN Stem**: An aviation vendor outsources a flight-manifest web module to an external coding agency. Before signing delivery acceptance under Annex A 8.30, the agency refuses to provide third-party library inventories or allow independent penetration testing, citing "trade secrets." What should the Lead Implementer advise?
- **ID Stem**: Vendor penerbangan mengalihdayakan modul web manifes penerbangan ke agensi pemrograman eksternal. Sebelum serah terima Lampiran A 8.30, agensi menolak memberi daftar pustaka pihak ketiga atau mengizinkan uji penetrasi independen dengan alasan "rahasia dagang." Apa saran Lead Implementer?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Supply Chain & External Developer Security Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Defer all security scans until twelve months post-launch during the next warranty renewal. | **ID:** Tunda seluruh pemindaian keamanan hingga dua belas bulan pascarilis saat perpanjangan garansi.
  - _Rationale EN_: Operating unverified aviation software for a year exposes critical manifest integrity before defects are even discovered.
  - _Rationale ID_: Menjalankan perangkat lunak penerbangan tanpa uji selama setahun memaparkan integritas manifes sebelum cacat terdeteksi.
- [KEY] `opt_1`: **EN:** Require an SBOM, independent pre-cutover security test fixes, and IP escrow. | **ID:** Wajibkan SBOM, perbaikan uji keamanan independen, dan escrow kode sebelum rilis.
  - _Rationale EN_: Correct: Independent verification and component transparency mitigate hidden supply-chain vulnerabilities without exposing proprietary business logic to competitors.
  - _Rationale ID_: Benar: Verifikasi independen dan transparansi komponen menekan kerentanan rantai pasok tersembunyi tanpa membocorkan logika bisnis ke pesaing.
- [   ] `opt_2`: **EN:** Accept the delivery immediately after verifying the login screen renders smoothly on staging. | **ID:** Terima hasil serah terima segera setelah memastikan halaman login tampil lancar di staging.
  - _Rationale EN_: UI smoke checks uncover none of the injection, auth bypass, or vulnerable library risks inside custom code.
  - _Rationale ID_: Uji tampilan awal tidak mengungkap cacat injeksi, celah autentikasi, maupun pustaka rentan di balik layar.
- [   ] `opt_3`: **EN:** Publish the agency’s entire proprietary codebase publicly online to solicit community reviews. | **ID:** Publikasikan seluruh kode sumber agensi ke internet umum guna meminta ulasan komunitas.
  - _Rationale EN_: Unilaterally publishing contracted code breaches confidentiality and hands adversaries exploit blueprints.
  - _Rationale ID_: Mempublikasikan kode kontraktor melanggar kerahasiaan dan memudahkan penyerang mencari celah.

- **Explanation (EN)**: Under Annex A 8.30, outsourced software must clear the same security bar as internal code: secure coding requirements in contracts, SBOM/dependency disclosures, independent acceptance testing (with NDA if needed), remediation of critical flaws, and escrow/licensing clarity.
- **Explanation (ID)**: Berdasarkan Lampiran A 8.30, perangkat lunak alih daya wajib memenuhi standar keamanan setara internal: klausul kode aman, pengungkapan SBOM, uji penerimaan independen, perbaikan celah kritis, dan kejelasan escrow.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0026 — architecture_eng | L5 (Synthesize / complex_case)

- **EN Stem**: A manufacturing group’s new Security Architecture Review Board requires six-week manual sign-offs for every code change—including typo fixes—causing product squads to spin up shadow cloud accounts to hit launch dates. How should the Lead Implementer redesign the review board?
- **ID Stem**: Dewan Tinjauan Arsitektur Keamanan baru di grup manufaktur mewajibkan persetujuan manual enam pekan bagi setiap perubahan kode—termasuk koreksi salah ketik—sehingga tim produk membuat akun cloud bayangan demi mengejar tenggat. Bagaimana Lead Implementer merancang ulang dewan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Enterprise Architecture Guardrails & Design Integration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Extend the board’s manual waiting window to ten weeks so reviewers inspect every commit line. | **ID:** Perpanjang waktu tunggu manual dewan menjadi sepuluh pekan agar tiap baris kode diperiksa.
  - _Rationale EN_: Longer bottlenecks intensify shadow IT evasion and fail to scale across modern engineering velocity.
  - _Rationale ID_: Hambatan lebih lama memperparah penghindaran shadow IT dan gagal mengimbangi kecepatan rekayasa.
- [   ] `opt_1`: **EN:** Mandate board attendance from every warehouse supervisor before granting cloud sandbox access. | **ID:** Wajibkan kehadiran seluruh pengawas gudang dalam rapat dewan sebelum akses sandbox cloud diberikan.
  - _Rationale EN_: Irrelevant approvers add calendar friction without contributing technical architecture judgment.
  - _Rationale ID_: Penyetuju yang tidak relevan menambah hambatan jadwal tanpa memberi pertimbangan arsitektur teknis.
- [KEY] `opt_2`: **EN:** Apply risk-tiered triggers, pre-approved patterns, automated checks, and 5-day SLAs for reviews. | **ID:** Terapkan pemicu berbasis risiko, pola pra-setuju, cek otomatis, dan SLA tinjauan 5 hari.
  - _Rationale EN_: Correct: Risk-proportionate intake reserves expert architect reviews for material trust-boundary changes while unblocking routine releases via paved paths.
  - _Rationale ID_: Benar: Penyaringan proporsional memfokuskan arsitek ahli pada perubahan batas kepercayaan penting sekaligus mempercepat rilis rutin.
- [   ] `opt_3`: **EN:** Abolish architecture reviews completely and rely solely on annual external audit discoveries. | **ID:** Hapus seluruh tinjauan arsitektur dan bergantung semata pada temuan audit eksternal tahunan.
  - _Rationale EN_: Removing upfront design review bakes structural security flaws into production that are expensive to retrofit.
  - _Rationale ID_: Menghapus tinjauan desain awal menanamkan cacat struktural yang mahal diperbaiki setelah rilis.

- **Explanation (EN)**: A practical security-by-design board uses intake triage: low-risk changes pass automatically via hardened IaC patterns, whereas high-impact changes (new APIs, sensitive data, IAM/network shifts, AI/cloud vendors) trigger a time-boxed architecture review producing documented guardrails or signed risk acceptances.
- **Explanation (ID)**: Dewan arsitektur keamanan yang efektif memakai triase berbasis risiko: perubahan kecil lolos otomatis lewat pola teruji, sedangkan perubahan berdampak besar memicu tinjauan berbatas waktu dengan panduan kontrol jelas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0027 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Internal HR audits at a regional bank uncover 140 employees retaining legacy teller permissions years after rotating into corporate treasury or marketing roles. Which IAM operating model best resolves this Annex A 5.18 access-creep defect?
- **ID Stem**: Audit SDM internal di bank regional menemukan 140 pegawai masih memegang hak akses teller lama bertahun-tahun setelah berpindah ke tresuri korporat atau pemasaran. Model operasi IAM mana yang paling tepat menyelesaikan penumpukan akses Lampiran A 5.18 ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Account Management & Periodic Reviews | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Print annual user-permission spreadsheets and ask IT helpdesk clerks to archive them unread. | **ID:** Cetak spreadsheet hak akses tahunan lalu minta staf helpdesk mengarsipkannya tanpa ditinjau.
  - _Rationale EN_: Unreviewed paper lists generate zero entitlement cleanup and fail to demonstrate effective access control.
  - _Rationale ID_: Daftar cetak tanpa peninjauan tidak membersihkan akses berlebih dan gagal membuktikan keefektifan kontrol.
- [   ] `opt_1`: **EN:** Approve blanket dual-department permissions permanently for rotated staff to avoid ticket spikes. | **ID:** Setujui hak akses ganda antar departemen secara permanen bagi pegawai mutasi agar tiket tidak menumpuk.
  - _Rationale EN_: Leaving cumulative rights active multiplies fraud risk and undermines least-privilege separation.
  - _Rationale ID_: Membiarkan hak kumulatif aktif memperbesar risiko kecurangan dan melanggar prinsip hak akses minimum.
- [   ] `opt_2`: **EN:** Disable employee accounts on Fridays and re-grant every prior group on Monday mornings. | **ID:** Nonaktifkan akun pegawai tiap Jumat lalu berikan kembali seluruh grup lama pada Senin pagi.
  - _Rationale EN_: Mechanically restoring old permissions preserves the exact toxic entitlement drift being audited.
  - _Rationale ID_: Mengembalikan seluruh grup lama secara mekanis tetap memelihara penumpukan akses yang bermasalah.
- [KEY] `opt_3`: **EN:** Link HR mover events to automatic revocation and enforce quarterly manager recertification SLAs. | **ID:** Hubungkan mutasi SDM ke pencabutan otomatis dan terapkan SLA resertifikasi manajer kuartalan.
  - _Rationale EN_: Correct: Event-driven deprovisioning stops mover accumulation at the source, while periodic reviews catch residual exceptions cleanly.
  - _Rationale ID_: Benar: Pencabutan berbasis kejadian SDM menghentikan akumulasi akses sejak awal, sementara tinjauan berkala menutup sisa pengecualian.

- **Explanation (EN)**: Preventing privilege creep requires coupling authoritative HR status feeds (hire, transfer, termination) to automated role updates, backed by time-bound quarterly recertification where managers confirm or revoke access—auto-revoking unreviewed items past SLA.
- **Explanation (ID)**: Mencegah penumpukan hak akses membutuhkan integrasi data status SDM (masuk, pindah, keluar) ke pembaruan peran otomatis, dilengkapi resertifikasi kuartalan ber-SLA tegas dengan pencabutan otomatis bila tak ditinjau.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0028 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Network engineers at a telecom operator share a single static root password listed in an internal wiki to configure 80 core routing nodes. Which PAM deployment pattern eliminates shared-credential risk while preserving emergency operations?
- **ID Stem**: Insinyur jaringan operator telekomunikasi berbagi satu kata sandi root statis di wiki internal untuk mengonfigurasi 80 node perutean inti. Pola penerapan PAM mana yang menghilangkan risiko kredensial bersama sekaligus menjaga operasi darurat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Privileged Session Brokering & Dynamic Access Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Vault root accounts behind MFA bastions with JIT access and full session log recording. | **ID:** Simpan akun root di bastion ber-MFA dengan elevasi JIT dan rekaman sesi lengkap.
  - _Rationale EN_: Correct: Individualized check-out, ephemeral elevation, and audited bastion sessions establish accountability and eliminate wiki secrets.
  - _Rationale ID_: Benar: Peminjaman individual, elevasi sementara, dan rekaman sesi bastion menjamin akuntabilitas serta menghapus rahasia di wiki.
- [   ] `opt_1`: **EN:** Move the shared root password from the wiki into a password-protected chat channel. | **ID:** Pindahkan kata sandi root bersama dari wiki ke saluran obrolan tim berkode sandi.
  - _Rationale EN_: Shared chat secrets still lack individual attribution, automatic rotation, and session auditing.
  - _Rationale ID_: Rahasia bersama di obrolan tetap tanpa atribusi individu, rotasi otomatis, maupun audit sesi.
- [   ] `opt_2`: **EN:** Lengthen the shared static root password to 30 characters and rotate it every three years. | **ID:** Perpanjang kata sandi root statis bersama menjadi 30 karakter dan rotasi tiap tiga tahun.
  - _Rationale EN_: Infrequent manual rotation leaves departing staff holding valid core-router root access for years.
  - _Rationale ID_: Rotasi manual yang jarang membiarkan mantan pegawai tetap memegang akses root router inti selama bertahun-tahun.
- [   ] `opt_3`: **EN:** Revoke all emergency router maintenance access until daytime committee approval convenes. | **ID:** Cabut seluruh jalur pemeliharaan darurat router sampai rapat komite siang hari bersidang.
  - _Rationale EN_: Blocking rapid outage recovery undermines availability; PAM solves this via logged break-glass workflows.
  - _Rationale ID_: Menghambat pemulihan gangguan merusak ketersediaan; PAM menyediakannya lewat jalur darurat tercatat.

- **Explanation (EN)**: Deploying PAM replaces static shared roots with named identity authentication, automatic password rotation post-session, time-limited JIT elevation, recorded bastion access, and sealed break-glass procedures for P1 outages.
- **Explanation (ID)**: Penerapan PAM mengganti akun root statis bersama dengan autentikasi individu, rotasi kata sandi otomatis pascasesi, elevasi JIT berbatas waktu, rekaman bastion, dan prosedur darurat tersegel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0029 — iam_network | L2 (Apply / conceptual)

- **EN Stem**: Following a wave of adversary-in-the-middle phishing across peer startups, a B2B SaaS Lead Implementer upgrades cloud admins and finance approvers away from SMS OTP codes. Which authentication rollout directly mitigates credential-relay attacks?
- **ID Stem**: Menyusul gelombang phishing adversary-in-the-middle pada startup sejenis, Lead Implementer SaaS B2B meningkatkan autentikasi admin cloud dan penyetuju keuangan dari SMS OTP. Penerapan mana yang langsung menangkal serangan relay kredensial?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Strong Device & Identity Authentication Foundations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add three personal security questions such as hometown and first car alongside SMS codes. | **ID:** Tambahkan tiga pertanyaan keamanan pribadi seperti kota asal dan mobil pertama bersama kode SMS.
  - _Rationale EN_: Knowledge questions are easily mined from social media and offer weak resistance against targeted relays.
  - _Rationale ID_: Pertanyaan pribadi mudah digali dari media sosial dan lemah menghadapi serangan terarah.
- [KEY] `opt_1`: **EN:** Mandate FIDO2/WebAuthn security keys or device passkeys with dual registered backup tokens. | **ID:** Wajibkan kunci FIDO2/WebAuthn atau passkey perangkat disertai dua token cadangan terdaftar.
  - _Rationale EN_: Correct: Origin-bound cryptographic challenges cannot be replayed on spoofed domains, while backup tokens prevent lockouts.
  - _Rationale ID_: Benar: Tantangan kriptografi terikat origin tidak dapat diputar ulang pada domain palsu, dan token cadangan mencegah penguncian akun.
- [   ] `opt_2`: **EN:** Keep SMS OTP while doubling the password length requirement from 10 to 20 characters. | **ID:** Pertahankan SMS OTP sambil menggandakan panjang minimum kata sandi dari 10 menjadi 20 karakter.
  - _Rationale EN_: Longer passwords remain equally captured by reverse-proxy phishing kits and do not stop SIM swaps.
  - _Rationale ID_: Kata sandi panjang tetap tertangkap proxy phishing dan tidak menghalangi pembajakan kartu SIM.
- [   ] `opt_3`: **EN:** Switch admins from SMS OTP to emailed magic links forwarded through shared inbox aliases. | **ID:** Alihkan admin dari SMS OTP ke tautan masuk surel yang diteruskan melalui alias kotak bersama.
  - _Rationale EN_: Shared email magic links bypass individual MFA possession and expand blast radius if mail is breached.
  - _Rationale ID_: Tautan masuk lewat kotak surel bersama menghapus faktor kepemilikan individu dan memperluas dampak kompromi.

- **Explanation (EN)**: Unlike SMS OTP or push prompts vulnerable to SIM-swap and MFA fatigue, FIDO2/WebAuthn hardware tokens and synced/device-bound passkeys cryptographically bind authentication to the genuine relying-party origin. Pair primary keys with a second stored backup token plus verified recovery.
- **Explanation (ID)**: Berbeda dari SMS OTP atau notifikasi push yang rentan pembajakan, FIDO2/WebAuthn dan passkey mengikat autentikasi secara kriptografis pada domain sah, disertai token cadangan guna mencegah penguncian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0030 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: At a pharmaceutical plant, temporary formulation contractors enter R&D labs before signing confidentiality agreements, and resigned scientists routinely mail back lab badges two weeks post-exit. Which workflow integrates Annex A 6.1–6.5 controls cleanly?
- **ID Stem**: Di pabrik farmasi, kontraktor formulasi sementara masuk laboratorium R&D sebelum menandatangani perjanjian kerahasiaan, dan ilmuwan yang mengundurkan diri baru mengembalikan lencana dua pekan setelah keluar. Alur kerja mana yang mengintegrasikan kontrol Lampiran A 6.1–6.5 secara tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern & Protect — Workforce Security Lifecycle | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Apply background checks to permanent receptionists while exempting external R&D formula specialists. | **ID:** Lakukan cek latar belakang pada resepsionis tetap sambil mengecualikan spesialis formula R&D eksternal.
  - _Rationale EN_: Exempting high-access contractors inverts risk-proportionate screening principles.
  - _Rationale ID_: Mengecualikan kontraktor berakses tinggi membalikkan prinsip penyaringan berbasis risiko.
- [   ] `opt_1`: **EN:** Trust departing staff to delete corporate formulation spreadsheets voluntarily from personal laptops. | **ID:** Percayakan staf yang keluar menghapus sendiri spreadsheet formulasi dari laptop pribadi mereka.
  - _Rationale EN_: Unverified self-attestation fails to recover proprietary assets or fulfill exit verification duties.
  - _Rationale ID_: Pernyataan sepihak tanpa verifikasi gagal memastikan pengembalian aset rahasia perusahaan.
- [KEY] `opt_2`: **EN:** Gate onboarding on tiered screening and NDA signature; run day-zero badge and account cutoffs. | **ID:** Syaratkan penyaringan bertingkat dan NDA sebelum masuk; cabut lencana serta akun pada hari keluar.
  - _Rationale EN_: Correct: Blocking activation until legal/HR prerequisites clear and synchronizing exit cutoffs closes insider exposure windows.
  - _Rationale ID_: Benar: Menahan aktivasi hingga syarat hukum/SDM tuntas serta menyinkronkan pencabutan saat keluar menutup celah ancaman dalam.
- [   ] `opt_3`: **EN:** Collect signed NDAs once a year during annual employee holiday appreciation lunches. | **ID:** Kumpulkan tanda tangan NDA setahun sekali saat acara makan siang tahunan perusahaan.
  - _Rationale EN_: Delayed annual collection leaves short-term contractors leaving with trade secrets unsigned.
  - _Rationale ID_: Penandatanganan tahunan membiarkan kontraktor jangka pendek keluar membawa rahasia dagang tanpa ikatan hukum.

- **Explanation (EN)**: People controls (Annex A 6.1–6.5) require HR, Legal, Facilities, and IT to share workflow gates: risk-tiered verification before start date, NDAs explicitly surviving termination, and immediate coordinated badge/SSO/asset retrieval on the final working day.
- **Explanation (ID)**: Kontrol SDM (Lampiran A 6.1–6.5) menyatukan gerbang SDM, Hukum, Fasilitas, dan TI: verifikasi proporsional sebelum mulai, NDA yang tetap berlaku pascakeluar, serta penarikan lencana dan akses pada hari kerja terakhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0031 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: Claims adjusters at a digital insurer work regularly from public cafés and home desks using corporate laptops, but no remote-work policy defines device protections or public-space conduct. Which baseline package satisfies Annex A 6.7?
- **ID Stem**: Petugas klaim asuransi digital rutin bekerja dari kafe umum dan rumah memakai laptop kantor tanpa kebijakan kerja jarak jauh mengenai perlindungan perangkat. Paket dasar mana yang memenuhi Lampiran A 6.7?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: Remote Endpoint Posture & Encrypted Transport | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Forbid employees from installing OS security patches outside the head-office subnet. | **ID:** Larang pegawai memasang pembaruan keamanan OS saat berada di luar subnet kantor pusat.
  - _Rationale EN_: Blocking remote patching leaves traveling laptops exposed to known exploits for extended periods.
  - _Rationale ID_: Menghalangi penambalan jarak jauh membiarkan laptop rentan terhadap eksploitasi terbuka.
- [   ] `opt_1`: **EN:** Prohibit laptop screen locking so remote managers can inspect idle claims queues instantly. | **ID:** Matikan kunci layar otomatis laptop agar manajer dapat memantau antrean klaim sewaktu-waktu.
  - _Rationale EN_: Unlocked unattended laptops expose active policyholder records to physical tampering and theft.
  - _Rationale ID_: Laptop tak terkunci memaparkan data pemegang polis aktif pada akses fisik ilegal.
- [   ] `opt_2`: **EN:** Rely strictly on free public café Wi-Fi terms of service to guarantee confidentiality. | **ID:** Bergantung semata pada syarat layanan Wi-Fi kafe publik demi menjamin kerahasiaan data.
  - _Rationale EN_: Public hotspot terms confer no encryption or adversarial protection against local traffic capture.
  - _Rationale ID_: Ketentuan Wi-Fi publik tidak menyediakan enkripsi maupun perlindungan terhadap penyadapan lokal.
- [KEY] `opt_3`: **EN:** Require disk encryption, active EDR, encrypted tunnel, screen-lock, and privacy filters. | **ID:** Wajibkan enkripsi disk penuh, EDR aktif, terowongan aman, kunci layar, dan filter.
  - _Rationale EN_: Correct: Layered endpoint, transport, and visual safeguards address theft, eavesdropping, and shoulder-surfing in uncontrolled spaces.
  - _Rationale ID_: Benar: Perlindungan berlapis perangkat, jalur transmisi, dan visual menangkal pencurian, penyadapan, serta intipan layar.

- **Explanation (EN)**: Remote working (Annex A 6.7) extends ISMS protection outside corporate walls via disk encryption, MDM/EDR posture enforcement, encrypted remote connectivity, auto-lock timeouts, privacy screens, home Wi-Fi guidance, and safe paper handling rules.
- **Explanation (ID)**: Kerja jarak jauh (Lampiran A 6.7) memperluas perlindungan ke luar kantor melalui enkripsi disk, kepatuhan EDR/MDM, koneksi terenkripsi, kunci otomatis, filter privasi layar, dan panduan keamanan jaringan rumah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0032 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Operations staff at a fintech clearinghouse exchange nightly partner settlement CSV files using legacy plaintext FTP and password-protected ZIP emails. Which transfer gateway architecture remediates this Annex A 5.14 exposure?
- **ID Stem**: Staf operasi lembaga kliring fintech bertukar berkas CSV penyelesaian malam dengan mitra lewat FTP teks biasa dan lampiran ZIP surel. Arsitektur gateway transfer mana yang menuntaskan paparan Lampiran A 5.14 ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: TLS 1.3 Transport Protection & Message Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Decommission FTP and deploy key-based SFTP or signed AS2 over TLS 1.3 with integrity logs. | **ID:** Hentikan FTP lalu terapkan SFTP berbasis kunci atau AS2 bertanda tangan di atas TLS 1.3 berlog.
  - _Rationale EN_: Correct: Modern managed transfer protocols deliver encryption in transit, strong peer authentication, checksum integrity, and auditable delivery receipts.
  - _Rationale ID_: Benar: Protokol transfer modern menjamin enkripsi transit, autentikasi kuat, verifikasi integritas, dan bukti kirim teraudit.
- [   ] `opt_1`: **EN:** Continue plaintext FTP while asking partners to rename settlement CSV files as generic notes. | **ID:** Lanjutkan FTP teks biasa sambil meminta mitra mengganti nama berkas CSV menjadi catatan umum.
  - _Rationale EN_: Renaming payloads hides nothing from packet sniffers and leaves credentials transmitted in clear text.
  - _Rationale ID_: Mengganti nama berkas tidak menyembunyikan isi maupun kredensial dari penyadapan paket jaringan.
- [   ] `opt_2`: **EN:** Email ZIP passwords inside the very same message thread immediately below the attachment. | **ID:** Kirim kata sandi berkas ZIP pada utas surel yang sama tepat di bawah lampiran berkas.
  - _Rationale EN_: Bundling keys with encrypted payloads neutralizes protection the moment a mailbox is intercepted.
  - _Rationale ID_: Menyatukan kata sandi dengan berkas terenkripsi menghilangkan proteksi bila kotak surat disadap.
- [   ] `opt_3`: **EN:** Upload daily settlement CSVs to anonymous public link-sharing sites expiring after thirty days. | **ID:** Unggah CSV penyelesaian harian ke situs berbagi tautan publik anonim yang aktif tiga puluh hari.
  - _Rationale EN_: Unauthenticated public storage violates partner confidentiality and leaves records indexed or leaked.
  - _Rationale ID_: Layanan publik tanpa autentikasi melanggar kerahasiaan mitra dan rawan terakses pihak luar.

- **Explanation (EN)**: Secure electronic transfer relies on retired plaintext services replaced by managed SFTP (SSH keys), mTLS APIs, or AS2 with signed MDN receipts—capturing transfer logs, checksums, and access boundaries automatically.
- **Explanation (ID)**: Transfer elektronik aman mengganti layanan teks biasa dengan SFTP berkunci SSH, API mTLS, atau AS2 bertanda tangan beserta bukti kirim, checksum integritas, dan pencatatan otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0033 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: During ISMS implementation at an energy utility, the Lead Implementer discovers the asset spreadsheet was last updated 14 months ago, omits cloud VMs created during migrations, and leaves owner cells blank. Why does this undermine risk management?
- **ID Stem**: Selama implementasi ISMS di utilitas energi, Lead Implementer mendapati spreadsheet aset terakhir diperbarui 14 bulan lalu, melewatkan VM cloud hasil migrasi, dan mengosongkan kolom pemilik. Mengapa kondisi ini melemahkan manajemen risiko?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Identify — Asset Management & Owner Assignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assigning asset ownership to retired former managers satisfies continuity rules permanently. | **ID:** Menetapkan kepemilikan aset kepada mantan manajer yang pensiun memenuhi aturan kontinuitas.
  - _Rationale EN_: Departed owners cannot approve access changes, accept residual risk, or verify backup tests.
  - _Rationale ID_: Pemilik yang sudah keluar tidak dapat menyetujui akses, menerima risiko, atau memverifikasi uji cadangan.
- [KEY] `opt_1`: **EN:** Uninventoried, ownerless assets cannot be classified, patched, scoped, or assigned risk owners. | **ID:** Aset tak tercatat tanpa pemilik gagal diklasifikasi, ditambal, dilingkup, atau dijaga.
  - _Rationale EN_: Correct: Risk assessment, patching SLAs, and SoA scoping depend on accurate asset discovery reconciled to designated business owners.
  - _Rationale ID_: Benar: Penilaian risiko, SLA penambalan, dan ruang lingkup SoA bergantung pada inventaris akurat dengan pemilik bisnis jelas.
- [   ] `opt_2`: **EN:** Static annual spreadsheets are valid forever provided finance keeps hardware depreciation receipts. | **ID:** Spreadsheet tahunan statis selalu valid selama bagian keuangan menyimpan kuitansi penyusutan perangkat.
  - _Rationale EN_: Financial ledgers omit virtual cloud services, SaaS repos, datasets, and operational security owners.
  - _Rationale ID_: Buku besar keuangan melewatkan layanan cloud virtual, repositori SaaS, data, dan pemilik keamanan.
- [   ] `opt_3`: **EN:** Cloud virtual machines created temporarily never count as information assets inside an ISMS. | **ID:** Mesin virtual cloud sementara tidak pernah dianggap sebagai aset informasi di dalam ISMS.
  - _Rationale EN_: Ephemeral cloud hosts processing scoped data carry real attack surfaces and require discovery tagging.
  - _Rationale ID_: Host cloud sementara yang mengolah data lingkup memiliki permukaan serangan nyata dan wajib tercatat.

- **Explanation (EN)**: An accurate asset inventory (Annex A 5.9) integrates automated endpoint/cloud discovery with a CMDB that enforces mandatory tags: asset type, classification tier, active lifecycle state, environment, and a current named owner.
- **Explanation (ID)**: Inventaris aset akurat (Lampiran A 5.9) memadukan penemuan otomatis endpoint/cloud ke CMDB dengan atribut wajib: tipe aset, klasifikasi, status siklus hidup, lingkungan, dan pemilik bernama aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0034 — iam_network | L5 (Evaluate / complex_case)

- **EN Stem**: At remote branch offices of a government land registry staffed by just two clerks, one clerk sometimes edits citizen title records and approves final issuance during coworker leave. How should the Lead Implementer design an enforceable Annex A 5.3 Segregation of Duties control?
- **ID Stem**: Di kantor cabang terpencil badan pertanahan pemerintah yang hanya memiliki dua petugas, satu petugas terkadang menyunting data sertifikat sekaligus menyetujui penerbitan saat rekannya cuti. Bagaimana Lead Implementer merancang kontrol Pemisahan Tugas Lampiran A 5.3 yang dapat ditegakkan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Separation of Duties & Compensating Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete edit-history logs on remote branches to preserve local database disk capacity. | **ID:** Hapus log riwayat penyuntingan di cabang terpencil demi menghemat kapasitas penyimpanan lokal.
  - _Rationale EN_: Removing audit trails eliminates the sole detective safeguard verifying legitimate record changes.
  - _Rationale ID_: Menghapus jejak audit melenyapkan satu-satunya pengaman detektif atas perubahan data sah.
- [   ] `opt_1`: **EN:** Leave the conflict undocumented because small offices receive automatic Annex A exemptions. | **ID:** Biarkan konflik tak terdokumentasi karena kantor kecil otomatis dikecualikan dari Lampiran A.
  - _Rationale EN_: Small teams still face fraud risks; compensating controls and documented risk acceptance remain mandatory.
  - _Rationale ID_: Tim kecil tetap berisiko kecurangan; kontrol kompensasi dan dokumentasi risiko tetap wajib.
- [KEY] `opt_2`: **EN:** Route leave approvals to HQ electronically with immutable logs and weekly audit review. | **ID:** Alihkan persetujuan cuti ke pusat secara elektronik dengan log dan tinjauan mingguan.
  - _Rationale EN_: Correct: Cross-site electronic maker-checker preserves duty separation without hiring extra staff, backed by detective review of exceptions.
  - _Rationale ID_: Benar: Persetujuan lintas lokasi menjaga pemisahan tugas tanpa menambah staf, didukung tinjauan detektif atas pengecualian.
- [   ] `opt_3`: **EN:** Grant both clerks unrestricted super-admin rights so neither waits for supervisor sign-off. | **ID:** Berikan hak super-admin tanpa batas kepada kedua petugas agar tidak perlu menunggu atasan.
  - _Rationale EN_: Unchecked end-to-end authority enables silent title fraud with zero independent oversight.
  - _Rationale ID_: Kewenangan penuh tanpa cek memungkinkan manipulasi sertifikat diam-diam tanpa pengawasan independen.

- **Explanation (EN)**: Preventive SoD ensures no single actor initiates and approves high-impact changes. When staffing shortages make full physical separation impractical, remote centralized approvals plus immutable audit trails and independent supervisory reconciliation maintain effective assurance.
- **Explanation (ID)**: Pemisahan tugas preventif mencegah satu orang memulai sekaligus menyetujui transaksi berdampak tinggi. Bila staf terbatas, persetujuan terpusat jarak jauh disertai log permanen dan rekonsiliasi independen menjaga asuransi kontrol.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0035 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: A healthcare clinic chain reports 98% completion of its annual generic slide deck, yet simulated phishing reveals 24% of billing clerks enter credentials and almost none report lures promptly. How should the Lead Implementer redesign the awareness program?
- **ID Stem**: Jaringan klinik kesehatan mencatat 98% penyelesaian salindia tahunan umum, tetapi simulasi phishing menunjukkan 24% staf penagihan mengisi kredensial dan nyaris tak ada yang melapor. Bagaimana Lead Implementer merancang ulang program kesadaran?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Protect — Awareness, Training & Reporting Culture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Lengthen the generic annual video to three hours and remove the interactive quiz check. | **ID:** Perpanjang video tahunan umum menjadi tiga jam dan hapus kuis evaluasi interaktif.
  - _Rationale EN_: Longer passive videos worsen click-through fatigue without teaching role-relevant recognition habits.
  - _Rationale ID_: Video panjang pasif memperparah kejenuhan tanpa membentuk kebiasaan deteksi sesuai peran.
- [   ] `opt_1`: **EN:** Post the names of clerks who failed phishing simulations on clinic breakroom bulletin boards. | **ID:** Tempel daftar nama staf yang gagal simulasi phishing di papan pengumuman ruang istirahat klinik.
  - _Rationale EN_: Public shaming discourages staff from reporting genuine breaches quickly out of fear of punishment.
  - _Rationale ID_: Mempermalukan staf membuat pegawai takut melaporkan insiden nyata dengan cepat.
- [   ] `opt_2`: **EN:** Cancel future phishing simulations so internal scorecard metrics remain permanently green. | **ID:** Hentikan simulasi phishing selanjutnya agar skor internal pada laporan tetap berwarna hijau.
  - _Rationale EN_: Suppressing measurement creates dangerous blind spots rather than improving workforce resilience.
  - _Rationale ID_: Menghilangkan pengujian menciptakan titik buta berbahaya alih-alih membangun ketahanan staf.
- [KEY] `opt_3`: **EN:** Run role-based micro-modules, track report ratios, and deliver blameless staff coaching. | **ID:** Jalankan modul peran singkat, ukur rasio laporan, dan beri pembinaan tanpa menyalahkan.
  - _Rationale EN_: Correct: Tailored scenarios for billing/clinical risks plus psychological safety raise reporting velocity and reduce real compromise rates.
  - _Rationale ID_: Benar: Skenario sesuai tugas dan budaya aman melapor meningkatkan kecepatan laporan sekaligus menekan tingkat kompromi nyata.

- **Explanation (EN)**: Effective ISMS awareness tracks behavioral outcomes rather than seat time: tailor concise drills to actual job threats (billing BEC, clinical USBs, developer secrets), celebrate rapid reporting, and follow clicks immediately with constructive micro-coaching.
- **Explanation (ID)**: Kesadaran ISMS efektif mengukur perubahan perilaku bukan durasi duduk: sesuaikan latihan singkat pada ancaman tiap peran, apresiasi pelaporan cepat, dan berikan pembinaan konstruktif segera.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0036 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Field couriers at a logistics carrier use personal smartphones to view customer delivery manifests, but refuse MDM enrollment because policy authorizes full factory wipes on exit. Which mobile implementation protects manifests while securing worker adoption?
- **ID Stem**: Kurir lapangan perusahaan logistik memakai ponsel pribadi untuk membuka manifes pengiriman namun menolak MDM karena kebijakan mengizinkan hapus total pabrik saat keluar. Implementasi seluler mana yang melindungi manifes sekaligus menjaga penerimaan pekerja?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Mobile Device Protection & Selective Wipe | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Enforce containerized work profiles with app encryption, blocking copy-out, and selective wipe. | **ID:** Terapkan profil kerja terkontainer dengan enkripsi aplikasi, blokir salin-keluar, dan hapus selektif.
  - _Rationale EN_: Correct: Container isolation protects corporate manifests and enables instant revocation on loss/exit without erasing personal photos or messages.
  - _Rationale ID_: Benar: Isolasi kontainer melindungi manifes dan memungkinkan pencabutan cepat tanpa menghapus foto atau pesan pribadi.
- [   ] `opt_1`: **EN:** Drop mobile device management entirely and distribute manifests over unencrypted SMS links. | **ID:** Hapus manajemen perangkat seluler dan kirimkan manifes melalui tautan SMS tanpa enkripsi.
  - _Rationale EN_: Unprotected SMS links expose customer addresses on lost or stolen personal handsets.
  - _Rationale ID_: Tautan SMS tanpa proteksi memaparkan alamat pelanggan saat ponsel pribadi hilang atau dicuri.
- [   ] `opt_2`: **EN:** Mandate unrestricted full-device monitoring inspecting couriers’ private banking apps and photos. | **ID:** Wajibkan pemantauan perangkat penuh yang memeriksa aplikasi bank dan galeri foto pribadi kurir.
  - _Rationale EN_: Intrusive snooping violates employee privacy expectations and triggers legal and union pushback.
  - _Rationale ID_: Pemantauan pribadi berlebihan melanggar privasi pegawai serta memicu penolakan hukum dan pekerja.
- [   ] `opt_3`: **EN:** Require drivers to leave personal phones unlocked with no screen PIN inside delivery vans. | **ID:** Minta pengemudi membiarkan ponsel pribadi terbuka tanpa PIN layar di dalam kendaraan pengiriman.
  - _Rationale EN_: Disabled screen locks guarantee immediate exposure if a phone is stolen during stops.
  - _Rationale ID_: Menonaktifkan kunci layar menjamin kebocoran seketika saat ponsel dicuri di lapangan.

- **Explanation (EN)**: BYOD/MDM programs balance security with privacy by using OS-supported work containers/MAM: enforce app-level encryption, clipboard/share restrictions, OS patch compliance, and selective wipe of corporate containers only upon loss or termination.
- **Explanation (ID)**: Program BYOD/MDM menyeimbangkan keamanan dan privasi lewat kontainer kerja/MAM: terapkan enkripsi aplikasi, batas salin-tempel, syarat patch OS, serta penghapusan selektif khusus data kerja.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0037 — iam_network | L5 (Synthesize / expert_judgment)

- **EN Stem**: An aviation vendor maintains 12 external maintenance contractors on always-on VPN tunnels sharing generic vendor logins that route across the entire internal LAN. Which target architecture satisfies Annex A 5.15, 5.19, and 8.20?
- **ID Stem**: Vendor penerbangan memberi 12 kontraktor perawatan eksternal terowongan VPN aktif terus-menerus memakai akun generik yang menjangkau seluruh LAN internal. Arsitektur target mana yang memenuhi Lampiran A 5.15, 5.19, dan 8.20?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-207` — NIST SP 800-207: Zero Trust Architecture (Section: External Entity Access & Application-Scoped Brokering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Require external contractors to email screenshots of completed server commands once per quarter. | **ID:** Minta kontraktor eksternal mengirim tangkapan layar perintah server melalui surel tiap kuartal.
  - _Rationale EN_: Self-selected screenshots are trivially omitted and cannot replace server-side session logging.
  - _Rationale ID_: Tangkapan layar pilihan sendiri mudah dimanipulasi dan tidak menggantikan pencatatan sesi otomatis.
- [KEY] `opt_1`: **EN:** Broker per-app ZTNA for named users with expiry and session logs. | **ID:** Terapkan ZTNA per aplikasi bagi user bernama berbatas waktu dan berlog.
  - _Rationale EN_: Correct: Named identity, application-scoped isolation, scheduled approval, and immutable session logs minimize third-party blast radius.
  - _Rationale ID_: Benar: Identitas bernama, pembatasan per aplikasi, persetujuan terjadwal, dan rekaman sesi meminimalkan risiko pihak ketiga.
- [   ] `opt_2`: **EN:** Switch contractors from shared VPN logins to permanent RDP ports forwarded on the public firewall. | **ID:** Pindahkan kontraktor dari VPN bersama ke port RDP permanen yang dibuka di firewall publik.
  - _Rationale EN_: Internet-exposed RDP sharply elevates ransomware and brute-force compromise probabilities.
  - _Rationale ID_: Port RDP terbuka ke internet menaikkan risiko ransomware dan serangan brute-force secara tajam.
- [   ] `opt_3`: **EN:** Extend generic vendor VPN credentials for five years to eliminate annual renewal paperwork. | **ID:** Perpanjang kredensial VPN generik vendor selama lima tahun untuk mengurangi administrasi tahunan.
  - _Rationale EN_: Long-lived shared accounts prevent individual revocation when contractor personnel turn over.
  - _Rationale ID_: Akun bersama berumur panjang menghambat pencabutan individu saat personel kontraktor berganti.

- **Explanation (EN)**: Secure vendor remote maintenance eliminates standing shared VPNs: assign individual identities sponsored by business owners, authorize access only for scheduled maintenance windows to specific target hosts via ZTNA/bastions, auto-expire credentials, and log every session.
- **Explanation (ID)**: Akses jarak jauh vendor aman menghilangkan VPN bersama permanen: tetapkan identitas individu bersponsor, izinkan akses sesuai jadwal tiket menuju target spesifik via ZTNA/bastion, kedaluwarsa otomatis, dan rekam sesi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0038 — iam_network | L2 (Apply / conceptual)

- **EN Stem**: A university approves four classification tiers (Public, Internal, Confidential, Restricted), yet faculty still upload "Restricted" grant datasets to personal cloud drives because no handling rules explain what each tag requires. What must the Lead Implementer publish next?
- **ID Stem**: Sebuah universitas menetapkan empat tingkat klasifikasi (Publik, Internal, Rahasia, Sangat Terbatas), namun dosen tetap mengunggah dataset hibah "Sangat Terbatas" ke drive pribadi karena belum ada aturan penanganan tiap label. Apa yang wajib diterbitkan Lead Implementer berikutnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Media Protection — Marking & Tiered Handling Rules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mark every campus flyer, menu, and student handbook as "Restricted" to play it safe. | **ID:** Tandai seluruh brosur kampus, menu kantin, dan buku panduan sebagai "Sangat Terbatas" agar aman.
  - _Rationale EN_: Over-classification erodes credibility and dilutes protection for genuinely sensitive research.
  - _Rationale ID_: Klasifikasi berlebihan menurunkan kredibilitas label dan mengaburkan perlindungan data sensitif asli.
- [   ] `opt_1`: **EN:** Leave handling decisions purely to individual faculty intuition without written guidance. | **ID:** Serahkan keputusan penanganan sepenuhnya pada intuisi masing-masing dosen tanpa panduan tertulis.
  - _Rationale EN_: Unstandardized handling leads directly to unmanaged cloud leaks and audit nonconformities.
  - _Rationale ID_: Penanganan tanpa standar langsung memicu kebocoran data cloud dan ketidaksesuaian audit.
- [KEY] `opt_2`: **EN:** Publish a handling matrix for storage, transit, sharing, and disposal. | **ID:** Terbitkan matriks aturan simpan, kirim, berbagi, dan pemusnahan data.
  - _Rationale EN_: Correct: Concrete per-tier obligations turn abstract labels into repeatable daily habits supported by technical enforcement.
  - _Rationale ID_: Benar: Kewajiban praktis per tingkat mengubah label abstrak menjadi kebiasaan harian yang selaras dengan kontrol teknis.
- [   ] `opt_3`: **EN:** Expand the four classification tiers to fourteen nuanced levels with similar academic titles. | **ID:** Perluas empat tingkat klasifikasi menjadi empat belas tingkat serupa bernuansa akademis.
  - _Rationale EN_: Excessive tiers confuse staff and drive inconsistent tagging without adding practical clarity.
  - _Rationale ID_: Terlalu banyak tingkat membingungkan staf dan memicu salah pelabelan tanpa memperjelas tindakan.

- **Explanation (EN)**: Labels carry no protective value alone. Annex A 5.13 pairs visual/metadata tags with a single-page handling matrix detailing approved platforms, encryption, recipient checks, printing/clean-desk handling, and declassification/destruction per tier.
- **Explanation (ID)**: Label saja tidak melindungi data. Lampiran A 5.13 menyertakan matriks penanganan ringkas yang mengatur wadah simpan resmi, enkripsi, berbagi eksternal, pencetakan, serta pemusnahan untuk setiap tingkat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0039 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: A B2B SaaS firm monitors four Clause 9.1 ISMS KPIs against a 90.0% composite target: critical patching SLA (weight 30%, actual 90%), MFA coverage (weight 25%, actual 96%), SIEM log ingestion uptime (weight 25%, actual 88%), and on-time quarterly access review (weight 20%, actual 70%). What is the weighted score and status?
- **ID Stem**: Perusahaan SaaS B2B memantau empat KPI ISMS Klausul 9.1 terhadap target komposit 90,0%: SLA patch kritis (bobot 30%, aktual 90%), cakupan MFA (bobot 25%, aktual 96%), uptime ingesti log SIEM (bobot 25%, aktual 88%), dan ketepatan tinjauan akses kuartalan (bobot 20%, aktual 70%). Berapa skor tertimbang dan statusnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Continuous Improvement & Metric Weighting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 86.0% unweighted mean; 4.0 percentage points below the 90.0% target. | **ID:** Rata-rata tak tertimbang 86,0%; tertinggal 4,0 poin persentase dari target 90,0%.
  - _Rationale EN_: Simple averaging ignores approved risk weights across patching, MFA, SIEM, and recertification.
  - _Rationale ID_: Rata-rata sederhana mengabaikan bobot risiko resmi yang telah ditetapkan pada tiap KPI.
- [   ] `opt_1`: **EN:** 90.0% weighted score; meets target exactly with zero remediation gap. | **ID:** Skor tertimbang 90,0%; tepat mencapai target tanpa selisih perbaikan.
  - _Rationale EN_: Assuming patching equals overall attainment masks underperformance in SIEM uptime and access reviews.
  - _Rationale ID_: Menyamakan skor patch dengan keseluruhan skor menutupi kelemahan uptime SIEM dan tinjauan akses.
- [   ] `opt_2`: **EN:** 91.5% weighted score; exceeds target by 1.5 percentage points. | **ID:** Skor tertimbang 91,5%; melampaui target sebesar 1,5 poin persentase.
  - _Rationale EN_: Dropping the 20% access-review shortfall artificially inflates composite readiness above target.
  - _Rationale ID_: Mengabaikan ketertinggalan tinjauan akses 20% mendongkrak skor kesiapan secara keliru.
- [KEY] `opt_3`: **EN:** 87.0% weighted score; 3.0 percentage points below the 90.0% target. | **ID:** Skor tertimbang 87,0%; tertinggal 3,0 poin persentase dari target 90,0%.
  - _Rationale EN_: Correct: (0.30×90)+(0.25×96)+(0.25×88)+(0.20×70) = 27+24+22+14 = 87.0%, falling 3.0 pp short of 90.0%.
  - _Rationale ID_: Benar: (0,30×90)+(0,25×96)+(0,25×88)+(0,20×70) = 27+24+22+14 = 87,0%, kurang 3,0 pp dari 90,0%.

- **Explanation (EN)**: Weighted composite = 27.0 + 24.0 + 22.0 + 14.0 = 87.0%. Against the 90.0% target, performance misses by 3.0 percentage points—highlighting quarterly access reviews (70%) as the primary drag requiring corrective action before Stage 2.
- **Explanation (ID)**: Skor komposit tertimbang = 27,0 + 24,0 + 22,0 + 14,0 = 87,0%, tertinggal 3,0 pp dari target 90,0% sehingga tinjauan akses kuartalan (70%) menjadi prioritas perbaikan utama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0040 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: During pre-certification readiness at a regional bank, engineers note Windows and firewall logs remain locally on source hosts where domain administrators hold delete permissions and server clocks drift by six minutes across branches. Which architecture meets Annex A 8.15 and 8.17?
- **ID Stem**: Saat persiapan pra-sertifikasi bank regional, tim mendapati log Windows dan firewall disimpan lokal di host sumber tempat admin domain bisa menghapusnya dan jam server meleset enam menit antar cabang. Arsitektur mana yang memenuhi Lampiran A 8.15 dan 8.17?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Detection & Analysis — Centralized Event Telemetry Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Send logs to WORM SIEM storage with NTP sync and separate admins. | **ID:** Kirim log ke SIEM WORM ber-NTP dengan admin log terpisah.
  - _Rationale EN_: Correct: Immutable central storage, synchronized timestamps, and role separation preserve forensic integrity for investigations and audits.
  - _Rationale ID_: Benar: Penyimpanan terpusat tak terubah, waktu tersinkronisasi, dan pemisahan peran menjaga integritas bukti forensik serta audit.
- [   ] `opt_1`: **EN:** Grant domain admins weekly reminders not to erase local event logs after maintenance. | **ID:** Kirim pengingat mingguan kepada admin domain agar tidak menghapus log lokal seusai pemeliharaan.
  - _Rationale EN_: Honor-system reminders fail to prevent intentional tampering by compromised privileged accounts.
  - _Rationale ID_: Pengingat lisan gagal mencegah manipulasi oleh akun berhak tinggi yang berhasil dibajak.
- [   ] `opt_2`: **EN:** Store copied logs on an unprotected shared folder inside the same branch file server. | **ID:** Simpan salinan log di folder berbagi tanpa proteksi pada server berkas cabang yang sama.
  - _Rationale EN_: Co-locating writable log copies enables identical deletion and ransomware destruction.
  - _Rationale ID_: Menaruh salinan log yang dapat disunting di server sama tetap rentan penghapusan atau ransomware.
- [   ] `opt_3`: **EN:** Synchronize server clocks manually once every quarter whenever daylight changes happen. | **ID:** Sinkronkan jam server secara manual tiap kuartal hanya saat pergantian musim.
  - _Rationale EN_: Quarterly clock fixes allow significant timestamp drift disrupting cross-system incident timelines.
  - _Rationale ID_: Koreksi jam kuartalan membiarkan selisih waktu besar yang mengacaukan rekonstruksi insiden.

- **Explanation (EN)**: Tamper-evident logging streams events off-host immediately into an immutable/WORM SIEM repository accessible for deletion by nobody during retention, paired with redundant NTP synchronization so timelines correlate cleanly across every zone.
- **Explanation (ID)**: Pencatatan anti-rekayasa mengalirkan log keluar host ke repositori SIEM tak terubah (WORM) tanpa izin hapus admin sistem, didukung sinkronisasi NTP agar lini masa lintas zona akurat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0041 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: An energy utility stores a 60-page generic incident plan on its corporate intranet, but a tabletop drill stalls when participants assume ransomware locked out email/chat and nobody knows the regulatory notification timer. What playbook redesign fixes these gaps?
- **ID Stem**: Utilitas energi menyimpan rencana insiden umum 60 halaman di intranet korporat, tetapi simulasi tabletop macet saat peserta mengasumsikan ransomware mengunci surel/obrolan dan tak ada yang tahu batas lapor regulator. Perancangan ulang playbook mana yang menutup celah ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Preparation & Containment — Scenario Playbooks & Notification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep emergency contact rosters stored inside the corporate primary email directory server. | **ID:** Simpan daftar kontak darurat di dalam server direktori surel utama perusahaan.
  - _Rationale EN_: Storing recovery contacts inside the compromised platform leaves responders unreachable.
  - _Rationale ID_: Menyimpan kontak pada platform yang terdampak membuat tim respons sulit saling menghubungi.
- [KEY] `opt_1`: **EN:** Deploy short scenario playbooks with severity SLAs, legal timers, and backup contacts. | **ID:** Susun playbook skenario singkat ber-SLA, tenggat hukum, dan kontak jalur luar.
  - _Rationale EN_: Correct: Actionable decision cards, offline contact trees, and statutory notification clocks enable decisive containment under stress.
  - _Rationale ID_: Benar: Panduan ringkas per skenario, pohon kontak luar jaringan, dan tenggat hukum mempercepat respons saat krisis.
- [   ] `opt_2`: **EN:** Expand the intranet PDF to 150 pages covering general theoretical malware histories. | **ID:** Perpanjang PDF intranet menjadi 150 halaman berisi teori sejarah malware secara umum.
  - _Rationale EN_: Longer theoretical manuals become unreadable during active outages and still vanish when intranet locks up.
  - _Rationale ID_: Manual teori panjang sulit dibaca saat krisis dan tetap tidak terjangkau bila intranet terkunci.
- [   ] `opt_3`: **EN:** Wait until ransomware containment fully concludes before contacting Legal or PR leads. | **ID:** Tunggu sampai penahanan ransomware selesai total sebelum menghubungi tim Hukum atau Humas.
  - _Rationale EN_: Delayed legal involvement risks blowing mandatory statutory breach-notification deadlines.
  - _Rationale ID_: Menunda pelibatan hukum berisiko melewati tenggat wajib pelaporan insiden kepada regulator.

- **Explanation (EN)**: Effective IR readiness converts broad policy into short, scenario-specific playbooks (ransomware, BEC, data leak, cloud outage) featuring severity tiers, named leads, regulatory clocks, printed/offline out-of-band channels, and post-incident review feeds.
- **Explanation (ID)**: Kesiapan IR efektif mengubah kebijakan luas menjadi playbook singkat per skenario dengan tingkat keparahan, penanggung jawab, batas lapor regulasi, jalur komunikasi darurat luring, dan umpan balik pascainsiden.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0042 — secops_testing | L2 (Apply / conceptual)

- **EN Stem**: A telecom operator pays for commercial threat-intelligence bulletins that arrive weekly as PDF emails and sit archived unread. How should the Lead Implementer operationalize Annex A 5.7 so feeds measurably reduce risk?
- **ID Stem**: Operator telekomunikasi membayar buletin intelijen ancaman komersial yang masuk mingguan sebagai PDF dan hanya diarsipkan tanpa dibaca. Bagaimana Lead Implementer mengoperasionalkan Lampiran A 5.7 agar umpan tersebut nyata menurunkan risiko?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Detection & Analysis — Threat Intelligence Operationalization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Double the number of paid PDF bulletin subscriptions without assigning an intake analyst. | **ID:** Gandakan jumlah langganan buletin PDF berbayar tanpa menunjuk analis pengolah.
  - _Rationale EN_: More unread reports increase subscription spend without closing a single detection or patch gap.
  - _Rationale ID_: Menambah laporan yang tak dibaca menaikkan biaya tanpa menutup celah deteksi maupun patch.
- [   ] `opt_1`: **EN:** Store downloaded indicators in an offline spreadsheet reviewed solely during annual audits. | **ID:** Simpan indikator unduhan pada spreadsheet luring yang baru dibuka saat audit tahunan.
  - _Rationale EN_: Annual reviews miss fast-moving IOC lifespans and active exploitation windows completely.
  - _Rationale ID_: Tinjauan tahunan melewatkan masa aktif indikator ancaman dan jendela eksploitasi yang cepat.
- [KEY] `opt_2`: **EN:** Route curated feeds into SIEM rules, patch-priority queues, and quarterly risk reviews. | **ID:** Salurkan umpan terkurasi ke aturan SIEM, prioritas penambalan, dan tinjauan risiko kuartalan.
  - _Rationale EN_: Correct: Mapping tactical, operational, and strategic intelligence to concrete workflows turns raw alerts into proactive defense.
  - _Rationale ID_: Benar: Memetakan intelijen taktis, operasional, dan strategis ke alur kerja nyata mengubah informasi menjadi pertahanan proaktif.
- [   ] `opt_3`: **EN:** Forward raw uncurated RSS threat feeds simultaneously to every billing employee inbox. | **ID:** Teruskan seluruh umpan RSS ancaman mentah secara serentak ke kotak surel semua staf penagihan.
  - _Rationale EN_: Flooding non-technical teams produces alert fatigue and distracts from actionable SOC triage.
  - _Rationale ID_: Membanjiri tim nonteknis memicu kelelahan peringatan dan mengalihkan fokus triase SOC.

- **Explanation (EN)**: Added in ISO/IEC 27001:2022, Annex A 5.7 goes beyond purchasing feeds: organizations curate sector-relevant sources, ingest actionable IOCs/TTPs into SIEM/EDR/firewall blocks, adjust vulnerability patching order, and update strategic risk assessments.
- **Explanation (ID)**: Baru pada ISO/IEC 27001:2022, Lampiran A 5.7 menuntut kurasi sumber relevan sektor, integrasi IOC/TTP ke SIEM/EDR/firewall, penyesuaian prioritas patch, serta pembaruan penilaian risiko strategis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0043 — secops_testing | L4 (Evaluate / analytical)

- **EN Stem**: A digital insurer uses a flat 90-day patch SLA for every vulnerability scan finding. Two findings emerge simultaneously: a CVSS 8.8 flaw listed in CISA KEV on an internet-facing claims API, and a CVSS 9.1 flaw inside an air-gapped training lab requiring local console access. How should SLA triage prioritize them?
- **ID Stem**: Perusahaan asuransi digital memakai SLA patch datar 90 hari bagi seluruh temuan pemindaian. Muncul dua temuan bersamaan: celah CVSS 8,8 di daftar CISA KEV pada API klaim publik, dan celah CVSS 9,1 di lab pelatihan terisolasi berakses konsol lokal. Bagaimana triase SLA harus memprioritaskannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Risk Assessment — Vulnerability Scanning & Prioritized Remediation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Fix the isolated lab machine first strictly because 9.1 numerically exceeds 8.8. | **ID:** Perbaiki mesin lab terisolasi lebih dulu semata karena angka 9,1 lebih tinggi dari 8,8.
  - _Rationale EN_: Sorting solely by base CVSS ignores reachability, business criticality, and active exploitation telemetry.
  - _Rationale ID_: Mengurutkan hanya dari CVSS dasar mengabaikan keterjangkauan jaringan, kekritisan aset, dan eksploitasi aktif.
- [   ] `opt_1`: **EN:** Leave both findings pending until Day 89 to preserve identical batch-patching calendars. | **ID:** Biarkan kedua temuan menunggu hingga hari ke-89 demi menjaga keseragaman jadwal patch.
  - _Rationale EN_: Holding an actively exploited public API open for three months virtually invites compromise.
  - _Rationale ID_: Membiarkan API publik yang sedang dieksploitasi terbuka selama tiga bulan mengundang pembobolan.
- [   ] `opt_2`: **EN:** Suppress the API finding from the scanner report until the vendor publishes a major OS upgrade. | **ID:** Sembunyikan temuan API dari laporan pemindai sampai vendor merilis pembaruan OS mayor.
  - _Rationale EN_: Hiding unresolved flaws distorts risk visibility and skips compensating controls such as virtual patching.
  - _Rationale ID_: Menyembunyikan celah terbuka merusak visibilitas risiko dan melewati kontrol kompensasi sementara.
- [KEY] `opt_3`: **EN:** Patch the exposed KEV API first; deploy WAF rules if patch lags. | **ID:** Tambal API KEV publik dulu; pasang WAF sementara bila patch tertunda.
  - _Rationale EN_: Correct: Active exploitation plus external exposure drives higher real-world risk than raw CVSS score on an isolated lab.
  - _Rationale ID_: Benar: Eksploitasi aktif ditambah paparan publik menciptakan risiko nyata jauh lebih tinggi dibanding skor CVSS di lab terisolasi.

- **Explanation (EN)**: Mature vulnerability management combines base severity with active exploitation (KEV/EPSS), exposure, and asset criticality to set tiered SLAs (e.g., emergency/7-day/30-day/90-day) plus logged compensating controls when vendor patches are temporarily unavailable.
- **Explanation (ID)**: Manajemen kerentanan matang memadukan tingkat keparahan dengan status eksploitasi aktif (KEV/EPSS), keterpaparan, dan kekritisan aset untuk menetapkan SLA bertingkat serta kontrol kompensasi bila patch tertunda.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0044 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: Ahead of Stage 1, a manufacturing group schedules Clause 9.2 internal audits across HQ (8 execution days), Factory A (4 days), and Factory B (4 days), with 25% additional prep/reporting overhead. Two independent internal auditors can each devote 2 days/month over a 4-month window. An IT manager volunteers 8 days, including auditing his own infrastructure. What is the true independent capacity gap?
- **ID Stem**: Menjelang Tahap 1, grup manufaktur menjadwalkan audit internal Klausul 9.2 pada Kantor Pusat (8 hari), Pabrik A (4 hari), dan Pabrik B (4 hari), ditambah 25% waktu persiapan/laporan. Dua auditor independen masing-masing menyediakan 2 hari/bulan selama 4 bulan. Manajer TI menawarkan 8 hari termasuk mengaudit infrastrukturnya sendiri. Berapa selisih kapasitas independen sebenarnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Assurance Independence & Internal Audit Capacity Planning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 4 auditor-days short (20 total days needed vs. 16 independent days available). | **ID:** Kurang 4 hari-auditor (butuh 20 hari total vs. 16 hari independen tersedia).
  - _Rationale EN_: Correct: Execution 16×1.25 = 20 days required; independent pool = 2×2×4 = 16 days, leaving a 4-day shortfall (excluding self-audit).
  - _Rationale ID_: Benar: Eksekusi 16×1,25 = 20 hari; auditor independen = 2×2×4 = 16 hari, sehingga kurang 4 hari (tanpa audit diri sendiri).
- [   ] `opt_1`: **EN:** 0 auditor-days short (16 execution days matched by 16 independent days). | **ID:** Selisih 0 hari-auditor (16 hari eksekusi pas dengan 16 hari independen).
  - _Rationale EN_: Omitting 25% prep and reporting overhead underestimates real internal audit effort by 4 days.
  - _Rationale ID_: Mengabaikan 25% beban persiapan dan laporan memperkecil estimasi usaha audit sebesar 4 hari.
- [   ] `opt_2`: **EN:** 4 auditor-days surplus (24 days available when adding the IT manager). | **ID:** Surplus 4 hari-auditor (24 hari tersedia bila memasukkan manajer TI).
  - _Rationale EN_: Clause 9.2 requires objectivity and impartiality; an IT manager cannot audit his own infrastructure.
  - _Rationale ID_: Klausul 9.2 mewajibkan objektivitas dan ketidakberpihakan; manajer TI dilarang mengaudit sistemnya sendiri.
- [   ] `opt_3`: **EN:** 8 auditor-days short (20 days needed vs. 12 independent days across 3 months). | **ID:** Kurang 8 hari-auditor (butuh 20 hari vs. 12 hari independen selama 3 bulan).
  - _Rationale EN_: Calculating a 3-month window ignores the stated 4-month audit schedule allocation.
  - _Rationale ID_: Menghitung jendela 3 bulan mengabaikan jadwal alokasi 4 bulan yang ditetapkan.

- **Explanation (EN)**: Required effort = (8 + 4 + 4) × 1.25 = 20 auditor-days. Valid independent supply = 2 auditors × 2 days/mo × 4 months = 16 auditor-days (the IT manager is excluded from auditing his own work). True shortfall = 20 − 16 = 4 auditor-days, to be covered by a co-sourced auditor or extended window.
- **Explanation (ID)**: Kebutuhan = (8 + 4 + 4) × 1,25 = 20 hari-auditor. Kapasitas independen = 2 × 2 × 4 = 16 hari-auditor (manajer TI tidak boleh mengaudit pekerjaannya). Kekurangan = 4 hari-auditor.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0045 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: After an internal audit flags four unpatched production servers at a pharmaceutical plant, IT installs the missing patches the next morning and marks the nonconformity "Closed." Three months later, the same gap reappears. Which Clause 10.2 practice did the team skip?
- **ID Stem**: Setelah audit internal menandai empat server produksi tanpa patch di pabrik farmasi, TI memasang patch keesokan pagi dan menandai ketidaksesuaian "Selesai." Tiga bulan kemudian, celah yang sama muncul kembali. Praktik Klausul 10.2 mana yang terlewat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Recover & Govern — Root-Cause Remediation & Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Attaching the patch reboot screenshot without checking whether similar servers share the defect. | **ID:** Lampirkan tangkapan layar reboot patch tanpa memeriksa server lain yang berpotensi terdampak.
  - _Rationale EN_: Skipping extent-of-condition checks leaves sibling hosts exposed to the same blind spot.
  - _Rationale ID_: Melewatkan pemeriksaan meluas membiarkan host sejenis tetap mengalami titik buta yang sama.
- [KEY] `opt_1`: **EN:** Run root-cause analysis, fix patch automation, and verify results. | **ID:** Lakukan analisis akar masalah, perbaiki otomasi, dan uji efektivitas.
  - _Rationale EN_: Correct: Fixing one symptom is only correction; lasting CAPA removes why servers missed scans and confirms non-recurrence over time.
  - _Rationale ID_: Benar: Menambal gejala hanyalah koreksi; CAPA sejati menghapus penyebab sistemik dan menguji ketiadaan pengulangan.
- [   ] `opt_2`: **EN:** Replacing the four server names with randomized labels inside the inventory sheet. | **ID:** Mengganti nama keempat server dengan label acak di dalam daftar inventaris.
  - _Rationale EN_: Obscuring host identifiers conceals recurrence rather than strengthening patch-management reliability.
  - _Rationale ID_: Menyamarkan identitas server menutupi pengulangan tanpa memperkuat keandalan manajemen patch.
- [   ] `opt_3`: **EN:** Lowering internal audit sampling from four servers to zero servers for future cycles. | **ID:** Turunkan sampel audit internal dari empat server menjadi nol pada siklus berikutnya.
  - _Rationale EN_: Dropping audit scope hides broken processes instead of fixing root causes.
  - _Rationale ID_: Menghilangkan sampel audit menyembunyikan proses rusak alih-alih menuntaskan akar masalah.

- **Explanation (EN)**: Under Clause 10.2, closing a nonconformity demands four steps: (1) immediate correction/containment, (2) root-cause analysis (e.g., 5-Whys) plus extent check across similar assets, (3) systemic corrective action preventing recurrence, and (4) effectiveness verification using fresh evidence after a soak period.
- **Explanation (ID)**: Berdasarkan Klausul 10.2, penutupan ketidaksesuaian mencakup empat langkah: koreksi segera, analisis akar masalah beserta uji meluas, tindakan korektif sistemik, dan verifikasi efektivitas dengan bukti baru.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0046 — secops_testing | L5 (Synthesize / expert_judgment)

- **EN Stem**: Six weeks before certification, a fintech clearinghouse assembles a spotless binder of freshly drafted policies signed the previous week, yet has zero completed access reviews, zero backup-restore logs, and zero internal audit reports. How should the Lead Implementer advise leadership regarding Stage 1 versus Stage 2 readiness?
- **ID Stem**: Enam pekan sebelum sertifikasi, lembaga kliring fintech menyusun berkas kebijakan baru yang rapi dan ditandatangani pekan lalu, namun tanpa bukti tinjauan akses, log uji cadangan, maupun laporan audit internal. Apa saran Lead Implementer mengenai kesiapan Tahap 1 dibanding Tahap 2?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Readiness Artifacts vs. Operational Assurance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Backdate internal audit and backup test timestamps by three months to display maturity. | **ID:** Mundurkan tanggal laporan audit internal dan uji cadangan tiga bulan agar tampak matang.
  - _Rationale EN_: Fabricating audit dates constitutes fraud, breaches certification integrity, and risks immediate certificate revocation.
  - _Rationale ID_: Memalsukan tanggal bukti adalah pelanggaran integritas berat yang berujung pencabutan sertifikasi.
- [   ] `opt_1`: **EN:** Skip Stage 1 entirely to save fees and invite external auditors directly for final issuance. | **ID:** Lewati Tahap 1 demi menghemat biaya dan undang auditor langsung untuk penerbitan sertifikat.
  - _Rationale EN_: Accredited certification bodies cannot bypass Stage 1 readiness assessment under ISO/IEC 17021 rules.
  - _Rationale ID_: Lembaga sertifikasi terakreditasi tidak dapat melewati Tahap 1 berdasarkan aturan akreditasi.
- [KEY] `opt_2`: **EN:** Run Stage 1 readiness checks on design; postpone Stage 2 until operating records mature. | **ID:** Jalankan kesiapan Tahap 1 atas desain; tunda Tahap 2 sampai bukti operasional matang.
  - _Rationale EN_: Correct: Fresh policies satisfy design review partially, whereas Stage 2 demands lived evidence of controls, internal audit, and management review.
  - _Rationale ID_: Benar: Kebijakan baru mendukung tinjauan desain sebagian, namun Tahap 2 menuntut bukti nyata berjalannya kontrol, audit internal, dan tinjauan manajemen.
- [   ] `opt_3`: **EN:** Proceed immediately to Stage 2 because signed policy binders substitute for live log records. | **ID:** Lanjutkan langsung ke Tahap 2 karena dokumen kebijakan bertanda tangan menggantikan log operasional.
  - _Rationale EN_: Paper policies without implementation evidence guarantee Major nonconformities during Stage 2 sampling.
  - _Rationale ID_: Kebijakan di atas kertas tanpa bukti pelaksanaan memastikan temuan ketidaksesuaian Mayor di Tahap 2.

- **Explanation (EN)**: Stage 1 validates design readiness (context, scope, risk methodology, SoA, documented policies, scheduled Clause 9 activities). Stage 2 tests live operating effectiveness over real evidence—access reviews, change tickets, logs, backup tests, internal audit, and management review outputs. Pushing prematurely triggers costly Major NCs.
- **Explanation (ID)**: Tahap 1 menguji kesiapan desain (konteks, lingkup, risiko, SoA, kebijakan). Tahap 2 membuktikan efektivitas operasi nyata (tinjauan akses, log, uji cadangan, audit internal, tinjauan manajemen). Memaksakan Tahap 2 terlalu dini memicu temuan Mayor.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0047 — secops_testing | L4 (Evaluate / analytical)

- **EN Stem**: Following Stage 2, a logistics carrier receives one Major nonconformity carrying a hard 90-calendar-day closure deadline. Remediation engineering requires 120 focused hours. Two engineers can contribute 3 focused hours each per working day (5 workdays = 7 calendar days). The Certification Body also requires 45 calendar days of post-fix operational logs plus 10 calendar days for verification review. How many calendar days of schedule float remain?
- **ID Stem**: Seusai Tahap 2, perusahaan logistik menerima satu ketidaksesuaian Mayor bertenggat tutup tegas 90 hari kalender. Perbaikan teknis membutuhkan 120 jam fokus. Dua insinyur dapat menyisihkan masing-masing 3 jam fokus per hari kerja (5 hari kerja = 7 hari kalender). Lembaga sertifikasi juga mewajibkan 45 hari kalender log operasional pascaperbaikan serta 10 hari kalender tinjauan verifikasi. Berapa hari kalender cadangan jadwal yang tersisa?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Post-Incident Remediation Tracking & Verification Windows | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 15 calendar days remaining (75 elapsed days using 20 workdays directly). | **ID:** Tersisa 15 hari kalender (75 hari berjalan karena memakai 20 hari kerja langsung).
  - _Rationale EN_: Adding 20 workdays directly to calendar days omits 8 weekend days and overstates true schedule slack.
  - _Rationale ID_: Menambahkan 20 hari kerja langsung ke hari kalender melewatkan 8 hari akhir pekan sehingga melebih-lebihkan sisa waktu.
- [   ] `opt_1`: **EN:** 35 calendar days remaining (omitting remediation build duration). | **ID:** Tersisa 35 hari kalender (mengabaikan durasi pengerjaan perbaikan).
  - _Rationale EN_: Post-fix effectiveness logs cannot begin before the technical control fix is actually deployed.
  - _Rationale ID_: Pengumpulan log efektivitas pascaperbaikan belum dapat dimulai sebelum perbaikan teknis selesai dipasang.
- [   ] `opt_2`: **EN:** 21 calendar days remaining (dividing 120 hours by 12 hours per day). | **ID:** Tersisa 21 hari kalender (membagi 120 jam dengan 12 jam per hari).
  - _Rationale EN_: Two engineers at 3 hours/day deliver 6 combined hours/day, not 12 hours/day.
  - _Rationale ID_: Dua insinyur masing-masing 3 jam/hari menghasilkan 6 jam/hari gabungan, bukan 12 jam/hari.
- [KEY] `opt_3`: **EN:** 7 calendar days left (83 elapsed days vs. 90-day deadline). | **ID:** Tersisa 7 hari kalender (83 hari vs. tenggat 90 hari).
  - _Rationale EN_: Correct: 120 ÷ 6 = 20 workdays = 28 calendar days; 28 + 45 + 10 = 83 elapsed days, leaving 7 calendar days of float.
  - _Rationale ID_: Benar: 120 ÷ 6 = 20 hari kerja = 28 hari kalender; 28 + 45 + 10 = 83 hari berjalan, menyisakan 7 hari kalender.

- **Explanation (EN)**: Daily effort capacity = 2 × 3 = 6 focused hrs/workday. Build duration = 120 / 6 = 20 workdays = 4 weeks = 28 calendar days. Sequential elapsed time = 28 (fix) + 45 (soak logs) + 10 (CB review) = 83 calendar days. Schedule float = 90 − 83 = 7 calendar days.
- **Explanation (ID)**: Kapasitas harian = 2 × 3 = 6 jam/hari kerja. Lama perbaikan = 120 / 6 = 20 hari kerja = 28 hari kalender. Total = 28 + 45 + 10 = 83 hari kalender. Sisa cadangan = 90 − 83 = 7 hari kalender.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0048 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: For two straight years, a healthcare clinic chain validated Annex A 5.30 ICT continuity solely by reading recovery plans aloud in a conference room. When a regional storage outage strikes, backup scripts fail due to expired API tokens. Which testing program closes this gap?
- **ID Stem**: Selama dua tahun berturut-turut, jaringan klinik kesehatan hanya menguji kontinuitas TIK Lampiran A 5.30 dengan membaca rencana pemulihan di ruang rapat. Saat penyimpanan regional terganggu, skrip cadangan gagal karena token API kedaluwarsa. Program uji mana yang menutup celah ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Recovery Validation & Operational Continuity Exercises | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Run live failover drills measuring RTO/RPO, tokens, and failback. | **ID:** Jalankan latihan failover langsung untuk RTO/RPO, token, dan failback.
  - _Rationale EN_: Correct: Hands-on execution exposes expired secrets, broken scripts, and DNS gaps that verbal walkthroughs cannot detect.
  - _Rationale ID_: Benar: Eksekusi langsung mengungkap rahasia kedaluwarsa, skrip rusak, dan celah DNS yang tak terlihat lewat diskusi lisan.
- [   ] `opt_1`: **EN:** Switch conference-room walkthroughs from quarterly sessions to monthly slide readings. | **ID:** Ubah frekuensi pembacaan rencana di ruang rapat dari kuartalan menjadi bulanan.
  - _Rationale EN_: More frequent verbal reviews still leave expired credentials and unexecuted restore scripts untested.
  - _Rationale ID_: Membaca rencana lebih sering tetap tidak menguji kredensial kedaluwarsa maupun skrip pemulihan.
- [   ] `opt_2`: **EN:** Remove expired-token alerts from backup monitoring scripts so drills finish without errors. | **ID:** Hapus peringatan token kedaluwarsa dari skrip pemantauan agar latihan selesai tanpa galat.
  - _Rationale EN_: Suppressing error checks guarantees silent failure during genuine disaster recovery.
  - _Rationale ID_: Menghapus pemeriksaan galat justru menjamin kegagalan tersembunyi saat bencana nyata.
- [   ] `opt_3`: **EN:** Ask the storage vendor to email a generic uptime SLA brochure instead of running clinic drills. | **ID:** Minta vendor penyimpanan mengirim brosur SLA uptime umum sebagai pengganti latihan klinik.
  - _Rationale EN_: Vendor brochures provide no proof that the clinic’s own tokens, schemas, and staff can restore service.
  - _Rationale ID_: Brosur vendor tidak membuktikan token, skema, dan staf klinik mampu memulihkan layanan.

- **Explanation (EN)**: Tabletop walkthroughs test communication roles, not technical recoverability. ISO/IEC 27001:2022 Annex A 5.30 requires periodic live restore and failover/failback exercises capturing actual RTO/RPO, checksum accuracy, dependency health, and remediation tickets updating runbooks.
- **Explanation (ID)**: Diskusi tabletop menguji koordinasi peran, bukan kemampuan teknis pemulihan. Lampiran A 5.30 menuntut latihan restore dan failover/failback langsung yang mencatat RTO/RPO nyata serta memperbarui runbook.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0049 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Six months after earning ISO/IEC 27001:2022 certification, an aviation vendor dissolves its ISMS steering team and stops logging enhancement ideas from incident retrospectives and internal audits. Which Clause 10.1 discipline has stalled?
- **ID Stem**: Enam bulan setelah meraih sertifikasi ISO/IEC 27001:2022, vendor penerbangan membubarkan tim pengarah ISMS dan berhenti mencatat ide peningkatan dari retrospeksi insiden maupun audit internal. Disiplin Klausul 10.1 apa yang terhenti?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Improvement Backlog & Lessons Learned Loop | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Restricting improvement ideas solely to suggestions raised by external certification auditors. | **ID:** Membatasi ide perbaikan hanya pada saran yang diangkat oleh auditor sertifikasi eksternal.
  - _Rationale EN_: Effective ISMS improvement draws proactively from staff feedback, KRIs, drills, and threat intel.
  - _Rationale ID_: Peningkatan ISMS efektif bersumber proaktif dari staf, KRI, latihan, dan intelijen ancaman.
- [KEY] `opt_1`: **EN:** Sustaining a PDCA continual improvement backlog linking observations to prioritized enhancements. | **ID:** Memelihara backlog peningkatan berkelanjutan PDCA yang menghubungkan observasi ke aksi prioritas.
  - _Rationale EN_: Correct: Certification marks the start of the operating lifecycle, requiring ongoing suitability, adequacy, and effectiveness improvements.
  - _Rationale ID_: Benar: Sertifikasi menandai awal siklus operasi yang menuntut peningkatan kesesuaian, kecukupan, dan efektivitas berkelanjutan.
- [   ] `opt_2`: **EN:** Freezing every policy, risk score, and Annex A control indefinitely once framed on the wall. | **ID:** Membekukan seluruh kebijakan, skor risiko, dan kontrol Lampiran A selamanya setelah sertifikat dipajang.
  - _Rationale EN_: Static controls decay rapidly as cloud tooling, threats, and regulatory rules evolve.
  - _Rationale ID_: Kontrol yang dibekukan cepat usang seiring berubahnya teknologi cloud, ancaman, dan regulasi.
- [   ] `opt_3`: **EN:** Deleting past incident retrospectives quarterly so future audit binders stay compact. | **ID:** Menghapus catatan retrospeksi insiden tiap kuartal agar berkas audit masa depan tetap tipis.
  - _Rationale EN_: Discarding trend history blocks learning from repeat weaknesses and destroys improvement evidence.
  - _Rationale ID_: Membuang riwayat insiden menghambat pembelajaran kelemahan berulang dan menghapus bukti perbaikan.

- **Explanation (EN)**: ISO/IEC 27001 is built on ongoing PDCA improvement rather than one-and-done certification. Maintaining a single prioritized improvement backlog turns audit observations, KRI misses, incident retros, and tech debt into quarterly funded milestones.
- **Explanation (ID)**: ISO/IEC 27001 bertumpu pada siklus PDCA berkelanjutan. Backlog peningkatan tunggal yang terprioritas mengubah observasi audit, tren KRI, retrospeksi insiden, dan utang teknis menjadi target kuartalan terdanai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LI-0050 — secops_testing | L5 (Evaluate / expert_judgment)

- **EN Stem**: Eleven months after initial certification, a government registry realizes a new cloud citizen portal launched outside the SoA, no annual internal audit occurred, and quarterly access reviews stopped after certification. Which maintenance system prevents future surveillance-audit crises?
- **ID Stem**: Sebelas bulan setelah sertifikasi awal, dinas pencatatan pemerintah menyadari portal warga cloud baru diluncurkan di luar SoA, audit internal tahunan belum berjalan, dan tinjauan akses kuartalan terhenti. Sistem pemeliharaan mana yang mencegah krisis audit pengawasan di masa depan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Monitoring, Review & Lifecycle Maintenance Cadence | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Conceal the new cloud citizen portal from the surveillance auditor until Year 3 recertification. | **ID:** Sembunyikan portal warga cloud baru dari auditor pengawasan hingga resertifikasi Tahun ke-3.
  - _Rationale EN_: Concealing material scope changes breaches certification agreements and jeopardizes active certificate validity.
  - _Rationale ID_: Menyembunyikan perubahan lingkup penting melanggar perjanjian sertifikasi dan mengancam keabsahan sertifikat.
- [   ] `opt_1`: **EN:** Pause all ISMS security reviews during non-audit months so teams maximize project velocity. | **ID:** Hentikan seluruh tinjauan keamanan ISMS pada bulan non-audit demi memaksimalkan kecepatan proyek.
  - _Rationale EN_: Treating ISMS as an annual event causes steady control decay and repeated surveillance nonconformities.
  - _Rationale ID_: Memperlakukan ISMS sebagai agenda tahunan memicu pelapukan kontrol dan ketidaksesuaian berulang.
- [KEY] `opt_2`: **EN:** Embed a 12-month calendar for audits, reviews, changes, and CB notices. | **ID:** Terapkan kalender 12 bulan untuk audit, tinjauan, perubahan, dan info CB.
  - _Rationale EN_: Correct: Automated cadence reminders, Clause 6.3 launch gates, and proactive CB updates sustain continuous certification readiness year-round.
  - _Rationale ID_: Benar: Pengingat jadwal rutin, gerbang perubahan Klausul 6.3, dan pembaruan proaktif ke CB menjaga kesiapan sertifikasi sepanjang tahun.
- [   ] `opt_3`: **EN:** Assign one junior intern two weeks before surveillance to backfill every missed quarterly task. | **ID:** Tugaskan satu staf magang dua pekan sebelum pengawasan untuk menambal semua tugas kuartalan.
  - _Rationale EN_: Last-minute scrambles cannot retroactively create missing multi-quarter operational evidence.
  - _Rationale ID_: Perbaikan mendadak tidak dapat menciptakan bukti operasional triwulanan yang terlewat secara mundur.

- **Explanation (EN)**: Keeping an ISO/IEC 27001:2022 certificate healthy across the 3-year cycle requires a 12-month BAU calendar: monthly KPI/patch checks, quarterly IAM reviews and steering updates, semi-annual drills, annual risk/SoA/internal audit/management review refreshes, and timely CB notification of material scope changes.
- **Explanation (ID)**: Menjaga sertifikat ISO/IEC 27001:2022 selama siklus 3 tahun memerlukan kalender BAU 12 bulan: pantauan KPI bulanan, tinjauan akses kuartalan, latihan semesteran, pembaruan risiko/SoA/audit internal/tinjauan manajemen tahunan, serta laporan perubahan lingkup ke CB.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

