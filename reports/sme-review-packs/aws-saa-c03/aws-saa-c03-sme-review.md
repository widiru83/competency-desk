# SME Offline Review Sheet — AWS-SAA-C03 (v1.1.0)

- **Generated**: `2026-12-23T23:56:30.522Z`
- **Package Version**: `v1.1.0`
- **Package SHA-256**: `3f8a36a468e28e384192e1dbebb297a0aeb34e0e4e22197c0ca6d34ae428cae7`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## AWS-SAA-C03-0001 — aws_secure | L2 (Apply / situational_judgment)

- **EN Stem**: A fintech company must grant a multi-tenant SaaS compliance vendor read-only visibility into AWS Config and CloudTrail across production accounts. How should the solutions architect configure cross-account authentication safely?
- **ID Stem**: Sebuah perusahaan fintech harus memberi vendor SaaS kepatuhan multi-tenant akses baca ke AWS Config dan CloudTrail di akun produksi. Bagaimana arsitek solusi sebaiknya mengonfigurasi autentikasi lintas akun secara aman?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Security Pillar — IAM Identity & STS Federation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Provision a dedicated IAM User with rotated read-only access keys per production account. | **ID:** Sediakan IAM User khusus dengan access key baca-saja yang dirotasi di setiap akun produksi.
  - _Rationale EN_: Static long-lived IAM User keys increase credential leakage blast radius compared to short-lived STS role sessions.
  - _Rationale ID_: Access key IAM User statis berjangka panjang memperbesar risiko kebocoran kredensial dibanding sesi STS sementara.
- [   ] `opt_1`: **EN:** Attach an S3 Bucket Policy granting public VPC-restricted read access via IP allowlisting. | **ID:** Pasang S3 Bucket Policy yang memberi akses baca berbatas daftar IP untuk log audit.
  - _Rationale EN_: IP allowlists fail to inspect AWS Config APIs and cannot isolate multi-tenant vendor requests cleanly.
  - _Rationale ID_: Daftar IP tidak memberi akses API AWS Config dan kurang kuat mengisolasi permintaan antar penyewa vendor.
- [   ] `opt_2`: **EN:** Share an AWS Organizations root account alias using an SCP read-only exemption. | **ID:** Bagikan alias akun root AWS Organizations menggunakan pengecualian baca-saja pada SCP.
  - _Rationale EN_: Root credentials violate least privilege, and SCPs act as guardrails rather than identity-granting policies.
  - _Rationale ID_: Kredensial root melanggar least privilege, sedangkan SCP hanya membatasi izin dan bukan kebijakan pemberi akses.
- [KEY] `opt_3`: **EN:** Create a cross-account IAM Role requiring sts:ExternalId in its trust policy. | **ID:** Buat IAM Role lintas akun yang mewajibkan sts:ExternalId pada trust policy.
  - _Rationale EN_: Correct: Temporary STS credentials scoped by ExternalId prevent the confused deputy problem across shared SaaS tenants.
  - _Rationale ID_: Benar: Kredensial sementara STS dengan syarat ExternalId mencegah serangan confused deputy antar penyewa SaaS.

- **Explanation (EN)**: AWS recommends cross-account IAM roles assumed via AWS STS with a vendor-assigned sts:ExternalId condition to mitigate confused deputy attacks while issuing temporary credentials.
- **Explanation (ID)**: AWS merekomendasikan IAM Role lintas akun melalui AWS STS dengan kondisi sts:ExternalId unik guna mencegah confused deputy sekaligus menghindari kunci statis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0002 — aws_secure | L3 (Analyze / analytical)

- **EN Stem**: Platform engineers let product squads create Lambda execution roles independently in a shared staging account, yet must block squads from granting AdministratorAccess to new roles. Which control enforces this ceiling?
- **ID Stem**: Tim platform mengizinkan skuad produk membuat role eksekusi Lambda sendiri di akun staging bersama, namun harus mencegah mereka memberi AdministratorAccess ke role baru. Kontrol mana yang menegakkan batas ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Security Pillar — Permissions Boundaries & Organizations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Enforce an IAM Permissions Boundary on iam:CreateRole. | **ID:** Terapkan IAM Permissions Boundary pada iam:CreateRole.
  - _Rationale EN_: Correct: Permissions boundaries cap the maximum permissions a newly created IAM role can ever exercise, preventing privilege escalation.
  - _Rationale ID_: Benar: Permissions boundary membatasi izin maksimum yang dapat dimiliki role baru sehingga eskalasi hak akses tercegah.
- [   ] `opt_1`: **EN:** Enable AWS Config rules to terminate non-compliant functions hourly. | **ID:** Aktifkan aturan AWS Config untuk menghentikan fungsi yang melanggar tiap jam.
  - _Rationale EN_: Hourly detective remediation allows a window of privilege escalation before the non-compliant role is caught.
  - _Rationale ID_: Deteksi tiap jam menyisakan celah waktu eskalasi hak akses sebelum pelanggaran ditindak.
- [   ] `opt_2`: **EN:** Apply a Security Group outbound rule restricting IAM API calls from staging subnets. | **ID:** Terapkan aturan keluar Security Group untuk memblokir panggilan API IAM dari subnet staging.
  - _Rationale EN_: Security Groups filter VPC packet traffic and cannot govern IAM control-plane actions executed by developers.
  - _Rationale ID_: Security Group menyaring lalu lintas paket VPC dan tidak dapat mengatur aksi kontrol IAM oleh pengembang.
- [   ] `opt_3`: **EN:** Attach an Organization SCP denying iam:CreateRole across the entire staging OU. | **ID:** Pasang Organization SCP yang menolak iam:CreateRole di seluruh OU staging.
  - _Rationale EN_: Denying iam:CreateRole altogether blocks product squads from creating any Lambda execution roles.
  - _Rationale ID_: Menolak iam:CreateRole sepenuhnya justru menghentikan kemampuan skuad membuat role eksekusi Lambda.

- **Explanation (EN)**: By mandating an IAM Permissions Boundary via an IAM condition on iam:CreateRole, developers can self-provision roles without exceeding centrally approved service limits.
- **Explanation (ID)**: Dengan mewajibkan IAM Permissions Boundary pada kondisi iam:CreateRole, pengembang tetap dapat membuat role secara mandiri tanpa melampaui batas izin terpusat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0003 — aws_secure | L3 (Analyze / situational_judgment)

- **EN Stem**: After a security engineer replaces the default subnet Network ACL with strict port-443-only rules on both inbound and outbound tables, private-subnet EC2 instances time out calling external HTTPS APIs via NAT Gateway. What fixes the NACL?
- **ID Stem**: Setelah insinyur keamanan mengganti Network ACL bawaan subnet menjadi aturan ketat port 443 saja di tabel masuk dan keluar, EC2 di subnet privat mengalami timeout saat memanggil API HTTPS eksternal lewat NAT Gateway. Perbaikan apa yang tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Security Pillar — VPC Security Groups & Network ACLs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assign an explicit Deny rule below rule 100 in the NACL for non-HTTPS traffic. | **ID:** Tambahkan aturan Deny eksplisit di bawah nomor aturan 100 pada NACL untuk trafik non-HTTPS.
  - _Rationale EN_: NACLs already end with an implicit catch-all deny rule and evaluate ascendingly, so return traffic still drops.
  - _Rationale ID_: NACL sudah memiliki aturan tolak bawaan di akhir dan mengevaluasi secara berurutan, sehingga trafik balasan tetap terblokir.
- [KEY] `opt_1`: **EN:** Allow inbound TCP ephemeral ports 1024-65535 in the private subnet NACL. | **ID:** Izinkan port ephemeral TCP masuk 1024-65535 pada NACL subnet privat.
  - _Rationale EN_: Correct: Because NACLs are stateless, return packets from external HTTPS servers arrive on ephemeral destination ports.
  - _Rationale ID_: Benar: Karena NACL bersifat stateless, paket balasan dari server HTTPS eksternal masuk melalui port tujuan ephemeral.
- [   ] `opt_2`: **EN:** Switch the EC2 instance Security Group to allow inbound TCP 443 from 0.0.0.0/0. | **ID:** Ubah Security Group instance EC2 agar mengizinkan TCP masuk 443 dari 0.0.0.0/0.
  - _Rationale EN_: Security Groups are stateful and automatically allow return traffic; opening inbound 443 does not fix stateless NACL drops.
  - _Rationale ID_: Security Group bersifat stateful dan otomatis mengizinkan balasan; membuka port 443 masuk tidak memperbaiki blokir NACL.
- [   ] `opt_3`: **EN:** Enable Connection Tracking on the NAT Gateway route table entry. | **ID:** Aktifkan Connection Tracking pada entri tabel rute NAT Gateway.
  - _Rationale EN_: VPC route tables route CIDR prefixes and have no connection-tracking toggle to override subnet NACL evaluation.
  - _Rationale ID_: Tabel rute VPC hanya mengarahkan prefiks CIDR dan tidak memiliki fitur pelacakan koneksi untuk melewati aturan NACL.

- **Explanation (EN)**: Unlike stateful Security Groups, subnet Network ACLs are stateless. Outbound TLS requests to port 443 require an explicit inbound NACL rule permitting return traffic on ephemeral TCP ports (typically 1024-65535).
- **Explanation (ID)**: Berbeda dengan Security Group yang stateful, Network ACL bersifat stateless sehingga trafik balasan koneksi HTTPS keluar membutuhkan aturan masuk port TCP ephemeral (1024-65535).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0004 — aws_secure | L1 (Understand / conceptual)

- **EN Stem**: Medical imaging software must encrypt 250 MB DICOM scans inside an EC2 worker before storing them in S3, using an AWS KMS CMK. Calling kms:Encrypt directly fails due to payload limits. Which pattern resolves this?
- **ID Stem**: Perangkat lunak pencitraan medis harus mengenkripsi pindaian DICOM 250 MB di pekerja EC2 sebelum disimpan ke S3 memakai AWS KMS CMK. Pemanggilan kms:Encrypt langsung gagal akibat batas payload. Pola mana yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Security Pillar — KMS Envelope Encryption | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Export the KMS CMK private key bytes into EC2 instance RAM to run local RSA operations. | **ID:** Ekspor byte kunci privat KMS CMK ke RAM instance EC2 untuk operasi RSA lokal.
  - _Rationale EN_: AWS KMS CMKs are HSM-bound and never exportable outside the KMS service boundary.
  - _Rationale ID_: Kunci privat CMK AWS KMS tersimpan di HSM dan tidak pernah dapat diekspor keluar dari layanan KMS.
- [   ] `opt_1`: **EN:** Switch from Symmetric CMK to an Asymmetric RSA_4096 CMK to bypass the 4 KB limit. | **ID:** Ganti CMK Simetris menjadi CMK Asimetris RSA_4096 untuk melewati batas ukuran 4 KB.
  - _Rationale EN_: Asymmetric KMS encryption supports payloads even smaller than 4 KB (e.g., under 446 bytes for RSA-4096).
  - _Rationale ID_: Enkripsi asimetris KMS justru memiliki batas ukuran jauh lebih kecil dari 4 KB (di bawah 446 byte untuk RSA-4096).
- [KEY] `opt_2`: **EN:** Use KMS GenerateDataKey to encrypt locally with the plaintext DEK and store the wrapped DEK. | **ID:** Pakai KMS GenerateDataKey untuk enkripsi lokal via DEK plaintext dan simpan DEK terenkripsi.
  - _Rationale EN_: Correct: Envelope encryption avoids the 4 KB kms:Encrypt limit by encrypting large files locally with AES-GCM and wrapping only the data key in KMS.
  - _Rationale ID_: Benar: Envelope encryption mengatasi batas 4 KB kms:Encrypt dengan mengenkripsi file besar secara lokal dan membungkus kunci datanya lewat KMS.
- [   ] `opt_3`: **EN:** Split the 250 MB DICOM object into 4 KB chunks and invoke kms:Encrypt per chunk. | **ID:** Pecah objek DICOM 250 MB menjadi potongan 4 KB lalu panggil kms:Encrypt untuk tiap potongan.
  - _Rationale EN_: Calling kms:Encrypt tens of thousands of times per image hits KMS API throttling limits and adds prohibitive latency.
  - _Rationale ID_: Memanggil kms:Encrypt puluhan ribu kali per file akan memicu pembatasan API KMS dan latensi sangat tinggi.

- **Explanation (EN)**: AWS KMS direct Encrypt/Decrypt APIs accept at most 4 KB. Envelope encryption via kms:GenerateDataKey encrypts large objects locally with a symmetric data key while storing the KMS-encrypted DEK beside the ciphertext.
- **Explanation (ID)**: API Encrypt/Decrypt langsung pada AWS KMS dibatasi maksimal 4 KB. Envelope encryption menggunakan kms:GenerateDataKey mengenkripsi data besar secara lokal sementara DEK terenkripsi disimpan bersama ciphertext.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0005 — aws_secure | L4 (Evaluate / analytical)

- **EN Stem**: Regulated payment auditors require cryptographic key rotation every 365 days with CloudTrail visibility into key policy changes and zero downtime when decrypting legacy records under NIST SP 800-53 SC-12. Which KMS key configuration fits?
- **ID Stem**: Auditor sistem pembayaran mewajibkan rotasi kunci kriptografi setiap 365 hari dengan visibilitas CloudTrail atas perubahan kebijakan kunci dan tanpa gangguan dekripsi data lama sesuai NIST SP 800-53 SC-12. Konfigurasi KMS mana yang sesuai?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: SC-12 Cryptographic Key Establishment & AWS KMS Rotation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Import external HSM key material into KMS and toggle automatic annual rotation. | **ID:** Impor material kunci HSM eksternal ke KMS dan aktifkan rotasi tahunan otomatis.
  - _Rationale EN_: Imported key material in KMS does not support automatic rotation; rotation requires creating and re-aliasing a new key manually.
  - _Rationale ID_: Material kunci impor di KMS tidak mendukung rotasi otomatis; rotasi harus dilakukan manual dengan membuat kunci baru.
- [   ] `opt_1`: **EN:** Use AWS-owned keys on S3 SSE-S3 to customize key policy audits and rotation periods. | **ID:** Gunakan kunci milik AWS pada S3 SSE-S3 untuk menyesuaikan audit kebijakan kunci dan periode rotasi.
  - _Rationale EN_: AWS-owned keys offer no customer-editable key policy or CloudTrail per-key usage audit.
  - _Rationale ID_: Kunci milik AWS tidak menyediakan kebijakan kunci yang dapat dikustomisasi atau audit penggunaan per kunci.
- [   ] `opt_2`: **EN:** Schedule an EventBridge rule to delete the previous KMS CMK immediately after rotation. | **ID:** Jadwalkan aturan EventBridge untuk segera menghapus CMK KMS sebelumnya setelah rotasi.
  - _Rationale EN_: Deleting the backing CMK makes all historical ciphertext encrypted under that key permanently unrecoverable.
  - _Rationale ID_: Menghapus CMK sebelumnya menyebabkan seluruh data lama yang dienkripsi dengan kunci tersebut hilang permanen.
- [KEY] `opt_3`: **EN:** Enable automatic key rotation on an AWS-generated symmetric Customer Managed Key. | **ID:** Aktifkan rotasi kunci otomatis pada Customer Managed Key simetris buatan AWS.
  - _Rationale EN_: Correct: Symmetric AWS-generated CMKs support automatic rotation (default 365 days) and retain prior backing keys to decrypt older ciphertexts.
  - _Rationale ID_: Benar: CMK simetris buatan AWS mendukung rotasi otomatis dan tetap menyimpan material kunci lama untuk mendekripsi data historis.

- **Explanation (EN)**: Customer Managed Keys with AWS-generated key material support automatic rotation (configurable 90-2,560 days, default 365) while retaining previous key versions transparently for decryption, satisfying NIST SP 800-53 SC-12.
- **Explanation (ID)**: Customer Managed Key dengan material buatan AWS mendukung rotasi otomatis dan menjaga versi kunci lama tetap tersedia untuk dekripsi tanpa gangguan sesuai kontrol NIST SP 800-53 SC-12.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0006 — aws_secure | L2 (Apply / situational_judgment)

- **EN Stem**: An e-commerce backend connects to Amazon RDS for PostgreSQL and must rotate database credentials automatically every 30 days without engineers maintaining custom rotation scripts. Which AWS service meets this requirement?
- **ID Stem**: Sebuah backend e-commerce terhubung ke Amazon RDS for PostgreSQL dan harus merotasi kredensial basis data secara otomatis setiap 30 hari tanpa skrip rotasi buatan sendiri. Layanan AWS mana yang memenuhi kebutuhan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Security Pillar — AWS Secrets Manager & Parameter Store | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Store credentials in AWS Secrets Manager with native RDS automatic rotation enabled. | **ID:** Simpan kredensial di AWS Secrets Manager dengan rotasi otomatis RDS bawaan aktif.
  - _Rationale EN_: Correct: Secrets Manager includes native rotation integration for RDS PostgreSQL that updates both the database user password and secret version.
  - _Rationale ID_: Benar: Secrets Manager menyediakan integrasi rotasi bawaan untuk RDS PostgreSQL yang memperbarui kata sandi DB dan versi rahasia.
- [   ] `opt_1`: **EN:** Store credentials in SSM Parameter Store Standard tier using a SecureString parameter. | **ID:** Simpan kredensial di SSM Parameter Store tingkat Standar memakai parameter SecureString.
  - _Rationale EN_: Parameter Store encrypts secrets with KMS but has no built-in managed database credential rotation workflow.
  - _Rationale ID_: Parameter Store mengenkripsi nilai memakai KMS tetapi tidak memiliki alur rotasi kredensial basis data terkelola.
- [   ] `opt_2`: **EN:** Place encrypted database passwords inside ECS task environment variables. | **ID:** Letakkan kata sandi basis data terenkripsi di variabel lingkungan task ECS.
  - _Rationale EN_: Plain environment variables require manual task definition revisions and lack automated password rotation.
  - _Rationale ID_: Variabel lingkungan statis memerlukan revisi definisi task manual dan tidak melakukan rotasi otomatis.
- [   ] `opt_3`: **EN:** Activate IAM Database Authentication and disable TLS enforcement on the RDS cluster. | **ID:** Aktifkan Autentikasi Basis Data IAM dan nonaktifkan kewajiban TLS pada klaster RDS.
  - _Rationale EN_: Disabling TLS weakens transport security and IAM DB auth still requires token handling rather than managing password rotation.
  - _Rationale ID_: Menonaktifkan TLS melemahkan keamanan transport dan autentikasi IAM tidak menggantikan rotasi sandi terkelola untuk klien standar.

- **Explanation (EN)**: AWS Secrets Manager provides turnkey rotation schedules (e.g., 30 days) for Amazon RDS, Aurora, and Redshift, automatically updating both the database and secret metadata.
- **Explanation (ID)**: AWS Secrets Manager menyediakan jadwal rotasi otomatis bawaan untuk Amazon RDS, Aurora, dan Redshift yang memperbarui kata sandi di DB dan penyimpanan rahasia.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0007 — aws_secure | L2 (Apply / situational_judgment)

- **EN Stem**: Underwriters upload loan documents to a sensitive Amazon S3 bucket. Compliance mandates rejecting unencrypted HTTP connections and blocking any PutObject request that omits SSE-KMS encryption using a designated CMK. What should you apply?
- **ID Stem**: Tim penjamin emisi mengunggah dokumen pinjaman ke bucket Amazon S3 sensitif. Kepatuhan mewajibkan penolakan koneksi HTTP tak terenkripsi serta memblokir unggahan PutObject tanpa enkripsi SSE-KMS CMK tertentu. Apa yang harus diterapkan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: SC-8/SC-28 Transmission & Storage Protection via S3 Policy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rely on S3 Server Access Logging to detect unencrypted uploads during weekly reviews. | **ID:** Andalkan S3 Server Access Logging untuk mendeteksi unggahan tak terenkripsi saat tinjauan mingguan.
  - _Rationale EN_: Passive weekly log review detects violations after plaintext objects have already been uploaded.
  - _Rationale ID_: Peninjauan log mingguan bersifat reaktif setelah objek tanpa enkripsi telanjur masuk ke bucket.
- [KEY] `opt_1`: **EN:** Enable Block Public Access and deny aws:SecureTransport=false plus non-KMS uploads. | **ID:** Aktifkan Block Public Access dan tolak aws:SecureTransport=false serta unggahan non-KMS.
  - _Rationale EN_: Correct: Explicit Deny conditions enforce HTTPS-only transport and mandatory SSE-KMS CMK headers on every PutObject call.
  - _Rationale ID_: Benar: Kondisi Deny eksplisit memastikan transport wajib HTTPS dan header SSE-KMS CMK pada setiap permintaan PutObject.
- [   ] `opt_2`: **EN:** Set S3 Default Encryption to SSE-S3 and attach an IAM role allowing s3:PutObject. | **ID:** Atur S3 Default Encryption ke SSE-S3 dan pasang IAM role yang mengizinkan s3:PutObject.
  - _Rationale EN_: SSE-S3 uses AWS-managed keys rather than the designated CMK and does not reject plaintext HTTP connections.
  - _Rationale ID_: SSE-S3 memakai kunci kelolaan AWS alih-alih CMK khusus serta tidak menolak koneksi HTTP tanpa TLS.
- [   ] `opt_3`: **EN:** Convert the S3 bucket into a Requester Pays bucket with Access Control Lists disabled. | **ID:** Ubah bucket S3 menjadi Requester Pays dengan Access Control List dinonaktifkan.
  - _Rationale EN_: Requester Pays shifts transfer billing and ACL settings do not enforce TLS or specific KMS CMK encryption.
  - _Rationale ID_: Requester Pays hanya mengalihkan tagihan transfer data dan tidak menegakkan TLS atau enkripsi CMK KMS.

- **Explanation (EN)**: Combining S3 Block Public Access with explicit Bucket Policy Deny conditions on aws:SecureTransport and s3:x-amz-server-side-encryption-aws-kms-key-id prevents non-compliant uploads at request time.
- **Explanation (ID)**: Mengombinasikan S3 Block Public Access dengan aturan Deny eksplisit pada aws:SecureTransport dan header KMS CMK menolak unggahan yang tidak patuh secara langsung.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0008 — aws_secure | L5 (Analyze / complex_case)

- **EN Stem**: Analytics workloads in air-gapped private subnets reach S3 through a VPC Gateway Endpoint. Security architects discovered a rogue script could still upload data to an attacker-owned S3 bucket in the same AWS Region. How do you block external bucket writes?
- **ID Stem**: Beban kerja analitik di subnet privat terisolasi mengakses S3 melalui VPC Gateway Endpoint. Arsitek keamanan mendapati skrip berbahaya masih bisa mengunggah data ke bucket S3 milik penyerang di Region AWS yang sama. Bagaimana cara memblokirnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Security Pillar — VPC Endpoints & Data Perimeters | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable DNS resolution and DNS hostnames inside the analytics VPC settings. | **ID:** Nonaktifkan resolusi DNS dan nama host DNS pada pengaturan VPC analitik.
  - _Rationale EN_: Disabling VPC DNS breaks AWS SDK service discovery altogether rather than selectively blocking external accounts.
  - _Rationale ID_: Menonaktifkan DNS VPC memutus seluruh akses layanan AWS secara total dan bukan memfilter akun tujuan.
- [   ] `opt_1`: **EN:** Configure Security Group outbound rules blocking the S3 prefix list. | **ID:** Atur aturan keluar Security Group untuk memblokir prefix list S3.
  - _Rationale EN_: Blocking the S3 prefix list blocks legitimate corporate S3 buckets along with attacker buckets.
  - _Rationale ID_: Memblokir prefix list S3 akan memutus akses ke bucket S3 sah milik perusahaan juga.
- [KEY] `opt_2`: **EN:** Condition the S3 VPC Endpoint policy on aws:ResourceOrgID for your org. | **ID:** Batasi kebijakan VPC Endpoint S3 dengan kondisi aws:ResourceOrgID perusahaan.
  - _Rationale EN_: Correct: An endpoint policy checking aws:ResourceOrgID prevents any private-subnet workload from writing to external S3 buckets outside the corporate organization.
  - _Rationale ID_: Benar: Kebijakan endpoint dengan kondisi aws:ResourceOrgID memblokir penulisan ke bucket S3 eksternal di luar organisasi perusahaan.
- [   ] `opt_3`: **EN:** Remove the Internet Gateway and NAT Gateway from the VPC route tables. | **ID:** Hapus Internet Gateway dan NAT Gateway dari tabel rute VPC.
  - _Rationale EN_: S3 Gateway Endpoints route inside the AWS network without IGW or NAT, so external buckets in the same region remain reachable.
  - _Rationale ID_: Gateway Endpoint S3 tidak melewati IGW atau NAT, sehingga bucket eksternal di region yang sama tetap dapat diakses.

- **Explanation (EN)**: VPC Endpoint Policies act as a data perimeter boundary: conditioning the S3 Gateway Endpoint on aws:ResourceOrgID allows access only to buckets owned by accounts within your AWS Organization.
- **Explanation (ID)**: Kebijakan VPC Endpoint berfungsi sebagai perimeter data: kondisi aws:ResourceOrgID memastikan lalu lintas dari VPC hanya bisa mengakses bucket milik akun di dalam AWS Organization perusahaan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0009 — aws_secure | L2 (Apply / situational_judgment)

- **EN Stem**: A ticketing portal behind CloudFront faces volumetric SYN floods alongside targeted HTTP POST credential-stuffing bursts from rotating bots. Management also requires financial protection against auto-scaling spikes during DDoS events. Which combination fits?
- **ID Stem**: Portal tiket di belakang CloudFront menghadapi banjir SYN volumetrik sekaligus serangan credential-stuffing HTTP POST dari bot berputar. Manajemen juga meminta perlindungan biaya atas lonjakan auto-scaling saat DDoS. Kombinasi mana yang tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Security Pillar — Edge Protection with AWS WAF & Shield | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rely on AWS Shield Standard alone with CloudFront geo-restriction rules. | **ID:** Andalkan AWS Shield Standard saja dengan aturan pembatasan geografis CloudFront.
  - _Rationale EN_: Shield Standard protects L3/L4 automatically but excludes L7 bot rate limiting, SRT engagement, and DDoS cost protection.
  - _Rationale ID_: Shield Standard melindungi L3/L4 secara dasar namun tidak memiliki pembatasan laju L7, SRT, maupun perlindungan biaya.
- [   ] `opt_1`: **EN:** Enable Amazon Inspector continuous scanning on CloudFront edge distributions. | **ID:** Aktifkan pemindaian berkelanjutan Amazon Inspector pada distribusi edge CloudFront.
  - _Rationale EN_: Amazon Inspector assesses EC2, ECR, and Lambda vulnerabilities rather than mitigating live HTTP floods or DDoS traffic.
  - _Rationale ID_: Amazon Inspector memindai kerentanan EC2, ECR, dan Lambda, bukan menahan serangan banjir HTTP atau DDoS aktif.
- [   ] `opt_2`: **EN:** Deploy AWS GuardDuty Malware Protection on the ALB target group instances. | **ID:** Terapkan AWS GuardDuty Malware Protection pada instance target group ALB.
  - _Rationale EN_: GuardDuty inspects EBS snapshots and telemetry asynchronously rather than dropping malicious edge HTTP requests inline.
  - _Rationale ID_: GuardDuty memeriksa snapshot EBS dan telemetri secara asinkron tanpa menyaring permintaan HTTP berbahaya di edge.
- [KEY] `opt_3`: **EN:** Attach AWS WAF rate-based rules on CloudFront and enable AWS Shield Advanced protection. | **ID:** Pasang aturan rate-based AWS WAF di CloudFront serta proteksi AWS Shield Advanced.
  - _Rationale EN_: Correct: WAF blocks L7 credential-stuffing floods while Shield Advanced adds SRT escalation and DDoS scaling cost protection.
  - _Rationale ID_: Benar: AWS WAF memblokir banjir L7 sementara Shield Advanced memberi dukungan tim SRT dan perlindungan biaya lonjakan DDoS.

- **Explanation (EN)**: AWS WAF handles Layer 7 rate limiting and OWASP rule filtering on CloudFront/ALB, whereas AWS Shield Advanced delivers enhanced DDoS detection, 24/7 SRT response, and DDoS cost protection.
- **Explanation (ID)**: AWS WAF menangani penyaringan L7 dan batas laju pada CloudFront/ALB, sementara AWS Shield Advanced menyediakan mitigasi DDoS lanjutan, akses SRT 24/7, dan perlindungan biaya lonjakan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0010 — aws_secure | L2 (Apply / situational_judgment)

- **EN Stem**: Following a security audit, a cloud governance team must ensure multi-account API logs cannot be deleted even by member-account administrators and anomalous IAM/VPC behavior triggers automated alerts. Which setup achieves this?
- **ID Stem**: Usai audit keamanan, tim tata kelola cloud harus memastikan log API lintas akun tidak dapat dihapus bahkan oleh admin akun anggota serta perilaku IAM/VPC anomali memicu peringatan otomatis. Pengaturan mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: AU-9 Protection of Audit Information — CloudTrail & GuardDuty | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Route an Organization CloudTrail into an Object-Locked Log Archive S3 bucket with GuardDuty. | **ID:** Arahkan Organization CloudTrail ke bucket S3 Log Archive ber-Object Lock dengan GuardDuty.
  - _Rationale EN_: Correct: Organization CloudTrail with S3 Object Lock preserves immutable audit logs in a separate archive account while GuardDuty flags anomalies.
  - _Rationale ID_: Benar: Organization CloudTrail dengan S3 Object Lock menjaga log tak terubah di akun arsip terpisah sementara GuardDuty mendeteksi anomali.
- [   ] `opt_1`: **EN:** Write local CloudTrail logs into each member account bucket and grant CloudWatch read permissions. | **ID:** Simpan log CloudTrail lokal di bucket masing-masing akun anggota dengan izin baca CloudWatch.
  - _Rationale EN_: Storing logs in member accounts lets a compromised member-account admin disable trails or delete log buckets.
  - _Rationale ID_: Menyimpan log di akun anggota memungkinkan admin akun yang disusupi menonaktifkan trail atau menghapus bucket log.
- [   ] `opt_2`: **EN:** Replace CloudTrail with VPC Flow Logs sampled at 10-minute aggregation intervals. | **ID:** Ganti CloudTrail dengan VPC Flow Logs berinterval agregasi 10 menit.
  - _Rationale EN_: VPC Flow Logs capture IP packet metadata only and miss IAM/STS/S3 control-plane API events.
  - _Rationale ID_: VPC Flow Logs hanya merekam metadata paket IP dan tidak mencatat aktivitas API kontrol seperti IAM atau STS.
- [   ] `opt_3`: **EN:** Deploy AWS Artifact reports into an S3 Standard bucket with versioning suspended. | **ID:** Simpan laporan AWS Artifact ke bucket S3 Standard dengan versioning dinonaktifkan.
  - _Rationale EN_: AWS Artifact hosts compliance attestations from AWS rather than recording live customer API activity.
  - _Rationale ID_: AWS Artifact berisi dokumen kepatuhan dari AWS dan bukan pencatat aktivitas API akun pelanggan.

- **Explanation (EN)**: Delegated administrator Amazon GuardDuty continuously analyzes CloudTrail, VPC Flow Logs, and DNS logs across AWS Organizations, while an Organization Trail targeting an Object-Locked Log Archive bucket protects audit integrity.
- **Explanation (ID)**: GuardDuty yang didelegasikan menganalisis CloudTrail, VPC Flow Logs, dan log DNS di seluruh AWS Organizations, sementara Organization Trail ke bucket S3 ber-Object Lock menjamin keutuhan audit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0011 — aws_secure | L4 (Evaluate / analytical)

- **EN Stem**: An IAM Role in Account A holds AdministratorAccess and faces no SCP or permissions boundary restrictions. It tries to read an object in Account B whose S3 bucket policy explicitly grants Account A s3:GetObject, yet receives AccessDenied. What explains this?
- **ID Stem**: Sebuah IAM Role di Akun A memiliki AdministratorAccess dan tidak dibatasi SCP maupun permissions boundary. Saat mencoba membaca objek di Akun B yang bucket policy-nya memberi izin s3:GetObject ke Akun A, muncul AccessDenied. Apa penyebabnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Security Pillar — IAM & KMS Cross-Account Policy Evaluation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** S3 cross-account reads always fail unless both buckets share the same VPC CIDR block. | **ID:** Pembacaan S3 lintas akun selalu gagal kecuali kedua bucket memakai blok CIDR VPC yang sama.
  - _Rationale EN_: Amazon S3 is a regional service outside customer VPC CIDR blocks and does not depend on matching VPC CIDRs.
  - _Rationale ID_: Amazon S3 adalah layanan regional di luar blok CIDR VPC sehingga tidak bergantung pada kesamaan CIDR.
- [KEY] `opt_1`: **EN:** Account B KMS CMK key policy lacks kms:Decrypt permission for Account A. | **ID:** Key policy KMS CMK di Akun B belum mengizinkan kms:Decrypt untuk Akun A.
  - _Rationale EN_: Correct: Cross-account access to SSE-KMS objects requires explicit kms:Decrypt permission in both Account A identity policy and Account B CMK key policy.
  - _Rationale ID_: Benar: Akses lintas akun ke objek SSE-KMS mewajibkan izin kms:Decrypt pada kebijakan identitas Akun A sekaligus key policy CMK di Akun B.
- [   ] `opt_2`: **EN:** IAM identity policies evaluate first and cancel cross-account allows. | **ID:** Kebijakan identitas IAM dievaluasi duluan dan membatalkan izin lintas akun.
  - _Rationale EN_: AWS unions identity and resource policies for cross-account evaluation rather than letting an allow cancel another allow.
  - _Rationale ID_: AWS mensyaratkan izin pada kedua sisi untuk lintas akun, bukan saling membatalkan antar-Allow.
- [   ] `opt_3`: **EN:** AdministratorAccess excludes Amazon S3 data actions unless AWSBackupFullAccess is attached. | **ID:** AdministratorAccess mengecualikan aksi data Amazon S3 kecuali AWSBackupFullAccess turut dipasang.
  - _Rationale EN_: AdministratorAccess grants *:* across AWS services including S3 data actions.
  - _Rationale ID_: AdministratorAccess sudah mencakup *:* di seluruh layanan AWS termasuk aksi data S3.

- **Explanation (EN)**: When S3 objects are encrypted using SSE-KMS with a Customer Managed Key in Account B, Account A principals need s3:GetObject plus kms:Decrypt permitted in both their IAM policy and the KMS key policy.
- **Explanation (ID)**: Jika objek S3 dienkripsi dengan CMK KMS di Akun B, prinsipal Akun A membutuhkan s3:GetObject sekaligus izin kms:Decrypt pada IAM policy dan KMS key policy di Akun B.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0012 — aws_secure | L2 (Apply / situational_judgment)

- **EN Stem**: A SaaS billing provider runs an internal API behind a Network Load Balancer in VPC 10.0.0.0/16. Twenty-five enterprise clients want private connectivity without public IPs, yet several client VPCs also use 10.0.0.0/16. Which architecture solves this?
- **ID Stem**: Penyedia SaaS penagihan menjalankan API internal di belakang Network Load Balancer pada VPC 10.0.0.0/16. Dua puluh lima klien enterprise menginginkan koneksi privat tanpa IP publik, namun beberapa VPC klien juga memakai 10.0.0.0/16. Arsitektur mana yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Security Pillar — AWS PrivateLink & VPC Connectivity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Attach all 25 client VPCs to a single Transit Gateway with default route propagation. | **ID:** Hubungkan seluruh 25 VPC klien ke satu Transit Gateway dengan propagasi rute bawaan.
  - _Rationale EN_: Transit Gateway route tables cannot disambiguate identical overlapping 10.0.0.0/16 destination prefixes without extra NAT layers.
  - _Rationale ID_: Tabel rute Transit Gateway tidak dapat merutekan prefiks tujuan 10.0.0.0/16 yang saling tumpang tindih secara langsung.
- [   ] `opt_1`: **EN:** Expose an Internet-facing Application Load Balancer filtered via customer public NAT IPs. | **ID:** Publikasikan Application Load Balancer ber-IP publik yang disaring berdasarkan IP NAT publik klien.
  - _Rationale EN_: An internet-facing ALB still exposes public endpoints over the internet, violating the private connectivity requirement.
  - _Rationale ID_: ALB ber-IP publik tetap melewati internet publik sehingga melanggar syarat konektivitas privat.
- [KEY] `opt_2`: **EN:** Publish an AWS PrivateLink Endpoint Service fronted by the NLB for client VPC endpoints. | **ID:** Publikasikan AWS PrivateLink Endpoint Service di depan NLB untuk VPC endpoint klien.
  - _Rationale EN_: Correct: PrivateLink operates via local ENI IPs inside each consumer VPC, eliminating CIDR overlap conflicts and preventing transitive routing.
  - _Rationale ID_: Benar: PrivateLink beroperasi melalui IP ENI lokal di setiap VPC konsumen sehingga bebas konflik CIDR tumpang tindih.
- [   ] `opt_3`: **EN:** Establish VPC Peering connections between the provider VPC and all 25 client VPCs. | **ID:** Buat koneksi VPC Peering antara VPC penyedia dan seluruh 25 VPC klien.
  - _Rationale EN_: VPC Peering fails when two peered VPCs have overlapping CIDR blocks like 10.0.0.0/16.
  - _Rationale ID_: VPC Peering tidak dapat dibuat apabila kedua VPC memiliki blok CIDR yang saling tumpang tindih seperti 10.0.0.0/16.

- **Explanation (EN)**: AWS PrivateLink decouples service exposure from VPC CIDR routing by projecting an Interface VPC Endpoint ENI inside each consumer VPC pointing to the provider Endpoint Service NLB.
- **Explanation (ID)**: AWS PrivateLink memisahkan akses layanan dari perutean CIDR VPC dengan menempatkan ENI Interface Endpoint di VPC konsumen menuju NLB penyedia.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0013 — aws_secure | L2 (Apply / situational_judgment)

- **EN Stem**: A logistics data lake receives raw CSV exports from regional depots in Amazon S3. Governance officers need automated detection of unmasked national IDs or credit card numbers plus automatic Slack/quarantine workflows on discovery. Which service fits?
- **ID Stem**: Data lake logistik menerima ekspor CSV mentah dari depot regional ke Amazon S3. Tim tata kelola butuh deteksi otomatis nomor identitas nasional atau kartu kredit yang belum disamarkan serta alur karantina otomatis saat ditemukan. Layanan mana yang tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Security Pillar — Data Classification with Amazon Macie | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable Amazon GuardDuty S3 Protection to inspect CSV column contents for PII patterns. | **ID:** Aktifkan Amazon GuardDuty S3 Protection untuk memeriksa isi kolom CSV dari pola PII.
  - _Rationale EN_: GuardDuty S3 Protection monitors CloudTrail S3 API call anomalies rather than scanning file payloads for PII strings.
  - _Rationale ID_: GuardDuty S3 Protection memantau anomali panggilan API S3, bukan memindai isi teks file untuk mencari PII.
- [   ] `opt_1`: **EN:** Use AWS Glue DataBrew with manual weekly analyst reviews of sampled S3 prefixes. | **ID:** Gunakan AWS Glue DataBrew dengan peninjauan manual mingguan oleh analis pada sampel prefiks S3.
  - _Rationale EN_: Manual weekly sampling misses newly uploaded files and fails the automated alerting requirement.
  - _Rationale ID_: Pengambilan sampel manual mingguan berisiko melewatkan unggahan baru dan tidak memenuhi deteksi otomatis.
- [   ] `opt_2`: **EN:** Configure S3 Inventory reports to hash object ETags and flag oversized CSV files. | **ID:** Atur laporan S3 Inventory untuk mencocokkan hash ETag dan menandai file CSV berukuran besar.
  - _Rationale EN_: S3 Inventory lists metadata like object size and ETag without inspecting object contents for sensitive PII.
  - _Rationale ID_: S3 Inventory hanya mendaftar metadata seperti ukuran dan ETag tanpa membaca isi file untuk data sensitif.
- [KEY] `opt_3`: **EN:** Run Amazon Macie S3 discovery jobs and route findings via EventBridge to Security Hub. | **ID:** Jalankan tugas penemuan Amazon Macie di S3 dan kirim temuan via EventBridge ke Security Hub.
  - _Rationale EN_: Correct: Macie specifically scans S3 objects for PII/financial identifiers and publishes structured EventBridge events for automated quarantine.
  - _Rationale ID_: Benar: Macie memindai objek S3 untuk mendeteksi PII/data finansial dan mengirim event EventBridge untuk karantina otomatis.

- **Explanation (EN)**: Amazon Macie applies managed and custom identifiers across S3 buckets to locate sensitive PII/PCI data and integrates natively with EventBridge and AWS Security Hub.
- **Explanation (ID)**: Amazon Macie menggunakan pengenal terkelola dan kustom pada bucket S3 untuk mendeteksi data sensitif PII/PCI serta terintegrasi dengan EventBridge dan Security Hub.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0014 — aws_secure | L1 (Understand / conceptual)

- **EN Stem**: An iOS field-inspection app authenticates inspectors via corporate OIDC login and must let each inspector upload photos directly to their own s3://inspections/${cognito-identity.amazonaws.com:sub}/ prefix without embedding IAM keys. Which service issues these credentials?
- **ID Stem**: Aplikasi inspeksi lapangan iOS mengautentikasi inspektur via login OIDC perusahaan dan harus mengizinkan unggahan foto langsung ke prefiks S3 pribadi masing-masing tanpa menanam kunci IAM di aplikasi. Layanan mana yang menerbitkan kredensial tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Security Pillar — Cognito Identity Pools & Federation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Federate OIDC tokens via Amazon Cognito Identity Pools into scoped STS IAM credentials. | **ID:** Federasikan token OIDC lewat Cognito Identity Pools menjadi kredensial IAM STS terlingkup.
  - _Rationale EN_: Correct: Cognito Identity Pools federate OIDC/User Pool tokens into scoped temporary AWS IAM credentials supporting ${cognito-identity.amazonaws.com:sub} prefix policies.
  - _Rationale ID_: Benar: Cognito Identity Pools menukar token OIDC menjadi kredensial IAM STS sementara yang mendukung kondisi prefiks per pengguna.
- [   ] `opt_1`: **EN:** Use an Amazon Cognito User Pool alone to issue long-lived IAM secret access keys. | **ID:** Gunakan Amazon Cognito User Pool saja untuk menerbitkan secret access key IAM jangka panjang.
  - _Rationale EN_: Cognito User Pools return JWTs for app/API Gateway authentication, not AWS IAM credentials for direct S3 SDK calls.
  - _Rationale ID_: Cognito User Pool menghasilkan token JWT untuk autentikasi aplikasi, bukan kredensial IAM AWS untuk SDK S3 langsung.
- [   ] `opt_2`: **EN:** Embed a single shared IAM User access key encrypted inside the compiled iOS binary. | **ID:** Tanam satu access key IAM User bersama yang dienkripsi di dalam biner iOS terkompilasi.
  - _Rationale EN_: Client-side static credentials can be extracted via reverse engineering and cannot restrict per-user prefixes safely.
  - _Rationale ID_: Kredensial statis di sisi klien dapat diekstrak melalui rekayasa balik dan berisiko penyalahgunaan.
- [   ] `opt_3`: **EN:** Route every binary photo upload synchronously through AWS IAM Identity Center portal APIs. | **ID:** Arahkan setiap unggahan foto biner secara sinkron melalui API portal AWS IAM Identity Center.
  - _Rationale EN_: IAM Identity Center manages workforce SSO access to AWS accounts/apps rather than consumer/mobile direct S3 uploads.
  - _Rationale ID_: IAM Identity Center ditujukan untuk akses SSO tenaga kerja ke akun AWS, bukan pertukaran unggahan S3 aplikasi mobile.

- **Explanation (EN)**: Amazon Cognito Identity Pools (federated identities) exchange OIDC or Cognito User Pool JWTs for temporary AWS STS credentials scoped to individual IAM policy variables.
- **Explanation (ID)**: Amazon Cognito Identity Pools menukar token OIDC atau User Pool menjadi kredensial sementara AWS STS dengan cakupan kebijakan IAM per pengguna.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0015 — aws_secure | L5 (Evaluate / complex_case)

- **EN Stem**: Healthcare batch workloads across 12 spoke VPCs call external clearinghouse APIs whose public IP addresses rotate daily behind a CDN. Regulators require strict egress allowlisting by exact FQDN under NIST SP 800-53 SC-7. Which design meets this requirement?
- **ID Stem**: Beban kerja batch layanan kesehatan di 12 VPC spoke memanggil API eksternal yang IP publiknya berganti setiap hari di balik CDN. Regulator mewajibkan allowlist egress ketat berdasarkan FQDN tepat sesuai NIST SP 800-53 SC-7. Desain mana yang memenuhi syarat ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: SC-7 Boundary Protection — AWS Network Firewall Egress Filtering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Attach Network ACL outbound rules using wildcard domain strings for partner URLs. | **ID:** Pasang aturan keluar Network ACL menggunakan string domain wildcard untuk URL mitra.
  - _Rationale EN_: VPC Network ACLs accept only numeric CIDR blocks and ports and cannot parse domain names.
  - _Rationale ID_: Network ACL VPC hanya menerima blok CIDR numerik dan port serta tidak dapat memproses nama domain.
- [KEY] `opt_1`: **EN:** Route spoke egress via Transit Gateway through AWS Network Firewall stateful FQDN rules. | **ID:** Arahkan egress spoke lewat Transit Gateway melalui aturan FQDN stateful AWS Network Firewall.
  - _Rationale EN_: Correct: AWS Network Firewall inspects TLS SNI and HTTP Host headers centrally in an inspection VPC to allowlist dynamic-IP domains.
  - _Rationale ID_: Benar: AWS Network Firewall memeriksa header SNI TLS dan HTTP Host secara terpusat untuk memfilter domain ber-IP dinamis.
- [   ] `opt_2`: **EN:** Populate Security Group outbound rules with resolved IP addresses updated every 24 hours. | **ID:** Isi aturan keluar Security Group dengan alamat IP hasil resolusi yang diperbarui setiap 24 jam.
  - _Rationale EN_: CDN IPs rotate faster than daily cron updates, causing outages and failing stateful domain-name inspection.
  - _Rationale ID_: IP CDN dapat berubah lebih cepat daripada pembaruan harian sehingga menyebabkan kegagalan koneksi.
- [   ] `opt_3`: **EN:** Replace spoke NAT Gateways with VPC Gateway Endpoints pointing to the partner domain. | **ID:** Ganti NAT Gateway spoke dengan VPC Gateway Endpoint yang diarahkan ke domain mitra.
  - _Rationale EN_: VPC Gateway Endpoints support only Amazon S3 and DynamoDB within the same region, not external partner FQDNs.
  - _Rationale ID_: VPC Gateway Endpoint hanya mendukung Amazon S3 dan DynamoDB di region yang sama, bukan domain eksternal.

- **Explanation (EN)**: AWS Network Firewall deployed in a centralized inspection VPC via Transit Gateway provides stateful L7/TLS SNI domain allowlisting, overcoming the IP-only limitation of Security Groups and NACLs under NIST SP 800-53 SC-7.
- **Explanation (ID)**: AWS Network Firewall di VPC inspeksi terpusat via Transit Gateway menyediakan penyaringan domain SNI/TLS stateful yang tidak dimiliki Security Group maupun NACL sesuai NIST SP 800-53 SC-7.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0016 — aws_resilient | L3 (Analyze / analytical)

- **EN Stem**: An airline booking platform must survive a full AWS Region outage with an RPO under 1 minute and an RTO under 10 minutes, while avoiding the 2x compute cost of full active-active production fleets in both regions. Which DR strategy fits best?
- **ID Stem**: Platform pemesanan maskapai harus bertahan dari gangguan penuh satu Region AWS dengan RPO di bawah 1 menit dan RTO di bawah 10 menit, tanpa menanggung biaya komputasi 2x armada aktif-aktif penuh di kedua region. Strategi DR mana yang paling sesuai?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — Multi-Region Disaster Recovery Strategies | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pilot Light keeping all application EC2 Auto Scaling groups at zero instances with unprovisioned ALBs. | **ID:** Pilot Light yang membiarkan seluruh Auto Scaling group EC2 nol instance tanpa ALB terpasang.
  - _Rationale EN_: Booting cold AMIs, configuring load balancers, and warming target health checks often pushes Pilot Light recovery past 10 minutes.
  - _Rationale ID_: Menyalakan AMI dari nol dan menyiapkan load balancer sering membuat waktu pemulihan Pilot Light melampaui 10 menit.
- [   ] `opt_1`: **EN:** Single-Region Multi-AZ deployment backed by S3 Standard-IA. | **ID:** Deployment Multi-AZ satu Region yang didukung S3 Standard-IA.
  - _Rationale EN_: Multi-AZ protects against single Availability Zone failures rather than a complete AWS Region outage.
  - _Rationale ID_: Arsitektur Multi-AZ hanya melindungi dari kegagalan satu Availability Zone, bukan gangguan menyeluruh satu Region AWS.
- [KEY] `opt_2`: **EN:** Warm Standby running minimal live services in DR with continuous DB replication. | **ID:** Warm Standby dengan layanan aktif minimal di DR serta replikasi DB kontinu.
  - _Rationale EN_: Correct: Warm Standby keeps core compute alive at minimal size alongside near-real-time database replication, scaling up inside the 10-minute RTO.
  - _Rationale ID_: Benar: Warm Standby menjaga layanan inti tetap aktif berskala kecil dengan replikasi DB kontinu sehingga siap diskalakan di bawah 10 menit.
- [   ] `opt_3`: **EN:** Backup and Restore using hourly cross-region EBS snapshots and CloudFormation launches. | **ID:** Backup and Restore memakai snapshot EBS lintas region per jam dan peluncuran CloudFormation.
  - _Rationale EN_: Hourly snapshots create up to 60 minutes of RPO loss and full stack provisioning routinely exceeds a 10-minute RTO.
  - _Rationale ID_: Snapshot per jam berisiko kehilangan data hingga 60 menit dan provisi ulang infrastruktur penuh melampaui RTO 10 menit.

- **Explanation (EN)**: Warm Standby maintains a minimal always-on footprint of the full workload with continuous replication, bridging the cost/speed gap between Pilot Light and full Multi-Site Active-Active.
- **Explanation (ID)**: Warm Standby mempertahankan salinan penuh aplikasi berskala minimum secara aktif dengan replikasi data kontinu, memenuhi target RTO <10 menit dan RPO <1 menit secara efisien.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0017 — aws_resilient | L2 (Apply / situational_judgment)

- **EN Stem**: A web application behind an Application Load Balancer occasionally deadlocks its JVM HTTP thread pool while the underlying Linux kernel remains responsive. Currently the Auto Scaling Group leaves the hung instances in service indefinitely. What configuration fixes this?
- **ID Stem**: Sebuah aplikasi web di balik Application Load Balancer sesekali mengalami deadlock thread pool HTTP JVM sementara kernel Linux tetap merespons. Saat ini Auto Scaling Group membiarkan instance macet tersebut tetap aktif. Konfigurasi mana yang memperbaikinya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — ALB & Auto Scaling Health Checks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Reduce the Auto Scaling EC2 HealthCheckGracePeriod from 300 seconds to 15 seconds. | **ID:** Kurangi EC2 HealthCheckGracePeriod Auto Scaling dari 300 detik menjadi 15 detik.
  - _Rationale EN_: Shortening the grace period while keeping EC2 status checks still ignores hung JVM processes when hypervisor checks pass.
  - _Rationale ID_: Mempersingkat grace period tanpa beralih dari pengecekan status EC2 tetap tidak mendeteksi proses JVM yang macet.
- [   ] `opt_1`: **EN:** Disable cross-zone load balancing on the ALB so traffic drains to a single Availability Zone. | **ID:** Nonaktifkan cross-zone load balancing pada ALB agar trafik terkumpul ke satu Availability Zone.
  - _Rationale EN_: Disabling cross-zone load balancing on an ALB (which is actually always enabled on ALB) does not trigger ASG instance replacement.
  - _Rationale ID_: Menonaktifkan cross-zone load balancing tidak memicu penggantian instance yang macet pada Auto Scaling Group.
- [   ] `opt_2`: **EN:** Enable EC2 Instance Metadata Service v2 (IMDSv2) on instances. | **ID:** Aktifkan EC2 Instance Metadata Service v2 (IMDSv2) pada instance.
  - _Rationale EN_: IMDSv2 hardens local instance metadata security and does not monitor application HTTP responsiveness.
  - _Rationale ID_: IMDSv2 mengamankan akses metadata instance dan tidak memantau kesehatan endpoint HTTP aplikasi.
- [KEY] `opt_3`: **EN:** Set ASG HealthCheckType to ELB with an ALB HTTP deep health check. | **ID:** Atur HealthCheckType ASG ke ELB dengan pemeriksaan HTTP ALB mendalam.
  - _Rationale EN_: Correct: ELB health checks instruct Auto Scaling to terminate and replace instances marked Unhealthy by the ALB target group.
  - _Rationale ID_: Benar: Health check ELB membuat Auto Scaling mengganti instance secara otomatis saat target group ALB menandainya tidak sehat.

- **Explanation (EN)**: By default, EC2 Auto Scaling uses EC2 status checks, which miss application-level deadlocks. Setting HealthCheckType to ELB propagates ALB target health failures directly to ASG replacement actions.
- **Explanation (ID)**: Secara bawaan EC2 Auto Scaling memakai status check EC2 yang tidak mendeteksi deadlock aplikasi. Mengatur HealthCheckType ke ELB memastikan kegagalan target ALB memicu penggantian instance.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0018 — aws_resilient | L1 (Understand / conceptual)

- **EN Stem**: An ERP PostgreSQL database on Amazon RDS needs automatic AZ failover with zero manual DNS changes and must offload heavy BI reporting queries from the primary writer without blocking transactions. Which architecture satisfies both goals?
- **ID Stem**: Basis data ERP PostgreSQL di Amazon RDS membutuhkan failover AZ otomatis tanpa ubah DNS manual serta pemindahan kueri pelaporan BI berat dari writer utama tanpa memblokir transaksi. Arsitektur mana yang memenuhi keduanya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — Amazon RDS Multi-AZ & Read Replicas | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Enable RDS Multi-AZ on the primary DB and add an RDS Read Replica for BI queries. | **ID:** Aktifkan RDS Multi-AZ pada DB utama dan tambahkan RDS Read Replica untuk kueri BI.
  - _Rationale EN_: Correct: Standard RDS Multi-AZ provides automatic synchronous HA failover, while the Read Replica serves read-only BI queries via its own endpoint.
  - _Rationale ID_: Benar: RDS Multi-AZ memberi failover sinkron otomatis, sedangkan Read Replica melayani kueri BI secara terpisah.
- [   ] `opt_1`: **EN:** Enable RDS Multi-AZ alone and point BI dashboards to the synchronous standby endpoint. | **ID:** Aktifkan RDS Multi-AZ saja lalu arahkan dasbor BI ke endpoint standby sinkron.
  - _Rationale EN_: A standard RDS Multi-AZ standby instance is passive and cannot serve read queries directly.
  - _Rationale ID_: Instance standby RDS Multi-AZ standar bersifat pasif dan tidak dapat menerima koneksi kueri baca.
- [   ] `opt_2`: **EN:** Deploy an asynchronous RDS Read Replica only and rely on it for automatic writer failover. | **ID:** Pasang RDS Read Replica asinkron saja dan andalkan untuk failover otomatis writer.
  - _Rationale EN_: Promoting a standard Read Replica is a manual operation with potential asynchronous replication lag rather than automatic HA.
  - _Rationale ID_: Promosi Read Replica standar bersifat manual dan berisiko kehilangan transaksi akibat replikasi asinkron.
- [   ] `opt_3`: **EN:** Store BI tables in an RDS Custom snapshot refreshed every 6 hours for live dashboarding. | **ID:** Simpan tabel BI dalam snapshot RDS Custom yang diperbarui tiap 6 jam untuk dasbor langsung.
  - _Rationale EN_: Snapshots are static backups that must be restored into a new DB instance before serving SQL queries.
  - _Rationale ID_: Snapshot adalah cadangan statis yang harus dipulihkan menjadi instance DB baru sebelum dapat dikueri.

- **Explanation (EN)**: Standard RDS Multi-AZ DB instances ensure high availability via synchronous replication and automated DNS failover, whereas RDS Read Replicas scale out read-heavy analytics asynchronously.
- **Explanation (ID)**: RDS Multi-AZ menjamin ketersediaan tinggi melalui replikasi sinkron dan failover DNS otomatis, sementara RDS Read Replica menangani beban baca analitik secara asinkron.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0019 — aws_resilient | L5 (Evaluate / complex_case)

- **EN Stem**: A payments ledger running MySQL 8.0 requires cross-continent disaster recovery with typical replication lag under 1 second and full regional promotion under 60 seconds, alongside local low-latency reads in Europe and Asia. Which database service meets these targets?
- **ID Stem**: Buku besar pembayaran berbasis MySQL 8.0 membutuhkan pemulihan bencana lintas benua dengan lag replikasi di bawah 1 detik dan promosi penuh di bawah 60 detik, sekaligus baca lokal berlatensi rendah di Eropa dan Asia. Layanan mana yang memenuhi target?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — Amazon Aurora Global Database | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Amazon Aurora Serverless v1 running inside one Multi-AZ cluster. | **ID:** Amazon Aurora Serverless v1 yang berjalan di satu klaster Multi-AZ.
  - _Rationale EN_: Single-region Aurora Serverless cannot survive a regional outage or provide cross-continent local reads.
  - _Rationale ID_: Aurora Serverless satu region tidak melindungi dari kegagalan region penuh maupun menyediakan baca lokal lintas benua.
- [KEY] `opt_1`: **EN:** Amazon Aurora Global Database using storage-level cross-region replication. | **ID:** Amazon Aurora Global Database dengan replikasi lintas region di tingkat penyimpanan.
  - _Rationale EN_: Correct: Aurora Global Database replicates storage pages asynchronously across regions (<1s typical RPO) and promotes a secondary cluster in under 1 minute.
  - _Rationale ID_: Benar: Aurora Global Database mereplikasi blok penyimpanan lintas region (<1 detik RPO tipikal) dan mempromosikan klaster sekunder di bawah 1 menit.
- [   ] `opt_2`: **EN:** Amazon RDS for MySQL with automated cross-region backup copy every 5 minutes. | **ID:** Amazon RDS for MySQL dengan salinan cadangan otomatis lintas region setiap 5 menit.
  - _Rationale EN_: Restoring an RDS snapshot in a remote region takes tens of minutes and violates the 60-second RTO.
  - _Rationale ID_: Memulihkan snapshot RDS di region lain memakan waktu puluhan menit sehingga melampaui batas RTO 60 detik.
- [   ] `opt_3`: **EN:** Self-managed MySQL on EC2 replicated over VPC Peering with daily EBS snapshots. | **ID:** MySQL kelolaan mandiri di EC2 yang direplikasi lewat VPC Peering dengan snapshot EBS harian.
  - _Rationale EN_: Self-managed EC2 binlog replication under high write load introduces higher lag and manual failover complexity.
  - _Rationale ID_: Replikasi binlog mandiri di EC2 rentan terhadap lag saat beban tulis tinggi dan proses failover manual.

- **Explanation (EN)**: Aurora Global Database offloads cross-region replication to dedicated storage nodes, achieving sub-second typical RPO, sub-minute managed failover, and local read scaling across up to five secondary regions.
- **Explanation (ID)**: Aurora Global Database melakukan replikasi langsung di lapisan penyimpanan terdedikasi sehingga mencapai RPO di bawah 1 detik, failover di bawah 1 menit, dan baca lokal lintas benua.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0020 — aws_resilient | L2 (Apply / situational_judgment)

- **EN Stem**: An order-fulfillment Lambda function polls an Amazon SQS queue. When a malformed JSON payload arrives, Lambda throws an exception and returns the message to the queue endlessly, starving valid orders. How should you prevent poison-pill loops?
- **ID Stem**: Fungsi Lambda pemenuhan pesanan memantau antrean Amazon SQS. Saat payload JSON rusak masuk, Lambda gagal dan mengembalikan pesan ke antrean terus-menerus sehingga pesanan valid terhambat. Bagaimana mencegah loop pesan rusak ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — SQS Decoupling & Dead-Letter Queues | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch the queue to SQS FIFO with ContentBasedDeduplication enabled. | **ID:** Ubah antrean menjadi SQS FIFO dengan ContentBasedDeduplication aktif.
  - _Rationale EN_: SQS FIFO deduplicates identical message bodies within 5 minutes and actually blocks subsequent messages in the same MessageGroupId if one fails.
  - _Rationale ID_: SQS FIFO mencegah duplikasi namun justru menahan seluruh pesan lain dalam MessageGroupId yang sama jika satu pesan gagal.
- [   ] `opt_1`: **EN:** Lower MessageRetentionPeriod to 60 seconds so failed orders expire rapidly. | **ID:** Turunkan MessageRetentionPeriod menjadi 60 detik agar pesanan gagal segera kedaluwarsa.
  - _Rationale EN_: A 60-second retention deletes valid traffic during brief downstream outages as well as failing payloads without auditability.
  - _Rationale ID_: Retensi 60 detik berisiko menghapus pesanan sah saat terjadi gangguan singkat sekaligus menghilangkan jejak audit.
- [KEY] `opt_2`: **EN:** Attach an SQS Dead-Letter Queue with a RedrivePolicy maxReceiveCount. | **ID:** Pasang SQS Dead-Letter Queue dengan batas RedrivePolicy maxReceiveCount.
  - _Rationale EN_: Correct: After maxReceiveCount failed deliveries, SQS routes the poison-pill message to the DLQ for isolated inspection and future redrive.
  - _Rationale ID_: Benar: Setelah gagal sebanyak maxReceiveCount, SQS memindahkan pesan bermasalah ke DLQ untuk inspeksi terpisah tanpa menghambat antrean utama.
- [   ] `opt_3`: **EN:** Increase the SQS VisibilityTimeout to 12 hours on the primary source queue. | **ID:** Naikkan VisibilityTimeout SQS menjadi 12 jam pada antrean sumber utama.
  - _Rationale EN_: Extending VisibilityTimeout only delays retries without removing permanently malformed messages from the queue.
  - _Rationale ID_: Memperpanjang VisibilityTimeout hanya menunda percobaan ulang tanpa mengisolasi pesan yang rusak permanen.

- **Explanation (EN)**: Attaching a Dead-Letter Queue (DLQ) with an appropriate maxReceiveCount lets healthy messages flow while quarantining repeatedly failing payloads for debugging and DLQ redrive.
- **Explanation (ID)**: Menambahkan Dead-Letter Queue (DLQ) dengan maxReceiveCount menjaga pesan sehat tetap diproses sementara payload bermasalah dikarantina untuk ditinjau dan dikirim ulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0021 — aws_resilient | L2 (Apply / situational_judgment)

- **EN Stem**: An insurance platform routes policy events across 14 downstream microservices, each needing only specific JSON field matches. Operations also requires replaying the past 48 hours of events after deploying a downstream bug fix. Which service fits?
- **ID Stem**: Platform asuransi merutekan event polis ke 14 layanan mikro, yang masing-masing hanya membutuhkan kecocokan field JSON tertentu. Tim operasi juga perlu memutar ulang event 48 jam terakhir pasca perbaikan bug. Layanan mana yang tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — Amazon EventBridge Routing & Replay | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Amazon SNS standard topic fanning out events directly to 14 HTTPS endpoints. | **ID:** Topik standar Amazon SNS yang menyebarkan event langsung ke 14 endpoint HTTPS.
  - _Rationale EN_: SNS delivers messages immediately and lacks native historical archive-and-replay capability over arbitrary time windows.
  - _Rationale ID_: SNS mengirim pesan seketika tanpa fitur arsip bawaan untuk memutar ulang event 48 jam ke belakang.
- [   ] `opt_1`: **EN:** Amazon API Gateway WebSocket API broadcasting raw events to polling Lambda cron jobs. | **ID:** API Gateway WebSocket API yang menyiarkan event mentah ke tugas cron Lambda berkala.
  - _Rationale EN_: WebSocket connections do not provide durable rule-based routing or managed 48-hour event replay.
  - _Rationale ID_: Koneksi WebSocket tidak menyediakan perutean berbasis aturan atau pemutaran ulang event historis terkelola.
- [   ] `opt_2`: **EN:** AWS CloudFormation StackSets synchronizing microservice configuration files daily. | **ID:** AWS CloudFormation StackSets yang menyinkronkan berkas konfigurasi layanan mikro harian.
  - _Rationale EN_: CloudFormation StackSets provision IaC templates across accounts rather than routing runtime application events.
  - _Rationale ID_: CloudFormation StackSets mengelola provisi infrastruktur IaC lintas akun, bukan merutekan event aplikasi.
- [KEY] `opt_3`: **EN:** Amazon EventBridge custom event bus with content-filtering rules and Event Archive replay. | **ID:** Bus event kustom Amazon EventBridge dengan aturan filter konten dan Archive replay.
  - _Rationale EN_: Correct: EventBridge filters payloads deeply across targets and natively archives/replays historical events over chosen time windows.
  - _Rationale ID_: Benar: EventBridge menyaring payload secara mendalam ke berbagai target serta mendukung pengarsipan dan pemutaran ulang event historis.

- **Explanation (EN)**: Amazon EventBridge provides schema-aware JSON pattern matching and built-in Event Archives with selective time-window replay for resilient event-driven recovery.
- **Explanation (ID)**: Amazon EventBridge menyediakan pencocokan pola JSON dan fitur Event Archive bawaan untuk memutar ulang event historis pada rentang waktu tertentu saat pemulihan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0022 — aws_resilient | L2 (Apply / situational_judgment)

- **EN Stem**: A media publisher runs its primary portal on an ALB in us-east-1 and hosts a static apology website in an S3 bucket named exactly after its domain. If us-east-1 fails health checks, traffic must automatically shift to the S3 bucket. Which Route 53 policy achieves this?
- **ID Stem**: Penerbit media menjalankan portal utama di ALB us-east-1 dan menyimpan situs statis darurat di bucket S3 bernama sama dengan domainnya. Jika health check us-east-1 gagal, trafik harus otomatis berpindah ke bucket S3 tersebut. Kebijakan Route 53 mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — Amazon Route 53 Failover Routing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Route 53 Failover routing with an HTTP health check on the primary ALB record. | **ID:** Perutean Failover Route 53 dengan health check HTTP pada record ALB utama.
  - _Rationale EN_: Correct: Active-passive Failover routing serves the Primary ALB while healthy and automatically returns the Secondary S3 website alias on failure.
  - _Rationale ID_: Benar: Kebijakan Failover aktif-pasif mengarahkan ke ALB Utama saat sehat dan otomatis beralih ke alias S3 Sekunder saat gagal.
- [   ] `opt_1`: **EN:** Route 53 Geolocation routing splitting US and non-US DNS queries permanently. | **ID:** Perutean Geolocation Route 53 yang membagi kueri DNS AS dan non-AS secara permanen.
  - _Rationale EN_: Geolocation pins traffic by user country rather than failing over when the primary region becomes unhealthy.
  - _Rationale ID_: Geolocation mengarahkan berdasarkan negara asal pengguna, bukan melakukan failover saat region utama bermasalah.
- [   ] `opt_2`: **EN:** Route 53 Multivalue Answer routing returning both ALB and S3 IPs simultaneously. | **ID:** Perutean Multivalue Answer Route 53 yang mengembalikan IP ALB dan S3 bersamaan.
  - _Rationale EN_: Multivalue Answer serves healthy endpoints concurrently rather than enforcing strict active-passive standby to a maintenance bucket.
  - _Rationale ID_: Multivalue Answer membagi trafik ke beberapa endpoint sehat sekaligus, bukan mode aktif-pasif ke situs darurat.
- [   ] `opt_3`: **EN:** Route 53 Weighted routing set to 50/50 between the production ALB and static S3 site. | **ID:** Perutean Weighted Route 53 sebesar 50/50 antara ALB produksi dan situs S3 statis.
  - _Rationale EN_: A 50/50 weight sends half of healthy production users to the apology page continuously.
  - _Rationale ID_: Bobot 50/50 akan mengirim separuh pengguna normal ke halaman maaf secara terus-menerus.

- **Explanation (EN)**: Route 53 Failover (active-passive) routing monitors the primary ALB endpoint via health checks and serves the secondary S3 static website Alias record only when primary checks fail.
- **Explanation (ID)**: Perutean Failover Route 53 memantau endpoint ALB utama lewat health check dan baru mengarahkan pengguna ke alias situs statis S3 sekunder ketika endpoint utama gagal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0023 — aws_resilient | L5 (Evaluate / complex_case)

- **EN Stem**: A brokerage stores daily trade settlements in S3 and must guarantee an immutable off-region replica retained for 7 years that cannot be shortened or deleted even if an attacker compromises the AWS account root user. Which configuration satisfies this?
- **ID Stem**: Sebuah perusahaan pialang menyimpan penyelesaian transaksi harian di S3 dan wajib menjamin salinan lintas region selama 7 tahun yang tidak dapat dipersingkat atau dihapus bahkan jika akun root AWS disusupi. Konfigurasi mana yang memenuhi syarat ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — S3 Cross-Region Replication & Object Lock | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Configure an S3 Lifecycle rule moving files to Standard-IA. | **ID:** Atur aturan S3 Lifecycle yang memindahkan berkas ke Standard-IA.
  - _Rationale EN_: Storage class transitions reduce cost only and offer zero WORM immutability against malicious object deletion.
  - _Rationale ID_: Transisi kelas penyimpanan hanya menghemat biaya dan tidak melindungi objek dari penghapusan jahat.
- [KEY] `opt_1`: **EN:** Versioning, S3 Cross-Region Replication, and Object Lock Compliance mode. | **ID:** Versioning, S3 Cross-Region Replication, serta Object Lock mode Compliance.
  - _Rationale EN_: Correct: Object Lock Compliance mode enforces strict WORM protection that blocks deletion or retention shortening even by the AWS root user.
  - _Rationale ID_: Benar: Object Lock mode Compliance menegakkan WORM ketat yang mencegah penghapusan atau pemendekan retensi bahkan oleh root user.
- [   ] `opt_2`: **EN:** Enable S3 Object Lock in Governance mode on the source bucket without cross-region replication. | **ID:** Aktifkan S3 Object Lock mode Governance pada bucket sumber tanpa replikasi lintas region.
  - _Rationale EN_: Governance mode allows privileged IAM identities (with s3:BypassGovernanceRetention) to delete objects and lacks off-region resilience.
  - _Rationale ID_: Mode Governance dapat dilewati oleh akun berhak s3:BypassGovernanceRetention dan tidak menyediakan salinan lintas region.
- [   ] `opt_3`: **EN:** Use S3 Same-Region Replication with an IAM Deny policy blocking s3:DeleteObject. | **ID:** Gunakan S3 Same-Region Replication dengan kebijakan IAM Deny yang memblokir s3:DeleteObject.
  - _Rationale EN_: Same-Region Replication fails regional disaster protection, and root/admin users can modify IAM or bucket policies.
  - _Rationale ID_: Replikasi satu region tidak melindungi dari gangguan region penuh dan kebijakan IAM biasa dapat diubah oleh admin/root.

- **Explanation (EN)**: S3 Object Lock in Compliance mode paired with Cross-Region Replication (with Versioning active on both buckets) prevents any user—including the AWS root account—from deleting or shortening retention.
- **Explanation (ID)**: S3 Object Lock mode Compliance disertai Cross-Region Replication memastikan objek tidak dapat dihapus atau dikurangi masa retensinya oleh siapa pun termasuk akun root.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0024 — aws_resilient | L2 (Apply / situational_judgment)

- **EN Stem**: An enterprise DevOps team manages EBS volumes, RDS instances, and EFS shares across 15 workload accounts. They need unified daily backups copied automatically to an isolated backup account where retention locks cannot be undone after a 72-hour grace period. What should they deploy?
- **ID Stem**: Tim DevOps mengelola volume EBS, instance RDS, dan EFS di 15 akun beban kerja. Mereka butuh pencadangan harian terpusat yang disalin otomatis ke akun cadangan terisolasi dengan kunci retensi permanen pasca masa tenggang 72 jam. Apa yang harus diterapkan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — AWS Backup & Vault Lock | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Tag snapshots with Retention=Permanent inside each local workload account. | **ID:** Tandai snapshot dengan tag Retention=Permanent di setiap akun beban kerja lokal.
  - _Rationale EN_: Resource tags are informational metadata only and do not block workload admins from deleting snapshots.
  - _Rationale ID_: Tag sumber daya hanya bersifat informatif dan tidak mencegah admin akun lokal menghapus snapshot.
- [   ] `opt_1`: **EN:** Enable EBS Fast Snapshot Restore across all three Availability Zones in each workload account. | **ID:** Aktifkan EBS Fast Snapshot Restore di seluruh tiga Availability Zone pada tiap akun beban kerja.
  - _Rationale EN_: Fast Snapshot Restore pre-warms EBS volume restoration speed rather than protecting multi-service cross-account backups from deletion.
  - _Rationale ID_: Fast Snapshot Restore mempercepat pemulihan volume EBS dan bukan perlindungan imutabilitas lintas akun.
- [KEY] `opt_2`: **EN:** Provision AWS Backup cross-account vault copies protected by Vault Lock Compliance mode. | **ID:** Terapkan salinan vault lintas akun AWS Backup dengan proteksi Vault Lock mode Compliance.
  - _Rationale EN_: Correct: AWS Backup unifies EBS/RDS/EFS snapshots and locks cross-account vaults irreversibly once the cooling-off period expires.
  - _Rationale ID_: Benar: AWS Backup menyatukan snapshot EBS/RDS/EFS dan mengunci vault lintas akun secara permanen setelah masa tenggang habis.
- [   ] `opt_3`: **EN:** Run AWS DataSync daily tasks mirroring EBS block devices into an unversioned S3 bucket. | **ID:** Jalankan tugas harian AWS DataSync untuk menyalin perangkat blok EBS ke bucket S3 tanpa versioning.
  - _Rationale EN_: DataSync transfers file systems (EFS/FSx/NFS) rather than raw EBS or RDS snapshots and provides no vault immutability.
  - _Rationale ID_: DataSync memindahkan berkas sistem file, bukan snapshot EBS/RDS secara atomik serta tidak memiliki kunci vault.

- **Explanation (EN)**: AWS Backup provides policy-driven cross-account backup replication across AWS Organizations, and Vault Lock in Compliance mode prevents recovery point deletion even by account administrators.
- **Explanation (ID)**: AWS Backup mendukung replikasi cadangan terpusat lintas akun dan Backup Vault Lock mode Compliance mencegah penghapusan titik pemulihan setelah masa tenggang berakhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0025 — aws_resilient | L3 (Analyze / analytical)

- **EN Stem**: An EC2 Auto Scaling group runs worker nodes executing 20-minute video encoding jobs pulled from SQS. During nightly scale-in, instances terminate mid-job, wasting compute and corrupting partial uploads. How do you let active jobs finish gracefully?
- **ID Stem**: Sebuah Auto Scaling group EC2 menjalankan pekerja encoding video berdurasi 20 menit dari SQS. Saat scale-in malam hari, instance langsung dimatikan di tengah proses sehingga unggahan parsial rusak. Bagaimana membiarkan pekerjaan aktif selesai dengan aman?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — Auto Scaling Lifecycle Hooks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Raise the ALB target group Deregistration Delay to 60 seconds. | **ID:** Tingkatkan Deregistration Delay target group ALB menjadi 60 detik.
  - _Rationale EN_: SQS workers are not fronted by ALB HTTP connections, and 60 seconds is far shorter than 20-minute jobs.
  - _Rationale ID_: Pekerja SQS tidak menerima koneksi HTTP ALB dan durasi 60 detik jauh lebih singkat dari pekerjaan 20 menit.
- [   ] `opt_1`: **EN:** Switch Auto Scaling termination policy to OldestLaunchTemplate without shutdown scripts. | **ID:** Ubah kebijakan terminasi Auto Scaling menjadi OldestLaunchTemplate tanpa skrip penghentian.
  - _Rationale EN_: Changing which instance is chosen for termination still kills active 20-minute tasks immediately.
  - _Rationale ID_: Mengubah urutan pemilihan instance yang dihentikan tetap memutus pekerjaan 20 menit yang sedang berjalan.
- [   ] `opt_2`: **EN:** Enable Termination Protection on every EC2 worker in the Auto Scaling Launch Template. | **ID:** Aktifkan Termination Protection pada setiap pekerja EC2 di Launch Template Auto Scaling.
  - _Rationale EN_: Instance termination protection causes Auto Scaling scale-in actions to fail repeatedly rather than draining gracefully.
  - _Rationale ID_: Termination protection membuat aksi scale-in Auto Scaling terus gagal alih-alih menghentikan instance secara teratur.
- [KEY] `opt_3`: **EN:** Add an ASG Terminating:Wait hook and signal CompleteLifecycleAction. | **ID:** Pasang hook Terminating:Wait pada ASG dan panggil CompleteLifecycleAction.
  - _Rationale EN_: Correct: Lifecycle hooks hold instances in Terminating:Wait so workers finish encoding, stop polling SQS, and signal safe termination.
  - _Rationale ID_: Benar: Lifecycle hook menahan instance di status Terminating:Wait agar pekerja menyelesaikan tugas lalu memberi sinyal selesai.

- **Explanation (EN)**: Auto Scaling lifecycle hooks pause termination in Terminating:Wait (configurable heartbeat/timeout) so asynchronous batch workers can complete active jobs and invoke CompleteLifecycleAction.
- **Explanation (ID)**: Lifecycle hook Auto Scaling menahan proses terminasi pada fase Terminating:Wait sehingga pekerja asinkron dapat menuntaskan tugas aktif sebelum memanggil CompleteLifecycleAction.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0026 — aws_resilient | L1 (Understand / conceptual)

- **EN Stem**: A multiplayer gaming platform needs single-digit millisecond reads and writes for player session state across Tokyo, Frankfurt, and Virginia, with automatic multi-region active-active failover. Which managed database capability provides this natively?
- **ID Stem**: Platform gim multipemain membutuhkan baca-tulis berlatensi milidetik tunggal untuk state sesi pemain di Tokyo, Frankfurt, dan Virginia dengan failover aktif-aktif lintas region otomatis. Fitur basis data terkelola mana yang menyediakannya secara bawaan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — DynamoDB Global Tables | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Amazon DynamoDB Global Tables with multi-active replication across all three regions. | **ID:** Amazon DynamoDB Global Tables dengan replikasi multi-aktif di ketiga region.
  - _Rationale EN_: Correct: DynamoDB Global Tables replicate writes asynchronously across all designated regions, supporting local reads and writes everywhere.
  - _Rationale ID_: Benar: DynamoDB Global Tables mereplikasi penulisan secara asinkron di semua region terdaftar sehingga mendukung baca-tulis lokal aktif-aktif.
- [   ] `opt_1`: **EN:** Amazon Aurora MySQL multi-master clusters spanning three continents natively. | **ID:** Klaster multi-master Amazon Aurora MySQL yang membentang di tiga benua secara bawaan.
  - _Rationale EN_: Aurora Global Database supports one primary writer region with read-only secondaries rather than multi-region active-active writes.
  - _Rationale ID_: Aurora Global Database hanya memiliki satu region penulis utama dan region sekunder bersifat baca-saja.
- [   ] `opt_2`: **EN:** Amazon ElastiCache for Memcached clustered across VPC Peering links globally. | **ID:** Amazon ElastiCache for Memcached yang diklasterkan lintas koneksi VPC Peering secara global.
  - _Rationale EN_: Memcached lacks cross-region replication or durable persistent state across continents.
  - _Rationale ID_: Memcached tidak mendukung replikasi lintas region maupun penyimpanan state persisten.
- [   ] `opt_3`: **EN:** Amazon RDS for SQL Server Read Replicas configured for bidirectional writes. | **ID:** Amazon RDS for SQL Server Read Replicas yang dikonfigurasi untuk penulisan dua arah.
  - _Rationale EN_: RDS Read Replicas are strictly read-only until promoted and do not support active-active multi-region writes.
  - _Rationale ID_: RDS Read Replica bersifat baca-saja hingga dipromosikan dan tidak mendukung penulisan aktif-aktif lintas region.

- **Explanation (EN)**: DynamoDB Global Tables provide a fully managed, multi-region, multi-active database solution with automatic conflict resolution and sub-second typical replication.
- **Explanation (ID)**: DynamoDB Global Tables menghadirkan basis data terkelola multi-region aktif-aktif dengan resolusi konflik otomatis dan replikasi di bawah satu detik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0027 — aws_resilient | L3 (Analyze / analytical)

- **EN Stem**: A travel booking flow reserves a flight, locks hotel inventory, and charges a credit card across separate microservices. If payment fails, prior reservations must roll back reliably with an auditable execution history lasting up to several days. Which orchestration fits?
- **ID Stem**: Alur pemesanan perjalanan memesan tiket pesawat, mengunci stok hotel, lalu menagih kartu kredit lewat layanan mikro terpisah. Jika pembayaran gagal, reservasi sebelumnya harus di-rollback secara andal dengan riwayat audit hingga beberapa hari. Orkestrasi mana yang tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — AWS Step Functions Saga Orchestration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Use an Amazon SQS Standard queue with no visibility retries to coordinate rollback sequence. | **ID:** Gunakan antrean Amazon SQS Standard tanpa pengulangan visibility untuk mengatur urutan rollback.
  - _Rationale EN_: SQS Standard delivers at-least-once unordered messages and cannot orchestrate multi-step Saga compensation states alone.
  - _Rationale ID_: SQS Standard mengirim pesan secara at-least-once tanpa orkestrasi state kompensasi multi-langkah.
- [KEY] `opt_1`: **EN:** AWS Step Functions Standard Workflow implementing a Saga pattern with Catch compensation states. | **ID:** AWS Step Functions Standard Workflow yang menerapkan pola Saga dengan state kompensasi Catch.
  - _Rationale EN_: Correct: Standard Workflows provide exact-once state transitions, visual audit logs, up to 1-year duration, and Catch blocks to trigger Saga refunds/cancellations.
  - _Rationale ID_: Benar: Standard Workflow menjamin transisi state tepat sekali, riwayat audit lengkap, durasi hingga 1 tahun, dan blok Catch untuk kompensasi Saga.
- [   ] `opt_2`: **EN:** AWS Step Functions Express Workflow running synchronously inside a 29-second API Gateway timeout. | **ID:** AWS Step Functions Express Workflow yang berjalan sinkron dalam batas timeout API Gateway 29 detik.
  - _Rationale EN_: Express Workflows cap duration at 5 minutes, use at-least-once semantics, and are limited by API Gateway 29s timeouts.
  - _Rationale ID_: Express Workflow dibatasi maksimal 5 menit, bersifat at-least-once, dan terbentur batas timeout 29 detik API Gateway.
- [   ] `opt_3`: **EN:** Chain three Lambda functions calling each other directly via AWS SDK InvokeAsync. | **ID:** Rangkai tiga fungsi Lambda yang saling memanggil langsung lewat AWS SDK InvokeAsync.
  - _Rationale EN_: Chained Lambda invocations lack centralized Saga state tracking, rollback guarantees, and long-running wait states.
  - _Rationale ID_: Rantai pemanggilan Lambda langsung tidak memiliki pelacakan state Saga terpusat maupun jaminan kompensasi rollback.

- **Explanation (EN)**: AWS Step Functions Standard Workflows orchestrate distributed Saga transactions with guaranteed exactly-once execution, long-lived state durability (up to 1 year), and built-in Catch/Retry rollback branches.
- **Explanation (ID)**: AWS Step Functions Standard Workflow mengorkestrasi transaksi Saga terdistribusi dengan eksekusi tepat sekali, durasi hingga 1 tahun, dan cabang kompensasi Catch/Retry.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0028 — aws_resilient | L4 (Evaluate / situational_judgment)

- **EN Stem**: A regional bank connects two on-premises data centers to AWS Transit Gateway for real-time settlement. Regulators forbid single points of failure across circuits, AWS Direct Connect facilities, and fiber paths, while demanding automatic BGP failover. Which topology meets this?
- **ID Stem**: Bank regional menghubungkan dua pusat data lokal ke AWS Transit Gateway untuk kliring waktu nyata. Regulator melarang titik kegagalan tunggal pada sirkuit, fasilitas AWS Direct Connect, dan jalur fiber, serta mewajibkan failover BGP otomatis. Topologi mana yang sesuai?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Reliability Pillar — AWS Direct Connect & VPN Redundancy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Terminate two Direct Connect links on the same AWS Direct Connect router cage. | **ID:** Akhiri dua tautan Direct Connect pada router cage AWS Direct Connect yang sama.
  - _Rationale EN_: Sharing a single Direct Connect location exposes the bank to facility power or regional exchange outages.
  - _Rationale ID_: Berbagi satu lokasi Direct Connect membuat koneksi rentan saat terjadi gangguan daya atau fasilitas di lokasi tersebut.
- [   ] `opt_1`: **EN:** Use AWS Client VPN endpoints on each on-premises banking server with static routes. | **ID:** Pasang endpoint AWS Client VPN pada setiap server perbankan lokal dengan rute statis.
  - _Rationale EN_: AWS Client VPN is built for individual remote user devices rather than redundant data-center BGP routing.
  - _Rationale ID_: AWS Client VPN dirancang untuk perangkat pengguna individu, bukan perutean BGP redundan antar pusat data.
- [KEY] `opt_2`: **EN:** Dual Direct Connect sites plus a Site-to-Site VPN BGP backup. | **ID:** Dua lokasi Direct Connect disertai cadangan Site-to-Site VPN BGP.
  - _Rationale EN_: Correct: Dual DX locations eliminate facility-level SPOFs while an IPsec Site-to-Site VPN provides automated BGP fallback over the internet.
  - _Rationale ID_: Benar: Dua lokasi DX berbeda menghilangkan risiko kegagalan fasilitas dan Site-to-Site VPN memberi cadangan BGP otomatis.
- [   ] `opt_3`: **EN:** Create two Virtual Interfaces over one 10 Gbps Direct Connect port. | **ID:** Buat dua Virtual Interface di atas satu port Direct Connect 10 Gbps.
  - _Rationale EN_: Logical VIFs on one physical circuit and router still share a single physical fiber and DX location SPOF.
  - _Rationale ID_: Beberapa VIF pada satu sirkuit fisik tetap bergantung pada satu jalur fiber dan satu perangkat DX.

- **Explanation (EN)**: Maximum Direct Connect resilience uses redundant connections terminating at geographically separate Direct Connect locations alongside an automated BGP-enabled Site-to-Site VPN backup.
- **Explanation (ID)**: Ketahanan maksimal Direct Connect dicapai melalui koneksi redundan di dua lokasi Direct Connect berbeda disertai cadangan Site-to-Site VPN berbasis BGP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0029 — aws_perf | L2 (Apply / situational_judgment)

- **EN Stem**: Journalists across 40 countries upload raw 4 GB news clips to one central Amazon S3 bucket in us-west-2, while millions of viewers stream transcoded HLS segments worldwide. The S3 bucket must remain strictly private. Which combination accelerates both ingestion and delivery?
- **ID Stem**: Jurnalis di 40 negara mengunggah klip berita mentah 4 GB ke satu bucket Amazon S3 di us-west-2, sementara jutaan pemirsa menonton segmen HLS terenkode secara global. Bucket S3 harus tetap privat penuh. Kombinasi mana yang mempercepat unggahan dan penayangan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — CloudFront OAC & S3 Transfer Acceleration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable S3 Cross-Region Replication to 10 regions and grant public read ACLs on every bucket. | **ID:** Aktifkan S3 Cross-Region Replication ke 10 region dan beri ACL baca publik pada semua bucket.
  - _Rationale EN_: Replicating to 10 regions multiplies storage cost and public ACLs violate the strict private bucket requirement.
  - _Rationale ID_: Replikasi ke 10 region melipatgandakan biaya penyimpanan dan ACL publik melanggar syarat bucket privat.
- [   ] `opt_1`: **EN:** Place an Application Load Balancer in front of S3 to terminate global upload TLS sessions. | **ID:** Pasang Application Load Balancer di depan S3 untuk mengakhiri sesi TLS unggahan global.
  - _Rationale EN_: ALBs operate in a single VPC region and cannot route distant uploads over distributed CloudFront edge POPs.
  - _Rationale ID_: ALB hanya berada di satu region VPC dan tidak dapat mengoptimalkan rute unggahan jarak jauh melalui POP edge.
- [   ] `opt_2`: **EN:** Configure S3 Byte-Range Fetches on laptops without CloudFront. | **ID:** Terapkan S3 Byte-Range Fetches di laptop tanpa memakai CloudFront.
  - _Rationale EN_: Byte-Range Fetches speed up parallel downloads rather than accelerating distant uploads or global viewer streaming.
  - _Rationale ID_: Byte-Range Fetch membantu unduhan paralel, bukan mempercepat unggahan jarak jauh maupun distribusi streaming global.
- [KEY] `opt_3`: **EN:** S3 Transfer Acceleration for uploads and CloudFront with OAC for playback. | **ID:** S3 Transfer Acceleration untuk unggahan dan CloudFront OAC untuk tayangan.
  - _Rationale EN_: Correct: Transfer Acceleration routes distant uploads over AWS edge backbone, while CloudFront OAC caches private S3 playback globally.
  - _Rationale ID_: Benar: Transfer Acceleration mempercepat unggahan jarak jauh via edge AWS, sedangkan CloudFront OAC menyangga tayangan privat secara global.

- **Explanation (EN)**: S3 Transfer Acceleration leverages CloudFront edge locations to optimize long-distance uploads into a central bucket, while CloudFront with Origin Access Control (OAC) delivers cached content securely from private S3 origins.
- **Explanation (ID)**: S3 Transfer Acceleration memanfaatkan lokasi edge CloudFront untuk mempercepat unggahan jarak jauh ke satu bucket, sementara CloudFront OAC mendistribusikan konten aman dari origin privat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0030 — aws_perf | L3 (Analyze / analytical)

- **EN Stem**: An esports tournament platform needs sub-millisecond in-memory leaderboards ranked via sorted sets, snapshotting backup capability, and automatic Multi-AZ failover if a primary cache node fails. Which ElastiCache engine fits?
- **ID Stem**: Platform turnamen esports membutuhkan papan peringkat dalam memori berlatensi sub-milidetik menggunakan sorted set, fitur pencadangan snapshot, dan failover Multi-AZ otomatis jika node utama gagal. Mesin ElastiCache mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — ElastiCache Redis vs Memcached | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Amazon ElastiCache for Redis OSS with Cluster Mode and Multi-AZ automatic failover. | **ID:** Amazon ElastiCache for Redis OSS dengan Cluster Mode dan failover otomatis Multi-AZ.
  - _Rationale EN_: Correct: Redis natively provides Sorted Sets (ZSET), RDB snapshots, replication replicas, and Multi-AZ automatic promotion.
  - _Rationale ID_: Benar: Redis menyediakan tipe data Sorted Set, snapshot RDB, replika baca, dan promosi failover Multi-AZ otomatis.
- [   ] `opt_1`: **EN:** Amazon ElastiCache for Memcached configured with cross-AZ read replicas. | **ID:** Amazon ElastiCache for Memcached yang dikonfigurasi dengan read replica lintas AZ.
  - _Rationale EN_: Memcached supports only plain strings/bytes, lacks sorted sets and snapshots, and does not provide replication or Multi-AZ failover.
  - _Rationale ID_: Memcached hanya menyimpan string sederhana, tidak memiliki sorted set maupun snapshot, serta tidak mendukung replikasi failover.
- [   ] `opt_2`: **EN:** Amazon DynamoDB Accelerator (DAX) acting as a standalone sorted-set leaderboard store. | **ID:** Amazon DynamoDB Accelerator (DAX) sebagai penyimpan papan peringkat sorted-set mandiri.
  - _Rationale EN_: DAX is strictly an API-compatible write-through/read-through cache in front of DynamoDB, not a general-purpose Redis sorted-set store.
  - _Rationale ID_: DAX hanya berfungsi sebagai cache khusus di depan tabel DynamoDB dan tidak menyediakan operasi sorted set Redis.
- [   ] `opt_3`: **EN:** Amazon RDS Proxy caching SQL leaderboard aggregations across PostgreSQL read replicas. | **ID:** Amazon RDS Proxy yang menyangga hasil agregasi papan peringkat SQL di read replica PostgreSQL.
  - _Rationale EN_: RDS Proxy pools database connections rather than acting as a sub-millisecond in-memory sorted-set data structure store.
  - _Rationale ID_: RDS Proxy mengelola pooling koneksi basis data, bukan penyimpanan struktur data dalam memori berlatensi sub-milidetik.

- **Explanation (EN)**: ElastiCache for Redis OSS supports complex structures like Sorted Sets, snapshots, pub/sub, and Multi-AZ replication failover, whereas Memcached is suited for simple, non-persistent multithreaded key-value caching.
- **Explanation (ID)**: ElastiCache for Redis OSS mendukung struktur data kompleks seperti Sorted Set, snapshot, serta failover Multi-AZ, berbeda dengan Memcached yang bersifat cache key-value non-persisten.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0031 — aws_perf | L2 (Apply / analytical)

- **EN Stem**: An OLTP database volume on a 2 TiB EBS gp3 disk sustains 12,000 IOPS with a 32 KiB average I/O block size. Default gp3 includes 3,000 IOPS and 125 MiB/s. What minimum throughput must be provisioned on gp3 to avoid throttling?
- **ID Stem**: Volume basis data OLTP pada disk EBS gp3 2 TiB mempertahankan 12.000 IOPS dengan ukuran blok rata-rata 32 KiB. Bawaan gp3 menyediakan 3.000 IOPS dan 125 MiB/s. Berapa throughput minimum yang harus diprovisikan pada gp3 agar tidak terkena throttling?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — EBS gp3 vs io2 IOPS & Throughput | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 1,000 MiB/s provisioned on st1 Throughput Optimized HDD. | **ID:** 1.000 MiB/s diprovisikan pada st1 Throughput Optimized HDD.
  - _Rationale EN_: st1 is a magnetic HDD designed for sequential streaming workloads (max 500 IOPS and 500 MiB/s), unsuitable for 12,000 OLTP IOPS.
  - _Rationale ID_: st1 adalah HDD magnetik untuk streaming sekuensial (maks 500 IOPS dan 500 MiB/s) dan tidak cocok untuk 12.000 IOPS OLTP.
- [KEY] `opt_1`: **EN:** 375 MiB/s provisioned on gp3 alongside 12,000 IOPS. | **ID:** 375 MiB/s diprovisikan pada gp3 bersama 12.000 IOPS.
  - _Rationale EN_: Correct: 12,000 × 32 KiB / 1,024 = 375 MiB/s, and gp3 scales IOPS (up to 16,000) and throughput (up to 1,000 MiB/s) independently.
  - _Rationale ID_: Benar: 12.000 × 32 KiB / 1.024 = 375 MiB/s, dan gp3 menskalakan IOPS serta throughput secara terpisah.
- [   ] `opt_2`: **EN:** 125 MiB/s baseline gp3 throughput while raising only IOPS to 12,000. | **ID:** 125 MiB/s throughput bawaan gp3 dengan hanya menaikkan IOPS ke 12.000.
  - _Rationale EN_: Leaving throughput at 125 MiB/s caps 32 KiB I/O at 4,000 IOPS (125 × 1,024 / 32), throttling the 12,000 IOPS target.
  - _Rationale ID_: Membiarkan throughput 125 MiB/s membatasi blok 32 KiB pada 4.000 IOPS saja sehingga target 12.000 IOPS terhambat.
- [   ] `opt_3`: **EN:** 750 MiB/s provisioned on io2 Block Express because gp3 caps at 250 MiB/s. | **ID:** 750 MiB/s diprovisikan pada io2 Block Express karena batas gp3 hanya 250 MiB/s.
  - _Rationale EN_: 750 MiB/s doubles the 32 KiB math (mistaking 64 KiB blocks), and gp3 supports up to 1,000 MiB/s (250 MiB/s was the old gp2 per-volume cap).
  - _Rationale ID_: 750 MiB/s berasal dari asumsi blok 64 KiB, dan batas gp3 sebenarnya hingga 1.000 MiB/s (250 MiB/s adalah batas gp2 lama).

- **Explanation (EN)**: Sustaining 12,000 IOPS at 32 KiB requires (12,000 × 32) / 1,024 = 375 MiB/s. EBS gp3 allows provisioning 12,000 IOPS and 375 MiB/s independently without moving to costlier io2.
- **Explanation (ID)**: Mempertahankan 12.000 IOPS pada blok 32 KiB membutuhkan (12.000 × 32) / 1.024 = 375 MiB/s. EBS gp3 memungkinkan pengaturan 12.000 IOPS dan 375 MiB/s secara independen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0032 — aws_perf | L2 (Apply / situational_judgment)

- **EN Stem**: A genomics research lab runs distributed PyTorch training across 64 GPU EC2 instances that require sub-millisecond POSIX shared file access at >20 GB/s reading 80 TB of datasets already stored in Amazon S3. Which file service matches this workload?
- **ID Stem**: Laboratorium riset genomik menjalankan pelatihan PyTorch terdistribusi di 64 instance GPU EC2 yang butuh akses berkas POSIX bersama berlatensi sub-milidetik di atas 20 GB/s untuk membaca dataset 80 TB di Amazon S3. Layanan file mana yang cocok?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — Amazon FSx for Lustre & EFS | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Amazon FSx for Windows File Server over SMB 3.1.1 with Active Directory. | **ID:** Amazon FSx for Windows File Server melalui SMB 3.1.1 dengan Active Directory.
  - _Rationale EN_: FSx for Windows targets enterprise Windows SMB file shares rather than Linux POSIX parallel GPU scratch throughput.
  - _Rationale ID_: FSx for Windows ditujukan untuk berbagi berkas SMB Windows enterprise, bukan komputasi paralel POSIX Linux GPU.
- [   ] `opt_1`: **EN:** Mount a single EBS io2 volume with Multi-Attach enabled across all 64 GPU nodes. | **ID:** Pasang satu volume EBS io2 dengan fitur Multi-Attach di seluruh 64 node GPU.
  - _Rationale EN_: EBS Multi-Attach supports up to 16 Nitro instances in one AZ and lacks a cluster-aware POSIX file system or S3 sync.
  - _Rationale ID_: EBS Multi-Attach hanya mendukung maksimal 16 instance Nitro di satu AZ dan tidak menyediakan sistem berkas paralel klaster.
- [KEY] `opt_2`: **EN:** Amazon FSx for Lustre linked directly to the Amazon S3 dataset bucket. | **ID:** Amazon FSx for Lustre yang ditautkan langsung ke bucket dataset Amazon S3.
  - _Rationale EN_: Correct: FSx for Lustre delivers parallel POSIX storage scaling to hundreds of GB/s with sub-millisecond latency and native S3 data repository linking.
  - _Rationale ID_: Benar: FSx for Lustre menghadirkan sistem file POSIX paralel hingga ratusan GB/s dengan latensi sub-milidetik serta integrasi langsung S3.
- [   ] `opt_3`: **EN:** Amazon EFS Standard in Max I/O mode mounted across all 64 GPU instances. | **ID:** Amazon EFS Standard dalam mode Max I/O yang di-mount di seluruh 64 instance GPU.
  - _Rationale EN_: EFS provides multi-AZ NFS flexibility for general web apps, whereas FSx for Lustre specifically targets sub-millisecond HPC/ML throughput.
  - _Rationale ID_: EFS dirancang untuk beban kerja NFS umum lintas AZ, sementara FSx for Lustre khusus untuk throughput HPC/ML sub-milidetik.

- **Explanation (EN)**: Amazon FSx for Lustre is purpose-built for compute-intensive ML, genomics, and HPC workloads requiring sub-millisecond POSIX performance and seamless S3 dataset integration.
- **Explanation (ID)**: Amazon FSx for Lustre dirancang khusus untuk beban kerja ML, genomik, dan HPC yang membutuhkan performa POSIX sub-milidetik serta sinkronisasi langsung dengan S3.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0033 — aws_perf | L1 (Understand / conceptual)

- **EN Stem**: An insurance carrier is lifting and shifting legacy Windows .NET applications onto EC2. The applications depend on shared SMB 3.0 folders, NTFS file-level ACLs, and Microsoft Active Directory group integration. Which managed storage service fits directly?
- **ID Stem**: Perusahaan asuransi memindahkan aplikasi legacy Windows .NET ke EC2. Aplikasi tersebut bergantung pada folder bersama SMB 3.0, kontrol akses NTFS per berkas, dan integrasi grup Microsoft Active Directory. Layanan penyimpanan terkelola mana yang langsung sesuai?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — FSx for Windows File Server | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Amazon EFS accessed via Linux NFSv4 mounts mapped to IAM roles. | **ID:** Amazon EFS yang diakses melalui mount Linux NFSv4 dan dipetakan ke IAM role.
  - _Rationale EN_: Amazon EFS uses NFSv4 POSIX permissions rather than native Windows SMB/NTFS ACL semantics.
  - _Rationale ID_: Amazon EFS menggunakan protokol NFSv4 dan izin POSIX, bukan semantik SMB dan NTFS ACL Windows.
- [   ] `opt_1`: **EN:** Amazon S3 File Gateway deployed without NTFS or SMB user ACL support. | **ID:** Amazon S3 File Gateway yang dijalankan tanpa dukungan ACL pengguna NTFS atau SMB.
  - _Rationale EN_: While S3 File Gateway presents an SMB interface, it targets S3 object caching rather than native full NTFS/DFS enterprise performance.
  - _Rationale ID_: S3 File Gateway berfokus pada cache objek S3 dan tidak menggantikan performa penuh sistem file NTFS/DFS Windows terkelola.
- [   ] `opt_2`: **EN:** Amazon S3 Express One Zone accessed through HTTP REST PUT/GET calls. | **ID:** Amazon S3 Express One Zone yang diakses lewat panggilan HTTP REST PUT/GET.
  - _Rationale EN_: Rewriting legacy .NET SMB file-locking code to use S3 object REST APIs contradicts lift-and-shift requirements.
  - _Rationale ID_: Menulis ulang kode SMB legacy .NET ke API objek S3 bertentangan dengan kebutuhan migrasi lift-and-shift.
- [KEY] `opt_3`: **EN:** Amazon FSx for Windows File Server joined to Managed Microsoft AD. | **ID:** Amazon FSx for Windows File Server yang digabungkan ke Managed Microsoft AD.
  - _Rationale EN_: Correct: FSx for Windows natively supports SMB, NTFS ACLs, shadow copies, DFS namespaces, and Active Directory authentication.
  - _Rationale ID_: Benar: FSx for Windows mendukung SMB, NTFS ACL, shadow copy, DFS, dan autentikasi Active Directory secara bawaan.

- **Explanation (EN)**: Amazon FSx for Windows File Server offers fully managed Windows file systems with native SMB protocol, NTFS ACLs, Shadow Copies, and Microsoft Active Directory integration.
- **Explanation (ID)**: Amazon FSx for Windows File Server menyediakan sistem berkas Windows terkelola penuh dengan protokol SMB, NTFS ACL, dan integrasi Active Directory.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0034 — aws_perf | L5 (Analyze / complex_case)

- **EN Stem**: An IoT fleet ingests 20,000 sensor events per second into DynamoDB using eventDate (YYYY-MM-DD) as the Partition Key and sensorId as the Sort Key. Despite plenty of table-level WCUs, writes throttle heavily every day. How should the schema be redesigned?
- **ID Stem**: Armada IoT mengirim 20.000 event sensor per detik ke DynamoDB memakai eventDate (YYYY-MM-DD) sebagai Partition Key dan sensorId sebagai Sort Key. Meski WCU tabel berlebih, penulisan sering terkena throttling tiap hari. Bagaimana desain ulang skema yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — DynamoDB Partition Key Cardinality | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use high-cardinality sensorId Partition Keys with eventTimestamp Sort Keys. | **ID:** Pakai Partition Key sensorId berkardinalitas tinggi dan Sort Key eventTimestamp.
  - _Rationale EN_: Correct: High-cardinality partition keys spread 20,000 writes/sec evenly across hundreds of physical partitions without exceeding the 1,000 WCU per-partition ceiling.
  - _Rationale ID_: Benar: Partition key berkardinalitas tinggi menyebarkan 20.000 penulisan/detik ke banyak partisi fisik tanpa menabrak batas 1.000 WCU per partisi.
- [   ] `opt_1`: **EN:** Deploy Amazon DynamoDB Accelerator (DAX) in front of the table to buffer burst writes. | **ID:** Pasang Amazon DynamoDB Accelerator (DAX) di depan tabel untuk menyangga lonjakan tulis.
  - _Rationale EN_: DAX is write-through, so every PutItem still forwards synchronously to the single hot partition in DynamoDB.
  - _Rationale ID_: DAX bersifat write-through sehingga setiap PutItem tetap diteruskan sinkron ke satu partisi panas DynamoDB.
- [   ] `opt_2`: **EN:** Add a Global Secondary Index (GSI) keyed on sensorStatus (ACTIVE/IDLE). | **ID:** Tambahkan Global Secondary Index (GSI) dengan kunci sensorStatus (ACTIVE/IDLE).
  - _Rationale EN_: A GSI with only two distinct values creates an even worse hot partition bottleneck and backpressure on base writes.
  - _Rationale ID_: GSI dengan hanya dua nilai unik justru memperparah hot partition dan menghambat penulisan tabel utama.
- [   ] `opt_3`: **EN:** Switch the table to DynamoDB On-Demand mode while keeping eventDate as the Partition Key. | **ID:** Ubah tabel ke mode DynamoDB On-Demand dengan tetap mempertahankan eventDate sebagai Partition Key.
  - _Rationale EN_: Every single partition still enforces a 1,000 WCU/sec physical limit regardless of On-Demand vs Provisioned billing.
  - _Rationale ID_: Setiap partisi fisik tetap memiliki batas 1.000 WCU/detik baik pada mode On-Demand maupun Provisioned.

- **Explanation (EN)**: Each DynamoDB partition supports at most 1,000 WCUs and 3,000 RCUs. Using YYYY-MM-DD funnels all daily traffic onto a single partition; switching to high-cardinality keys distributes throughput horizontally.
- **Explanation (ID)**: Setiap partisi DynamoDB dibatasi maksimal 1.000 WCU dan 3.000 RCU. Memakai tanggal sebagai Partition Key memusatkan seluruh trafik harian ke satu partisi sehingga memicu throttling.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0035 — aws_perf | L2 (Apply / situational_judgment)

- **EN Stem**: An ad-tech bidding engine performs 150,000 eventually consistent GetItem reads per second against DynamoDB user-profile tables. Application owners need microsecond latency without rewriting existing DynamoDB SDK queries into Redis serialization code. Which solution fits?
- **ID Stem**: Mesin lelang iklan menjalankan 150.000 baca GetItem eventually consistent per detik ke tabel profil DynamoDB. Tim aplikasi butuh latensi mikrodetik tanpa menulis ulang kueri SDK DynamoDB ke kode serialisasi Redis. Solusi mana yang tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — Amazon DynamoDB Accelerator (DAX) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch the DynamoDB table class to DynamoDB Standard-Infrequent Access (Standard-IA). | **ID:** Ganti kelas tabel DynamoDB ke DynamoDB Standard-Infrequent Access (Standard-IA).
  - _Rationale EN_: Standard-IA lowers storage costs for cold data while increasing per-request read/write fees without speeding up latency.
  - _Rationale ID_: Standard-IA menurunkan biaya penyimpanan data jarang akses namun menaikkan biaya permintaan tanpa mempercepat latensi.
- [KEY] `opt_1`: **EN:** Provision an Amazon DynamoDB Accelerator (DAX) cluster inside the application VPC. | **ID:** Provisikan klaster Amazon DynamoDB Accelerator (DAX) di dalam VPC aplikasi.
  - _Rationale EN_: Correct: DAX is API-compatible with DynamoDB SDK calls (via the DAX client) and delivers microsecond in-memory read caching.
  - _Rationale ID_: Benar: DAX kompatibel dengan panggilan API DynamoDB dan menghadirkan cache baca dalam memori berlatensi mikrodetik.
- [   ] `opt_2`: **EN:** Enable DynamoDB Streams feeding an ElastiCache for Memcached cluster with custom app parsing. | **ID:** Aktifkan DynamoDB Streams ke klaster ElastiCache for Memcached dengan parser aplikasi kustom.
  - _Rationale EN_: Using Streams + Memcached requires rewriting application lookup and invalidation logic, violating the minimal-rewrite constraint.
  - _Rationale ID_: Menggunakan Streams dan Memcached menuntut penulisan ulang logika kueri serta invalidasi cache di aplikasi.
- [   ] `opt_3`: **EN:** Convert all GetItem queries to Strongly Consistent Reads across a Global Table. | **ID:** Ubah seluruh kueri GetItem menjadi Strongly Consistent Reads pada Global Table.
  - _Rationale EN_: Strongly consistent reads double RCU consumption and still execute against storage at millisecond latency.
  - _Rationale ID_: Strongly consistent reads menggandakan konsumsi RCU dan tetap bekerja di latensi milidetik.

- **Explanation (EN)**: Amazon DynamoDB Accelerator (DAX) provides an API-compatible, managed in-memory cache that cuts eventually consistent DynamoDB read latency from milliseconds to microseconds.
- **Explanation (ID)**: Amazon DynamoDB Accelerator (DAX) menyediakan cache dalam memori terkelola yang kompatibel dengan API DynamoDB untuk memangkas latensi baca ke hitungan mikrodetik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0036 — aws_perf | L2 (Apply / situational_judgment)

- **EN Stem**: An algorithmic trading API uses custom binary TCP and UDP protocols across three AWS Regions. Institutional partners require two static IP addresses to allowlist on corporate firewalls and rapid sub-minute regional failover unaffected by client DNS caching. Which service fits?
- **ID Stem**: API perdagangan algoritmik memakai protokol biner kustom TCP dan UDP di tiga Region AWS. Mitra institusi mewajibkan dua alamat IP statis untuk firewall perusahaan dan failover regional cepat yang tidak terhambat cache DNS klien. Layanan mana yang sesuai?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — AWS Global Accelerator | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Use Amazon Route 53 Latency-based DNS routing with a 60-second TTL. | **ID:** Gunakan perutean DNS berbasis Latensi Amazon Route 53 dengan TTL 60 detik.
  - _Rationale EN_: Route 53 returns changing regional NLB IPs (breaking the two-IP firewall rule) and suffers from stubborn client DNS resolver caching.
  - _Rationale ID_: Route 53 mengembalikan IP NLB yang berbeda per region dan bergantung pada kepatuhan cache DNS klien.
- [   ] `opt_1`: **EN:** Assign Elastic IP addresses directly to EC2 instances behind a regional Transit Gateway. | **ID:** Tetapkan alamat Elastic IP langsung ke instance EC2 di belakang Transit Gateway regional.
  - _Rationale EN_: EC2 Elastic IPs are tied to a single region and cannot route over global anycast edge POPs.
  - _Rationale ID_: Elastic IP EC2 terikat pada satu region dan tidak dapat merutekan trafik melalui POP anycast global.
- [KEY] `opt_2`: **EN:** Place AWS Global Accelerator in front of the regional Network Load Balancers. | **ID:** Pasang AWS Global Accelerator di depan Network Load Balancer masing-masing region.
  - _Rationale EN_: Correct: Global Accelerator exposes two static anycast IPs for TCP/UDP traffic, routing users via the closest edge POP over AWS private backbone with instant endpoint weight shifts.
  - _Rationale ID_: Benar: Global Accelerator menyediakan dua IP anycast statis untuk TCP/UDP melalui jaringan tulang punggung AWS dengan peralihan failover instan tanpa menunggu TTL DNS.
- [   ] `opt_3`: **EN:** Front the regional NLBs with an Amazon CloudFront distribution using custom TCP origins. | **ID:** Pasang distribusi Amazon CloudFront di depan NLB regional memakai origin TCP kustom.
  - _Rationale EN_: CloudFront operates strictly over HTTP/HTTPS/WebSocket rather than arbitrary raw binary TCP/UDP protocols.
  - _Rationale ID_: CloudFront hanya mendukung protokol HTTP/HTTPS/WebSocket, bukan protokol biner TCP atau UDP sembarang.

- **Explanation (EN)**: AWS Global Accelerator provides two static anycast IP addresses for TCP/UDP applications, onboarding traffic at the nearest AWS edge location and enabling instant regional failover independent of DNS TTLs.
- **Explanation (ID)**: AWS Global Accelerator memberi dua IP anycast statis untuk aplikasi TCP/UDP yang masuk lewat POP edge terdekat serta melakukan failover regional instan tanpa terpengaruh cache DNS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0037 — aws_perf | L1 (Understand / conceptual)

- **EN Stem**: A checkout microservice built with Java on AWS Lambda exhibits 3.5-second p99 cold-start latency spikes when traffic surges behind API Gateway. Engineers want sub-150 ms responses consistently without rewriting the runtime. Which Lambda setting addresses cold starts?
- **ID Stem**: Layanan mikro checkout berbasis Java di AWS Lambda mengalami lonjakan latensi cold-start p99 sebesar 3,5 detik saat trafik melonjak di belakang API Gateway. Tim butuh respons konsisten di bawah 150 ms tanpa menulis ulang runtime. Pengaturan Lambda mana yang mengatasi cold start?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — AWS Lambda Provisioned Concurrency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Set Lambda Reserved Concurrency to 500 on the checkout function. | **ID:** Atur Lambda Reserved Concurrency sebesar 500 pada fungsi checkout.
  - _Rationale EN_: Reserved Concurrency guarantees an upper concurrency limit and isolates account pool quota, but does not pre-warm idle containers.
  - _Rationale ID_: Reserved Concurrency hanya membatasi dan menyisihkan kuota maksimum, bukan memanaskan kontainer sebelumnya.
- [   ] `opt_1`: **EN:** Decrease Lambda memory allocation from 1,024 MB to 128 MB to reduce init size. | **ID:** Turunkan alokasi memori Lambda dari 1.024 MB ke 128 MB agar ukuran inisialisasi lebih kecil.
  - _Rationale EN_: Reducing Lambda memory proportionally reduces allocated vCPU, slowing down JVM initialization and increasing cold-start duration.
  - _Rationale ID_: Menurunkan memori Lambda juga memangkas alokasi vCPU sehingga inisialisasi JVM menjadi jauh lebih lambat.
- [   ] `opt_2`: **EN:** Attach an SQS Standard queue synchronously between API Gateway and Lambda. | **ID:** Sisipkan antrean SQS Standard secara sinkron di antara API Gateway dan Lambda.
  - _Rationale EN_: Queueing via SQS makes the workflow asynchronous and does not return an immediate sub-150 ms checkout HTTP response.
  - _Rationale ID_: Menaruh SQS mengubah alur menjadi asinkron dan tidak mengembalikan respons HTTP checkout instan di bawah 150 ms.
- [KEY] `opt_3`: **EN:** Configure Lambda Provisioned Concurrency scaled to expected peak checkout concurrency. | **ID:** Konfigurasikan Lambda Provisioned Concurrency sesuai perkiraan puncak konkurensi checkout.
  - _Rationale EN_: Correct: Provisioned Concurrency pre-initializes JVM execution environments so incoming invocations execute immediately with double-digit millisecond latency.
  - _Rationale ID_: Benar: Provisioned Concurrency menyiapkan lingkungan eksekusi JVM terlebih dahulu agar permintaan langsung berjalan tanpa cold start.

- **Explanation (EN)**: Provisioned Concurrency initializes Lambda execution environments ahead of traffic bursts (and pairs well with Application Auto Scaling), whereas Reserved Concurrency simply reserves/caps maximum concurrent executions.
- **Explanation (ID)**: Provisioned Concurrency memanaskan lingkungan eksekusi Lambda sebelum lonjakan trafik untuk menghilangkan cold start, sedangkan Reserved Concurrency hanya memesan dan membatasi kuota konkurensi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0038 — aws_perf | L2 (Apply / analytical)

- **EN Stem**: A logistics tracking service issues 600 strongly consistent reads per second for 6 KB items and 200 standard writes per second for 1.5 KB items against a Provisioned DynamoDB table. How many RCUs and WCUs are required?
- **ID Stem**: Layanan pelacakan logistik menjalankan 600 pembacaan strongly consistent per detik untuk item 6 KB dan 200 penulisan standar per detik untuk item 1,5 KB pada tabel DynamoDB Provisioned. Berapa RCU dan WCU yang dibutuhkan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — DynamoDB Provisioned Capacity Sizing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 1,200 RCUs and 400 WCUs. | **ID:** 1.200 RCU dan 400 WCU.
  - _Rationale EN_: Correct: Each 6 KB strongly consistent read consumes ceil(6/4)=2 RCUs (600×2=1,200), and each 1.5 KB write consumes ceil(1.5/1)=2 WCUs (200×2=400).
  - _Rationale ID_: Benar: Tiap baca strongly consistent 6 KB memakai ceil(6/4)=2 RCU (1.200 RCU) dan tiap tulis 1,5 KB memakai ceil(1,5/1)=2 WCU (400 WCU).
- [   ] `opt_1`: **EN:** 600 RCUs and 400 WCUs. | **ID:** 600 RCU dan 400 WCU.
  - _Rationale EN_: 600 RCUs assumes eventually consistent reads (0.5× multiplier), which halves capacity but fails strong consistency.
  - _Rationale ID_: 600 RCU mengasumsikan baca eventually consistent (faktor 0,5) yang tidak memenuhi kebutuhan strong consistency.
- [   ] `opt_2`: **EN:** 900 RCUs and 300 WCUs. | **ID:** 900 RCU dan 300 WCU.
  - _Rationale EN_: DynamoDB bills capacity units in whole 4 KB read and 1 KB write increments (ceiling), not fractional 1.5× ratios.
  - _Rationale ID_: DynamoDB membulatkan ukuran item ke atas per kelipatan penuh 4 KB (baca) dan 1 KB (tulis), bukan pecahan 1,5×.
- [   ] `opt_3`: **EN:** 2,400 RCUs and 400 WCUs. | **ID:** 2.400 RCU dan 400 WCU.
  - _Rationale EN_: 2,400 RCUs mistakenly applies a 2× transactional read multiplier on top of strongly consistent read sizing.
  - _Rationale ID_: 2.400 RCU keliru mengalikan faktor 2× operasi transaksional di atas perhitungan strongly consistent standar.

- **Explanation (EN)**: DynamoDB rounds item sizes up to the next 4 KB boundary for reads (1 RCU = 4 KB strongly consistent) and next 1 KB boundary for writes (1 WCU = 1 KB): 600×2 = 1,200 RCUs and 200×2 = 400 WCUs.
- **Explanation (ID)**: DynamoDB membulatkan ukuran item ke atas ke kelipatan 4 KB untuk baca (1 RCU = 4 KB strongly consistent) dan kelipatan 1 KB untuk tulis (1 WCU = 1 KB): 1.200 RCU dan 400 WCU.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0039 — aws_perf | L2 (Apply / situational_judgment)

- **EN Stem**: After migrating a REST API to AWS Lambda, traffic spikes spawn 900 concurrent invocations that open fresh connections to Amazon RDS PostgreSQL, exhausting max_connections and failing cold-connect handshakes. How should you eliminate connection storms without changing application SQL?
- **ID Stem**: Usai memigrasikan REST API ke AWS Lambda, lonjakan trafik memicu 900 eksekusi bersamaan yang membuka koneksi baru ke Amazon RDS PostgreSQL hingga menghabiskan max_connections. Bagaimana mengatasi lonjakan koneksi ini tanpa mengubah SQL aplikasi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — Amazon RDS Proxy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remove Lambda from VPC subnets so connections bypass security groups and run faster. | **ID:** Keluarkan Lambda dari subnet VPC agar koneksi melewati security group dan berjalan lebih cepat.
  - _Rationale EN_: Publicly exposing a sensitive RDS PostgreSQL instance violates network isolation and still exhausts max_connections.
  - _Rationale ID_: Membuka akses publik RDS PostgreSQL melanggar isolasi jaringan serta tetap menghabiskan kuota max_connections.
- [KEY] `opt_1`: **EN:** Place Amazon RDS Proxy between the Lambda functions and the RDS PostgreSQL database. | **ID:** Pasang Amazon RDS Proxy di antara fungsi Lambda dan basis data RDS PostgreSQL.
  - _Rationale EN_: Correct: RDS Proxy maintains warm pooled connections and multiplexes transient serverless requests while speeding up Multi-AZ failover recovery.
  - _Rationale ID_: Benar: RDS Proxy menjaga kumpulan koneksi hangat dan melakukan multiplexing permintaan Lambda sekaligus mempercepat pemulihan failover.
- [   ] `opt_2`: **EN:** Deploy Amazon ElastiCache for Redis to pool PostgreSQL TCP sockets across Lambda functions. | **ID:** Pasang Amazon ElastiCache for Redis untuk menampung soket TCP PostgreSQL antar fungsi Lambda.
  - _Rationale EN_: ElastiCache caches data keys and cannot act as a wire-protocol PostgreSQL connection pooler.
  - _Rationale ID_: ElastiCache berfungsi sebagai cache data, bukan pengelola pool koneksi protokol PostgreSQL.
- [   ] `opt_3`: **EN:** Add five RDS Read Replicas and hardcode random replica endpoints inside Lambda code. | **ID:** Tambahkan lima RDS Read Replica dan acak endpoint replika secara manual di kode Lambda.
  - _Rationale EN_: Write transactions still hit the primary writer, and hardcoded endpoint rotation fails when instances scale or fail over.
  - _Rationale ID_: Transaksi tulis tetap menuju writer utama dan penentuan endpoint acak di kode rentan gagal saat failover.

- **Explanation (EN)**: Amazon RDS Proxy acts as a managed, highly available connection pooler that allows serverless apps to scale to thousands of concurrent requests without overwhelming relational database memory.
- **Explanation (ID)**: Amazon RDS Proxy berfungsi sebagai pengelola pool koneksi terkelola berkeandalan tinggi agar aplikasi serverless dapat berskala tanpa membebani batas koneksi RDS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0040 — aws_perf | L4 (Evaluate / analytical)

- **EN Stem**: Analysts run interactive Amazon Athena SQL queries selecting 4 columns from 120 TB of daily JSON/CSV clickstream logs stored in S3. Queries currently scan the entire bucket and take over 3 minutes. Which transformation cuts latency and bytes scanned most sharply?
- **ID Stem**: Analis menjalankan kueri SQL interaktif Amazon Athena untuk memilih 4 kolom dari 120 TB log clickstream JSON/CSV harian di S3. Kueri saat ini memindai seluruh bucket dan memakan waktu lebih dari 3 menit. Transformasi mana yang paling memangkas latensi dan jumlah byte terpindai?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Performance Efficiency — S3 Data Lake Analytics with Athena & Parquet | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move the raw JSON logs to S3 Glacier Instant Retrieval while keeping Athena SQL unchanged. | **ID:** Pindahkan log JSON mentah ke S3 Glacier Instant Retrieval tanpa mengubah format untuk Athena.
  - _Rationale EN_: Athena does not directly query Glacier archive classes efficiently and raw JSON still triggers full-table scans.
  - _Rationale ID_: Athena tidak memindai kelas Glacier secara optimal dan format JSON mentah tetap memicu pemindaian seluruh kolom.
- [   ] `opt_1`: **EN:** Migrate the 120 TB clickstream archive into an Amazon RDS db.t4g.large instance. | **ID:** Migrasikan arsip clickstream 120 TB ke instance Amazon RDS db.t4g.large.
  - _Rationale EN_: RDS PostgreSQL/MySQL caps below 64 TiB and small burstable instances cannot handle petabyte-scale analytical scans.
  - _Rationale ID_: Batas penyimpanan RDS berada di bawah 64 TiB dan instance kecil tidak mampu menangani analitik skala petabyte.
- [KEY] `opt_2`: **EN:** Convert logs to Snappy-compressed Apache Parquet partitioned by date and region. | **ID:** Konversi log ke format kolumnar Apache Parquet terkompresi Snappy dengan partisi tanggal dan region.
  - _Rationale EN_: Correct: Parquet allows Athena to read only the 4 requested columns while date/region partitioning prunes irrelevant S3 prefixes.
  - _Rationale ID_: Benar: Parquet memungkinkan Athena hanya membaca 4 kolom yang diminta sementara partisi memangkas pemindaian prefiks S3 yang tidak relevan.
- [   ] `opt_3`: **EN:** Merge all daily JSON files into a single multi-terabyte gzipped JSON archive. | **ID:** Gabungkan seluruh berkas JSON harian menjadi satu arsip JSON terkompresi gzip berukuran multi-terabyte.
  - _Rationale EN_: Gzip is non-splittable and row-oriented JSON still forces Athena to parse every unused column sequentially.
  - _Rationale ID_: Format gzip tidak dapat dipecah paralel dan JSON berbasis baris tetap memaksa pembacaan seluruh kolom.

- **Explanation (EN)**: Columnar formats like Apache Parquet with Snappy compression and date-based partitioning dramatically cut Athena I/O by reading only queried columns and pruning unrelated partitions.
- **Explanation (ID)**: Format kolumnar seperti Apache Parquet berkompresi Snappy beserta partisi tanggal memangkas pembacaan data Athena secara drastis lewat pemangkasan kolom dan partisi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0041 — aws_cost | L2 (Apply / analytical)

- **EN Stem**: A hospital stores 100 TB (100,000 GB) of write-once compliance audit archives with zero expected retrievals for 7 years. Comparing S3 Standard ($0.023/GB-month) against transitioning immediately to S3 Glacier Deep Archive ($0.00099/GB-month), what is the monthly storage cost savings (excluding one-time transition API fees)?
- **ID Stem**: Sebuah rumah sakit menyimpan 100 TB (100.000 GB) arsip audit kepatuhan sekali-tulis tanpa rencana pengambilan selama 7 tahun. Membandingkan S3 Standard ($0,023/GB-bulan) dengan perpindahan langsung ke S3 Glacier Deep Archive ($0,00099/GB-bulan), berapa penghematan biaya penyimpanan per bulan (abaikan biaya API transisi satu kali)?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Cost Optimization — S3 Glacier Lifecycle Economics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $1,900 per month ($400/month new storage cost). | **ID:** $1.900 per bulan (biaya penyimpanan baru $400/bulan).
  - _Rationale EN_: $400/mo reflects S3 Glacier Instant Retrieval ($0.004/GB-mo), which costs 4× more than Deep Archive for 7-year zero-retrieval logs.
  - _Rationale ID_: $400/bulan merupakan tarif S3 Glacier Instant Retrieval ($0,004/GB-bulan) yang empat kali lebih mahal dari Deep Archive.
- [   ] `opt_1`: **EN:** $2,070 per month ($230/month new storage cost). | **ID:** $2.070 per bulan (biaya penyimpanan baru $230/bulan).
  - _Rationale EN_: $230/mo stems from misreading $0.00099 as $0.0023 (10% of Standard).
  - _Rationale ID_: $230/bulan berasal dari kekeliruan membaca tarif $0,00099 menjadi $0,0023.
- [   ] `opt_2`: **EN:** $1,940 per month ($360/month new storage cost). | **ID:** $1.940 per bulan (biaya penyimpanan baru $360/bulan).
  - _Rationale EN_: $360/mo reflects Glacier Flexible Retrieval ($0.0036/GB-mo) rather than Glacier Deep Archive.
  - _Rationale ID_: $360/bulan merupakan biaya Glacier Flexible Retrieval ($0,0036/GB-bulan), bukan Glacier Deep Archive.
- [KEY] `opt_3`: **EN:** $2,201/month savings ($99/month new storage cost). | **ID:** $2.201/bulan hemat (biaya penyimpanan baru $99/bulan).
  - _Rationale EN_: Correct: $2,300/mo on S3 Standard minus $99/mo on Glacier Deep Archive saves $2,201/mo.
  - _Rationale ID_: Benar: Biaya S3 Standard $2.300/bulan dikurangi $99/bulan di Glacier Deep Archive menghemat $2.201/bulan.

- **Explanation (EN)**: For long-term archival data rarely or never retrieved (12-48 hr restore acceptable), S3 Glacier Deep Archive reduces 100,000 GB monthly storage from $2,300 to $99, saving $2,201/month.
- **Explanation (ID)**: Untuk arsip jangka panjang yang hampir tidak pernah ditarik kembali, S3 Glacier Deep Archive menurunkan biaya bulanan 100.000 GB dari $2.300 menjadi $99 sehingga hemat $2.201/bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0042 — aws_cost | L4 (Evaluate / analytical)

- **EN Stem**: An IoT pipeline writes 800 million tiny 15 KB JSON files per year to S3 with unpredictable read patterns. A FinOps engineer proposes enabling S3 Intelligent-Tiering across all raw 15 KB objects to cut storage bills. Why will this approach underperform, and what is better?
- **ID Stem**: Pipeline IoT menulis 800 juta berkas JSON kecil berukuran 15 KB per tahun ke S3 dengan pola baca tak terduga. Seorang insinyur FinOps mengusulkan mengaktifkan S3 Intelligent-Tiering pada seluruh objek 15 KB tersebut untuk menekan tagihan. Mengapa langkah ini kurang efektif dan apa alternatifnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Cost Optimization — S3 Intelligent-Tiering & Small Object Consolidation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Objects <128 KB skip tiering; batch events into larger Parquet files first. | **ID:** Objek <128 KB tidak turun tingkat; gabungkan dulu ke berkas Parquet besar.
  - _Rationale EN_: Correct: S3 Intelligent-Tiering leaves objects under 128 KB in Frequent Access permanently; Firehose/Glue batching into multi-MB Parquet cuts PUT/monitoring costs.
  - _Rationale ID_: Benar: S3 Intelligent-Tiering tidak memindahkan objek di bawah 128 KB dari Frequent Access; menggabungkannya ke Parquet besar memangkas biaya PUT dan pemantauan.
- [   ] `opt_1`: **EN:** Transition the 800 million 15 KB objects straight into Glacier Deep Archive after 1 day. | **ID:** Pindahkan langsung 800 juta objek 15 KB ke Glacier Deep Archive setelah 1 hari.
  - _Rationale EN_: 800 million Glacier lifecycle transition requests plus 40 KB per-object metadata overhead cost far more than the raw 12 TB storage bill.
  - _Rationale ID_: Biaya 800 juta permintaan transisi Glacier dan overhead metadata 40 KB per objek jauh melampaui penghematan penyimpanan 12 TB.
- [   ] `opt_2`: **EN:** Apply S3 Intelligent-Tiering only with Deep Archive Access enabled so 15 KB objects force-move. | **ID:** Terapkan S3 Intelligent-Tiering dengan Deep Archive Access aktif agar objek 15 KB dipaksa pindah.
  - _Rationale EN_: Even with archive tiers enabled, objects under 128 KB remain ineligible for automatic Intelligent-Tiering moves.
  - _Rationale ID_: Meskipun tingkat arsip diaktifkan, objek di bawah 128 KB tetap dikecualikan dari perpindahan otomatis Intelligent-Tiering.
- [   ] `opt_3`: **EN:** Move all 800 million tiny files onto EBS gp3 volumes attached to a single EC2 instance. | **ID:** Pindahkan seluruh 800 juta berkas kecil ke volume EBS gp3 yang terpasang di satu instance EC2.
  - _Rationale EN_: Storing 800 million files in one EBS file system causes inode exhaustion, high block-storage cost, and single-AZ fragility.
  - _Rationale ID_: Menyimpan 800 juta berkas di satu sistem berkas EBS memicu kehabisan inode, biaya lebih mahal, dan ketergantungan pada satu AZ.

- **Explanation (EN)**: S3 Intelligent-Tiering does not automatically transition objects smaller than 128 KB, and Glacier adds 40 KB metadata per object plus transition request fees. Buffering tiny IoT events into larger Parquet files cuts both PUT and storage costs.
- **Explanation (ID)**: S3 Intelligent-Tiering tidak memindahkan objek di bawah 128 KB, sedangkan Glacier menambah overhead metadata dan biaya transisi. Menggabungkan event kecil menjadi file Parquet besar jauh lebih hemat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0043 — aws_cost | L3 (Analyze / analytical)

- **EN Stem**: An engineering group runs steady baseline workloads on EC2 c6i instances in us-east-1 today, but plans to refactor half of those services onto AWS Fargate and AWS Lambda over the next 8 months while switching regions. Which commitment model preserves full discount coverage?
- **ID Stem**: Sebuah tim rekayasa menjalankan beban kerja stabil di instance EC2 c6i di us-east-1 saat ini, namun berencana memindahkan separuhnya ke AWS Fargate dan AWS Lambda dalam 8 bulan ke depan sambil berpindah region. Model komitmen mana yang mempertahankan cakupan diskon penuh?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Cost Optimization — Compute Savings Plans | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run the steady production stateful databases entirely on EC2 Spot Instances. | **ID:** Jalankan basis data produksi stateful yang stabil sepenuhnya di atas EC2 Spot Instance.
  - _Rationale EN_: Spot Instances can be reclaimed with 2-minute notice, unsuitable for non-fault-tolerant baseline stateful workloads.
  - _Rationale ID_: Spot Instance dapat ditarik kembali dengan pemberitahuan 2 menit sehingga tidak aman untuk beban kerja stateful konstan.
- [KEY] `opt_1`: **EN:** Purchase a 1-year Compute Savings Plan for the steady baseline. | **ID:** Beli Compute Savings Plan 1 tahun untuk beban dasar yang stabil.
  - _Rationale EN_: Correct: Compute Savings Plans apply flexibly across any EC2 instance family, operating system, AWS Region, Fargate, and Lambda.
  - _Rationale ID_: Benar: Compute Savings Plan berlaku fleksibel lintas keluarga EC2, OS, Region AWS, AWS Fargate, dan AWS Lambda.
- [   ] `opt_2`: **EN:** Purchase a 1-year EC2 Instance Savings Plan locked to c6i in us-east-1. | **ID:** Beli EC2 Instance Savings Plan 1 tahun yang terkunci pada c6i di us-east-1.
  - _Rationale EN_: EC2 Instance Savings Plans do not cover Fargate, Lambda, or migrations to another AWS Region.
  - _Rationale ID_: EC2 Instance Savings Plan tidak mencakup Fargate, Lambda, maupun perpindahan ke Region AWS lain.
- [   ] `opt_3`: **EN:** Buy Standard Reserved Instances for c6i.2xlarge in us-east-1. | **ID:** Beli Standard Reserved Instance untuk c6i.2xlarge di us-east-1.
  - _Rationale EN_: Standard RIs lock you into EC2 in one region for 3 years and provide zero discount on Fargate or Lambda.
  - _Rationale ID_: Standard RI mengunci penggunaan EC2 di satu region selama 3 tahun dan tidak memberi diskon untuk Fargate atau Lambda.

- **Explanation (EN)**: Compute Savings Plans (up to 66% off On-Demand) automatically shift discounts seamlessly across EC2 families, regions, AWS Fargate, and AWS Lambda during cloud modernization.
- **Explanation (ID)**: Compute Savings Plan secara otomatis memindahkan diskon antar keluarga instance EC2, region, AWS Fargate, dan AWS Lambda seiring modernisasi arsitektur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0044 — aws_cost | L2 (Apply / analytical)

- **EN Stem**: Private-subnet Spark clusters transfer 60 TB (60,000 GB) to Amazon S3 and 5 TB (5,000 GB) to external SaaS APIs monthly via 2 regional NAT Gateways ($0.045/hr each for 730 hrs/mo, plus $0.045/GB processed). After adding an S3 VPC Gateway Endpoint, what is the new total monthly NAT Gateway bill?
- **ID Stem**: Klaster Spark di subnet privat mentransfer 60 TB (60.000 GB) ke Amazon S3 dan 5 TB (5.000 GB) ke API SaaS eksternal per bulan melalui 2 NAT Gateway regional ($0,045/jam per gateway selama 730 jam/bulan, ditambah $0,045/GB data diproses). Setelah menambah S3 VPC Gateway Endpoint, berapa total tagihan bulanan NAT Gateway yang baru?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Cost Optimization — NAT Gateway vs VPC Gateway Endpoints | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $2,700.00 per month ($65.70 hourly + $2,634.30 data processing). | **ID:** $2.700,00 per bulan ($65,70 biaya jam + $2.634,30 pemrosesan data).
  - _Rationale EN_: $2,700 is the monthly savings removed by the S3 Gateway Endpoint, not the remaining NAT Gateway bill.
  - _Rationale ID_: $2.700 adalah nilai penghematan bulanan dari penghapusan biaya S3, bukan tagihan NAT Gateway yang tersisa.
- [   ] `opt_1`: **EN:** $323.55 per month (adding $0.045/hr for the S3 Gateway Endpoint). | **ID:** $323,55 per bulan (menambah $0,045/jam untuk S3 Gateway Endpoint).
  - _Rationale EN_: Gateway Endpoints for S3 and DynamoDB have zero hourly or per-GB fees (unlike Interface VPC Endpoints at $0.01/hr/AZ).
  - _Rationale ID_: Gateway Endpoint untuk S3 dan DynamoDB tidak mengenakan biaya per jam maupun per GB (berbeda dari Interface Endpoint).
- [KEY] `opt_2`: **EN:** $290.70 per month ($65.70 hourly + $225.00 data processing). | **ID:** $290,70 per bulan ($65,70 biaya jam + $225,00 pemrosesan data).
  - _Rationale EN_: Correct: S3 Gateway Endpoints carry $0/hr and $0/GB fees, leaving only the 2 NAT Gateway hourly fees ($65.70) and the 5,000 GB external API traffic ($225.00).
  - _Rationale ID_: Benar: S3 Gateway Endpoint gratis ($0/jam dan $0/GB), menyisakan biaya jam 2 NAT Gateway ($65,70) dan trafik eksternal 5.000 GB ($225,00).
- [   ] `opt_3`: **EN:** $225.00 per month ($0 hourly + $225.00 data processing). | **ID:** $225,00 per bulan ($0 biaya jam + $225,00 pemrosesan data).
  - _Rationale EN_: $225.00 omits the $65.70/month fixed hourly charge for keeping 2 NAT Gateways provisioned for the 5 TB external APIs.
  - _Rationale ID_: $225,00 melupakan biaya tetap per jam sebesar $65,70 untuk 2 NAT Gateway yang tetap aktif melayani 5 TB API eksternal.

- **Explanation (EN)**: Adding a free VPC Gateway Endpoint for S3/DynamoDB eliminates NAT Gateway per-GB data processing fees ($2,700/mo saved), leaving $65.70 hourly + $225.00 external processing = $290.70/mo.
- **Explanation (ID)**: Menambahkan VPC Gateway Endpoint gratis untuk S3/DynamoDB menghilangkan biaya pemrosesan data S3 melalui NAT Gateway (hemat $2.700/bulan), menyisakan total $290,70/bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0045 — aws_cost | L4 (Evaluate / situational_judgment)

- **EN Stem**: An event-ticketing startup hosts monthly flash ticket drops that spike to 12,000 writes/sec for 20 minutes and then stay near zero reads/writes for the remaining 29 days of each month. Which DynamoDB capacity mode minimizes monthly cost?
- **ID Stem**: Sebuah startup penjualan tiket mengadakan peluncuran kilat bulanan yang melonjak hingga 12.000 penulisan/detik selama 20 menit lalu nyaris nol selama 29 hari berikutnya tiap bulan. Mode kapasitas DynamoDB mana yang meminimalkan biaya bulanan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Cost Optimization — DynamoDB On-Demand vs Provisioned Mode | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Provision 12,000 WCUs continuously paired with 1-year DynamoDB Reserved Capacity. | **ID:** Provisikan 12.000 WCU secara kontinu disertai DynamoDB Reserved Capacity 1 tahun.
  - _Rationale EN_: Reserving 12,000 WCUs 24/7 charges for hundreds of hours of completely unused write capacity every month.
  - _Rationale ID_: Memesan 12.000 WCU selama 24/7 menagih ratusan jam kapasitas tulis yang sama sekali tidak terpakai setiap bulan.
- [   ] `opt_1`: **EN:** Set Provisioned Auto Scaling with a 100 WCU floor expecting instant 12,000 WCU jumps in 1 second. | **ID:** Atur Provisioned Auto Scaling mulai 100 WCU sambil mengharapkan lonjakan instan ke 12.000 WCU dalam 1 detik.
  - _Rationale EN_: DynamoDB Auto Scaling reacts after CloudWatch alarm periods (minutes), causing severe throttling during 20-minute flash drops.
  - _Rationale ID_: Auto Scaling bereaksi setelah ambang CloudWatch terlewati dalam beberapa menit sehingga memicu throttling saat lonjakan kilat.
- [   ] `opt_2`: **EN:** Create 12 separate Provisioned tables and rotate app code hourly. | **ID:** Buat 12 tabel Provisioned terpisah dan rotasi kode tiap jam.
  - _Rationale EN_: Splitting tables adds operational complexity and still carries baseline provisioned costs without solving spike scaling.
  - _Rationale ID_: Memecah tabel menambah kerumitan operasional dan tetap membebankan kapasitas dasar tanpa mengatasi lonjakan.
- [KEY] `opt_3`: **EN:** Use DynamoDB On-Demand capacity mode so billing applies strictly per actual request. | **ID:** Gunakan mode kapasitas DynamoDB On-Demand agar penagihan hanya berdasarkan permintaan aktual.
  - _Rationale EN_: Correct: For brief sharp spikes followed by long near-idle periods, paying per request avoids paying 29 days of idle provisioned capacity or Auto Scaling lag.
  - _Rationale ID_: Benar: Untuk lonjakan singkat diikuti periode menganggur panjang, tarif per permintaan menghindari biaya kapasitas menganggur 29 hari.

- **Explanation (EN)**: DynamoDB On-Demand excels for unpredictable or highly spiky workloads with prolonged idle periods, whereas Provisioned mode with Auto Scaling and Reserved Capacity wins on steady predictable utilization.
- **Explanation (ID)**: DynamoDB On-Demand paling hemat untuk beban kerja tak terduga dengan lonjakan singkat dan masa sepi panjang, sementara mode Provisioned unggul untuk trafik stabil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0046 — aws_cost | L2 (Apply / situational_judgment)

- **EN Stem**: A SaaS CRM runs 14 managed Amazon RDS for PostgreSQL production databases on x86 db.r6i.2xlarge instances at steady 65% CPU utilization. The CTO wants a ~20% compute cost cut and better price-performance without altering PostgreSQL SQL queries or storage architecture. Which action achieves this?
- **ID Stem**: Sebuah SaaS CRM menjalankan 14 basis data produksi terkelola Amazon RDS for PostgreSQL di instance x86 db.r6i.2xlarge dengan utilisasi CPU stabil 65%. CTO menginginkan pemangkasan biaya komputasi ~20% dan rasio harga-kinerja lebih baik tanpa mengubah kueri SQL. Langkah mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Cost Optimization — AWS Graviton Rightsizing for RDS & EC2 | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Modify the RDS DB instance classes from x86 db.r6i to AWS Graviton db.r7g. | **ID:** Ubah kelas instance RDS DB dari x86 db.r6i menjadi AWS Graviton db.r7g.
  - _Rationale EN_: Correct: Managed RDS Graviton instances run identical PostgreSQL engines at lower per-hour prices and superior price-performance without SQL changes.
  - _Rationale ID_: Benar: Instance RDS Graviton menjalankan mesin PostgreSQL yang sama dengan tarif per jam lebih rendah dan performa lebih baik tanpa ubah SQL.
- [   ] `opt_1`: **EN:** Convert all 14 steady 65%-utilized production databases to Aurora Serverless v1. | **ID:** Konversi seluruh 14 basis data produksi berutilisasi stabil 65% ke Aurora Serverless v1.
  - _Rationale EN_: Serverless v1 costs significantly more per ACU-hour than provisioned Graviton RIs/instances for steady 24/7 production load.
  - _Rationale ID_: Tarif ACU-jam Aurora Serverless v1 jauh lebih mahal dibanding instance Graviton terprovisi untuk beban stabil 24/7.
- [   ] `opt_2`: **EN:** Downsize every instance immediately to db.t4g.micro with Unlimited burst credits. | **ID:** Turunkan ukuran seluruh instance langsung ke db.t4g.micro dengan mode Unlimited burst.
  - _Rationale EN_: Running steady 65% load on 2-vCPU t4g.micro exhausts CPU credits continuously, incurring surplus charges and memory starvation.
  - _Rationale ID_: Menjalankan beban stabil 65% pada t4g.micro akan menghabiskan kredit CPU terus-menerus, memicu biaya tambahan dan kekurangan RAM.
- [   ] `opt_3`: **EN:** Migrate all 14 databases from RDS Managed Service onto self-managed EC2 Spot nodes. | **ID:** Migrasikan seluruh 14 basis data dari layanan terkelola RDS ke node EC2 Spot kelolaan sendiri.
  - _Rationale EN_: EC2 Spot interruptions risk data corruption and downtime on stateful production PostgreSQL primaries.
  - _Rationale ID_: Interupsi EC2 Spot berisiko menyebabkan gangguan dan kerusakan transaksi pada basis data PostgreSQL stateful produksi.

- **Explanation (EN)**: Migrating managed RDS PostgreSQL/MySQL workloads from x86 (m6i/r6i) to AWS Graviton (m7g/r7g) improves price-performance transparently because AWS manages the ARM64 engine binaries.
- **Explanation (ID)**: Memindahkan RDS PostgreSQL/MySQL terkelola dari x86 ke AWS Graviton meningkatkan efisiensi biaya secara langsung tanpa perubahan kode SQL aplikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0047 — aws_cost | L1 (Understand / conceptual)

- **EN Stem**: An enterprise audit uncovers 400 legacy 100 GB EBS gp2 volumes attached to microservice instances, alongside oversized EC2 instances averaging 8% CPU. How can the architect cut block storage costs by ~20% online and surface right-sizing targets automatically?
- **ID Stem**: Audit perusahaan menemukan 400 volume EBS gp2 warisan berukuran 100 GB pada instance layanan mikro, disertai EC2 berlebih dengan rata-rata CPU 8%. Bagaimana arsitek memangkas biaya penyimpanan blok ~20% tanpa downtime sekaligus mengidentifikasi target rightsizing otomatis?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Cost Optimization — AWS Compute Optimizer & EBS gp3 Migration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Shrink the 100 GB gp2 volumes in place using EBS Elastic Volumes down to 20 GB. | **ID:** Perkecil ukuran volume gp2 100 GB langsung di tempat menggunakan EBS Elastic Volumes menjadi 20 GB.
  - _Rationale EN_: AWS EBS Elastic Volumes supports expanding volume size, modifying type, and tuning IOPS, but never shrinking volume capacity.
  - _Rationale ID_: AWS EBS Elastic Volumes hanya mendukung perluasan kapasitas dan perubahan tipe, tidak pernah mengecilkan ukuran disk.
- [KEY] `opt_1`: **EN:** Modify gp2 to gp3 online and review AWS Compute Optimizer insights. | **ID:** Ubah gp2 ke gp3 secara online dan tinjau saran AWS Compute Optimizer.
  - _Rationale EN_: Correct: Modifying gp2 to gp3 saves ~20% per GB with zero downtime and raises 100 GB volumes from 300 IOPS to 3,000 IOPS, while Compute Optimizer analyzes CloudWatch EC2/EBS metrics.
  - _Rationale ID_: Benar: Migrasi gp2 ke gp3 menghemat ~20% per GB tanpa downtime dan menaikkan IOPS baseline menjadi 3.000, sementara Compute Optimizer menilai metrik utilisasi EC2/EBS.
- [   ] `opt_2`: **EN:** Snapshot each gp2 volume, delete the live disk, and restore onto sc1 Cold HDD volumes. | **ID:** Buat snapshot tiap volume gp2, hapus disk aktif, lalu pulihkan ke volume sc1 Cold HDD.
  - _Rationale EN_: sc1 cannot serve root OS boot volumes or microservice random IOPS and requires disruptive instance downtime.
  - _Rationale ID_: sc1 tidak dapat digunakan sebagai volume boot OS dan tidak mendukung IOPS acak layanan mikro serta memicu downtime.
- [   ] `opt_3`: **EN:** Use AWS Artifact to generate automated EC2 CPU rightsizing pull requests. | **ID:** Gunakan AWS Artifact untuk menghasilkan permintaan rightsizing CPU EC2 secara otomatis.
  - _Rationale EN_: AWS Artifact distributes compliance documents (SOC 2/ISO reports) and performs no resource utilization analysis.
  - _Rationale ID_: AWS Artifact hanya menyediakan dokumen kepatuhan regulasi, bukan menganalisis utilisasi sumber daya komputasi.

- **Explanation (EN)**: EBS Elastic Volumes converts gp2 to gp3 online (~20% cheaper per GB plus 3,000 baseline IOPS), and AWS Compute Optimizer analyzes CloudWatch metrics to recommend smaller EC2/EBS/Lambda sizes.
- **Explanation (ID)**: EBS Elastic Volumes mengonversi gp2 ke gp3 tanpa downtime (hemat ~20% per GB dan bonus baseline 3.000 IOPS), sementara Compute Optimizer memandu rightsizing berbasis metrik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0048 — aws_cost | L2 (Apply / situational_judgment)

- **EN Stem**: A European educational publisher distributes 200 TB/month of downloadable PDFs and videos solely to universities in the EU, UK, US, and Canada from an S3 origin. Direct S3 internet egress costs are climbing sharply. Which configuration cuts outbound data transfer bills most effectively?
- **ID Stem**: Penerbit edukasi Eropa mendistribusikan 200 TB/bulan PDF dan video unduhan khusus ke universitas di UE, Inggris, AS, dan Kanada dari origin S3. Tagihan egress internet langsung dari S3 meningkat tajam. Konfigurasi mana yang paling efektif menekan biaya transfer data keluar?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Cost Optimization — CloudFront Price Classes & Egress Pricing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Configure CloudFront Price Class All while setting Cache-Control: no-store on all PDFs. | **ID:** Atur CloudFront Price Class All dengan header Cache-Control: no-store pada semua berkas PDF.
  - _Rationale EN_: Price Class All includes higher-cost South America/Asia-Pacific POPs, and no-store disables caching so every request hits origin.
  - _Rationale ID_: Price Class All mencakup POP bertarif mahal dan header no-store menonaktifkan cache sehingga setiap unduhan membebani origin.
- [   ] `opt_1`: **EN:** Replicate the S3 bucket into four US/EU regions behind a Route 53 Geoproximity endpoint. | **ID:** Replikasikan bucket S3 ke empat region AS/UE di belakang endpoint Route 53 Geoproximity.
  - _Rationale EN_: Cross-region replication incurs inter-region transfer and 4× storage costs while still billing standard S3 internet egress.
  - _Rationale ID_: Replikasi lintas region memicu biaya transfer antar-region dan penyimpanan 4× lipat serta tetap membayar tarif egress S3 standar.
- [KEY] `opt_2`: **EN:** Deliver S3 objects via CloudFront using Price Class 100. | **ID:** Distribusikan objek S3 lewat CloudFront memakai Price Class 100.
  - _Rationale EN_: Correct: S3-to-CloudFront origin fetches are free ($0/GB), and Price Class 100 restricts edge POPs to lower-tariff North America and Europe locations.
  - _Rationale ID_: Benar: Transfer dari S3 ke CloudFront gratis ($0/GB), dan Price Class 100 membatasi POP edge pada wilayah Amerika Utara dan Eropa bertarif terendah.
- [   ] `opt_3`: **EN:** Enable S3 Transfer Acceleration on the bucket and link users to the accelerated endpoint. | **ID:** Aktifkan S3 Transfer Acceleration pada bucket dan arahkan pengguna ke endpoint terakselerasi.
  - _Rationale EN_: S3 Transfer Acceleration adds an extra per-GB surcharge on top of standard S3 egress fees without edge caching.
  - _Rationale ID_: S3 Transfer Acceleration justru menambah biaya ekstra per GB di atas tarif egress S3 tanpa melakukan caching di edge.

- **Explanation (EN)**: AWS waives S3-to-CloudFront data transfer charges, and CloudFront Price Class 100 constrains distribution to North America and Europe edge locations where egress tariffs are lowest.
- **Explanation (ID)**: AWS membebaskan biaya transfer dari S3 ke CloudFront, dan Price Class 100 membatasi distribusi ke lokasi edge Amerika Utara dan Eropa yang bertarif paling rendah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0049 — aws_cost | L1 (Understand / conceptual)

- **EN Stem**: An app logs 300 GB/day of clickstream events that must land in S3 as compressed Apache Parquet within 5 minutes for Athena reporting. Currently an always-on 6-node EMR Spark Streaming cluster runs 24/7 with under 12% utilization. How do you eliminate idle compute costs?
- **ID Stem**: Sebuah aplikasi mencatat 300 GB/hari event clickstream yang harus masuk ke S3 sebagai Apache Parquet terkompresi dalam waktu 5 menit untuk pelaporan Athena. Saat ini klaster EMR Spark Streaming 6-node menyala 24/7 dengan utilisasi di bawah 12%. Bagaimana menghilangkan biaya komputasi menganggur ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Cost Optimization — Serverless Streaming with Data Firehose | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep the 6-node EMR cluster running continuously on c6i.4xlarge On-Demand nodes. | **ID:** Pertahankan klaster EMR 6-node berjalan terus-menerus pada instance On-Demand c6i.4xlarge.
  - _Rationale EN_: Paying 24/7 for an oversized Spark cluster at 12% utilization preserves massive idle compute waste.
  - _Rationale ID_: Membayar 24/7 untuk klaster Spark berutilisasi 12% tetap membuang biaya komputasi menganggur.
- [   ] `opt_1`: **EN:** Provision an Amazon MSK cluster with three m5.2xlarge brokers across three Availability Zones. | **ID:** Provisikan klaster Amazon MSK dengan tiga broker m5.2xlarge di tiga Availability Zone.
  - _Rationale EN_: MSK brokers incur continuous hourly instance charges and still require separate consumers to convert JSON to Parquet.
  - _Rationale ID_: Broker MSK tetap menagih biaya per jam terus-menerus dan masih butuh proses konsumen terpisah untuk konversi Parquet.
- [   ] `opt_2`: **EN:** Invoke an AWS Lambda function per individual log line to write single-row Parquet files to S3. | **ID:** Panggil fungsi AWS Lambda per baris log tunggal untuk menulis file Parquet satu baris ke S3.
  - _Rationale EN_: Writing millions of tiny single-row S3 objects explodes S3 PUT fees and degrades Athena query speed.
  - _Rationale ID_: Menulis jutaan objek S3 satu baris melipatgandakan biaya PUT S3 dan memperlambat kueri Athena.
- [KEY] `opt_3`: **EN:** Ingest via Amazon Data Firehose with native Parquet conversion. | **ID:** Salurkan via Amazon Data Firehose dengan konversi Parquet bawaan.
  - _Rationale EN_: Correct: Data Firehose is fully serverless, scales automatically per GB ingested, and converts JSON to Parquet natively without idle cluster nodes.
  - _Rationale ID_: Benar: Data Firehose sepenuhnya serverless, menskalakan otomatis per GB masuk, dan mengonversi JSON ke Parquet tanpa klaster menganggur.

- **Explanation (EN)**: Amazon Data Firehose replaces continuously running streaming clusters with pay-per-GB serverless buffering, compression, and Glue-schema Parquet transformation.
- **Explanation (ID)**: Amazon Data Firehose menggantikan klaster streaming yang menyala terus dengan mekanisme buffering serverless bayar-per-GB dan konversi Parquet otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AWS-SAA-C03-0050 — aws_cost | L2 (Apply / analytical)

- **EN Stem**: A fault-tolerant rendering Auto Scaling group maintains 20 instances continuously across a 720-hour month. Each instance costs $0.10/hr On-Demand, and Spot capacity averages a 70% discount ($0.03/hr). Using a Mixed Instances Policy with an On-Demand base of 4 instances and 16 Spot instances, what is the total monthly compute spend?
- **ID Stem**: Auto Scaling group rendering yang toleran gangguan mempertahankan 20 instance terus-menerus selama bulan 720 jam. Tarif On-Demand $0,10/jam per instance, sedangkan Spot rata-rata diskon 70% ($0,03/jam). Dengan Mixed Instances Policy memakai basis 4 instance On-Demand dan 16 instance Spot, berapa total biaya komputasi bulanan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-AWS-SAA-C03` — AWS Certified Solutions Architect – Associate (SAA-C03) Exam Guide & AWS Well-Architected Framework (Section: Cost Optimization — EC2 Mixed Instances & Spot Capacity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** $633.60 per month. | **ID:** $633,60 per bulan.
  - _Rationale EN_: Correct: ($0.40/hr On-Demand + $0.48/hr Spot) × 720 hours = $633.60/month.
  - _Rationale ID_: Benar: ($0,40/jam On-Demand + $0,48/jam Spot) × 720 jam = $633,60/bulan.
- [   ] `opt_1`: **EN:** $432.00 per month. | **ID:** $432,00 per bulan.
  - _Rationale EN_: $432.00 applies the $0.03/hr Spot rate to all 20 instances, ignoring the 4 On-Demand base instances ($0.10/hr).
  - _Rationale ID_: $432,00 menerapkan tarif Spot $0,03/jam ke seluruh 20 instance dan melupakan basis 4 instance On-Demand.
- [   ] `opt_2`: **EN:** $806.40 per month. | **ID:** $806,40 per bulan.
  - _Rationale EN_: $806.40 calculates Spot as 70% of On-Demand ($0.07/hr = 30% discount) instead of a 70% discount ($0.03/hr).
  - _Rationale ID_: $806,40 menghitung tarif Spot sebesar $0,07/jam (diskon 30%), bukan diskon 70% ($0,03/jam).
- [   ] `opt_3`: **EN:** $1,440.00 per month. | **ID:** $1.440,00 per bulan.
  - _Rationale EN_: $1,440.00 reflects 20 On-Demand instances at $0.10/hr × 720 hours without any Spot allocation.
  - _Rationale ID_: $1.440,00 merupakan biaya 20 instance On-Demand penuh tanpa memanfaatkan Spot instance.

- **Explanation (EN)**: Auto Scaling Mixed Instances Policies pair a stable On-Demand base (4 × $0.10 = $0.40/hr) with discounted Spot capacity (16 × $0.03 = $0.48/hr), totaling $0.88/hr × 720 hours = $633.60/month.
- **Explanation (ID)**: Kebijakan Mixed Instances memadukan basis On-Demand yang stabil (4 × $0,10 = $0,40/jam) dengan kapasitas Spot (16 × $0,03 = $0,48/jam), menghasilkan total $633,60/bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

