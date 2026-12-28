# SME Offline Review Sheet — GOOGLE-CYBERSEC (v1.5.0)

- **Generated**: `2026-12-28T22:20:52.825Z`
- **Package Version**: `v1.5.0`
- **Package SHA-256**: `8ebc05b8d4b6728d0b088d4bc8fca271644d13dbc68932b54d0e04cd7756a454`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## GOOGLE-CYBERSEC-0001 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: A startup CISO establishes cybersecurity roles, risk appetite thresholds, and vendor oversight policies before selecting technical tools. Which NIST CSF 2.0 function directly covers these oversight activities?
- **ID Stem**: Seorang CISO startup menetapkan peran keamanan siber, ambang selera risiko, dan kebijakan pengawasan vendor sebelum memilih alat teknis. Fungsi NIST CSF 2.0 mana yang secara langsung mencakup aktivitas ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern (GV) — Organizational Context & Risk Management Strategy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Protect (PR), which solely configures endpoint antivirus and firewall ACLs. | **ID:** Protect (PR), yang hanya mengonfigurasi antivirus endpoint dan ACL firewall.
  - _Rationale EN_: Protect implements safeguards rather than setting enterprise risk appetite.
  - _Rationale ID_: Protect menerapkan pengamanan teknis, bukan menetapkan selera risiko perusahaan.
- [KEY] `opt_1`: **EN:** Govern (GV), which sets risk strategy, policies, and accountability across all functions. | **ID:** Govern (GV), yang menetapkan strategi risiko, kebijakan, dan akuntabilitas di seluruh fungsi.
  - _Rationale EN_: Correct: Govern (GV) in NIST CSF 2.0 establishes organizational context, risk strategy, roles, and oversight.
  - _Rationale ID_: Benar: Govern (GV) dalam NIST CSF 2.0 menetapkan konteks organisasi, strategi risiko, peran, dan pengawasan.
- [   ] `opt_2`: **EN:** Detect (DE), which focuses strictly on tuning SIEM rules and network sensors. | **ID:** Detect (DE), yang berfokus khusus pada penyetelan aturan SIEM dan sensor jaringan.
  - _Rationale EN_: Detect covers timely discovery of cybersecurity events, not executive policy governance.
  - _Rationale ID_: Detect mencakup penemuan dini insiden siber, bukan tata kelola kebijakan eksekutif.
- [   ] `opt_3`: **EN:** Recover (RC), which restores backups and communications after an outage. | **ID:** Recover (RC), yang memulihkan cadangan dan komunikasi setelah gangguan.
  - _Rationale EN_: Recover addresses post-incident restoration, not upfront governance.
  - _Rationale ID_: Recover menangani pemulihan pasca-insiden, bukan tata kelola awal.

- **Explanation (EN)**: NIST CSF 2.0 elevated Govern (GV) to a sixth core function guiding how organizations prioritize and oversee Identify, Protect, Detect, Respond, and Recover.
- **Explanation (ID)**: NIST CSF 2.0 mengangkat Govern (GV) sebagai fungsi inti keenam yang mengarahkan prioritas dan pengawasan atas Identify, Protect, Detect, Respond, dan Recover.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0002 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: Using a 1–5 risk matrix where Risk = Likelihood x Impact, an unpatched web portal scores Likelihood 4 and Impact 5, while an internal printer scores Likelihood 5 and Impact 2. What is the difference in their risk scores?
- **ID Stem**: Menggunakan matriks risiko 1–5 dengan Risk = Likelihood x Impact, portal web yang belum ditambal bernilai Likelihood 4 dan Impact 5, sedangkan printer internal bernilai Likelihood 5 dan Impact 2. Berapa selisih skor risikonya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Identify (ID.RA) — Risk Assessment Scoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 5 points higher for the internal printer (15 vs. 10). | **ID:** 5 poin lebih tinggi untuk printer internal (15 vs. 10).
  - _Rationale EN_: The printer score is 5 * 2 = 10, which is lower than the web portal.
  - _Rationale ID_: Skor printer adalah 5 * 2 = 10, lebih rendah daripada portal web.
- [   ] `opt_1`: **EN:** 20 points higher for the web portal (25 vs. 5). | **ID:** 20 poin lebih tinggi untuk portal web (25 vs. 5).
  - _Rationale EN_: 25 vs. 5 miscalculates both 4 * 5 and 5 * 2.
  - _Rationale ID_: 25 vs. 5 salah menghitung baik 4 * 5 maupun 5 * 2.
- [KEY] `opt_2`: **EN:** 10 points higher for the web portal (20 vs. 10). | **ID:** 10 poin lebih tinggi untuk portal web (20 vs. 10).
  - _Rationale EN_: Correct: Web portal = 4 * 5 = 20; Printer = 5 * 2 = 10; Difference = 20 - 10 = 10.
  - _Rationale ID_: Benar: Portal web = 4 * 5 = 20; Printer = 5 * 2 = 10; Selisih = 20 - 10 = 10.
- [   ] `opt_3`: **EN:** 2 points higher for the web portal (9 vs. 7). | **ID:** 2 poin lebih tinggi untuk portal web (9 vs. 7).
  - _Rationale EN_: Adding Likelihood + Impact instead of multiplying produces 9 vs. 7.
  - _Rationale ID_: Menjumlahkan Likelihood + Impact alih-alih mengalikan menghasilkan 9 vs. 7.

- **Explanation (EN)**: Multiplying Likelihood by Impact highlights that high-impact internet-facing assets outrank frequent low-impact findings.
- **Explanation (ID)**: Mengalikan Likelihood dengan Impact menegaskan bahwa aset publik berdampak tinggi lebih prioritas daripada temuan sering berdampak kecil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0003 — governance_risk | L1 (Remember / conceptual)

- **EN Stem**: An entry-level SOC analyst is organizing an incident response runbook according to NIST SP 800-61 Rev. 2. Which sequence accurately orders the four lifecycle phases?
- **ID Stem**: Analis SOC tingkat pemula menyusun runbook respons insiden sesuai NIST SP 800-61 Rev. 2. Urutan mana yang tepat menggambarkan keempat fase siklus hidup tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3 — Handling an Incident | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Containment & Recovery; Preparation; Detection & Analysis; External Disclosure. | **ID:** Kontainmen & Pemulihan; Persiapan; Deteksi & Analisis; Pengungkapan Eksternal.
  - _Rationale EN_: Preparation must precede detection and containment.
  - _Rationale ID_: Persiapan harus mendahului deteksi dan kontainmen.
- [   ] `opt_1`: **EN:** Detection & Analysis; Post-Incident Activity; Preparation; Eradication. | **ID:** Deteksi & Analisis; Aktivitas Pasca-Insiden; Persiapan; Pemberantasan.
  - _Rationale EN_: Post-Incident Activity occurs after containment, eradication, and recovery.
  - _Rationale ID_: Aktivitas Pasca-Insiden dilakukan setelah kontainmen, pemberantasan, dan pemulihan.
- [   ] `opt_2`: **EN:** Eradication; Detection & Analysis; Backup Restoration; Preparation. | **ID:** Pemberantasan; Deteksi & Analisis; Pemulihan Cadangan; Persiapan.
  - _Rationale EN_: You cannot eradicate threats before preparing and detecting them.
  - _Rationale ID_: Ancaman tidak dapat diberantas sebelum persiapan dan deteksi dilakukan.
- [KEY] `opt_3`: **EN:** Preparation; Detection & Analysis; Containment, Eradication & Recovery; Post-Incident Activity. | **ID:** Persiapan; Deteksi & Analisis; Kontainmen, Pemberantasan & Pemulihan; Aktivitas Pasca-Insiden.
  - _Rationale EN_: Correct: These are the four sequential phases of NIST SP 800-61 Rev. 2.
  - _Rationale ID_: Benar: Itulah empat fase berurutan dalam NIST SP 800-61 Rev. 2.

- **Explanation (EN)**: NIST SP 800-61 Rev. 2 structures incident response into Preparation, Detection & Analysis, Containment/Eradication/Recovery, and Post-Incident Activity.
- **Explanation (ID)**: NIST SP 800-61 Rev. 2 menyusun respons insiden ke dalam Persiapan, Deteksi & Analisis, Kontainmen/Pemberantasan/Pemulihan, dan Aktivitas Pasca-Insiden.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0004 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: A junior analyst wants exact step-by-step instructions for triaging a reported phishing email, including header checks and sandbox submission. Which document provides this operational detail?
- **ID Stem**: Analis junior membutuhkan instruksi langkah demi langkah untuk triase email phishing yang dilaporkan, termasuk cek header dan pengiriman ke sandbox. Dokumen mana yang memuat detail operasional ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 2.3.2 — Incident Response Policies, Plans, and Procedures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** The SOC phishing incident response playbook or standard operating procedure. | **ID:** Playbook respons insiden phishing SOC atau prosedur operasi standar (SOP).
  - _Rationale EN_: Correct: Playbooks and SOPs provide repeatable, step-by-step tactical actions for analysts.
  - _Rationale ID_: Benar: Playbook dan SOP menyediakan langkah taktis berulang bagi analis.
- [   ] `opt_1`: **EN:** The enterprise Acceptable Use Policy (AUP) signed during HR onboarding. | **ID:** Kebijakan Penggunaan yang Dapat Diterima (AUP) yang ditandatangani saat orientasi SDM.
  - _Rationale EN_: An AUP defines employee rules, not step-by-step SOC triage workflows.
  - _Rationale ID_: AUP mengatur perilaku karyawan, bukan alur kerja triase teknis SOC.
- [   ] `opt_2`: **EN:** The annual board-level Cybersecurity Risk Appetite Charter. | **ID:** Piagam Selera Risiko Keamanan Siber tahunan tingkat dewan direksi.
  - _Rationale EN_: A risk charter sets strategic thresholds rather than SOC header-inspection steps.
  - _Rationale ID_: Piagam risiko menetapkan ambang strategis, bukan langkah pemeriksaan header email.
- [   ] `opt_3`: **EN:** The vendor’s public Privacy Notice on the corporate marketing website. | **ID:** Pemberitahuan Privasi publik vendor di situs web pemasaran perusahaan.
  - _Rationale EN_: A public privacy notice explains data collection to customers, not SOC procedures.
  - _Rationale ID_: Pemberitahuan privasi menjelaskan pengumpulan data kepada pelanggan, bukan prosedur SOC.

- **Explanation (EN)**: Playbooks translate high-level security policies into concrete, consistent actions that junior analysts can execute under time pressure.
- **Explanation (ID)**: Playbook menerjemahkan kebijakan keamanan tingkat tinggi menjadi tindakan konkret dan konsisten yang dapat dijalankan analis junior di bawah tekanan waktu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0005 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: An analyst investigates a suspicious email attachment (`invoice_patient.pdf`) that appears to contain real customer health records. Which action follows proper data-handling governance?
- **ID Stem**: Analis menyelidiki lampiran email mencurigakan (`invoice_patient.pdf`) yang tampak memuat rekam medis pelanggan asli. Tindakan mana yang sesuai tata kelola penanganan data?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: MP-2 Media Access & SI-3 Malicious Code Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Post the document’s full text in a public cybersecurity Discord for help. | **ID:** Unggah isi lengkap dokumen ke Discord keamanan siber publik untuk meminta bantuan.
  - _Rationale EN_: Sharing customer records in public forums violates confidentiality.
  - _Rationale ID_: Membagikan data pelanggan di forum publik melanggar kerahasiaan.
- [KEY] `opt_1`: **EN:** Analyze it inside an isolated internal sandbox without uploading to public tools. | **ID:** Analisis di dalam sandbox internal terisolasi tanpa mengunggahnya ke alat publik.
  - _Rationale EN_: Correct: Public sandboxes expose uploaded files to external researchers and violate privacy rules.
  - _Rationale ID_: Benar: Sandbox publik memaparkan berkas unggahan ke pihak luar dan melanggar aturan privasi.
- [   ] `opt_2`: **EN:** Upload the unredacted PDF to a free public online malware scanner. | **ID:** Unggah PDF tanpa sensor ke pemindai malware daring publik gratis.
  - _Rationale EN_: Uploading unredacted health records to public scanners causes an unauthorized data disclosure.
  - _Rationale ID_: Mengunggah rekam medis tanpa sensor ke pemindai publik menyebabkan kebocoran data.
- [   ] `opt_3`: **EN:** Forward the file to personal webmail so it can be opened on a home tablet. | **ID:** Teruskan berkas ke email pribadi agar dapat dibuka di tablet rumah.
  - _Rationale EN_: Moving sensitive attachments to personal devices risks both malware infection and data loss.
  - _Rationale ID_: Memindahkan lampiran sensitif ke perangkat pribadi berisiko infeksi malware dan kebocoran data.

- **Explanation (EN)**: Submitting only file hashes (SHA-256) publicly and keeping sensitive payloads inside private sandboxes protects Regulated/PII data.
- **Explanation (ID)**: Mengirimkan hash berkas (SHA-256) secara publik dan menahan payload sensitif di sandbox privat melindungi data PII yang diatur regulasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0006 — governance_risk | L1 (Understand / situational_judgment)

- **EN Stem**: An employee reports a phone call from someone claiming to be the IT Helpdesk asking them to approve an urgent MFA push to "prevent payroll lock." What should the employee and SOC do?
- **ID Stem**: Karyawan melapor ditelepon seseorang yang mengaku dari Helpdesk TI dan meminta menyetujui push MFA mendesak agar "gaji tidak terkunci." Apa yang harus dilakukan karyawan dan SOC?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AT-2 Literacy Training and Awareness | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Read the 6-digit SMS code aloud after asking the caller for their first name. | **ID:** Bacakan kode SMS 6 digit setelah menanyakan nama depan penelepon tersebut.
  - _Rationale EN_: Knowing a first name does not authenticate a caller; legitimate IT never asks for MFA codes.
  - _Rationale ID_: Menyebut nama depan tidak memverifikasi penelepon; TI resmi tidak pernah meminta kode MFA.
- [   ] `opt_1`: **EN:** Disable MFA on the employee’s account for 24 hours to stop the pop-ups. | **ID:** Nonaktifkan MFA pada akun karyawan selama 24 jam agar notifikasi berhenti.
  - _Rationale EN_: Disabling MFA removes the last barrier protecting the compromised password.
  - _Rationale ID_: Menonaktifkan MFA menghapus penghalang terakhir yang melindungi kata sandi terpapar.
- [KEY] `opt_2`: **EN:** Deny the MFA prompt, hang up, report vishing, and reset the compromised password. | **ID:** Tolak prompt MFA, tutup telepon, laporkan vishing, dan reset kata sandi yang terpapar.
  - _Rationale EN_: Correct: The attacker already has the password to trigger an MFA prompt; denying MFA and resetting credentials stops takeover.
  - _Rationale ID_: Benar: Penyerang sudah memiliki kata sandi sehingga memicu MFA; menolak MFA dan mereset sandi mencegah pengambilalihan.
- [   ] `opt_3`: **EN:** Approve the MFA prompt once so the IT caller can finish payroll maintenance. | **ID:** Setujui prompt MFA sekali saja agar penelepon TI dapat menyelesaikan pemeliharaan gaji.
  - _Rationale EN_: Approving an unsolicited MFA prompt grants the attacker immediate account access.
  - _Rationale ID_: Menyetujui prompt MFA tak diminta memberi penyerang akses langsung ke akun.

- **Explanation (EN)**: Unsolicited MFA prompts mean the password is already compromised; users must deny the prompt, verify via official channels, and rotate credentials.
- **Explanation (ID)**: Prompt MFA tak diminta menandakan kata sandi sudah bocor; pengguna wajib menolak prompt, memverifikasi lewat jalur resmi, dan mengganti kredensial.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0007 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: A SOC SLA requires P1 malware alerts to be contained within 60 minutes of alert creation. An alert fires at 14:15 UTC, triage begins at 14:27 UTC, and host isolation completes at 15:05 UTC. By how many minutes did the SOC beat or miss the SLA?
- **ID Stem**: SLA SOC mewajibkan peringatan malware P1 dikontainmen dalam 60 menit sejak peringatan dibuat. Peringatan muncul pukul 14:15 UTC, triase dimulai 14:27 UTC, dan isolasi host selesai 15:05 UTC. Berapa menit selisih SOC terhadap SLA?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.2.6 — Incident Prioritization & Response Targets | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Missed the 60-minute SLA by 10 minutes (70 minutes elapsed). | **ID:** Melewati batas SLA 60 menit sebesar 10 menit (durasi 70 menit).
  - _Rationale EN_: 14:15 to 15:05 is 50 minutes, not 70 minutes.
  - _Rationale ID_: Dari 14:15 ke 15:05 adalah 50 menit, bukan 70 menit.
- [   ] `opt_1`: **EN:** Beat the 60-minute SLA by 22 minutes (38 minutes elapsed). | **ID:** Lebih cepat 22 menit dari SLA 60 menit (durasi 38 menit).
  - _Rationale EN_: 38 minutes measures from triage start (14:27), whereas the SLA starts at alert creation (14:15).
  - _Rationale ID_: 38 menit dihitung sejak mulai triase (14:27), padahal SLA dihitung sejak peringatan dibuat (14:15).
- [   ] `opt_2`: **EN:** Beat the 60-minute SLA by 48 minutes (12 minutes elapsed). | **ID:** Lebih cepat 48 menit dari SLA 60 menit (durasi 12 menit).
  - _Rationale EN_: 12 minutes is only the queue wait time before triage started.
  - _Rationale ID_: 12 menit hanyalah waktu tunggu antrean sebelum triase dimulai.
- [KEY] `opt_3`: **EN:** Beat the 60-minute SLA by 10 minutes (50 minutes elapsed). | **ID:** Melampaui target SLA 60 menit lebih cepat 10 menit (durasi 50 menit).
  - _Rationale EN_: Correct: 15:05 - 14:15 = 50 minutes total; 60 - 50 = 10 minutes under SLA.
  - _Rationale ID_: Benar: 15:05 - 14:15 = 50 menit total; 60 - 50 = 10 menit lebih cepat dari SLA.

- **Explanation (EN)**: Tracking both queue-pickup delay (12 min) and containment duration (50 min total) helps SOC teams meet P1 SLAs reliably.
- **Explanation (ID)**: Melacak jeda antrean (12 menit) dan total durasi kontainmen (50 menit) membantu tim SOC memenuhi SLA P1 secara konsisten.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0008 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: An alert triggers for internal IP `10.20.4.18`, but the SOC cannot tell whether it is a guest printer or a payroll database because the asset inventory is outdated. Which risk does this create?
- **ID Stem**: Peringatan muncul untuk IP internal `10.20.4.18`, namun SOC tidak tahu apakah itu printer tamu atau basis data gaji karena inventaris aset usang. Risiko apa yang timbul?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Identify (ID.AM) — Asset Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Analysts cannot prioritize business impact or locate the system owner during triage. | **ID:** Analis tidak dapat memprioritaskan dampak bisnis atau menghubungi pemilik sistem saat triase.
  - _Rationale EN_: Correct: Without accurate asset context (owner, function, criticality), triage slows and critical hosts may be misclassified.
  - _Rationale ID_: Benar: Tanpa konteks aset yang akurat (pemilik, fungsi, kekritisan), triase melambat dan host kritis bisa salah diprioritaskan.
- [   ] `opt_1`: **EN:** DHCP servers will stop assigning IPv4 addresses across the subnet. | **ID:** Server DHCP akan berhenti memberikan alamat IPv4 di seluruh subnet.
  - _Rationale EN_: An outdated CMDB does not halt DHCP lease allocation.
  - _Rationale ID_: CMDB yang usang tidak menghentikan pemberian sewa DHCP.
- [   ] `opt_2`: **EN:** TLS certificates on the corporate website will immediately become untrusted. | **ID:** Sertifikat TLS pada situs web perusahaan akan langsung menjadi tidak tepercaya.
  - _Rationale EN_: CMDB accuracy does not invalidate public X.509 certificates.
  - _Rationale ID_: Akurasi CMDB tidak membatalkan keabsahan sertifikat X.509 publik.
- [   ] `opt_3`: **EN:** Linux file permissions on the SIEM server will reset to world-writable. | **ID:** Izin berkas Linux di server SIEM akan kembali menjadi dapat ditulis semua orang.
  - _Rationale EN_: Asset inventory gaps do not alter POSIX filesystem permissions.
  - _Rationale ID_: Celah inventaris aset tidak mengubah izin sistem berkas POSIX.

- **Explanation (EN)**: NIST CSF 2.0 ID.AM establishes asset inventories as the foundation of security: you cannot protect or triage what you cannot identify.
- **Explanation (ID)**: NIST CSF 2.0 ID.AM menetapkan inventaris aset sebagai fondasi keamanan: Anda tidak dapat melindungi atau menriase aset yang tidak dikenali.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0009 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: A small business stores its only nightly backup on a network share mapped as `Z:\` on production servers. Why does this fail ransomware resilience best practices?
- **ID Stem**: Sebuah usaha kecil menyimpan satu-satunya cadangan malam hari pada folder jaringan yang dipetakan sebagai `Z:\` di server produksi. Mengapa hal ini gagal memenuhi praktik ketahanan ransomware?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Recover (RC.RP) — Incident Recovery Plan Execution | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Windows servers require backups to be stored unencrypted on public cloud buckets. | **ID:** Server Windows mewajibkan cadangan disimpan tanpa enkripsi di bucket cloud publik.
  - _Rationale EN_: Backups should be encrypted and private, never public.
  - _Rationale ID_: Cadangan harus terenkripsi dan privat, tidak pernah publik.
- [KEY] `opt_1`: **EN:** Ransomware on production servers can encrypt the mounted share; offline or immutable copies are needed. | **ID:** Ransomware di server produksi dapat mengenkripsi folder terpasang; diperlukan salinan luring atau imutabel.
  - _Rationale EN_: Correct: Following the 3-2-1 rule with an offline or immutable offsite copy prevents ransomware from wiping backups.
  - _Rationale ID_: Benar: Mengikuti aturan 3-2-1 dengan salinan luring atau imutabel di luar lokasi mencegah ransomware merusak cadangan.
- [   ] `opt_2`: **EN:** Mapped network drives cannot store files larger than 4 GB on NTFS volumes. | **ID:** Drive jaringan terpetakan tidak dapat menyimpan berkas lebih dari 4 GB pada volume NTFS.
  - _Rationale EN_: NTFS and SMB support multi-terabyte files; the flaw is ransomware reachability.
  - _Rationale ID_: NTFS dan SMB mendukung berkas multi-terabyte; masalahnya adalah keterjangkauan ransomware.
- [   ] `opt_3`: **EN:** Nightly backups should only be taken once per quarter to save electricity. | **ID:** Cadangan malam hari sebaiknya hanya dilakukan sekali per kuartal untuk menghemat listrik.
  - _Rationale EN_: Quarterly backups create massive data-loss windows (high RPO).
  - _Rationale ID_: Cadangan kuartalan menciptakan celah kehilangan data (RPO) yang sangat besar.

- **Explanation (EN)**: Under NIST CSF Recover (RC.RP), maintaining isolated, immutable, and tested backups (3-2-1) guarantees recovery even if production shares are encrypted.
- **Explanation (ID)**: Dalam NIST CSF Recover (RC.RP), memelihara cadangan terisolasi, imutabel, dan teruji (3-2-1) menjamin pemulihan meski folder produksi terenkripsi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0010 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: An audit reveals a single developer can write payment-processing code, approve their own pull request, and push directly to production. Which control directly addresses this risk?
- **ID Stem**: Audit mengungkap satu pengembang dapat menulis kode pembayaran, menyetujui pull request miliknya sendiri, dan langsung merilis ke produksi. Kontrol mana yang langsung mengatasi risiko ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-5 Separation of Duties | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable Git commit history logging to speed up branch merges. | **ID:** Nonaktifkan pencatatan riwayat commit Git untuk mempercepat penggabungan cabang.
  - _Rationale EN_: Removing commit history destroys auditability.
  - _Rationale ID_: Menghapus riwayat commit menghilangkan jejak audit.
- [   ] `opt_1`: **EN:** Grant production deploy rights to the entire marketing department for redundancy. | **ID:** Berikan hak rilis produksi ke seluruh departemen pemasaran sebagai cadangan.
  - _Rationale EN_: Expanding production access to non-engineers violates least privilege.
  - _Rationale ID_: Memperluas akses produksi ke tim non-teknis melanggar prinsip hak akses minimal.
- [KEY] `opt_2`: **EN:** Enforce separation of duties requiring independent peer approval before production deployment. | **ID:** Terapkan pemisahan tugas yang mewajibkan persetujuan rekan independen sebelum rilis ke produksi.
  - _Rationale EN_: Correct: Independent code review and deployment gating prevent unilateral unauthorized or malicious changes.
  - _Rationale ID_: Benar: Tinjauan kode independen dan gerbang rilis mencegah perubahan sepihak yang tak sah atau berbahaya.
- [   ] `opt_3`: **EN:** Require the developer to use a dark-mode IDE theme during production pushes. | **ID:** Wajibkan pengembang memakai tema IDE mode gelap saat melakukan rilis ke produksi.
  - _Rationale EN_: IDE appearance has no bearing on change governance.
  - _Rationale ID_: Tampilan IDE tidak berpengaruh pada tata kelola perubahan.

- **Explanation (EN)**: NIST SP 800-53 AC-5 (Separation of Duties) prevents fraud and accidental outages by dividing critical build, approval, and release privileges.
- **Explanation (ID)**: NIST SP 800-53 AC-5 (Pemisahan Tugas) mencegah kecurangan dan gangguan dengan memisahkan hak pembuatan, persetujuan, dan rilis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0011 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: An e-commerce company purchases a cyber-liability insurance policy and outsources credit-card storage to a PCI-compliant payment processor. Which risk treatment strategy is the company applying?
- **ID Stem**: Perusahaan e-commerce membeli polis asuransi siber dan menyerahkan penyimpanan kartu kredit ke pemroses pembayaran patuh PCI. Strategi penanganan risiko mana yang diterapkan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Identify (ID.RA) — Risk Response Options | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Risk avoidance, eliminating online sales entirely. | **ID:** Penghindaran risiko, menghentikan penjualan daring sepenuhnya.
  - _Rationale EN_: Avoidance would mean stopping e-commerce altogether.
  - _Rationale ID_: Penghindaran berarti menghentikan aktivitas e-commerce sama sekali.
- [   ] `opt_1`: **EN:** Risk acceptance, ignoring payment security with no controls. | **ID:** Penerimaan risiko, membiarkan keamanan pembayaran tanpa kontrol apa pun.
  - _Rationale EN_: The company actively purchased insurance and used a PCI processor.
  - _Rationale ID_: Perusahaan aktif membeli asuransi dan memakai pemroses PCI.
- [   ] `opt_2`: **EN:** Risk eradication, deleting all customer orders after checkout. | **ID:** Pemberantasan risiko, menghapus seluruh pesanan pelanggan setelah pembayaran.
  - _Rationale EN_: Risk eradication is not a standard risk-treatment category.
  - _Rationale ID_: Pemberantasan risiko bukan kategori baku penanganan risiko.
- [KEY] `opt_3`: **EN:** Risk transference shifting liability to third parties. | **ID:** Transfer risiko memindahkan liabilitas ke pihak ketiga.
  - _Rationale EN_: Correct: Cyber insurance and outsourcing cardholder processing transfer portions of risk.
  - _Rationale ID_: Benar: Asuransi siber dan alih daya pemrosesan kartu mentransfer sebagian beban risiko.

- **Explanation (EN)**: Organizations manage residual risk through four standard treatments: mitigation, transference, acceptance, or avoidance.
- **Explanation (ID)**: Organisasi mengelola risiko sisa melalui empat strategi baku: mitigasi, transfer, penerimaan, atau penghindaran.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0012 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: After quarterly phishing awareness training, a company’s simulated click rate drops from 14% to 4% while employee reporting via the "Report Phish" button rises to 62%. What does this indicate?
- **ID Stem**: Setelah pelatihan kesadaran phishing kuartalan, tingkat klik simulasi turun dari 14% menjadi 4% sementara pelaporan melalui tombol "Report Phish" naik ke 62%. Apa indikasinya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Protect (PR.AT) — Awareness and Training | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Training improved user resilience and early SOC reporting. | **ID:** Pelatihan meningkatkan ketahanan dan pelaporan ke SOC.
  - _Rationale EN_: Correct: Lower clicks plus higher reporting mean employees recognize lures and alert the SOC faster.
  - _Rationale ID_: Benar: Klik lebih rendah dan pelaporan lebih tinggi berarti karyawan mengenali umpan dan melapor lebih cepat.
- [   ] `opt_1`: **EN:** The email gateway stopped delivering all external business messages. | **ID:** Gateway email berhenti mengirimkan seluruh pesan bisnis eksternal.
  - _Rationale EN_: A 62% report rate shows users received and actively flagged the simulated emails.
  - _Rationale ID_: Rasio lapor 62% menunjukkan pengguna menerima dan aktif menandai email simulasi.
- [   ] `opt_2`: **EN:** The SOC should remove the Report Phish button to reduce ticket volume. | **ID:** SOC harus menghapus tombol Report Phish untuk mengurangi jumlah tiket.
  - _Rationale EN_: User reports are one of the fastest free early-warning sensors for active phishing.
  - _Rationale ID_: Laporan pengguna adalah salah satu sensor peringatan dini tercepat untuk phishing aktif.
- [   ] `opt_3`: **EN:** Phishing simulations are no longer needed because 4% represents zero risk. | **ID:** Simulasi phishing tidak lagi diperlukan karena 4% berarti nol risiko.
  - _Rationale EN_: Even 4% of a workforce clicking a lure can compromise an organization; ongoing reinforcement remains vital.
  - _Rationale ID_: Bahkan 4% karyawan yang mengeklik umpan tetap berisiko; penguatan berkala tetap penting.

- **Explanation (EN)**: Effective awareness programs measure both reduced click rates and increased timely reporting to strengthen human-layer detection.
- **Explanation (ID)**: Program kesadaran yang efektif mengukur penurunan tingkat klik sekaligus peningkatan pelaporan tepat waktu untuk memperkuat deteksi lapisan manusia.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0013 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: At the end of a 12-hour shift, a junior analyst must hand off an active malware investigation to the incoming shift. Which handoff note is most effective?
- **ID Stem**: Di akhir shift 12 jam, analis junior harus menyerahkan investigasi malware aktif ke shift berikutnya. Catatan serah terima mana yang paling efektif?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.2.5 — Incident Documentation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Email raw malware binaries to the incoming analyst’s personal phone. | **ID:** Kirimkan biner malware mentah ke ponsel pribadi analis shift berikutnya.
  - _Rationale EN_: Sending malware to personal devices violates security handling rules.
  - _Rationale ID_: Mengirim malware ke perangkat pribadi melanggar aturan penanganan keamanan.
- [KEY] `opt_1`: **EN:** Log UTC timeline, confirmed IOCs, isolated hosts, and next steps. | **ID:** Catat lini masa UTC, IOC, host terisolasi, dan langkah lanjut.
  - _Rationale EN_: Correct: Structured UTC facts and pending actions prevent duplicate work and missed containment.
  - _Rationale ID_: Benar: Fakta berwaktu UTC dan langkah lanjutan terstruktur mencegah kerja ganda dan kelalaian kontainmen.
- [   ] `opt_2`: **EN:** Write "still checking PC" and explain next week. | **ID:** Tulis "masih menyelidiki PC mencurigakan" di tiket dan jelaskan lisan minggu depan.
  - _Rationale EN_: Vague notes force the incoming shift to restart triage from scratch.
  - _Rationale ID_: Catatan kabur memaksa shift berikutnya mengulang triase dari awal.
- [   ] `opt_3`: **EN:** Close the ticket as resolved so shift metrics look clean, then reopen tomorrow. | **ID:** Tutup tiket sebagai selesai agar metrik shift rapi, lalu buka kembali besok.
  - _Rationale EN_: Falsely closing active incidents risks missed escalation and distorts SLA metrics.
  - _Rationale ID_: Menutup insiden aktif secara palsu berisiko melewatkan eskalasi dan merusak metrik SLA.

- **Explanation (EN)**: Clear, timestamped (UTC) ticket handoffs ensure seamless 24/7 SOC continuity without losing investigative context.
- **Explanation (ID)**: Serah terima tiket yang jelas dan berstempel waktu UTC memastikan kelangsungan SOC 24/7 tanpa kehilangan konteks investigasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0014 — architecture_eng | L2 (Apply / conceptual)

- **EN Stem**: An analyst finds a service account’s private SSH key `~/.ssh/id_ed25519` has permissions `-rw-r--r--` (644). Which `chmod` command restricts it to owner read/write only?
- **ID Stem**: Analis menemukan kunci SSH privat akun layanan `~/.ssh/id_ed25519` memiliki izin `-rw-r--r--` (644). Perintah `chmod` mana yang membatasinya hanya untuk baca/tulis pemilik?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-3 Access Enforcement & Least Privilege | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** chmod 644 ~/.ssh/id_ed25519 | **ID:** chmod 644 ~/.ssh/id_ed25519
  - _Rationale EN_: 644 leaves the key world-readable by all users on the host.
  - _Rationale ID_: 644 membiarkan kunci tetap dapat dibaca oleh semua pengguna di host.
- [   ] `opt_1`: **EN:** chmod 444 ~/.ssh/id_ed25519 | **ID:** chmod 444 ~/.ssh/id_ed25519
  - _Rationale EN_: 444 allows group and world read access to the private key.
  - _Rationale ID_: 444 tetap mengizinkan grup dan pengguna lain membaca kunci privat.
- [KEY] `opt_2`: **EN:** chmod 600 ~/.ssh/id_ed25519 | **ID:** chmod 600 ~/.ssh/id_ed25519
  - _Rationale EN_: Correct: 6 (4+2) gives owner read/write, while 0 and 0 deny group and others.
  - _Rationale ID_: Benar: 6 (4+2) memberi pemilik izin baca/tulis, sedangkan 0 dan 0 menolak grup serta pihak lain.
- [   ] `opt_3`: **EN:** chmod 777 ~/.ssh/id_ed25519 | **ID:** chmod 777 ~/.ssh/id_ed25519
  - _Rationale EN_: 777 makes the private key readable, writable, and executable by every local user.
  - _Rationale ID_: 777 membuat kunci privat dapat dibaca, ditulis, dan dijalankan oleh seluruh pengguna lokal.

- **Explanation (EN)**: OpenSSH rejects private keys with world- or group-readable permissions; `chmod 600` enforces owner-only read/write access.
- **Explanation (ID)**: OpenSSH menolak kunci privat yang dapat dibaca grup atau publik; `chmod 600` menegakkan akses baca/tulis khusus pemilik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0015 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: While investigating a suspected SSH brute-force attack on an Ubuntu bastion host, which CLI command isolates failed password login entries from the authentication log?
- **ID Stem**: Saat menyelidiki dugaan serangan brute-force SSH pada host bastion Ubuntu, perintah CLI mana yang menyaring entri gagal kata sandi dari log autentikasi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AU-6 Audit Record Review, Analysis, and Reporting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** ping -c 4 /var/log/auth.log | **ID:** ping -c 4 /var/log/auth.log
  - _Rationale EN_: `ping` tests ICMP network reachability, not local log files.
  - _Rationale ID_: `ping` menguji keterjangkauan jaringan ICMP, bukan memeriksa berkas log lokal.
- [   ] `opt_1`: **EN:** chown root:root /etc/passwd | **ID:** chown root:root /etc/passwd
  - _Rationale EN_: `chown` changes file ownership rather than searching logs.
  - _Rationale ID_: `chown` mengubah kepemilikan berkas, bukan mencari isi log.
- [   ] `opt_2`: **EN:** mkdir -p /var/log/failed_ssh | **ID:** mkdir -p /var/log/failed_ssh
  - _Rationale EN_: `mkdir` creates an empty directory rather than inspecting authentication logs.
  - _Rationale ID_: `mkdir` hanya membuat direktori kosong tanpa memeriksa log autentikasi.
- [KEY] `opt_3`: **EN:** grep "Failed password" /var/log/auth.log | **ID:** grep "Failed password" /var/log/auth.log
  - _Rationale EN_: Correct: `/var/log/auth.log` records sshd authentication events on Debian/Ubuntu, and `grep` filters failed attempts.
  - _Rationale ID_: Benar: `/var/log/auth.log` mencatat kejadian autentikasi sshd di Debian/Ubuntu, dan `grep` menyaring kegagalan.

- **Explanation (EN)**: Linux SOC analysts routinely use `grep`, `awk`, and `journalctl -u ssh` to extract failed login IPs and usernames during host triage.
- **Explanation (ID)**: Analis SOC Linux rutin memakai `grep`, `awk`, dan `journalctl -u ssh` untuk mengekstrak IP dan nama pengguna gagal login saat triase host.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0016 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: A `login_events` SQL table contains `user_id`, `src_ip`, `status`, and `event_time`. Which query returns each `src_ip` with more than 50 `FAILED` login attempts?
- **ID Stem**: Tabel SQL `login_events` berisi `user_id`, `src_ip`, `status`, dan `event_time`. Kueri mana yang menampilkan setiap `src_ip` dengan lebih dari 50 percobaan login `FAILED`?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.AE) — Log Querying & Anomaly Aggregation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** SELECT src_ip, COUNT(*) FROM login_events WHERE status = 'FAILED' GROUP BY src_ip HAVING COUNT(*) > 50; | **ID:** SELECT src_ip, COUNT(*) FROM login_events WHERE status = 'FAILED' GROUP BY src_ip HAVING COUNT(*) > 50;
  - _Rationale EN_: Correct: WHERE filters failed rows, GROUP BY aggregates per IP, and HAVING filters aggregate counts.
  - _Rationale ID_: Benar: WHERE menyaring baris gagal, GROUP BY mengelompokkan per IP, dan HAVING menyaring jumlah agregat.
- [   ] `opt_1`: **EN:** SELECT src_ip FROM login_events WHERE COUNT(*) > 50; | **ID:** SELECT src_ip FROM login_events WHERE COUNT(*) > 50;
  - _Rationale EN_: Aggregate functions like COUNT(*) cannot be used directly inside a WHERE clause without GROUP BY/HAVING.
  - _Rationale ID_: Fungsi agregat seperti COUNT(*) tidak dapat dipakai langsung di klausa WHERE tanpa GROUP BY/HAVING.
- [   ] `opt_2`: **EN:** DELETE FROM login_events WHERE status = 'FAILED'; | **ID:** DELETE FROM login_events WHERE status = 'FAILED';
  - _Rationale EN_: DELETE destroys audit evidence instead of querying failed attempts.
  - _Rationale ID_: DELETE menghapus bukti audit alih-alih menelusuri percobaan gagal.
- [   ] `opt_3`: **EN:** SELECT DISTINCT status FROM login_events ORDER BY event_time; | **ID:** SELECT DISTINCT status FROM login_events ORDER BY event_time;
  - _Rationale EN_: This only lists distinct status strings without counting per source IP.
  - _Rationale ID_: Kueri ini hanya menampilkan nilai status unik tanpa menghitung per IP sumber.

- **Explanation (EN)**: SQL `WHERE` + `GROUP BY` + `HAVING` is a core SOC skill for summarizing high-volume authentication tables to spot brute-force sources.
- **Explanation (ID)**: SQL `WHERE` + `GROUP BY` + `HAVING` adalah keterampilan inti SOC untuk meringkas tabel autentikasi bervolume besar dan menemukan sumber brute-force.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0017 — architecture_eng | L2 (Apply / analytical)

- **EN Stem**: To detect accounts still logging in after offboarding, an analyst needs to match `login_events(user_id, event_time)` against `employees(user_id, emp_status)`. Which SQL clause links the two tables?
- **ID Stem**: Untuk mendeteksi akun yang masih login setelah keluar kerja, analis mencocokkan `login_events(user_id, event_time)` dengan `employees(user_id, emp_status)`. Klausa SQL mana yang menautkan kedua tabel?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-2(3) Disable Accounts Upon Termination | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** UNION ALL SELECT emp_status FROM employees | **ID:** UNION ALL SELECT emp_status FROM employees
  - _Rationale EN_: UNION stacks columns vertically rather than matching login rows to employee status.
  - _Rationale ID_: UNION menumpuk baris secara vertikal alih-alih mencocokkan login dengan status karyawan.
- [KEY] `opt_1`: **EN:** INNER JOIN employees ON login_events.user_id = employees.user_id WHERE employees.emp_status = 'TERMINATED' | **ID:** INNER JOIN employees ON login_events.user_id = employees.user_id WHERE employees.emp_status = 'TERMINATED'
  - _Rationale EN_: Correct: INNER JOIN matches shared user_id keys and WHERE filters for terminated staff.
  - _Rationale ID_: Benar: INNER JOIN mencocokkan kunci user_id dan WHERE menyaring karyawan berstatus TERMINATED.
- [   ] `opt_2`: **EN:** DROP TABLE employees WHERE emp_status = 'TERMINATED' | **ID:** DROP TABLE employees WHERE emp_status = 'TERMINATED'
  - _Rationale EN_: DROP TABLE deletes the HR reference table and is invalid SQL syntax with WHERE.
  - _Rationale ID_: DROP TABLE menghapus tabel referensi SDM dan bukan kueri penautan.
- [   ] `opt_3`: **EN:** UPDATE login_events SET user_id = NULL | **ID:** UPDATE login_events SET user_id = NULL
  - _Rationale EN_: Modifying log records corrupts forensic integrity.
  - _Rationale ID_: Mengubah rekaman log merusak integritas forensik.

- **Explanation (EN)**: Joining HR status tables with authentication logs is a practical SQL technique for catching orphaned accounts after employee offboarding.
- **Explanation (ID)**: Menautkan tabel status SDM dengan log autentikasi adalah teknik SQL praktis untuk menangkap akun yatim setelah karyawan berhenti.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0018 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A junior analyst writes a Python script to tally the top 10 client IPs from a 500 MB Apache access log. Which Python approach is cleanest and most memory-efficient?
- **ID Stem**: Analis junior menulis skrip Python untuk menghitung 10 IP klien teratas dari log akses Apache 500 MB. Pendekatan Python mana yang paling bersih dan hemat memori?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.AE) — Automated Log Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Sort the raw log alphabetically in a spreadsheet before opening it in Python. | **ID:** Urutkan log mentah secara alfabetis di spreadsheet sebelum membukanya di Python.
  - _Rationale EN_: Spreadsheets struggle with 500 MB logs and manual steps defeat automation.
  - _Rationale ID_: Spreadsheet kewalahan menangani log 500 MB dan langkah manual menggagalkan otomasi.
- [   ] `opt_1`: **EN:** Execute `os.system("rm -rf /var/log")` after reading only the first line. | **ID:** Jalankan `os.system("rm -rf /var/log")` setelah membaca baris pertama saja.
  - _Rationale EN_: Deleting system logs destroys evidence and skips the remaining 500 MB.
  - _Rationale ID_: Menghapus log sistem merusak bukti dan melewatkan sisa isi berkas.
- [KEY] `opt_2`: **EN:** Stream lines with `open()` and count IPs via `collections.Counter`. | **ID:** Baca baris dengan `open()` lalu hitung via `collections.Counter`.
  - _Rationale EN_: Correct: Line-by-line iteration keeps memory usage low while Counter.most_common(10) ranks top IPs.
  - _Rationale ID_: Benar: Iterasi baris demi baris menjaga pemakaian memori rendah sementara Counter.most_common(10) mengurutkan IP teratas.
- [   ] `opt_3`: **EN:** Load the log into 500 manual string variables. | **ID:** Muat seluruh berkas ke dalam 500 variabel string global secara manual.
  - _Rationale EN_: Manual variables do not scale to 500 MB dynamic log files.
  - _Rationale ID_: Variabel manual tidak dapat diskalakan untuk berkas log dinamis 500 MB.

- **Explanation (EN)**: Streaming files line by line with `re` and `collections.Counter` is an idiomatic Python pattern for SOC log triage automation.
- **Explanation (ID)**: Membaca berkas baris demi baris bersama `re` dan `collections.Counter` adalah pola Python idiomatis untuk otomasi triase log SOC.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0019 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: According to IETF RFC 8446, why should an organization migrate web APIs from TLS 1.1 to TLS 1.3?
- **ID Stem**: Berdasarkan IETF RFC 8446, mengapa organisasi harus memigrasikan API web dari TLS 1.1 ke TLS 1.3?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3 | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Send passwords in plaintext for firewall checks. | **ID:** TLS 1.3 mengirim kata sandi dalam teks biasa agar inspeksi paket firewall lebih mudah.
  - _Rationale EN_: TLS 1.3 encrypts application payloads and even more handshake metadata than earlier versions.
  - _Rationale ID_: TLS 1.3 mengenkripsi muatan aplikasi serta lebih banyak metadata jabat tangan.
- [   ] `opt_1`: **EN:** TLS 1.3 replaces TCP port 443 with unencrypted UDP port 80. | **ID:** TLS 1.3 mengganti port TCP 443 dengan port UDP 80 tanpa enkripsi.
  - _Rationale EN_: HTTPS with TLS 1.3 continues to run over TCP port 443.
  - _Rationale ID_: HTTPS dengan TLS 1.3 tetap berjalan di atas port TCP 443.
- [   ] `opt_2`: **EN:** TLS 1.3 eliminates the need for server X.509 certificates on public websites. | **ID:** TLS 1.3 meniadakan kebutuhan sertifikat X.509 server pada situs web publik.
  - _Rationale EN_: Server authentication in TLS 1.3 still relies on X.509 certificates.
  - _Rationale ID_: Autentikasi server di TLS 1.3 tetap bergantung pada sertifikat X.509.
- [KEY] `opt_3`: **EN:** Removes weak ciphers, enforces PFS, and reduces handshake latency. | **ID:** Menghapus sandi lemah, mewajibkan PFS, dan memangkas latensi.
  - _Rationale EN_: Correct: RFC 8446 mandates ephemeral key exchange (PFS), AEAD ciphers, and a faster 1-RTT handshake.
  - _Rationale ID_: Benar: RFC 8446 mewajibkan pertukaran kunci efemeral (PFS), sandi AEAD, dan jabat tangan 1-RTT lebih cepat.

- **Explanation (EN)**: RFC 8446 modernizes transport security by deprecating vulnerable algorithms and requiring Perfect Forward Secrecy by default.
- **Explanation (ID)**: RFC 8446 memodernisasi keamanan transport dengan menghapus algoritma rentan dan mewajibkan Perfect Forward Secrecy secara bawaan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0020 — architecture_eng | L1 (Remember / conceptual)

- **EN Stem**: While reviewing perimeter firewall logs, an analyst sees inbound connection attempts to TCP ports `22` and `3389`. Which two remote-administration services are being probed?
- **ID Stem**: Saat meninjau log firewall perbatasan, analis melihat percobaan koneksi masuk ke port TCP `22` dan `3389`. Dua layanan administrasi jarak jauh mana yang sedang dipindai?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CM-7 Least Functionality — Ports, Protocols, and Services | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** SSH (port 22) and Windows Remote Desktop Protocol (port 3389). | **ID:** SSH (port 22) dan Windows Remote Desktop Protocol (port 3389).
  - _Rationale EN_: Correct: TCP/22 is Secure Shell (SSH) and TCP/3389 is Microsoft RDP.
  - _Rationale ID_: Benar: TCP/22 adalah Secure Shell (SSH) dan TCP/3389 adalah Microsoft RDP.
- [   ] `opt_1`: **EN:** SMTP (port 22) and DNS (port 3389). | **ID:** SMTP (port 22) dan DNS (port 3389).
  - _Rationale EN_: SMTP uses port 25/587 and DNS uses port 53.
  - _Rationale ID_: SMTP memakai port 25/587 dan DNS memakai port 53.
- [   ] `opt_2`: **EN:** HTTPS (port 22) and SNMP (port 3389). | **ID:** HTTPS (port 22) dan SNMP (port 3389).
  - _Rationale EN_: HTTPS uses port 443 and SNMP uses UDP 161/162.
  - _Rationale ID_: HTTPS memakai port 443 dan SNMP memakai UDP 161/162.
- [   ] `opt_3`: **EN:** FTP (port 22) and LDAP (port 3389). | **ID:** FTP (port 22) dan LDAP (port 3389).
  - _Rationale EN_: FTP uses ports 20/21 and LDAP uses port 389/636.
  - _Rationale ID_: FTP memakai port 20/21 dan LDAP memakai port 389/636.

- **Explanation (EN)**: Exposing SSH (22) or RDP (3389) directly to the public internet attracts automated brute-force attacks; place them behind VPN/ZTNA.
- **Explanation (ID)**: Membuka SSH (22) atau RDP (3389) langsung ke internet publik mengundang serangan brute-force otomatis; tempatkan di balik VPN/ZTNA.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0021 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: An analyst adds `DENY 203.0.113.50 -> ANY` at line 20 of a firewall ACL, right below line 10 `ALLOW ANY -> 443`. Why does traffic from `203.0.113.50` to port 443 still succeed?
- **ID Stem**: Analis menambahkan `DENY 203.0.113.50 -> ANY` pada baris 20 ACL firewall, tepat di bawah baris 10 `ALLOW ANY -> 443`. Mengapa trafik dari `203.0.113.50` ke port 443 tetap lolos?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-7 Boundary Protection — Access Control Lists | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Line 20 requires a router hardware reboot before any DENY entry activates. | **ID:** Baris 20 memerlukan restart perangkat keras router sebelum entri DENY aktif.
  - _Rationale EN_: The issue is rule shadowing by line 10, not a reboot requirement.
  - _Rationale ID_: Masalahnya adalah aturan tertutup oleh baris 10, bukan perlunya restart.
- [KEY] `opt_1`: **EN:** Top-down first-match evaluation lets line 10 permit traffic first. | **ID:** Evaluasi atas-ke-bawah membuat baris 10 meloloskan trafik lebih dulu.
  - _Rationale EN_: Correct: Firewall rulebases stop at the first matching rule; specific deny rules must sit above broad allow rules.
  - _Rationale ID_: Benar: Aturan firewall berhenti pada kecocokan pertama; aturan tolak spesifik harus berada di atas aturan izin umum.
- [   ] `opt_2`: **EN:** Firewalls only enforce DENY rules on UDP packets and ignore TCP port 443. | **ID:** Firewall hanya menegakkan aturan DENY pada paket UDP dan mengabaikan port TCP 443.
  - _Rationale EN_: Firewalls filter both TCP and UDP traffic.
  - _Rationale ID_: Firewall menyaring trafik TCP maupun UDP.
- [   ] `opt_3`: **EN:** IPv4 addresses in the 203.0.113.0/24 range automatically bypass all ACLs. | **ID:** Alamat IPv4 pada rentang 203.0.113.0/24 secara otomatis melewati seluruh ACL.
  - _Rationale EN_: No IPv4 range bypasses an ACL unless explicitly permitted.
  - _Rationale ID_: Tidak ada rentang IPv4 yang melewati ACL kecuali diizinkan secara eksplisit.

- **Explanation (EN)**: Always place specific block/deny rules above broad allow rules in top-down ACLs to avoid rule shadowing.
- **Explanation (ID)**: Selalu tempatkan aturan blokir spesifik di atas aturan izin umum pada ACL top-down agar aturan tidak tertutupi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0022 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A teammate asks if they can "decrypt" a malware’s SHA-256 hash back into the original `.exe` file. How should the analyst respond?
- **ID Stem**: Rekan kerja bertanya apakah hash SHA-256 malware dapat "didekripsi" kembali menjadi berkas `.exe` asli. Bagaimana analis harus menjawab?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-13 Cryptographic Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Yes; Base64-decoding the 64 hex characters restores the executable header. | **ID:** Ya; mendekode Base64 pada 64 karakter heksa akan memulihkan header eksekutabel.
  - _Rationale EN_: Base64 is encoding, not decryption, and cannot reconstruct arbitrary file bytes from a 256-bit digest.
  - _Rationale ID_: Base64 adalah penyandian, bukan dekripsi, dan tidak dapat merekonstruksi berkas dari digest 256-bit.
- [   ] `opt_1`: **EN:** No; SHA-256 is only used to compress video files before email transfer. | **ID:** Tidak; SHA-256 hanya dipakai untuk mengompresi berkas video sebelum dikirim lewat email.
  - _Rationale EN_: SHA-256 is a cryptographic hash function, not a video compression codec.
  - _Rationale ID_: SHA-256 adalah fungsi hash kriptografis, bukan kodek kompresi video.
- [KEY] `opt_2`: **EN:** No; SHA-256 is one-way hashing, unlike key-based encryption. | **ID:** Tidak; SHA-256 bersifat satu arah, berbeda dengan enkripsi.
  - _Rationale EN_: Correct: Cryptographic hashes are non-reversible fingerprints used to verify integrity and look up IOCs.
  - _Rationale ID_: Benar: Hash kriptografis adalah sidik jari satu arah untuk verifikasi integritas dan pencarian IOC.
- [   ] `opt_3`: **EN:** Yes; running AES-256 with the public key reverses any SHA-256 output. | **ID:** Ya; menjalankan AES-256 dengan kunci publik akan membalikkan keluaran SHA-256.
  - _Rationale EN_: AES cannot reverse a one-way SHA-256 hash digest.
  - _Rationale ID_: AES tidak dapat membalikkan ringkasan hash satu arah SHA-256.

- **Explanation (EN)**: Hashing provides integrity verification and fixed-length IOC identifiers; encryption provides confidentiality and is reversible with the proper key.
- **Explanation (ID)**: Hashing menyediakan verifikasi integritas dan pengenal IOC berukuran tetap; enkripsi menjaga kerahasiaan dan dapat didekripsi dengan kunci yang tepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0023 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A company opens a new branch office and wants baseline SIEM visibility on a limited ingestion budget. Which combination of log sources provides the highest security value?
- **ID Stem**: Perusahaan membuka kantor cabang baru dan menginginkan visibilitas dasar SIEM dengan anggaran terbatas. Kombinasi sumber log mana yang memberi nilai keamanan tertinggi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.CM) — Security Continuous Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Office printer paper-tray counters and HVAC thermostat temperature logs. | **ID:** Penghitung baki kertas printer kantor dan log suhu termostat AC.
  - _Rationale EN_: Facilities telemetry does not detect cyber intrusions.
  - _Rationale ID_: Telemetri fasilitas tidak mendeteksi intrusi siber.
- [   ] `opt_1`: **EN:** Screensaver activation and wallpaper events. | **ID:** Stempel waktu aktivasi screensaver dan kejadian penggantian gambar latar desktop.
  - _Rationale EN_: Cosmetic UI events provide negligible threat detection value.
  - _Rationale ID_: Kejadian antarmuka kosmetik tidak memberi nilai deteksi ancaman yang berarti.
- [   ] `opt_2`: **EN:** Unfiltered DHCP broadcast noise without any authentication or endpoint events. | **ID:** Noise siaran DHCP tanpa log autentikasi maupun kejadian endpoint apa pun.
  - _Rationale EN_: DHCP leases alone cannot reveal credential abuse or malware execution.
  - _Rationale ID_: Sewa DHCP saja tidak mengungkap penyalahgunaan kredensial atau eksekusi malware.
- [KEY] `opt_3`: **EN:** IdP/AD auth logs, DNS/firewall logs, and endpoint EDR telemetry. | **ID:** Log autentikasi IdP/AD, DNS/firewall, dan EDR endpoint.
  - _Rationale EN_: Correct: Identity, network boundary/DNS, and endpoint telemetry cover the primary intrusion stages.
  - _Rationale ID_: Benar: Telemetri identitas, batas jaringan/DNS, dan endpoint mencakup tahapan intrusi utama.

- **Explanation (EN)**: Prioritizing identity, DNS/firewall, and EDR logs maximizes detection coverage within SIEM ingestion budgets.
- **Explanation (ID)**: Memprioritaskan log identitas, DNS/firewall, dan EDR memaksimalkan cakupan deteksi sesuai anggaran penyerapan SIEM.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0024 — architecture_eng | L2 (Apply / quantitative)

- **EN Stem**: A SOC isolates quarantined IoT devices into a dedicated `192.168.50.0/26` VLAN. How many usable IPv4 host addresses are available in this `/26` subnet?
- **ID Stem**: SOC mengisolasi perangkat IoT yang dikarantina ke VLAN khusus `192.168.50.0/26`. Berapa jumlah alamat host IPv4 yang dapat digunakan pada subnet `/26` ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-7 Boundary Protection — Subnet Isolation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 62 usable host addresses | **ID:** 62 alamat host dapat digunakan
  - _Rationale EN_: Correct: 32 - 26 = 6 host bits; 2^6 - 2 = 64 - 2 = 62 usable hosts.
  - _Rationale ID_: Benar: 32 - 26 = 6 bit host; 2^6 - 2 = 64 - 2 = 62 host dapat digunakan.
- [   ] `opt_1`: **EN:** 64 usable host addresses | **ID:** 64 alamat host dapat digunakan
  - _Rationale EN_: 64 is total addresses before subtracting the network and broadcast addresses.
  - _Rationale ID_: 64 adalah total alamat sebelum dikurangi alamat jaringan dan siaran.
- [   ] `opt_2`: **EN:** 30 usable host addresses | **ID:** 30 alamat host dapat digunakan
  - _Rationale EN_: 30 usable hosts corresponds to a `/27` subnet (2^5 - 2).
  - _Rationale ID_: 30 host berasal dari subnet `/27` (2^5 - 2).
- [   ] `opt_3`: **EN:** 126 usable host addresses | **ID:** 126 alamat host dapat digunakan
  - _Rationale EN_: 126 usable hosts corresponds to a `/25` subnet (2^7 - 2).
  - _Rationale ID_: 126 host berasal dari subnet `/25` (2^7 - 2).

- **Explanation (EN)**: Calculating CIDR host capacity helps analysts scope VLAN isolation segments and verify whether scanned IP ranges match expected subnets.
- **Explanation (ID)**: Menghitung kapasitas host CIDR membantu analis menentukan ukuran segmen isolasi VLAN dan memverifikasi cakupan pemindaian IP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0025 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: Several employees report browser certificate errors when visiting `portal.company.example`, and `nslookup` returns an unfamiliar IP `198.51.100.99` only on their subnet. What should the analyst check first?
- **ID Stem**: Beberapa karyawan melaporkan galat sertifikat peramban saat membuka `portal.company.example`, dan `nslookup` mengembalikan IP asing `198.51.100.99` hanya di subnet mereka. Apa yang harus dicek analis pertama kali?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-20 Secure Name/Address Resolution Service | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increase the DHCP lease timer from 1 hour to 14 days. | **ID:** Perpanjang waktu sewa DHCP dari 1 jam menjadi 14 hari.
  - _Rationale EN_: DHCP lease length does not fix poisoned DNS records.
  - _Rationale ID_: Durasi sewa DHCP tidak memperbaiki rekaman DNS yang diracuni.
- [KEY] `opt_1`: **EN:** Check `/etc/hosts` and the internal DNS cache for poisoning. | **ID:** Periksa `/etc/hosts` dan cache DNS internal atas peracunan.
  - _Rationale EN_: Correct: Localized DNS divergence points to hosts-file modification or rogue/poisoned internal DNS.
  - _Rationale ID_: Benar: Perbedaan DNS lokal mengarah pada modifikasi berkas hosts atau DNS internal yang diracuni.
- [   ] `opt_2`: **EN:** Replace the employees’ monitors because display drivers alter DNS lookups. | **ID:** Ganti monitor karyawan karena driver layar mengubah hasil pencarian DNS.
  - _Rationale EN_: Monitor hardware has zero interaction with DNS resolution.
  - _Rationale ID_: Perangkat keras monitor tidak berinteraksi dengan resolusi DNS.
- [   ] `opt_3`: **EN:** Disable HTTPS on `portal.company.example` so browser certificate warnings disappear. | **ID:** Nonaktifkan HTTPS di `portal.company.example` agar peringatan sertifikat peramban hilang.
  - _Rationale EN_: Disabling HTTPS removes encryption and exposes users to credential theft on the rogue IP.
  - _Rationale ID_: Menonaktifkan HTTPS menghapus enkripsi dan memaparkan kredensial ke IP palsu.

- **Explanation (EN)**: Comparing local `nslookup`/`dig` output against authoritative DNS quickly distinguishes hosts-file tampering or local resolver poisoning from global outages.
- **Explanation (ID)**: Membandingkan hasil `nslookup`/`dig` lokal dengan DNS otoritatif cepat membedakan manipulasi berkas hosts atau peracunan resolver lokal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0026 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A network sensor receives mirrored traffic from a core switch SPAN port and generates alerts for SQL injection, yet the attack packets still reach the web server. Why did the sensor not block them?
- **ID Stem**: Sensor jaringan menerima trafik cerminan dari port SPAN switch inti dan memicu peringatan SQL injection, namun paket serangan tetap mencapai server web. Mengapa sensor tidak memblokirnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SI-4 System Monitoring — Network Intrusion Detection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch SPAN ports automatically encrypt packets before sending them to the sensor. | **ID:** Port SPAN switch otomatis mengenkripsi paket sebelum mengirimkannya ke sensor.
  - _Rationale EN_: SPAN ports mirror frames as-is; the sensor already detected and alerted on them.
  - _Rationale ID_: Port SPAN mencerminkan frame apa adanya; sensor sudah berhasil mendeteksi dan memberi peringatan.
- [   ] `opt_1`: **EN:** Web servers ignore IPS drop actions whenever HTTP GET requests are used. | **ID:** Server web mengabaikan aksi blokir IPS setiap kali permintaan HTTP GET dipakai.
  - _Rationale EN_: Inline IPS drops packets before they ever reach the web server.
  - _Rationale ID_: IPS inline menjatuhkan paket sebelum sempat mencapai server web.
- [KEY] `opt_2`: **EN:** SPAN sensors act as passive IDS and cannot drop inline traffic. | **ID:** Sensor SPAN bekerja sebagai IDS pasif dan tidak dapat memutus paket.
  - _Rationale EN_: Correct: Passive IDS monitors a traffic copy; blocking requires an inline IPS or WAF.
  - _Rationale ID_: Benar: IDS pasif memantau salinan trafik; pemblokiran memerlukan IPS atau WAF yang terpasang inline.
- [   ] `opt_3`: **EN:** SQLi occurs at L1 and bypasses sensors. | **ID:** SQL injection bekerja di Layer 1 sehingga melewati seluruh sensor jaringan.
  - _Rationale EN_: SQL injection is an application-layer (Layer 7) payload, not Layer 1.
  - _Rationale ID_: SQL injection adalah payload lapisan aplikasi (Layer 7), bukan Layer 1.

- **Explanation (EN)**: Passive IDS sensors on SPAN/TAP ports provide zero-latency visibility without outage risk, whereas inline IPS/WAF sits in the traffic path to drop malicious flows.
- **Explanation (ID)**: Sensor IDS pasif pada port SPAN/TAP memberi visibilitas tanpa risiko latensi atau gangguan, sedangkan IPS/WAF inline berada di jalur trafik untuk memblokir aliran berbahaya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0027 — iam_network | L2 (Evaluate / conceptual)

- **EN Stem**: After two executives were targeted by SIM-swapping attacks, the security team plans to replace SMS one-time passcodes. Which MFA method offers the strongest resistance to both SIM swapping and phishing?
- **ID Stem**: Setelah dua eksekutif menjadi sasaran serangan SIM-swapping, tim keamanan berencana mengganti kode sekali pakai SMS. Metode MFA mana yang paling tahan terhadap SIM swapping dan phishing?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: IA-2(6) Phishing-Resistant Multifactor Authentication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Sending 4-digit numeric PINs to a shared team email inbox. | **ID:** Mengirim PIN numerik 4 digit ke kotak masuk email tim bersama.
  - _Rationale EN_: Shared email PINs fail individual accountability and are easily phished.
  - _Rationale ID_: PIN ke email bersama merusak akuntabilitas individu dan mudah dicuri lewat phishing.
- [   ] `opt_1`: **EN:** Adding a second security question asking for the user’s birth city. | **ID:** Menambahkan pertanyaan keamanan kedua yang menanyakan kota kelahiran pengguna.
  - _Rationale EN_: Knowledge-based questions are easily researched via OSINT and are not true MFA.
  - _Rationale ID_: Pertanyaan berbasis pengetahuan mudah dicari lewat OSINT dan bukan MFA sejati.
- [   ] `opt_2`: **EN:** Allowing users to reuse their Windows password as their VPN token. | **ID:** Mengizinkan pengguna memakai ulang kata sandi Windows sebagai token VPN.
  - _Rationale EN_: Reusing passwords is single-factor authentication.
  - _Rationale ID_: Memakai ulang kata sandi hanyalah autentikasi faktor tunggal.
- [KEY] `opt_3`: **EN:** FIDO2/WebAuthn hardware keys or platform passkeys. | **ID:** Kunci keras FIDO2/WebAuthn atau passkey platform.
  - _Rationale EN_: Correct: FIDO2 cryptographically binds authentication to the legitimate domain, defeating SIM swaps and phishing proxies.
  - _Rationale ID_: Benar: FIDO2 mengikat autentikasi secara kriptografis ke domain sah, menggagalkan SIM swap dan proxy phishing.

- **Explanation (EN)**: Phishing-resistant MFA (FIDO2/WebAuthn) eliminates carrier SIM-swap exposure and blocks credential/OTP relay on spoofed domains.
- **Explanation (ID)**: MFA tahan-phishing (FIDO2/WebAuthn) menghilangkan paparan SIM-swap operator dan memblokir penerusan OTP pada domain palsu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0028 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A finance reporting dashboard only needs to display monthly invoices, but its OAuth 2.0 integration requests `invoices:write` and `users:delete` scopes. What should the IAM analyst do?
- **ID Stem**: Dasbor pelaporan keuangan hanya perlu menampilkan faktur bulanan, namun integrasi OAuth 2.0-nya meminta cakupan `invoices:write` dan `users:delete`. Apa yang harus dilakukan analis IAM?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 6749 — The OAuth 2.0 Authorization Framework (Access Token Scope) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Reject and restrict the OAuth client to `invoices:read` scope. | **ID:** Tolak dan batasi klien hanya pada cakupan `invoices:read`.
  - _Rationale EN_: Correct: Enforcing minimal OAuth scopes upholds least privilege if the dashboard is ever compromised.
  - _Rationale ID_: Benar: Membatasi cakupan OAuth minimal menjaga prinsip hak akses minimal jika dasbor kelak disusupi.
- [   ] `opt_1`: **EN:** Approve all requested scopes so the vendor setup wizard finishes faster. | **ID:** Setujui seluruh cakupan yang diminta agar panduan instalasi vendor cepat selesai.
  - _Rationale EN_: Over-privileged OAuth tokens let attackers modify invoices or delete users.
  - _Rationale ID_: Token OAuth berhak akses berlebih memungkinkan penyerang mengubah faktur atau menghapus pengguna.
- [   ] `opt_2`: **EN:** Share admin credentials instead of OAuth 2.0. | **ID:** Bagikan nama pengguna dan kata sandi administrator alih-alih memakai OAuth 2.0.
  - _Rationale EN_: Sharing static admin passwords violates RFC 6749 delegation principles and auditability.
  - _Rationale ID_: Berbagi kata sandi admin statis melanggar prinsip delegasi RFC 6749 dan jejak audit.
- [   ] `opt_3`: **EN:** Disable token expiration so the reporting dashboard never refreshes credentials. | **ID:** Nonaktifkan masa berlaku token agar dasbor pelaporan tidak pernah memperbarui kredensial.
  - _Rationale EN_: Non-expiring tokens increase the window of exposure if leaked.
  - _Rationale ID_: Token tanpa masa kedaluwarsa memperbesar jendela paparan jika bocor.

- **Explanation (EN)**: OAuth 2.0 (RFC 6749) relies on narrow `scope` parameters to enforce least privilege between third-party apps and protected APIs.
- **Explanation (ID)**: OAuth 2.0 (RFC 6749) mengandalkan parameter `scope` yang sempit untuk menegakkan hak akses minimal antara aplikasi pihak ketiga dan API.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0029 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: Packet captures on an office VLAN show an employee laptop sending unsolicited ARP replies claiming `10.10.1.1` (the default gateway) maps to its own MAC address. Which attack is occurring, and what switch feature stops it?
- **ID Stem**: Tangkapan paket di VLAN kantor menunjukkan laptop karyawan mengirim balasan ARP tak diminta yang mengklaim `10.10.1.1` (gateway utama) menuju alamat MAC miliknya. Serangan apa ini, dan fitur switch mana yang menghentikannya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-7 Boundary Protection — Layer 2 Switch Safeguards | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** BGP route flapping; disable OSPF hello timers on the core router. | **ID:** BGP route flapping; nonaktifkan timer hello OSPF pada router inti.
  - _Rationale EN_: BGP/OSPF are Layer 3 routing protocols unrelated to local LAN ARP frames.
  - _Rationale ID_: BGP/OSPF adalah protokol perutean Layer 3 yang tidak terkait dengan frame ARP LAN.
- [KEY] `opt_1`: **EN:** ARP spoofing; enable Dynamic ARP Inspection and DHCP snooping. | **ID:** ARP spoofing; aktifkan Dynamic ARP Inspection dengan DHCP snooping.
  - _Rationale EN_: Correct: DAI validates ARP packets against the trusted DHCP snooping binding table to drop spoofed gateway claims.
  - _Rationale ID_: Benar: DAI memvalidasi paket ARP terhadap tabel ikatan DHCP snooping tepercaya untuk menolak klaim gateway palsu.
- [   ] `opt_2`: **EN:** SQL injection; deploy a cloud Web Application Firewall in front of the switch. | **ID:** SQL injection; pasang Web Application Firewall cloud di depan switch.
  - _Rationale EN_: ARP spoofing is a Layer 2 LAN attack, not a Layer 7 SQL query flaw.
  - _Rationale ID_: ARP spoofing adalah serangan LAN Layer 2, bukan celah kueri SQL Layer 7.
- [   ] `opt_3`: **EN:** DNS flood; block UDP/53 on laptops. | **ID:** DNS amplification; blokir port UDP 53 keluar pada laptop karyawan.
  - _Rationale EN_: ARP operates without IP/UDP ports at Layer 2.
  - _Rationale ID_: ARP bekerja tanpa port IP/UDP pada Layer 2.

- **Explanation (EN)**: ARP spoofing enables Layer 2 Man-in-the-Middle interception on shared VLANs; Dynamic ARP Inspection (DAI) drops forged IP-to-MAC mappings.
- **Explanation (ID)**: ARP spoofing memungkinkan intersepsi Man-in-the-Middle Layer 2 di VLAN bersama; Dynamic ARP Inspection (DAI) menjatuhkan pemetaan IP-ke-MAC palsu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0030 — iam_network | L4 (Evaluate / situational_judgment)

- **EN Stem**: An audit finds remote finance laptops configured with split-tunnel VPNs are uploading spreadsheets to unapproved personal cloud drives without corporate firewall logging. Which change restores egress visibility?
- **ID Stem**: Audit menemukan laptop keuangan jarak jauh dengan VPN split-tunnel mengunggah spreadsheet ke cloud pribadi tanpa tercatat firewall perusahaan. Perubahan mana yang memulihkan visibilitas keluar?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-17 Remote Access | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable VPN encryption to save battery. | **ID:** Nonaktifkan enkripsi VPN sepenuhnya untuk menghemat baterai laptop.
  - _Rationale EN_: Disabling VPN encryption exposes internal traffic in transit.
  - _Rationale ID_: Menonaktifkan enkripsi VPN memaparkan trafik internal saat transit.
- [   ] `opt_1`: **EN:** Permit local administrators to uninstall the corporate EDR agent. | **ID:** Izinkan administrator lokal menghapus instalasi agen EDR perusahaan.
  - _Rationale EN_: Removing EDR blinds endpoint monitoring.
  - _Rationale ID_: Menghapus EDR membutakan pemantauan endpoint.
- [KEY] `opt_2`: **EN:** Enforce full-tunnel VPN routing through corporate inspection. | **ID:** Terapkan perutean VPN full-tunnel melalui inspeksi kantor.
  - _Rationale EN_: Correct: Full-tunnel routing sends both corporate and internet traffic through enterprise firewall/DLP controls.
  - _Rationale ID_: Benar: Perutean full-tunnel mengarahkan trafik perusahaan maupun internet melalui firewall dan DLP kantor.
- [   ] `opt_3`: **EN:** Switch remote laptops from WPA3 Wi-Fi to open unencrypted hotel hotspots. | **ID:** Alihkan laptop jarak jauh dari Wi-Fi WPA3 ke hotspot hotel terbuka tanpa enkripsi.
  - _Rationale EN_: Open Wi-Fi increases local eavesdropping risk and does not add corporate logging.
  - _Rationale ID_: Wi-Fi terbuka memperbesar risiko penyadapan dan tidak menambah pencatatan perusahaan.

- **Explanation (EN)**: Full-tunnel VPNs ensure remote endpoints inherit corporate DNS filtering, firewall logging, and DLP inspection even on untrusted networks.
- **Explanation (ID)**: VPN full-tunnel memastikan endpoint jarak jauh tetap terlindungi penyaringan DNS, pencatatan firewall, dan inspeksi DLP kantor di jaringan tak tepercaya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0031 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: A code review reveals an internal portal stores user passwords as unsalted MD5 hashes. Why should the team migrate to Argon2id or bcrypt with unique per-user salts?
- **ID Stem**: Tinjauan kode mengungkap portal internal menyimpan kata sandi pengguna sebagai hash MD5 tanpa salt. Mengapa tim harus bermigrasi ke Argon2id atau bcrypt dengan salt unik per pengguna?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: IA-5(1) Password-Based Authentication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Argon2id allows helpdesk staff to decrypt and read forgotten passwords aloud. | **ID:** Argon2id memungkinkan staf helpdesk mendekripsi dan membacakan kata sandi yang lupa.
  - _Rationale EN_: Password hashes are one-way and should never be decryptable.
  - _Rationale ID_: Hash kata sandi bersifat satu arah dan tidak boleh dapat didekripsi.
- [   ] `opt_1`: **EN:** Removing salts makes database backups 50% smaller and faster to query. | **ID:** Menghapus salt membuat cadangan basis data 50% lebih kecil dan cepat.
  - _Rationale EN_: Salts are tiny strings and are essential for security, not optional bloat.
  - _Rationale ID_: Salt berukuran sangat kecil dan wajib demi keamanan.
- [   ] `opt_2`: **EN:** Wait 90 days before MD5 expires to SHA-1. | **ID:** MD5 otomatis kedaluwarsa setiap 90 hari kecuali dikonversi ke SHA-1.
  - _Rationale EN_: Hashes do not expire, and SHA-1 is also deprecated for password storage.
  - _Rationale ID_: Hash tidak kedaluwarsa, dan SHA-1 juga sudah usang untuk penyimpanan kata sandi.
- [KEY] `opt_3`: **EN:** Salts defeat rainbow tables and slow KDFs resist GPU cracking. | **ID:** Salt menggagalkan rainbow table dan KDF lambat menahan GPU.
  - _Rationale EN_: Correct: Per-user salts prevent identical-password hash collisions, and memory-hard KDFs slow offline cracking.
  - _Rationale ID_: Benar: Salt per pengguna mencegah tabrakan hash sandi identik, dan KDF lambat menghambat peretasan luring.

- **Explanation (EN)**: Per-user random salts thwart precomputed rainbow tables, while adaptive KDFs like Argon2id/bcrypt raise the computational cost of offline cracking.
- **Explanation (ID)**: Salt acak per pengguna menggagalkan rainbow table, sementara KDF adaptif seperti Argon2id/bcrypt meningkatkan biaya komputasi peretasan luring.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0032 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: An office uses a single shared Wi-Fi password (WPA2-PSK) that former contractors still remember. Which wireless upgrade gives each user individual revocable credentials?
- **ID Stem**: Kantor memakai satu kata sandi Wi-Fi bersama (WPA2-PSK) yang masih diingat mantan kontraktor. Peningkatan nirkabel mana yang memberi setiap pengguna kredensial individu yang dapat dicabut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-18 Wireless Access | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Deploy WPA3-Enterprise with 802.1X/RADIUS authentication. | **ID:** Terapkan WPA3-Enterprise dengan autentikasi 802.1X/RADIUS.
  - _Rationale EN_: Correct: Enterprise 802.1X ties access to individual AD/IdP accounts or device certs that can be revoked instantly.
  - _Rationale ID_: Benar: Enterprise 802.1X mengikat akses ke akun atau sertifikat individu yang dapat langsung dicabut.
- [   ] `opt_1`: **EN:** Hide the Wi-Fi SSID broadcast name while keeping the same shared PSK. | **ID:** Sembunyikan nama siaran SSID Wi-Fi sambil tetap memakai PSK bersama yang sama.
  - _Rationale EN_: Hidden SSIDs are trivial to sniff and do not revoke former contractors’ knowledge of the PSK.
  - _Rationale ID_: SSID tersembunyi mudah disadap dan tidak mencabut pengetahuan PSK mantan kontraktor.
- [   ] `opt_2`: **EN:** Downgrade access points to WEP-128 for legacy compatibility. | **ID:** Turunkan titik akses ke WEP-128 demi kompatibilitas perangkat lama.
  - _Rationale EN_: WEP is completely broken and crackable in seconds.
  - _Rationale ID_: WEP sudah patah sepenuhnya dan dapat diretas dalam hitungan detik.
- [   ] `opt_3`: **EN:** Enable WPS PIN setup on all conference-room access points. | **ID:** Aktifkan pengaturan PIN WPS pada seluruh titik akses ruang rapat.
  - _Rationale EN_: WPS PINs are vulnerable to brute-force attacks.
  - _Rationale ID_: PIN WPS rentan terhadap serangan brute-force.

- **Explanation (EN)**: WPA3-Enterprise (802.1X) eliminates shared PSKs and enables instant individual revocation when staff or contractors depart.
- **Explanation (ID)**: WPA3-Enterprise (802.1X) menghapus PSK bersama dan memungkinkan pencabutan akses individu seketika saat karyawan atau kontraktor keluar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0033 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: During a quarterly access review, an analyst identifies 25 Active Directory accounts that have not logged in for 150 days. What is the safest standard action?
- **ID Stem**: Dalam tinjauan akses kuartalan, analis menemukan 25 akun Active Directory yang tidak pernah login selama 150 hari. Apa tindakan standar yang paling aman?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-2 Account Management — Inactive Accounts | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Set a shared default password for housekeeping. | **ID:** Atur kata sandi akun tersebut ke satu string bawaan yang sama untuk kerapian.
  - _Rationale EN_: Setting a known shared password on active accounts invites trivial compromise.
  - _Rationale ID_: Menetapkan kata sandi bawaan bersama pada akun aktif memudahkan penyusupan.
- [KEY] `opt_1`: **EN:** Disable dormant accounts now and confirm with owners before deletion. | **ID:** Nonaktifkan akun pasif sekarang dan verifikasi sebelum hapus.
  - _Rationale EN_: Correct: Disabling blocks unauthorized login immediately while preserving audit trails pending owner confirmation.
  - _Rationale ID_: Benar: Penonaktifan langsung memblokir login tak sah sambil menjaga jejak audit hingga konfirmasi pemilik.
- [   ] `opt_2`: **EN:** Leave all 25 accounts active indefinitely in case former interns return. | **ID:** Biarkan ke-25 akun aktif tanpa batas waktu jika mantan pemagang kembali.
  - _Rationale EN_: Dormant accounts are prime targets for attackers because no owner notices anomalous logins.
  - _Rationale ID_: Akun pasif adalah target empuk penyerang karena tidak ada pemilik yang menyadari login aneh.
- [   ] `opt_3`: **EN:** Assign Domain Admin rights to the 25 accounts so IT can test them easily. | **ID:** Berikan hak Domain Admin ke 25 akun tersebut agar TI mudah mengujinya.
  - _Rationale EN_: Escalating privileges on unused accounts creates catastrophic exposure.
  - _Rationale ID_: Menaikkan hak akses akun tak terpakai menciptakan paparan yang sangat berbahaya.

- **Explanation (EN)**: NIST SP 800-53 AC-2(3) mandates automatic disabling of inactive accounts after a defined threshold (typically 35–90 days).
- **Explanation (ID)**: NIST SP 800-53 AC-2(3) mewajibkan penonaktifan otomatis akun tidak aktif setelah ambang waktu tertentu (umumnya 35–90 hari).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0034 — iam_network | L1 (Remember / conceptual)

- **EN Stem**: A junior analyst is categorizing security tools by OSI layer. Which pairing correctly matches a device or protocol to its primary OSI layer?
- **ID Stem**: Analis junior mengelompokkan alat keamanan berdasarkan lapisan OSI. Pasangan mana yang tepat mencocokkan perangkat atau protokol ke lapisan OSI utamanya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-7 Boundary Protection — Layered Network Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** TCP port numbers at Layer 2; Ethernet MACs at Layer 4; DNS queries at Layer 3. | **ID:** Nomor port TCP di Layer 2; MAC Ethernet di Layer 4; kueri DNS di Layer 3.
  - _Rationale EN_: TCP ports are Layer 4, MACs are Layer 2, and DNS is Layer 7.
  - _Rationale ID_: Port TCP di Layer 4, MAC di Layer 2, dan DNS di Layer 7.
- [   ] `opt_1`: **EN:** IPv4 packets at Layer 1; TLS certificates at Layer 2; RJ45 jacks at Layer 7. | **ID:** Paket IPv4 di Layer 1; sertifikat TLS di Layer 2; konektor RJ45 di Layer 7.
  - _Rationale EN_: RJ45 is Layer 1, IPv4 is Layer 3, and TLS/HTTPS sits above Layer 4.
  - _Rationale ID_: RJ45 di Layer 1, IPv4 di Layer 3, dan TLS/HTTPS berada di atas Layer 4.
- [KEY] `opt_2`: **EN:** MAC port security at L2; IP routing at L3; HTTP WAF at L7. | **ID:** Keamanan port MAC di L2; rute IP di L3; WAF di L7.
  - _Rationale EN_: Correct: Switching/MAC is Data Link (L2), IP is Network (L3), and HTTP WAF is Application (L7).
  - _Rationale ID_: Benar: Switching/MAC di Data Link (L2), IP di Network (L3), dan WAF HTTP di Application (L7).
- [   ] `opt_3`: **EN:** ARP frames at Layer 7; HTTP cookies at Layer 1; fiber cables at Layer 4. | **ID:** Frame ARP di Layer 7; cookie HTTP di Layer 1; kabel serat optik di Layer 4.
  - _Rationale EN_: Physical cables are Layer 1, ARP is Layer 2, and HTTP cookies are Layer 7.
  - _Rationale ID_: Kabel fisik di Layer 1, ARP di Layer 2, dan cookie HTTP di Layer 7.

- **Explanation (EN)**: Mapping protocols to OSI layers helps junior analysts pinpoint whether an issue is physical, switching (L2), routing (L3), port filtering (L4), or application (L7).
- **Explanation (ID)**: Memetakan protokol ke lapisan OSI membantu analis menentukan apakah gangguan berada di fisik, switching (L2), perutean (L3), port (L4), atau aplikasi (L7).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0035 — iam_network | L1 (Understand / conceptual)

- **EN Stem**: An internal HR web app skips user login whenever a request originates from the corporate `10.0.0.0/8` IP range. Why does this violate Zero Trust principles?
- **ID Stem**: Aplikasi web SDM internal melewati login pengguna setiap kali permintaan berasal dari rentang IP `10.0.0.0/8` kantor. Mengapa hal ini melanggar prinsip Zero Trust?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Protect (PR.AA) — Identity Management, Authentication, and Access Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Private RFC 1918 IP addresses cannot carry TLS-encrypted HTTPS traffic. | **ID:** Alamat IP privat RFC 1918 tidak dapat membawa trafik HTTPS terenkripsi TLS.
  - _Rationale EN_: Private IPs support HTTPS/TLS normally; the flaw is trusting IP location.
  - _Rationale ID_: IP privat mendukung HTTPS/TLS secara normal; celahnya adalah memercayai lokasi IP.
- [   ] `opt_1`: **EN:** Zero Trust requires disabling all internal firewalls in favor of open Wi-Fi. | **ID:** Zero Trust mewajibkan penonaktifan seluruh firewall internal demi Wi-Fi terbuka.
  - _Rationale EN_: Zero Trust strengthens segmentation and verification, not open access.
  - _Rationale ID_: Zero Trust memperkuat segmentasi dan verifikasi, bukan akses terbuka.
- [   ] `opt_2`: **EN:** Host HR apps on public IPs without VPN. | **ID:** Aplikasi SDM harus di-host pada alamat IPv4 publik tanpa VPN.
  - _Rationale EN_: Zero Trust focuses on explicit auth and device posture regardless of IP visibility.
  - _Rationale ID_: Zero Trust berfokus pada autentikasi eksplisit dan postur perangkat terlepas dari jenis IP.
- [KEY] `opt_3`: **EN:** Zero Trust bans IP-based trust and requires explicit verification. | **ID:** Zero Trust melarang kepercayaan IP dan wajib autentikasi.
  - _Rationale EN_: Correct: Any compromised host inside 10.0.0.0/8 could access HR data without authentication.
  - _Rationale ID_: Benar: Host mana pun yang disusupi di dalam 10.0.0.0/8 dapat mengakses data SDM tanpa autentikasi.

- **Explanation (EN)**: Zero Trust assumes breach on internal networks and enforces explicit per-request authentication, least-privilege authorization, and encrypted transport.
- **Explanation (ID)**: Zero Trust mengasumsikan jaringan internal dapat ditembus sehingga mewajibkan autentikasi eksplisit per permintaan, otorisasi minimal, dan enkripsi transport.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0036 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: A SIEM impossible-travel alert fires because a sales manager logged in from Singapore at 09:00 UTC and Amsterdam at 09:04 UTC. What is the analyst’s best first verification step?
- **ID Stem**: Peringatan impossible-travel SIEM muncul karena manajer penjualan login dari Singapura pukul 09:00 UTC dan Amsterdam pukul 09:04 UTC. Apa langkah verifikasi pertama terbaik analis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.2.3 — Incident Analysis & Correlation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Check if Amsterdam is a corporate VPN exit and inspect MFA logs. | **ID:** Cek apakah Amsterdam exit VPN kantor dan periksa log MFA.
  - _Rationale EN_: Correct: Correlating ASN/VPN ownership, managed device ID, and MFA telemetry separates benign VPN hops from compromise.
  - _Rationale ID_: Benar: Memeriksa kepemilikan ASN/VPN, ID perangkat terkelola, dan telemetri MFA membedakan VPN sah dari kompromi.
- [   ] `opt_1`: **EN:** Immediately format the sales manager’s laptop remotely without checking any logs. | **ID:** Segera format laptop manajer penjualan dari jarak jauh tanpa memeriksa log apa pun.
  - _Rationale EN_: Wiping a device before triage destroys business data and may be a false positive from a VPN.
  - _Rationale ID_: Menghapus perangkat sebelum triase merusak data kerja padahal bisa jadi false positive VPN.
- [   ] `opt_2`: **EN:** Close the alert automatically because 4 minutes is enough time to fly between cities. | **ID:** Tutup peringatan otomatis karena 4 menit cukup untuk terbang antar kota tersebut.
  - _Rationale EN_: Physical travel between Singapore and Amsterdam in 4 minutes is impossible.
  - _Rationale ID_: Perjalanan fisik antara Singapura dan Amsterdam dalam 4 menit tidak mungkin terjadi.
- [   ] `opt_3`: **EN:** Email staff to confirm they recall their passwords. | **ID:** Kirimkan kata sandi pengguna saat ini lewat email untuk memastikan ia masih mengingatnya.
  - _Rationale EN_: Never transmit passwords in email or verify identity by sending credentials.
  - _Rationale ID_: Jangan pernah mengirim kata sandi lewat email untuk memverifikasi identitas.

- **Explanation (EN)**: Impossible-travel alerts often trigger from commercial VPNs or mobile carrier relays; checking ASN, device compliance, and MFA events confirms true positives.
- **Explanation (ID)**: Peringatan impossible-travel sering dipicu VPN atau relay seluler; memeriksa ASN, kepatuhan perangkat, dan event MFA memastikan true positive.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0037 — iam_network | L2 (Apply / quantitative)

- **EN Stem**: A normal user averages 2 `/login` POST requests per 5-minute window, whereas a credential-stuffing bot sends 18 requests per minute. How many requests does the bot send in a 5-minute window?
- **ID Stem**: Pengguna normal rata-rata mengirim 2 permintaan POST `/login` per jendela 5 menit, sedangkan bot credential-stuffing mengirim 18 permintaan per menit. Berapa permintaan yang dikirim bot dalam 5 menit?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-7 Unsuccessful Logon Attempts | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 180 requests per 5-minute window | **ID:** 180 permintaan per jendela 5 menit
  - _Rationale EN_: 180 represents 10 minutes of bot traffic.
  - _Rationale ID_: 180 mewakili 10 menit trafik bot.
- [KEY] `opt_1`: **EN:** 90 requests per 5-minute window | **ID:** 90 permintaan per jendela 5 menit
  - _Rationale EN_: Correct: 18 requests/minute * 5 minutes = 90 requests.
  - _Rationale ID_: Benar: 18 permintaan/menit * 5 menit = 90 permintaan.
- [   ] `opt_2`: **EN:** 23 requests per 5-minute window | **ID:** 23 permintaan per jendela 5 menit
  - _Rationale EN_: 23 adds 18 + 5 instead of multiplying.
  - _Rationale ID_: 23 menjumlahkan 18 + 5 alih-alih mengalikan.
- [   ] `opt_3`: **EN:** 36 requests per 5-minute window | **ID:** 36 permintaan per jendela 5 menit
  - _Rationale EN_: 36 represents only 2 minutes of bot traffic.
  - _Rationale ID_: 36 hanya mewakili 2 menit trafik bot.

- **Explanation (EN)**: Comparing normal user bursts (2/5 min) with bot volume (90/5 min) lets analysts set a safe WAF rate limit (e.g., 15/5 min) with minimal false positives.
- **Explanation (ID)**: Membandingkan lonjakan pengguna normal (2/5 menit) dengan volume bot (90/5 menit) memungkinkan analis menetapkan batas WAF aman (mis. 15/5 menit).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0038 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: An external threat feed alerts that the company’s public egress IP `203.0.113.10` contacted a known C2 domain at `11:42:18 UTC`. Which internal log identifies the specific employee workstation behind NAT?
- **ID Stem**: Umpan ancaman eksternal memberi tahu IP keluar publik perusahaan `203.0.113.10` menghubungi domain C2 pukul `11:42:18 UTC`. Log internal mana yang mengidentifikasi workstation karyawan spesifik di balik NAT?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.2.2 — Signs of an Incident & Log Correlation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Local printer spooler history on the third-floor multifunction copier. | **ID:** Riwayat antrean cetak lokal pada mesin fotokopi multifungsi lantai tiga.
  - _Rationale EN_: Printer spoolers do not track outbound NAT web connections.
  - _Rationale ID_: Antrean cetak tidak mencatat koneksi web keluar di balik NAT.
- [   ] `opt_1`: **EN:** The building’s physical badge-reader entry log at the front lobby. | **ID:** Log pembaca kartu akses fisik gedung di lobi depan.
  - _Rationale EN_: Badge logs show physical entry, not which internal IP opened a C2 socket.
  - _Rationale ID_: Log kartu akses menunjukkan masuk fisik, bukan IP internal yang membuka soket C2.
- [KEY] `opt_2`: **EN:** Correlate firewall NAT or proxy logs at `11:42:18 UTC`. | **ID:** Cocokkan log NAT firewall atau proxy pukul `11:42:18 UTC`.
  - _Rationale EN_: Correct: NAT/proxy logs record the pre-NAT internal private IP and source port at the exact timestamp.
  - _Rationale ID_: Benar: Log NAT/proxy mencatat IP privat internal sebelum translasi dan port sumber pada stempel waktu tersebut.
- [   ] `opt_3`: **EN:** The public WHOIS registration record for `203.0.113.10`. | **ID:** Catatan registrasi WHOIS publik untuk `203.0.113.10`.
  - _Rationale EN_: WHOIS only lists the ISP or company owning the public IP, not internal workstations.
  - _Rationale ID_: WHOIS hanya menampilkan ISP atau perusahaan pemilik IP publik, bukan workstation internal.

- **Explanation (EN)**: Because NAT maps thousands of private IPs behind one public IP, firewall NAT session logs and web proxy logs are essential for internal host attribution.
- **Explanation (ID)**: Karena NAT memetakan ribuan IP privat di balik satu IP publik, log sesi NAT firewall dan proxy web wajib untuk atribusi host internal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0039 — secops_testing | L3 (Analyze / situational_judgment)

- **EN Stem**: An IDS fires a "Port Scan Detected" alert from `10.50.1.25` at 02:00 UTC. Checking the asset inventory confirms `10.50.1.25` is the authorized Qualys scanner during its scheduled Sunday window. How should the Tier-1 analyst classify it?
- **ID Stem**: IDS memicu peringatan "Port Scan Detected" dari `10.50.1.25` pukul 02:00 UTC. Inventaris aset memastikan `10.50.1.25` adalah pemindai Qualys resmi pada jadwal hari Minggu. Bagaimana analis Tier-1 mengklasifikasikannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.2.3 — Incident Analysis & False Positive Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Block `10.50.1.25` permanently and re-image the vulnerability scanner. | **ID:** Blokir `10.50.1.25` secara permanen dan instal ulang server pemindai kerentanan.
  - _Rationale EN_: Blocking an authorized scanner breaks vulnerability management.
  - _Rationale ID_: Memblokir pemindai resmi merusak program manajemen kerentanan.
- [   ] `opt_1`: **EN:** Escalate as a P1 ransomware outbreak to the CISO at 02:05 UTC. | **ID:** Eskalasi sebagai wabah ransomware P1 kepada CISO pukul 02:05 UTC.
  - _Rationale EN_: Escalating verified authorized scanning as P1 wastes executive response resources.
  - _Rationale ID_: Mengeskalasi pemindaian resmi terverifikasi sebagai P1 membuang sumber daya respons.
- [   ] `opt_2`: **EN:** Delete the IDS sensor configuration so port scans never log again. | **ID:** Hapus konfigurasi sensor IDS agar pemindaian port tidak pernah tercatat lagi.
  - _Rationale EN_: Disabling port-scan detection globally blinds the SOC to real attackers.
  - _Rationale ID_: Mematikan deteksi pemindaian port secara global membutakan SOC terhadap penyerang nyata.
- [KEY] `opt_3`: **EN:** Mark as expected authorized scan and tune scanner exclusion. | **ID:** Catat sebagai pemindaian resmi dan setel pengecualian IP.
  - _Rationale EN_: Correct: Authorized scheduled scanning is expected behavior; documenting evidence and tuning reduces alert fatigue.
  - _Rationale ID_: Benar: Pemindaian terjadwal resmi adalah perilaku wajar; dokumentasi bukti dan penyetelan menekan kelelahan peringatan.

- **Explanation (EN)**: Tier-1 triage verifies context (asset role, change window) before escalating; tuning known authorized scanners preserves signal-to-noise ratio.
- **Explanation (ID)**: Triase Tier-1 memverifikasi konteks (peran aset, jadwal perubahan) sebelum eskalasi; mengecualikan pemindai resmi menjaga rasio sinyal terhadap noise.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0040 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: An employee forwards an email whose display name reads `Microsoft Billing`, yet the actual sender domain is `billing@micr0soft-support.example` with a macro-enabled `.xlsm` attachment. What should the analyst do?
- **ID Stem**: Karyawan meneruskan email dengan nama tampilan `Microsoft Billing`, namun domain pengirim aslinya `billing@micr0soft-support.example` disertai lampiran `.xlsm` bermakro. Apa yang harus dilakukan analis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.3 — Containment of Phishing Campaigns | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Quarantine matching emails and block the lookalike sender domain. | **ID:** Karantina email serupa dan blokir domain tiruan tersebut.
  - _Rationale EN_: Correct: Typosquatted domains (`micr0soft`) with `.xlsm` macros are malicious phishing requiring tenant-wide purge.
  - _Rationale ID_: Benar: Domain tiruan (`micr0soft`) dengan makro `.xlsm` adalah phishing berbahaya yang perlu dibersihkan di seluruh tenant.
- [   ] `opt_1`: **EN:** Open the `.xlsm` file on a production finance PC and click "Enable Content" to read it. | **ID:** Buka berkas `.xlsm` di PC keuangan produksi dan klik "Enable Content" untuk membacanya.
  - _Rationale EN_: Enabling macros on a production host executes malicious payloads.
  - _Rationale ID_: Mengaktifkan makro pada host produksi mengeksekusi payload berbahaya.
- [   ] `opt_2`: **EN:** Trust the email display name `Microsoft Billing`. | **ID:** Percayai email tersebut karena nama tampilannya tertulis `Microsoft Billing`.
  - _Rationale EN_: Display names are arbitrary strings and are trivially spoofed.
  - _Rationale ID_: Nama tampilan hanyalah teks bebas yang sangat mudah dipalsukan.
- [   ] `opt_3`: **EN:** Reply to the sender asking them to resend the invoice as a `.exe` file. | **ID:** Balas pengirim untuk meminta mereka mengirim ulang faktur sebagai berkas `.exe`.
  - _Rationale EN_: Engaging attackers or requesting executables increases risk.
  - _Rationale ID_: Menghubungi penyerang atau meminta berkas `.exe` memperbesar risiko.

- **Explanation (EN)**: Phishing triage checks actual header domains and link targets rather than display names, followed by tenant-wide message quarantine.
- **Explanation (ID)**: Triase phishing memeriksa domain header dan tautan asli alih-alih nama tampilan, lalu mengarantina pesan serupa di seluruh kotak surat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0041 — secops_testing | L2 (Apply / conceptual)

- **EN Stem**: Before placing a new Linux web server into the DMZ, which hardening step best aligns with NIST SP 800-53 least-functionality guidelines?
- **ID Stem**: Sebelum menempatkan server web Linux baru ke dalam DMZ, langkah pengerasan mana yang paling sesuai dengan pedoman fungsi minimal NIST SP 800-53?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CM-7 Least Functionality & CM-6 Configuration Settings | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable the host firewall (`ufw`/`nftables`) to maximize HTTP throughput. | **ID:** Nonaktifkan firewall host (`ufw`/`nftables`) untuk memaksimalkan throughput HTTP.
  - _Rationale EN_: Removing host firewalls exposes every listening port on the server.
  - _Rationale ID_: Mematikan firewall host memaparkan seluruh port yang terbuka di server.
- [KEY] `opt_1`: **EN:** Disable Telnet, block root SSH login, and trim packages. | **ID:** Nonaktifkan Telnet, larang SSH root, dan pangkas paket.
  - _Rationale EN_: Correct: Removing plaintext services (Telnet), disabling root SSH, and trimming packages shrinks the attack surface.
  - _Rationale ID_: Benar: Menghapus layanan teks biasa (Telnet), melarang SSH root, dan memangkas paket memperkecil permukaan serangan.
- [   ] `opt_2`: **EN:** Enable FTP anonymous login so developers can upload files without passwords. | **ID:** Aktifkan login anonim FTP agar pengembang dapat mengunggah berkas tanpa kata sandi.
  - _Rationale EN_: Anonymous FTP creates unauthenticated file-upload exposure.
  - _Rationale ID_: FTP anonim membuka celah unggah berkas tanpa autentikasi.
- [   ] `opt_3`: **EN:** Set the SNMP community string to `public` with read-write permissions. | **ID:** Atur string komunitas SNMP ke `public` dengan izin baca-tulis.
  - _Rationale EN_: Default `public` read-write SNMP lets attackers reconfigure devices.
  - _Rationale ID_: SNMP baca-tulis bawaan `public` memungkinkan penyerang mengubah konfigurasi perangkat.

- **Explanation (EN)**: System hardening under NIST SP 800-53 CM-7 disables unnecessary ports/services, enforces encrypted admin protocols, and removes default credentials.
- **Explanation (ID)**: Pengerasan sistem menurut NIST SP 800-53 CM-7 menonaktifkan port/layanan tak perlu, mewajibkan protokol admin terenkripsi, dan menghapus kredensial bawaan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0042 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: An EDR alert reports that `WS-209` is rapidly encrypting local files and attempting SMB connections to the finance file server. What is the analyst’s immediate priority?
- **ID Stem**: Peringatan EDR melaporkan `WS-209` cepat mengenkripsi berkas lokal dan mencoba koneksi SMB ke server berkas keuangan. Apa prioritas langsung analis?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.3.1 — Containment Strategy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask the user to reboot `WS-209` and continue working on shared drives. | **ID:** Minta pengguna memulai ulang `WS-209` dan melanjutkan pekerjaan di drive bersama.
  - _Rationale EN_: Leaving the host networked risks further spread across SMB shares.
  - _Rationale ID_: Membiarkan host tetap terhubung jaringan berisiko menyebarkan enkripsi ke folder SMB.
- [   ] `opt_1`: **EN:** Disable SMB signing on the finance file server to speed up file access. | **ID:** Nonaktifkan SMB signing pada server berkas keuangan untuk mempercepat akses berkas.
  - _Rationale EN_: Weakening SMB security does not contain active ransomware.
  - _Rationale ID_: Melemahkan keamanan SMB tidak menghentikan ransomware aktif.
- [KEY] `opt_2`: **EN:** Isolate `WS-209` via EDR now to protect shared file servers. | **ID:** Isolasi `WS-209` via EDR sekarang guna melindungi file server.
  - _Rationale EN_: Correct: Cutting network access stops lateral SMB encryption of shared corporate drives.
  - _Rationale ID_: Benar: Memutus akses jaringan menghentikan enkripsi SMB lateral pada drive bersama perusahaan.
- [   ] `opt_3`: **EN:** Schedule an antivirus scan for next Sunday at 03:00 UTC. | **ID:** Jadwalkan pemindaian antivirus untuk hari Minggu depan pukul 03:00 UTC.
  - _Rationale EN_: Waiting days allows ransomware to encrypt shared file servers.
  - _Rationale ID_: Menunggu beberapa hari membiarkan ransomware mengenkripsi server berkas bersama.

- **Explanation (EN)**: Rapid network isolation is the primary short-term containment action for active ransomware to prevent lateral spread to network shares.
- **Explanation (ID)**: Isolasi jaringan cepat adalah tindakan kontainmen jangka pendek utama untuk ransomware aktif guna mencegah penyebaran ke folder jaringan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0043 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: A SOC blocks a malware sample by its SHA-256 hash, but an hour later the adversary appends a single null byte and re-delivers it. Why did the hash block fail, and what detects it reliably?
- **ID Stem**: SOC memblokir sampel malware lewat hash SHA-256, namun sejam kemudian penyerang menambah satu byte kosong dan mengirimnya ulang. Mengapa blokir hash gagal, dan apa yang mendeteksinya secara andal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.CM) — Behavioral & Signature Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** SHA-256 only matches `.txt` files, not `.exe`. | **ID:** Hash SHA-256 hanya mencocokkan berkas `.txt` dan mengabaikan biner `.exe` Windows.
  - _Rationale EN_: SHA-256 hashes any byte sequence regardless of file extension.
  - _Rationale ID_: SHA-256 meng-hash urutan byte apa pun tanpa memandang ekstensi berkas.
- [   ] `opt_1`: **EN:** Appending a null byte automatically signs the malware with a Microsoft certificate. | **ID:** Menambahkan byte kosong otomatis menandatangani malware dengan sertifikat Microsoft.
  - _Rationale EN_: Modifying a binary invalidates digital signatures rather than creating them.
  - _Rationale ID_: Mengubah isi biner justru merusak tanda tangan digital, bukan membuatnya.
- [   ] `opt_2`: **EN:** Antivirus engines cannot compute SHA-256 on files larger than 100 KB. | **ID:** Mesin antivirus tidak dapat menghitung SHA-256 pada berkas di atas 100 KB.
  - _Rationale EN_: SHA-256 works on files of virtually any size.
  - _Rationale ID_: SHA-256 bekerja pada berkas dengan ukuran hampir berapa pun.
- [KEY] `opt_3`: **EN:** 1-byte edits alter SHA-256 hashes; behavioral EDR catches TTPs. | **ID:** Edit 1 byte mengubah hash; EDR perilaku menangkap TTP.
  - _Rationale EN_: Correct: Avalanche effect changes SHA-256 completely, whereas behavioral rules detect TTPs regardless of file hash.
  - _Rationale ID_: Benar: Efek longsor mengubah SHA-256 sepenuhnya, sedangkan aturan perilaku mendeteksi TTP terlepas dari hash.

- **Explanation (EN)**: Because atomic hashes are trivial for attackers to mutate, mature SOCs pair hash blocklists with behavioral TTP detections.
- **Explanation (ID)**: Karena hash atomik mudah diubah penyerang, SOC yang matang memadukan daftar blokir hash dengan deteksi perilaku TTP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0044 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: An IT administrator replies to a critical vulnerability ticket stating, "Apache was patched last night, please close." What should the security analyst do before closing the ticket?
- **ID Stem**: Administrator TI membalas tiket kerentanan kritis dengan pesan, "Apache sudah ditambal semalam, silakan tutup." Apa yang harus dilakukan analis keamanan sebelum menutup tiket?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SI-2 Flaw Remediation — Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Run a verification scan or check package versions first. | **ID:** Jalankan pemindaian verifikasi atau cek versi paket dahulu.
  - _Rationale EN_: Correct: Independent verification confirms the patch took effect and services were restarted.
  - _Rationale ID_: Benar: Verifikasi independen memastikan tambalan aktif dan layanan telah dimulai ulang.
- [   ] `opt_1`: **EN:** Close the ticket immediately and delete the scanner’s historical baseline. | **ID:** Tutup tiket segera dan hapus data dasar historis pemindai.
  - _Rationale EN_: Closing without verification leaves unpatched services exposed if a restart was missed.
  - _Rationale ID_: Menutup tanpa verifikasi berisiko membiarkan layanan tetap rentan jika restart terlewat.
- [   ] `opt_2`: **EN:** Wait 12 months until the next annual penetration test to check the server. | **ID:** Tunggu 12 bulan hingga uji penetrasi tahunan berikutnya untuk memeriksa server.
  - _Rationale EN_: Waiting a year leaves critical exposures unverified.
  - _Rationale ID_: Menunggu setahun membiarkan paparan kritis tidak terverifikasi.
- [   ] `opt_3`: **EN:** Reboot the SIEM to auto-resolve tickets. | **ID:** Mulai ulang server SIEM agar seluruh tiket terbuka otomatis terselesaikan.
  - _Rationale EN_: Rebooting the SIEM does not validate or remediate Apache vulnerabilities.
  - _Rationale ID_: Memulai ulang SIEM tidak memvalidasi maupun memperbaiki kerentanan Apache.

- **Explanation (EN)**: Verification rescanning ensures patches were actually applied and running processes were restarted onto the fixed binary.
- **Explanation (ID)**: Pemindaian verifikasi memastikan tambalan benar-benar terpasang dan proses yang berjalan telah dimulai ulang memakai biner baru.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0045 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: An endpoint DLP alert reports an employee plugged an unapproved personal USB flash drive into a finance workstation and copied a customer CSV. What is the appropriate SOC response?
- **ID Stem**: Peringatan DLP endpoint melaporkan karyawan mencolokkan flash drive USB pribadi tak resmi ke workstation keuangan dan menyalin CSV pelanggan. Apa respons SOC yang tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: MP-7 Media Use — Removable Storage Restrictions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable endpoint DLP agents across finance to prevent future alerts. | **ID:** Nonaktifkan agen DLP endpoint di divisi keuangan untuk mencegah peringatan berikutnya.
  - _Rationale EN_: Disabling DLP removes visibility into unauthorized data transfers.
  - _Rationale ID_: Menonaktifkan DLP menghilangkan visibilitas terhadap transfer data tak sah.
- [KEY] `opt_1`: **EN:** Check DLP logs, notify the manager, and block USB drives. | **ID:** Cek log DLP, beri tahu manajer, dan blokir drive USB.
  - _Rationale EN_: Correct: Assessing what left the host, securing the media, and enforcing USB device control prevents data loss.
  - _Rationale ID_: Benar: Menilai data yang keluar, mengamankan media, dan menegakkan kontrol perangkat USB mencegah kebocoran.
- [   ] `opt_2`: **EN:** Ignore the alert because USB drives cannot transmit malware or exfiltrate data. | **ID:** Abaikan peringatan karena drive USB tidak dapat membawa malware atau mencuri data.
  - _Rationale EN_: Removable media is a classic vector for both malware ingress and data exfiltration.
  - _Rationale ID_: Media lepas-pasang adalah jalur klasik masuknya malware dan eksfiltrasi data.
- [   ] `opt_3`: **EN:** Ask the employee to plug the same USB drive into the domain controller to scan it. | **ID:** Minta karyawan mencolokkan drive USB yang sama ke pengendali domain untuk dipindai.
  - _Rationale EN_: Plugging an untrusted USB into a domain controller risks total domain compromise.
  - _Rationale ID_: Mencolokkan USB tak tepercaya ke pengendali domain berisiko mengompromikan seluruh domain.

- **Explanation (EN)**: NIST SP 800-53 MP-7 restricts unauthorized removable media; SOC responders must trace copied files and enforce endpoint USB controls.
- **Explanation (ID)**: NIST SP 800-53 MP-7 membatasi media lepas-pasang tak resmi; tim SOC harus melacak berkas yang disalin dan menegakkan kontrol USB.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0046 — secops_testing | L2 (Apply / analytical)

- **EN Stem**: During live triage on a Linux host, an analyst wants to list all listening TCP and UDP ports alongside their owning process IDs (PIDs). Which command provides this output?
- **ID Stem**: Saat triase langsung pada host Linux, analis ingin menampilkan seluruh port TCP dan UDP yang sedang mendengar beserta ID proses (PID) pemiliknya. Perintah mana yang memberikan keluaran ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.2 — Host Network Connection Triage | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** df -h /var/log | **ID:** df -h /var/log
  - _Rationale EN_: `df -h` reports filesystem disk space usage, not network sockets.
  - _Rationale ID_: `df -h` melaporkan pemakaian ruang disk, bukan soket jaringan.
- [   ] `opt_1`: **EN:** chmod 755 /tmp | **ID:** chmod 755 /tmp
  - _Rationale EN_: `chmod` alters directory permissions rather than listing open ports.
  - _Rationale ID_: `chmod` mengubah izin direktori, bukan menampilkan port terbuka.
- [KEY] `opt_2`: **EN:** sudo ss -tulpn | **ID:** sudo ss -tulpn
  - _Rationale EN_: Correct: `ss -tulpn` displays TCP/UDP listening sockets numerically with process names and PIDs.
  - _Rationale ID_: Benar: `ss -tulpn` menampilkan soket TCP/UDP yang mendengar secara numerik beserta nama proses dan PID.
- [   ] `opt_3`: **EN:** cat /etc/hostname | **ID:** cat /etc/hostname
  - _Rationale EN_: `/etc/hostname` only prints the machine’s local hostname.
  - _Rationale ID_: `/etc/hostname` hanya mencetak nama host mesin lokal.

- **Explanation (EN)**: `sudo ss -tulpn` is the modern Linux replacement for `netstat -tulpn`, letting analysts quickly map unexpected listening ports to rogue PIDs.
- **Explanation (ID)**: `sudo ss -tulpn` adalah pengganti modern `netstat -tulpn` di Linux yang memudahkan analis memetakan port terbuka tak wajar ke PID terkait.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0047 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: Nginx access logs show `198.51.100.14` requesting `/.env`, `/.git/config`, `/phpMyAdmin`, and 2,800 other paths within 90 seconds, all returning HTTP 404. What is happening?
- **ID Stem**: Log akses Nginx menunjukkan `198.51.100.14` meminta `/.env`, `/.git/config`, `/phpMyAdmin`, dan 2.800 jalur lain dalam 90 detik, semuanya berstatus HTTP 404. Apa yang terjadi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.CM) — Web Application Log Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Normal human shoppers clicking broken product links in the navigation bar. | **ID:** Pembeli manusia normal yang mengeklik tautan produk rusak di bilah navigasi.
  - _Rationale EN_: Human shoppers do not request 2,800 paths including `/.git/config` in 90 seconds.
  - _Rationale ID_: Pembeli normal tidak meminta 2.800 jalur termasuk `/.git/config` dalam 90 detik.
- [   ] `opt_1`: **EN:** A successful database dump exporting encrypted customer passwords. | **ID:** Ekspor basis data berhasil yang mengunduh kata sandi pelanggan terenkripsi.
  - _Rationale EN_: HTTP 404 indicates the requested paths were not found.
  - _Rationale ID_: HTTP 404 menandakan jalur yang diminta tidak ditemukan.
- [   ] `opt_2`: **EN:** Routine TLS certificate stapling checks by the corporate CDN. | **ID:** Pemeriksaan OCSP stapling sertifikat TLS rutin oleh CDN perusahaan.
  - _Rationale EN_: CDNs do not probe `/.env` or `/phpMyAdmin` thousands of times.
  - _Rationale ID_: CDN tidak memindai `/.env` atau `/phpMyAdmin` ribuan kali.
- [KEY] `opt_3`: **EN:** Automated web directory and config file enumeration. | **ID:** Enumerasi direktori web dan berkas konfigurasi otomatis.
  - _Rationale EN_: Correct: Rapid 404s across sensitive paths (`/.env`, `/.git/config`) are classic automated scanner probes.
  - _Rationale ID_: Benar: Lonjakan 404 cepat pada jalur sensitif (`/.env`, `/.git/config`) adalah ciri khas pemindai otomatis.

- **Explanation (EN)**: Monitoring bursts of HTTP 404s on sensitive paths helps analysts spot reconnaissance and verify that any `200` responses on `/.env` or `/.git` are investigated immediately.
- **Explanation (ID)**: Memantau lonjakan HTTP 404 pada jalur sensitif membantu analis mengenali pengintaian dan memastikan tidak ada respons `200` pada `/.env` atau `/.git`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0048 — secops_testing | L2 (Apply / quantitative)

- **EN Stem**: A Tier-1 SOC shift has 4 analysts, each dedicating 6 hours (360 minutes) of an 8-hour shift to alert triage. If each alert takes an average of 12 minutes, how many alerts can the shift triage?
- **ID Stem**: Shift SOC Tier-1 memiliki 4 analis, masing-masing mengalokasikan 6 jam (360 menit) dari shift 8 jam untuk triase peringatan. Jika rata-rata tiap peringatan memakan 12 menit, berapa peringatan yang dapat ditangani shift tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 2.4 — Incident Response Team Staffing & Workload | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 120 alerts per shift | **ID:** 120 peringatan per shift
  - _Rationale EN_: Correct: 360 / 12 = 30 alerts per analyst; 30 * 4 analysts = 120 alerts.
  - _Rationale ID_: Benar: 360 / 12 = 30 peringatan per analis; 30 * 4 analis = 120 peringatan.
- [   ] `opt_1`: **EN:** 30 alerts per shift | **ID:** 30 peringatan per shift
  - _Rationale EN_: 30 alerts is the capacity of 1 analyst, not 4 analysts.
  - _Rationale ID_: 30 peringatan adalah kapasitas 1 analis, bukan 4 analis.
- [   ] `opt_2`: **EN:** 160 alerts per shift | **ID:** 160 peringatan per shift
  - _Rationale EN_: 160 assumes 8 full hours (480 minutes) of nonstop triage with zero breaks or handoffs.
  - _Rationale ID_: 160 mengasumsikan 8 jam penuh (480 menit) tanpa jeda atau serah terima.
- [   ] `opt_3`: **EN:** 48 alerts per shift | **ID:** 48 peringatan per shift
  - _Rationale EN_: 48 miscalculates 4 * 12 instead of dividing 360 by 12.
  - _Rationale ID_: 48 salah mengalikan 4 * 12 alih-alih membagi 360 dengan 12.

- **Explanation (EN)**: Understanding shift triage capacity prevents alert backlogs and justifies SIEM tuning or SOAR automation when daily volume exceeds capacity.
- **Explanation (ID)**: Memahami kapasitas triase shift mencegah penumpukan peringatan dan menjadi dasar penyetelan SIEM atau otomasi SOAR saat volume melampaui kapasitas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0049 — secops_testing | L1 (Understand / conceptual)

- **EN Stem**: Why does a SIEM correlation rule that requires "10+ failed logins followed by 1 successful login from a new country within 5 minutes" perform better than alerting on every single failed login?
- **ID Stem**: Mengapa aturan korelasi SIEM yang mensyaratkan "10+ gagal login diikuti 1 login berhasil dari negara baru dalam 5 menit" lebih baik daripada memicu peringatan pada setiap gagal login tunggal?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.AE) — Event Correlation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It eliminates the need to collect firewall or endpoint logs in the SIEM. | **ID:** Aturan ini meniadakan kebutuhan mengumpulkan log firewall atau endpoint di SIEM.
  - _Rationale EN_: Correlation depends on collecting diverse logs, not eliminating them.
  - _Rationale ID_: Korelasi justru bergantung pada pengumpulan beragam log, bukan menghilangkannya.
- [KEY] `opt_1`: **EN:** It filters benign typos and highlights high-confidence account compromise sequences. | **ID:** Aturan ini menyaring salah ketik wajar dan menyoroti rangkaian kompromi akun berkeyakinan tinggi.
  - _Rationale EN_: Correct: Multi-event correlation turns noisy single typos into actionable compromise alerts.
  - _Rationale ID_: Benar: Korelasi multi-kejadian mengubah salah ketik tunggal yang bising menjadi peringatan kompromi yang akurat.
- [   ] `opt_2`: **EN:** It automatically encrypts all user passwords stored in Active Directory. | **ID:** Aturan ini otomatis mengenkripsi seluruh kata sandi pengguna di Active Directory.
  - _Rationale EN_: SIEM correlation analyzes logs and does not modify AD password storage.
  - _Rationale ID_: Korelasi SIEM menganalisis log dan tidak mengubah penyimpanan sandi AD.
- [   ] `opt_3`: **EN:** It disables MFA prompts globally whenever a user travels abroad. | **ID:** Aturan ini menonaktifkan prompt MFA secara global saat pengguna bepergian ke luar negeri.
  - _Rationale EN_: SIEM rules detect anomalies; they do not turn off MFA.
  - _Rationale ID_: Aturan SIEM mendeteksi anomali, bukan mematikan MFA.

- **Explanation (EN)**: Correlation rules combine sequence, threshold, and context to drastically reduce false positives compared to single-event triggers.
- **Explanation (ID)**: Aturan korelasi memadukan urutan, ambang batas, dan konteks untuk menekan false positive secara drastis dibanding pemicu kejadian tunggal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## GOOGLE-CYBERSEC-0050 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: An incident investigation confirms an attacker entered via TCP port 3389 (RDP) exposed directly to the internet using a guessed password. Which post-incident action prevents recurrence?
- **ID Stem**: Investigasi insiden memastikan penyerang masuk melalui port TCP 3389 (RDP) yang terbuka langsung ke internet memakai kata sandi tebakan. Tindakan pasca-insiden mana yang mencegah terulangnya kejadian?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.4.2 — Using Collected Incident Data for Hardening | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Change the RDP port from 3389 to 3390 with no firewall or MFA changes. | **ID:** Ubah port RDP dari 3389 ke 3390 tanpa perubahan firewall atau MFA.
  - _Rationale EN_: Port-obfuscation alone is trivially discovered by internet-wide scanners.
  - _Rationale ID_: Sekadar mengganti nomor port mudah ditemukan oleh pemindai internet.
- [   ] `opt_1`: **EN:** Turn off Windows Defender on the server so RDP connections feel faster. | **ID:** Matikan Windows Defender di server agar koneksi RDP terasa lebih cepat.
  - _Rationale EN_: Disabling endpoint protection increases post-compromise risk.
  - _Rationale ID_: Mematikan proteksi endpoint memperbesar risiko pasca-kompromi.
- [KEY] `opt_2`: **EN:** Block public RDP, require MFA VPN/bastion, and harden auth. | **ID:** Blokir RDP publik, wajibkan VPN/bastion ber-MFA, perkuat sandi.
  - _Rationale EN_: Correct: Closing public RDP and requiring MFA behind a VPN/bastion removes the root exposure.
  - _Rationale ID_: Benar: Menutup RDP publik dan mewajibkan MFA di balik VPN/bastion menghilangkan paparan akar masalah.
- [   ] `opt_3`: **EN:** Keep port 3389 open to the internet and only clear the Windows Security event log. | **ID:** Biarkan port 3389 terbuka ke internet dan hanya bersihkan log Windows Security.
  - _Rationale EN_: Clearing logs destroys evidence while leaving the exact entry vector open.
  - _Rationale ID_: Menghapus log merusak bukti sambil membiarkan celah masuk tetap terbuka.

- **Explanation (EN)**: NIST SP 800-61 lessons-learned actions target the root cause: removing direct internet exposure of administrative protocols and enforcing MFA.
- **Explanation (ID)**: Tindakan lessons-learned NIST SP 800-61 menyasar akar masalah: menutup paparan internet langsung pada protokol administrasi dan mewajibkan MFA.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

