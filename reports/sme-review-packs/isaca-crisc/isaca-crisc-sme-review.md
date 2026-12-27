# SME Offline Review Sheet — ISACA-CRISC (v1.4.0)

- **Generated**: `2026-12-27T23:05:12.997Z`
- **Package Version**: `v1.4.0`
- **Package SHA-256**: `1e3df166f810d1145b46789a6f4c6507be4c6dcb87cd7814eff24a0ea992de9f`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## ISACA-CRISC-0001 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: An Indonesian fintech board approves a moderate risk appetite for new digital lending products. When the product head asks how much monthly credit-loss variance is acceptable before halting automated approvals, which governance artifact provides that boundary?
- **ID Stem**: Dewan direksi sebuah fintech di Indonesia menyetujui selera risiko moderat untuk produk pinjaman digital baru. Ketika kepala produk menanyakan batas varians kerugian kredit bulanan sebelum persetujuan otomatis dihentikan, artefak tata kelola mana yang menetapkan batas tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Appetite, Risk Tolerance, and Risk Capacity Alignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Risk capacity ceilings representing total equity reserves required to avoid insolvency. | **ID:** Plafon kapasitas risiko yang mencerminkan total cadangan ekuitas untuk menghindari kebangkrutan.
  - _Rationale EN_: Risk capacity is the absolute maximum loss an enterprise can absorb before failing, not the operational tolerance band.
  - _Rationale ID_: Kapasitas risiko adalah batas kerugian absolut sebelum perusahaan gagal, bukan pita toleransi operasional.
- [KEY] `opt_1`: **EN:** Risk tolerance thresholds defining measurable operational variance limits. | **ID:** Ambang toleransi risiko sebagai batas varians operasional terukur.
  - _Rationale EN_: Correct: Risk tolerance operationalizes risk appetite into concrete, measurable acceptable deviations around specific business objectives.
  - _Rationale ID_: Benar: Toleransi risiko menerjemahkan selera risiko strategis ke dalam batas penyimpangan terukur pada tujuan bisnis.
- [   ] `opt_2`: **EN:** Inherent risk baselines calculated before applying any automated underwriting controls. | **ID:** Baseline risiko inheren yang dihitung sebelum menerapkan kontrol penjaminan otomatis.
  - _Rationale EN_: Inherent risk measures exposure without controls; it does not establish governance-approved acceptable variance.
  - _Rationale ID_: Risiko inheren mengukur paparan tanpa kontrol dan bukan batas varians yang disetujui tata kelola.
- [   ] `opt_3`: **EN:** Control ownership matrices for daily credit rule tuning. | **ID:** Matriks kepemilikan kontrol penyetelan aturan kredit harian.
  - _Rationale EN_: Control ownership clarifies who operates a control, not the acceptable performance variance boundary.
  - _Rationale ID_: Kepemilikan kontrol menetapkan pelaksana kontrol, bukan batas penyimpangan kinerja yang dapat diterima.

- **Explanation (EN)**: Under ISO 31000 and COSO ERM, risk appetite sets the broad strategic posture, while risk tolerance establishes the specific, measurable range of acceptable deviation around an objective.
- **Explanation (ID)**: Dalam ISO 31000 dan COSO ERM, selera risiko menetapkan sikap strategis umum, sedangkan toleransi risiko menentukan rentang penyimpangan terukur yang masih dapat diterima.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0002 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: During a quarterly risk committee review at a regional bank, the VP of Retail Banking asks the CISO to sign the risk register as Risk Owner for unencrypted legacy statement exports. Why should the VP of Retail Banking retain risk ownership?
- **ID Stem**: Saat rapat komite risiko kuartalan di bank regional, VP Retail Banking meminta CISO menandatangani daftar risiko sebagai Pemilik Risiko atas ekspor laporan nasabah yang belum terenkripsi. Mengapa VP Retail Banking harus tetap memegang kepemilikan risiko?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern (GV.RM) — Risk Management Strategy and Roles | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delegating risk ownership to the CISO automatically transfers legal liability outside the bank. | **ID:** Mendelegasikan kepemilikan risiko ke CISO otomatis memindahkan liabilitas hukum ke luar bank.
  - _Rationale EN_: Internal role assignment never transfers external legal or regulatory liability away from the enterprise.
  - _Rationale ID_: Penugasan peran internal tidak pernah mengalihkan liabilitas hukum atau regulasi keluar dari perusahaan.
- [   ] `opt_1`: **EN:** Control owners cannot report failures without risk ownership. | **ID:** Pemilik kontrol dilarang melapor tanpa kepemilikan risiko.
  - _Rationale EN_: Control owners are responsible for operating, monitoring, and reporting control status to the risk owner.
  - _Rationale ID_: Pemilik kontrol justru wajib mengoperasikan, memantau, dan melaporkan status kontrol kepada pemilik risiko.
- [KEY] `opt_2`: **EN:** Business leaders controlling process budgets and risk acceptance own the risk. | **ID:** Pemimpin bisnis pengendali anggaran proses dan keputusan risiko memegang kepemilikan.
  - _Rationale EN_: Correct: Risk ownership belongs to the business executive with authority to accept, fund, or alter the business process.
  - _Rationale ID_: Benar: Pemilik risiko adalah pimpinan bisnis yang berwenang mendanai kontrol atau menerima risiko proses tersebut.
- [   ] `opt_3`: **EN:** Security executives may only act as risk owners for cloud infrastructure and firewall rules. | **ID:** Eksekutif keamanan hanya boleh menjadi pemilik risiko untuk infrastruktur cloud dan aturan firewall.
  - _Rationale EN_: Security teams typically own security controls or IT security operations, whereas business unit risks belong to business leaders.
  - _Rationale ID_: Tim keamanan umumnya menjadi pemilik kontrol keamanan, sedangkan risiko proses bisnis tetap berada pada pemilik bisnis.

- **Explanation (EN)**: Effective risk governance separates Risk Ownership (a business executive with budget and acceptance authority) from Control Ownership (the operational lead who implements and maintains the control).
- **Explanation (ID)**: Tata kelola risiko yang efektif memisahkan Pemilik Risiko (eksekutif bisnis berwenang atas anggaran dan penerimaan risiko) dari Pemilik Kontrol (pelaksana operasional kontrol).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0003 — governance_risk | L4 (Evaluate / quantitative)

- **EN Stem**: A logistics group sets its annual cyber risk capacity at $12M. Three subsidiaries independently request risk acceptance for unpatched warehouse systems carrying residual ALEs of $4.5M, $5.2M, and $3.8M respectively. What should the Chief Risk Officer advise the executive committee?
- **ID Stem**: Sebuah grup logistik menetapkan kapasitas risiko siber tahunan sebesar $12M. Tiga anak perusahaan secara terpisah meminta penerimaan risiko sistem gudang tanpa patch dengan ALE residual masing-masing $4,5M, $5,2M, dan $3,8M. Apa yang harus disarankan Chief Risk Officer kepada komite eksekutif?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Portfolio View of Risk and Enterprise Risk Capacity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Approve all three requests since each subsidiary exposure remains under half of capacity. | **ID:** Setujui ketiga permintaan karena paparan tiap anak perusahaan masih di bawah setengah kapasitas.
  - _Rationale EN_: Evaluating risks in silos ignores portfolio aggregation and exposes the enterprise beyond its survival threshold.
  - _Rationale ID_: Menilai risiko secara terpisah mengabaikan agregasi portofolio dan melampaui batas daya tahan perusahaan.
- [   ] `opt_1`: **EN:** Raise risk appetite to $15M without board authorization. | **ID:** Naikkan selera risiko ke $15M tanpa otorisasi dewan.
  - _Rationale EN_: Risk appetite and capacity are board-level governance boundaries and cannot be altered unilaterally by management.
  - _Rationale ID_: Selera dan kapasitas risiko adalah batas tata kelola dewan direksi yang tidak dapat diubah sepihak oleh manajemen.
- [   ] `opt_2`: **EN:** Reclassify the $3.8M subsidiary exposure as an operational KPI to exclude it from ERM. | **ID:** Klasifikasikan ulang paparan $3,8M sebagai KPI operasional agar keluar dari perhitungan ERM.
  - _Rationale EN_: Relabeling a financial risk as a KPI hides real exposure and distorts enterprise risk reporting.
  - _Rationale ID_: Mengubah label risiko menjadi KPI hanya menyembunyikan paparan nyata dan mendistorsi pelaporan risiko.
- [KEY] `opt_3`: **EN:** Reject acceptance; $13.5M aggregate exposure breaches the $12M capacity. | **ID:** Tolak penerimaan; paparan agregat $13,5M melampaui kapasitas $12M.
  - _Rationale EN_: Correct: $4.5M + $5.2M + $3.8M = $13.5M, which exceeds the $12M enterprise risk capacity by $1.5M.
  - _Rationale ID_: Benar: $4,5M + $5,2M + $3,8M = $13,5M, melampaui kapasitas risiko perusahaan $12M sebesar $1,5M.

- **Explanation (EN)**: Summing the three residual exposures yields $13.5M ($4.5M + $5.2M + $3.8M), exceeding the $12M capacity by $1.5M. Enterprise governance requires portfolio-level aggregation so combined acceptances do not threaten solvency.
- **Explanation (ID)**: Penjumlahan ketiga paparan residual menghasilkan $13,5M ($4,5M + $5,2M + $3,8M), melebihi kapasitas $12M sebesar $1,5M. Tata kelola menuntut agregasi tingkat portofolio.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0004 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: Before finalizing a three-year contract with a cloud payroll provider processing 18,000 employee records, legal asks the IT risk manager which governance safeguard is most essential to include in the agreement.
- **ID Stem**: Sebelum menuntaskan kontrak tiga tahun dengan penyedia penggajian cloud yang memproses 18.000 data karyawan, tim hukum menanyakan pengamanan tata kelola paling esensial untuk dicantumkan dalam perjanjian kepada manajer risiko TI.
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern (GV.SC) — Cybersecurity Supply Chain Risk Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Right-to-audit clauses, independent assurance reports, and mandatory breach notification timelines. | **ID:** Klausul hak audit, laporan asurans independen, dan batas waktu pelaporan insiden wajib.
  - _Rationale EN_: Correct: Enforceable audit rights, third-party assurance, and breach SLAs preserve governance visibility over outsourced risk.
  - _Rationale ID_: Benar: Hak audit, laporan asurans independen, dan SLA notifikasi insiden menjaga visibilitas tata kelola atas risiko pihak ketiga.
- [   ] `opt_1`: **EN:** A clause granting the enterprise full administrative root access to the vendor multi-tenant database. | **ID:** Klausul yang memberi perusahaan akses root penuh ke basis data multi-tenant milik vendor.
  - _Rationale EN_: Multi-tenant SaaS providers cannot grant customer root access without violating isolation for other tenants.
  - _Rationale ID_: Penyedia SaaS multi-tenant tidak dapat memberi akses root kepada pelanggan tanpa melanggar isolasi tenant lain.
- [   ] `opt_2`: **EN:** An informal verbal commitment from the vendor account manager to follow industry best practices. | **ID:** Komitmen lisan informal dari manajer akun vendor untuk mengikuti praktik terbaik industri.
  - _Rationale EN_: Informal assurances lack legal enforceability and cannot satisfy regulatory or audit requirements.
  - _Rationale ID_: Komitmen lisan tidak memiliki kekuatan hukum dan gagal memenuhi standar audit maupun kepatuhan.
- [   ] `opt_3`: **EN:** Waiving vendor background checks whenever the provider hosts workloads in a certified data center. | **ID:** Menghapus pemeriksaan latar belakang vendor apabila beban kerja dihosting di pusat data tersertifikasi.
  - _Rationale EN_: Physical data center certification covers facility controls, not vendor application security, personnel, or governance.
  - _Rationale ID_: Sertifikasi pusat data hanya mencakup kontrol fisik, bukan keamanan aplikasi atau tata kelola vendor.

- **Explanation (EN)**: Outsourcing processing does not outsource accountability. Contracts for critical processors must mandate independent assurance (e.g., SOC 2 Type II), audit rights, and strict incident notification SLAs.
- **Explanation (ID)**: Alih daya pemrosesan tidak mengalihkan akuntabilitas. Kontrak vendor kritis wajib memuat asurans independen, hak audit, serta tenggat pelaporan insiden.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0005 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: A manufacturing division requests an indefinite waiver from endpoint encryption for an outdated quality-testing terminal that crashes when encrypted. How should the IT risk practitioner structure the exception workflow?
- **ID Stem**: Divisi manufaktur meminta pengecualian permanen dari enkripsi endpoint untuk terminal uji kualitas lama yang macet saat dienkripsi. Bagaimana praktisi risiko TI harus menyusun alur pengecualian tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Program Management (PM-9) & Planning (PL-2) — Risk Exceptions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Allow the local plant supervisor to approve the waiver privately without updating the risk register. | **ID:** Izinkan pengawas pabrik menyetujui pengecualian secara tertutup tanpa memperbarui daftar risiko.
  - _Rationale EN_: Unrecorded local approvals bypass governance visibility and prevent aggregate risk tracking.
  - _Rationale ID_: Persetujuan lokal yang tidak tercatat menghilangkan visibilitas tata kelola dan pelacakan risiko agregat.
- [KEY] `opt_1`: **EN:** Require compensating controls, formal risk owner sign-off, and a fixed expiration review date. | **ID:** Wajibkan kontrol kompensasi, persetujuan resmi pemilik risiko, dan tanggal kedaluwarsa peninjauan.
  - _Rationale EN_: Correct: Time-bound exceptions with compensating controls and documented risk acceptance prevent permanent unmonitored exposure.
  - _Rationale ID_: Benar: Pengecualian berbatas waktu dengan kontrol kompensasi dan persetujuan pemilik risiko mencegah paparan permanen tanpa pantauan.
- [   ] `opt_2`: **EN:** Grant a permanent exemption so plant operations never need to revisit the legacy terminal. | **ID:** Berikan pengecualian permanen agar operasi pabrik tidak perlu meninjau ulang terminal lama.
  - _Rationale EN_: Permanent waivers allow risk to persist indefinitely even after upgrade paths or new threats emerge.
  - _Rationale ID_: Pengecualian permanen membiarkan risiko bertahan tanpa evaluasi ulang saat ancaman atau opsi pembaruan muncul.
- [   ] `opt_3`: **EN:** Delete the encryption policy requirement from the corporate standard to eliminate the exception. | **ID:** Hapus kewajiban enkripsi dari standar korporat agar tidak ada lagi pengecualian.
  - _Rationale EN_: Weakening enterprise standards for one legacy asset exposes all modern endpoints across the organization.
  - _Rationale ID_: Melemahkan standar perusahaan demi satu aset lama akan membahayakan seluruh endpoint modern lainnya.

- **Explanation (EN)**: NIST SP 800-53 and enterprise risk governance require waivers to be time-bound, backed by compensating controls (such as network isolation and physical locks), and periodically re-evaluated.
- **Explanation (ID)**: NIST SP 800-53 dan tata kelola risiko mensyaratkan pengecualian berbatas waktu, disertai kontrol kompensasi seperti isolasi jaringan, dan ditinjau berkala.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0006 — governance_risk | L2 (Analyze / conceptual)

- **EN Stem**: To save headcount, a mid-sized insurer proposes having its Internal Audit IT lead co-manage daily firewall rule approvals and then sign the annual network compliance audit. Which governance principle does this violate?
- **ID Stem**: Untuk menghemat staf, sebuah perusahaan asuransi mengusulkan agar kepala audit TI ikut menyetujui perubahan aturan firewall harian lalu menandatangani audit kepatuhan jaringan tahunan. Prinsip tata kelola mana yang dilanggar?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Governance Structure and Assurance Independence | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** First-line IT administrators cannot implement controls without prior approval from external regulators. | **ID:** Administrator TI lini pertama tidak boleh menerapkan kontrol tanpa izin awal regulator eksternal.
  - _Rationale EN_: First-line management owns day-to-day control execution internally without external regulator pre-approval.
  - _Rationale ID_: Manajemen lini pertama menjalankan kontrol harian secara internal tanpa harus menunggu persetujuan regulator.
- [   ] `opt_1`: **EN:** Firewall reviews belong solely to external pentesters. | **ID:** Tinjauan firewall hanya tugas penguji penetrasi eksternal.
  - _Rationale EN_: Routine firewall rule governance is an internal operational and second-line oversight duty, not an external pentest task.
  - _Rationale ID_: Tata kelola aturan firewall adalah tugas operasional internal, bukan tugas eksklusif penguji penetrasi eksternal.
- [KEY] `opt_2`: **EN:** Third-line audit independence fails when auditors operate controls they audit. | **ID:** Independensi audit lini ketiga gagal saat auditor mengoperasikan kontrol.
  - _Rationale EN_: Correct: Self-review destroys audit objectivity; the third line cannot both operate controls and independently assure them.
  - _Rationale ID_: Benar: Penilaian atas pekerjaan sendiri merusak objektivitas audit; lini ketiga tidak boleh mengoperasikan sekaligus mengaudit kontrol.
- [   ] `opt_3`: **EN:** Second-line risk teams are forbidden from communicating threat intelligence to firewall engineers. | **ID:** Tim risiko lini kedua dilarang menyampaikan intelijen ancaman kepada teknisi firewall.
  - _Rationale EN_: Collaboration and advisory communication between lines is encouraged as long as decision independence is preserved.
  - _Rationale ID_: Kolaborasi dan berbagi intelijen antar lini justru dianjurkan selama independensi keputusan tetap terjaga.

- **Explanation (EN)**: Under the Three Lines Model, first-line management owns and operates controls, second-line risk provides oversight and frameworks, and third-line internal audit provides independent assurance without management responsibilities.
- **Explanation (ID)**: Dalam Model Tiga Lini, lini pertama mengoperasikan kontrol, lini kedua mengawasi kerangka risiko, dan lini ketiga memberikan asurans independen tanpa peran operasional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0007 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: Before presenting the annual cyber risk update to the Audit Committee, the IT Risk Director notices the draft deck lists 4,200 unpatched CVEs and raw SIEM alert volumes. How should the director reframe the report for board-level decision-making?
- **ID Stem**: Sebelum memaparkan pembaruan risiko siber tahunan ke Komite Audit, Direktur Risiko TI melihat draf paparan hanya berisi 4.200 CVE belum ditambal dan volume alert SIEM mentah. Bagaimana ia harus membingkai ulang laporan agar mendukung keputusan dewan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern (GV.OC & GV.RM) — Organizational Context and Board Oversight | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Include full packet-capture dumps and CVE severity scores so directors can prioritize server patches. | **ID:** Sertakan dump paket jaringan penuh dan skor CVE agar direksi dapat memprioritaskan patch server.
  - _Rationale EN_: Technical packet logs overwhelm board directors and push operational patching decisions onto governance.
  - _Rationale ID_: Log paket teknis membebani direksi dan memindahkan keputusan patching operasional ke ranah tata kelola.
- [   ] `opt_1`: **EN:** Present only green compliance checklists to reassure the board that security spending is sufficient. | **ID:** Tampilkan hanya daftar periksa kepatuhan hijau untuk meyakinkan dewan bahwa anggaran keamanan cukup.
  - _Rationale EN_: Selective green reporting conceals material risk exposure and undermines fiduciary oversight.
  - _Rationale ID_: Pelaporan yang hanya menonjolkan status hijau menyembunyikan risiko material dan merusak pengawasan fidusia.
- [   ] `opt_2`: **EN:** Replace loss estimates with qualitative labels only. | **ID:** Ganti estimasi kerugian dengan label kualitatif saja.
  - _Rationale EN_: Removing financial context makes it harder for boards to evaluate cost-benefit trade-offs.
  - _Rationale ID_: Menghilangkan konteks finansial menyulitkan dewan dalam menimbang rasio biaya dan manfaat mitigasi.
- [KEY] `opt_3`: **EN:** Map exposures to business processes, loss ranges, and risk appetite status. | **ID:** Petakan paparan ke proses bisnis, rentang rugi, dan status selera risiko.
  - _Rationale EN_: Correct: Boards govern business outcomes and capital allocation, so risk must be translated into business impact and appetite alignment.
  - _Rationale ID_: Benar: Dewan mengarahkan hasil bisnis dan alokasi modal, sehingga risiko harus diterjemahkan menjadi dampak bisnis dan posisi selera risiko.

- **Explanation (EN)**: Effective board reporting translates technical vulnerabilities into business-process impact, quantified exposure ranges, trend lines against risk appetite, and clear investment trade-offs.
- **Explanation (ID)**: Pelaporan dewan yang efektif menerjemahkan kerentanan teknis menjadi dampak proses bisnis, estimasi kerugian, tren terhadap selera risiko, dan opsi investasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0008 — governance_risk | L2 (Apply / short_case)

- **EN Stem**: An e-commerce company discovers that 35% of product engineers paste proprietary pricing algorithms into free external generative AI tools to speed up debugging. What is the most effective first governance response?
- **ID Stem**: Sebuah perusahaan e-commerce menemukan 35% insinyur produk menempelkan algoritma penetapan harga milik perusahaan ke alat AI generatif publik gratis untuk mempercepat debugging. Apa respons tata kelola awal yang paling efektif?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern (GV.PO) & Protect (PR.DS) — Emerging Technology Data Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Issue an AI acceptable-use policy, enterprise AI workspace, and DLP guardrails. | **ID:** Tetapkan kebijakan AI, ruang kerja AI enterprise, dan pagar DLP.
  - _Rationale EN_: Correct: Pairing clear policy with a secure enterprise alternative and technical DLP addresses both root demand and data leakage.
  - _Rationale ID_: Benar: Menggabungkan kebijakan jelas, alternatif enterprise yang aman, dan kontrol DLP menangani kebutuhan kerja sekaligus kebocoran data.
- [   ] `opt_1`: **EN:** Block developer documentation sites until NDAs are signed. | **ID:** Blokir situs dokumentasi pengembang hingga NDA ditandatangani.
  - _Rationale EN_: Blocking developer documentation halts productivity without providing a governed AI workflow or DLP inspection.
  - _Rationale ID_: Memblokir dokumentasi pengembang melumpuhkan produktivitas tanpa menyediakan alur AI yang terkelola.
- [   ] `opt_2`: **EN:** Ignore the practice because free public AI models automatically delete prompts after every session. | **ID:** Abaikan praktik tersebut karena model AI publik gratis otomatis menghapus prompt setelah tiap sesi.
  - _Rationale EN_: Free consumer AI tiers frequently retain prompts for model training or logging unless enterprise agreements prohibit it.
  - _Rationale ID_: Layanan AI publik gratis sering menyimpan prompt untuk pelatihan model kecuali dilarang kontrak enterprise.
- [   ] `opt_3`: **EN:** Transfer intellectual property risk by purchasing cyber insurance covering employee prompt leaks. | **ID:** Alihkan risiko kekayaan intelektual dengan membeli asuransi siber yang menanggung kebocoran prompt.
  - _Rationale EN_: Insurance does not prevent IP exposure or restore lost competitive advantage once proprietary algorithms leak.
  - _Rationale ID_: Asuransi tidak mencegah hilangnya keunggulan kompetitif setelah algoritma rahasia terpapar ke pihak luar.

- **Explanation (EN)**: Shadow AI thrives when teams lack sanctioned tools. Effective governance pairs acceptable-use rules with enterprise-contracted AI workspaces (zero data retention) and DLP monitoring.
- **Explanation (ID)**: Shadow AI tumbuh saat tim tidak memiliki alat resmi. Tata kelola efektif memadukan kebijakan penggunaan, ruang kerja AI enterprise tanpa retensi data, dan DLP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0009 — governance_risk | L2 (Analyze / conceptual)

- **EN Stem**: After revising branch bonuses to deduct payouts whenever an operational near-miss is logged, a bank sees reported security incidents drop 70% while fraud losses double. What governance flaw explains this pattern?
- **ID Stem**: Setelah mengubah bonus cabang dengan memotong insentif setiap kali insiden nyaris celaka dicatat, sebuah bank melihat laporan insiden turun 70% namun kerugian penipuan berlipat ganda. Kelemahan tata kelola mana yang menjelaskan pola ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Governance and Culture — Ethical Behavior and Risk Escalation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Risk tolerance was set too low for branch managers to process legitimate customer transactions. | **ID:** Toleransi risiko ditetapkan terlalu rendah bagi manajer cabang untuk memproses transaksi nasabah.
  - _Rationale EN_: The issue is a perverse reporting disincentive, not transaction processing limits.
  - _Rationale ID_: Masalah utamanya adalah disinsentif pelaporan, bukan batas pemrosesan transaksi nasabah.
- [KEY] `opt_1`: **EN:** Punitive incentives discourage risk escalation and hide early warning signals. | **ID:** Insentif hukuman menekan eskalasi risiko dan menyembunyikan sinyal dini.
  - _Rationale EN_: Correct: Penalizing near-miss logging drives underreporting, depriving risk teams of leading indicators before losses escalate.
  - _Rationale ID_: Benar: Menghukum pencatatan near-miss mendorong penyembunyian insiden sehingga indikator dini tidak terlihat sebelum kerugian membesar.
- [   ] `opt_2`: **EN:** Fraudsters stopped targeting the bank branches because bonus deductions improved staff vigilance. | **ID:** Penipu berhenti menargetkan cabang bank karena pemotongan bonus meningkatkan kewaspadaan staf.
  - _Rationale EN_: Doubled fraud losses prove threats did not stop; staff merely stopped reporting early indicators.
  - _Rationale ID_: Kerugian penipuan yang berlipat ganda membuktikan ancaman tetap ada dan staf hanya berhenti melapor.
- [   ] `opt_3`: **EN:** Replace near-miss logs with annual financial audits. | **ID:** Ganti catatan near-miss dengan audit keuangan tahunan.
  - _Rationale EN_: Annual financial audits are lagging reviews and cannot replace real-time operational risk reporting.
  - _Rationale ID_: Audit keuangan tahunan bersifat tertinggal dan tidak dapat menggantikan pelaporan risiko operasional harian.

- **Explanation (EN)**: COSO ERM emphasizes that risk culture and compensation incentives must reward timely escalation of near-misses and control weaknesses rather than punishing transparency.
- **Explanation (ID)**: COSO ERM menekankan bahwa budaya risiko dan insentif harus mendorong keterbukaan atas near-miss serta kelemahan kontrol, bukan menghukum pelapor.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0010 — governance_risk | L1 (Remember / conceptual)

- **EN Stem**: When should an enterprise IT risk register be updated beyond its scheduled annual review cycle?
- **ID Stem**: Kapan daftar risiko TI perusahaan harus diperbarui di luar siklus tinjauan tahunan terjadwal?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Management Process — Maintain and Monitor Risk | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Exclusively when the Chief Financial Officer approves a new fiscal-year capital budget. | **ID:** Hanya ketika Chief Financial Officer menyetujui anggaran belanja modal tahun buku baru.
  - _Rationale EN_: Risk register updates follow threat and business changes, not solely annual budgeting milestones.
  - _Rationale ID_: Pembaruan daftar risiko mengikuti perubahan ancaman dan bisnis, bukan semata jadwal anggaran tahunan.
- [   ] `opt_1`: **EN:** Once every five years when facility leases renew. | **ID:** Sekali setiap lima tahun saat sewa fasilitas diperbarui.
  - _Rationale EN_: A five-year update cadence is far too slow for dynamic IT environments and evolving threats.
  - _Rationale ID_: Siklus lima tahunan terlalu lambat untuk lingkungan TI yang dinamis dan ancaman yang terus berubah.
- [KEY] `opt_2`: **EN:** Whenever major architecture changes, new laws, or incidents alter exposure. | **ID:** Saat perubahan arsitektur besar, regulasi baru, atau insiden mengubah risiko.
  - _Rationale EN_: Correct: Event-driven triggers ensure the risk register reflects current threats, assets, and control effectiveness.
  - _Rationale ID_: Benar: Pemicu berbasis peristiwa memastikan daftar risiko selalu mencerminkan ancaman, aset, dan efektivitas kontrol terkini.
- [   ] `opt_3`: **EN:** Only after external auditors issue formal findings during statutory year-end compliance checks. | **ID:** Hanya setelah auditor eksternal menerbitkan temuan resmi saat pemeriksaan kepatuhan akhir tahun.
  - _Rationale EN_: Waiting for annual audit findings leaves newly introduced risks unmanaged for months.
  - _Rationale ID_: Menunggu temuan audit tahunan membiarkan risiko baru tidak terkelola selama berbulan-bulan.

- **Explanation (EN)**: NIST SP 800-30 emphasizes continuous risk monitoring: risk registers must be updated both periodically and on event triggers such as cloud migrations, M&A, incidents, or regulatory shifts.
- **Explanation (ID)**: NIST SP 800-30 menekankan pemantauan berkelanjutan: daftar risiko harus diperbarui secara berkala maupun saat ada pemicu perubahan besar atau insiden.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0011 — governance_risk | L4 (Evaluate / analytical)

- **EN Stem**: A fintech operating across Jakarta, Singapore, and Frankfurt faces overlapping audits for local privacy laws, ISO 27001, and payment standards. Which governance strategy minimizes compliance duplication without missing strict local mandates?
- **ID Stem**: Sebuah fintech yang beroperasi di Jakarta, Singapura, dan Frankfurt menghadapi audit berulang untuk hukum privasi lokal, ISO 27001, dan standar pembayaran. Strategi tata kelola mana yang menekan duplikasi kepatuhan tanpa melewatkan mandat lokal yang ketat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern (GV.OC) — Legal, Regulatory, and Contractual Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run separate control teams and evidence silos per country. | **ID:** Pertahankan tim kontrol dan repositori bukti terpisah tiap negara.
  - _Rationale EN_: Siloed compliance teams multiply audit costs and create inconsistent control interpretations.
  - _Rationale ID_: Tim kepatuhan yang terpisah-pisah menggandakan biaya audit dan memicu inkonsistensi interpretasi kontrol.
- [   ] `opt_1`: **EN:** Select the least restrictive regional privacy law as the global baseline for all offices. | **ID:** Pilih hukum privasi regional yang paling longgar sebagai standar global bagi seluruh kantor.
  - _Rationale EN_: Using the lowest common denominator violates stricter statutory obligations in other jurisdictions.
  - _Rationale ID_: Memakai standar paling longgar akan melanggar kewajiban hukum yang lebih ketat di yurisdiksi lain.
- [   ] `opt_2`: **EN:** Outsource all regulatory interpretation to cloud hosting providers through standard terms of service. | **ID:** Alihkan seluruh interpretasi regulasi kepada penyedia cloud melalui ketentuan layanan standar.
  - _Rationale EN_: Cloud providers do not assume regulatory compliance accountability for customer data processing decisions.
  - _Rationale ID_: Penyedia cloud tidak mengambil alih akuntabilitas kepatuhan regulasi atas keputusan pemrosesan data pelanggan.
- [KEY] `opt_3`: **EN:** Adopt a unified control framework with jurisdictional delta addenda. | **ID:** Terapkan kerangka kontrol terpadu dengan adendum khusus yurisdiksi.
  - _Rationale EN_: Correct: Harmonized control mapping enables collect-once, comply-many evidence while honoring strict local rules.
  - _Rationale ID_: Benar: Pemetaan kontrol terpadu memungkinkan bukti dikumpulkan sekali untuk banyak standar sambil tetap mematuhi aturan lokal khusus.

- **Explanation (EN)**: A unified control framework (e.g., anchored on NIST CSF 2.0 or NIST SP 800-53) consolidates overlapping controls and evidence collection while preserving delta controls for strict local laws.
- **Explanation (ID)**: Kerangka kontrol terpadu menyatukan kontrol dan pengumpulan bukti yang tumpang tindih sambil tetap memelihara kontrol tambahan untuk hukum lokal yang lebih ketat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0012 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: An IT project manager discovers that delaying a database upgrade leaves a $900,000 residual exposure, whereas corporate policy caps project-level risk acceptance at $100,000. What is the required governance action?
- **ID Stem**: Seorang manajer proyek TI menemukan bahwa penundaan pembaruan basis data menyisakan paparan residual $900.000, sementara kebijakan perusahaan membatasi wewenang penerimaan risiko tingkat proyek di $100.000. Apa tindakan tata kelola yang wajib dilakukan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment Authority and Escalation Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Escalate the $900,000 residual risk to the authorized executive risk committee for decision. | **ID:** Eskalasikan risiko residual $900.000 tersebut kepada komite risiko eksekutif yang berwenang.
  - _Rationale EN_: Correct: Risk acceptance above delegated authority is invalid and must escalate to the governance tier holding that authority.
  - _Rationale ID_: Benar: Penerimaan risiko di atas batas wewenang tidak sah dan harus dieskalasikan ke tingkat tata kelola yang berwenang.
- [   ] `opt_1`: **EN:** Split the $900,000 risk into ten $90,000 entries so the project manager can approve each one. | **ID:** Pecah risiko $900.000 menjadi sepuluh entri $90.000 agar manajer proyek dapat menyetujui semuanya.
  - _Rationale EN_: Artificially splitting risk entries circumvents governance thresholds and hides true exposure.
  - _Rationale ID_: Memecah entri risiko secara artifisial mengakali batas tata kelola dan menyembunyikan paparan sebenarnya.
- [   ] `opt_2`: **EN:** Proceed with deployment and schedule a risk review six months after production launch. | **ID:** Lanjutkan peluncuran dan jadwalkan tinjauan risiko enam bulan setelah sistem berjalan di produksi.
  - _Rationale EN_: Deploying with unapproved excess exposure violates risk governance and exposes the business prematurely.
  - _Rationale ID_: Meluncurkan sistem dengan paparan berlebih tanpa persetujuan melanggar tata kelola risiko.
- [   ] `opt_3`: **EN:** Downgrade the impact rating qualitatively from high to low to fit within project authority. | **ID:** Turunkan peringkat dampak secara kualitatif dari tinggi ke rendah agar masuk wewenang proyek.
  - _Rationale EN_: Manipulating risk ratings to bypass escalation undermines enterprise risk integrity.
  - _Rationale ID_: Memanipulasi peringkat risiko demi menghindari eskalasi merusak integritas manajemen risiko perusahaan.

- **Explanation (EN)**: Delegated risk acceptance limits protect the enterprise from localized decisions creating material exposure. Breaches above delegated thresholds require formal escalation.
- **Explanation (ID)**: Batas wewenang penerimaan risiko melindungi perusahaan dari keputusan lokal yang menimbulkan paparan material; pelampauan batas wajib dieskalasikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0013 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: How does ISO 31000 frame the primary purpose of enterprise IT risk management in relation to business strategy?
- **ID Stem**: Bagaimana ISO 31000 membingkai tujuan utama manajemen risiko TI perusahaan dalam hubungannya dengan strategi bisnis?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Purpose and Principles — Value Creation and Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Centralizing every operational IT decision inside the legal department to prevent mistakes. | **ID:** Memusatkan seluruh keputusan TI operasional di departemen hukum guna mencegah kesalahan.
  - _Rationale EN_: Legal advises on statutory exposure; operational agility requires distributed risk-informed decision-making.
  - _Rationale ID_: Tim hukum memberi nasihat regulasi, sedangkan kelincahan operasional membutuhkan keputusan berbasis risiko di unit bisnis.
- [KEY] `opt_1`: **EN:** Creating and protecting value through informed strategic decisions. | **ID:** Menciptakan dan melindungi nilai lewat keputusan strategis terukur.
  - _Rationale EN_: Correct: ISO 31000 defines the core purpose of risk management as creating and protecting value.
  - _Rationale ID_: Benar: ISO 31000 menetapkan tujuan utama manajemen risiko sebagai penciptaan dan perlindungan nilai perusahaan.
- [   ] `opt_2`: **EN:** Eliminating all technology uncertainty by freezing production software changes each year. | **ID:** Menghilangkan seluruh ketidakpastian teknologi dengan membekukan perubahan perangkat lunak produksi setiap tahun.
  - _Rationale EN_: Zero risk is impossible and freezing change destroys competitiveness; risk management optimizes risk-reward.
  - _Rationale ID_: Risiko nol tidak realistis dan membekukan perubahan justru mematikan daya saing bisnis.
- [   ] `opt_3`: **EN:** Generating annual compliance paperwork for auditors. | **ID:** Menghasilkan dokumen kepatuhan tahunan bagi auditor.
  - _Rationale EN_: Compliance documentation is a byproduct of governance, not the strategic purpose of risk management.
  - _Rationale ID_: Dokumen kepatuhan hanyalah keluaran pendukung, bukan tujuan strategis manajemen risiko.

- **Explanation (EN)**: ISO 31000:2018 states that the purpose of risk management is the creation and protection of value, improving performance, encouraging innovation, and supporting achievement of objectives.
- **Explanation (ID)**: ISO 31000:2018 menegaskan bahwa tujuan manajemen risiko adalah menciptakan dan melindungi nilai, meningkatkan kinerja, serta mendukung pencapaian tujuan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0014 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A junior analyst logs "ransomware" as a standalone entry in the corporate risk register. According to NIST SP 800-30, which four elements must be combined to form an actionable risk scenario?
- **ID Stem**: Seorang analis junior mencatat "ransomware" sebagai entri tunggal di daftar risiko perusahaan. Menurut NIST SP 800-30, empat elemen mana yang harus dipadukan untuk membentuk skenario risiko yang dapat ditindaklanjuti?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Model — Threats, Vulnerabilities, Likelihood, and Impact | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Employee salary band, office floor plan, parking capacity, and annual holiday calendar. | **ID:** Golongan gaji karyawan, denah kantor, kapasitas parkir, dan kalender libur tahunan.
  - _Rationale EN_: Administrative HR details are unrelated to technical threat-vulnerability-impact modeling.
  - _Rationale ID_: Detail administratif SDM tidak berkaitan dengan pemodelan ancaman, kerentanan, dan dampak teknis.
- [   ] `opt_1`: **EN:** Firewall brand, antivirus version, key size, and rack temp. | **ID:** Merek firewall, versi antivirus, panjang kunci, dan suhu rak.
  - _Rationale EN_: Control attributes describe safeguards rather than the full threat-vulnerability-asset-impact scenario.
  - _Rationale ID_: Atribut kontrol menggambarkan pengamanan, bukan skenario lengkap ancaman, kerentanan, aset, dan dampak.
- [KEY] `opt_2`: **EN:** Threat event, exploitable vulnerability, affected asset, and business impact. | **ID:** Peristiwa ancaman, kerentanan, aset terdampak, dan dampak bisnis.
  - _Rationale EN_: Correct: Risk exists where a threat exploits a vulnerability on an asset, creating likelihood and business impact.
  - _Rationale ID_: Benar: Risiko muncul saat ancaman mengeksploitasi kerentanan pada aset sehingga menimbulkan kemungkinan dan dampak bisnis.
- [   ] `opt_3`: **EN:** Vendor name, software license cost, hardware serial number, and helpdesk ticket volume. | **ID:** Nama vendor, biaya lisensi perangkat lunak, nomor seri perangkat keras, dan volume tiket helpdesk.
  - _Rationale EN_: Asset inventory metadata alone does not describe threat mechanics, vulnerability, or business impact.
  - _Rationale ID_: Metadata inventaris aset saja tidak menjelaskan mekanisme ancaman, kerentanan, maupun dampak bisnis.

- **Explanation (EN)**: NIST SP 800-30 defines risk as a function of the likelihood of a given threat-source exercising a particular potential vulnerability, and the resulting impact on organizational assets.
- **Explanation (ID)**: NIST SP 800-30 mendefinisikan risiko sebagai fungsi kemungkinan sumber ancaman mengeksploitasi kerentanan pada aset serta dampak bisnis yang ditimbulkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0015 — architecture_eng | L2 (Apply / quantitative)

- **EN Stem**: An e-commerce checkout cluster is valued at $2,000,000. A severe DDoS outage carries an Exposure Factor of 25% per event and an Annualized Rate of Occurrence (ARO) of 0.40. What is the Annualized Loss Expectancy (ALE)?
- **ID Stem**: Klaster checkout e-commerce bernilai $2.000.000. Gangguan DDoS berat memiliki Exposure Factor 25% per kejadian dengan Annualized Rate of Occurrence (ARO) 0,40. Berapa Annualized Loss Expectancy (ALE) skenario ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Assessment Methodology — Quantitative Risk Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $500,000 per year because each outage destroys one quarter of the cluster. | **ID:** $500.000 per tahun karena setiap gangguan merusak seperempat nilai klaster.
  - _Rationale EN_: $500,000 is the Single Loss Expectancy (SLE), not the annualized figure adjusted by ARO = 0.40.
  - _Rationale ID_: $500.000 adalah Single Loss Expectancy (SLE), bukan nilai tahunan yang telah dikalikan ARO 0,40.
- [   ] `opt_1`: **EN:** $800,000 per year by multiplying $2,000,000 directly by the 0.40 ARO. | **ID:** $800.000 per tahun dengan mengalikan $2.000.000 langsung dengan ARO 0,40.
  - _Rationale EN_: Multiplying Asset Value by ARO omits the 25% Exposure Factor, assuming 100% total asset loss.
  - _Rationale ID_: Mengalikan nilai aset langsung dengan ARO mengabaikan Exposure Factor 25% dan mengasumsikan kerugian total 100%.
- [   ] `opt_2`: **EN:** $125,000 per year by dividing the $500,000 SLE by four. | **ID:** $125.000 per tahun dengan membagi $500.000 SLE dengan angka empat.
  - _Rationale EN_: Dividing SLE by 4 corresponds to ARO = 0.25 rather than the stated ARO of 0.40.
  - _Rationale ID_: Membagi SLE dengan 4 mencerminkan ARO 0,25, bukan ARO 0,40 sebagaimana soal.
- [KEY] `opt_3`: **EN:** $200,000 per year ($500,000 SLE multiplied by 0.40 ARO). | **ID:** $200.000 per tahun ($500.000 SLE dikalikan 0,40 ARO).
  - _Rationale EN_: Correct: SLE = $2,000,000 × 0.25 = $500,000; ALE = $500,000 × 0.40 = $200,000.
  - _Rationale ID_: Benar: SLE = $2.000.000 × 0,25 = $500.000; ALE = $500.000 × 0,40 = $200.000.

- **Explanation (EN)**: First compute Single Loss Expectancy: SLE = Asset Value × Exposure Factor = $2,000,000 × 25% = $500,000. Then compute Annualized Loss Expectancy: ALE = SLE × ARO = $500,000 × 0.40 = $200,000.
- **Explanation (ID)**: Hitung SLE terlebih dahulu: $2.000.000 × 25% = $500.000. Lalu hitung ALE: $500.000 × 0,40 = $200.000 per tahun.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0016 — architecture_eng | L4 (Evaluate / quantitative)

- **EN Stem**: Before mitigation, a payment API faces an ALE of $300,000. Deploying an automated WAF and DDoS service costs $60,000 annually and reduces the residual ALE to $90,000. What is the Return on Security Investment (ROSI)?
- **ID Stem**: Sebelum mitigasi, API pembayaran menghadapi ALE $300.000. Layanan WAF dan mitigasi DDoS otomatis berbiaya $60.000 per tahun dan menurunkan ALE residual menjadi $90.000. Berapa Return on Security Investment (ROSI) dari kontrol ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment — Cost-Benefit Evaluation of Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 250%, yielding $150,000 in net annual risk reduction above the $60,000 control cost. | **ID:** 250%, menghasilkan pengurangan risiko bersih $150.000 per tahun di atas biaya kontrol $60.000.
  - _Rationale EN_: Correct: Risk reduction = $300,000 - $90,000 = $210,000; ROSI = ($210,000 - $60,000) / $60,000 = 2.50 (250%).
  - _Rationale ID_: Benar: Penurunan risiko = $300.000 - $90.000 = $210.000; ROSI = ($210.000 - $60.000) / $60.000 = 250%.
- [   ] `opt_1`: **EN:** 350%, calculated by dividing the $210,000 gross risk reduction by $60,000 without subtracting cost. | **ID:** 350%, dihitung dengan membagi penurunan risiko kotor $210.000 dengan $60.000 tanpa mengurangi biaya.
  - _Rationale EN_: Failing to subtract the $60,000 control cost in the numerator overstates net return.
  - _Rationale ID_: Tidak mengurangi biaya kontrol $60.000 pada pembilang akan melebih-lebihkan imbal hasil bersih.
- [   ] `opt_2`: **EN:** 50%, calculated by dividing the $90,000 residual ALE by the $180,000 budget. | **ID:** 50%, dihitung dengan membagi ALE residual $90.000 dengan anggaran $180.000.
  - _Rationale EN_: ROSI measures net risk reduction relative to control cost, not residual ALE over an arbitrary figure.
  - _Rationale ID_: ROSI mengukur pengurangan risiko bersih terhadap biaya kontrol, bukan rasio ALE residual.
- [   ] `opt_3`: **EN:** 150%, assuming the $90,000 residual ALE is subtracted twice from the initial exposure. | **ID:** 150%, dengan mengasumsikan ALE residual $90.000 dikurangkan dua kali dari paparan awal.
  - _Rationale EN_: Subtracting residual ALE twice understates the actual risk reduction achieved by the control.
  - _Rationale ID_: Mengurangkan ALE residual dua kali mengecilkan nilai pengurangan risiko yang sebenarnya dicapai.

- **Explanation (EN)**: ROSI = ((ALE_before - ALE_after) - Control Cost) / Control Cost = (($300,000 - $90,000) - $60,000) / $60,000 = ($210,000 - $60,000) / $60,000 = $150,000 / $60,000 = 250%.
- **Explanation (ID)**: ROSI = (($300.000 - $90.000) - $60.000) / $60.000 = $150.000 / $60.000 = 250%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0017 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: A regional bank evaluates launching an unhosted crypto-wallet feature projected to earn $120,000 annually, while potential regulatory fines and compliance remediation exceed $8M with no feasible technical control to eliminate sanctions exposure. Which risk response is most prudent?
- **ID Stem**: Sebuah bank regional mengevaluasi peluncuran fitur dompet kripto non-kustodian dengan proyeksi pendapatan $120.000 per tahun, sedangkan potensi denda regulasi melebihi $8M tanpa kontrol teknis memadai untuk menghapus risiko sanksi. Respons risiko mana yang paling bijak?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment Options — Avoiding, Reducing, Sharing, Retaining | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Risk mitigation via a user compliance waiver pop-up. | **ID:** Mitigasi risiko lewat pop-up penafian kepatuhan.
  - _Rationale EN_: User disclaimers cannot waive statutory sanctions or anti-money-laundering obligations.
  - _Rationale ID_: Penafian pengguna tidak dapat menghapus kewajiban hukum sanksi maupun kepatuhan anti-pencucian uang.
- [KEY] `opt_1`: **EN:** Risk avoidance by canceling the unhosted wallet feature before launch. | **ID:** Penghindaran risiko dengan membatalkan fitur dompet non-kustodian sebelum diluncurkan.
  - _Rationale EN_: Correct: Risk avoidance eliminates exposure by choosing not to engage in an activity whose risk far outweighs its value.
  - _Rationale ID_: Benar: Penghindaran risiko menghapus paparan dengan tidak menjalankan aktivitas yang risikonya jauh melampaui manfaat.
- [   ] `opt_2`: **EN:** Risk acceptance because $120,000 in annual revenue justifies absorbing regulatory penalties. | **ID:** Penerimaan risiko karena pendapatan $120.000 per tahun sepadan untuk menanggung denda regulasi.
  - _Rationale EN_: Accepting an $8M+ exposure for $120,000 in revenue violates fiduciary prudence and risk appetite.
  - _Rationale ID_: Menerima paparan $8M+ demi pendapatan $120.000 melanggar kehati-hatian bisnis dan selera risiko.
- [   ] `opt_3`: **EN:** Risk transfer by purchasing a $500,000 cyber insurance policy to cover statutory fines. | **ID:** Transfer risiko dengan membeli polis asuransi siber $500.000 untuk menanggung denda hukum.
  - _Rationale EN_: Statutory regulatory fines are often uninsurable and $500,000 covers only a fraction of $8M+.
  - _Rationale ID_: Denda regulasi umumnya tidak dapat diasuransikan dan nilai polis jauh di bawah paparan $8M+.

- **Explanation (EN)**: Risk avoidance removes the risk source entirely by discontinuing or declining a high-risk business activity when controls or transfers cannot bring residual risk within appetite.
- **Explanation (ID)**: Penghindaran risiko menghilangkan sumber risiko dengan membatalkan aktivitas bisnis berisiko tinggi saat mitigasi maupun transfer tidak memadai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0018 — architecture_eng | L2 (Apply / quantitative)

- **EN Stem**: An inherent data-exfiltration risk carries an ALE of $400,000. Control A reduces occurrence likelihood by 70%, and independent Control B reduces remaining impact by 50%. Does the resulting residual ALE meet a $70,000 risk tolerance?
- **ID Stem**: Risiko inheren eksfiltrasi data memiliki ALE $400.000. Kontrol A menurunkan kemungkinan kejadian sebesar 70%, dan Kontrol B yang independen menurunkan sisa dampak sebesar 50%. Apakah ALE residual akhir memenuhi toleransi risiko $70.000?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Determine Risk — Mitigating Controls and Residual Exposure | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** No; residual ALE remains at $120,000 because only the stronger control counts. | **ID:** Tidak; ALE residual tetap $120.000 karena hanya kontrol terkuat yang dihitung.
  - _Rationale EN_: Independent likelihood and impact controls compound multiplicatively in defense-in-depth.
  - _Rationale ID_: Kontrol kemungkinan dan dampak yang independen saling memperkuat secara multiplikatif.
- [   ] `opt_1`: **EN:** No; residual ALE equals $80,000 after averaging the two reduction percentages. | **ID:** Tidak; ALE residual sebesar $80.000 setelah merata-ratakan kedua persentase pengurangan.
  - _Rationale EN_: Averaging 70% and 50% to 60% yields $160,000, and neither reflects sequential defense-in-depth math.
  - _Rationale ID_: Merata-ratakan efektivitas kontrol tidak mencerminkan perhitungan pertahanan berlapis yang berurutan.
- [KEY] `opt_2`: **EN:** Yes; residual ALE drops to $60,000, which sits below the $70,000 tolerance. | **ID:** Ya; ALE residual turun menjadi $60.000, berada di bawah batas toleransi $70.000.
  - _Rationale EN_: Correct: $400,000 × (1 - 0.70) × (1 - 0.50) = $400,000 × 0.30 × 0.50 = $60,000 <= $70,000.
  - _Rationale ID_: Benar: $400.000 × (1 - 0,70) × (1 - 0,50) = $400.000 × 0,30 × 0,50 = $60.000 <= $70.000.
- [   ] `opt_3`: **EN:** Yes; residual ALE drops to $0 because 70% plus 50% exceeds 100% reduction. | **ID:** Ya; ALE residual turun menjadi $0 karena 70% ditambah 50% melebihi pengurangan 100%.
  - _Rationale EN_: Independent control effectiveness does not add linearly past 100%; Control B acts only on the remaining 30%.
  - _Rationale ID_: Efektivitas kontrol independen tidak dijumlahkan langsung; Kontrol B hanya bekerja pada sisa 30%.

- **Explanation (EN)**: Control A leaves 30% of inherent risk ($120,000). Independent Control B reduces that remaining $120,000 by 50%, yielding a residual ALE of $60,000, which satisfies the $70,000 tolerance.
- **Explanation (ID)**: Kontrol A menyisakan 30% risiko ($120.000). Kontrol B memangkas sisa $120.000 sebesar 50% sehingga ALE residual menjadi $60.000, memenuhi toleransi $70.000.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0019 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: In a payment gateway architecture, enforcing parameterized SQL queries to block injection payloads before execution is an example of which control category?
- **ID Stem**: Dalam arsitektur gerbang pembayaran, penerapan kueri SQL berparameter untuk memblokir payload injeksi sebelum dieksekusi merupakan contoh kategori kontrol apa?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Information Integrity (SI-10) — Information Input Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A detective control that alerts database administrators after tables are exfiltrated. | **ID:** Kontrol detektif yang memberi peringatan ke administrator setelah tabel data berhasil dicuri.
  - _Rationale EN_: Detective controls identify anomalies after or during an event; parameterized queries block the flaw upfront.
  - _Rationale ID_: Kontrol detektif mengidentifikasi anomali saat atau setelah kejadian, bukan memblokirnya di awal.
- [   ] `opt_1`: **EN:** A corrective control that restores corrupted records from nightly offline backups. | **ID:** Kontrol korektif yang memulihkan rekaman rusak dari cadangan luring malam hari.
  - _Rationale EN_: Corrective controls restore systems after an incident rather than blocking the attack vector.
  - _Rationale ID_: Kontrol korektif memulihkan sistem pascainsiden, bukan menghentikan vektor serangan.
- [   ] `opt_2`: **EN:** A deterrent control showing login legal warning banners. | **ID:** Kontrol deterjen berupa spanduk peringatan hukum.
  - _Rationale EN_: Deterrent controls discourage attackers psychologically rather than technically enforcing input binding.
  - _Rationale ID_: Kontrol deterjen bersifat mencegah secara psikologis, bukan penegakan teknis pada kueri.
- [KEY] `opt_3`: **EN:** A preventive control blocking malicious input before query execution. | **ID:** Kontrol preventif yang memblokir input berbahaya sebelum eksekusi.
  - _Rationale EN_: Correct: Parameterized queries separate code from data at design time, preventing SQL injection from succeeding.
  - _Rationale ID_: Benar: Kueri berparameter memisahkan kode dan data sejak awal sehingga mencegah keberhasilan injeksi SQL.

- **Explanation (EN)**: NIST SP 800-53 classifies controls by function: preventive controls (like parameterized queries, MFA, and least privilege) stop undesired events before impact occurs.
- **Explanation (ID)**: NIST SP 800-53 mengelompokkan kontrol preventif sebagai pengamanan yang menghentikan kejadian tidak diinginkan sebelum berdampak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0020 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: After purchasing a $10M cyber insurance policy, a hospital CIO proposes canceling immutable offline backups to save $80,000 annually. Why is this architectural trade-off flawed?
- **ID Stem**: Setelah membeli polis asuransi siber $10M, seorang CIO rumah sakit mengusulkan penghapusan cadangan luring imutabel demi menghemat $80.000 per tahun. Mengapa pertukaran arsitektur ini keliru?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Sharing Limitations and Retained Residual Risk | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Insurance reimburses covered costs but cannot restore lost data or trust. | **ID:** Asuransi mengganti biaya tertentu, namun tak memulihkan data atau reputasi.
  - _Rationale EN_: Correct: Transferring financial loss never recovers encrypted clinical records or satisfies insurer minimum-control warranties.
  - _Rationale ID_: Benar: Transfer kerugian finansial tidak dapat memulihkan rekam medis terenkripsi maupun mengganti reputasi yang hilang.
- [   ] `opt_1`: **EN:** Cyber insurance policies automatically cover 100% of operational downtime from the first minute. | **ID:** Polis asuransi siber otomatis menanggung 100% waktu henti operasional sejak menit pertama.
  - _Rationale EN_: Policies include waiting periods, deductibles, sub-limits, and exclusions for negligent control gaps.
  - _Rationale ID_: Polis memiliki masa tunggu, deductible, sub-limit, dan pengecualian jika kontrol dasar diabaikan.
- [   ] `opt_2`: **EN:** Immutable backups apply only to banks, not hospitals. | **ID:** Cadangan imutabel hanya wajib untuk bank, bukan rumah sakit.
  - _Rationale EN_: Healthcare availability and clinical data integrity make immutable backups critical for patient safety.
  - _Rationale ID_: Ketersediaan data klinis untuk keselamatan pasien justru menjadikan cadangan imutabel sangat krusial.
- [   ] `opt_3`: **EN:** Canceling backups transfers clinical malpractice liability from the hospital to the insurer. | **ID:** Menghapus cadangan memindahkan liabilitas malpraktik klinis dari rumah sakit ke perusahaan asuransi.
  - _Rationale EN_: Regulatory and clinical duty of care cannot be transferred away via an insurance contract.
  - _Rationale ID_: Kewajiban hukum dan keselamatan pasien tidak dapat dialihkan melalui kontrak asuransi.

- **Explanation (EN)**: Cyber insurance is a financial risk-sharing mechanism, not a substitute for technical resilience. Moreover, dropping foundational controls like immutable backups often voids policy coverage.
- **Explanation (ID)**: Asuransi siber adalah mekanisme berbagi beban finansial, bukan pengganti ketahanan teknis; menghapus cadangan justru dapat membatalkan klaim polis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0021 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: Developers deploy 60 infrastructure changes per week via Terraform, and a manual monthly audit repeatedly finds publicly exposed object storage buckets. Which control redesign best addresses this root cause?
- **ID Stem**: Pengembang merilis 60 perubahan infrastruktur per minggu melalui Terraform, dan audit manual bulanan berulang kali menemukan bucket penyimpanan objek terbuka ke publik. Desain ulang kontrol mana yang paling tepat mengatasi akar masalah ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Configuration Management (CM-2 & CM-6) — Automated Guardrails | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable Terraform automation and revert all infrastructure changes to manual ticket queues. | **ID:** Nonaktifkan otomasi Terraform dan kembalikan seluruh perubahan infrastruktur ke antrean tiket manual.
  - _Rationale EN_: Abandoning Infrastructure-as-Code reintroduces human configuration drift and slows delivery.
  - _Rationale ID_: Meninggalkan Infrastructure-as-Code justru memicu ketidakkonsistenan konfigurasi manual.
- [KEY] `opt_1`: **EN:** Enforce automated policy-as-code checks in CI/CD to block public buckets. | **ID:** Terapkan policy-as-code otomatis di CI/CD untuk memblokir bucket publik.
  - _Rationale EN_: Correct: Automated preventive guardrails scale with deployment velocity and stop misconfigurations before reaching production.
  - _Rationale ID_: Benar: Pagar otomatis berbasis kode mengikuti kecepatan rilis dan mencegah salah konfigurasi sebelum masuk produksi.
- [   ] `opt_2`: **EN:** Increase the manual spreadsheet audit frequency from monthly to every six weeks. | **ID:** Tingkatkan frekuensi audit spreadsheet manual dari bulanan menjadi setiap enam minggu.
  - _Rationale EN_: Less frequent manual audits widen the exposure window instead of closing it.
  - _Rationale ID_: Audit manual yang lebih jarang justru memperlebar jendela paparan kerentanan.
- [   ] `opt_3`: **EN:** Require developers to email screenshots of cloud console settings after each deployment. | **ID:** Wajibkan pengembang mengirim tangkapan layar pengaturan konsol cloud lewat email setelah rilis.
  - _Rationale EN_: Manual screenshot reviews are error-prone, slow, and easily bypassed in rapid CI/CD workflows.
  - _Rationale ID_: Tinjauan tangkapan layar manual lambat, rentan kelalaian, dan tidak sepadan dengan alur CI/CD cepat.

- **Explanation (EN)**: NIST SP 800-53 (CM-2/CM-6) supports automated configuration enforcement. Shifting checks left into CI/CD via policy-as-code prevents drift before resources are provisioned.
- **Explanation (ID)**: NIST SP 800-53 mendukung penegakan konfigurasi otomatis melalui policy-as-code di CI/CD agar kesalahan dicegah sebelum sumber daya dibuat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0022 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: An enterprise IT risk team must triage 180 newly identified operational risks within two weeks before selecting the top ten for capital-budget justification. Which assessment sequence is most effective?
- **ID Stem**: Tim risiko TI perusahaan harus menyaring 180 risiko operasional baru dalam dua minggu sebelum memilih sepuluh risiko utama untuk pengajuan anggaran modal. Urutan penilaian mana yang paling efektif?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Assessment Approaches — Qualitative, Quantitative, and Semi-Quantitative | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rely solely on High-Medium-Low labels to justify multi-million-dollar security investments. | **ID:** Andalkan label Tinggi-Sedang-Rendah saja untuk membenarkan investasi keamanan bernilai jutaan dolar.
  - _Rationale EN_: Qualitative labels alone lack the financial rigor needed for capital allocation and ROSI comparisons.
  - _Rationale ID_: Label kualitatif saja kurang kuat secara finansial untuk mendukung pengajuan anggaran modal besar.
- [   ] `opt_1`: **EN:** Sort the 180 risks alphabetically by system name and fund the first ten entries. | **ID:** Urutkan 180 risiko secara alfabetis berdasarkan nama sistem lalu danai sepuluh entri pertama.
  - _Rationale EN_: Alphabetical sorting has zero correlation with likelihood, impact, or business criticality.
  - _Rationale ID_: Pengurutan alfabetis sama sekali tidak mencerminkan tingkat kemungkinan maupun dampak bisnis.
- [KEY] `opt_2`: **EN:** Triage all 180 risks qualitatively, then quantify the top ten financially. | **ID:** Saring 180 risiko secara kualitatif, lalu kuantifikasi sepuluh teratas.
  - _Rationale EN_: Correct: Qualitative triage provides rapid prioritization, while quantitative analysis delivers precise financial inputs for capital decisions.
  - _Rationale ID_: Benar: Penyaringan kualitatif mempercepat prioritas, sedangkan analisis kuantitatif memberi angka finansial untuk keputusan anggaran.
- [   ] `opt_3`: **EN:** Perform full Monte Carlo loss modeling on all 180 risks before ranking any of them. | **ID:** Lakukan pemodelan kerugian Monte Carlo penuh pada seluruh 180 risiko sebelum membuat peringkat.
  - _Rationale EN_: Running deep quantitative simulations on 180 items in two weeks wastes effort on minor risks.
  - _Rationale ID_: Memodelkan 180 risiko secara kuantitatif penuh dalam dua minggu tidak efisien untuk risiko minor.

- **Explanation (EN)**: NIST SP 800-30 notes that qualitative and quantitative methods complement each other: qualitative scales rapidly screen broad risk sets, while quantitative models support high-stakes budget trade-offs.
- **Explanation (ID)**: NIST SP 800-30 menjelaskan bahwa pendekatan kualitatif dan kuantitatif saling melengkapi: kualitatif untuk penyaringan cepat, kuantitatif untuk keputusan investasi besar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0023 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: A telecommunications firm discovers it spends 40% of its encryption budget protecting public press-release archives while customer biometric KYC files sit on shared network drives. What foundational risk practice is missing?
- **ID Stem**: Sebuah perusahaan telekomunikasi menemukan 40% anggaran enkripsinya dipakai melindungi arsip siaran pers publik sementara file KYC biometrik pelanggan berada di drive jaringan bersama. Praktik risiko mendasar apa yang terlewat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Identify (ID.AM) & Protect (PR.DS) — Data Classification and Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Removing all encryption from customer biometric files to simplify helpdesk troubleshooting. | **ID:** Menghapus seluruh enkripsi dari file biometrik pelanggan agar pemecahan masalah helpdesk lebih mudah.
  - _Rationale EN_: Biometric KYC records require the strongest protection, not removal of encryption.
  - _Rationale ID_: Data biometrik KYC justru memerlukan perlindungan terkuat, bukan penghapusan enkripsi.
- [   ] `opt_1`: **EN:** Applying maximum hardware-security-module encryption to every public web asset equally. | **ID:** Menerapkan enkripsi hardware-security-module maksimal secara merata ke seluruh aset web publik.
  - _Rationale EN_: Over-protecting public data wastes finite security budget needed for high-risk assets.
  - _Rationale ID_: Melindungi data publik secara berlebihan memboroskan anggaran yang dibutuhkan aset berisiko tinggi.
- [   ] `opt_2`: **EN:** Deleting all press releases after 24 hours so storage costs remain minimal. | **ID:** Menghapus seluruh siaran pers setelah 24 jam agar biaya penyimpanan tetap minimal.
  - _Rationale EN_: Deleting public communications does not address the misclassification of sensitive biometric files.
  - _Rationale ID_: Menghapus siaran pers publik tidak memperbaiki salah penempatan data biometrik yang sensitif.
- [KEY] `opt_3`: **EN:** Data classification tying asset sensitivity to proportionate control tiers. | **ID:** Klasifikasi data yang menautkan sensitivitas aset ke tingkat kontrol.
  - _Rationale EN_: Correct: Classification aligns control strength and budget with actual confidentiality and regulatory impact.
  - _Rationale ID_: Benar: Klasifikasi data menyelaraskan kekuatan kontrol dan anggaran dengan tingkat sensitivitas serta dampak regulasi.

- **Explanation (EN)**: NIST CSF 2.0 (ID.AM & PR.DS) requires categorizing data by sensitivity and criticality so security controls are commensurate with risk.
- **Explanation (ID)**: NIST CSF 2.0 menuntut kategorisasi data berdasarkan sensitivitas agar kontrol keamanan diterapkan secara proporsional terhadap risiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0024 — architecture_eng | L5 (Synthesize / short_case)

- **EN Stem**: A radiology clinic operates an MRI workstation whose vendor prohibits OS patching or EDR installation to preserve medical device certification. Which combination provides the strongest compensating control architecture?
- **ID Stem**: Sebuah klinik radiologi mengoperasikan stasiun kerja MRI yang dilarang vendor untuk di-patch OS atau dipasangi EDR demi menjaga sertifikasi alat medis. Kombinasi mana yang memberikan arsitektur kontrol kompensasi terkuat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Communications Protection (SC-7) — Compensating Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Dedicated VLAN isolation, allowlisted firewall rules, USB locks, and passive monitoring. | **ID:** Isolasi VLAN khusus, firewall allowlist, kunci USB, dan pemantauan pasif.
  - _Rationale EN_: Correct: Micro-segmentation, physical port controls, and passive network monitoring contain attack paths without modifying the certified host.
  - _Rationale ID_: Benar: Segmentasi jaringan, penguncian port fisik, dan pemantauan jaringan pasif membatasi vektor serangan tanpa mengubah perangkat.
- [   ] `opt_1`: **EN:** Connecting the MRI workstation directly to corporate Wi-Fi with a shared clinic password. | **ID:** Menghubungkan stasiun kerja MRI langsung ke Wi-Fi korporat dengan kata sandi klinik bersama.
  - _Rationale EN_: Flat Wi-Fi connectivity and shared credentials expose the unpatched device to lateral movement.
  - _Rationale ID_: Koneksi Wi-Fi datar dan kredensial bersama memaparkan perangkat tanpa patch ke pergerakan lateral.
- [   ] `opt_2`: **EN:** Installing an unsupported open-source antivirus agent despite the vendor certification warning. | **ID:** Memasang agen antivirus sumber terbuka yang tidak didukung meski melanggar peringatan sertifikasi vendor.
  - _Rationale EN_: Violating medical device certification can cause system instability and clinical safety liability.
  - _Rationale ID_: Melanggar sertifikasi alat medis berisiko mengganggu stabilitas perangkat dan keselamatan pasien.
- [   ] `opt_3`: **EN:** Leaving the device on the general hospital LAN and relying on annual staff security awareness. | **ID:** Membiarkan perangkat di LAN umum rumah sakit dan mengandalkan pelatihan kesadaran staf tahunan.
  - _Rationale EN_: Awareness training alone cannot stop automated network worms on a flat LAN.
  - _Rationale ID_: Pelatihan kesadaran saja tidak mampu menahan penyebaran worm jaringan pada LAN datar.

- **Explanation (EN)**: NIST SP 800-53 defines compensating controls as alternative safeguards deployed when standard controls are technically infeasible, achieving comparable risk reduction through isolation and monitoring.
- **Explanation (ID)**: NIST SP 800-53 mendefinisikan kontrol kompensasi sebagai pengamanan alternatif saat kontrol utama tidak dapat diterapkan, guna mencapai penurunan risiko setara.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0025 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: An insurance platform hosts claims, underwriting, and customer portals across three different cloud providers, yet all three authenticate through a single-region on-premises LDAP server. What architectural risk is the team overlooking?
- **ID Stem**: Sebuah platform asuransi menghosting portal klaim, penjaminan, dan nasabah di tiga penyedia cloud berbeda, namun ketiganya melakukan autentikasi ke satu server LDAP lokal di satu wilayah. Risiko arsitektur apa yang terlewat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Identify (ID.RA) & Protect (PR.IR) — Technology Infrastructure Resilience | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Over-allocation of backup bandwidth between the underwriting and claims databases. | **ID:** Kelebihan alokasi bandwidth cadangan antara basis data penjaminan dan klaim.
  - _Rationale EN_: Database replication bandwidth is not the single-point-of-failure authentication issue.
  - _Rationale ID_: Bandwidth replikasi basis data bukan akar masalah titik kegagalan tunggal pada autentikasi.
- [KEY] `opt_1`: **EN:** Concentration risk from a single point of failure negating multi-cloud redundancy. | **ID:** Risiko konsentrasi dari titik kegagalan tunggal yang meniadakan redundansi.
  - _Rationale EN_: Correct: A single shared authentication dependency creates correlated outage risk across all three clouds.
  - _Rationale ID_: Benar: Ketergantungan autentikasi tunggal memicu risiko gangguan serentak di ketiga platform cloud tersebut.
- [   ] `opt_2`: **EN:** Excessive encryption overhead caused by using three different cloud DNS providers. | **ID:** Beban enkripsi berlebih akibat penggunaan tiga penyedia DNS cloud yang berbeda.
  - _Rationale EN_: The bottleneck is the shared single-region LDAP server, not multi-cloud DNS encryption.
  - _Rationale ID_: Titik sumbatan utama adalah server LDAP tunggal, bukan enkripsi DNS multi-cloud.
- [   ] `opt_3`: **EN:** Insufficient vendor diversity because three cloud providers are still too few. | **ID:** Kurangnya keragaman vendor karena tiga penyedia cloud masih dianggap terlalu sedikit.
  - _Rationale EN_: Three cloud providers already provide high vendor diversity; the flaw is the common on-prem dependency.
  - _Rationale ID_: Tiga penyedia cloud sudah beragam; kelemahannya terletak pada ketergantungan lokal bersama.

- **Explanation (EN)**: Risk assessment must map upstream and shared dependencies. A single-region identity server acts as a common-mode failure point that negates multi-cloud resilience.
- **Explanation (ID)**: Penilaian risiko wajib memetakan ketergantungan bersama; server identitas tunggal menjadi titik kegagalan bersama yang meniadakan redundansi multi-cloud.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0026 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: Two days before launch, a mobile banking squad rates API credential stuffing as "Low Residual Risk" because they plan to deploy bot-protection rules next quarter. How should the IT risk reviewer classify current launch exposure?
- **ID Stem**: Dua hari sebelum peluncuran, skuad perbankan seluler menilai risiko credential stuffing API sebagai "Risiko Residual Rendah" karena mereka berencana memasang aturan anti-bot kuartal depan. Bagaimana peninjau risiko TI harus mengklasifikasikan paparan saat peluncuran?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Risk Determination — Existing vs. Planned Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Record the risk as fully closed in the risk register to avoid delaying the marketing campaign. | **ID:** Catat risiko sebagai selesai penuh di daftar risiko agar kampanye pemasaran tidak tertunda.
  - _Rationale EN_: Closing an active exposure prematurely misleads leadership and bypasses risk acceptance governance.
  - _Rationale ID_: Menutup risiko secara prematur menyesatkan pimpinan dan melanggar tata kelola penerimaan risiko.
- [   ] `opt_1`: **EN:** Lower the inherent risk score because attackers rarely target newly launched banking apps. | **ID:** Turunkan skor risiko inheren karena penyerang jarang menargetkan aplikasi perbankan yang baru rilis.
  - _Rationale EN_: Public APIs are probed immediately upon release; inherent risk does not drop simply because an app is new.
  - _Rationale ID_: API publik langsung dipindai sejak hari pertama rilis; risiko inheren tidak turun hanya karena aplikasi baru.
- [KEY] `opt_2`: **EN:** Rate launch risk without credit for unbuilt future controls. | **ID:** Nilai risiko peluncuran tanpa menghitung kontrol yang belum terpasang.
  - _Rationale EN_: Correct: Planned future controls do not reduce current residual risk; launch exposure remains at the unmitigated level.
  - _Rationale ID_: Benar: Kontrol yang masih direncanakan belum menurunkan risiko residual saat ini hingga benar-benar terpasang dan terverifikasi.
- [   ] `opt_3`: **EN:** Accept the Low Residual Risk rating because the remediation ticket is already in the backlog. | **ID:** Setujui peringkat Risiko Residual Rendah karena tiket perbaikannya sudah masuk dalam backlog.
  - _Rationale EN_: A backlog ticket provides zero runtime defense against credential stuffing at launch.
  - _Rationale ID_: Tiket backlog tidak memberikan perlindungan teknis apa pun saat aplikasi mulai melayani pengguna.

- **Explanation (EN)**: Inherent risk reflects exposure before controls; residual risk reflects exposure after existing, operating controls. Future planned controls cannot be credited in pre-launch risk ratings.
- **Explanation (ID)**: Risiko inheren adalah paparan sebelum kontrol, sedangkan risiko residual hanya boleh memperhitungkan kontrol yang sudah aktif dan efektif, bukan rencana masa depan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0027 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: During an ERP entitlement review, an IT risk analyst finds that a regional finance coordinator can both create new vendor master records and approve vendor invoice payouts. What risk control deficiency does this represent?
- **ID Stem**: Saat peninjauan hak akses ERP, analis risiko TI menemukan koordinator keuangan regional dapat membuat data master vendor baru sekaligus menyetujui pembayaran faktur vendor. Kelemahan kontrol risiko apa yang terjadi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control (AC-5) — Separation of Duties | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A password complexity violation requiring longer alphanumeric passphrase rotation. | **ID:** Pelanggaran kompleksitas kata sandi yang menuntut rotasi frasa sandi alfanumerik lebih panjang.
  - _Rationale EN_: Password length does not prevent an authorized insider from abusing conflicting business roles.
  - _Rationale ID_: Panjang kata sandi tidak mencegah pengguna sah menyalahgunakan dua peran bisnis yang bertentangan.
- [   ] `opt_1`: **EN:** A network segmentation flaw allowing external guests onto the finance VLAN. | **ID:** Kelemahan segmentasi jaringan yang membiarkan tamu eksternal masuk ke VLAN keuangan.
  - _Rationale EN_: The issue is internal ERP role conflict, not external guest Wi-Fi routing.
  - _Rationale ID_: Masalahnya adalah konflik peran internal di ERP, bukan perutean jaringan tamu eksternal.
- [   ] `opt_2`: **EN:** A backup retention gap where ERP logs are archived for 180 days instead of 365 days. | **ID:** Kesenjangan retensi cadangan di mana log ERP diarsipkan 180 hari alih-alih 365 hari.
  - _Rationale EN_: Log retention duration is an auditability matter, not the preventive SoD conflict itself.
  - _Rationale ID_: Durasi retensi log adalah isu auditabilitas, bukan akar konflik pemisahan tugas.
- [KEY] `opt_3`: **EN:** A Segregation of Duties conflict enabling fictitious vendor payouts. | **ID:** Konflik Pemisahan Tugas yang membuka celah pembayaran vendor fiktif.
  - _Rationale EN_: Correct: Combining vendor creation and payment approval creates a classic fraud vector that SoD must separate.
  - _Rationale ID_: Benar: Menggabungkan pembuatan vendor dan persetujuan bayar membuka celah penipuan yang wajib dipisahkan oleh SoD.

- **Explanation (EN)**: NIST SP 800-53 (AC-5 Separation of Duties) requires splitting incompatible duties—such as vendor onboarding and payment disbursement—to prevent undetected fraud.
- **Explanation (ID)**: NIST SP 800-53 (AC-5) mewajibkan pemisahan tugas yang tidak kompatibel—seperti pendaftaran vendor dan pencairan dana—guna mencegah kecurangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0028 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A risk assessment reveals 45 DevOps engineers retain permanent root-level cloud privileges continuously, though each engineer needs elevated access only twice a month. Which control architecture best reduces this exposure?
- **ID Stem**: Penilaian risiko mengungkap 45 insinyur DevOps memegang hak akses root cloud secara permanen terus-menerus, padahal akses tinggi hanya dibutuhkan dua kali sebulan. Arsitektur kontrol mana yang paling efektif menekan paparan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control (AC-6) — Least Privilege and Privileged Accounts | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Implement Privileged Access Management with Just-in-Time elevation, MFA, and session recording. | **ID:** Terapkan Privileged Access Management dengan elevasi Just-in-Time, MFA, dan perekaman sesi.
  - _Rationale EN_: Correct: JIT elevation removes standing privileges while MFA and session recording enforce accountability.
  - _Rationale ID_: Benar: Elevasi JIT menghapus hak akses permanen, sementara MFA dan perekaman sesi menjaga akuntabilitas.
- [   ] `opt_1`: **EN:** Require all 45 engineers to change their permanent root passwords every 30 days. | **ID:** Wajibkan ke-45 insinyur mengganti kata sandi root permanen mereka setiap 30 hari.
  - _Rationale EN_: Frequent password rotation does not eliminate 24/7 standing privilege exposure if an endpoint is compromised.
  - _Rationale ID_: Rotasi kata sandi berkala tidak menghapus paparan hak akses permanen jika perangkat insinyur disusupi.
- [   ] `opt_2`: **EN:** Share two generic administrator accounts across the team to reduce the total count of privileged IDs. | **ID:** Bagikan dua akun administrator generik ke seluruh tim untuk mengurangi jumlah ID berhak tinggi.
  - _Rationale EN_: Shared privileged accounts destroy individual accountability and non-repudiation.
  - _Rationale ID_: Akun istimewa bersama menghilangkan akuntabilitas individu dan jejak audit.
- [   ] `opt_3`: **EN:** Move privileged cloud consoles behind an internal HTTP proxy without altering role assignments. | **ID:** Pindahkan konsol cloud istimewa ke balik proxy HTTP internal tanpa mengubah penetapan peran.
  - _Rationale EN_: A proxy alone does not remediate excessive standing permissions.
  - _Rationale ID_: Proxy saja tidak memperbaiki hak akses permanen yang berlebihan.

- **Explanation (EN)**: Least privilege (NIST SP 800-53 AC-6) and Zero Trust principles favor ephemeral, time-bound JIT privilege elevation over standing admin entitlements.
- **Explanation (ID)**: Prinsip least privilege (NIST SP 800-53 AC-6) mengutamakan elevasi hak akses sementara berbasis kebutuhan (JIT) ketimbang hak admin permanen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0029 — iam_network | L2 (Apply / quantitative)

- **EN Stem**: An enterprise offboards 250 contractors annually, and manual ticket delays leave 12% of departed accounts active beyond 14 days. If automating HR-to-IAM deprovisioning cuts that rate to 0.8%, how many fewer orphaned accounts remain active past 14 days each year?
- **ID Stem**: Sebuah perusahaan memberhentikan 250 kontraktor per tahun, dan keterlambatan tiket manual menyisakan 12% akun eks-kontraktor aktif lebih dari 14 hari. Jika otomasi pemutusan HR-ke-IAM menekan angka itu menjadi 0,8%, berapa pengurangan jumlah akun yatim aktif lewat 14 hari per tahun?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control (AC-2) — Account Management and Automated Disablement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 25 fewer orphaned accounts per year (dropping from 30 down to 5). | **ID:** Berkurang 25 akun yatim per tahun (turun dari 30 menjadi 5 akun).
  - _Rationale EN_: 250 × 0.8% equals 2 accounts, not 5 accounts (which would be 2%).
  - _Rationale ID_: 250 × 0,8% menghasilkan 2 akun, bukan 5 akun (yang setara 2%).
- [KEY] `opt_1`: **EN:** 28 fewer orphaned accounts per year (dropping from 30 down to 2). | **ID:** Berkurang 28 akun yatim per tahun (turun dari 30 menjadi 2 akun).
  - _Rationale EN_: Correct: 250 × 12% = 30 accounts before; 250 × 0.8% = 2 accounts after; reduction = 30 - 2 = 28.
  - _Rationale ID_: Benar: 250 × 12% = 30 akun sebelumnya; 250 × 0,8% = 2 akun sesudahnya; selisih = 30 - 2 = 28 akun.
- [   ] `opt_2`: **EN:** 20 fewer orphaned accounts per year (dropping from 30 down to 10). | **ID:** Berkurang 20 akun yatim per tahun (turun dari 30 menjadi 10 akun).
  - _Rationale EN_: 10 accounts would correspond to a 4% residual rate rather than 0.8%.
  - _Rationale ID_: 10 akun mencerminkan tingkat sisa 4%, bukan 0,8%.
- [   ] `opt_3`: **EN:** 10 fewer orphaned accounts per year (dropping from 12 down to 2). | **ID:** Berkurang 10 akun yatim per tahun (turun dari 12 menjadi 2 akun).
  - _Rationale EN_: 12 is the percentage rate (12%), not the count of accounts out of 250 contractors.
  - _Rationale ID_: Angka 12 adalah persentase (12%), bukan jumlah akun dari 250 kontraktor.

- **Explanation (EN)**: Before automation: 250 × 0.12 = 30 orphaned accounts. After automation: 250 × 0.008 = 2 orphaned accounts. Net reduction: 30 - 2 = 28 accounts per year.
- **Explanation (ID)**: Sebelum otomasi: 250 × 12% = 30 akun. Sesudah otomasi: 250 × 0,8% = 2 akun. Pengurangan bersih: 30 - 2 = 28 akun per tahun.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0030 — iam_network | L2 (Evaluate / conceptual)

- **EN Stem**: Treasury analysts at a corporate bank still approve wire transfers using SMS one-time passcodes, and recent threat intelligence warns of SIM-swap attacks. Which authentication upgrade most effectively mitigates both SIM-swapping and real-time phishing?
- **ID Stem**: Analis perbendaharaan di bank korporat masih menyetujui transfer dana memakai kode OTP SMS, sementara intelijen ancaman memperingatkan maraknya serangan SIM-swap. Pembaruan autentikasi mana yang paling efektif memitigasi SIM-swap sekaligus phishing waktu nyata?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication (IA-2) — Phishing-Resistant MFA | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Sending the one-time passcode to the employee’s corporate email inbox instead of SMS. | **ID:** Mengirimkan kode sekali pakai ke kotak masuk email korporat karyawan alih-alih SMS.
  - _Rationale EN_: Email OTPs remain phishable via adversary-in-the-middle reverse proxies.
  - _Rationale ID_: OTP via email tetap rentan terhadap serangan proxy phishing waktu nyata.
- [   ] `opt_1`: **EN:** Adding three static security questions about birthplace and childhood pets. | **ID:** Menambahkan tiga pertanyaan keamanan statis tentang tempat lahir dan hewan peliharaan.
  - _Rationale EN_: Knowledge-based questions are easily researched via social engineering and offer weak assurance.
  - _Rationale ID_: Pertanyaan pengetahuan statis mudah ditebak lewat rekayasa sosial.
- [KEY] `opt_2`: **EN:** Phishing-resistant FIDO2 hardware security keys bound to the legitimate domain origin. | **ID:** Kunci keamanan perangkat keras FIDO2 tahan-phishing yang terikat pada domain resmi.
  - _Rationale EN_: Correct: FIDO2 uses asymmetric cryptography tied to the verified TLS origin, preventing relay phishing and SIM-swap.
  - _Rationale ID_: Benar: FIDO2 memakai kriptografi asimetris yang terikat pada domain resmi sehingga kebal SIM-swap dan phishing relay.
- [   ] `opt_3`: **EN:** Increasing SMS OTP length from six digits to eight digits without changing delivery. | **ID:** Memperpanjang kode OTP SMS dari enam digit menjadi delapan digit tanpa mengubah jalur kirim.
  - _Rationale EN_: Longer SMS codes are still intercepted by SIM-swapping or entered into phishing proxies.
  - _Rationale ID_: Kode SMS yang lebih panjang tetap dapat disadap lewat SIM-swap atau dimasukkan ke proxy phishing.

- **Explanation (EN)**: NIST SP 800-53 (IA-2) and modern authentication guidance recommend FIDO2/WebAuthn hardware tokens for high-risk roles because origin binding defeats both SIM-swapping and AitM phishing.
- **Explanation (ID)**: NIST SP 800-53 (IA-2) merekomendasikan token perangkat keras FIDO2 untuk peran berisiko tinggi karena pengikatan domain menahan SIM-swap dan phishing.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0031 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A penetration test shows that compromising a single marketing laptop lets an attacker scan and reach production database ports across the corporate WAN. Which architectural control directly reduces this lateral movement risk?
- **ID Stem**: Uji penetrasi menunjukkan bahwa peretasan satu laptop pemasaran memungkinkan penyerang memindai dan menjangkau port basis data produksi di WAN korporat. Kontrol arsitektur mana yang langsung menekan risiko pergerakan lateral ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Communications Protection (SC-7) — Boundary Protection & Segmentation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hiding database port numbers from internal documentation while keeping the flat network intact. | **ID:** Menyembunyikan nomor port basis data dari dokumentasi internal sambil mempertahankan jaringan datar.
  - _Rationale EN_: Security through obscurity fails immediately against automated port scanning.
  - _Rationale ID_: Menyembunyikan nomor port mudah ditembus oleh pemindaian port otomatis.
- [   ] `opt_1`: **EN:** Installing a faster perimeter internet firewall without inspecting internal east-west traffic. | **ID:** Memasang firewall internet perimeter yang lebih cepat tanpa memeriksa lalu lintas internal.
  - _Rationale EN_: Perimeter firewalls only inspect north-south traffic and cannot stop lateral movement inside the LAN.
  - _Rationale ID_: Firewall perimeter hanya memeriksa lalu lintas keluar-masuk internet, bukan pergerakan lateral internal.
- [   ] `opt_2`: **EN:** Asking marketing staff to disconnect from corporate VPN whenever they browse external sites. | **ID:** Meminta staf pemasaran memutus VPN korporat setiap kali membuka situs eksternal.
  - _Rationale EN_: Disconnecting VPN does not fix flat internal routing once a user reconnects.
  - _Rationale ID_: Memutus VPN sementara tidak memperbaiki arsitektur jaringan internal yang datar.
- [KEY] `opt_3`: **EN:** Micro-segmentation enforcing deny-by-default east-west traffic rules. | **ID:** Mikro-segmentasi yang menegakkan aturan east-west deny-by-default.
  - _Rationale EN_: Correct: Isolating workload zones and blocking direct workstation-to-database paths stops lateral movement.
  - _Rationale ID_: Benar: Memisahkan zona beban kerja dan memblokir jalur langsung dari laptop ke basis data menghentikan pergerakan lateral.

- **Explanation (EN)**: NIST CSF 2.0 (PR.IR) and NIST SP 800-53 (SC-7) emphasize network segmentation to isolate sensitive data tiers from general user endpoints and limit blast radius.
- **Explanation (ID)**: NIST CSF 2.0 dan NIST SP 800-53 (SC-7) menekankan segmentasi jaringan untuk mengisolasi lapisan data sensitif dari perangkat pengguna umum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0032 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: An internal audit finds that long-tenured operations staff still hold permissions from previous finance and warehouse roles after internal transfers. Which governance control prevents this privilege creep?
- **ID Stem**: Audit internal menemukan staf operasi senior masih memegang hak akses dari peran keuangan dan gudang sebelumnya setelah mutasi internal. Kontrol tata kelola mana yang mencegah akumulasi hak akses ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control (AC-2) — Account Review and Transfer Revocation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Automated role-transfer revocation paired with quarterly manager-attested access recertification. | **ID:** Pencabutan akses otomatis saat mutasi disertai sertifikasi ulang berkala oleh manajer.
  - _Rationale EN_: Correct: Revoking old entitlements on transfer and periodically recertifying remaining access stops privilege accumulation.
  - _Rationale ID_: Benar: Pencabutan saat mutasi dan peninjauan berkala oleh manajer mencegah penumpukan hak akses berlebih.
- [   ] `opt_1`: **EN:** Granting every employee a standard superset of all departmental roles at onboarding. | **ID:** Memberikan seluruh karyawan paket gabungan semua peran departemen sejak awal masuk.
  - _Rationale EN_: Broad baseline access violates least privilege and maximizes insider blast radius.
  - _Rationale ID_: Hak akses luas sejak awal melanggar prinsip least privilege dan memperbesar risiko internal.
- [   ] `opt_2`: **EN:** Allowing employees to self-attest once every five years that their permissions feel appropriate. | **ID:** Mengizinkan karyawan menyatakan sendiri setiap lima tahun bahwa hak aksesnya masih sesuai.
  - _Rationale EN_: Self-attestation lacks independent oversight and a five-year cadence is far too slow.
  - _Rationale ID_: Penilaian mandiri tanpa pengawasan manajer dan siklus lima tahun terlalu lemah.
- [   ] `opt_3`: **EN:** Restricting access reviews solely to temporary interns while exempting full-time staff. | **ID:** Membatasi tinjauan akses hanya untuk pekerja magang dan mengecualikan staf penuh waktu.
  - _Rationale EN_: Long-tenured full-time staff accumulate the most privilege creep over multiple transfers.
  - _Rationale ID_: Staf penuh waktu yang sering bermutasi justru paling rentan mengalami akumulasi hak akses.

- **Explanation (EN)**: NIST SP 800-53 (AC-2) mandates periodic account and entitlement reviews, especially upon role transfers, to ensure users retain only permissions required for current duties.
- **Explanation (ID)**: NIST SP 800-53 (AC-2) mewajibkan peninjauan akun dan hak akses secara berkala serta saat mutasi peran agar hak akses sesuai tugas terkini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0033 — iam_network | L2 (Apply / short_case)

- **EN Stem**: A retail chain discovers that three POS maintenance vendors connect via always-on site-to-site VPN tunnels with full subnet visibility. Which control redesign minimizes third-party supply-chain pivot risk?
- **ID Stem**: Sebuah jaringan ritel menemukan tiga vendor pemeliharaan POS terhubung lewat terowongan VPN site-to-site yang selalu aktif dengan visibilitas subnet penuh. Desain ulang kontrol mana yang paling menekan risiko lompatan serangan dari pihak ketiga?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Protect (PR.AA) — Identity Management, Authentication, and Remote Access | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assign all three vendors to a single shared VPN certificate with no expiration date. | **ID:** Berikan ketiga vendor satu sertifikat VPN bersama tanpa tanggal kedaluwarsa.
  - _Rationale EN_: Shared non-expiring certificates prevent attribution and complicate revocation if one vendor is breached.
  - _Rationale ID_: Sertifikat bersama tanpa masa berlaku menyulitkan atribusi dan pencabutan akses saat insiden.
- [KEY] `opt_1`: **EN:** Replace standing VPNs with scoped, time-bound, identity-aware access. | **ID:** Ganti VPN permanen dengan akses sadar-identitas berbatas waktu.
  - _Rationale EN_: Correct: Scoped, time-bound, MFA-enforced vendor access eliminates persistent broad network reachability.
  - _Rationale ID_: Benar: Akses vendor yang dibatasi per aplikasi, berbatas waktu, dan ber-MFA menghapus jalur jaringan luas yang persisten.
- [   ] `opt_2`: **EN:** Keep the site-to-site VPNs active but ask vendors to promise not to scan adjacent subnets. | **ID:** Pertahankan VPN site-to-site tetapi minta vendor berjanji tidak memindai subnet di sebelahnya.
  - _Rationale EN_: If a vendor is compromised, attackers ignore contractual promises and exploit open subnet routing.
  - _Rationale ID_: Jika vendor diretas, penyerang akan langsung mengeksploitasi jalur subnet yang terbuka.
- [   ] `opt_3`: **EN:** Disable logging on vendor VPN gateways to avoid storing external IP addresses. | **ID:** Nonaktifkan pencatatan log pada gateway VPN vendor agar tidak menyimpan alamat IP eksternal.
  - _Rationale EN_: Disabling logs destroys forensic visibility into vendor access activity.
  - _Rationale ID_: Mematikan log justru menghilangkan jejak forensik atas aktivitas akses vendor.

- **Explanation (EN)**: NIST CSF 2.0 (GV.SC & PR.AA) recommends restricting external vendor remote access to least-privilege, time-bound, audited sessions rather than persistent flat network tunnels.
- **Explanation (ID)**: NIST CSF 2.0 merekomendasikan pembatasan akses jarak jauh vendor ke sesi berbatas waktu dan teraudit alih-alih terowongan jaringan datar yang selalu aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0034 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A code audit uncovers production database credentials hardcoded in 14 internal Git repositories. Which remediation sequence addresses both immediate exposure and recurring risk?
- **ID Stem**: Audit kode menemukan kredensial basis data produksi tertanam langsung di 14 repositori Git internal. Urutan perbaikan mana yang menangani paparan segera sekaligus risiko berulang?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication (IA-5) — Authenticator Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Make the 14 repositories read-only for QA testers while keeping the hardcoded keys in production. | **ID:** Ubah 14 repositori menjadi read-only bagi penguji QA tanpa mengganti kunci yang tertanam.
  - _Rationale EN_: Read-only access still allows reading the hardcoded secrets and fails to rotate compromised keys.
  - _Rationale ID_: Akses baca saja tetap memungkinkan pembacaan kunci rahasia yang belum dirotasi.
- [   ] `opt_1`: **EN:** Encode the static passwords in Base64 inside the repository configuration files. | **ID:** Ubah kata sandi statis menjadi format Base64 di dalam file konfigurasi repositori.
  - _Rationale EN_: Base64 is trivial encoding, not encryption, and offers zero protection against secret leakage.
  - _Rationale ID_: Base64 hanyalah pengkodean sederhana, bukan enkripsi, sehingga tidak melindungi rahasia.
- [KEY] `opt_2`: **EN:** Rotate leaked keys, adopt short-lived vault tokens, and scan secrets in CI. | **ID:** Rotasi kunci bocor, pakai vault bertoken pendek, dan pindai rahasia di CI.
  - _Rationale EN_: Correct: Immediate rotation neutralizes leaked keys, while vaulting and CI scanning prevent recurrence.
  - _Rationale ID_: Benar: Rotasi segera menetralkan kunci yang bocor, sedangkan vault dan pemindaian CI mencegah terulangnya kasus.
- [   ] `opt_3`: **EN:** Delete the credentials from the latest Git commit only while leaving old commit history intact. | **ID:** Hapus kredensial hanya dari commit Git terbaru sambil membiarkan riwayat commit lama tetap utuh.
  - _Rationale EN_: Secrets in Git history remain readable to anyone with repo access until rotated.
  - _Rationale ID_: Kredensial di riwayat commit Git tetap dapat dibaca hingga kredensial tersebut dirotasi.

- **Explanation (EN)**: NIST SP 800-53 (IA-5) requires protecting authenticators through centralized secret management, immediate revocation on suspected compromise, and automated pipeline checks.
- **Explanation (ID)**: NIST SP 800-53 (IA-5) mewajibkan pengelolaan rahasia terpusat, rotasi segera saat ada paparan, serta pencegahan otomatis di pipeline.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0035 — iam_network | L2 (Analyze / conceptual)

- **EN Stem**: An infrastructure engineer stores AES-256 backup encryption keys in the same cloud storage account and IAM role scope as the encrypted database snapshots. Why does a risk reviewer flag this design as ineffective?
- **ID Stem**: Seorang teknisi infrastruktur menyimpan kunci enkripsi cadangan AES-256 di akun penyimpanan cloud dan cakupan peran IAM yang sama dengan snapshot basis data terenkripsi. Mengapa peninjau risiko menilai desain ini tidak efektif?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Communications Protection (SC-12) — Cryptographic Key Establishment and Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** AES-256 encryption keys expire automatically every 24 hours unless stored with the data. | **ID:** Kunci enkripsi AES-256 kedaluwarsa otomatis setiap 24 jam kecuali disimpan bersama datanya.
  - _Rationale EN_: Symmetric AES keys do not self-expire based on storage location.
  - _Rationale ID_: Kunci simetris AES tidak memiliki masa kedaluwarsa otomatis berdasarkan lokasi simpan.
- [   ] `opt_1`: **EN:** Cloud snapshots cannot be restored if the key is managed in a separate hardware security module. | **ID:** Snapshot cloud tidak dapat dipulihkan jika kunci dikelola di modul keamanan perangkat keras terpisah.
  - _Rationale EN_: Dedicated KMS/HSM separation is standard cloud practice and supports authorized restoration.
  - _Rationale ID_: Pemisahan KMS/HSM adalah praktik standar cloud yang tetap mendukung pemulihan resmi.
- [   ] `opt_2`: **EN:** Storing keys in the same account doubles network egress fees during nightly backups. | **ID:** Menyimpan kunci di akun yang sama menggandakan biaya egress jaringan saat pencadangan malam.
  - _Rationale EN_: The flaw is a cryptographic custody and blast-radius failure, not a bandwidth billing issue.
  - _Rationale ID_: Masalahnya adalah kegagalan pemisahan kustodi kunci, bukan biaya bandwidth.
- [KEY] `opt_3`: **EN:** Compromising the storage role simultaneously exposes both ciphertext and decryption keys. | **ID:** Peretasan peran penyimpanan secara bersamaan memaparkan data terenkripsi dan kunci dekripsinya.
  - _Rationale EN_: Correct: Key management must be separated from data storage custody so a single breach cannot decrypt backups.
  - _Rationale ID_: Benar: Pengelolaan kunci harus terpisah dari penyimpanan data agar satu peretasan tidak langsung membuka enkripsi.

- **Explanation (EN)**: NIST SP 800-53 (SC-12) requires strict separation of duties and custody for cryptographic keys so compromise of the data plane does not expose key material.
- **Explanation (ID)**: NIST SP 800-53 (SC-12) mewajibkan pemisahan kustodi dan hak akses kunci kriptografi agar kompromi pada penyimpanan data tidak membuka kunci.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0036 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Finance flags 28 unapproved cloud SaaS subscriptions purchased on departmental credit cards, none of which use corporate Single Sign-On. What is the most sustainable risk-governance response?
- **ID Stem**: Tim keuangan mendeteksi 28 langganan SaaS cloud tidak resmi yang dibeli memakai kartu kredit departemen tanpa Single Sign-On perusahaan. Apa respons tata kelola risiko yang paling berkelanjutan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Identify (ID.AM) & Protect (PR.AA) — Software Asset and Identity Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Inventory the apps, assess data sensitivity, migrate viable tools onto SSO, and retire risky duplicates. | **ID:** Inventarisasi aplikasi, nilai sensitivitas data, migrasikan alat layak ke SSO, dan hentikan duplikat berisiko.
  - _Rationale EN_: Correct: Risk-based triage preserves business utility for vetted tools while enforcing central authentication and offboarding.
  - _Rationale ID_: Benar: Penyaringan berbasis risiko menjaga fungsi bisnis yang sah sambil menegakkan autentikasi terpusat dan penghentian alat berisiko.
- [   ] `opt_1`: **EN:** Terminate all 28 SaaS subscriptions immediately without backing up departmental project files. | **ID:** Hentikan seluruh 28 langganan SaaS seketika tanpa mencadangkan file proyek departemen.
  - _Rationale EN_: Abrupt termination risks permanent operational data loss and drives teams to hide tools further.
  - _Rationale ID_: Pemutusan mendadak berisiko menghilangkan data kerja penting dan mendorong shadow IT tersembunyi.
- [   ] `opt_2`: **EN:** Exempt departmental credit-card purchases under $500 per month from all security reviews. | **ID:** Bebaskan pembelian kartu kredit departemen di bawah $500 per bulan dari seluruh tinjauan keamanan.
  - _Rationale EN_: Low subscription price does not equate to low data sensitivity or low breach impact.
  - _Rationale ID_: Biaya langganan rendah tidak berarti sensitivitas data atau dampak kebocorannya kecil.
- [   ] `opt_3`: **EN:** Ask employees to use personal Gmail addresses so corporate domains are not linked to the apps. | **ID:** Minta karyawan memakai alamat Gmail pribadi agar domain perusahaan tidak terhubung ke aplikasi.
  - _Rationale EN_: Using personal accounts worsens data leakage and eliminates enterprise offboarding control.
  - _Rationale ID_: Penggunaan akun pribadi memperparah kebocoran data dan menghilangkan kendali saat karyawan keluar.

- **Explanation (EN)**: Shadow SaaS creates orphaned accounts and unvetted data stores. Governance requires discovery, risk triage, SSO enforcement, and streamlined intake.
- **Explanation (ID)**: Shadow SaaS memicu akun yatim dan penyimpanan data tak terpantau; penanganannya menuntut inventarisasi, evaluasi risiko, dan integrasi SSO.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0037 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: Why do modern risk architectures replace static 12-hour VPN trust with continuous conditional access evaluation?
- **ID Stem**: Mengapa arsitektur risiko modern menggantikan kepercayaan VPN statis 12 jam dengan evaluasi akses kondisional berkelanjutan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Protect (PR.AA) — Continuous Access Authorization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Static VPNs cannot route traffic over standard TCP/IP ports used by cloud applications. | **ID:** VPN statis tidak dapat merutekan lalu lintas melalui port TCP/IP standar aplikasi cloud.
  - _Rationale EN_: The limitation of static VPNs is coarse, one-time trust, not TCP/IP compatibility.
  - _Rationale ID_: Kelemahan VPN statis adalah model kepercayaan sekali di awal, bukan ketidakcocokan TCP/IP.
- [KEY] `opt_1`: **EN:** Device health and threat signals can degrade mid-session, requiring dynamic re-verification or revocation. | **ID:** Kesehatan perangkat dan sinyal ancaman dapat berubah di tengah sesi sehingga menuntut verifikasi ulang dinamis.
  - _Rationale EN_: Correct: Continuous evaluation revokes or steps up authentication when endpoint compliance or behavioral risk changes.
  - _Rationale ID_: Benar: Evaluasi berkelanjutan mencabut akses atau meminta verifikasi tambahan saat status perangkat atau risiko berubah.
- [   ] `opt_2`: **EN:** Continuous evaluation eliminates the need for TLS encryption on internal web applications. | **ID:** Evaluasi berkelanjutan menghapus kebutuhan enkripsi TLS pada aplikasi web internal.
  - _Rationale EN_: Encrypted transport (TLS) remains mandatory alongside adaptive identity controls.
  - _Rationale ID_: Enkripsi transportasi (TLS) tetap wajib diterapkan bersama kontrol identitas adaptif.
- [   ] `opt_3`: **EN:** Conditional access automatically patches vulnerable operating systems during active user sessions. | **ID:** Akses kondisional otomatis menambal sistem operasi yang rentan selama sesi pengguna berlangsung.
  - _Rationale EN_: Conditional access enforces policy gates based on patch posture; it does not act as a patch management engine.
  - _Rationale ID_: Akses kondisional memeriksa status patch sebagai syarat akses, bukan menggantikan sistem manajemen patch.

- **Explanation (EN)**: NIST CSF 2.0 (PR.AA) and Zero Trust principles treat trust as dynamic and short-lived, continuously checking identity, device compliance, and behavioral risk.
- **Explanation (ID)**: NIST CSF 2.0 dan prinsip Zero Trust memandang kepercayaan secara dinamis dengan terus memeriksa identitas, kepatuhan perangkat, dan sinyal risiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0038 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A public tax-filing portal enforces strong MFA for every user, yet still suffers a four-hour outage during a volumetric SYN-flood attack. Which control gap explains this outage?
- **ID Stem**: Sebuah portal pelaporan pajak publik menerapkan MFA kuat untuk setiap pengguna, namun tetap mengalami gangguan empat jam saat serangan SYN-flood volumetrik. Celah kontrol mana yang menjelaskan gangguan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Communications Protection (SC-5) — Denial-of-Service Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Absence of employee background checks for seasonal data-entry contractors. | **ID:** Tidak adanya pemeriksaan latar belakang bagi kontraktor entri data musiman.
  - _Rationale EN_: Personnel screening addresses insider risk, not external volumetric network floods.
  - _Rationale ID_: Pemeriksaan personel memitigasi risiko orang dalam, bukan serangan banjir jaringan eksternal.
- [   ] `opt_1`: **EN:** Failure to encrypt archived PDF tax receipts with hardware security modules. | **ID:** Kegagalan mengenkripsi arsip tanda terima pajak PDF dengan modul keamanan perangkat keras.
  - _Rationale EN_: At-rest PDF encryption protects confidentiality, not network bandwidth availability.
  - _Rationale ID_: Enkripsi arsip PDF menjaga kerahasiaan data simpanan, bukan ketersediaan jalur jaringan.
- [KEY] `opt_2`: **EN:** Lack of upstream DDoS traffic scrubbing and rate limiting to protect network availability. | **ID:** Ketiadaan penyaringan lalu lintas DDoS hulu dan pembatasan laju untuk menjaga ketersediaan jaringan.
  - _Rationale EN_: Correct: Authentication controls protect confidentiality/integrity, whereas DDoS scrubbing and rate limits protect availability.
  - _Rationale ID_: Benar: Kontrol autentikasi menjaga kerahasiaan, sedangkan penyaringan DDoS hulu dan pembatasan laju melindungi ketersediaan.
- [   ] `opt_3`: **EN:** Insufficient password rotation frequency for internal tax-portal administrators. | **ID:** Frekuensi rotasi kata sandi yang kurang sering bagi administrator internal portal pajak.
  - _Rationale EN_: Admin password rotation has no effect on unauthenticated volumetric packet floods.
  - _Rationale ID_: Rotasi kata sandi admin tidak memengaruhi banjir paket volumetrik tanpa autentikasi.

- **Explanation (EN)**: Effective risk architecture maps controls to CIA triad objectives: volumetric DDoS threatens Availability and requires upstream scrubbing, SYN cookies, and rate limiting.
- **Explanation (ID)**: Arsitektur risiko memetakan kontrol ke tujuan CIA: serangan DDoS volumetrik mengancam Ketersediaan dan membutuhkan scrubbing hulu serta pembatasan laju.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0039 — secops_testing | L2 (Analyze / conceptual)

- **EN Stem**: An IT operations team reports "1,200 patches deployed this month" as a Key Risk Indicator to the risk committee, even though critical internet-facing vulnerabilities are piling up. Which metric serves as a genuine KRI?
- **ID Stem**: Tim operasi TI melaporkan "1.200 patch terpasang bulan ini" sebagai Key Risk Indicator kepada komite risiko, padahal kerentanan kritis yang menghadap internet terus menumpuk. Metrik mana yang merupakan KRI sejati?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Monitoring and Review — Key Risk Indicators vs. Performance Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Total number of monthly IT helpdesk tickets closed within four hours. | **ID:** Jumlah total tiket helpdesk TI bulanan yang diselesaikan dalam waktu empat jam.
  - _Rationale EN_: Ticket closure speed is a service-desk KPI, not a measure of security risk exposure.
  - _Rationale ID_: Kecepatan penutupan tiket adalah KPI layanan operasional, bukan indikator paparan risiko keamanan.
- [   ] `opt_1`: **EN:** Count of security awareness slides reviewed by new hires during onboarding week. | **ID:** Jumlah slide kesadaran keamanan yang dibaca karyawan baru pada minggu orientasi.
  - _Rationale EN_: Slide count measures training activity rather than evolving threat or control exposure.
  - _Rationale ID_: Jumlah slide mengukur aktivitas pelatihan, bukan perubahan paparan risiko.
- [   ] `opt_2`: **EN:** Average server CPU utilization across non-production test environments. | **ID:** Rata-rata utilisasi CPU server di seluruh lingkungan pengujian non-produksi.
  - _Rationale EN_: Test CPU utilization is a capacity KPI unrelated to critical vulnerability exposure.
  - _Rationale ID_: Utilisasi CPU uji coba adalah KPI kapasitas yang tidak menggambarkan risiko kerentanan.
- [KEY] `opt_3`: **EN:** Percentage of internet-facing critical vulnerabilities exceeding the 7-day remediation SLA. | **ID:** Persentase kerentanan kritis menghadap internet yang melampaui SLA perbaikan 7 hari.
  - _Rationale EN_: Correct: Overdue critical exposure directly signals rising breach likelihood and threshold breach.
  - _Rationale ID_: Benar: Paparan kritis yang melewati tenggat SLA secara langsung memberi sinyal meningkatnya kemungkinan peretasan.

- **Explanation (EN)**: A KRI provides an early-warning signal of increasing risk exposure relative to risk tolerance (such as overdue critical CVEs), whereas patch counts or ticket volume are operational KPIs.
- **Explanation (ID)**: KRI memberikan sinyal dini meningkatnya paparan risiko terhadap toleransi (misalnya CVE kritis lewat SLA), sedangkan jumlah patch adalah KPI operasional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0040 — secops_testing | L4 (Evaluate / quantitative)

- **EN Stem**: A bank sets its quarterly phishing simulation KRI red threshold at 5% credential-submission rate. In a 2,400-employee test, 156 employees submitted credentials on the simulated page. What is the observed KRI rate and required action?
- **ID Stem**: Sebuah bank menetapkan ambang merah KRI simulasi phishing kuartalan pada tingkat pengiriman kredensial 5%. Dalam uji terhadap 2.400 karyawan, 156 orang memasukkan kredensial pada halaman simulasi. Berapa tingkat KRI teramati dan tindakan yang wajib diambil?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern (GV.OV) & Protect (PR.AT) — Risk Monitoring Thresholds | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 6.5% rate, breaching the 5% red threshold and triggering mandatory executive escalation. | **ID:** Tingkat 6,5%, melampaui ambang merah 5% dan memicu eskalasi wajib ke manajemen eksekutif.
  - _Rationale EN_: Correct: 156 / 2,400 = 0.065 (6.5%), exceeding the 5% red threshold by 1.5 percentage points.
  - _Rationale ID_: Benar: 156 / 2.400 = 0,065 (6,5%), melampaui ambang merah 5% sebesar 1,5 poin persentase.
- [   ] `opt_1`: **EN:** 4.5% rate, remaining safely inside tolerance without requiring further intervention. | **ID:** Tingkat 4,5%, masih berada aman di dalam toleransi tanpa memerlukan intervensi lanjutan.
  - _Rationale EN_: 4.5% of 2,400 would be 108 employees, whereas 156 employees equals 6.5%.
  - _Rationale ID_: 4,5% dari 2.400 adalah 108 orang, sedangkan 156 orang setara 6,5%.
- [   ] `opt_2`: **EN:** 15.6% rate, requiring immediate termination of all 156 participating employees. | **ID:** Tingkat 15,6%, mewajibkan pemutusan hubungan kerja segera bagi ke-156 karyawan.
  - _Rationale EN_: 156 / 2,400 is 6.5%, not 15.6%; additionally, KRI breaches trigger training and FIDO2 hardening, not mass firing.
  - _Rationale ID_: 156 / 2.400 adalah 6,5%, bukan 15,6%, dan pelampauan KRI memicu perbaikan kontrol serta pelatihan.
- [   ] `opt_3`: **EN:** 3.25% rate, calculated by dividing 156 submissions across two quarterly windows. | **ID:** Tingkat 3,25%, dihitung dengan membagi 156 kiriman ke dalam dua periode kuartalan.
  - _Rationale EN_: Splitting one quarter’s test results across two quarters artificially halves the true KRI.
  - _Rationale ID_: Membagi hasil satu uji kuartalan ke dua kuartal secara keliru mengecilkan angka KRI nyata.

- **Explanation (EN)**: Observed KRI = 156 / 2,400 = 6.5%, which exceeds the 5.0% red threshold. Pre-defined governance requires escalating to risk leadership and deploying targeted controls (e.g., phishing-resistant MFA).
- **Explanation (ID)**: KRI teramati = 156 / 2.400 = 6,5%, melampaui ambang merah 5,0%. Tata kelola mewajibkan eskalasi dan penguatan kontrol seperti MFA tahan-phishing.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0041 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: An IT auditor reviews a documented change-management policy requiring dual peer approval before production deployment and confirms the rule properly addresses unauthorized code risk. However, sample testing shows 14 of 45 releases bypassed approval. What is the testing conclusion?
- **ID Stem**: Seorang auditor TI meninjau kebijakan manajemen perubahan yang mewajibkan persetujuan dua rekan sebelum rilis produksi dan menilai aturannya sudah tepat. Namun uji sampel menunjukkan 14 dari 45 rilis melewati persetujuan. Apa simpulan pengujian kontrol ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring (CA-2) — Control Assessments | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Design effectiveness fails automatically whenever any developer requests an emergency release. | **ID:** Efektivitas desain otomatis gagal setiap kali pengembang mengajukan rilis darurat.
  - _Rationale EN_: Emergency change procedures can still be well-designed if they require retrospective review and logging.
  - _Rationale ID_: Prosedur perubahan darurat tetap dapat dirancang baik jika disertai tinjauan retrospektif.
- [KEY] `opt_1`: **EN:** The control is adequately designed on paper, but it is ineffective in operation. | **ID:** Kontrol dirancang memadai di atas kertas, tetapi tidak efektif dalam pengoperasiannya.
  - _Rationale EN_: Correct: Design effectiveness is met, while operating effectiveness fails because 31% of sampled changes bypassed the gate.
  - _Rationale ID_: Benar: Efektivitas desain terpenuhi, namun efektivitas operasi gagal karena 31% sampel perubahan melewati gerbang persetujuan.
- [   ] `opt_2`: **EN:** The control is both poorly designed and operationally compliant across all releases. | **ID:** Kontrol dirancang buruk sekaligus patuh secara operasional pada seluruh rilis.
  - _Rationale EN_: This contradicts both findings: the design is sound, while actual operation failed.
  - _Rationale ID_: Pernyataan ini bertolak belakang dengan temuan desain yang baik dan operasi yang gagal.
- [   ] `opt_3`: **EN:** Operating effectiveness is confirmed because 31 of 45 releases followed the approval rule. | **ID:** Efektivitas operasi terkonfirmasi karena 31 dari 45 rilis mengikuti aturan persetujuan.
  - _Rationale EN_: A 31% bypass rate (14 of 45) represents a material control failure, not effective operation.
  - _Rationale ID_: Tingkat pelanggaran 31% (14 dari 45) merupakan kegagalan kontrol material, bukan operasi efektif.

- **Explanation (EN)**: Control assurance tests two distinct dimensions: Design Effectiveness (would the control mitigate risk if operated as intended?) and Operating Effectiveness (did it consistently operate across the period?).
- **Explanation (ID)**: Pengujian kontrol menilai dua dimensi: Efektivitas Desain (apakah rancangan mampu memitigasi risiko?) dan Efektivitas Operasi (apakah dijalankan konsisten di lapangan?).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0042 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Why do mature enterprise risk programs adopt Continuous Control Monitoring (CCM) for cloud IAM and firewall compliance instead of relying solely on annual point-in-time audits?
- **ID Stem**: Mengapa program risiko perusahaan yang matang mengadopsi Continuous Control Monitoring (CCM) untuk kepatuhan IAM cloud dan firewall alih-alih hanya mengandalkan audit tahunan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring (CA-7) — Continuous Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Annual point-in-time audits are illegal in all cloud hosting jurisdictions worldwide. | **ID:** Audit tahunan sesaat dilarang oleh hukum di seluruh yurisdiksi hosting cloud dunia.
  - _Rationale EN_: Annual audits remain common for statutory assurance; CCM complements them by closing visibility gaps.
  - _Rationale ID_: Audit tahunan tetap berlaku untuk kepatuhan; CCM melengkapinya dengan menutup celah pantauan antar-audit.
- [   ] `opt_1`: **EN:** CCM automatically negotiates lower cyber insurance premiums without sharing evidence. | **ID:** CCM otomatis menegosiasikan premi asuransi siber lebih rendah tanpa berbagi bukti kontrol.
  - _Rationale EN_: Insurers require verifiable evidence; CCM provides that evidence rather than automatic pricing.
  - _Rationale ID_: Perusahaan asuransi tetap meminta bukti kontrol terverifikasi, bukan sekadar klaim adanya CCM.
- [KEY] `opt_2`: **EN:** CCM evaluates 100% of configurations continuously and detects drift before an annual audit. | **ID:** CCM mengevaluasi 100% konfigurasi secara berkelanjutan dan mendeteksi penyimpangan sebelum audit tahunan.
  - _Rationale EN_: Correct: Automated telemetry tests the entire control population continuously rather than a small point-in-time sample.
  - _Rationale ID_: Benar: Telemetri otomatis menguji seluruh populasi kontrol terus-menerus, bukan sekadar sampel sesaat setahun sekali.
- [   ] `opt_3`: **EN:** CCM eliminates the need for risk owners, security policies, or incident response plans. | **ID:** CCM menghapus kebutuhan pemilik risiko, kebijakan keamanan, dan rencana respons insiden.
  - _Rationale EN_: CCM enhances assurance visibility; it does not replace governance roles or incident response.
  - _Rationale ID_: CCM memperkuat visibilitas asurans, bukan menggantikan peran tata kelola maupun respons insiden.

- **Explanation (EN)**: NIST SP 800-53 (CA-7 Continuous Monitoring) advocates automated ongoing assessment of control effectiveness to detect configuration drift rapidly.
- **Explanation (ID)**: NIST SP 800-53 (CA-7) mendorong pemantauan berkelanjutan otomatis terhadap efektivitas kontrol agar penyimpangan cepat terdeteksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0043 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: With limited weekly patching capacity, a security operations lead must prioritize between CVE-A (CVSS 9.8 on an air-gapped training server) and CVE-B (CVSS 8.4 actively exploited in the wild on an internet-facing payment gateway). Which vulnerability should be patched first?
- **ID Stem**: Dengan kapasitas patching mingguan terbatas, pimpinan operasi keamanan harus memprioritaskan antara CVE-A (CVSS 9,8 di server pelatihan terisolasi) dan CVE-B (CVSS 8,4 yang sedang dieksploitasi aktif pada gerbang pembayaran terhubung internet). Kerentanan mana yang harus ditambal terlebih dahulu?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-30R1` — NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments (Section: Threat and Vulnerability Analysis — Contextual Risk Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** CVE-A first, because CVSS 9.8 is numerically higher than CVSS 8.4 regardless of environment. | **ID:** CVE-A lebih dulu, karena skor CVSS 9,8 lebih tinggi secara angka daripada 8,4 tanpa melihat lingkungan.
  - _Rationale EN_: Relying solely on base CVSS ignores threat intelligence and asset exposure context.
  - _Rationale ID_: Mengandalkan skor CVSS dasar saja mengabaikan konteks paparan jaringan dan eksploitasi aktif.
- [   ] `opt_1`: **EN:** Defer both vulnerabilities until the next annual penetration test confirms exploitability. | **ID:** Tunda kedua kerentanan hingga uji penetrasi tahunan berikutnya mengonfirmasi eksploitabilitas.
  - _Rationale EN_: Delaying remediation of an actively exploited internet vulnerability invites immediate compromise.
  - _Rationale ID_: Menunda perbaikan kerentanan internet yang sedang dieksploitasi aktif mengundang peretasan segera.
- [   ] `opt_2`: **EN:** Take the payment gateway permanently offline rather than applying the CVE-B vendor patch. | **ID:** Matikan gerbang pembayaran secara permanen alih-alih menerapkan patch vendor untuk CVE-B.
  - _Rationale EN_: Shutting down core revenue systems permanently is disproportionate when a patch is available.
  - _Rationale ID_: Mematikan layanan pendapatan utama secara permanen tidak proporsional jika patch tersedia.
- [KEY] `opt_3`: **EN:** CVE-B first, due to internet exposure, active exploits, and payment criticality. | **ID:** CVE-B dulu, karena paparan internet, eksploit aktif, dan nilai aset.
  - _Rationale EN_: Correct: Risk = Threat × Vulnerability × Impact; active exploitation on an exposed critical asset outranks an isolated lab host.
  - _Rationale ID_: Benar: Risiko dipengaruhi ancaman aktif, paparan internet, dan kekritisan aset bisnis, bukan skor CVSS mentah semata.

- **Explanation (EN)**: NIST SP 800-30 and NIST CSF 2.0 (ID.RA) require contextualizing vulnerabilities with threat intelligence (active exploitation) and asset exposure/criticality.
- **Explanation (ID)**: NIST SP 800-30 dan NIST CSF 2.0 menuntut kontekstualisasi kerentanan dengan intelijen ancaman aktif serta paparan dan kekritisan aset.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0044 — secops_testing | L4 (Evaluate / quantitative)

- **EN Stem**: An online ticketing platform loses $35,000 per hour during an outage, and the board caps single-incident downtime loss at $140,000 (MTD). If manual database verification after failover takes 1.5 hours, what is the maximum allowable technical RTO?
- **ID Stem**: Sebuah platform tiket daring kehilangan $35.000 per jam saat gangguan, dan dewan membatasi kerugian gangguan tunggal maksimal $140.000 (MTD). Jika verifikasi basis data manual setelah failover memakan waktu 1,5 jam, berapa RTO teknis maksimum yang diizinkan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning (CP-2) — Recovery Time Objectives and Business Impact | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 2.5 hours, leaving 1.5 hours for verification within the 4.0-hour MTD. | **ID:** 2,5 jam, menyisakan 1,5 jam untuk verifikasi di dalam batas MTD 4,0 jam.
  - _Rationale EN_: Correct: MTD = $140,000 / $35,000/hr = 4.0 hours; Max technical RTO = 4.0 - 1.5 = 2.5 hours.
  - _Rationale ID_: Benar: MTD = $140.000 / $35.000 per jam = 4,0 jam; RTO teknis maksimum = 4,0 - 1,5 = 2,5 jam.
- [   ] `opt_1`: **EN:** 4.0 hours, because technical failover does not need to account for post-failover verification. | **ID:** 4,0 jam, karena failover teknis tidak perlu memperhitungkan waktu verifikasi pasca-failover.
  - _Rationale EN_: 4.0 hours for technical recovery plus 1.5 hours verification totals 5.5 hours, exceeding MTD by $52,500.
  - _Rationale ID_: 4,0 jam pemulihan teknis ditambah 1,5 jam verifikasi menjadi 5,5 jam dan melampaui batas kerugian.
- [   ] `opt_2`: **EN:** 5.5 hours, by adding the 1.5-hour verification window onto the 4.0-hour MTD. | **ID:** 5,5 jam, dengan menambahkan jendela verifikasi 1,5 jam di atas MTD 4,0 jam.
  - _Rationale EN_: MTD is the hard ceiling; exceeding it breaches the $140,000 loss tolerance.
  - _Rationale ID_: MTD adalah batas atas absolut; melampauinya berarti melanggar toleransi kerugian $140.000.
- [   ] `opt_3`: **EN:** 1.5 hours, assuming technical failover and verification must share half of a 3-hour cap. | **ID:** 1,5 jam, dengan asumsi failover teknis dan verifikasi berbagi separuh dari batas 3 jam.
  - _Rationale EN_: $140,000 / $35,000 equals 4.0 hours total MTD, not 3.0 hours.
  - _Rationale ID_: $140.000 / $35.000 setara 4,0 jam total MTD, bukan 3,0 jam.

- **Explanation (EN)**: First determine MTD in hours: $140,000 / $35,000/hr = 4.0 hours. Subtracting the 1.5-hour verification (Work Recovery Time) gives a maximum technical RTO of 2.5 hours.
- **Explanation (ID)**: Hitung MTD dalam jam: $140.000 / $35.000 per jam = 4,0 jam. Dikurangi 1,5 jam verifikasi menghasilkan RTO teknis maksimum 2,5 jam.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0045 — secops_testing | L4 (Evaluate / short_case)

- **EN Stem**: A critical HR SaaS vendor delivers its annual SOC 2 Type II report showing a qualified opinion due to unlogged administrator access, plus a list of Complementary User Entity Controls (CUECs) requiring customer-side SSO enforcement. What should the risk analyst do?
- **ID Stem**: Vendor HR SaaS kritis menyerahkan laporan SOC 2 Type II tahunan berisi opini wajar dengan pengecualian terkait akses admin tanpa log, serta daftar Complementary User Entity Controls (CUECs) yang mewajibkan SSO di sisi pelanggan. Apa yang harus dilakukan analis risiko?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern (GV.SC) — Supplier Risk Monitoring and Assurance Review | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask the vendor’s external auditor to rewrite the opinion as unqualified before the next cycle. | **ID:** Minta auditor eksternal vendor menulis ulang opini menjadi tanpa pengecualian sebelum siklus berikutnya.
  - _Rationale EN_: Auditors cannot alter factual findings; the vendor must remediate the underlying control gap.
  - _Rationale ID_: Auditor tidak boleh mengubah temuan faktual; vendor harus memperbaiki celah kontrolnya.
- [KEY] `opt_1`: **EN:** Assess the vendor’s remediation plan for the qualification and verify internal CUEC enforcement. | **ID:** Evaluasi rencana perbaikan vendor atas pengecualian opini dan verifikasi penerapan CUEC di internal.
  - _Rationale EN_: Correct: Both the vendor’s control exception and the customer’s own CUEC responsibilities directly affect residual risk.
  - _Rationale ID_: Benar: Pengecualian kontrol vendor maupun kewajiban CUEC di sisi pelanggan sama-sama menentukan risiko residual.
- [   ] `opt_2`: **EN:** File the report as compliant because receiving any SOC 2 Type II PDF satisfies vendor governance. | **ID:** Arsipkan laporan sebagai patuh karena menerima PDF SOC 2 Type II sudah memenuhi tata kelola vendor.
  - _Rationale EN_: Merely collecting a PDF without reading qualifications or implementing CUECs is rubber-stamp compliance.
  - _Rationale ID_: Sekadar mengarsipkan PDF tanpa memeriksa pengecualian opini dan CUEC merupakan kepatuhan semu.
- [   ] `opt_3`: **EN:** Ignore the CUEC section because customer-side controls are optional suggestions from the auditor. | **ID:** Abaikan bagian CUEC karena kontrol di sisi pelanggan hanyalah saran opsional dari auditor.
  - _Rationale EN_: CUECs are mandatory assumptions upon which the vendor’s control effectiveness relies.
  - _Rationale ID_: CUEC adalah prasyarat wajib yang menopang efektivitas kontrol layanan vendor.

- **Explanation (EN)**: A qualified SOC 2 Type II opinion signals a material control failure during the audit period, and CUECs represent customer-side controls required for end-to-end risk mitigation.
- **Explanation (ID)**: Opini qualified pada SOC 2 Type II menandakan kegagalan kontrol material, sedangkan CUEC adalah kontrol wajib di sisi pelanggan agar mitigasi utuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0046 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: After the SOC contains a phishing-induced credential compromise that bypassed an outdated mail filter, the incident ticket is marked "Closed." What risk-management step must follow immediately?
- **ID Stem**: Setelah SOC menanggulangi peretasan kredensial akibat phishing yang menembus filter email usang, tiket insiden ditandai "Selesai". Langkah manajemen risiko apa yang harus segera menyusul?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Respond (RS.AN) & Recover (RC.IM) — Post-Incident Risk Reassessment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Lower the phishing risk rating because the organization just experienced its one annual event. | **ID:** Turunkan peringkat risiko phishing karena perusahaan baru saja mengalami satu kejadian tahunan.
  - _Rationale EN_: A successful compromise does not grant immunity; attackers often re-target known vulnerable organizations.
  - _Rationale ID_: Insiden yang baru terjadi tidak memberi kekebalan; penyerang sering mengincar target yang sama.
- [   ] `opt_1`: **EN:** Wait for the next three-year disaster recovery exercise before reviewing email security controls. | **ID:** Tunggu latihan pemulihan bencana tiga tahunan berikutnya sebelum meninjau kontrol keamanan email.
  - _Rationale EN_: Waiting years leaves the exploited mail-filtering gap open to repeat attacks.
  - _Rationale ID_: Menunggu bertahun-tahun membiarkan celah filter email tetap terbuka bagi serangan ulang.
- [KEY] `opt_2`: **EN:** Reassess likelihood and control effectiveness in the risk register and track corrective upgrades. | **ID:** Nilai ulang kemungkinan dan efektivitas kontrol di daftar risiko serta pantau perbaikan kontrol.
  - _Rationale EN_: Correct: Realized incidents prove prior control ratings were optimistic and require updating the risk register and remediation plan.
  - _Rationale ID_: Benar: Insiden nyata membuktikan penilaian kontrol sebelumnya terlalu optimistis sehingga daftar risiko dan rencana perbaikan harus diperbarui.
- [   ] `opt_3`: **EN:** Archive the incident permanently so future audits do not flag the mail filter weakness. | **ID:** Arsipkan insiden secara permanen agar audit mendatang tidak menyorot kelemahan filter email.
  - _Rationale EN_: Concealing incident lessons prevents systemic remediation and violates governance transparency.
  - _Rationale ID_: Menyembunyikan pelajaran insiden menghambat perbaikan sistemik dan melanggar transparansi tata kelola.

- **Explanation (EN)**: NIST CSF 2.0 (RS.AN & GV.RM) integrates incident lessons back into risk management, recalibrating likelihood estimates and closing root-cause control gaps.
- **Explanation (ID)**: NIST CSF 2.0 mengintegrasikan pembelajaran insiden kembali ke manajemen risiko untuk mengkalibrasi ulang estimasi risiko dan menutup akar masalah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0047 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: A quarterly SOC dashboard celebrates zero high-severity cloud alerts over 90 days, yet a control test reveals cloud IAM audit logs were never connected to the SIEM. What risk fallacy occurred?
- **ID Stem**: Dasbor SOC kuartalan merayakan nol peringatan cloud tingkat tinggi selama 90 hari, namun uji kontrol mengungkap log audit IAM cloud tidak pernah terhubung ke SIEM. Kekeliruan risiko apa yang terjadi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Audit and Accountability (AU-2) & System Monitoring (SI-4) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Over-tuning SIEM correlation rules by connecting too many redundant cloud audit streams. | **ID:** Penyetelan berlebihan aturan korelasi SIEM karena menghubungkan terlalu banyak aliran log cloud.
  - _Rationale EN_: The issue is missing log ingestion entirely, not excessive log volume.
  - _Rationale ID_: Masalahnya adalah ketiadaan asupan log sama sekali, bukan kelebihan aliran log.
- [   ] `opt_1`: **EN:** Using automated SOAR playbooks that resolved every cloud intrusion silently before logging. | **ID:** Penggunaan playbook SOAR otomatis yang menyelesaikan setiap penyusupan cloud secara senyap tanpa log.
  - _Rationale EN_: SOAR cannot trigger on cloud IAM events if the logs never reached the SIEM.
  - _Rationale ID_: SOAR tidak dapat bertindak atas peristiwa IAM cloud jika log tidak pernah masuk ke SIEM.
- [   ] `opt_2`: **EN:** Applying overly strict retention limits that deleted alerts after 12 months. | **ID:** Penerapan batas retensi terlalu ketat yang menghapus peringatan setelah 12 bulan.
  - _Rationale EN_: A 12-month retention policy does not explain zero alerts over the most recent 90 days.
  - _Rationale ID_: Retensi 12 bulan tidak menjelaskan ketiadaan peringatan dalam 90 hari terakhir.
- [KEY] `opt_3`: **EN:** Confusing a monitoring blind spot for low threat activity due to unverified log ingestion. | **ID:** Menganggap titik buta pemantauan sebagai rendahnya ancaman akibat tidak memverifikasi asupan log.
  - _Rationale EN_: Correct: Without log-source completeness verification, zero alerts merely reflects missing telemetry rather than safety.
  - _Rationale ID_: Benar: Tanpa verifikasi kelengkapan sumber log, nol peringatan hanya mencerminkan ketiadaan telemetri, bukan keamanan.

- **Explanation (EN)**: Detection assurance (NIST SP 800-53 AU-2/SI-4) requires validating that critical log sources actually ingest into the SIEM and firing purple-team test events to confirm alert generation.
- **Explanation (ID)**: Asurans deteksi (NIST SP 800-53 AU-2/SI-4) menuntut verifikasi bahwa sumber log kritis benar-benar masuk ke SIEM dan memicu peringatan uji.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0048 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: For four consecutive years, a logistics enterprise passed its disaster recovery audit using two-hour tabletop discussions. When a real data-center power outage struck, failover failed due to expired DNS certificates. What testing gap caused this failure?
- **ID Stem**: Selama empat tahun berturut-turut, perusahaan logistik lulus audit pemulihan bencana lewat diskusi tabletop dua jam. Saat pemadaman listrik pusat data terjadi, failover gagal akibat sertifikat DNS kedaluwarsa. Celah pengujian apa yang memicu kegagalan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning (CP-4) — Contingency Plan Testing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Relying solely on tabletop walkthroughs without executing technical failover tests. | **ID:** Mengandalkan diskusi tabletop semata tanpa menjalankan uji failover teknis nyata.
  - _Rationale EN_: Correct: Tabletop exercises cannot uncover technical configuration drift, expired certificates, or missing firewall routes.
  - _Rationale ID_: Benar: Latihan tabletop tidak dapat mengungkap penyimpangan konfigurasi teknis, sertifikat kedaluwarsa, atau rute firewall yang hilang.
- [   ] `opt_1`: **EN:** Holding tabletop discussions for two hours instead of extending the meeting to eight hours. | **ID:** Menggelar diskusi tabletop selama dua jam alih-alih memperpanjang rapat menjadi delapan jam.
  - _Rationale EN_: Longer meetings still do not execute live failover scripts or test DNS resolution.
  - _Rationale ID_: Rapat yang lebih lama tetap tidak mengeksekusi skrip failover maupun menguji resolusi DNS.
- [   ] `opt_2`: **EN:** Storing printed copies of the DR runbook inside a fireproof cabinet at headquarters. | **ID:** Menyimpan salinan cetak buku panduan DR di dalam lemari tahan api di kantor pusat.
  - _Rationale EN_: Offline printed runbooks are a sound practice; the failure came from untested technical failover.
  - _Rationale ID_: Menyimpan salinan cetak buku panduan DR adalah praktik baik; kegagalan berasal dari tidak adanya uji teknis.
- [   ] `opt_3`: **EN:** Assigning the DR coordinator role to an operations manager rather than a software developer. | **ID:** Menugaskan peran koordinator DR kepada manajer operasi alih-alih pengembang perangkat lunak.
  - _Rationale EN_: Operations managers commonly coordinate DR; live technical testing would have exposed the certificate issue.
  - _Rationale ID_: Manajer operasi lazim mengoordinasikan DR; uji teknis nyata yang seharusnya mengungkap isu sertifikat.

- **Explanation (EN)**: NIST SP 800-53 (CP-4 Contingency Plan Testing) requires periodic technical simulation or parallel failover testing—not merely paper walkthroughs—to validate RTO and RPO.
- **Explanation (ID)**: NIST SP 800-53 (CP-4) mewajibkan simulasi teknis atau uji failover paralel berkala—bukan sekadar diskusi di atas kertas—untuk membuktikan RTO dan RPO.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0049 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: Before launching an open-banking API platform, a risk manager reviews a vendor proposal that only runs an automated scanner against static marketing pages. How should the scope be corrected?
- **ID Stem**: Sebelum meluncurkan platform API open-banking, manajer risiko meninjau proposal vendor yang hanya menjalankan pemindai otomatis pada halaman pemasaran statis. Bagaimana cakupan uji harus diperbaiki?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring (CA-8) — Penetration Testing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask internal marketing copywriters to review API Swagger files for cryptographic flaws. | **ID:** Minta penulis konten pemasaran internal memeriksa file Swagger API untuk mencari cacat kriptografi.
  - _Rationale EN_: Non-technical staff lack the skills to identify API security or cryptographic vulnerabilities.
  - _Rationale ID_: Staf non-teknis tidak memiliki keahlian untuk mengaudit kerentanan API maupun kriptografi.
- [KEY] `opt_1`: **EN:** Require manual penetration testing targeting API authorization, business logic, and privilege escalation. | **ID:** Wajibkan uji penetrasi manual yang menargetkan otorisasi API, logika bisnis, dan eskalasi hak akses.
  - _Rationale EN_: Correct: High-risk APIs require manual adversarial testing of authentication, object-level authorization, and business logic.
  - _Rationale ID_: Benar: API berisiko tinggi menuntut uji penetrasi manual atas otorisasi objek, logika bisnis, dan eskalasi hak akses.
- [   ] `opt_2`: **EN:** Accept the automated scan because running it twice provides equivalent depth to manual testing. | **ID:** Terima pemindai otomatis karena menjalankannya dua kali memberi kedalaman setara uji manual.
  - _Rationale EN_: Repeating an automated scanner still misses authorization flaws and multi-step business logic abuse.
  - _Rationale ID_: Mengulang pemindai otomatis tetap gagal menemukan cacat otorisasi dan penyalahgunaan logika bisnis.
- [   ] `opt_3`: **EN:** Limit testing strictly to office Wi-Fi printers so API uptime is never disturbed. | **ID:** Batasi pengujian hanya pada printer Wi-Fi kantor agar waktu aktif API tidak pernah terganggu.
  - _Rationale EN_: Testing unrelated office printers leaves the open-banking API unvalidated.
  - _Rationale ID_: Menguji printer kantor membiarkan API open-banking tidak terverifikasi sama sekali.

- **Explanation (EN)**: NIST SP 800-53 (CA-8 Penetration Testing) emphasizes targeted adversarial testing of critical systems and authorization boundaries rather than generic automated scans.
- **Explanation (ID)**: NIST SP 800-53 (CA-8) menekankan pengujian adversarial terarah pada sistem kritis dan batas otorisasi, bukan sekadar pemindaian otomatis umum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISACA-CRISC-0050 — secops_testing | L4 (Evaluate / quantitative)

- **EN Stem**: An assurance team samples 80 privileged database access requests from the past quarter and finds 10 lacked documented manager approval. If the maximum tolerable control exception rate is 3%, what is the observed exception rate and assurance conclusion?
- **ID Stem**: Tim asurans mengambil sampel 80 permintaan akses basis data istimewa dari kuartal lalu dan menemukan 10 di antaranya tanpa persetujuan manajer terdokumentasi. Jika batas toleransi pengecualian kontrol adalah 3%, berapa tingkat pengecualian teramati dan kesimpulannya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring (CA-2) — Sampling and Control Reliance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 8.0% exception rate; acceptable because 70 requests were properly approved. | **ID:** Tingkat pengecualian 8,0%; dapat diterima karena 70 permintaan disetujui dengan benar.
  - _Rationale EN_: 10 / 80 is 12.5%, not 8.0%, and both exceed the 3% maximum tolerable exception rate.
  - _Rationale ID_: 10 / 80 adalah 12,5%, bukan 8,0%, dan keduanya melampaui batas toleransi 3%.
- [   ] `opt_1`: **EN:** 1.25% exception rate; only minor documentation coaching is needed for managers. | **ID:** Tingkat pengecualian 1,25%; hanya diperlukan pembinaan dokumentasi ringan bagi manajer.
  - _Rationale EN_: 10 / 80 equals 12.5%, not 1.25% (which would be 10 / 800).
  - _Rationale ID_: 10 / 80 sama dengan 12,5%, bukan 1,25% (yang merupakan hasil 10 / 800).
- [KEY] `opt_2`: **EN:** 12.5% exception rate; control reliance fails and requires immediate remediation. | **ID:** Tingkat pengecualian 12,5%; keandalan kontrol gagal dan menuntut perbaikan segera.
  - _Rationale EN_: Correct: 10 / 80 = 0.125 (12.5%), more than four times the 3% tolerable exception threshold.
  - _Rationale ID_: Benar: 10 / 80 = 0,125 (12,5%), lebih dari empat kali lipat batas toleransi pengecualian 3%.
- [   ] `opt_3`: **EN:** 2.5% exception rate; the control operates effectively within the 3% tolerance. | **ID:** Tingkat pengecualian 2,5%; kontrol beroperasi efektif di dalam batas toleransi 3%.
  - _Rationale EN_: 2.5% of 80 would be 2 exceptions, whereas 10 exceptions out of 80 equals 12.5%.
  - _Rationale ID_: 2,5% dari 80 adalah 2 pengecualian, sedangkan 10 dari 80 sama dengan 12,5%.

- **Explanation (EN)**: Exception Rate = 10 / 80 = 12.5%, far exceeding the 3% tolerable deviation limit. The control cannot be relied upon until root causes are fixed and re-tested.
- **Explanation (ID)**: Tingkat Pengecualian = 10 / 80 = 12,5%, jauh melampaui batas toleransi 3%. Kontrol dinyatakan gagal dan harus diperbaiki lalu diuji ulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

