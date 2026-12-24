# SME Offline Review Sheet — KANBAN-PRO-PK1 (v1.1.0)

- **Generated**: `2026-12-23T23:56:30.496Z`
- **Package Version**: `v1.1.0`
- **Package SHA-256**: `b7c153d3923244a9e335adffae3b721e5451bfb7cc04b5f91d9a02dffd057400`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## KANBAN-PRO-PK1-0001 — pk_principles | L1 (Understand / conceptual)

- **EN Stem**: An engineering director at a healthcare IT company notices QA analysts occasionally have idle hours while waiting for test environments, so she mandates assigning extra side tasks to keep every person 100% busy. According to The Kanban Guide, why does this undermine value delivery?
- **ID Stem**: Seorang direktur rekayasa di perusahaan TI kesehatan melihat analis QA sesekali memiliki waktu luang sambil menunggu lingkungan uji, sehingga ia mewajibkan pemberian tugas sampingan agar setiap orang sibuk 100%. Menurut The Kanban Guide, mengapa langkah ini justru melemahkan pengiriman nilai?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Why Use Kanban? — Optimizing Value by Optimizing Flow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Idle capacity eliminates Little’s Law assumptions and makes Cycle Time metrics unmeasurable. | **ID:** Kapasitas luang menghapus asumsi Hukum Little dan membuat Cycle Time tidak dapat diukur.
  - _Rationale EN_: Buffer capacity stabilizes flow and improves Cycle Time; it does not invalidate flow measurements.
  - _Rationale ID_: Kapasitas penyangga justru menstabilkan aliran dan memperbaiki Cycle Time tanpa merusak pengukuran.
- [KEY] `opt_1`: **EN:** Kanban optimizes value by optimizing flow rather than keeping workers maximally occupied. | **ID:** Kanban mengoptimalkan nilai lewat kelancaran aliran kerja, bukan kesibukan penuh individu.
  - _Rationale EN_: Correct: The Kanban Guide states that optimizing value requires optimizing the flow of value, not maximizing resource utilization.
  - _Rationale ID_: Benar: The Kanban Guide menegaskan bahwa optimalisasi nilai dicapai melalui kelancaran aliran, bukan utilisasi individu 100%.
- [   ] `opt_2`: **EN:** Adding side tasks violates Kanban rules because Kanban strictly forbids cross-training. | **ID:** Menambah tugas sampingan melanggar aturan Kanban karena pelatihan lintas peran dilarang.
  - _Rationale EN_: Kanban encourages cross-functional collaboration to finish work; the issue is creating extra WIP and queues.
  - _Rationale ID_: Kanban justru mendorong kolaborasi lintas fungsi untuk menuntaskan item; masalahnya adalah penambahan WIP dan antrean.
- [   ] `opt_3`: **EN:** QA analysts must only pull tasks from a separate backlog owned by infrastructure. | **ID:** Analis QA hanya boleh menarik tugas dari backlog terpisah milik tim infrastruktur.
  - _Rationale EN_: Kanban does not prescribe separate backlogs per specialty; it manages flow across a shared workflow.
  - _Rationale ID_: Kanban tidak mewajibkan backlog terpisah per spesialisasi, melainkan mengelola aliran pada satu sistem kerja.

- **Explanation (EN)**: Per The Kanban Guide (ProKanban.org), Kanban is a strategy for optimizing the flow of value through a process that uses a visual, pull-based system. Keeping every worker 100% busy increases WIP, triggers context switching, and lengthens wait queues.
- **Explanation (ID)**: Menurut The Kanban Guide (ProKanban.org), Kanban mengoptimalkan nilai melalui kelancaran aliran kerja berbasis tarikan visual. Memaksakan kesibukan 100% justru memperbesar WIP dan memperlambat waktu siklus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0002 — pk_principles | L1 (Understand / conceptual)

- **EN Stem**: During an agility review at a Jakarta fintech platform, a squad states it already practices Kanban because every task sits on a Jira board with To Do, Doing, and Done columns. Which combination captures the three core practices required by The Kanban Guide?
- **ID Stem**: Dalam tinjauan ketangkasan di platform fintech Jakarta, sebuah skuad menyatakan sudah menerapkan Kanban karena semua tiket berada di papan Jira berisi kolom To Do, Doing, dan Done. Kombinasi mana yang mencakup tiga praktik inti menurut The Kanban Guide?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Kanban Practices | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Eliminating all meetings, removing estimation entirely, and routing work via FIFO queues. | **ID:** Menghapus seluruh rapat, meniadakan peramalan, dan menyalurkan kerja lewat antrean FIFO.
  - _Rationale EN_: Kanban uses feedback loops and probabilistic forecasting rather than banning meetings or forecasting.
  - _Rationale ID_: Kanban tetap menggunakan umpan balik berkala dan peramalan probabilistik, bukan melarang rapat.
- [   ] `opt_1`: **EN:** Separating specialist columns, setting individual quotas, and enforcing zero-defect gates. | **ID:** Memisahkan kolom spesialis, menetapkan kuota individu, dan memberlakukan gerbang bebas cacat.
  - _Rationale EN_: Individual quotas fragment flow and oppose whole-system workflow management.
  - _Rationale ID_: Kuota individu memecah aliran dan bertentangan dengan pengelolaan sistem alur kerja secara utuh.
- [KEY] `opt_2`: **EN:** Defining and visualizing a workflow, actively managing items inside it, and continuously improving it. | **ID:** Mendefinisikan dan memvisualisasikan alur kerja, mengelola item aktif, serta memperbaikinya.
  - _Rationale EN_: Correct: The Kanban Guide specifies those exact three interrelated practices as the core of Kanban.
  - _Rationale ID_: Benar: The Kanban Guide menetapkan ketiga praktik yang saling terkait tersebut sebagai inti Kanban.
- [   ] `opt_3`: **EN:** Assigning story points, running daily standups, and locking biweekly Sprint commitments. | **ID:** Memberi story point, menggelar standup harian, dan mengunci komitmen Sprint dua mingguan.
  - _Rationale EN_: Story points and Sprint commitments are not Kanban practices; Kanban relies on flow visualization and active WIP control.
  - _Rationale ID_: Story point dan komitmen Sprint bukan praktik inti Kanban yang bertumpu pada visualisasi dan kendali WIP.

- **Explanation (EN)**: The Kanban Guide defines Kanban through three practices working together: (1) Defining and visualizing a workflow, (2) Actively managing items in a workflow, and (3) Improving a workflow.
- **Explanation (ID)**: The Kanban Guide mendefinisikan Kanban melalui tiga praktik yang saling terhubung: mendefinisikan dan memvisualisasikan alur kerja, mengelola item di dalam alur secara aktif, serta meningkatkan alur kerja.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0003 — pk_principles | L2 (Apply / situational_judgment)

- **EN Stem**: Whenever enterprise clients escalate issues at a SaaS support engineering group, account managers assign tickets straight into engineers’ "In Progress" queue regardless of current workload. What change best establishes a pull system?
- **ID Stem**: Setiap kali klien korporat mengajukan eskalasi di tim rekayasa dukungan SaaS, manajer akun langsung memasukkan tiket ke antrean "In Progress" insinyur tanpa melihat beban berjalan. Perubahan apa yang paling tepat membentuk sistem tarik (pull)?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Actively Managing Items in a Workflow — Controlling WIP | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Auto-assign incoming escalations round-robin so every engineer receives equal daily ticket counts. | **ID:** Membagi eskalasi masuk secara bergiliran otomatis agar setiap insinyur mendapat jumlah tiket sama.
  - _Rationale EN_: Round-robin auto-assignment is still a push mechanism that ignores downstream congestion and WIP caps.
  - _Rationale ID_: Penugasan otomatis bergiliran tetap merupakan mekanisme dorong (push) yang mengabaikan kepadatan hilir.
- [   ] `opt_1`: **EN:** Add a second "Urgent In Progress" column with unlimited capacity for account manager tickets. | **ID:** Menambah kolom kedua "Urgent In Progress" berkapasitas tak terbatas khusus tiket manajer akun.
  - _Rationale EN_: An unlimited parallel lane bypasses WIP control and increases multitasking delays across the team.
  - _Rationale ID_: Jalur paralel tanpa batas meniadakan kendali WIP dan memperburuk perpindahan konteks tim.
- [   ] `opt_2`: **EN:** Ask engineers to estimate hours on every incoming escalation before account managers assign them. | **ID:** Meminta insinyur mengestimasi jam pada tiap eskalasi masuk sebelum manajer akun menugaskannya.
  - _Rationale EN_: Upfront hour estimation does not stop upstream push or limit active Work in Progress.
  - _Rationale ID_: Estimasi jam di muka tidak menghentikan dorongan hulu maupun membatasi jumlah WIP aktif.
- [KEY] `opt_3`: **EN:** Require downstream engineers to pull work from an ordered Ready column only when WIP limits allow. | **ID:** Mewajibkan insinyur hilir menarik dari kolom Ready terurut hanya saat kapasitas WIP tersedia.
  - _Rationale EN_: Correct: Pull occurs when downstream capacity becomes available and respects explicit WIP limits.
  - _Rationale ID_: Benar: Sistem tarik berjalan ketika kapasitas hilir tersedia dan menghormati batas WIP eksplisit.

- **Explanation (EN)**: A pull system prevents overload by allowing workers to start new items only when downstream capacity frees up under agreed WIP limits, turning priority discussions into ordering inside the input queue.
- **Explanation (ID)**: Sistem tarik mencegah kelebihan beban dengan mengizinkan tim menarik item baru hanya ketika ada ruang dalam batas WIP yang disepakati.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0004 — pk_principles | L3 (Analyze / analytical)

- **EN Stem**: To satisfy five business units simultaneously, an e-commerce logistics squad allows 24 features in progress across 6 engineers. Over two months, average Cycle Time doubles from 7 days to 14 days while weekly Throughput stays unchanged. What explains this outcome?
- **ID Stem**: Demi memuaskan lima unit bisnis sekaligus, sebuah skuad logistik e-commerce mengizinkan 24 fitur berjalan bersamaan bagi 6 insinyur. Dalam dua bulan, rata-rata Cycle Time berlipat ganda dari 7 hari menjadi 14 hari sementara Throughput mingguan tetap sama. Apa penjelasan paling tepat atas fenomena ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Controlling Work in Progress (WIP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Higher WIP at constant Throughput lengthens Cycle Time and adds context-switching delays. | **ID:** WIP tinggi dengan Throughput tetap memanjangkan Cycle Time dan alih fokus.
  - _Rationale EN_: Correct: By Little’s Law, doubling average WIP at constant Throughput doubles average Cycle Time.
  - _Rationale ID_: Benar: Sesuai Hukum Little, penggandaan WIP pada Throughput yang tetap menggandakan rata-rata Cycle Time.
- [   ] `opt_1`: **EN:** Throughput stayed flat because engineers stopped logging minor bug fixes. | **ID:** Throughput mendatar karena pengembang berhenti mencatat semua perbaikan bug kecil di papan kerja.
  - _Rationale EN_: Even with full logging, expanding WIP beyond capacity increases queueing time rather than delivery rate.
  - _Rationale ID_: Sekalipun pencatatan lengkap, memperbesar WIP melampaui kapasitas hanya menambah waktu tunggu.
- [   ] `opt_2`: **EN:** Cycle Time doubled because Kanban boards fail whenever concurrent active tickets exceed ten. | **ID:** Cycle Time berlipat karena papan Kanban gagal saat tiket aktif bersamaan melebihi sepuluh kartu.
  - _Rationale EN_: The board tooling is not the constraint; unconstrained multitasking and waiting queues are.
  - _Rationale ID_: Keterbatasan bukan pada papan alatnya, melainkan pada penumpukan pekerjaan paralel dan antrean.
- [   ] `opt_3`: **EN:** Five business units require five isolated boards so Cycle Time averages stay cleanly separated. | **ID:** Lima unit bisnis membutuhkan lima papan terpisah agar rata-rata Cycle Time tidak saling tercampur.
  - _Rationale EN_: Splitting boards hides shared capacity contention rather than limiting total active WIP.
  - _Rationale ID_: Memecah papan justru menyembunyikan perebutan kapasitas tim yang sama tanpa menurunkan WIP.

- **Explanation (EN)**: Under Little’s Law (Avg Cycle Time = Avg WIP / Avg Throughput), doubling active WIP while Throughput remains flat directly doubles average Cycle Time and compounds context-switching defects.
- **Explanation (ID)**: Berdasarkan Hukum Little (Avg Cycle Time = Avg WIP / Avg Throughput), menaikkan WIP dua kali lipat saat Throughput tetap akan menggandakan rata-rata Cycle Time.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0005 — pk_principles | L2 (Apply / situational_judgment)

- **EN Stem**: At an insurance claims engineering team whose 85th-percentile SLE is 10 days, a developer finishes coding Ticket #402 and spots a clean capacity slot in "In Progress". Meanwhile, Ticket #389 has sat in "Code Review" for 9 days. What should the developer do first?
- **ID Stem**: Di tim rekayasa klaim asuransi dengan SLE persentil ke-85 sebesar 10 hari, seorang pengembang menuntaskan kode Tiket #402 dan melihat slot kosong di "In Progress". Di sisi lain, Tiket #389 sudah tertahan di "Code Review" selama 9 hari. Langkah apa yang sebaiknya diambil terlebih dahulu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Actively Managing Items in a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Raise the Code Review WIP limit by one so stalled reviews stop blocking upstream coding. | **ID:** Menaikkan batas WIP Code Review sebanyak satu agar ulasan macet tidak menghambat pengkodean.
  - _Rationale EN_: Raising the limit masks the review bottleneck and lets even more unreviewed work accumulate.
  - _Rationale ID_: Menaikkan batas justru memperparah penumpukan di Code Review dan memperlambat penyelesaian.
- [KEY] `opt_1`: **EN:** Collaborate to unblock and finish Ticket #389 before pulling new work from Ready. | **ID:** Berkolaborasi menuntaskan dan membebaskan Tiket #389 sebelum menarik pekerjaan baru dari Ready.
  - _Rationale EN_: Correct: Active WIP management prioritizes moving aging items past bottlenecks rather than starting fresh work.
  - _Rationale ID_: Benar: Pengelolaan WIP aktif memprioritaskan penyelesaian item yang menua sebelum memulai item baru.
- [   ] `opt_2`: **EN:** Pull a one-day defect from Ready so "In Progress" stays utilized. | **ID:** Menarik cacat kecil berdurasi satu hari dari Ready agar kolom "In Progress" tetap terpakai penuh.
  - _Rationale EN_: Pulling new work increases system congestion while an item near SLE breach continues aging.
  - _Rationale ID_: Menarik item baru menambah kepadatan sistem sementara item yang hampir melewati SLE terus menua.
- [   ] `opt_3`: **EN:** Reset Ticket #389’s age counter so its review delay does not skew this week’s SLE. | **ID:** Mengatur ulang penghitung usia Tiket #389 agar keterlambatan ulasan tidak merusak SLE minggu ini.
  - _Rationale EN_: Resetting Work Item Age destroys empirical transparency and hides downstream bottlenecks.
  - _Rationale ID_: Mengatur ulang usia item merusak transparansi empiris dan menutupi hambatan di tahap ulasan.

- **Explanation (EN)**: The Kanban Guide emphasizes actively managing items in progress so items do not age unnecessarily. Helping move aged Ticket #389 across the finish line preserves SLE predictability.
- **Explanation (ID)**: The Kanban Guide menekankan pengelolaan aktif item yang sedang berjalan agar tidak menua berlebihan; membantu menuntaskan Tiket #389 menjaga kepatuhan terhadap SLE.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0006 — pk_principles | L3 (Analyze / analytical)

- **EN Stem**: A telecom provisioning team sees WIP grow steadily from 10 to 42 items over a quarter because incoming requests arrive twice as fast as completions, and 8 old requests were cancelled mid-stream. Why will Little’s Law yield misleading Cycle Time predictions here?
- **ID Stem**: Tim provisi telekomunikasi melihat WIP naik terus dari 10 ke 42 item dalam satu kuartal karena permintaan masuk dua kali lebih cepat daripada penyelesaian, dan 8 permintaan lama dibatalkan di tengah jalan. Mengapa Hukum Little akan menghasilkan prediksi Cycle Time yang menyesatkan di sini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Little’s Law | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cancellations invalidate the board unless Throughput is measured solely in hours. | **ID:** Pembatalan membatalkan papan kecuali Throughput diukur semata-mata dalam satuan jam.
  - _Rationale EN_: Throughput counts finished items per unit time; hours are not required, though units must stay consistent.
  - _Rationale ID_: Throughput dihitung sebagai jumlah item selesai per waktu; satuan jam tidak diwajibkan.
- [   ] `opt_1`: **EN:** Quarter-long windows are too long because Little’s Law applies exclusively within single weeks. | **ID:** Rentang satu kuartal terlalu panjang karena Hukum Little hanya berlaku dalam satu minggu.
  - _Rationale EN_: Little’s Law holds over any chosen time interval where flow stability assumptions remain valid.
  - _Rationale ID_: Hukum Little berlaku pada interval waktu apa pun selama kondisi keseimbangan aliran terjaga.
- [KEY] `opt_2`: **EN:** Arrival and departure rates are unbalanced and cancelled items exit without finishing. | **ID:** Laju kedatangan dan penyelesaian tidak seimbang serta item batal keluar tanpa selesai.
  - _Rationale EN_: Correct: Little’s Law assumes average arrival rate equals departure rate, finite WIP, and started items completing.
  - _Rationale ID_: Benar: Hukum Little mensyaratkan keseimbangan laju masuk-keluar, WIP stabil, dan item yang dimulai dituntaskan.
- [   ] `opt_3`: **EN:** Little’s Law only functions when every work item has identical story-point complexity. | **ID:** Hukum Little hanya berlaku jika setiap item kerja memiliki kompleksitas story point yang identik.
  - _Rationale EN_: Little’s Law holds across heterogeneous item sizes as long as flow stability assumptions are met.
  - _Rationale ID_: Hukum Little tetap berlaku untuk ukuran item beragam asalkan asumsi keseimbangan aliran terpenuhi.

- **Explanation (EN)**: Little’s Law relies on key flow assumptions: average arrival rate equals average departure rate over the interval, all started items eventually finish, WIP remains roughly stable (no unbounded growth), and units are consistent.
- **Explanation (ID)**: Hukum Little bergantung pada asumsi kesetimbangan laju kedatangan dan penyelesaian, kestabilan WIP tanpa pertumbuhan tak terkendali, serta keseragaman satuan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0007 — pk_principles | L1 (Understand / conceptual)

- **EN Stem**: After a manufacturing ERP support team cuts contractor buffer hours so staff utilization rises from 80% to 98%, ticket waiting times triple even though engineers work faster. What flow principle accounts for this?
- **ID Stem**: Setelah tim dukungan ERP manufaktur memangkas jam penyangga kontraktor sehingga utilisasi staf naik dari 80% ke 98%, waktu tunggu tiket berlipat tiga meski insinyur bekerja lebih cepat. Prinsip aliran apa yang menjelaskan hal ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Why Use Kanban? — Optimizing Flow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Contractors always process tickets twice as rapidly as full-time ERP analysts. | **ID:** Kontraktor selalu memproses tiket dua kali lebih cepat daripada analis ERP tetap.
  - _Rationale EN_: The bottleneck stems from missing slack capacity under variability, not contractor speed.
  - _Rationale ID_: Hambatan muncul karena hilangnya ruang penyangga di tengah variabilitas, bukan kecepatan kontraktor.
- [   ] `opt_1`: **EN:** Kanban requires at least 40% unplanned slack every week for retrospective documentation. | **ID:** Kanban mewajibkan minimal 40% waktu luang tak terencana tiap minggu untuk dokumentasi retrospektif.
  - _Rationale EN_: The Kanban Guide prescribes no fixed slack percentage; teams calibrate WIP to absorb variability.
  - _Rationale ID_: The Kanban Guide tidak menetapkan persentase waktu luang baku seperti 40%.
- [   ] `opt_2`: **EN:** High utilization forces FIFO queues to convert automatically into Expedite lanes. | **ID:** Utilisasi tinggi memaksa antrean FIFO berubah otomatis menjadi jalur Expedite.
  - _Rationale EN_: Queue behavior degrades due to lack of slack, not automatic class-of-service conversion.
  - _Rationale ID_: Penurunan kinerja terjadi akibat ketiadaan ruang penyangga, bukan perubahan kelas layanan otomatis.
- [KEY] `opt_3`: **EN:** Variability causes queues to expand steeply as system utilization approaches 100%. | **ID:** Variabilitas membuat antrean membengkak tajam saat utilisasi sistem mendekati 100%.
  - _Rationale EN_: Correct: Queueing theory shows wait times rise nonlinearly near full utilization whenever arrival or service times vary.
  - _Rationale ID_: Benar: Teori antrean menunjukkan waktu tunggu melonjak nonlinier mendekati utilisasi penuh saat ada variabilitas.

- **Explanation (EN)**: When work arrival and effort sizes vary, operating near 100% utilization eliminates slack needed to absorb spikes, causing queues and Cycle Times to climb exponentially.
- **Explanation (ID)**: Ketika kedatangan dan ukuran pekerjaan bervariasi, utilisasi mendekati 100% menghilangkan penyangga penyerap lonjakan sehingga antrean dan Cycle Time melonjak drastis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0008 — pk_principles | L1 (Understand / conceptual)

- **EN Stem**: A corporate legal operations unit wants better contract review flow, yet delays adopting Kanban because managers fear creating new job titles like "Flow Master" and dismantling paralegal reporting lines. How does The Kanban Guide address roles?
- **ID Stem**: Unit operasional hukum perusahaan ingin memperbaiki alur ulasan kontrak, namun menunda adopsi Kanban karena manajer khawatir harus membuat jabatan baru seperti "Flow Master" dan membubarkan struktur paralegal. Bagaimana The Kanban Guide mengatur soal peran?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Definition of Kanban | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Kanban defines no mandatory roles and overlays smoothly onto existing team structures. | **ID:** Kanban tidak menetapkan peran wajib dan dapat diterapkan langsung di atas struktur tim yang ada.
  - _Rationale EN_: Correct: Kanban adds flow practices and explicit policies without requiring title changes or reorganizations.
  - _Rationale ID_: Benar: Kanban menambahkan praktik aliran dan kebijakan eksplisit tanpa mewajibkan perubahan jabatan.
- [   ] `opt_1`: **EN:** Every Kanban team must appoint a Flow Master and Replenishment Owner. | **ID:** Setiap sistem Kanban wajib menunjuk Flow Master tersertifikasi dan Replenishment Owner khusus.
  - _Rationale EN_: No such mandatory titles exist in The Kanban Guide.
  - _Rationale ID_: Jabatan wajib semacam itu tidak ada di dalam The Kanban Guide.
- [   ] `opt_2`: **EN:** Paralegals and attorneys must merge into identical generalists before setting WIP limits. | **ID:** Paralegal dan pengacara wajib melebur menjadi generalis identik sebelum menetapkan batas WIP.
  - _Rationale EN_: Cross-team collaboration helps finish work, but specialized legal roles can remain intact.
  - _Rationale ID_: Kolaborasi membantu penyelesaian alur kerja tanpa menghapus spesialisasi hukum yang sah.
- [   ] `opt_3`: **EN:** Kanban only applies to software delivery teams and excludes non-engineering workflows. | **ID:** Kanban hanya berlaku untuk tim pengembangan perangkat lunak dan mengecualikan alur non-rekayasa.
  - _Rationale EN_: Kanban works across knowledge work workflows including legal, HR, marketing, and operations.
  - _Rationale ID_: Kanban berlaku untuk berbagai alur kerja pengetahuan termasuk hukum, SDM, dan operasional.

- **Explanation (EN)**: The Kanban Guide intentionally avoids prescribing roles or meetings by rigid title; teams retain their organizational structures while adopting visualization, active WIP control, and flow improvement.
- **Explanation (ID)**: The Kanban Guide sengaja tidak memaksakan peran atau jabatan baru; tim tetap mempertahankan struktur yang ada sambil menerapkan visualisasi, kendali WIP, dan perbaikan aliran.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0009 — pk_principles | L2 (Apply / situational_judgment)

- **EN Stem**: Every month, a digital banking squad holds a workflow review where members debate board tweaks using personal anecdotes, leaving Cycle Time unchanged for six months. How should they align their feedback loop with The Kanban Guide?
- **ID Stem**: Setiap bulan, sebuah skuad perbankan digital menggelar tinjauan alur kerja yang hanya membahas penyesuaian papan berbekal opini pribadi, sehingga Cycle Time tak berubah selama enam bulan. Bagaimana cara menyelaraskan umpan balik mereka dengan The Kanban Guide?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Improving a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Freeze all board columns and WIP limits for twelve months so historical baselines never shift. | **ID:** Bekukan seluruh kolom papan dan batas WIP selama dua belas bulan agar baseline historis tidak bergeser.
  - _Rationale EN_: Freezing policies blocks the third Kanban practice: improving the workflow.
  - _Rationale ID_: Membekukan kebijakan menghalangi praktik ketiga Kanban yaitu peningkatan alur kerja.
- [KEY] `opt_1`: **EN:** Inspect flow metrics and workflow policies regularly to design targeted improvement experiments. | **ID:** Tinjau metrik aliran dan kebijakan alur kerja secara berkala untuk menguji eksperimen perbaikan.
  - _Rationale EN_: Correct: The Kanban Guide pairs explicit workflow policies with empirical flow metrics to guide continuous improvement.
  - _Rationale ID_: Benar: The Kanban Guide memadukan kebijakan eksplisit dengan metrik aliran empiris untuk mendorong perbaikan.
- [   ] `opt_2`: **EN:** Cancel monthly reviews and let leads tweak WIP limits individually. | **ID:** Batalkan tinjauan bulanan sepenuhnya dan biarkan pemimpin individu mengubah batas WIP sesuka hati.
  - _Rationale EN_: Eliminating shared feedback loops destroys collective ownership of workflow improvement.
  - _Rationale ID_: Menghapus siklus umpan balik bersama menghilangkan kepemilikan kolektif atas perbaikan alur.
- [   ] `opt_3`: **EN:** Replace flow reviews with individual utilization scorecards comparing tickets closed per developer. | **ID:** Ganti tinjauan aliran dengan kartu skor utilisasi individu yang membandingkan jumlah tiket per pengembang.
  - _Rationale EN_: Individual ticket quotas drive local optimization and gaming rather than system flow.
  - _Rationale ID_: Kuota tiket individu memicu optimalisasi lokal dan manipulasi ukuran tiket alih-alih kelancaran sistem.

- **Explanation (EN)**: Improving a workflow requires disciplined feedback cadences grounded in empirical metrics (WIP, Cycle Time, Throughput, Work Item Age) to evaluate policy changes objectively.
- **Explanation (ID)**: Peningkatan alur kerja membutuhkan siklus umpan balik berbasis metrik empiris (WIP, Cycle Time, Throughput, Work Item Age) guna mengevaluasi perubahan kebijakan secara objektif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0010 — pk_principles | L3 (Analyze / situational_judgment)

- **EN Stem**: An EdTech Scrum Team consistently completes 80% of its Sprint Backlog items on the final day of each two-week Sprint, creating late testing rushes. How does The Kanban Guide for Scrum Teams recommend improving flow without abandoning Scrum?
- **ID Stem**: Sebuah Tim Scrum EdTech selalu menyelesaikan 80% item Sprint Backlog di hari terakhir tiap Sprint dua mingguan, memicu kepanikan uji di akhir. Bagaimana The Kanban Guide for Scrum Teams menyarankan perbaikan aliran tanpa meninggalkan Scrum?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Kanban Theory & Scrum with Kanban | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Require Developers to split every Sprint into separate Week-1 Coding and Week-2 Testing phases. | **ID:** Wajibkan Developers membagi tiap Sprint menjadi fase Pengkodean Minggu-1 dan Pengujian Minggu-2.
  - _Rationale EN_: Mini-waterfall phases worsen end-of-Sprint batching instead of enabling continuous flow.
  - _Rationale ID_: Fase mini-waterfall justru memperburuk penumpukan akhir Sprint ketimbang aliran berkelanjutan.
- [   ] `opt_1`: **EN:** Double Sprint capacity forecasts using Story Points so QA buffers expand automatically. | **ID:** Gandakan perkiraan kapasitas berbasis Story Point agar penyangga waktu QA melebar otomatis.
  - _Rationale EN_: Story Point padding fails to limit concurrent WIP or surface aging items mid-Sprint.
  - _Rationale ID_: Menambah cadangan Story Point tidak membatasi WIP berjalan maupun mendeteksi item yang menua.
- [KEY] `opt_2`: **EN:** Add explicit workflow policies, column WIP limits, and Daily Scrum Work Item Age checks. | **ID:** Terapkan kebijakan alur eksplisit, batas WIP kolom, serta pemeriksaan Work Item Age di Daily Scrum.
  - _Rationale EN_: Correct: Adding Kanban flow practices and Work Item Age inside Scrum Events smooths delivery across the Sprint.
  - _Rationale ID_: Benar: Menambahkan batas WIP dan pantauan Work Item Age pada acara Scrum meratakan aliran sepanjang Sprint.
- [   ] `opt_3`: **EN:** Eliminate Sprints, Sprint Goals, and Sprint Reviews because Scrum Events contradict Kanban flow. | **ID:** Hapus Sprint, Sprint Goal, dan Sprint Review karena acara Scrum bertentangan dengan aliran Kanban.
  - _Rationale EN_: Scrum with Kanban preserves all Scrum Events, Accountabilities, and Artifacts while enhancing flow.
  - _Rationale ID_: Scrum dengan Kanban mempertahankan seluruh elemen Scrum sembari memperkuat transparansi aliran.

- **Explanation (EN)**: Per The Kanban Guide for Scrum Teams, Scrum Teams improve flow by visualizing their Definition of Workflow, applying WIP limits, and inspecting Work Item Age and SLE during Scrum Events.
- **Explanation (ID)**: Menurut The Kanban Guide for Scrum Teams, Tim Scrum memperlancar aliran dengan memvisualisasikan Definition of Workflow, menerapkan batas WIP, dan memeriksa Work Item Age saat acara Scrum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0011 — pk_principles | L4 (Evaluate / situational_judgment)

- **EN Stem**: At an HR Tech startup, quarterly performance reviews reward engineers for how many feature branches they initiate, leaving 19 half-tested branches stuck awaiting integration. Which leadership adjustment best aligns incentives with Kanban principles?
- **ID Stem**: Di perusahaan rintisan HR Tech, evaluasi kinerja kuartalan memberi penghargaan berdasarkan banyaknya cabang fitur yang dimulai insinyur, menyisakan 19 cabang setengah teruji macet menunggu integrasi. Penyesuaian kepemimpinan mana yang paling selaras dengan prinsip Kanban?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Why Use Kanban? — Controlling WIP | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Create a dedicated integration team so feature engineers can launch even more parallel branches. | **ID:** Bentuk tim integrasi terpisah agar insinyur fitur dapat membuka lebih banyak cabang paralel.
  - _Rationale EN_: Adding a downstream integration silo increases handoff queues and delays feedback.
  - _Rationale ID_: Menambah silo integrasi hilir memperpanjang antrean serah terima dan menunda umpan balik.
- [   ] `opt_1`: **EN:** Measure Story Points committed at kick-off as a proxy for individual engineering output. | **ID:** Ukur Story Point yang dikomitmenkan di awal sebagai cerminan keluaran individu insinyur.
  - _Rationale EN_: Rewarding upfront commitments still ignores whether items actually finish or sit queued.
  - _Rationale ID_: Menghargai komitmen awal tetap mengabaikan apakah pekerjaan benar-benar selesai mengalir.
- [   ] `opt_2`: **EN:** Allow unlimited feature branches as long as developers update ticket status percentages daily. | **ID:** Izinkan cabang fitur tak terbatas selama pengembang memperbarui persentase progres tiket tiap hari.
  - _Rationale EN_: Percentage-complete reporting masks inventory buildup and fails to curb context switching.
  - _Rationale ID_: Pelaporan persentase penyelesaian menyembunyikan tumpukan inventori dan gagal menekan alih fokus.
- [KEY] `opt_3`: **EN:** Evaluate team flow outcomes by finished items and Cycle Time while capping active branches. | **ID:** Ukur hasil aliran tim lewat item tuntas dan Cycle Time sembari membatasi cabang aktif.
  - _Rationale EN_: Correct: Rewarding completed flow and limiting WIP shifts behavior from starting work to finishing value.
  - _Rationale ID_: Benar: Mengukur item tuntas dan membatasi WIP mengubah perilaku dari sekadar memulai menjadi menuntaskan nilai.

- **Explanation (EN)**: Partially finished work delivers no customer value and increases integration risk. Shifting focus from individual starts to system completions and WIP limits accelerates real value delivery.
- **Explanation (ID)**: Pekerjaan setengah jadi tidak memberi nilai bagi pelanggan dan memicu risiko integrasi; mengarahkan fokus pada penuntasan sistem serta pembatasan WIP mempercepat pengiriman nilai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0012 — pk_principles | L4 (Evaluate / analytical)

- **EN Stem**: Following one chaotic week of security incident spikes, a SOC engineering team proposes changing column names, raising all WIP limits, dropping pull criteria, and adding two triage lanes simultaneously. Why is this approach risky under Kanban?
- **ID Stem**: Setelah satu minggu penuh lonjakan insiden keamanan, tim rekayasa SOC mengusulkan mengganti nama kolom, menaikkan seluruh batas WIP, menghapus kriteria tarik, dan menambah dua jalur triase sekaligus. Mengapa pendekatan ini berisiko menurut Kanban?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Improving a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Changing multiple variables simultaneously obscures which adjustment improved or harmed flow. | **ID:** Mengubah banyak variabel serentak mengaburkan dampak tiap perubahan.
  - _Rationale EN_: Correct: Empirical improvement tests focused changes against flow metrics so causal impact remains observable.
  - _Rationale ID_: Benar: Perbaikan empiris menguji perubahan terfokus terhadap metrik aliran agar dampak kausal tetap terbaca.
- [   ] `opt_1`: **EN:** The Kanban Guide forbids modifying any Definition of Workflow once published. | **ID:** The Kanban Guide melarang pengubahan Definition of Workflow setelah dipublikasikan di papan tim.
  - _Rationale EN_: Workflows should evolve continuously; the flaw is changing everything blindly at once.
  - _Rationale ID_: Alur kerja memang harus terus ditingkatkan; kekeliruannya adalah mengubah semua hal sekaligus tanpa kontrol.
- [   ] `opt_2`: **EN:** Security incident teams must never cap WIP because incidents arrive unpredictably. | **ID:** Tim insiden keamanan tidak boleh memakai batas WIP karena kedatangan insiden tidak terduga.
  - _Rationale EN_: Unpredictable arrival makes WIP control even more important to prevent analyst overload.
  - _Rationale ID_: Kedatangan tak terduga justru membuat kendali WIP makin krusial agar analis tidak lumpuh.
- [   ] `opt_3`: **EN:** Raising WIP limits requires formal external compliance auditor sign-off first. | **ID:** Menaikkan batas WIP membutuhkan persetujuan formal auditor kepatuhan eksternal terlebih dahulu.
  - _Rationale EN_: The team working within the workflow owns policy evolution; no external auditor approval is mandated.
  - _Rationale ID_: Tim pelaksana alur kerjalah yang memiliki kewenangan evolusi kebijakan tersebut.

- **Explanation (EN)**: Kanban encourages evolutionary change: inspect flow metrics, form a focused hypothesis (e.g., adjusting one WIP limit or adding a waiting state), run the experiment, and evaluate the effect.
- **Explanation (ID)**: Kanban mendorong perbaikan evolusioner: amati metrik aliran, uji satu hipotesis terfokus, lalu evaluasi dampaknya sebelum mengubah variabel lain.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0013 — pk_principles | L2 (Apply / situational_judgment)

- **EN Stem**: Three new engineers at a media streaming operations squad keep moving encoding tasks to "Ready for Release" before security scans run, because veteran staff rely on unwritten habits. What practice resolves this root cause?
- **ID Stem**: Tiga insinyur baru di skuad operasional streaming media berulang kali memindahkan tugas encoding ke "Ready for Release" sebelum pemindaian keamanan berjalan, karena staf senior mengandalkan kebiasaan tak tertulis. Praktik apa yang mengatasi akar masalah ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Defining and Visualizing a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Eliminate the "Ready for Release" column so developers deploy directly after coding. | **ID:** Hapus kolom "Ready for Release" sehingga pengembang langsung melakukan rilis setelah mengkode.
  - _Rationale EN_: Removing visibility skips critical quality verification rather than clarifying exit rules.
  - _Rationale ID_: Menghapus visibilitas justru melewatkan verifikasi kualitas penting alih-alih memperjelas aturan.
- [KEY] `opt_1`: **EN:** Document and display explicit exit criteria directly on the workflow column. | **ID:** Dokumentasikan dan tampilkan kebijakan keluar secara eksplisit langsung pada kolom alur kerja.
  - _Rationale EN_: Correct: Explicit policies make entry/exit criteria transparent and unambiguous for everyone using the workflow.
  - _Rationale ID_: Benar: Kebijakan eksplisit membuat kriteria masuk dan keluar terlihat jelas serta seragam bagi seluruh tim.
- [   ] `opt_2`: **EN:** Restrict board permissions so only senior staff drag cards. | **ID:** Batasi izin papan agar hanya insinyur senior yang boleh menggeser kartu antar kolom.
  - _Rationale EN_: Gatekeeping card movement creates dependency bottlenecks instead of creating shared transparency.
  - _Rationale ID_: Membatasi hak geser kartu menciptakan ketergantungan sempit alih-alih membangun transparansi bersama.
- [   ] `opt_3`: **EN:** Mandate a daily 30-minute onboarding lecture repeating unwritten release checklists verbally. | **ID:** Wajibkan pengarahan lisan 30 menit setiap hari guna mengulang daftar periksa rilis tak tertulis.
  - _Rationale EN_: Verbal repetition fades quickly compared with visible, written workflow policies.
  - _Rationale ID_: Pengarahan lisan mudah terlupa dibanding kebijakan tertulis yang terpampang langsung di alur kerja.

- **Explanation (EN)**: Making policies explicit is essential to defining a workflow: when criteria for entering and exiting states are visible on the board, new and veteran members share the same operational understanding.
- **Explanation (ID)**: Menjadikan kebijakan eksplisit adalah elemen kunci alur kerja: kriteria masuk dan keluar yang terlihat jelas menyamakan standar antara anggota baru dan lama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0014 — pk_principles | L3 (Analyze / analytical)

- **EN Stem**: A cloud infrastructure squad bundles 15 unrelated firewall rules into a single monthly "Network Bundle" card. Whenever one rule fails audit review, the other 14 wait weeks to deploy. How does right-sizing work items improve flow?
- **ID Stem**: Sebuah skuad infrastruktur cloud menggabungkan 15 aturan firewall terpisah ke dalam satu kartu bulanan "Paket Jaringan". Saat satu aturan gagal audit, 14 aturan lain ikut tertunda berminggu-minggu. Bagaimana penyesuaian ukuran item (right-sizing) memperbaiki aliran?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Actively Managing Items in a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Right-sizing mandates breaking every incoming request into uniform two-hour subtasks. | **ID:** Penyesuaian ukuran mewajibkan pemecahan tiap permintaan masuk menjadi subtugas seragam dua jam.
  - _Rationale EN_: Right-sizing aligns item scale to deliver value within the SLE rather than forcing identical tiny durations.
  - _Rationale ID_: Right-sizing menyelaraskan skala item terhadap SLE tanpa memaksakan durasi identik dua jam.
- [   ] `opt_1`: **EN:** Splitting cards prevents compliance auditors from tracking monthly firewall changes accurately. | **ID:** Memecah kartu menghalangi auditor kepatuhan melacak perubahan firewall bulanan secara akurat.
  - _Rationale EN_: Smaller tracked items improve audit traceability per rule rather than obstructing it.
  - _Rationale ID_: Item kecil justru mempermudah pelacakan audit per aturan secara transparan.
- [KEY] `opt_2`: **EN:** Splitting independent rules into smaller items trims blocking impact and stabilizes Cycle Time. | **ID:** Memecah aturan independen menekan risiko blokir dan menstabilkan Cycle Time.
  - _Rationale EN_: Correct: Right-sizing independent work items minimizes batch delay and narrows Cycle Time dispersion.
  - _Rationale ID_: Benar: Memecah item independen memperkecil risiko penundaan massal dan menstabilkan sebaran Cycle Time.
- [   ] `opt_3`: **EN:** Bundling remains superior because fewer cards keep team WIP counts low. | **ID:** Penggabungan tetap unggul karena jumlah kartu lebih sedikit menjamin angka WIP tim tetap rendah.
  - _Rationale EN_: Artificial bundling hides true workload size and causes massive stop-and-go delays.
  - _Rationale ID_: Penggabungan semu menutupi ukuran beban sebenarnya dan menyebabkan penundaan massal.

- **Explanation (EN)**: Right-sizing work items ensures individual value units flow smoothly without holding unrelated work hostage, narrowing Cycle Time variability and improving SLE predictability.
- **Explanation (ID)**: Right-sizing memastikan unit nilai independen mengalir lancar tanpa saling menyandera, sehingga variabilitas Cycle Time mengecil dan SLE lebih terprediksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0015 — pk_principles | L5 (Evaluate / complex_case)

- **EN Stem**: An enterprise retail systems Scrum Team has adopted The Kanban Guide for Scrum Teams and wants to anchor its regular events around empirical flow data without altering Scrum rules. Which alignment across Scrum Events is most faithful to the guide?
- **ID Stem**: Tim Scrum sistem ritel korporat mengadopsi The Kanban Guide for Scrum Teams dan ingin menautkan acara rutinnya pada data aliran empiris tanpa mengubah aturan Scrum. Penyelarasan mana yang paling sesuai dengan panduan tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Scrum Events Using Kanban | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Sprint Planning sets individual quotas; Daily Scrum recalculates Velocity; Review skips demos. | **ID:** Sprint Planning mengunci kuota individu; Daily Scrum menghitung ulang Velocity; Sprint Review melewatkan demo pemangku kepentingan.
  - _Rationale EN_: Individual quotas violate self-management and skipping Sprint Review inspection violates Scrum.
  - _Rationale ID_: Kuota individu merusak pengelolaan mandiri dan melewatkan inspeksi Inkremen melanggar Scrum.
- [   ] `opt_1`: **EN:** Replace Daily Scrum with asynchronous Slack bots and merge Sprint Review into monthly replenishment meetings. | **ID:** Ganti Daily Scrum dengan bot Slack asinkron dan gabungkan Sprint Review ke rapat pengisian bulanan.
  - _Rationale EN_: Scrum with Kanban retains Scrum Events intact rather than deleting or merging them.
  - _Rationale ID_: Scrum dengan Kanban tetap menjaga keutuhan acara Scrum tanpa menghapus atau meleburnya.
- [   ] `opt_2`: **EN:** Use Story Points exclusively during Sprint Planning and reserve Cycle Time charts solely for annual management audits. | **ID:** Gunakan Story Point saja saat Sprint Planning dan simpan grafik Cycle Time hanya untuk audit manajemen tahunan.
  - _Rationale EN_: Delaying flow metric inspection to annual audits destroys real-time empirical adaptation.
  - _Rationale ID_: Menyimpan metrik aliran hingga audit tahunan menghilangkan adaptasi empiris tepat waktu.
- [KEY] `opt_3`: **EN:** Sprint Planning uses Throughput/SLE; Daily Scrum checks WIA and blockers; Retro inspects flow. | **ID:** Planning memakai Throughput/SLE; Daily Scrum cek WIA; Retro tinjau sumbatan.
  - _Rationale EN_: Correct: Each Scrum Event naturally incorporates flow inspection—Throughput/SLE for forecasting, WIA daily, and CFD/CT in Retro.
  - _Rationale ID_: Benar: Setiap acara Scrum memanfaatkan metrik aliran secara tepat—SLE/Throughput untuk perencanaan, WIA harian, dan tren aliran di Retrospektif.

- **Explanation (EN)**: The Kanban Guide for Scrum Teams integrates flow metrics directly into Scrum’s empirical cadence: Throughput and SLE inform Sprint Planning, Work Item Age guides Daily Scrum swarming, and Cycle Time/CFD trends drive Sprint Retrospective improvements.
- **Explanation (ID)**: The Kanban Guide for Scrum Teams mengintegrasikan metrik aliran ke dalam ritme Scrum: Throughput dan SLE memandu Sprint Planning, Work Item Age memandu Daily Scrum, dan tren aliran memandu Sprint Retrospective.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0016 — pk_system_design | L1 (Understand / conceptual)

- **EN Stem**: A payment gateway engineering lead is writing the team’s first formal Definition of Workflow (DoW) to align product, dev, and QA. According to The Kanban Guide, which element is mandatory in a Definition of Workflow?
- **ID Stem**: Seorang pemimpin rekayasa payment gateway sedang menyusun Definition of Workflow (DoW) formal pertama tim untuk menyelaraskan produk, pengembang, dan QA. Menurut The Kanban Guide, elemen mana yang wajib ada dalam Definition of Workflow?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Defining and Visualizing a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Definitions of when items start and finish, workflow states, and how WIP is controlled. | **ID:** Definisi kapan item dimulai dan selesai, status alur kerja, serta cara pengendalian WIP.
  - _Rationale EN_: Correct: The Kanban Guide specifies units of value, started/finished boundaries, states, and WIP control policies inside the DoW.
  - _Rationale ID_: Benar: The Kanban Guide mensyaratkan definisi batas mulai-selesai, status alur, dan kebijakan pengendalian WIP dalam DoW.
- [   ] `opt_1`: **EN:** Individual employee KPIs, quarterly bonus formulas, and exact Sprint velocity targets. | **ID:** KPI individu karyawan, rumus bonus kuartalan, dan target velocity Sprint yang baku.
  - _Rationale EN_: HR bonus formulas and Sprint velocity targets are external to a Kanban Definition of Workflow.
  - _Rationale ID_: Rumus bonus SDM dan target velocity bukan bagian dari Definition of Workflow.
- [   ] `opt_2`: **EN:** An estimation Fibonacci scale and mandatory hourly timesheet logging categories. | **ID:** Skala estimasi Fibonacci dan kategori wajib pencatatan lembar kerja per jam.
  - _Rationale EN_: Kanban DoW does not mandate Fibonacci scales or timesheets.
  - _Rationale ID_: DoW Kanban tidak mewajibkan skala estimasi Fibonacci maupun pencatatan jam kerja.
- [   ] `opt_3`: **EN:** A fixed roster mapping one permanent team member exclusively to each board column. | **ID:** Daftar tetap yang menugaskan satu anggota permanen secara eksklusif pada tiap kolom papan.
  - _Rationale EN_: Kanban promotes collaborative swarming over rigid one-person-per-column silos.
  - _Rationale ID_: Kanban mendorong kolaborasi melintasi kolom ketimbang sekat kaku satu orang per kolom.

- **Explanation (EN)**: A Definition of Workflow must minimally specify: the individual units of value moving through the workflow, explicit Start and Finish points, the workflow states between them, and how WIP is controlled (including explicit policies).
- **Explanation (ID)**: Definition of Workflow minimal menetapkan unit nilai yang mengalir, titik Mulai dan Selesai yang eksplisit, status alur di antaranya, serta cara mengendalikan WIP.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0017 — pk_system_design | L3 (Analyze / analytical)

- **EN Stem**: A GovTech citizen portal team sets its Kanban "Finished" line at Git main-branch merge, celebrating a 4-day Cycle Time. Yet citizens wait another 18 days through staging security scans and monthly deployment approvals before features go live. What is wrong with this boundary?
- **ID Stem**: Tim portal layanan warga GovTech menempatkan batas "Finished" di merge cabang utama Git dan merayakan Cycle Time 4 hari. Namun warga masih menunggu 18 hari lagi melewati pemindaian keamanan staging dan persetujuan rilis bulanan sebelum fitur tayang. Apa kelemahan batas ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Defining and Visualizing a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Started point should simply be moved forward to UAT so Cycle Time stays short. | **ID:** Titik Mulai cukup digeser maju ke tahap UAT agar angka Cycle Time tetap terlihat singkat.
  - _Rationale EN_: Narrowing the window artificially games metrics rather than exposing real bottlenecks.
  - _Rationale ID_: Mempersempit jendela pengukuran hanya memoles angka tanpa membenahi antrean nyata.
- [KEY] `opt_1`: **EN:** Stopping measurement before deployment hides 18 days of downstream queue and skews SLE forecasts. | **ID:** Menghentikan pengukuran sebelum rilis menyembunyikan antrean hilir 18 hari dan membiaskan ramalan SLE.
  - _Rationale EN_: Correct: The Finished boundary should reflect actual value readiness/delivery so flow metrics remain honest.
  - _Rationale ID_: Benar: Batas Selesai harus mencerminkan kesiapan nilai sesungguhnya agar metrik aliran dan SLE tidak menyesatkan.
- [   ] `opt_2`: **EN:** Security scans and deployment approvals belong in an external vendor board outside Kanban scope. | **ID:** Pemindaian keamanan dan persetujuan rilis harus berada di papan vendor terpisah di luar cakupan Kanban.
  - _Rationale EN_: Hiding downstream stages on separate boards conceals end-to-end delivery constraints.
  - _Rationale ID_: Menyembunyikan tahap hilir di papan terpisah justru menutupi kendala pengiriman ujung ke ujung.
- [   ] `opt_3`: **EN:** Git merge is valid as "Finished" provided developers calculate Lead Time separately in spreadsheets. | **ID:** Merge Git sah sebagai "Finished" asalkan pengembang menghitung Lead Time secara terpisah di spreadsheet.
  - _Rationale EN_: Keeping misleading board boundaries undermines daily WIP management across deployment stages.
  - _Rationale ID_: Mempertahankan batas papan yang menyesatkan melemahkan kendali WIP harian menuju rilis.

- **Explanation (EN)**: When the "Finished" point stops prematurely at code merge, downstream queues stay invisible and SLE forecasts mislead stakeholders. Extending the workflow boundary to Deployed/Done makes systemic wait time visible.
- **Explanation (ID)**: Jika titik "Selesai" berhenti di merge kode, antrean hilir tak terlihat dan ramalan SLE menyesatkan; memperluas batas hingga terilis membuat sumbatan nyata tampak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0018 — pk_system_design | L2 (Apply / situational_judgment)

- **EN Stem**: At a mobile app studio, completed coding tickets sit inside the "Development" column for three days awaiting QA pickup, making it impossible to tell which cards are actively coded versus waiting in handoff limbo. Which board design improvement helps most?
- **ID Stem**: Di studio aplikasi seluler, tiket pengkodean yang sudah tuntas diam di kolom "Development" selama tiga hari menunggu QA, sehingga sulit membedakan kartu yang masih dikerjakan versus yang sekadar mengantre. Perbaikan desain papan mana yang paling membantu?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Defining and Visualizing a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Require QA engineers to monitor GitHub pull requests directly and remove the Development column. | **ID:** Minta insinyur QA memantau pull request GitHub langsung dan hapus kolom Development.
  - _Rationale EN_: Removing workflow state visualization undermines shared board transparency.
  - _Rationale ID_: Menghapus visualisasi status merusak transparansi aliran tim.
- [   ] `opt_1`: **EN:** Move waiting cards backwards into "To Do" whenever QA capacity is unavailable. | **ID:** Kembalikan kartu yang menunggu ke kolom "To Do" setiap kali kapasitas QA sedang penuh.
  - _Rationale EN_: Moving completed dev cards backward distorts progress status and obscures true WIP.
  - _Rationale ID_: Mengembalikan kartu ke To Do mengaburkan status riil dan mengacaukan penghitungan WIP.
- [KEY] `opt_2`: **EN:** Split "Development" into "Doing" and "Done" sub-columns sharing one combined WIP limit. | **ID:** Pecah "Development" menjadi sub-kolom "Doing" dan "Done" dengan satu batas WIP gabungan.
  - _Rationale EN_: Correct: Sub-columns expose waiting waste while a shared WIP limit prevents developers from overproducing into the queue.
  - _Rationale ID_: Benar: Sub-kolom menampakkan antrean tunggu sementara batas WIP gabungan mencegah kelebihan produksi.
- [   ] `opt_3`: **EN:** Create a "Done Waiting" queue column with no WIP limit so developers stay unblocked. | **ID:** Buat kolom antrean "Done Waiting" tanpa batas WIP agar pengembang tetap dapat menarik tugas baru.
  - _Rationale EN_: An uncapped buffer lets developers flood QA indefinitely and hides upstream imbalance.
  - _Rationale ID_: Penyangga tanpa batas membiarkan pengembang membanjiri QA dan menyembunyikan ketimpangan kapasitas.

- **Explanation (EN)**: Splitting an active state into Doing and Done sub-columns under a single combined WIP limit exposes wait queues transparently and triggers upstream developers to help QA clear the bottleneck.
- **Explanation (ID)**: Membagi kolom aktif menjadi Doing dan Done di bawah satu batas WIP gabungan menampakkan antrean serah terima dan memicu kolaborasi saat antrean penuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0019 — pk_system_design | L3 (Analyze / analytical)

- **EN Stem**: A supply chain analytics team enforces a global board WIP limit of 12 across four active columns. Currently 10 of those 12 items sit jammed inside "Data Validation" while earlier stages stay nearly empty. Why did the system-wide limit fail to prevent local congestion?
- **ID Stem**: Tim analitik rantai pasok menerapkan batas WIP global papan sebanyak 12 di empat kolom aktif. Saat ini 10 dari 12 item menumpuk di "Data Validation" sementara tahap awal nyaris kosong. Mengapa batas WIP global gagal mencegah penumpukan lokal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Controlling Work in Progress (WIP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** System-wide WIP limits only work on physical sticky-note boards rather than digital tools. | **ID:** Batas WIP tingkat sistem hanya efektif pada papan catatan tempel fisik, bukan alat digital.
  - _Rationale EN_: Medium (physical vs digital) does not cause pooling; missing stage-level constraints do.
  - _Rationale ID_: Perbedaan papan fisik atau digital bukan penyebab penumpukan, melainkan ketiadaan batas per tahap.
- [   ] `opt_1`: **EN:** The global WIP limit of 12 was too low, starving upstream analysts of incoming work. | **ID:** Batas WIP global 12 terlalu rendah sehingga membuat analis hulu kekurangan pekerjaan masuk.
  - _Rationale EN_: Raising the global cap would only worsen the pileup inside Data Validation.
  - _Rationale ID_: Menaikkan batas global justru akan menambah tumpukan di Data Validation.
- [   ] `opt_2`: **EN:** Data Validation should be marked as an unlimited queue so upstream coding can proceed smoothly. | **ID:** Data Validation harus dijadikan antrean tak terbatas agar pengkodean hulu berjalan mulus.
  - _Rationale EN_: Removing constraints at the bottleneck violates Theory of Constraints and Kanban pull discipline.
  - _Rationale ID_: Menghapus batas di titik sumbatan melanggar disiplin tarikan Kanban.
- [KEY] `opt_3`: **EN:** A global cap allows pooling in one stage unless per-column limits constrain each step. | **ID:** Batas global memicu penumpukan di satu kolom jika tiap tahap tanpa batas.
  - _Rationale EN_: Correct: Adding column-level WIP limits prevents upstream stages from flooding a single constrained stage.
  - _Rationale ID_: Benar: Batas WIP per kolom mencegah tahap hulu membanjiri satu tahap hilir yang terbatas kapasitasnya.

- **Explanation (EN)**: While a system-wide WIP limit bounds total work in the workflow, column-level WIP limits provide finer pull signals at specific constraint stages like Data Validation.
- **Explanation (ID)**: Batas WIP global membatasi total pekerjaan, sedangkan batas WIP per kolom memberi sinyal tarik yang lebih presisi guna mencegah penumpukan pada tahap tertentu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0020 — pk_system_design | L2 (Apply / situational_judgment)

- **EN Stem**: At a biotech laboratory information systems team, QA analysts repeatedly bounce cards back because developers mark items ready for Verification without attaching mock instrument payloads. What policy update stops this ping-pong loop?
- **ID Stem**: Di tim sistem informasi laboratorium bioteknologi, analis QA berulang kali mengembalikan kartu karena pengembang menandai siap verifikasi tanpa melampirkan payload uji instrumen tiruan. Pembaruan kebijakan apa yang menghentikan bolak-balik ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Defining and Visualizing a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Set an explicit exit policy requiring verified mock payloads before Verification. | **ID:** Tetapkan syarat keluar eksplisit berupa payload teruji sebelum Verification.
  - _Rationale EN_: Correct: Explicit pull criteria prevent defective handoffs and wasted rework loops.
  - _Rationale ID_: Benar: Kriteria tarik eksplisit mencegah serah terima cacat dan siklus pengerjaan ulang.
- [   ] `opt_1`: **EN:** Add a "Returned by QA" column so bounce cards stay separated. | **ID:** Tambahkan kolom mundur "Returned by QA" agar kartu perbaikan terlihat terpisah permanen.
  - _Rationale EN_: Adding a defect-bounce column tracks failure after the fact instead of preventing bad handoffs.
  - _Rationale ID_: Menambah kolom pengembalian hanya mencatat kegagalan tanpa mencegah serah terima cacat.
- [   ] `opt_2`: **EN:** Exempt urgent assay cards from mock payload checks whenever sprint deadlines loom. | **ID:** Bebaskan kartu pengujian mendesak dari kewajiban payload tiruan saat tenggat waktu mendekat.
  - _Rationale EN_: Bypassing quality checks under deadline pressure injects escaped defects downstream.
  - _Rationale ID_: Melonggarkan syarat mutu saat tenggat mendekat hanya memindahkan cacat ke tahap hilir.
- [   ] `opt_3`: **EN:** Have QA analysts write developer mock payloads themselves inside the Verification column. | **ID:** Minta analis QA membuat sendiri payload tiruan milik pengembang di dalam kolom Verification.
  - _Rationale EN_: Shifting incomplete dev work onto QA obscures upstream preparation failures.
  - _Rationale ID_: Membebankan persiapan pengembang ke QA menutupi kegagalan kriteria keluar di hulu.

- **Explanation (EN)**: Making exit/pull policies explicit ensures downstream stages only pull items that satisfy agreed quality criteria, reducing rework ping-pong across the board.
- **Explanation (ID)**: Kebijakan keluar/tarik yang eksplisit memastikan tahap hilir hanya menarik item yang telah memenuhi syarat kualitas, sehingga mengurangi siklus bolak-balik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0021 — pk_system_design | L4 (Evaluate / situational_judgment)

- **EN Stem**: An airline booking platform team created an "Expedite" swimlane that bypasses normal WIP limits. Within two months, stakeholders mark 60% of incoming features as Expedite, causing Standard items to stall for weeks. How should the team restore system health?
- **ID Stem**: Tim platform pemesanan maskapai membuat jalur khusus "Expedite" yang melewati batas WIP normal. Dalam dua bulan, pemangku kepentingan menandai 60% fitur baru sebagai Expedite sehingga item Standar macet berminggu-minggu. Bagaimana tim sebaiknya memulihkan kesehatan sistem?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Controlling Work in Progress (WIP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Drop the SLE target for Standard items completely and report only Expedite Cycle Time. | **ID:** Hapus target SLE untuk item Standar sepenuhnya dan laporkan Cycle Time jalur Expedite saja.
  - _Rationale EN_: Hiding Standard performance conceals systemic starvation caused by priority inflation.
  - _Rationale ID_: Menyembunyikan kinerja Standar menutupi kelumpuhan alur akibat inflasi prioritas.
- [KEY] `opt_1`: **EN:** Cap Expedite tightly (e.g., max 1) with strict emergency entry criteria and transparency. | **ID:** Batasi Expedite ketat (mis. maks 1) dengan syarat masuk darurat tegas.
  - _Rationale EN_: Correct: Expedite is a rare exception; without a strict limit and entry criteria, every item becomes urgent and destroys predictability.
  - _Rationale ID_: Benar: Expedite harus sangat dibatasi lewat aturan masuk dan kuota ketat agar prediktabilitas aliran tidak runtuh.
- [   ] `opt_2`: **EN:** Double Standard WIP limits so normal items compete fairly against Expedite. | **ID:** Gandakan batas WIP kolom Standar agar item normal mampu bersaing melawan kartu Expedite.
  - _Rationale EN_: Increasing Standard WIP only slows everything further without curbing Expedite abuse.
  - _Rationale ID_: Menaikkan batas WIP Standar hanya memperburuk kepadatan tanpa menghentikan penyalahgunaan Expedite.
- [   ] `opt_3`: **EN:** Create a "Super-Expedite" lane above Expedite for genuine regulatory outages. | **ID:** Tambahkan jalur "Super-Expedite" di atas Expedite khusus untuk gangguan regulasi yang nyata.
  - _Rationale EN_: Adding higher priority tiers repeats the same inflation cycle rather than fixing governance.
  - _Rationale ID_: Menambah tingkatan prioritas baru hanya mengulang siklus inflasi prioritas yang sama.

- **Explanation (EN)**: When everything is Expedite, nothing is. Explicit entry criteria, strict Expedite WIP limits, and visible impact on Standard SLE keep Classes of Service honest.
- **Explanation (ID)**: Jika semua pekerjaan diberi label Expedite, prediktabilitas sistem hancur. Kriteria masuk yang ketat dan batas WIP khusus Expedite menjaga kesehatan jalur Standar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0022 — pk_system_design | L3 (Analyze / analytical)

- **EN Stem**: A municipal digital permit desk orders its Ready column strictly by latest VIP inquiry, causing routine small-business renewals to sit untouched for 90 days while urgent permits finish in 2 days. What effect does this policy have on flow metrics?
- **ID Stem**: Meja perizinan digital kota mengurutkan kolom Ready semata-mata menurut permintaan VIP terbaru, sehingga perpanjangan usaha kecil rutin mengendap 90 hari sementara izin mendesak selesai dalam 2 hari. Apa dampak kebijakan ini pada metrik aliran?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Service Level Expectation (SLE) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It keeps Work Item Age bounded because unstarted items in Ready do not accumulate age. | **ID:** Menjaga Work Item Age tetap rendah karena item di kolom Ready belum dihitung usianya.
  - _Rationale EN_: While Work Item Age begins at the Started point, total customer wait time still explodes and starves stakeholders.
  - _Rationale ID_: Meskipun Work Item Age dimulai saat ditarik, waktu tunggu pemohon tetap membengkak parah.
- [   ] `opt_1`: **EN:** It stabilizes the 85th-percentile SLE by shifting slow renewals out of the active sample. | **ID:** Menstabilkan SLE persentil ke-85 dengan mengeluarkan perpanjangan lambat dari sampel aktif.
  - _Rationale EN_: Once routine items finally pull or sit unaddressed, tail latency spikes unpredictably.
  - _Rationale ID_: Item yang terus tertunda pada akhirnya merusak kestabilan prediksi keseluruhan sistem.
- [KEY] `opt_2`: **EN:** It creates extreme tail latency and wide Cycle Time variance that degrades SLE reliability. | **ID:** Menimbulkan ekor latensi ekstrem dan sebaran Cycle Time lebar yang merusak keandalan SLE.
  - _Rationale EN_: Correct: Starving standard items creates massive outliers in Cycle Time scatterplots and destroys forecast confidence.
  - _Rationale ID_: Benar: Membiarkan item standar terlantar memicu pencilan waktu siklus ekstrem dan merusak kepercayaan ramalan SLE.
- [   ] `opt_3`: **EN:** It lowers overall Throughput artificially because VIP permits consume fewer workflow columns. | **ID:** Menurunkan Throughput total secara semu karena izin VIP melewati lebih sedikit kolom alur.
  - _Rationale EN_: The core damage is extreme Cycle Time variance and starvation, not skipping columns.
  - _Rationale ID_: Kerusakan utamanya adalah varians waktu siklus ekstrem dan penelantaran item rutin.

- **Explanation (EN)**: Constant queue jumping starves lower-priority work, generating huge dispersion in completion times. Balancing FIFO discipline with bounded expedited capacity keeps system delivery predictable.
- **Explanation (ID)**: Pemotongan antrean terus-menerus membuat pekerjaan rutin terlantar dan memperlebar variasi waktu penyelesaian; disiplin FIFO atau kuota prioritas terukur menjaga kepastian layanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0023 — pk_system_design | L4 (Evaluate / situational_judgment)

- **EN Stem**: Whenever a validation task stalls waiting on external lab signatures at a pharmaceutical QA team, analysts move the card to an uncounted "Blocked Parking Lot" column so they can pull new work immediately. Why is this practice counterproductive?
- **ID Stem**: Setiap kali tugas validasi tertahan menunggu tanda tangan laboratorium eksternal di tim QA farmasi, analis memindahkan kartu ke kolom "Parkir Terhambat" yang bebas batas WIP agar langsung menarik tugas baru. Mengapa praktik ini kontraproduktif?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Actively Managing Items in a Workflow — Controlling WIP | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Blocked cards must move to Ready so lab teams appear accountable. | **ID:** Kartu terhambat harus dikembalikan ke Ready agar tim lab eksternal tampak bertanggung jawab di papan.
  - _Rationale EN_: Moving started items back to Ready falsifies Work Item Age and obscures in-progress work.
  - _Rationale ID_: Mengembalikan item yang sudah dimulai ke Ready merusak catatan Work Item Age.
- [   ] `opt_1`: **EN:** Kanban forbids visualizing blockers on a board because blockers belong in risk registers only. | **ID:** Kanban melarang visualisasi hambatan di papan karena hambatan hanya dicatat di daftar risiko.
  - _Rationale EN_: Visualizing blocked items explicitly on the board (e.g., flags/tags) is encouraged; excluding them from WIP limits is the error.
  - _Rationale ID_: Menandai hambatan secara visual di papan justru dianjurkan; kesalahannya adalah mengecualikannya dari batas WIP.
- [   ] `opt_2`: **EN:** Counting blocked items inside WIP automatically lowers Throughput calculations. | **ID:** Menghitung item terhambat dalam batas WIP otomatis menurunkan angka Throughput.
  - _Rationale EN_: Throughput measures completed items per period; WIP limits affect how soon blockers get cleared.
  - _Rationale ID_: Throughput mengukur item selesai per periode; batas WIP mendorong penyelesaian hambatan lebih cepat.
- [KEY] `opt_3`: **EN:** Keeping blocked items in WIP exposes delays; removing them lets WIP swell unchecked. | **ID:** Menahan item terblokir di WIP menampakkan delay; melepasnya memicu WIP meluap.
  - _Rationale EN_: Correct: Blocked items are still uncompleted started work; keeping them counted in WIP forces attention on resolving blockers.
  - _Rationale ID_: Benar: Item terhambat tetap merupakan pekerjaan berjalan; tetap menghitungnya dalam WIP mendorong tim menuntaskan hambatan.

- **Explanation (EN)**: Flagging blocked items directly in their current workflow state—while still counting them toward WIP limits—preserves Work Item Age visibility and creates urgency to clear external dependencies.
- **Explanation (ID)**: Menandai item terhambat di kolomnya saat ini—sambil tetap menghitungnya dalam batas WIP—menjaga transparansi usia item dan mendorong penyelesaian sumbatan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0024 — pk_system_design | L2 (Apply / situational_judgment)

- **EN Stem**: A B2B SaaS onboarding squad tracks 90 vague prospect requests in an "Ideas" list, and product leaders complain that Cycle Time averages 64 days even though onboarding engineers finish committed integrations in 6 days. Where should the formal Started commitment point sit?
- **ID Stem**: Skuad onboarding B2B SaaS menampung 90 permintaan prospek mentah di daftar "Ide", lalu pimpinan mengeluh Cycle Time rata-rata 64 hari padahal insinyur menyelesaikan integrasi yang disepakati dalam 6 hari. Di mana titik komitmen Mulai (Started) formal sebaiknya diletakkan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Defining and Visualizing a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** At replenishment when the team pulls an option into active delivery. | **ID:** Saat replenishment ketika tim sepakat menarik opsi ke pengiriman aktif.
  - _Rationale EN_: Correct: Placing the Started point at delivery commitment distinguishes uncommitted options from active WIP.
  - _Rationale ID_: Benar: Menempatkan titik Mulai di titik komitmen memisahkan opsi hulu yang belum disepakati dari WIP aktif.
- [   ] `opt_1`: **EN:** At initial sales entry so discovery waits swell Cycle Time. | **ID:** Saat entri CRM penjualan awal agar waktu tunggu penemuan pelanggan masuk ke Cycle Time pengembang.
  - _Rationale EN_: Conflating raw sales ideas with active WIP distorts engineering predictability and WIP limits.
  - _Rationale ID_: Mencampur ide mentah penjualan dengan WIP aktif merusak akurasi prediktabilitas sistem.
- [   ] `opt_2`: **EN:** At final QA sign-off so engineering Cycle Time captures only deployment automation steps. | **ID:** Pada persetujuan QA akhir agar Cycle Time rekayasa hanya menghitung langkah otomatisasi rilis.
  - _Rationale EN_: Starting the clock at QA hides the entire build phase and violates honest workflow boundaries.
  - _Rationale ID_: Memulai hitungan di tahap QA menyembunyikan fase pengerjaan dan membiaskan metrik.
- [   ] `opt_3`: **EN:** Nowhere fixed; let each engineer start the Cycle Time timer whenever coding feels ready. | **ID:** Tanpa titik tetap; biarkan tiap insinyur menyalakan pengukur Cycle Time saat merasa siap mengkode.
  - _Rationale EN_: Inconsistent starting rules destroy Definition of Workflow alignment and data comparability.
  - _Rationale ID_: Aturan mulai yang berbeda-beda merusak konsistensi Definition of Workflow dan perbandingan data.

- **Explanation (EN)**: Defining a clear commitment point (Started) at replenishment ensures uncommitted upstream options can be freely discarded or reordered without distorting active WIP, Work Item Age, or SLE.
- **Explanation (ID)**: Menetapkan titik komitmen (Started) yang jelas saat replenishment memungkinkan opsi hulu disaring bebas tanpa mengacaukan WIP aktif, Work Item Age, maupun SLE.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0025 — pk_system_design | L3 (Analyze / analytical)

- **EN Stem**: An automotive telematics engineering team merges and deploys tested features behind feature flags within 5 days, but holds cards in "In Progress" for three extra weeks until dealer marketing announces a quarterly release. How does this distort the Kanban system?
- **ID Stem**: Tim rekayasa telematika otomotif menggabungkan dan menayangkan fitur teruji di balik feature flag dalam 5 hari, namun menahan kartu di kolom "In Progress" tiga minggu lagi hingga pemasaran diler mengumumkan rilis kuartalan. Bagaimana hal ini mendistorsi sistem Kanban?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Defining and Visualizing a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Holding cards inflates Throughput because quarterly launches complete large batches simultaneously. | **ID:** Menahan kartu menaikkan Throughput karena peluncuran kuartalan menuntaskan tumpukan besar serentak.
  - _Rationale EN_: Batching releases creates spiky stair-step Throughput rather than higher sustainable delivery rates.
  - _Rationale ID_: Menumpuk rilis hanya menciptakan lonjakan bertangga, bukan peningkatan kapasitas aliran.
- [KEY] `opt_1`: **EN:** Keeping Done items in active WIP blocks pull slots and masks true Cycle Time. | **ID:** Menahan item siap rilis dalam WIP menyumbat tarikan dan membiaskan Cycle Time.
  - _Rationale EN_: Correct: When technical completion is distinct from marketing activation, keeping Done work in active WIP freezes capacity unnecessarily.
  - _Rationale ID_: Benar: Menahan item yang siap secara teknis dalam WIP aktif menyumbat kapasitas tarik dan membiaskan Cycle Time rekayasa.
- [   ] `opt_2`: **EN:** Feature flags fail Kanban because finished code must face users right away. | **ID:** Feature flag tidak cocok dengan Kanban karena pekerjaan selesai wajib langsung tampil ke pengguna akhir.
  - _Rationale EN_: Teams frequently decouple technical deployment from customer release using feature toggles while defining clear DoW boundaries.
  - _Rationale ID_: Tim sering memisahkan penayangan teknis dari aktivasi pengguna melalui feature flag selama batas DoW jelas.
- [   ] `opt_3`: **EN:** Quarterly marketing announcements should dictate column WIP limits across every engineering stage. | **ID:** Pengumuman pemasaran kuartalan harus menentukan batas WIP kolom di seluruh tahap rekayasa.
  - _Rationale EN_: WIP limits govern sustainable active flow, not external marketing campaign calendars.
  - _Rationale ID_: Batas WIP mengatur kelancaran aliran kerja aktif, bukan jadwal kampanye pemasaran.

- **Explanation (EN)**: By aligning the Definition of Workflow "Finished" boundary with verifiable deployment readiness (or tracking a separate release stage outside active dev WIP), teams avoid artificially clogging engineering pull capacity.
- **Explanation (ID)**: Menyelaraskan batas "Selesai" dengan kesiapan rilis terverifikasi menjaga agar pekerjaan yang sudah tuntas secara teknis tidak menyumbat kapasitas tarik tim.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0026 — pk_system_design | L2 (Apply / situational_judgment)

- **EN Stem**: An accounting software team operates with an 85th-percentile SLE of 8 days, yet product managers frequently pull sprawling "Multi-Currency Tax Engine" epics onto the board that require 30+ days to finish. What workflow rule should the team apply at replenishment?
- **ID Stem**: Tim perangkat lunak akuntansi beroperasi dengan SLE persentil ke-85 selama 8 hari, namun manajer produk kerap menarik epik besar "Mesin Pajak Multivaluta" ke papan yang butuh lebih dari 30 hari. Aturan alur kerja apa yang sebaiknya diterapkan saat replenishment?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Actively Managing Items in a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Exclude multi-month epics from Cycle Time datasets so only small tickets appear on charts. | **ID:** Keluarkan epik multi-bulan dari data Cycle Time agar hanya tiket kecil yang tampil di grafik.
  - _Rationale EN_: Filtering large items out of metrics hides real capacity consumption and misleads forecasts.
  - _Rationale ID_: Menyaring epik besar dari metrik menyembunyikan konsumsi kapasitas nyata dan membiaskan ramalan.
- [   ] `opt_1`: **EN:** Add a mandatory Story Point cap of 13 points enforced by an automated Jira validator. | **ID:** Tambahkan batas wajib 13 Story Point yang dikunci lewat validator otomatis Jira.
  - _Rationale EN_: Kanban focuses on empirical right-sizing relative to SLE rather than mandating Story Points.
  - _Rationale ID_: Kanban menekankan penyesuaian ukuran empiris terhadap SLE, bukan angka Story Point.
- [KEY] `opt_2`: **EN:** Split large epics into vertical slices sized to finish within the 8-day SLE. | **ID:** Pecah epik menjadi irisan vertikal kecil agar muat di batas SLE 8 hari.
  - _Rationale EN_: Correct: Right-sizing items against the SLE keeps flow smooth and limits Work Item Age spikes.
  - _Rationale ID_: Benar: Menyesuaikan ukuran item terhadap SLE menjaga aliran lancar dan mencegah lonjakan Work Item Age.
- [   ] `opt_3`: **EN:** Raise the team SLE to 35 days so giant epics fit one loose target. | **ID:** Naikkan SLE tim menjadi 35 hari agar epik raksasa dan perbaikan bug kecil berbagi target yang longgar.
  - _Rationale EN_: Inflating the SLE destroys customer predictability instead of improving slicing discipline.
  - _Rationale ID_: Melebarkan SLE merusak kepastian bagi pemangku kepentingan alih-alih memperbaiki pemecahan kerja.

- **Explanation (EN)**: Right-sizing ensures items pulled across the commitment point can flow steadily through WIP-limited stages and finish predictably within the established SLE.
- **Explanation (ID)**: Right-sizing memastikan item yang ditarik mampu mengalir mulus melintasi tahap berbatas WIP dan selesai tepat waktu sesuai SLE.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0027 — pk_system_design | L5 (Evaluate / complex_case)

- **EN Stem**: At a retail bank, a Core Ledger API team and a Mobile Banking team run separate Kanban boards. Both squads hit high internal Throughput, yet customer features still take 6 weeks because cards stall invisibly in inter-team handoff emails. What structural redesign addresses this?
- **ID Stem**: Di sebuah bank ritel, tim API Core Ledger dan tim Mobile Banking menjalankan papan Kanban terpisah. Keduanya mencatat Throughput internal tinggi, namun fitur nasabah tetap memakan waktu 6 minggu karena kartu tertahan tak terlihat di email serah terima. Desain ulang mana yang mengatasi ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Defining and Visualizing a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assign a dedicated project coordinator to email daily Excel status sheets between both team leads. | **ID:** Tunjuk koordinator proyek khusus untuk mengirim spreadsheet status harian via email ke kedua pemimpin tim.
  - _Rationale EN_: Manual status emails add administrative overhead without limiting inter-team handoff queues.
  - _Rationale ID_: Email status manual menambah beban administratif tanpa membatasi antrean serah terima antar-tim.
- [   ] `opt_1`: **EN:** Lower each squad’s local column WIP limits independently while keeping handoff emails private. | **ID:** Turunkan batas WIP kolom lokal tiap skuad secara terpisah sambil tetap memakai email serah terima.
  - _Rationale EN_: Optimizing local boards in isolation misses the largest delay sitting between teams.
  - _Rationale ID_: Mengoptimalkan papan lokal secara terpisah mengabaikan waktu tunggu terbesar di antara kedua tim.
- [   ] `opt_2`: **EN:** Pause Mobile Banking replenishment completely until Core Ledger clears every API ticket for the year. | **ID:** Hentikan pengisian ulang Mobile Banking total hingga Core Ledger menuntaskan seluruh tiket API tahunan.
  - _Rationale EN_: Freezing mobile delivery annually breaks continuous value flow instead of synchronizing cross-team pull.
  - _Rationale ID_: Menghentikan alur mobile setahun penuh merusak aliran nilai ketimbang menyinkronkan tarikan lintas tim.
- [KEY] `opt_3`: **EN:** Map the shared end-to-end flow across both squads with explicit handoff states. | **ID:** Petakan alur bersama lintas tim beserta status serah terima eksplisit.
  - _Rationale EN_: Correct: End-to-end visualization exposes inter-team queues and shifts improvement to total value flow.
  - _Rationale ID_: Benar: Visualisasi ujung ke ujung menyingkap antrean antar-tim dan mengarahkan perbaikan pada nilai total.

- **Explanation (EN)**: Kanban optimizes value across the whole delivery system. Visualizing shared workflow boundaries and holding joint flow reviews reveals handoff queues that isolated local boards conceal.
- **Explanation (ID)**: Kanban mengoptimalkan nilai pada keseluruhan sistem pengiriman; memvisualisasikan alur lintas tim menyingkap antrean serah terima yang sebelumnya tersembunyi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0028 — pk_system_design | L2 (Apply / situational_judgment)

- **EN Stem**: Over three weeks, a data engineering platform squad routinely drags extra items into columns capped at WIP 4, pushing actual counts to 7 without discussion. How should the team handle WIP limits when genuine exceptions arise?
- **ID Stem**: Selama tiga minggu, skuad platform rekayasa data kerap menyeret item ekstra ke kolom berbatas WIP 4 hingga mencapai 7 tanpa diskusi. Bagaimana tim sebaiknya menangani batas WIP ketika pengecualian nyata muncul?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Controlling Work in Progress (WIP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Require an explicit team policy for rare overrides and focus immediately on reducing WIP back under cap. | **ID:** Tetapkan kebijakan tim eksplisit untuk pengecualian jarang lalu fokus menurunkan WIP kembali ke bawah batas.
  - _Rationale EN_: Correct: WIP limits are not physical walls, but breaching them must be intentional, visible, and followed by rapid WIP reduction.
  - _Rationale ID_: Benar: Pelanggaran batas WIP harus melalui kesepakatan eksplisit yang diikuti upaya cepat menurunkan WIP kembali.
- [   ] `opt_1`: **EN:** Lock digital board drag-and-drop permanently via admin settings so breaches are technologically impossible. | **ID:** Kunci fitur seret kartu di alat papan secara permanen lewat pengaturan admin agar pelanggaran mustahil terjadi.
  - _Rationale EN_: Rigid tool locks encourage teams to work off-board in hidden spreadsheets when emergencies hit.
  - _Rationale ID_: Penguncian alat yang kaku mendorong anggota bekerja diam-diam di luar papan saat situasi mendesak.
- [   ] `opt_2`: **EN:** Raise every column WIP limit permanently to 8 so the board stops showing red warning indicators. | **ID:** Naikkan batas WIP semua kolom secara permanen menjadi 8 agar papan berhenti menampilkan peringatan merah.
  - _Rationale EN_: Raising limits solely to silence warnings eliminates the tension needed to expose bottlenecks.
  - _Rationale ID_: Menaikkan batas demi mematikan peringatan menghilangkan sinyal yang menampakkan hambatan.
- [   ] `opt_3`: **EN:** Treat WIP limits as optional monthly averages rather than active daily constraints. | **ID:** Perlakukan batas WIP sebagai rata-rata bulanan opsional alih-alih kendali harian yang aktif.
  - _Rationale EN_: Passive averages fail to trigger daily swarming and pull discipline.
  - _Rationale ID_: Rata-rata pasif gagal memicu kolaborasi harian dan disiplin sistem tarik.

- **Explanation (EN)**: WIP limits serve as collaborative guardrails. If the team explicitly decides an exception is warranted, the breach stays visible and the team swarms to bring WIP back within the limit.
- **Explanation (ID)**: Batas WIP adalah pagar pengaman kolaboratif. Jika pengecualian disepakati secara sadar, kondisi tersebut tetap tampak jelas dan tim berfokus menurunkan WIP kembali.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0029 — pk_system_design | L1 (Understand / conceptual)

- **EN Stem**: A creative agency operations board lists 120 unapproved campaign concepts in an "Options" column upstream of the commitment point. Should those 120 concepts count toward the delivery team’s active WIP limit?
- **ID Stem**: Papan operasional agensi kreatif memuat 120 konsep kampanye yang belum disetujui di kolom "Options" sebelum titik komitmen. Apakah ke-120 konsep tersebut dihitung ke dalam batas WIP aktif tim pengiriman?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Work in Progress (WIP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** No, because creative agencies only track Throughput and never measure active WIP. | **ID:** Tidak, karena agensi kreatif hanya melacak Throughput dan tidak pernah mengukur WIP aktif.
  - _Rationale EN_: Creative teams use WIP limits too; the exclusion occurs because the items have not passed Started.
  - _Rationale ID_: Tim kreatif tetap memakai batas WIP; pengecualian terjadi karena item belum melewati titik Started.
- [KEY] `opt_1`: **EN:** No; WIP counts only items past Started, excluding upstream uncommitted ideas. | **ID:** Tidak; WIP hanya menghitung item lewat Started, di luar ide hulu.
  - _Rationale EN_: Correct: By definition in The Kanban Guide, WIP counts items between the Started and Finished boundaries.
  - _Rationale ID_: Benar: Sesuai definisi The Kanban Guide, WIP menghitung item yang berada di antara batas Started dan Finished.
- [   ] `opt_2`: **EN:** Yes; every idea logged anywhere on the digital board consumes engineering WIP. | **ID:** Ya; setiap ide yang dicatat di mana saja pada papan digital mengonsumsi WIP rekayasa.
  - _Rationale EN_: Counting uncommitted ideas as WIP conflates backlog options with active started work.
  - _Rationale ID_: Menghitung ide yang belum disepakati sebagai WIP mencampurkan backlog opsi dengan pekerjaan aktif.
- [   ] `opt_3`: **EN:** Yes, unless the agency labels the Options column as an Expedite buffer. | **ID:** Ya, kecuali jika agensi melabeli kolom Options tersebut sebagai penyangga Expedite.
  - _Rationale EN_: Expedite is a service class for active urgent items, not an uncommitted upstream pool.
  - _Rationale ID_: Expedite adalah kelas layanan untuk item mendesak aktif, bukan kumpulan opsi hulu.

- **Explanation (EN)**: In The Kanban Guide, Work in Progress (WIP) is strictly the number of work items started but not finished. Upstream options awaiting commitment sit outside WIP limits and Cycle Time clocks.
- **Explanation (ID)**: Dalam The Kanban Guide, WIP adalah jumlah item yang sudah dimulai tetapi belum selesai. Opsi hulu sebelum titik komitmen tidak dihitung sebagai WIP aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0030 — pk_system_design | L3 (Analyze / analytical)

- **EN Stem**: A 5-person HealthTech API squad splits its board into five horizontal swimlanes—Features, Bugs, Tech Debt, Docs, and Security—giving each lane separate column limits that sum to 15 items total. Even when zero Security items exist, Bugs stall while engineers wait. What design flaw occurred?
- **ID Stem**: Skuad API HealthTech beranggotakan 5 orang membagi papannya menjadi lima swimlane horizontal—Fitur, Bug, Utang Teknis, Dokumen, dan Keamanan—dengan batas kolom terpisah berjumlah total 15 item. Saat item Keamanan nol, Bug tetap macet menunggu kapasitas. Cacat desain apa yang terjadi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Defining and Visualizing a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Tech Debt and Docs should always be excluded from boards so Features retain 100% capacity. | **ID:** Utang Teknis dan Dokumen harus selalu dikeluarkan dari papan agar Fitur mendapat kapasitas 100%.
  - _Rationale EN_: Hiding real work off-board destroys WIP transparency and skews flow metrics.
  - _Rationale ID_: Menyembunyikan pekerjaan nyata di luar papan merusak transparansi WIP dan metrik aliran.
- [   ] `opt_1`: **EN:** Adding a sixth swimlane for Urgent Fixes would resolve idle capacity across the board. | **ID:** Menambah swimlane keenam untuk Perbaikan Mendesak akan mengatasi kapasitas menganggur di papan.
  - _Rationale EN_: Adding another fragmented lane increases total WIP further.
  - _Rationale ID_: Menambah jalur terpecah lainnya justru memperbesar total WIP sistem.
- [KEY] `opt_2`: **EN:** Over-fragmented swimlane limits inflated total WIP and locked capacity into idle lanes. | **ID:** Batas swimlane yang terpecah-pecah menggembungkan total WIP dan mengunci kapasitas pada jalur menganggur.
  - _Rationale EN_: Correct: Rigid per-lane limits inflate total WIP and prevent engineers from flowing across work types.
  - _Rationale ID_: Benar: Batas kaku per jalur memperbesar total WIP dan menghalangi tim membantu lintas jenis pekerjaan.
- [   ] `opt_3`: **EN:** The Kanban Guide forbids visual swimlanes when a team handles both features and bugs. | **ID:** The Kanban Guide melarang swimlane visual bila satu tim menangani fitur sekaligus bug.
  - _Rationale EN_: Visual categorization via colors or lanes is fine; the issue is rigid fragmented WIP limits summing to 15.
  - _Rationale ID_: Kategorisasi visual lewat warna atau jalur diperbolehkan; kesalahannya adalah pemecahan batas WIP yang kaku.

- **Explanation (EN)**: Vertical column WIP limits across the whole team preserve shared capacity; swimlanes or card colors can distinguish work types visually without locking idle quotas per category.
- **Explanation (ID)**: Batas WIP kolom vertikal lintas jenis pekerjaan menjaga fleksibilitas kapasitas bersama, sementara warna atau jalur visual cukup dipakai untuk membedakan tipe item.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0031 — pk_system_design | L2 (Apply / situational_judgment)

- **EN Stem**: A telecom billing squad frequently waits 5 to 12 days for partner carrier sandbox validation, yet keeps those tickets inside an undifferentiated "Testing" column. How should the team refine its board visualization?
- **ID Stem**: Skuad penagihan telekomunikasi kerap menunggu 5 hingga 12 hari untuk validasi sandbox operator mitra, namun tetap menaruh tiket itu di kolom "Testing" yang tidak dibedakan. Bagaimana tim sebaiknya menyempurnakan visualisasi papannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Defining and Visualizing a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pause the Cycle Time clock while waiting on partner carriers so internal metrics look cleaner. | **ID:** Jeda penghitung Cycle Time selama menunggu operator mitra agar metrik internal terlihat lebih bersih.
  - _Rationale EN_: Pausing clocks distorts true end-to-end customer Cycle Time and SLE forecasts.
  - _Rationale ID_: Menjeda waktu siklus merusak kejujuran metrik Cycle Time dan ramalan SLE bagi pemangku kepentingan.
- [   ] `opt_1`: **EN:** Archive waiting tickets and recreate brand-new IDs once partner carriers reply. | **ID:** Arsipkan tiket yang menunggu lalu buat ID baru sepenuhnya setelah operator mitra membalas.
  - _Rationale EN_: Recreating tickets erases true Work Item Age and fabricates artificially short Cycle Times.
  - _Rationale ID_: Membuat tiket baru menghapus catatan Work Item Age asli dan memalsukan kecepatan selesai.
- [   ] `opt_2`: **EN:** Remove partner validation from the workflow completely and deploy unverified billing updates. | **ID:** Hapus validasi mitra dari alur kerja sepenuhnya dan terapkan pembaruan penagihan tanpa verifikasi.
  - _Rationale EN_: Skipping required integration validation causes production defects rather than fixing wait flow.
  - _Rationale ID_: Menghapus verifikasi wajib justru menimbulkan cacat produksi alih-alih memperbaiki aliran.
- [KEY] `opt_3`: **EN:** Visualize external validation waiting explicitly to expose and shrink delays. | **ID:** Visualisasikan antrean validasi eksternal untuk menyingkap dan menekan jeda.
  - _Rationale EN_: Correct: Making hidden wait states explicit exposes where time actually goes so the team can improve end-to-end flow.
  - _Rationale ID_: Benar: Memvisualisasikan status tunggu secara eksplisit menyingkap sumber keterlambatan guna perbaikan bersama.

- **Explanation (EN)**: Making all workflow states—including external wait stages—visible without stopping the clock allows teams to quantify delay impact and negotiate better carrier SLAs.
- **Explanation (ID)**: Menampilkan seluruh status kerja termasuk penantian eksternal tanpa menghentikan waktu siklus memungkinkan tim mengukur dampak penundaan dan memperbaiki SLA mitra.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0032 — pk_system_design | L4 (Evaluate / situational_judgment)

- **EN Stem**: An agile coach tells a 6-person logistics marketplace squad that Kanban requires setting column WIP limits strictly to "headcount minus one", regardless of pair programming or item dependencies. How should the team calibrate its initial WIP limits?
- **ID Stem**: Seorang pelatih agile memberi tahu skuad lokapasar logistik beranggotakan 6 orang bahwa Kanban mewajibkan batas WIP kolom persis "jumlah anggota dikurangi satu", tanpa melihat praktik pair programming atau ketergantungan. Bagaimana tim sebaiknya mengkalibrasi batas WIP awalnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Controlling Work in Progress (WIP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Pick a lower starting WIP cap and refine it empirically using flow metrics. | **ID:** Pilih batas awal lebih ketat lalu kalibrasi empiris lewat data aliran.
  - _Rationale EN_: Correct: No single formula fits every context; starting deliberately tight and inspecting flow reveals the right balance.
  - _Rationale ID_: Benar: Tidak ada rumus tunggal baku; mulai dengan batas terukur lalu evaluasi melalui metrik aliran aktual.
- [   ] `opt_1`: **EN:** Enforce the "headcount minus one" rule permanently because ProKanban mandates that exact ratio. | **ID:** Terapkan aturan "jumlah anggota dikurangi satu" selamanya karena ProKanban mewajibkan rasio tersebut.
  - _Rationale EN_: The Kanban Guide mandates controlling WIP, not a rigid arithmetic formula.
  - _Rationale ID_: The Kanban Guide mewajibkan pengendalian WIP tanpa menetapkan rumus aritmetika kaku.
- [   ] `opt_2`: **EN:** Start with a WIP limit of 25 and lower it by one item every six months until delays disappear. | **ID:** Mulai dengan batas WIP 25 lalu turunkan satu item setiap enam bulan sampai keterlambatan hilang.
  - _Rationale EN_: An excessively loose cap exerts zero pull discipline and delays learning for years.
  - _Rationale ID_: Batas awal yang terlalu longgar tidak memicu tarikan maupun pembelajaran cepat.
- [   ] `opt_3`: **EN:** Set WIP limits equal to average monthly Throughput so every column clears once a month. | **ID:** Samakan batas WIP dengan rata-rata Throughput bulanan agar tiap kolom bersih sebulan sekali.
  - _Rationale EN_: Monthly Throughput is a rate over 30 days, not an appropriate concurrent inventory cap.
  - _Rationale ID_: Throughput bulanan adalah laju keluaran 30 hari, bukan ukuran batas pekerjaan paralel.

- **Explanation (EN)**: Effective WIP limits vary by collaboration style (e.g., pairing/mobbing), item granularity, and system dependencies. Start with a disciplined baseline and adjust empirically.
- **Explanation (ID)**: Batas WIP efektif bergantung pada pola kolaborasi, ukuran item, dan ketergantungan; tetapkan nilai awal yang cukup menantang lalu kalibrasi secara empiris.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0033 — pk_system_design | L1 (Understand / conceptual)

- **EN Stem**: At an energy grid software firm, executives outside the delivery team rewrite column pull criteria during a quarterly offsite and email the new Definition of Workflow as a mandate. Under The Kanban Guide, who should own and evolve workflow policies?
- **ID Stem**: Di perusahaan perangkat lunak jaringan listrik, eksekutif di luar tim pengiriman menulis ulang kriteria tarik kolom saat rapat luar kantor lalu mengirimkannya sebagai instruksi. Menurut The Kanban Guide, siapa yang semestinya memiliki dan menyempurnakan kebijakan alur kerja?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Defining and Visualizing a Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** External Kanban trainers must certify any policy revision before it takes effect on the board. | **ID:** Pelatih Kanban eksternal harus mensertifikasi setiap revisi kebijakan sebelum berlaku di papan.
  - _Rationale EN_: No external trainer sign-off exists in Kanban governance.
  - _Rationale ID_: Tidak ada kewajiban pengesahan pelatih eksternal dalam tata kelola Kanban.
- [KEY] `opt_1`: **EN:** Those operating the workflow collaborate to inspect and adapt the DoW. | **ID:** Pelaksana alur kerja itulah yang menginspeksi dan mengadaptasi DoW.
  - _Rationale EN_: Correct: Shared ownership by the team operating the workflow ensures policies reflect reality and drive commitment.
  - _Rationale ID_: Benar: Kepemilikan bersama oleh pelaksana alur kerja memastikan kebijakan realistis dan dipatuhi.
- [   ] `opt_2`: **EN:** A central PMO governance board should lock all team Definition of Workflow documents annually. | **ID:** Dewan tata kelola PMO pusat harus mengunci seluruh dokumen Definition of Workflow tim setiap tahun.
  - _Rationale EN_: Top-down annual locks impede fast empirical adaptation by those closest to the flow.
  - _Rationale ID_: Penguncian tahunan dari atas menghambat adaptasi cepat oleh tim pelaksana.
- [   ] `opt_3`: **EN:** Only the product sponsor may modify column definitions, while engineers only edit ticket descriptions. | **ID:** Hanya sponsor produk yang boleh mengubah definisi kolom sementara insinyur hanya menyunting deskripsi tiket.
  - _Rationale EN_: Excluding engineers removes critical operational perspective on technical flow constraints.
  - _Rationale ID_: Mengecualikan insinyur menghilangkan pemahaman teknis mengenai kendala aliran nyata.

- **Explanation (EN)**: Because Kanban relies on active collaboration around explicit policies, the members operating within the workflow must collectively define, inspect, and evolve their Definition of Workflow.
- **Explanation (ID)**: Karena Kanban mengandalkan kolaborasi aktif atas kebijakan eksplisit, anggota yang bekerja di dalam alur itulah yang merumuskan, meninjau, dan memperbaikinya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0034 — pk_system_design | L4 (Evaluate / analytical)

- **EN Stem**: A regulatory reporting team has an 85th-percentile SLE of 10 business days and faces a mandatory statutory tax-schema update due in exactly 40 business days. When should the team pull this Fixed-Date item across its commitment point?
- **ID Stem**: Tim pelaporan regulasi memiliki SLE persentil ke-85 selama 10 hari kerja dan menghadapi pembaruan skema pajak wajib yang jatuh tempo tepat 40 hari kerja lagi. Kapan tim sebaiknya menarik item Fixed-Date ini melewati titik komitmen?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Service Level Expectation (SLE) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wait until 3 days before the deadline and trigger Expedite status to bypass all WIP caps. | **ID:** Tunggu hingga 3 hari sebelum tenggat lalu aktifkan status Expedite guna melewati semua batas WIP.
  - _Rationale EN_: Creating an artificial emergency disrupts Standard flow and risks missing the statutory date.
  - _Rationale ID_: Menciptakan kondisi darurat buatan mengganggu aliran Standar dan berisiko melewati tenggat.
- [   ] `opt_1`: **EN:** Use the team’s mean Cycle Time minus two days so engineers finish just in time. | **ID:** Gunakan rata-rata Cycle Time tim dikurangi dua hari agar insinyur selesai tepat mepet waktu.
  - _Rationale EN_: Mean Cycle Time often sits near 50% or lower probability—far too risky for a hard regulatory deadline.
  - _Rationale ID_: Rata-rata Cycle Time memiliki peluang gagal terlalu tinggi untuk tenggat kepatuhan yang keras.
- [KEY] `opt_2`: **EN:** Pull roughly 10–12 business days pre-deadline, anchored to the 85th SLE. | **ID:** Tarik 10–12 hari kerja sebelum tenggat sesuai SLE persentil ke-85.
  - _Rationale EN_: Correct: Pulling right before the SLE window gives high confidence of on-time completion without bloating WIP prematurely.
  - _Rationale ID_: Benar: Menarik menjelang jendela SLE memberi keyakinan tinggi selesai tepat waktu tanpa membebani WIP terlalu dini.
- [   ] `opt_3`: **EN:** Pull immediately 40 days early and let it sit slowly in In Progress alongside other tasks. | **ID:** Tarik segera 40 hari lebih awal dan biarkan mengalir pelan di In Progress bersama tugas lain.
  - _Rationale EN_: Pulling 40 days early ties up WIP capacity unnecessarily and exposes the item to scope churn.
  - _Rationale ID_: Menarik 40 hari terlalu awal menyita kapasitas WIP dan membuat item rentan terhadap perubahan.

- **Explanation (EN)**: Using the 85th-percentile SLE (plus a modest safety margin if compliance risk is severe) schedules Fixed-Date pulls at the latest responsible moment without crowding current WIP.
- **Explanation (ID)**: Menggunakan SLE persentil ke-85 (ditambah penyangga wajar untuk risiko regulasi tinggi) menentukan waktu tarik terbaik tanpa memperbesar WIP secara prematur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0035 — pk_system_design | L2 (Apply / situational_judgment)

- **EN Stem**: An insurance underwriting Scrum Team commits to 14 items in its Sprint Backlog during Sprint Planning, then immediately drags all 14 cards into "In Development" on Day 1 so every developer claims two tickets. How does Scrum with Kanban correct this?
- **ID Stem**: Tim Scrum underwriting asuransi menyepakati 14 item dalam Sprint Backlog saat Sprint Planning, lalu langsung menyeret seluruh 14 kartu ke kolom "In Development" pada Hari ke-1 sehingga tiap pengembang memegang dua tiket. Bagaimana Scrum dengan Kanban membenahi hal ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Kanban Practices in Scrum | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Set the active column WIP limit to 14 so the board matches total Sprint Backlog size. | **ID:** Tetapkan batas WIP kolom aktif sebesar 14 agar papan sama persis dengan ukuran total Sprint Backlog.
  - _Rationale EN_: Setting WIP equal to the entire Sprint Backlog eliminates pull control and recreates Day-1 batching.
  - _Rationale ID_: Menyamakan batas WIP dengan seluruh Sprint Backlog menghilangkan kendali tarik dan memicu tumpukan.
- [   ] `opt_1`: **EN:** Drop Sprint Planning and let Developers pull directly from the Product Backlog whenever ready. | **ID:** Hapus Sprint Planning dan biarkan Developers menarik langsung dari Product Backlog kapan saja.
  - _Rationale EN_: Skipping Sprint Planning abandons core Scrum empiricism and Sprint Goal alignment.
  - _Rationale ID_: Menghapus Sprint Planning melanggar kerangka Scrum dan mengabaikan Sprint Goal.
- [   ] `opt_2`: **EN:** Assign two items per developer up front to guarantee everyone stays busy during Sprint Review. | **ID:** Tetapkan dua item per pengembang sejak awal demi menjamin semua sibuk sampai Sprint Review.
  - _Rationale EN_: Pre-allocating parallel items to individuals causes context switching and late end-of-Sprint pileups.
  - _Rationale ID_: Membagi tugas paralel ke tiap individu sejak awal memicu perpindahan konteks dan penumpukan.
- [KEY] `opt_3`: **EN:** Hold unstarted items in Ready and pull sequentially under column WIP caps. | **ID:** Simpan item di Ready lalu tarik bertahap sesuai batas WIP kolom.
  - _Rationale EN_: Correct: Sprint Backlog items wait in the input queue and are pulled sequentially as WIP capacity frees up.
  - _Rationale ID_: Benar: Item Sprint Backlog menunggu di antrean masuk dan ditarik bertahap saat ruang batas WIP tersedia.

- **Explanation (EN)**: Under The Kanban Guide for Scrum Teams, the Sprint Backlog defines what the team plans to achieve for the Sprint Goal, while active WIP limits control how many items flow concurrently at any moment.
- **Explanation (ID)**: Dalam The Kanban Guide for Scrum Teams, Sprint Backlog berisi rencana pencapaian Sprint Goal, sedangkan batas WIP aktif mengatur seberapa banyak item yang dikerjakan bersamaan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0036 — pk_flow_metrics | L1 (Understand / conceptual)

- **EN Stem**: An e-learning platform manager proposes measuring Cycle Time by summing only active keyboard coding hours logged in Jira while stripping out review wait days. Under The Kanban Guide, how is Cycle Time properly defined?
- **ID Stem**: Seorang manajer platform e-learning mengusulkan pengukuran Cycle Time dengan menjumlahkan jam ketik kode aktif di Jira sambil membuang hari tunggu ulasan. Menurut The Kanban Guide, bagaimana Cycle Time didefinisikan secara tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Cycle Time | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Total elapsed time from when a work item enters Started until it crosses Finished, including waits. | **ID:** Total waktu berlalu sejak item melewati titik Started hingga mencapai Finished, termasuk waktu tunggu.
  - _Rationale EN_: Correct: Cycle Time measures elapsed time across the entire defined workflow, wait queues included.
  - _Rationale ID_: Benar: Cycle Time mengukur durasi kalender penuh sepanjang alur kerja dari Started hingga Finished, termasuk antrean.
- [   ] `opt_1`: **EN:** Pure hands-on engineering touch time excluding QA queues, code reviews, and blocked periods. | **ID:** Waktu kerja langsung insinyur semata tanpa antrean QA, ulasan kode, maupun periode terhambat.
  - _Rationale EN_: Excluding waits measures touch time, hiding the queue delays that actually drive customer wait.
  - _Rationale ID_: Membuang waktu tunggu hanya mengukur waktu sentuh aktif dan menyembunyikan penundaan nyata.
- [   ] `opt_2`: **EN:** The count of finished story points delivered across an entire calendar month. | **ID:** Jumlah story point tuntas yang dikirimkan selama satu bulan kalender penuh.
  - _Rationale EN_: Completed counts per period describe Throughput (in items, not points), whereas Cycle Time measures elapsed duration.
  - _Rationale ID_: Jumlah penyelesaian per periode menggambarkan Throughput, bukan durasi Cycle Time.
- [   ] `opt_3`: **EN:** Only the duration an unstarted request spends waiting inside the Product Backlog prior to commitment. | **ID:** Hanya durasi permintaan yang belum dimulai saat menunggu di dalam Product Backlog sebelum komitmen.
  - _Rationale EN_: Pre-commitment waiting lies before the Started boundary of Cycle Time.
  - _Rationale ID_: Masa tunggu sebelum komitmen berada di luar jendela pengukuran Cycle Time.

- **Explanation (EN)**: The Kanban Guide defines Cycle Time as the elapsed time between when a work item starts and when it finishes. Wait queues inside the workflow are integral to Cycle Time because customers experience total elapsed delay.
- **Explanation (ID)**: The Kanban Guide mendefinisikan Cycle Time sebagai waktu berlalu antara titik Mulai dan Selesai suatu item kerja, termasuk seluruh waktu tunggu di dalam alur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0037 — pk_flow_metrics | L1 (Understand / conceptual)

- **EN Stem**: A SaaS billing team reviews Cycle Time scatterplots every Friday after items finish, yet regularly misses active cards stalling in Staging for two weeks. Which core Kanban metric provides a real-time leading signal for items still in progress?
- **ID Stem**: Tim penagihan SaaS meninjau scatterplot Cycle Time setiap Jumat setelah item selesai, namun sering luput melihat kartu aktif yang macet di Staging selama dua minggu. Metrik Kanban inti mana yang menjadi sinyal awal real-time untuk item yang masih berjalan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Work Item Age | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Velocity Burn-Up, projecting remaining story points across future Sprints. | **ID:** Velocity Burn-Up, yang memproyeksikan sisa story point lintas Sprint mendatang.
  - _Rationale EN_: Story-point burn-ups do not pinpoint active items aging past workflow percentiles.
  - _Rationale ID_: Burn-up berbasis story point tidak menyoroti item aktif yang menua di alur kerja.
- [KEY] `opt_1`: **EN:** Work Item Age, measuring elapsed time since each currently uncompleted item started. | **ID:** Work Item Age, yang mengukur waktu berlalu sejak tiap item yang belum selesai tersebut dimulai.
  - _Rationale EN_: Correct: Work Item Age surfaces aging active items immediately so teams can intervene before SLE is breached.
  - _Rationale ID_: Benar: Work Item Age memantau usia item yang masih berjalan agar tim dapat bertindak sebelum SLE terlampaui.
- [   ] `opt_2`: **EN:** Cumulative Throughput, counting total cards closed since the product launched. | **ID:** Cumulative Throughput, yang menghitung total kartu tertutup sejak produk diluncurkan.
  - _Rationale EN_: Cumulative Throughput tracks completed history and does not highlight individual stalled WIP items.
  - _Rationale ID_: Cumulative Throughput mencatat riwayat penyelesaian tanpa menyoroti item WIP yang macet.
- [   ] `opt_3`: **EN:** Flow Efficiency, calculated at quarter-end by dividing coding hours by total calendar duration. | **ID:** Flow Efficiency, yang dihitung di akhir kuartal dengan membagi jam kode terhadap durasi kalender.
  - _Rationale EN_: Flow Efficiency is a retrospective ratio rather than a daily per-item aging alert.
  - _Rationale ID_: Flow Efficiency merupakan rasio retrospektif, bukan sinyal peringatan usia per item aktif.

- **Explanation (EN)**: Work Item Age is the elapsed time between when a work item started and the current time. Because it tracks active WIP daily, it serves as the primary leading indicator for active flow management.
- **Explanation (ID)**: Work Item Age adalah waktu berlalu dari saat item dimulai hingga detik ini. Karena memantau WIP aktif secara langsung, ia menjadi indikator awal utama dalam kendali aliran.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0038 — pk_flow_metrics | L2 (Apply / analytical)

- **EN Stem**: A fintech API squad maintains stable steady-state flow with an Average WIP of 15 active items and an Average Throughput of 3 completed items per week. Using Little’s Law, what is the team’s Average Cycle Time?
- **ID Stem**: Sebuah skuad API fintech menjaga aliran kondisi mapan dengan rata-rata WIP 15 item aktif dan rata-rata Throughput 3 item selesai per minggu. Menggunakan Hukum Little, berapakah rata-rata Cycle Time tim tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Little’s Law | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 0.20 weeks | **ID:** 0,20 minggu
  - _Rationale EN_: Dividing Throughput by WIP (3 / 15) yields completion rate per WIP item rather than Cycle Time.
  - _Rationale ID_: Membagi Throughput dengan WIP (3 / 15) menghasilkan rasio penyelesaian, bukan Cycle Time.
- [   ] `opt_1`: **EN:** 12.00 weeks | **ID:** 12,00 minggu
  - _Rationale EN_: Subtracting Throughput from WIP (15 − 3) mixes incompatible units of items and items/week.
  - _Rationale ID_: Mengurangi WIP dengan Throughput (15 − 3) mencampur satuan item dengan item/minggu.
- [KEY] `opt_2`: **EN:** 5.00 weeks | **ID:** 5,00 minggu
  - _Rationale EN_: Correct: Average Cycle Time = Average WIP (15) / Average Throughput (3/week) = 5.00 weeks.
  - _Rationale ID_: Benar: Rata-rata Cycle Time = WIP rata-rata (15) / Throughput rata-rata (3/minggu) = 5,00 minggu.
- [   ] `opt_3`: **EN:** 45.00 weeks | **ID:** 45,00 minggu
  - _Rationale EN_: Multiplying WIP by Throughput (15 × 3) inverts the Little’s Law relationship.
  - _Rationale ID_: Mengalikan WIP dengan Throughput (15 × 3) membalikkan hubungan Hukum Little.

- **Explanation (EN)**: Under Little’s Law (Avg WIP = Avg Throughput × Avg Cycle Time), solving for Cycle Time gives 15 / 3 = 5.00 weeks.
- **Explanation (ID)**: Berdasarkan Hukum Little (Avg WIP = Avg Throughput × Avg Cycle Time), rata-rata Cycle Time adalah 15 / 3 = 5,00 minggu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0039 — pk_flow_metrics | L2 (Apply / analytical)

- **EN Stem**: A logistics operations squad delivers an average Throughput of 2.5 items per day and aims to maintain an Average Cycle Time of 6 days under steady flow. According to Little’s Law, what Average WIP corresponds to this flow state?
- **ID Stem**: Skuad operasional logistik menghasilkan rata-rata Throughput 2,5 item per hari dan menargetkan rata-rata Cycle Time 6 hari dalam aliran stabil. Menurut Hukum Little, berapakah rata-rata WIP yang sesuai dengan kondisi aliran ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Little’s Law | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 2.40 items | **ID:** 2,40 item
  - _Rationale EN_: Dividing Cycle Time by Throughput (6 / 2.5) produces wrong units (days²/item).
  - _Rationale ID_: Membagi Cycle Time dengan Throughput (6 / 2,5) menghasilkan satuan yang keliru.
- [   ] `opt_1`: **EN:** 8.50 items | **ID:** 8,50 item
  - _Rationale EN_: Adding Throughput and Cycle Time (2.5 + 6) combines incompatible units.
  - _Rationale ID_: Menjumlahkan Throughput dan Cycle Time (2,5 + 6) menggabungkan dua satuan berbeda.
- [   ] `opt_2`: **EN:** 30 items | **ID:** 30 item
  - _Rationale EN_: 30 items at 2.5 items/day would stretch Average Cycle Time to 12 days, double the target.
  - _Rationale ID_: 30 item pada laju 2,5 item/hari akan memperpanjang Cycle Time menjadi 12 hari, dua kali target.
- [KEY] `opt_3`: **EN:** 15 items | **ID:** 15 item
  - _Rationale EN_: Correct: Avg WIP = Avg Throughput (2.5/day) × Avg Cycle Time (6 days) = 15 items.
  - _Rationale ID_: Benar: Rata-rata WIP = Throughput (2,5/hari) × Cycle Time (6 hari) = 15 item.

- **Explanation (EN)**: Rearranging Little’s Law gives Avg WIP = Avg Throughput × Avg Cycle Time = 2.5 × 6 = 15 items.
- **Explanation (ID)**: Berdasarkan Hukum Little, rata-rata WIP = Throughput × Cycle Time = 2,5 × 6 = 15 item.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0040 — pk_flow_metrics | L2 (Apply / analytical)

- **EN Stem**: Over a stable 12-week observation window, a cloud SRE team sustains an Average WIP of 18 infrastructure tasks and records an Average Cycle Time of 4.5 weeks. What is the team’s Average Throughput?
- **ID Stem**: Selama jendela pengamatan stabil 12 minggu, tim cloud SRE mempertahankan rata-rata WIP 18 tugas infrastruktur dan mencatat rata-rata Cycle Time 4,5 minggu. Berapakah rata-rata Throughput tim tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Little’s Law | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 4.00 items per week | **ID:** 4,00 item per minggu
  - _Rationale EN_: Correct: Avg Throughput = Avg WIP (18) / Avg Cycle Time (4.5 weeks) = 4.00 items/week.
  - _Rationale ID_: Benar: Rata-rata Throughput = WIP (18) / Cycle Time (4,5 minggu) = 4,00 item/minggu.
- [   ] `opt_1`: **EN:** 0.25 items per week | **ID:** 0,25 item per minggu
  - _Rationale EN_: Dividing Cycle Time by WIP (4.5 / 18) inverts the ratio.
  - _Rationale ID_: Membagi Cycle Time dengan WIP (4,5 / 18) membalikkan rumus Hukum Little.
- [   ] `opt_2`: **EN:** 81.00 items per week | **ID:** 81,00 item per minggu
  - _Rationale EN_: Multiplying 18 × 4.5 confuses the formula structure.
  - _Rationale ID_: Mengalikan 18 × 4,5 keliru menerapkan struktur rumus Hukum Little.
- [   ] `opt_3`: **EN:** 1.50 items per week | **ID:** 1,50 item per minggu
  - _Rationale EN_: Dividing WIP by the 12-week observation window (18 / 12) ignores Cycle Time completely.
  - _Rationale ID_: Membagi WIP dengan panjang jendela 12 minggu (18 / 12) mengabaikan Cycle Time.

- **Explanation (EN)**: By Little’s Law, Average Throughput = Average WIP / Average Cycle Time = 18 / 4.5 = 4.00 items/week.
- **Explanation (ID)**: Berdasarkan Hukum Little, rata-rata Throughput = WIP / Cycle Time = 18 / 4,5 = 4,00 item/minggu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0041 — pk_flow_metrics | L2 (Apply / analytical)

- **EN Stem**: An enterprise IT service team traces a change request whose total Cycle Time from Started to Finished is 80 business hours, of which only 12 hours represent hands-on work while 68 hours were spent waiting in queues. What is the item’s Flow Efficiency?
- **ID Stem**: Tim layanan TI perusahaan menelusuri permintaan perubahan dengan total Cycle Time dari Started hingga Finished sebesar 80 jam kerja, di mana hanya 12 jam merupakan kerja aktif sedangkan 68 jam terbuang menunggu di antrean. Berapakah Flow Efficiency item tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Cycle Time & Flow Efficiency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 66.7% | **ID:** 66,7%
  - _Rationale EN_: 66.7% does not reflect the ratio of 12 active hours out of 80 total hours.
  - _Rationale ID_: 66,7% tidak sesuai dengan rasio 12 jam kerja aktif dari total 80 jam.
- [KEY] `opt_1`: **EN:** 15.0% | **ID:** 15,0%
  - _Rationale EN_: Correct: Flow Efficiency = (12 / 80) × 100% = 15.0%.
  - _Rationale ID_: Benar: Flow Efficiency = (12 / 80) × 100% = 15,0%.
- [   ] `opt_2`: **EN:** 85.0% | **ID:** 85,0%
  - _Rationale EN_: 85.0% (68 / 80) represents the Wait Ratio, not Flow Efficiency.
  - _Rationale ID_: 85,0% (68 / 80) adalah rasio waktu tunggu, bukan Flow Efficiency.
- [   ] `opt_3`: **EN:** 17.6% | **ID:** 17,6%
  - _Rationale EN_: Dividing active time by wait time (12 / 68) omits active time from the total Cycle Time denominator.
  - _Rationale ID_: Membagi waktu aktif dengan waktu tunggu (12 / 68) melupakan komponen kerja aktif pada penyebut total.

- **Explanation (EN)**: Flow Efficiency = Active Work Time / Total Cycle Time = 12 / 80 = 15.0%. Low flow efficiency highlights that speeding up coding helps far less than eliminating the 68 hours of waiting queues.
- **Explanation (ID)**: Flow Efficiency = Waktu Kerja Aktif / Total Cycle Time = 12 / 80 = 15,0%. Nilai rendah menunjukkan perlunya memangkas antrean 68 jam ketimbang sekadar mempercepat pengetikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0042 — pk_flow_metrics | L3 (Analyze / analytical)

- **EN Stem**: A MedTech software director promises hospital clients that every feature finishes in 6 days because the team’s arithmetic average Cycle Time is 6 days. Soon 40% of deliveries arrive late, eroding client trust. Why did using the average fail?
- **ID Stem**: Seorang direktur perangkat lunak MedTech menjanjikan kepada klien rumah sakit bahwa tiap fitur selesai dalam 6 hari karena rata-rata aritmetika Cycle Time tim adalah 6 hari. Segera saja 40% kiriman terlambat dan menggerus kepercayaan klien. Mengapa penggunaan nilai rata-rata gagal?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Service Level Expectation (SLE) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The director should quote the median Cycle Time instead, which guarantees 95% on-time delivery. | **ID:** Direktur cukup menjanjikan median Cycle Time yang menjamin 95% ketepatan waktu kiriman.
  - _Rationale EN_: The median equals the 50th percentile—meaning half of items can still exceed it.
  - _Rationale ID_: Median berarti persentil ke-50—artinya separuh item masih berpeluang melewatinya.
- [   ] `opt_1`: **EN:** Clients should only receive delivery dates calculated from Story Point capacity rather than Cycle Time. | **ID:** Klien seharusnya hanya diberi tanggal kirim berdasarkan kapasitas Story Point, bukan Cycle Time.
  - _Rationale EN_: Story Point averages suffer even greater variance than historical Cycle Time percentiles.
  - _Rationale ID_: Rata-rata Story Point justru memiliki ketidakpastian lebih tinggi dibanding persentil Cycle Time historis.
- [KEY] `opt_2`: **EN:** Skewed Cycle Times require percentile SLEs such as "85% in 11 days or less." | **ID:** Sebaran miring butuh SLE persentil seperti "85% dalam 11 hari atau kurang."
  - _Rationale EN_: Correct: An SLE explicitly communicates both duration and probability (e.g., 85th percentile), accounting for skewed tails.
  - _Rationale ID_: Benar: SLE menyatakan durasi beserta probabilitas (mis. persentil ke-85) sehingga mencerminkan sebaran ekor kanan.
- [   ] `opt_3`: **EN:** Arithmetic averages only fail when teams track Throughput in hours instead of calendar days. | **ID:** Rata-rata aritmetika hanya gagal apabila tim mencatat Throughput dalam jam alih-alih hari kalender.
  - _Rationale EN_: Unit selection does not fix the skewness bias inherent in quoting an average as a commitment.
  - _Rationale ID_: Pilihan satuan tidak menghilangkan bias kemiringan sebaran saat rata-rata dijadikan janji.

- **Explanation (EN)**: A Service Level Expectation (SLE) has two parts: a period of elapsed days and a probability associated with that period (e.g., 85% of items finish in 11 days or less), avoiding the trap of promising averages.
- **Explanation (ID)**: Service Level Expectation (SLE) terdiri dari durasi dan tingkat probabilitas (misalnya 85% item selesai dalam 11 hari atau kurang), menghindari jebakan menjanjikan angka rata-rata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0043 — pk_flow_metrics | L3 (Analyze / analytical)

- **EN Stem**: Inspecting a Cycle Time Scatterplot for a payments settlement squad over the past 10 weeks, you see most dots clustered below 7 days, yet an upper band of dots sits between 22 and 30 days, pulling the 85th-percentile line upward. What should the team inspect first?
- **ID Stem**: Saat meninjau Scatterplot Cycle Time skuad penyelesaian pembayaran 10 minggu terakhir, sebagian besar titik berkumpul di bawah 7 hari, namun ada gugusan titik atas di rentang 22–30 hari yang menarik garis persentil ke-85 naik. Apa yang sebaiknya diperiksa tim terlebih dahulu?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Cycle Time | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete the 22–30 day dots as statistical anomalies so the 85th-percentile SLE looks stable. | **ID:** Hapus titik 22–30 hari sebagai anomali statistik agar SLE persentil ke-85 tampak stabil.
  - _Rationale EN_: Deleting true slow items corrupts empirical forecasts and ignores real customer pain.
  - _Rationale ID_: Menghapus data lambat merusak keakuratan ramalan empiris dan mengabaikan masalah nyata.
- [   ] `opt_1`: **EN:** Compute the standard deviation assuming a symmetric normal bell curve across all dots. | **ID:** Hitung simpangan baku dengan asumsi kurva lonceng normal simetris pada seluruh titik.
  - _Rationale EN_: Cycle Time is bounded at zero and right-skewed; Gaussian standard deviation misrepresents tail risk.
  - _Rationale ID_: Cycle Time miring kanan dan berbatas nol; simpangan baku distribusi normal tidak cocok.
- [   ] `opt_2`: **EN:** Switch from Cycle Time Scatterplots to daily Story Point burn-down charts. | **ID:** Beralih dari Scatterplot Cycle Time ke grafik burn-down Story Point harian.
  - _Rationale EN_: Burn-downs aggregate points and lose item-level outlier visibility.
  - _Rationale ID_: Grafik burn-down mengagregasi poin dan menghilangkan visibilitas pencilan per item.
- [KEY] `opt_3`: **EN:** Inspect shared blockers, oversized scope, or dependencies in 22–30 day outliers. | **ID:** Telusuri kesamaan hambatan atau ukuran besar pada pencilan 22–30 hari.
  - _Rationale EN_: Correct: Investigating outlier clusters uncovers systemic bottlenecks or right-sizing issues for workflow improvement.
  - _Rationale ID_: Benar: Menyelidiki gugusan pencilan menyingkap hambatan sistemik atau kurangnya pemecahan ukuran item.

- **Explanation (EN)**: Scatterplots reveal both trend shifts and discrete outlier bands. Inspecting common traits of slow items—like missing specs, vendor dependencies, or unsplit epics—drives targeted improvement.
- **Explanation (ID)**: Scatterplot memperlihatkan tren dan gugusan pencilan. Menganalisis kesamaan item lambat—seperti epik terlalu besar atau antrean mitra—mengarahkan perbaikan tepat sasaran.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0044 — pk_flow_metrics | L2 (Apply / situational_judgment)

- **EN Stem**: During a daily flow review at a GovTech licensing team (SLE: 85% in 10 days), the Aging Work in Progress chart shows two active items in "Legal Check" reaching Day 9—entering the red percentile zone—while five newer items sit at Day 1 in Analysis. What is the best action?
- **ID Stem**: Saat tinjauan aliran harian di tim perizinan GovTech (SLE: 85% dalam 10 hari), grafik Aging Work in Progress menunjukkan dua item aktif di "Legal Check" sudah menyentuh Hari ke-9—masuk zona persentil merah—sementara lima item baru berada di Hari ke-1 pada Analysis. Apa tindakan terbaik?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Work Item Age | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Swarm on clearing the two Day-9 items in Legal Check before advancing newer Analysis items. | **ID:** Fokus kolaborasi menuntaskan dua item Hari ke-9 di Legal Check sebelum memajukan item Analysis yang baru.
  - _Rationale EN_: Correct: Acting on items approaching the 85th-percentile age protects SLE compliance and prevents silent stalling.
  - _Rationale ID_: Benar: Menangani item yang mendekati batas persentil ke-85 menjaga kepatuhan SLE dan mencegah kemacetan.
- [   ] `opt_1`: **EN:** Push the five Analysis items into Development so total Throughput rises next week. | **ID:** Dorong lima item Analysis ke Development agar total Throughput meningkat minggu depan.
  - _Rationale EN_: Pushing more work downstream starves Legal Check resolution and worsens congestion.
  - _Rationale ID_: Mendorong lebih banyak item ke hilir justru memperlambat penyelesaian di Legal Check.
- [   ] `opt_2`: **EN:** Wait until Day 12 when the two Legal Check items actually finish before inspecting them in Retrospective. | **ID:** Tunggu sampai Hari ke-12 saat kedua item Legal Check selesai baru membahasnya di Retrospektif.
  - _Rationale EN_: Waiting until completion misses the opportunity to intervene while items are still active.
  - _Rationale ID_: Menunggu sampai selesai menyia-nyiakan fungsi peringatan dini dari grafik Aging WIP.
- [   ] `opt_3`: **EN:** Remove Legal Check from the Aging WIP chart because legal reviewers belong to another department. | **ID:** Keluarkan Legal Check dari grafik Aging WIP karena peninjau hukum berasal dari departemen lain.
  - _Rationale EN_: Hiding cross-department stages blinds the team to real customer-facing delays.
  - _Rationale ID_: Menghilangkan tahap lintas departemen membuat keterlambatan nyata tidak terlihat.

- **Explanation (EN)**: The Aging Work in Progress chart plots each active item’s current age against historical cycle-time percentiles, enabling proactive intervention before SLE breaches occur.
- **Explanation (ID)**: Grafik Aging Work in Progress memetakan usia tiap item aktif terhadap persentil historis agar tim dapat bertindak proaktif sebelum melewati SLE.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0045 — pk_flow_metrics | L3 (Analyze / analytical)

- **EN Stem**: Looking at a Cumulative Flow Diagram (CFD) for a telco CRM squad over eight weeks, the top cumulative arrival curve climbs steeply while the bottom "Done" curve rises much more slowly, steadily widening the vertical band between them. What does this pattern prove?
- **ID Stem**: Melihat Cumulative Flow Diagram (CFD) skuad CRM telko selama delapan minggu, kurva kedatangan kumulatif teratas menanjak tajam sementara kurva "Done" terbawah naik jauh lebih lambat sehingga pita vertikal di antaranya terus melebar. Apa yang dibuktikan pola ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — WIP & Cycle Time | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Little’s Law confirms the team has achieved ideal steady-state flow stability. | **ID:** Hukum Little mengonfirmasi bahwa tim telah mencapai kestabilan aliran kondisi mapan ideal.
  - _Rationale EN_: Diverging arrival and departure curves explicitly violate steady-state stability.
  - _Rationale ID_: Kurva masuk dan keluar yang menjauh justru membuktikan kondisi tidak stabil.
- [KEY] `opt_1`: **EN:** WIP is accumulating faster than items complete, indicating lengthening Cycle Time. | **ID:** WIP menumpuk lebih cepat daripada penyelesaian item, menandakan Cycle Time makin memanjang.
  - _Rationale EN_: Correct: A widening vertical gap on a CFD directly represents growing WIP and expanding horizontal Cycle Time.
  - _Rationale ID_: Benar: Pelebaran jarak vertikal pada CFD menunjukkan pertambahan WIP dan pemanjangan rata-rata Cycle Time.
- [   ] `opt_2`: **EN:** Team Throughput is accelerating exponentially while WIP limits keep shrinking. | **ID:** Throughput tim meningkat eksponensial sementara batas WIP terus menyusut.
  - _Rationale EN_: Accelerating Throughput relative to arrivals would narrow or stabilize the band, not widen it.
  - _Rationale ID_: Peningkatan Throughput relatif terhadap kedatangan justru menstabilkan atau mempersempit pita CFD.
- [   ] `opt_3`: **EN:** Work items are being deleted from the Done column retroactively by QA engineers. | **ID:** Item kerja dihapus secara surut dari kolom Done oleh insinyur QA.
  - _Rationale EN_: Cumulative Done curves never decrease unless items are actually removed; slow growth reflects low departure rate.
  - _Rationale ID_: Kurva kumulatif Done yang landai menunjukkan laju penyelesaian lambat, bukan penghapusan kartu.

- **Explanation (EN)**: On a CFD, the vertical distance between entry and exit curves equals active WIP, and the horizontal distance represents approximate average Cycle Time. A widening band warns that arrivals exceed departures.
- **Explanation (ID)**: Pada CFD, jarak vertikal antara garis masuk dan keluar adalah WIP, sedangkan jarak horizontal mendekati rata-rata Cycle Time; pita yang melebar menandakan penumpukan pekerjaan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0046 — pk_flow_metrics | L3 (Analyze / analytical)

- **EN Stem**: A retail POS engineering team’s CFD shows the "Testing" band growing fat for 13 straight days while the bottom "Done" line remains completely flat, followed by a sudden vertical jump of 18 items every second Friday. What workflow dynamic is occurring?
- **ID Stem**: CFD tim rekayasa POS ritel menunjukkan pita "Testing" menebal selama 13 hari berturut-turut sementara garis "Done" terbawah mendatar rata, lalu melonjak vertikal 18 item tiap Jumat kedua. Dinamika alur kerja apa yang terjadi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Throughput | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Arrival rates dropped to zero between Fridays while engineers took scheduled training. | **ID:** Laju kedatangan turun ke nol di antara hari Jumat sementara insinyur mengikuti pelatihan terjadwal.
  - _Rationale EN_: The Testing band grew fat during those 13 days, proving work kept entering while Done stalled.
  - _Rationale ID_: Pita Testing justru menebal selama 13 hari, membuktikan item terus masuk namun tertahan.
- [   ] `opt_1`: **EN:** The CFD software suffered a caching bug that failed to render negative Throughput slopes. | **ID:** Perangkat lunak CFD mengalami bug cache yang gagal menampilkan kemiringan Throughput negatif.
  - _Rationale EN_: Cumulative counts do not slope negatively; the staircase reflects real biweekly batch deployment.
  - _Rationale ID_: Grafik kumulatif memang tidak turun negatif; bentuk tangga mencerminkan pola rilis bertumpuk.
- [KEY] `opt_2`: **EN:** Items stall before Done and release in biweekly batches rather than continuous flow. | **ID:** Item tertahan sebelum Done lalu dirilis bertumpuk tiap dua minggu.
  - _Rationale EN_: Correct: Flat Done plateaus followed by vertical jumps signal batched releases or late integration bottlenecks.
  - _Rationale ID_: Benar: Dataran rata pada kurva Done diikuti lonjakan vertikal menandakan rilis bertumpuk (batching).
- [   ] `opt_3`: **EN:** Engineers are practicing single-piece continuous delivery with strict daily WIP caps. | **ID:** Insinyur menjalankan pengiriman berkelanjutan per satu item dengan batas WIP harian yang ketat.
  - _Rationale EN_: Continuous flow yields a steady diagonal Done slope rather than 13-day flat plateaus.
  - _Rationale ID_: Aliran berkelanjutan membentuk kemiringan kurva Done yang stabil, bukan tangga datar 13 hari.

- **Explanation (EN)**: Stair-step Done curves on a CFD expose batching—items accumulate in late stages for days before jumping into Done together, raising integration risk and delaying feedback.
- **Explanation (ID)**: Kurva Done berbentuk tangga pada CFD mengungkap pola batching—item menumpuk di tahap akhir lalu masuk Done serentak, yang menaikkan risiko integrasi dan memperlambat umpan balik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0047 — pk_flow_metrics | L4 (Evaluate / situational_judgment)

- **EN Stem**: An InsurTech product director asks when a 35-item regulatory backlog will finish. Previously, multiplying average story points misled executives whenever item sizes varied. Which forecasting method aligns best with ProKanban flow principles?
- **ID Stem**: Seorang direktur produk InsurTech menanyakan kapan backlog regulasi berisi 35 item akan selesai. Sebelumnya, perkalian rata-rata story point menyesatkan eksekutif saat ukuran item bervariasi. Metode peramalan mana yang paling sesuai dengan prinsip aliran ProKanban?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Throughput & Forecasting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mandate hourly task breakdown estimates for all 35 items and commit to the summed single calendar date. | **ID:** Wajibkan estimasi rincian jam untuk semua 35 item dan janjikan satu tanggal kalender tunggal hasil penjumlahan.
  - _Rationale EN_: Deterministic hour sums ignore queueing variability and consistently produce overconfident dates.
  - _Rationale ID_: Penjumlahan jam deterministik mengabaikan variabilitas antrean dan sering menghasilkan tanggal yang meleset.
- [   ] `opt_1`: **EN:** Divide 35 items by the team’s single highest-Throughput week to present an optimistic stretch target. | **ID:** Bagi 35 item dengan pekan ber-Throughput tertinggi tim untuk menyajikan target optimis.
  - _Rationale EN_: Using peak Throughput cherry-picks outliers and sets up near-certain missed expectations.
  - _Rationale ID_: Menggunakan pekan terbaik menciptakan target yang hampir pasti meleset.
- [   ] `opt_2`: **EN:** Refuse any forecast because Kanban prohibits committing to delivery timelines altogether. | **ID:** Tolak seluruh peramalan karena Kanban melarang penyebutan perkiraan jadwal penyelesaian.
  - _Rationale EN_: Kanban embraces probabilistic forecasting via SLE and Monte Carlo rather than avoiding timelines.
  - _Rationale ID_: Kanban justru mendukung peramalan probabilistik berbasis SLE dan Monte Carlo, bukan menolak jadwal.
- [KEY] `opt_3`: **EN:** Run Monte Carlo simulations on historical Throughput for percentile date ranges. | **ID:** Jalankan simulasi Monte Carlo dari riwayat Throughput untuk rentang tanggal.
  - _Rationale EN_: Correct: Monte Carlo "When?" forecasting simulates thousands of futures from empirical Throughput without needing story points.
  - _Rationale ID_: Benar: Simulasi Monte Carlo memanfaatkan riwayat Throughput empiris untuk memproyeksikan probabilitas tanggal selesai.

- **Explanation (EN)**: ProKanban practitioners pair historical Throughput samples with Monte Carlo simulation to answer "How many items by date X?" and "When will N items finish?" with explicit confidence percentiles (e.g., 85%).
- **Explanation (ID)**: Praktisi ProKanban memadukan data historis Throughput dengan simulasi Monte Carlo untuk menjawab target jumlah dan tanggal penyelesaian disertai tingkat keyakinan persentil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0048 — pk_flow_metrics | L2 (Apply / analytical)

- **EN Stem**: A digital wallet team records the sorted Cycle Times (in days) of its last 20 completed items: [2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10, 10, 11, 13, 16, 21]. Setting the SLE at the 85th percentile, what duration matches "85% of items finish in X days or less"?
- **ID Stem**: Tim dompet digital mencatat Cycle Time terurut (dalam hari) dari 20 item tuntas terakhir: [2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10, 10, 11, 13, 16, 21]. Jika SLE ditetapkan pada persentil ke-85, durasi mana yang sesuai dengan "85% item selesai dalam X hari atau kurang"?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics — Service Level Expectation (SLE) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 11 calendar days | **ID:** 11 hari kalender
  - _Rationale EN_: Correct: 85% of 20 items = 17 items; the 17th sorted value is 11 days (17/20 = 85%).
  - _Rationale ID_: Benar: 85% dari 20 item = 17 item; nilai terurut ke-17 adalah 11 hari (17/20 = 85%).
- [   ] `opt_1`: **EN:** 8 calendar days | **ID:** 8 hari kalender
  - _Rationale EN_: 8 days corresponds to the arithmetic mean (158/20 = 7.9, ~8) and covers only 13/20 (65%) of items.
  - _Rationale ID_: 8 hari mendekati rata-rata aritmetika (~7,9 hari) dan hanya mencakup 13/20 (65%) item.
- [   ] `opt_2`: **EN:** 7 calendar days | **ID:** 7 hari kalender
  - _Rationale EN_: 7 days covers only 11/20 (55%) of items—just above the median.
  - _Rationale ID_: 7 hari hanya mencakup 11/20 (55%) item—sedikit di atas median.
- [   ] `opt_3`: **EN:** 21 calendar days | **ID:** 21 hari kalender
  - _Rationale EN_: 21 days is the 100th-percentile maximum outlier rather than the 85th percentile.
  - _Rationale ID_: 21 hari adalah nilai maksimum persentil ke-100, bukan persentil ke-85.

- **Explanation (EN)**: For 20 sorted items, the 17th value (11 days) marks the 85th percentile because 17 out of 20 historical items (85%) completed in 11 days or less.
- **Explanation (ID)**: Pada 20 data terurut, nilai ke-17 (11 hari) menandai persentil ke-85 karena 17 dari 20 item historis (85%) selesai dalam 11 hari atau kurang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0049 — pk_flow_metrics | L4 (Evaluate / situational_judgment)

- **EN Stem**: A multi-product SaaS CTO publishes a weekly leaderboard ranking engineering squads by raw Throughput count. Squad B immediately splits every feature into tiny 1-hour database script cards, tripling its Throughput score while customer value stays flat. Why is this comparison flawed?
- **ID Stem**: CTO SaaS multiproduk menerbitkan papan peringkat mingguan yang mengurutkan skuad berdasarkan angka Throughput mentah. Skuad B langsung memecah tiap fitur menjadi kartu skrip basis data 1 jam sehingga Throughput-nya melonjak tiga kali lipat tanpa tambahan nilai pelanggan. Mengapa perbandingan ini keliru?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Flow Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cycle Time leaderboards are immune to card-splitting gaming and should replace Throughput rankings. | **ID:** Papan peringkat Cycle Time kebal terhadap manipulasi pemecahan kartu sehingga harus menggantikan peringkat Throughput.
  - _Rationale EN_: Splitting tiny tasks lowers Cycle Time too, making any cross-team leaderboard equally gameable.
  - _Rationale ID_: Memecah tugas kecil juga menurunkan Cycle Time sehingga papan peringkat jenis apa pun mudah dimanipulasi.
- [KEY] `opt_1`: **EN:** Throughput reflects local item sizing and DoW limits, so ranking invites gaming. | **ID:** Throughput bergantung skala item lokal dan DoW sehingga ranking memicu manipulasi.
  - _Rationale EN_: Correct: Flow metrics guide a team’s own forecasting and improvement rather than serving as cross-team performance league tables.
  - _Rationale ID_: Benar: Metrik aliran digunakan untuk peramalan dan perbaikan tim masing-masing, bukan lomba peringkat antar-tim.
- [   ] `opt_2`: **EN:** Throughput should be normalized by multiplying finished card counts by average employee seniority. | **ID:** Throughput seharusnya dinormalisasi dengan mengalikan jumlah kartu selesai dengan senioritas rata-rata staf.
  - _Rationale EN_: Weighting cards by seniority adds arbitrary noise and fails to address granularity gaming.
  - _Rationale ID_: Membobotkan kartu berdasar senioritas tidak menyelesaikan manipulasi pemecahan kartu.
- [   ] `opt_3`: **EN:** The Kanban Guide mandates uniform global card granularity across all departments before measuring Throughput. | **ID:** The Kanban Guide mewajibkan ukuran kartu seragam secara global di seluruh departemen sebelum mengukur Throughput.
  - _Rationale EN_: Each team defines units of value suited to its domain; the misuse lies in executive league-table ranking.
  - _Rationale ID_: Tiap tim menetapkan unit nilai sesuai konteksnya; kesalahannya terletak pada pemeringkatan eksekutif.

- **Explanation (EN)**: Flow metrics are empirical tools for the team operating that specific workflow. Using raw Throughput or Cycle Time to rank disparate teams incentivizes card splitting and destroys metric integrity.
- **Explanation (ID)**: Metrik aliran adalah alat empiris bagi tim pemilik alur kerja tersebut. Membandingkan angka mentah antar-tim mendorong pemecahan kartu semu dan merusak integritas data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## KANBAN-PRO-PK1-0050 — pk_flow_metrics | L5 (Evaluate / complex_case)

- **EN Stem**: During a Sprint Retrospective at a banking onboarding Scrum Team, flow metrics show weekly Throughput held steady at 6 items, the 85th-percentile Cycle Time rose from 9 to 15 days, and the CFD shows the "Security Sign-Off" band doubling in thickness while active coding stayed slim. Which conclusion is best supported by the data?
- **ID Stem**: Saat Sprint Retrospective di tim Scrum onboarding perbankan, data menunjukkan Throughput mingguan stabil di 6 item, Cycle Time persentil ke-85 naik dari 9 ke 15 hari, dan CFD memperlihatkan pita "Security Sign-Off" menebal dua kali lipat sementara pengkodean tetap ramping. Kesimpulan mana yang paling didukung data?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PROKANBAN-GUIDE` — The Kanban Guide (Official Guide to Kanban & Flow Metrics) (Section: Scrum Events Using Kanban — Sprint Retrospective | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Steady Throughput proves no flow problem exists, so the team should ignore the 15-day Cycle Time trend. | **ID:** Throughput yang stabil membuktikan tidak ada masalah aliran sehingga tren Cycle Time 15 hari dapat diabaikan.
  - _Rationale EN_: Rising Cycle Time with flat Throughput warns that WIP is building inside the bottleneck before Throughput crashes.
  - _Rationale ID_: Kenaikan Cycle Time saat Throughput datar menandakan penumpukan WIP yang berisiko memperlambat pengiriman.
- [   ] `opt_1`: **EN:** Drop Security Sign-Off from the Definition of Done so Cycle Time immediately returns to 9 days. | **ID:** Hapus Security Sign-Off dari Definition of Done agar Cycle Time langsung kembali ke 9 hari.
  - _Rationale EN_: Lowering the Definition of Done compromises compliance and security transparency.
  - _Rationale ID_: Menurunkan Definition of Done merusak transparansi kualitas dan kepatuhan keamanan perbankan.
- [KEY] `opt_2`: **EN:** Security Sign-Off is queueing; tighten upstream WIP and shift security checks left. | **ID:** Antrean menumpuk di Security Sign-Off; ketatkan WIP hulu dan kolaborasi dini.
  - _Rationale EN_: Correct: Rising Cycle Time plus a thickening Security Sign-Off band clearly locates the downstream queue bottleneck.
  - _Rationale ID_: Benar: Kenaikan Cycle Time disertai penebalan pita Security Sign-Off membuktikan adanya antrean sumbatan di tahap tersebut.
- [   ] `opt_3`: **EN:** Developers should code faster by assigning two extra Sprint Backlog items per engineer next Sprint. | **ID:** Pengembang harus mengkode lebih cepat dengan menambah dua item Sprint Backlog per insinyur pada Sprint depan.
  - _Rationale EN_: Pushing more work from coding into an already congested Security Sign-Off stage worsens Cycle Time.
  - _Rationale ID_: Mempercepat dorongan dari pengkodean hanya menambah tumpukan di Security Sign-Off.

- **Explanation (EN)**: Per The Kanban Guide for Scrum Teams, inspecting multiple flow metrics together in the Sprint Retrospective turns vague complaints into targeted system fixes—such as capping upstream WIP and shifting security collaboration left.
- **Explanation (ID)**: Menurut The Kanban Guide for Scrum Teams, membaca gabungan metrik aliran saat Sprint Retrospective mengungkap titik sumbatan nyata sehingga tim dapat membatasi WIP hulu dan menggeser pemeriksaan keamanan lebih awal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

