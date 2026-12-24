# SME Offline Review Sheet — AZURE-AZ-104 (v1.2.0)

- **Generated**: `2026-12-24T06:16:57.030Z`
- **Package Version**: `v1.2.0`
- **Package SHA-256**: `8f7ad6822add991b6aa088b4bef2921d07b3b79de8803360270327a68014d7ae`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## AZURE-AZ-104-0001 — az_identity_gov | L1 (Understand / conceptual)

- **EN Stem**: After inheriting a tenant, a newly promoted Global Administrator tries to inspect virtual machine configurations in a production Azure subscription but sees zero resources in the portal. Why does the Global Administrator lack access to those subscription resources?
- **ID Stem**: Setelah mewarisi sebuah tenant, seorang Global Administrator baru mencoba memeriksa konfigurasi mesin virtual di langganan Azure produksi tetapi tidak melihat satu pun resource di portal. Mengapa Global Administrator tersebut tidak memiliki akses ke resource langganan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Manage Azure Identities and Governance — Entra ID Roles vs Azure RBAC | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Azure Resource Manager hides production subscriptions whenever diagnostic logs are routed to a separate tenant. | **ID:** Azure Resource Manager menyembunyikan langganan produksi setiap kali log diagnostik diarahkan ke tenant terpisah.
  - _Rationale EN_: Diagnostic log routing does not hide subscriptions or alter RBAC role assignments.
  - _Rationale ID_: Pengarahan log diagnostik tidak menyembunyikan langganan maupun mengubah penetapan peran Azure RBAC.
- [KEY] `opt_1`: **EN:** Microsoft Entra roles manage directory identities and do not automatically grant Azure RBAC permissions on subscriptions. | **ID:** Peran Entra mengelola identitas direktori dan tidak otomatis memberi izin Azure RBAC pada langganan.
  - _Rationale EN_: Correct: Entra roles and Azure RBAC operate on separate planes; a Global Administrator only gains Azure RBAC User Access Administrator if explicitly toggled in Entra properties.
  - _Rationale ID_: Benar: Peran Entra dan Azure RBAC bekerja di bidang terpisah; Global Administrator tidak otomatis mendapat akses resource langganan.
- [   ] `opt_2`: **EN:** Global Administrators are restricted to Microsoft 365 workloads unless they belong to a Privileged Access Group. | **ID:** Global Administrator dibatasi hanya pada beban kerja Microsoft 365 kecuali tergabung dalam Privileged Access Group.
  - _Rationale EN_: Global Administrators manage all Entra ID settings regardless of group membership; the boundary is Entra plane versus Azure Resource Manager plane.
  - _Rationale ID_: Global Administrator mengelola seluruh pengaturan Entra ID tanpa bergantung pada grup; batasannya adalah antara bidang Entra dan ARM.
- [   ] `opt_3`: **EN:** Subscription Reader permissions require an active Conditional Access device compliance policy before taking effect. | **ID:** Izin Subscription Reader memerlukan kebijakan kepatuhan perangkat Conditional Access aktif sebelum dapat berlaku.
  - _Rationale EN_: Conditional Access restricts sign-ins when configured, rather than serving as a prerequisite for Azure RBAC visibility.
  - _Rationale ID_: Conditional Access membatasi proses masuk saat dikonfigurasi, bukan prasyarat untuk memperoleh visibilitas peran Azure RBAC.

- **Explanation (EN)**: Microsoft Entra ID roles (such as Global Administrator) manage directory entities like users, groups, and enterprise apps. Azure RBAC roles (such as Owner, Contributor, and Reader) manage Azure resources. Without an explicit RBAC assignment—or enabling the "Access management for Azure resources" toggle—a Global Administrator cannot view subscription resources.
- **Explanation (ID)**: Peran Microsoft Entra ID (seperti Global Administrator) mengelola entitas direktori seperti pengguna dan grup, sedangkan Azure RBAC (Owner, Contributor, Reader) mengelola resource Azure. Tanpa penetapan RBAC eksplisit atau aktivasi pengalihan akses manajemen di properti Entra, Global Administrator tidak melihat resource langganan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0002 — az_identity_gov | L3 (Analyze / situational_judgment)

- **EN Stem**: An enterprise networking team has Owner permissions at the subscription level, yet receives authorization failures when attempting to alter a Hub VNet managed by a Deployment Stack with deny settings enabled. Which Azure control mechanism explains this restriction?
- **ID Stem**: Tim jaringan perusahaan memiliki izin Owner di tingkat langganan, tetapi mengalami kegagalan otorisasi saat mencoba mengubah Hub VNet yang dikelola Deployment Stack dengan pengaturan deny aktif. Mekanisme kontrol Azure mana yang menjelaskan pembatasan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Manage Azure Identities and Governance — RBAC Evaluation & Deny Assignments | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Custom RBAC NotActions placed on the subscription automatically convert Owner into Contributor on Hub VNets. | **ID:** Custom RBAC NotActions pada langganan otomatis mengubah Owner menjadi Contributor pada Hub VNet.
  - _Rationale EN_: Built-in Owner cannot be edited with NotActions, and NotActions only subtract permissions within that single custom role definition.
  - _Rationale ID_: Peran bawaan Owner tidak dapat disunting memakai NotActions, dan NotActions hanya mengurangi izin dalam definisi peran kustom itu sendiri.
- [   ] `opt_1`: **EN:** Entra ID Conditional Access automatically downgrades Owner tokens to ReadOnly during Deployment Stack runs. | **ID:** Entra ID Conditional Access otomatis menurunkan token Owner menjadi ReadOnly selama Deployment Stack berjalan.
  - _Rationale EN_: Conditional Access evaluates sign-in session risk and device posture, not individual ARM resource write operations.
  - _Rationale ID_: Conditional Access mengevaluasi sesi masuk dan kepatuhan perangkat, bukan memodifikasi izin tulis per resource ARM.
- [KEY] `opt_2`: **EN:** A Deny Assignment blocks the specified actions and takes precedence over inherited RBAC Owner role assignments. | **ID:** Deny Assignment memblokir tindakan tertentu dan mengalahkan penetapan peran RBAC Owner yang diwariskan.
  - _Rationale EN_: Correct: In Azure authorization evaluation, explicit Deny Assignments override allow permissions granted by RBAC roles at any scope.
  - _Rationale ID_: Benar: Dalam evaluasi otorisasi Azure, Deny Assignment eksplisit selalu mengalahkan izin allow dari peran RBAC di cakupan mana pun.
- [   ] `opt_3`: **EN:** Management Group Reader assignments override child subscription Owner permissions whenever policies are evaluated. | **ID:** Penetapan Reader di Management Group menimpa izin Owner langganan anak setiap kali kebijakan dievaluasi.
  - _Rationale EN_: Azure RBAC is purely additive; assigning Reader at a higher scope never removes Owner rights below it.
  - _Rationale ID_: Azure RBAC bersifat aditif; memberi peran Reader di cakupan lebih tinggi tidak pernah mencabut hak Owner di bawahnya.

- **Explanation (EN)**: Azure RBAC combines all role assignments across Management Group, Subscription, Resource Group, and Resource scopes additively. However, Deny Assignments—created by managed applications, Blueprints, or Deployment Stacks—explicitly block actions even for subscription Owners.
- **Explanation (ID)**: Azure RBAC menggabungkan semua penetapan peran secara aditif dari Management Group hingga Resource. Namun, Deny Assignment yang dibuat Deployment Stack atau Managed Application memblokir tindakan tertentu bahkan bagi pemilik peran Owner.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0003 — az_identity_gov | L2 (Apply / analytical)

- **EN Stem**: A cloud engineer authors a custom RBAC JSON role so an audit application can read blob objects in two specific subscriptions while remaining blocked from listing storage account keys. How must the engineer structure the custom role definition?
- **ID Stem**: Seorang cloud engineer menyusun definisi peran RBAC kustom berformat JSON agar aplikasi audit dapat membaca objek blob di dua langganan tertentu namun tetap terblokir dari membaca kunci akun penyimpanan. Bagaimana struktur peran kustom tersebut harus disusun?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Manage Azure Identities and Governance — Custom RBAC Role Definitions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Include Microsoft.Storage/storageAccounts/listKeys/action under NotDataActions and set AssignableScopes to the root tenant. | **ID:** Cantumkan Microsoft.Storage/storageAccounts/listKeys/action di NotDataActions dan atur AssignableScopes ke root tenant.
  - _Rationale EN_: listKeys is a control-plane Action (not DataActions), and AssignableScopes cannot target "/" unless restricted properly; tenant root is invalid for normal custom roles.
  - _Rationale ID_: listKeys adalah Action bidang kontrol (bukan DataActions), dan root "/" tidak dipakai untuk skop langganan kustom.
- [   ] `opt_1`: **EN:** Combine Storage Account Contributor with NotActions for blob delete while leaving DataActions empty. | **ID:** Gabungkan Storage Account Contributor dengan NotActions untuk penghapusan blob sambil membiarkan DataActions kosong.
  - _Rationale EN_: Leaving DataActions empty grants zero data-plane blob read rights unless the role also exposes storage keys.
  - _Rationale ID_: Mengosongkan DataActions tidak memberikan hak baca blob bidang data kecuali peran tersebut membuka akses kunci akun penyimpanan.
- [   ] `opt_2`: **EN:** Duplicate the custom role inside each resource group because AssignableScopes permits only one subscription string. | **ID:** Gandakan peran kustom di tiap grup resource karena AssignableScopes hanya mengizinkan satu string langganan.
  - _Rationale EN_: AssignableScopes is a JSON array capable of holding multiple subscription, resource group, or management group scopes.
  - _Rationale ID_: AssignableScopes berupa array JSON yang dapat menampung beberapa langganan, grup resource, atau management group sekaligus.
- [KEY] `opt_3`: **EN:** Put blob read in DataActions, omit listKeys from Actions, and list both subscription IDs in AssignableScopes. | **ID:** Taruh izin baca blob di DataActions, kecualikan listKeys dari Actions, dan isi kedua ID langganan di AssignableScopes.
  - _Rationale EN_: Correct: Data-plane operations belong in DataActions, control-plane key retrieval is an Action, and AssignableScopes accepts multiple subscription paths.
  - _Rationale ID_: Benar: Operasi bidang data berada di DataActions, pengambilan kunci adalah Action bidang kontrol, dan AssignableScopes mendukung banyak langganan.

- **Explanation (EN)**: Azure separates control-plane operations (Actions/NotActions) from data-plane operations (DataActions/NotDataActions). Reading blobs uses Microsoft.Storage/storageAccounts/blobServices/containers/blobs/read in DataActions, while AssignableScopes accepts an array of multiple subscription resource IDs.
- **Explanation (ID)**: Azure memisahkan operasi bidang kontrol (Actions/NotActions) dari bidang data (DataActions/NotDataActions). Pembacaan blob diletakkan pada DataActions, izin listKeys dihilangkan dari Actions, dan kedua langganan dicantumkan dalam array AssignableScopes.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0004 — az_identity_gov | L3 (Analyze / short_case)

- **EN Stem**: Shortly after an operations lead places a ReadOnly lock on a resource group containing a Storage Account and an App Service, engineers report that listing storage account keys and restarting the App Service both fail even for subscription Owners. Why did this occur?
- **ID Stem**: Tak lama setelah kepala operasi memasang kunci ReadOnly pada grup resource berisi Storage Account dan App Service, teknisi melaporkan bahwa pengambilan kunci penyimpanan dan restart App Service gagal bahkan bagi Owner langganan. Mengapa hal ini terjadi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Manage Azure Identities and Governance — Resource Locks (CanNotDelete vs ReadOnly) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** ReadOnly locks deny control-plane POST actions such as listKeys and restart, regardless of Owner permissions. | **ID:** Kunci ReadOnly menolak aksi POST bidang kontrol seperti listKeys dan restart bagi semua peran termasuk Owner.
  - _Rationale EN_: Correct: ReadOnly locks restrict users to GET/HEAD requests; operations implemented as POST (listing keys, restarting apps) are blocked until the lock is removed.
  - _Rationale ID_: Benar: Kunci ReadOnly hanya mengizinkan permintaan baca; aksi POST seperti mengambil kunci atau me-restart aplikasi diblokir bagi semua peran.
- [   ] `opt_1`: **EN:** Resource locks automatically strip RBAC permissions from Owners until an Entra ID Global Admin re-authorizes them. | **ID:** Resource lock otomatis mencabut izin RBAC dari Owner hingga Global Admin Entra ID mengotorisasi ulang.
  - _Rationale EN_: Locks do not modify RBAC assignments; they act as a guardrail at the ARM plane.
  - _Rationale ID_: Resource lock tidak mengubah penetapan RBAC, melainkan bertindak sebagai pagar pengaman di lapisan ARM.
- [   ] `opt_2`: **EN:** CanNotDelete locks permit key listing, whereas ReadOnly locks encrypt storage access keys in Key Vault. | **ID:** Kunci CanNotDelete mengizinkan pembacaan kunci, sedangkan ReadOnly mengenkripsi kunci akses penyimpanan ke Key Vault.
  - _Rationale EN_: ReadOnly locks do not migrate or encrypt keys in Key Vault; they simply reject ARM write/POST calls.
  - _Rationale ID_: Kunci ReadOnly tidak memindahkan atau mengenkripsi kunci ke Key Vault, melainkan menolak panggilan tulis dan POST ke ARM.
- [   ] `opt_3`: **EN:** Azure Storage blocks listKeys whenever a lock exists because storage blobs inherit ReadOnly at the data plane. | **ID:** Azure Storage memblokir listKeys saat kunci terpasang karena blob mewarisi status ReadOnly di bidang data.
  - _Rationale EN_: Resource locks apply strictly to the ARM control plane and do not directly block data-plane blob writes authenticated via Entra ID or SAS.
  - _Rationale ID_: Resource lock hanya berlaku pada bidang kontrol ARM dan tidak langsung memblokir tulis blob bidang data via Entra ID atau SAS.

- **Explanation (EN)**: A ReadOnly lock permits only read (GET) operations on the ARM control plane and blocks all state-changing or POST operations—including listKeys on Storage Accounts and restart on App Service. Use CanNotDelete when you want to prevent deletion while still allowing updates and POST actions.
- **Explanation (ID)**: Kunci ReadOnly hanya mengizinkan operasi baca (GET) di bidang kontrol ARM dan menolak semua aksi POST seperti listKeys pada Storage Account maupun restart pada App Service. Gunakan CanNotDelete jika ingin mencegah penghapusan tanpa mematikan pembaruan operasional.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0005 — az_identity_gov | L2 (Apply / situational_judgment)

- **EN Stem**: Governance auditors require every existing and future Azure resource to carry a CostCenter tag copied from its parent resource group. A policy using the Modify effect is assigned, yet existing resources remain non-compliant. Which action resolves the backlog?
- **ID Stem**: Auditor tata kelola mewajibkan setiap resource Azure yang sudah ada maupun mendatang memiliki tag CostCenter yang disalin dari grup resource induknya. Kebijakan berefek Modify sudah ditetapkan, tetapi resource lama tetap berstatus non-compliant. Langkah apa yang menuntaskan selisih tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Manage Azure Identities and Governance — Azure Policy Effects & Remediation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remove all CanNotDelete locks on the subscription because Azure Policy Modify cannot alter tags on locked resource groups. | **ID:** Hapus seluruh kunci CanNotDelete di langganan karena Azure Policy Modify tidak dapat mengubah tag pada grup resource terkunci.
  - _Rationale EN_: CanNotDelete only prevents deletion; tag updates are permitted unless a ReadOnly lock is present.
  - _Rationale ID_: CanNotDelete hanya mencegah penghapusan; pembaruan tag tetap diizinkan selama tidak ada kunci ReadOnly.
- [KEY] `opt_1`: **EN:** Trigger a Remediation Task via the policy assignment managed identity to update existing non-compliant resources. | **ID:** Jalankan Remediation Task lewat managed identity kebijakan untuk memperbarui resource lama yang belum patuh.
  - _Rationale EN_: Correct: Modify and DeployIfNotExists evaluate new/updated resources automatically, while existing resources require an explicit Remediation Task backed by a Managed Identity.
  - _Rationale ID_: Benar: Efek Modify berlaku otomatis pada resource baru/diubah, sedangkan resource yang sudah ada membutuhkan Remediation Task dengan Managed Identity.
- [   ] `opt_2`: **EN:** Switch the policy effect from Modify to Deny so Azure Resource Manager retroactively deletes untagged workloads. | **ID:** Ubah efek kebijakan dari Modify ke Deny agar Azure Resource Manager menghapus beban kerja tanpa tag secara retroaktif.
  - _Rationale EN_: Deny blocks future non-compliant creation/updates; it never modifies or deletes existing resources.
  - _Rationale ID_: Efek Deny hanya memblokir pembuatan atau pembaruan di masa depan dan tidak pernah mengubah atau menghapus resource yang sudah ada.
- [   ] `opt_3`: **EN:** Enable AuditIfNotExists on the management group so Azure automatically injects missing tags during nightly billing sync. | **ID:** Aktifkan AuditIfNotExists di management group agar Azure otomatis menyisipkan tag yang hilang saat sinkronisasi tagihan malam.
  - _Rationale EN_: AuditIfNotExists only flags compliance states in reports; it never mutates resource properties or tags.
  - _Rationale ID_: AuditIfNotExists hanya mencatat status kepatuhan pada laporan dan tidak pernah mengubah properti atau tag resource.

- **Explanation (EN)**: Azure Policy Modify and DeployIfNotExists effects enforce configuration on new or updated resources at deployment time. To bring pre-existing non-compliant resources into compliance, administrators trigger a Remediation Task using the Managed Identity associated with the policy assignment.
- **Explanation (ID)**: Efek Azure Policy Modify dan DeployIfNotExists bekerja otomatis saat pembuatan atau pembaruan resource. Untuk memperbaiki resource lama yang sudah terlanjur non-compliant, administrator harus menjalankan Remediation Task menggunakan Managed Identity pada penetapan kebijakan tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0006 — az_identity_gov | L4 (Evaluate / situational_judgment)

- **EN Stem**: Before enforcing a Conditional Access policy requiring phishing-resistant MFA and an Intune-compliant device for all directory administrators, how should the identity architect prevent a tenant-wide lockout during an unexpected IdP or compliance outage?
- **ID Stem**: Sebelum memberlakukan kebijakan Conditional Access yang mewajibkan MFA tahan phishing dan perangkat patuh Intune bagi seluruh administrator direktori, bagaimana arsitek identitas mencegah penguncian total tenant jika terjadi gangguan IdP atau kepatuhan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Manage Azure Identities and Governance — Conditional Access & Emergency Access | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable Security Defaults and leave the policy set to All Users without exclusions because Global Admins always retain recovery access. | **ID:** Nonaktifkan Security Defaults dan biarkan kebijakan berlaku ke All Users tanpa pengecualian karena Global Admin selalu punya akses pemulihan.
  - _Rationale EN_: Conditional Access applies to Global Administrators as well; leaving zero exclusions creates real tenant lockout risk.
  - _Rationale ID_: Conditional Access tetap memblokir Global Administrator jika mereka gagal memenuhi syarat; tanpa pengecualian, risiko lockout nyata.
- [   ] `opt_1`: **EN:** Scope the policy strictly to Azure Portal rather than All Cloud Apps so PowerShell and Azure CLI sessions remain unrestricted. | **ID:** Batasi cakupan kebijakan hanya pada Azure Portal alih-alih All Cloud Apps agar sesi PowerShell dan Azure CLI tetap bebas akses.
  - _Rationale EN_: Leaving CLI and PowerShell unrestricted creates a major bypass gap rather than a controlled emergency access strategy.
  - _Rationale ID_: Membiarkan CLI dan PowerShell bebas justru membuka celah bypass besar, bukan strategi akun darurat yang terkendali.
- [KEY] `opt_2`: **EN:** Exclude two dedicated cloud-only emergency break-glass accounts with long random credentials and validate impact in Report-only mode first. | **ID:** Kecualikan dua akun darurat break-glass khusus cloud dengan kredensial acak panjang dan uji dampaknya lebih dulu melalui mode Report-only.
  - _Rationale EN_: Correct: Excluding break-glass accounts protects against administrative lockout, and Report-only mode reveals unintended blocks in sign-in logs before enforcement.
  - _Rationale ID_: Benar: Mengecualikan akun break-glass mencegah penguncian administrator, sementara mode Report-only memverifikasi dampak di log sebelum aktif penuh.
- [   ] `opt_3`: **EN:** Sync break-glass accounts from on-premises Active Directory so local Domain Admins can bypass Conditional Access offline. | **ID:** Sinkronkan akun break-glass dari Active Directory lokal agar Domain Admin lokal dapat melewati Conditional Access secara offline.
  - _Rationale EN_: Emergency accounts should be cloud-only (*.onmicrosoft.com) so they do not depend on AD Connect or on-premises federation.
  - _Rationale ID_: Akun darurat wajib bersifat cloud-only agar tidak bergantung pada kesehatan AD Connect maupun federasi lokal.

- **Explanation (EN)**: Microsoft Entra Conditional Access best practices mandate excluding at least two cloud-only emergency access (break-glass) accounts—monitored closely with alerts—and enabling Report-only mode to inspect sign-in logs before switching the policy to On.
- **Explanation (ID)**: Praktik terbaik Microsoft Entra Conditional Access mewajibkan pengecualian minimal dua akun darurat khusus cloud (break-glass) yang dipantau ketat, serta pengujian awal melalui mode Report-only sebelum kebijakan diaktifkan penuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0007 — az_identity_gov | L2 (Apply / situational_judgment)

- **EN Stem**: To eliminate standing privileged access, a security architect configures Microsoft Entra Privileged Identity Management (PIM) for the production subscription Contributor role. Which configuration ensures senior engineers hold zero baseline rights until an approved 4-hour maintenance window?
- **ID Stem**: Untuk menghilangkan hak istimewa permanen, arsitek keamanan mengonfigurasi Microsoft Entra Privileged Identity Management (PIM) untuk peran Contributor langganan produksi. Pengaturan mana yang memastikan insinyur senior tidak memiliki hak dasar hingga disetujui selama jendela pemeliharaan 4 jam?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Manage Azure Identities and Governance — Privileged Identity Management (PIM) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assign engineers as Permanent Active in PIM and configure an Azure Policy to expire the role every 4 hours. | **ID:** Tetapkan insinyur sebagai Permanent Active di PIM lalu pasang Azure Policy agar peran kedaluwarsa tiap 4 jam.
  - _Rationale EN_: Permanent Active grants standing privileges around the clock, and Azure Policy does not expire Entra/PIM role activations.
  - _Rationale ID_: Permanent Active memberi hak istimewa permanen setiap saat, dan Azure Policy tidak menghentikan masa berlaku aktivasi PIM.
- [   ] `opt_1`: **EN:** Place engineers into an Administrative Unit and restrict activation through a CanNotDelete lock on the subscription. | **ID:** Masukkan insinyur ke Administrative Unit lalu batasi aktivasi melalui kunci CanNotDelete pada langganan.
  - _Rationale EN_: Administrative Units scope Entra directory administration and locks guard ARM deletion; neither provides time-bound JIT role activation.
  - _Rationale ID_: Administrative Unit membatasi admin direktori Entra dan lock mencegah penghapusan ARM; keduanya tidak menyediakan aktivasi peran JIT.
- [   ] `opt_2`: **EN:** Use Access Reviews every 4 hours to remove standing Contributor assignments automatically after maintenance completes. | **ID:** Gunakan Access Review setiap 4 jam untuk mencabut penetapan Contributor permanen otomatis setelah pemeliharaan selesai.
  - _Rationale EN_: Access Reviews are periodic governance recertifications (weekly/monthly/quarterly), not real-time JIT activation controls.
  - _Rationale ID_: Access Review adalah peninjauan berkala (mingguan/bulanan), bukan mekanisme aktivasi JIT real-time.
- [KEY] `opt_3`: **EN:** Assign engineers as Eligible with a 4-hour max activation duration, MFA, ticket justification, and approvers. | **ID:** Tetapkan insinyur sebagai Eligible dengan durasi aktif maksimal 4 jam, MFA, alasan tiket, dan penyetuju.
  - _Rationale EN_: Correct: Eligible assignments hold no active permissions until activated via PIM with configured time limits, MFA, justification, and approval.
  - _Rationale ID_: Benar: Penetapan Eligible tidak memberi izin aktif sebelum diaktivasi lewat PIM sesuai batas waktu, MFA, alasan, dan persetujuan.

- **Explanation (EN)**: Microsoft Entra PIM replaces standing privileged roles with Eligible assignments. When an engineer needs Contributor rights, they request JIT activation for up to 4 hours, satisfying MFA, business justification, and approver sign-off before the role becomes temporarily active.
- **Explanation (ID)**: Microsoft Entra PIM menggantikan peran istimewa permanen dengan status Eligible. Saat dibutuhkan, insinyur meminta aktivasi JIT maksimal 4 jam dengan memenuhi MFA, justifikasi bisnis, dan persetujuan reviewer sebelum hak Contributor aktif sementara.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0008 — az_identity_gov | L2 (Apply / conceptual)

- **EN Stem**: Regional IT support staff in Surabaya must be permitted to reset passwords and manage user profiles strictly for Surabaya employees without modifying accounts in Jakarta or Singapore. Which Microsoft Entra ID feature enforces this scoped delegation?
- **ID Stem**: Staf dukungan TI regional di Surabaya harus diizinkan mereset kata sandi dan mengelola profil khusus karyawan Surabaya tanpa bisa mengubah akun di Jakarta atau Singapura. Fitur Microsoft Entra ID mana yang menegakkan delegasi cakupan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Manage Azure Identities and Governance — Administrative Units | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Scope Helpdesk or User Administrator roles to a Surabaya Administrative Unit populated by dynamic membership. | **ID:** Cakupkan peran Helpdesk atau User Administrator pada Administrative Unit Surabaya berkeanggotaan dinamis.
  - _Rationale EN_: Correct: Administrative Units restrict Entra directory roles to only the users, groups, or devices inside that unit.
  - _Rationale ID_: Benar: Administrative Unit membatasi peran direktori Entra hanya untuk pengguna, grup, atau perangkat di dalam unit tersebut.
- [   ] `opt_1`: **EN:** Creating a Surabaya Resource Group and assigning the support staff Azure RBAC Contributor on that resource group. | **ID:** Membuat Resource Group Surabaya lalu menetapkan Azure RBAC Contributor kepada staf dukungan pada grup tersebut.
  - _Rationale EN_: Azure RBAC Resource Groups govern Azure infrastructure resources, not Microsoft Entra user accounts or password resets.
  - _Rationale ID_: Resource Group Azure RBAC mengatur infrastruktur Azure, bukan akun pengguna Microsoft Entra atau reset kata sandi.
- [   ] `opt_2`: **EN:** Configuring a Conditional Access named location for Surabaya IPs that automatically hides Jakarta user records. | **ID:** Mengonfigurasi lokasi bernama Conditional Access untuk IP Surabaya yang otomatis menyembunyikan data pengguna Jakarta.
  - _Rationale EN_: Named locations evaluate login network origin; they do not scope Entra directory administrative permissions.
  - _Rationale ID_: Lokasi bernama mengevaluasi asal jaringan login dan tidak membatasi cakupan izin administratif direktori Entra.
- [   ] `opt_3`: **EN:** Deploying an Azure Management Group named Surabaya and attaching a built-in User Access Administrator role. | **ID:** Menerapkan Azure Management Group bernama Surabaya dan menempelkan peran bawaan User Access Administrator.
  - _Rationale EN_: Management Groups organize Azure subscriptions for RBAC/Policy, whereas User Access Administrator manages RBAC assignments rather than Entra user profiles.
  - _Rationale ID_: Management Group mengorganisasi langganan Azure, dan User Access Administrator mengelola penugasan RBAC, bukan profil user Entra.

- **Explanation (EN)**: Administrative Units in Microsoft Entra ID let organizations subdivide directory objects (users, groups, devices) and assign directory roles—such as Helpdesk Administrator or User Administrator—strictly within that unit boundary.
- **Explanation (ID)**: Administrative Units di Microsoft Entra ID memungkinkan pembagian objek direktori (pengguna, grup, perangkat) sehingga peran direktori seperti Helpdesk Administrator hanya berlaku di dalam batas unit regional tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0009 — az_identity_gov | L4 (Evaluate / analytical)

- **EN Stem**: A batch-processing fleet spins up and tears down 12 Linux VMs weekly, and every VM needs identical Key Vault Get/List secret permissions without forcing operators to update Key Vault RBAC assignments after each rebuild. Which identity design fits best?
- **ID Stem**: Sebuah armada pemrosesan batch membangun dan menghapus 12 VM Linux setiap minggu, dan seluruh VM membutuhkan izin Get/List rahasia Key Vault yang identik tanpa memaksa operator memperbarui penetapan RBAC setiap kali rebuild. Desain identitas mana yang paling sesuai?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Manage Azure Identities and Governance — Managed Identities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Configure Azure AD Kerberos computer objects so every Linux VM authenticates to Key Vault via Storage Account keys. | **ID:** Konfigurasikan objek komputer Azure AD Kerberos agar setiap VM Linux mengautentikasi ke Key Vault memakai kunci Storage Account.
  - _Rationale EN_: Key Vault does not authenticate clients using Storage Account keys or Azure AD Kerberos.
  - _Rationale ID_: Key Vault tidak melakukan autentikasi klien menggunakan kunci Storage Account maupun Azure AD Kerberos.
- [KEY] `opt_1`: **EN:** Create one User-Assigned Managed Identity, grant it Key Vault Secrets User once, and attach it to every VM template. | **ID:** Buat satu User-Assigned Managed Identity, beri peran Key Vault Secrets User sekali saja, lalu tempelkan ke setiap templat VM.
  - _Rationale EN_: Correct: A User-Assigned Managed Identity persists independently of individual VMs and scales cleanly across multiple compute instances.
  - _Rationale ID_: Benar: User-Assigned Managed Identity memiliki siklus hidup independen dari masing-masing VM dan mudah dibagikan ke banyak instance.
- [   ] `opt_2`: **EN:** Enable System-Assigned Managed Identity on each VM because its Entra object ID automatically persists across VM deletion and recreation. | **ID:** Aktifkan System-Assigned Managed Identity pada tiap VM karena object ID Entra otomatis bertahan saat VM dihapus dan dibuat ulang.
  - _Rationale EN_: A System-Assigned Managed Identity is deleted whenever its host VM is deleted, forcing new RBAC assignments on every rebuild.
  - _Rationale ID_: System-Assigned Managed Identity ikut terhapus ketika VM induknya dihapus sehingga memaksa penetapan RBAC baru tiap kali dibuat ulang.
- [   ] `opt_3`: **EN:** Store a single Entra App Registration client secret inside a custom script extension deployed on every VM. | **ID:** Simpan satu client secret App Registration Entra di dalam ekstensi skrip kustom yang dipasang pada tiap VM.
  - _Rationale EN_: Embedding static client secrets in scripts reintroduces credential rotation overhead and secret-leak exposure.
  - _Rationale ID_: Menanamkan client secret statis ke dalam skrip mengembalikan beban rotasi kredensial dan risiko kebocoran rahasia.

- **Explanation (EN)**: System-assigned Managed Identities are tied 1:1 to a single resource lifecycle and vanish upon resource deletion. User-assigned Managed Identities exist as standalone Azure resources that can be assigned RBAC roles once and attached to many VMs or scale set instances.
- **Explanation (ID)**: System-assigned Managed Identity terikat 1:1 pada satu resource dan terhapus saat VM dihapus. User-assigned Managed Identity berdiri sebagai resource terpisah yang cukup diberi izin RBAC satu kali lalu dilampirkan ke banyak VM.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0010 — az_identity_gov | L3 (Analyze / short_case)

- **EN Stem**: During a compliance audit, security finds that B2B guest consultants can browse the full employee directory and still hold access to project Microsoft 365 groups months after contract completion. Which combination of Entra ID controls remediates both gaps?
- **ID Stem**: Dalam audit kepatuhan, tim keamanan menemukan bahwa konsultan tamu B2B dapat menelusuri seluruh direktori karyawan dan tetap memegang akses ke grup Microsoft 365 berbulan-bulan setelah kontrak usai. Kombinasi kontrol Entra ID mana yang memperbaiki kedua celah tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Manage Azure Identities and Governance — External Identities & Access Reviews | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable Self-Service Password Reset (SSPR) for guests so external consultants automatically lose directory read rights after 30 days. | **ID:** Aktifkan Self-Service Password Reset (SSPR) bagi tamu agar konsultan eksternal otomatis kehilangan hak baca direktori setelah 30 hari.
  - _Rationale EN_: SSPR allows password resets (and guests reset passwords at their home tenant); it does not restrict directory visibility or revoke group memberships.
  - _Rationale ID_: SSPR mengelola reset kata sandi dan tidak membatasi visibilitas direktori maupun mencabut keanggotaan grup.
- [   ] `opt_1`: **EN:** Move all guest accounts into a ReadOnly resource group and enforce an Azure Storage SAS expiration policy. | **ID:** Pindahkan semua akun tamu ke resource group berstatus ReadOnly dan terapkan kebijakan kedaluwarsa SAS Azure Storage.
  - _Rationale EN_: Entra ID user accounts do not live inside Azure ARM resource groups and are unrelated to Storage SAS expiration policies.
  - _Rationale ID_: Akun pengguna Entra ID tidak berada di dalam resource group ARM dan tidak terkait kebijakan kedaluwarsa SAS Storage.
- [KEY] `opt_2`: **EN:** Restrict Guest user access to own directory objects and run Access Reviews that auto-remove unreviewed guests. | **ID:** Batasi akses Guest hanya ke objek direktori sendiri dan jalankan Access Review yang otomatis mencabut tamu tak terkonfirmasi.
  - _Rationale EN_: Correct: Restricting guest visibility stops directory enumeration, while Access Reviews automatically revoke stale group memberships on schedule.
  - _Rationale ID_: Benar: Pembatasan visibilitas tamu menghentikan enumerasi direktori, sementara Access Review mencabut keanggotaan grup usang secara otomatis.
- [   ] `opt_3`: **EN:** Convert all guest accounts to Member userType and apply an Azure Policy Deny effect on Microsoft 365 group memberships. | **ID:** Ubah seluruh akun tamu menjadi userType Member lalu terapkan efek Azure Policy Deny pada keanggotaan grup Microsoft 365.
  - _Rationale EN_: Converting guests to Members expands directory visibility, and Azure Policy cannot govern Microsoft 365 group membership.
  - _Rationale ID_: Mengubah tamu menjadi Member justru memperluas visibilitas direktori, dan Azure Policy tidak mengatur keanggotaan grup Microsoft 365.

- **Explanation (EN)**: In Microsoft Entra External Collaboration settings, setting Guest user access to "Guest user access is restricted to properties and memberships of their own directory objects" blocks tenant-wide browsing. Pairing this with Entra Access Reviews automatically removes unconfirmed guests when engagements end.
- **Explanation (ID)**: Pada pengaturan External Collaboration Microsoft Entra, memilih pembatasan akses tamu ke objek dan keanggotaan miliknya sendiri mencegah penelusuran direktori karyawan. Menggabungkannya dengan Access Reviews otomatis menghapus akses tamu yang sudah tidak dikonfirmasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0011 — az_identity_gov | L1 (Understand / situational_judgment)

- **EN Stem**: A finance lead creates a $2,000 monthly Cost Management Budget on a sandbox subscription, assuming Azure will automatically shut down running VMs as soon as spend hits 100%. Spend reaches $2,600 over the weekend. What must the administrator add to enforce actual shutdowns?
- **ID Stem**: Pimpinan keuangan membuat Cost Management Budget bulanan sebesar $2.000 pada langganan sandbox dengan asumsi Azure otomatis mematikan VM yang berjalan begitu pengeluaran mencapai 100%. Pengeluaran menembus $2.600 di akhir pekan. Apa yang harus ditambahkan administrator agar penghentian benar-benar terjadi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Manage Azure Identities and Governance — Cost Management Budgets & Action Groups | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable the hard-cap switch inside the Cost Management Budget blade so Azure Resource Manager denies compute billing beyond $2,000. | **ID:** Aktifkan sakelar hard-cap di menu Cost Management Budget agar Azure Resource Manager memblokir penagihan komputasi di atas $2.000.
  - _Rationale EN_: Standard Pay-As-You-Go and Enterprise subscriptions do not have a built-in hard spend cap toggle inside Budgets.
  - _Rationale ID_: Langganan Pay-As-You-Go dan Enterprise tidak memiliki sakelar pembatas tagihan keras bawaan di menu Budget.
- [   ] `opt_1`: **EN:** Move the sandbox subscription under a ReadOnly Management Group lock so compute meters freeze once 100% spend is crossed. | **ID:** Pindahkan langganan sandbox ke bawah kunci Management Group ReadOnly agar meteran komputasi membeku saat batas 100% terlewati.
  - _Rationale EN_: ReadOnly locks block new ARM changes, not ongoing consumption billing for already-running VMs.
  - _Rationale ID_: Kunci ReadOnly memblokir perubahan ARM baru, bukan menghentikan penagihan VM yang sudah telanjur menyala.
- [   ] `opt_2`: **EN:** Switch budget evaluation from Actual Cost to Amortized Cost so Azure deallocates non-reserved VMs at threshold. | **ID:** Ubah evaluasi anggaran dari Actual Cost ke Amortized Cost agar Azure mendealokasi VM non-reservasi pada ambang batas.
  - _Rationale EN_: Actual vs Amortized changes how reservation/savings-plan prepayments appear in reports; neither stops running VMs.
  - _Rationale ID_: Actual vs Amortized hanya mengubah cara pelaporan biaya reservasi dan tidak pernah menghentikan VM.
- [KEY] `opt_3`: **EN:** Attach an Action Group to the budget alert triggering an Automation runbook or Logic App to deallocate VMs. | **ID:** Tautkan Action Group ke peringatan anggaran untuk memicu runbook Automation atau Logic App guna mendealokasi VM.
  - _Rationale EN_: Correct: Budgets only emit alerts by default; automated enforcement requires wiring an Action Group to an automation endpoint.
  - _Rationale ID_: Benar: Budget secara bawaan hanya mengirim peringatan; penghentian otomatis memerlukan Action Group yang memicu skrip otomatisasi.

- **Explanation (EN)**: Azure Cost Management Budgets monitor spending and fire notifications at configured thresholds (Actual or Forecasted). They never stop or delete resources automatically unless you attach an Action Group invoking an Azure Automation runbook, Logic App, or Azure Function.
- **Explanation (ID)**: Azure Cost Management Budget hanya memantau pengeluaran dan mengirim notifikasi saat ambang batas tercapai. Untuk mematikan resource otomatis, Anda harus mengaitkan Action Group yang memanggil Azure Automation runbook, Logic App, atau Azure Function.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0012 — az_storage | L1 (Understand / conceptual)

- **EN Stem**: An analytics portal requires continuous read access to immutable reference blobs even if an entire primary Azure region experiences an outage before Microsoft initiates an account failover. Which redundancy tier and client adjustment meet this requirement?
- **ID Stem**: Sebuah portal analitik memerlukan akses baca berkelanjutan terhadap blob referensi yang tidak berubah meskipun seluruh region Azure utama mengalami gangguan sebelum Microsoft memicu failover akun. Tingkat redundansi dan penyesuaian klien mana yang memenuhi syarat ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Implement and Manage Storage — Storage Redundancy (LRS, ZRS, GRS, RA-GRS) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use RA-GRS (or RA-GZRS) and configure the application to fall back to the -secondary blob read endpoint on timeouts. | **ID:** Gunakan RA-GRS (atau RA-GZRS) dan atur aplikasi agar beralih ke endpoint blob -secondary saat pembacaan utama timeout.
  - _Rationale EN_: Correct: Read-Access Geo-Redundant Storage exposes the read-only secondary region endpoint immediately without waiting for failover.
  - _Rationale ID_: Benar: RA-GRS menyediakan endpoint baca sekunder yang langsung dapat diakses tanpa menunggu proses failover region.
- [   ] `opt_1`: **EN:** Select ZRS because replicating synchronously across three Availability Zones automatically routes reads to the paired region. | **ID:** Pilih ZRS karena replikasi sinkron di tiga Availability Zone otomatis mengarahkan pembacaan ke region pasangan.
  - _Rationale EN_: ZRS protects against single-datacenter/zone failure within one region, not an entire regional outage.
  - _Rationale ID_: ZRS hanya melindungi dari kegagalan zona di dalam satu region, bukan gangguan menyeluruh pada satu region.
- [   ] `opt_2`: **EN:** Enable GRS without RA-GRS because clients can query the secondary region endpoint whenever primary HTTP 503 responses appear. | **ID:** Aktifkan GRS tanpa RA-GRS karena klien tetap bisa mengakses endpoint region sekunder setiap kali muncul respons HTTP 503 utama.
  - _Rationale EN_: Standard GRS does not allow read requests to the secondary region until failover completes.
  - _Rationale ID_: GRS standar tidak mengizinkan pembacaan ke region sekunder sebelum failover selesai dijalankan.
- [   ] `opt_3`: **EN:** Choose LRS paired with Blob Versioning because versioned blobs replicate asynchronously to a standby region at zero extra cost. | **ID:** Pilih LRS bersama Blob Versioning karena versi blob otomatis direplikasi asinkron ke region cadangan tanpa biaya tambahan.
  - _Rationale EN_: LRS stores all three replicas inside a single datacenter; Blob Versioning does not provide cross-region replication.
  - _Rationale ID_: LRS menyimpan seluruh tiga salinan di satu pusat data; Blob Versioning tidak mereplikasi data lintas region.

- **Explanation (EN)**: GRS replicates data asynchronously to a paired region, but the secondary copy remains unreadable until failover occurs. RA-GRS and RA-GZRS expose the secondary read-only endpoint (<account>-secondary.blob.core.windows.net), enabling immediate fallback reads.
- **Explanation (ID)**: GRS mereplikasi data ke region pasangan namun tidak bisa dibaca sebelum failover. RA-GRS dan RA-GZRS membuka endpoint baca sekunder (<account>-secondary.blob.core.windows.net) sehingga aplikasi dapat membaca salinan sekunder seketika saat region utama terganggu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0013 — az_storage | L4 (Evaluate / situational_judgment)

- **EN Stem**: A financial compliance policy prohibits signing blob Shared Access Signatures with storage account master keys and requires individual revocation capability tied to Microsoft Entra ID identities. Which SAS type satisfies this mandate?
- **ID Stem**: Kebijakan kepatuhan keuangan melarang penandatanganan Shared Access Signature blob menggunakan master key akun penyimpanan dan menuntut kemampuan pencabutan per identitas Microsoft Entra ID. Jenis SAS mana yang memenuhi mandat ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Implement and Manage Storage — Shared Access Signatures & User Delegation SAS | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable HTTPS-only traffic on the storage account so Entra tokens can be embedded inside plain HTTP query strings. | **ID:** Nonaktifkan syarat HTTPS-only pada akun penyimpanan agar token Entra dapat disematkan di query string HTTP biasa.
  - _Rationale EN_: Disabling HTTPS exposes SAS tokens in transit and violates Azure Storage security baselines.
  - _Rationale ID_: Menonaktifkan HTTPS membahayakan token SAS selama transmisi dan melanggar standar keamanan Azure Storage.
- [KEY] `opt_1`: **EN:** Issue a User Delegation SAS signed with Microsoft Entra ID credentials, avoiding storage account keys. | **ID:** Terbitkan User Delegation SAS bertanda tangan kredensial Entra ID tanpa memakai kunci akun penyimpanan.
  - _Rationale EN_: Correct: Microsoft recommends User Delegation SAS for Blob/Data Lake Storage because it uses Entra credentials instead of storage keys.
  - _Rationale ID_: Benar: Microsoft merekomendasikan User Delegation SAS untuk Blob karena memakai kredensial Entra dan tidak mengekspos storage account key.
- [   ] `opt_2`: **EN:** Issue an Account SAS linked to a Stored Access Policy so master key rotation is never required. | **ID:** Terbitkan Account SAS yang ditautkan ke Stored Access Policy agar rotasi master key tidak pernah diperlukan.
  - _Rationale EN_: Account SAS is signed with the storage account key and does not support Stored Access Policies.
  - _Rationale ID_: Account SAS tetap ditandatangani dengan storage account key dan tidak mendukung Stored Access Policy.
- [   ] `opt_3`: **EN:** Deploy a Service SAS without a Stored Access Policy because Service SAS tokens automatically authenticate via Kerberos. | **ID:** Gunakan Service SAS tanpa Stored Access Policy karena token Service SAS otomatis diautentikasi melalui Kerberos.
  - _Rationale EN_: Service SAS uses the storage account key (not Kerberos) and without a Stored Access Policy cannot be revoked before expiry except by rotating account keys.
  - _Rationale ID_: Service SAS memakai kunci akun penyimpanan (bukan Kerberos) dan tidak bisa dicabut sebelum kedaluwarsa tanpa Stored Access Policy.

- **Explanation (EN)**: A User Delegation SAS (available for Blob Storage and ADLS Gen2) is secured with Microsoft Entra ID credentials instead of the storage account key. It offers superior security and can be revoked by revoking the user delegation key or removing the caller’s Entra/RBAC permissions.
- **Explanation (ID)**: User Delegation SAS untuk Blob Storage dan ADLS Gen2 ditandatangani menggunakan kredensial Microsoft Entra ID alih-alih kunci akun penyimpanan, sehingga jauh lebih aman dan dapat dicabut melalui pencabutan delegation key atau hak Entra.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0014 — az_storage | L2 (Apply / quantitative)

- **EN Stem**: A lifecycle management rule moves 10 TB of regulatory logs into the Archive tier (180-day minimum retention period). Exactly 60 days after tiering to Archive, legal counsel authorizes permanent deletion of those 10 TB. If Archive storage costs $0.001 per GB-month (30-day month, 1 TB = 1,000 GB), what early-deletion charge applies?
- **ID Stem**: Aturan lifecycle management memindahkan 10 TB log regulasi ke tier Archive (masa simpan minimum 180 hari). Tepat 60 hari setelah masuk Archive, tim hukum menyetujui penghapusan permanen seluruh 10 TB tersebut. Jika tarif Archive adalah $0,001 per GB-bulan (1 bulan = 30 hari, 1 TB = 1.000 GB), berapa biaya early-deletion yang dikenakan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Implement and Manage Storage — Access Tiers & Early Deletion Fees | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $60.00, because Azure bills the full 180-day minimum again regardless of days elapsed. | **ID:** $60,00, karena Azure menagih penuh seluruh 180 hari minimum tanpa dikurangi hari yang sudah berjalan.
  - _Rationale EN_: Azure prorates early deletion for the remaining days (180 − 60 = 120 days), rather than charging all 180 days twice.
  - _Rationale ID_: Azure menghitung penalti secara prorata untuk sisa hari (180 − 60 = 120 hari), bukan menagih penuh 180 hari lagi.
- [   ] `opt_1`: **EN:** $10.00, because Archive early deletion penalties only apply during the first 30 days like the Cool tier. | **ID:** $10,00, karena penalti early deletion Archive hanya berlaku selama 30 hari pertama seperti tier Cool.
  - _Rationale EN_: Cool tier requires 30 days, Cold requires 90 days, and Archive requires 180 days.
  - _Rationale ID_: Batas minimum Cool adalah 30 hari, Cold 90 hari, sedangkan Archive mewajibkan 180 hari.
- [KEY] `opt_2`: **EN:** $40.00, reflecting the 120 remaining minimum retention days across 10,000 GB. | **ID:** $40,00, mencerminkan sisa 120 hari retensi minimum untuk 10.000 GB.
  - _Rationale EN_: Correct: 180 − 60 = 120 days (4 months) × 10,000 GB × $0.001/GB-month = $40.00.
  - _Rationale ID_: Benar: 180 − 60 = 120 hari (4 bulan) × 10.000 GB × $0,001/GB-bulan = $40,00.
- [   ] `opt_3`: **EN:** $20.00, reflecting only the 60 days already spent inside the Archive tier. | **ID:** $20,00, hanya menghitung 60 hari yang telah dijalani di tier Archive.
  - _Rationale EN_: $20.00 equals 2 months of regular Archive storage (60 days), not the 120-day early deletion remainder.
  - _Rationale ID_: $20,00 adalah biaya simpan reguler selama 60 hari, bukan penalti sisa 120 hari early deletion.

- **Explanation (EN)**: Blob access tiers enforce minimum retention durations: Cool (30 days), Cold (90 days), and Archive (180 days). Deleting a 10,000 GB Archive blob after 60 days triggers a prorated early-deletion charge for the remaining 120 days (4 months × 10,000 × $0.001 = $40.00).
- **Explanation (ID)**: Tier akses Blob menerapkan durasi minimum: Cool (30 hari), Cold (90 hari), dan Archive (180 hari). Penghapusan 10.000 GB pada hari ke-60 memicu penalti prorata untuk sisa 120 hari (4 bulan × 10.000 × $0,001 = $40,00).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0015 — az_storage | L2 (Apply / situational_judgment)

- **EN Stem**: An incident responder needs to inspect a 4 GB forensic packet capture stored in the Archive tier within 45 minutes while keeping the original archived blob untouched in Archive for compliance. What is the fastest supported method?
- **ID Stem**: Seorang penanggap insiden perlu memeriksa file tangkapan paket forensik berukuran 4 GB di tier Archive dalam 45 menit sambil mempertahankan blob asli tetap berada di Archive demi kepatuhan. Metode tercepat mana yang didukung Azure?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Implement and Manage Storage — Blob Rehydration Priority & Copy Operations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Read the Archive blob directly over HTTPS using a User Delegation SAS with the Read permission enabled. | **ID:** Baca blob Archive secara langsung melalui HTTPS memakai User Delegation SAS berizin Read.
  - _Rationale EN_: Archived blobs are offline and cannot be read or downloaded directly until rehydrated to Hot, Cool, or Cold.
  - _Rationale ID_: Blob di tier Archive bersifat offline dan tidak bisa dibaca atau diunduh langsung sebelum direhidrasi ke tier online.
- [   ] `opt_1`: **EN:** Change the existing blob tier directly to Hot using Standard priority so retrieval finishes within 15 minutes. | **ID:** Ubah langsung tier blob yang ada ke Hot memakai prioritas Standard agar pemulihan selesai dalam 15 menit.
  - _Rationale EN_: Standard priority can take up to 15 hours, and changing the blob tier directly moves the original object out of Archive.
  - _Rationale ID_: Prioritas Standard dapat memakan waktu hingga 15 jam, dan pengubahan tier langsung memindahkan objek asli keluar dari Archive.
- [   ] `opt_2`: **EN:** Create a blob snapshot of the Archive blob and mount the snapshot directly onto an Azure Files SMB share. | **ID:** Buat snapshot blob dari objek Archive lalu mount snapshot tersebut langsung ke share SMB Azure Files.
  - _Rationale EN_: Blob snapshots share the offline status of an Archive base blob and cannot be mounted over SMB.
  - _Rationale ID_: Snapshot blob mengikuti status offline blob dasar Archive dan tidak dapat di-mount lewat SMB.
- [KEY] `opt_3`: **EN:** Copy the archived blob to a new destination blob in the Hot or Cool tier with Rehydrate Priority set to High. | **ID:** Salin blob arsip ke blob tujuan baru di tier Hot atau Cool dengan mengatur Rehydrate Priority ke High.
  - _Rationale EN_: Correct: Copying an Archive blob to an online tier leaves the original Archive blob intact, and High priority completes under 1 hour for objects under 10 GB.
  - _Rationale ID_: Benar: Menyalin blob Archive ke tier online mempertahankan blob asli di Archive, dan prioritas High selesai kurang dari 1 jam untuk file di bawah 10 GB.

- **Explanation (EN)**: Blobs in the Archive tier are offline and unreadable. Using the Copy Blob operation to write a rehydrated copy into Hot or Cool with High priority keeps the original Archive object intact and completes in under 1 hour for blobs smaller than 10 GB.
- **Explanation (ID)**: Blob di tier Archive berstatus offline sehingga tidak dapat langsung dibaca. Menyalin blob Archive ke tujuan baru di tier Hot/Cool dengan Rehydrate Priority High menjaga objek asli tetap di Archive serta selesai di bawah 1 jam untuk ukuran di bawah 10 GB.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0016 — az_storage | L3 (Analyze / short_case)

- **EN Stem**: An organization enables Microsoft Entra Kerberos authentication on an Azure File share. Finance analysts have Modify NTFS permissions configured on the \\acct.file.core.windows.net\reports\2026 folder, yet receive Access Denied when mounting and opening the share. What step was missed?
- **ID Stem**: Sebuah organisasi mengaktifkan autentikasi Microsoft Entra Kerberos pada Azure File share. Analis keuangan sudah diberi izin NTFS Modify pada folder \\acct.file.core.windows.net\reports\2026, namun tetap mendapat Access Denied saat melakukan mount dan membuka share. Langkah apa yang terlewat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Implement and Manage Storage — Azure Files Identity-Based Authentication | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Assign a share-level RBAC role such as Storage File Data SMB Share Contributor to the analysts group. | **ID:** Berikan peran RBAC tingkat share seperti Storage File Data SMB Share Contributor kepada grup analis.
  - _Rationale EN_: Correct: Azure Files enforces two layers—share-level Azure RBAC authorization first, followed by Windows NTFS DACLs inside the share.
  - _Rationale ID_: Benar: Azure Files menerapkan dua lapis izin—otorisasi RBAC di tingkat share lebih dahulu, baru diikuti izin NTFS di dalam folder.
- [   ] `opt_1`: **EN:** Disabling SMB 3.1.1 encryption on the storage account so Kerberos tickets can traverse port 445. | **ID:** Menonaktifkan enkripsi SMB 3.1.1 pada akun penyimpanan agar tiket Kerberos dapat melewati port 445.
  - _Rationale EN_: Azure Files requires SMB 3.x encryption for cross-subnet/internet mounting; disabling it blocks Entra Kerberos mounts.
  - _Rationale ID_: Azure Files mewajibkan enkripsi SMB 3.x; menonaktifkannya justru menggagalkan mount berbasis Entra Kerberos.
- [   ] `opt_2`: **EN:** Granting the Storage Account Contributor RBAC role on the subscription because data-plane SMB shares ignore Data roles. | **ID:** Memberikan peran RBAC Storage Account Contributor di langganan karena share SMB bidang data mengabaikan peran Data.
  - _Rationale EN_: Storage Account Contributor is a control-plane management role and does not grant SMB data-plane file read/write permissions.
  - _Rationale ID_: Storage Account Contributor adalah peran manajemen bidang kontrol dan tidak memberi hak akses baca/tulis file SMB bidang data.
- [   ] `opt_3`: **EN:** Enabling Anonymous Public Access on the file share so clients resolve NTFS SIDs before authenticating. | **ID:** Mengaktifkan Anonymous Public Access pada file share agar klien membaca SID NTFS sebelum diautentikasi.
  - _Rationale EN_: Azure Files does not offer anonymous public access; that setting applies only to Blob containers.
  - _Rationale ID_: Azure Files tidak menyediakan akses publik anonim; pengaturan tersebut hanya ada pada kontainer Blob.

- **Explanation (EN)**: Identity-based authentication for Azure Files evaluates permissions in two stages: first, Azure RBAC at the share or storage account level (e.g., Storage File Data SMB Share Reader/Contributor/Elevated Contributor), and second, Windows NTFS ACLs on directories and files.
- **Explanation (ID)**: Autentikasi berbasis identitas pada Azure Files mengevaluasi dua lapis: pertama peran Azure RBAC tingkat share (misalnya Storage File Data SMB Share Contributor), dan kedua daftar akses NTFS pada folder dan file.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0017 — az_storage | L3 (Analyze / situational_judgment)

- **EN Stem**: A brokerage locks a 5-year time-based WORM immutability policy on an Azure Blob container storing trade confirmations. Two years later, a new regulation mandates 7-year retention for those same blobs. Can the administrator adjust the locked policy?
- **ID Stem**: Sebuah perusahaan pialang mengunci kebijakan imutabilitas WORM berbasis waktu selama 5 tahun pada kontainer Azure Blob penyimpan konfirmasi transaksi. Dua tahun kemudian, regulasi baru mewajibkan retensi 7 tahun untuk blob yang sama. Dapatkah administrator menyesuaikan kebijakan yang sudah terkunci tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Implement and Manage Storage — Immutable Storage (WORM & Legal Hold) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** No; legal requirements beyond 5 years require deleting the container and enabling Blob Soft Delete for 730 days. | **ID:** Tidak; kewajiban di atas 5 tahun mengharuskan penghapusan kontainer dan pengaktifan Blob Soft Delete selama 730 hari.
  - _Rationale EN_: You cannot delete a container holding immutable blobs, and Soft Delete maxes at 365 days and is not WORM compliance.
  - _Rationale ID_: Kontainer berisi blob imutabel tidak bisa dihapus, dan Soft Delete maksimal 365 hari serta bukan kontrol WORM.
- [KEY] `opt_1`: **EN:** Yes; locked time-based WORM policies allow extending retention (up to five times) without shortening. | **ID:** Ya; kebijakan WORM berbasis waktu yang terkunci tetap dapat diperpanjang (hingga lima kali) tanpa dipersingkat.
  - _Rationale EN_: Correct: Azure Immutable Storage permits lengthening a locked time-based policy up to five times while blocking any reduction or early removal.
  - _Rationale ID_: Benar: Azure Immutable Storage membolehkan perpanjangan durasi kebijakan terkunci hingga lima kali, namun melarang pemangkasan atau penghapusan.
- [   ] `opt_2`: **EN:** No; once locked, even extending the retention period is blocked, so all blobs must be copied to a brand-new storage account. | **ID:** Tidak; begitu terkunci, perpanjangan masa retensi pun diblokir sehingga seluruh blob harus disalin ke akun penyimpanan baru.
  - _Rationale EN_: Locked policies block shortening and unlocking, but explicitly support extending the retention period.
  - _Rationale ID_: Kebijakan terkunci hanya melarang pengurangan durasi dan pembukaan kunci, tetapi mendukung perpanjangan durasi.
- [   ] `opt_3`: **EN:** Yes; an account Owner can temporarily unlock the WORM policy via PowerShell, edit the days, and re-lock it. | **ID:** Ya; Owner akun dapat membuka kunci WORM sementara lewat PowerShell, menyunting jumlah hari, lalu menguncinya kembali.
  - _Rationale EN_: Locked WORM policies cannot be unlocked even by subscription Owners or Microsoft Support.
  - _Rationale ID_: Kebijakan WORM yang sudah dikunci tidak dapat dibuka kembali oleh Owner maupun Dukungan Microsoft.

- **Explanation (EN)**: Once a time-based retention policy is locked on a container or blob version, it cannot be unlocked or shortened. However, Azure allows extending the retention interval up to five times (and you can also apply a Legal Hold independently).
- **Explanation (ID)**: Setelah kebijakan retensi berbasis waktu dikunci, durasinya tidak bisa dipersingkat atau dibuka kuncinya. Namun, Azure mengizinkan perpanjangan interval retensi hingga lima kali agar tetap patuh pada aturan yang diperpanjang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0018 — az_storage | L3 (Analyze / situational_judgment)

- **EN Stem**: After changing a Storage Account firewall from public access to "Enabled from selected virtual networks and IP addresses", Azure Site Recovery caching and Azure Monitor metric exports to that account begin failing with 403 errors. Which setting resolves platform service access without reopening public internet access?
- **ID Stem**: Setelah mengubah firewall Storage Account dari akses publik ke "Enabled from selected virtual networks and IP addresses", caching Azure Site Recovery dan ekspor metrik Azure Monitor ke akun tersebut gagal dengan galat 403. Pengaturan mana yang memulihkan akses layanan platform tanpa membuka internet publik?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Implement and Manage Storage — Storage Firewalls & Trusted Services | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable Shared Key Access on the storage account so Azure Monitor uses anonymous HTTP uploads. | **ID:** Nonaktifkan Shared Key Access pada akun penyimpanan agar Azure Monitor memakai unggahan HTTP anonim.
  - _Rationale EN_: Disabling Shared Key Access enforces Entra/SAS discipline; it does not grant network-level firewall passage or anonymous writes.
  - _Rationale ID_: Menonaktifkan Shared Key Access mewajibkan autentikasi Entra, bukan membuka izin jaringan firewall atau unggahan anonim.
- [   ] `opt_1`: **EN:** Attach a Standard Load Balancer in front of the Storage Account and whitelist its frontend public IP. | **ID:** Pasang Standard Load Balancer di depan Storage Account lalu masukkan IP publik frontend ke daftar putih.
  - _Rationale EN_: Azure Storage is a PaaS multi-tenant service and cannot sit behind a customer Standard Load Balancer backend pool.
  - _Rationale ID_: Azure Storage adalah layanan PaaS multi-tenant dan tidak dapat ditempatkan di belakang backend pool Load Balancer.
- [KEY] `opt_2`: **EN:** Enable the Trusted Microsoft Services exception in the storage account firewall settings. | **ID:** Aktifkan pengecualian Trusted Microsoft Services pada pengaturan firewall akun penyimpanan.
  - _Rationale EN_: Correct: Checking Trusted Microsoft Services lets registered Azure platform services (Backup, Site Recovery, Monitor) bypass IP/VNet restrictions securely.
  - _Rationale ID_: Benar: Pengecualian Trusted Microsoft Services mengizinkan layanan platform Azure terdaftar melewati aturan IP/VNet secara aman.
- [   ] `opt_3`: **EN:** Add 0.0.0.0/0 to the storage firewall IP allowlist while keeping Selected Virtual Networks active. | **ID:** Tambahkan 0.0.0.0/0 ke daftar IP yang diizinkan firewall penyimpanan sambil mempertahankan Selected Virtual Networks.
  - _Rationale EN_: Allowing 0.0.0.0/0 effectively reopens the storage firewall to the entire public internet.
  - _Rationale ID_: Memasukkan 0.0.0.0/0 sama saja membuka kembali firewall penyimpanan ke seluruh internet publik.

- **Explanation (EN)**: When a Storage Account restricts network access to selected VNets and IPs, Azure platform services running outside your VNet are blocked unless you check "Allow Azure services on the trusted services list to access this storage account" (or use Resource Instance rules / Private Endpoints where supported).
- **Explanation (ID)**: Saat firewall Storage Account membatasi akses ke VNet dan IP tertentu, layanan platform Azure seperti Site Recovery dan Monitor akan terblokir kecuali opsi pengecualian Trusted Microsoft Services diaktifkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0019 — az_storage | L2 (Apply / quantitative)

- **EN Stem**: A regional office deploys Azure File Sync on a Windows Server holding a 12 TB corporate file share in Azure Files. Cloud Tiering is enabled with a 20% Volume Free Space policy, and daily active hot files consistently total 2.4 TB. What minimum local server volume size is required to retain the entire 2.4 TB hot set locally?
- **ID Stem**: Sebuah kantor cabang menerapkan Azure File Sync pada Windows Server untuk share perusahaan sebesar 12 TB di Azure Files. Cloud Tiering diaktifkan dengan kebijakan Volume Free Space 20%, dan berkas aktif harian (hot files) konsisten sebesar 2,4 TB. Berapa ukuran minimum volume disk lokal agar seluruh 2,4 TB berkas aktif tetap tersimpan lokal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Implement and Manage Storage — Azure File Sync Cloud Tiering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 2.88 TB, calculated by adding 20% directly onto 2.4 TB. | **ID:** 2,88 TB, dihitung dengan menambahkan langsung 20% di atas 2,4 TB.
  - _Rationale EN_: 20% of 2.88 TB is 0.576 TB, leaving only 2.304 TB for hot data—which falls short of 2.4 TB and triggers premature tiering.
  - _Rationale ID_: 20% dari 2,88 TB adalah 0,576 TB, menyisakan hanya 2,304 TB sehingga berkas aktif ikut ter-tiering.
- [   ] `opt_1`: **EN:** 2.4 TB, because Azure File Sync counts tiered stub files toward the 20% free space target. | **ID:** 2,4 TB, karena Azure File Sync menghitung berkas stub hasil tiering sebagai bagian dari target ruang kosong 20%.
  - _Rationale EN_: If the disk is only 2.4 TB, keeping 20% free (0.48 TB) leaves only 1.92 TB for local data.
  - _Rationale ID_: Jika disk hanya 2,4 TB, menyisakan 20% kosong hanya menyisakan 1,92 TB untuk data lokal.
- [   ] `opt_2`: **EN:** 14.4 TB, because Cloud Tiering requires full local parity for the 12 TB Azure share plus 20% overhead. | **ID:** 14,4 TB, karena Cloud Tiering mewajibkan salinan lokal penuh untuk 12 TB share Azure ditambah 20% cadangan.
  - _Rationale EN_: Cloud Tiering’s entire purpose is storing only hot files locally while keeping cold files solely in Azure Files as tiny reparse stubs.
  - _Rationale ID_: Tujuan utama Cloud Tiering adalah menyimpan berkas aktif saja secara lokal sementara berkas dingin berada di cloud.
- [KEY] `opt_3`: **EN:** 3.0 TB, leaving 0.6 TB (20%) free so all 2.4 TB (80%) of hot files stay cached locally. | **ID:** 3,0 TB, menyisakan 0,6 TB (20%) ruang kosong agar seluruh 2,4 TB (80%) berkas aktif tetap tersimpan lokal.
  - _Rationale EN_: Correct: 2.4 TB / (1 − 0.20) = 3.0 TB ensures 20% free space without tiering out active files.
  - _Rationale ID_: Benar: 2,4 TB / (1 − 0,20) = 3,0 TB menjaga 20% ruang kosong tanpa memindahkan berkas aktif ke cloud.

- **Explanation (EN)**: With Cloud Tiering set to 20% Volume Free Space, Azure File Sync keeps at most 80% of the local NTFS volume occupied by cached files. To hold 2.4 TB locally without evicting hot files, divide 2.4 TB by 0.80 = 3.0 TB.
- **Explanation (ID)**: Dengan Volume Free Space 20%, Azure File Sync menjaga maksimal 80% kapasitas volume lokal terisi berkas cache. Untuk menampung 2,4 TB berkas aktif tanpa terhapus lokal, kapasitas disk minimum adalah 2,4 TB / 0,80 = 3,0 TB.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0020 — az_storage | L2 (Apply / conceptual)

- **EN Stem**: An overnight ETL job accidentally overwrites a production Parquet file in Azure Blob Storage with corrupted zero-byte data using the exact same blob name. Which storage protection feature preserves every historical state upon overwrite so engineers can promote the prior clean version?
- **ID Stem**: Sebuah proses ETL malam hari secara tidak sengaja menimpa berkas Parquet produksi di Azure Blob Storage dengan data nol-byte yang rusak memakai nama blob yang sama persis. Fitur perlindungan penyimpanan mana yang menyimpan setiap kondisi historis saat penimpaan agar insinyur dapat memulihkan versi bersih sebelumnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Implement and Manage Storage — Blob Versioning & Point-in-Time Restore | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Blob Versioning, which automatically retains immutable prior versions upon every overwrite or delete. | **ID:** Blob Versioning, yang otomatis menyimpan versi imutabel sebelumnya pada setiap penimpaan atau penghapusan.
  - _Rationale EN_: Correct: Blob Versioning preserves prior object states automatically on every PutBlob/overwrite without requiring manual snapshots.
  - _Rationale ID_: Benar: Blob Versioning menyimpan versi sebelumnya secara otomatis setiap kali blob ditimpa sehingga pemulihan cepat dan aman.
- [   ] `opt_1`: **EN:** Container Soft Delete alone, because it intercepts PutBlob overwrites and splits them into separate soft-deleted containers. | **ID:** Container Soft Delete saja, karena fitur ini mencegat penimpaan PutBlob dan memisahkannya ke kontainer terhapus terpisah.
  - _Rationale EN_: Container Soft Delete only recovers accidentally deleted containers, not individual blob overwrites.
  - _Rationale ID_: Container Soft Delete hanya memulihkan kontainer yang terhapus, bukan penimpaan isi blob.
- [   ] `opt_2`: **EN:** AzCopy --overwrite=false executed after the corruption occurred to roll back the storage account state. | **ID:** Menjalankan AzCopy --overwrite=false setelah kerusakan terjadi untuk mengembalikan kondisi akun penyimpanan.
  - _Rationale EN_: AzCopy --overwrite=false prevents future overwrites during copy operations; it cannot undo an overwrite that already happened.
  - _Rationale ID_: AzCopy --overwrite=false hanya mencegah penimpaan saat penyalinan baru, bukan mengembalikan data yang sudah tertimpa.
- [   ] `opt_3`: **EN:** Storage Account Point-in-Time Restore without Change Feed or Soft Delete enabled. | **ID:** Point-in-Time Restore Storage Account tanpa mengaktifkan Change Feed maupun Soft Delete.
  - _Rationale EN_: Point-in-Time Restore for block blobs specifically requires Blob Soft Delete, Change Feed, and Blob Versioning to be enabled beforehand.
  - _Rationale ID_: Point-in-Time Restore mensyaratkan Soft Delete, Change Feed, dan Blob Versioning diaktifkan sebelumnya.

- **Explanation (EN)**: Blob Versioning automatically retains a read-only version of a blob whenever it is modified, overwritten, or deleted. Restoring the previous clean version simply copies that version ID back as the current version.
- **Explanation (ID)**: Blob Versioning secara otomatis menyimpan versi read-only setiap kali sebuah blob diubah, ditimpa, atau dihapus. Pemulihan cukup menyalin versi bersih sebelumnya menjadi versi aktif saat ini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0021 — az_compute | L1 (Understand / conceptual)

- **EN Stem**: A legacy web application runs on two VMs inside an Availability Set (99.95% SLA). Management now requires protection against an entire datacenter power outage (99.99% SLA via Availability Zones). How must the administrator migrate these existing VMs?
- **ID Stem**: Sebuah aplikasi web lawas berjalan di dua VM dalam satu Availability Set (SLA 99,95%). Manajemen kini menuntut perlindungan terhadap padamnya satu pusat data penuh (SLA 99,99% lewat Availability Zones). Bagaimana administrator harus memigrasikan VM yang sudah ada tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — Availability Zones vs Availability Sets | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Attach a Standard Load Balancer in front of the Availability Set, which automatically upgrades the VM SLA to 99.99%. | **ID:** Pasang Standard Load Balancer di depan Availability Set yang otomatis menaikkan SLA VM menjadi 99,99%.
  - _Rationale EN_: Adding a Standard Load Balancer improves routing resilience, but two VMs in an Availability Set remain in one datacenter at 99.95% SLA.
  - _Rationale ID_: Standard Load Balancer tidak memindahkan VM ke zona terpisah sehingga SLA tetap pada tingkat Availability Set (99,95%).
- [KEY] `opt_1`: **EN:** Snapshot the disks, delete the old VMs, and redeploy new VMs pinned to separate Availability Zones. | **ID:** Ambil snapshot disk, hapus VM lama, lalu deploy ulang VM baru ke Availability Zone yang berbeda-beda.
  - _Rationale EN_: Correct: Availability Sets and Availability Zones cannot be swapped in-place on an existing VM; zone pinning occurs only at VM creation.
  - _Rationale ID_: Benar: Availability Set tidak dapat diubah di tempat menjadi Availability Zone; penempatan zona hanya ditentukan saat pembuatan VM baru.
- [   ] `opt_2`: **EN:** Deallocate both VMs, change the Availability property in the portal to Zone 1 and Zone 2, and restart them. | **ID:** Dealokasi kedua VM, ubah properti Availability di portal menjadi Zone 1 dan Zone 2, lalu nyalakan kembali.
  - _Rationale EN_: Azure does not allow changing a VM’s Availability Set or Availability Zone assignment after creation, even when deallocated.
  - _Rationale ID_: Azure tidak mengizinkan perubahan Availability Set maupun Availability Zone setelah VM dibuat, meskipun dalam status deallocated.
- [   ] `opt_3`: **EN:** Increase Fault Domains on the existing Availability Set from 2 to 3 so Azure spreads the VMs across three Availability Zones. | **ID:** Naikkan jumlah Fault Domain pada Availability Set yang ada dari 2 menjadi 3 agar Azure menyebar VM ke tiga Availability Zone.
  - _Rationale EN_: Fault Domains isolate racks within a single datacenter cluster and never span separate Availability Zones.
  - _Rationale ID_: Fault Domain hanya memisahkan rak di dalam satu pusat data dan tidak pernah menjangkau lintas Availability Zone.

- **Explanation (EN)**: An Azure VM’s Availability Set or Availability Zone assignment is immutable after deployment. Upgrading from an Availability Set (99.95% SLA across Fault/Update Domains) to Availability Zones (99.99% SLA across physically separate datacenters) requires recreating the VMs from snapshots or managed disks in distinct zones.
- **Explanation (ID)**: Penetapan Availability Set atau Availability Zone bersifat tetap setelah VM dibuat. Meningkatkan perlindungan dari Availability Set (SLA 99,95%) ke Availability Zones (SLA 99,99% lintas pusat data terpisah) mengharuskan pembuatan ulang VM dari snapshot atau disk terkelola di zona berbeda.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0022 — az_compute | L3 (Analyze / quantitative)

- **EN Stem**: An application routes traffic through an Azure Standard Load Balancer (99.99% SLA) to two single-instance web VMs in separate Availability Zones (each individual VM has a 99.9% Premium SSD SLA, operating in active-active failover), backed serially by an Azure SQL Database (99.99% SLA). Based on these stated component SLAs, what is the approximate composite availability?
- **ID Stem**: Sebuah aplikasi mengarahkan trafik melalui Azure Standard Load Balancer (SLA 99,99%) ke dua VM web tunggal di Availability Zone terpisah (tiap VM memiliki SLA Premium SSD 99,9% secara aktif-aktif), lalu terhubung secara seri ke Azure SQL Database (SLA 99,99%). Berdasarkan angka SLA komponen tersebut, berapa ketersediaan kompositnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — Composite SLA Design | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 99.99%, because the composite SLA always equals the highest SLA among all participating Azure services. | **ID:** 99,99%, karena SLA komposit selalu sama dengan SLA tertinggi di antara seluruh layanan Azure yang terlibat.
  - _Rationale EN_: Serial dependencies reduce overall composite availability below any single 99.99% component.
  - _Rationale ID_: Ketergantungan seri menurunkan ketersediaan gabungan di bawah angka komponen tunggal 99,99%.
- [   ] `opt_1`: **EN:** 99.90%, because the composite SLA of a multi-tier system equals the lowest individual VM SLA. | **ID:** 99,90%, karena SLA komposit sistem berlapis sama dengan SLA VM tunggal terendah.
  - _Rationale EN_: Redundant VMs raise the web tier from 99.9% to 99.9999%, while serial LB and SQL dependencies govern the final ~99.98% result.
  - _Rationale ID_: Redundansi dua VM menaikkan tier web menjadi 99,9999%, sementara ketergantungan seri LB dan SQL menentukan angka ~99,98%.
- [KEY] `opt_2`: **EN:** Approximately 99.98% (0.9999 × 0.999999 × 0.9999). | **ID:** Sekitar 99,98% (0,9999 × 0,999999 × 0,9999).
  - _Rationale EN_: Correct: Parallel web VMs yield 99.9999%, and multiplying serially by the Load Balancer (99.99%) and SQL DB (99.99%) gives ~99.98%.
  - _Rationale ID_: Benar: Dua VM paralel menghasilkan 99,9999%, dan perkalian seri dengan Load Balancer (99,99%) serta SQL DB (99,99%) menghasilkan ~99,98%.
- [   ] `opt_3`: **EN:** 99.79%, obtained by multiplying 0.9999 × 0.999 × 0.9999 as if only one VM existed. | **ID:** 99,79%, diperoleh dengan mengalikan 0,9999 × 0,999 × 0,9999 seolah hanya ada satu VM.
  - _Rationale EN_: Treating the two parallel active-active VMs as a single 99.9% serial dependency ignores the parallel redundancy gain.
  - _Rationale ID_: Memperlakukan dua VM aktif-aktif paralel sebagai satu titik seri 99,9% mengabaikan manfaat redundansi paralel.

- **Explanation (EN)**: Parallel active-active components improve availability via 1 − (1 − p)², turning two 99.9% VMs into 99.9999%. Multiplying the serial chain—Load Balancer (0.9999) × Web Pair (0.999999) × SQL DB (0.9999)—yields ~0.999799, or 99.98%.
- **Explanation (ID)**: Komponen paralel aktif-aktif meningkatkan ketersediaan menjadi 1 − (1 − p)², sehingga dua VM 99,9% menjadi 99,9999%. Mengalikan rantai seri LB (0,9999) × Web (0,999999) × SQL DB (0,9999) menghasilkan ~99,98%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0023 — az_compute | L3 (Analyze / analytical)

- **EN Stem**: Database administrators notice elevated transaction commit latency on a SQL Server running on an E-series Azure VM with Premium SSDs. Inspection reveals both the SQL data disk and the SQL transaction log disk are set to ReadWrite host caching. Which caching adjustment aligns with Azure best practices?
- **ID Stem**: Administrator basis data melihat latensi commit transaksi yang tinggi pada SQL Server di Azure VM seri E berpenyimpanan Premium SSD. Pemeriksaan menunjukkan disk data SQL dan disk log transaksi SQL sama-sama diatur memakai host caching ReadWrite. Penyesuaian caching mana yang sesuai praktik terbaik Azure?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — Managed Disk Caching & Performance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep ReadWrite on the transaction log disk and switch the SQL data disk to None to protect durability. | **ID:** Pertahankan ReadWrite pada disk log transaksi dan ubah disk data SQL ke None demi menjaga keawetan data.
  - _Rationale EN_: ReadWrite caching is explicitly discouraged for SQL data/log disks because sudden VM host crashes risk write-order consistency.
  - _Rationale ID_: Caching ReadWrite tidak disarankan untuk data maupun log SQL karena berisiko saat terjadi crash host VM.
- [   ] `opt_1`: **EN:** Migrate the transaction log to an Ultra Disk with ReadWrite host caching enabled. | **ID:** Migrasikan log transaksi ke Ultra Disk dengan host caching ReadWrite diaktifkan.
  - _Rationale EN_: Ultra Disks do not support host caching (only None is valid), making ReadWrite unavailable on Ultra Disk.
  - _Rationale ID_: Ultra Disk tidak mendukung host caching (hanya opsi None yang tersedia).
- [   ] `opt_2`: **EN:** Enable ReadOnly caching on both disks and move TempDB onto Standard HDD. | **ID:** Aktifkan caching ReadOnly pada kedua disk dan pindahkan TempDB ke Standard HDD.
  - _Rationale EN_: Transaction logs do not benefit from ReadOnly caching, and moving TempDB to Standard HDD severely degrades query performance.
  - _Rationale ID_: Log transaksi tidak terbantu oleh ReadOnly caching, dan Standard HDD memperlambat TempDB secara drastis.
- [KEY] `opt_3`: **EN:** Set host caching to ReadOnly on the SQL data disk and None on the SQL transaction log disk. | **ID:** Atur host caching ke ReadOnly pada disk data SQL dan None pada disk log transaksi SQL.
  - _Rationale EN_: Correct: ReadOnly accelerates random SQL data reads via local VM SSD cache safely, whereas write-heavy sequential transaction logs should bypass host caching (None).
  - _Rationale ID_: Benar: ReadOnly mempercepat pembacaan data acak secara aman, sementara log transaksi yang penuh penulisan sekuensial harus memakai None.

- **Explanation (EN)**: For SQL Server on Azure VMs using Premium SSD, Microsoft recommends ReadOnly host caching for data file disks (leveraging local ephemeral SSD reads) and None for transaction log disks (direct sequential writes). ReadWrite caching should not be used for SQL Server data or logs.
- **Explanation (ID)**: Untuk SQL Server di Azure VM dengan Premium SSD, Microsoft menganjurkan host caching ReadOnly pada disk data dan None pada disk log transaksi. Mode ReadWrite tidak boleh dipakai pada data maupun log SQL.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0024 — az_compute | L2 (Apply / quantitative)

- **EN Stem**: An engineer stripes 4 Premium SSD P30 disks (each rated at 5,000 IOPS and 200 MB/s) in a storage pool with host caching set to None, attached to a VM SKU whose maximum uncached disk limit is 25,600 IOPS and 384 MB/s. What maximum sustained read/write throughput can this VM achieve?
- **ID Stem**: Seorang insinyur menggabungkan (stripe) 4 disk Premium SSD P30 (masing-masing berkapasitas 5.000 IOPS dan 200 MB/s) dengan host caching None, yang dipasang ke SKU VM dengan batas maksimum disk tanpa cache sebesar 25.600 IOPS dan 384 MB/s. Berapa throughput baca/tulis berkelanjutan maksimum yang dapat dicapai VM tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — VM & Disk IOPS/Throughput Limits | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 384 MB/s, because the VM uncached disk throughput limit caps the 800 MB/s disk pool. | **ID:** 384 MB/s, karena batas throughput disk tanpa cache milik VM menahan total 800 MB/s dari pool disk.
  - _Rationale EN_: Correct: min(4 × 200 MB/s = 800 MB/s, VM cap 384 MB/s) = 384 MB/s; VM SKU caps apply before aggregate disk speed.
  - _Rationale ID_: Benar: min(800 MB/s, batas VM 384 MB/s) = 384 MB/s; batas SKU VM menjadi penyempit sebelum kapasitas gabungan disk.
- [   ] `opt_1`: **EN:** 800 MB/s, because striping four P30 disks bypasses per-VM I/O caps via multipath storage. | **ID:** 800 MB/s, karena menggabungkan empat disk P30 melewati batas I/O per VM melalui jalur penyimpanan ganda.
  - _Rationale EN_: Striping scales across disk limits, never beyond the parent VM SKU’s uncached throughput limit.
  - _Rationale ID_: Striping hanya menjumlahkan kapasitas antar-disk dan tidak pernah melampaui batas throughput SKU VM induknya.
- [   ] `opt_2`: **EN:** 200 MB/s, because Azure allows only one P30 disk to perform active I/O at a time inside a pool. | **ID:** 200 MB/s, karena Azure hanya mengizinkan satu disk P30 melakukan I/O aktif pada satu waktu dalam sebuah pool.
  - _Rationale EN_: Striping distributes blocks across all four P30 disks concurrently up to the VM ceiling (384 MB/s), not 200 MB/s.
  - _Rationale ID_: Striping mendistribusikan blok ke keempat disk secara bersamaan hingga batas VM (384 MB/s), bukan terbatas 200 MB/s.
- [   ] `opt_3`: **EN:** 584 MB/s, representing the average of the 800 MB/s disk pool and the 384 MB/s VM ceiling. | **ID:** 584 MB/s, yang merupakan rata-rata antara kapasitas pool 800 MB/s dan batas VM 384 MB/s.
  - _Rationale EN_: Throughput bottlenecks obey the minimum of disk and VM limits, never their arithmetic mean.
  - _Rationale ID_: Penyempitan throughput mengikuti nilai terkecil antara batas disk dan VM, bukan nilai rata-rata keduanya.

- **Explanation (EN)**: When sizing Azure VM storage, total sustained performance is capped by whichever is lower: the sum of attached disk capacities (4 × 200 = 800 MB/s) or the VM SKU uncached disk limit (384 MB/s). To unlock 800 MB/s, you must resize to a larger VM SKU.
- **Explanation (ID)**: Saat merancang kapasitas disk Azure VM, performa aktual dibatasi oleh nilai terendah antara total kapasitas disk (4 × 200 = 800 MB/s) dan batas throughput disk tanpa cache SKU VM (384 MB/s). Membuka 800 MB/s membutuhkan ukuran VM yang lebih besar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0025 — az_compute | L4 (Evaluate / situational_judgment)

- **EN Stem**: An architecture team plans a Virtual Machine Scale Set that must combine standard pay-as-you-go VMs for baseline capacity with Spot VMs for burst compute, while allowing engineers to manage individual NICs and disks via standard VM APIs. Which VMSS orchestration mode supports this?
- **ID Stem**: Tim arsitektur merencanakan Virtual Machine Scale Set yang harus menggabungkan VM pay-as-you-go standar untuk kapasitas dasar dengan VM Spot untuk lonjakan komputasi, sekaligus mengizinkan pengelolaan NIC dan disk individu lewat API VM standar. Mode orkestrasi VMSS mana yang mendukung hal ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — VMSS Flexible vs Uniform Orchestration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Uniform mode with Scale-in Policy set to NewestVM because that enables mixing multiple VM sizes. | **ID:** Mode Uniform dengan Scale-in Policy diatur ke NewestVM karena opsi tersebut mengizinkan pencampuran ukuran VM.
  - _Rationale EN_: Scale-in Policy (Default, NewestVM, OldestVM) only chooses which instances terminate during scale-in, not SKU mixing.
  - _Rationale ID_: Scale-in Policy hanya menentukan urutan instans yang dihapus saat menyusut, bukan mengizinkan pencampuran ukuran VM.
- [KEY] `opt_1`: **EN:** Flexible orchestration, supporting zone autoscale, individual VM APIs, and mixed Spot/on-demand SKUs. | **ID:** Mode Flexible, yang mendukung autoscale lintas zona, API VM individu, serta campuran SKU Spot dan reguler.
  - _Rationale EN_: Correct: Flexible orchestration exposes standard Microsoft.Compute/virtualMachines resources and supports mixing Spot and regular VMs.
  - _Rationale ID_: Benar: Mode Flexible mengekspos resource VM standar serta mendukung perpaduan VM Spot dan VM reguler dalam satu scale set.
- [   ] `opt_2`: **EN:** Uniform orchestration mode, because only Uniform mode supports Azure Autoscale metrics and zone balancing. | **ID:** Mode orkestrasi Uniform, karena hanya mode Uniform yang mendukung metrik Azure Autoscale dan penyeimbangan zona.
  - _Rationale EN_: Flexible mode also supports Azure Autoscale and zone-balancing, whereas Uniform relies on identical VMSS VM models and cannot mix standalone VMs easily.
  - _Rationale ID_: Mode Flexible juga mendukung Azure Autoscale dan zone balancing, sementara Uniform mengikat seluruh node ke satu model identik.
- [   ] `opt_3`: **EN:** Classic Availability Set mode with an unmanaged storage pool for Spot instance eviction. | **ID:** Mode Availability Set klasik dengan pool penyimpanan tidak terkelola untuk menangani eviksi instance Spot.
  - _Rationale EN_: Availability Sets do not provide elastic autoscaling and unmanaged disks are deprecated/legacy.
  - _Rationale ID_: Availability Set tidak memiliki fitur autoscaling elastis, dan unmanaged disk merupakan model usang.

- **Explanation (EN)**: VMSS Flexible orchestration is Microsoft’s recommended default for new workloads: it allows managing each instance as a standard Azure VM, mixing Spot and standard capacities or SKUs, and scaling automatically across Availability Zones.
- **Explanation (ID)**: Mode orkestrasi Flexible pada VMSS adalah standar yang direkomendasikan karena memungkinkan pengelolaan setiap instans memakai API VM standar, memadukan kapasitas Spot dan reguler, serta penskalaan otomatis lintas Availability Zone.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0026 — az_compute | L2 (Apply / situational_judgment)

- **EN Stem**: An administrator attempts to resize a running Standard_D4s_v3 VM to Standard_E8s_v5 while it remains online, but Azure rejects the operation stating the requested size is unavailable on the current hardware cluster. What resolves this resize failure?
- **ID Stem**: Seorang administrator mencoba mengubah ukuran VM Standard_D4s_v3 yang sedang menyala ke Standard_E8s_v5 secara langsung, tetapi Azure menolak dengan pesan ukuran tidak tersedia pada kluster perangkat keras saat ini. Langkah apa yang mengatasi kegagalan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — Resizing Virtual Machines | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Convert the OS disk from Premium SSD to Standard HDD because E-series v5 VMs do not support Premium SSD. | **ID:** Ubah disk OS dari Premium SSD ke Standard HDD karena VM seri E v5 tidak mendukung Premium SSD.
  - _Rationale EN_: The "s" in E8s_v5 specifically denotes Premium SSD support; disk type is not the blocker.
  - _Rationale ID_: Huruf "s" pada E8s_v5 justru menandakan dukungan penuh terhadap Premium SSD.
- [   ] `opt_1`: **EN:** Detach all network interfaces from the running VM before submitting the resize request. | **ID:** Lepaskan semua kartu jaringan (NIC) dari VM yang sedang berjalan sebelum mengajukan perubahan ukuran.
  - _Rationale EN_: A VM must retain at least one primary NIC and detaching the sole NIC fails; deallocation is required to change hardware clusters.
  - _Rationale ID_: VM wajib memiliki minimal satu NIC utama; perubahan kluster fisik hanya bisa dilakukan melalui proses deallocate.
- [KEY] `opt_2`: **EN:** Stop (deallocate) the VM first so Azure can allocate it onto a hardware cluster offering E8s_v5. | **ID:** Lakukan Stop (deallocate) pada VM lebih dulu agar Azure memindahkannya ke kluster pendukung E8s_v5.
  - _Rationale EN_: Correct: Resizing across hardware generations or unavailable clusters requires deallocating the VM first, which also frees non-static dynamic public IPs if any.
  - _Rationale ID_: Benar: Mengubah ukuran lintas keluarga perangkat keras yang tidak tersedia di kluster asal mewajibkan VM di-deallocate terlebih dahulu.
- [   ] `opt_3`: **EN:** Stop the guest OS from inside Windows/Linux without clicking Stop in the Azure portal, preserving the dynamic IP. | **ID:** Matikan OS tamu dari dalam Windows/Linux tanpa menekan Stop di portal Azure agar IP dinamis tetap aman.
  - _Rationale EN_: An OS-level shutdown leaves the VM in "Stopped" (still allocated to the same hardware cluster), which still blocks cross-cluster resizing.
  - _Rationale ID_: Shutdown dari dalam OS membuat status VM tetap teralokasi di kluster fisik yang sama sehingga tetap gagal berganti kluster.

- **Explanation (EN)**: When a target VM SKU is unavailable on the VM’s current physical hardware cluster, you must Stop (Deallocate) the VM. Deallocation releases the underlying compute hardware reservation so Azure can start the resized VM on a compatible hardware cluster.
- **Explanation (ID)**: Jika ukuran VM tujuan tidak tersedia pada kluster fisik yang sedang ditempati, Anda harus melakukan Stop (Deallocate) pada VM. Proses deallocate melepaskan reservasi perangkat keras saat ini sehingga Azure dapat menempatkan VM baru di kluster yang kompatibel.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0027 — az_compute | L3 (Analyze / short_case)

- **EN Stem**: After swapping a staging deployment slot into production on an Azure App Service, the live production app begins writing orders to the staging database. Which setting behavior caused this issue, and how do you prevent it on future swaps?
- **ID Stem**: Setelah menukar (swap) deployment slot staging ke produksi pada Azure App Service, aplikasi produksi langsung menulis pesanan ke basis data staging. Perilaku pengaturan mana yang menyebabkan hal ini, dan bagaimana mencegahnya pada swap berikutnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — App Service Deployment Slots | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Always Restart the production slot after a swap so Azure reloads the original production connection string from Key Vault. | **ID:** Selalu lakukan Restart slot produksi setelah swap agar Azure memuat ulang string koneksi produksi asli dari Key Vault.
  - _Rationale EN_: Restarting does not revert swapped slot settings; the staging setting has already overwritten production.
  - _Rationale ID_: Restart tidak mengembalikan pengaturan yang sudah telanjur tertukar saat swap.
- [   ] `opt_1`: **EN:** Disable Auto-Swap on the staging slot because Auto-Swap forces staging environment variables onto production. | **ID:** Nonaktifkan Auto-Swap pada slot staging karena Auto-Swap memaksa variabel lingkungan staging menimpa produksi.
  - _Rationale EN_: Manual swaps and Auto-Swap behave identically with respect to slot settings; only marking settings as slot-sticky prevents migration.
  - _Rationale ID_: Swap manual dan Auto-Swap memperlakukan variabel secara sama; hanya penandaan slot-sticky yang menahannya.
- [   ] `opt_2`: **EN:** Upgrade from Standard S1 to Premium v3 because Standard tier slots lack isolated configuration storage. | **ID:** Tingkatkan paket dari Standard S1 ke Premium v3 karena slot paket Standard tidak memiliki penyimpanan konfigurasi terisolasi.
  - _Rationale EN_: Both Standard and Premium tiers support deployment slot settings; tier upgrade does not change non-sticky swapping behavior.
  - _Rationale ID_: Baik paket Standard maupun Premium mendukung deployment slot setting; peningkatan paket tidak otomatis membuat pengaturan menjadi sticky.
- [KEY] `opt_3`: **EN:** Non-sticky app settings swap with code; mark connection strings as Deployment slot settings on both slots. | **ID:** Pengaturan non-sticky ikut berpindah saat swap; tandai string koneksi sebagai Deployment slot setting di kedua slot.
  - _Rationale EN_: Correct: Slot-specific ("sticky") settings stay anchored to the staging or production slot rather than migrating with the code.
  - _Rationale ID_: Benar: Pengaturan bertanda "Deployment slot setting" tetap menempel di slot masing-masing dan tidak ikut tertukar bersama kode.

- **Explanation (EN)**: During an App Service slot swap, non-sticky App Settings and Connection Strings follow the swapped content into production. Checking "Deployment slot setting" pins a value permanently to that specific slot so staging stays pointed at staging DB and production stays on production DB.
- **Explanation (ID)**: Saat swap slot App Service, App Settings dan Connection Strings standar ikut terbawa ke produksi. Mengaktifkan opsi "Deployment slot setting" membuat konfigurasi tetap melekat pada slotnya masing-masing sehingga koneksi basis data tidak tertukar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0028 — az_compute | L2 (Apply / conceptual)

- **EN Stem**: An Azure App Service web app must initiate outbound queries to an internal SQL Server inside a peered VNet AND accept inbound HTTPS requests exclusively from corporate VNet clients (blocking all public internet traffic). Which pairing of App Service networking features is required?
- **ID Stem**: Sebuah aplikasi web Azure App Service harus melakukan kueri keluar (outbound) ke SQL Server internal di VNet ter-peer SEKALIGUS hanya menerima permintaan HTTPS masuk (inbound) dari klien VNet perusahaan tanpa trafik internet publik. Pasangan fitur jaringan App Service mana yang diperlukan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — App Service VNet Integration & Private Endpoints | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Regional VNet Integration for outbound access to the peered VNet, paired with a Private Endpoint for private inbound connectivity. | **ID:** Regional VNet Integration untuk akses keluar ke VNet ter-peer, dipasangkan dengan Private Endpoint untuk konektivitas masuk privat.
  - _Rationale EN_: Correct: VNet Integration is strictly outbound from App Service; Private Endpoint handles private inbound traffic and disables public access.
  - _Rationale ID_: Benar: VNet Integration hanya menangani jalur keluar dari App Service, sedangkan Private Endpoint menangani trafik masuk privat.
- [   ] `opt_1`: **EN:** Regional VNet Integration alone, because integrating a delegated subnet automatically blocks public inbound HTTPS and handles both directions. | **ID:** Regional VNet Integration saja, karena mengintegrasikan subnet terdelegasi otomatis memblokir HTTPS publik masuk dan menangani dua arah.
  - _Rationale EN_: VNet Integration only governs outbound traffic from the web app; it does not give the app a private inbound IP or disable the public endpoint.
  - _Rationale ID_: VNet Integration hanya mengatur trafik keluar dari web app dan tidak memberi IP privat masuk maupun menutup akses publik.
- [   ] `opt_2`: **EN:** A Private Endpoint alone, because attaching a Private Endpoint routes all App Service outbound SQL traffic back through that subnet. | **ID:** Private Endpoint saja, karena memasang Private Endpoint otomatis mengarahkan seluruh trafik SQL keluar App Service melewati subnet tersebut.
  - _Rationale EN_: Private Endpoints only handle inbound traffic into the App Service; outbound calls still require Regional VNet Integration.
  - _Rationale ID_: Private Endpoint hanya menerima trafik masuk ke App Service dan tidak mengarahkan panggilan keluar aplikasi ke VNet.
- [   ] `opt_3`: **EN:** Service Endpoints on the App Service subnet combined with Hybrid Connections on the public IP. | **ID:** Service Endpoint pada subnet App Service digabungkan dengan Hybrid Connections pada IP publik.
  - _Rationale EN_: Service Endpoints connect VNet VMs to Azure PaaS services; they do not provide inbound private IPs for App Service or outbound VNet SQL reachability.
  - _Rationale ID_: Service Endpoint menghubungkan VM VNet ke layanan PaaS, bukan memberi IP privat masuk untuk App Service.

- **Explanation (EN)**: App Service networking separates directions: Regional VNet Integration lets the app make outbound requests into your VNet (and peered VNets/VPNs), whereas a Private Endpoint assigns a private IP inside your VNet for inbound client traffic while blocking public internet requests.
- **Explanation (ID)**: Jaringan App Service memisahkan arah lalu lintas: Regional VNet Integration melayani koneksi keluar aplikasi menuju VNet, sedangkan Private Endpoint menyediakan IP privat di VNet untuk lalu lintas masuk sekaligus menutup akses publik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0029 — az_compute | L2 (Apply / conceptual)

- **EN Stem**: A DevOps engineer deploys a nightly ETL batch container paired with a log-shipper sidecar inside a single Azure Container Instances (ACI) container group. After the ETL finishes with exit code 0, ACI keeps restarting the job endlessly. How should the ACI deployment be configured?
- **ID Stem**: Seorang DevOps engineer men-deploy kontainer batch ETL malam hari bersama sidecar pengirim log dalam satu container group Azure Container Instances (ACI). Setelah ETL selesai dengan kode keluar 0, ACI terus me-restart pekerjaan tersebut tanpa henti. Bagaimana konfigurasi ACI seharusnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — Azure Container Instances (ACI) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Configure an App Service Health Check probe on port 80 so ACI marks exit code 0 as healthy termination. | **ID:** Konfigurasikan probe Health Check App Service di port 80 agar ACI menandai kode keluar 0 sebagai penghentian sehat.
  - _Rationale EN_: App Service Health Check probes do not apply to ACI container group restart policies.
  - _Rationale ID_: Probe Health Check App Service tidak mengatur kebijakan restart pada container group ACI.
- [KEY] `opt_1`: **EN:** Set restartPolicy to OnFailure (or Never) and let the sidecar reach the ETL container over localhost. | **ID:** Atur restartPolicy ke OnFailure (atau Never) lalu arahkan sidecar ke kontainer ETL via localhost.
  - _Rationale EN_: Correct: ACI defaults to restartPolicy=Always for web apps; batch jobs require OnFailure/Never, and co-located containers in a group share the localhost network namespace.
  - _Rationale ID_: Benar: Nilai bawaan ACI adalah Always; tugas batch membutuhkan OnFailure/Never, dan kontainer satu grup berbagi jaringan localhost.
- [   ] `opt_2`: **EN:** Keep restartPolicy set to Always and bind an Azure Internal Load Balancer between the two containers in the same group. | **ID:** Pertahankan restartPolicy pada Always dan pasang Azure Internal Load Balancer di antara kedua kontainer dalam grup yang sama.
  - _Rationale EN_: Always restarts exited batch jobs even on exit code 0, and containers in the same ACI group cannot sit behind separate Load Balancer NICs.
  - _Rationale ID_: Opsi Always tetap mengulang tugas yang sudah selesai normal, dan kontainer dalam satu grup berbagi satu IP jaringan.
- [   ] `opt_3`: **EN:** Place each container in a separate ACI container group with restartPolicy set to Always and link them via VNet peering. | **ID:** Tempatkan tiap kontainer pada container group ACI terpisah dengan restartPolicy Always lalu hubungkan lewat VNet peering.
  - _Rationale EN_: Separating them breaks shared localhost/volume semantics and restartPolicy=Always still causes infinite reruns after exit 0.
  - _Rationale ID_: Memisahkan grup menghilangkan akses localhost/volume bersama dan restartPolicy Always tetap menyebabkan pengulangan tanpa henti.

- **Explanation (EN)**: By default, ACI uses restartPolicy: Always, designed for long-running services. For run-to-completion batch jobs, set OnFailure or Never. All containers inside a single ACI container group share the same host lifecycle, storage volumes, and localhost IP address.
- **Explanation (ID)**: Secara bawaan, ACI memakai restartPolicy: Always untuk layanan terus-menerus. Pekerjaan batch yang harus berhenti setelah selesai wajib memakai OnFailure atau Never, dan kontainer dalam satu grup berbagi jaringan localhost.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0030 — az_compute | L4 (Evaluate / analytical)

- **EN Stem**: A platform team deploys an AKS cluster into a constrained /24 corporate VNet subnet (251 usable IPs) that must scale to 3,500 pods while isolating CoreDNS and metrics-server from noisy batch-job pods. Which AKS network and node-pool design meets both constraints?
- **ID Stem**: Tim platform men-deploy kluster AKS pada subnet VNet perusahaan yang sempit berukuran /24 (251 IP tersedia) tetapi harus mampu menskalakan hingga 3.500 pod sekaligus mengisolasi CoreDNS dan metrics-server dari pod batch yang padat. Desain jaringan dan node pool AKS mana yang memenuhi kedua batasan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — AKS Networking & Node Pools | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deploy every workload onto a User node pool and delete the System node pool to conserve VNet addresses. | **ID:** Deploy seluruh beban kerja ke User node pool lalu hapus System node pool untuk menghemat alamat VNet.
  - _Rationale EN_: AKS requires at least one System node pool; you cannot delete the sole System pool.
  - _Rationale ID_: AKS mewajibkan minimal satu System node pool dan tidak mengizinkan penghapusan satu-satunya System pool.
- [   ] `opt_1`: **EN:** Attach an Azure Bastion subnet inside the AKS pod CIDR so pods share the Bastion public IP for cluster routing. | **ID:** Pasang AzureBastionSubnet di dalam CIDR pod AKS agar pod berbagi IP publik Bastion untuk perutean kluster.
  - _Rationale EN_: AzureBastionSubnet is dedicated solely to Azure Bastion appliances and cannot host AKS pods.
  - _Rationale ID_: AzureBastionSubnet hanya boleh dipakai oleh layanan Azure Bastion dan tidak bisa menampung pod AKS.
- [KEY] `opt_2`: **EN:** Deploy Azure CNI Overlay for pod CIDRs alongside separate System and User node pools. | **ID:** Gunakan Azure CNI Overlay untuk CIDR pod bersama System dan User node pool yang terpisah.
  - _Rationale EN_: Correct: Azure CNI Overlay allocates pod IPs from a private overlay CIDR (consuming VNet IPs only for nodes), and dedicated System vs User pools isolate critical kube-system pods.
  - _Rationale ID_: Benar: Azure CNI Overlay memberi IP pod dari CIDR overlay privat (hanya node yang memakai IP VNet), dan pemisahan System vs User pool menjaga stabilitas pod inti.
- [   ] `opt_3`: **EN:** Use standard Azure CNI (non-Overlay) with 30 pods per node inside a single System node pool. | **ID:** Gunakan Azure CNI standar (non-Overlay) berkapasitas 30 pod per node dalam satu System node pool tunggal.
  - _Rationale EN_: Standard Azure CNI reserves a VNet IP for every pod (3,500 + node IPs), which completely exhausts a /24 subnet.
  - _Rationale ID_: Azure CNI standar menyita IP VNet untuk setiap pod (3.500+ IP), yang langsung menghabiskan kapasitas subnet /24.

- **Explanation (EN)**: In constrained VNets, Azure CNI Overlay avoids IP exhaustion by assigning VNet IPs only to AKS nodes while allocating pod IPs from a separate overlay CIDR. Keeping a dedicated System pool (with CriticalAddonsOnly taint if desired) and User pools isolates system pods from app bursts.
- **Explanation (ID)**: Pada VNet berkapasitas terbatas, Azure CNI Overlay hanya memakai IP VNet untuk node sementara pod memakai CIDR overlay terpisah. Memisahkan System node pool dan User node pool menjaga komponen inti Kubernetes tetap stabil saat aplikasi melonjak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0031 — az_compute | L2 (Apply / situational_judgment)

- **EN Stem**: An administrator accidentally applies an NSG rule that blocks inbound SSH (port 22) and Bastion connectivity to a production Linux VM. Without modifying the NSG first, which Azure compute feature allows executing a quick diagnostic and firewall check directly on the guest OS?
- **ID Stem**: Seorang administrator tidak sengaja menerapkan aturan NSG yang memblokir SSH masuk (port 22) maupun koneksi Bastion ke VM Linux produksi. Tanpa mengubah NSG terlebih dahulu, fitur komputasi Azure mana yang memungkinkan eksekusi pemeriksaan diagnostik langsung di dalam OS tamu?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — VM Extensions & Run Command | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** cloud-init user data edited in the VM blade, because cloud-init re-runs on every VM reboot. | **ID:** Data pengguna cloud-init yang disunting di menu VM, karena cloud-init selalu berjalan ulang setiap kali VM di-restart.
  - _Rationale EN_: cloud-init executes only during initial VM provisioning and cannot be injected later on an already-running VM.
  - _Rationale ID_: cloud-init hanya dijalankan saat provisi awal VM dan tidak dapat disuntikkan ulang pada VM yang sudah jadi.
- [   ] `opt_1`: **EN:** Serial Console disabled mode paired with Boot Diagnostics screenshots alone. | **ID:** Mode nonaktif Serial Console yang hanya dipasangkan dengan tangkapan layar Boot Diagnostics.
  - _Rationale EN_: Boot Diagnostics screenshots are read-only images and cannot execute commands on the OS.
  - _Rationale ID_: Tangkapan layar Boot Diagnostics hanya menampilkan gambar layar statis dan tidak dapat mengeksekusi perintah.
- [   ] `opt_2`: **EN:** Azure Desired State Configuration (DSC) pull server deployed inside the blocked subnet. | **ID:** Server pull Azure Desired State Configuration (DSC) yang di-deploy di dalam subnet yang terblokir.
  - _Rationale EN_: Deploying a pull server is heavy infrastructure setup and unneeded for an immediate ad-hoc command via VM Agent.
  - _Rationale ID_: Membangun server pull DSC tidak efisien untuk eksekusi perintah darurat seketika yang sudah ditangani Run Command.
- [KEY] `opt_3`: **EN:** Azure VM Run Command, executing scripts via the VM Agent without open inbound ports. | **ID:** Azure VM Run Command, menjalankan skrip melalui VM Agent tanpa membuka port masuk.
  - _Rationale EN_: Correct: Run Command communicates through the VM Agent outbound channel and executes ad-hoc scripts even when SSH/RDP is blocked.
  - _Rationale ID_: Benar: Run Command bekerja melalui VM Agent lewat bidang kontrol Azure sehingga dapat berjalan meski SSH/RDP terblokir.

- **Explanation (EN)**: Azure VM Run Command uses the Azure VM Agent to execute PowerShell or shell scripts inside the guest OS through the ARM control plane, requiring no open inbound SSH/RDP ports or Bastion access.
- **Explanation (ID)**: Azure VM Run Command memanfaatkan Azure VM Agent untuk menjalankan skrip shell atau PowerShell langsung di dalam OS tamu melalui bidang kontrol ARM tanpa memerlukan port SSH/RDP masuk yang terbuka.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0032 — az_compute | L1 (Understand / conceptual)

- **EN Stem**: A DevOps team evaluates Ephemeral OS disks for stateless Azure VMSS build agents to eliminate managed OS disk storage charges and speed up node reimaging. Which operational limitation must the team accept when choosing Ephemeral OS disks?
- **ID Stem**: Tim DevOps mengevaluasi penggunaan Ephemeral OS disk untuk agen build VMSS yang stateless guna menghilangkan biaya penyimpanan disk OS terkelola serta mempercepat reimaging node. Batasan operasional mana yang harus diterima tim saat memilih Ephemeral OS disk?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Deploy and Manage Azure Compute Resources — Ephemeral OS Disks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** VMs with Ephemeral OS disks cannot be deallocated or snapshotted because OS state stays on local host storage. | **ID:** VM dengan Ephemeral OS disk tidak dapat di-deallocate atau di-snapshot karena state OS berada di host lokal.
  - _Rationale EN_: Correct: Ephemeral OS disks offer lower latency, fast reimage, and zero OS disk storage cost, at the trade-off of no deallocation or disk snapshots.
  - _Rationale ID_: Benar: Ephemeral OS disk memberi latensi rendah dan gratis biaya disk OS, dengan konsekuensi VM tidak bisa di-deallocate maupun di-snapshot.
- [   ] `opt_1`: **EN:** Ephemeral OS disks require an Ultra Disk data drive attached to store Linux swap partitions. | **ID:** Ephemeral OS disk mewajibkan adanya disk data Ultra Disk tambahan untuk menyimpan partisi swap Linux.
  - _Rationale EN_: Ephemeral OS disks work standalone using the VM SKU’s local cache or NVMe temp disk without requiring Ultra Disks.
  - _Rationale ID_: Ephemeral OS disk berjalan mandiri memakai cache lokal atau disk sementara NVMe bawaan SKU VM tanpa perlu Ultra Disk.
- [   ] `opt_2`: **EN:** Ephemeral OS disks double VMSS boot times because Azure downloads the OS image across regions on every scale-out. | **ID:** Ephemeral OS disk menggandakan waktu boot VMSS karena Azure mengunduh citra OS lintas region setiap kali scale-out.
  - _Rationale EN_: Ephemeral OS disks actually boot and reimage faster than remote managed disks because I/O stays local to the host.
  - _Rationale ID_: Ephemeral OS disk justru melakukan boot dan reimage lebih cepat dibanding managed disk jarak jauh.
- [   ] `opt_3`: **EN:** Ephemeral OS disks can only be deployed on Basic-tier A-series VMs outside Availability Zones. | **ID:** Ephemeral OS disk hanya dapat dipasang pada VM seri A tingkat Basic di luar Availability Zone.
  - _Rationale EN_: Ephemeral OS disks require Premium Storage-capable VM SKUs with sufficient cache or temp disk size, and support Availability Zones.
  - _Rationale ID_: Ephemeral OS disk membutuhkan SKU VM pendukung penyimpanan Premium berkapasitas cache/temp memadai dan mendukung Availability Zones.

- **Explanation (EN)**: Ephemeral OS disks store the OS directly on the host’s local VM cache or temporary NVMe disk rather than remote Azure Storage. They incur zero OS disk cost and reimage rapidly, making them ideal for stateless VMSS nodes, but they do not support Stop-Deallocate or OS disk snapshots.
- **Explanation (ID)**: Ephemeral OS disk menyimpan sistem operasi langsung pada cache lokal atau disk sementara host fisik sehingga bebas biaya penyimpanan disk OS dan sangat cepat di-reimage, namun tidak mendukung operasi Stop-Deallocate maupun snapshot disk OS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0033 — az_networking | L2 (Apply / quantitative)

- **EN Stem**: A cloud architect must provision a dedicated Azure subnet for 45 virtual machines (requiring 45 host IPs) with minimal wasted IPv4 space inside a tight corporate address block. Remembering that Azure reserves 5 addresses per subnet, which smallest subnet prefix satisfies 45 hosts, and how many usable IPs does it yield?
- **ID Stem**: Seorang arsitek cloud harus menyiapkan subnet Azure khusus untuk 45 mesin virtual (membutuhkan 45 IP host) dengan pemborosan IPv4 seminimal mungkin di ruang alamat perusahaan yang sempit. Mengingat Azure mencadangkan 5 alamat di tiap subnet, prefiks subnet terkecil mana yang mencukupi 45 host, dan berapa IP siap pakai yang dihasilkan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Configure and Manage Virtual Networking — VNet Subnetting & Reserved IPs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** /25, yielding 123 usable IP addresses because /26 provides only 54 usable IPs. | **ID:** /25, menghasilkan 123 alamat IP siap pakai karena /26 hanya menyediakan 54 IP siap pakai.
  - _Rationale EN_: /26 yields 64 − 5 = 59 (not 54), so /25 wastes 64 additional addresses unnecessarily.
  - _Rationale ID_: /26 menghasilkan 64 − 5 = 59 (bukan 54), sehingga memilih /25 memboroskan ruang alamat.
- [KEY] `opt_1`: **EN:** /26, yielding 59 usable IP addresses (64 total minus 5 Azure reserved IPs). | **ID:** /26, menghasilkan 59 alamat IP siap pakai (64 total dikurangi 5 IP cadangan Azure).
  - _Rationale EN_: Correct: A /27 provides only 27 usable IPs, so /26 (59 usable IPs) is the smallest prefix meeting the 45-host requirement.
  - _Rationale ID_: Benar: Subnet /27 hanya memberi 27 IP siap pakai, sehingga /26 (59 IP) adalah prefiks terkecil yang memenuhi kebutuhan 45 host.
- [   ] `opt_2`: **EN:** /27, yielding 27 usable IP addresses plus 32 dynamic Azure burst addresses. | **ID:** /27, menghasilkan 27 alamat IP siap pakai ditambah 32 alamat burst dinamis Azure.
  - _Rationale EN_: Azure does not grant dynamic burst addresses to a /27; its hard total is 32 addresses (27 usable).
  - _Rationale ID_: Azure tidak menyediakan alamat burst tambahan; total alamat pada /27 tetap 32 (27 siap pakai).
- [   ] `opt_3`: **EN:** /26, yielding 62 usable IP addresses because Azure reserves only network and broadcast like on-premises. | **ID:** /26, menghasilkan 62 alamat IP siap pakai karena Azure hanya mencadangkan network dan broadcast seperti jaringan lokal.
  - _Rationale EN_: On-premises subtracts 2 IPs (62), whereas Azure VNet subnets always reserve 5 IPs (59 usable).
  - _Rationale ID_: Jaringan lokal hanya mengurangi 2 IP (62), sedangkan subnet Azure selalu mencadangkan 5 IP (59 siap pakai).

- **Explanation (EN)**: Azure reserves five IP addresses in every VNet subnet: the first four (.0, .1, .2, .3) and the final broadcast address. A /27 provides 32 − 5 = 27 usable IPs (insufficient for 45), making /26 (64 − 5 = 59 usable IPs) the smallest valid subnet.
- **Explanation (ID)**: Azure mencadangkan lima alamat IP di setiap subnet VNet: empat alamat awal (.0, .1, .2, .3) dan alamat broadcast terakhir. Subnet /27 hanya memberi 27 IP siap pakai, sehingga /26 (64 − 5 = 59 IP) adalah ukuran terkecil yang memenuhi kebutuhan 45 host.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0034 — az_networking | L3 (Analyze / quantitative)

- **EN Stem**: An architect receives a single 10.20.0.0/24 VNet block (256 total addresses). She allocates the minimum required /26 subnet for AzureBastionSubnet and a recommended /27 subnet for GatewaySubnet. How many /27 subnets (32 addresses each) remain available for application workloads inside 10.20.0.0/24?
- **ID Stem**: Seorang arsitek mendapat satu blok VNet 10.20.0.0/24 (256 alamat total). Ia mengalokasikan ukuran minimum wajib /26 untuk AzureBastionSubnet dan ukuran rekomendasi /27 untuk GatewaySubnet. Berapa banyak subnet /27 (masing-masing 32 alamat) yang tersisa untuk beban kerja aplikasi di dalam 10.20.0.0/24?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Configure and Manage Virtual Networking — AzureBastionSubnet & GatewaySubnet Sizing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 4 subnets of size /27, because Azure reserves an entire /26 block for Private Link control traffic. | **ID:** 4 buah subnet berukuran /27, karena Azure mencadangkan satu blok /26 penuh untuk trafik kontrol Private Link.
  - _Rationale EN_: Azure does not reserve an extra hidden /26 inside your VNet address space; Private Endpoints simply take 1 IP from an app subnet.
  - _Rationale ID_: Azure tidak mencadangkan blok /26 tersembunyi di VNet; Private Endpoint hanya memakai 1 IP dari subnet aplikasi.
- [   ] `opt_1`: **EN:** 7 subnets of size /27, because GatewaySubnet and AzureBastionSubnet are deployed outside the VNet /24. | **ID:** 7 buah subnet berukuran /27, karena GatewaySubnet dan AzureBastionSubnet ditempatkan di luar blok /24 VNet.
  - _Rationale EN_: Both GatewaySubnet and AzureBastionSubnet must be carved directly inside the VNet address space.
  - _Rationale ID_: Baik GatewaySubnet maupun AzureBastionSubnet wajib dibuat di dalam ruang alamat VNet itu sendiri.
- [KEY] `opt_2`: **EN:** 5 subnets of size /27 (160 remaining addresses). | **ID:** 5 buah subnet berukuran /27 (160 alamat tersisa).
  - _Rationale EN_: Correct: 256 − 64 (/26 Bastion) − 32 (/27 Gateway) = 160 IPs, which divides cleanly into five /27 subnets.
  - _Rationale ID_: Benar: 256 − 64 (Bastion /26) − 32 (Gateway /27) = 160 IP, yang terbagi pas menjadi lima subnet /27.
- [   ] `opt_3`: **EN:** 6 subnets of size /27, assuming AzureBastionSubnet only requires a /27 prefix. | **ID:** 6 buah subnet berukuran /27, dengan asumsi AzureBastionSubnet cukup berukuran /27.
  - _Rationale EN_: Azure Bastion strictly enforces a minimum subnet size of /26 (64 IPs), not /27.
  - _Rationale ID_: Azure Bastion mewajibkan ukuran minimum subnet /26 (64 IP), sehingga /27 tidak diizinkan.

- **Explanation (EN)**: A /24 VNet holds 256 IPv4 addresses (equivalent to eight /27 blocks). AzureBastionSubnet requires at least /26 (two /27 blocks = 64 IPs), and GatewaySubnet takes one /27 (32 IPs), leaving 8 − 2 − 1 = 5 /27 subnets (160 IPs) for workloads.
- **Explanation (ID)**: VNet /24 memiliki 256 alamat (setara delapan blok /27). AzureBastionSubnet minimum /26 (2 blok /27 = 64 IP) dan GatewaySubnet /27 (1 blok = 32 IP) menyisakan 8 − 2 − 1 = 5 blok subnet /27 (160 IP) untuk beban kerja.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0035 — az_networking | L3 (Analyze / short_case)

- **EN Stem**: In a hub-and-spoke topology, Spoke-A is peered to Hub-VNet (which hosts an Azure VPN Gateway and a hub firewall NVA). Spoke-A VMs fail to reach on-premises networks via the hub VPN Gateway, and traffic from Spoke-B forwarded by the hub NVA drops at Spoke-A. Which peering flags must be enabled on the Hub-to-Spoke-A peering?
- **ID Stem**: Dalam topologi hub-and-spoke, Spoke-A di-peer ke Hub-VNet (yang menampung Azure VPN Gateway dan firewall NVA hub). VM di Spoke-A gagal menjangkau jaringan on-premises lewat VPN Gateway hub, dan trafik dari Spoke-B yang diteruskan NVA hub terputus di Spoke-A. Opsi peering mana yang harus diaktifkan pada koneksi Hub ke Spoke-A?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Configure and Manage Virtual Networking — VNet Peering & Gateway Transit | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable UseRemoteGateways on both Hub-to-Spoke-A and Spoke-A-to-Hub peerings so BGP automatically peers Spoke-A directly to Spoke-B. | **ID:** Aktifkan UseRemoteGateways di kedua sisi peering Hub dan Spoke-A agar BGP otomatis membuat peering langsung ke Spoke-B.
  - _Rationale EN_: Hub-VNet owns the gateway so it sets AllowGatewayTransit (never UseRemoteGateways), and VNet peering remains non-transitive without an NVA/UDR.
  - _Rationale ID_: Pemilik gateway (Hub) harus memakai AllowGatewayTransit (bukan UseRemoteGateways), dan VNet peering tetap tidak bersifat transitif.
- [   ] `opt_1`: **EN:** Deploy a second VPN Gateway inside Spoke-A with AllowGatewayTransit disabled because VNet peering cannot share VPN Gateways across subnets. | **ID:** Pasang VPN Gateway kedua di dalam Spoke-A dengan AllowGatewayTransit nonaktif karena VNet peering tidak dapat berbagi VPN Gateway.
  - _Rationale EN_: Sharing a single hub VPN Gateway across peered spokes via Gateway Transit is a primary Azure hub-and-spoke pattern.
  - _Rationale ID_: Berbagi satu VPN Gateway hub lintas spoke lewat Gateway Transit justru merupakan pola utama arsitektur hub-and-spoke Azure.
- [   ] `opt_2`: **EN:** Leave AllowForwardedTraffic disabled on Spoke-A and create a Global VNet Peering tag on the VPN Gateway. | **ID:** Biarkan AllowForwardedTraffic nonaktif di Spoke-A lalu pasang tag Global VNet Peering pada VPN Gateway.
  - _Rationale EN_: Without AllowForwardedTraffic, packets arriving from outside the Hub VNet IP range (such as Spoke-B via the NVA) are dropped.
  - _Rationale ID_: Tanpa AllowForwardedTraffic, paket dari luar rentang IP Hub (seperti Spoke-B lewat NVA) akan dijatuhkan.
- [KEY] `opt_3`: **EN:** Enable AllowGatewayTransit on Hub-to-Spoke-A, plus UseRemoteGateways and AllowForwardedTraffic on Spoke-A. | **ID:** Aktifkan AllowGatewayTransit di Hub-ke-Spoke-A, serta UseRemoteGateways dan AllowForwardedTraffic di Spoke-A.
  - _Rationale EN_: Correct: AllowGatewayTransit + UseRemoteGateways shares the hub VPN Gateway, and AllowForwardedTraffic accepts packets routed via the hub NVA from Spoke-B.
  - _Rationale ID_: Benar: AllowGatewayTransit + UseRemoteGateways berbagi VPN Gateway hub, dan AllowForwardedTraffic menerima paket dari Spoke-B melalui NVA hub.

- **Explanation (EN)**: VNet peering is non-transitive. To let Spoke-A use the Hub’s VPN Gateway, enable AllowGatewayTransit on the Hub peering link and UseRemoteGateways on the Spoke peering link. To accept traffic forwarded by a hub NVA from Spoke-B, enable AllowForwardedTraffic on the Spoke side (alongside UDRs).
- **Explanation (ID)**: VNet peering bersifat non-transitif. Agar Spoke-A memakai VPN Gateway Hub, aktifkan AllowGatewayTransit di sisi Hub dan UseRemoteGateways di sisi Spoke. Untuk menerima trafik dari Spoke-B yang diteruskan NVA Hub, aktifkan AllowForwardedTraffic di sisi Spoke.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0036 — az_networking | L3 (Analyze / analytical)

- **EN Stem**: An app VM has an NSG attached to its subnet allowing TCP 443 from 10.1.0.0/16 (priority 150) and denying all other inbound TCP 443 at priority 200. A second NSG attached to the VM’s NIC has a single custom rule allowing TCP 443 from Any at priority 100. If an external client at 203.0.113.50 connects on TCP 443, what happens?
- **ID Stem**: Sebuah VM aplikasi memiliki NSG pada subnet-nya yang mengizinkan TCP 443 dari 10.1.0.0/16 (prioritas 150) dan menolak seluruh TCP 443 lain pada prioritas 200. NSG kedua pada NIC VM memiliki satu aturan kustom mengizinkan TCP 443 dari Any pada prioritas 100. Jika klien eksternal 203.0.113.50 mengakses TCP 443, apa yang terjadi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Configure and Manage Virtual Networking — NSG Evaluation & Priority | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** The packet is denied by the Subnet NSG at priority 200 before ever reaching the VM NIC NSG. | **ID:** Paket ditolak oleh Subnet NSG pada prioritas 200 sebelum pernah mencapai NIC NSG.
  - _Rationale EN_: Correct: Inbound traffic traverses Subnet NSG first and NIC NSG second; each NSG evaluates independently and a Deny in the Subnet NSG stops the packet.
  - _Rationale ID_: Benar: Trafik masuk diperiksa Subnet NSG lebih dahulu lalu NIC NSG; penolakan di Subnet NSG langsung menghentikan paket.
- [   ] `opt_1`: **EN:** The packet is allowed because NIC NSG priority 100 is lower than Subnet NSG priority 200. | **ID:** Paket diizinkan karena prioritas 100 pada NIC NSG lebih kecil daripada prioritas 200 pada Subnet NSG.
  - _Rationale EN_: Priority numbers are only compared within the same NSG, never across separate Subnet and NIC NSGs.
  - _Rationale ID_: Angka prioritas hanya dibandingkan di dalam satu NSG yang sama, tidak pernah diadu antar NSG subnet dan NIC.
- [   ] `opt_2`: **EN:** The packet is allowed because NIC NSGs always override conflicting Subnet NSGs on inbound flows. | **ID:** Paket diizinkan karena NIC NSG selalu menimpa aturan Subnet NSG yang bertentangan pada arus masuk.
  - _Rationale EN_: Neither NSG overrides the other; inbound traffic must pass both NSGs sequentially.
  - _Rationale ID_: Tidak ada NSG yang menimpa lainnya; trafik masuk wajib lolos kedua NSG secara berurutan.
- [   ] `opt_3`: **EN:** The packet triggers default rule AllowInternetInBound (priority 65001) and reaches the VM. | **ID:** Paket memicu aturan bawaan AllowInternetInBound (prioritas 65001) dan mencapai VM.
  - _Rationale EN_: There is no AllowInternetInBound rule (default DenyAllInBound is 65500), and priority 200 executes before 65000+ rules.
  - _Rationale ID_: Tidak ada aturan bawaan AllowInternetInBound (aturan bawaan adalah DenyAllInBound 65500), dan prioritas 200 dievaluasi lebih dulu.

- **Explanation (EN)**: For inbound traffic, Azure evaluates the Subnet NSG first and then the NIC NSG (and reverses the order for outbound traffic). Priority numbers apply only within a single NSG, so a Deny at priority 200 in the Subnet NSG drops 203.0.113.50 before the NIC NSG is evaluated.
- **Explanation (ID)**: Untuk lalu lintas masuk, Azure mengevaluasi Subnet NSG lebih dahulu sebelum NIC NSG. Angka prioritas hanya berlaku di dalam masing-masing NSG, sehingga aturan Deny prioritas 200 pada Subnet NSG menghentikan paket sebelum mencapai NIC NSG.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0037 — az_networking | L2 (Apply / situational_judgment)

- **EN Stem**: An engineering team wants NSG rules on a shared subnet to permit MySQL traffic solely from web-tier NICs to database-tier NICs without updating CIDR rules whenever VMs autoscale. All VMs reside in the same VNet. Which construct satisfies this design?
- **ID Stem**: Tim rekayasa ingin aturan NSG pada subnet bersama hanya mengizinkan trafik MySQL dari NIC tier web menuju NIC tier basis data tanpa perlu memperbarui daftar IP setiap kali VM melakukan autoscaling. Seluruh VM berada dalam satu VNet yang sama. Konstruk mana yang memenuhi desain ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Configure and Manage Virtual Networking — Application Security Groups | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable Azure Private Link on the MySQL VM NICs because Private Link replaces NSG source/destination filters. | **ID:** Aktifkan Azure Private Link pada NIC VM MySQL karena Private Link menggantikan filter sumber/tujuan NSG.
  - _Rationale EN_: Private Link exposes services privately across VNets via Load Balancers; it does not act as a dynamic VM-tier tag inside NSGs.
  - _Rationale ID_: Private Link mengekspos layanan antar-VNet lewat Load Balancer, bukan menggantikan pengelompokan NIC pada aturan NSG.
- [KEY] `opt_1`: **EN:** Attach Web-ASG and DB-ASG to each tier’s NICs and author a single NSG rule from Web-ASG to DB-ASG. | **ID:** Kaitkan Web-ASG dan DB-ASG ke NIC tiap tier lalu buat satu aturan NSG dari Web-ASG ke DB-ASG.
  - _Rationale EN_: Correct: Application Security Groups abstract dynamic NIC IPs within the same VNet so NSG rules stay static as VMs scale.
  - _Rationale ID_: Benar: Application Security Group mengelompokkan NIC secara logis dalam satu VNet sehingga aturan NSG tidak perlu diubah saat VM bertambah.
- [   ] `opt_2`: **EN:** Assign Service Tags named WebTier and DBTier inside the subnet NSG so Azure tracks private VM IPs automatically. | **ID:** Tetapkan Service Tag bernama WebTier dan DBTier di dalam NSG subnet agar Azure melacak IP privat VM otomatis.
  - _Rationale EN_: Service Tags are Microsoft-managed prefixes for Azure PaaS services (e.g., Storage, Sql, VirtualNetwork) and cannot be user-defined for custom VM tiers.
  - _Rationale ID_: Service Tag adalah awalan IP layanan PaaS yang dikelola Microsoft dan tidak dapat dibuat khusus untuk grup VM internal.
- [   ] `opt_3`: **EN:** Place Web-ASG VMs in Hub-VNet and DB-ASG VMs in a peered Spoke-VNet inside the same ASG rule. | **ID:** Tempatkan VM Web-ASG di Hub-VNet dan VM DB-ASG di Spoke-VNet ter-peer dalam satu aturan ASG yang sama.
  - _Rationale EN_: NICs assigned to an Application Security Group (and referenced together in an NSG rule) must belong to the same VNet.
  - _Rationale ID_: NIC yang dikaitkan dalam satu aturan Application Security Group harus berada di dalam VNet yang sama.

- **Explanation (EN)**: Application Security Groups (ASGs) let you group VM network interfaces logically inside the same VNet and use those ASG names as source/destination targets in NSG rules, eliminating IP maintenance as instances scale.
- **Explanation (ID)**: Application Security Group (ASG) mengelompokkan NIC VM di dalam VNet yang sama sehingga aturan NSG dapat merujuk nama ASG alih-alih alamat IP yang terus berubah saat penskalaan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0038 — az_networking | L4 (Evaluate / short_case)

- **EN Stem**: An architect associates a Route Table containing 0.0.0.0/0 -> Virtual Appliance (10.0.1.4) to an application subnet so all internet and on-premises traffic passes through a third-party firewall NVA. However, outbound traffic stops at 10.0.1.4, and ExpressRoute on-premises traffic still bypasses the NVA directly to the gateway. Which two fixes are required?
- **ID Stem**: Seorang arsitek menautkan Route Table berisi 0.0.0.0/0 -> Virtual Appliance (10.0.1.4) ke subnet aplikasi agar seluruh trafik internet dan on-premises melewati firewall NVA pihak ketiga. Namun trafik keluar terhenti di 10.0.1.4, sementara trafik ExpressRoute on-premises tetap melompati NVA langsung menuju gateway. Dua perbaikan mana yang diperlukan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Configure and Manage Virtual Networking — User-Defined Routes & IP Forwarding | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable IP Forwarding on the NVA NIC so Azure treats the appliance as a transparent Layer 2 bridge, and increase NSG priority to 4096. | **ID:** Nonaktifkan IP Forwarding pada NIC NVA agar Azure memperlakukan appliance sebagai bridge Layer 2 transparan, dan naikkan prioritas NSG ke 4096.
  - _Rationale EN_: Azure SDN does not operate as a Layer 2 bridge and explicitly requires IP Forwarding enabled for NVAs to route traffic.
  - _Rationale ID_: Jaringan virtual Azure memerlukan IP Forwarding aktif agar NVA dapat meneruskan paket untuk alamat tujuan lain.
- [   ] `opt_1`: **EN:** Enable Service Endpoint chaining on GatewaySubnet so ExpressRoute advertises 0.0.0.0/0 to the firewall. | **ID:** Aktifkan Service Endpoint chaining pada GatewaySubnet agar ExpressRoute menyiarkan 0.0.0.0/0 ke firewall.
  - _Rationale EN_: Service Endpoints do not advertise ExpressRoute BGP routes and should not be configured on GatewaySubnet to steer NVA transit.
  - _Rationale ID_: Service Endpoint tidak menyiarkan rute BGP ExpressRoute dan tidak mengarahkan trafik transit ke NVA.
- [KEY] `opt_2`: **EN:** Enable IP Forwarding on the NVA NIC/OS and disable gateway BGP route propagation on the subnet route table. | **ID:** Aktifkan IP Forwarding di NIC/OS NVA dan matikan propagasi rute gateway BGP pada route table subnet.
  - _Rationale EN_: Correct: Azure drops packets whose destination IP does not match the NIC unless IP Forwarding is enabled, and disabling BGP propagation stops more-specific on-prem prefixes from overriding 0.0.0.0/0.
  - _Rationale ID_: Benar: Azure menjatuhkan paket yang bukan ditujukan ke IP NIC NVA tanpa IP Forwarding, dan menonaktifkan propagasi BGP mencegah rute on-prem spesifik melewati UDR 0.0.0.0/0.
- [   ] `opt_3`: **EN:** Change the UDR next hop type from Virtual Appliance to Virtual Network Gateway and enable AllowGatewayTransit on the NVA NIC. | **ID:** Ubah tipe next hop UDR dari Virtual Appliance ke Virtual Network Gateway lalu aktifkan AllowGatewayTransit pada NIC NVA.
  - _Rationale EN_: Pointing 0.0.0.0/0 to Virtual Network Gateway bypasses the firewall NVA completely.
  - _Rationale ID_: Mengarahkan 0.0.0.0/0 ke Virtual Network Gateway justru melompati firewall NVA sepenuhnya.

- **Explanation (EN)**: Two classic Azure UDR/NVA pitfalls appear here: first, Azure drops packets forwarded to a VM unless IP Forwarding is enabled on the NVA’s NIC; second, longest-prefix match means specific BGP routes from ExpressRoute/VPN beat a 0.0.0.0/0 UDR unless BGP route propagation is disabled on the subnet Route Table (or explicit UDRs mirror on-prem prefixes).
- **Explanation (ID)**: Dua kendala klasik NVA/UDR di Azure: pertama, Azure menolak meneruskan paket lewat NIC NVA jika IP Forwarding belum aktif; kedua, rute BGP spesifik dari ExpressRoute/VPN mengalahkan UDR 0.0.0.0/0 berdasarkan longest-prefix match kecuali propagasi rute gateway dinonaktifkan pada Route Table subnet.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0039 — az_networking | L3 (Analyze / situational_judgment)

- **EN Stem**: After upgrading backend web VMs from a Basic Load Balancer to a Standard Internal Load Balancer (with no public IP on the VMs or LB), all health probes show unhealthy and backend VMs lose outbound internet access to download OS patches. What explains both behaviors?
- **ID Stem**: Setelah memigrasikan VM web backend dari Basic Load Balancer ke Standard Internal Load Balancer (tanpa IP publik pada VM maupun LB), seluruh health probe berubah menjadi tidak sehat dan VM kehilangan akses internet keluar untuk mengunduh tambalan OS. Apa yang menjelaskan kedua perilaku ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Configure and Manage Virtual Networking — Standard Load Balancer vs Basic SKU | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Standard Internal Load Balancers block TCP port 80 probes unless Azure Bastion is deployed in the backend subnet. | **ID:** Standard Internal Load Balancer memblokir probe TCP port 80 kecuali Azure Bastion di-deploy di subnet backend.
  - _Rationale EN_: Azure Bastion manages SSH/RDP remote access and plays no role in Load Balancer health probes.
  - _Rationale ID_: Azure Bastion hanya melayani akses jarak jauh SSH/RDP dan tidak terkait dengan health probe Load Balancer.
- [   ] `opt_1`: **EN:** Standard Load Balancer disables VNet routing tables unless the VMs are placed inside a Uniform VMSS. | **ID:** Standard Load Balancer menonaktifkan tabel rute VNet kecuali seluruh VM dimasukkan ke dalam VMSS Uniform.
  - _Rationale EN_: Standard Load Balancer works identically with standalone VMs or Flexible/Uniform VMSS and does not disable route tables.
  - _Rationale ID_: Standard Load Balancer bekerja penuh dengan VM biasa maupun VMSS dan tidak menonaktifkan tabel rute.
- [   ] `opt_2`: **EN:** Changing the health probe protocol from HTTP to UDP automatically restores outbound internet SNAT on Internal Load Balancers. | **ID:** Mengubah protokol health probe dari HTTP ke UDP otomatis memulihkan SNAT internet keluar pada Internal Load Balancer.
  - _Rationale EN_: Standard Load Balancer health probes only support TCP, HTTP, and HTTPS (not UDP), and probes never provide outbound SNAT.
  - _Rationale ID_: Health probe hanya mendukung TCP, HTTP, dan HTTPS serta tidak pernah menyediakan konektivitas internet keluar.
- [KEY] `opt_3`: **EN:** Standard LB requires explicit NSG rules for AzureLoadBalancer probes plus NAT Gateway for internet egress. | **ID:** Standard LB mewajibkan aturan NSG bagi probe AzureLoadBalancer serta NAT Gateway untuk akses internet keluar.
  - _Rationale EN_: Correct: Unlike Basic LB, Standard LB blocks inbound traffic without an explicit NSG allow rule and does not provide default outbound SNAT for internal-only LBs.
  - _Rationale ID_: Benar: Berbeda dari Basic LB, Standard LB menutup akses tanpa izin NSG eksplisit dan tidak menyediakan SNAT keluar otomatis pada LB internal.

- **Explanation (EN)**: Standard Load Balancer enforces a closed-by-default security model: an NSG must explicitly permit inbound traffic and the AzureLoadBalancer service tag for probes, and internal-only Standard LB backend VMs without public IPs require an Azure NAT Gateway or public LB Outbound Rule for outbound internet connectivity.
- **Explanation (ID)**: Standard Load Balancer menerapkan model tertutup bawaan: NSG harus mengizinkan probe AzureLoadBalancer serta trafik layanan secara eksplisit, dan VM backend tanpa IP publik di belakang LB internal memerlukan Azure NAT Gateway untuk akses internet keluar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0040 — az_networking | L2 (Apply / conceptual)

- **EN Stem**: An e-commerce platform needs a single regional HTTPS entry point that terminates TLS certificates, blocks SQL-injection payloads with OWASP rules, routes /api/* requests to an App Service pool, and routes /media/* requests to an image VM pool. Which Azure load-balancing service fulfills all requirements?
- **ID Stem**: Sebuah platform e-dagang membutuhkan satu titik masuk HTTPS regional yang mengakhiri sertifikat TLS, memblokir muatan injeksi SQL memakai aturan OWASP, mengarahkan permintaan /api/* ke pool App Service, dan /media/* ke pool VM gambar. Layanan penyeimbang beban Azure mana yang memenuhi seluruh kebutuhan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Configure and Manage Virtual Networking — Azure Application Gateway & WAF | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Azure Application Gateway WAF_v2 with URL path-based routing and TLS termination. | **ID:** Azure Application Gateway WAF_v2 dengan perutean jalur URL dan terminasi TLS.
  - _Rationale EN_: Correct: Application Gateway operates at Layer 7 (HTTP/HTTPS), offering TLS offloading, URL path-based routing, and integrated OWASP WAF protection.
  - _Rationale ID_: Benar: Application Gateway bekerja di Layer 7 (HTTP/HTTPS) sehingga mendukung terminasi TLS, rute berbasis path URL, dan proteksi WAF OWASP.
- [   ] `opt_1`: **EN:** Azure Standard Load Balancer configured with path-based TCP rules on port 443. | **ID:** Azure Standard Load Balancer dengan aturan TCP berbasis path pada port 443.
  - _Rationale EN_: Azure Load Balancer operates strictly at Layer 4 (TCP/UDP) and cannot inspect HTTP paths, terminate TLS, or apply OWASP WAF rules.
  - _Rationale ID_: Azure Load Balancer hanya bekerja di Layer 4 (TCP/UDP) sehingga tidak dapat membaca path URL HTTP, mengakhiri TLS, atau menjalankan WAF.
- [   ] `opt_2`: **EN:** Azure Traffic Manager configured with Priority routing and NSG Layer 7 rules. | **ID:** Azure Traffic Manager dengan perutean Priority dan aturan NSG Layer 7.
  - _Rationale EN_: Traffic Manager is a DNS-based global traffic router and cannot inspect HTTP URLs or perform TLS termination/WAF.
  - _Rationale ID_: Traffic Manager berbasis DNS dan tidak dapat memeriksa URL HTTP maupun mengakhiri sertifikat TLS.
- [   ] `opt_3`: **EN:** Azure NAT Gateway paired with Application Security Groups on the web subnet. | **ID:** Azure NAT Gateway yang dipasangkan dengan Application Security Group pada subnet web.
  - _Rationale EN_: NAT Gateway handles outbound SNAT only and performs neither inbound HTTP routing nor WAF inspection.
  - _Rationale ID_: NAT Gateway hanya melayani koneksi keluar SNAT, bukan perutean masuk HTTP maupun WAF.

- **Explanation (EN)**: Azure Application Gateway is a Layer 7 regional web traffic load balancer supporting TLS termination, cookie-based session affinity, URL path-based routing (/api/* vs /media/*), and Web Application Firewall (WAF v2) protection against OWASP Top 10 threats.
- **Explanation (ID)**: Azure Application Gateway adalah penyeimbang beban web Layer 7 regional yang mendukung terminasi TLS, perutean berbasis jalur URL (/api/* vs /media/*), serta perlindungan WAF v2 terhadap serangan OWASP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0041 — az_networking | L4 (Evaluate / situational_judgment)

- **EN Stem**: An on-premises ERP server connected via ExpressRoute must query an Azure SQL Database strictly over private RFC 1918 IP addresses, with public network access disabled on the SQL server. Why do VNet Service Endpoints fail this requirement, and what should replace them?
- **ID Stem**: Sebuah server ERP on-premises yang terhubung melalui ExpressRoute harus mengakses Azure SQL Database murni lewat alamat IP privat RFC 1918 dengan akses jaringan publik dimatikan di server SQL. Mengapa VNet Service Endpoint gagal memenuhi syarat ini, dan apa penggantinya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Configure and Manage Virtual Networking — Private Endpoints vs Service Endpoints | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable Allow Azure Services on the SQL firewall while keeping Service Endpoints active so ExpressRoute resolves the public VIP privately. | **ID:** Aktifkan Allow Azure Services pada firewall SQL sambil mempertahankan Service Endpoint agar ExpressRoute meresolusi VIP publik secara privat.
  - _Rationale EN_: Allow Azure Services opens access to other Azure tenants’ services and still relies on the public endpoint rather than private RFC 1918 transit.
  - _Rationale ID_: Allow Azure Services hanya membuka akses layanan Azure lain dan tidak menyediakan alamat IP privat bagi klien on-premises.
- [KEY] `opt_1`: **EN:** Service Endpoints use SQL’s public IP; deploy a Private Endpoint with a privatelink Private DNS Zone. | **ID:** Service Endpoint memakai IP publik SQL; pasang Private Endpoint dengan Private DNS Zone privatelink.
  - _Rationale EN_: Correct: Private Endpoints assign a private VNet IP reachable over ExpressRoute/VPN, and the Private DNS Zone resolves the FQDN to that private IP.
  - _Rationale ID_: Benar: Private Endpoint memberi IP privat di subnet VNet yang dapat dijangkau lewat ExpressRoute, dengan Private DNS Zone untuk resolusi namanya.
- [   ] `opt_2`: **EN:** Service Endpoints work over ExpressRoute only when the Private DNS Zone is deleted from the hub VNet. | **ID:** Service Endpoint bekerja lewat ExpressRoute hanya jika Private DNS Zone dihapus dari hub VNet.
  - _Rationale EN_: Service Endpoints never expose private IPs to on-premises ExpressRoute/VPN gateways regardless of DNS settings.
  - _Rationale ID_: Service Endpoint tidak pernah mengekspos IP privat ke jaringan on-premises lewat ExpressRoute maupun VPN.
- [   ] `opt_3`: **EN:** Service Endpoints support RFC 1918 routing if you attach an Azure NAT Gateway to the GatewaySubnet. | **ID:** Service Endpoint mendukung perutean RFC 1918 jika Anda memasang Azure NAT Gateway pada GatewaySubnet.
  - _Rationale EN_: NAT Gateway cannot be deployed in GatewaySubnet and does not convert a public PaaS endpoint into an RFC 1918 private endpoint.
  - _Rationale ID_: NAT Gateway tidak dapat dipasang di GatewaySubnet dan tidak mengubah IP publik PaaS menjadi alamat privat.

- **Explanation (EN)**: VNet Service Endpoints optimize traffic from Azure VNet subnets to Azure PaaS public IPs, so on-premises systems over VPN/ExpressRoute cannot use them. Azure Private Endpoints project a NIC with a private VNet IP into your network, resolved cleanly via a privatelink Private DNS Zone.
- **Explanation (ID)**: Service Endpoint tetap berkomunikasi dengan IP publik PaaS dari dalam VNet Azure sehingga tidak dapat diakses dari on-premises lewat ExpressRoute/VPN. Azure Private Endpoint menempatkan IP privat langsung di dalam VNet dan dipetakan melalui Private DNS Zone.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0042 — az_networking | L2 (Apply / conceptual)

- **EN Stem**: A hub-and-spoke network uses an internal Azure Private DNS Zone named corp.internal. VMs in Spoke-2 can successfully query existing manual A records in corp.internal, yet newly created VMs in Spoke-2 never automatically register their hostnames in the zone. What configuration on the Spoke-2 Virtual Network Link is missing?
- **ID Stem**: Sebuah jaringan hub-and-spoke memakai Azure Private DNS Zone internal bernama corp.internal. VM di Spoke-2 berhasil menanyakan A record manual yang sudah ada di corp.internal, namun VM baru di Spoke-2 tidak pernah mendaftarkan hostname-nya otomatis ke zona tersebut. Konfigurasi apa yang hilang pada Virtual Network Link Spoke-2?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Configure and Manage Virtual Networking — Azure Private DNS Zones | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Change the VNet custom DNS servers on Spoke-2 to 1.1.1.1 so Azure registers private hostnames externally. | **ID:** Ubah server DNS kustom VNet Spoke-2 ke 1.1.1.1 agar Azure mendaftarkan nama host privat secara eksternal.
  - _Rationale EN_: Using external resolvers like 1.1.1.1 breaks Azure Private DNS resolution (168.63.129.16) entirely.
  - _Rationale ID_: Menggunakan resolver publik seperti 1.1.1.1 justru memutus resolusi Azure Private DNS (168.63.129.16).
- [   ] `opt_1`: **EN:** Deploy Azure Bastion Standard SKU inside Spoke-2 because Bastion handles Private DNS PTR synchronization. | **ID:** Deploy Azure Bastion SKU Standard di dalam Spoke-2 karena Bastion menangani sinkronisasi PTR Private DNS.
  - _Rationale EN_: Azure Bastion provides browser/native SSH/RDP access without public IPs; it has nothing to do with Private DNS auto-registration.
  - _Rationale ID_: Azure Bastion melayani akses jarak jauh SSH/RDP tanpa IP publik dan tidak terkait pendaftaran otomatis Private DNS.
- [KEY] `opt_2`: **EN:** Enable auto-registration on the Virtual Network Link connecting Spoke-2 to corp.internal. | **ID:** Aktifkan opsi auto-registration pada Virtual Network Link yang menghubungkan Spoke-2 ke corp.internal.
  - _Rationale EN_: Correct: Linking a VNet grants DNS resolution only; checking "Enable auto registration" automatically creates and updates VM A records.
  - _Rationale ID_: Benar: Menautkan VNet hanya membuka resolusi DNS; mencentang "Enable auto registration" membuat Azure otomatis mencatat A record VM.
- [   ] `opt_3`: **EN:** Link Spoke-2 to an Azure Public DNS Zone with SOA delegation enabled. | **ID:** Tautkan Spoke-2 ke Azure Public DNS Zone dengan delegasi SOA aktif.
  - _Rationale EN_: Public DNS Zones do not support VNet links or private VM auto-registration.
  - _Rationale ID_: Public DNS Zone tidak mendukung Virtual Network Link maupun pendaftaran otomatis IP privat VM.

- **Explanation (EN)**: In an Azure Private DNS Zone, adding a Virtual Network Link lets VMs in that VNet resolve zone records. Enabling "Auto registration" on the link automatically registers and cleans up A records for VMs deployed inside that VNet (each VNet can auto-register to at most one Private DNS zone).
- **Explanation (ID)**: Pada Azure Private DNS Zone, Virtual Network Link mengizinkan VM di VNet tersebut meresolusi catatan zona. Mengaktifkan "Auto registration" pada tautan membuat Azure otomatis mendaftarkan dan menghapus A record VM di VNet tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0043 — az_monitoring | L1 (Understand / conceptual)

- **EN Stem**: Compliance officers require an automated Microsoft Teams and email notification within minutes whenever any engineer deletes or modifies a Network Security Group or Resource Lock across production subscriptions. Which Azure Monitor alert type targets this control-plane telemetry directly?
- **ID Stem**: Petugas kepatuhan membutuhkan notifikasi otomatis ke Microsoft Teams dan email dalam hitungan menit setiap kali insinyur menghapus atau mengubah Network Security Group atau Resource Lock di langganan produksi. Jenis peringatan Azure Monitor mana yang membidik telemetri bidang kontrol ini secara langsung?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Monitor and Maintain Azure Resources — Azure Monitor Alert Types | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A VM Guest-OS Metric Alert tracking Network In Total bytes every 60 seconds. | **ID:** Metric Alert Guest-OS VM yang memantau total byte Network In setiap 60 detik.
  - _Rationale EN_: Metric alerts measure numeric performance counters (CPU, bytes), not ARM control-plane delete/modify audit operations.
  - _Rationale ID_: Metric alert mengukur angka performa numerik, bukan mencatat siapa yang menghapus NSG atau Resource Lock di ARM.
- [   ] `opt_1`: **EN:** An Application Insights Smart Detection alert monitoring HTTP 500 dependency exceptions. | **ID:** Peringatan Smart Detection Application Insights yang memantau pengecualian dependensi HTTP 500.
  - _Rationale EN_: Application Insights monitors application APM telemetry rather than subscription ARM governance actions.
  - _Rationale ID_: Application Insights memantau telemetri aplikasi, bukan perubahan tata kelola ARM pada langganan.
- [   ] `opt_2`: **EN:** A Network Watcher IP Flow Verify test scheduled inside a Log Analytics KQL rule every 24 hours. | **ID:** Pengujian Network Watcher IP Flow Verify yang dijadwalkan di aturan KQL Log Analytics tiap 24 jam.
  - _Rationale EN_: IP Flow Verify checks packet allow/deny status on demand; it is not an event-driven audit alert for control-plane deletes.
  - _Rationale ID_: IP Flow Verify menguji paket pada satu NIC tertentu, bukan memicu peringatan saat NSG atau Lock diubah.
- [KEY] `opt_3`: **EN:** Activity Log Alert scoped to production subscriptions filtering NSG and Lock write/delete events. | **ID:** Activity Log Alert pada langganan produksi yang menyaring operasi tulis/hapus NSG dan Lock.
  - _Rationale EN_: Correct: Activity Log Alerts monitor Azure Resource Manager control-plane operations (Administrative, Service Health, Resource Health) natively at zero ingestion cost.
  - _Rationale ID_: Benar: Activity Log Alert memantau peristiwa bidang kontrol ARM (seperti modifikasi NSG dan Lock) secara langsung.

- **Explanation (EN)**: Azure Monitor matches alert types to telemetry sources: Metric Alerts watch near-real-time numeric counters, Log Search Alerts evaluate KQL queries across Log Analytics tables, and Activity Log Alerts trigger directly on Azure Resource Manager control-plane events like modifying NSGs or deleting locks.
- **Explanation (ID)**: Azure Monitor membagi jenis peringatan berdasarkan sumber data: Metric Alert untuk angka performa, Log Search Alert untuk kueri KQL, dan Activity Log Alert untuk kejadian bidang kontrol ARM seperti perubahan NSG atau penghapusan Resource Lock.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0044 — az_monitoring | L2 (Apply / situational_judgment)

- **EN Stem**: After onboarding 150 Windows VMs to a Log Analytics Workspace using the Azure Monitor Agent (AMA), daily ingestion costs surge because millions of routine Security events are uploaded. How should the architect filter out noise before data reaches the workspace?
- **ID Stem**: Setelah menghubungkan 150 VM Windows ke Log Analytics Workspace memakai Azure Monitor Agent (AMA), biaya ingesti harian melonjak karena jutaan peristiwa Security rutin ikut terkirim. Bagaimana arsitek harus menyaring kebisingan sebelum data masuk ke workspace?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Monitor and Maintain Azure Resources — Azure Monitor Agent & Data Collection Rules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Add Custom XPath Event ID filters inside the Data Collection Rule (DCR) assigned to those VMs. | **ID:** Tambahkan filter Custom XPath Event ID pada Data Collection Rule (DCR) yang terpasang di VM tersebut.
  - _Rationale EN_: Correct: AMA evaluates DCR XPath filters locally on the agent, preventing unwanted events from ever being ingested and billed.
  - _Rationale ID_: Benar: AMA menjalankan filter XPath dalam DCR langsung di agen sehingga peristiwa yang tidak dibutuhkan tidak pernah dikirim atau ditagih.
- [   ] `opt_1`: **EN:** Create a Log Search Alert that runs a delete KQL command every hour inside the Log Analytics Workspace. | **ID:** Buat Log Search Alert yang menjalankan perintah hapus KQL setiap jam di dalam Log Analytics Workspace.
  - _Rationale EN_: KQL is read-only for querying and does not delete ingested rows, plus ingestion billing already occurred at upload.
  - _Rationale ID_: KQL bersifat baca-saja dan biaya ingesti sudah dihitung begitu log masuk ke workspace.
- [   ] `opt_2`: **EN:** Uninstall AMA and revert to the retired legacy Log Analytics Agent (MMA) because MMA ignores Security logs. | **ID:** Copot AMA dan kembali ke agen lama Log Analytics (MMA) yang sudah pensiun karena MMA mengabaikan log Security.
  - _Rationale EN_: The legacy MMA agent was retired in August 2024 and lacked per-VM granular DCR filtering compared to AMA.
  - _Rationale ID_: Agen MMA lama telah dipensiunkan dan tidak mendukung konfigurasi DCR terpisah yang fleksibel seperti AMA.
- [   ] `opt_3`: **EN:** Lower the workspace interactive retention period from 90 days to 30 days to reduce daily ingestion GB charges. | **ID:** Turunkan masa retensi interaktif workspace dari 90 hari menjadi 30 hari untuk memangkas biaya ingesti GB harian.
  - _Rationale EN_: Retention settings affect long-term storage charges beyond the first 31 free days, not daily GB ingestion volume.
  - _Rationale ID_: Pengaturan retensi memengaruhi biaya penyimpanan jangka panjang setelah 31 hari gratis, bukan volume ingesti GB harian.

- **Explanation (EN)**: The Azure Monitor Agent (AMA) decouples configuration from the workspace using Data Collection Rules (DCRs). By defining Custom XPath queries inside the DCR, AMA drops unwanted event IDs on the VM before transmission, cutting Log Analytics ingestion costs.
- **Explanation (ID)**: Azure Monitor Agent (AMA) memakai Data Collection Rules (DCR) untuk mengendalikan pengumpulan telemetri. Dengan menambahkan filter XPath di dalam DCR, AMA menyaring Event ID di sisi VM sebelum dikirim sehingga biaya ingesti turun signifikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0045 — az_monitoring | L2 (Apply / analytical)

- **EN Stem**: An SRE investigates intermittent CPU spikes over the past 24 hours across a fleet of Azure VMs reporting to Log Analytics. Which KQL query structure correctly computes 5-minute average CPU utilization per VM from the Perf table?
- **ID Stem**: Seorang SRE menyelidiki lonjakan CPU sesaat selama 24 jam terakhir pada armada Azure VM yang melapor ke Log Analytics. Struktur kueri KQL mana yang tepat menghitung rata-rata pemakaian CPU per 5 menit per VM dari tabel Perf?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Monitor and Maintain Azure Resources — Log Analytics & KQL Queries | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Perf | where CounterName == "% Processor Time" | top 5 by CounterValue | summarize avg(CounterValue) | **ID:** Perf | where CounterName == "% Processor Time" | top 5 by CounterValue | summarize avg(CounterValue)
  - _Rationale EN_: Taking top 5 first drops the 24-hour fleet timeline and returns one global scalar instead of 5-minute bins per VM.
  - _Rationale ID_: Mengambil top 5 di awal membuang seluruh linimasa 24 jam dan hanya menghasilkan satu angka gabungan tanpa pengelompokan VM.
- [KEY] `opt_1`: **EN:** Perf | where TimeGenerated > ago(24h) and ObjectName == "Processor" and CounterName == "% Processor Time" | summarize AvgCPU = avg(CounterValue) by Computer, bin(TimeGenerated, 5m) | **ID:** Perf | where TimeGenerated > ago(24h) and ObjectName == "Processor" and CounterName == "% Processor Time" | summarize AvgCPU = avg(CounterValue) by Computer, bin(TimeGenerated, 5m)
  - _Rationale EN_: Correct: TimeGenerated filtering narrows the scan, ObjectName/CounterName isolates CPU, and summarize avg() with bin(TimeGenerated, 5m) groups cleanly by VM and 5-minute intervals.
  - _Rationale ID_: Benar: Filter TimeGenerated dan CounterName menyaring CPU, lalu summarize avg() dengan bin(TimeGenerated, 5m) mengelompokkan hasil per VM dan interval 5 menit.
- [   ] `opt_2`: **EN:** Perf | project CounterValue, Computer | group by TimeGenerated(5m) | having CounterName == "% Processor Time" | **ID:** Perf | project CounterValue, Computer | group by TimeGenerated(5m) | having CounterName == "% Processor Time"
  - _Rationale EN_: KQL does not use SQL group by or having clauses; it uses summarize ... by ... after where filtering.
  - _Rationale ID_: KQL tidak memakai klausa SQL group by atau having, melainkan operator summarize ... by ... setelah where.
- [   ] `opt_3`: **EN:** Heartbeat | where TimeGenerated > ago(24h) | summarize count(CounterValue) by Computer, bin(TimeGenerated, 5m) | **ID:** Heartbeat | where TimeGenerated > ago(24h) | summarize count(CounterValue) by Computer, bin(TimeGenerated, 5m)
  - _Rationale EN_: The Heartbeat table tracks agent liveness check-ins and does not contain CounterValue CPU performance metrics.
  - _Rationale ID_: Tabel Heartbeat hanya mencatat detak hidup agen dan tidak menyimpan metrik CounterValue CPU.

- **Explanation (EN)**: In Kusto Query Language (KQL), time-series aggregation starts with `where` filters (TimeGenerated, ObjectName, CounterName) followed by `| summarize avg(CounterValue) by Computer, bin(TimeGenerated, 5m)` to bucket metrics per VM across 5-minute windows.
- **Explanation (ID)**: Dalam Kusto Query Language (KQL), agregasi deret waktu dimulai dengan penyaringan `where` lalu diikuti `| summarize avg(CounterValue) by Computer, bin(TimeGenerated, 5m)` untuk mengelompokkan rata-rata per VM setiap 5 menit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0046 — az_monitoring | L3 (Analyze / situational_judgment)

- **EN Stem**: An application VM cannot connect outbound to an external database on TCP port 1433, and engineers suspect one of several subnet or NIC NSG rules is dropping the packet. Which Network Watcher tool immediately tests the 5-tuple flow and names the exact NSG rule responsible?
- **ID Stem**: Sebuah VM aplikasi gagal terhubung keluar menuju basis data eksternal di port TCP 1433, dan insinyur menduga salah satu aturan NSG subnet atau NIC menjatuhkan paket tersebut. Alat Network Watcher mana yang langsung menguji aliran 5-tuple dan menyebutkan nama pasti aturan NSG penyebabnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Monitor and Maintain Azure Resources — Network Watcher Troubleshooting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Packet Capture alone, because Azure NSG rule names are embedded inside raw TCP SYN headers. | **ID:** Packet Capture saja, karena nama aturan NSG Azure disematkan di dalam header TCP SYN mentah.
  - _Rationale EN_: Packet captures show raw packets inside the guest NIC (after drops already occurred on outbound/inbound); they do not list Azure NSG rule names.
  - _Rationale ID_: Packet Capture hanya merekam paket mentah pada NIC dan tidak menampilkan nama aturan NSG Azure.
- [   ] `opt_1`: **EN:** VPN Troubleshoot, because all outbound VM port blocks are handled by the virtual network gateway diagnostics. | **ID:** VPN Troubleshoot, karena seluruh pemblokiran port keluar VM ditangani oleh diagnostik virtual network gateway.
  - _Rationale EN_: VPN Troubleshoot diagnoses S2S VPN gateway tunnels and connections, not VM NIC NSG rules.
  - _Rationale ID_: VPN Troubleshoot mendiagnosis terowongan VPN Gateway, bukan aturan NSG pada NIC VM.
- [KEY] `opt_2`: **EN:** IP Flow Verify, which evaluates effective NSG rules for a 5-tuple flow and names the blocking rule. | **ID:** IP Flow Verify, yang menguji aliran 5-tuple terhadap aturan NSG efektif dan menyebut nama aturan pemblokir.
  - _Rationale EN_: Correct: IP Flow Verify takes protocol, direction, local/remote IP and port, then pinpoints the exact NSG rule blocking or allowing the flow.
  - _Rationale ID_: Benar: IP Flow Verify menguji protokol, arah, IP dan port asal/tujuan lalu menunjukkan tepat aturan NSG yang menolak atau mengizinkan.
- [   ] `opt_3`: **EN:** Next Hop, because Next Hop compares Subnet NSG and NIC NSG priorities to return the blocking security rule. | **ID:** Next Hop, karena Next Hop membandingkan prioritas NSG subnet dan NSG NIC untuk menampilkan aturan keamanan pemblokir.
  - _Rationale EN_: Next Hop inspects Azure Route Tables/system routes to show where a packet routes next (e.g., Internet, VirtualAppliance, None), not NSG rule drops.
  - _Rationale ID_: Next Hop memeriksa rute UDR/sistem untuk menunjukkan lompatan rute berikutnya, bukan mengevaluasi aturan NSG.

- **Explanation (EN)**: Network Watcher IP Flow Verify verifies if a packet is allowed or denied to/from a VM based on 5-tuple parameters and identifies the exact NSG and rule name responsible. Use Next Hop separately when troubleshooting UDR or BGP routing paths.
- **Explanation (ID)**: Network Watcher IP Flow Verify menguji apakah suatu paket diizinkan atau ditolak berdasarkan 5-tuple serta langsung menunjukkan NSG dan nama aturan penyebabnya. Gunakan Next Hop secara terpisah untuk memeriksa jalur perutean UDR.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0047 — az_monitoring | L2 (Apply / conceptual)

- **EN Stem**: An operations engineer deploys a Recovery Services Vault in Southeast Asia to protect Azure VMs located in both Southeast Asia and Japan East, while also configuring Vault Soft Delete. Why do the Japan East VMs fail to appear in the backup discovery list?
- **ID Stem**: Seorang insinyur operasi membuat Recovery Services Vault di Southeast Asia untuk melindungi VM Azure yang berada di Southeast Asia dan Japan East, sekaligus mengaktifkan Vault Soft Delete. Mengapa VM di Japan East tidak muncul dalam daftar penemuan cadangan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Monitor and Maintain Azure Resources — Azure Backup & Recovery Services Vault | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Soft Delete blocks discovering new VMs in secondary regions until Cross-Region Restore is turned off. | **ID:** Soft Delete memblokir penemuan VM baru di region lain hingga Cross-Region Restore dimatikan.
  - _Rationale EN_: Soft Delete protects deleted backup points for 14 days and never blocks VM discovery; regional colocation is the rule.
  - _Rationale ID_: Soft Delete melindungi data cadangan yang dihapus selama 14 hari dan tidak memblokir penemuan VM.
- [   ] `opt_1`: **EN:** Japan East VMs must be stopped and deallocated before a remote Recovery Services Vault can register their VM Backup Extension. | **ID:** VM Japan East harus di-deallocate lebih dahulu sebelum Recovery Services Vault jarak jauh dapat mendaftarkan ekstensi cadangannya.
  - _Rationale EN_: Azure Backup backs up running VMs online without deallocation, and still cannot protect VMs across regions from a single vault.
  - _Rationale ID_: Azure Backup mencadangkan VM saat tetap menyala, dan tetap terikat aturan kesamaan region vault.
- [   ] `opt_2`: **EN:** Switching the vault redundancy from GRS to LRS unlocks multi-region VM registration inside one vault. | **ID:** Mengubah redundansi vault dari GRS ke LRS membuka pendaftaran VM lintas region dalam satu vault.
  - _Rationale EN_: Vault redundancy (LRS/ZRS/GRS) controls where backup copies replicate, not which VM regions the vault can protect.
  - _Rationale ID_: Redundansi vault hanya mengatur lokasi salinan cadangan, bukan mengizinkan perlindungan VM dari region lain.
- [KEY] `opt_3`: **EN:** Azure VM backup requires the Recovery Services Vault to be deployed in the exact same Azure region as the VMs being protected. | **ID:** Pencadangan Azure VM mewajibkan Recovery Services Vault berada di region Azure yang sama persis dengan VM yang dilindungi.
  - _Rationale EN_: Correct: A vault can only back up Azure IaaS VMs located in the same region; Japan East VMs need their own vault in Japan East.
  - _Rationale ID_: Benar: Satu vault hanya dapat mencadangkan VM Azure di region yang sama; VM Japan East membutuhkan vault di Japan East.

- **Explanation (EN)**: A Recovery Services Vault can only back up Azure VMs residing in the same Azure region as the vault itself. To protect VMs in Japan East, create a vault in Japan East (with GRS + Cross-Region Restore enabled if you need paired-region restores during an outage).
- **Explanation (ID)**: Recovery Services Vault hanya dapat mencadangkan VM Azure yang berlokasi di region yang sama dengan vault tersebut. VM di Japan East harus didaftarkan pada Recovery Services Vault yang dibuat di region Japan East.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0048 — az_monitoring | L2 (Apply / quantitative)

- **EN Stem**: An Azure VM has 400 GB of used disk data. After Azure Backup applies compression, the initial full recovery point consumes 300 GB in the Recovery Services Vault, and daily compressed incremental churn averages 10 GB per day. Assuming a 31-day daily retention policy (1 initial full + 30 subsequent daily incrementals) and no weekly/monthly GFS points yet, how much vault storage is consumed at day 31?
- **ID Stem**: Sebuah Azure VM memiliki 400 GB data disk terpakai. Setelah dikompresi Azure Backup, titik pemulihan penuh awal memakan 300 GB di Recovery Services Vault, dan perubahan inkremental harian terkompresi rata-rata 10 GB per hari. Dengan kebijakan retensi harian 31 hari (1 penuh awal + 30 inkremental harian berikutnya) tanpa titik mingguan/bulanan, berapa kapasitas vault yang terpakai pada hari ke-31?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Monitor and Maintain Azure Resources — Azure Backup Storage Sizing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 600 GB (300 GB initial compressed full plus 30 × 10 GB daily incremental points). | **ID:** 600 GB (300 GB cadangan penuh awal terkompresi ditambah 30 × 10 GB titik inkremental harian).
  - _Rationale EN_: Correct: Azure Backup runs one initial full backup and stores only incremental deltas thereafter: 300 + (30 × 10) = 600 GB.
  - _Rationale ID_: Benar: Azure Backup mengambil satu cadangan penuh awal lalu hanya menyimpan selisih harian: 300 + (30 × 10) = 600 GB.
- [   ] `opt_1`: **EN:** 9,300 GB, because Azure Backup writes a fresh 300 GB full copy into the vault every night for 31 days. | **ID:** 9.300 GB, karena Azure Backup menulis salinan penuh baru sebesar 300 GB setiap malam selama 31 hari.
  - _Rationale EN_: Azure Backup never repeats full 300 GB uploads nightly; every run after day 1 is incremental.
  - _Rationale ID_: Azure Backup tidak mengulang cadangan penuh 300 GB setiap malam; pencadangan setelah hari pertama bersifat inkremental.
- [   ] `opt_2`: **EN:** 710 GB, calculated from 400 GB uncompressed raw disk plus 31 × 10 GB churn. | **ID:** 710 GB, dihitung dari 400 GB kapasitas mentah sebelum kompresi ditambah 31 × 10 GB perubahan.
  - _Rationale EN_: Vault storage bills against the compressed backup footprint (300 GB), and day 1 already includes the initial full state rather than adding day-1 churn on top.
  - _Rationale ID_: Biaya vault dihitung berdasarkan ukuran terkompresi (300 GB), dan hari pertama tidak menambah churn harian di atas cadangan penuh.
- [   ] `opt_3`: **EN:** 310 GB, because Azure Backup merges daily incrementals and deletes historical recovery points after 24 hours. | **ID:** 310 GB, karena Azure Backup menggabungkan inkremental harian dan menghapus titik pemulihan lama setelah 24 jam.
  - _Rationale EN_: To satisfy a 31-day retention policy, all 30 incremental delta blocks must remain stored alongside the base image.
  - _Rationale ID_: Untuk memenuhi retensi 31 hari, seluruh 30 blok perubahan harian tetap disimpan di dalam vault.

- **Explanation (EN)**: Azure Backup performs a single initial full backup (compressed to 300 GB here) and subsequently stores only daily incremental changes. Across a 31-day retention window, vault consumption equals 300 GB + (30 × 10 GB) = 600 GB.
- **Explanation (ID)**: Azure Backup hanya menjalankan satu kali pencadangan penuh awal (terkompresi 300 GB) dan setelahnya hanya menyimpan perubahan inkremental harian. Untuk masa retensi 31 hari, kapasitas vault adalah 300 GB + (30 × 10 GB) = 600 GB.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0049 — az_monitoring | L4 (Evaluate / short_case)

- **EN Stem**: Before an annual audit, a cloud team needs to validate that 20 production Azure VMs replicated via Azure Site Recovery (ASR) from East US to West US can boot cleanly and pass application smoke tests—without halting ongoing replication or impacting live East US production users. How should the drill be executed?
- **ID Stem**: Menjelang audit tahunan, tim cloud perlu membuktikan bahwa 20 VM produksi Azure yang direplikasi melalui Azure Site Recovery (ASR) dari East US ke West US dapat menyala mulus dan lolos uji aplikasi tanpa menghentikan replikasi berjalan atau mengganggu pengguna produksi East US. Bagaimana simulasi ini harus dijalankan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Monitor and Maintain Azure Resources — Azure Site Recovery Test Failover | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Restore Azure Backup snapshots directly over the existing East US VM disks to verify boot integrity. | **ID:** Pulihkan snapshot Azure Backup langsung menimpa disk VM East US yang sedang berjalan untuk memeriksa integritas boot.
  - _Rationale EN_: Overwriting East US production disks causes data loss and tests backups rather than ASR regional failover.
  - _Rationale ID_: Menimpa disk produksi East US merusak data aktif dan tidak menguji kesiapan failover lintas region ASR.
- [KEY] `opt_1`: **EN:** Run an ASR Test Failover into an isolated West US VNet, verify smoke tests, then Clean Up Test Failover. | **ID:** Jalankan ASR Test Failover ke VNet West US terisolasi, verifikasi uji aplikasi, lalu Clean Up Test Failover.
  - _Rationale EN_: Correct: Test Failover leaves primary VMs and ongoing replication untouched while booting cloned test VMs in an isolated network.
  - _Rationale ID_: Benar: Test Failover membiarkan VM utama dan replikasi tetap berjalan sambil menyalakan kloningan VM uji di VNet terisolasi.
- [   ] `opt_2`: **EN:** Trigger an ASR Planned Failover to West US during business hours and manually fail back after smoke tests finish. | **ID:** Picu ASR Planned Failover ke West US pada jam kerja lalu lakukan failback manual setelah uji aplikasi selesai.
  - _Rationale EN_: Planned Failover shuts down the source East US VMs and switches production direction, causing production downtime.
  - _Rationale ID_: Planned Failover mematikan VM sumber di East US dan memindahkan beban produksi sehingga mengganggu pengguna aktif.
- [   ] `opt_3`: **EN:** Run an Unplanned Failover into the peered production Hub VNet so West US test VMs share active domain controllers. | **ID:** Jalankan Unplanned Failover ke Hub VNet produksi yang ter-peer agar VM uji West US berbagi domain controller aktif.
  - _Rationale EN_: Connecting cloned test VMs with identical hostnames/IPs to a peered production VNet causes split-brain AD and IP conflicts.
  - _Rationale ID_: Menghubungkan VM uji beridentitas sama ke VNet produksi menyebabkan konflik IP dan split-brain Active Directory.

- **Explanation (EN)**: ASR Test Failover creates cloned VMs from the latest (or app-consistent) recovery point inside an isolated target VNet in the recovery region. Production VMs and continuous replication continue uninterrupted, and "Clean Up Test Failover" deletes the test resources afterward.
- **Explanation (ID)**: ASR Test Failover menyalakan kloningan VM dari titik pemulihan di dalam VNet terisolasi pada region pemulihan tanpa mematikan VM produksi maupun menghentikan replikasi. Setelah verifikasi selesai, jalankan Clean Up Test Failover.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## AZURE-AZ-104-0050 — az_monitoring | L5 (Synthesize / situational_judgment)

- **EN Stem**: Every Sunday from 01:00 to 04:00, automated OS patching triggers false-positive high-CPU and reboot alerts across 80 VMs. The operations manager wants to silence pager notifications during that 3-hour maintenance window without disabling the underlying alert rules or losing audit visibility of fired alerts. What should be configured?
- **ID Stem**: Setiap hari Minggu pukul 01:00 hingga 04:00, penambalan OS otomatis memicu peringatan CPU tinggi dan reboot palsu pada 80 VM. Manajer operasi ingin membungkam notifikasi pager selama jendela pemeliharaan 3 jam tersebut tanpa menonaktifkan aturan peringatan maupun menghilangkan catatan riwayat peringatan. Apa yang harus dikonfigurasi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-MS-AZ104-LEARN` — Study Guide for Exam AZ-104: Microsoft Azure Administrator (Section: Monitor and Maintain Azure Resources — Alert Processing Rules & Maintenance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable Azure Policy Deny effect on Microsoft.Insights/metricAlerts during Sunday mornings. | **ID:** Aktifkan efek Azure Policy Deny pada Microsoft.Insights/metricAlerts selama Minggu pagi.
  - _Rationale EN_: Azure Policy Deny governs ARM resource creation/updates, not runtime alert notification suppression.
  - _Rationale ID_: Azure Policy Deny mengatur pembuatan resource ARM, bukan meredam notifikasi peringatan yang sedang berjalan.
- [   ] `opt_1`: **EN:** Set the Metric Alert evaluation frequency to 24 hours so patching spikes are smoothed below threshold. | **ID:** Ubah frekuensi evaluasi Metric Alert menjadi 24 jam agar lonjakan saat patching rata di bawah ambang batas.
  - _Rationale EN_: Reducing evaluation granularity to 24 hours blinds real-time incident detection all week.
  - _Rationale ID_: Mengubah evaluasi menjadi 24 jam melumpuhkan deteksi insiden cepat sepanjang minggu.
- [KEY] `opt_2`: **EN:** Create an Alert Processing Rule that suppresses notifications on a recurring Sunday 01:00–04:00 schedule. | **ID:** Buat Alert Processing Rule untuk menekan notifikasi berulang pada jadwal Minggu 01:00–04:00.
  - _Rationale EN_: Correct: Alert Processing Rules suppress Action Group notifications during scheduled maintenance while alerts still evaluate and log normally in the portal.
  - _Rationale ID_: Benar: Alert Processing Rule menunda/menekan pengiriman Action Group saat jadwal pemeliharaan sementara evaluasi dan log peringatan tetap tercatat.
- [   ] `opt_3`: **EN:** Delete the Action Group every Saturday night and recreate it via an ARM template on Sunday morning. | **ID:** Hapus Action Group setiap Sabtu malam lalu buat ulang memakai templat ARM pada Minggu pagi.
  - _Rationale EN_: Deleting and recreating Action Groups breaks rule references and risks leaving alerts unrouted if automation fails.
  - _Rationale ID_: Menghapus dan membuat ulang Action Group berisiko memutus tautan aturan peringatan jika otomasi gagal.

- **Explanation (EN)**: Azure Monitor Alert Processing Rules (successor to Action Rules) apply overrides—such as suppressing Action Group notifications during planned recurring maintenance windows—across a scope of resources while preserving full alert evaluation and state history.
- **Explanation (ID)**: Azure Monitor Alert Processing Rules memungkinkan penekanan notifikasi Action Group secara terjadwal selama jendela pemeliharaan rutin pada cakupan resource tertentu, sambil tetap mengevaluasi dan mencatat seluruh riwayat peringatan di portal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

