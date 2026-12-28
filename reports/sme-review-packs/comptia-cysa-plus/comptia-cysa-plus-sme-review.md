# SME Offline Review Sheet — COMPTIA-CYSA-PLUS (v1.5.0)

- **Generated**: `2026-12-28T22:20:52.821Z`
- **Package Version**: `v1.5.0`
- **Package SHA-256**: `5ed047a67ff6e8d355851adba98baee426908decc6d12dc84cb9a759b334658d`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## COMPTIA-CYSA-PLUS-0001 — governance_risk | L2 (Apply / analytical)

- **EN Stem**: A regional bank SOC isolates a signed Trojan binary (Capability) communicating with 198.51.100.42 (Infrastructure). Using the Diamond Model of Intrusion Analysis, which pivot best uncovers additional adversary-controlled servers?
- **ID Stem**: SOC bank regional mengisolasi biner Trojan bertanda tangan (Capability) yang berkomunikasi ke 198.51.100.42 (Infrastructure). Dengan Diamond Model of Intrusion Analysis, pivot mana yang paling tepat mengungkap server kendali tambahan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Identify (ID.RA) — Threat Intelligence & Risk Assessment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable ICMP echo requests on branch perimeter firewalls. | **ID:** Nonaktifkan permintaan ICMP echo keluar di seluruh firewall perbatasan kantor cabang.
  - _Rationale EN_: Blocking ICMP does not identify linked C2 infrastructure or TLS-based malware channels.
  - _Rationale ID_: Memblokir ICMP tidak mengidentifikasi infrastruktur C2 terkait maupun kanal malware berbasis TLS.
- [KEY] `opt_1`: **EN:** Query passive DNS and TLS certificate hashes tied to 198.51.100.42 for shared hosting. | **ID:** Periksa passive DNS dan hash sertifikat TLS terkait 198.51.100.42 untuk infrastruktur bersama.
  - _Rationale EN_: Correct: Pivoting along Infrastructure attributes such as passive DNS and X.509 certificates exposes related adversary servers.
  - _Rationale ID_: Benar: Pivot pada atribut Infrastructure seperti passive DNS dan sertifikat X.509 mengungkap server terkait milik penyerang.
- [   ] `opt_2`: **EN:** Re-image the affected workstation immediately before capturing volatile process memory. | **ID:** Segera instal ulang workstation terdampak sebelum mengambil salinan memori proses volatil.
  - _Rationale EN_: Re-imaging destroys forensic evidence and does not pivot across external threat infrastructure.
  - _Rationale ID_: Instal ulang menghapus bukti forensik dan tidak menelusuri infrastruktur ancaman eksternal.
- [   ] `opt_3`: **EN:** Increase the SIEM retention window for Windows Security event logs to 365 days. | **ID:** Perpanjang masa simpan log Windows Security di SIEM menjadi 365 hari.
  - _Rationale EN_: Longer retention helps future audits but does not uncover related C2 nodes today.
  - _Rationale ID_: Retensi lebih lama membantu audit mendatang tetapi tidak mengungkap node C2 terkait saat ini.

- **Explanation (EN)**: In the Diamond Model, analysts pivot between vertices—such as from an Infrastructure IP to passive DNS, ASN, or TLS certificate metadata—to map related campaign assets.
- **Explanation (ID)**: Dalam Diamond Model, analis melakukan pivot antar-simpul—misalnya dari IP Infrastructure ke passive DNS, ASN, atau metadata sertifikat TLS—untuk memetakan aset kampanye terkait.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0002 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: An internet-facing VPN gateway has CVE-A (CVSS 9.8, EPSS 0.04, not in CISA KEV) and CVE-B (CVSS 8.6, EPSS 0.91, listed in CISA KEV). Which vulnerability should the vulnerability manager patch first?
- **ID Stem**: Gateway VPN menghadap internet memiliki CVE-A (CVSS 9.8, EPSS 0.04, tidak di CISA KEV) dan CVE-B (CVSS 8.6, EPSS 0.91, terdaftar di CISA KEV). Kerentanan mana yang harus ditambal lebih dahulu?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: RA-5 Vulnerability Monitoring and Scanning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Defer both patches until the quarterly change advisory board reviews vendor release notes. | **ID:** Tunda kedua tambalan hingga dewan perubahan kuartalan meninjau catatan rilis vendor.
  - _Rationale EN_: Delaying a CISA KEV flaw on an edge VPN gateway exposes the perimeter to active exploitation.
  - _Rationale ID_: Menunda celah CISA KEV pada gateway VPN tepi membuka perimeter terhadap eksploitasi aktif.
- [   ] `opt_1`: **EN:** Replace the VPN gateway with a jump host before evaluating either vulnerability. | **ID:** Ganti gateway VPN dengan jump host sebelum mengevaluasi kedua kerentanan tersebut.
  - _Rationale EN_: Architectural replacement is slow and unnecessary when emergency patching addresses the active KEV flaw.
  - _Rationale ID_: Penggantian arsitektur lambat dan tidak perlu ketika tambalan darurat mengatasi celah KEV aktif.
- [KEY] `opt_2`: **EN:** Patch CVE-B first because active KEV exploitation and 91% EPSS indicate imminent risk. | **ID:** Tambal CVE-B dahulu karena eksploitasi aktif KEV dan EPSS 91% menandakan risiko mendesak.
  - _Rationale EN_: Correct: Known exploited vulnerabilities with high EPSS scores carry immediate operational likelihood of compromise.
  - _Rationale ID_: Benar: Kerentanan yang sudah dieksploitasi aktif dengan EPSS tinggi memiliki peluang kompromi langsung.
- [   ] `opt_3`: **EN:** Patch CVE-A first because CVSS base score alone determines remediation urgency. | **ID:** Tambal CVE-A dahulu karena skor dasar CVSS saja yang menentukan urgensi perbaikan.
  - _Rationale EN_: CVSS measures severity, not exploit likelihood or active threat actor targeting.
  - _Rationale ID_: CVSS mengukur tingkat keparahan, bukan peluang eksploitasi atau target aktif penyerang.

- **Explanation (EN)**: Risk-based vulnerability management pairs CVSS severity with exploitability intelligence (EPSS and CISA KEV) so internet-facing assets with active exploitation are remediated first.
- **Explanation (ID)**: Manajemen kerentanan berbasis risiko memadukan keparahan CVSS dengan intelijen eksploitasi (EPSS dan CISA KEV) agar aset publik yang dieksploitasi aktif ditangani lebih dulu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0003 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: A SOC team scores vulnerabilities using Risk = (CVSS / 10) x EPSS x AssetWeight. A payment API has CVSS 8.0, EPSS 0.75, and AssetWeight 4.0. What is the resulting composite risk score?
- **ID Stem**: Tim SOC menghitung skor kerentanan dengan Risk = (CVSS / 10) x EPSS x AssetWeight. API pembayaran memiliki CVSS 8.0, EPSS 0.75, dan AssetWeight 4.0. Berapa skor risiko kompositnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Identify (ID.RA) — Risk Prioritization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 3.20 composite risk score | **ID:** Skor risiko komposit 3,20
  - _Rationale EN_: 3.20 omits the EPSS factor (0.80 x 4.0 = 3.20).
  - _Rationale ID_: 3,20 mengabaikan faktor EPSS (0,80 x 4,0 = 3,20).
- [   ] `opt_1`: **EN:** 0.60 composite risk score | **ID:** Skor risiko komposit 0,60
  - _Rationale EN_: 0.60 omits the AssetWeight multiplier (0.80 x 0.75 = 0.60).
  - _Rationale ID_: 0,60 mengabaikan pengali AssetWeight (0,80 x 0,75 = 0,60).
- [   ] `opt_2`: **EN:** 24.00 composite risk score | **ID:** Skor risiko komposit 24,00
  - _Rationale EN_: 24.00 forgets to divide CVSS by 10 before multiplying.
  - _Rationale ID_: 24,00 lupa membagi nilai CVSS dengan 10 sebelum mengalikan.
- [KEY] `opt_3`: **EN:** 2.40 composite risk score | **ID:** Skor risiko komposit 2,40
  - _Rationale EN_: Correct: (8.0 / 10) x 0.75 x 4.0 = 0.80 x 0.75 x 4.0 = 2.40.
  - _Rationale ID_: Benar: (8,0 / 10) x 0,75 x 4,0 = 0,80 x 0,75 x 4,0 = 2,40.

- **Explanation (EN)**: Normalizing CVSS to [0,1] before multiplying by EPSS and AssetWeight prevents scale distortion and highlights high-probability flaws on critical assets.
- **Explanation (ID)**: Menormalisasi CVSS ke [0,1] sebelum dikalikan EPSS dan AssetWeight mencegah distorsi skala dan menonjolkan celah berpeluang tinggi pada aset kritis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0004 — governance_risk | L1 (Understand / conceptual)

- **EN Stem**: While onboarding an industry ISAC threat feed into a SOAR platform, an analyst needs to explain the roles of STIX and TAXII. Which statement accurately distinguishes the two standards?
- **ID Stem**: Saat menghubungkan umpan ancaman ISAC ke platform SOAR, analis perlu menjelaskan peran STIX dan TAXII. Pernyataan mana yang membedakan kedua standar tersebut secara tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SI-5 Security Alerts, Advisories, and Directives | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** STIX defines JSON threat schemas and TAXII transports them over HTTPS. | **ID:** STIX menyusun skema ancaman JSON; TAXII mengirimkannya via HTTPS.
  - _Rationale EN_: Correct: STIX is the serialization schema and TAXII is the RESTful transport protocol.
  - _Rationale ID_: Benar: STIX adalah skema serialisasi dan TAXII adalah protokol transport berbasis RESTful.
- [   ] `opt_1`: **EN:** TAXII defines malware behavior schemas, while STIX encrypts Syslog packets at Layer 3. | **ID:** TAXII mendefinisikan skema perilaku malware, sedangkan STIX mengenkripsi paket Syslog di Layer 3.
  - _Rationale EN_: This reverses their roles and misidentifies STIX as a Layer 3 encryption protocol.
  - _Rationale ID_: Pernyataan ini membalik peran keduanya dan keliru menyebut STIX sebagai protokol enkripsi Layer 3.
- [   ] `opt_2`: **EN:** STIX replaces Sigma detection rules, while TAXII compiles YARA signatures for EDR agents. | **ID:** STIX menggantikan aturan deteksi Sigma, sedangkan TAXII mengompilasi tanda tangan YARA untuk EDR.
  - _Rationale EN_: STIX/TAXII exchange threat intelligence; they do not replace Sigma or compile YARA rules.
  - _Rationale ID_: STIX/TAXII mempertukarkan intelijen ancaman, bukan menggantikan Sigma atau mengompilasi aturan YARA.
- [   ] `opt_3`: **EN:** TAXII stores PCAP captures locally, while STIX assigns CVSS scores to open ports. | **ID:** TAXII menyimpan tangkapan PCAP secara lokal, sedangkan STIX memberi skor CVSS pada port terbuka.
  - _Rationale EN_: Neither standard is a PCAP repository or a port-level CVSS calculator.
  - _Rationale ID_: Keduanya bukan repositori PCAP maupun kalkulator CVSS berbasis port.

- **Explanation (EN)**: STIX (Structured Threat Information Expression) standardizes observables, indicators, and TTPs, while TAXII (Trusted Automated Exchange of Indicator Information) provides collections and channels over HTTPS.
- **Explanation (ID)**: STIX menstandarkan observable, indikator, dan TTP, sedangkan TAXII menyediakan koleksi dan kanal pertukaran otomatis melalui HTTPS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0005 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: Over 14 days, a new correlation rule generates 250 alerts. Analysts confirm 20 true positives and 230 false positives. What is the rule’s false-positive rate?
- **ID Stem**: Selama 14 hari, aturan korelasi baru menghasilkan 250 peringatan. Analis memastikan 20 true positive dan 230 false positive. Berapa rasio false-positive aturan tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.AE) — Adverse Event Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 95% false-positive rate | **ID:** Rasio false-positive 95%
  - _Rationale EN_: 95% overstates 230 / 250 by 3 percentage points.
  - _Rationale ID_: 95% melebihi hasil 230 / 250 sebesar 3 poin persentase.
- [KEY] `opt_1`: **EN:** 92% false-positive rate | **ID:** Rasio false-positive 92%
  - _Rationale EN_: Correct: 230 / 250 = 0.92, or 92%.
  - _Rationale ID_: Benar: 230 / 250 = 0,92 atau 92%.
- [   ] `opt_2`: **EN:** 8% false-positive rate | **ID:** Rasio false-positive 8%
  - _Rationale EN_: 8% (20 / 250) is the true-positive precision rate, not the false-positive rate.
  - _Rationale ID_: 8% (20 / 250) adalah rasio presisi true positive, bukan rasio false positive.
- [   ] `opt_3`: **EN:** 85% false-positive rate | **ID:** Rasio false-positive 85%
  - _Rationale EN_: 85% does not match 230 / 250.
  - _Rationale ID_: 85% tidak sesuai dengan hasil 230 / 250.

- **Explanation (EN)**: A 92% false-positive rate drives severe alert fatigue; the SOC should tune thresholds, add allowlists for benign admin tools, or enrich context before keeping the rule in production.
- **Explanation (ID)**: Rasio false-positive 92% memicu kelelahan analis; SOC perlu menyetel ambang batas, menambah pengecualian alat admin sah, atau memperkaya konteks aturan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0006 — governance_risk | L1 (Understand / situational_judgment)

- **EN Stem**: Two weeks after eradicating a credential-stuffing incident, a SaaS security lead schedules a post-incident review. Under NIST SP 800-61 Rev. 2, which outcome should this meeting prioritize?
- **ID Stem**: Dua minggu setelah memberantas insiden credential-stuffing, pimpinan keamanan SaaS menjadwalkan tinjauan pasca-insiden. Menurut NIST SP 800-61 Rev. 2, hasil mana yang harus diprioritaskan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.4 — Post-Incident Activity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Purge raw auth logs older than 7 days to cut cloud spend. | **ID:** Menghapus log autentikasi mentah yang lebih dari 7 hari guna menekan biaya penyimpanan cloud.
  - _Rationale EN_: Deleting logs prematurely harms forensic traceability and compliance obligations.
  - _Rationale ID_: Menghapus log terlalu cepat merusak ketertelusuran forensik dan kepatuhan audit.
- [   ] `opt_1`: **EN:** Publish full exploit payloads externally before internal remediation is verified. | **ID:** Mempublikasikan payload eksploitasi secara eksternal sebelum remediasi internal terverifikasi.
  - _Rationale EN_: Releasing exploit details prematurely increases exposure before controls are validated.
  - _Rationale ID_: Merilis detail eksploitasi terlalu dini memperbesar risiko sebelum kontrol divalidasi.
- [KEY] `opt_2`: **EN:** Record timeline, root cause, control gaps, and owned action items. | **ID:** Catat lini masa, akar masalah, celah kontrol, dan perbaikan berpemilik.
  - _Rationale EN_: Correct: Lessons learned converts incident findings into concrete procedural and technical improvements.
  - _Rationale ID_: Benar: Fase lessons learned mengubah temuan insiden menjadi perbaikan prosedur dan teknis yang terukur.
- [   ] `opt_3`: **EN:** Assign disciplinary penalties to the on-call analyst who escalated the initial alert. | **ID:** Menjatuhkan sanksi disiplin kepada analis jaga yang pertama kali menaikkan eskalasi peringatan.
  - _Rationale EN_: Blame-focused reviews discourage transparent reporting and fail to fix systemic control gaps.
  - _Rationale ID_: Tinjauan yang menyalahkan individu menghambat pelaporan terbuka dan gagal memperbaiki celah sistemik.

- **Explanation (EN)**: NIST SP 800-61 Rev. 2 emphasizes blameless lessons-learned reviews held soon after closure to refine playbooks, detection rules, and preventive controls.
- **Explanation (ID)**: NIST SP 800-61 Rev. 2 menekankan tinjauan pasca-insiden tanpa menyalahkan individu untuk menyempurnakan playbook, aturan deteksi, dan kontrol pencegahan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0007 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: A hospital radiology server runs a proprietary OS that cannot receive a vendor patch for an SMB RCE vulnerability without voiding FDA certification. Which compensating control best reduces risk?
- **ID Stem**: Server radiologi rumah sakit memakai OS khusus yang belum dapat ditambal untuk kerentanan SMB RCE tanpa membatalkan sertifikasi FDA. Kontrol kompensasi mana yang paling efektif?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-7 Boundary Protection & Compensating Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable host logging so SMB checks do not slow transfers. | **ID:** Nonaktifkan pencatatan log di host agar inspeksi SMB tidak memperlambat transfer citra.
  - _Rationale EN_: Disabling logging blinds the SOC to exploitation attempts.
  - _Rationale ID_: Menonaktifkan log membuat SOC buta terhadap upaya eksploitasi.
- [   ] `opt_1`: **EN:** Change the default local administrator password to a shorter 8-character string. | **ID:** Ubah kata sandi administrator lokal bawaan menjadi string 8 karakter yang lebih pendek.
  - _Rationale EN_: Weakening password length increases credential risk and does not mitigate SMB RCE.
  - _Rationale ID_: Memperpendek kata sandi memperbesar risiko kredensial dan tidak memitigasi SMB RCE.
- [   ] `opt_2`: **EN:** Move the server onto the guest Wi-Fi subnet to separate it from clinical PCs. | **ID:** Pindahkan server ke subnet Wi-Fi tamu untuk memisahkannya dari PC klinis.
  - _Rationale EN_: Placing a critical server on guest Wi-Fi exposes it to untrusted devices.
  - _Rationale ID_: Menempatkan server kritis di Wi-Fi tamu justru memaparkannya ke perangkat tak tepercaya.
- [KEY] `opt_3`: **EN:** Isolate the server in a dedicated VLAN and allowlist SMB clients. | **ID:** Isolasi server di VLAN khusus dan batasi SMB hanya untuk host resmi.
  - _Rationale EN_: Correct: Network segmentation and strict protocol allowlisting prevent lateral SMB exploitation.
  - _Rationale ID_: Benar: Segmentasi jaringan dan daftar izin protokol ketat mencegah eksploitasi SMB lateral.

- **Explanation (EN)**: Under NIST SP 800-53, compensating controls such as VLAN microsegmentation, IPS virtual patching, and strict ACLs mitigate unpatchable legacy risks.
- **Explanation (ID)**: Dalam NIST SP 800-53, kontrol kompensasi seperti mikrosegmentasi VLAN, virtual patching IPS, dan ACL ketat memitigasi risiko sistem lawas yang tak dapat ditambal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0008 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: An enterprise SIEM ingests 2,000 events per second (EPS) at an average of 500 bytes per event. Approximately how much raw storage (in GB, using 1 GB = 10^9 bytes) is needed for 30 days of retention?
- **ID Stem**: SIEM perusahaan menyerap 2.000 event per detik (EPS) dengan rata-rata 500 byte per event. Kira-kira berapa kapasitas penyimpanan mentah (dalam GB, 1 GB = 10^9 byte) untuk retensi 30 hari?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AU-4 Audit Log Storage Capacity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 2,592 GB of raw storage | **ID:** 2.592 GB penyimpanan mentah
  - _Rationale EN_: Correct: 2,000 * 500 = 1,000,000 B/s; * 86,400 s/day = 86.4 GB/day; * 30 days = 2,592 GB.
  - _Rationale ID_: Benar: 2.000 * 500 = 1.000.000 B/detik; * 86.400 detik/hari = 86,4 GB/hari; * 30 hari = 2.592 GB.
- [   ] `opt_1`: **EN:** 864 GB of raw storage | **ID:** 864 GB penyimpanan mentah
  - _Rationale EN_: 864 GB covers only 10 days of retention instead of 30 days.
  - _Rationale ID_: 864 GB hanya mencukupi 10 hari retensi, bukan 30 hari.
- [   ] `opt_2`: **EN:** 5,184 GB of raw storage | **ID:** 5.184 GB penyimpanan mentah
  - _Rationale EN_: 5,184 GB corresponds to 1,000 bytes per event or 60 days.
  - _Rationale ID_: 5.184 GB sesuai dengan 1.000 byte per event atau 60 hari.
- [   ] `opt_3`: **EN:** 1,296 GB of raw storage | **ID:** 1.296 GB penyimpanan mentah
  - _Rationale EN_: 1,296 GB corresponds to 15 days or 1,000 EPS.
  - _Rationale ID_: 1.296 GB sesuai dengan 15 hari atau 1.000 EPS.

- **Explanation (EN)**: Accurate SIEM capacity planning prevents silent log truncation and ensures compliance windows are met during incident investigations.
- **Explanation (ID)**: Perencanaan kapasitas SIEM yang akurat mencegah pemotongan log diam-diam dan memastikan masa retensi kepatuhan terpenuhi saat investigasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0009 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: A critical remote code execution flaw is announced in a popular open-source compression library. How can an AppSec analyst most reliably determine which internal microservices include it as a transitive dependency?
- **ID Stem**: Celah eksekusi kode jarak jauh kritis diumumkan pada pustaka kompresi sumber terbuka populer. Bagaimana analis AppSec paling andal menemukan layanan mikro internal yang memakainya secara transitif?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Govern (GV.SC) — Cybersecurity Supply Chain Risk Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask each developer to manually grep their local laptop’s browser download history. | **ID:** Minta setiap pengembang mencari riwayat unduhan peramban laptop secara manual.
  - _Rationale EN_: Manual checks miss build-time transitive packages and are error-prone.
  - _Rationale ID_: Pemeriksaan manual melewatkan paket transitif saat build dan rawan kesalahan.
- [KEY] `opt_1`: **EN:** Query centralized CycloneDX or SPDX SBOM artifacts generated in CI/CD build pipelines. | **ID:** Periksa artefak SBOM CycloneDX atau SPDX terpusat yang dihasilkan di pipeline CI/CD.
  - _Rationale EN_: Correct: SBOMs record direct and transitive component versions for rapid exposure queries.
  - _Rationale ID_: Benar: SBOM mencatat versi komponen langsung maupun transitif untuk penelusuran paparan yang cepat.
- [   ] `opt_2`: **EN:** Inspect outbound DNS query logs for the library’s public GitHub repository domain. | **ID:** Periksa log kueri DNS keluar menuju domain repositori GitHub publik pustaka tersebut.
  - _Rationale EN_: Runtime containers rarely query GitHub DNS at runtime, missing affected services.
  - _Rationale ID_: Kontainer runtime jarang melakukan kueri DNS ke GitHub saat berjalan sehingga layanan terdampak terlewat.
- [   ] `opt_3`: **EN:** Run an external port scan against production load balancers to detect library versions. | **ID:** Jalankan pemindaian port eksternal pada load balancer produksi untuk mendeteksi versi pustaka.
  - _Rationale EN_: External port scans cannot enumerate internal transitive dependencies inside application packages.
  - _Rationale ID_: Pemindaian port eksternal tidak dapat mengenumerasi dependensi transitif di dalam paket aplikasi.

- **Explanation (EN)**: NIST CSF 2.0 GV.SC emphasizes supply chain visibility; maintaining machine-readable SBOMs (SPDX/CycloneDX) enables instant dependency impact mapping.
- **Explanation (ID)**: NIST CSF 2.0 GV.SC menekankan visibilitas rantai pasok; pemeliharaan SBOM terstruktur (SPDX/CycloneDX) memungkinkan pemetaan dampak dependensi secara instan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0010 — governance_risk | L2 (Apply / quantitative)

- **EN Stem**: An attacker compromises a host at 02:00 UTC. The SIEM fires an alert at 05:30 UTC, and the SOC isolates and eradicates the host by 07:00 UTC. What are the incident’s TTD and TTR?
- **ID Stem**: Penyerang mengompromikan host pukul 02:00 UTC. SIEM memicu peringatan pukul 05:30 UTC, dan SOC mengisolasi serta memberantas host pukul 07:00 UTC. Berapa TTD dan TTR insiden ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3 — Incident Handling Metrics & Reporting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** TTD is 1.5 hours and TTR is 3.5 hours. | **ID:** TTD adalah 1,5 jam dan TTR adalah 3,5 jam.
  - _Rationale EN_: This swaps Time to Detect and Time to Respond.
  - _Rationale ID_: Angka ini menukar Time to Detect dengan Time to Respond.
- [   ] `opt_1`: **EN:** TTD is 3.5 hours and TTR is 5.0 hours. | **ID:** TTD adalah 3,5 jam dan TTR adalah 5,0 jam.
  - _Rationale EN_: TTR starts at detection (05:30), not initial compromise (02:00).
  - _Rationale ID_: TTR dihitung sejak deteksi (05:30), bukan sejak kompromi awal (02:00).
- [KEY] `opt_2`: **EN:** TTD is 3.5 hours and TTR is 1.5 hours. | **ID:** TTD adalah 3,5 jam dan TTR adalah 1,5 jam.
  - _Rationale EN_: Correct: Detection took 05:30 - 02:00 = 3.5 h; Response took 07:00 - 05:30 = 1.5 h.
  - _Rationale ID_: Benar: Deteksi memakan 05:30 - 02:00 = 3,5 jam; Respons memakan 07:00 - 05:30 = 1,5 jam.
- [   ] `opt_3`: **EN:** TTD is 5.0 hours and TTR is 3.5 hours. | **ID:** TTD adalah 5,0 jam dan TTR adalah 3,5 jam.
  - _Rationale EN_: 5.0 hours is total dwell time from compromise to eradication, not TTD.
  - _Rationale ID_: 5,0 jam adalah total dwell time dari kompromi hingga pemberantasan, bukan TTD.

- **Explanation (EN)**: Separating Time to Detect (dwell before alerting) from Time to Respond (containment and eradication speed) helps SOC leaders target telemetry gaps versus playbook bottlenecks.
- **Explanation (ID)**: Memisahkan Time to Detect dari Time to Respond membantu pimpinan SOC membedakan celah telemetri dengan hambatan playbook.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0011 — governance_risk | L2 (Synthesize / conceptual)

- **EN Stem**: Before launching a weekly threat hunt across finance endpoints, which formulation represents a strong, testable threat-hunting hypothesis?
- **ID Stem**: Sebelum memulai perburuan ancaman mingguan di endpoint keuangan, rumusan mana yang merupakan hipotesis threat hunting yang kuat dan dapat diuji?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.CM) — Continuous Monitoring & Hunting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Finance laptops might be compromised by unknown malware somewhere on the network. | **ID:** Laptop keuangan mungkin disusupi malware tak dikenal di suatu tempat dalam jaringan.
  - _Rationale EN_: This statement is too vague to guide targeted queries or validate findings.
  - _Rationale ID_: Pernyataan ini terlalu kabur untuk memandu kueri terarah atau memvalidasi temuan.
- [   ] `opt_1`: **EN:** Rotate passwords every 30 days to stop phishing. | **ID:** Semua karyawan harus mengganti kata sandi setiap 30 hari untuk menghentikan phishing.
  - _Rationale EN_: Password rotation is a policy control, not a testable threat-hunting hypothesis.
  - _Rationale ID_: Rotasi kata sandi adalah kontrol kebijakan, bukan hipotesis perburuan ancaman.
- [   ] `opt_2`: **EN:** Firewall throughput spikes on Mondays because backups run during business hours. | **ID:** Throughput firewall melonjak pada hari Senin karena cadangan berjalan saat jam kerja.
  - _Rationale EN_: Backup traffic explains capacity load rather than an adversary TTP hypothesis.
  - _Rationale ID_: Trafik cadangan menjelaskan beban kapasitas, bukan hipotesis TTP penyerang.
- [KEY] `opt_3`: **EN:** Adversaries abuse rundll32.exe to load unsigned DLLs from AppData paths. | **ID:** Penyerang memakai rundll32.exe untuk memuat DLL tak bertanda tangan dari AppData.
  - _Rationale EN_: Correct: It names a specific technique, binary, target path, and observable telemetry artifact.
  - _Rationale ID_: Benar: Hipotesis ini menyebut teknik spesifik, biner, jalur target, dan artefak telemetri yang terukur.

- **Explanation (EN)**: Structured threat hunting starts with a falsifiable hypothesis grounded in threat intelligence, specifying the suspected behavior and the logs or EDR telemetry needed to test it.
- **Explanation (ID)**: Threat hunting terstruktur dimulai dari hipotesis yang dapat diuji berbasis intelijen ancaman, memuat perilaku yang dicurigai serta telemetri untuk membuktikannya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0012 — governance_risk | L2 (Apply / situational_judgment)

- **EN Stem**: An analyst acquires a forensic disk image from a terminated employee’s laptop involved in suspected IP theft. Which practice is essential to preserve legal admissibility?
- **ID Stem**: Analis mengambil citra disk forensik dari laptop karyawan yang diberhentikan dalam kasus dugaan pencurian kekayaan intelektual. Praktik mana yang wajib menjaga keabsahan hukum bukti?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.3.2 — Evidence Gathering and Handling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use a write blocker, record SHA-256 hashes, and log every custody transfer. | **ID:** Gunakan write blocker, catat hash SHA-256, dan dokumentasikan setiap serah terima bukti.
  - _Rationale EN_: Correct: Write blocking prevents alteration, while SHA-256 and custody logs prove integrity.
  - _Rationale ID_: Benar: Write blocker mencegah perubahan, sedangkan SHA-256 dan log kustodi membuktikan integritas.
- [   ] `opt_1`: **EN:** Boot the original laptop directly into Windows to copy user documents onto USB. | **ID:** Nyalakan laptop asli langsung ke Windows untuk menyalin dokumen pengguna ke USB.
  - _Rationale EN_: Booting the live OS modifies timestamps, registry keys, and unallocated space.
  - _Rationale ID_: Menyalakan OS asli mengubah stempel waktu, registri, dan ruang disk yang belum teralokasi.
- [   ] `opt_2`: **EN:** Compress the evidence folder with ZIP and email it to legal counsel. | **ID:** Kompres folder bukti dengan ZIP lalu kirimkan melalui email ke tim hukum.
  - _Rationale EN_: Copying files without disk imaging and custody tracking breaks forensic integrity.
  - _Rationale ID_: Menyalin berkas tanpa imaging disk dan pelacakan kustodi merusak integritas forensik.
- [   ] `opt_3`: **EN:** Run antivirus full scan on the suspect drive prior to creating an image. | **ID:** Jalankan pemindaian penuh antivirus pada drive tersangka sebelum membuat citra disk.
  - _Rationale EN_: Antivirus quarantine modifies or deletes artifacts on the original media.
  - _Rationale ID_: Karantina antivirus mengubah atau menghapus artefak pada media asli.

- **Explanation (EN)**: NIST SP 800-61 Rev. 2 requires preserving evidence integrity via write-blocked acquisition, cryptographic hashing, and continuous chain-of-custody documentation.
- **Explanation (ID)**: NIST SP 800-61 Rev. 2 mewajibkan penjagaan integritas bukti melalui akuisisi dengan write blocker, hashing kriptografis, dan dokumentasi rantai kustodi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0013 — governance_risk | L4 (Evaluate / situational_judgment)

- **EN Stem**: At 04:00 UTC, an analyst confirms exfiltration of 40,000 customer records containing EU personal data. Which action should the SOC take immediately after initiating containment?
- **ID Stem**: Pukul 04:00 UTC, analis memastikan eksfiltrasi 40.000 data pribadi pelanggan Uni Eropa. Tindakan apa yang harus segera diambil SOC setelah memulai kontainmen?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 2.3.3 — Incident Response Coordination | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Send raw database dumps of affected customers to an external threat-intel forum. | **ID:** Kirimkan salinan mentah basis data pelanggan terdampak ke forum intelijen ancaman eksternal.
  - _Rationale EN_: Sharing raw PII externally constitutes a secondary data breach.
  - _Rationale ID_: Membagikan PII mentah ke pihak luar merupakan pelanggaran data sekunder.
- [KEY] `opt_1`: **EN:** Escalate confirmed scope and timeline to Legal, DPO, and incident command leadership. | **ID:** Eskalasikan cakupan dan lini masa terkonfirmasi ke tim Hukum, DPO, dan pimpinan insiden.
  - _Rationale EN_: Correct: Legal and the Data Protection Officer assess statutory notification clocks such as GDPR 72-hour rules.
  - _Rationale ID_: Benar: Tim Hukum dan DPO menilai tenggat pelaporan hukum seperti batas 72 jam GDPR.
- [   ] `opt_2`: **EN:** Post a public advisory on social media before verifying which tables were accessed. | **ID:** Unggah pengumuman publik di media sosial sebelum memverifikasi tabel yang diakses.
  - _Rationale EN_: Unverified public statements create legal liability and spread inaccurate scope.
  - _Rationale ID_: Pernyataan publik yang belum terverifikasi menimbulkan risiko hukum dan informasi keliru.
- [   ] `opt_3`: **EN:** Wait until full forensic recovery completes next month before informing executive leadership. | **ID:** Tunggu hingga pemulihan forensik selesai bulan depan sebelum melapor ke pimpinan eksekutif.
  - _Rationale EN_: Delaying executive and privacy escalation violates regulatory notification windows.
  - _Rationale ID_: Menunda eskalasi ke eksekutif dan tim privasi melanggar tenggat pelaporan regulasi.

- **Explanation (EN)**: NIST SP 800-61 Rev. 2 stresses predefined coordination with legal, privacy, and executive stakeholders once personal data compromise is confirmed.
- **Explanation (ID)**: NIST SP 800-61 Rev. 2 menekankan koordinasi terencana dengan tim hukum, privasi, dan eksekutif begitu kompromi data pribadi terkonfirmasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0014 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: A detection engineer writes a KQL hunt to catch malicious PowerShell droppers while minimizing admin noise. Which Sysmon Event ID 1 combination provides the highest-fidelity signal?
- **ID Stem**: Insinyur deteksi menulis kueri KQL untuk menangkap dropper PowerShell berbahaya sekaligus menekan noise admin. Kombinasi Sysmon Event ID 1 mana yang memberi sinyal paling akurat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.AE) — Event Correlation & Telemetry | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** CommandLine contains Get-Date executed interactively by a domain administrator. | **ID:** CommandLine memuat Get-Date yang dijalankan interaktif oleh administrator domain.
  - _Rationale EN_: Benign interactive cmdlets like Get-Date produce pure false positives.
  - _Rationale ID_: Cmdlet interaktif normal seperti Get-Date hanya menghasilkan false positive.
- [   ] `opt_1`: **EN:** ParentImage is explorer.exe launching chrome.exe with standard HTTPS arguments. | **ID:** ParentImage adalah explorer.exe yang membuka chrome.exe dengan argumen HTTPS standar.
  - _Rationale EN_: Users launching Chrome from Explorer is routine desktop activity.
  - _Rationale ID_: Pengguna membuka Chrome dari Explorer adalah aktivitas desktop rutin.
- [KEY] `opt_2`: **EN:** ParentImage is WINWORD.EXE and CommandLine includes -EncodedCommand flags. | **ID:** ParentImage adalah WINWORD.EXE dan CommandLine memuat flag -EncodedCommand.
  - _Rationale EN_: Correct: Office applications spawning encoded PowerShell is a high-confidence malicious execution pattern.
  - _Rationale ID_: Benar: Aplikasi Office yang memicu PowerShell terenkode merupakan pola eksekusi berbahaya berkeyakinan tinggi.
- [   ] `opt_3`: **EN:** Image is svchost.exe running under NT AUTHORITY\SYSTEM at boot. | **ID:** Image adalah svchost.exe yang berjalan di bawah NT AUTHORITY\SYSTEM saat boot.
  - _Rationale EN_: svchost.exe running as SYSTEM at startup is normal Windows service behavior.
  - _Rationale ID_: svchost.exe sebagai SYSTEM saat startup adalah perilaku normal layanan Windows.

- **Explanation (EN)**: Correlating suspicious parent-child process trees (e.g., Office -> PowerShell) with obfuscation flags (-enc/-EncodedCommand) sharply reduces false positives compared to matching powershell.exe alone.
- **Explanation (ID)**: Mengkorelasikan pohon proses induk-anak yang mencurigakan (misalnya Office -> PowerShell) dengan flag obfuskasi (-enc) jauh menekan false positive.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0015 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: A SOAR playbook ingests impossible-travel alerts from an identity provider. Which design balances rapid containment with protection against false-positive business disruption?
- **ID Stem**: Playbook SOAR menerima peringatan impossible-travel dari penyedia identitas. Desain mana yang menyeimbangkan kontainmen cepat sekaligus mencegah gangguan bisnis akibat false positive?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: IR-4 Incident Handling — Automated Response Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Automatically delete the user’s Active Directory object within 5 seconds of any alert. | **ID:** Hapus objek Active Directory pengguna secara otomatis dalam 5 detik setelah setiap peringatan.
  - _Rationale EN_: Permanent account deletion on an unverified alert causes severe operational disruption.
  - _Rationale ID_: Penghapusan akun permanen pada peringatan yang belum terverifikasi menimbulkan gangguan operasional berat.
- [   ] `opt_1`: **EN:** Shut down the primary domain controller whenever three impossible-travel alerts occur. | **ID:** Matikan pengendali domain utama setiap kali muncul tiga peringatan impossible-travel.
  - _Rationale EN_: Halting a domain controller causes a company-wide authentication outage.
  - _Rationale ID_: Mematikan pengendali domain menyebabkan kelumpuhan autentikasi seluruh perusahaan.
- [   ] `opt_2`: **EN:** Forward raw alerts to a Slack channel with no enrichment or ticketing. | **ID:** Teruskan peringatan mentah ke kanal Slack tanpa pengayaan atau pencatatan tiket.
  - _Rationale EN_: Unenriched chat forwarding defeats SOAR orchestration and lacks auditability.
  - _Rationale ID_: Meneruskan peringatan mentah ke chat menghilangkan manfaat orkestrasi SOAR dan jejak audit.
- [KEY] `opt_3`: **EN:** Auto-enrich IP context, then gate account disablement on analyst approval. | **ID:** Perkaya konteks IP otomatis, lalu minta persetujuan analis sebelum menonaktifkan akun.
  - _Rationale EN_: Correct: Automated enrichment speeds triage while human-in-the-loop approval prevents locking out executives on VPNs.
  - _Rationale ID_: Benar: Pengayaan otomatis mempercepat triase sementara persetujuan analis mencegah pemblokiran akun eksekutif di VPN.

- **Explanation (EN)**: Effective SOAR engineering automates deterministic enrichment (threat intel, asset owner, recent MFA logs) and places human approval gates on high-impact containment actions.
- **Explanation (ID)**: Rekayasa SOAR yang efektif mengotomatiskan pengayaan deterministik dan menempatkan persetujuan manusia pada tindakan kontainmen berdampak besar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0016 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: An API gateway log records `POST /api/v1/preview?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/`. Which attack is the requester attempting, and what is the immediate architectural fix?
- **ID Stem**: Log API gateway mencatat `POST /api/v1/preview?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/`. Serangan apa yang dicoba, dan apa perbaikan arsitektural langsungnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: API7:2023 Server-Side Request Forgery (SSRF) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** SSRF to IMDS; enforce IMDSv2 tokens and block link-local traffic. | **ID:** SSRF ke IMDS; wajibkan token IMDSv2 dan blokir akses link-local keluar.
  - _Rationale EN_: Correct: 169.254.169.254 is the cloud instance metadata endpoint; IMDSv2 and egress allowlists block SSRF credential theft.
  - _Rationale ID_: Benar: 169.254.169.254 adalah endpoint metadata instans cloud; IMDSv2 dan daftar izin keluar memblokir pencurian kredensial.
- [   ] `opt_1`: **EN:** Reflected XSS targeting browsers; enable HTTP Strict Transport Security headers. | **ID:** Reflected XSS menyasar peramban; aktifkan header HTTP Strict Transport Security.
  - _Rationale EN_: HSTS enforces HTTPS for browsers and does not prevent server-side requests to 169.254.169.254.
  - _Rationale ID_: HSTS memaksa HTTPS pada peramban dan tidak mencegah permintaan sisi server ke 169.254.169.254.
- [   ] `opt_2`: **EN:** Blind SQLi; switch DB connections to named pipes. | **ID:** Blind SQL injection; ubah string koneksi basis data dari TCP ke named pipes.
  - _Rationale EN_: The payload targets an HTTP metadata IP, not a SQL query parser.
  - _Rationale ID_: Payload menyasar IP metadata HTTP, bukan parser kueri SQL.
- [   ] `opt_3`: **EN:** ARP cache poisoning; enable port security with sticky MAC addresses on switches. | **ID:** ARP cache poisoning; aktifkan port security dengan alamat MAC statis di switch.
  - _Rationale EN_: This is an L7 API parameter attack, not an L2 LAN ARP spoofing attack.
  - _Rationale ID_: Ini serangan parameter API L7, bukan serangan spoofing ARP di L2 LAN.

- **Explanation (EN)**: OWASP API Top 10 highlights SSRF (API7) as a major cloud risk; enforcing IMDSv2 (session-oriented PUT token) and restricting outbound server fetches prevents metadata credential theft.
- **Explanation (ID)**: OWASP API Top 10 menyoroti SSRF (API7) sebagai risiko cloud utama; mewajibkan IMDSv2 dan membatasi fetch keluar server mencegah pencurian kredensial metadata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0017 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: API logs show one authenticated JWT user sending 4,200 sequential requests to `GET /api/invoices/10001` through `14200` within two minutes, receiving HTTP 200 on each. What vulnerability is being exploited?
- **ID Stem**: Log API menunjukkan satu pengguna JWT mengirim 4.200 permintaan berurutan ke `GET /api/invoices/10001` hingga `14200` dalam dua menit dan mendapat HTTP 200. Kerentanan apa yang dieksploitasi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: API1:2023 Broken Object Level Authorization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Buffer overflow in TLS record parsing causing heap corruption. | **ID:** Buffer overflow pada penguraian rekaman TLS yang merusak memori heap.
  - _Rationale EN_: Normal HTTP 200 responses for sequential IDs reflect missing authorization, not memory corruption.
  - _Rationale ID_: Respons HTTP 200 normal untuk ID berurutan menandakan kurangnya otorisasi, bukan korupsi memori.
- [KEY] `opt_1`: **EN:** Broken Object Level Authorization (BOLA) exposing cross-tenant records. | **ID:** Broken Object Level Authorization (BOLA) yang membocorkan data lintas penyewa.
  - _Rationale EN_: Correct: The endpoint validates the JWT but fails to verify whether the caller owns the requested invoice ID.
  - _Rationale ID_: Benar: Endpoint memvalidasi JWT tetapi gagal memeriksa kepemilikan objek invoice oleh pemanggil.
- [   ] `opt_2`: **EN:** Cross-Site Request Forgery (CSRF) abusing ambient browser session cookies. | **ID:** Cross-Site Request Forgery (CSRF) yang menyalahgunakan cookie sesi peramban.
  - _Rationale EN_: Sequential API enumeration with a Bearer JWT is BOLA, not a cross-origin browser CSRF attack.
  - _Rationale ID_: Enumerasi API berurutan dengan token JWT adalah BOLA, bukan serangan CSRF peramban.
- [   ] `opt_3`: **EN:** DNS cache poisoning redirecting API traffic to a rogue resolver. | **ID:** DNS cache poisoning yang mengarahkan trafik API ke resolver palsu.
  - _Rationale EN_: The traffic reached the legitimate API server and returned HTTP 200 from application logic.
  - _Rationale ID_: Trafik mencapai server API sah dan mengembalikan HTTP 200 dari logika aplikasi.

- **Explanation (EN)**: BOLA (OWASP API1:2023) occurs when APIs rely solely on authentication without enforcing per-object ownership checks, enabling rapid data scraping.
- **Explanation (ID)**: BOLA (OWASP API1:2023) terjadi ketika API hanya memeriksa autentikasi tanpa memvalidasi hak akses per objek, memungkinkan pengikisan data massal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0018 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: Passive DNS logs show an internal server sending 900 TXT queries per hour to subdomains like `a9f3c8e1b2d470...09a.c2-sync.example`. Which behavior does this telemetry most strongly indicate?
- **ID Stem**: Log passive DNS menunjukkan server internal mengirim 900 kueri TXT per jam ke subdomain seperti `a9f3c8e1b2d470...09a.c2-sync.example`. Perilaku apa yang paling kuat ditunjukkan telemetri ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.CM) — Network Anomaly Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Routine NTP clock sync across Linux workstations. | **ID:** Sinkronisasi jam NTP standar pada workstation Linux yang tergabung ke domain.
  - _Rationale EN_: NTP uses UDP/123 and does not encode payloads in DNS TXT queries.
  - _Rationale ID_: NTP memakai UDP/123 dan tidak menyandikan payload dalam kueri DNS TXT.
- [   ] `opt_1`: **EN:** Automated Let’s Encrypt certificate renewal using HTTP-01 challenge files. | **ID:** Pembaruan sertifikat Let’s Encrypt otomatis memakai berkas tantangan HTTP-01.
  - _Rationale EN_: HTTP-01 challenges occur over port 80 HTTP, not hundreds of encoded TXT queries.
  - _Rationale ID_: Tantangan HTTP-01 berjalan melalui HTTP port 80, bukan ratusan kueri TXT tersandi.
- [KEY] `opt_2`: **EN:** DNS tunneling hiding C2 traffic inside long high-entropy subdomains. | **ID:** DNS tunneling menyembunyikan trafik C2 di dalam subdomain berentropi tinggi.
  - _Rationale EN_: Correct: Long, high-entropy hex/base32 subdomains paired with high TXT volume indicate DNS tunneling.
  - _Rationale ID_: Benar: Subdomain panjang berentropi tinggi disertai volume TXT tinggi menandakan DNS tunneling.
- [   ] `opt_3`: **EN:** Normal SPF record validation triggered by outbound marketing newsletters. | **ID:** Validasi rekaman SPF normal yang dipicu pengiriman buletin pemasaran keluar.
  - _Rationale EN_: SPF lookups query the apex domain once per session, not 900 unique high-entropy subdomains.
  - _Rationale ID_: Pencarian SPF memeriksa domain utama, bukan 900 subdomain unik berentropi tinggi.

- **Explanation (EN)**: DNS tunneling bypasses perimeter firewalls by encapsulating data in long, high-entropy subdomain labels and TXT/CNAME responses.
- **Explanation (ID)**: DNS tunneling melewati firewall perbatasan dengan membungkus data dalam label subdomain panjang berentropi tinggi dan respons TXT/CNAME.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0019 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: An endpoint claims to run Chrome in its HTTP User-Agent, yet Zeek telemetry shows a rare JA3 hash matching a Python requests library connecting every 60 seconds. What does this discrepancy reveal?
- **ID Stem**: Sebuah endpoint mengaku memakai Chrome pada HTTP User-Agent, namun telemetri Zeek mencatat hash JA3 langka milik pustaka Python requests setiap 60 detik. Apa arti ketidaksesuaian ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SI-4 System Monitoring — Encrypted Traffic Metadata | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Chrome automatically downgraded its TLS ClientHello to use Python cipher suites. | **ID:** Chrome secara otomatis menurunkan TLS ClientHello ke suite sandi milik Python.
  - _Rationale EN_: Browsers do not adopt Python’s TLS ClientHello fingerprint.
  - _Rationale ID_: Peramban tidak mengadopsi sidik jari TLS ClientHello milik Python.
- [   ] `opt_1`: **EN:** The corporate proxy stripped TLS encryption and replaced the certificate chain. | **ID:** Proxy perusahaan melepas enkripsi TLS dan mengganti rantai sertifikat.
  - _Rationale EN_: Proxy TLS inspection affects server-side certificates, not the client’s original JA3 ClientHello.
  - _Rationale ID_: Inspeksi TLS proxy memengaruhi sertifikat server, bukan JA3 ClientHello asli dari klien.
- [   ] `opt_2`: **EN:** DNS-over-HTTPS (DoH) is caching expired AAAA records on the local NIC. | **ID:** DNS-over-HTTPS (DoH) menyimpan rekaman AAAA kedaluwarsa pada NIC lokal.
  - _Rationale EN_: DoH caching does not alter a browser’s TLS ClientHello cipher/extension order.
  - _Rationale ID_: Cache DoH tidak mengubah urutan sandi dan ekstensi TLS ClientHello peramban.
- [KEY] `opt_3`: **EN:** A scripted C2 beacon is spoofing a browser User-Agent over TLS. | **ID:** Beacon C2 berskrip memalsukan User-Agent peramban di atas koneksi TLS.
  - _Rationale EN_: Correct: Mismatched User-Agent and JA3 TLS fingerprint with fixed 60-second intervals indicate automated C2 beaconing.
  - _Rationale ID_: Benar: Ketidakcocokan User-Agent dengan sidik jari TLS JA3 berinterval tetap 60 detik menandakan beacon C2 otomatis.

- **Explanation (EN)**: JA3 fingerprinting hashes the TLS ClientHello fields before encryption begins, exposing custom implants or scripts that forge HTTP User-Agent headers.
- **Explanation (ID)**: Sidik jari JA3 meng-hash field TLS ClientHello sebelum enkripsi dimulai, mengungkap skrip atau implan yang memalsukan header HTTP User-Agent.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0020 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: An executive receives a wire-transfer request showing `From: ceo@corp.example`. Headers show `spf=pass (smtp.mailfrom=promo-relay.net)` and `dkim=none`, resulting in `dmarc=fail`. Why did DMARC fail?
- **ID Stem**: Seorang eksekutif menerima permintaan transfer dana dengan `From: ceo@corp.example`. Header menunjukkan `spf=pass (smtp.mailfrom=promo-relay.net)` dan `dkim=none`, sehingga `dmarc=fail`. Mengapa DMARC gagal?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SI-8 Spam Protection & Email Authentication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** SPF passed for promo-relay.net, failing alignment with corp.example. | **ID:** SPF lulus untuk promo-relay.net, gagal selaras dengan domain corp.example.
  - _Rationale EN_: Correct: DMARC requires identifier alignment between the authenticated domain and the RFC5322.From domain.
  - _Rationale ID_: Benar: DMARC mewajibkan penyelarasan identitas antara domain terautentikasi dengan domain pada header From.
- [   ] `opt_1`: **EN:** DMARC always rejects messages whenever DKIM signatures use RSA-2048 keys. | **ID:** DMARC selalu menolak pesan setiap kali tanda tangan DKIM memakai kunci RSA-2048.
  - _Rationale EN_: RSA-2048 is standard for DKIM; here DKIM was absent (`dkim=none`).
  - _Rationale ID_: RSA-2048 adalah standar DKIM; di sini DKIM tidak ada (`dkim=none`).
- [   ] `opt_2`: **EN:** SPF only validates IPv6 addresses and ignores IPv4 sending relays. | **ID:** SPF hanya memvalidasi alamat IPv6 dan mengabaikan relay pengirim IPv4.
  - _Rationale EN_: SPF supports both IPv4 and IPv6 mechanisms.
  - _Rationale ID_: SPF mendukung mekanisme IPv4 maupun IPv6.
- [   ] `opt_3`: **EN:** The receiving mail server disabled TLS 1.3 opportunistic encryption. | **ID:** Server email penerima menonaktifkan enkripsi oportunistik TLS 1.3.
  - _Rationale EN_: Transport TLS does not govern DMARC domain alignment.
  - _Rationale ID_: Enkripsi transport TLS tidak menentukan penyelarasan domain DMARC.

- **Explanation (EN)**: Spoofers often pass SPF using their own envelope MailFrom domain; DMARC catches this by requiring alignment with the visible From domain via SPF or DKIM.
- **Explanation (ID)**: Penyerang sering meloloskan SPF memakai domain MailFrom milik mereka; DMARC mendeteksinya karena mewajibkan penyelarasan dengan domain From.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0021 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: A WAF alert logs `GET /items?cat=1%20UNION%20SELECT%20null,table_name,null%20FROM%20information_schema.tables--`. Besides blocking the IP, what is the root engineering remediation?
- **ID Stem**: Peringatan WAF mencatat `GET /items?cat=1%20UNION%20SELECT%20null,table_name,null%20FROM%20information_schema.tables--`. Selain memblokir IP, apa perbaikan rekayasa utamanya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: ASVS V5.3 — Output Encoding and Injection Prevention | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Grant the web database user SYSADMIN privileges so queries never fail. | **ID:** Berikan hak SYSADMIN kepada pengguna basis data web agar kueri tidak pernah gagal.
  - _Rationale EN_: Excessive DB privileges dramatically worsen SQL injection impact.
  - _Rationale ID_: Hak akses DB berlebih justru memperparah dampak SQL injection secara drastis.
- [KEY] `opt_1`: **EN:** Use parameterized prepared statements with strict input validation. | **ID:** Gunakan prepared statement berparameter dengan validasi tipe ketat.
  - _Rationale EN_: Correct: Parameterized queries separate SQL code from untrusted user input, eliminating SQL injection.
  - _Rationale ID_: Benar: Kueri berparameter memisahkan kode SQL dari input pengguna sehingga mengeliminasi SQL injection.
- [   ] `opt_2`: **EN:** Switch the web server from Apache to Nginx while keeping string concatenation. | **ID:** Ganti server web dari Apache ke Nginx sambil mempertahankan penggabungan string kueri.
  - _Rationale EN_: Changing the web proxy does not fix SQL concatenation inside application code.
  - _Rationale ID_: Mengganti proxy web tidak memperbaiki penggabungan string SQL di kode aplikasi.
- [   ] `opt_3`: **EN:** Disable HTTP compression on the API gateway to hide response sizes. | **ID:** Nonaktifkan kompresi HTTP di API gateway untuk menyembunyikan ukuran respons.
  - _Rationale EN_: Disabling gzip does not stop UNION-based SQL data extraction.
  - _Rationale ID_: Menonaktifkan gzip tidak menghentikan ekstraksi data SQL berbasis UNION.

- **Explanation (EN)**: OWASP ASVS requires parameterized queries (prepared statements) and least-privilege DB accounts to prevent SQL injection at the source.
- **Explanation (ID)**: OWASP ASVS mewajibkan kueri berparameter (prepared statements) serta akun basis data berhak akses minimal untuk mencegah SQL injection.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0022 — architecture_eng | L3 (Analyze / analytical)

- **EN Stem**: NetFlow records from a DMZ sensor show 192.0.2.77 sending 6,000 one-packet flows (44 bytes each, TCP flags `S` only) across ports 1–6000 on a web server. What activity occurred?
- **ID Stem**: Catatan NetFlow dari sensor DMZ menunjukkan 192.0.2.77 mengirim 6.000 aliran satu paket (masing-masing 44 byte, flag TCP `S` saja) ke port 1–6000 server web. Aktivitas apa yang terjadi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.CM) — Network Service Discovery Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Normal BGP route convergence between core perimeter routers. | **ID:** Konvergensi rute BGP normal antar router perbatasan inti.
  - _Rationale EN_: BGP uses TCP port 179 between peers, not sequential scans 1–6000.
  - _Rationale ID_: BGP memakai TCP port 179 antar peer, bukan pemindaian berurutan 1–6000.
- [   ] `opt_1`: **EN:** An ICMP Smurf amplification flood targeting broadcast addresses. | **ID:** Banjir amplifikasi ICMP Smurf yang menyasar alamat siaran.
  - _Rationale EN_: Smurf floods use ICMP echo requests, whereas these flows are TCP SYN packets.
  - _Rationale ID_: Banjir Smurf memakai ICMP echo request, sedangkan aliran ini berupa paket TCP SYN.
- [KEY] `opt_2`: **EN:** A TCP SYN stealth port scan probing for listening services. | **ID:** Pemindaian port TCP SYN stealth untuk mencari layanan yang terbuka.
  - _Rationale EN_: Correct: Single-packet SYN flows across thousands of sequential ports are classic SYN scan telemetry.
  - _Rationale ID_: Benar: Aliran SYN satu paket ke ribuan port berurutan adalah telemetri klasik pemindaian SYN.
- [   ] `opt_3`: **EN:** A large TLS file upload transferring encrypted backups to the DMZ. | **ID:** Unggahan berkas TLS berukuran besar untuk mengirim cadangan terenkripsi ke DMZ.
  - _Rationale EN_: File uploads transfer multi-packet established streams on one port, not 6,000 SYN-only ports.
  - _Rationale ID_: Unggahan berkas memakai aliran banyak paket pada satu port, bukan 6.000 port SYN saja.

- **Explanation (EN)**: NetFlow metadata (packets=1, bytes~40–60, flags=SYN, sequential dst_port) lets analysts spot port reconnaissance even without full packet capture.
- **Explanation (ID)**: Metadata NetFlow (paket=1, byte~40–60, flag=SYN, dst_port berurutan) memungkinkan analis mengenali pengintaian port tanpa tangkapan paket penuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0023 — architecture_eng | L4 (Evaluate / situational_judgment)

- **EN Stem**: A cloud security posture scan flags a customer-facing Kubernetes pod configured with `privileged: true` and a hostPath mount of `/var/run/docker.sock`. What is the primary security risk?
- **ID Stem**: Pemindaian postur keamanan cloud menandai pod Kubernetes publik dengan `privileged: true` dan mount hostPath `/var/run/docker.sock`. Apa risiko keamanan utamanya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-6 Least Privilege & SC-39 Process Isolation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** TLS certificates inside the Ingress controller will expire prematurely. | **ID:** Sertifikat TLS di dalam Ingress controller akan kedaluwarsa lebih cepat.
  - _Rationale EN_: Pod privilege settings do not affect Ingress certificate validity dates.
  - _Rationale ID_: Pengaturan hak istimewa pod tidak memengaruhi masa berlaku sertifikat Ingress.
- [   ] `opt_1`: **EN:** Kubernetes DNS resolution will switch from CoreDNS to NetBIOS. | **ID:** Resolusi DNS Kubernetes akan beralih dari CoreDNS ke NetBIOS.
  - _Rationale EN_: Container privileges do not alter cluster DNS protocols.
  - _Rationale ID_: Hak istimewa kontainer tidak mengubah protokol DNS klaster.
- [   ] `opt_2`: **EN:** Horizontal Pod Autoscaler will double replica counts during idle hours. | **ID:** Horizontal Pod Autoscaler akan menggandakan jumlah replika saat jam sepi.
  - _Rationale EN_: Autoscaling depends on CPU/custom metrics, not hostPath mounts.
  - _Rationale ID_: Penskalaan otomatis bergantung pada metrik CPU/kustom, bukan mount hostPath.
- [KEY] `opt_3`: **EN:** App compromise enables container escape and node takeover. | **ID:** Kompromi aplikasi memungkinkan pelarian kontainer dan pengambilalihan node.
  - _Rationale EN_: Correct: Privileged mode and host Docker socket access allow launching root host containers.
  - _Rationale ID_: Benar: Mode privileged dan akses soket Docker host memungkinkan peluncuran kontainer root di host.

- **Explanation (EN)**: Removing `privileged: true`, dropping unnecessary Linux capabilities, and forbidding host socket mounts uphold least privilege in container architectures.
- **Explanation (ID)**: Menghapus `privileged: true`, memangkas kapabilitas Linux, dan melarang mount soket host menjaga prinsip hak akses minimal pada arsitektur kontainer.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0024 — architecture_eng | L2 (Apply / conceptual)

- **EN Stem**: After a stored XSS flaw exposed user session cookies in a support forum, which architectural combination provides both root remediation and defense in depth?
- **ID Stem**: Setelah celah stored XSS membocorkan cookie sesi pengguna di forum dukungan, kombinasi arsitektur mana yang memberi perbaikan akar masalah sekaligus pertahanan berlapis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-OWASP-STANDARDS` — OWASP Application Security Verification Standard (ASVS), API Security Top 10 & Cheat Sheets (Section: ASVS V5.3 & V14.4 — HTTP Security Headers | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use context-aware encoding, HttpOnly cookies, and a nonce-based CSP. | **ID:** Terapkan encoding sesuai konteks, cookie HttpOnly, dan CSP berbasis nonce.
  - _Rationale EN_: Correct: Encoding stops injection, HttpOnly blocks document.cookie access, and CSP restricts inline script execution.
  - _Rationale ID_: Benar: Encoding mencegah injeksi, HttpOnly memblokir akses document.cookie, dan CSP membatasi skrip sebaris.
- [   ] `opt_1`: **EN:** Store tokens in localStorage with regex filters. | **ID:** Simpan token sesi di localStorage dan andalkan filter regex sisi klien saja.
  - _Rationale EN_: localStorage is readable by JavaScript during XSS, and client-side filters are easily bypassed.
  - _Rationale ID_: localStorage dapat dibaca JavaScript saat XSS, dan filter sisi klien mudah dilewati.
- [   ] `opt_2`: **EN:** Increase session cookie expiration to 90 days and disable CORS headers. | **ID:** Perpanjang masa berlaku cookie sesi menjadi 90 hari dan nonaktifkan header CORS.
  - _Rationale EN_: Longer lifetimes worsen stolen-cookie impact and disabling CORS does not stop same-origin XSS.
  - _Rationale ID_: Masa berlaku lebih lama memperparah pencurian cookie dan menonaktifkan CORS tidak menghentikan XSS.
- [   ] `opt_3`: **EN:** Base64-encode all forum comments in transit while rendering raw HTML on the page. | **ID:** Sandi-kan Base64 semua komentar saat transit sambil tetap merender HTML mentah di halaman.
  - _Rationale EN_: Rendering raw HTML still executes injected `<script>` tags.
  - _Rationale ID_: Merender HTML mentah tetap mengeksekusi tag `<script>` yang disisipkan.

- **Explanation (EN)**: OWASP ASVS prescribes context-aware output encoding as the primary XSS fix, reinforced by HttpOnly cookies and strict CSP.
- **Explanation (ID)**: OWASP ASVS menetapkan output encoding sesuai konteks sebagai perbaikan utama XSS, diperkuat cookie HttpOnly dan CSP ketat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0025 — architecture_eng | L1 (Understand / conceptual)

- **EN Stem**: A SOC struggles to correlate Palo Alto firewall logs with Linux auditd events because timestamps drift by 4 minutes and IP fields use different names. Which engineering step fixes this?
- **ID Stem**: SOC kesulitan mengkorelasikan log firewall Palo Alto dengan auditd Linux karena stempel waktu meleset 4 menit dan nama field IP berbeda. Langkah rekayasa mana yang memperbaikinya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AU-8 Time Stamps | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace UTC timestamps with local daylight-saving strings without timezones. | **ID:** Ganti stempel waktu UTC dengan string waktu lokal tanpa zona waktu.
  - _Rationale EN_: Omitting timezone offsets worsens correlation ambiguity across regions.
  - _Rationale ID_: Menghilangkan zona waktu justru memperburuk ambiguitas korelasi antarwilayah.
- [KEY] `opt_1`: **EN:** Sync clocks via NTP and normalize logs into a common schema. | **ID:** Sinkronkan jam lewat NTP dan petakan log ke skema umum.
  - _Rationale EN_: Correct: Synchronized UTC clocks and field normalization (CIM/ECS) enable accurate multi-source correlation.
  - _Rationale ID_: Benar: Jam UTC yang tersinkron dan normalisasi field (CIM/ECS) memungkinkan korelasi lintas sumber yang akurat.
- [   ] `opt_2`: **EN:** Disable firewall logging for denied packets to reduce total daily log volume. | **ID:** Nonaktifkan pencatatan paket yang ditolak firewall untuk mengurangi volume log harian.
  - _Rationale EN_: Dropping denied-packet logs blinds the SOC to scanning and lateral movement attempts.
  - _Rationale ID_: Menghapus log paket ditolak membutakan SOC terhadap pemindaian dan pergerakan lateral.
- [   ] `opt_3`: **EN:** Convert syslog messages to PNG screenshots. | **ID:** Ubah seluruh pesan syslog menjadi tangkapan layar PNG sebelum diarsipkan.
  - _Rationale EN_: Images are unsearchable and cannot be correlated by a SIEM engine.
  - _Rationale ID_: Gambar tidak dapat dicari atau dikorelasikan oleh mesin SIEM.

- **Explanation (EN)**: NIST SP 800-53 AU-8 (Time Stamps) and common SIEM schemas (CIM/ECS) are foundational for reliable cross-system incident timelines.
- **Explanation (ID)**: NIST SP 800-53 AU-8 dan skema SIEM umum (CIM/ECS) menjadi fondasi kronologi insiden lintas sistem yang andal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0026 — architecture_eng | L2 (Apply / situational_judgment)

- **EN Stem**: To detect Kerberoasting early with near-zero false positives, an architect creates a decoy Active Directory service account with a 32-character password and an unused SPN. Which alert triggers on attack?
- **ID Stem**: Untuk mendeteksi Kerberoasting sejak dini dengan false positive mendekati nol, arsitek membuat akun layanan umpan AD bersandi 32 karakter dan SPN tak terpakai. Peringatan mana yang memicu saat serangan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.CM) — Active Directory & Deception Telemetry | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** ICMP ping replies from the primary domain controller to branch routers. | **ID:** Balasan ping ICMP dari pengendali domain utama ke router cabang.
  - _Rationale EN_: ICMP replies are unrelated to Kerberos SPN ticket requests.
  - _Rationale ID_: Balasan ICMP tidak berkaitan dengan permintaan tiket SPN Kerberos.
- [   ] `opt_1`: **EN:** Successful Windows Update downloads on member workstations overnight. | **ID:** Keberhasilan unduhan Windows Update pada workstation anggota di malam hari.
  - _Rationale EN_: Routine patching does not query decoy service principal names.
  - _Rationale ID_: Pembaruan rutin tidak meminta service principal name akun umpan.
- [KEY] `opt_2`: **EN:** Any Kerberos TGS request (4769) targeting the decoy SPN. | **ID:** Permintaan Kerberos TGS (4769) yang menyasar SPN umpan.
  - _Rationale EN_: Correct: Because no legitimate service uses the decoy SPN, a 4769 TGS request indicates active enumeration or Kerberoasting.
  - _Rationale ID_: Benar: Karena tidak ada layanan sah memakai SPN umpan, permintaan TGS 4769 menandakan enumerasi atau Kerberoasting aktif.
- [   ] `opt_3`: **EN:** Monthly password expiration notifications sent to the IT helpdesk mailbox. | **ID:** Notifikasi kedaluwarsa kata sandi bulanan yang dikirim ke kotak surat helpdesk TI.
  - _Rationale EN_: Expiration notices are administrative events, not Kerberos ticket requests.
  - _Rationale ID_: Notifikasi kedaluwarsa adalah peristiwa administratif, bukan permintaan tiket Kerberos.

- **Explanation (EN)**: Honeytoken SPNs turn Event ID 4769 into a high-confidence indicator of Kerberoasting because legitimate users never request tickets for the decoy service.
- **Explanation (ID)**: SPN honeytoken menjadikan Event ID 4769 indikator Kerberoasting berkeyakinan tinggi karena pengguna sah tidak pernah meminta tiket layanan umpan tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0027 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: IdP sign-in logs show a user completing FIDO2 MFA from a Jakarta ISP, followed 90 seconds later by active session-token access from an unfamiliar VPS ASN without a new MFA prompt. What occurred?
- **ID Stem**: Log IdP menunjukkan pengguna menyelesaikan MFA FIDO2 dari ISP Jakarta, lalu 90 detik kemudian token sesi aktif dipakai dari ASN VPS asing tanpa prompt MFA baru. Apa yang terjadi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-12 Session Termination & IA-2 Identification and Authentication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** FIDO2 hardware key failure; downgrade the user’s account to SMS-based OTP. | **ID:** Kegagalan kunci perangkat keras FIDO2; turunkan akun pengguna ke OTP berbasis SMS.
  - _Rationale EN_: Downgrading from phishing-resistant FIDO2 to SMS weakens security.
  - _Rationale ID_: Menurunkan FIDO2 tahan-phishing ke SMS justru memperlemah keamanan.
- [   ] `opt_1`: **EN:** Normal DNS round-robin load balancing between regional cloud endpoints. | **ID:** Penyeimbangan beban DNS round-robin normal antar endpoint cloud regional.
  - _Rationale EN_: DNS load balancing does not change the client’s source ISP into an unrelated VPS ASN.
  - _Rationale ID_: DNS load balancing tidak mengubah IP sumber ISP klien menjadi ASN VPS asing.
- [   ] `opt_2`: **EN:** Kerberos TGT clock skew; increase domain ticket lifetime to 72 hours. | **ID:** Selisih jam TGT Kerberos; perpanjang masa berlaku tiket domain menjadi 72 jam.
  - _Rationale EN_: This is a cloud IdP session-token event, not a Kerberos clock-skew issue.
  - _Rationale ID_: Ini insiden token sesi IdP cloud, bukan masalah selisih jam Kerberos.
- [KEY] `opt_3`: **EN:** AiTM session cookie replay; revoke tokens and force re-login. | **ID:** Replay cookie sesi AiTM; cabut seluruh token dan paksa login ulang.
  - _Rationale EN_: Correct: Reusing a valid session token from a new ASN without MFA indicates token hijacking; immediate revocation ends access.
  - _Rationale ID_: Benar: Pemakaian ulang token sesi dari ASN baru tanpa MFA menandakan pembajakan token; pencabutan segera memutus akses.

- **Explanation (EN)**: Revoking active refresh/session tokens (and enforcing token binding or compliant-device Conditional Access) stops AiTM session replay immediately.
- **Explanation (ID)**: Mencabut token refresh/sesi aktif serta menerapkan Conditional Access perangkat terkelola segera menghentikan replay sesi AiTM.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0028 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: Windows Security logs across five servers show bursts of Event ID 4624 (Logon Type 3, AuthenticationPackage: NTLM, LmPackageName: NTLM V2, LogonProcess: NtLmSsp) originating from one finance workstation. What is the likely technique?
- **ID Stem**: Log Windows Security di lima server menunjukkan lonjakan Event ID 4624 (Logon Type 3, AuthenticationPackage: NTLM, LogonProcess: NtLmSsp) dari satu workstation keuangan. Teknik apa yang kemungkinan terjadi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.CM) — Lateral Movement & Authentication Monitoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Pass-the-Hash lateral movement across internal network shares. | **ID:** Pergerakan lateral Pass-the-Hash menuju folder jaringan internal.
  - _Rationale EN_: Correct: Sudden workstation-to-server NTLM Type 3 logons across multiple servers strongly suggest Pass-the-Hash.
  - _Rationale ID_: Benar: Lonjakan logon NTLM Tipe 3 dari satu workstation ke banyak server menandakan Pass-the-Hash.
- [   ] `opt_1`: **EN:** Interactive console login by local IT technicians physically at each server. | **ID:** Login konsol interaktif oleh teknisi TI lokal secara fisik di setiap server.
  - _Rationale EN_: Physical console logins generate Logon Type 2, not Type 3 network logons.
  - _Rationale ID_: Login konsol fisik menghasilkan Logon Type 2, bukan logon jaringan Type 3.
- [   ] `opt_2`: **EN:** Routine Group Policy refresh using Kerberos AES-256 tickets. | **ID:** Pembaruan Group Policy rutin menggunakan tiket Kerberos AES-256.
  - _Rationale EN_: Standard AD Group Policy uses Kerberos, not NTLM Type 3 bursts from a user workstation.
  - _Rationale ID_: Group Policy AD standar memakai Kerberos, bukan lonjakan NTLM Tipe 3 dari workstation.
- [   ] `opt_3`: **EN:** Scheduled Windows Defender signature updates pulled from Microsoft CDN. | **ID:** Pembaruan tanda tangan Windows Defender terjadwal dari CDN Microsoft.
  - _Rationale EN_: Defender updates pull over HTTPS externally rather than authenticating via NTLM to internal servers.
  - _Rationale ID_: Pembaruan Defender mengunduh melalui HTTPS eksternal, bukan autentikasi NTLM internal.

- **Explanation (EN)**: Monitoring Event ID 4624 Logon Type 3 with NTLM from non-server endpoints helps detect Pass-the-Hash lateral movement; restricting local admin reuse and enforcing Credential Guard mitigates it.
- **Explanation (ID)**: Memantau Event ID 4624 Logon Type 3 dengan NTLM dari endpoint membantu mendeteksi Pass-the-Hash; membatasi akun admin lokal dan mengaktifkan Credential Guard memitigasinya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0029 — iam_network | L3 (Analyze / situational_judgment)

- **EN Stem**: Cloud audit logs show an employee consented to an unverified OAuth app requesting `Mail.ReadWrite` and `Files.Read.All` permissions. What is the SOC’s first containment action?
- **ID Stem**: Log audit cloud menunjukkan karyawan menyetujui aplikasi OAuth tak terverifikasi yang meminta izin `Mail.ReadWrite` dan `Files.Read.All`. Apa tindakan kontainmen pertama SOC?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-2 Account Management & AC-3 Access Enforcement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Upgrade the employee’s mailbox license to increase attachment storage quotas. | **ID:** Tingkatkan lisensi kotak surat karyawan untuk memperbesar kuota penyimpanan lampiran.
  - _Rationale EN_: Changing storage quotas does not stop unauthorized API data exfiltration.
  - _Rationale ID_: Mengubah kuota penyimpanan tidak menghentikan eksfiltrasi data melalui API.
- [KEY] `opt_1`: **EN:** Revoke the OAuth service principal and invalidate its granted tokens. | **ID:** Cabut service principal OAuth tersebut dan batalkan tokennya.
  - _Rationale EN_: Correct: Password resets do not invalidate OAuth delegated tokens; the app grant itself must be revoked.
  - _Rationale ID_: Benar: Reset kata sandi tidak membatalkan token delegasi OAuth; izin aplikasi harus dicabut langsung.
- [   ] `opt_2`: **EN:** Reset only the user’s local Windows desktop password and leave OAuth grants intact. | **ID:** Reset hanya kata sandi desktop Windows lokal pengguna dan biarkan izin OAuth aktif.
  - _Rationale EN_: OAuth tokens remain valid even after a password change.
  - _Rationale ID_: Token OAuth tetap berlaku meskipun kata sandi pengguna telah diubah.
- [   ] `opt_3`: **EN:** Block UDP/53 on the home router while keeping app active. | **ID:** Blokir port UDP 53 pada router rumah karyawan sambil membiarkan aplikasi aktif.
  - _Rationale EN_: The OAuth app runs cloud-to-cloud via APIs, independent of the user’s home router.
  - _Rationale ID_: Aplikasi OAuth berjalan antar-cloud melalui API, tidak bergantung pada router rumah pengguna.

- **Explanation (EN)**: OAuth consent phishing abuses delegated permissions; responders must revoke the application’s service principal, restrict user consent policies, and audit accessed mailboxes.
- **Explanation (ID)**: Phishing izin OAuth menyalahgunakan token delegasi; tim respons harus mencabut service principal aplikasi, membatasi izin pengguna, dan mengaudit kotak surat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0030 — iam_network | L2 (Apply / conceptual)

- **EN Stem**: During a tabletop exercise, a red team pivots from one compromised HR laptop to 40 finance servers over RDP (3389) on a flat network. Which network control directly blocks this east-west pivot?
- **ID Stem**: Dalam simulasi tabletop, tim merah melompat dari satu laptop SDM yang terkompromi ke 40 server keuangan via RDP (3389) di jaringan datar. Kontrol jaringan mana yang memblokir pivot east-west ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-7(12) Host-Based Protection & Network Segmentation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increasing DHCP lease durations from 8 hours to 30 days on the flat VLAN. | **ID:** Memperpanjang masa sewa DHCP dari 8 jam menjadi 30 hari pada VLAN datar.
  - _Rationale EN_: Longer DHCP leases do not block lateral RDP connections.
  - _Rationale ID_: Masa sewa DHCP lebih lama tidak memblokir koneksi RDP lateral.
- [   ] `opt_1`: **EN:** Configuring DNS round-robin across the 40 finance servers. | **ID:** Mengonfigurasi DNS round-robin pada ke-40 server keuangan tersebut.
  - _Rationale EN_: DNS round-robin distributes name lookups without enforcing access control.
  - _Rationale ID_: DNS round-robin membagi resolusi nama tanpa menerapkan kontrol akses.
- [KEY] `opt_2`: **EN:** Microsegmentation blocking peer RDP and requiring bastion access. | **ID:** Mikrosegmentasi yang memblokir RDP langsung dan mewajibkan bastion.
  - _Rationale EN_: Correct: East-west microsegmentation blocks direct RDP from user endpoints to server subnets.
  - _Rationale ID_: Benar: Mikrosegmentasi east-west memblokir RDP langsung dari endpoint pengguna ke subnet server.
- [   ] `opt_3`: **EN:** Enabling split-tunnel VPN for remote HR laptops during business hours. | **ID:** Mengaktifkan VPN split-tunnel untuk laptop SDM jarak jauh selama jam kerja.
  - _Rationale EN_: Split tunneling routes internet traffic locally and does not restrict internal RDP.
  - _Rationale ID_: Split tunneling hanya mengarahkan trafik internet dan tidak membatasi RDP internal.

- **Explanation (EN)**: Zero Trust microsegmentation restricts east-west traffic between endpoints and sensitive server tiers, forcing administrative access through audited bastion/PAM paths.
- **Explanation (ID)**: Mikrosegmentasi Zero Trust membatasi trafik east-west antara endpoint dan server sensitif, memaksa akses admin melalui bastion/PAM yang diaudit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0031 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: An internal audit finds 18 engineers have permanent Global Administrator roles assigned to their daily email accounts. Which IAM change best reduces blast radius?
- **ID Stem**: Audit internal menemukan 18 insinyur memiliki peran Global Administrator permanen pada akun email harian mereka. Perubahan IAM mana yang paling efektif memperkecil dampak kompromi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AC-6(5) Privileged Accounts & Just-in-Time Access | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Allow engineers to share one Global Admin account stored in a team spreadsheet. | **ID:** Izinkan insinyur berbagi satu akun Global Admin yang dicatat di spreadsheet tim.
  - _Rationale EN_: Shared accounts destroy non-repudiation and increase compromise risk.
  - _Rationale ID_: Akun bersama menghilangkan akuntabilitas individu dan memperbesar risiko kompromi.
- [   ] `opt_1`: **EN:** Disable MFA on admin accounts to speed up fixes. | **ID:** Nonaktifkan MFA pada akun Global Admin untuk mempercepat penanganan darurat.
  - _Rationale EN_: Removing MFA on privileged accounts invites trivial account takeover.
  - _Rationale ID_: Menghapus MFA pada akun istimewa sangat memudahkan pengambilalihan akun.
- [   ] `opt_2`: **EN:** Permit passwordless auto-login for admin consoles on unmanaged personal phones. | **ID:** Izinkan login otomatis tanpa sandi untuk konsol admin pada ponsel pribadi tak terkelola.
  - _Rationale EN_: Unmanaged devices should not hold persistent privileged sessions.
  - _Rationale ID_: Perangkat tak terkelola tidak boleh menyimpan sesi istimewa persisten.
- [KEY] `opt_3`: **EN:** Separate admin accounts with time-bound Just-in-Time (JIT) access. | **ID:** Pisahkan akun admin dengan elevasi Just-in-Time (JIT) berbatas waktu.
  - _Rationale EN_: Correct: JIT elevation removes standing privileges and isolates daily phishing exposure from admin roles.
  - _Rationale ID_: Benar: Elevasi JIT menghapus hak akses permanen dan memisahkan paparan phishing harian dari peran admin.

- **Explanation (EN)**: NIST SP 800-53 AC-6(5) and Zero Trust principles eliminate standing admin rights through separate privileged identities and JIT elevation.
- **Explanation (ID)**: NIST SP 800-53 AC-6(5) dan prinsip Zero Trust menghapus hak admin permanen melalui identitas terpisah serta elevasi JIT.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0032 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: An IdP log shows 800 distinct user accounts each logging exactly one failed login within 10 minutes from a distributed proxy pool, avoiding account lockouts. Which attack pattern is this?
- **ID Stem**: Log IdP mencatat 800 akun pengguna berbeda masing-masing mengalami tepat satu kegagalan login dalam 10 menit dari kumpulan proxy tersebar sehingga lolos penguncian akun. Pola serangan apa ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.AE) — Credential Attack Pattern Recognition | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Password spraying evading per-account lockout thresholds. | **ID:** Password spraying yang menghindari ambang kunci per akun.
  - _Rationale EN_: Correct: Testing one common password across many accounts stays below per-user lockout limits.
  - _Rationale ID_: Benar: Menguji satu kata sandi umum ke banyak akun menjaga jumlah gagal di bawah batas kunci akun.
- [   ] `opt_1`: **EN:** A single-target dictionary brute force hammering one executive mailbox. | **ID:** Brute force kamus tunggal yang menggempur satu kotak surat eksekutif.
  - _Rationale EN_: Single-target brute force generates hundreds of failures against one username, not 800 users.
  - _Rationale ID_: Brute force target tunggal menghasilkan ratusan kegagalan pada satu akun, bukan 800 akun.
- [   ] `opt_2`: **EN:** A BGP hijacking event rerouting corporate mail servers. | **ID:** Insiden pembajakan BGP yang mengalihkan rute server email perusahaan.
  - _Rationale EN_: BGP hijacking affects IP routing, not distributed application-layer login attempts.
  - _Rationale ID_: Pembajakan BGP memengaruhi perutean IP, bukan percobaan login lapisan aplikasi.
- [   ] `opt_3`: **EN:** An expired SAML signing certificate rejecting all SSO assertions. | **ID:** Sertifikat penandatangan SAML kedaluwarsa yang menolak semua asersi SSO.
  - _Rationale EN_: An expired SAML cert breaks valid logins uniformly rather than testing passwords from external proxies.
  - _Rationale ID_: Sertifikat SAML kedaluwarsa menggagalkan semua login sah, bukan menguji sandi dari proxy luar.

- **Explanation (EN)**: Detecting password spraying requires aggregating failed logins by source IP/ASN or user-agent across all accounts rather than per-user lockout counters.
- **Explanation (ID)**: Mendeteksi password spraying memerlukan agregasi kegagalan login berdasarkan IP/ASN atau user-agent lintas akun, bukan penghitung per pengguna.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0033 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: Malware on corporate laptops bypasses DNS sinkholing by sending UDP/53 queries directly to 8.8.8.8. Which firewall policy enforces corporate DNS inspection?
- **ID Stem**: Malware di laptop perusahaan melewati DNS sinkholing dengan mengirim kueri UDP/53 langsung ke 8.8.8.8. Kebijakan firewall mana yang memaksakan inspeksi DNS perusahaan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-7 Boundary Protection — Egress Filtering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable local host firewalls so endpoints can resolve external domains faster. | **ID:** Nonaktifkan firewall host lokal agar endpoint lebih cepat meresolusi domain luar.
  - _Rationale EN_: Disabling host firewalls removes endpoint protection without enforcing DNS inspection.
  - _Rationale ID_: Menonaktifkan firewall host menghapus proteksi endpoint tanpa memaksakan inspeksi DNS.
- [KEY] `opt_1`: **EN:** Allow port 53 egress only from authorized internal DNS forwarders. | **ID:** Izinkan port 53 keluar hanya dari penerus DNS internal resmi.
  - _Rationale EN_: Correct: Egress filtering forces endpoints to use internal resolvers where RPZ sinkholes and logging apply.
  - _Rationale ID_: Benar: Penyaringan keluar memaksa endpoint memakai resolver internal tempat sinkhole RPZ dan pencatatan aktif.
- [   ] `opt_2`: **EN:** Enable AXFR zone transfers to external IPs. | **ID:** Aktifkan transfer zona DNS (AXFR) ke seluruh alamat IP internet eksternal.
  - _Rationale EN_: Open AXFR leaks internal DNS records to attackers.
  - _Rationale ID_: AXFR terbuka justru membocorkan rekaman DNS internal ke penyerang.
- [   ] `opt_3`: **EN:** Allow inbound TCP/53 from external hosts to every employee workstation. | **ID:** Izinkan TCP/53 masuk dari host eksternal menuju setiap workstation karyawan.
  - _Rationale EN_: Workstations do not run authoritative DNS servers and should not accept inbound port 53.
  - _Rationale ID_: Workstation bukan server DNS otoritatif dan tidak boleh menerima port 53 masuk.

- **Explanation (EN)**: Restricting outbound DNS (and blocking unauthorized DoH endpoints) ensures all name resolution traverses monitored internal RPZ resolvers.
- **Explanation (ID)**: Membatasi DNS keluar (serta memblokir endpoint DoH tak resmi) memastikan seluruh resolusi nama melewati resolver RPZ internal yang terpantau.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0034 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: A remote analyst accessing a partner portal sees a browser warning for a self-signed certificate whose issuer CN matches the portal domain, while corporate TLS inspection is off. What does this indicate?
- **ID Stem**: Analis jarak jauh yang mengakses portal mitra melihat peringatan peramban atas sertifikat self-signed dengan CN penerbit sama dengan domain portal, saat inspeksi TLS nonaktif. Apa indikasinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SC-8 Transmission Confidentiality and Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Routine OCSP stapling renewal improving TLS 1.3 handshake speed. | **ID:** Pembaruan OCSP stapling rutin yang mempercepat jabat tangan TLS 1.3.
  - _Rationale EN_: OCSP stapling proves certificate validity rather than presenting a self-signed cert.
  - _Rationale ID_: OCSP stapling membuktikan keabsahan sertifikat, bukan menyajikan sertifikat self-signed.
- [   ] `opt_1`: **EN:** Standard HSTS preloading enforcing HTTP-to-HTTPS port redirection. | **ID:** Preloading HSTS standar yang memaksakan pengalihan port HTTP ke HTTPS.
  - _Rationale EN_: HSTS enforces HTTPS and blocks click-through on invalid certificates.
  - _Rationale ID_: HSTS memaksa HTTPS dan melarang pengguna melewati peringatan sertifikat tak valid.
- [KEY] `opt_2`: **EN:** Possible MitM interception replacing the valid public CA chain. | **ID:** Potensi intersepsi MitM yang mengganti rantai CA publik sah.
  - _Rationale EN_: Correct: An untrusted self-signed cert where a public CA is expected signals MitM tampering or severe misconfiguration.
  - _Rationale ID_: Benar: Sertifikat self-signed tak tepercaya saat CA publik diharapkan menandakan intersepsi MitM atau salah konfigurasi.
- [   ] `opt_3`: **EN:** Normal Certificate Transparency (CT) logging confirming the site’s EV status. | **ID:** Pencatatan Certificate Transparency (CT) normal yang mengonfirmasi status EV situs.
  - _Rationale EN_: CT logs public CA issuance and never triggers self-signed untrusted warnings.
  - _Rationale ID_: CT mencatat penerbitan CA publik dan tidak memicu peringatan self-signed.

- **Explanation (EN)**: Unexpected issuing CAs or self-signed certificates on external services must be treated as potential MitM interception until verified out-of-band.
- **Explanation (ID)**: CA penerbit tak terduga atau sertifikat self-signed pada layanan eksternal harus diperlakukan sebagai potensi MitM hingga terverifikasi di luar jalur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0035 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: An 802.1X NAC alert reports an unrecognized MAC address repeatedly failing EAP-TLS authentication on a conference-room wall jack. What should the analyst do first?
- **ID Stem**: Peringatan NAC 802.1X melaporkan alamat MAC tak dikenal berulang kali gagal autentikasi EAP-TLS pada port dinding ruang rapat. Apa tindakan pertama analis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: IA-3 Device Identification and Authentication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add the unknown MAC address to the NAC bypass list so it receives a corporate IP. | **ID:** Tambahkan alamat MAC tak dikenal ke daftar bypass NAC agar mendapat IP perusahaan.
  - _Rationale EN_: Bypassing 802.1X for an unknown device grants an attacker internal network access.
  - _Rationale ID_: Melewati 802.1X untuk perangkat tak dikenal memberi penyerang akses jaringan internal.
- [   ] `opt_1`: **EN:** Disable 802.1X port security across the entire floor switch to clear the alert. | **ID:** Nonaktifkan keamanan port 802.1X di seluruh switch lantai untuk menghapus peringatan.
  - _Rationale EN_: Disabling NAC weakens physical port security across the building.
  - _Rationale ID_: Menonaktifkan NAC melemahkan keamanan port fisik di seluruh gedung.
- [   ] `opt_2`: **EN:** Assign the port to the finance server VLAN for better traffic monitoring. | **ID:** Masukkan port tersebut ke VLAN server keuangan agar trafik lebih mudah dipantau.
  - _Rationale EN_: Placing an untrusted port into a sensitive server VLAN creates severe exposure.
  - _Rationale ID_: Memasukkan port tak tepercaya ke VLAN server sensitif menciptakan paparan serius.
- [KEY] `opt_3`: **EN:** Shut down or quarantine the switch port and inspect physically. | **ID:** Matikan atau karantina port switch lalu periksa lokasi secara fisik.
  - _Rationale EN_: Correct: Disabling the port contains potential rogue implants while physical checks verify the jack.
  - _Rationale ID_: Benar: Mematikan port menghentikan potensi implan jaringan sementara pemeriksaan fisik mengecek port dinding.

- **Explanation (EN)**: Failed 802.1X EAP-TLS attempts on public-area jacks require immediate port shutdown/quarantine and physical verification for rogue implants.
- **Explanation (ID)**: Kegagalan EAP-TLS 802.1X di area publik memerlukan penonaktifan atau karantina port segera serta pemeriksaan fisik terhadap implan liar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0036 — iam_network | L3 (Analyze / analytical)

- **EN Stem**: Perimeter firewall logs show an internal accounting workstation initiating persistent outbound connections on TCP port 4444 to an uncategorized external IP. What is the analyst’s best assessment?
- **ID Stem**: Log firewall perbatasan menunjukkan workstation akuntansi membuka koneksi keluar persisten pada port TCP 4444 ke IP eksternal tak berkategori. Apa penilaian terbaik analis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.2 — Detection and Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Reverse-shell C2 channel; block destination IP and isolate host. | **ID:** Kanal C2 reverse-shell; blokir IP tujuan dan isolasi host.
  - _Rationale EN_: Correct: Port 4444 is a classic reverse-shell default port; blocking egress and isolating the endpoint stops C2.
  - _Rationale ID_: Benar: Port 4444 adalah port bawaan reverse-shell klasik; memblokir akses keluar dan mengisolasi host memutus C2.
- [   ] `opt_1`: **EN:** Standard Windows SMB file sharing synchronizing accounting spreadsheets. | **ID:** Berbagi berkas SMB Windows standar untuk menyinkronkan spreadsheet akuntansi.
  - _Rationale EN_: SMB uses TCP 445 internally and should never traverse the internet on port 4444.
  - _Rationale ID_: SMB memakai TCP 445 internal dan tidak berjalan ke internet pada port 4444.
- [   ] `opt_2`: **EN:** Routine Kerberos ticket renewal between the workstation and Microsoft 365. | **ID:** Pembaruan tiket Kerberos rutin antara workstation dan Microsoft 365.
  - _Rationale EN_: Kerberos uses port 88 internally, while M365 uses HTTPS port 443.
  - _Rationale ID_: Kerberos memakai port 88 internal, sedangkan M365 memakai HTTPS port 443.
- [   ] `opt_3`: **EN:** Expected SNMP trap telemetry sent to the local network printer. | **ID:** Telemetri SNMP trap normal yang dikirim ke printer jaringan lokal.
  - _Rationale EN_: SNMP traps use UDP 162 on the local LAN, not TCP 4444 externally.
  - _Rationale ID_: SNMP trap memakai UDP 162 di LAN lokal, bukan TCP 4444 ke luar.

- **Explanation (EN)**: Unexpected outbound ports like TCP/4444 from non-developer workstations are strong indicators of reverse shells or unapproved remote access tools.
- **Explanation (ID)**: Koneksi keluar tak wajar seperti TCP/4444 dari workstation non-pengembang merupakan indikator kuat reverse shell atau alat akses jarak jauh tak sah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0037 — iam_network | L2 (Apply / situational_judgment)

- **EN Stem**: A secret-scanning alert reveals an active AWS access key was pushed to a public GitHub repository 20 minutes ago. Which response sequence is mandatory?
- **ID Stem**: Peringatan pemindai rahasia mengungkap kunci akses AWS aktif terunggah ke repositori GitHub publik 20 menit lalu. Urutan respons mana yang wajib dilakukan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: IA-5 Authenticator Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep the key active but rename the IAM user to obscure its purpose. | **ID:** Biarkan kunci tetap aktif namun ganti nama pengguna IAM untuk menyamarkan tujuannya.
  - _Rationale EN_: Renaming an IAM user does not invalidate the exposed access key ID and secret.
  - _Rationale ID_: Mengganti nama pengguna IAM tidak membatalkan ID dan rahasia kunci akses yang bocor.
- [KEY] `opt_1`: **EN:** Revoke and rotate the key immediately, then audit CloudTrail logs. | **ID:** Cabut dan rotasi kunci segera, lalu audit log CloudTrail.
  - _Rationale EN_: Correct: Bots scrape public repos within seconds; immediate revocation and CloudTrail review are essential.
  - _Rationale ID_: Benar: Bot memindai repositori publik dalam hitungan detik; pencabutan segera dan audit CloudTrail wajib dilakukan.
- [   ] `opt_2`: **EN:** Delete the key in a follow-up Git commit without rotating the IAM credential. | **ID:** Hapus kunci pada commit Git berikutnya tanpa merotasi kredensial IAM tersebut.
  - _Rationale EN_: Previous Git commits remain visible in history, leaving the active key exposed.
  - _Rationale ID_: Commit Git sebelumnya tetap tercatat di riwayat sehingga kunci aktif tetap terpapar.
- [   ] `opt_3`: **EN:** Make the repository private and wait 30 days before issuing a new key. | **ID:** Ubah repositori menjadi privat dan tunggu 30 hari sebelum menerbitkan kunci baru.
  - _Rationale EN_: Making a repo private does not undo prior scraping by automated scanners.
  - _Rationale ID_: Mengubah repositori menjadi privat tidak membatalkan pemindaian yang sudah terjadi.

- **Explanation (EN)**: Exposed secrets in public repositories must be treated as compromised immediately: revoke/rotate first, audit API logs, then scrub history and enforce pre-commit secret scanning.
- **Explanation (ID)**: Rahasia yang bocor di repositori publik harus dianggap telah disusupi: cabut/rotasi segera, audit log API, lalu bersihkan riwayat dan terapkan pemindaian pre-commit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0038 — iam_network | L2 (Apply / quantitative)

- **EN Stem**: NetFlow shows a compromised file server sustaining an unauthorized 40 Mbps outbound upload to an external IP for 30 minutes (1,800 seconds). How many gigabytes (1 GB = 1,000 MB) were exfiltrated?
- **ID Stem**: NetFlow menunjukkan server berkas terkompromi mengirim unggahan keluar tak sah sebesar 40 Mbps ke IP eksternal selama 30 menit (1.800 detik). Berapa gigabyte (1 GB = 1.000 MB) data yang tereksfiltrasi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.2.5 — Incident Documentation & Scope Estimation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 4.5 GB exfiltrated | **ID:** 4,5 GB tereksfiltrasi
  - _Rationale EN_: 4.5 GB reflects only 15 minutes (900 seconds) of transfer.
  - _Rationale ID_: 4,5 GB hanya mencerminkan transfer selama 15 menit (900 detik).
- [   ] `opt_1`: **EN:** 18.0 GB exfiltrated | **ID:** 18,0 GB tereksfiltrasi
  - _Rationale EN_: 18.0 GB corresponds to 80 Mbps or 60 minutes.
  - _Rationale ID_: 18,0 GB sesuai dengan kecepatan 80 Mbps atau durasi 60 menit.
- [KEY] `opt_2`: **EN:** 9.0 GB exfiltrated | **ID:** 9,0 GB tereksfiltrasi
  - _Rationale EN_: Correct: 40 Mbps / 8 = 5 MB/s; 5 MB/s * 1,800 s = 9,000 MB = 9.0 GB.
  - _Rationale ID_: Benar: 40 Mbps / 8 = 5 MB/detik; 5 MB/detik * 1.800 detik = 9.000 MB = 9,0 GB.
- [   ] `opt_3`: **EN:** 72.0 GB exfiltrated | **ID:** 72,0 GB tereksfiltrasi
  - _Rationale EN_: 72.0 GB forgets to divide megabits by 8 to convert to megabytes.
  - _Rationale ID_: 72,0 GB lupa membagi megabit dengan 8 untuk konversi ke megabyte.

- **Explanation (EN)**: Estimating exfiltrated volume in gigabytes helps incident commanders gauge data-breach scope and prioritize forensic disk and cloud-audit triage.
- **Explanation (ID)**: Memperkirakan volume eksfiltrasi dalam gigabyte membantu komandan insiden menilai skala kebocoran data dan memprioritaskan forensik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0039 — secops_testing | L2 (Apply / situational_judgment)

- **EN Stem**: An EDR alert detects a fileless PowerShell implant injecting into `lsass.exe` on a domain-joined server. Which containment sequence preserves critical forensic evidence?
- **ID Stem**: Peringatan EDR mendeteksi implan PowerShell tanpa berkas menyuntik ke `lsass.exe` pada server domain. Urutan kontainmen mana yang menjaga bukti forensik kritis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.3.1 — Containment Strategy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Reboot the server immediately to clear injected memory, then collect disk logs. | **ID:** Segera mulai ulang server untuk membersihkan memori tersuntik, lalu kumpulkan log disk.
  - _Rationale EN_: Rebooting destroys volatile RAM where fileless payloads and active sockets reside.
  - _Rationale ID_: Memulai ulang menghapus RAM volatil tempat payload tanpa berkas dan soket aktif berada.
- [   ] `opt_1`: **EN:** Run disk defragmentation to stabilize NTFS sectors before checking processes. | **ID:** Jalankan defragmentasi disk untuk menstabilkan sektor NTFS sebelum memeriksa proses.
  - _Rationale EN_: Defragmentation overwrites unallocated disk clusters and destroys deleted forensic artifacts.
  - _Rationale ID_: Defragmentasi menimpa klaster disk tak teralokasi dan merusak artefak berkas terhapus.
- [   ] `opt_2`: **EN:** Restore the server from last week’s snapshot before inspecting running processes. | **ID:** Pulihkan server dari snapshot minggu lalu sebelum memeriksa proses yang berjalan.
  - _Rationale EN_: Reverting to a snapshot erases evidence of how the attacker entered and what was accessed.
  - _Rationale ID_: Mengembalikan snapshot menghapus jejak cara masuk penyerang dan data yang diakses.
- [KEY] `opt_3`: **EN:** Network-isolate the host via EDR, acquire a memory dump, then eradicate. | **ID:** Isolasi jaringan host via EDR, ambil salinan memori RAM, lalu lakukan pemberantasan.
  - _Rationale EN_: Correct: EDR network isolation stops C2/lateral movement while keeping RAM intact for memory capture.
  - _Rationale ID_: Benar: Isolasi jaringan EDR memutus C2/pergerakan lateral sambil menjaga isi RAM untuk akuisisi memori.

- **Explanation (EN)**: Per NIST SP 800-61 and volatility order, network-contain via EDR and capture volatile memory before rebooting or eradicating fileless malware.
- **Explanation (ID)**: Sesuai NIST SP 800-61 dan urutan volatilitas, isolasi jaringan melalui EDR dan ambil memori volatil sebelum memulai ulang atau memberantas malware tanpa berkas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0040 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: Sysmon Event ID 10 (ProcessAccess) shows `C:\Temp\upd.exe` opening `C:\Windows\System32\lsass.exe` with `GrantedAccess: 0x1410` (PROCESS_VM_READ). What activity is occurring?
- **ID Stem**: Sysmon Event ID 10 (ProcessAccess) mencatat `C:\Temp\upd.exe` membuka `C:\Windows\System32\lsass.exe` dengan `GrantedAccess: 0x1410` (PROCESS_VM_READ). Aktivitas apa yang sedang terjadi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Detect (DE.CM) — Endpoint Process & Memory Telemetry | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Credential dumping reading authentication secrets from LSASS. | **ID:** Credential dumping membaca rahasia autentikasi dari memori LSASS.
  - _Rationale EN_: Correct: Untrusted binaries reading LSASS memory with 0x1410/0x1010 indicate Mimikatz-style credential harvesting.
  - _Rationale ID_: Benar: Biner tak tepercaya yang membaca memori LSASS dengan 0x1410/0x1010 menandakan pencurian kredensial.
- [   ] `opt_1`: **EN:** Routine Windows Update service verifying digital signatures on system DLLs. | **ID:** Layanan Windows Update rutin yang memverifikasi tanda tangan digital DLL sistem.
  - _Rationale EN_: Windows Update does not run from C:\Temp\upd.exe or read LSASS process memory.
  - _Rationale ID_: Windows Update tidak berjalan dari C:\Temp\upd.exe maupun membaca memori proses LSASS.
- [   ] `opt_2`: **EN:** Standard print spooler rendering a PDF document to a network printer. | **ID:** Print spooler standar yang merender dokumen PDF ke printer jaringan.
  - _Rationale EN_: Print spooling uses spoolsv.exe and does not request PROCESS_VM_READ on LSASS.
  - _Rationale ID_: Print spooler memakai spoolsv.exe dan tidak meminta PROCESS_VM_READ pada LSASS.
- [   ] `opt_3`: **EN:** Normal BitLocker volume encryption key backup to Active Directory. | **ID:** Pencadangan kunci enkripsi volume BitLocker normal ke Active Directory.
  - _Rationale EN_: BitLocker key escrow does not dump LSASS memory from a temp folder executable.
  - _Rationale ID_: Pencadangan kunci BitLocker tidak membaca memori LSASS dari folder sementara.

- **Explanation (EN)**: Sysmon Event ID 10 monitoring on lsass.exe catches credential dumpers; enabling RunAsPPL and Credential Guard blocks unauthorized LSASS memory reads.
- **Explanation (ID)**: Pemantauan Sysmon Event ID 10 pada lsass.exe menangkap pencuri kredensial; mengaktifkan RunAsPPL dan Credential Guard memblokir pembacaan memori LSASS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0041 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: After patching an Apache RCE vulnerability on a Linux server, the SOC observes the attacker’s reverse shell reconnecting every 15 minutes. Where should the responder hunt for persistence?
- **ID Stem**: Setelah menambal kerentanan RCE Apache di server Linux, SOC melihat reverse shell penyerang terhubung ulang setiap 15 menit. Di mana analis harus mencari mekanisme persistensi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.3.4 — Eradication and Recovery | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rotate the server’s BIOS boot order without checking user-space services. | **ID:** Ubah urutan boot BIOS server tanpa memeriksa layanan user-space.
  - _Rationale EN_: BIOS boot order has no effect on user-space scheduled tasks.
  - _Rationale ID_: Urutan boot BIOS tidak memengaruhi tugas terjadwal di ruang pengguna.
- [KEY] `opt_1`: **EN:** Audit cron jobs, systemd units, and ~/.ssh/authorized_keys. | **ID:** Periksa tugas cron, unit systemd, dan ~/.ssh/authorized_keys.
  - _Rationale EN_: Correct: Scheduled tasks, custom systemd units, and rogue SSH keys are primary Linux persistence locations.
  - _Rationale ID_: Benar: Tugas terjadwal, unit systemd kustom, dan kunci SSH liar adalah lokasi persistensi utama Linux.
- [   ] `opt_2`: **EN:** Review only `/etc/hosts` and `/etc/resolv.conf` for DNS resolver entries. | **ID:** Periksa hanya `/etc/hosts` dan `/etc/resolv.conf` untuk entri resolver DNS.
  - _Rationale EN_: Name resolution files do not execute reverse shells every 15 minutes.
  - _Rationale ID_: Berkas resolusi nama tidak mengeksekusi reverse shell setiap 15 menit.
- [   ] `opt_3`: **EN:** Clear `/tmp` browser cache files and restart the Apache worker pool. | **ID:** Bersihkan berkas cache peramban di `/tmp` lalu mulai ulang worker pool Apache.
  - _Rationale EN_: Restarting Apache leaves cron/systemd persistence intact.
  - _Rationale ID_: Memulai ulang Apache membiarkan persistensi cron maupun systemd tetap berjalan.

- **Explanation (EN)**: Eradication requires removing all persistence mechanisms (cron, systemd timers/services, SSH keys, web shells) in addition to patching the initial entry flaw.
- **Explanation (ID)**: Pemberantasan menuntut penghapusan seluruh mekanisme persistensi (cron, layanan systemd, kunci SSH, web shell) selain menambal celah masuk awal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0042 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: Static triage of a quarantined Windows PE binary reveals a `.text` section entropy of 7.92, almost no readable ASCII strings, and only `LoadLibraryA` and `GetProcAddress` in the import table. What does this indicate?
- **ID Stem**: Triase statis biner Windows PE yang dikarantina menunjukkan entropi seksi `.text` 7,92, hampir tanpa string ASCII terbaca, dan hanya impor `LoadLibraryA` serta `GetProcAddress`. Apa indikasinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: SI-3 Malicious Code Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The file is a standard Microsoft-signed Word document (.docx) template. | **ID:** Berkas tersebut adalah templat dokumen Microsoft Word (.docx) bertanda tangan resmi.
  - _Rationale EN_: A PE executable with an import table is not a .docx template.
  - _Rationale ID_: Eksekutabel PE dengan tabel impor bukanlah berkas templat .docx.
- [   ] `opt_1`: **EN:** The compiler stripped debug symbols from a benign static HTML asset. | **ID:** Kompilator menghapus simbol debug dari aset HTML statis yang aman.
  - _Rationale EN_: HTML assets are not PE executables with LoadLibraryA imports.
  - _Rationale ID_: Aset HTML bukan eksekutabel PE yang mengimpor LoadLibraryA.
- [KEY] `opt_2`: **EN:** Packed or encrypted binary resolving APIs dynamically at runtime. | **ID:** Biner terkemas atau terenkripsi yang memuat API saat runtime.
  - _Rationale EN_: Correct: Entropy near 8.0 and dynamic-loading imports are classic signs of packed malware.
  - _Rationale ID_: Benar: Entropi mendekati 8,0 dan impor pemuatan dinamis adalah ciri klasik malware yang dikemas.
- [   ] `opt_3`: **EN:** The binary is an uncompiled Python script stored in plaintext. | **ID:** Biner tersebut adalah skrip Python tak terkompilasi dalam bentuk teks biasa.
  - _Rationale EN_: Plaintext scripts have low entropy and full readable strings.
  - _Rationale ID_: Skrip teks biasa memiliki entropi rendah dan string yang terbaca jelas.

- **Explanation (EN)**: When static triage shows high entropy and minimal imports, analysts should detonate or unpack the sample in an isolated sandbox to observe runtime APIs and network IOCs.
- **Explanation (ID)**: Saat triase statis menunjukkan entropi tinggi dan impor minimal, analis perlu menjalankan sampel di sandbox terisolasi untuk mengamati API runtime dan IOC jaringan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0043 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: An external unauthenticated scan flags an Ubuntu server as vulnerable based on its OpenSSH banner, but the sysadmin claims the CVE was patched via `apt`. How should the analyst verify this?
- **ID Stem**: Pemindaian eksternal tanpa kredensial menandai server Ubuntu rentan berdasarkan banner OpenSSH, namun sysadmin menyatakan CVE telah ditambal lewat `apt`. Bagaimana analis memverifikasinya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: RA-5(5) Privileged Access for Vulnerability Scanning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete the finding immediately because sysadmins always patch on schedule. | **ID:** Hapus temuan segera karena sysadmin selalu menambal sesuai jadwal.
  - _Rationale EN_: Closing findings without verification violates audit rigor.
  - _Rationale ID_: Menutup temuan tanpa verifikasi melanggar ketelitian audit.
- [   ] `opt_1`: **EN:** Repeat the same unauthenticated TCP port scan three more times. | **ID:** Ulangi pemindaian port TCP tanpa kredensial yang sama tiga kali lagi.
  - _Rationale EN_: Repeating an unauthenticated banner check will return the same misleading banner.
  - _Rationale ID_: Mengulang pemeriksaan banner tanpa kredensial akan menghasilkan banner yang sama.
- [   ] `opt_2`: **EN:** Disable SSH completely on the server before checking package versions. | **ID:** Nonaktifkan SSH sepenuhnya pada server sebelum memeriksa versi paket.
  - _Rationale EN_: Disabling SSH breaks administrative access without verifying patch status.
  - _Rationale ID_: Menonaktifkan SSH memutus akses admin tanpa memverifikasi status tambalan.
- [KEY] `opt_3`: **EN:** Run a credentialed scan or check `dpkg -l` package version against Ubuntu security notices. | **ID:** Jalankan pemindaian berkredensial atau cek versi paket `dpkg -l` terhadap buletin keamanan Ubuntu.
  - _Rationale EN_: Correct: Credentialed checks inspect exact package patch levels, resolving banner-based false positives from backports.
  - _Rationale ID_: Benar: Pemeriksaan berkredensial memeriksa versi paket aktual sehingga menuntaskan false positive akibat backport banner.

- **Explanation (EN)**: Linux distributions frequently backport security fixes while keeping the upstream major version string in banners; credentialed package-manager checks confirm true patch state.
- **Explanation (ID)**: Distro Linux sering melakukan backport tambalan keamanan sambil mempertahankan nomor versi utama di banner; pemeriksaan manajer paket berkredensial memastikan status sebenarnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0044 — secops_testing | L4 (Evaluate / short_case)

- **EN Stem**: An internal pentest report chains three low/medium findings: LLMNR enabled on subnets, SMB signing not required on file servers, and an over-privileged service account. Which fix breaks the NTLM relay chain first?
- **ID Stem**: Laporan pentest internal merangkai tiga temuan: LLMNR aktif di subnet, SMB signing tidak diwajibkan di server berkas, dan akun layanan berhak akses berlebih. Perbaikan mana yang memutus rantai relay NTLM terlebih dahulu?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: CA-8 Penetration Testing & CM-7 Least Functionality | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Disable LLMNR/NBT-NS via GPO and enforce SMB signing across servers and endpoints. | **ID:** Nonaktifkan LLMNR/NBT-NS via GPO dan wajibkan SMB signing di server serta endpoint.
  - _Rationale EN_: Correct: Disabling broadcast name poisoning and requiring SMB signing eliminates NTLM relay.
  - _Rationale ID_: Benar: Mematikan peracunan nama siaran dan mewajibkan SMB signing menghentikan relay NTLM.
- [   ] `opt_1`: **EN:** Change the desktop wallpaper on finance workstations to warn about phishing. | **ID:** Ganti gambar latar desktop workstation keuangan untuk memperingatkan tentang phishing.
  - _Rationale EN_: Awareness banners do not stop automated LLMNR/SMB network relaying.
  - _Rationale ID_: Spanduk edukasi tidak menghentikan relay jaringan LLMNR/SMB otomatis.
- [   ] `opt_2`: **EN:** Upgrade switch uplinks from 1 Gbps to 10 Gbps across the campus. | **ID:** Tingkatkan uplink switch dari 1 Gbps menjadi 10 Gbps di seluruh gedung.
  - _Rationale EN_: Higher bandwidth does not mitigate broadcast poisoning or unsigned SMB.
  - _Rationale ID_: Bandwidth lebih besar tidak memitigasi peracunan siaran maupun SMB tanpa tanda tangan.
- [   ] `opt_3`: **EN:** Enable Guest accounts on all file servers for read-only access. | **ID:** Aktifkan akun Guest pada seluruh server berkas untuk akses baca saja.
  - _Rationale EN_: Enabling Guest accounts widens anonymous access rather than hardening SMB.
  - _Rationale ID_: Mengaktifkan akun Guest memperluas akses anonim alih-alih mengeraskan SMB.

- **Explanation (EN)**: Penetration testing reveals how medium-severity misconfigurations chain into domain compromise; disabling LLMNR/NBT-NS and enforcing SMB signing neutralizes NTLM relay.
- **Explanation (ID)**: Uji penetrasi mengungkap bagaimana salah konfigurasi tingkat sedang dirangkai menjadi kompromi domain; menonaktifkan LLMNR/NBT-NS dan mewajibkan SMB signing memutus relay NTLM.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0045 — secops_testing | L4 (Evaluate / situational_judgment)

- **EN Stem**: Following a ransomware outbreak on three application VMs, IT wants to restore yesterday’s backups immediately. What must the SOC verify before authorizing restoration?
- **ID Stem**: Setelah wabah ransomware pada tiga VM aplikasi, tim TI ingin segera memulihkan cadangan kemarin. Apa yang harus diverifikasi SOC sebelum mengizinkan pemulihan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.3.4 — Recovery Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable EDR agents during restoration so file writes finish 10% faster. | **ID:** Nonaktifkan agen EDR selama pemulihan agar penulisan berkas selesai 10% lebih cepat.
  - _Rationale EN_: Disabling EDR during recovery removes visibility if dormant malware reactivates.
  - _Rationale ID_: Menonaktifkan EDR saat pemulihan menghilangkan visibilitas jika malware aktif kembali.
- [KEY] `opt_1`: **EN:** Confirm the entry vector is patched, persistence is eradicated, and backups are clean. | **ID:** Pastikan celah masuk telah ditambal, persistensi diberantas, dan cadangan bersih dari malware.
  - _Rationale EN_: Correct: Restoring into an infected environment or from tainted backups triggers immediate re-encryption.
  - _Rationale ID_: Benar: Memulihkan ke lingkungan yang masih terinfeksi atau dari cadangan tercemar memicu enkripsi ulang.
- [   ] `opt_2`: **EN:** Pay the ransom demand first so the attacker provides a faster decryption tool. | **ID:** Bayar tebusan terlebih dahulu agar penyerang memberi alat dekripsi yang lebih cepat.
  - _Rationale EN_: Ransom payment is discouraged, unreliable, and does not remove attacker persistence.
  - _Rationale ID_: Pembayaran tebusan tidak disarankan, tidak menjamin pemulihan, dan tidak menghapus persistensi.
- [   ] `opt_3`: **EN:** Reconnect all encrypted VMs to the production domain to test backup speeds. | **ID:** Hubungkan kembali semua VM terenkripsi ke domain produksi untuk menguji kecepatan cadangan.
  - _Rationale EN_: Reconnecting infected VMs risks spreading ransomware to healthy hosts.
  - _Rationale ID_: Menghubungkan kembali VM terinfeksi berisiko menyebarkan ransomware ke host sehat.

- **Explanation (EN)**: NIST SP 800-61 Rev. 2 recovery requires validating clean, immutable backups and closing the initial intrusion vector before returning systems to production.
- **Explanation (ID)**: Pemulihan NIST SP 800-61 Rev. 2 mewajibkan validasi cadangan bersih yang tak dapat diubah serta penutupan celah masuk awal sebelum kembali ke produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0046 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: Running Volatility `malfind` on a memory image reveals an `svchost.exe` region with `PAGE_EXECUTE_READWRITE` protection, no mapped disk file, and starting bytes `4D 5A` (`MZ`). What does this indicate?
- **ID Stem**: Menjalankan Volatility `malfind` pada citra memori mengungkap area di `svchost.exe` berizin `PAGE_EXECUTE_READWRITE`, tanpa berkas disk terkait, dan diawali byte `4D 5A` (`MZ`). Apa indikasinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-61R2` — NIST SP 800-61 Rev. 2: Computer Security Incident Handling Guide (Section: Section 3.2 — Host Memory & Artifact Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Legitimate .NET JIT compilation of a signed Microsoft Office macro. | **ID:** Kompilasi JIT .NET yang sah dari makro Microsoft Office bertanda tangan.
  - _Rationale EN_: Office macros execute inside WINWORD/EXCEL, not as injected MZ headers inside svchost.exe.
  - _Rationale ID_: Makro Office berjalan di dalam WINWORD/EXCEL, bukan sebagai header MZ di svchost.exe.
- [   ] `opt_1`: **EN:** Hardware ECC RAM correction logging benign bit-flips. | **ID:** Koreksi RAM ECC perangkat keras yang mencatat pembalikan bit ringan.
  - _Rationale EN_: ECC RAM fixes single-bit hardware errors and never creates PE headers.
  - _Rationale ID_: RAM ECC memperbaiki galat bit perangkat keras dan tidak menciptakan header PE.
- [KEY] `opt_2`: **EN:** Process hollowing or reflective PE injection inside the legitimate svchost.exe process. | **ID:** Process hollowing atau injeksi PE reflektif di dalam proses svchost.exe yang sah.
  - _Rationale EN_: Correct: Unbacked RWX memory starting with an MZ PE header is a classic injection signature.
  - _Rationale ID_: Benar: Memori RWX tanpa berkas disk yang diawali header PE MZ merupakan ciri klasik injeksi memori.
- [   ] `opt_3`: **EN:** Normal Windows pagefile swapping during high memory utilization. | **ID:** Pertukaran pagefile Windows normal saat pemakaian memori sedang tinggi.
  - _Rationale EN_: Pagefile swapping does not inject unbacked RWX MZ executables into svchost.exe.
  - _Rationale ID_: Pertukaran pagefile tidak menyuntikkan eksekutabel MZ RWX ke dalam svchost.exe.

- **Explanation (EN)**: Memory forensics tools like Volatility `malfind` detect injected executables by flagging private RWX memory pages containing PE (`MZ`) headers without backing files.
- **Explanation (ID)**: Alat forensik memori seperti Volatility `malfind` mendeteksi injeksi eksekutabel dengan menandai halaman memori RWX privat berisi header PE (`MZ`) tanpa berkas pendukung.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0047 — secops_testing | L3 (Analyze / short_case)

- **EN Stem**: Within four minutes on `WS-104`, the SIEM logs three separate low-severity events: an email attachment opened in Excel, `certutil.exe -urlcache -split -f`, and `schtasks /create`. How should the analyst classify this?
- **ID Stem**: Dalam empat menit di `WS-104`, SIEM mencatat tiga kejadian rendah terpisah: lampiran email dibuka di Excel, `certutil.exe -urlcache -split -f`, dan `schtasks /create`. Bagaimana analis mengklasifikasikannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Respond (RS.AN) — Incident Analysis & Escalation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Close all three alerts as informational because each individual rule is low severity. | **ID:** Tutup ketiga peringatan sebagai informasi karena masing-masing aturan berderajat rendah.
  - _Rationale EN_: Treating chained stages in isolation misses active multi-stage compromises.
  - _Rationale ID_: Menilai tahapan berantai secara terpisah melewatkan kompromi aktif multi-tahap.
- [   ] `opt_1`: **EN:** Wait 48 hours to see if the user’s laptop submits a helpdesk ticket. | **ID:** Tunggu 48 jam untuk melihat apakah pengguna mengirim tiket keluhan ke helpdesk.
  - _Rationale EN_: Delaying response gives the attacker time for credential theft and lateral movement.
  - _Rationale ID_: Menunda respons memberi waktu bagi penyerang untuk mencuri kredensial dan bergerak lateral.
- [   ] `opt_2`: **EN:** Delete the `certutil.exe` binary from Windows System32 across all company PCs. | **ID:** Hapus biner `certutil.exe` dari Windows System32 di seluruh PC perusahaan.
  - _Rationale EN_: Deleting a core OS certificate utility breaks legitimate Windows PKI operations.
  - _Rationale ID_: Menghapus utilitas sertifikat inti OS merusak operasi PKI Windows yang sah.
- [KEY] `opt_3`: **EN:** Escalate immediately as a high-severity active compromise showing delivery, ingress, and persistence. | **ID:** Eskalasi segera sebagai kompromi aktif tingkat tinggi yang menunjukkan pengiriman, unduhan, dan persistensi.
  - _Rationale EN_: Correct: Correlating macro execution, living-off-the-land download (certutil), and scheduled task creation reveals an active intrusion.
  - _Rationale ID_: Benar: Korelasi eksekusi makro, unduhan LOTL (certutil), dan pembuatan tugas terjadwal menandakan intrusi aktif.

- **Explanation (EN)**: SOC analysts must correlate sequential low-severity living-off-the-land events on a single host into a unified high-priority incident.
- **Explanation (ID)**: Analis SOC harus mengkorelasikan rangkaian kejadian LOTL berderajat rendah pada satu host menjadi satu insiden prioritas tinggi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0048 — secops_testing | L1 (Remember / conceptual)

- **EN Stem**: A newly published advisory lists the CVSS v3.1 vector `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H`. What do `AV:N` and `PR:N` tell the SOC analyst?
- **ID Stem**: Buletin kerentanan baru mencantumkan vektor CVSS v3.1 `CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H`. Apa arti `AV:N` dan `PR:N` bagi analis SOC?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: RA-5 Vulnerability Scanning & Severity Classification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** The flaw is remotely exploitable over the network without any prior authentication. | **ID:** Celah dapat dieksploitasi jarak jauh melalui jaringan tanpa autentikasi sebelumnya.
  - _Rationale EN_: Correct: AV:N (Network) and PR:N (None) mean unauthenticated remote exploitation is possible.
  - _Rationale ID_: Benar: AV:N (Network) dan PR:N (None) berarti eksploitasi jarak jauh tanpa autentikasi dimungkinkan.
- [   ] `opt_1`: **EN:** Exploitation requires physical USB access and domain administrator credentials. | **ID:** Eksploitasi membutuhkan akses USB fisik dan kredensial administrator domain.
  - _Rationale EN_: Physical access would be AV:P and admin credentials would be PR:H.
  - _Rationale ID_: Akses fisik adalah AV:P dan kredensial admin adalah PR:H.
- [   ] `opt_2`: **EN:** A local user must click a malicious link before any payload executes. | **ID:** Pengguna lokal harus mengeklik tautan berbahaya sebelum payload dapat berjalan.
  - _Rationale EN_: UI:N means no user interaction is required, and AV:N is network-based.
  - _Rationale ID_: UI:N berarti tidak perlu interaksi pengguna, dan AV:N berbasis jaringan.
- [   ] `opt_3`: **EN:** The vulnerability only affects air-gapped BIOS firmware during boot. | **ID:** Kerentanan hanya memengaruhi firmware BIOS terisolasi saat proses boot.
  - _Rationale EN_: AV:N explicitly indicates network-layer reachability.
  - _Rationale ID_: AV:N secara eksplisit menunjukkan keterjangkauan melalui jaringan.

- **Explanation (EN)**: Reading CVSS base vectors directly tells analysts whether an adversary needs network reachability (AV:N), credentials (PR:N/L/H), or user clicks (UI:N/R).
- **Explanation (ID)**: Membaca vektor dasar CVSS langsung memberi tahu analis apakah penyerang memerlukan akses jaringan (AV:N), kredensial (PR), atau klik pengguna (UI).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0049 — secops_testing | L2 (Apply / quantitative)

- **EN Stem**: A SOC handles 1,200 phishing reports per month. Manual enrichment previously took 12 minutes per ticket, and a new SOAR playbook reduces manual triage time to 3 minutes per ticket. How many analyst hours are saved per month?
- **ID Stem**: SOC menangani 1.200 laporan phishing per bulan. Pengayaan manual sebelumnya memakan 12 menit per tiket, dan playbook SOAR baru menurunkannya menjadi 3 menit per tiket. Berapa jam kerja analis yang dihemat per bulan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CSF-20` — NIST Cybersecurity Framework (CSF) 2.0 & CIS Critical Security Controls v8.1 (Section: Respond (RS.MA) — Incident Management Efficiency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 90 analyst hours saved per month | **ID:** 90 jam analis dihemat per bulan
  - _Rationale EN_: 90 hours undercounts the savings by half (600 tickets instead of 1,200).
  - _Rationale ID_: 90 jam menghitung separuh volume tiket (600 alih-alih 1.200).
- [KEY] `opt_1`: **EN:** 180 analyst hours saved per month | **ID:** 180 jam analis dihemat per bulan
  - _Rationale EN_: Correct: (12 - 3) = 9 minutes saved/ticket; 1,200 * 9 = 10,800 minutes; 10,800 / 60 = 180 hours.
  - _Rationale ID_: Benar: (12 - 3) = 9 menit dihemat/tiket; 1.200 * 9 = 10.800 menit; 10.800 / 60 = 180 jam.
- [   ] `opt_2`: **EN:** 240 analyst hours saved per month | **ID:** 240 jam analis dihemat per bulan
  - _Rationale EN_: 240 hours is the total old workload (1,200 * 12 / 60), not the net savings.
  - _Rationale ID_: 240 jam adalah total beban kerja lama (1.200 * 12 / 60), bukan penghematan bersih.
- [   ] `opt_3`: **EN:** 60 analyst hours saved per month | **ID:** 60 jam analis dihemat per bulan
  - _Rationale EN_: 60 hours is the remaining manual triage time (1,200 * 3 / 60), not hours saved.
  - _Rationale ID_: 60 jam adalah sisa waktu triase manual (1.200 * 3 / 60), bukan jam yang dihemat.

- **Explanation (EN)**: Measuring net analyst hours reclaimed demonstrates SOAR ROI and frees Tier-1/Tier-2 capacity for proactive threat hunting.
- **Explanation (ID)**: Mengukur jam analis yang berhasil dihemat membuktikan ROI SOAR dan membuka kapasitas Tier-1/Tier-2 untuk threat hunting proaktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## COMPTIA-CYSA-PLUS-0050 — secops_testing | L3 (Analyze / analytical)

- **EN Stem**: An AWS CloudTrail alert fires for `StopLogging` followed by `DeleteFlowLogs` executed by an IAM role normally used only for read-only billing reports. What is the immediate priority?
- **ID Stem**: Peringatan AWS CloudTrail muncul untuk `StopLogging` diikuti `DeleteFlowLogs` oleh peran IAM yang biasanya hanya membaca laporan tagihan. Apa prioritas langsung SOC?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-SP800-53R5` — NIST SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations (Section: AU-9 Protection of Audit Information | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Grant the billing role AdministratorAccess so its logging errors stop. | **ID:** Berikan AdministratorAccess pada peran tagihan agar galat pencatatan berhenti.
  - _Rationale EN_: Escalating privileges on a compromised role worsens the breach.
  - _Rationale ID_: Menaikkan hak akses pada peran terkompromi memperparah insiden.
- [   ] `opt_1`: **EN:** Archive S3 billing CSVs locally and ignore CloudTrail service events. | **ID:** Arsipkan CSV tagihan S3 secara lokal dan abaikan event layanan CloudTrail.
  - _Rationale EN_: Ignoring CloudTrail tampering leaves the environment blind.
  - _Rationale ID_: Mengabaikan manipulasi CloudTrail membuat lingkungan cloud kehilangan visibilitas.
- [KEY] `opt_2`: **EN:** Revoke the role’s active sessions, re-enable logging, and inspect preceding API calls. | **ID:** Cabut sesi aktif peran tersebut, aktifkan ulang pencatatan, dan periksa panggilan API sebelumnya.
  - _Rationale EN_: Correct: Tampering with audit logs indicates active defense evasion; restoring visibility and revoking sessions are urgent.
  - _Rationale ID_: Benar: Mengganggu log audit menandakan penghindaran deteksi aktif; memulihkan visibilitas dan mencabut sesi sangat mendesak.
- [   ] `opt_3`: **EN:** Wait for the next monthly billing invoice to verify whether compute spend rose. | **ID:** Tunggu faktur tagihan bulanan berikutnya untuk melihat apakah biaya komputasi naik.
  - _Rationale EN_: Waiting weeks while logging is disabled allows unchecked cloud compromise.
  - _Rationale ID_: Menunggu berminggu-minggu saat pencatatan mati memberi ruang kompromi cloud tanpa pantauan.

- **Explanation (EN)**: Cloud audit-log tampering (`StopLogging`, `DeleteTrail`, `DeleteFlowLogs`) is a critical defense-evasion signal; protect trails with SCPs and respond immediately.
- **Explanation (ID)**: Manipulasi log audit cloud (`StopLogging`, `DeleteTrail`, `DeleteFlowLogs`) adalah sinyal penghindaran deteksi kritis; lindungi jejak audit dengan SCP dan tangani segera.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

