# SME Offline Review Sheet — ISO-27001-LA (v1.3.0)

- **Generated**: `2026-12-24T06:45:22.347Z`
- **Package Version**: `v1.3.0`
- **Package SHA-256**: `fa968621e19a226ccd1db77bbfd1c937fe2570abfad9870b30ebc556c7c93e8a`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## ISO-27001-LA-0001 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: During a Stage 1 readiness review, a Lead Auditor notices a fintech firm scoped only its customer-facing mobile app into the ISMS while excluding the shared corporate Active Directory that authenticates mobile admins. How should the auditor evaluate this scope?
- **ID Stem**: Saat tinjauan kesiapan Tahap 1, Lead Auditor mendapati perusahaan fintech hanya memasukkan aplikasi seluler pelanggan ke ruang lingkup ISMS sambil mengecualikan Active Directory korporat yang mengautentikasi admin aplikasi tersebut. Bagaimana auditor menilai ruang lingkup ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Scope, Context, and Criteria — Boundary Definition | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Approve Stage 2 if AD logs are purged every month. | **ID:** Menyetujui Tahap 2 langsung dengan syarat log Active Directory dihapus setiap bulan.
  - _Rationale EN_: Deleting logs destroys auditability and does not resolve boundary governance.
  - _Rationale ID_: Menghapus log merusak keterauditan dan tidak menyelesaikan masalah batas ruang lingkup.
- [KEY] `opt_1`: **EN:** Challenge excluding shared dependencies that affect scoped assets. | **ID:** Pertanyakan pengecualian ketergantungan yang memengaruhi aset lingkup.
  - _Rationale EN_: Correct: Scope boundaries cannot ignore critical shared dependencies and interfaces that directly impact scoped information security.
  - _Rationale ID_: Benar: Batas ruang lingkup tidak boleh mengabaikan ketergantungan bersama yang langsung memengaruhi keamanan aset dalam lingkup.
- [   ] `opt_2`: **EN:** Accept the scope immediately since companies enjoy unlimited freedom to omit internal servers. | **ID:** Menerima ruang lingkup seketika karena perusahaan bebas penuh mengecualikan server internal mana pun.
  - _Rationale EN_: While scope is chosen by the organization, excluding critical security dependencies renders the boundary misleading.
  - _Rationale ID_: Meskipun ruang lingkup ditentukan organisasi, mengecualikan ketergantungan kritis membuat batas ISMS menyesatkan.
- [   ] `opt_3`: **EN:** Demand that every unrelated overseas warehouse be added to the mobile app ISMS certificate. | **ID:** Menuntut seluruh gudang luar negeri yang tidak terkait dimasukkan ke sertifikat ISMS aplikasi seluler.
  - _Rationale EN_: Unrelated business units do not need inclusion; only relevant interfaces and dependencies matter.
  - _Rationale ID_: Unit bisnis yang tidak berkaitan tidak wajib masuk; yang penting adalah ketergantungan yang relevan.

- **Explanation (EN)**: An ISMS scope must reflect internal/external issues, interested parties, and interfaces/dependencies with activities performed by other teams or providers.
- **Explanation (ID)**: Ruang lingkup ISMS harus mempertimbangkan isu internal/eksternal, pihak berkepentingan, serta antarmuka dan ketergantungan sistem.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0002 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: Auditing a healthcare SaaS provider’s ISMS context documentation, you find the Interested Parties register lists only internal staff and software engineers, omitting health regulators and hospital clients. Why is this a gap?
- **ID Stem**: Saat mengaudit dokumentasi konteks ISMS penyedia SaaS kesehatan, Anda mendapati daftar Pihak Berkepentingan hanya mencantumkan staf internal dan pengembang, tanpa regulator kesehatan maupun klien rumah sakit. Mengapa hal ini menjadi kesenjangan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Organizational Context & Legal Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hospital clients are automatically responsible for auditing the SaaS provider’s internal HR files. | **ID:** Klien rumah sakit otomatis bertanggung jawab mengaudit berkas SDM internal penyedia SaaS.
  - _Rationale EN_: Clients set contractual security expectations rather than running internal HR administration.
  - _Rationale ID_: Klien menetapkan ekspektasi keamanan kontraktual, bukan mengelola administrasi SDM penyedia.
- [   ] `opt_1`: **EN:** Internal staff never count as interested parties inside an information security management system. | **ID:** Staf internal tidak pernah dihitung sebagai pihak berkepentingan di dalam sistem manajemen keamanan informasi.
  - _Rationale EN_: Internal employees are valid interested parties, just insufficient without external stakeholders.
  - _Rationale ID_: Karyawan internal termasuk pihak berkepentingan, hanya belum lengkap tanpa pihak eksternal.
- [KEY] `opt_2`: **EN:** Omitted regulators and clients carry binding legal and contractual security obligations. | **ID:** Regulator dan klien yang terlewat membawa kewajiban keamanan hukum dan kontraktual yang mengikat.
  - _Rationale EN_: Correct: Identifying relevant interested parties ensures statutory, regulatory, and contractual obligations feed into ISMS planning.
  - _Rationale ID_: Benar: Mengenali pihak berkepentingan memastikan kewajiban hukum, regulasi, dan kontrak masuk ke perencanaan ISMS.
- [   ] `opt_3`: **EN:** Regulators must physically attend every weekly internal IT operations meeting. | **ID:** Regulator wajib hadir secara fisik dalam setiap rapat operasi TI internal mingguan.
  - _Rationale EN_: External parties do not attend internal operational meetings; their requirements must simply be tracked.
  - _Rationale ID_: Pihak eksternal tidak perlu menghadiri rapat internal; kewajiban merekalah yang harus dipetakan.

- **Explanation (EN)**: An ISMS must determine relevant interested parties—including regulators, customers, and key suppliers—and capture their legal, regulatory, and contractual security requirements.
- **Explanation (ID)**: ISMS wajib menentukan pihak berkepentingan yang relevan—termasuk regulator, pelanggan, dan pemasok—beserta persyaratan hukum dan kontraknya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0003 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: Interviewing a manufacturing firm’s executives during a certification audit, the Lead Auditor learns the CEO signed an Information Security Policy three years ago but delegates all security decisions and management reviews solely to the IT helpdesk lead. What does this indicate?
- **ID Stem**: Saat mewawancarai eksekutif perusahaan manufaktur dalam audit sertifikasi, Lead Auditor mengetahui CEO menandatangani Kebijakan Keamanan Informasi tiga tahun lalu namun menyerahkan seluruh keputusan keamanan dan tinjauan manajemen hanya kepada pimpinan helpdesk TI. Apa indikasi temuan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Leadership Accountability & Policy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Full compliance, because signing the policy once permanently satisfies executive accountability. | **ID:** Kepatuhan penuh, karena menandatangani kebijakan sekali sudah memenuhi akuntabilitas eksekutif selamanya.
  - _Rationale EN_: Leadership is an ongoing governance responsibility, not a one-time signature.
  - _Rationale ID_: Kepemimpinan adalah tanggung jawab berkelanjutan, bukan sekadar tanda tangan satu kali.
- [   ] `opt_1`: **EN:** Best practice, since helpdesk leads always hold authority to bind enterprise risk appetite. | **ID:** Praktik terbaik, karena pimpinan helpdesk selalu berwenang menetapkan selera risiko perusahaan.
  - _Rationale EN_: Helpdesk staff lack enterprise authority over business risk appetite and cross-department budgets.
  - _Rationale ID_: Staf helpdesk tidak memiliki wewenang lintas perusahaan atas selera risiko dan anggaran.
- [   ] `opt_2`: **EN:** An immediate reason to revoke the firm’s business license. | **ID:** Alasan langsung untuk mencabut izin registrasi usaha resmi perusahaan tersebut.
  - _Rationale EN_: A certification auditor issues nonconformities against the ISMS standard, not corporate license revocation.
  - _Rationale ID_: Auditor sertifikasi menerbitkan ketidaksesuaian terhadap standar ISMS, bukan mencabut izin usaha.
- [KEY] `opt_3`: **EN:** Insufficient leadership oversight of resources and strategic alignment. | **ID:** Lemahnya pengawasan pimpinan atas sumber daya dan arah strategis.
  - _Rationale EN_: Correct: Signing a stale policy without ongoing resource oversight or management review involvement fails leadership accountability.
  - _Rationale ID_: Benar: Menandatangani kebijakan lama tanpa pengawasan sumber daya dan partisipasi tinjauan manajemen menunjukkan lemahnya kepemimpinan.

- **Explanation (EN)**: Top management must actively ensure ISMS objectives align with business direction, allocate adequate resources, promote continual improvement, and participate in management reviews.
- **Explanation (ID)**: Manajemen puncak wajib menyelaraskan tujuan ISMS dengan arah bisnis, menyediakan sumber daya, dan berperan aktif dalam tinjauan manajemen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0004 — governance_risk | L3 (Analyze / situational_judgment)

- **EN Stem**: Reviewing a logistics company’s Statement of Applicability (SoA), a Lead Auditor finds 18 technical and supplier controls marked "Excluded — Not Applicable" with blank justification cells, even though the company uses third-party cloud APIs. What is the audit conclusion?
- **ID Stem**: Saat meninjau Statement of Applicability (SoA) perusahaan logistik, Lead Auditor menemukan 18 kontrol teknis dan pemasok ditandai "Dikecualikan — Tidak Berlaku" dengan kolom justifikasi kosong, padahal perusahaan memakai API cloud pihak ketiga. Apa kesimpulan auditnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment Selection & Control Justification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Nonconformity; every inclusion and exclusion needs risk justification. | **ID:** Ketidaksesuaian; tiap inklusi dan pengecualian butuh alasan risiko.
  - _Rationale EN_: Correct: An SoA must justify why controls are included or excluded, and cannot omit controls needed for active cloud/supplier risks.
  - _Rationale ID_: Benar: SoA wajib menjelaskan alasan inklusi maupun pengecualian dan tidak boleh membuang kontrol bagi risiko cloud aktif.
- [   ] `opt_1`: **EN:** Compliant, provided the document header displays the current calendar year. | **ID:** Patuh, asalkan tajuk dokumen sudah menampilkan tahun kalender berjalan.
  - _Rationale EN_: A current date header does not cure missing justifications or inappropriate exclusions.
  - _Rationale ID_: Tanggal terbaru tidak memperbaiki hilangnya justifikasi maupun pengecualian kontrol yang keliru.
- [   ] `opt_2`: **EN:** An Opportunity for Improvement only, because SoA justifications are optional. | **ID:** Hanya Peluang Perbaikan, karena justifikasi di dalam SoA bersifat opsional.
  - _Rationale EN_: Documented justification for inclusions and exclusions is a mandatory ISMS requirement.
  - _Rationale ID_: Justifikasi terdokumentasi atas inklusi dan pengecualian merupakan persyaratan wajib ISMS.
- [   ] `opt_3`: **EN:** Acceptable if the CISO verbally explains the exclusions during the closing meeting. | **ID:** Dapat diterima apabila CISO menjelaskan pengecualian tersebut secara lisan saat rapat penutupan.
  - _Rationale EN_: The SoA is required documented information; verbal explanations at closing do not suffice.
  - _Rationale ID_: SoA merupakan informasi terdokumentasi wajib sehingga penjelasan lisan tidak memadai.

- **Explanation (EN)**: The Statement of Applicability is a cornerstone ISMS document linking risk assessment outcomes to selected controls, requiring clear implementation status and justification for every inclusion or exclusion.
- **Explanation (ID)**: Statement of Applicability menghubungkan hasil penilaian risiko dengan kontrol terpilih serta mewajibkan status penerapan dan justifikasi jelas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0005 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: An organization scores risk as Likelihood × Impact (1–5 scale each) with a maximum Risk Appetite of 8. An unencrypted API risk starts at L=5, I=4 (20). After adding rate-limiting, Likelihood drops to 3 while Impact remains 4. What must the ISMS team do next?
- **ID Stem**: Sebuah organisasi menilai risiko sebagai Kemungkinan × Dampak (skala 1–5) dengan batas Selera Risiko maksimal 8. Risiko API tanpa enkripsi awalnya L=5, I=4 (20). Setelah menambah pembatasan laju, Kemungkinan turun ke 3 sementara Dampak tetap 4. Apa langkah tim ISMS berikutnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Evaluation & Residual Risk Acceptance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remove the API from the asset register so it no longer appears in management review. | **ID:** Hapus API dari daftar aset agar tidak lagi muncul dalam tinjauan manajemen.
  - _Rationale EN_: Hiding an active asset from the register violates ISMS asset and risk governance.
  - _Rationale ID_: Menghapus aset aktif dari daftar melanggar tata kelola aset dan risiko ISMS.
- [KEY] `opt_1`: **EN:** Add controls or get risk-owner sign-off; residual 12 exceeds 8. | **ID:** Tambah kontrol atau izin pemilik risiko; skor residu 12 melebihi 8.
  - _Rationale EN_: Correct: Residual risk (3 × 4 = 12) remains above the appetite threshold (8), requiring additional treatment or formal exception sign-off.
  - _Rationale ID_: Benar: Risiko residu (3 × 4 = 12) masih di atas ambang 8 sehingga butuh mitigasi tambahan atau persetujuan resmi.
- [   ] `opt_2`: **EN:** Close the risk treatment plan immediately because inherent risk dropped by 8 points. | **ID:** Tutup rencana penanganan risiko seketika karena risiko inheren sudah turun 8 poin.
  - _Rationale EN_: Reduction alone is insufficient when residual risk still breaches organizational risk appetite.
  - _Rationale ID_: Penurunan skor belum cukup apabila risiko residu masih melampaui batas selera risiko.
- [   ] `opt_3`: **EN:** Divide 12 by two so it fits below the appetite limit of 8. | **ID:** Bagi skor residu 12 dengan dua agar nilainya masuk di bawah batas selera risiko 8.
  - _Rationale EN_: Arbitrarily altering scoring math invalidates the risk methodology.
  - _Rationale ID_: Mengubah rumus skor secara sepihak merusak konsistensi metodologi penilaian risiko.

- **Explanation (EN)**: Residual risk (3 × 4 = 12) still exceeds the approved risk appetite (8). The risk treatment plan must either reduce Likelihood/Impact further (e.g., enforce TLS encryption) or obtain documented executive risk acceptance.
- **Explanation (ID)**: Risiko residu (3 × 4 = 12) masih melebihi selera risiko (8), sehingga perlu pengendalian lanjutan atau persetujuan penerimaan risiko resmi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0006 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: Reviewing an enterprise risk register, a Lead Auditor observes that Finance rates risks as "Low/Medium/High" by intuition, Engineering uses a 1–10 scale, and HR uses 1–5 without impact definitions. Which ISMS requirement is violated?
- **ID Stem**: Saat meninjau daftar risiko perusahaan, Lead Auditor melihat Keuangan menilai risiko "Rendah/Sedang/Tinggi" secara intuisi, Rekayasa memakai skala 1–10, dan SDM memakai 1–5 tanpa definisi dampak. Persyaratan ISMS mana yang dilanggar?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Assessment — Consistency & Comparability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Prohibition against involving HR or Finance departments in information security risk reviews. | **ID:** Larangan melibatkan departemen SDM atau Keuangan dalam tinjauan risiko keamanan informasi.
  - _Rationale EN_: Cross-functional participation is encouraged, provided all teams follow unified criteria.
  - _Rationale ID_: Keterlibatan lintas fungsi justru dianjurkan asalkan memakai kriteria yang seragam.
- [   ] `opt_1`: **EN:** External auditors must compute every team’s risk scores. | **ID:** Kewajiban auditor sertifikasi eksternal menghitung skor risiko tiap departemen.
  - _Rationale EN_: Auditors evaluate the organization’s methodology; they never author the client’s risk register.
  - _Rationale ID_: Auditor menilai metodologi organisasi, bukan menyusun daftar risiko milik klien.
- [KEY] `opt_2`: **EN:** Defined risk criteria ensuring consistent, comparable assessments. | **ID:** Kriteria risiko terdefinisi agar penilaian konsisten dan sebanding.
  - _Rationale EN_: Correct: Standardized likelihood, consequence, and acceptance criteria ensure repeatability and comparability.
  - _Rationale ID_: Benar: Kriteria kemungkinan, dampak, dan penerimaan yang seragam menjamin keterulangan dan keterbandingan.
- [   ] `opt_3`: **EN:** Mandatory use of Monte Carlo financial simulations for every single IT asset. | **ID:** Kewajiban penggunaan simulasi finansial Monte Carlo untuk setiap satu aset TI.
  - _Rationale EN_: ISMS standards do not mandate Monte Carlo modeling—only consistent, defined criteria.
  - _Rationale ID_: Standar ISMS tidak mewajibkan simulasi Monte Carlo, melainkan kriteria yang konsisten dan terdefinisi.

- **Explanation (EN)**: An effective ISMS establishes explicit risk acceptance and evaluation criteria so risk assessments remain repeatable, comparable, and auditable across all departments.
- **Explanation (ID)**: ISMS yang efektif menetapkan kriteria evaluasi dan penerimaan risiko secara eksplisit agar penilaian konsisten di seluruh unit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0007 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: At a 120-person software company, the Information Security Manager wrote all ISMS policies, configured the SIEM, and personally executed 100% of the annual internal ISMS audit. What must the external Lead Auditor raise?
- **ID Stem**: Di perusahaan perangkat lunak beranggotakan 120 orang, Manajer Keamanan Informasi menulis semua kebijakan ISMS, mengonfigurasi SIEM, dan melaksanakan sendiri 100% audit internal ISMS tahunan. Apa yang harus diangkat Lead Auditor eksternal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Oversight & Independent Assessment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Praise for efficiency, because the manager knows the SIEM configuration best. | **ID:** Pujian atas efisiensi, karena manajer tersebut paling memahami konfigurasi SIEM.
  - _Rationale EN_: Technical familiarity does not excuse violating audit impartiality.
  - _Rationale ID_: Pemahaman teknis tidak membenarkan pelanggaran imparsialitas audit.
- [   ] `opt_1`: **EN:** An administrative note requiring two signatures on reports. | **ID:** Catatan administratif yang meminta manajer menandatangani laporan audit dua kali.
  - _Rationale EN_: Double signatures do not create independent assurance.
  - _Rationale ID_: Tanda tangan ganda tidak menciptakan jaminan audit yang independen.
- [   ] `opt_2`: **EN:** A waiver exempting companies under 200 employees from internal ISMS audits. | **ID:** Pengecualian yang membebaskan perusahaan di bawah 200 karyawan dari audit internal ISMS.
  - _Rationale EN_: All certified organizations regardless of headcount must conduct impartial internal audits.
  - _Rationale ID_: Seluruh organisasi tersertifikasi tanpa memandang ukuran wajib menjalankan audit internal yang imparsial.
- [KEY] `opt_3`: **EN:** Nonconformity for lacking impartiality; staff cannot audit own work. | **ID:** Ketidaksesuaian imparsialitas; staf tidak boleh mengaudit kerja sendiri.
  - _Rationale EN_: Correct: Internal audits require independent auditors (e.g., cross-trained peers or external co-sourced auditors) free from self-review.
  - _Rationale ID_: Benar: Audit internal menuntut auditor independen yang bebas dari tinjauan atas pekerjaannya sendiri.

- **Explanation (EN)**: Auditor selection and internal audit execution must ensure objectivity and impartiality; cross-auditing by trained independent staff or external specialists prevents self-review.
- **Explanation (ID)**: Pelaksanaan audit internal wajib menjamin objektivitas dan imparsialitas sehingga pelaksana kontrol tidak boleh mengaudit pekerjaannya sendiri.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0008 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: Examining management review meeting minutes for the past year, a Lead Auditor sees only an attendance list and a single line stating "No major incidents occurred; budget unchanged." Which critical elements are missing from this review?
- **ID Stem**: Saat memeriksa notulen rapat tinjauan manajemen tahun lalu, Lead Auditor hanya menemukan daftar hadir dan satu kalimat "Tidak ada insiden besar; anggaran tetap." Elemen penting mana yang hilang dari tinjauan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Risk Management Strategy & Review | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Reviewing audit results, nonconformities, metrics, risks, and actions. | **ID:** Evaluasi hasil audit, temuan, metrik, risiko, dan keputusan perbaikan.
  - _Rationale EN_: Correct: Management review requires structured inputs (audits, KPIs, risks, feedback) and documented action/resource outputs.
  - _Rationale ID_: Benar: Tinjauan manajemen memerlukan masukan terstruktur (audit, KPI, risiko) dan keluaran keputusan perbaikan.
- [   ] `opt_1`: **EN:** Detailed packet-capture dumps from every corporate firewall interface. | **ID:** Salinan tangkapan paket jaringan terperinci dari setiap antarmuka firewall perusahaan.
  - _Rationale EN_: Executives review aggregated metrics and risk trends, not raw packet captures.
  - _Rationale ID_: Eksekutif meninjau metrik agregat dan tren risiko, bukan tangkapan paket jaringan mentah.
- [   ] `opt_2`: **EN:** Individual employee performance appraisals and annual salary bonus spreadsheets. | **ID:** Penilaian kinerja individu karyawan serta lembar sebar bonus gaji tahunan.
  - _Rationale EN_: HR compensation files are outside ISMS management review inputs.
  - _Rationale ID_: Berkas kompensasi SDM tidak termasuk masukan wajib tinjauan manajemen ISMS.
- [   ] `opt_3`: **EN:** Signed visitor lobby logs from the headquarters reception. | **ID:** Buku tamu lobi bertanda tangan dari meja resepsionis kantor pusat.
  - _Rationale EN_: Raw visitor logs are operational records, not strategic management review inputs.
  - _Rationale ID_: Catatan tamu harian adalah rekaman operasional, bukan masukan strategis tinjauan manajemen.

- **Explanation (EN)**: Effective management reviews examine internal/external audit outcomes, nonconformity trends, monitoring metrics, interested-party feedback, and risk changes to drive improvement decisions.
- **Explanation (ID)**: Tinjauan manajemen menelaah hasil audit, tren ketidaksesuaian, metrik pemantauan, dan perubahan risiko untuk menghasilkan keputusan perbaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0009 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: Inspecting a company’s Risk Treatment Plan (RTP) during Stage 2, you find 14 high-risk remediation items marked "In Progress" for over 15 months, with "IT Department" listed as owner and blank target dates. What should you conclude?
- **ID Stem**: Saat memeriksa Rencana Penanganan Risiko (RTP) pada Tahap 2, Anda mendapati 14 item perbaikan berisiko tinggi berstatus "Sedang Berjalan" selama lebih dari 15 bulan dengan pemilik tertulis "Departemen TI" dan tanggal target kosong. Apa kesimpulan Anda?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Treatment — Preparing and Implementing Treatment Plans | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Stage 2 auditors must personally assign deadlines and manage the client’s IT backlog. | **ID:** Auditor Tahap 2 wajib menetapkan tenggat secara pribadi dan mengelola tugas TI klien.
  - _Rationale EN_: Auditors evaluate compliance objectively and never manage client remediation tasks.
  - _Rationale ID_: Auditor menilai kepatuhan secara objektif dan tidak mengelola pekerjaan perbaikan klien.
- [KEY] `opt_1`: **EN:** The RTP lacks named owners, target dates, and execution progress. | **ID:** RTP tidak memiliki pemilik jelas, tanggal target, dan kemajuan nyata.
  - _Rationale EN_: Correct: Risk treatment requires clear individual accountability, realistic timelines, and verified closure.
  - _Rationale ID_: Benar: Penanganan risiko menuntut penanggung jawab jelas, tenggat realistis, dan penyelesaian terverifikasi.
- [   ] `opt_2`: **EN:** Generic department names prevent individual deadline pressure. | **ID:** Nama departemen umum lebih dianjurkan agar tidak ada individu yang tertekan oleh tenggat.
  - _Rationale EN_: Diffused group ownership guarantees stalled remediation.
  - _Rationale ID_: Kepemilikan kelompok tanpa penanggung jawab spesifik membuat perbaikan terbengkalai.
- [   ] `opt_3`: **EN:** Keeping items "In Progress" indefinitely satisfies certification as long as a spreadsheet exists. | **ID:** Membiarkan item berstatus "Sedang Berjalan" selamanya sudah cukup asalkan lembar sebar tersedia.
  - _Rationale EN_: Certification requires effective operation of risk treatment, not an unexecuted spreadsheet.
  - _Rationale ID_: Sertifikasi menuntut eksekusi penanganan risiko yang efektif, bukan sekadar daftar statis.

- **Explanation (EN)**: A Risk Treatment Plan must identify accountable owners, planned controls, required resources, and target completion dates, with progress monitored through management review.
- **Explanation (ID)**: Rencana Penanganan Risiko harus mencantumkan pemilik yang akuntabel, rencana kontrol, sumber daya, dan tanggal target penyelesaian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0010 — governance_risk | L1 (Remember / conceptual)

- **EN Stem**: During interviews, SOC analysts pull up an outdated v1.2 Incident Escalation Matrix saved on their desktops that omits mandatory 24-hour regulator notification, whereas the CISO presents v3.0 on an internal portal. Which ISMS control failed?
- **ID Stem**: Saat wawancara, analis SOC membuka Matriks Eskalasi Insiden v1.2 yang usang di desktop mereka tanpa kewajiban lapor regulator 24 jam, sementara CISO menunjukkan v3.0 di portal internal. Kontrol ISMS mana yang gagal?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Program Management — Documented Policies & Procedures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cryptographic key length selection for external customer VPN tunnels. | **ID:** Pemilihan panjang kunci kriptografis untuk terowongan VPN pelanggan eksternal.
  - _Rationale EN_: VPN cryptography does not govern policy document distribution.
  - _Rationale ID_: Kriptografi VPN tidak mengatur distribusi versi dokumen kebijakan.
- [   ] `opt_1`: **EN:** Server room HVAC humidity monitoring thresholds. | **ID:** Ambang batas pemantauan kelembapan HVAC di ruang server.
  - _Rationale EN_: Environmental controls have no connection to outdated desktop policy copies.
  - _Rationale ID_: Kontrol lingkungan ruang server tidak terkait salinan kebijakan usang.
- [KEY] `opt_2`: **EN:** Document control failure in distributing updates and retiring old files. | **ID:** Gagalnya kontrol dokumen dalam distribusi versi dan penarikan berkas lama.
  - _Rationale EN_: Correct: Organizations must ensure current approved versions are available at points of use and obsolete documents are withdrawn.
  - _Rationale ID_: Benar: Organisasi wajib memastikan versi terbaru tersedia di titik penggunaan dan dokumen usang ditarik.
- [   ] `opt_3`: **EN:** Physical perimeter fencing around the corporate headquarters parking lot. | **ID:** Pagar perimeter fisik di sekitar area parkir kantor pusat perusahaan.
  - _Rationale EN_: Physical fencing is unrelated to policy version governance.
  - _Rationale ID_: Pagar fisik tidak berkaitan dengan tata kelola versi dokumen kebijakan.

- **Explanation (EN)**: Control of documented information ensures policies and procedures are reviewed, approved, accessible to relevant staff, and protected from unintended use of superseded versions.
- **Explanation (ID)**: Pengendalian informasi terdokumentasi memastikan prosedur disetujui, mudah diakses, dan salinan usang tidak lagi digunakan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0011 — governance_risk | L4 (Evaluate / quantitative)

- **EN Stem**: A credential-theft scenario carries a Single Loss Expectancy (SLE) of $200,000 and an Annualized Rate of Occurrence (ARO) of 0.40. Deploying hardware MFA costs $18,000/year and lowers ARO to 0.10. Against a $50,000 annual risk appetite, what is the residual ALE and net benefit?
- **ID Stem**: Skenario pencurian kredensial memiliki Single Loss Expectancy (SLE) $200.000 dan Annualized Rate of Occurrence (ARO) 0,40. Penerapan MFA perangkat keras berbiaya $18.000/tahun dan menurunkan ARO ke 0,10. Dibanding selera risiko tahunan $50.000, berapa ALE residu dan manfaat bersihnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Evaluation & Cost-Benefit Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Residual ALE is $80,000/year, exceeding the $50,000 risk appetite threshold. | **ID:** ALE residu $80.000/tahun, sehingga melampaui ambang batas selera risiko $50.000.
  - _Rationale EN_: $80,000 is the inherent ALE before deploying MFA, not the residual ALE.
  - _Rationale ID_: $80.000 adalah ALE inheren sebelum MFA, bukan ALE residu setelah kontrol.
- [   ] `opt_1`: **EN:** Residual ALE is $38,000/year with zero net financial savings after MFA licensing. | **ID:** ALE residu $38.000/tahun tanpa penghematan finansial bersih setelah biaya lisensi MFA.
  - _Rationale EN_: Adding control cost ($18k) to residual ALE ($20k) confuses total cost of risk with ALE.
  - _Rationale ID_: Menjumlahkan biaya kontrol ($18rb) ke ALE residu ($20rb) mencampur total biaya risiko dengan ALE.
- [   ] `opt_2`: **EN:** Residual ALE is $2,000/year because 0.10% of $200,000 equals $2,000. | **ID:** ALE residu $2.000/tahun karena 0,10% dari $200.000 bernilai $2.000.
  - _Rationale EN_: ARO is 0.10 (10%), not 0.10% (0.001).
  - _Rationale ID_: ARO bernilai 0,10 (10%), bukan 0,10% (0,001).
- [KEY] `opt_3`: **EN:** Residual ALE is $20,000/yr (in appetite), saving $42,000/yr net. | **ID:** ALE residu $20.000/thn (dalam selera), hemat bersih $42.000/thn.
  - _Rationale EN_: Correct: Inherent ALE ($80k) drops to Residual ALE ($20k), saving $60k/yr minus $18k control cost = $42k net benefit.
  - _Rationale ID_: Benar: ALE inheren ($80rb) turun ke $20rb, menghemat $60rb/tahun dikurangi biaya $18rb = $42rb manfaat bersih.

- **Explanation (EN)**: Inherent ALE = $200,000 × 0.40 = $80,000. Residual ALE = $200,000 × 0.10 = $20,000 (well below $50,000 appetite). Gross risk reduction ($60,000) minus control cost ($18,000) = $42,000/year net value.
- **Explanation (ID)**: ALE inheren $80.000 turun menjadi $20.000 (di bawah selera risiko $50.000), menghasilkan manfaat bersih $60.000 − $18.000 = $42.000/tahun.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0012 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: Reviewing an organization’s annual Information Security Objectives, a Lead Auditor reads: "Objective 1: Be more secure against phishing; Objective 2: Maintain good backups." Why does this fail ISMS governance expectations?
- **ID Stem**: Saat meninjau Sasaran Keamanan Informasi tahunan organisasi, Lead Auditor membaca: "Sasaran 1: Lebih aman dari phishing; Sasaran 2: Menjaga cadangan yang baik." Mengapa hal ini gagal memenuhi ekspektasi tata kelola ISMS?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Security Objectives & Performance Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Objectives must be measurable with clear targets, owners, and evaluation timelines. | **ID:** Sasaran harus terukur dengan target jelas, pemilik, dan jadwal evaluasi.
  - _Rationale EN_: Correct: Vague slogans cannot be tracked for effectiveness or reviewed by top management.
  - _Rationale ID_: Benar: Slogan kabur tidak dapat diukur efektivitasnya maupun dievaluasi oleh manajemen puncak.
- [   ] `opt_1`: **EN:** Phishing and backups are operational topics that should never appear in ISMS objectives. | **ID:** Phishing dan cadangan adalah topik operasional yang tidak boleh masuk ke sasaran ISMS.
  - _Rationale EN_: Operational security outcomes are valid objectives when expressed measurably.
  - _Rationale ID_: Hasil keamanan operasional sah dijadikan sasaran bila dirumuskan secara terukur.
- [   ] `opt_2`: **EN:** ISMS objectives must be kept secret from employees so attackers cannot read them. | **ID:** Sasaran ISMS wajib dirahasiakan dari karyawan agar penyerang tidak dapat membacanya.
  - _Rationale EN_: Security objectives must be communicated internally to relevant personnel.
  - _Rationale ID_: Sasaran keamanan justru wajib dikomunikasikan kepada personel yang relevan.
- [   ] `opt_3`: **EN:** Only external certification bodies are permitted to draft annual security objectives. | **ID:** Hanya lembaga sertifikasi eksternal yang diizinkan menyusun sasaran keamanan tahunan.
  - _Rationale EN_: The organization itself must establish and own its security objectives.
  - _Rationale ID_: Organisasi sendirilah yang harus menetapkan dan memiliki sasaran keamanannya.

- **Explanation (EN)**: Information security objectives must be consistent with policy, measurable (e.g., "<3% phishing click rate by Q4"), monitored, and assigned clear accountability.
- **Explanation (ID)**: Sasaran keamanan informasi harus selaras dengan kebijakan, terukur, dipantau, dan memiliki penanggung jawab serta tenggat yang jelas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0013 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: An ISMS coordinator claims the organization satisfies continual improvement solely because it fixes minor typos in policies whenever an external auditor visits once a year. How should a Lead Auditor clarify continual improvement?
- **ID Stem**: Seorang koordinator ISMS mengklaim organisasi sudah memenuhi perbaikan berkelanjutan hanya karena memperbaiki salah ketik kebijakan setiap kali auditor eksternal datang setahun sekali. Bagaimana Lead Auditor meluruskan konsep perbaikan berkelanjutan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Continuous Improvement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It applies only after a major data breach forces emergency board intervention. | **ID:** Perbaikan berkelanjutan hanya berlaku setelah kebocoran data besar memaksa intervensi darurat dewan.
  - _Rationale EN_: Waiting for major breaches contradicts proactive continual improvement.
  - _Rationale ID_: Menunggu kebocoran besar bertentangan dengan sifat proaktif perbaikan berkelanjutan.
- [KEY] `opt_1`: **EN:** It proactively improves ISMS effectiveness via metrics and lessons. | **ID:** Proaktif meningkatkan efektivitas ISMS lewat metrik dan pembelajaran.
  - _Rationale EN_: Correct: Continual improvement is ongoing enhancement of suitability, adequacy, and effectiveness—not passive typo fixes.
  - _Rationale ID_: Benar: Perbaikan berkelanjutan adalah peningkatan proaktif kesesuaian dan efektivitas ISMS, bukan sekadar koreksi tahunan.
- [   ] `opt_2`: **EN:** It requires replacing every security vendor and firewall platform every twelve months. | **ID:** Perbaikan berkelanjutan mewajibkan penggantian seluruh vendor keamanan dan firewall tiap dua belas bulan.
  - _Rationale EN_: Replacing working technology annually is wasteful and not required.
  - _Rationale ID_: Mengganti teknologi yang masih efektif setiap tahun tidak diperlukan.
- [   ] `opt_3`: **EN:** It means adding 50 new policy pages before every audit. | **ID:** Perbaikan berkelanjutan berarti menambah minimal 50 halaman prosedur tertulis sebelum tiap audit.
  - _Rationale EN_: Document bloat does not equate to improved security effectiveness.
  - _Rationale ID_: Menambah panjang dokumen tidak sama dengan meningkatkan efektivitas keamanan.

- **Explanation (EN)**: Continual improvement leverages audit trends, security metrics, near-misses, and management review outputs to strengthen the ISMS proactively.
- **Explanation (ID)**: Perbaikan berkelanjutan memanfaatkan tren audit, metrik keamanan, pelajaran insiden, dan tinjauan manajemen untuk memperkuat ISMS secara proaktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0014 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: At the end of a Stage 1 certification audit, a client’s VP of Engineering asks when the ISO 27001 certificate will be issued, assuming Stage 2 is only an optional follow-up call. How should the Lead Auditor explain the two-stage process?
- **ID Stem**: Di akhir audit sertifikasi Tahap 1, VP Engineering klien bertanya kapan sertifikat ISO 27001 terbit, mengira Tahap 2 hanyalah panggilan tindak lanjut opsional. Bagaimana Lead Auditor menjelaskan proses dua tahap tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring — Two-Stage Readiness & Effectiveness | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Stage 2 is waived when a client submits a clean SoA. | **ID:** Tahap 2 ditiadakan apabila klien menyerahkan Statement of Applicability yang rapi.
  - _Rationale EN_: Stage 2 is mandatory for initial certification and cannot be waived.
  - _Rationale ID_: Tahap 2 wajib untuk sertifikasi awal dan tidak dapat ditiadakan.
- [   ] `opt_1`: **EN:** Stage 1 issues a provisional certificate valid for two years prior to Stage 2. | **ID:** Tahap 1 menerbitkan sertifikat sementara berlaku dua tahun sebelum Tahap 2.
  - _Rationale EN_: Accredited certification bodies do not issue provisional certificates after Stage 1.
  - _Rationale ID_: Lembaga sertifikasi terakreditasi tidak menerbitkan sertifikat sementara setelah Tahap 1.
- [KEY] `opt_2`: **EN:** Stage 1 checks readiness; Stage 2 verifies live control effectiveness. | **ID:** Tahap 1 cek kesiapan; Tahap 2 verifikasi efektivitas kontrol nyata.
  - _Rationale EN_: Correct: Certification requires passing Stage 2 verification of operating controls and ISMS effectiveness.
  - _Rationale ID_: Benar: Sertifikasi memerlukan kelulusan Tahap 2 yang menguji penerapan nyata dan efektivitas ISMS.
- [   ] `opt_3`: **EN:** Stage 1 tests production firewalls while Stage 2 only checks office fire extinguishers. | **ID:** Tahap 1 menguji firewall produksi sementara Tahap 2 hanya memeriksa alat pemadam api kantor.
  - _Rationale EN_: Both technical and physical controls are verified for operating effectiveness during Stage 2.
  - _Rationale ID_: Kontrol teknis maupun fisik diuji efektivitas operasinya pada Tahap 2.

- **Explanation (EN)**: Stage 1 evaluates ISMS design, scope, and readiness; Stage 2 gathers objective evidence that controls and management processes operate effectively in practice.
- **Explanation (ID)**: Tahap 1 menilai rancangan dokumen dan kesiapan; Tahap 2 mengumpulkan bukti objektif bahwa kontrol beroperasi efektif di lapangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0015 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: During a Stage 2 interview, a systems administrator confidently states that production database backups are encrypted and restore-tested every month. Which action best applies audit evidence triangulation?
- **ID Stem**: Dalam wawancara Tahap 2, seorang administrator sistem dengan yakin menyatakan cadangan basis data produksi dienkripsi dan diuji pemulihannya setiap bulan. Tindakan mana yang paling tepat menerapkan triangulasi bukti audit?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring — Evidence Corroboration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Record the administrator’s verbal statement as sufficient proof and move to the next topic. | **ID:** Mencatat pernyataan lisan administrator sebagai bukti cukup lalu berpindah ke topik berikutnya.
  - _Rationale EN_: Uncorroborated verbal testimony is insufficient audit evidence.
  - _Rationale ID_: Pernyataan lisan tanpa bukti pendukung tidak memadai sebagai bukti audit.
- [   ] `opt_1`: **EN:** Ask the administrator’s colleague whether they believe backups are working properly. | **ID:** Menanyakan rekan kerja administrator apakah mereka yakin cadangan berjalan dengan baik.
  - _Rationale EN_: Second-hand opinion still lacks objective system records or observation.
  - _Rationale ID_: Pendapat lisan rekan kerja tetap bukan bukti objektif sistem.
- [   ] `opt_2`: **EN:** Accept a blank policy template from the web as proof. | **ID:** Menerima templat kebijakan cadangan kosong dari internet sebagai bukti operasional.
  - _Rationale EN_: Generic policy templates do not demonstrate live backup encryption or restore testing.
  - _Rationale ID_: Templat kebijakan umum tidak membuktikan enkripsi maupun uji pemulihan nyata.
- [KEY] `opt_3`: **EN:** Inspect recent restore logs and view live backup encryption settings. | **ID:** Periksa log pemulihan terbaru dan amati pengaturan enkripsi langsung.
  - _Rationale EN_: Correct: Combining interview claims with live console observation and historical restore records confirms effectiveness.
  - _Rationale ID_: Benar: Menggabungkan wawancara dengan observasi konsol langsung dan catatan pemulihan membuktikan efektivitas.

- **Explanation (EN)**: Audit evidence triangulation pairs human interviews with direct observation of system configuration and inspection of timestamped operational logs.
- **Explanation (ID)**: Triangulasi bukti audit memadukan wawancara dengan observasi langsung konfigurasi sistem serta pemeriksaan log operasional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0016 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: At the start of a Stage 2 certification audit, the Lead Auditor discovers the organization has never conducted an internal ISMS audit or a management review, despite scheduling Stage 2. How should this finding be graded?
- **ID Stem**: Di awal audit sertifikasi Tahap 2, Lead Auditor mendapati organisasi belum pernah melakukan audit internal ISMS maupun tinjauan manajemen, meskipun sudah menjadwalkan Tahap 2. Bagaimana temuan ini harus diklasifikasikan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Assurance Grading & Systemic Control Failures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Major Nonconformity; core ISMS evaluation pillars are missing. | **ID:** Ketidaksesuaian Mayor; pilar evaluasi inti ISMS tidak tersedia.
  - _Rationale EN_: Correct: Total omission of mandatory internal audit and management review represents a systemic failure preventing certification.
  - _Rationale ID_: Benar: Ketiadaan total audit internal dan tinjauan manajemen adalah kegagalan sistemik yang menghalangi sertifikasi.
- [   ] `opt_1`: **EN:** Opportunity for Improvement (OFI), since the company plans to run them next year. | **ID:** Peluang Perbaikan (OFI), karena perusahaan berencana menjalankannya tahun depan.
  - _Rationale EN_: Mandatory clauses cannot be downgraded to OFIs based on future promises.
  - _Rationale ID_: Persyaratan wajib tidak boleh diturunkan menjadi OFI hanya karena janji tahun depan.
- [   ] `opt_2`: **EN:** Minor Nonconformity, equivalent to a single missing signature on one badge log. | **ID:** Ketidaksesuaian Minor, setara dengan satu tanda tangan yang terlewat di buku tamu.
  - _Rationale EN_: Minor NCs are isolated lapses; complete absence of core ISMS pillars is Major.
  - _Rationale ID_: NC Minor adalah kelalaian terisolasi; ketiadaan total pilar utama ISMS adalah Mayor.
- [   ] `opt_3`: **EN:** Positive Observation; Stage 2 replaces internal audits. | **ID:** Observasi Positif, karena audit Tahap 2 eksternal menggantikan audit internal.
  - _Rationale EN_: External certification audits never substitute for an organization’s own internal audit program.
  - _Rationale ID_: Audit sertifikasi eksternal tidak pernah menggantikan program audit internal organisasi.

- **Explanation (EN)**: A Major Nonconformity reflects absence or total breakdown of a required ISMS process (such as internal audit or management review), blocking certification until resolved.
- **Explanation (ID)**: Ketidaksesuaian Mayor mencerminkan ketiadaan atau kegagalan total proses wajib ISMS sehingga menunda penerbitan sertifikat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0017 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: After an audit found three terminated employees still had active VPN accounts, IT disables those three accounts and submits a screenshot to close the Minor Nonconformity. Why should the Lead Auditor reject this as incomplete?
- **ID Stem**: Setelah audit menemukan tiga mantan karyawan masih memiliki akun VPN aktif, TI menonaktifkan ketiga akun tersebut dan mengirim tangkapan layar untuk menutup Ketidaksesuaian Minor. Mengapa Lead Auditor harus menolak penyelesaian ini karena belum tuntas?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Continuous Improvement — Root Cause & Corrective Action | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Minor findings require firing HR before closing reports. | **ID:** Ketidaksesuaian Minor mewajibkan pemecatan manajer SDM sebelum laporan audit ditutup.
  - _Rationale EN_: Corrective action fixes broken processes, not punitive termination.
  - _Rationale ID_: Tindakan korektif membenahi proses yang rusak, bukan menghukum personel.
- [KEY] `opt_1`: **EN:** Disabling accounts is only correction; root-cause action is missing. | **ID:** Menonaktifkan akun baru koreksi; perbaikan akar masalah belum ada.
  - _Rationale EN_: Correct: Closing an NC requires root-cause analysis and systemic corrective action to prevent recurrence across future departures.
  - _Rationale ID_: Benar: Penutupan NC membutuhkan analisis akar penyebab dan perbaikan sistemik agar tidak terulang.
- [   ] `opt_2`: **EN:** Screenshots are inadmissible; only notarized paper letters may close VPN findings. | **ID:** Tangkapan layar tidak sah; hanya surat kertas bermeterai yang boleh menutup temuan VPN.
  - _Rationale EN_: Digital evidence is valid; the gap is missing root-cause remediation.
  - _Rationale ID_: Bukti digital sah; kekurangannya adalah belum adanya perbaikan akar masalah.
- [   ] `opt_3`: **EN:** IT should have left the three accounts active for 90 days to monitor attacker behavior. | **ID:** TI seharusnya membiarkan ketiga akun aktif selama 90 hari untuk memantau perilaku penyerang.
  - _Rationale EN_: Leaving former staff VPN access open creates unnecessary exposure.
  - _Rationale ID_: Membiarkan akses VPN mantan karyawan tetap terbuka menciptakan paparan berbahaya.

- **Explanation (EN)**: Correction removes the immediate symptom, while corrective action identifies and eliminates the root cause (e.g., broken HR-to-IT termination notifications) to prevent recurrence.
- **Explanation (ID)**: Koreksi hanya mengatasi gejala langsung, sedangkan tindakan korektif menghilangkan akar penyebab agar ketidaksesuaian tidak terulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0018 — architecture_eng | L1 (Remember / conceptual)

- **EN Stem**: A cloud hosting firm passes its Stage 2 audit and receives a three-year ISMS certificate. What external audit schedule must the organization complete to maintain valid certification across the three-year cycle?
- **ID Stem**: Sebuah perusahaan hosting cloud lulus audit Tahap 2 dan menerima sertifikat ISMS berlaku tiga tahun. Jadwal audit eksternal apa yang harus dijalani organisasi untuk menjaga keabsahan sertifikat sepanjang siklus tiga tahun?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Periodic Assurance & Lifecycle Review | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Full Stage 1 and Stage 2 audits repeated every single calendar quarter. | **ID:** Audit penuh Tahap 1 dan Tahap 2 diulang setiap satu kuartal kalender.
  - _Rationale EN_: Quarterly full certification audits are not part of the three-year accredited cycle.
  - _Rationale ID_: Audit sertifikasi penuh setiap kuartal bukan bagian dari siklus terakreditasi tiga tahun.
- [   ] `opt_1`: **EN:** Only a self-signed online questionnaire submitted by the CEO at month 36. | **ID:** Hanya kuesioner daring bertanda tangan CEO yang dikirim pada bulan ke-36.
  - _Rationale EN_: Third-party accredited certification requires independent on-site/remote surveillance and recertification audits.
  - _Rationale ID_: Sertifikasi terakreditasi menuntut audit surveilans dan resertifikasi independen.
- [KEY] `opt_2`: **EN:** Annual surveillance in Years 1–2, then recertification in Year 3. | **ID:** Surveilans tahunan di Tahun 1–2, lalu resertifikasi di Tahun ke-3.
  - _Rationale EN_: Correct: Surveillance audits sample the ISMS annually while Year 3 recertification evaluates the entire system before renewal.
  - _Rationale ID_: Benar: Audit surveilans meninjau ISMS tiap tahun dan resertifikasi Tahun ke-3 mengevaluasi sistem secara menyeluruh.
- [   ] `opt_3`: **EN:** Zero external audits for three years until expiry. | **ID:** Nol audit eksternal selama tiga tahun hingga sertifikat kedaluwarsa secara otomatis.
  - _Rationale EN_: Skipping annual surveillance audits leads to suspension and withdrawal of certification.
  - _Rationale ID_: Melewatkan audit surveilans tahunan menyebabkan pembekuan dan pencabutan sertifikat.

- **Explanation (EN)**: Accredited ISMS certification operates on a three-year cycle: initial Stage 1/2 certification, annual surveillance audits in Years 1 and 2, and a comprehensive recertification audit prior to Year 3 expiry.
- **Explanation (ID)**: Sertifikasi ISMS terakreditasi berjalan dalam siklus tiga tahun: sertifikasi awal, surveilans tahunan Tahun 1–2, dan resertifikasi di Tahun ke-3.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0019 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Sampling 15 recent engineering hires during a Stage 2 audit, you discover four senior SREs were granted production AWS admin access two weeks before their background checks or signed confidentiality agreements were completed. What is the finding?
- **ID Stem**: Saat mengambil sampel 15 rekrutan rekayasa baru pada audit Tahap 2, Anda mendapati empat SRE senior sudah diberi akses admin AWS produksi dua minggu sebelum pemeriksaan latar belakang maupun perjanjian kerahasiaan mereka selesai. Apa temuannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Personnel Security — Personnel Screening & Access Agreements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Acceptable practice because AWS admins are too scarce to wait for HR onboarding. | **ID:** Praktik wajar karena admin AWS terlalu langka untuk menunggu proses onboarding SDM.
  - _Rationale EN_: Hiring urgency does not justify bypassing foundational personnel security controls.
  - _Rationale ID_: Urgensi perekrutan tidak membenarkan pelanggaran kontrol keamanan personel dasar.
- [   ] `opt_1`: **EN:** Compliant if engineers verbally promise not to leak keys. | **ID:** Patuh asalkan keempat insinyur tersebut berjanji secara lisan tidak membocorkan kredensial.
  - _Rationale EN_: Verbal promises lack legal enforceability and documented verification.
  - _Rationale ID_: Janji lisan tidak memiliki kekuatan hukum maupun bukti verifikasi terdokumentasi.
- [   ] `opt_2`: **EN:** An issue solely for external marketing teams. | **ID:** Masalah khusus tim pemasaran eksternal dan bukan bagian dari ruang lingkup ISMS.
  - _Rationale EN_: Personnel security for privileged production staff is a core ISMS control.
  - _Rationale ID_: Keamanan personel bagi staf produksi berhak istimewa merupakan kontrol inti ISMS.
- [KEY] `opt_3`: **EN:** People-control gap; screening and NDAs must precede admin access. | **ID:** Celah kontrol personel; penyaringan dan NDA wajib mendahului akses.
  - _Rationale EN_: Correct: Pre-employment screening and confidentiality obligations protect sensitive environments before onboarding access is granted.
  - _Rationale ID_: Benar: Pemeriksaan latar belakang dan perjanjian kerahasiaan harus tuntas sebelum hak akses produksi diberikan.

- **Explanation (EN)**: Background verification and confidentiality agreements must be completed and recorded prior to granting access to sensitive production systems.
- **Explanation (ID)**: Verifikasi latar belakang dan perjanjian kerahasiaan wajib diselesaikan sebelum hak akses ke sistem produksi sensitif diberikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0020 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: While walking between interview rooms during a Stage 2 audit, the Lead Auditor follows an employee through a badge-locked R&D floor door without swiping a visitor pass, and no staff member challenges the unescorted entry. What should the auditor record?
- **ID Stem**: Saat berjalan antar ruang wawancara dalam audit Tahap 2, Lead Auditor mengikuti seorang karyawan melewati pintu lantai R&D berkunci kartu tanpa memindai kartu tamu, dan tidak ada staf yang menegur. Apa yang harus dicatat auditor?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Physical and Environmental Protection — Physical Access Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Observation evidence of weak physical entry and tailgating control. | **ID:** Bukti observasi lemahnya kontrol akses fisik dan anti-tailgating.
  - _Rationale EN_: Correct: Direct observation of unchallenged tailgating demonstrates a gap in physical perimeter and awareness controls.
  - _Rationale ID_: Benar: Observasi langsung tailgating tanpa teguran membuktikan celah pada kontrol perimeter fisik dan kesadaran staf.
- [   ] `opt_1`: **EN:** Nothing, because auditors are automatically exempt from all facility badge rules. | **ID:** Tidak perlu dicatat, karena auditor otomatis kebal dari seluruh aturan kartu akses gedung.
  - _Rationale EN_: Visitors, including auditors, should be badged and escorted; unchallenged entry reveals a real vulnerability.
  - _Rationale ID_: Tamu termasuk auditor wajib didata dan didampingi; lolosnya akses membuktikan kerentanan nyata.
- [   ] `opt_2`: **EN:** A rule to weld the R&D door shut during work hours. | **ID:** Kewajiban mengelas pintu R&D agar tertutup permanen selama jam kerja.
  - _Rationale EN_: Fire safety prohibits sealing doors; staff awareness and turnstiles/escorts solve tailgating.
  - _Rationale ID_: Keselamatan kebakaran melarang penyegelan pintu; solusinya adalah kesadaran staf dan prosedur pendampingan.
- [   ] `opt_3`: **EN:** A recommendation to disable all badge readers so doors remain openly unlocked. | **ID:** Rekomendasi menonaktifkan seluruh pembaca kartu agar pintu dibiarkan terbuka.
  - _Rationale EN_: Removing badge locks would eliminate physical access control altogether.
  - _Rationale ID_: Mematikan pembaca kartu justru menghapus kontrol akses fisik sepenuhnya.

- **Explanation (EN)**: Physical security audits verify not just hardware locks, but operational adherence to visitor registration, escorting, and anti-tailgating culture.
- **Explanation (ID)**: Audit keamanan fisik tidak hanya memeriksa kunci perangkat, tetapi juga kepatuhan pendaftaran tamu, pendampingan, dan budaya anti-tailgating.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0021 — architecture_eng | L3 (Analyze / situational_judgment)

- **EN Stem**: Auditing supplier management in an ISMS, you discover a critical cloud payroll vendor processes employee tax IDs under a generic click-through contract containing zero breach-notification terms and no annual security review. What is the gap?
- **ID Stem**: Saat mengaudit manajemen pemasok di ISMS, Anda menemukan vendor penggajian cloud kritis memproses nomor pajak karyawan di bawah kontrak standar tanpa klausul notifikasi pelanggaran dan tanpa tinjauan keamanan tahunan. Apa kesenjangannya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Cybersecurity Supply Chain Risk Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Only hardware shipping couriers require security agreements under ISMS standards. | **ID:** Hanya kurir pengiriman perangkat keras yang memerlukan perjanjian keamanan dalam standar ISMS.
  - _Rationale EN_: Cloud SaaS processors carry far higher data exposure than physical couriers.
  - _Rationale ID_: Penyedia SaaS cloud memiliki paparan data jauh lebih tinggi dibanding kurir fisik.
- [KEY] `opt_1`: **EN:** Missing supplier security clauses, incident SLAs, and periodic reviews. | **ID:** Absennya klausul keamanan pemasok, SLA insiden, dan tinjauan berkala.
  - _Rationale EN_: Correct: Outsourced sensitive processing requires explicit security obligations and ongoing supplier performance/compliance review.
  - _Rationale ID_: Benar: Pemrosesan data sensitif oleh pihak ketiga wajib disertai klausul keamanan jelas dan evaluasi berkala.
- [   ] `opt_2`: **EN:** Cloud payroll vendors are exempt from ISMS supplier controls if they have a website. | **ID:** Vendor penggajian cloud bebas dari kontrol pemasok ISMS selama memiliki situs web.
  - _Rationale EN_: All critical suppliers affecting ISMS data fall within supplier security governance.
  - _Rationale ID_: Semua pemasok kritis yang menyentuh data ISMS masuk dalam tata kelola keamanan pemasok.
- [   ] `opt_3`: **EN:** The organization must build its own on-premises payroll software before Stage 2. | **ID:** Organisasi wajib membangun perangkat lunak penggajian lokal sendiri sebelum Tahap 2.
  - _Rationale EN_: Outsourcing is permitted when properly governed through contracts and assurance reviews.
  - _Rationale ID_: Alih daya diperbolehkan selama dikelola melalui perjanjian dan tinjauan asurans yang memadai.

- **Explanation (EN)**: Organizations must define security requirements in supplier agreements (encryption, breach notification, right to audit/SOC reports) and monitor supplier compliance regularly.
- **Explanation (ID)**: Organisasi wajib menetapkan persyaratan keamanan dalam kontrak pemasok serta memantau kepatuhannya secara berkala.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0022 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: Inspecting engineering workflows during an ISMS audit, you learn QA engineers refresh the staging database every Monday using an unmasked snapshot of live production customer records. Why is this a control failure?
- **ID Stem**: Saat memeriksa alur rekayasa dalam audit ISMS, Anda mengetahui insinyur QA memperbarui basis data staging setiap Senin memakai salinan langsung data pelanggan produksi tanpa penyamaran. Mengapa hal ini merupakan kegagalan kontrol?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Services Acquisition — Developer Testing & Data Masking | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Refresh day has no link to data protection. | **ID:** Memperbarui staging setiap hari Senin bertentangan dengan kalender minggu standar ISO.
  - _Rationale EN_: Refresh day has nothing to do with data protection.
  - _Rationale ID_: Hari pembaruan tidak ada kaitannya dengan perlindungan data.
- [   ] `opt_1`: **EN:** QA engineers are prohibited from running any automated regression tests. | **ID:** Insinyur QA dilarang menjalankan pengujian regresi otomatis apa pun.
  - _Rationale EN_: QA testing is essential, using synthetic or properly masked datasets.
  - _Rationale ID_: Pengujian QA tetap penting dengan menggunakan data sintetis atau tersamarkan.
- [KEY] `opt_2`: **EN:** Unmasked production PII in staging widens breach exposure. | **ID:** Data pribadi produksi tanpa penyamaran di staging memperluas risiko.
  - _Rationale EN_: Correct: Test environments typically have broader developer access and weaker monitoring, requiring synthetic or masked test data.
  - _Rationale ID_: Benar: Lingkungan uji umumnya memiliki akses lebih longgar sehingga wajib memakai data sintetis atau tersamarkan.
- [   ] `opt_3`: **EN:** Normal SQL queries fail unless all rows are anonymized. | **ID:** Basis data staging tidak dapat menjalankan kueri SQL kecuali seluruh baris dianonimkan.
  - _Rationale EN_: SQL executes regardless; the issue is unauthorized PII exposure in non-production.
  - _Rationale ID_: SQL tetap berjalan; masalahnya adalah paparan data pribadi di lingkungan non-produksi.

- **Explanation (EN)**: Testing environments must use synthetic, anonymized, or masked data so production PII is not exposed to broader non-production access.
- **Explanation (ID)**: Lingkungan pengujian harus memakai data sintetis atau tersamarkan agar data pribadi produksi tidak terekspos.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0023 — architecture_eng | L2 (Apply / quantitative)

- **EN Stem**: A logistics enterprise seeks multi-site ISMS certification covering its central headquarters plus 16 uniform regional branch offices operating identical processes. Using the standard square-root sampling rule for initial certification, how many branch offices must be sampled?
- **ID Stem**: Perusahaan logistik mengajukan sertifikasi ISMS multi-lokasi yang mencakup kantor pusat dan 16 kantor cabang regional dengan proses identik. Menggunakan aturan sampel akar kuadrat standar untuk sertifikasi awal, berapa kantor cabang yang harus disampel?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Multi-Site Audit Sampling & Assurance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 2 branch offices (plus the central headquarters) | **ID:** 2 kantor cabang (ditambah kantor pusat)
  - _Rationale EN_: 2 under-samples a 16-site network for initial certification.
  - _Rationale ID_: 2 terlalu kecil untuk jaringan 16 lokasi pada sertifikasi awal.
- [   ] `opt_1`: **EN:** 8 branch offices (plus the central headquarters) | **ID:** 8 kantor cabang (ditambah kantor pusat)
  - _Rationale EN_: 8 equals 50% of sites, which exceeds the standard square-root rule.
  - _Rationale ID_: 8 setara 50% lokasi, melebihi aturan akar kuadrat standar.
- [   ] `opt_2`: **EN:** 16 branch offices (100% of every site) | **ID:** 16 kantor cabang (100% seluruh lokasi)
  - _Rationale EN_: Full 100% site visits are only needed when sites lack uniform processes or exhibit high risk.
  - _Rationale ID_: Kunjungan 100% hanya diperlukan bila proses antar lokasi tidak seragam atau berisiko tinggi.
- [KEY] `opt_3`: **EN:** 4 branch offices (plus the central headquarters) | **ID:** 4 kantor cabang (ditambah kantor pusat)
  - _Rationale EN_: Correct: sqrt(16) = 4 branch sites sampled alongside the mandatory central office review.
  - _Rationale ID_: Benar: akar(16) = 4 lokasi cabang disampel bersama peninjauan wajib kantor pusat.

- **Explanation (EN)**: For homogeneous multi-site ISMS certification, the central function is always audited plus a minimum sample of ceil(sqrt(N)) sites—here sqrt(16) = 4 branches.
- **Explanation (ID)**: Untuk sertifikasi multi-lokasi seragam, kantor pusat selalu diaudit ditambah sampel minimum ceil(akar(N)) lokasi, yaitu 4 cabang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0024 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: Planning a Stage 2 audit for a 24/7 payment operations center running three 8-hour shifts, an audit team schedules all interviews between 09:00 and 16:00. Why should the Lead Auditor adjust the audit plan?
- **ID Stem**: Saat menyusun rencana audit Tahap 2 untuk pusat operasi pembayaran 24/7 dengan tiga sif 8 jam, tim audit menjadwalkan semua wawancara pukul 09.00–16.00. Mengapa Lead Auditor harus menyesuaikan rencana audit tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring — Representative Sampling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Sampling must cover night/weekend shifts for 24/7 consistency. | **ID:** Sampel harus mencakup sif malam/akhir pekan demi konsistensi 24/7.
  - _Rationale EN_: Correct: Off-hours shifts often have leaner staffing, different handover practices, and higher incident risk.
  - _Rationale ID_: Benar: Sif luar jam kerja sering memiliki staf lebih sedikit dan risiko serah terima lebih tinggi.
- [   ] `opt_1`: **EN:** Day-shift staff are prohibited from answering questions about incident response tools. | **ID:** Staf sif siang dilarang menjawab pertanyaan mengenai perangkat respons insiden.
  - _Rationale EN_: Day-shift staff should be interviewed too, just not exclusively.
  - _Rationale ID_: Staf sif siang tetap diwawancarai, namun tidak boleh menjadi satu-satunya sampel.
- [   ] `opt_2`: **EN:** Certification audits must run continuously for 72 sleepless hours without breaks. | **ID:** Audit sertifikasi wajib berjalan terus-menerus selama 72 jam tanpa jeda.
  - _Rationale EN_: Auditors sample shift handovers or schedule targeted evening/night sessions, not 72-hour marathons.
  - _Rationale ID_: Auditor cukup menjadwalkan sesi terarah pada serah terima atau sif malam, bukan 72 jam nonstop.
- [   ] `opt_3`: **EN:** Night-shift operators fall outside the ISMS scope by default in all countries. | **ID:** Operator sif malam otomatis berada di luar ruang lingkup ISMS di semua negara.
  - _Rationale EN_: 24/7 operations inside scope apply across every shift.
  - _Rationale ID_: Operasi 24/7 dalam ruang lingkup berlaku di seluruh pergantian sif.

- **Explanation (EN)**: Audit sampling must reflect operational reality across shifts, geographies, and processes so off-hours control degradation is not overlooked.
- **Explanation (ID)**: Pengambilan sampel audit harus mencerminkan realitas operasional lintas sif agar pelemahan kontrol di luar jam kerja tidak terlewat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0025 — architecture_eng | L2 (Apply / quantitative)

- **EN Stem**: An accredited certification body calculates 10.0 total auditor-days for an initial ISMS certification and allocates 20% to Stage 1 documentation readiness and 80% to Stage 2 implementation verification. How many auditor-days are assigned to Stage 2?
- **ID Stem**: Lembaga sertifikasi terakreditasi menghitung total 10,0 hari auditor untuk sertifikasi ISMS awal dengan alokasi 20% untuk kesiapan dokumen Tahap 1 dan 80% untuk verifikasi penerapan Tahap 2. Berapa hari auditor yang dialokasikan untuk Tahap 2?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Audit Resource Allocation & Engagement Planning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 12.0 auditor-days for Stage 2 (2.0 days for Stage 1) | **ID:** 12,0 hari auditor untuk Tahap 2 (2,0 hari untuk Tahap 1)
  - _Rationale EN_: 12 + 2 = 14 days, exceeding the 10.0-day total budget.
  - _Rationale ID_: 12 + 2 = 14 hari, melampaui total anggaran 10,0 hari.
- [KEY] `opt_1`: **EN:** 8.0 auditor-days for Stage 2 (2.0 days for Stage 1) | **ID:** 8,0 hari auditor untuk Tahap 2 (2,0 hari untuk Tahap 1)
  - _Rationale EN_: Correct: 80% of 10.0 days = 8.0 auditor-days dedicated to Stage 2 effectiveness testing.
  - _Rationale ID_: Benar: 80% dari 10,0 hari = 8,0 hari auditor untuk pengujian efektivitas Tahap 2.
- [   ] `opt_2`: **EN:** 5.0 auditor-days for Stage 2 (5.0 days for Stage 1) | **ID:** 5,0 hari auditor untuk Tahap 2 (5,0 hari untuk Tahap 1)
  - _Rationale EN_: A 50/50 split starves Stage 2 operational testing.
  - _Rationale ID_: Pembagian 50/50 mengurangi waktu pengujian operasional pada Tahap 2.
- [   ] `opt_3`: **EN:** 2.0 auditor-days for Stage 2 (8.0 days for Stage 1) | **ID:** 2,0 hari auditor untuk Tahap 2 (8,0 hari untuk Tahap 1)
  - _Rationale EN_: This inverts Stage 1 and Stage 2 allocations.
  - _Rationale ID_: Angka ini membalik alokasi antara Tahap 1 dan Tahap 2.

- **Explanation (EN)**: Stage 2 consumes the majority of initial audit time (80% × 10 = 8.0 auditor-days) because auditors must sample and verify live control effectiveness across teams.
- **Explanation (ID)**: Tahap 2 menyerap porsi utama waktu audit awal (80% × 10 = 8,0 hari auditor) untuk menguji efektivitas kontrol nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0026 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: An organization defines four data classification labels—Public, Internal, Confidential, and Restricted—yet staff routinely email "Restricted" salary sheets to personal Gmail accounts. What missing element explains this failure?
- **ID Stem**: Sebuah organisasi menetapkan empat label klasifikasi data—Publik, Internal, Rahasia, dan Terbatas—namun staf rutin mengirim lembar gaji berlabel "Terbatas" ke akun Gmail pribadi. Elemen apa yang terlewat sehingga kegagalan ini terjadi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Information Integrity — Information Handling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remove the Public label from the corporate policy. | **ID:** Menghapus label klasifikasi "Publik" dari buku panduan kebijakan perusahaan.
  - _Rationale EN_: Removing the Public tier does not restrict emailing Restricted files.
  - _Rationale ID_: Menghapus label Publik tidak membatasi pengiriman berkas Terbatas.
- [   ] `opt_1`: **EN:** Printing all Restricted spreadsheets onto colored paper instead of storing them digitally. | **ID:** Mencetak seluruh lembar sebar Terbatas di kertas berwarna alih-alih menyimpannya secara digital.
  - _Rationale EN_: Paper printing creates new physical loss risks without solving email governance.
  - _Rationale ID_: Mencetak ke kertas menambah risiko kehilangan fisik tanpa membenahi kontrol email.
- [KEY] `opt_2`: **EN:** Explicit handling rules per label backed by DLP enforcement and staff training. | **ID:** Aturan penanganan eksplisit per label yang didukung penerapan DLP dan pelatihan staf.
  - _Rationale EN_: Correct: Labels alone are cosmetic unless tied to concrete transmission, storage, and DLP controls.
  - _Rationale ID_: Benar: Label saja tidak bermakna tanpa aturan penyimpanan, pengiriman, dan kontrol DLP yang jelas.
- [   ] `opt_3`: **EN:** Adding six additional classification tiers to make the taxonomy more granular. | **ID:** Menambahkan enam tingkatan klasifikasi lagi agar taksonomi lebih terperinci.
  - _Rationale EN_: Overly complex classification tiers confuse users and worsen non-compliance.
  - _Rationale ID_: Terlalu banyak tingkatan klasifikasi justru membingungkan pengguna.

- **Explanation (EN)**: Classification schemes require practical handling rules (encryption, external sharing restrictions, retention) enforced via DLP and user awareness.
- **Explanation (ID)**: Skema klasifikasi membutuhkan aturan penanganan praktis (enkripsi, batas berbagi eksternal) yang ditegakkan lewat DLP dan edukasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0027 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Sampling 20 new user accounts in an ERP system, a Lead Auditor finds seven accounts were created by the helpdesk based solely on informal Slack messages from coworkers without manager or data-owner approval. What is the audit finding?
- **ID Stem**: Saat mengambil sampel 20 akun pengguna baru di sistem ERP, Lead Auditor menemukan tujuh akun dibuat oleh helpdesk hanya berdasarkan pesan Slack informal dari rekan kerja tanpa persetujuan manajer atau pemilik data. Apa temuan auditnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Account Management & Authorization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Compliant, provided Slack messages are backed up for at least 14 days. | **ID:** Patuh, asalkan pesan Slack dicadangkan setidaknya selama 14 hari.
  - _Rationale EN_: Backing up unauthorized coworker chat requests does not constitute valid management approval.
  - _Rationale ID_: Mencadangkan obrolan rekan kerja tidak menggantikan persetujuan resmi pemilik data.
- [   ] `opt_1`: **EN:** Acceptable if the helpdesk technician personally knows the new employee. | **ID:** Dapat diterima apabila teknisi helpdesk mengenal karyawan baru tersebut secara pribadi.
  - _Rationale EN_: Personal acquaintance cannot replace formal authorization controls.
  - _Rationale ID_: Perkenalan pribadi tidak dapat menggantikan kontrol otorisasi resmi.
- [   ] `opt_2`: **EN:** A positive sign of agile service desk responsiveness requiring no corrective action. | **ID:** Tanda positif ketanggapan meja layanan yang tidak memerlukan tindakan korektif.
  - _Rationale EN_: Speed without authorization undermines access governance.
  - _Rationale ID_: Kecepatan tanpa otorisasi merusak tata kelola hak akses.
- [KEY] `opt_3`: **EN:** Nonconformity in access provisioning due to missing formal authorization records. | **ID:** Ketidaksesuaian penyediaan akses akibat ketiadaan catatan otorisasi resmi.
  - _Rationale EN_: Correct: Account creation must follow documented approval workflows tied to role-based need-to-know.
  - _Rationale ID_: Benar: Pembuatan akun wajib mengikuti alur persetujuan terdokumentasi sesuai kebutuhan peran.

- **Explanation (EN)**: User access provisioning requires documented approval from an authorized manager or information owner prior to account activation.
- **Explanation (ID)**: Penyediaan akses pengguna wajib memiliki persetujuan terdokumentasi dari manajer atau pemilik informasi berwenang sebelum akun diaktifkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0028 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: Observing a system administrator during Stage 2, the Lead Auditor notices the admin reads corporate email, opens external PDFs, and manages Active Directory from the same persistent Domain Admin login. Why is this a significant risk?
- **ID Stem**: Saat mengamati administrator sistem pada Tahap 2, Lead Auditor melihat admin tersebut membaca email kantor, membuka PDF eksternal, dan mengelola Active Directory dari satu login Domain Admin yang sama. Mengapa hal ini berisiko tinggi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Least Privilege & Privileged Accounts | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Any phishing or browser exploit gains full Domain Admin control. | **ID:** Phishing atau eksploit peramban langsung merebut hak Domain Admin.
  - _Rationale EN_: Correct: Separating standard user accounts from dedicated privileged accounts limits blast radius.
  - _Rationale ID_: Benar: Memisahkan akun pengguna standar dari akun administratif khusus membatasi dampak serangan.
- [   ] `opt_1`: **EN:** Reading email with Domain Admin rights doubles Exchange server storage usage. | **ID:** Membaca email dengan hak Domain Admin menggandakan pemakaian penyimpanan server Exchange.
  - _Rationale EN_: Mailbox storage is unaffected by admin privileges; the threat is credential compromise.
  - _Rationale ID_: Kapasitas kotak surat tidak terpengaruh; ancamannya adalah kompromi kredensial istimewa.
- [   ] `opt_2`: **EN:** Active Directory automatically deletes PDF attachments opened by administrators. | **ID:** Active Directory otomatis menghapus lampiran PDF yang dibuka oleh administrator.
  - _Rationale EN_: AD does not delete PDFs; malware inside a PDF would execute with Domain Admin rights.
  - _Rationale ID_: AD tidak menghapus PDF; malware di dalam PDF justru berjalan dengan hak Domain Admin.
- [   ] `opt_3`: **EN:** Using one account prevents administrators from remembering two different usernames. | **ID:** Memakai satu akun mencegah administrator melupakan dua nama pengguna yang berbeda.
  - _Rationale EN_: Convenience does not justify exposing domain-wide privileges to everyday phishing.
  - _Rationale ID_: Kenyamanan tidak membenarkan paparan hak penuh domain terhadap phishing harian.

- **Explanation (EN)**: Privileged access management requires separating everyday user accounts (email/web) from dedicated, MFA-protected administrative accounts used solely for elevated tasks.
- **Explanation (ID)**: Manajemen akses istimewa mewajibkan pemisahan akun harian (email/web) dari akun administratif khusus yang dilindungi MFA.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0029 — iam_network | L2 (Apply / conceptual)

- **EN Stem**: To verify that multi-factor authentication (MFA) is enforced for all cloud infrastructure administrators, which audit procedure provides the most reliable evidence?
- **ID Stem**: Untuk memverifikasi bahwa autentikasi multi-faktor (MFA) benar-benar diterapkan bagi seluruh administrator infrastruktur cloud, prosedur audit mana yang memberi bukti paling andal?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication — Multi-Factor Authentication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Check whether the company’s public marketing website uses HTTPS. | **ID:** Memeriksa apakah situs web pemasaran publik perusahaan sudah menggunakan HTTPS.
  - _Rationale EN_: Public website TLS is unrelated to internal cloud admin MFA.
  - _Rationale ID_: TLS situs pemasaran tidak terkait dengan MFA administrator cloud.
- [KEY] `opt_1`: **EN:** Inspect IAM MFA policies alongside cloud console sign-in logs. | **ID:** Periksa kebijakan MFA di IAM bersama log masuk konsol cloud.
  - _Rationale EN_: Correct: Checking both IAM configuration and actual authentication telemetry proves MFA is enforced in practice.
  - _Rationale ID_: Benar: Memeriksa konfigurasi IAM beserta telemetri login aktual membuktikan MFA berjalan di lapangan.
- [   ] `opt_2`: **EN:** Read the Information Security Policy PDF confirming management supports MFA. | **ID:** Membaca PDF Kebijakan Keamanan Informasi yang menyatakan manajemen mendukung MFA.
  - _Rationale EN_: Policy intent does not prove technical enforcement.
  - _Rationale ID_: Niat kebijakan tertulis tidak membuktikan penegakan teknis di sistem.
- [   ] `opt_3`: **EN:** Ask the cloud architect if they personally enjoy using their authenticator app. | **ID:** Menanyakan arsitek cloud apakah mereka pribadi nyaman memakai aplikasi autentikator.
  - _Rationale EN_: Personal preference does not verify coverage across all admin accounts.
  - _Rationale ID_: Preferensi pribadi tidak membuktikan cakupan MFA pada seluruh akun admin.

- **Explanation (EN)**: Confirming authentication controls requires inspecting IAM conditional-access/MFA policies and corroborating them with actual sign-in logs showing MFA challenge completion.
- **Explanation (ID)**: Verifikasi kontrol autentikasi menuntut pemeriksaan kebijakan MFA di IAM yang dikuatkan oleh log masuk aktual.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0030 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: While reviewing an organization’s external banking portal during Stage 2, a Lead Auditor observes a live TLS scan showing support for deprecated TLS 1.0 and TLS 1.1, even though the Cryptographic Policy mandates TLS 1.2 or higher. What is the appropriate finding?
- **ID Stem**: Saat meninjau portal perbankan eksternal pada Tahap 2, Lead Auditor melihat hasil pemindaian TLS langsung masih mendukung TLS 1.0 dan TLS 1.1 yang usang, padahal Kebijakan Kriptografi mewajibkan TLS 1.2 ke atas. Apa temuan yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: System and Communications Protection — Cryptographic Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Opportunity for Improvement only, since cryptographic protocols are purely optional. | **ID:** Hanya Peluang Perbaikan, karena protokol kriptografi bersifat opsional semata.
  - _Rationale EN_: Failing to enforce one’s own mandatory security policy is a nonconformity, not an OFI.
  - _Rationale ID_: Kegagalan menegakkan kebijakan wajib organisasi merupakan ketidaksesuaian, bukan OFI.
- [   ] `opt_1`: **EN:** A finding against the customer’s web browser rather than the banking portal. | **ID:** Temuan terhadap peramban web pelanggan dan bukan pada portal perbankan.
  - _Rationale EN_: The server operator controls which TLS versions the portal accepts.
  - _Rationale ID_: Pengelola serverlah yang mengendalikan versi TLS yang diizinkan oleh portal.
- [KEY] `opt_2`: **EN:** Nonconformity because live configuration violates the approved cryptographic policy. | **ID:** Ketidaksesuaian karena konfigurasi langsung melanggar kebijakan kriptografi yang disetujui.
  - _Rationale EN_: Correct: Supporting deprecated protocols exposes traffic to downgrade attacks and breaches stated policy.
  - _Rationale ID_: Benar: Mendukung protokol usang membuka celah serangan downgrade dan melanggar kebijakan resmi.
- [   ] `opt_3`: **EN:** Compliant because TLS 1.2 is also enabled alongside TLS 1.0. | **ID:** Patuh karena TLS 1.2 juga aktif berdampingan dengan TLS 1.0.
  - _Rationale EN_: Leaving legacy protocols enabled allows attackers to force downgrade negotiations.
  - _Rationale ID_: Membiarkan protokol lama aktif memungkinkan penyerang memaksa negosiasi turun tingkat.

- **Explanation (EN)**: Organizations must align live encryption implementations with their cryptographic policy by disabling deprecated protocols like SSLv3, TLS 1.0, and TLS 1.1.
- **Explanation (ID)**: Organisasi wajib menyelaraskan implementasi enkripsi dengan kebijakan kriptografi dengan menonaktifkan protokol usang seperti TLS 1.0/1.1.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0031 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: Inspecting network architecture diagrams and switch VLANs, a Lead Auditor finds building CCTV cameras, lobby guest Wi-Fi, and production ERP servers all reside on one flat unsegmented subnet. What security principle is violated?
- **ID Stem**: Saat memeriksa diagram arsitektur jaringan dan VLAN switch, Lead Auditor mendapati kamera CCTV gedung, Wi-Fi tamu lobi, dan server ERP produksi berada pada satu subnet datar tanpa segmentasi. Prinsip keamanan apa yang dilanggar?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Protect — Network Segmentation & Architecture | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Automated software license metering for office productivity suites. | **ID:** Pengukuran lisensi perangkat lunak otomatis untuk aplikasi perkantoran.
  - _Rationale EN_: VLAN segmentation governs network trust boundaries, not software licensing.
  - _Rationale ID_: Segmentasi VLAN mengatur batas kepercayaan jaringan, bukan lisensi perangkat lunak.
- [   ] `opt_1`: **EN:** Redundant dual-ISP BGP routing for external internet uptime. | **ID:** Perutean BGP dua ISP redundan untuk ketersediaan internet eksternal.
  - _Rationale EN_: ISP redundancy addresses WAN availability rather than internal trust-zone isolation.
  - _Rationale ID_: Redundansi ISP menangani ketersediaan WAN, bukan isolasi zona kepercayaan internal.
- [   ] `opt_2`: **EN:** Document retention scheduling for archived tax invoices. | **ID:** Penjadwalan retensi dokumen untuk arsip faktur pajak.
  - _Rationale EN_: Invoice retention has no relation to flat network topology.
  - _Rationale ID_: Retensi faktur tidak berkaitan dengan topologi jaringan datar.
- [KEY] `opt_3`: **EN:** Network segregation isolating guest/IoT zones from production. | **ID:** Segmentasi jaringan memisahkan zona tamu/IoT dari produksi.
  - _Rationale EN_: Correct: Grouping disparate trust zones on a flat LAN lets any compromised camera or guest device probe ERP servers.
  - _Rationale ID_: Benar: Menyatukan zona berbeda pada LAN datar membiarkan kamera atau perangkat tamu menjangkau server ERP.

- **Explanation (EN)**: Segregating networks into distinct VLANs/zones with stateful filtering prevents low-trust devices (guests, IoT) from reaching sensitive production systems.
- **Explanation (ID)**: Memisahkan jaringan ke dalam VLAN/zona terpisah dengan penyaringan lalu lintas mencegah perangkat berisiko tinggi menjangkau server produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0032 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Auditing a hybrid workforce, the Lead Auditor checks MDM compliance dashboards and sees 22% of field-sales laptops lack active full-disk encryption despite storing offline customer contracts. How should the auditor classify this?
- **ID Stem**: Saat mengaudit tenaga kerja hibrida, Lead Auditor memeriksa dasbor kepatuhan MDM dan melihat 22% laptop tim penjualan lapangan tidak mengaktifkan enkripsi cakram penuh meskipun menyimpan kontrak pelanggan luring. Bagaimana auditor mengklasifikasikan hal ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Mobile Devices & Media Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Nonconformity in endpoint protection, exposing confidential data if a laptop is lost. | **ID:** Ketidaksesuaian perlindungan titik akhir yang memaparkan data rahasia jika laptop hilang.
  - _Rationale EN_: Correct: Unencrypted mobile endpoints carrying confidential records pose high data-breach risk upon theft or loss.
  - _Rationale ID_: Benar: Perangkat bergerak tanpa enkripsi yang menyimpan kontrak rahasia berisiko tinggi bocor bila hilang.
- [   ] `opt_1`: **EN:** Compliant because laptops are protected by a standard Windows login password. | **ID:** Patuh karena laptop sudah dilindungi kata sandi login Windows standar.
  - _Rationale EN_: OS passwords do not protect data if the drive is removed or booted from external media.
  - _Rationale ID_: Kata sandi OS tidak melindungi data apabila cakram dilepas atau di-boot dari media luar.
- [   ] `opt_2`: **EN:** IT staff work outside the main corporate office. | **ID:** Tidak relevan dengan ISMS karena staf penjualan bekerja di luar gedung kantor.
  - _Rationale EN_: Remote working endpoints accessing or storing scoped data remain fully within ISMS controls.
  - _Rationale ID_: Perangkat kerja jarak jauh yang menyimpan data dalam lingkup tetap tercakup kontrol ISMS.
- [   ] `opt_3`: **EN:** An acceptable tradeoff as long as laptops are carried in company backpacks. | **ID:** Kompromi yang dapat diterima selama laptop dibawa menggunakan ransel perusahaan.
  - _Rationale EN_: Physical bags do not encrypt storage against theft.
  - _Rationale ID_: Tas ransel tidak menggantikan enkripsi penyimpanan terhadap pencurian.

- **Explanation (EN)**: Remote-working and mobile devices must enforce full-disk encryption, inactivity screen locking, and MDM policy compliance.
- **Explanation (ID)**: Perangkat kerja jarak jauh wajib menerapkan enkripsi cakram penuh, penguncian layar otomatis, dan kepatuhan MDM.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0033 — iam_network | L2 (Analyze / conceptual)

- **EN Stem**: During a Stage 2 technical walkthrough, a Lead Auditor compares timestamps across the firewall, identity provider, and payment database and finds discrepancies up to 11 minutes between systems. Why is this a control deficiency?
- **ID Stem**: Saat penelusuran teknis Tahap 2, Lead Auditor membandingkan stempel waktu antara firewall, penyedia identitas, dan basis data pembayaran lalu menemukan selisih hingga 11 menit antar sistem. Mengapa hal ini merupakan kelemahan kontrol?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Audit and Accountability — Time Stamps | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Unsynchronized clocks prevent users from opening PDF documents on corporate laptops. | **ID:** Jam yang tidak sinkron mencegah pengguna membuka dokumen PDF di laptop perusahaan.
  - _Rationale EN_: Local file viewing is unaffected by server log clock drift.
  - _Rationale ID_: Pembukaan berkas PDF lokal tidak terpengaruh selisih jam log server.
- [KEY] `opt_1`: **EN:** Unsynchronized clocks break log correlation and forensic timelines. | **ID:** Jam tak sinkron merusak korelasi log dan lini masa forensik.
  - _Rationale EN_: Correct: Clock synchronization (NTP) is essential so logs across distributed systems align reliably.
  - _Rationale ID_: Benar: Sinkronisasi waktu (NTP) penting agar log lintas sistem terdistribusi dapat dikorelasikan secara akurat.
- [   ] `opt_2`: **EN:** An 11-minute drift automatically corrupts AES-256 database encryption keys. | **ID:** Selisih 11 menit otomatis merusak kunci enkripsi basis data AES-256.
  - _Rationale EN_: Symmetric AES keys do not depend on wall-clock synchronization.
  - _Rationale ID_: Kunci simetris AES tidak bergantung pada sinkronisasi jam sistem.
- [   ] `opt_3`: **EN:** Firewalls refuse to forward TCP packets whenever system clocks differ by 10 minutes. | **ID:** Firewall menolak meneruskan paket TCP apabila jam sistem berbeda 10 menit.
  - _Rationale EN_: TCP routing works despite clock drift, though Kerberos/TOTP and log correlation suffer.
  - _Rationale ID_: Perutean TCP tetap berjalan meski jam meleset, namun korelasi log dan autentikasi terganggu.

- **Explanation (EN)**: All information processing systems within ISMS scope should synchronize clocks to a single authoritative time source (e.g., NTP) to preserve log integrity.
- **Explanation (ID)**: Seluruh sistem dalam ruang lingkup ISMS harus menyinkronkan jam ke sumber waktu otoritatif (NTP) demi integritas log.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0034 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: Auditing a 15-person fintech startup, the Lead Auditor finds only two backend engineers exist, meaning the same engineer who writes a hotfix may occasionally deploy it. Which arrangement best demonstrates effective ISMS risk mitigation?
- **ID Stem**: Saat mengaudit startup fintech beranggotakan 15 orang, Lead Auditor mendapati hanya ada dua insinyur backend sehingga penulis hotfix sesekali melakukan penerapan sendiri. Pengaturan mana yang paling tepat menunjukkan mitigasi risiko ISMS yang efektif?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Separation of Duties | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Issue an automatic Major Nonconformity demanding the startup hire three release managers. | **ID:** Terbitkan Ketidaksesuaian Mayor otomatis yang menuntut startup merekrut tiga manajer rilis.
  - _Rationale EN_: ISMS standards are risk-based and allow proportional compensating controls rather than dictating headcount.
  - _Rationale ID_: Standar ISMS berbasis risiko dan menerima kontrol kompensasi yang proporsional.
- [   ] `opt_1`: **EN:** Allow both engineers to share one single GitHub login to simplify audit trails. | **ID:** Izinkan kedua insinyur memakai satu akun GitHub bersama untuk menyederhanakan jejak audit.
  - _Rationale EN_: Shared accounts destroy individual accountability.
  - _Rationale ID_: Akun bersama menghilangkan akuntabilitas individu.
- [KEY] `opt_2`: **EN:** Require second-engineer peer review and immutable deploy alerts. | **ID:** Wajibkan tinjauan insinyur kedua dan peringatan penerapan tak terubah.
  - _Rationale EN_: Correct: Compensating controls—mandatory dual-review and independent monitoring—mitigate SoD constraints in small teams.
  - _Rationale ID_: Benar: Kontrol kompensasi berupa tinjauan dua orang dan pemantauan independen memitigasi keterbatasan jumlah staf.
- [   ] `opt_3`: **EN:** Exempt the startup from all change-control logging until headcount reaches 100. | **ID:** Bebaskan startup dari seluruh pencatatan kontrol perubahan hingga jumlah staf mencapai 100 orang.
  - _Rationale EN_: Small teams cannot skip change logging; they need compensating oversight instead.
  - _Rationale ID_: Tim kecil tidak boleh melewatkan pencatatan perubahan; justru dibutuhkan kontrol kompensasi.

- **Explanation (EN)**: When organizational size limits full segregation of duties, compensating controls such as independent peer approval and tamper-evident audit alerts must be implemented and verified.
- **Explanation (ID)**: Bila ukuran organisasi membatasi pemisahan tugas penuh, kontrol kompensasi seperti persetujuan sejawat dan peringatan log independen wajib diterapkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0035 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Reviewing VPN user lists during Stage 2, a Lead Auditor discovers three external consultant accounts created for an ERP migration that concluded eight months ago are still enabled. What control failed?
- **ID Stem**: Saat memeriksa daftar pengguna VPN pada Tahap 2, Lead Auditor menemukan tiga akun konsultan eksternal yang dibuat untuk migrasi ERP delapan bulan lalu masih aktif. Kontrol apa yang gagal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — External Information Systems & Account Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Physical keycard access to the headquarters. | **ID:** Akses kartu fisik menuju kantin kantor pusat.
  - _Rationale EN_: Cafeteria access is unrelated to persistent remote VPN credentials.
  - _Rationale ID_: Akses kantin tidak berkaitan dengan akun VPN jarak jauh yang masih aktif.
- [   ] `opt_1`: **EN:** Annual malware signature updates on corporate printers. | **ID:** Pembaruan tanda tangan malware tahunan pada mesin pencetak kantor.
  - _Rationale EN_: Printer firmware updates do not govern vendor VPN lifecycle.
  - _Rationale ID_: Pembaruan printer tidak mengatur siklus hidup akun VPN vendor.
- [   ] `opt_2`: **EN:** Public DNS MX record configuration for inbound corporate email. | **ID:** Konfigurasi catatan DNS MX publik untuk email masuk perusahaan.
  - _Rationale EN_: DNS MX records are unrelated to external consultant VPN revocation.
  - _Rationale ID_: Catatan DNS MX tidak terkait dengan pencabutan akses VPN konsultan.
- [KEY] `opt_3`: **EN:** Time-bound vendor access governance and timely project revocation. | **ID:** Tata kelola akses vendor berbatas waktu dan pencabutan pasca-proyek.
  - _Rationale EN_: Correct: Third-party credentials must expire automatically or be revoked immediately when the engagement ends.
  - _Rationale ID_: Benar: Kredensial pihak ketiga wajib kedaluwarsa otomatis atau segera dicabut saat penugasan selesai.

- **Explanation (EN)**: External party access should be granted strictly for the duration of the engagement with automated expiration dates and project-closure revocation checks.
- **Explanation (ID)**: Akses pihak eksternal harus dibatasi sesuai durasi kontrak dengan tanggal kedaluwarsa otomatis dan pemeriksaan pencabutan pasca-proyek.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0036 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: While interviewing the Marketing Lead during an ISMS audit, you learn the team uses an external SaaS analytics platform holding customer emails that does not appear in the ISMS asset register. Why is this a core gap?
- **ID Stem**: Saat mewawancarai pimpinan Pemasaran dalam audit ISMS, Anda mengetahui tim memakai platform analitik SaaS eksternal berisi email pelanggan yang tidak tercatat di daftar aset ISMS. Mengapa hal ini menjadi celah mendasar?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Identify — Asset Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Uninventoried assets bypass risk assessment, ownership accountability, and access controls. | **ID:** Aset yang tidak tercatat luput dari penilaian risiko, akuntabilitas pemilik, dan kontrol akses.
  - _Rationale EN_: Correct: Complete asset identification and ownership are prerequisites for risk treatment and supplier oversight.
  - _Rationale ID_: Benar: Identifikasi aset dan pemiliknya merupakan prasyarat penanganan risiko dan pengawasan pemasok.
- [   ] `opt_1`: **EN:** SaaS analytics tools are prohibited under all international information security standards. | **ID:** Alat analitik SaaS dilarang di seluruh standar keamanan informasi internasional.
  - _Rationale EN_: SaaS tools are permitted once inventoried, risk-assessed, and governed.
  - _Rationale ID_: Alat SaaS diperbolehkan selama tercatat, dinilai risikonya, dan dikelola.
- [   ] `opt_2`: **EN:** Customer email addresses never count as information assets within an ISMS. | **ID:** Alamat email pelanggan tidak pernah dihitung sebagai aset informasi dalam ISMS.
  - _Rationale EN_: Customer personal data is a high-priority information asset.
  - _Rationale ID_: Data pribadi pelanggan merupakan aset informasi berprioritas tinggi.
- [   ] `opt_3`: **EN:** Only physical servers inside a locked rack belong in an ISMS asset inventory. | **ID:** Hanya server fisik di dalam rak terkunci yang masuk dalam daftar aset ISMS.
  - _Rationale EN_: Asset inventories cover information, software, cloud services, and personnel—not just physical racks.
  - _Rationale ID_: Daftar aset mencakup informasi, perangkat lunak, layanan cloud, dan perangkat fisik.

- **Explanation (EN)**: Maintaining an accurate inventory of information and associated assets—including cloud/SaaS services—with assigned owners ensures no shadow systems bypass ISMS controls.
- **Explanation (ID)**: Pemeliharaan daftar aset yang akurat—termasuk layanan cloud/SaaS—beserta pemiliknya memastikan tidak ada sistem bayangan yang luput dari kontrol ISMS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0037 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: Auditing an organization’s authentication standard, you observe employees sticking Post-it notes with passwords on monitors because policy forces 30-day changes with no reuse of the last 24 passwords. What improvement aligns with modern guidance?
- **ID Stem**: Saat mengaudit standar autentikasi organisasi, Anda melihat karyawan menempelkan catatan kata sandi di monitor karena kebijakan memaksa penggantian tiap 30 hari tanpa boleh mengulang 24 kata sandi terakhir. Perbaikan apa yang selaras dengan panduan modern?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Identification and Authentication — Authenticator Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Restrict passwords to exactly 6 lowercase letters so employees memorize them easily. | **ID:** Batasi kata sandi tepat 6 huruf kecil agar karyawan mudah menghafalnya.
  - _Rationale EN_: Six-character lowercase passwords are cracked instantaneously.
  - _Rationale ID_: Kata sandi 6 huruf kecil sangat mudah ditembus dalam hitungan detik.
- [KEY] `opt_1`: **EN:** Combine longer passphrases, breach checks, and MFA. | **ID:** Gabungkan frasa sandi panjang, cek sandi bocor, dan MFA.
  - _Rationale EN_: Correct: Modern guidance pairs length + compromised-credential screening + MFA while dropping counterproductive forced rotation.
  - _Rationale ID_: Benar: Panduan modern memadukan panjang frasa sandi, pemblokiran sandi bocor, dan MFA tanpa rotasi paksa 30 hari.
- [   ] `opt_2`: **EN:** Shorten forced rotation from 30 days to every 7 days so sticky notes expire faster. | **ID:** Percepat rotasi paksa dari 30 hari menjadi tiap 7 hari agar catatan tempel cepat kedaluwarsa.
  - _Rationale EN_: More frequent rotation worsens predictable incremental passwords and sticky-note behavior.
  - _Rationale ID_: Rotasi lebih sering justru memperburuk pola kata sandi yang mudah ditebak.
- [   ] `opt_3`: **EN:** Ban all passwords and allow single-click username-only login across internal apps. | **ID:** Hapus seluruh kata sandi dan izinkan masuk cukup dengan nama pengguna saja di aplikasi internal.
  - _Rationale EN_: Removing authentication entirely creates severe unauthorized access exposure.
  - _Rationale ID_: Menghapus autentikasi membuka akses tidak sah secara luas.

- **Explanation (EN)**: Modern authentication standards emphasize minimum length, screening against known breached passwords, rate-limiting, and MFA rather than frequent arbitrary expiration.
- **Explanation (ID)**: Standar autentikasi modern menekankan panjang frasa sandi, penyaringan daftar sandi bocor, dan MFA daripada kedaluwarsa paksa berkala.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0038 — iam_network | L1 (Remember / situational_judgment)

- **EN Stem**: Walking through the Finance department at lunchtime during Stage 2, a Lead Auditor observes four unattended workstations logged into the ERP with screens unlocked and timeout set to "Never." What should the auditor record?
- **ID Stem**: Saat berjalan melewati departemen Keuangan pada jam makan siang di Tahap 2, Lead Auditor melihat empat komputer tanpa pengawasan masih masuk ke ERP dengan layar terbuka dan batas waktu diatur "Tidak Pernah." Apa yang harus dicatat auditor?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Access Control — Session Lock | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A hardware defect requiring replacement of all Finance monitors. | **ID:** Cacat perangkat keras yang mewajibkan penggantian seluruh monitor Keuangan.
  - _Rationale EN_: Screen timeout is an OS/GPO policy setting, not a monitor hardware defect.
  - _Rationale ID_: Batas waktu layar adalah pengaturan kebijakan OS/GPO, bukan kerusakan monitor.
- [   ] `opt_1`: **EN:** Acceptable if employees turn off their monitor power buttons before leaving. | **ID:** Dapat diterima asalkan karyawan menekan tombol daya monitor sebelum pergi.
  - _Rationale EN_: Turning off a monitor leaves the OS session unlocked for anyone who presses the button.
  - _Rationale ID_: Mematikan monitor tetap membiarkan sesi OS terbuka bagi siapa pun yang menyalakannya.
- [KEY] `opt_2`: **EN:** Clear-screen failure needing enforced auto session lock. | **ID:** Gagalnya layar bersih; wajibkan kunci sesi otomatis.
  - _Rationale EN_: Correct: GPO/MDM-enforced idle screen lock prevents unauthorized access to unattended active sessions.
  - _Rationale ID_: Benar: Penguncian layar otomatis lewat GPO/MDM mencegah akses tidak sah ke sesi aktif yang ditinggalkan.
- [   ] `opt_3`: **EN:** Compliant, because Finance staff work inside a badge-locked office floor. | **ID:** Patuh, karena staf Keuangan bekerja di lantai kantor yang sudah berkunci kartu.
  - _Rationale EN_: Defense-in-depth requires session locking even inside badged zones (cleaners, visitors, insiders).
  - _Rationale ID_: Pertahanan berlapis tetap mewajibkan kunci sesi meskipun berada di area berkunci kartu.

- **Explanation (EN)**: Clear-desk and clear-screen policies require centrally enforced idle screen-locking timeouts so unattended workstations cannot be abused.
- **Explanation (ID)**: Kebijakan meja bersih dan layar bersih mewajibkan penguncian layar otomatis terpusat agar komputer yang ditinggalkan tidak disalahgunakan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0039 — secops_testing | L2 (Apply / quantitative)

- **EN Stem**: To verify annual security awareness training completion across 200 staff (120 Engineering, 50 Finance, 30 HR), a Lead Auditor applies a 10% proportional stratified sample. How many records should be inspected from each department?
- **ID Stem**: Untuk memverifikasi penyelesaian pelatihan kesadaran keamanan tahunan pada 200 staf (120 Rekayasa, 50 Keuangan, 30 SDM), Lead Auditor menerapkan sampel terstratifikasi proporsional 10%. Berapa catatan yang harus diperiksa dari tiap departemen?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Audit Sampling & Stratified Evidence Collection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 20 Engineering, 0 Finance, and 0 HR (20 total) | **ID:** 20 Rekayasa, 0 Keuangan, dan 0 SDM (total 20)
  - _Rationale EN_: Sampling only Engineering ignores Finance and HR training compliance completely.
  - _Rationale ID_: Mengambil sampel hanya dari Rekayasa mengabaikan kepatuhan Keuangan dan SDM.
- [   ] `opt_1`: **EN:** 7 Engineering, 7 Finance, and 6 HR (20 total) | **ID:** 7 Rekayasa, 7 Keuangan, dan 6 SDM (total 20)
  - _Rationale EN_: Equal counts ignore department size proportionality.
  - _Rationale ID_: Jumlah merata mengabaikan proporsi ukuran tiap departemen.
- [   ] `opt_2`: **EN:** 24 Engineering, 10 Finance, and 6 HR (40 total) | **ID:** 24 Rekayasa, 10 Keuangan, dan 6 SDM (total 40)
  - _Rationale EN_: These counts represent a 20% sample (40 records), double the 10% plan.
  - _Rationale ID_: Angka tersebut merupakan sampel 20% (40 catatan), dua kali lipat dari rencana 10%.
- [KEY] `opt_3`: **EN:** 12 Engineering, 5 Finance, 3 HR (20 total) | **ID:** 12 Rekayasa, 5 Keuangan, 3 SDM (20 total)
  - _Rationale EN_: Correct: 10% of each stratum (120, 50, 30) yields 12, 5, and 3 records totaling 20.
  - _Rationale ID_: Benar: 10% dari tiap strata (120, 50, 30) menghasilkan 12, 5, dan 3 catatan dengan total 20.

- **Explanation (EN)**: Proportional stratified sampling (10% per stratum) ensures every functional group is represented fairly: 12 Engineering + 5 Finance + 3 HR = 20 records.
- **Explanation (ID)**: Sampel terstratifikasi proporsional (10% per strata) memastikan setiap unit terwakili adil: 12 Rekayasa + 5 Keuangan + 3 SDM = 20 catatan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0040 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: Inspecting the security incident register for the past 12 months, a Lead Auditor notes three credential-phishing compromises were closed simply with "password reset" and no post-incident review or control updates. What is missing?
- **ID Stem**: Saat memeriksa daftar insiden keamanan 12 bulan terakhir, Lead Auditor mencatat tiga kasus pencurian kredensial phishing ditutup hanya dengan "reset kata sandi" tanpa tinjauan pasca-insiden maupun pembaruan kontrol. Apa yang hilang?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Post-Incident Activity — Lessons Learned | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Root-cause analysis and lessons learned to prevent repeats. | **ID:** Analisis akar masalah dan pembelajaran cegah ulangan.
  - _Rationale EN_: Correct: Learning from incidents strengthens technical filters, MFA, and targeted training.
  - _Rationale ID_: Benar: Pembelajaran insiden memperkuat penyaring teknis, MFA, dan pelatihan terarah.
- [   ] `opt_1`: **EN:** Immediate deletion of all closed incident tickets after 30 days. | **ID:** Penghapusan seketika seluruh tiket insiden yang sudah ditutup setelah 30 hari.
  - _Rationale EN_: Deleting incident logs destroys historical trend visibility and audit evidence.
  - _Rationale ID_: Menghapus tiket insiden menghilangkan visibilitas tren dan bukti audit.
- [   ] `opt_2`: **EN:** Disciplinary fines deducted from the affected employees’ monthly paychecks. | **ID:** Pemotongan denda disipliner dari gaji bulanan karyawan yang terdampak.
  - _Rationale EN_: Punitive pay deductions discourage prompt incident reporting.
  - _Rationale ID_: Denda gaji justru membuat karyawan enggan melaporkan insiden secara cepat.
- [   ] `opt_3`: **EN:** Reclassifying all phishing compromises as routine IT hardware requests. | **ID:** Mengklasifikasikan ulang semua kasus phishing sebagai permintaan perangkat keras TI rutin.
  - _Rationale EN_: Misclassifying security incidents hides real threat metrics from management.
  - _Rationale ID_: Salah mengklasifikasikan insiden menyembunyikan metrik ancaman nyata dari manajemen.

- **Explanation (EN)**: Incident management closes the loop through post-incident root-cause analysis, feeding lessons learned into risk assessments and control improvements.
- **Explanation (ID)**: Manajemen insiden menutup siklus melalui analisis akar penyebab pasca-insiden untuk memperbaiki kontrol dan penilaian risiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0041 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Reviewing a disaster recovery runbook, a Lead Auditor discovers Step 4 instructs engineers to disable MFA and open `allow any` firewall rules at the backup site during failover. Why is this a critical audit issue?
- **ID Stem**: Saat meninjau buku panduan pemulihan bencana, Lead Auditor menemukan Langkah 4 menginstruksikan insinyur menonaktifkan MFA dan membuka aturan firewall `allow any` di lokasi cadangan saat failover. Mengapa hal ini menjadi isu audit kritis?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning — Alternate Site Security Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Information security obligations pause automatically whenever a disaster is declared. | **ID:** Kewajiban keamanan informasi berhenti otomatis setiap kali status bencana diumumkan.
  - _Rationale EN_: ISMS obligations continue throughout crisis and recovery modes.
  - _Rationale ID_: Kewajiban ISMS tetap berlaku penuh selama masa krisis dan pemulihan.
- [KEY] `opt_1`: **EN:** Security controls must be maintained during disruptions rather than stripped during failover. | **ID:** Kontrol keamanan wajib tetap dipertahankan saat gangguan dan tidak boleh dicabut ketika failover.
  - _Rationale EN_: Correct: Adversaries exploit recovery chaos; backup sites require equivalent security controls.
  - _Rationale ID_: Benar: Penyerang memanfaatkan kekacauan pemulihan; lokasi cadangan wajib memiliki kontrol keamanan setara.
- [   ] `opt_2`: **EN:** Backup sites never have enough CPU capacity to run MFA verification. | **ID:** Lokasi cadangan tidak pernah memiliki kapasitas CPU cukup untuk menjalankan verifikasi MFA.
  - _Rationale EN_: Modern MFA adds negligible compute overhead.
  - _Rationale ID_: MFA modern hanya memerlukan beban komputasi yang sangat kecil.
- [   ] `opt_3`: **EN:** Firewall rules cannot be replicated between primary and secondary data centers. | **ID:** Aturan firewall tidak dapat direplikasi antara pusat data utama dan cadangan.
  - _Rationale EN_: Infrastructure-as-code and config sync routinely replicate security policies.
  - _Rationale ID_: Infrastructure-as-code secara rutin menyinkronkan kebijakan firewall antar lokasi.

- **Explanation (EN)**: ICT readiness for business continuity requires preserving confidentiality, integrity, and access controls throughout failover and emergency operations.
- **Explanation (ID)**: Kesiapan TIK untuk kelangsungan bisnis menuntut terjaganya kontrol akses, integritas, dan keamanan selama operasi darurat berlangsung.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0042 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: During Stage 2, an IT security lead shows 12 monthly vulnerability scan PDFs stored in a folder, yet the top 15 critical CVEs from January still appear unpatched in December’s scan. How should the Lead Auditor evaluate this control?
- **ID Stem**: Pada Tahap 2, pimpinan keamanan TI menunjukkan 12 berkas PDF pemindaian kerentanan bulanan di sebuah folder, namun 15 CVE kritis teratas dari bulan Januari masih muncul belum ditambal pada pemindaian Desember. Bagaimana Lead Auditor menilai kontrol ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Risk Assessment — Vulnerability Monitoring and Scanning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Compliant as long as external attackers have not yet exploited the January CVEs. | **ID:** Patuh selama penyerang eksternal belum mengeksploitasi CVE bulan Januari tersebut.
  - _Rationale EN_: Absence of a known breach does not excuse leaving critical flaws unaddressed for a year.
  - _Rationale ID_: Belum terjadinya insiden tidak membenarkan pembiaran celah kritis selama setahun.
- [   ] `opt_1`: **EN:** A finding only if the scanning tool license expired before December. | **ID:** Menjadi temuan hanya jika lisensi alat pemindai kedaluwarsa sebelum Desember.
  - _Rationale EN_: Tool licensing is irrelevant when known critical vulnerabilities remain unpatched.
  - _Rationale ID_: Lisensi alat bukan isu utama ketika kerentanan kritis dibiarkan tanpa tambalan.
- [KEY] `opt_2`: **EN:** Ineffective vulnerability management because detection occurs without timely remediation. | **ID:** Manajemen kerentanan tidak efektif karena deteksi berjalan tanpa perbaikan tepat waktu.
  - _Rationale EN_: Correct: Running scans without prioritized remediation and SLA tracking fails the control objective.
  - _Rationale ID_: Benar: Menjalankan pemindaian tanpa perbaikan terprioritas dan pelacakan SLA gagal memenuhi tujuan kontrol.
- [   ] `opt_3`: **EN:** Fully effective because all 12 monthly scan reports were archived neatly. | **ID:** Sepenuhnya efektif karena ke-12 laporan pemindaian bulanan tersimpan rapi.
  - _Rationale EN_: Archiving unread scan PDFs does not reduce technical exposure.
  - _Rationale ID_: Mengarsipkan PDF hasil pindai tidak menurunkan paparan kerentanan teknis.

- **Explanation (EN)**: Effective technical vulnerability management pairs regular scanning with risk-based prioritization, remediation SLAs, and verification rescans.
- **Explanation (ID)**: Manajemen kerentanan teknis yang efektif memadukan pemindaian rutin dengan prioritas berbasis risiko, SLA perbaikan, dan pemindaian ulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0043 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: An IT team relies exclusively on automated "Backup Succeeded" email alerts and has not performed an actual database restoration test in two years. Why does a Lead Auditor flag this during an ISMS audit?
- **ID Stem**: Tim TI hanya mengandalkan notifikasi email otomatis "Backup Succeeded" dan belum pernah melakukan uji pemulihan basis data nyata selama dua tahun. Mengapa Lead Auditor mencatat hal ini dalam audit ISMS?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Contingency Planning — Backup Testing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Email alerts violate TLS transport rules unless sent by SMS. | **ID:** Notifikasi email melanggar aturan transport TLS kecuali dikirim melalui SMS.
  - _Rationale EN_: Notification channel is irrelevant; the missing control is restoration verification.
  - _Rationale ID_: Saluran notifikasi bukan masalahnya; yang hilang adalah verifikasi pemulihan nyata.
- [   ] `opt_1`: **EN:** Database backups automatically expire and self-delete after 12 months without restores. | **ID:** Cadangan basis data otomatis kedaluwarsa dan terhapus sendiri setelah 12 bulan tanpa pemulihan.
  - _Rationale EN_: Backups follow retention settings rather than self-deleting due to untested status.
  - _Rationale ID_: Cadangan mengikuti jadwal retensi, bukan terhapus otomatis karena belum diuji.
- [   ] `opt_2`: **EN:** Backup restoration tests are only required for companies running mainframe tape drives. | **ID:** Uji pemulihan cadangan hanya diwajibkan bagi perusahaan yang memakai pita magnetik mainframe.
  - _Rationale EN_: Cloud and disk snapshots equally require periodic restore validation.
  - _Rationale ID_: Snapshot cloud maupun disk sama-sama memerlukan validasi pemulihan berkala.
- [KEY] `opt_3`: **EN:** Unverified backups may be corrupt during a real outage. | **ID:** Cadangan tak teruji berisiko rusak saat gangguan nyata.
  - _Rationale EN_: Correct: Regular restore testing is essential to prove backup integrity and RTO feasibility.
  - _Rationale ID_: Benar: Uji pemulihan berkala wajib dilakukan untuk membuktikan integritas cadangan dan kelayakan RTO.

- **Explanation (EN)**: Backup controls require periodic restoration testing into isolated environments to confirm data integrity, completeness, and recovery runbook accuracy.
- **Explanation (ID)**: Kontrol cadangan mewajibkan uji pemulihan berkala ke lingkungan terisolasi untuk memastikan integritas data dan keakuratan prosedur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0044 — secops_testing | L1 (Remember / conceptual)

- **EN Stem**: Opening a Stage 2 ISMS certification audit, what critical point must the Lead Auditor communicate to client executives regarding audit methodology?
- **ID Stem**: Saat membuka audit sertifikasi ISMS Tahap 2, poin penting apa yang harus disampaikan Lead Auditor kepada eksekutif klien terkait metodologi audit?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Audit Engagement Communication & Opening Protocol | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Audit conclusions rely on sampling, carrying inherent uncertainty, under strict confidentiality. | **ID:** Kesimpulan audit bertumpu pada sampel yang memiliki ketidakpastian inheren, dengan kerahasiaan ketat.
  - _Rationale EN_: Correct: Explaining sampling limitations, scope, grading definitions, and confidentiality sets clear expectations.
  - _Rationale ID_: Benar: Menjelaskan sifat sampel, ruang lingkup, definisi temuan, dan kerahasiaan membangun ekspektasi yang tepat.
- [   ] `opt_1`: **EN:** The audit team guarantees 100% immunity from any future cyberattacks after certification. | **ID:** Tim audit menjamin kekebalan 100% dari segala serangan siber di masa depan setelah sertifikasi.
  - _Rationale EN_: Certification confirms ISMS conformance at audit time, never absolute cyber immunity.
  - _Rationale ID_: Sertifikasi menyatakan kesesuaian ISMS saat audit, bukan jaminan kebal serangan siber.
- [   ] `opt_2`: **EN:** Auditors will inspect every single file on every employee laptop in the building. | **ID:** Auditor akan memeriksa setiap berkas tunggal di seluruh laptop karyawan di gedung.
  - _Rationale EN_: Audits use structured sampling rather than 100% inspection of every file.
  - _Rationale ID_: Audit memakai teknik sampel terstruktur, bukan pemeriksaan 100% atas setiap berkas.
- [   ] `opt_3`: **EN:** Findings will only be disclosed three months later by postal mail without a closing meeting. | **ID:** Temuan baru akan diberitahukan tiga bulan kemudian lewat pos tanpa rapat penutupan.
  - _Rationale EN_: Audit findings are presented transparently during the closing meeting.
  - _Rationale ID_: Temuan audit disampaikan secara transparan pada rapat penutupan.

- **Explanation (EN)**: A Lead Auditor’s opening meeting confirms the audit plan, scope, confidentiality, sampling methodology, and nonconformity classification rules.
- **Explanation (ID)**: Rapat pembukaan Lead Auditor menegaskan rencana audit, ruang lingkup, kerahasiaan, metode sampel, dan klasifikasi ketidaksesuaian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0045 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: During a Stage 2 interview, a network manager refuses to display live firewall rulebases or change logs, claiming external auditors cannot be trusted with sensitive IP addresses. How should the Lead Auditor handle this impasse?
- **ID Stem**: Dalam wawancara Tahap 2, manajer jaringan menolak memperlihatkan daftar aturan firewall atau log perubahan secara langsung dengan alasan auditor eksternal tidak boleh melihat alamat IP sensitif. Bagaimana Lead Auditor menangani kebuntuan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: Assessment, Authorization, and Monitoring — Assessor Access & Objectivity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cancel the entire audit immediately and walk out without speaking to the CISO. | **ID:** Membatalkan seluruh audit seketika dan pergi tanpa berbicara dengan CISO.
  - _Rationale EN_: Abrupt walkouts skip constructive escalation through the client’s management representative.
  - _Rationale ID_: Meninggalkan lokasi seketika mengabaikan jalur eskalasi ke wakil manajemen klien.
- [KEY] `opt_1`: **EN:** Reiterate NDA protections, offer shoulder-surf viewing, or record an evidence limitation. | **ID:** Tegaskan perlindungan NDA, tawarkan peninjauan bersama di layar, atau catat keterbatasan bukti.
  - _Rationale EN_: Correct: Professional escalation, confidentiality reassurance, and documenting unverified controls protect audit integrity.
  - _Rationale ID_: Benar: Penegasan NDA, peninjauan layar terpandu, atau pencatatan keterbatasan bukti menjaga integritas audit.
- [   ] `opt_2`: **EN:** Guess that the firewall rules are compliant based on the manager’s confident tone. | **ID:** Menebak bahwa aturan firewall sudah patuh berdasarkan nada bicara manajer yang meyakinkan.
  - _Rationale EN_: Auditors never mark controls compliant without objective evidence.
  - _Rationale ID_: Auditor tidak pernah menyatakan kepatuhan tanpa bukti objektif.
- [   ] `opt_3`: **EN:** Secretly plug a personal USB drive into the manager’s laptop to copy firewall configs. | **ID:** Diam-diam mencolokkan USB pribadi ke laptop manajer untuk menyalin konfigurasi firewall.
  - _Rationale EN_: Covert data extraction violates audit ethics and security rules.
  - _Rationale ID_: Pengambilan data diam-diam melanggar etika audit dan keamanan sistem.

- **Explanation (EN)**: When evidence access is restricted, Lead Auditors reassure confidentiality, propose controlled viewing (e.g., screen-share without export), and escalate unresolved refusals to management.
- **Explanation (ID)**: Bila akses bukti dibatasi, Lead Auditor menegaskan kerahasiaan, menawarkan peninjauan layar terkendali, dan mengeskalasi penolakan ke manajemen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0046 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: Following a Major Nonconformity for missing quarterly privileged-access reviews, the client submits a root-cause memo and a new calendar invite for next quarter. Can the Lead Auditor close the Major Nonconformity based on these two items?
- **ID Stem**: Menyusul Ketidaksesuaian Mayor akibat tidak adanya tinjauan akses istimewa triwulanan, klien menyerahkan memo akar penyebab dan undangan kalender baru untuk kuartal depan. Dapatkah Lead Auditor menutup Ketidaksesuaian Mayor hanya dengan dua bukti tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Assurance Follow-Up & Effectiveness Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Yes; Major Nonconformities automatically expire after 30 days regardless of evidence. | **ID:** Ya; Ketidaksesuaian Mayor otomatis gugur setelah 30 hari tanpa memandang bukti.
  - _Rationale EN_: Unresolved Major NCs lead to certification denial or suspension, never automatic expiry.
  - _Rationale ID_: NC Mayor yang tidak terselesaikan berujung penolakan atau pembekuan sertifikat.
- [   ] `opt_1`: **EN:** Only if the calendar invite includes the external Lead Auditor as an optional attendee. | **ID:** Hanya jika undangan kalender menyertakan Lead Auditor eksternal sebagai peserta opsional.
  - _Rationale EN_: Adding the auditor to an internal invite does not prove control execution.
  - _Rationale ID_: Mengundang auditor tidak membuktikan pelaksanaan tinjauan akses.
- [KEY] `opt_2`: **EN:** No; closure requires objective evidence of an executed review and verified workflow. | **ID:** Tidak; penutupan menuntut bukti objektif pelaksanaan tinjauan dan alur kerja terverifikasi.
  - _Rationale EN_: Correct: Major NCs cannot close on future calendar invites; actual execution and effectiveness evidence is mandatory.
  - _Rationale ID_: Benar: NC Mayor tidak bisa ditutup dengan rencana masa depan; bukti eksekusi nyata dan efektivitasnya wajib ada.
- [   ] `opt_3`: **EN:** Yes; a calendar invite proves management intends to perform reviews later. | **ID:** Ya; undangan kalender membuktikan manajemen berniat melakukan tinjauan nanti.
  - _Rationale EN_: Intent does not verify that the corrective action works effectively.
  - _Rationale ID_: Niat masa depan tidak membuktikan tindakan korektif berjalan efektif.

- **Explanation (EN)**: Closing a Major Nonconformity requires verifying both root-cause remediation and objective evidence that the corrected control operates effectively.
- **Explanation (ID)**: Penutupan Ketidaksesuaian Mayor menuntut verifikasi perbaikan akar penyebab serta bukti objektif bahwa kontrol berjalan efektif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0047 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Inspecting an ISMS metrics dashboard, a Lead Auditor sees "Phishing Resilience: 94%" but nobody can explain how the percentage is calculated, which tool supplies the data, or who reviews it. What is the deficiency?
- **ID Stem**: Saat memeriksa dasbor metrik ISMS, Lead Auditor melihat "Ketahanan Phishing: 94%" namun tidak ada yang bisa menjelaskan rumus perhitungannya, alat sumber datanya, maupun siapa yang meninjaunya. Apa kekurangannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Performance Measurement & Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A 94% score is invalid because ISMS metrics must always equal 100%. | **ID:** Skor 94% tidak sah karena metrik ISMS wajib selalu bernilai 100%.
  - _Rationale EN_: Realistic metrics naturally fall below 100%; the flaw is undocumented measurement methodology.
  - _Rationale ID_: Metrik realistis wajar di bawah 100%; masalahnya adalah ketiadaan definisi metode ukur.
- [   ] `opt_1`: **EN:** Phishing metrics should never be shown to top management during reviews. | **ID:** Metrik phishing tidak boleh diperlihatkan kepada manajemen puncak saat tinjauan.
  - _Rationale EN_: Security awareness metrics are valuable management review inputs when properly defined.
  - _Rationale ID_: Metrik kesadaran keamanan justru berguna bagi tinjauan manajemen bila didefinisikan jelas.
- [   ] `opt_2`: **EN:** Metrics dashboards must be printed on paper rather than displayed digitally. | **ID:** Dasbor metrik wajib dicetak di atas kertas alih-alih ditampilkan secara digital.
  - _Rationale EN_: Digital dashboards are ideal; undocumented formulas are the gap.
  - _Rationale ID_: Dasbor digital sudah tepat; kekurangannya adalah rumus pengukuran yang tidak terdokumentasi.
- [KEY] `opt_3`: **EN:** Measurement methodology, data sources, frequency, and analysis ownership are undefined. | **ID:** Metodologi pengukuran, sumber data, frekuensi, dan pemilik analisis belum ditetapkan.
  - _Rationale EN_: Correct: Reliable performance evaluation requires documented methods so metrics yield valid, repeatable insights.
  - _Rationale ID_: Benar: Evaluasi kinerja yang andal menuntut metode terdefinisi agar metrik konsisten dan dapat dipercaya.

- **Explanation (EN)**: An ISMS must determine what needs to be monitored and measured, the methods for valid results, when measurement/analysis occurs, and who is accountable.
- **Explanation (ID)**: ISMS wajib menetapkan apa yang diukur, metode pengukuran yang sahih, jadwal analisis, dan penanggung jawabnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0048 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: Auditing a regional e-commerce company, the Lead Auditor finds its Legal & Regulatory Register was last updated four years ago and omits newly enacted national personal data protection obligations. What is the audit finding?
- **ID Stem**: Saat mengaudit perusahaan e-commerce regional, Lead Auditor mendapati Daftar Hukum & Regulasi terakhir diperbarui empat tahun lalu dan belum mencantumkan kewajiban perlindungan data pribadi nasional yang baru berlaku. Apa temuan auditnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern — Legal, Regulatory, and Contractual Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Nonconformity in tracking applicable legal requirements and evaluating ongoing compliance. | **ID:** Ketidaksesuaian dalam melacak persyaratan hukum yang berlaku dan mengevaluasi kepatuhannya.
  - _Rationale EN_: Correct: Outdated legal registers leave the organization blind to mandatory breach-notification and privacy duties.
  - _Rationale ID_: Benar: Daftar hukum yang usang membuat organisasi lalai terhadap kewajiban privasi dan pelaporan insiden.
- [   ] `opt_1`: **EN:** Compliant because external certification auditors are responsible for updating client legal registers. | **ID:** Patuh karena auditor sertifikasi eksternal bertugas memperbarui daftar hukum milik klien.
  - _Rationale EN_: The organization owns its legal compliance register, not the external auditor.
  - _Rationale ID_: Organisasi sendirilah yang bertanggung jawab memperbarui daftar kepatuhan hukumnya.
- [   ] `opt_2`: **EN:** Acceptable since e-commerce platforms are exempt from national privacy statutes. | **ID:** Dapat diterima karena platform e-commerce bebas dari undang-undang privasi nasional.
  - _Rationale EN_: E-commerce firms processing customer PII are prime subjects of data protection laws.
  - _Rationale ID_: Perusahaan e-commerce yang memproses data pribadi pelanggan wajib tunduk pada hukum privasi.
- [   ] `opt_3`: **EN:** Minor editorial preference with zero impact on ISMS risk or controls. | **ID:** Preferensi editorial kecil tanpa dampak terhadap risiko maupun kontrol ISMS.
  - _Rationale EN_: Missing statutory obligations directly distorts risk assessment and control selection.
  - _Rationale ID_: Mengabaikan kewajiban undang-undang langsung memengaruhi penilaian risiko dan pemilihan kontrol.

- **Explanation (EN)**: An ISMS requires identifying, documenting, and periodically reviewing applicable legal, regulatory, and contractual requirements to ensure continuous compliance.
- **Explanation (ID)**: ISMS mewajibkan identifikasi, dokumentasi, dan peninjauan berkala atas persyaratan hukum, regulasi, dan kontrak yang berlaku.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0049 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: At a Year 1 surveillance audit, the Lead Auditor learns the certified organization migrated its entire production workload from an on-premises server room to a public cloud six months ago without updating its risk register or SoA. What is required?
- **ID Stem**: Pada audit surveilans Tahun ke-1, Lead Auditor mengetahui organisasi tersertifikasi memindahkan seluruh beban kerja produksi dari ruang server lokal ke cloud publik enam bulan lalu tanpa memperbarui daftar risiko maupun SoA. Apa yang diperlukan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Risk Assessment — Triggering Reviews on Major Change | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Immediately destroy the existing on-premises risk archive so only cloud notes remain. | **ID:** Segera musnahkan seluruh arsip risiko lokal agar hanya catatan cloud yang tersisa.
  - _Rationale EN_: Historical risk records must be retained per document control rules while adding cloud updates.
  - _Rationale ID_: Catatan risiko historis tetap disimpan sesuai aturan retensi sembari menambahkan pembaruan cloud.
- [KEY] `opt_1`: **EN:** Conduct a targeted risk reassessment, update the SoA, and review scope impacts. | **ID:** Lakukan penilaian ulang risiko terarah, perbarui SoA, dan tinjau dampak ruang lingkup.
  - _Rationale EN_: Correct: Major architectural shifts introduce new shared-responsibility and supplier risks that must be reflected in the ISMS.
  - _Rationale ID_: Benar: Perpindahan arsitektur besar memunculkan risiko pemasok dan tanggung jawab bersama baru yang wajib dicatat.
- [   ] `opt_2`: **EN:** Wait until Year 3 recertification to report it. | **ID:** Menunggu hingga audit resertifikasi Tahun ke-3 sebelum menyebutkan migrasi cloud.
  - _Rationale EN_: Deferring major risk changes for two years leaves cloud exposures unmanaged.
  - _Rationale ID_: Menunda peninjauan perubahan besar selama dua tahun membiarkan risiko cloud tidak terkendali.
- [   ] `opt_3`: **EN:** Assume all on-premises physical controls automatically apply to public cloud APIs. | **ID:** Menganggap seluruh kontrol fisik lokal otomatis berlaku untuk API cloud publik.
  - _Rationale EN_: Cloud environments require distinct IAM, API, and vendor-assurance controls.
  - _Rationale ID_: Lingkungan cloud membutuhkan kontrol IAM, API, dan asurans vendor yang berbeda.

- **Explanation (EN)**: Planned or major changes—such as cloud migration, acquisitions, or new facilities—trigger risk reassessments, SoA updates, and communication with the certification body.
- **Explanation (ID)**: Perubahan besar seperti migrasi cloud memicu penilaian ulang risiko, pembaruan SoA, dan pemberitahuan kepada lembaga sertifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## ISO-27001-LA-0050 — secops_testing | L4 (Evaluate / quantitative)

- **EN Stem**: Testing 25 randomly sampled production change tickets against a 4.0% tolerable deviation threshold, a Lead Auditor finds 3 changes deployed without documented peer approval. What is the observed deviation rate and appropriate audit response?
- **ID Stem**: Saat menguji 25 tiket perubahan produksi acak terhadap ambang penyimpangan toleransi 4,0%, Lead Auditor menemukan 3 perubahan diterapkan tanpa persetujuan sejawat terdokumentasi. Berapa tingkat penyimpangan dan respons audit yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-ISO-31000-2018` — ISO 31000:2018 Risk Management Guidelines & COSO ERM / IIA Three Lines Model (Section: Audit Sampling — Evaluating Deviation Rates | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 3.0% observed deviation rate; remain within the 4.0% tolerable threshold. | **ID:** Tingkat penyimpangan 3,0%; masih berada di bawah batas toleransi 4,0%.
  - _Rationale EN_: 3 items out of 25 is 12.0%, not 3.0%.
  - _Rationale ID_: 3 item dari 25 adalah 12,0%, bukan 3,0%.
- [   ] `opt_1`: **EN:** 75.0% observed deviation rate; recommend immediate suspension of all IT operations. | **ID:** Tingkat penyimpangan 75,0%; rekomendasikan penghentian seluruh operasi TI seketika.
  - _Rationale EN_: 3 / 25 is 12.0%, not 75.0%.
  - _Rationale ID_: 3 / 25 adalah 12,0%, bukan 75,0%.
- [KEY] `opt_2`: **EN:** 12.0% observed deviation rate; expand sample or raise a nonconformity as 4.0% is breached. | **ID:** Tingkat penyimpangan 12,0%; perluas sampel atau terbitkan ketidaksesuaian karena melewati 4,0%.
  - _Rationale EN_: Correct: 3 / 25 = 12.0%, exceeding the 4.0% threshold and indicating systemic change-control weakness.
  - _Rationale ID_: Benar: 3 / 25 = 12,0%, melampaui batas 4,0% sehingga menandakan kelemahan kontrol perubahan.
- [   ] `opt_3`: **EN:** 0.6% observed deviation rate; close the test as fully compliant. | **ID:** Tingkat penyimpangan 0,6%; tutup pengujian sebagai patuh sepenuhnya.
  - _Rationale EN_: Dividing 3 by 500 total population treats unsampled tickets as zero-defect.
  - _Rationale ID_: Membagi 3 dengan populasi 500 mengasumsikan seluruh tiket lain bebas cacat.

- **Explanation (EN)**: Dividing 3 nonconforming tickets by 25 sampled items yields a 12.0% deviation rate—triple the 4.0% threshold—requiring expanded testing or a formal nonconformity finding.
- **Explanation (ID)**: Membagi 3 tiket menyimpang dengan 25 sampel menghasilkan tingkat penyimpangan 12,0%—tiga kali batas 4,0%—sehingga memerlukan perluasan sampel atau temuan ketidaksesuaian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

