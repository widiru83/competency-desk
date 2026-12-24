# SME Offline Review Sheet — K8S-TERRAFORM-DEVOPS (v1.1.0)

- **Generated**: `2026-12-23T23:56:30.525Z`
- **Package Version**: `v1.1.0`
- **Package SHA-256**: `df384ea0f74febb5e7d8daeb456c1ce1a6bb5587998be9a4bf062ccda3cb4609`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## K8S-TERRAFORM-DEVOPS-0001 — k8s_arch_iac | L1 (Understand / conceptual)

- **EN Stem**: Platform architects are sizing a highly available Kubernetes control plane across availability zones. Which component communicates directly with the etcd cluster, and how many members must remain healthy to maintain Raft quorum in a 5-member etcd topology?
- **ID Stem**: Arsitek platform merancang control plane Kubernetes berkeandalan tinggi lintas zona ketersediaan. Komponen mana yang berkomunikasi langsung dengan klaster etcd, dan berapa anggota yang harus tetap sehat untuk menjaga kuorum Raft pada topologi etcd 5 anggota?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Control Plane & etcd Consensus | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both kube-scheduler and kube-apiserver write to etcd, requiring 4 healthy members for quorum. | **ID:** Baik kube-scheduler maupun kube-apiserver menulis ke etcd, membutuhkan 4 anggota sehat untuk kuorum.
  - _Rationale EN_: kube-scheduler watches and binds Pods through kube-apiserver rather than writing directly to etcd, and quorum is 3 rather than 4.
  - _Rationale ID_: kube-scheduler berkomunikasi lewat kube-apiserver tanpa menulis langsung ke etcd, dan batas kuorum adalah 3, bukan 4.
- [   ] `opt_1`: **EN:** kube-controller-manager syncs Pod state straight to etcd, needing 2 healthy nodes for quorum. | **ID:** kube-controller-manager menyinkronkan state Pod langsung ke etcd dengan syarat 2 node sehat.
  - _Rationale EN_: Controllers interact exclusively via kube-apiserver APIs, and 2 of 5 members cannot form a Raft majority.
  - _Rationale ID_: Controller hanya berinteraksi melalui kube-apiserver, dan 2 dari 5 anggota tidak memenuhi mayoritas kuorum Raft.
- [   ] `opt_2`: **EN:** kubelet agents persist container status directly to etcd using local node certificates. | **ID:** Agen kubelet menyimpan status kontainer langsung ke etcd memakai sertifikat node lokal.
  - _Rationale EN_: Worker-node kubelets report status strictly to kube-apiserver and never connect directly to etcd.
  - _Rationale ID_: kubelet pada node pekerja hanya melapor ke kube-apiserver dan tidak pernah terhubung langsung ke etcd.
- [KEY] `opt_3`: **EN:** kube-apiserver alone writes to etcd, and at least 3 healthy etcd members keep quorum. | **ID:** kube-apiserver sendiri yang menulis ke etcd, dan minimal 3 anggota sehat menjaga kuorum.
  - _Rationale EN_: Correct: kube-apiserver is the sole etcd client in Kubernetes, and Raft majority quorum is floor(5/2)+1 = 3 members.
  - _Rationale ID_: Benar: kube-apiserver adalah satu-satunya komponen yang mengakses etcd langsung, dan mayoritas Raft adalah floor(5/2)+1 = 3 anggota.

- **Explanation (EN)**: In Kubernetes, kube-apiserver is the exclusive control-plane interface to etcd. A 5-node etcd cluster tolerates 2 node failures because Raft consensus requires a strict majority of floor(N/2)+1 = 3 members.
- **Explanation (ID)**: Di Kubernetes, hanya kube-apiserver yang berbicara langsung ke etcd. Klaster etcd 5 node menoleransi kegagalan 2 node karena konsensus Raft mewajibkan mayoritas (5/2)+1 = 3 anggota.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0002 — k8s_arch_iac | L2 (Apply / situational_judgment)

- **EN Stem**: Security engineers defined one reusable ClusterRole named app-deployer with read/write permissions on Deployments and Services. A junior SRE needs those exact permissions limited solely to the payments-prod namespace. Which RBAC binding enforces this boundary?
- **ID Stem**: Insinyur keamanan mendefinisikan satu ClusterRole bernama app-deployer yang berisi izin baca/tulis Deployment dan Service. Seorang SRE junior membutuhkan izin tersebut khusus hanya di namespace payments-prod. Binding RBAC mana yang menegakkan batas ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes RBAC — RoleBinding & ClusterRole | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Create a RoleBinding in payments-prod referencing ClusterRole app-deployer. | **ID:** Buat RoleBinding di namespace payments-prod yang merujuk ClusterRole app-deployer.
  - _Rationale EN_: Correct: A RoleBinding referencing a ClusterRole restricts all permissions defined in that ClusterRole strictly to the RoleBinding namespace.
  - _Rationale ID_: Benar: RoleBinding yang merujuk ClusterRole membatasi seluruh izin ClusterRole tersebut hanya berlaku di dalam namespace tempat RoleBinding dibuat.
- [   ] `opt_1`: **EN:** Create a ClusterRoleBinding with namespace: payments-prod inside metadata. | **ID:** Buat ClusterRoleBinding dengan field namespace: payments-prod pada bagian metadata.
  - _Rationale EN_: ClusterRoleBindings are cluster-scoped resources; ignoring or attaching namespace grants permissions across all namespaces.
  - _Rationale ID_: ClusterRoleBinding bersifat lintas klaster; mencantumkan namespace tidak membatasi cakupannya ke satu namespace.
- [   ] `opt_2`: **EN:** Attach a RoleBinding inside kube-system referencing a local Role in default. | **ID:** Pasang RoleBinding di kube-system yang merujuk Role lokal di namespace default.
  - _Rationale EN_: A RoleBinding can only reference a Role in its own namespace or a ClusterRole, never a Role in a different namespace.
  - _Rationale ID_: RoleBinding hanya bisa merujuk Role di namespace yang sama atau ClusterRole, tidak bisa merujuk Role di namespace lain.
- [   ] `opt_3`: **EN:** Grant the SRE User system:masters group membership restricted via NetworkPolicy. | **ID:** Berikan keanggotaan grup system:masters kepada SRE lalu batasi lewat NetworkPolicy.
  - _Rationale EN_: system:masters bypasses Kubernetes RBAC authorization completely, and NetworkPolicy filters Pod packets rather than API calls.
  - _Rationale ID_: Grup system:masters melewati seluruh pengecekan RBAC Kubernetes dan NetworkPolicy tidak menyaring otorisasi API.

- **Explanation (EN)**: Kubernetes allows a RoleBinding to reference a ClusterRole so administrators can define common permissions once and enforce them strictly inside one target namespace.
- **Explanation (ID)**: Kubernetes mengizinkan RoleBinding merujuk ClusterRole sehingga definisi izin standar cukup dibuat sekali namun cakupannya dibatasi ketat pada satu namespace.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0003 — k8s_arch_iac | L3 (Analyze / analytical)

- **EN Stem**: Auditors flagged static, non-expiring ServiceAccount Secrets mounted into stateless web Pods on a Kubernetes 1.30 cluster. Most web Pods need zero Kubernetes API access, while one metrics sidecar needs short-lived tokens scoped to a specific audience. What should you configure?
- **ID Stem**: Auditor menyoroti Secret ServiceAccount statis tanpa kedaluwarsa yang terpasang di Pod web stateless pada klaster Kubernetes 1.30. Sebagian besar Pod web tidak butuh akses API Kubernetes, sedangkan satu sidecar metrik perlu token singkat bertarget audience tertentu. Apa yang harus dikonfigurasi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes ServiceAccount TokenRequest & Projected Volumes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete the default ServiceAccount in each application namespace before deploying workloads. | **ID:** Hapus ServiceAccount default di setiap namespace aplikasi sebelum mendeploy beban kerja.
  - _Rationale EN_: The Kubernetes ServiceAccount admission controller immediately recreates the default ServiceAccount in any active namespace.
  - _Rationale ID_: Kontroler ServiceAccount Kubernetes akan segera membuat ulang ServiceAccount default secara otomatis di namespace aktif.
- [KEY] `opt_1`: **EN:** Set automountServiceAccountToken: false and mount a projected TokenRequest volume. | **ID:** Atur automountServiceAccountToken: false dan pasang volume projected TokenRequest.
  - _Rationale EN_: Correct: Disabling automount removes unnecessary tokens from web Pods, while projected serviceAccountToken volumes issue time-limited, audience-bound JWTs.
  - _Rationale ID_: Benar: Menonaktifkan automount menghilangkan token tak perlu di Pod web, sementara volume projected serviceAccountToken menerbitkan JWT berbatas waktu dan audience.
- [   ] `opt_2`: **EN:** Create manual kubernetes.io/service-account-token Secrets and mount them read-only. | **ID:** Buat Secret manual bertipe kubernetes.io/service-account-token dan pasang sebagai read-only.
  - _Rationale EN_: Legacy kubernetes.io/service-account-token Secrets never expire and reintroduce static credential exposure.
  - _Rationale ID_: Secret legacy bertipe kubernetes.io/service-account-token tidak memiliki masa kedaluwarsa sehingga tetap berisiko kebocoran statis.
- [   ] `opt_3`: **EN:** Share the cluster-admin kubeconfig inside a ConfigMap mounted across all application Pods. | **ID:** Bagikan berkas kubeconfig cluster-admin di dalam ConfigMap ke seluruh Pod aplikasi.
  - _Rationale EN_: Embedding cluster-admin kubeconfig in plaintext ConfigMaps grants unrestricted control-plane privileges to any compromised Pod.
  - _Rationale ID_: Menyimpan kubeconfig cluster-admin di ConfigMap memberi hak akses penuh tanpa batas bila Pod disusupi.

- **Explanation (EN)**: Since Kubernetes 1.24+, auto-generated static Secret tokens are replaced by time-bound, audience-scoped TokenRequest projected volumes, and Pods without API needs should set automountServiceAccountToken: false.
- **Explanation (ID)**: Di Kubernetes modern, token statis Secret digantikan oleh volume proyeksi TokenRequest berbatas waktu dan audience, sedangkan Pod tanpa kebutuhan API disarankan memakai automountServiceAccountToken: false.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0004 — k8s_arch_iac | L2 (Apply / situational_judgment)

- **EN Stem**: An operations engineer must upgrade a multi-node kubeadm cluster from v1.30.2 to v1.31.1 without breaking running workloads or Kubernetes version skew limits. Which upgrade sequence is correct on the first control-plane node?
- **ID Stem**: Seorang insinyur operasi harus memperbarui klaster kubeadm multi-node dari v1.30.2 ke v1.31.1 tanpa mengganggu beban kerja aktif atau melanggar batas version skew Kubernetes. Urutan pembaruan mana yang benar pada node control-plane pertama?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: kubeadm Cluster Upgrade Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run kubeadm upgrade node on the first control plane without upgrading the kubeadm binary. | **ID:** Jalankan kubeadm upgrade node pada control plane pertama tanpa memperbarui biner kubeadm.
  - _Rationale EN_: The old v1.30 kubeadm binary cannot install v1.31 manifests, and the first control plane uses kubeadm upgrade apply rather than node.
  - _Rationale ID_: Biner kubeadm lama tidak memuat manifes v1.31, dan node control-plane pertama wajib memakai kubeadm upgrade apply.
- [   ] `opt_1`: **EN:** Delete etcd static Pod manifests manually before upgrading kubectl and restarting containerd. | **ID:** Hapus manifes Pod statis etcd secara manual sebelum memperbarui kubectl dan me-restart containerd.
  - _Rationale EN_: Deleting etcd manifests stops the cluster datastore and risks cluster outage or quorum loss.
  - _Rationale ID_: Menghapus manifes etcd mematikan penyimpanan klaster dan berisiko merusak kuorum.
- [KEY] `opt_2`: **EN:** Upgrade kubeadm, run kubeadm upgrade apply v1.31.1, drain, upgrade kubelet/kubectl, uncordon. | **ID:** Perbarui kubeadm, jalankan kubeadm upgrade apply v1.31.1, drain, upgrade kubelet, uncordon.
  - _Rationale EN_: Correct: Upgrading kubeadm and running kubeadm upgrade apply first updates control-plane static Pods before draining and upgrading kubelet.
  - _Rationale ID_: Benar: Memperbarui kubeadm dan menjalankan kubeadm upgrade apply terlebih dulu memperbarui komponen control plane sebelum drain dan upgrade kubelet.
- [   ] `opt_3`: **EN:** Upgrade kubelet on all worker nodes first, then run kubeadm upgrade node on the primary control plane. | **ID:** Perbarui kubelet di semua node pekerja terlebih dahulu, baru jalankan kubeadm upgrade node di control plane utama.
  - _Rationale EN_: Upgrading worker kubelets ahead of kube-apiserver violates the Kubernetes version skew policy (kubelet must never exceed kube-apiserver).
  - _Rationale ID_: Memperbarui kubelet pekerja mendahului kube-apiserver melanggar aturan version skew Kubernetes.

- **Explanation (EN)**: Per kubeadm official docs, upgrade the primary control-plane node first (kubeadm package -> kubeadm upgrade apply -> drain -> kubelet/kubectl -> uncordon), then secondary control planes (kubeadm upgrade node) and drained workers.
- **Explanation (ID)**: Sesuai dokumentasi kubeadm, perbarui node control-plane pertama terlebih dahulu (kubeadm -> kubeadm upgrade apply -> drain -> kubelet/kubectl -> uncordon), kemudian control plane tambahan dan pekerja.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0005 — k8s_arch_iac | L2 (Apply / situational_judgment)

- **EN Stem**: A platform team reorganizes root-level Terraform resources into a new module.db_cluster module while managing a live production RDS instance. How should they refactor the HCL configuration across Git pull requests so Terraform updates state addresses without destroying the database?
- **ID Stem**: Tim platform menata ulang resource Terraform tingkat root ke dalam modul baru module.db_cluster sementara instance RDS produksi sedang aktif. Bagaimana cara merefaktor konfigurasi HCL di pull request Git agar Terraform memperbarui alamat state tanpa menghancurkan basis data?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — Refactoring with moved Blocks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rename the resource block in HCL and run terraform apply -refresh-only. | **ID:** Ubah nama blok resource di HCL lalu jalankan terraform apply -refresh-only.
  - _Rationale EN_: -refresh-only syncs state to real infrastructure attributes without renaming state addresses, leaving the next apply to destroy/recreate.
  - _Rationale ID_: -refresh-only hanya menyelaraskan atribut infrastruktur ke state tanpa memindahkan alamat resource sehingga apply berikutnya tetap menghancurkan DB.
- [   ] `opt_1`: **EN:** Delete the resource block, apply once, and run terraform taint on the module. | **ID:** Hapus blok resource, jalankan apply sekali, lalu jalankan terraform taint pada modul.
  - _Rationale EN_: Deleting and applying destroys the live production database immediately, and taint forces recreation.
  - _Rationale ID_: Menghapus blok dan menjalankan apply akan langsung menghapus basis data produksi aktif.
- [   ] `opt_2`: **EN:** Edit terraform.tfstate JSON manually across every developer laptop via terraform state push -force. | **ID:** Sunting JSON terraform.tfstate secara manual di laptop tiap pengembang lewat terraform state push -force.
  - _Rationale EN_: Hand-editing JSON state outside CI/CD risks serial corruption and breaks automated multi-environment Git workflows.
  - _Rationale ID_: Menyunting JSON state secara manual berisiko merusak serial state dan menyulitkan alur otomatisasi CI/CD lintas lingkungan.
- [KEY] `opt_3`: **EN:** Add a moved block from aws_db_instance.main to module.db_cluster.aws_db_instance.main. | **ID:** Tambahkan blok moved dari aws_db_instance.main ke module.db_cluster.aws_db_instance.main.
  - _Rationale EN_: Correct: Config-driven moved blocks track address transitions declaratively in Git and update state in-place during normal plan/apply.
  - _Rationale ID_: Benar: Blok moved deklaratif melacak perpindahan alamat di Git dan memperbarui state secara langsung saat plan/apply tanpa menghapus resource.

- **Explanation (EN)**: Terraform moved blocks enable safe, code-reviewed state address refactoring across modules and resource renames during standard plan/apply runs without destroying live infrastructure.
- **Explanation (ID)**: Blok moved pada Terraform memungkinkan pemindahan alamat resource dan modul secara deklaratif dan aman melalui peninjauan kode tanpa menghapus infrastruktur aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0006 — k8s_arch_iac | L2 (Apply / situational_judgment)

- **EN Stem**: An infrastructure team is handing management of a live Route 53 hosted zone to another repository and must remove it from the current Terraform state via a peer-reviewed pull request without deleting the live DNS zone in AWS. Which Terraform 1.12 construct achieves this?
- **ID Stem**: Tim infrastruktur menyerahkan pengelolaan zona DNS Route 53 aktif ke repositori lain dan harus mengeluarkannya dari state Terraform saat ini melalui pull request tanpa menghapus zona DNS di AWS. Konstruk Terraform 1.12 mana yang mencapai hal ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — Declarative import & removed Blocks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Replace the resource block with a removed block setting lifecycle { destroy = false }. | **ID:** Ganti blok resource dengan blok removed yang mengatur lifecycle { destroy = false }.
  - _Rationale EN_: Correct: The declarative removed block with destroy = false removes the resource from Terraform state during apply while leaving the live AWS DNS zone intact.
  - _Rationale ID_: Benar: Blok removed dengan destroy = false mengeluarkan resource dari state Terraform saat apply tanpa menghapus zona DNS aktif di AWS.
- [   ] `opt_1`: **EN:** Remove the resource block from HCL and add prevent_destroy = true inside a locals block. | **ID:** Hapus blok resource dari HCL dan tambahkan prevent_destroy = true di dalam blok locals.
  - _Rationale EN_: Deleting the resource block triggers a destroy plan, and prevent_destroy is only valid inside a resource lifecycle block.
  - _Rationale ID_: Menghapus blok resource memicu rencana penghancuran, dan prevent_destroy hanya valid di dalam blok lifecycle resource.
- [   ] `opt_2`: **EN:** Add an import block with id = "" so Terraform resets the state tracking cleanly. | **ID:** Tambahkan blok import dengan id = "" agar Terraform mereset pelacakan state dengan bersih.
  - _Rationale EN_: import blocks onboard existing cloud resources into state rather than forgetting them, and an empty ID causes a plan error.
  - _Rationale ID_: Blok import berfungsi memasukkan resource yang sudah ada ke dalam state, bukan mengeluarkannya dari state.
- [   ] `opt_3`: **EN:** Run terraform destroy -target=aws_route53_zone.main and re-create it in the new repo. | **ID:** Jalankan terraform destroy -target=aws_route53_zone.main lalu buat ulang di repositori baru.
  - _Rationale EN_: Destroying the live production Route 53 hosted zone causes an immediate DNS resolution outage.
  - _Rationale ID_: Menjalankan terraform destroy pada zona Route 53 aktif menyebabkan pemadaman resolusi DNS seketika.

- **Explanation (EN)**: Terraform 1.7+ / 1.12 supports config-driven removed blocks with lifecycle { destroy = false } so CI/CD pipelines can remove resources from state safely via GitOps without running ad-hoc state rm commands.
- **Explanation (ID)**: Terraform modern mendukung blok removed dengan lifecycle { destroy = false } agar pipeline CI/CD dapat melepaskan pelacakan resource dari state secara deklaratif tanpa menghapus aset cloud.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0007 — k8s_arch_iac | L5 (Evaluate / complex_case)

- **EN Stem**: Security compliance forbids storing database master passwords inside Terraform state files or saved plan artifacts, even when encrypted. Using Terraform 1.12, how can engineers generate or fetch a password and provision an RDS instance without persisting the secret in state?
- **ID Stem**: Kepatuhan keamanan melarang penyimpanan kata sandi utama basis data di berkas state atau artefak plan Terraform, meski terenkripsi. Menggunakan Terraform 1.12, bagaimana cara menghasilkan atau mengambil kata sandi untuk RDS tanpa menyimpannya ke state?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — Ephemeral Resources & Write-Only Arguments | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Store the password in a terraform.tfvars file committed alongside an ignore_changes lifecycle rule. | **ID:** Simpan kata sandi di berkas terraform.tfvars disertai aturan lifecycle ignore_changes.
  - _Rationale EN_: Committing secrets in tfvars leaks them in Git history and initial apply still records the password attribute in state.
  - _Rationale ID_: Menyimpan rahasia di tfvars membocorkannya di riwayat Git dan apply awal tetap mencatat atribut sandi di state.
- [KEY] `opt_1`: **EN:** Pass an ephemeral resource into write-only (_wo) RDS arguments. | **ID:** Teruskan resource ephemeral ke argumen write-only (_wo) RDS.
  - _Rationale EN_: Correct: Ephemeral values exist in memory during the Terraform run and write-only arguments (_wo with _wo_version) are never written to state or plan files.
  - _Rationale ID_: Benar: Nilai ephemeral hidup sementara di memori saat eksekusi dan argumen write-only (_wo) tidak pernah disimpan ke berkas state atau plan.
- [   ] `opt_2`: **EN:** Mark a regular random_password resource output with sensitive = true. | **ID:** Tandai output resource random_password biasa dengan sensitive = true.
  - _Rationale EN_: sensitive = true redacts CLI terminal display only; Terraform still stores the plaintext value inside terraform.tfstate.
  - _Rationale ID_: sensitive = true hanya menyembunyikan tampilan di terminal CLI; Terraform tetap menyimpan nilai aslinya di dalam terraform.tfstate.
- [   ] `opt_3`: **EN:** Base64-encode the password via locals before passing it to the standard password argument. | **ID:** Enkode kata sandi memakai base64 di blok locals sebelum diteruskan ke argumen password standar.
  - _Rationale EN_: Base64 encoding is trivially reversible and still persists the secret string inside Terraform state.
  - _Rationale ID_: Pengkodean base64 bukan enkripsi dan tetap menyimpan string rahasia ke dalam berkas state.

- **Explanation (EN)**: Introduced across Terraform 1.10–1.12 (covered in Terraform Associate 004), ephemeral resources/variables combined with write-only resource arguments (_wo) allow secret injection at apply time with zero persistence in state or plan artifacts.
- **Explanation (ID)**: Fitur ephemeral dan argumen write-only (_wo) pada Terraform 1.11/1.12 (cakupan ujian Associate 004) menjaga kredensial tetap berada di memori saat eksekusi tanpa pernah tertulis ke state atau plan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0008 — k8s_arch_iac | L3 (Analyze / analytical)

- **EN Stem**: After Terraform provisions an ingress load balancer, engineers want a continuous assertion inside HCL that queries the endpoint health status and emits a non-blocking warning if it returns non-200, without failing the entire apply pipeline. Which Terraform 1.12 block fits?
- **ID Stem**: Setelah Terraform membuat load balancer ingress, tim ingin asersi kontinu di dalam HCL yang memeriksa status kesehatan endpoint dan memberi peringatan tanpa menghentikan pipeline apply jika respons bukan 200. Blok Terraform 1.12 mana yang sesuai?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — Custom Checks, Validations & Lifecycle Conditions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** An input variable validation block querying the live endpoint URL. | **ID:** Blok validation variabel input yang melakukan kueri ke URL endpoint aktif.
  - _Rationale EN_: Variable validation runs before resources exist, cannot reference data sources, and raises hard errors rather than warnings.
  - _Rationale ID_: Validasi variabel hanya memeriksa nilai input statis sebelum resource dibuat dan memicu error keras.
- [   ] `opt_1`: **EN:** A lifecycle precondition block inside a local-exec provisioner. | **ID:** Blok lifecycle precondition di dalam provisioner local-exec.
  - _Rationale EN_: Provisioners do not host lifecycle precondition blocks, and preconditions abort applies upon failure.
  - _Rationale ID_: Provisioner tidak mendukung blok lifecycle precondition, dan precondition menghentikan apply saat gagal.
- [KEY] `opt_2`: **EN:** A check block containing a scoped data "http" block and an assert condition. | **ID:** Blok check yang berisi blok data "http" terlingkup dan kondisi assert.
  - _Rationale EN_: Correct: check blocks execute after resources update and raise non-blocking warnings on failed assertions instead of aborting terraform apply.
  - _Rationale ID_: Benar: Blok check dieksekusi setelah pembaruan resource dan mengeluarkan peringatan non-fatal jika asersi gagal tanpa membatalkan apply.
- [   ] `opt_3`: **EN:** A lifecycle postcondition block attached directly to the load balancer resource. | **ID:** Blok lifecycle postcondition yang dipasang langsung pada resource load balancer.
  - _Rationale EN_: A failed postcondition produces a hard error that halts terraform apply and marks the run as failed.
  - _Rationale ID_: Kegagalan postcondition menghasilkan error keras yang menggagalkan seluruh eksekusi terraform apply.

- **Explanation (EN)**: Terraform check blocks run scoped assertions (including scoped data sources) and report warnings without blocking applies, whereas variable validation, preconditions, and postconditions enforce hard blocking errors.
- **Explanation (ID)**: Blok check Terraform menjalankan asersi (termasuk data source terlingkup) dan melaporkan peringatan tanpa membatalkan apply, berbeda dari validation, precondition, dan postcondition yang memblokir eksekusi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0009 — k8s_arch_iac | L1 (Understand / conceptual)

- **EN Stem**: An enterprise operates 40 Terraform workspaces in HCP Terraform across AWS and Kubernetes teams. Security leads must block any apply that creates unencrypted storage across all 40 workspaces and share OIDC workload identity variables centrally. Which HCP Terraform features provide both?
- **ID Stem**: Perusahaan mengelola 40 workspace Terraform di HCP Terraform lintas tim AWS dan Kubernetes. Tim keamanan harus memblokir setiap apply yang membuat penyimpanan tak terenkripsi di seluruh 40 workspace sekaligus membagikan variabel identitas OIDC secara terpusat. Fitur HCP Terraform mana yang menyediakan keduanya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform Associate 004 — HCP Terraform Policy Sets & Variable Sets | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch all 40 workspaces to Local Execution mode with git pre-commit shell hooks. | **ID:** Ubah seluruh 40 workspace ke mode Eksekusi Lokal dengan hook shell pre-commit Git.
  - _Rationale EN_: Local execution disables centralized remote state locking, speculative PR checks, and enforced server-side policy gates.
  - _Rationale ID_: Eksekusi lokal menonaktifkan penguncian state terpusat, speculative plan PR, dan penegakan kebijakan di sisi server.
- [   ] `opt_1`: **EN:** Duplicate identical terraform.tfvars files inside every module subdirectory. | **ID:** Gandakan berkas terraform.tfvars identik ke setiap subdirektori modul.
  - _Rationale EN_: Duplicating tfvars fragments credential management and provides zero automated policy enforcement.
  - _Rationale ID_: Menggandakan tfvars memecah pengelolaan konfigurasi dan tidak memberikan penegakan kebijakan otomatis.
- [   ] `opt_2`: **EN:** Configure Terraform Private Registry tags to block plan execution on unencrypted resources. | **ID:** Atur tag Private Registry Terraform untuk memblokir eksekusi plan pada resource tak terenkripsi.
  - _Rationale EN_: The Private Registry versions and distributes reusable modules rather than enforcing runtime plan-to-apply compliance checks.
  - _Rationale ID_: Private Registry berfungsi mendistribusikan versi modul, bukan mengevaluasi kepatuhan rencana infrastruktur saat runtime.
- [KEY] `opt_3`: **EN:** Attach an organization-wide Policy Set (OPA/Sentinel) and a shared Variable Set. | **ID:** Pasang Policy Set tingkat organisasi (OPA/Sentinel) dan Variable Set bersama.
  - _Rationale EN_: Correct: Policy Sets evaluate every workspace plan before apply, while Variable Sets distribute shared OIDC/provider settings across selected workspaces.
  - _Rationale ID_: Benar: Policy Set memeriksa setiap rencana eksekusi sebelum apply, sedangkan Variable Set menyebarkan variabel OIDC/konfigurasi secara terpusat.

- **Explanation (EN)**: HCP Terraform enforces centralized governance via Policy Sets (Sentinel or OPA evaluated between plan and apply) and eliminates credential duplication via organization Variable Sets.
- **Explanation (ID)**: HCP Terraform menegakkan tata kelola terpusat melalui Policy Set (Sentinel/OPA di antara plan dan apply) serta menstandarkan konfigurasi lintas workspace memakai Variable Set.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0010 — k8s_arch_iac | L3 (Analyze / analytical)

- **EN Stem**: An IAM module uses count = length(var.service_users) over a list ["alice", "bob", "carol"]. When "bob" leaves the team and is removed from the list, terraform plan shows "carol" being destroyed and recreated. Why did this happen and how do you fix it permanently?
- **ID Stem**: Sebuah modul IAM memakai count = length(var.service_users) pada daftar ["alice", "bob", "carol"]. Saat "bob" keluar dan dihapus dari daftar, terraform plan berencana menghancurkan dan membuat ulang "carol". Mengapa hal ini terjadi dan bagaimana perbaikan permanennya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — for_each vs count Meta-Arguments | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Refactor count to for_each = toset(var.service_users) with moved blocks. | **ID:** Refaktor count ke for_each = toset(var.service_users) memakai blok moved.
  - _Rationale EN_: Correct: Removing index 1 shifted "carol" from [2] to [1]; refactoring to for_each keys each instance by username so removals only touch the deleted user.
  - _Rationale ID_: Benar: Menghapus indeks 1 menggeser "carol" dari [2] ke [1]; memakai for_each mengunci identitas per nama pengguna sehingga penghapusan hanya menyentuh user terkait.
- [   ] `opt_1`: **EN:** Add depends_on = [var.service_users] to preserve list ordering in state. | **ID:** Tambahkan depends_on = [var.service_users] untuk menjaga urutan daftar di state.
  - _Rationale EN_: depends_on only accepts resource/module references (not variables) and does not alter count integer indexing.
  - _Rationale ID_: depends_on hanya menerima referensi resource atau modul dan tidak mengubah cara pengindeksan numerik count.
- [   ] `opt_2`: **EN:** Replace count with a dynamic block inside the IAM user resource. | **ID:** Ganti count dengan blok dynamic di dalam resource IAM user.
  - _Rationale EN_: dynamic blocks generate repeated nested configuration blocks inside a single resource, not multiple distinct top-level resources.
  - _Rationale ID_: Blok dynamic hanya menghasilkan sub-blok berulang di dalam satu resource, bukan banyak resource terpisah.
- [   ] `opt_3`: **EN:** Pass -parallelism=1 during terraform apply so Terraform preserves existing user indexes. | **ID:** Berikan flag -parallelism=1 saat terraform apply agar Terraform mempertahankan indeks user lama.
  - _Rationale EN_: -parallelism=1 controls concurrent API calls only and cannot prevent count index shifting.
  - _Rationale ID_: -parallelism=1 hanya membatasi jumlah eksekusi paralel API dan tidak memengaruhi perubahan indeks count.

- **Explanation (EN)**: Because count addresses instances by positional integer index, removing any element except the last shifts subsequent indexes. Switching to for_each keys resources by stable string keys, using moved blocks for zero-downtime migration.
- **Explanation (ID)**: Karena count memakai indeks posisi angka, penghapusan elemen tengah menggeser indeks berikutnya. Menggunakan for_each mengaitkan resource pada key string stabil dan dapat dimigrasi aman memakai blok moved.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0011 — k8s_arch_iac | L2 (Apply / situational_judgment)

- **EN Stem**: Changing an immutable TLS certificate or EC2 Launch Template attribute forces replacement in Terraform. By default, Terraform destroys the existing resource first, briefly breaking active HTTPS load balancer listeners. Which HCL lifecycle setting prevents this gap?
- **ID Stem**: Mengubah atribut tak terubah pada sertifikat TLS atau Launch Template EC2 memicu penggantian di Terraform. Secara bawaan, Terraform menghapus resource lama terlebih dulu sehingga listener HTTPS load balancer sempat putus. Pengaturan lifecycle HCL mana yang mencegah celah ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — Resource Lifecycle Meta-Arguments | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Set prevent_destroy = true so Terraform rotates certificates automatically in place. | **ID:** Atur prevent_destroy = true agar Terraform merotasi sertifikat otomatis di tempat.
  - _Rationale EN_: prevent_destroy aborts the plan with an error whenever replacement is needed instead of enabling seamless replacement.
  - _Rationale ID_: prevent_destroy justru membatalkan rencana dengan error saat penggantian dibutuhkan.
- [KEY] `opt_1`: **EN:** Add lifecycle { create_before_destroy = true } on the replaced resource. | **ID:** Tambahkan lifecycle { create_before_destroy = true } pada resource yang diganti.
  - _Rationale EN_: Correct: create_before_destroy creates the replacement object and updates downstream references before destroying the old resource.
  - _Rationale ID_: Benar: create_before_destroy membuat objek pengganti dan mengalihkan referensi terlebih dulu sebelum menghapus resource lama.
- [   ] `opt_2`: **EN:** Add lifecycle { ignore_changes = all } so attribute edits never apply. | **ID:** Tambahkan lifecycle { ignore_changes = all } agar perubahan atribut tidak pernah diterapkan.
  - _Rationale EN_: ignore_changes = all suppresses legitimate certificate rotations or template updates completely.
  - _Rationale ID_: ignore_changes = all mencegah pembaruan sertifikat atau template yang memang dibutuhkan.
- [   ] `opt_3`: **EN:** Run terraform apply -target on the load balancer listener before updating the certificate. | **ID:** Jalankan terraform apply -target pada listener load balancer sebelum memperbarui sertifikat.
  - _Rationale EN_: -target still observes default destroy-then-create order on the certificate unless create_before_destroy is set.
  - _Rationale ID_: -target tetap mengikuti urutan default hapus-lalu-buat pada sertifikat jika create_before_destroy belum diatur.

- **Explanation (EN)**: Setting lifecycle { create_before_destroy = true } reverses Terraform default replacement ordering, creating the replacement and rebinding references before destroying the original resource.
- **Explanation (ID)**: Menambahkan lifecycle { create_before_destroy = true } membalik urutan penggantian bawaan Terraform sehingga resource baru dibuat dan ditautkan sebelum yang lama dihapus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0012 — k8s_arch_iac | L1 (Understand / conceptual)

- **EN Stem**: Platform security teams use a MutatingAdmissionWebhook to inject an Envoy sidecar into Pods and want to enforce that every resulting container image originates from registry.corp.internal without maintaining external webhook servers. How does Kubernetes process this?
- **ID Stem**: Tim keamanan platform memakai MutatingAdmissionWebhook untuk menyisipkan sidecar Envoy ke Pod dan ingin mewajibkan seluruh image kontainer berasal dari registry.corp.internal tanpa memelihara server webhook eksternal. Bagaimana Kubernetes memprosesnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Admission Control & ValidatingAdmissionPolicy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Set kube-scheduler predicates to reject external images. | **ID:** Atur predikat kube-scheduler untuk menolak image eksternal.
  - _Rationale EN_: kube-scheduler runs asynchronously after admission persistence and should not replace admission policy enforcement.
  - _Rationale ID_: kube-scheduler berjalan setelah objek tersimpan di etcd sehingga terlambat sebagai gerbang kebijakan admisi.
- [   ] `opt_1`: **EN:** Attach an RBAC ClusterRole denying Pod creation for external container registries. | **ID:** Pasang ClusterRole RBAC yang menolak pembuatan Pod untuk registri kontainer eksternal.
  - _Rationale EN_: RBAC authorizes verbs/resources/names only and cannot inspect Pod spec image fields.
  - _Rationale ID_: RBAC hanya mengotorisasi kata kerja dan jenis resource API serta tidak memeriksa isi spec.containers[].image.
- [KEY] `opt_2`: **EN:** Use CEL ValidatingAdmissionPolicy running after mutating webhooks. | **ID:** Pakai ValidatingAdmissionPolicy CEL yang berjalan pasca mutating webhook.
  - _Rationale EN_: Correct: Mutating admission executes first (injecting the sidecar), then ValidatingAdmissionPolicy evaluates the mutated Pod in-process using CEL before etcd write.
  - _Rationale ID_: Benar: Fase mutating berjalan lebih dulu, kemudian ValidatingAdmissionPolicy mengevaluasi Pod hasil mutasi memakai CEL sebelum ditulis ke etcd.
- [   ] `opt_3`: **EN:** Validating admission runs first, so ValidatingAdmissionPolicy skips sidecars injected afterward. | **ID:** Fase validating berjalan lebih dulu sehingga ValidatingAdmissionPolicy melewatkan sidecar yang disisipkan sesudahnya.
  - _Rationale EN_: Kubernetes runs Mutating admission before Validating admission precisely so validators inspect the final mutated object.
  - _Rationale ID_: Kubernetes selalu menjalankan fase mutating sebelum validating agar validator memeriksa objek final setelah mutasi.

- **Explanation (EN)**: Kubernetes admission runs Authentication/Authorization -> Mutating Admission -> Object Schema Validation -> Validating Admission (including in-tree CEL ValidatingAdmissionPolicy) -> etcd persistence.
- **Explanation (ID)**: Alur admisi Kubernetes menjalankan Autentikasi/Otorisasi -> Mutating Admission -> Validasi Skema -> Validating Admission (termasuk CEL ValidatingAdmissionPolicy bawaan) -> penyimpanan ke etcd.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0013 — k8s_arch_iac | L2 (Apply / situational_judgment)

- **EN Stem**: Developers author Terraform on Apple Silicon macOS laptops while GitHub Actions runners execute on linux_amd64. After committing .terraform.lock.hcl, CI fails during terraform init complaining that cached checksums lack linux_amd64 hashes. What resolves this cleanly?
- **ID Stem**: Pengembang menulis Terraform di laptop macOS Apple Silicon sementara runner GitHub Actions berjalan di linux_amd64. Setelah meng-commit .terraform.lock.hcl, CI gagal saat terraform init karena checksum linux_amd64 belum tersedia. Langkah mana yang tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — Dependency Lock File & Provider Pinning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add .terraform.lock.hcl to .gitignore so each CI runner downloads the latest provider unrestricted. | **ID:** Masukkan .terraform.lock.hcl ke .gitignore agar setiap runner CI mengunduh provider terbaru secara bebas.
  - _Rationale EN_: Ignoring the lock file exposes pipelines to unintended minor/patch provider regressions and disables hash verification.
  - _Rationale ID_: Mengabaikan berkas lock membuka risiko perbedaan versi provider antar run serta menghilangkan verifikasi integritas hash.
- [   ] `opt_1`: **EN:** Pass -lock=false to terraform init on GitHub Actions Linux runners. | **ID:** Tambahkan flag -lock=false pada terraform init di runner Linux GitHub Actions.
  - _Rationale EN_: -lock=false disables state locking during state operations rather than managing provider dependency lockfiles.
  - _Rationale ID_: -lock=false menonaktifkan penguncian state, bukan mengatur berkas kunci dependensi provider.
- [   ] `opt_2`: **EN:** Pin required_providers to >= 5.0.0 so init skips SHA256 checksum validation. | **ID:** Tetapkan required_providers ke >= 5.0.0 agar init melewati validasi checksum SHA256.
  - _Rationale EN_: Loose constraints still check .terraform.lock.hcl hashes when the lockfile is present in the repository.
  - _Rationale ID_: Batasan versi longgar tetap memeriksa hash di .terraform.lock.hcl selama berkas lock ada di repositori.
- [KEY] `opt_3`: **EN:** Run terraform providers lock -platform=darwin_arm64 -platform=linux_amd64. | **ID:** Jalankan terraform providers lock -platform=darwin_arm64 -platform=linux_amd64.
  - _Rationale EN_: Correct: Pre-populating multi-platform checksums in .terraform.lock.hcl guarantees reproducible, verified provider installs across developer and CI architectures.
  - _Rationale ID_: Benar: Menambahkan checksum multi-platform pada .terraform.lock.hcl menjamin instalasi provider deterministik dan terverifikasi di laptop serta CI.

- **Explanation (EN)**: HashiCorp recommends committing .terraform.lock.hcl to version control and using terraform providers lock -platform=... to record checksums for all developer and CI target platforms.
- **Explanation (ID)**: HashiCorp menyarankan menyimpan .terraform.lock.hcl di kontrol versi dan memakai terraform providers lock -platform=... untuk mencatat checksum semua arsitektur tim dan CI.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0014 — k8s_workloads | L2 (Apply / analytical)

- **EN Stem**: A production Kubernetes Deployment runs spec.replicas: 10 with RollingUpdate parameters maxSurge: 25% and maxUnavailable: 25%. Applying Kubernetes integer rounding rules, what are the maximum total Pods allowed during rollout and the minimum available Pods guaranteed?
- **ID Stem**: Sebuah Deployment produksi Kubernetes menjalankan spec.replicas: 10 dengan parameter RollingUpdate maxSurge: 25% dan maxUnavailable: 25%. Menerapkan aturan pembulatan bilangan bulat Kubernetes, berapa maksimum total Pod yang diizinkan selama rollout dan minimum Pod tersedia yang dijamin?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Deployments — RollingUpdate Strategy & Rounding | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 13 maximum total Pods and 8 minimum available Pods (ceil surge, floor unavailable). | **ID:** 13 maksimum total Pod dan 8 minimum Pod tersedia (ceil surge, floor unavailable).
  - _Rationale EN_: Correct: maxSurge rounds 2.5 up to 3 (10+3=13 max total) and maxUnavailable rounds 2.5 down to 2 (10-2=8 min available).
  - _Rationale ID_: Benar: maxSurge membulatkan 2,5 ke atas menjadi 3 (maks 13 Pod) dan maxUnavailable membulatkan 2,5 ke bawah menjadi 2 (min 8 Pod tersedia).
- [   ] `opt_1`: **EN:** 12 maximum total Pods and 7 minimum available Pods (always rounding surge down). | **ID:** 12 maksimum total Pod dan 7 minimum Pod tersedia (selalu membulatkan surge ke bawah).
  - _Rationale EN_: This reverses Kubernetes rounding by flooring maxSurge (2) and ceiling maxUnavailable (3).
  - _Rationale ID_: Nilai ini membalik aturan pembulatan Kubernetes dengan membulatkan maxSurge ke bawah dan maxUnavailable ke atas.
- [   ] `opt_2`: **EN:** 12 maximum total Pods and 8 minimum available Pods. | **ID:** 12 maksimum total Pod dan 8 minimum Pod tersedia.
  - _Rationale EN_: Flooring both 2.5 values undercounts maxSurge, which Kubernetes always rounds up.
  - _Rationale ID_: Membulatkan kedua angka 2,5 ke bawah mengabaikan aturan Kubernetes yang selalu membulatkan maxSurge ke atas.
- [   ] `opt_3`: **EN:** 13 maximum total Pods and 7 minimum available Pods. | **ID:** 13 maksimum total Pod dan 7 minimum Pod tersedia.
  - _Rationale EN_: Ceiling both 2.5 values overcounts maxUnavailable, which Kubernetes always rounds down.
  - _Rationale ID_: Membulatkan kedua angka 2,5 ke atas melebih-lebihkan maxUnavailable yang seharusnya dibulatkan ke bawah.

- **Explanation (EN)**: Kubernetes computes absolute RollingUpdate limits from percentages by rounding maxSurge UP (ceil(2.5)=3 -> 13 max total) and maxUnavailable DOWN (floor(2.5)=2 -> 8 min available), enabling up to 5 new Pods immediately.
- **Explanation (ID)**: Kubernetes menghitung batas RollingUpdate dari persentase dengan membulatkan maxSurge KE ATAS (ceil(2,5)=3 -> maks 13) dan maxUnavailable KE BAWAH (floor(2,5)=2 -> min 8 tersedia).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0015 — k8s_workloads | L1 (Understand / conceptual)

- **EN Stem**: An engineering squad is deploying a 3-node replicated Consul Raft cluster on Kubernetes. Each member must retain its dedicated persistent volume across rescheduling, start sequentially from ordinal 0 to 2, and reach peers via predictable hostnames. Which workload controller satisfies this?
- **ID Stem**: Sebuah skuad rekayasa mendeploy klaster Raft Consul 3 node di Kubernetes. Setiap anggota harus mempertahankan volume persisten khususnya saat dijadwalkan ulang, menyala berurutan dari ordinal 0 hingga 2, dan menjangkau peer lewat nama host tetap. Kontroler beban kerja mana yang sesuai?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes StatefulSets & Headless Services | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A DaemonSet pinned across three labeled nodes using hostPath directories. | **ID:** DaemonSet yang dipasang pada tiga node berlabel menggunakan direktori hostPath.
  - _Rationale EN_: hostPath binds state to a single physical node disk rather than portable PVCs that survive node replacement.
  - _Rationale ID_: hostPath mengikat data pada disk lokal satu node fisik sehingga tidak portabel saat node diganti.
- [KEY] `opt_1`: **EN:** A StatefulSet paired with a Headless Service and volumeClaimTemplates. | **ID:** StatefulSet yang dipadukan dengan Headless Service dan volumeClaimTemplates.
  - _Rationale EN_: Correct: StatefulSets enforce ordered ordinal startup/scaling, stable DNS names via Headless Service, and dedicated PVCs per replica.
  - _Rationale ID_: Benar: StatefulSet menjamin urutan penyalaan ordinal, nama DNS stabil lewat Headless Service, serta PVC khusus per replika.
- [   ] `opt_2`: **EN:** A Deployment referencing a single shared ReadWriteOnce PersistentVolumeClaim. | **ID:** Deployment yang merujuk satu PersistentVolumeClaim ReadWriteOnce bersama.
  - _Rationale EN_: Deployments use random pod suffixes and a ReadWriteOnce volume cannot safely attach across multiple Pods on different nodes.
  - _Rationale ID_: Deployment memakai akhiran nama acak dan volume ReadWriteOnce tidak dapat dipakai bersama antar Pod di node berbeda.
- [   ] `opt_3`: **EN:** A ReplicaSet with podAntiAffinity and emptyDir scratch volumes. | **ID:** ReplicaSet dengan podAntiAffinity dan volume sementara emptyDir.
  - _Rationale EN_: emptyDir data is wiped permanently whenever a Pod restarts or moves to another node.
  - _Rationale ID_: Data pada volume emptyDir akan terhapus permanen setiap kali Pod dimulai ulang atau berpindah node.

- **Explanation (EN)**: StatefulSets manage stateful clustered apps by providing sticky ordinal identities (pod-0, pod-1), ordered startup/teardown, and per-replica PersistentVolumeClaims via volumeClaimTemplates.
- **Explanation (ID)**: StatefulSet mengelola aplikasi terklaster stateful dengan identitas ordinal tetap (pod-0, pod-1), urutan penyalaan teratur, serta PVC eksklusif per replika melalui volumeClaimTemplates.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0016 — k8s_workloads | L2 (Apply / situational_judgment)

- **EN Stem**: Observability engineers must run a Fluent Bit log collector on every existing and newly autoscaled node in the cluster—including control-plane nodes tainted with node-role.kubernetes.io/control-plane:NoSchedule. What configuration accomplishes this cleanly?
- **ID Stem**: Insinyur observabilitas harus menjalankan pengumpul log Fluent Bit di setiap node yang ada maupun yang baru ditambahkan otomatis—termasuk node control-plane bertaint node-role.kubernetes.io/control-plane:NoSchedule. Konfigurasi mana yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes DaemonSets & Taints/Tolerations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remove the control-plane taint across all master nodes so general Deployments schedule there. | **ID:** Hapus taint control-plane di seluruh node master agar semua Deployment umum bisa dijadwalkan di sana.
  - _Rationale EN_: Removing control-plane taints exposes master nodes to noisy user workloads that can starve kube-apiserver and etcd.
  - _Rationale ID_: Menghapus taint control-plane berisiko memadati node master dengan beban aplikasi hingga mengganggu kube-apiserver dan etcd.
- [   ] `opt_1`: **EN:** Run a CronJob every minute that spawns static log collector Pods via kubectl. | **ID:** Jalankan CronJob tiap menit yang membuat Pod pengumpul log statis lewat kubectl.
  - _Rationale EN_: Polling via CronJob fails to clean up gracefully when nodes scale down and creates duplicate log readers.
  - _Rationale ID_: Polling CronJob tidak membersihkan Pod saat node menyusut dan berpotensi menimbulkan duplikasi pengumpul log.
- [KEY] `opt_2`: **EN:** Deploy a DaemonSet tolerating node-role.kubernetes.io/control-plane:NoSchedule. | **ID:** Deploy DaemonSet yang menoleransi taint node-role.kubernetes.io/control-plane:NoSchedule.
  - _Rationale EN_: Correct: DaemonSets automatically place one Pod on every matching node as nodes join, and the toleration permits scheduling onto control-plane nodes.
  - _Rationale ID_: Benar: DaemonSet otomatis menempatkan satu Pod pada tiap node baru, dan toleration mengizinkannya berjalan di node control-plane.
- [   ] `opt_3`: **EN:** Create a Deployment whose replicas match the current node count with required podAntiAffinity. | **ID:** Buat Deployment dengan jumlah replika sesuai jumlah node saat ini beserta required podAntiAffinity.
  - _Rationale EN_: A fixed-replica Deployment misses newly autoscaled nodes and still fails to schedule onto tainted control-plane nodes.
  - _Rationale ID_: Deployment berjumlah tetap tidak otomatis menjangkau node hasil autoscaling dan tetap tertahan taint control-plane.

- **Explanation (EN)**: DaemonSets ensure one Pod copy runs on every cluster node (automatically adapting to autoscaling), and adding the control-plane NoSchedule toleration includes control-plane nodes safely.
- **Explanation (ID)**: DaemonSet memastikan satu salinan Pod berjalan di setiap node klaster secara otomatis, sementara penambahan toleration memungkinkannya ikut berjalan di node control-plane.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0017 — k8s_workloads | L2 (Apply / situational_judgment)

- **EN Stem**: An accounting CronJob runs every 5 minutes to reconcile open ledger invoices. Occasionally a large reconciliation run takes 8 minutes; launching a second overlapping run would double-post accounting entries, while killing the active run mid-write would corrupt batches. Which CronJob setting prevents overlap safely?
- **ID Stem**: Sebuah CronJob akuntansi berjalan tiap 5 menit untuk merekonsiliasi faktur terbuka. Terkadang satu proses memakan waktu 8 menit; menjalankan proses kedua bersamaan akan menggandakan entri, sedangkan membunuh proses aktif merusak batch. Pengaturan CronJob mana yang aman?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes CronJobs — Concurrency Policy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Set spec.concurrencyPolicy: Replace on the CronJob. | **ID:** Atur spec.concurrencyPolicy: Replace pada CronJob.
  - _Rationale EN_: Replace terminates the active 8-minute Job immediately to start the new one, violating the requirement against killing active runs.
  - _Rationale ID_: Replace menghentikan paksa Job yang sedang berjalan untuk diganti yang baru sehingga melanggar syarat keamanan transaksi aktif.
- [   ] `opt_1`: **EN:** Keep spec.concurrencyPolicy: Allow and set successfulJobsHistoryLimit: 1. | **ID:** Pertahankan spec.concurrencyPolicy: Allow dan atur successfulJobsHistoryLimit: 1.
  - _Rationale EN_: Allow permits concurrent overlapping Jobs, and history limits only prune completed Job objects afterward.
  - _Rationale ID_: Allow mengizinkan beberapa Job berjalan serentak, sedangkan historyLimit hanya membersihkan catatan Job yang sudah selesai.
- [   ] `opt_2`: **EN:** Set activeDeadlineSeconds: 300 on the Job template. | **ID:** Atur activeDeadlineSeconds: 300 pada template Job.
  - _Rationale EN_: Setting activeDeadlineSeconds to 300 forcibly terminates the valid 8-minute reconciliation mid-batch.
  - _Rationale ID_: Mengatur activeDeadlineSeconds ke 300 akan memutus paksa proses rekonsiliasi 8 menit yang sedang berlangsung.
- [KEY] `opt_3`: **EN:** Set spec.concurrencyPolicy: Forbid on the CronJob. | **ID:** Atur spec.concurrencyPolicy: Forbid pada CronJob.
  - _Rationale EN_: Correct: Forbid lets the current 8-minute Job finish undisturbed and skips the overlapping 5-minute trigger until the next clean interval.
  - _Rationale ID_: Benar: Kebijakan Forbid membiarkan Job aktif selesai tanpa gangguan dan melewati jadwal tumpang tindih berikutnya hingga giliran bersih.

- **Explanation (EN)**: Kubernetes CronJob concurrencyPolicy supports Allow (concurrent runs), Forbid (skip next run while previous is active), and Replace (cancel active run and start new). Forbid protects non-reentrant active batches.
- **Explanation (ID)**: CronJob Kubernetes mendukung concurrencyPolicy Allow, Forbid (lewati jadwal baru jika yang lama belum selesai), dan Replace (hentikan yang lama). Forbid menjaga batch aktif tetap tuntas aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0018 — k8s_workloads | L3 (Analyze / analytical)

- **EN Stem**: An API Deployment managed by an autoscaling/v2 HorizontalPodAutoscaler receives bursty traffic waves every 2 minutes, causing HPA to rapidly terminate Pods right before the next spike arrives and triggering 503 errors. How do you dampen premature scale-down without slowing scale-up?
- **ID Stem**: Sebuah Deployment API yang dikelola HorizontalPodAutoscaler autoscaling/v2 menerima gelombang trafik beruntun tiap 2 menit sehingga HPA cepat mematikan Pod tepat sebelum lonjakan berikutnya tiba dan memicu galat 503. Bagaimana meredam scale-down dini tanpa memperlambat scale-up?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes HorizontalPodAutoscaler (autoscaling/v2) Behavior | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Configure behavior.scaleDown.stabilizationWindowSeconds to 600 in the autoscaling/v2 HPA. | **ID:** Atur behavior.scaleDown.stabilizationWindowSeconds ke 600 pada HPA autoscaling/v2.
  - _Rationale EN_: Correct: Extending the scaleDown stabilization window prevents scaling down during brief lulls while keeping scaleUp fast.
  - _Rationale ID_: Benar: Memperpanjang jendela stabilisasi scaleDown menahan penyusutan Pod di jeda singkat sementara scaleUp tetap responsif.
- [   ] `opt_1`: **EN:** Lower the HPA target CPU utilization from 70% to 10% so Pods never scale down. | **ID:** Turunkan target utilisasi CPU HPA dari 70% menjadi 10% agar Pod tidak pernah turun.
  - _Rationale EN_: Lowering target utilization permanently over-provisions Pods 7× without preventing scale-down oscillation after spikes pass.
  - _Rationale ID_: Menurunkan target CPU hanya memboroskan jumlah Pod dasar tanpa mengatasi fluktuasi scale-down saat trafik turun.
- [   ] `opt_2`: **EN:** Remove resources.requests.cpu from the Pod spec so HPA ignores transient CPU drops. | **ID:** Hapus resources.requests.cpu dari spec Pod agar HPA mengabaikan penurunan CPU sementara.
  - _Rationale EN_: Removing CPU requests breaks HPA utilization calculations completely, turning metrics into <unknown>.
  - _Rationale ID_: Menghapus CPU requests melumpuhkan perhitungan persentase HPA hingga menampilkan status <unknown>.
- [   ] `opt_3`: **EN:** Increase kube-controller-manager --horizontal-pod-autoscaler-sync-period to 15 minutes globally. | **ID:** Naikkan --horizontal-pod-autoscaler-sync-period kube-controller-manager menjadi 15 menit secara global.
  - _Rationale EN_: Delaying the global sync period to 15 minutes slows down emergency scale-up across every Deployment in the cluster.
  - _Rationale ID_: Memperlambat periode sinkronisasi global menjadi 15 menit menghambat respons scale-up darurat di seluruh klaster.

- **Explanation (EN)**: In autoscaling/v2, behavior.scaleDown.stabilizationWindowSeconds retains the peak desired replica recommendation over the configured window, eliminating thrashing without delaying scale-up.
- **Explanation (ID)**: Pada autoscaling/v2, behavior.scaleDown.stabilizationWindowSeconds menahan rekomendasi replika tertinggi selama jendela waktu tersebut sehingga mencegah osilasi tanpa memperlambat scale-up.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0019 — k8s_workloads | L2 (Apply / situational_judgment)

- **EN Stem**: An SRE runs parallel cluster node upgrades across a 5-node cluster hosting a 3-replica stateful etcd-backed microservice. During simultaneous kubectl drain commands, all 3 replicas were evicted at once, breaking quorum. Which Kubernetes resource prevents voluntary drain outages?
- **ID Stem**: Seorang SRE menjalankan pembaruan node paralel pada klaster 5 node yang menjalankan layanan mikro stateful 3 replika. Saat perintah kubectl drain bersamaan, ketiga replika langsung diusir serentak hingga memutus kuorum. Resource Kubernetes mana yang mencegah gangguan drain sukarela ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes PodDisruptionBudgets (PDB) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Configure livenessProbe failureThreshold: 10 across all three replicas. | **ID:** Konfigurasikan livenessProbe failureThreshold: 10 pada ketiga replika.
  - _Rationale EN_: livenessProbe monitors container health and has no control over node drain API evictions.
  - _Rationale ID_: livenessProbe hanya memantau kesehatan kontainer dan tidak menghalangi perintah eviksi node drain.
- [KEY] `opt_1`: **EN:** Deploy a PodDisruptionBudget with minAvailable: 2 matching microservice labels. | **ID:** Terapkan PodDisruptionBudget dengan minAvailable: 2 sesuai label layanan mikro.
  - _Rationale EN_: Correct: A PDB with minAvailable: 2 blocks the Eviction API used by kubectl drain whenever fewer than 2 Pods would remain Ready.
  - _Rationale ID_: Benar: PDB dengan minAvailable: 2 memblokir API Eviction dari kubectl drain jika sisa Pod sehat akan turun di bawah 2.
- [   ] `opt_2`: **EN:** Set terminationGracePeriodSeconds: 3600 on the Pod template. | **ID:** Atur terminationGracePeriodSeconds: 3600 pada template Pod.
  - _Rationale EN_: A longer grace period slows Pod shutdown without blocking simultaneous eviction of all 3 replicas.
  - _Rationale ID_: Grace period panjang hanya menunda terminasi per Pod tanpa mencegah pengusiran serentak ketiga replika.
- [   ] `opt_3`: **EN:** Add a PriorityClass with value 1000000 and preemptionPolicy: Never. | **ID:** Tambahkan PriorityClass bernilai 1000000 dengan preemptionPolicy: Never.
  - _Rationale EN_: PriorityClass governs scheduler preemption under resource pressure rather than voluntary node drain evictions.
  - _Rationale ID_: PriorityClass mengatur prioritas penjadwalan saat kekurangan sumber daya, bukan membatasi pengusiran saat node di-drain.

- **Explanation (EN)**: PodDisruptionBudgets (PDB) enforce minimum availability (minAvailable or maxUnavailable) against voluntary disruptions such as kubectl drain and automated node upgrades.
- **Explanation (ID)**: PodDisruptionBudget (PDB) menjaga jumlah minimum Pod sehat terhadap gangguan sukarela seperti kubectl drain dan pembaruan node otomatis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0020 — k8s_workloads | L4 (Evaluate / analytical)

- **EN Stem**: Under sudden node memory pressure, kubelet evicted a critical payment-gateway Pod before non-critical analytics Pods. Inspecting the payment Pod shows it specifies memory requests and limits equal to 2Gi, CPU request 500m, and no CPU limit, plus an initContainer without resource specs. Why was it classified as Burstable instead of Guaranteed?
- **ID Stem**: Saat tekanan memori node mendadak, kubelet mengusir Pod gateway pembayaran kritis lebih dulu dibanding Pod analitik non-kritis. Pemeriksaan menunjukkan Pod pembayaran menetapkan memory request dan limit 2Gi, CPU request 500m tanpa CPU limit, serta satu initContainer tanpa spesifikasi resource. Mengapa statusnya Burstable alih-alih Guaranteed?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Pod QoS Classes & Node-Pressure Eviction | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Guaranteed QoS applies only to Pods scheduled onto Dedicated Host control-plane nodes. | **ID:** QoS Guaranteed hanya berlaku untuk Pod yang dijadwalkan di node control-plane terdedikasi.
  - _Rationale EN_: QoS classes are computed strictly from container resource requests/limits regardless of node role.
  - _Rationale ID_: Kelas QoS ditentukan murni dari konfigurasi request/limit resource kontainer tanpa bergantung pada peran node.
- [   ] `opt_1`: **EN:** kubelet ignores memory requests on initContainers and evicts all Pods with initContainers first. | **ID:** kubelet mengabaikan permintaan memori pada initContainer dan mengusir semua Pod ber-initContainer lebih dulu.
  - _Rationale EN_: kubelet factors initContainer resource specs into QoS classification and eviction score rather than blindly evicting initContainer Pods.
  - _Rationale ID_: kubelet memperhitungkan spesifikasi resource initContainer ke dalam klasifikasi QoS dan tidak otomatis mengusirnya lebih dulu.
- [KEY] `opt_2`: **EN:** Every container and initContainer must set equal CPU and memory requests and limits. | **ID:** Semua kontainer dan initContainer harus menyamakan request dan limit CPU serta memori.
  - _Rationale EN_: Correct: Omitting the CPU limit or leaving any initContainer without matching CPU/memory requests and limits downgrades the Pod from Guaranteed to Burstable.
  - _Rationale ID_: Benar: Mengosongkan CPU limit atau membiarkan initContainer tanpa request/limit CPU dan memori yang setara menurunkan kelas Pod menjadi Burstable.
- [   ] `opt_3`: **EN:** Guaranteed QoS requires memory limits to be strictly double the memory requests. | **ID:** QoS Guaranteed mewajibkan batas memori persis dua kali lipat dari permintaan memori.
  - _Rationale EN_: Setting limit > request puts a Pod into Burstable; Guaranteed requires exact equality (request == limit).
  - _Rationale ID_: Menetapkan limit lebih besar dari request justru menempatkan Pod ke kelas Burstable, bukan Guaranteed.

- **Explanation (EN)**: A Pod receives Guaranteed QoS (last to be evicted under memory pressure) only when every container—including initContainers—defines equal non-zero CPU and memory requests and limits.
- **Explanation (ID)**: Pod hanya memperoleh kelas QoS Guaranteed (urutan terakhir diusir saat kekurangan memori) jika seluruh kontainer termasuk initContainer memiliki request dan limit CPU serta memori yang sama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0021 — k8s_network | L1 (Understand / conceptual)

- **EN Stem**: An internal gRPC fraud-scoring microservice must be reachable strictly by other Pods inside the cluster via a stable virtual IP and DNS name, without opening node host ports or allocating a public cloud load balancer. Which Service type satisfies this?
- **ID Stem**: Sebuah layanan mikro gRPC penilai penipuan internal hanya boleh diakses oleh Pod lain di dalam klaster lewat IP virtual dan nama DNS stabil, tanpa membuka port host node atau membuat load balancer publik cloud. Tipe Service mana yang memenuhi syarat ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Services — ClusterIP, NodePort & LoadBalancer | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** NodePort, which limits traffic exclusively to Pod CIDR addresses on port 30080. | **ID:** NodePort, yang membatasi trafik secara eksklusif ke alamat CIDR Pod pada port 30080.
  - _Rationale EN_: NodePort opens a listening port across every cluster node IP externally, widening exposure unnecessarily.
  - _Rationale ID_: NodePort membuka port pada setiap IP node klaster sehingga memperluas permukaan akses ke luar Pod.
- [   ] `opt_1`: **EN:** LoadBalancer with externalTrafficPolicy: Cluster attached to a private subnet. | **ID:** LoadBalancer dengan externalTrafficPolicy: Cluster yang dipasang pada subnet privat.
  - _Rationale EN_: LoadBalancer still provisions cloud load balancer infrastructure and NodePort bindings when internal ClusterIP suffices.
  - _Rationale ID_: LoadBalancer tetap memprovisikan infrastruktur load balancer cloud dan NodePort padahal akses internal cukup memakai ClusterIP.
- [   ] `opt_2`: **EN:** ExternalName pointing to the Pod IP addresses inside kube-system. | **ID:** ExternalName yang diarahkan ke alamat IP Pod di dalam kube-system.
  - _Rationale EN_: ExternalName maps a Service DNS name to an external CNAME record rather than load-balancing internal Pods by label selector.
  - _Rationale ID_: ExternalName memetakan DNS Service ke CNAME eksternal dan tidak menyeimbangkan beban ke Pod internal berdasarkan selector.
- [KEY] `opt_3`: **EN:** ClusterIP, allocating a cluster-internal VIP without node ports. | **ID:** ClusterIP, yang memberi VIP internal klaster tanpa membuka port node.
  - _Rationale EN_: Correct: ClusterIP is the default internal-only Service exposing a stable VIP and CoreDNS record with zero external surface.
  - _Rationale ID_: Benar: ClusterIP adalah tipe Service internal bawaan yang memberi VIP stabil dan rekaman CoreDNS tanpa paparan eksternal.

- **Explanation (EN)**: ClusterIP is the standard Kubernetes Service type for internal cluster-only service discovery and load balancing without allocating node host ports or external cloud load balancers.
- **Explanation (ID)**: ClusterIP adalah tipe Service standar Kubernetes untuk penemuan dan penyeimbangan beban layanan internal antar Pod tanpa membuka port node atau load balancer cloud.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0022 — k8s_network | L2 (Apply / situational_judgment)

- **EN Stem**: Platform engineers manage shared TLS load balancers, while product teams own their microservice canary rollouts requiring 90/10 weighted HTTP traffic splitting without relying on vendor-specific Ingress annotations. Which Kubernetes API design solves this cleanly?
- **ID Stem**: Insinyur platform mengelola load balancer TLS bersama, sedangkan tim produk mengatur rilis canary layanan mikro yang membutuhkan pembagian bobot trafik HTTP 90/10 tanpa bergantung pada anotasi Ingress khusus vendor. Desain API Kubernetes mana yang menyelesaikannya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Gateway API — Gateway & HTTPRoute | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Platform-owned Gateway paired with weighted HTTPRoute objects. | **ID:** Gateway milik platform yang dipadukan objek HTTPRoute berbobot.
  - _Rationale EN_: Correct: Gateway API separates Gateway infrastructure from app-level HTTPRoute rules and natively supports weighted canary backends.
  - _Rationale ID_: Benar: Gateway API memisahkan pengelolaan infrastruktur Gateway dari aturan HTTPRoute tim aplikasi serta mendukung pembagian bobot canary bawaan.
- [   ] `opt_1`: **EN:** Configure a ClusterIP Service with sessionAffinity: ClientIP. | **ID:** Konfigurasikan Service ClusterIP dengan sessionAffinity: ClientIP.
  - _Rationale EN_: ClusterIP Services distribute connections proportionally across matched Pods without 90/10 L7 HTTP weight rules or TLS.
  - _Rationale ID_: Service ClusterIP tidak memiliki aturan bobot L7 HTTP 90/10 maupun terminasi TLS.
- [   ] `opt_2`: **EN:** Create duplicate Ingress objects on different paths sharing identical weights. | **ID:** Buat objek Ingress duplikat pada path berbeda dengan bobot identik.
  - _Rationale EN_: Standard networking.k8s.io/v1 Ingress has no native weighted traffic splitting field without vendor-specific annotations.
  - _Rationale ID_: Spesifikasi Ingress standar tidak memiliki field pembagian bobot trafik bawaan tanpa anotasi khusus vendor.
- [   ] `opt_3`: **EN:** Modify CoreDNS Corefile rewrite rules to always split canary HTTP paths. | **ID:** Ubah aturan rewrite Corefile CoreDNS agar selalu membagi path HTTP canary.
  - _Rationale EN_: CoreDNS resolves hostnames only and cannot inspect or split HTTP URL paths or weights.
  - _Rationale ID_: CoreDNS hanya meresolusi nama host dan tidak dapat memeriksa maupun membagi trafik berdasarkan path URL HTTP.

- **Explanation (EN)**: Kubernetes Gateway API provides role-oriented separation (GatewayClass -> Gateway -> HTTPRoute) with built-in cross-namespace route attachment, header matching, and weighted canary splitting.
- **Explanation (ID)**: Kubernetes Gateway API memisahkan peran pengelola infrastruktur (Gateway) dan pengembang (HTTPRoute) dengan dukungan bawaan pembagian bobot canary dan kecocokan header HTTP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0023 — k8s_network | L2 (Apply / situational_judgment)

- **EN Stem**: An Ingress controller must terminate HTTPS for api.example.com using a TLS certificate Secret and route exact requests for /healthz to health-svc while routing /v2 and all subpaths under it to core-svc. What must be configured on the Ingress manifest?
- **ID Stem**: Sebuah Ingress controller harus mengakhiri HTTPS untuk api.example.com memakai Secret sertifikat TLS serta merutekan permintaan persis /healthz ke health-svc dan /v2 beserta seluruh sub-path ke core-svc. Apa yang harus dikonfigurasi pada manifes Ingress?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Ingress — TLS Termination & Path Types | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Use pathType: Prefix on /healthz/v2-admin expecting it to match /healthz-check as a segment prefix. | **ID:** Gunakan pathType: Prefix pada /healthz agar sekaligus mencocokkan /healthz-check sebagai awalan segmen.
  - _Rationale EN_: Kubernetes Ingress Prefix matches element-wise by / path segments, so /healthz does not match /healthz-check.
  - _Rationale ID_: Prefix pada Ingress mencocokkan per segmen jalur /, sehingga /healthz tidak akan cocok dengan /healthz-check.
- [KEY] `opt_1`: **EN:** Use same-namespace kubernetes.io/tls Secret, Exact /healthz, and Prefix /v2. | **ID:** Pakai Secret kubernetes.io/tls senamespace, Exact /healthz, dan Prefix /v2.
  - _Rationale EN_: Correct: Ingress spec.tls expects a same-namespace kubernetes.io/tls Secret (tls.crt/tls.key), while Exact vs Prefix governs strict vs subpath matching.
  - _Rationale ID_: Benar: spec.tls Ingress membutuhkan Secret kubernetes.io/tls di namespace yang sama, sedangkan Exact dan Prefix mengatur pencocokan rute.
- [   ] `opt_2`: **EN:** Store the TLS private key in a ConfigMap inside kube-system and set pathType: ImplementationSpecific on both. | **ID:** Simpan kunci privat TLS di ConfigMap dalam kube-system dan atur pathType: ImplementationSpecific untuk keduanya.
  - _Rationale EN_: Ingress cannot read TLS Secrets from another namespace via ConfigMap, and storing private keys in ConfigMaps is insecure.
  - _Rationale ID_: Ingress tidak membaca sertifikat TLS dari ConfigMap lintas namespace, dan menyimpan kunci privat di ConfigMap tidak aman.
- [   ] `opt_3`: **EN:** Create an Opaque Secret named tls-cert in default while deploying the Ingress in payments. | **ID:** Buat Secret Opaque bernama tls-cert di default sementara Ingress berada di namespace payments.
  - _Rationale EN_: Ingress TLS Secrets must reside in the same namespace as the Ingress object and contain tls.crt and tls.key.
  - _Rationale ID_: Secret TLS milik Ingress harus berada pada namespace yang sama dengan objek Ingress dan memuat tls.crt serta tls.key.

- **Explanation (EN)**: Kubernetes Ingress terminates TLS via a same-namespace kubernetes.io/tls Secret and distinguishes pathType: Exact (exact string match) from pathType: Prefix (slash-delimited path element prefix).
- **Explanation (ID)**: Ingress Kubernetes mengakhiri TLS memakai Secret bertipe kubernetes.io/tls di namespace yang sama serta membedakan pathType: Exact dan Prefix berbasis segmen jalur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0024 — k8s_network | L3 (Analyze / analytical)

- **EN Stem**: Pods making high-frequency calls to external api.stripe.com experience elevated CoreDNS CPU and tail latency. Packet captures show four failed NXDOMAIN queries across cluster search domains before api.stripe.com finally resolves. What causes this behavior and how do you eliminate the extra lookups?
- **ID Stem**: Pod yang sering memanggil api.stripe.com eksternal mengalami lonjakan CPU CoreDNS dan latensi ekor. Tangkap paket menunjukkan empat kueri NXDOMAIN gagal di domain pencarian klaster sebelum api.stripe.com akhirnya teresolusi. Apa penyebabnya dan bagaimana menghilangkan kueri ekstra tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes DNS — CoreDNS & ndots Resolution Tuning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch the calling Service from ClusterIP to NodePort to bypass CoreDNS completely. | **ID:** Ubah Service pemanggil dari ClusterIP menjadi NodePort untuk melewati CoreDNS sepenuhnya.
  - _Rationale EN_: Changing an internal Service type does not modify /etc/resolv.conf search behavior inside egress client Pods.
  - _Rationale ID_: Mengubah tipe Service tidak memengaruhi konfigurasi /etc/resolv.conf di dalam Pod klien yang melakukan panggilan keluar.
- [   ] `opt_1`: **EN:** Set Pod dnsPolicy: ClusterFirstWithHostNet on standard overlay Pods. | **ID:** Atur dnsPolicy: ClusterFirstWithHostNet pada Pod overlay jaringan standar.
  - _Rationale EN_: ClusterFirstWithHostNet is meant for hostNetwork: true Pods and still retains default ndots:5 search-domain ordering.
  - _Rationale ID_: ClusterFirstWithHostNet ditujukan bagi Pod dengan hostNetwork: true dan tetap menggunakan urutan pencarian ndots:5.
- [KEY] `opt_2`: **EN:** ndots:5 triggers search suffixes; use trailing dot (api.stripe.com.) or ndots: 2. | **ID:** ndots:5 memicu search suffix; pakai titik akhir (api.stripe.com.) atau ndots: 2.
  - _Rationale EN_: Correct: api.stripe.com has 2 dots (<5), so libc tries svc.cluster.local search domains first unless absolute trailing-dot FQDN or lower ndots is configured.
  - _Rationale ID_: Benar: api.stripe.com memiliki 2 titik (<5) sehingga resolver mencoba seluruh search domain internal lebih dulu kecuali memakai titik akhir FQDN atau ndots lebih kecil.
- [   ] `opt_3`: **EN:** Raise Pod dnsConfig ndots from 5 to 10 so CoreDNS caches external A records locally. | **ID:** Naikkan dnsConfig ndots Pod dari 5 menjadi 10 agar CoreDNS menyimpan cache A record eksternal secara lokal.
  - _Rationale EN_: Increasing ndots to 10 forces even more domains through internal search suffixes, worsening NXDOMAIN amplification.
  - _Rationale ID_: Menaikkan ndots menjadi 10 justru memaksa hampir semua domain melewati search suffix internal dan memperbanyak NXDOMAIN.

- **Explanation (EN)**: Because Kubernetes sets options ndots:5 in Pod /etc/resolv.conf, any hostname with fewer than 5 dots (like api.stripe.com) queries internal search paths first. Lowering dnsConfig ndots (e.g., 2) or using absolute FQDNs eliminates NXDOMAIN waste.
- **Explanation (ID)**: Karena Kubernetes mengatur options ndots:5 pada /etc/resolv.conf Pod, nama host dengan kurang dari 5 titik akan mencari akhiran internal terlebih dulu. Menurunkan ndots lewat dnsConfig atau memakai titik akhir menghemat kueri DNS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0025 — k8s_network | L2 (Apply / situational_judgment)

- **EN Stem**: After applying a NetworkPolicy with podSelector: {} and policyTypes: ["Ingress", "Egress"] (empty ingress/egress arrays) in the checkout namespace, plus an egress rule allowing TCP 443 to the payment gateway CIDR, Pods still fail with DNS lookup timeouts. What egress rule is missing?
- **ID Stem**: Setelah menerapkan NetworkPolicy dengan podSelector: {} dan policyTypes: ["Ingress", "Egress"] (array aturan kosong) di namespace checkout, ditambah aturan egress TCP 443 ke CIDR gateway pembayaran, Pod tetap gagal dengan timeout pencarian DNS. Aturan egress apa yang kurang?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes NetworkPolicy — Default Deny & DNS Egress | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add an ingress rule allowing UDP port 53 from 0.0.0.0/0 into checkout Pods. | **ID:** Tambahkan aturan ingress yang mengizinkan port UDP 53 dari 0.0.0.0/0 ke Pod checkout.
  - _Rationale EN_: Application Pods act as DNS clients initiating outbound (egress) queries to CoreDNS, not inbound DNS servers.
  - _Rationale ID_: Pod aplikasi bertindak sebagai klien DNS yang mengirim kueri keluar (egress) ke CoreDNS, bukan server DNS penerima ingress.
- [   ] `opt_1`: **EN:** Remove "Ingress" from policyTypes so return DNS packets can enter Pods. | **ID:** Hapus "Ingress" dari policyTypes agar paket balasan DNS dapat masuk ke Pod.
  - _Rationale EN_: Kubernetes NetworkPolicy is stateful for established connections; DNS failure occurs because outbound port 53 requests are dropped.
  - _Rationale ID_: NetworkPolicy Kubernetes mengizinkan paket balasan koneksi sah secara stateful; kegagalan terjadi karena permintaan keluar port 53 diblokir.
- [   ] `opt_2`: **EN:** Switch kube-proxy mode from iptables to IPVS to bypass NetworkPolicy egress rules. | **ID:** Ubah mode kube-proxy dari iptables ke IPVS untuk melewati aturan egress NetworkPolicy.
  - _Rationale EN_: CNI plugins enforce NetworkPolicies independently of kube-proxy service load-balancing mode.
  - _Rationale ID_: Plugin CNI menegakkan NetworkPolicy secara terpisah dari mode kube-proxy.
- [KEY] `opt_3`: **EN:** Add an egress rule permitting UDP and TCP port 53 to kube-system CoreDNS Pods. | **ID:** Tambahkan aturan egress yang mengizinkan port UDP dan TCP 53 menuju Pod CoreDNS di kube-system.
  - _Rationale EN_: Correct: Default-deny Egress blocks all outbound packets including CoreDNS queries on port 53 until explicitly allowlisted.
  - _Rationale ID_: Benar: Kebijakan Egress default-deny memblokir seluruh trafik keluar termasuk kueri CoreDNS pada port 53 sampai diizinkan secara eksplisit.

- **Explanation (EN)**: When a default-deny Egress NetworkPolicy isolates a namespace, all outbound connections—including CoreDNS queries on UDP/TCP 53—are blocked unless an egress policy explicitly allows port 53 to CoreDNS.
- **Explanation (ID)**: Ketika NetworkPolicy Egress default-deny diterapkan pada suatu namespace, seluruh koneksi keluar termasuk kueri CoreDNS port UDP/TCP 53 diblokir hingga diizinkan secara eksplisit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0026 — k8s_network | L4 (Evaluate / analytical)

- **EN Stem**: An engineer wrote a NetworkPolicy allowing ingress to database Pods using two separate list entries under from: one item with namespaceSelector: {matchLabels: {env: prod}} and a second dash item with podSelector: {matchLabels: {role: api}}. Why did non-API Pods in prod and API Pods in dev both gain access?
- **ID Stem**: Seorang insinyur menulis NetworkPolicy untuk akses ingress ke Pod basis data dengan dua entri daftar terpisah di bawah from: satu item dengan namespaceSelector: {matchLabels: {env: prod}} dan item kedua dengan podSelector: {matchLabels: {role: api}}. Mengapa Pod non-API di prod serta Pod API di dev sama-sama bisa mengakses?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes NetworkPolicy — Selector AND/OR Semantics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Separate YAML items mean OR; put both selectors in one item for AND. | **ID:** Item YAML terpisah berarti OR; gabung dalam satu item untuk AND.
  - _Rationale EN_: Correct: Two dash entries mean (any Pod in env=prod) OR (any role=api Pod in the DB namespace); putting both keys in one entry requires BOTH conditions.
  - _Rationale ID_: Benar: Dua entri terpisah berarti OR; menggabungkan namespaceSelector dan podSelector di bawah satu tanda hubung membentuk logika AND yang ketat.
- [   ] `opt_1`: **EN:** NetworkPolicy ignores namespaceSelector whenever podSelector is always present. | **ID:** NetworkPolicy mengabaikan namespaceSelector setiap kali podSelector selalu ada.
  - _Rationale EN_: NetworkPolicy evaluates both selectors accurately according to YAML array vs object nesting rules.
  - _Rationale ID_: NetworkPolicy mengevaluasi kedua selector secara tepat sesuai struktur objek atau array YAML yang ditulis.
- [   ] `opt_2`: **EN:** podSelector applies globally across all namespaces unless matchExpressions is used. | **ID:** podSelector berlaku global di semua namespace kecuali menggunakan matchExpressions.
  - _Rationale EN_: A standalone podSelector without namespaceSelector matches only within the policy own namespace.
  - _Rationale ID_: podSelector yang berdiri sendiri tanpa namespaceSelector hanya berlaku di namespace tempat NetworkPolicy berada.
- [   ] `opt_3`: **EN:** Ingress rules automatically merge with Egress rules unless policyTypes omits Egress. | **ID:** Aturan Ingress otomatis bergabung dengan aturan Egress kecuali policyTypes menghilangkan Egress.
  - _Rationale EN_: Ingress and Egress policy sections evaluate independently and never merge selectors.
  - _Rationale ID_: Bagian Ingress dan Egress dievaluasi secara independen dan tidak pernah menggabungkan selector satu sama lain.

- **Explanation (EN)**: In Kubernetes NetworkPolicy YAML, multiple array elements under ingress.from or egress.to combine with logical OR, whereas placing namespaceSelector and podSelector in the same array element combines them with logical AND.
- **Explanation (ID)**: Pada YAML NetworkPolicy, beberapa item array di bawah from/to digabung dengan logika OR, sedangkan menaruh namespaceSelector dan podSelector dalam satu elemen yang sama membentuk logika AND.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0027 — k8s_network | L1 (Understand / conceptual)

- **EN Stem**: A large multi-tenant Kubernetes cluster now hosts 12,000 Services. Engineers observe slow kube-proxy synchronization and rising packet forwarding latency per node under default iptables mode. Why does switching kube-proxy to IPVS (or an eBPF CNI proxy) improve performance?
- **ID Stem**: Klaster Kubernetes multi-tenant besar kini menampung 12.000 Service. Tim mengamati sinkronisasi kube-proxy melambat dan latensi penerusan paket per node meningkat pada mode iptables bawaan. Mengapa beralih ke mode IPVS (atau proxy CNI eBPF) meningkatkan performa?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes kube-proxy — iptables vs IPVS & eBPF | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** IPVS disables Linux netfilter connection tracking globally for all Pod traffic. | **ID:** IPVS menonaktifkan pelacakan koneksi netfilter Linux secara global untuk seluruh trafik Pod.
  - _Rationale EN_: IPVS still relies on Linux conntrack/IPVS state tables for NAT return packet translation.
  - _Rationale ID_: IPVS tetap membutuhkan tabel pelacakan status koneksi kernel untuk menerjemahkan paket balasan NAT.
- [KEY] `opt_1`: **EN:** IPVS uses O(1) kernel hash tables instead of sequential O(n) iptables chains. | **ID:** IPVS memakai tabel hash kernel O(1), bukan rantai iptables berurutan O(n).
  - _Rationale EN_: Correct: As Service counts grow into thousands, iptables updates and packet matching degrade linearly, whereas IPVS hash lookups stay constant-time.
  - _Rationale ID_: Benar: Saat jumlah Service mencapai ribuan, rantai iptables melambat secara linear O(n), sedangkan tabel hash IPVS tetap konstan O(1).
- [   ] `opt_2`: **EN:** IPVS replaces CoreDNS inside worker nodes for direct VIP DNS. | **ID:** IPVS menggantikan CoreDNS di dalam node pekerja untuk VIP DNS.
  - _Rationale EN_: IPVS handles L4 virtual IP packet forwarding and does not perform DNS name resolution.
  - _Rationale ID_: IPVS menangani penerusan paket L4 VIP dan tidak menggantikan fungsi resolusi nama CoreDNS.
- [   ] `opt_3`: **EN:** IPVS converts all ClusterIP Services into Layer 7 HTTP reverse proxies automatically. | **ID:** IPVS mengubah semua Service ClusterIP menjadi reverse proxy HTTP Layer 7 secara otomatis.
  - _Rationale EN_: IPVS operates at Layer 4 TCP/UDP/SCTP transport level rather than Layer 7 HTTP routing.
  - _Rationale ID_: IPVS bekerja pada lapisan transport Layer 4, bukan sebagai reverse proxy HTTP Layer 7.

- **Explanation (EN)**: iptables mode relies on sequential rule lists that degrade O(n) at thousands of Services; IPVS (and eBPF-based CNI proxies) use kernel hash tables achieving O(1) connection forwarding plus richer scheduling algorithms.
- **Explanation (ID)**: Mode iptables memproses daftar aturan secara berurutan O(n) saat Service mencapai ribuan, sementara IPVS dan eBPF memakai tabel hash kernel O(1) yang tetap cepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0028 — k8s_network | L2 (Apply / situational_judgment)

- **EN Stem**: A 5-broker Apache Kafka StatefulSet requires clients and brokers to connect directly to specific broker instances (kafka-0 through kafka-4) by DNS name rather than hitting a round-robin Service virtual IP. How should the accompanying Kubernetes Service be defined?
- **ID Stem**: StatefulSet Apache Kafka 5-broker mewajibkan klien dan broker terhubung langsung ke instans broker tertentu (kafka-0 hingga kafka-4) via nama DNS, bukan lewat IP virtual Service round-robin. Bagaimana Service Kubernetes pendampingnya harus didefinisikan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Headless Services (clusterIP: None) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Use a standard ClusterIP Service with publishNotReadyAddresses: false. | **ID:** Gunakan Service ClusterIP standar dengan publishNotReadyAddresses: false.
  - _Rationale EN_: A standard ClusterIP Service returns a single round-robin VIP rather than individual Pod ordinal DNS records.
  - _Rationale ID_: Service ClusterIP standar hanya mengembalikan satu IP virtual bersama, bukan alamat DNS langsung per Pod.
- [   ] `opt_1`: **EN:** Create five separate LoadBalancer Services pinned to static cloud EIPs. | **ID:** Buat lima Service LoadBalancer terpisah yang diikat ke Elastic IP cloud statis.
  - _Rationale EN_: Exposing five public cloud LoadBalancers for internal broker peering adds unnecessary cost, latency, and external surface.
  - _Rationale ID_: Membuat lima LoadBalancer cloud publik untuk komunikasi antar broker internal menambah biaya dan latensi tanpa perlu.
- [KEY] `opt_2`: **EN:** Define a Headless Service by setting spec.clusterIP: None. | **ID:** Definisikan Headless Service dengan mengatur spec.clusterIP: None.
  - _Rationale EN_: Correct: With clusterIP: None, kube-proxy allocates no VIP and CoreDNS returns direct A records for each StatefulSet Pod ordinal.
  - _Rationale ID_: Benar: Dengan clusterIP: None, tidak ada VIP yang dibuat dan CoreDNS mengembalikan rekaman DNS langsung ke tiap Pod StatefulSet.
- [   ] `opt_3`: **EN:** Set spec.type: ExternalName pointing to localhost. | **ID:** Atur spec.type: ExternalName yang diarahkan ke localhost.
  - _Rationale EN_: ExternalName returns a static CNAME alias and cannot resolve dynamic StatefulSet Pod ordinals.
  - _Rationale ID_: ExternalName hanya mengembalikan alias CNAME statis dan tidak dapat meresolusi ordinal Pod StatefulSet.

- **Explanation (EN)**: A Headless Service (clusterIP: None) skips virtual IP proxying and instructs CoreDNS to return direct Pod IP records, enabling <pod-name>.<service>.<ns>.svc.cluster.local peer discovery.
- **Explanation (ID)**: Headless Service (clusterIP: None) meniadakan IP virtual sehingga CoreDNS langsung mengembalikan IP masing-masing Pod untuk komunikasi peer-to-peer StatefulSet.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0029 — k8s_network | L1 (Understand / conceptual)

- **EN Stem**: Before provisioning an EKS or self-managed Kubernetes cluster via Terraform inside a corporate 10.20.0.0/16 VPC, network architects plan Node, Pod, and Service CIDR ranges. Which requirement is mandated by the Kubernetes CNI network model?
- **ID Stem**: Sebelum memprovisikan klaster Kubernetes melalui Terraform di dalam VPC korporat 10.20.0.0/16, arsitek jaringan merencanakan rentang CIDR Node, Pod, dan Service. Syarat mana yang diwajibkan oleh model jaringan CNI Kubernetes?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Cluster Networking Model & CNI IPAM | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pods on separate worker nodes must SNAT traffic through the node IP when talking to each other. | **ID:** Pod di node pekerja berbeda wajib melakukan SNAT melalui IP node saat saling berkomunikasi.
  - _Rationale EN_: Performing NAT between Pods violates the core Kubernetes network invariant that a Pod sees itself with the same IP others see.
  - _Rationale ID_: Melakukan NAT antar Pod melanggar prinsip dasar model jaringan Kubernetes di mana setiap Pod memiliki IP unik yang terlihat sama.
- [   ] `opt_1`: **EN:** Pod CIDR and Service ClusterIP CIDR should share the exact same /24 subnet to conserve IPs. | **ID:** Pod CIDR dan Service ClusterIP CIDR sebaiknya memakai subnet /24 yang sama persis untuk menghemat IP.
  - _Rationale EN_: Overlapping Pod and Service CIDRs causes catastrophic routing collisions in kube-proxy and CNI data planes.
  - _Rationale ID_: CIDR Pod dan Service yang tumpang tindih menyebabkan tabrakan perutean fatal pada kube-proxy dan CNI.
- [   ] `opt_2`: **EN:** Each container inside a multi-container Pod receives its own distinct CNI IP address. | **ID:** Setiap kontainer di dalam satu Pod multi-kontainer memperoleh alamat IP CNI yang berbeda.
  - _Rationale EN_: All containers within the same Pod share one network namespace and loopback interface, sharing a single Pod IP.
  - _Rationale ID_: Seluruh kontainer dalam satu Pod berbagi satu namespace jaringan dan satu alamat IP Pod yang sama.
- [KEY] `opt_3`: **EN:** Require non-NAT Pod-to-Pod routing and non-overlapping Node/Pod/Service CIDRs. | **ID:** Wajibkan rute antar-Pod tanpa NAT serta CIDR Node/Pod/Service terpisah.
  - _Rationale EN_: Correct: Kubernetes requires flat routable Pod-to-Pod connectivity without NAT and strictly disjoint Node, Pod, and Service CIDRs.
  - _Rationale ID_: Benar: Kubernetes mewajibkan konektivitas langsung antar Pod tanpa NAT dan blok CIDR yang terpisah antara Node, Pod, dan Service.

- **Explanation (EN)**: The Kubernetes networking model dictates flat Pod-to-Pod communication across nodes without NAT, shared network namespaces per Pod, and strictly non-overlapping Node, Pod, and Service CIDRs.
- **Explanation (ID)**: Model jaringan Kubernetes mewajibkan komunikasi antar Pod lintas node tanpa NAT, satu namespace jaringan bersama per Pod, serta CIDR Node, Pod, dan Service yang tidak bertumpukan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0030 — k8s_network | L3 (Analyze / analytical)

- **EN Stem**: An NGINX Ingress Controller running as a 2-replica Deployment behind a LoadBalancer Service logs only internal worker-node IPs instead of real client IPs, breaking geo-compliance checks. Switching to externalTrafficPolicy: Local fixes source IP preservation, but introduces what operational trade-off?
- **ID Stem**: NGINX Ingress Controller dengan Deployment 2 replika di belakang Service LoadBalancer hanya mencatat IP internal node pekerja alih-alih IP asli klien sehingga pemeriksaan geolokasi gagal. Beralih ke externalTrafficPolicy: Local mempertahankan IP sumber, namun memunculkan konsekuensi operasional apa?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Service — externalTrafficPolicy Local vs Cluster | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Nodes without local Pods fail LB health checks, causing uneven load distribution. | **ID:** Node tanpa Pod lokal gagal health check LB sehingga beban menjadi tidak merata.
  - _Rationale EN_: Correct: Local disables cross-node forwarding and SNAT; nodes lacking local endpoints fail healthCheckNodePort, concentrating traffic onto nodes hosting Pods.
  - _Rationale ID_: Benar: Mode Local meniadakan penerusan lintas node dan SNAT; node tanpa Pod lokal tidak menerima trafik LB sehingga beban menumpuk di node ber-Pod.
- [   ] `opt_1`: **EN:** All cluster-internal ClusterIP Pod-to-Pod calls stop working across worker nodes. | **ID:** Seluruh panggilan internal ClusterIP antar Pod lintas node pekerja berhenti berfungsi.
  - _Rationale EN_: externalTrafficPolicy affects only external NodePort/LoadBalancer ingress paths, not internal ClusterIP traffic.
  - _Rationale ID_: externalTrafficPolicy hanya memengaruhi jalur masuk eksternal NodePort/LoadBalancer, bukan komunikasi internal ClusterIP.
- [   ] `opt_2`: **EN:** Kubernetes automatically assigns a dedicated public IPv4 address to every worker node. | **ID:** Kubernetes secara otomatis menetapkan alamat IPv4 publik khusus ke setiap node pekerja.
  - _Rationale EN_: externalTrafficPolicy: Local changes kube-proxy local-node routing without altering cloud subnet public IP assignments.
  - _Rationale ID_: externalTrafficPolicy: Local hanya mengubah perutean kube-proxy dan tidak mengubah alokasi IP publik node.
- [   ] `opt_3`: **EN:** CoreDNS stops resolving headless Services inside the Ingress namespace. | **ID:** CoreDNS berhenti meresolusi Headless Service di dalam namespace Ingress.
  - _Rationale EN_: CoreDNS resolution is completely independent of Service externalTrafficPolicy settings.
  - _Rationale ID_: Resolusi CoreDNS sama sekali tidak terpengaruh oleh pengaturan externalTrafficPolicy pada Service.

- **Explanation (EN)**: externalTrafficPolicy: Local preserves client source IP by skipping SNAT and cross-node hops, but requires external LBs to route only to nodes running Ready endpoints via healthCheckNodePort.
- **Explanation (ID)**: externalTrafficPolicy: Local menjaga IP sumber asli klien dengan menghindari SNAT dan lompatan antar node, namun hanya node dengan Pod aktif yang lolos health check LB.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0031 — k8s_storage_tf | L1 (Understand / conceptual)

- **EN Stem**: A developer accidentally deletes a PersistentVolumeClaim attached to a production database backed by a dynamically provisioned StorageClass whose reclaimPolicy is Delete. To prevent permanent disk erasure in future deployments, what happens when reclaimPolicy is set to Retain and the PVC is deleted?
- **ID Stem**: Seorang pengembang tidak sengaja menghapus PersistentVolumeClaim yang terpasang pada basis data produksi dari StorageClass dinamis dengan reclaimPolicy Delete. Untuk mencegah penghapusan disk permanen pada deployment mendatang, apa yang terjadi jika reclaimPolicy diatur ke Retain lalu PVC dihapus?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes PersistentVolumes — Reclaim Policies | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The kube-controller-manager rejects any kubectl delete pvc command with a Forbidden error. | **ID:** kube-controller-manager menolak setiap perintah kubectl delete pvc dengan galat Forbidden.
  - _Rationale EN_: Retain governs post-deletion volume cleanup rather than blocking PVC deletion itself.
  - _Rationale ID_: Retain mengatur nasib volume setelah PVC dihapus, bukan memblokir penghapusan PVC.
- [KEY] `opt_1`: **EN:** PV enters Released state and keeps the cloud disk for manual recovery. | **ID:** PV berstatus Released dan menjaga disk cloud untuk pemulihan manual.
  - _Rationale EN_: Correct: Retain preserves both the PV object and underlying cloud volume safely in Released state for manual data recovery.
  - _Rationale ID_: Benar: Kebijakan Retain mempertahankan objek PV dan volume cloud aslinya dalam status Released agar data dapat dipulihkan manual.
- [   ] `opt_2`: **EN:** The PV immediately flips to Available and automatically binds to the next pending PVC. | **ID:** PV langsung berubah menjadi Available dan otomatis terikat ke PVC pending berikutnya.
  - _Rationale EN_: Auto-reusing an unformatted Released PV directly would leak previous database files to an unrelated workload.
  - _Rationale ID_: Menggunakan ulang PV lama secara otomatis tanpa pembersihan akan membocorkan data basis data sebelumnya ke beban kerja lain.
- [   ] `opt_3`: **EN:** Kubernetes takes a CSI VolumeSnapshot automatically and deletes the source cloud block disk. | **ID:** Kubernetes membuat CSI VolumeSnapshot otomatis lalu menghapus disk blok cloud aslinya.
  - _Rationale EN_: Retain leaves the original volume intact rather than taking automatic snapshots or deleting the block device.
  - _Rationale ID_: Retain mempertahankan disk aslinya utuh tanpa mengambil snapshot otomatis ataupun menghapus perangkat blok.

- **Explanation (EN)**: Setting persistentVolumeReclaimPolicy: Retain (on StorageClass or PV) ensures that deleting a PVC moves the PV to Released while preserving the cloud block volume and data for manual recovery.
- **Explanation (ID)**: Menetapkan persistentVolumeReclaimPolicy: Retain menjaga agar penghapusan PVC memindahkan PV ke status Released sambil mempertahankan disk cloud dan datanya secara aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0032 — k8s_storage_tf | L3 (Analyze / situational_judgment)

- **EN Stem**: Pods mounting a dynamic EBS-backed PVC across a 3-AZ Kubernetes cluster stay stuck in Pending with the event "0/6 nodes are available: 4 node(s) had volume node affinity conflict, 2 node(s) had insufficient memory." Which StorageClass fix prevents future AZ mismatches?
- **ID Stem**: Pod yang memasang PVC dinamis berbasis EBS di klaster Kubernetes 3-AZ tersangkut di status Pending dengan pesan "0/6 nodes are available: 4 node(s) had volume node affinity conflict, 2 node(s) had insufficient memory." Perbaikan StorageClass mana yang mencegah ketidakcocokan AZ ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes StorageClass — WaitForFirstConsumer Topology | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Set allowVolumeExpansion: true to move the EBS disk across zones. | **ID:** Aktifkan allowVolumeExpansion: true untuk memindah disk EBS antar zona.
  - _Rationale EN_: allowVolumeExpansion enables resizing PVC capacity only and cannot migrate an EBS volume across Availability Zones.
  - _Rationale ID_: allowVolumeExpansion hanya mengizinkan pembesaran kapasitas disk, bukan memindahkan volume EBS antar zona.
- [   ] `opt_1`: **EN:** Set volumeBindingMode: Immediate with a static allowedTopologies list across all 3 zones. | **ID:** Atur volumeBindingMode: Immediate dengan daftar allowedTopologies statis di ketiga zona.
  - _Rationale EN_: Immediate mode still picks an arbitrary zone before checking where Pod CPU/memory fits, reproducing the exact scheduling deadlock.
  - _Rationale ID_: Mode Immediate tetap memilih zona acak sebelum memeriksa ketersediaan memori Pod sehingga deadlock kembali terjadi.
- [KEY] `opt_2`: **EN:** Set volumeBindingMode: WaitForFirstConsumer on the StorageClass. | **ID:** Atur volumeBindingMode: WaitForFirstConsumer pada StorageClass.
  - _Rationale EN_: Correct: WaitForFirstConsumer delays volume provisioning until kube-scheduler chooses a node with sufficient memory, then provisions the EBS disk in that node AZ.
  - _Rationale ID_: Benar: WaitForFirstConsumer menunda pembuatan volume sampai kube-scheduler memilih node bermemori cukup lalu membuat disk di AZ node tersebut.
- [   ] `opt_3`: **EN:** Change accessModes from ReadWriteOnce to ReadWriteMany on the EBS StorageClass. | **ID:** Ubah accessModes dari ReadWriteOnce menjadi ReadWriteMany pada StorageClass EBS.
  - _Rationale EN_: Standard EBS block volumes do not support cross-AZ ReadWriteMany multi-node mounting.
  - _Rationale ID_: Volume blok EBS standar tidak mendukung mode ReadWriteMany lintas AZ pada banyak node.

- **Explanation (EN)**: StorageClass volumeBindingMode: WaitForFirstConsumer coordinates storage provisioning with kube-scheduler topology and resource constraints so dynamic volumes are always created in the same AZ as the chosen node.
- **Explanation (ID)**: volumeBindingMode: WaitForFirstConsumer menyelaraskan provisi volume dengan keputusan penjadwalan node kube-scheduler sehingga disk selalu dibuat di AZ yang sama dengan Pod.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0033 — k8s_storage_tf | L2 (Apply / situational_judgment)

- **EN Stem**: Before running a schema migration on a PostgreSQL StatefulSet, engineers created a CSI VolumeSnapshot named pg-pre-migration in the db namespace. The migration corrupted tables. How do they restore a new PVC from that snapshot cleanly in Kubernetes?
- **ID Stem**: Sebelum menjalankan migrasi skema pada StatefulSet PostgreSQL, tim membuat CSI VolumeSnapshot bernama pg-pre-migration di namespace db. Migrasi tersebut merusak tabel. Bagaimana memulihkan PVC baru dari snapshot tersebut secara bersih di Kubernetes?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes CSI VolumeSnapshots & PVC Restoration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run kubectl apply to overwrite the live PVC spec.dataSource field. | **ID:** Jalankan kubectl apply untuk menimpa field spec.dataSource PVC aktif.
  - _Rationale EN_: PVC spec.dataSource is immutable once provisioned and cannot roll back an existing bound volume in place.
  - _Rationale ID_: Field spec.dataSource pada PVC bersifat immutable setelah dibuat sehingga tidak dapat menimpa volume aktif secara langsung.
- [   ] `opt_1`: **EN:** Attach the VolumeSnapshot directly inside Pod spec.volumes[].csi.volumeHandle. | **ID:** Pasang VolumeSnapshot langsung di dalam Pod spec.volumes[].csi.volumeHandle.
  - _Rationale EN_: Pods mount PersistentVolumeClaims rather than VolumeSnapshot objects directly.
  - _Rationale ID_: Pod memasang PersistentVolumeClaim dan tidak dapat me-mount objek VolumeSnapshot secara langsung.
- [   ] `opt_2`: **EN:** Change VolumeSnapshotClass deletionPolicy to Retain so the Pod auto-reverts blocks. | **ID:** Ubah deletionPolicy VolumeSnapshotClass ke Retain agar Pod otomatis membalikkan blok disk.
  - _Rationale EN_: deletionPolicy controls whether removing the VolumeSnapshot deletes the cloud snapshot and does not revert live PVCs.
  - _Rationale ID_: deletionPolicy hanya mengatur penghapusan snapshot cloud saat objek dihapus dan tidak memulihkan blok PVC aktif.
- [KEY] `opt_3`: **EN:** Create a new PVC in the db namespace with spec.dataSource pointing to pg-pre-migration. | **ID:** Buat PVC baru di namespace db dengan spec.dataSource mengarah ke pg-pre-migration.
  - _Rationale EN_: Correct: Specifying kind: VolumeSnapshot and apiGroup: snapshot.storage.k8s.io under spec.dataSource hydrates a new PVC directly from the point-in-time snapshot.
  - _Rationale ID_: Benar: Menetapkan kind: VolumeSnapshot dan apiGroup: snapshot.storage.k8s.io pada spec.dataSource memulihkan PVC baru langsung dari snapshot tersebut.

- **Explanation (EN)**: CSI snapshots are restored in Kubernetes by creating a new PersistentVolumeClaim in the same namespace with spec.dataSource pointing to the VolumeSnapshot (apiGroup: snapshot.storage.k8s.io).
- **Explanation (ID)**: Pemulihan CSI snapshot di Kubernetes dilakukan dengan membuat PVC baru pada namespace yang sama menggunakan spec.dataSource yang merujuk ke VolumeSnapshot.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0034 — k8s_storage_tf | L2 (Apply / situational_judgment)

- **EN Stem**: A DevOps team upgrading to Terraform 1.12 stores remote state in Amazon S3 and wants to eliminate their separate DynamoDB lock table while keeping KMS encryption at rest and full concurrent state locking across CI pipelines. Which S3 backend configuration accomplishes this?
- **ID Stem**: Tim DevOps yang bermigrasi ke Terraform 1.12 menyimpan remote state di Amazon S3 dan ingin menghapus tabel kunci DynamoDB terpisah sambil tetap menjaga enkripsi KMS saat diam dan penguncian state paralel di CI. Konfigurasi backend S3 mana yang mewujudkannya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — S3 Backend Native Locking (use_lockfile) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Configure backend "s3" with encrypt = true, kms_key_id, and use_lockfile = true. | **ID:** Konfigurasikan backend "s3" dengan encrypt = true, kms_key_id, dan use_lockfile = true.
  - _Rationale EN_: Correct: Terraform 1.10+/1.12 supports native S3 conditional-write locking via use_lockfile = true (.tflock), removing DynamoDB while retaining KMS state encryption.
  - _Rationale ID_: Benar: Terraform 1.10+/1.12 mendukung penguncian S3 bawaan memakai use_lockfile = true (.tflock) tanpa DynamoDB sekaligus tetap mengenkripsi state dengan KMS.
- [   ] `opt_1`: **EN:** Remove dynamodb_table and rely on S3 Bucket Versioning alone to prevent concurrent applies. | **ID:** Hapus dynamodb_table dan andalkan S3 Bucket Versioning saja untuk mencegah apply bersamaan.
  - _Rationale EN_: Versioning keeps historical backups after collisions occur but does not acquire distributed locks to block concurrent writes.
  - _Rationale ID_: Versioning hanya menyimpan riwayat setelah tabrakan terjadi dan tidak mengunci eksekusi paralel secara real-time.
- [   ] `opt_2`: **EN:** Store terraform.tfstate in Git encrypted with git-crypt instead of using a remote backend. | **ID:** Simpan terraform.tfstate di Git dengan enkripsi git-crypt sebagai pengganti remote backend.
  - _Rationale EN_: Git repositories lack atomic distributed runtime locking during active CI terraform apply runs.
  - _Rationale ID_: Repositori Git tidak memiliki mekanisme penguncian runtime terdistribusi atomik saat terraform apply berjalan di CI.
- [   ] `opt_3`: **EN:** Set skip_credentials_validation = true and lock = false in the S3 backend block. | **ID:** Atur skip_credentials_validation = true dan lock = false di blok backend S3.
  - _Rationale EN_: Disabling state locking invites simultaneous state corruption across CI jobs.
  - _Rationale ID_: Menonaktifkan penguncian state berisiko menyebabkan kerusakan berkas state akibat penulisan bersamaan.

- **Explanation (EN)**: Terraform 1.10–1.12 introduces native S3 state locking via use_lockfile = true using S3 conditional writes, eliminating external DynamoDB lock tables while supporting KMS SSE encryption.
- **Explanation (ID)**: Terraform 1.10–1.12 menghadirkan penguncian state S3 bawaan lewat use_lockfile = true yang memanfaatkan penulisan kondisional S3 sehingga tidak lagi membutuhkan tabel DynamoDB.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0035 — k8s_storage_tf | L3 (Analyze / analytical)

- **EN Stem**: During an incident, an on-call engineer manually opened port 8443 on an AWS security group via the console to restore partner connectivity. The team agrees to keep the rule temporarily, inspect exact drift, and update Terraform state before aligning HCL code. Which command updates state safely without modifying live cloud rules?
- **ID Stem**: Saat insiden, insinyur piket membuka port 8443 secara manual pada security group AWS melalui konsol untuk memulihkan koneksi mitra. Tim sepakat mempertahankan aturan itu sementara, memeriksa drift, dan memperbarui state Terraform sebelum menyelaraskan kode HCL. Perintah mana yang memperbarui state dengan aman tanpa mengubah aturan cloud aktif?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — Drift Management (-refresh-only & -replace) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run terraform state rm aws_security_group.partner and terraform init -reconfigure. | **ID:** Jalankan terraform state rm aws_security_group.partner dan terraform init -reconfigure.
  - _Rationale EN_: Removing the resource from state orphans it from IaC management rather than reconciling the attribute drift.
  - _Rationale ID_: Menghapus resource dari state hanya melepaskannya dari pengelolaan IaC, bukan menyinkronkan selisih atribut.
- [KEY] `opt_1`: **EN:** Run terraform plan -refresh-only and terraform apply -refresh-only. | **ID:** Jalankan terraform plan -refresh-only lalu terraform apply -refresh-only.
  - _Rationale EN_: Correct: -refresh-only inspects out-of-band drift and updates Terraform state to match live infrastructure without touching cloud resources.
  - _Rationale ID_: Benar: -refresh-only memeriksa perubahan di luar kode dan menyinkronkan state ke kondisi infrastruktur aktif tanpa mengubah resource cloud.
- [   ] `opt_2`: **EN:** Run terraform apply -replace="aws_security_group.partner" immediately. | **ID:** Segera jalankan terraform apply -replace="aws_security_group.partner".
  - _Rationale EN_: -replace forces destruction and recreation of the security group according to old HCL, deleting the hotfix and breaking partner traffic.
  - _Rationale ID_: -replace memaksa penghancuran dan pembuatan ulang security group sesuai HCL lama sehingga memutus aturan darurat mitra.
- [   ] `opt_3`: **EN:** Run terraform apply -auto-approve immediately before updating HCL. | **ID:** Jalankan terraform apply -auto-approve langsung sebelum memperbarui HCL.
  - _Rationale EN_: A standard apply reverts live cloud infrastructure back to the stale HCL code, dropping port 8443 immediately.
  - _Rationale ID_: Apply standar akan mengembalikan konfigurasi cloud ke kode HCL lama dan langsung menutup port 8443.

- **Explanation (EN)**: In Terraform Associate 004 workflows, terraform apply -refresh-only safely reconciles state with real-world console changes without altering infrastructure, while -replace=<addr> replaces the deprecated taint command for targeted recreation.
- **Explanation (ID)**: Dalam alur Terraform Associate 004, terraform apply -refresh-only menyinkronkan state terhadap perubahan konsol secara aman tanpa mengubah infrastruktur aktif, sedangkan -replace menggantikan taint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0036 — k8s_troubleshoot | L3 (Analyze / situational_judgment)

- **EN Stem**: A Java batch Pod enters CrashLoopBackOff during peak report generation. Running kubectl describe pod shows Last State: Terminated, Reason: OOMKilled, Exit Code: 137, while kubectl logs --previous ends mid-heap expansion without a stack trace. What caused the termination?
- **ID Stem**: Sebuah Pod batch Java masuk ke status CrashLoopBackOff saat puncak pembuatan laporan. Hasil kubectl describe pod menunjukkan Last State: Terminated, Reason: OOMKilled, Exit Code: 137, sementara kubectl logs --previous terhenti di tengah ekspansi heap tanpa stack trace. Apa penyebab penghentian tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Troubleshooting Pods — OOMKilled (Exit 137) & CrashLoopBackOff | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The container image pull failed on the node due to an expired registry token. | **ID:** Pengunduhan image kontainer gagal di node akibat token registri kedaluwarsa.
  - _Rationale EN_: Registry authentication failures surface as ImagePullBackOff before any container process ever starts or produces logs.
  - _Rationale ID_: Kegagalan autentikasi registri memunculkan status ImagePullBackOff sebelum proses kontainer sempat berjalan.
- [   ] `opt_1`: **EN:** The Pod exceeded its CPU limit, triggering immediate kernel process termination. | **ID:** Pod melampaui batas CPU sehingga memicu penghentian paksa proses oleh kernel.
  - _Rationale EN_: CPU is a compressible resource: breaching limits.cpu causes CPU throttling rather than OOMKilled termination.
  - _Rationale ID_: CPU bersifat kompresibel: melampaui limits.cpu hanya menyebabkan throttling, bukan penghentian OOMKilled.
- [KEY] `opt_2`: **EN:** The container exceeded its memory limits and received SIGKILL (137). | **ID:** Kontainer melewati batas memori dan menerima sinyal SIGKILL (137).
  - _Rationale EN_: Correct: Exit Code 137 (128+9) with OOMKilled indicates the Linux kernel OOM killer terminated the container for breaching its cgroup memory limit.
  - _Rationale ID_: Benar: Exit Code 137 (128+9) dengan alasan OOMKilled menandakan OOM killer kernel Linux menghentikan kontainer akibat melampaui batas memori cgroup.
- [   ] `opt_3`: **EN:** The livenessProbe failed HTTP checks and sent SIGTERM (143). | **ID:** livenessProbe gagal cek HTTP dan mengirim sinyal SIGTERM (143).
  - _Rationale EN_: Graceful liveness termination sends SIGTERM (Exit 143) unless grace period expires, and does not report Reason: OOMKilled.
  - _Rationale ID_: Penghentian oleh livenessProbe mengirim SIGTERM (Exit 143) dan tidak menampilkan alasan OOMKilled.

- **Explanation (EN)**: Reason: OOMKilled and Exit Code 137 (128 + SIGKILL 9) mean the container exceeded its memory limit (or node memory exhausted), prompting the kernel OOM killer to terminate it. Adjust JVM -Xmx and memory limits accordingly.
- **Explanation (ID)**: Alasan OOMKilled dan Exit Code 137 (128 + SIGKILL 9) berarti kontainer melampaui batas memori sehingga dimatikan oleh OOM killer kernel. Sesuaikan ukuran -Xmx JVM dan memory limit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0037 — k8s_troubleshoot | L1 (Understand / conceptual)

- **EN Stem**: After deploying a new microservice release, Pods remain stuck in CreateContainerConfigError instead of ImagePullBackOff or Running. Which root cause explains CreateContainerConfigError in Kubernetes?
- **ID Stem**: Setelah mendeploy rilis layanan mikro baru, Pod tersangkut di status CreateContainerConfigError alih-alih ImagePullBackOff atau Running. Akar masalah mana yang menyebabkan CreateContainerConfigError di Kubernetes?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Troubleshooting Pods — CreateContainerConfigError & ImagePullBackOff | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The private container registry rejected the node imagePullSecrets credentials. | **ID:** Registri kontainer privat menolak kredensial imagePullSecrets milik node.
  - _Rationale EN_: Registry credential or tag fetch failures report ErrImagePull and ImagePullBackOff rather than CreateContainerConfigError.
  - _Rationale ID_: Penolakan kredensial registri atau tag hilang memunculkan ErrImagePull dan ImagePullBackOff, bukan CreateContainerConfigError.
- [   ] `opt_1`: **EN:** The application binary inside the container exited with status code 1 during startup. | **ID:** Biner aplikasi di dalam kontainer keluar dengan kode status 1 saat mulai berjalan.
  - _Rationale EN_: An application exiting with status 1 after startup enters Error and CrashLoopBackOff rather than CreateContainerConfigError.
  - _Rationale ID_: Aplikasi yang keluar dengan kode 1 setelah menyala masuk ke status Error dan CrashLoopBackOff.
- [   ] `opt_2`: **EN:** All worker nodes lack available CPU requests to bind the Pod. | **ID:** Seluruh node pekerja kekurangan kapasitas request CPU untuk menjadwalkan Pod.
  - _Rationale EN_: Insufficient node CPU leaves the Pod in Pending state before reaching any worker node kubelet.
  - _Rationale ID_: Kekurangan CPU node menahan Pod pada status Pending sebelum sempat mencapai kubelet di node pekerja.
- [KEY] `opt_3`: **EN:** A referenced Secret or ConfigMap key in env or volumeMounts is missing. | **ID:** Kunci Secret atau ConfigMap yang dirujuk pada env atau volumeMounts hilang.
  - _Rationale EN_: Correct: kubelet pulls the image successfully, then fails assembling container startup config when a non-optional ConfigMap/Secret or key is absent.
  - _Rationale ID_: Benar: kubelet gagal menyusun konfigurasi awal kontainer karena ConfigMap, Secret, atau key wajib yang dirujuk tidak ada di namespace.

- **Explanation (EN)**: CreateContainerConfigError means kubelet cannot construct the container configuration—almost always due to a missing ConfigMap, Secret, or referenced key in the Pod namespace—whereas ImagePullBackOff reflects registry fetch failure.
- **Explanation (ID)**: CreateContainerConfigError terjadi saat kubelet gagal menyusun konfigurasi awal kontainer akibat ConfigMap/Secret yang hilang di namespace, berbeda dari ImagePullBackOff akibat gagal mengunduh image.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0038 — k8s_troubleshoot | L3 (Analyze / analytical)

- **EN Stem**: An ML inference Pod stays Pending. Running kubectl describe pod reports: "0/4 nodes are available: 2 node(s) had untolerated taint {gpu: true}, 2 node(s) didn't match Pod's node affinity/selector." The Pod spec has nodeAffinity requiring accelerator=nvidia. How do you schedule it onto the GPU nodes?
- **ID Stem**: Sebuah Pod inferensi ML tetap Pending. Hasil kubectl describe pod mencatat: "0/4 nodes are available: 2 node(s) had untolerated taint {gpu: true}, 2 node(s) didn't match Pod's node affinity/selector." Spec Pod memakai nodeAffinity wajib accelerator=nvidia. Bagaimana agar Pod terjadwal di node GPU?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Troubleshooting Scheduling — Taints, Tolerations & Node Affinity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Add a toleration matching key=gpu, value=true, effect=NoSchedule to the Pod spec. | **ID:** Tambahkan toleration yang cocok dengan key=gpu, value=true, effect=NoSchedule pada spec Pod.
  - _Rationale EN_: Correct: The 2 GPU nodes already satisfy accelerator=nvidia affinity, so tolerating {gpu: true} unlocks scheduling onto them.
  - _Rationale ID_: Benar: Kedua node GPU sudah memenuhi syarat affinity accelerator=nvidia, sehingga menambahkan toleration {gpu: true} membuka akses penjadwalan ke node tersebut.
- [   ] `opt_1`: **EN:** Switch nodeAffinity from requiredDuringScheduling to preferredDuringScheduling. | **ID:** Ubah nodeAffinity dari requiredDuringScheduling menjadi preferredDuringScheduling.
  - _Rationale EN_: Softening nodeAffinity would schedule GPU-dependent inference onto CPU-only nodes instead of using the GPU nodes.
  - _Rationale ID_: Melonggarkan nodeAffinity justru menjadwalkan beban kerja GPU ke node CPU biasa alih-alih node GPU.
- [   ] `opt_2`: **EN:** Add podAntiAffinity matching the gpu=true label across namespaces. | **ID:** Tambahkan podAntiAffinity yang mencocokkan label gpu=true lintas namespace.
  - _Rationale EN_: podAntiAffinity repels Pods from other Pods rather than granting permission to bypass node taints.
  - _Rationale ID_: podAntiAffinity mengatur pemisahan antar Pod dan tidak mengizinkan Pod melewati taint node.
- [   ] `opt_3`: **EN:** Restart kube-scheduler static Pod manifests across the control plane. | **ID:** Restart manifes Pod statis kube-scheduler di seluruh control plane.
  - _Rationale EN_: kube-scheduler is working accurately by enforcing the GPU taint and nodeAffinity constraints.
  - _Rationale ID_: kube-scheduler bekerja semestinya dalam menegakkan aturan taint dan nodeAffinity sehingga restart tidak membantu.

- **Explanation (EN)**: Node affinity attracts Pods toward labeled nodes, while node taints repel Pods unless the Pod defines a matching toleration. Both must align to schedule onto dedicated GPU nodes.
- **Explanation (ID)**: Node affinity mengarahkan Pod ke node berlabel tertentu, sedangkan taint menolak Pod tanpa toleration yang sesuai. Keduanya harus terpenuhi agar Pod masuk ke node GPU.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0039 — k8s_troubleshoot | L5 (Evaluate / complex_case)

- **EN Stem**: A legacy Spring Boot service takes up to 90 seconds to warm up caches on startup, yet needs tight 10-second liveness detection once healthy. Currently, livenessProbe (initialDelaySeconds: 20, periodSeconds: 10, failureThreshold: 3) kills the Pod at 50 seconds in an endless loop. What fixes startup without weakening steady-state detection?
- **ID Stem**: Layanan legacy Spring Boot membutuhkan hingga 90 detik untuk memanaskan cache saat mulai menyala, namun butuh deteksi liveness ketat 10 detik setelah sehat. Saat ini livenessProbe (initialDelaySeconds: 20, periodSeconds: 10, failureThreshold: 3) mematikan Pod di detik ke-50 berulang kali. Apa perbaikan terbaik tanpa melemahkan deteksi pasca-sehat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Container Probes — startupProbe, readinessProbe & livenessProbe | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move cache warming into an emptyDir preStop lifecycle hook. | **ID:** Pindahkan pemanasan cache ke dalam lifecycle hook preStop pada emptyDir.
  - _Rationale EN_: preStop runs immediately before container termination rather than during container startup.
  - _Rationale ID_: Hook preStop dieksekusi menjelang terminasi kontainer, bukan saat inisialisasi awal.
- [KEY] `opt_1`: **EN:** Add a startupProbe (up to 120s) before the tight livenessProbe runs. | **ID:** Tambahkan startupProbe (hingga 120 dtk) sebelum livenessProbe ketat berjalan.
  - _Rationale EN_: Correct: startupProbe suspends liveness/readiness probes during slow startup and hands off to the fast 10s livenessProbe as soon as boot succeeds.
  - _Rationale ID_: Benar: startupProbe menunda liveness/readiness saat proses boot lambat dan otomatis menyerahkan kendali ke livenessProbe 10 detik begitu aplikasi siap.
- [   ] `opt_2`: **EN:** Delete livenessProbe completely and rely solely on readinessProbe to restart wedged containers. | **ID:** Hapus livenessProbe sepenuhnya dan andalkan readinessProbe saja untuk me-restart kontainer macet.
  - _Rationale EN_: readinessProbe only removes the Pod IP from Service Endpoints without ever restarting a deadlocked container.
  - _Rationale ID_: readinessProbe hanya mengeluarkan IP Pod dari Endpoint Service tanpa pernah me-restart kontainer yang macet.
- [   ] `opt_3`: **EN:** Set livenessProbe failureThreshold: 100 and periodSeconds: 30 permanently. | **ID:** Atur livenessProbe failureThreshold: 100 dan periodSeconds: 30 secara permanen.
  - _Rationale EN_: A 3,000-second liveness window takes 50 minutes to recover a wedged production container, violating tight post-startup detection.
  - _Rationale ID_: Ambang 3.000 detik membuat kontainer macet baru di-restart setelah 50 menit, melemahkan deteksi kondisi normal.

- **Explanation (EN)**: A startupProbe protects slow-starting applications from premature liveness kills without sacrificing fast runtime recovery once startup succeeds.
- **Explanation (ID)**: startupProbe melindungi aplikasi yang lambat menyala dari penghentian dini oleh livenessProbe sekaligus mempertahankan deteksi kegagalan cepat setelah aplikasi aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0040 — k8s_troubleshoot | L2 (Apply / situational_judgment)

- **EN Stem**: An accidental namespace deletion wiped critical production Deployments and Secrets. You have a verified etcd backup at /var/backups/etcd-snap.db. After running ETCDCTL_API=3 etcdctl snapshot restore /var/backups/etcd-snap.db --data-dir=/var/lib/etcd-restored, what must happen on the static-Pod control-plane node to activate the restored state?
- **ID Stem**: Penghapusan namespace tak sengaja melenyapkan Deployment dan Secret produksi penting. Tersedia cadangan etcd terverifikasi di /var/backups/etcd-snap.db. Setelah menjalankan ETCDCTL_API=3 etcdctl snapshot restore /var/backups/etcd-snap.db --data-dir=/var/lib/etcd-restored, apa langkah wajib di node control-plane Pod statis untuk mengaktifkan state hasil pemulihan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: etcd Snapshot Backup & Static Pod Restore (CKA) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Copy etcd-snap.db straight over /var/lib/etcd/member/snap/db while etcd keeps running. | **ID:** Salin etcd-snap.db langsung menimpa /var/lib/etcd/member/snap/db saat etcd masih berjalan.
  - _Rationale EN_: Overwriting live Raft database files under a running etcd daemon corrupts boltdb state and Raft term metadata.
  - _Rationale ID_: Menimpa berkas basis data aktif saat proses etcd berjalan merusak struktur boltdb dan metadata Raft.
- [   ] `opt_1`: **EN:** Run kubectl replace --force -f /var/backups/etcd-snap.db via kube-apiserver. | **ID:** Jalankan kubectl replace --force -f /var/backups/etcd-snap.db melalui kube-apiserver.
  - _Rationale EN_: kubectl consumes YAML/JSON API manifests and cannot parse binary etcd boltdb snapshot files.
  - _Rationale ID_: kubectl hanya memproses manifes YAML/JSON API dan tidak dapat membaca berkas biner snapshot etcd.
- [KEY] `opt_2`: **EN:** Point /etc/kubernetes/manifests/etcd.yaml hostPath to /var/lib/etcd-restored. | **ID:** Arahkan hostPath /etc/kubernetes/manifests/etcd.yaml ke /var/lib/etcd-restored.
  - _Rationale EN_: Correct: Pointing the static Pod etcd manifest hostPath to the newly restored data directory prompts kubelet to reload etcd cleanly with the restored database.
  - _Rationale ID_: Benar: Mengarahkan hostPath manifes Pod statis etcd ke direktori data baru memicu kubelet memuat ulang etcd dengan state pulihan.
- [   ] `opt_3`: **EN:** Pass --cacert, --cert, and --key directly to kube-scheduler without editing etcd.yaml. | **ID:** Tambahkan flag --cacert, --cert, dan --key langsung ke kube-scheduler tanpa menyunting etcd.yaml.
  - _Rationale EN_: kube-scheduler does not mount etcd data directories; etcd continues reading its old /var/lib/etcd path unless updated.
  - _Rationale ID_: kube-scheduler tidak memasang direktori data etcd; etcd akan tetap membaca direktori lama jika manifestnya tidak diperbarui.

- **Explanation (EN)**: Restoring etcd requires restoring to a new --data-dir (never overwriting live files) and updating the etcd static Pod manifest (/etc/kubernetes/manifests/etcd.yaml) so kubelet recreates the etcd Pod against the restored directory.
- **Explanation (ID)**: Pemulihan etcd harus mengekstrak snapshot ke --data-dir baru lalu memperbarui path hostPath pada /etc/kubernetes/manifests/etcd.yaml agar kubelet menyalakan ulang etcd menggunakan data pulihan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0041 — k8s_troubleshoot | L2 (Apply / situational_judgment)

- **EN Stem**: Monitoring alerts that worker-03 transitioned to NotReady and kubectl describe node worker-03 reports "Kubelet stopped posting node status" with Ready status Unknown. Other cluster nodes remain Ready. Which diagnostic sequence isolates the root cause directly on worker-03?
- **ID Stem**: Pemantauan melaporkan worker-03 berstatus NotReady dan kubectl describe node worker-03 menampilkan "Kubelet stopped posting node status" dengan status Ready Unknown. Node lain tetap Ready. Langkah diagnostik mana yang langsung menemukan akar masalah di worker-03?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Troubleshooting Worker Nodes — kubelet & containerd | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run kubectl logs kubelet-worker-03 -n kube-system from your laptop. | **ID:** Jalankan kubectl logs kubelet-worker-03 -n kube-system dari laptop Anda.
  - _Rationale EN_: kubelet runs directly on the Linux host OS rather than as a Kubernetes Pod inside kube-system.
  - _Rationale ID_: kubelet berjalan langsung di sistem operasi host Linux, bukan sebagai Pod Kubernetes di namespace kube-system.
- [   ] `opt_1`: **EN:** Delete the Node object via kubectl delete node worker-03. | **ID:** Hapus objek Node lewat kubectl delete node worker-03.
  - _Rationale EN_: Deleting the Node object removes cluster registration without fixing the broken kubelet daemon on the host.
  - _Rationale ID_: Menghapus objek Node hanya menghapus entri API tanpa memperbaiki layanan kubelet yang mati di mesin.
- [   ] `opt_2`: **EN:** Scale CoreDNS replicas to zero and redeploy kube-proxy DaemonSet. | **ID:** Turunkan replika CoreDNS ke nol dan deploy ulang DaemonSet kube-proxy.
  - _Rationale EN_: CoreDNS and kube-proxy do not cause a single host kubelet daemon to stop sending node leases.
  - _Rationale ID_: CoreDNS dan kube-proxy tidak menyebabkan daemon kubelet satu node berhenti mengirim status.
- [KEY] `opt_3`: **EN:** SSH to worker-03 and check systemctl status kubelet, journalctl, and containerd. | **ID:** SSH ke worker-03 lalu periksa systemctl status kubelet, journalctl, dan containerd.
  - _Rationale EN_: Correct: Because kubelet is a host systemd service responsible for heartbeats and CRI communication, host systemd/journalctl logs reveal crashes, cert expiry, or runtime failures.
  - _Rationale ID_: Benar: Karena kubelet berjalan sebagai layanan systemd host yang mengirim detak jantung ke API server, log systemd/journalctl mengungkap crash, sertifikat kedaluwarsa, atau gagalnya containerd.

- **Explanation (EN)**: When a node enters Ready=Unknown ("Kubelet stopped posting node status"), inspect host-level kubelet and containerd systemd services and journald logs via SSH, alongside disk/memory exhaustion checks.
- **Explanation (ID)**: Saat node berstatus Ready=Unknown ("Kubelet stopped posting node status"), periksa layanan systemd kubelet serta containerd dan log journalctl langsung di host melalui SSH.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0042 — k8s_troubleshoot | L2 (Apply / situational_judgment)

- **EN Stem**: Three billing-api Pods are Running and Ready (1/1) on port 8080, yet client Pods calling http://billing-svc fail instantly with Connection Refused. Running kubectl get endpoints billing-svc returns <none>. What is the most likely defect?
- **ID Stem**: Tiga Pod billing-api berstatus Running dan Ready (1/1) pada port 8080, namun Pod klien yang memanggil http://billing-svc langsung gagal dengan Connection Refused. Hasil kubectl get endpoints billing-svc menampilkan <none>. Apa cacat konfigurasi yang paling mungkin?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Troubleshooting Services — Endpoints & Selector Alignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** The Service spec.selector labels do not match the Pod template metadata.labels. | **ID:** Label spec.selector pada Service tidak cocok dengan metadata.labels template Pod.
  - _Rationale EN_: Correct: If spec.selector mismatches Pod labels, the Endpoints/EndpointSlice controller populates zero backend Pod IPs (<none>), causing instant connection refused.
  - _Rationale ID_: Benar: Ketidakcocokan label spec.selector dengan label Pod menyebabkan EndpointSlice kosong (<none>) sehingga koneksi langsung ditolak.
- [   ] `opt_1`: **EN:** The Service spec.targetPort is 8080 while the Pod containerPort is 8080. | **ID:** Service spec.targetPort bernilai 8080 sementara containerPort Pod juga 8080.
  - _Rationale EN_: Matching targetPort and containerPort 8080 is valid and would still populate Pod IP endpoints.
  - _Rationale ID_: targetPort dan containerPort yang sama-sama 8080 sudah benar dan tetap akan mengisi daftar IP Endpoint.
- [   ] `opt_2`: **EN:** CoreDNS failed to create an A record for billing-svc.default.svc.cluster.local. | **ID:** CoreDNS gagal membuat rekaman A untuk billing-svc.default.svc.cluster.local.
  - _Rationale EN_: DNS failure triggers Unknown Host / NXDOMAIN errors rather than instant TCP Connection Refused against the ClusterIP.
  - _Rationale ID_: Kegagalan DNS memunculkan galat nama host tidak ditemukan (NXDOMAIN), bukan Connection Refused pada TCP.
- [   ] `opt_3`: **EN:** The Pod readinessProbe succeeded too quickly during Deployment rollout. | **ID:** readinessProbe Pod berhasil terlalu cepat saat rollout Deployment.
  - _Rationale EN_: Passing readinessProbe marks Pods Ready and eligible for Endpoints rather than emptying them.
  - _Rationale ID_: readinessProbe yang lolos justru memasukkan IP Pod ke dalam daftar Endpoint.

- **Explanation (EN)**: When a Service shows <none> endpoints despite Running/Ready Pods, verify that Service spec.selector matches Pod metadata.labels identically (and ensure Pods pass readinessProbe).
- **Explanation (ID)**: Jika Service menampilkan endpoints <none> padahal Pod sudah Ready, periksa kesesuaian label spec.selector Service terhadap metadata.labels Pod.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0043 — k8s_troubleshoot | L3 (Analyze / analytical)

- **EN Stem**: An engineer runs kubectl delete pvc app-data-pvc, yet 20 minutes later the PVC stays stuck in Status: Terminating. Inspecting the PVC YAML shows finalizers: [kubernetes.io/pvc-protection]. What is blocking deletion and how should it be resolved safely?
- **ID Stem**: Seorang insinyur menjalankan kubectl delete pvc app-data-pvc, namun 20 menit kemudian PVC tetap tertahan pada Status: Terminating. Pemeriksaan YAML PVC menampilkan finalizers: [kubernetes.io/pvc-protection]. Apa yang menahan penghapusan dan bagaimana menanganinya dengan aman?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Troubleshooting Storage — PVC Protection Finalizers | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Restart kube-controller-manager with --enable-pvc-protection=false cluster-wide. | **ID:** Restart kube-controller-manager dengan --enable-pvc-protection=false di seluruh klaster.
  - _Rationale EN_: Disabling storage protection globally exposes every production PVC in the cluster to unsafe mid-mount deletion.
  - _Rationale ID_: Menonaktifkan perlindungan penyimpanan secara global membahayakan seluruh PVC produksi dari penghapusan saat masih aktif.
- [KEY] `opt_1`: **EN:** Scale down the mounting Pod first since pvc-protection guards active volumes. | **ID:** Hentikan Pod pemakai terlebih dulu karena pvc-protection menjaga volume aktif.
  - _Rationale EN_: Correct: The pvc-protection admission/finalizer guards in-use storage against accidental deletion until every referencing Pod stops.
  - _Rationale ID_: Benar: Finalizer pvc-protection melindungi penyimpanan yang sedang dipakai agar tidak hilang sampai Pod penggunanya berhenti.
- [   ] `opt_2`: **EN:** Patch the PVC finalizers array to null immediately while the database Pod continues writing. | **ID:** Patch array finalizers PVC menjadi null seketika saat Pod basis data masih terus menulis.
  - _Rationale EN_: Stripping finalizers while a Pod still mounts the disk risks cloud volume detachment errors and silent data corruption.
  - _Rationale ID_: Menghapus finalizer paksa saat Pod masih me-mount disk berisiko merusak data dan mengacaukan pelepasan volume cloud.
- [   ] `opt_3`: **EN:** Delete the underlying PersistentVolume manually via kubectl delete pv --force. | **ID:** Hapus PersistentVolume di bawahnya secara manual lewat kubectl delete pv --force.
  - _Rationale EN_: A bound PV also carries kubernetes.io/pv-protection until its PVC is removed and forcing it orphans cloud disks.
  - _Rationale ID_: PV yang masih terikat juga dilindungi finalizer pv-protection sehingga pemaksaan justru menyisakan disk cloud yatim.

- **Explanation (EN)**: Kubernetes attaches the kubernetes.io/pvc-protection finalizer to prevent deleting PVCs while mounted by Pods. Terminating or scaling down the referencing Pod allows the PVC to finalize cleanly.
- **Explanation (ID)**: Kubernetes memasang finalizer kubernetes.io/pvc-protection untuk mencegah penghapusan PVC selama masih dipakai Pod. Menghentikan Pod terkait membuat PVC selesai terhapus secara aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0044 — k8s_troubleshoot | L2 (Apply / analytical)

- **EN Stem**: A worker node has 16.0 vCPU and 64 GiB physical capacity, with 1.5 vCPU and 6 GiB reserved for kube-reserved, system-reserved, and eviction thresholds. Five running Pods each request 2.5 vCPU and 8 GiB RAM. Why does a sixth Pod requesting 3.0 vCPU and 12 GiB RAM remain Pending?
- **ID Stem**: Sebuah node pekerja memiliki kapasitas fisik 16,0 vCPU dan 64 GiB RAM, dengan cadangan 1,5 vCPU dan 6 GiB untuk kube-reserved, system-reserved, serta ambang eviksi. Lima Pod aktif masing-masing meminta 2,5 vCPU dan 8 GiB RAM. Mengapa Pod keenam yang meminta 3,0 vCPU dan 12 GiB RAM tetap Pending?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Troubleshooting Scheduling — Node Allocatable Capacity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both Insufficient cpu and Insufficient memory block the sixth Pod. | **ID:** Baik Insufficient cpu maupun Insufficient memory sama-sama memblokir Pod keenam.
  - _Rationale EN_: Remaining allocatable RAM is 58 − 40 = 18 GiB, which comfortably satisfies the 12 GiB memory request.
  - _Rationale ID_: Sisa RAM allocatable adalah 58 − 40 = 18 GiB sehingga permintaan 12 GiB RAM sebenarnya terpenuhi.
- [   ] `opt_1`: **EN:** The sixth Pod fits both CPU and RAM on the node and is blocked only by Pod limits. | **ID:** Pod keenam memenuhi syarat CPU dan RAM di node tersebut dan hanya terblokir oleh batas limits Pod.
  - _Rationale EN_: kube-scheduler compares Pod requests against node Allocatable (not physical capacity or limits), and 3.0 > 2.0 vCPU fails scheduling.
  - _Rationale ID_: kube-scheduler membandingkan requests Pod terhadap Allocatable node (bukan kapasitas fisik atau limits), sehingga 3,0 > 2,0 vCPU gagal dijadwalkan.
- [KEY] `opt_2`: **EN:** Insufficient cpu: only 2.0 vCPU remains allocatable (while 18 GiB RAM remains sufficient). | **ID:** Insufficient cpu: hanya tersisa 2,0 vCPU allocatable (sedangkan sisa 18 GiB RAM masih mencukupi).
  - _Rationale EN_: Correct: Subtracting 1.5 vCPU reserved and 12.5 vCPU used leaves 2.0 vCPU, below the 3.0 vCPU request, whereas 18 GiB RAM easily covers 12 GiB.
  - _Rationale ID_: Benar: Mengurangi 1,5 vCPU cadangan dan 12,5 vCPU terpakai menyisakan 2,0 vCPU (kurang dari 3,0 vCPU), sementara sisa 18 GiB RAM masih cukup.
- [   ] `opt_3`: **EN:** Insufficient memory: only 10 GiB RAM remains allocatable (while 3.5 vCPU remains sufficient). | **ID:** Insufficient memory: hanya tersisa 10 GiB RAM allocatable (sedangkan sisa 3,5 vCPU mencukupi).
  - _Rationale EN_: 3.5 vCPU ignores the 1.5 vCPU system/kube reservation, and actual remaining RAM is 18 GiB rather than 10 GiB.
  - _Rationale ID_: Angka 3,5 vCPU mengabaikan cadangan 1,5 vCPU sistem/kubelet, dan sisa RAM sebenarnya adalah 18 GiB.

- **Explanation (EN)**: Node Allocatable = Capacity − Reserved (14.5 vCPU, 58 GiB). Subtracting 5 Pods (12.5 vCPU, 40 GiB) leaves 2.0 vCPU and 18 GiB. The 6th Pod passes memory (12 <= 18 GiB) but triggers Insufficient cpu (3.0 > 2.0 vCPU).
- **Explanation (ID)**: Allocatable node adalah 14,5 vCPU dan 58 GiB. Setelah dikurangi 5 Pod (12,5 vCPU dan 40 GiB), tersisa 2,0 vCPU dan 18 GiB. Pod keenam lolos memori namun gagal karena Insufficient cpu (3,0 > 2,0 vCPU).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0045 — k8s_troubleshoot | L2 (Apply / situational_judgment)

- **EN Stem**: A GitHub Actions runner lost power mid-apply, leaving the remote Terraform state locked. Subsequent pipeline runs immediately abort with "Error acquiring the state lock" and print Lock Info ID a1b2c3d4-5678-90ab-cdef. How should the engineer clear the lock safely?
- **ID Stem**: Sebuah runner GitHub Actions mati mendadak di tengah proses apply sehingga meninggalkan remote state Terraform terkunci. Eksekusi pipeline berikutnya langsung gagal dengan "Error acquiring the state lock" beserta Lock Info ID a1b2c3d4-5678-90ab-cdef. Bagaimana insinyur membersihkan kunci ini secara aman?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — State Lock Recovery (force-unlock) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add -lock=false permanently to the CI pipeline terraform apply command. | **ID:** Tambahkan -lock=false secara permanen ke perintah terraform apply di pipeline CI.
  - _Rationale EN_: Disabling state locking permanently in CI exposes shared production infrastructure to simultaneous conflicting applies.
  - _Rationale ID_: Menonaktifkan penguncian state secara permanen di CI membuka risiko dua pipeline menulis state bersamaan.
- [   ] `opt_1`: **EN:** Delete terraform.tfstate from the remote S3 bucket and re-run terraform apply. | **ID:** Hapus terraform.tfstate dari bucket S3 remote lalu jalankan ulang terraform apply.
  - _Rationale EN_: Deleting the remote state file wipes Terraform tracking of all existing live production infrastructure.
  - _Rationale ID_: Menghapus berkas remote state menghilangkan pelacakan Terraform atas seluruh infrastruktur produksi yang sudah berjalan.
- [   ] `opt_2`: **EN:** Run terraform workspace delete default to purge lock metadata. | **ID:** Jalankan terraform workspace delete default untuk membersihkan metadata penguncian.
  - _Rationale EN_: The default workspace cannot be deleted in Terraform and workspace commands do not clear active state locks.
  - _Rationale ID_: Workspace default tidak dapat dihapus di Terraform dan perintah workspace tidak membersihkan kunci state aktif.
- [KEY] `opt_3`: **EN:** Confirm zero active runs, then run terraform force-unlock a1b2c3d4-5678-90ab-cdef. | **ID:** Pastikan tanpa proses aktif, lalu jalankan terraform force-unlock a1b2c3d4-5678-90ab-cdef.
  - _Rationale EN_: Correct: Verifying zero concurrent writers prevents split-brain corruption, and force-unlock with the exact Lock ID clears only the orphaned lock.
  - _Rationale ID_: Benar: Memastikan tidak ada penulis aktif mencegah kerusakan state, dan force-unlock memakai Lock ID tepat hanya melepas kunci yatim tersebut.

- **Explanation (EN)**: When a run crashes abnormally and leaves a stale lock, confirm no other Terraform operation is actually executing, then release the specific lock ID via terraform force-unlock <LOCK_ID>.
- **Explanation (ID)**: Saat eksekusi berhenti mendadak dan menyisakan kunci state, pastikan terlebih dulu tidak ada proses aktif lain lalu lepaskan kunci memakai terraform force-unlock <LOCK_ID>.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0046 — k8s_troubleshoot | L4 (Evaluate / analytical)

- **EN Stem**: An auditor sees that a Terraform module sets sensitive = true on its db_token output, masking the token in CI/CD stdout logs, yet a junior developer with S3 ReadOnlyAccess still downloaded the token in plaintext from the state bucket. Why did this happen and what fixes it in Terraform 1.12?
- **ID Stem**: Seorang auditor mendapati modul Terraform menyetel sensitive = true pada output db_token sehingga tersamar di log stdout CI/CD, namun pengembang junior dengan S3 ReadOnlyAccess tetap berhasil mengunduh token plaintext dari bucket state. Mengapa ini terjadi dan bagaimana memperbaikinya di Terraform 1.12?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — Sensitive Outputs & State Security | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** sensitive = true hides CLI logs; lock down S3/KMS IAM and use ephemeral/_wo secrets. | **ID:** sensitive = true menyamarkan CLI; batasi IAM S3/KMS dan pakai rahasia ephemeral/_wo.
  - _Rationale EN_: Correct: Output sensitive = true never encrypts state; securing backend S3+KMS IAM boundaries and using Terraform 1.12 ephemeral/write-only arguments prevents plaintext state exposure.
  - _Rationale ID_: Benar: sensitive = true tidak mengenkripsi state; pembatasan IAM bucket S3/KMS dan pemakaian fitur ephemeral/write-only Terraform 1.12 mencegah kebocoran rahasia di state.
- [   ] `opt_1`: **EN:** Upgrade the output to sensitive = "encrypted" inside outputs.tf so Terraform hashes the value in state. | **ID:** Ubah output menjadi sensitive = "encrypted" di outputs.tf agar Terraform meng-hash nilainya di state.
  - _Rationale EN_: The sensitive meta-argument accepts only a boolean (true/false) and never encrypts or hashes values inside state JSON.
  - _Rationale ID_: Argumen sensitive hanya menerima boolean (true/false) dan tidak pernah mengenkripsi atau meng-hash isi berkas JSON state.
- [   ] `opt_2`: **EN:** Run terraform output -json in CI to strip sensitive fields permanently from remote state. | **ID:** Jalankan terraform output -json di CI untuk menghapus field sensitif secara permanen dari remote state.
  - _Rationale EN_: terraform output -json reads state and prints all outputs—including sensitive values—without removing them from state.
  - _Rationale ID_: terraform output -json justru membaca state dan mencetak seluruh nilai output tanpa menghapusnya dari berkas state.
- [   ] `opt_3`: **EN:** Enable terraform state pull --redact inside the S3 bucket policy. | **ID:** Aktifkan terraform state pull --redact di dalam kebijakan bucket S3.
  - _Rationale EN_: Neither S3 bucket policies nor terraform state pull offer a --redact flag to scrub secrets from stored state JSON.
  - _Rationale ID_: Baik kebijakan bucket S3 maupun terraform state pull tidak memiliki flag --redact untuk menyaring rahasia dari berkas state.

- **Explanation (EN)**: Terraform sensitive = true suppresses terminal output display only while storing plaintext in state. Protect backends via strict S3/KMS IAM policies and adopt Terraform 1.12 ephemeral/write-only constructs for secrets.
- **Explanation (ID)**: sensitive = true di Terraform hanya menyamarkan output di terminal, sementara berkas state tetap menyimpan nilai asli kecuali diamankan dengan IAM S3/KMS ketat serta fitur ephemeral/write-only.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0047 — k8s_troubleshoot | L3 (Analyze / situational_judgment)

- **EN Stem**: After tightening VPC firewall rules between control-plane and worker subnets, kubectl get pods succeeds immediately, yet kubectl logs and kubectl exec hang and time out across all worker nodes. Which firewall rule was accidentally blocked?
- **ID Stem**: Setelah memperketat aturan firewall VPC antara subnet control-plane dan pekerja, kubectl get pods langsung berhasil, namun kubectl logs dan kubectl exec macet hingga timeout di seluruh node pekerja. Aturan firewall mana yang tidak sengaja terblokir?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Kubernetes Ports & Control-Plane to Kubelet Triage | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Inbound TCP port 30000-32767 from kube-scheduler to worker kube-proxy. | **ID:** Port TCP masuk 30000-32767 dari kube-scheduler ke kube-proxy pekerja.
  - _Rationale EN_: Ports 30000-32767 serve external NodePort services and are unrelated to kube-apiserver -> kubelet log/exec streaming.
  - _Rationale ID_: Port 30000-32767 dipakai untuk layanan eksternal NodePort dan tidak terkait dengan streaming log/exec kubelet.
- [KEY] `opt_1`: **EN:** Inbound TCP port 10250 on worker nodes from the kube-apiserver control-plane nodes. | **ID:** Port TCP masuk 10250 pada node pekerja dari node control-plane kube-apiserver.
  - _Rationale EN_: Correct: kube-apiserver proxies kubectl logs, exec, and port-forward requests by connecting to each worker kubelet API on TCP 10250.
  - _Rationale ID_: Benar: kube-apiserver meneruskan permintaan kubectl logs, exec, dan port-forward dengan menghubungi API kubelet pekerja di port TCP 10250.
- [   ] `opt_2`: **EN:** Inbound TCP port 2379 from worker nodes to the etcd cluster. | **ID:** Port TCP masuk 2379 dari node pekerja menuju klaster etcd.
  - _Rationale EN_: Worker nodes never connect to etcd on port 2379; only kube-apiserver communicates with etcd.
  - _Rationale ID_: Node pekerja tidak pernah menghubungi etcd pada port 2379; hanya kube-apiserver yang berkomunikasi ke etcd.
- [   ] `opt_3`: **EN:** Outbound UDP port 53 from the operator laptop to worker nodes. | **ID:** Port UDP keluar 53 dari laptop operator menuju node pekerja.
  - _Rationale EN_: kubectl communicates exclusively with kube-apiserver on 443/6443 and never dials worker nodes directly.
  - _Rationale ID_: kubectl hanya berbicara dengan kube-apiserver di port 443/6443 dan tidak menghubungi node pekerja secara langsung.

- **Explanation (EN)**: While kubectl get/apply reads state from etcd via kube-apiserver, kubectl logs, exec, and attach require kube-apiserver to reach worker node kubelets on TCP port 10250.
- **Explanation (ID)**: Meskipun kubectl get/apply membaca state lewat kube-apiserver, perintah kubectl logs, exec, dan attach menuntut kube-apiserver dapat menghubungi kubelet pekerja di port TCP 10250.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0048 — k8s_troubleshoot | L5 (Analyze / complex_case)

- **EN Stem**: On newly provisioned Ubuntu Linux worker nodes, CoreDNS Pods enter CrashLoopBackOff logging: "plugin/loop: Loop (127.0.0.1:53 -> :53) detected for zone ., see https://coredns.io/plugins/loop". Why is CoreDNS crashing and how do you fix it?
- **ID Stem**: Pada node pekerja Linux Ubuntu yang baru dibuat, Pod CoreDNS masuk CrashLoopBackOff dengan log: "plugin/loop: Loop (127.0.0.1:53 -> :53) detected for zone .". Mengapa CoreDNS mengalami crash dan bagaimana cara memperbaikinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Troubleshooting CoreDNS — Forwarding Loop & systemd-resolved | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remove the loop plugin from CoreDNS Corefile without changing upstream forwarding. | **ID:** Hapus plugin loop dari Corefile CoreDNS tanpa mengubah konfigurasi penerusan upstream.
  - _Rationale EN_: Removing the loop safety check lets CoreDNS forward packets to itself endlessly until CPU and file descriptors exhaust.
  - _Rationale ID_: Menghapus detektor loop hanya membiarkan CoreDNS meneruskan paket ke dirinya sendiri tanpa henti hingga CPU penuh.
- [   ] `opt_1`: **EN:** Switch kube-proxy to IPVS mode and restart containerd on the control plane. | **ID:** Ubah mode kube-proxy ke IPVS dan restart containerd di control plane.
  - _Rationale EN_: The forwarding loop occurs inside CoreDNS reading node loopback DNS config and is unaffected by kube-proxy mode.
  - _Rationale ID_: Loop penerusan berasal dari konfigurasi DNS loopback pada host dan tidak terpengaruh oleh mode kube-proxy.
- [KEY] `opt_2`: **EN:** Point kubelet --resolv-conf=/run/systemd/resolve/resolv.conf to skip 127.0.0.53. | **ID:** Arahkan kubelet --resolv-conf=/run/systemd/resolve/resolv.conf agar melewati 127.0.0.53.
  - _Rationale EN_: Correct: CoreDNS forwards to the Pod /etc/resolv.conf copied from the node; pointing kubelet resolvConf to systemd-resolved real upstream file breaks the loopback loop.
  - _Rationale ID_: Benar: CoreDNS meneruskan kueri ke /etc/resolv.conf milik host; mengarahkan resolvConf kubelet ke berkas upstream asli systemd-resolved memutus loop 127.0.0.x.
- [   ] `opt_3`: **EN:** Delete the kube-dns Service in kube-system so CoreDNS reads Pod IPs directly. | **ID:** Hapus Service kube-dns di kube-system agar CoreDNS membaca IP Pod secara langsung.
  - _Rationale EN_: Deleting the kube-dns Service breaks cluster DNS discovery for every Pod in the cluster.
  - _Rationale ID_: Menghapus Service kube-dns akan memutus seluruh resolusi DNS internal bagi semua Pod di klaster.

- **Explanation (EN)**: On systemd-resolved hosts where /etc/resolv.conf points to 127.0.0.53, CoreDNS inherits a loopback forwarder and triggers its loop detector. Pointing kubelet resolvConf to /run/systemd/resolve/resolv.conf (or real upstream DNS in Corefile) resolves the loop.
- **Explanation (ID)**: Pada host berbasis systemd-resolved dengan /etc/resolv.conf menunjuk 127.0.0.53, CoreDNS mendeteksi loop penerusan ke dirinya sendiri. Mengarahkan resolvConf kubelet ke /run/systemd/resolve/resolv.conf menghentikan loop tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0049 — k8s_troubleshoot | L3 (Analyze / situational_judgment)

- **EN Stem**: An engineer defines two aws_security_group resources: app_sg has an inline egress rule referencing db_sg.id, and db_sg has an inline ingress rule referencing app_sg.id. Running terraform plan aborts with "Error: Cycle: aws_security_group.app_sg, aws_security_group.db_sg". How do you fix this cleanly?
- **ID Stem**: Seorang insinyur mendefinisikan dua resource aws_security_group: app_sg memiliki blok egress inline yang merujuk db_sg.id, dan db_sg memiliki blok ingress inline yang merujuk app_sg.id. Menjalankan terraform plan gagal dengan "Error: Cycle: aws_security_group.app_sg, aws_security_group.db_sg". Bagaimana memperbaikinya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Terraform 1.12 — Resolving Dependency Graph Cycles | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add depends_on = [aws_security_group.app_sg] inside db_sg to pick a creation order. | **ID:** Tambahkan depends_on = [aws_security_group.app_sg] di dalam db_sg untuk menentukan urutan pembuatan.
  - _Rationale EN_: Adding explicit depends_on reinforces the mutual cycle rather than breaking the attribute reference inside app_sg.
  - _Rationale ID_: Menambah depends_on justru memperkuat ketergantungan melingkar selama app_sg masih merujuk db_sg.id.
- [   ] `opt_1`: **EN:** Set create_before_destroy = true on both security groups to resolve the graph. | **ID:** Atur create_before_destroy = true pada kedua security group untuk mengurai grafik.
  - _Rationale EN_: create_before_destroy changes replacement order and cannot resolve a static DAG creation cycle.
  - _Rationale ID_: create_before_destroy hanya mengatur urutan penggantian dan tidak menghilangkan siklus ketergantungan graf DAG.
- [   ] `opt_2`: **EN:** Run terraform apply -parallelism=1 so Terraform evaluates HCL blocks sequentially. | **ID:** Jalankan terraform apply -parallelism=1 agar Terraform mengevaluasi blok HCL secara berurutan.
  - _Rationale EN_: Terraform builds and validates the acyclic dependency graph during plan regardless of parallelism concurrency.
  - _Rationale ID_: Terraform membangun dan memvalidasi grafik asiklik sejak tahap plan tanpa bergantung pada tingkat paralelisme.
- [KEY] `opt_3`: **EN:** Extract inline rules into standalone aws_vpc_security_group_ingress_rule resources. | **ID:** Pisahkan aturan inline ke resource terpisah aws_vpc_security_group_ingress_rule.
  - _Rationale EN_: Correct: Both empty security groups are created first in parallel, and standalone rule resources depend on both IDs cleanly in an acyclic DAG.
  - _Rationale ID_: Benar: Kedua security group kosong dibuat terlebih dahulu, lalu resource aturan terpisah bergantung pada keduanya tanpa membentuk siklus.

- **Explanation (EN)**: Terraform requires a Directed Acyclic Graph (DAG). Extracting inline mutual security group references into separate aws_vpc_security_group_ingress_rule / egress_rule resources eliminates the circular dependency.
- **Explanation (ID)**: Terraform mensyaratkan Directed Acyclic Graph (DAG). Memisahkan aturan yang saling merujuk ke resource aws_vpc_security_group_ingress_rule / egress_rule memecah siklus ketergantungan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## K8S-TERRAFORM-DEVOPS-0050 — k8s_troubleshoot | L2 (Apply / situational_judgment)

- **EN Stem**: A newly deployed HorizontalPodAutoscaler reports TARGETS: <unknown>/70% in kubectl get hpa and never scales out under load. Running kubectl top pods succeeds and prints live CPU usage for the target Pods. Why does HPA still display <unknown>?
- **ID Stem**: HorizontalPodAutoscaler yang baru dideploy menampilkan TARGETS: <unknown>/70% pada kubectl get hpa dan tidak pernah melakukan scale out saat beban tinggi. Perintah kubectl top pods berhasil mencetak pemakaian CPU langsung pada Pod target. Mengapa HPA tetap menampilkan <unknown>?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-CNCF-CKA-TF` — Kubernetes Official Documentation (CNCF CKA Curriculum) & HashiCorp Terraform Associate (004 — Terraform 1.12) (Section: Troubleshooting HPA — Metrics Server & CPU Requests | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** The target Deployment Pod containers omit resources.requests.cpu. | **ID:** Kontainer Pod pada Deployment target tidak mendefinisikan resources.requests.cpu.
  - _Rationale EN_: Correct: Since kubectl top pods works, metrics-server is healthy; HPA needs resources.requests.cpu on every container as the percentage denominator.
  - _Rationale ID_: Benar: Karena kubectl top pods berfungsi, metrics-server sehat; HPA membutuhkan resources.requests.cpu pada setiap kontainer sebagai penyebut persentase.
- [   ] `opt_1`: **EN:** metrics-server is missing from kube-system and failed to register metrics.k8s.io. | **ID:** metrics-server hilang dari kube-system dan gagal mendaftarkan API metrics.k8s.io.
  - _Rationale EN_: If metrics-server were missing or broken, kubectl top pods would also fail with Metrics API not available.
  - _Rationale ID_: Jika metrics-server bermasalah, perintah kubectl top pods juga akan gagal dan tidak menampilkan pemakaian CPU.
- [   ] `opt_2`: **EN:** The Pod containers omit resources.limits.cpu while defining requests. | **ID:** Kontainer Pod tidak mendefinisikan resources.limits.cpu meskipun sudah memiliki requests.
  - _Rationale EN_: HPA percentage utilization divides current usage by requests.cpu, not limits.cpu.
  - _Rationale ID_: Perhitungan persentase HPA membagi pemakaian aktual dengan requests.cpu, bukan limits.cpu.
- [   ] `opt_3`: **EN:** The HPA minReplicas matches the Deployment current spec.replicas. | **ID:** Nilai minReplicas pada HPA sama dengan spec.replicas Deployment saat ini.
  - _Rationale EN_: Matching minReplicas still displays computed percentage targets rather than <unknown>.
  - _Rationale ID_: Kesamaan nilai minReplicas tetap menampilkan angka persentase metrik dan bukan status <unknown>.

- **Explanation (EN)**: HPA percentage utilization divides live Pod usage from metrics-server by container resources.requests.cpu. When kubectl top works yet HPA shows <unknown>, at least one container lacks requests.cpu.
- **Explanation (ID)**: HPA menghitung persentase dengan membagi pemakaian CPU dari metrics-server dengan resources.requests.cpu kontainer. Jika kubectl top berhasil namun HPA menampilkan <unknown>, kontainer belum memiliki requests.cpu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

