# SME Offline Review Sheet — PMI-ACP (v1.1.0)

- **Generated**: `2026-12-23T23:56:30.505Z`
- **Package Version**: `v1.1.0`
- **Package SHA-256**: `780962fc31a8b7d8fae59840e9fb94bee26d5c50f5ba7af9197cd85fcf2f2726`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## PMI-ACP-0001 — Mindset | L3 (Analyze / situational_judgment)

- **EN Stem**: A fintech payments squad wants to introduce voice-biometric login for rural micro-merchants, though nobody knows whether noisy market stalls will ruin recognition accuracy. Leadership asks for a six-month full engineering plan. What agile mindset response fits best?
- **ID Stem**: Sebuah skuad pembayaran fintech ingin menghadirkan login biometrik suara bagi pedagang mikro pedesaan, namun belum ada bukti apakah kebisingan pasar merusak akurasi pengenalan. Manajemen meminta rencana rekayasa penuh enam bulan. Respons pola pikir agile mana yang paling tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 2 — Empirical Process Control & Mindset | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Lock a six-month Gantt plan and test noise limits during final UAT. | **ID:** Kunci komitmen Gantt enam bulan sekarang dan periksa batas kebisingan saat tahap UAT akhir.
  - _Rationale EN_: Deferring feasibility validation until UAT maximizes sunk cost if field acoustics fail.
  - _Rationale ID_: Menunda validasi kelayakan hingga UAT memicu pemborosan besar jika kondisi lapangan tidak mendukung.
- [   ] `opt_1`: **EN:** Conduct an internal conference-room survey among software engineers regarding microphone quality. | **ID:** Lakukan survei ruang rapat internal di antara insinyur perangkat lunak terkait mutu mikrofon.
  - _Rationale EN_: Internal opinions cannot substitute for real environmental user evidence.
  - _Rationale ID_: Opini internal pengembang tidak dapat menggantikan bukti empiris pengguna di lingkungan nyata.
- [   ] `opt_2`: **EN:** Build offline acoustic noise-cancellation algorithms for four months prior to merchant exposure. | **ID:** Bangun algoritma peredam bising akustik luring selama empat bulan sebelum diuji ke pedagang.
  - _Rationale EN_: Heavy speculative engineering prior to problem validation risks solving the wrong bottleneck.
  - _Rationale ID_: Rekayasa spekulatif berkepanjangan tanpa uji awal berisiko memecahkan masalah yang keliru.
- [KEY] `opt_3`: **EN:** Run a two-week prototype test with twenty merchants to measure live failure rates. | **ID:** Jalankan uji prototipe dua minggu bersama dua puluh pedagang untuk ukur gagal.
  - _Rationale EN_: Correct: Empirical probing tests high-risk assumptions cheaply before committing multi-month build capacity.
  - _Rationale ID_: Benar: Eksperimen empiris menguji asumsi berisiko tinggi secara cepat sebelum mengikat kapasitas jangka panjang.

- **Explanation (EN)**: Agile empiricism replaces speculative multi-month planning with small, rapid experiments that inspect real-world evidence and adapt direction early.
- **Explanation (ID)**: Empirisme agile menggantikan rencana spekulatif jangka panjang dengan eksperimen singkat berbasis bukti nyata untuk adaptasi dini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0002 — Mindset | L4 (Evaluate / situational_judgment)

- **EN Stem**: Three sprints into a six-sprint mobile banking release, central regulators mandate instant QR cross-border settlement within 90 days, rendering planned custom theme widgets low value. How should the agile team respond?
- **ID Stem**: Memasuki sprint ketiga dari rilis perbankan seluler enam sprint, regulator mewajibkan penyelesaian QR lintas batas instan dalam 90 hari sehingga widget tema kustom yang direncanakan kehilangan nilai. Bagaimana tim agile sebaiknya merespons?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 2 — Responding to Change Over Following a Plan | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Freeze the existing sprint roadmap for ninety days and open a separate shadow waterfall team. | **ID:** Bekukan peta jalan sprint selama sembilan puluh hari dan bentuk tim waterfall terpisah di luar skuad.
  - _Rationale EN_: Splitting capacity into disconnected shadow tracks creates integration conflict and delays delivery.
  - _Rationale ID_: Membentuk jalur terpisah di luar skuad justru memicu konflik integrasi dan memperlambat pengiriman.
- [   ] `opt_1`: **EN:** Demand formal penalty fees from business sponsors before accepting any backlog reordering. | **ID:** Tuntut biaya penalti formal dari sponsor bisnis sebelum menerima pengurutan ulang backlog.
  - _Rationale EN_: Adversarial change penalties contradict collaborative agile backlog adaptation.
  - _Rationale ID_: Penalti perubahan yang konfrontatif bertentangan dengan kolaborasi adaptif pada pengelolaan backlog.
- [KEY] `opt_2`: **EN:** Swap low-value widgets immediately for compliant QR settlement slices. | **ID:** Tukar widget bernilai rendah segera dengan irisan QR yang patuh regulasi.
  - _Rationale EN_: Correct: Agile welcomes late requirement shifts to preserve customer and regulatory relevance.
  - _Rationale ID_: Benar: Agile menyambut perubahan kebutuhan demi menjaga relevansi pasar dan kepatuhan regulasi.
- [   ] `opt_3`: **EN:** Finish custom theme widgets first as baselined at Kickoff. | **ID:** Tuntaskan seluruh widget tema kustom terlebih dahulu karena sudah masuk baseline saat Kickoff Rilis.
  - _Rationale EN_: Defending an outdated plan wastes scarce capacity on low-impact features while missing statutory compliance.
  - _Rationale ID_: Mempertahankan rencana usang menghabiskan kapasitas pada fitur bernilai rendah dan mengancam kepatuhan.

- **Explanation (EN)**: Welcoming changing requirements—even late in development—is core to the Agile Manifesto, redirecting fixed capacity toward the highest current business value.
- **Explanation (ID)**: Menyambut perubahan kebutuhan—bahkan di tahap lanjut—adalah inti Agile Manifesto agar kapasitas tim selalu terarah pada nilai tertinggi saat ini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0003 — Mindset | L4 (Evaluate / situational_judgment)

- **EN Stem**: After an automated database migration causes a 20-minute checkout outage, a department director demands naming the responsible developer in an executive email for HR warning. Team members now hesitate to deploy code or share warnings openly. What intervention restores agile mindset health?
- **ID Stem**: Setelah migrasi basis data otomatis memicu gangguan checkout 20 menit, seorang direktur meminta nama pengembang terkait dicantumkan dalam surel eksekutif untuk teguran SDM. Anggota tim kini takut merilis kode atau melapor dini. Intervensi apa yang memulihkan pola pikir agile?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 4 — Safe Environment & Blameless Learning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep outage root causes private inside the squad so executives hear only sanitized uptime summaries. | **ID:** Simpan akar masalah gangguan secara tertutup di dalam skuad agar eksekutif hanya menerima ringkasan bersih.
  - _Rationale EN_: Hiding incidents undermines organizational transparency and leaves leadership assumptions unaddressed.
  - _Rationale ID_: Menyembunyikan insiden merusak transparansi organisasi dan gagal mengubah perilaku kepemimpinan.
- [KEY] `opt_1`: **EN:** Facilitate a blameless postmortem on pipeline guardrails and coach safety. | **ID:** Fasilitasi postmortem tanpa menyalahkan atas pengaman pipeline dan rasa aman.
  - _Rationale EN_: Correct: Blameless reviews fix systemic safeguards and protect psychological safety for early risk transparency.
  - _Rationale ID_: Benar: Kajian sistemik tanpa menyalahkan memperbaiki kontrol pipeline dan menjaga keberanian melapor dini.
- [   ] `opt_2`: **EN:** Create a mandatory manual sign-off form requiring three managers to approve every line committed. | **ID:** Terapkan formulir persetujuan manual yang mewajibkan tiga manajer menandatangani setiap baris kode.
  - _Rationale EN_: Bureaucratic gatekeeping slows flow without creating psychological trust or automated safety.
  - _Rationale ID_: Persetujuan berjenjang manual memperlambat aliran kerja tanpa membangun kepercayaan maupun pengaman otomatis.
- [   ] `opt_3`: **EN:** Restrict deployment duties solely to senior architects. | **ID:** Batasi tugas rilis hanya untuk arsitek senior agar insinyur junior terhindar dari sorotan kesalahan.
  - _Rationale EN_: Hoarding deployments creates bottlenecks and avoids fixing shared engineering safety nets.
  - _Rationale ID_: Memusatkan rilis pada arsitek menciptakan antrean dan menghindarkan perbaikan sistem bersama.

- **Explanation (EN)**: Psychological safety is essential for empiricism; blameless retrospectives assume people acted with the best intent available and strengthen automated systems instead of punishing individuals.
- **Explanation (ID)**: Keamanan psikologis menopang empirisme; retrospektif tanpa menyalahkan berfokus memperbaiki sistem pengaman alih-alih menghukum individu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0004 — Mindset | L1 (Understand / conceptual)

- **EN Stem**: During an agile transformation kickoff at a diagnostics lab, a skeptical compliance officer objects to the phrase "fail fast," fearing engineers intend to ship unverified blood-test calculations into clinics. How should the agile practitioner clarify the concept?
- **ID Stem**: Saat awal transformasi agile di laboratorium diagnostik, petugas kepatuhan menolak istilah "fail fast" karena mengira tim berniat merilis kalkulasi uji darah yang belum teruji ke klinik. Bagaimana praktisi agile menjelaskan konsep tersebut secara tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 2 — Safe-to-Fail Experimentation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Run cheap, reversible probes early to test risk fast. | **ID:** Jalankan uji aman reversibel dini untuk validasi cepat.
  - _Rationale EN_: Correct: Fail-fast limits blast radius through controlled validation before costly large-scale investment.
  - _Rationale ID_: Benar: Fail-fast membatasi dampak melalui validasi terkendali sebelum investasi besar dilakukan.
- [   ] `opt_1`: **EN:** It means bypassing clinical regression checks so bugs surface faster in live hospitals. | **ID:** Artinya melewati uji regresi klinis agar kutu perangkat lunak lebih cepat ditemukan di rumah sakit.
  - _Rationale EN_: Releasing unverified clinical calculations endangers patients and contradicts agile quality standards.
  - _Rationale ID_: Merilis kalkulasi klinis tanpa verifikasi membahayakan pasien dan menyalahi mutu agile.
- [   ] `opt_2`: **EN:** It means canceling sprints whenever any single unit test fails during automated builds. | **ID:** Artinya membatalkan sprint setiap kali ada satu uji unit yang gagal pada proses build otomatis.
  - _Rationale EN_: Unit test failures are normal fast feedback signals for developers, not sprint cancellations.
  - _Rationale ID_: Kegagalan uji unit adalah umpan balik cepat bagi pengembang, bukan alasan membatalkan sprint.
- [   ] `opt_3`: **EN:** It means rotating product teams every two weeks regardless of domain knowledge continuity. | **ID:** Artinya merotasi tim produk setiap dua minggu tanpa mempertahankan kesinambungan pengetahuan domain.
  - _Rationale EN_: Disrupting stable teams destroys domain learning rather than accelerating safe experimentation.
  - _Rationale ID_: Merotasi tim terus-menerus merusak pembelajaran domain, bukan mempercepat validasi aman.

- **Explanation (EN)**: Fail-fast in agile means designing small, safe-to-fail experiments (prototypes, usability labs, feature toggles) that surface invalid assumptions cheaply without compromising production quality or safety.
- **Explanation (ID)**: Fail-fast berarti merancang eksperimen kecil yang aman dan reversibel untuk menguji asumsi lebih awal tanpa mengorbankan mutu maupun keselamatan produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0005 — Mindset | L2 (Apply / situational_judgment)

- **EN Stem**: An e-commerce search squad holds lively retrospectives every two weeks, generating twenty sticky notes of complaints, yet nothing changes three months later because action items lack owners or backlog visibility. Which adjustment restores genuine Kaizen?
- **ID Stem**: Skuad pencarian e-niaga rutin mengadakan retrospektif yang ramai dan menghasilkan dua puluh catatan keluhan, namun tiga bulan kemudian tak ada yang berubah karena rencana tindak lanjut tidak memiliki penanggung jawab atau visibilitas. Penyesuaian mana yang memulihkan Kaizen nyata?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Retrospective | Clause: Scrum Events — Sprint Retrospective)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Reduce retrospective frequency to once per quarter so teams accumulate larger process topics. | **ID:** Kurangi frekuensi retrospektif menjadi sekali per kuartal agar topik perbaikan terkumpul lebih besar.
  - _Rationale EN_: Delaying reflection slows learning and lets workflow friction compound for months.
  - _Rationale ID_: Menunda refleksi memperlambat pembelajaran dan membiarkan hambatan kerja menumpuk berbulan-bulan.
- [   ] `opt_1`: **EN:** Assign every retrospective sticky note to the Scrum Master alone so developers focus on coding. | **ID:** Serahkan seluruh catatan perbaikan kepada Scrum Master sendirian agar pengembang fokus menulis kode.
  - _Rationale EN_: Continuous improvement is a shared team responsibility; dumping all actions on one facilitator stalls change.
  - _Rationale ID_: Perbaikan berkelanjutan adalah tanggung jawab bersama tim, bukan beban tunggal fasilitator.
- [   ] `opt_2`: **EN:** Ban negative feedback during retrospectives and restrict discussion strictly to sprint celebrations. | **ID:** Larang keluhan selama retrospektif dan batasi diskusi hanya pada perayaan capaian sprint.
  - _Rationale EN_: Suppressing friction topics eliminates empirical inspection of real impediments.
  - _Rationale ID_: Menghindari pembahasan masalah menghilangkan inspeksi empiris terhadap hambatan kerja nyata.
- [KEY] `opt_3`: **EN:** Commit to one or two owned improvement experiments per sprint on the board. | **ID:** Sepakati satu-dua eksperimen perbaikan bertuan tiap sprint di papan tim.
  - _Rationale EN_: Correct: Focused, owned, and visible improvements actually get executed and inspected next sprint.
  - _Rationale ID_: Benar: Perbaikan yang terfokus, bertuan, dan terlihat di papan kerja benar-benar dijalankan dan dievaluasi.

- **Explanation (EN)**: Per The Scrum Guide and Lean Kaizen, picking at least one high-impact improvement experiment with clear ownership and tracking it in the next Sprint Backlog turns talk into measurable progress.
- **Explanation (ID)**: Sesuai Scrum Guide dan prinsip Kaizen, memilih satu atau dua eksperimen perbaikan berdampak tinggi dengan penanggung jawab jelas memastikan perbaikan benar-benar dieksekusi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0006 — Mindset | L3 (Analyze / analytical)

- **EN Stem**: A logistics SaaS team runs two-week Scrum ceremonies faithfully, yet developers start eight stories simultaneously on Day 1, finish coding on Day 9 without automated tests, and dump everything into QA on Day 10 causing chronic carryover. How should the practitioner synthesize agile frameworks here?
- **ID Stem**: Tim SaaS logistik menjalankan acara Scrum dua mingguan dengan disiplin, namun pengembang memulai delapan cerita sekaligus pada Hari 1, menyelesaikan kode Hari 9 tanpa uji otomatis, lalu menumpuk semuanya ke QA pada Hari 10 sehingga sering gagal selesai. Bagaimana praktisi memadukan kerangka agile di sini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Kanban with Scrum — Flow Optimization & WIP | Clause: Kanban with Scrum — Flow Optimization & WIP)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Split developers and QA testers into separate sequential mini-sprints offset by two weeks. | **ID:** Pisahkan pengembang dan penguji QA ke dalam mini-sprint berurutan yang berselisih dua minggu.
  - _Rationale EN_: Creating delayed mini-waterfalls destroys whole-team cross-functional accountability.
  - _Rationale ID_: Membuat fase terpisah bertahap merusak akuntabilitas lintas fungsi dalam satu tim.
- [   ] `opt_1`: **EN:** Double Sprint length to four weeks while keeping eight parallel stories and manual Day-20 testing. | **ID:** Gandakan panjang sprint menjadi empat minggu sambil tetap memulai delapan cerita paralel dan uji manual akhir.
  - _Rationale EN_: Longer sprints merely enlarge the late integration pileup.
  - _Rationale ID_: Memperpanjang durasi sprint hanya memperbesar tumpukan integrasi di akhir siklus.
- [KEY] `opt_2`: **EN:** Layer Kanban WIP limits to finish work early alongside XP TDD and CI checks. | **ID:** Terapkan batas WIP Kanban agar tuntas cepat bersama praktik TDD dan CI XP.
  - _Rationale EN_: Correct: Combining Scrum cadence with Kanban flow limits and XP technical rigor eliminates end-of-sprint QA bottlenecks.
  - _Rationale ID_: Benar: Memadukan ritme Scrum dengan batas WIP Kanban dan disiplin teknis XP menghapus penumpukan QA di akhir sprint.
- [   ] `opt_3`: **EN:** Drop Scrum events and shift to an unfacilitated ticket queue. | **ID:** Hapus acara Scrum sepenuhnya dan beralih ke antrean tiket ad-hoc tanpa fasilitasi.
  - _Rationale EN_: Removing empirical cadence without addressing WIP overload or missing test automation worsens quality.
  - _Rationale ID_: Menghapus ritme inspeksi tanpa membenahi batas WIP maupun otomasi pengujian memperburuk mutu.

- **Explanation (EN)**: High-performing agile teams routinely blend frameworks: Scrum supplies cadence and empiricism, Kanban caps WIP so work finishes rather than piles up, and XP embeds TDD and CI for continuous quality.
- **Explanation (ID)**: Tim agile matang memadukan kerangka kerja: Scrum memberi ritme empiris, Kanban membatasi WIP agar pekerjaan tuntas tuntas lebih cepat, dan XP menjaga mutu kode lewat TDD dan CI.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0007 — Mindset | L3 (Analyze / analytical)

- **EN Stem**: An enterprise HR platform team celebrates "90% coding complete" across fourteen feature branches sitting unmerged for six weeks while waiting on manual security sign-off. In Lean-Agile thinking, why is this stockpile harmful?
- **ID Stem**: Tim platform SDM perusahaan merayakan "90% pengkodean selesai" pada empat belas cabang fitur yang terhenti tidak tergabung selama enam minggu menunggu persetujuan keamanan manual. Dalam pola pikir Lean-Agile, mengapa timbunan ini merugikan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 2 & Annex A — Lean Thinking & Waste Reduction | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Six-week sign-off queues satisfy Agile Manifesto documentation standards automatically. | **ID:** Antrean persetujuan enam minggu secara otomatis memenuhi standar dokumentasi Agile Manifesto.
  - _Rationale EN_: Agile values working software over bureaucratic handoff queues.
  - _Rationale ID_: Agile mengutamakan perangkat lunak berfungsi dibanding antrean persetujuan birokratis.
- [KEY] `opt_1`: **EN:** Unmerged code is Lean waste hiding defects and value. | **ID:** Kode belum rilis adalah waste Lean yang menunda nilai.
  - _Rationale EN_: Correct: Unreleased code accrues merge conflicts and zero user feedback until integrated and deployed.
  - _Rationale ID_: Benar: Kode yang belum dirilis menumpuk konflik penggabungan dan belum memberi manfaat apa pun bagi pengguna.
- [   ] `opt_2`: **EN:** Large batches of unmerged code improve predictability by reducing automated build runs. | **ID:** Batch besar kode yang belum digabung meningkatkan prediktabilitas karena mengurangi eksekusi build otomatis.
  - _Rationale EN_: Infrequent integration amplifies merge risk and delays defect discovery.
  - _Rationale ID_: Integrasi jarang justru memperbesar risiko konflik kode dan memperlambat deteksi cacat.
- [   ] `opt_3`: **EN:** Maintaining fourteen parallel branches guarantees optimal developer specialization efficiency. | **ID:** Menjaga empat belas cabang paralel menjamin efisiensi spesialisasi tiap pengembang.
  - _Rationale EN_: Local developer busyness without finished increments creates systemic queue delays.
  - _Rationale ID_: Kesibukan lokal tanpa inkremen siap pakai menciptakan penundaan antrean di tingkat sistem.

- **Explanation (EN)**: Lean thinking classifies unmerged, untested, or undeployed work as "partially done work" (inventory waste): capital and effort are sunk while merge entropy rises and customer value remains zero.
- **Explanation (ID)**: Pemikiran Lean mengkategorikan kode yang belum terintegrasi atau teruji sebagai pemborosan inventori: biaya sudah keluar, risiko konflik naik, tetapi nilai bagi pengguna masih nol.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0008 — Mindset | L5 (Evaluate / complex_case)

- **EN Stem**: A SaaS VP insists every backend developer must stay 100% utilized writing new features at all times, forbidding them from helping QA automate test bottlenecks or assisting operations with deployment scripts. Within two months, feature lead time doubles and release queues explode. What agile principle explains this?
- **ID Stem**: Seorang VP SaaS bersikeras setiap pengembang backend harus terutilisasi 100% menulis fitur baru setiap saat, dan melarang mereka membantu QA mengotomasi pengujian atau membantu tim operasi membuat skrip rilis. Dalam dua bulan, lead time fitur berlipat ganda. Prinsip agile mana yang menjelaskan fenomena ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Section 3.3 — Systems Thinking & Value Flow | Clause: Section 3.3 — Systems Thinking & Value Flow)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Local utilization optimization starves bottlenecks and slows system flow. | **ID:** Optimalisasi utilisasi lokal memacetkan hilir dan memperlambat alur sistem.
  - _Rationale EN_: Correct: Optimizing flow through the constraint—not keeping every specialist busy—shortens end-to-end delivery time.
  - _Rationale ID_: Benar: Mempercepat aliran di titik hambatan, bukan menyibukkan setiap individu 100%, yang memperpendek waktu kirim.
- [   ] `opt_1`: **EN:** Developers lack capacity because two-week sprints are too short. | **ID:** Pengembang kekurangan kapasitas lintas fungsi karena sprint dua minggu secara alami terlalu singkat.
  - _Rationale EN_: Sprint duration is unrelated to functional silos enforcing 100% specialist coding utilization.
  - _Rationale ID_: Panjang sprint bukan penyebab kemacetan akibat sekat peran dan target utilisasi 100%.
- [   ] `opt_2`: **EN:** Automated deployment scripts belong strictly to predictive infrastructure projects rather than agile teams. | **ID:** Skrip rilis otomatis hanya cocok untuk proyek infrastruktur prediktif, bukan tim produk agile.
  - _Rationale EN_: Continuous delivery automation is a foundational agile engineering practice.
  - _Rationale ID_: Otomasi pengiriman berkelanjutan justru merupakan fondasi praktik teknik agile.
- [   ] `opt_3`: **EN:** Lead time doubled because QA engineers failed to work equal overtime alongside backend staff. | **ID:** Lead time berlipat ganda karena tim QA tidak bekerja lembur setara dengan tim backend.
  - _Rationale EN_: Demanding overtime at a bottleneck ignores systemic cross-functional swarming.
  - _Rationale ID_: Menuntut lembur pada titik hambatan mengabaikan solusi kolaborasi lintas fungsi tim.

- **Explanation (EN)**: Systems thinking and queueing theory show that 100% resource utilization causes exponential queue growth at downstream constraints; cross-functional swarming around bottlenecks optimizes end-to-end flow.
- **Explanation (ID)**: Berpikir sistem dan teori antrean menunjukkan utilisasi individu 100% memicu lonjakan antrean di hilir; kolaborasi lintas peran di titik hambatan jauh lebih efektif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0009 — Mindset | L1 (Understand / conceptual)

- **EN Stem**: While reviewing a digital team board, an agile coach discovers four cards sitting untouched for nine days in the "In Progress" column because an external vendor API key is missing, yet nobody flagged them as blocked out of fear of looking slow. Why does this undermine Scrum empiricism?
- **ID Stem**: Saat meninjau papan kerja digital tim, seorang pelatih agile menemukan empat kartu diam sembilan hari di kolom "In Progress" karena kunci API vendor belum tersedia, namun tak seorang pun menandainya terblokir karena takut terlihat lamban. Mengapa hal ini merusak empirisme Scrum?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Theory — Three Pillars of Empiricism | Clause: Scrum Theory — Three Pillars of Empiricism)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cards waiting on external keys should be deleted from the board until the vendor replies. | **ID:** Kartu yang menunggu kunci eksternal seharusnya dihapus dari papan hingga vendor membalas.
  - _Rationale EN_: Deleting active WIP hides real work obligations and undermines sprint capacity visibility.
  - _Rationale ID_: Menghapus pekerjaan aktif menghilangkan visibilitas kewajiban dan kapasitas tim yang sebenarnya.
- [   ] `opt_1`: **EN:** External vendor waits should be counted as completed story points to stabilize velocity. | **ID:** Penantian vendor eksternal sebaiknya dihitung sebagai poin selesai agar velocity tetap stabil.
  - _Rationale EN_: Awarding points for unfinished work distorts velocity forecasting completely.
  - _Rationale ID_: Memberi poin pada pekerjaan belum selesai mengacaukan seluruh peramalan velocity.
- [   ] `opt_2`: **EN:** Digital boards are intended strictly for developers and should hide blocked flags from stakeholders. | **ID:** Papan kerja digital hanya untuk internal pengembang dan harus menyembunyikan tanda hambatan dari pemangku kepentingan.
  - _Rationale EN_: Visible blockers invite constructive organizational impediment removal.
  - _Rationale ID_: Penanda hambatan yang terlihat justru mengundang bantuan cepat untuk menyingkirkan kendala.
- [KEY] `opt_3`: **EN:** Concealing blockers corrupts transparency, preventing timely inspection and leadership help. | **ID:** Menyembunyikan hambatan merusak transparansi sehingga inspeksi dini dan bantuan lintas tim tertunda.
  - _Rationale EN_: Correct: Empiricism relies on accurate artifact transparency; hidden impediments prevent adaptation.
  - _Rationale ID_: Benar: Empirisme bertumpu pada transparansi nyata; hambatan tersembunyi menghambat adaptasi tepat waktu.

- **Explanation (EN)**: In Scrum and Kanban, transparency is the foundation of inspection and adaptation; hiding blocked items invalidates flow metrics and delays organizational impediment removal.
- **Explanation (ID)**: Dalam Scrum dan Kanban, transparansi adalah fondasi inspeksi dan adaptasi; menyamarkan item terblokir merusak metrik aliran dan menunda solusi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0010 — Mindset | L2 (Apply / situational_judgment)

- **EN Stem**: A newly formed hybrid healthcare-analytics squad spans Singapore and Jakarta with members holding conflicting expectations on Slack response times, pull-request review turnaround, and meeting-free focus blocks. What should the practitioner facilitate first?
- **ID Stem**: Skuad analitik kesehatan hibrida baru yang tersebar di Singapura dan Jakarta memiliki harapan berbeda soal waktu balas Slack, tenggat tinjauan pull-request, dan jam fokus tanpa rapat. Apa yang sebaiknya difasilitasi praktisi terlebih dahulu?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 4 — Agile Team Charter & Ground Rules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wait three sprints until interpersonal friction escalates before discussing communication norms. | **ID:** Tunggu tiga sprint sampai gesekan antaranggota memuncak sebelum membahas norma komunikasi.
  - _Rationale EN_: Delaying explicit expectations allows preventable frustration to erode early team trust.
  - _Rationale ID_: Menunda kejelasan ekspektasi membiarkan frustrasi merusak kepercayaan tim sejak awal.
- [   ] `opt_1`: **EN:** Delegate rule enforcement exclusively to the senior-most architect in Singapore. | **ID:** Serahkan penegakan aturan sepenuhnya kepada arsitek paling senior di Singapura.
  - _Rationale EN_: Unilateral policing replaces peer accountability with command-and-control hierarchy.
  - _Rationale ID_: Pengawasan sepihak menggantikan akuntabilitas kolektif dengan kendali hierarkis.
- [KEY] `opt_2`: **EN:** A collaborative workshop to co-create explicit working agreements revisited in retrospectives. | **ID:** Lokakarya kolaboratif untuk menyusun kesepakatan kerja bersama yang ditinjau ulang di retrospektif.
  - _Rationale EN_: Correct: Co-authored team norms build commitment and eliminate silent friction across hybrid locations.
  - _Rationale ID_: Benar: Norma kerja yang disusun bersama membangun rasa memiliki dan mencegah salah paham lintas lokasi.
- [   ] `opt_3`: **EN:** A corporate HR policy memo mandating identical 9-to-5 webcam presence across every timezone. | **ID:** Memo kebijakan SDM korporat yang mewajibkan kehadiran kamera pukul 9-5 seragam di semua zona waktu.
  - _Rationale EN_: Rigid top-down mandates undermine self-organization and ignore timezone realities.
  - _Rationale ID_: Mandat kaku dari atas melemahkan kemandirian tim dan mengabaikan perbedaan zona waktu.

- **Explanation (EN)**: Agile team charters and working agreements establish explicit, co-owned behavioral norms around collaboration, Definition of Done, and communication—revisited continuously as the team matures.
- **Explanation (ID)**: Kesepakatan kerja tim agile menetapkan norma kolaborasi, Definition of Done, dan komunikasi yang disepakati bersama serta diperbarui secara berkala.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0011 — Mindset | L4 (Evaluate / analytical)

- **EN Stem**: An EdTech product squad proudly increases output from 30 to 48 story points per sprint over four cycles, shipping twelve new dashboard filters. Yet weekly student homework completion stays unchanged at 34%. How does an agile mindset diagnose this gap?
- **ID Stem**: Sebuah skuad produk EdTech bangga menaikkan keluaran dari 30 ke 48 story point per sprint selama empat siklus dan merilis dua belas filter dasbor baru. Namun tingkat penyelesaian tugas mingguan siswa tetap stagnan di 34%. Bagaimana pola pikir agile mendiagnosis kesenjangan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Section 2.6 — Value Delivery & Outcome Measurement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable telemetry tracking on filter usage so engineers focus purely on sprint commitments. | **ID:** Matikan pelacakan telemetri pemakaian filter agar insinyur fokus murni pada komitmen sprint.
  - _Rationale EN_: Removing outcome telemetry blinds the team to empirical user behavior.
  - _Rationale ID_: Mematikan telemetri membutakan tim dari bukti empiris perilaku pengguna.
- [KEY] `opt_1`: **EN:** Output rose without outcome checks; inspect adoption. | **ID:** Output naik tanpa cek hasil; tinjau adopsi pengguna.
  - _Rationale EN_: Correct: Shipping more features that users ignore fails value delivery; empiricism inspects actual outcomes.
  - _Rationale ID_: Benar: Merilis banyak fitur tanpa dampak perilaku pengguna gagal memberi nilai; fokus harus bergeser ke outcome.
- [   ] `opt_2`: **EN:** Increase the next sprint’s story-point target to 60 points to accelerate filter production. | **ID:** Naikkan target story point sprint berikutnya menjadi 60 poin agar produksi filter semakin cepat.
  - _Rationale EN_: Accelerating low-value output compounds waste instead of solving student engagement.
  - _Rationale ID_: Mempercepat produksi fitur bernilai rendah hanya memperbesar pemborosan.
- [   ] `opt_3`: **EN:** Recalibrate story point weights downward so historical velocity looks appropriately modest. | **ID:** Kalibrasi ulang bobot story point ke bawah agar grafik velocity historis terlihat lebih wajar.
  - _Rationale EN_: Adjusting point scales is cosmetic and ignores whether built features improve learning outcomes.
  - _Rationale ID_: Mengubah skala poin hanya bersifat kosmetik tanpa menjawab dampak nyata bagi siswa.

- **Explanation (EN)**: Agile delivery prioritizes customer outcomes over feature output; teams inspect behavioral metrics and pivot backlog hypotheses when shipped features fail to move target outcomes.
- **Explanation (ID)**: Pengiriman agile mengutamakan dampak nyata bagi pengguna (outcome) di atas sekadar jumlah fitur (output), sehingga umpan balik adopsi mengarahkan adaptasi backlog.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0012 — Mindset | L2 (Apply / situational_judgment)

- **EN Stem**: A newly transitioned agile team complains of low ownership because a project coordinator pre-assigns every JIRA subtask to specific developers before Sprint Planning and reassigns them during Daily Standup. What coaching step corrects this anti-pattern?
- **ID Stem**: Sebuah tim agile yang baru bertransisi mengeluhkan rasa memiliki yang rendah karena koordinator proyek membagi setiap subtugas JIRA ke pengembang tertentu sebelum Sprint Planning dan memindahkannya saat Daily Standup. Langkah pembinaan mana yang mengoreksi anti-pola ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Self-Managing Developers | Clause: Scrum Team — Self-Managing Developers)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Clarify Sprint Goals while letting Developers pull and organize daily tasks. | **ID:** Perjelas Sprint Goal sambil membiarkan Developers menarik dan mengatur tugas.
  - _Rationale EN_: Correct: Respecting self-organization lets the people doing the work decide how to turn backlog items into an Increment.
  - _Rationale ID_: Benar: Kemandirian tim memberi ruang bagi pelaksana teknis menentukan cara terbaik mencapai Sprint Goal.
- [   ] `opt_1`: **EN:** Ask the coordinator to hold longer 45-minute daily assignment calls to explain task rationale. | **ID:** Minta koordinator mengadakan rapat pembagian tugas harian selama 45 menit untuk menjelaskan alasannya.
  - _Rationale EN_: Longer top-down assignment meetings deepen micromanagement and waste Standup timeboxes.
  - _Rationale ID_: Rapat penugasan lebih lama justru memperdalam kontrol mikro dan melanggar batas waktu Standup.
- [   ] `opt_2`: **EN:** Eliminate the Sprint Backlog board altogether so individuals work from private personal checklists. | **ID:** Hapus papan Sprint Backlog sama sekali agar tiap individu bekerja dari daftar catatan pribadi.
  - _Rationale EN_: Removing shared boards destroys Sprint visibility and collaborative swarming.
  - _Rationale ID_: Menghapus papan kerja bersama menghilangkan transparansi dan kolaborasi tim.
- [   ] `opt_3`: **EN:** Require department supervisors to approve daily task swaps. | **ID:** Wajibkan penyelia departemen fungsional menyetujui pertukaran tugas harian melalui surel.
  - _Rationale EN_: External approval for daily task coordination undermines team agility completely.
  - _Rationale ID_: Persetujuan eksternal untuk koordinasi harian melumpuhkan kelincahan tim.

- **Explanation (EN)**: Agile principles trust motivated self-organizing teams to determine how work gets done; leaders clarify the desired outcome and constraints rather than micromanaging individual task assignments.
- **Explanation (ID)**: Prinsip agile mempercayakan tim mandiri merancang cara kerja terbaik menuju tujuan bersama, bukan dikendalikan lewat pembagian tugas mikro oleh koordinator.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0013 — Mindset | L3 (Analyze / analytical)

- **EN Stem**: A public health insurer must stay within an annual $900,000 vendor ceiling for a modern claims portal, yet expects sprint feedback to reshape feature priorities every month. Which contracting mindset aligns best with agile delivery?
- **ID Stem**: Sebuah lembaga asuransi kesehatan publik wajib mematuhi pagu tahunan $900.000 untuk portal klaim modern, namun memperkirakan umpan balik sprint akan mengubah prioritas fitur setiap bulan. Pola pikir kontrak mana yang paling selaras dengan pengiriman agile?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 6 — Agile Contracting & Procurement Mindset | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A rigid fixed-scope, fixed-date lump-sum specification locking all 300 screens before sprint one. | **ID:** Spesifikasi lump-sum cakupan dan tanggal kaku yang mengunci seluruh 300 layar sebelum sprint pertama.
  - _Rationale EN_: Upfront screen locking fights empirical user discovery and breeds change-order friction.
  - _Rationale ID_: Penguncian layar di awal bertentangan dengan penemuan produk empiris dan memicu sengketa perubahan.
- [   ] `opt_1`: **EN:** An uncapped open-ended hourly billing agreement without release checkpoints or budget thresholds. | **ID:** Perjanjian tagihan per jam tanpa batas pagu serta tanpa titik pemeriksaan rilis.
  - _Rationale EN_: Uncapped contracts violate public budget governance and reduce mutual urgency for value.
  - _Rationale ID_: Kontrak tanpa pagu menyalahi tata kelola anggaran publik dan melemahkan fokus pada nilai.
- [   ] `opt_2`: **EN:** Penalty-only liquidated damages tied to unchanging initial wireframe layouts. | **ID:** Klausul denda keterlambatan yang terikat pada rancangan wireframe awal tanpa ruang adaptasi.
  - _Rationale EN_: Penalizing deviations from early guesses incentivizes building obsolete software.
  - _Rationale ID_: Menghukum penyesuaian desain awal justru memaksa vendor membangun fitur yang sudah tidak relevan.
- [KEY] `opt_3`: **EN:** A capped budget with fixed-cadence releases and mutual scope-swap or early-exit provisions. | **ID:** Anggaran berbatas pagu dengan rilis berirama tetap serta klausul pertukaran cakupan atau penghentian dini.
  - _Rationale EN_: Correct: Fixed cost ceiling plus adaptive scope prioritization protects financial governance and product value.
  - _Rationale ID_: Benar: Pagu biaya tetap yang dipadukan dengan fleksibilitas prioritas backlog menjaga anggaran sekaligus nilai produk.

- **Explanation (EN)**: Agile contracting models—such as capped target-cost, incremental delivery milestones, and "money for nothing / change for free" scope swaps—protect buyer budget ceilings while honoring iterative learning.
- **Explanation (ID)**: Model kontrak agile memadukan pagu anggaran yang aman dengan fleksibilitas pertukaran backlog bernilai setara agar produk tetap relevan tanpa mengorbankan tata kelola biaya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0014 — Mindset | L4 (Evaluate / situational_judgment)

- **EN Stem**: Internal compliance auditors at a commercial bank threaten to halt a new mobile lending pilot, arguing that agile teams "refuse to document controls or retain audit evidence." How should the agile leader address this misconception?
- **ID Stem**: Auditor kepatuhan internal di sebuah bank komersial mengancam menghentikan pilot pinjaman seluler baru karena menilai tim agile "menolak mendokumentasikan kontrol dan bukti audit." Bagaimana pemimpin agile meluruskan miskonsepsi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 6 — Organizational Considerations & Compliance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask executive sponsors to exempt the pilot from internal audit reviews until year two. | **ID:** Minta sponsor eksekutif membebaskan pilot dari tinjauan audit internal hingga tahun kedua.
  - _Rationale EN_: Seeking audit exemptions breeds distrust and risks major regulatory exposure.
  - _Rationale ID_: Meminta pengecualian audit menumbuhkan ketidakpercayaan dan meningkatkan paparan risiko regulasi.
- [   ] `opt_1`: **EN:** Cite the Agile Manifesto slogan "working software over documentation" to reject auditor requests. | **ID:** Kutip slogan Agile Manifesto "perangkat lunak berfungsi di atas dokumentasi" untuk menolak permintaan auditor.
  - _Rationale EN_: Misquoting the Manifesto ignores that value on the right (comprehensive documentation/compliance) still matters when required.
  - _Rationale ID_: Salah menafsirkan Manifesto mengabaikan kebutuhan dokumentasi kepatuhan yang tetap bernilai.
- [KEY] `opt_2`: **EN:** Co-design lightweight automated CI/CD audit trails and living compliance checks embedded in the DoD. | **ID:** Rancang bersama jejak audit CI/CD otomatis yang ringan dan pemeriksaan kepatuhan langsung di dalam DoD.
  - _Rationale EN_: Correct: Agile eliminates redundant ceremony paperwork while delivering stronger real-time automated traceability.
  - _Rationale ID_: Benar: Agile memangkas birokrasi dokumen berulang sambil menghasilkan bukti kepatuhan otomatis yang lebih kuat.
- [   ] `opt_3`: **EN:** Restore a 120-page manual Word sign-off binder per sprint to appease auditors rapidly. | **ID:** Kembalikan bundel persetujuan Word manual 120 halaman per sprint agar auditor segera tenang.
  - _Rationale EN_: Heavy manual binders reinstate batch friction without improving actual control quality.
  - _Rationale ID_: Mengembalikan bundel dokumen manual tebal memulihkan pemborosan tanpa menaikkan mutu kontrol.

- **Explanation (EN)**: Agile mindset distinguishes wasteful speculative paperwork from essential compliance evidence; embedding automated test logs, approvals, and traceability inside pipelines satisfies auditors cleanly.
- **Explanation (ID)**: Pola pikir agile membedakan dokumen seremonial yang boros dari bukti kepatuhan esensial; jejak audit otomatis di dalam pipeline memenuhi kebutuhan auditor tanpa memperlambat rilis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0015 — Leadership | L2 (Apply / situational_judgment)

- **EN Stem**: Halfway through a critical sprint for a retail POS integration, a regional sales director repeatedly sends direct Slack messages to junior developers requesting "quick demo tweaks" for prospective clients, derailing Sprint Goal progress. What should the agile leader do?
- **ID Stem**: Di tengah sprint kritis integrasi kasir ritel, direktur penjualan berulang kali mengirim pesan Slack langsung ke pengembang junior meminta "penyesuaian demo cepat" bagi calon klien hingga mengganggu Sprint Goal. Apa yang harus dilakukan pemimpin agile?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 4 — Servant Leadership Responsibilities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Leave a 40% unplanned slack buffer in every sprint exclusively for ad-hoc sales pings. | **ID:** Sisihkan 40% kapasitas kosong di setiap sprint khusus untuk permintaan mendadak tim penjualan.
  - _Rationale EN_: Reserving massive unvetted buffers encourages undisciplined bypasses of Product Backlog governance.
  - _Rationale ID_: Menyediakan cadangan besar tanpa seleksi mendorong kebiasaan melangkahi tata kelola Product Backlog.
- [KEY] `opt_1`: **EN:** Coach the sales director to route requests via the Product Owner cleanly. | **ID:** Latih direktur penjualan menyalurkan permintaan melalui Product Owner.
  - _Rationale EN_: Correct: Protecting the team’s single prioritization intake preserves Sprint Goal integrity and alignment.
  - _Rationale ID_: Benar: Menjaga satu jalur prioritas melalui Product Owner melindungi fokus tim dan pencapaian Sprint Goal.
- [   ] `opt_2`: **EN:** Instruct developers to fulfill sales tweaks secretly after hours so neither side complains. | **ID:** Minta pengembang mengerjakan permintaan penjualan diam-diam di luar jam kerja agar semua pihak puas.
  - _Rationale EN_: Hidden overtime work masks priority conflict and burns out engineers.
  - _Rationale ID_: Lembur tersembunyi menutupi konflik prioritas dan memicu kelelahan tim.
- [   ] `opt_3`: **EN:** Revoke sales staff access to Slack channels immediately. | **ID:** Cabut akses staf penjualan dari saluran Slack secara permanen tanpa penjelasan.
  - _Rationale EN_: Cutting communication channels abruptly breeds resentment rather than building stakeholder alignment.
  - _Rationale ID_: Memutus akses komunikasi secara sepihak memicu ketegangan tanpa membangun keselarasan.

- **Explanation (EN)**: Servant leaders protect the team from disruptive backchannel interruptions and coach stakeholders to collaborate with the Product Owner for transparent prioritization.
- **Explanation (ID)**: Pemimpin pelayan melindungi tim dari interupsi jalur belakang dan membimbing pemangku kepentingan menyalurkan kebutuhan lewat Product Owner secara transparan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0016 — Leadership | L3 (Analyze / analytical)

- **EN Stem**: An agile pod transitioning away from traditional management stalls whenever minor UI library updates or test-tool upgrades arise, waiting days for a busy Engineering VP to reply. How can the agile coach accelerate empowerment without losing governance?
- **ID Stem**: Sebuah skuad agile yang beralih dari manajemen tradisional kerap macet saat pembaruan pustaka UI kecil atau peningkatan alat uji, menunggu berhari-hari balasan VP Engineering. Bagaimana pelatih agile mempercepat kemandirian tim tanpa mengorbankan tata kelola?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Section 2.4 — Empowering Self-Managing Teams | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Run a joint delegation authority exercise with the VP and squad. | **ID:** Jalankan latihan batas wewenang delegasi bersama VP dan skuad.
  - _Rationale EN_: Correct: Explicit delegation levels give teams confidence to act autonomously within agreed risk guardrails.
  - _Rationale ID_: Benar: Batas delegasi yang eksplisit memberi keyakinan bagi tim bertindak mandiri dalam koridor risiko yang jelas.
- [   ] `opt_1`: **EN:** Tell the squad to ignore VP preferences on every technical and commercial budget choice. | **ID:** Minta skuad mengabaikan preferensi VP pada seluruh keputusan teknis maupun anggaran komersial.
  - _Rationale EN_: Bypassing legitimate budget and enterprise architecture guardrails breaks organizational trust.
  - _Rationale ID_: Mengabaikan koridor anggaran dan arsitektur perusahaan merusak kepercayaan organisasi.
- [   ] `opt_2`: **EN:** Schedule a weekly VP approval board for dependency upgrades. | **ID:** Jadwalkan dewan persetujuan VP mingguan selama 90 menit untuk memeriksa setiap pembaruan pustaka.
  - _Rationale EN_: Centralizing minor library approvals reinforces dependency bottlenecks.
  - _Rationale ID_: Memusatkan persetujuan pembaruan kecil di level VP justru mengabadikan hambatan antrean.
- [   ] `opt_3`: **EN:** Appoint the Scrum Master as permanent technical approver for all library decisions. | **ID:** Tunjuk Scrum Master sebagai pemberi persetujuan teknis permanen untuk semua keputusan pustaka.
  - _Rationale EN_: Shifting bottleneck authority to the Scrum Master violates team self-management.
  - _Rationale ID_: Memindahkan kendali persetujuan ke Scrum Master tetap menghalangi kemandirian tim.

- **Explanation (EN)**: Structured delegation frameworks (such as Management 3.0 Delegation Poker) make decision authority transparent across team and leadership levels, accelerating autonomous execution safely.
- **Explanation (ID)**: Pemetaan tingkat delegasi yang eksplisit memperjelas mana keputusan otonom tim dan mana yang memerlukan konsultasi pimpinan, sehingga eksekusi berjalan cepat dan aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0017 — Leadership | L4 (Evaluate / situational_judgment)

- **EN Stem**: Inside a media-streaming platform squad, half the backend engineers champion GraphQL while the other half insist on REST, turning refinement meetings tense and personal. Neither side listens anymore. How should the agile leader intervene?
- **ID Stem**: Di dalam skuad platform streaming media, separuh insinyur backend membela GraphQL sementara separuh lainnya bersikeras pada REST sehingga rapat refinement menegang dan bersifat personal. Kedua kubu berhenti saling mendengar. Bagaimana pemimpin agile mengintervensi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 4 — Conflict Resolution & Collaborative Problem-Solving | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Flip a coin at Standup to end the debate quickly. | **ID:** Lempar koin saat Daily Standup untuk mengakhiri perdebatan secara cepat dan menjaga ketenangan tim.
  - _Rationale EN_: Arbitrary decisions ignore architectural merit and leave half the team uncommitted.
  - _Rationale ID_: Keputusan acak mengabaikan pertimbangan arsitektur dan membuat separuh tim tidak berkomitmen.
- [   ] `opt_1`: **EN:** Split the squad permanently into two competing teams building duplicate APIs in parallel. | **ID:** Pecah skuad secara permanen menjadi dua tim bersaing yang membangun API ganda secara paralel.
  - _Rationale EN_: Duplicating platform APIs doubles maintenance overhead and fractures product cohesion.
  - _Rationale ID_: Membangun dua API paralel menggandakan beban pemeliharaan dan memecah kohesi produk.
- [   ] `opt_2`: **EN:** Ban technical architecture debates from all team spaces and issue a unilateral tech-lead decree. | **ID:** Larang perdebatan arsitektur teknis di seluruh forum tim dan terbitkan ketetapan sepihak pemimpin teknis.
  - _Rationale EN_: Suppressing healthy technical tension kills psychological safety and critical thinking.
  - _Rationale ID_: Membungkam diskusi teknis yang sehat merusak keamanan psikologis dan inovasi tim.
- [KEY] `opt_3`: **EN:** Run a trade-off workshop comparing REST vs. GraphQL on latency and skills. | **ID:** Adakan lokakarya uji REST vs. GraphQL terhadap latensi dan keahlian.
  - _Rationale EN_: Correct: Reframing personal debate into shared empirical criteria enables collaborative resolution.
  - _Rationale ID_: Benar: Mengalihkan perdebatan personal ke kriteria objektif bersama membuka jalan menuju konsensus.

- **Explanation (EN)**: Healthy conflict drives better technical decisions when facilitated around shared evaluation criteria, objective experiments, and respectful psychological safety.
- **Explanation (ID)**: Konflik teknis yang sehat menghasilkan keputusan lebih baik ketika difasilitasi lewat kriteria evaluasi objektif dan ruang dialog yang saling menghormati.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0018 — Leadership | L2 (Apply / situational_judgment)

- **EN Stem**: An industrial IoT team splits evenly between a central office in Munich and remote engineers across Kuala Lumpur. The remote members notice major design choices keep happening over informal lunch chats in Munich without recorded rationale. What leadership practice restores inclusion?
- **ID Stem**: Sebuah tim IoT industri terbagi rata antara kantor pusat di Munich dan insinyur jarak jauh di Kuala Lumpur. Anggota jarak jauh menyadari keputusan desain besar terus terjadi lewat obrolan makan siang informal di Munich tanpa catatan alasan. Praktik kepemimpinan mana yang memulihkan inklusivitas?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 4 — Geographically Distributed Agile Teams | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ban Munich staff from eating lunch together at work. | **ID:** Larang rekan kerja di Munich makan siang bersama atau berdiskusi santai di kantor.
  - _Rationale EN_: Policing social interaction misses the real fix: making formal decision-making transparent and inclusive.
  - _Rationale ID_: Melarang interaksi sosial tidak tepat sasaran; solusinya adalah membawa keputusan final ke forum terbuka.
- [   ] `opt_1`: **EN:** Limit Kuala Lumpur members strictly to isolated bug fixes while Munich owns architecture. | **ID:** Batasi anggota Kuala Lumpur khusus pada perbaikan bug terpisah sementara Munich memegang arsitektur.
  - _Rationale EN_: Creating second-class sub-teams destroys cross-functional trust and capability.
  - _Rationale ID_: Menciptakan tim kelas dua menghancurkan kepercayaan dan efektivitas lintas fungsi.
- [KEY] `opt_2`: **EN:** Document decisions in shared async threads and review in overlap hours. | **ID:** Catat keputusan di utas asinkron bersama dan tinjau pada jam irisan.
  - _Rationale EN_: Correct: Remote-first documentation and structured overlap ceremonies equalize voice regardless of location.
  - _Rationale ID_: Benar: Dokumentasi asinkron terbuka dan peninjauan di jam irisan menjamin kesetaraan suara seluruh anggota.
- [   ] `opt_3`: **EN:** Require Kuala Lumpur engineers to shift their sleep schedules permanently to Munich daytime hours. | **ID:** Wajibkan insinyur di Kuala Lumpur menggeser jam tidur permanen mengikuti jam siang Munich.
  - _Rationale EN_: Forcing one location to carry 100% timezone burden damages retention and sustainable pace.
  - _Rationale ID_: Membebankan penyesuaian jam kerja sepenuhnya pada satu lokasi merusak keberlanjutan kerja tim.

- **Explanation (EN)**: Remote-first practices—documenting proposals asynchronously, keeping boards single-source-of-truth, and rotating overlapping sync times—prevent co-located proximity bias.
- **Explanation (ID)**: Praktik remote-first melalui catatan keputusan asinkron dan sesi sinkronisasi di jam irisan mencegah bias kedekatan fisik pada tim hibrida.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0019 — Leadership | L5 (Evaluate / complex_case)

- **EN Stem**: An insurance platform squad deploys code cleanly to staging multiple times weekly with 94% automated test coverage, yet production releases wait three weeks for a biweekly enterprise Change Advisory Board (CAB) meeting that rubber-stamps tickets blindly. How should the agile leader tackle this organizational impediment?
- **ID Stem**: Skuad platform asuransi merilis kode ke staging berkali-kali tiap minggu dengan cakupan uji otomatis 94%, namun rilis produksi tertahan tiga minggu menunggu rapat Change Advisory Board (CAB) dua mingguan yang hanya menyetujui tiket secara formalitas. Bagaimana pemimpin agile mengatasi hambatan organisasi ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 6 — Removing Organizational Impediments | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Demand the CTO disband the enterprise CAB across all legacy mainframe systems immediately. | **ID:** Tuntut CTO membubarkan CAB perusahaan di seluruh sistem mainframe lama saat itu juga.
  - _Rationale EN_: Sweeping demands without risk-tiered evidence trigger institutional pushback.
  - _Rationale ID_: Tuntutan ekstrem tanpa bukti kontrol berbasis risiko memicu penolakan keras institusional.
- [KEY] `opt_1`: **EN:** Present pipeline metrics to operations to pilot automated pre-approvals. | **ID:** Sajikan metrik pipeline ke operasi untuk uji pra-persetujuan otomatis.
  - _Rationale EN_: Correct: Evidence-based collaboration with governance owners streamlines low-risk releases without losing control.
  - _Rationale ID_: Benar: Kolaborasi berbasis bukti bersama pemilik tata kelola mempercepat rilis berisiko rendah secara aman.
- [   ] `opt_2`: **EN:** Label features as emergency patches to skip CAB rules. | **ID:** Beri label rahasia "tambalan darurat" pada rilis fitur biasa agar pengembang melewati aturan CAB.
  - _Rationale EN_: Gaming governance classifications undermines audit integrity and leadership trust.
  - _Rationale ID_: Memanipulasi kategori rilis merusak integritas audit dan kepercayaan lintas divisi.
- [   ] `opt_3`: **EN:** Stop running automated staging deploys and bundle everything into quarterly releases matching CAB. | **ID:** Hentikan rilis staging otomatis dan gabungkan semuanya menjadi rilis kuartalan mengikuti jadwal CAB.
  - _Rationale EN_: Surrendering continuous delivery to legacy batch cadence increases release failure risk.
  - _Rationale ID_: Mengembalikan rilis ke batch besar kuartalan memperbesar risiko kegagalan peluncuran.

- **Explanation (EN)**: Agile leadership removes organizational bottlenecks collaboratively—demonstrating automated test, rollback, and monitoring controls to earn pre-approved standard-change pathways.
- **Explanation (ID)**: Kepemimpinan agile membongkar hambatan organisasi secara kolaboratif dengan membuktikan kontrol uji otomatis dan rollback agar rilis berisiko rendah mendapat jalur persetujuan cepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0020 — Leadership | L3 (Analyze / situational_judgment)

- **EN Stem**: Six months before a smart-energy analytics launch, the chief commercial officer demands a single guaranteed calendar date for all forty planned epics, refusing range forecasts. How should the agile delivery lead frame expectations constructively?
- **ID Stem**: Enam bulan sebelum peluncuran analitik energi cerdas, direktur komersial menuntut satu tanggal kalender pasti untuk seluruh empat puluh epik rencana dan menolak proyeksi rentang waktu. Bagaimana pemimpin pengiriman agile menyelaraskan ekspektasi secara konstruktif?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Section 2.8 — Probabilistic Forecasting & Stakeholder Alignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Share confidence-range forecasts from throughput plus scope tradeoffs. | **ID:** Sajikan proyeksi rentang keyakinan throughput serta opsi tukar cakupan.
  - _Rationale EN_: Correct: Probabilistic forecasts plus flexible lower-priority scope protect business launch dates honestly.
  - _Rationale ID_: Benar: Proyeksi probabilistik dan fleksibilitas cakupan berprioritas rendah menjaga ketepatan rilis secara jujur.
- [   ] `opt_1`: **EN:** Pick the earliest optimistic date to appease the executive and revise it quietly two weeks prior. | **ID:** Pilih tanggal paling optimistis agar eksekutif senang lalu revisi diam-diam dua minggu sebelum hari H.
  - _Rationale EN_: False precision erodes credibility and causes severe commercial launch disruption later.
  - _Rationale ID_: Kepastian palsu menghancurkan kredibilitas dan mengacaukan rencana peluncuran komersial.
- [   ] `opt_2`: **EN:** Withhold all forecasts until three sprints before release. | **ID:** Tolak memberikan perkiraan jadwal apa pun hingga tiga sprint menjelang tanggal rilis.
  - _Rationale EN_: Withholding roadmap visibility leaves commercial marketing unable to plan responsibly.
  - _Rationale ID_: Menolak memberi gambaran jadwal menghambat kesiapan pemasaran dan mitra bisnis.
- [   ] `opt_3`: **EN:** Pad every epic estimate by 300% secretly so the team finishes months ahead of the announced date. | **ID:** Gandakan diam-diam setiap estimasi epik sebesar 300% agar tim selalu selesai jauh lebih awal.
  - _Rationale EN_: Hidden sandbagging distorts investment ROI and delays viable value delivery.
  - _Rationale ID_: Penggelembungan estimasi tersembunyi mengacaukan evaluasi investasi dan memperlambat prioritas.

- **Explanation (EN)**: Agile leadership replaces false single-point guarantees with empirical throughput ranges (e.g., 85% confidence window) and clear scope trade-offs centered on highest-value features.
- **Explanation (ID)**: Kepemimpinan agile menggantikan janji tanggal tunggal semu dengan proyeksi rentang berbasis throughput empiris dan kejelasan opsi penyesuaian cakupan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0021 — Leadership | L2 (Apply / situational_judgment)

- **EN Stem**: Whenever schema optimization or query tuning appears in a logistics squad, work stalls because only one specialist DBA understands the indexing engine, and whenever she takes leave, entire sprints slip. What team capability strategy should the agile leader encourage?
- **ID Stem**: Setiap kali optimasi skema atau penyetelan kueri muncul di skuad logistik, pekerjaan macet karena hanya satu spesialis DBA yang memahami mesin indeks, dan saat ia cuti, sprint gagal tuntas. Strategi kapabilitas tim mana yang sebaiknya didorong pemimpin agile?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 4 — Cross-Functional T-Shaped Teams | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Restrict the DBA’s vacation calendar during active release quarters to preserve continuity. | **ID:** Batasi jadwal cuti DBA selama kuartal rilis aktif demi menjaga kelancaran pekerjaan.
  - _Rationale EN_: Curtailing employee leave treats symptoms unfairly and worsens burnout/attrition risk.
  - _Rationale ID_: Membatasi hak cuti memperburuk kelelahan staf dan risiko pengunduran diri tanpa mengatasi akar ketergantungan.
- [   ] `opt_1`: **EN:** Hide database migration scripts from non-DBA engineers. | **ID:** Larang seluruh insinyur non-DBA melihat skrip migrasi basis data di repositori kode.
  - _Rationale EN_: Locking knowledge behind rigid silos worsens the bus-factor bottleneck.
  - _Rationale ID_: Menutup akses pengetahuan di balik sekat peran justru memperparah kemacetan tim.
- [   ] `opt_2`: **EN:** Move all database schema changes out of the sprint into an external six-week change queue. | **ID:** Keluarkan seluruh perubahan skema basis data dari sprint ke antrean perubahan eksternal enam minggu.
  - _Rationale EN_: Externalizing core work breaks cross-functional sprint completion.
  - _Rationale ID_: Memindahkan komponen inti ke luar tim memecah kemampuan tim menuntaskan inkremen secara utuh.
- [KEY] `opt_3`: **EN:** Use pairing sessions so backend peers build secondary T-shaped DBA skills. | **ID:** Terapkan pairing agar rekan backend membangun keahlian sekunder basis data.
  - _Rationale EN_: Correct: Broadening T-shaped overlap reduces single-person queues without erasing deep expertise.
  - _Rationale ID_: Benar: Mengembangkan keterampilan T-shaped mengurangi ketergantungan pada satu individu tanpa menghapus keahlian mendalam.

- **Explanation (EN)**: Agile teams thrive on T-shaped generalists—deep mastery in one specialty paired with broad working fluency across adjacent skills—cultivated via pairing and collaborative swarming.
- **Explanation (ID)**: Tim agile mengandalkan profil T-shaped—keahlian mendalam di satu bidang plus pemahaman cukup di bidang terkait—melalui kolaborasi berpasangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0022 — Leadership | L4 (Evaluate / situational_judgment)

- **EN Stem**: A newly appointed Product Owner for a banking mobile app feels pressured by five senior VPs and marks over 140 backlog items as "Priority 1" to avoid offending anyone, leaving developers confused about what matters next. How should the agile leader coach the Product Owner?
- **ID Stem**: Seorang Product Owner baru aplikasi perbankan seluler merasa tertekan oleh lima VP senior sehingga menandai lebih dari 140 item backlog sebagai "Prioritas 1" demi menghindari konflik, membuat pengembang bingung menentukan fokus. Bagaimana pemimpin agile membina Product Owner tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Scrum Team — Product Owner Accountability & Coaching | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Split sprint capacity evenly into five 20% slices so every VP gets one minor item each cycle. | **ID:** Bagi kapasitas sprint merata ke lima porsi 20% agar setiap VP mendapat satu fitur kecil tiap siklus.
  - _Rationale EN_: Peanut-butter capacity slicing stalls strategic outcomes across all five streams.
  - _Rationale ID_: Membagi kapasitas rata tanpa prioritas strategis memperlambat seluruh inisiatif penting.
- [   ] `opt_1`: **EN:** Instruct developers to pick whichever Priority-1 ticket looks easiest technically each morning. | **ID:** Minta pengembang memilih tiket Prioritas-1 mana pun yang paling mudah secara teknis setiap pagi.
  - _Rationale EN_: Technical ease does not reflect business value or strategic sequencing.
  - _Rationale ID_: Kemudahan teknis tidak mencerminkan nilai bisnis maupun urutan kebutuhan pelanggan.
- [KEY] `opt_2`: **EN:** Help the PO institute transparent value/ROI criteria and facilitate a joint VP ranking workshop. | **ID:** Bantu PO menerapkan kriteria nilai/ROI yang transparan serta fasilitasi lokakarya pemeringkatan bersama para VP.
  - _Rationale EN_: Correct: Objective scoring criteria and joint alignment empower the PO to say no constructively without political fallout.
  - _Rationale ID_: Benar: Kriteria objektif dan penyelarasan bersama memberdayakan PO menolak permintaan berprioritas rendah secara profesional.
- [   ] `opt_3`: **EN:** Take over Product Backlog ordering personally as Scrum Master until the VPs calm down. | **ID:** Ambil alih pengurutan Product Backlog secara pribadi sebagai Scrum Master hingga situasi mereda.
  - _Rationale EN_: Usurping Product Owner accountability weakens the role permanently.
  - _Rationale ID_: Mengambil alih kewenangan Product Owner justru melemahkan struktur peran tim.

- **Explanation (EN)**: Agile leadership coaches the Product Owner in stakeholder negotiation and objective value-ordering techniques while preserving single-owner accountability for the Product Backlog.
- **Explanation (ID)**: Pemimpin agile mendampingi Product Owner membangun kriteria nilai objektif dan forum penyelarasan pemangku kepentingan tanpa merampas akuntabilitas tunggal PO.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0023 — Leadership | L3 (Analyze / analytical)

- **EN Stem**: An enterprise PMO insists agile product squads submit weekly task-level Gantt percent-complete sheets ("Feature X is 73% coded") alongside story-point updates, consuming half a day of team effort while providing misleading comfort. What governance shift should the agile leader propose?
- **ID Stem**: PMO perusahaan mewajibkan skuad produk agile mengirim lembar persentase selesai Gantt mingguan per tugas ("Fitur X 73% selesai coding") bersama pembaruan story point, yang menyita setengah hari kerja tim sekaligus memberi rasa aman semu. Perubahan tata kelola apa yang sebaiknya diusulkan pemimpin agile?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Section 2.7 — Adaptive Measurement & Governance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hire dedicated administrative clerks inside each squad strictly to maintain dual waterfall charts. | **ID:** Rekrut staf administrasi khusus di tiap skuad hanya untuk memperbarui grafik waterfall ganda.
  - _Rationale EN_: Adding clerical overhead perpetuates non-value-adding waste.
  - _Rationale ID_: Menambah tenaga administrasi untuk laporan ganda melanggengkan pemborosan tanpa nilai tambah.
- [KEY] `opt_1`: **EN:** Replace synthetic task percentages with live working demos, release burnups, and outcome KPIs. | **ID:** Ganti persentase tugas semu dengan demo fitur berfungsi, grafik burnup rilis, dan KPI dampak bisnis.
  - _Rationale EN_: Correct: Real working increments and empirical burnup/outcome telemetry give leadership far truer governance visibility.
  - _Rationale ID_: Benar: Inkremen berfungsi nyata, burnup rilis, dan KPI hasil memberi visibilitas tata kelola yang jauh lebih akurat.
- [   ] `opt_2`: **EN:** Convert story points into fractional hours (1 point = 4.25 hours) to auto-fill PMO Gantt sheets. | **ID:** Konversi story point ke jam pecahan (1 poin = 4,25 jam) untuk mengisi otomatis lembar Gantt PMO.
  - _Rationale EN_: Converting relative complexity points into hours corrupts agile estimation and recreates false precision.
  - _Rationale ID_: Mengonversi poin kompleksitas menjadi jam kerja merusak estimasi relatif dan menciptakan akurasi palsu.
- [   ] `opt_3`: **EN:** Stop submitting any portfolio progress reporting to the PMO permanently. | **ID:** Hentikan pengiriman seluruh laporan progres portofolio kepada PMO secara permanen.
  - _Rationale EN_: Refusing enterprise visibility isolates agile teams from executive investment support.
  - _Rationale ID_: Menolak transparansi portofolio memutuskan dukungan investasi eksekutif terhadap tim.

- **Explanation (EN)**: Agile PMOs replace misleading "percent-coded" task sheets with empirical indicators: working increments demonstrated in Sprint Reviews, cumulative flow/burnup trends, and realized business outcomes.
- **Explanation (ID)**: PMO adaptif mengganti persentase tugas semu dengan indikator empiris berupa perangkat lunak berfungsi nyata, tren burnup/aliran kerja, serta realisasi manfaat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0024 — Leadership | L4 (Evaluate / situational_judgment)

- **EN Stem**: Four sprints before a nationwide retail partner campaign, empirical release burnup data reveals that a third-party warehouse API migration will push full scope delivery at least three weeks past the campaign date. What is the most responsible leadership action?
- **ID Stem**: Empat sprint sebelum kampanye mitra ritel nasional, data burnup rilis empiris menunjukkan migrasi API gudang pihak ketiga akan menggeser penyelesaian penuh minimal tiga minggu melewati tanggal kampanye. Tindakan kepemimpinan mana yang paling bertanggung jawab?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — Forecasting & Transparent Trade-Offs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Alert sponsor and partners early with forecasts and scoped MVP options. | **ID:** Beritahu sponsor dan mitra dini disertai proyeksi dan opsi rilis MVP.
  - _Rationale EN_: Correct: Early transparent disclosure gives commercial partners time to adjust campaign messaging or prioritize a lean launch.
  - _Rationale ID_: Benar: Keterbukaan dini memberi mitra waktu menyesuaikan kampanye atau menyepakati cakupan peluncuran minimum.
- [   ] `opt_1`: **EN:** Wait two more sprints hoping developer velocity rises miraculously before informing stakeholders. | **ID:** Tunggu dua sprint lagi dengan harapan velocity tim melonjak sebelum memberi tahu pemangku kepentingan.
  - _Rationale EN_: Delaying bad news eliminates viable mitigation choices and damages trust severely.
  - _Rationale ID_: Menunda kabar keterlambatan menghilangkan opsi mitigasi awal dan merusak kepercayaan mitra.
- [   ] `opt_2`: **EN:** Drop automated security checks to protect the launch date. | **ID:** Hapus pengujian validasi keamanan otomatis diam-diam agar tanggal kampanye awal tampak aman.
  - _Rationale EN_: Sacrificing production security gates to mask schedule risk creates catastrophic liability.
  - _Rationale ID_: Mengorbankan uji keamanan demi menutupi risiko jadwal memicu kerentanan produksi fatal.
- [   ] `opt_3`: **EN:** Keep the delay internal and advise marketing to launch print ads on the unverified date anyway. | **ID:** Simpan info keterlambatan secara internal dan biarkan tim pemasaran menayangkan iklan sesuai jadwal lama.
  - _Rationale EN_: Letting commercial campaigns advertise unavailable capabilities wastes capital and harms reputation.
  - _Rationale ID_: Membiarkan kampanye mempromosikan fitur yang belum siap membuang anggaran dan merusak reputasi.

- **Explanation (EN)**: Empirical transparency demands surfacing forecast deviations early alongside constructive options—such as trimming lower-priority scope to hit the campaign date or adjusting launch timing.
- **Explanation (ID)**: Transparansi empiris menuntut penyampaian deviasi proyeksi sedini mungkin disertai opsi solusi konstruktif seperti penyesuaian cakupan MVP atau penjadwalan ulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0025 — Leadership | L3 (Analyze / analytical)

- **EN Stem**: After eighteen months together, a mature cybersecurity platform squad consistently achieves Sprint Goals, self-facilitates refinements smoothly, and resolves internal dependencies proactively. Yet the Scrum Master still scripts every retrospective minute rigidly and hovers over daily check-ins. How should the Scrum Master evolve?
- **ID Stem**: Setelah delapan belas bulan bersama, skuad platform keamanan siber yang matang konsisten mencapai Sprint Goal, memfasilitasi refinement dengan lancar, dan menyelesaikan ketergantungan secara proaktif. Namun Scrum Master masih mengatur skrip retrospektif secara kaku dan mengawasi rapat harian ketat. Bagaimana peran Scrum Master sebaiknya berevolusi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Master Service to the Organization | Clause: Scrum Master Service to the Organization)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Introduce stricter daily compliance checklists so the team does not become complacent. | **ID:** Perkenalkan daftar periksa kepatuhan harian yang lebih ketat agar tim tidak terlena.
  - _Rationale EN_: Imposing heavy control on an autonomous performing team lowers morale and wastes maturity.
  - _Rationale ID_: Menambah kontrol ketat pada tim yang sudah mandiri menurunkan moral dan menghambat kelincahan.
- [   ] `opt_1`: **EN:** Disband the mature squad immediately and scatter its members across struggling teams. | **ID:** Bubarkan skuad matang tersebut segera dan sebar anggotanya ke tim-tim yang sedang bermasalah.
  - _Rationale EN_: Destroying high-performing team chemistry sacrifices proven delivery velocity; selective cross-pollination works better.
  - _Rationale ID_: Membubarkan tim berkinerja tinggi menghilangkan sinergi yang sulit dibangun; pertukaran ilmu terarah jauh lebih baik.
- [   ] `opt_2`: **EN:** Stop attending Sprint Reviews and organizational leadership syncs altogether. | **ID:** Berhenti menghadiri Sprint Review maupun rapat sinkronisasi pimpinan organisasi sama sekali.
  - _Rationale EN_: Stepping away from micro-facilitation does not mean abandoning cross-org alignment and Sprint Reviews.
  - _Rationale ID_: Mengurangi kendali mikro bukan berarti melepaskan penyelarasan strategis lintas organisasi.
- [KEY] `opt_3`: **EN:** Step back toward light-touch coaching and focus upward on systemic organizational impediments. | **ID:** Kurangi kontrol teknis tim dan alihkan fokus pada hambatan sistemik di tingkat organisasi.
  - _Rationale EN_: Correct: As teams reach high maturity, servant leaders shift from process teaching to organizational enablement and strategic coaching.
  - _Rationale ID_: Benar: Saat tim mencapai kemandirian tinggi, servant leader bergeser dari pengajaran proses ke pembenahan hambatan organisasi.

- **Explanation (EN)**: Agile coaching adapts to team maturity: starting with structured teaching and hands-on facilitation, then shifting toward systemic organizational coaching and strategic impediment removal.
- **Explanation (ID)**: Pembinaan agile menyesuaikan tingkat kematangan tim: dari pengajaran struktur awal beralih ke pemberdayaan otonomi dan pemecahan hambatan sistemik organisasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0026 — Leadership | L2 (Apply / situational_judgment)

- **EN Stem**: Four agile squads building navigation, battery telemetry, fleet routing, and safety braking for warehouse robots keep discovering breaking API mismatches only at quarterly system integration. What lightweight leadership mechanism aligns squads continuously?
- **ID Stem**: Empat skuad agile yang membangun navigasi, telemetri baterai, perutean armada, dan pengereman keselamatan robot gudang terus mendapati ketidakcocokan API baru saat integrasi kuartalan. Mekanisme kepemimpinan ringan mana yang menyelaraskan keempat skuad secara berkelanjutan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 6 — Scaling & Multi-Team Coordination | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Freeze API contracts for nine months upfront and penalize squads proposing schema improvements. | **ID:** Bekukan kontrak API selama sembilan bulan di awal dan beri penalti bagi skuad yang mengusulkan perbaikan skema.
  - _Rationale EN_: Freezing early schemas prevents adaptive learning as hardware tests uncover edge cases.
  - _Rationale ID_: Membekukan skema terlalu lama menghambat adaptasi saat uji perangkat keras menemukan kasus tepi.
- [   ] `opt_1`: **EN:** Merge all forty engineers into one giant 90-minute Daily Standup every morning. | **ID:** Gabungkan seluruh empat puluh insinyur ke dalam satu rapat Daily Standup raksasa 90 menit setiap pagi.
  - _Rationale EN_: Forty-person daily meetings destroy focus and violate agile timebox efficiency.
  - _Rationale ID_: Rapat harian empat puluh orang menghabiskan waktu produktif dan tidak efektif.
- [KEY] `opt_2`: **EN:** Establish a brief recurring cross-team sync, shared dependency board, and unified integration DoD. | **ID:** Bentuk sinkronisasi lintas skuad singkat berkala, papan ketergantungan bersama, dan DoD integrasi terpadu.
  - _Rationale EN_: Correct: Frequent peer syncs plus continuous shared integration catch API drift early without central bottlenecks.
  - _Rationale ID_: Benar: Sinkronisasi lintas tim rutin dan integrasi bersama menangkap ketidakcocokan API jauh lebih awal.
- [   ] `opt_3`: **EN:** Appoint an external program scheduler to assign individual hourly tasks across all four squads. | **ID:** Tunjuk penjadwal program eksternal untuk membagi tugas per jam kepada anggota di keempat skuad.
  - _Rationale EN_: Centralized task scheduling destroys squad self-organization and lags real code changes.
  - _Rationale ID_: Penjadwalan terpusat merusak kemandirian skuad dan selalu tertinggal dari perubahan kode nyata.

- **Explanation (EN)**: Scaled agile synchronization relies on peer-driven cross-team syncs (such as Scrum of Scrums), visible dependency boards, and frequent integrated builds rather than centralized command.
- **Explanation (ID)**: Sinkronisasi lintas tim agile mengandalkan forum koordinasi ringan antarperwakilan skuad, papan ketergantungan terbuka, dan integrasi berkelanjutan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0027 — Leadership | L4 (Evaluate / situational_judgment)

- **EN Stem**: An executive HR committee proposes ranking eight agile teams on a company-wide "Story Points Delivered" leaderboard to award year-end performance bonuses. Why must the agile leader push back firmly against this policy?
- **ID Stem**: Komite SDM eksekutif mengusulkan pemeringkatan delapan tim agile pada papan skor "Story Point Terselesaikan" untuk menentukan bonus akhir tahun. Mengapa pemimpin agile harus menolak keras kebijakan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — Velocity Misuse & Metric Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Bonuses should instead reward whichever individual developer closes the highest raw bug count. | **ID:** Bonus sebaiknya diberikan kepada pengembang individu yang menutup jumlah tiket bug terbanyak.
  - _Rationale EN_: Rewarding individual bug closures incentivizes sloppy coding followed by trivial ticket splitting.
  - _Rationale ID_: Memberi bonus berdasar jumlah tiket bug mendorong pemecahan tiket semu dan kualitas kode buruk.
- [KEY] `opt_1`: **EN:** Velocity is internal; tying pay inflates points. | **ID:** Velocity internal; bonus poin memicu inflasi angka.
  - _Rationale EN_: Correct: Goodhart’s Law guarantees teams will inflate estimates and avoid collaboration when points become targets.
  - _Rationale ID_: Benar: Ketika metrik estimasi dijadikan target imbalan, tim akan menggelembungkan poin dan enggan saling membantu.
- [   ] `opt_2`: **EN:** Story points measure exact programmer typing speed and therefore disadvantage database teams. | **ID:** Story point mengukur kecepatan mengetik pemrogram secara presisi sehingga merugikan tim basis data.
  - _Rationale EN_: Story points represent relative effort, complexity, and uncertainty, not typing speed.
  - _Rationale ID_: Story point merepresentasikan kompleksitas dan ketidakpastian relatif, bukan kecepatan mengetik.
- [   ] `opt_3`: **EN:** Agile teams forbid measuring any business value or release predictability metrics whatsoever. | **ID:** Tim agile melarang pengukuran nilai bisnis maupun metrik keterprediksian rilis dalam bentuk apa pun.
  - _Rationale EN_: Agile teams welcome outcome, quality, and cycle-time metrics; only velocity weaponization is harmful.
  - _Rationale ID_: Tim agile mendukung metrik dampak bisnis dan kualitas; yang berbahaya adalah penyalahgunaan velocity sebagai peringkat.

- **Explanation (EN)**: Velocity belongs solely to each team for capacity forecasting; comparing points across teams is invalid and tying compensation to velocity inevitably induces point inflation and eroded quality.
- **Explanation (ID)**: Velocity bersifat unik bagi tiap tim untuk peramalan kapasitas internal; membandingkan atau mengikatkannya pada bonus pasti memicu inflasi poin dan penurunan kolaborasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0028 — Product | L1 (Understand / conceptual)

- **EN Stem**: Three squads working on an outpatient clinic platform keep accepting disjointed feature requests—from cosmetic chat stickers to complex insurance billing exports—because nobody agrees who the primary user is or what core problem release one solves. Which artifact aligns product decisions best?
- **ID Stem**: Tiga skuad pada platform klinik rawat jalan terus menerima permintaan fitur yang saling bertolak belakang—dari stiker obrolan kosmetik hingga ekspor tagihan asuransi kompleks—karena belum ada kesepakatan siapa pengguna utama dan masalah inti rilis pertama. Artefak mana yang paling menyelaraskan keputusan produk?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — Product Vision & Chartering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Define a clear Product Vision of users and core value. | **ID:** Tetapkan Product Vision jelas soal pengguna dan nilai.
  - _Rationale EN_: Correct: A shared Product Vision acts as the North Star filtering out low-alignment feature noise.
  - _Rationale ID_: Benar: Product Vision berfungsi sebagai kompas bersama untuk menyaring fitur yang tidak selaras.
- [   ] `opt_1`: **EN:** A complete 400-row database schema diagram specifying every column datatype upfront. | **ID:** Diagram skema basis data 400 baris lengkap yang menetapkan seluruh tipe data kolom di awal.
  - _Rationale EN_: Technical database tables do not define customer value positioning or target personas.
  - _Rationale ID_: Skema teknis tabel basis data tidak menjelaskan posisi nilai pelanggan maupun fokus pengguna.
- [   ] `opt_2`: **EN:** An automated CI/CD deployment pipeline script enforcing unit test coverage rules. | **ID:** Skrip pipeline rilis CI/CD otomatis yang menegakkan aturan cakupan uji unit.
  - _Rationale EN_: CI/CD enforces engineering build quality, not strategic product direction.
  - _Rationale ID_: Pipeline CI/CD menjaga mutu rekayasa, bukan menentukan arah strategis produk.
- [   ] `opt_3`: **EN:** A team seating and vacation rotation calendar covering the next two quarters. | **ID:** Kalender tata letak duduk dan rotasi cuti tim untuk dua kuartal mendatang.
  - _Rationale EN_: Staff logistics schedules do not resolve product scope and user alignment confusion.
  - _Rationale ID_: Jadwal logistik tim tidak menjawab kebingungan prioritas fitur dan segmen pengguna.

- **Explanation (EN)**: A concise Product Vision (or product elevator statement) gives every squad and stakeholder a shared strategic filter for deciding what belongs in—and out of—the Product Backlog.
- **Explanation (ID)**: Product Vision yang ringkas memberi seluruh skuad dan pemangku kepentingan acuan strategis bersama untuk menyaring fitur yang layak masuk ke Product Backlog.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0029 — Product | L2 (Apply / analytical)

- **EN Stem**: A Product Owner evaluates two epics using WSJF (Cost of Delay = Business Value + Time Criticality + Risk Reduction). Epic Alpha scores BV=8, TC=5, RR=3 with Job Size=4. Epic Beta scores BV=10, TC=8, RR=2 with Job Size=8. Which epic should be sequenced first and what is its WSJF score?
- **ID Stem**: Seorang Product Owner menilai dua epik memakai WSJF (Cost of Delay = Business Value + Time Criticality + Risk Reduction). Epik Alpha memiliki skor BV=8, TC=5, RR=3 dengan Job Size=4. Epik Beta memiliki skor BV=10, TC=8, RR=2 dengan Job Size=8. Epik mana yang diprioritaskan pertama dan berapa skor WSJF-nya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Section 2.6 — Economic Prioritization & Cost of Delay | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Sequence Epic Beta first due to higher Cost of Delay (20). | **ID:** Prioritaskan Epik Beta dahulu karena total Cost of Delay-nya (20) lebih besar dari Alpha (16).
  - _Rationale EN_: Ignoring Job Size fails to capture economic flow; doing Beta first stalls Alpha twice as long.
  - _Rationale ID_: Mengabaikan Job Size mengabaikan kecepatan aliran nilai ekonomi per satuan waktu.
- [   ] `opt_1`: **EN:** Sequence Epic Beta first because its inverted ratio (8 / 20 = 0.40) beats Alpha (0.25). | **ID:** Prioritaskan Epik Beta dahulu karena rasio terbalik (8 / 20 = 0,40) melampaui Alpha (0,25).
  - _Rationale EN_: Dividing Job Size by Cost of Delay inverts the WSJF prioritization logic.
  - _Rationale ID_: Membagi Job Size dengan Cost of Delay membalik logika prioritas ekonomi WSJF.
- [   ] `opt_2`: **EN:** Treat both epics as tied at 4.0 because Beta has higher Business Value compensating for size. | **ID:** Anggap kedua epik imbang di 4,0 karena Business Value Beta lebih tinggi mengimbangi ukurannya.
  - _Rationale EN_: Exact arithmetic gives Alpha 16/4 = 4.0 and Beta 20/8 = 2.5, a clear separation.
  - _Rationale ID_: Perhitungan eksak menunjukkan Alpha 16/4 = 4,0 sedangkan Beta 20/8 = 2,5.
- [KEY] `opt_3`: **EN:** Sequence Epic Alpha first because its WSJF score is 4.0 versus 2.5 for Epic Beta. | **ID:** Prioritaskan Epik Alpha terlebih dahulu karena skor WSJF-nya 4,0 dibanding 2,5 milik Epik Beta.
  - _Rationale EN_: Correct: Alpha delivers 4.0 value-delay units per size unit versus Beta’s 2.5, minimizing overall Cost of Delay.
  - _Rationale ID_: Benar: Alpha menghasilkan 4,0 unit Cost of Delay per ukuran kerja dibanding 2,5 pada Beta.

- **Explanation (EN)**: WSJF prioritizes items delivering the highest Cost of Delay per unit of duration/job size: Epic Alpha (16/4 = 4.0) precedes Epic Beta (20/8 = 2.5) to minimize total economic delay.
- **Explanation (ID)**: WSJF memprioritaskan pekerjaan dengan Cost of Delay tertinggi per satuan ukuran usaha: Epik Alpha (16/4 = 4,0) dikerjakan sebelum Epik Beta (20/8 = 2,5).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0030 — Product | L3 (Analyze / analytical)

- **EN Stem**: One squad must build two independent features sequentially: Feature X takes 2 weeks and has a Cost of Delay of $30,000/week; Feature Y takes 4 weeks and has a Cost of Delay of $20,000/week. How much total Cost of Delay is saved by building Feature X before Feature Y instead of Y before X?
- **ID Stem**: Satu skuad harus membangun dua fitur independen secara berurutan: Fitur X memakan 2 minggu dengan Cost of Delay $30.000/minggu; Fitur Y memakan 4 minggu dengan Cost of Delay $20.000/minggu. Berapa total Cost of Delay yang dihemat jika membangun Fitur X sebelum Y dibanding Y sebelum X?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — Cost of Delay & Economic Sequencing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $0 saved because total combined build duration remains six weeks either way. | **ID:** Menghemat $0 karena total durasi pengerjaan gabungan tetap enam minggu pada urutan mana pun.
  - _Rationale EN_: Identical total build time still yields vastly different economic delay costs depending on sequencing.
  - _Rationale ID_: Durasi total kerja yang sama tetap menghasilkan kerugian tunda berbeda drastis bergantung urutannya.
- [   ] `opt_1`: **EN:** $120,000 saved by splitting capacity 50/50 and finishing both simultaneously at week 6. | **ID:** Menghemat $120.000 dengan membagi kapasitas 50/50 agar keduanya selesai bersamaan di minggu ke-6.
  - _Rationale EN_: Splitting capacity finishes both at week 6, maximizing combined wait cost ($180k + $120k = $300k).
  - _Rationale ID_: Membagi kapasitas membuat keduanya baru rilis minggu ke-6 sehingga kerugian tunda membengkak ke $300.000.
- [KEY] `opt_2`: **EN:** $80,000 saved ($180,000 cumulative delay vs. $260,000 if Y runs first). | **ID:** Menghemat $80.000 (total tunda $180.000 dibanding $260.000 jika Y dikerjakan lebih dulu).
  - _Rationale EN_: Correct: X has higher CoD/week ($15k/wk2 vs $5k/wk2), saving $80,000 by finishing in 2 weeks.
  - _Rationale ID_: Benar: Memulai X lebih dulu mengurangi masa tunggu fitur bernilai tinggi sehingga menghemat $80.000.
- [   ] `opt_3`: **EN:** $20,000 saved because Feature Y takes two weeks longer to deliver. | **ID:** Menghemat $20.000 karena Fitur Y membutuhkan dua minggu lebih lama untuk dikirim.
  - _Rationale EN_: Cumulative delay accumulates across the full waiting duration of the deferred item, not one week’s difference.
  - _Rationale ID_: Biaya keterlambatan terakumulasi sepanjang seluruh minggu penantian fitur yang tertunda.

- **Explanation (EN)**: Calculating cumulative Cost of Delay demonstrates why CD3 (Cost of Delay Divided by Duration) beats gut sequencing and multitasking: finishing X first saves $80,000 over Y-first and $120,000 over parallel splitting.
- **Explanation (ID)**: Perhitungan akumulasi Cost of Delay membuktikan keunggulan CD3 dibanding urutan acak maupun multitasking: menyelesaikan X terlebih dahulu menghemat $80.000.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0031 — Product | L2 (Apply / situational_judgment)

- **EN Stem**: A flat 300-row Product Backlog for an agricultural marketplace app caused Squad A to build fancy seller analytics before Squad B even started basic buyer checkout, delaying market launch. Which product discovery technique aligns multi-sprint releases around an end-to-end user journey?
- **ID Stem**: Product Backlog datar berisi 300 baris untuk aplikasi pasar tani membuat Skuad A membangun analitik penjual canggih sebelum Skuad B memulai alur pembayaran pembeli, sehingga peluncuran tertunda. Teknik penemuan produk mana yang menyelaraskan rilis di sekitar perjalanan pengguna utuh?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — Story Mapping & Release Planning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increasing daily standup duration to coordinate Jira ticket numbers verbally across squads. | **ID:** Memperpanjang durasi daily standup untuk mencocokkan nomor tiket Jira secara lisan antarskuad.
  - _Rationale EN_: Verbal ticket synchronization cannot substitute for visual end-to-end release architecture.
  - _Rationale ID_: Sinkronisasi lisan nomor tiket tidak menggantikan peta visual perjalanan pengguna.
- [KEY] `opt_1`: **EN:** Use Story Mapping to visualize the backbone and slice thin releases. | **ID:** Gunakan Story Mapping memetakan alur inti dan mengiris rilis tipis.
  - _Rationale EN_: Correct: Two-dimensional story maps expose missing steps across the user journey before slicing releases.
  - _Rationale ID_: Benar: Story map dua dimensi langsung memperlihatkan celah alur perjalanan pengguna sebelum menentukan irisan rilis.
- [   ] `opt_2`: **EN:** Sort epics alphabetically in JIRA so squads pull evenly. | **ID:** Penandaan epik alfabetis di JIRA agar tiap skuad menarik item secara merata dari tag teratas.
  - _Rationale EN_: Tag sorting inside flat lists still hides end-to-end workflow completeness gaps.
  - _Rationale ID_: Pengurutan tag pada daftar datar tetap menyembunyikan celah kelengkapan alur kerja ujung-ke-ujung.
- [   ] `opt_3`: **EN:** Creating separate isolated backlogs per microservice team with zero shared journey view. | **ID:** Membuat backlog terpisah bagi tiap tim layanan mikro tanpa tampilan perjalanan pengguna bersama.
  - _Rationale EN_: Component-silo backlogs worsen disconnected partial features.
  - _Rationale ID_: Backlog berbasis komponen terpisah justru memperparah rilis fitur yang tidak terhubung.

- **Explanation (EN)**: User Story Mapping arranges user tasks horizontally across time (the backbone) and priority vertically, making it effortless to carve out a complete "walking skeleton" Release 1.
- **Explanation (ID)**: User Story Mapping menyusun aktivitas pengguna secara horizontal dan prioritas secara vertikal sehingga tim mudah mengiris rilis awal yang utuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0032 — Product | L2 (Analyze / conceptual)

- **EN Stem**: A telehealth startup tests whether rural clinics will book remote specialist consults by launching a basic landing page plus manual WhatsApp scheduling (Initiative 1), then builds the smallest integrated video-billing feature set hospitals will actually subscribe to (Initiative 2). How are Initiatives 1 and 2 classified?
- **ID Stem**: Sebuah startup telehealth menguji minat klinik desa memesan konsultasi spesialis dengan meluncurkan laman sederhana plus penjadwalan WhatsApp manual (Inisiatif 1), lalu membangun paket video dan tagihan terintegrasi terkecil yang siap dibayar rumah sakit (Inisiatif 2). Bagaimana Inisiatif 1 dan 2 diklasifikasikan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Section 2.6 — Incremental Value: MVP & MMF | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Initiative 1 is an MVP (validated learning test); Initiative 2 is an MMF (sellable value slice). | **ID:** Inisiatif 1 adalah MVP (uji pembelajaran tervalidasi); Inisiatif 2 adalah MMF (fitur terkecil bernilai jual).
  - _Rationale EN_: Correct: MVPs test demand assumptions cheaply before engineering; MMFs deliver minimum marketable commercial capability.
  - _Rationale ID_: Benar: MVP menguji asumsi permintaan dengan biaya minimal, sedangkan MMF menghadirkan fitur terkecil yang layak dipasarkan.
- [   ] `opt_1`: **EN:** Initiative 1 is an MMF because WhatsApp is already commercial software; Initiative 2 is a Sprint Spike. | **ID:** Inisiatif 1 adalah MMF karena WhatsApp sudah komersial; Inisiatif 2 adalah Sprint Spike.
  - _Rationale EN_: Manual concierge demand tests are classic MVPs, whereas integrated commercial releases represent MMFs.
  - _Rationale ID_: Uji permintaan manual adalah contoh klasik MVP, sedangkan rilis komersial terkecil adalah MMF.
- [   ] `opt_2`: **EN:** Both initiatives violate agile delivery because manual concierge steps are not automated code. | **ID:** Kedua inisiatif menyalahi agile karena langkah manual belum berupa kode otomatis.
  - _Rationale EN_: Concierge MVPs intentionally avoid premature coding until customer demand is verified.
  - _Rationale ID_: Concierge MVP memang sengaja menghindari pengkodean prematur sebelum permintaan terbukti.
- [   ] `opt_3`: **EN:** Initiative 1 is a Definition of Done artifact; Initiative 2 is a Predictive Work Package. | **ID:** Inisiatif 1 adalah artefak Definition of Done; Inisiatif 2 adalah Paket Kerja Prediktif.
  - _Rationale EN_: Neither initiative is a DoD checklist or predictive WBS node.
  - _Rationale ID_: Keduanya merupakan strategi produk inkremental, bukan daftar DoD maupun paket kerja WBS.

- **Explanation (EN)**: An MVP validates core business hypotheses with the least effort (even manual concierge flows), while a Minimum Marketable Feature (MMF) is the smallest cohesive product capability delivering marketable customer value.
- **Explanation (ID)**: MVP menguji hipotesis bisnis inti dengan usaha seminimal mungkin, sedangkan MMF adalah himpunan fitur terkecil yang memberi nilai komersial utuh bagi pelanggan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0033 — Product | L2 (Apply / analytical)

- **EN Stem**: A 21-point user story reads: "As a shopper, I want to pay via credit card, bank virtual account, QR wallet, or split-installments so my order completes." It fails to finish within a one-week sprint. Which split honors INVEST criteria cleanly?
- **ID Stem**: Sebuah user story 21 poin berbunyi: "Sebagai pembeli, saya ingin membayar lewat kartu kredit, virtual account bank, dompet QR, atau cicilan terbagi agar pesanan selesai." Cerita ini selalu gagal tuntas dalam sprint satu minggu. Pemecahan mana yang paling memenuhi kriteria INVEST?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — User Stories & INVEST Splitting | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Split into Story A "Build database payment table" and Story B "Build checkout frontend form." | **ID:** Pecah menjadi Cerita A "Buat tabel pembayaran basis data" dan Cerita B "Buat formulir antarmuka kasir."
  - _Rationale EN_: Horizontal layer splitting violates the Valuable and Independent aspects of INVEST.
  - _Rationale ID_: Pemecahan lapisan horizontal melanggar prinsip Valuable dan Independent dalam INVEST.
- [   ] `opt_1`: **EN:** Keep the 21-point story intact and carry partial coding forward across three consecutive sprints. | **ID:** Pertahankan cerita 21 poin utuh dan lanjutkan sisa pengkodeannya melintasi tiga sprint berturut-turut.
  - _Rationale EN_: Multi-sprint carryover violates Small and destroys sprint predictability.
  - _Rationale ID_: Membawa cerita besar lintas tiga sprint melanggar kriteria Small dan merusak prediktabilitas.
- [   ] `opt_2`: **EN:** Split by role into coding and QA payment stories. | **ID:** Pecah menurut peran: Cerita 1 "Pengembang menulis kode" dan Cerita 2 "QA menguji gerbang pembayaran."
  - _Rationale EN_: Activity/role-based splits create dependent handoff tasks rather than shippable user stories.
  - _Rationale ID_: Pemecahan berdasar fase kerja menciptakan ketergantungan serah terima, bukan nilai pengguna.
- [KEY] `opt_3`: **EN:** Split by payment variant (e.g., QR first) so each slice tests end-to-end. | **ID:** Pecah per varian bayar (misal QR dahulu) agar tiap irisan utuh teruji.
  - _Rationale EN_: Correct: Splitting by business/data variant produces small, independent, immediately valuable increments.
  - _Rationale ID_: Benar: Memecah menurut varian metode bayar menghasilkan cerita kecil yang mandiri, bernilai, dan siap diuji.

- **Explanation (EN)**: Following INVEST, large epics should be split vertically—by workflow step, payment type, or business rule complexity—so every resulting story delivers standalone testable user value inside one sprint.
- **Explanation (ID)**: Berdasarkan prinsip INVEST, epik besar dipecah secara vertikal (misalnya per metode bayar atau aturan bisnis) agar setiap cerita kecil tetap mandiri, bernilai, dan dapat diuji dalam satu sprint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0034 — Product | L4 (Evaluate / situational_judgment)

- **EN Stem**: During a Sprint Review for a pharmacy refill app, clinic pharmacists test the live Increment and repeatedly miss the "Confirm Dosage Change" button hidden below an expandable banner, while requesting a quick barcode scan shortcut instead of three manual fields. What should the Product Owner do next?
- **ID Stem**: Saat Sprint Review aplikasi isi ulang resep apotek, apoteker klinik menguji Inkremen langsung dan berulang kali melewatkan tombol "Konfirmasi Ubah Dosis" yang tersembunyi di bawah spanduk, sambil meminta pintasan pindai kode batang sebagai pengganti tiga kolom manual. Apa langkah Product Owner berikutnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Review Adaptation | Clause: Scrum Events — Sprint Review Adaptation)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Log the barcode request at the very bottom of the backlog behind twelve previously planned cosmetic items. | **ID:** Letakkan permintaan kode batang di urutan terbawah backlog di belakang dua belas item kosmetik lama.
  - _Rationale EN_: Burying high-value workflow simplification beneath low-value cosmetic items ignores ROI.
  - _Rationale ID_: Menimbun perbaikan alur kerja berdampak tinggi di bawah fitur kosmetik mengabaikan nilai produk.
- [   ] `opt_1`: **EN:** Require a formal executive Change Control Board petition before modifying button placement. | **ID:** Wajibkan pengajuan petisi Change Control Board eksekutif sebelum mengubah posisi tombol layar.
  - _Rationale EN_: Inserting heavyweight CCB bureaucracy into agile backlog refinement kills empirical agility.
  - _Rationale ID_: Memasukkan birokrasi CCB ke penyesuaian UI backlog menghambat kelincahan adaptasi produk.
- [KEY] `opt_2`: **EN:** Capture the usability insights, refine new high-priority backlog items, and reorder Sprint Next accordingly. | **ID:** Catat temuan kegunaan tersebut, susun item backlog berprioritas tinggi, dan urutkan ulang rencana sprint berikut.
  - _Rationale EN_: Correct: Adapting the Product Backlog directly from hands-on stakeholder inspection fulfills empirical product management.
  - _Rationale ID_: Benar: Mengadaptasi Product Backlog berdasarkan uji coba nyata pemangku kepentingan adalah inti inspeksi produk.
- [   ] `opt_3`: **EN:** Insist pharmacists read the training PDF more carefully because the screen passed internal QA. | **ID:** Minta apoteker membaca panduan PDF lebih teliti karena layar tersebut sudah lolos QA internal.
  - _Rationale EN_: Blaming end users for genuine UI discoverability flaws wastes Sprint Review feedback.
  - _Rationale ID_: Menyalahkan pengguna atas kelemahan desain antarmuka menyia-nyiakan masukan berharga.

- **Explanation (EN)**: Per The Scrum Guide, the Sprint Review is a working collaborative session whose core output is an updated, adapted Product Backlog reflecting real user feedback and changing market conditions.
- **Explanation (ID)**: Sesuai Scrum Guide, Sprint Review adalah sesi kolaboratif yang menghasilkan Product Backlog yang telah diperbarui berdasarkan umpan balik nyata pemangku kepentingan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0035 — Product | L1 (Understand / conceptual)

- **EN Stem**: A neo-bank startup prioritizes flashy AI lifestyle-spending animations ("Delighters") ahead of reliable two-factor authentication recovery and accurate balance reconciliation ("Must-Be" fundamentals). When users get locked out of accounts, churn surges despite praise for the animations. Which Kano model principle was overlooked?
- **ID Stem**: Sebuah startup bank digital memprioritaskan animasi wawasan gaya hidup AI ("Delighter") di atas pemulihan autentikasi dua faktor yang andal dan rekonsiliasi saldo akurat (kebutuhan dasar "Must-Be"). Saat pengguna terkunci dari akun, tingkat berhenti naik meski animasinya dipuji. Prinsip model Kano mana yang terabaikan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — Value Prioritization & Kano Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Kano analysis recommends deleting all security features until post-Series-B expansion. | **ID:** Analisis Kano menyarankan penghapusan fitur keamanan hingga ekspansi pendanaan tahap lanjut.
  - _Rationale EN_: Security and trust are baseline banking Must-Be requirements from day one.
  - _Rationale ID_: Keamanan dan keakuratan saldo merupakan syarat dasar perbankan sejak hari pertama.
- [KEY] `opt_1`: **EN:** Excitement delighters cannot compensate for unmet Basic (Must-Be) reliability thresholds. | **ID:** Fitur pemikat (delighter) tidak dapat menutupi kegagalan memenuhi keandalan dasar (Must-Be).
  - _Rationale EN_: Correct: Basic expectations prevent dissatisfaction and must be solid before delighters earn lasting loyalty.
  - _Rationale ID_: Benar: Kebutuhan dasar wajib terpenuhi terlebih dahulu karena kegagalannya langsung memicu ketidakpuasan.
- [   ] `opt_2`: **EN:** Basic Must-Be features automatically turn into unnecessary technical debt after initial launch. | **ID:** Fitur dasar Must-Be otomatis berubah menjadi utang teknis tak perlu setelah peluncuran perdana.
  - _Rationale EN_: Core reliability remains essential throughout product life, while yesterday’s delighters gradually become basic expectations.
  - _Rationale ID_: Keandalan dasar selalu wajib dijaga sepanjang siklus hidup produk.
- [   ] `opt_3`: **EN:** Linear Performance attributes contribute zero impact to customer retention scores. | **ID:** Atribut Kinerja linier tidak memberikan kontribusi apa pun terhadap retensi pelanggan.
  - _Rationale EN_: Performance features improve satisfaction proportionally as capability increases.
  - _Rationale ID_: Atribut kinerja meningkatkan kepuasan pelanggan secara proporsional seiring peningkatan kualitasnya.

- **Explanation (EN)**: The Kano Model categorizes features into Basic (Must-Be), Performance (One-dimensional), and Excitement (Delighters); failing Basic expectations creates acute dissatisfaction that Delighters cannot offset.
- **Explanation (ID)**: Model Kano membedakan kebutuhan Dasar (Must-Be), Kinerja, dan Pemikat (Delighter); kegagalan memenuhi kebutuhan dasar tidak bisa ditebus oleh fitur pemikat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0036 — Product | L3 (Analyze / situational_judgment)

- **EN Stem**: Stakeholders treat a 18-month feature-list roadmap for a logistics fleet app as an unbreakable contract, reacting angrily whenever customer interviews invalidate a Q4 feature scheduled eight months earlier. How should the Product Owner redesign the roadmap format?
- **ID Stem**: Pemangku kepentingan memperlakukan peta jalan daftar fitur 18 bulan aplikasi armada logistik sebagai kontrak mati, dan marah setiap kali wawancara pelanggan membatalkan fitur Q4 yang dijadwalkan delapan bulan sebelumnya. Bagaimana Product Owner sebaiknya merancang ulang format peta jalan tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Section 2.6 — Outcome Roadmaps & Progressive Elaboration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use a Now-Next-Later roadmap linking near sprints to validated goals. | **ID:** Pakai peta jalan Now-Next-Later mengikat sprint dekat ke sasaran teruji.
  - _Rationale EN_: Correct: Outcome roadmaps communicate strategic direction clearly without locking speculative future solutions.
  - _Rationale ID_: Benar: Peta jalan berbasis hasil menjaga arah strategis tetap jelas tanpa mengunci solusi spekulatif jangka panjang.
- [   ] `opt_1`: **EN:** Hide the roadmap completely from business stakeholders so nobody tracks upcoming quarters. | **ID:** Sembunyikan peta jalan sepenuhnya dari pemangku kepentingan agar tidak ada yang menuntut kuartal mendatang.
  - _Rationale EN_: Withholding strategic direction breaks stakeholder alignment and funding transparency.
  - _Rationale ID_: Menghilangkan visibilitas arah strategis merusak keselarasan dan kepercayaan pendanaan.
- [   ] `opt_2`: **EN:** Keep building invalidated Q4 features anyway so actual releases match the original 18-month slide. | **ID:** Tetap bangun fitur Q4 yang sudah terbantahkan agar rilis nyata persis sama dengan salindia awal.
  - _Rationale EN_: Shipping known useless features destroys ROI merely to honor an outdated slide.
  - _Rationale ID_: Membangun fitur yang sudah terbukti tidak dibutuhkan membuang biaya demi mengejar salindia usang.
- [   ] `opt_3`: **EN:** Export daily JIRA task lists directly to executives. | **ID:** Ganti peta jalan kuartalan dengan ekspor daftar tugas harian JIRA langsung kepada eksekutif.
  - _Rationale EN_: Raw daily task lists overwhelm executives with micro-detail and obscure strategic outcomes.
  - _Rationale ID_: Daftar tugas harian terlalu rinci dan mengaburkan arah hasil bisnis tingkat strategis.

- **Explanation (EN)**: Outcome-oriented Now-Next-Later roadmaps give executives strategic visibility into problems being solved across horizons while empowering the team to pivot specific features as discovery data evolves.
- **Explanation (ID)**: Peta jalan Now-Next-Later berbasis hasil memberi eksekutif kejelasan masalah yang disasar lintas waktu sambil menjaga keluwesan solusi saat data riset berkembang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0037 — Delivery | L2 (Apply / analytical)

- **EN Stem**: A DevOps platform squad maintains a steady Throughput of 6 completed items per week while carrying an average Work in Progress (WIP) of 24 items. If the squad enforces a tighter WIP policy lowering average WIP to 12 items at the same 6 items/week Throughput, how does Average Cycle Time change?
- **ID Stem**: Skuad platform DevOps mempertahankan Throughput stabil 6 item selesai per minggu dengan rata-rata Work in Progress (WIP) 24 item. Jika skuad memperketat kebijakan sehingga rata-rata WIP turun menjadi 12 item pada Throughput tetap 6 item/minggu, bagaimana perubahan rata-rata Cycle Time-nya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Flow Metrics & Little’s Law | Clause: Flow Metrics & Little’s Law)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Average Cycle Time rises from 4.0 weeks to 8.0 weeks because fewer items run concurrently. | **ID:** Rata-rata Cycle Time naik dari 4,0 minggu menjadi 8,0 minggu karena lebih sedikit item berjalan paralel.
  - _Rationale EN_: Reducing WIP focuses team effort on finishing active items sooner, shrinking cycle time rather than doubling it.
  - _Rationale ID_: Menurunkan WIP memusatkan fokus menyelesaikan item aktif lebih cepat sehingga memperpendek cycle time.
- [   ] `opt_1`: **EN:** Cycle Time drops to 0.5 weeks (Throughput / WIP). | **ID:** Rata-rata Cycle Time turun dari 4,0 minggu menjadi 0,5 minggu (membalik Throughput / WIP).
  - _Rationale EN_: Throughput divided by WIP yields flow rate per item, inverting Little’s Law.
  - _Rationale ID_: Membagi Throughput dengan WIP membalik rumus Hukum Little.
- [   ] `opt_2`: **EN:** Average Cycle Time remains unchanged at 4.0 weeks because Throughput stayed at 6 items/week. | **ID:** Rata-rata Cycle Time tetap 4,0 minggu karena Throughput tidak berubah dari 6 item/minggu.
  - _Rationale EN_: Cycle time depends directly on WIP divided by Throughput; cutting WIP directly accelerates item turnaround.
  - _Rationale ID_: Cycle time berbanding lurus dengan WIP; memangkas antrean WIP langsung mempercepat waktu penyelesaian.
- [KEY] `opt_3`: **EN:** Average Cycle Time drops from 4.0 weeks to 2.0 weeks (a 50% reduction). | **ID:** Rata-rata Cycle Time turun dari 4,0 minggu menjadi 2,0 minggu (pengurangan 50%).
  - _Rationale EN_: Correct: 24 / 6 = 4.0 weeks; 12 / 6 = 2.0 weeks under Little’s Law.
  - _Rationale ID_: Benar: Menurut Hukum Little, 24 / 6 = 4,0 minggu turun menjadi 12 / 6 = 2,0 minggu.

- **Explanation (EN)**: By Little’s Law (Avg Cycle Time = Avg WIP / Throughput), lowering WIP from 24 to 12 while maintaining 6 items/week slashes average item delivery time from 4 weeks to 2 weeks.
- **Explanation (ID)**: Berdasarkan Hukum Little (Cycle Time = WIP / Throughput), menurunkan WIP dari 24 menjadi 12 pada Throughput 6 item/minggu memangkas waktu kirim dari 4 minggu menjadi 2 minggu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0038 — Delivery | L4 (Evaluate / situational_judgment)

- **EN Stem**: On a Kanban board for an enterprise billing squad, the "In Code Review" column hits its strict WIP limit of 3 items while two developers finish coding new features upstream and ask to raise the review limit to 6 so they can pull fresh tickets. What should the team do instead?
- **ID Stem**: Pada papan Kanban skuad penagihan korporat, kolom "Tinjauan Kode" mencapai batas ketat WIP 3 item saat dua pengembang di hulu selesai menulis kode dan meminta menaikkan batas menjadi 6 agar bisa menarik tiket baru. Apa yang seharusnya dilakukan tim?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Controlling Work in Progress (WIP Limits) | Clause: Controlling Work in Progress (WIP Limits))

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Skip code review for small tickets to stay busy. | **ID:** Lewati tinjauan kode sama sekali untuk tiket kecil agar pengembang hulu tetap sibuk.
  - _Rationale EN_: Skipping quality gates introduces defects into production just to preserve utilization.
  - _Rationale ID_: Menghilangkan gerbang mutu memasukkan cacat ke produksi demi menjaga kesibukan individu.
- [   ] `opt_1`: **EN:** Move unreviewed pull requests into a hidden "Waiting" column outside WIP tracking. | **ID:** Pindahkan pull request yang belum ditinjau ke kolom tersembunyi "Menunggu" di luar hitungan WIP.
  - _Rationale EN_: Hiding queues in uncounted buffer columns destroys flow transparency.
  - _Rationale ID_: Menyembunyikan antrean di luar perhitungan WIP merusak transparansi aliran kerja.
- [KEY] `opt_2`: **EN:** Keep WIP at 3 and have available developers swarm on pending reviews. | **ID:** Pertahankan WIP di 3 dan kerahkan pengembang menuntaskan tinjauan kode.
  - _Rationale EN_: Correct: Honoring WIP limits triggers collaborative swarming at bottlenecks rather than inflating queues.
  - _Rationale ID_: Benar: Mematuhi batas WIP mendorong kolaborasi di titik macet alih-alih memperbesar tumpukan antrean.
- [   ] `opt_3`: **EN:** Raise the review WIP limit to 6 temporarily every time developers finish coding early. | **ID:** Naikkan batas WIP tinjauan menjadi 6 sementara setiap kali pengembang selesai menulis kode lebih cepat.
  - _Rationale EN_: Raising limits whenever breached nullifies WIP control and recreates huge review backlogs.
  - _Rationale ID_: Menaikkan batas setiap kali tercapai meniadakan fungsi pengendalian antrean.

- **Explanation (EN)**: WIP limits act as a pull signal: when a downstream stage fills up, upstream teammates stop starting new work and swarm to unblock and finish the items already in flight.
- **Explanation (ID)**: Batas WIP berfungsi sebagai sinyal kolaborasi: saat tahap hilir penuh, anggota hulu berhenti memulai item baru dan membantu menuntaskan antrean yang sudah berjalan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0039 — Delivery | L3 (Analyze / analytical)

- **EN Stem**: A cloud infrastructure squad commits to a Service Level Expectation (SLE) of 8 days or less for 85% of backlog items. At Daily Scrum, Item #412 has been sitting in "Testing" for 6 days while Item #419 just entered "In Progress" today. Which flow metric alerts the team to act on #412 immediately?
- **ID Stem**: Skuad infrastruktur cloud memegang Service Level Expectation (SLE) 8 hari atau kurang untuk 85% item backlog. Saat Daily Scrum, Item #412 sudah berada di kolom "Testing" selama 6 hari sementara Item #419 baru masuk "In Progress" hari ini. Metrik aliran mana yang memperingatkan tim agar segera menangani #412?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Four Flow Metrics — Work Item Age & SLE | Clause: Four Flow Metrics — Work Item Age & SLE)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Original story-point estimate assigned before sprint planning began. | **ID:** Estimasi story point awal yang ditetapkan sebelum sprint planning dimulai.
  - _Rationale EN_: Initial size estimates do not track elapsed calendar time in flight.
  - _Rationale ID_: Estimasi ukuran awal tidak melacak lama waktu kalender yang sudah terlewat saat pengerjaan.
- [KEY] `opt_1`: **EN:** Work Item Age, flagging #412 near the 8-day SLE limit. | **ID:** Work Item Age, menandai #412 mendekati batas SLE 8 hari.
  - _Rationale EN_: Correct: Work Item Age gives real-time early warning on active items before they become late Cycle Time outliers.
  - _Rationale ID_: Benar: Work Item Age memberi peringatan dini pada item aktif sebelum melampaui batas SLE.
- [   ] `opt_2`: **EN:** Historical average Cycle Time, which updates only after #412 finishes and deploys. | **ID:** Rata-rata Cycle Time historis, yang baru diperbarui setelah #412 selesai dan dirilis.
  - _Rationale EN_: Cycle Time is a lagging indicator for completed items and cannot warn about active aging before completion.
  - _Rationale ID_: Cycle Time adalah metrik tertinggal untuk item selesai sehingga tidak memberi peringatan dini saat item masih berjalan.
- [   ] `opt_3`: **EN:** Cumulative completed Throughput count from the previous three sprints. | **ID:** Jumlah Throughput kumulatif item selesai dari tiga sprint sebelumnya.
  - _Rationale EN_: Past throughput counts aggregate finished volume rather than spotting individual aging cards.
  - _Rationale ID_: Throughput masa lalu menghitung total penyelesaian, bukan mendeteksi kartu aktif yang menua.

- **Explanation (EN)**: Work Item Age measures elapsed time since an active item started, serving as a leading indicator against the team’s SLE during Daily Scrum so teammates prioritize finishing aging items before they breach.
- **Explanation (ID)**: Work Item Age mengukur umur item yang masih berjalan sebagai indikator dini terhadap batas SLE sehingga tim dapat memprioritaskan penyelesaiannya sebelum terlambat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0040 — Delivery | L3 (Analyze / analytical)

- **EN Stem**: Inspecting a fintech squad’s Cumulative Flow Diagram over six weeks, the agile lead sees the "Development Done / Waiting for QA" band bulging vertically wider each week while the "Released" bottom curve climbs slowly and steadily. What does this CFD pattern diagnose?
- **ID Stem**: Saat memeriksa Cumulative Flow Diagram (CFD) skuad fintech selama enam minggu, pemimpin agile melihat pita "Pengembangan Selesai / Menunggu QA" melebar vertikal tiap minggu sementara kurva bawah "Dirilis" menanjak lambat. Apa diagnosis pola CFD ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — Cumulative Flow Diagrams & Flow Analysis | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** A growing inventory bottleneck in QA where upstream coding arrival exceeds testing throughput. | **ID:** Penumpukan hambatan di tahap QA karena laju kode masuk dari hulu melampaui kecepatan pengujian.
  - _Rationale EN_: Correct: Vertical widening between arrival and departure lines proves WIP accumulation and rising cycle time at QA.
  - _Rationale ID_: Benar: Pelebaran vertikal pita menandakan akumulasi WIP dan melambatnya waktu tunggu di tahap QA.
- [   ] `opt_1`: **EN:** Perfect Little’s Law flow stability because total completed output continues climbing. | **ID:** Stabilitas aliran Hukum Little yang sempurna karena total keluaran selesai terus naik.
  - _Rationale EN_: Diverging parallel bands show unstable growing queues rather than balanced steady flow.
  - _Rationale ID_: Pita yang melebar tidak sejajar menunjukkan antrean membesar, bukan aliran yang seimbang.
- [   ] `opt_2`: **EN:** An immediate lack of new Product Backlog stories entering the top of the pipeline. | **ID:** Kekurangan mendesak item Product Backlog baru yang masuk ke bagian awal pipeline.
  - _Rationale EN_: The upper band is accelerating away from the release line, indicating excessive inflow relative to QA capacity.
  - _Rationale ID_: Kurva atas justru menjauh naik dibanding rilis, menandakan pasokan kode berlebih dibanding kapasitas QA.
- [   ] `opt_3`: **EN:** A scope-reduction artifact showing developers deleted completed stories from production. | **ID:** Artefak pengurangan cakupan yang menunjukkan pengembang menghapus cerita selesai dari produksi.
  - _Rationale EN_: Cumulative release lines rise monotonically; widening middle bands reflect queued inventory.
  - _Rationale ID_: Kurva kumulatif terus naik; pelebaran pita tengah mencerminkan penumpukan antrean kerja.

- **Explanation (EN)**: In a Cumulative Flow Diagram, parallel bands indicate stable flow; when a stage band widens vertically, work enters faster than it exits, pinpointing a downstream bottleneck and rising cycle time.
- **Explanation (ID)**: Pada Cumulative Flow Diagram, pita sejajar menandakan aliran stabil; jika suatu pita melebar vertikal, laju masuk melampaui laju keluar sehingga menandakan kemacetan di tahap tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0041 — Delivery | L1 (Understand / conceptual)

- **EN Stem**: An insurance underwriting squad wants business analysts, testers, and developers to verify policy-eligibility rules in plain Given-When-Then language before coding (Practice 1), while developers also write failing unit tests before implementing each function and refactoring (Practice 2). Which practices pair together here?
- **ID Stem**: Skuad underwriting asuransi ingin analis bisnis, penguji, dan pengembang menyepakati aturan kelayakan polis dalam bahasa Given-When-Then sebelum menulis kode (Praktik 1), sementara pengembang juga menulis uji unit gagal terlebih dahulu sebelum mengimplementasikan fungsi dan melakukan refactoring (Praktik 2). Praktik mana yang dipadukan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 & Annex A — Agile Engineering (TDD & BDD) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Practice 1 is Exploratory Smoke Testing; Practice 2 is Waterfall Regression Sign-off. | **ID:** Praktik 1 adalah Exploratory Smoke Testing; Praktik 2 adalah Waterfall Regression Sign-off.
  - _Rationale EN_: Both practices occur proactively test-first rather than late manual exploratory or sign-off phases.
  - _Rationale ID_: Keduanya merupakan praktik uji-terlebih-dahulu yang proaktif, bukan fase penutupan akhir.
- [   ] `opt_1`: **EN:** Practice 1 is Test-Driven Development (TDD); Practice 2 is Continuous Deployment. | **ID:** Praktik 1 adalah Test-Driven Development (TDD); Praktik 2 adalah Continuous Deployment.
  - _Rationale EN_: Given-When-Then stakeholder collaboration characterizes BDD, whereas Red-Green-Refactor unit coding is TDD.
  - _Rationale ID_: Kolaborasi skenario Given-When-Then adalah ciri BDD, sedangkan siklus Red-Green-Refactor adalah TDD.
- [   ] `opt_2`: **EN:** Both Practice 1 and Practice 2 are strictly post-release production monitoring routines. | **ID:** Baik Praktik 1 maupun 2 sepenuhnya merupakan rutinitas pemantauan produksi pasca-rilis.
  - _Rationale EN_: Both BDD and TDD execute prior to and during feature development to prevent defects upfront.
  - _Rationale ID_: BDD dan TDD dijalankan sebelum dan selama pengembangan fitur untuk mencegah cacat sejak dini.
- [KEY] `opt_3`: **EN:** Practice 1 is Behavior-Driven Development (BDD); Practice 2 is Test-Driven Development (TDD). | **ID:** Praktik 1 adalah Behavior-Driven Development (BDD); Praktik 2 adalah Test-Driven Development (TDD).
  - _Rationale EN_: Correct: BDD bridges business behavior specs via Given-When-Then; TDD drives code design via Red-Green-Refactor.
  - _Rationale ID_: Benar: BDD menjembatani spesifikasi perilaku bisnis dengan Given-When-Then, sedangkan TDD memandu desain kode via Red-Green-Refactor.

- **Explanation (EN)**: BDD fosters shared domain understanding through executable Given-When-Then specifications, while TDD enforces clean, decoupled code design through the Red-Green-Refactor loop.
- **Explanation (ID)**: BDD menyatukan pemahaman bisnis lewat skenario Given-When-Then yang dapat dieksekusi, sedangkan TDD menjaga kebersihan desain kode lewat siklus Red-Green-Refactor.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0042 — Delivery | L4 (Evaluate / situational_judgment)

- **EN Stem**: Over the past eight sprints, a healthcare scheduling product rushed hardcoded workarounds to hit demo dates. Now every small change triggers three unexpected bugs, and feature velocity has dropped by half. What sustainable technical debt strategy should the team adopt?
- **ID Stem**: Selama delapan sprint terakhir, produk penjadwalan layanan kesehatan terus menempuh jalan pintas hardcode demi mengejar tanggal demo. Kini setiap perubahan kecil memicu tiga bug tak terduga dan velocity fitur turun separuh. Strategi utang teknis berkelanjutan mana yang harus diterapkan tim?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — Managing Technical Debt & Refactoring | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add hardcoded patches faster to offset slower velocity. | **ID:** Tambahkan tambalan hardcode lebih cepat lagi untuk mengompensasi penurunan velocity 50%.
  - _Rationale EN_: Compounding shortcuts accelerates architectural decay and bug rates.
  - _Rationale ID_: Menumpuk jalan pintas justru mempercepat kerusakan arsitektur dan lonjakan cacat.
- [   ] `opt_1`: **EN:** Hide refactoring tasks completely from the Product Owner as undocumented side chores. | **ID:** Sembunyikan tugas refactoring sepenuhnya dari Product Owner sebagai pekerjaan sampingan tak tercatat.
  - _Rationale EN_: Routine clean refactoring belongs inside story craft, while major debt paydown requires transparent PO trade-off alignment.
  - _Rationale ID_: Refactoring besar perlu transparansi prioritas bersama Product Owner agar dampak bisnis terukur.
- [KEY] `opt_2`: **EN:** Make debt visible, enforce DoD refactoring, and allocate capacity. | **ID:** Tampilkan utang di backlog, refactor di DoD, dan beri kapasitas.
  - _Rationale EN_: Correct: Pairing transparent debt paydown in high-churn areas with continuous refactoring restores sustainable pace.
  - _Rationale ID_: Benar: Memadukan pelunasan utang teknis pada modul rawan dengan refactoring rutin memulihkan kecepatan pengiriman.
- [   ] `opt_3`: **EN:** Halt all customer feature releases for six months to rewrite the entire codebase from scratch. | **ID:** Hentikan seluruh rilis fitur pelanggan selama enam bulan untuk menulis ulang seluruh kode dari nol.
  - _Rationale EN_: Big-bang rewrites carry extreme business risk and recreate waterfall batch starvation.
  - _Rationale ID_: Penulisan ulang total sekaligus berisiko bisnis tinggi dan menghentikan pengiriman nilai berbulan-bulan.

- **Explanation (EN)**: Effective technical debt governance combines the Boy Scout rule (continuous refactoring in the DoD) with transparent backlog prioritization targeting high-churn architectural hotspots.
- **Explanation (ID)**: Tata kelola utang teknis memadukan refactoring rutin di dalam DoD serta prioritas backlog transparan pada bagian kode yang paling sering bermasalah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0043 — Delivery | L2 (Apply / analytical)

- **EN Stem**: During Release 4 of an e-commerce checkout service, the team catches and fixes 42 defects before production deployment, while customers and support subsequently report 18 live production defects against that release. What is the Escaped Defect Rate and what does it signal?
- **ID Stem**: Selama Rilis 4 layanan checkout e-niaga, tim menemukan dan memperbaiki 42 cacat sebelum rilis produksi, sementara pelanggan dan dukungan kemudian melaporkan 18 cacat produksi nyata pada rilis tersebut. Berapa Escaped Defect Rate dan apa maknanya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Section 2.7 — Quality Metrics & Escaped Defects | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 18% Escaped Defect Rate because 18 production tickets occurred across a 100-day release window. | **ID:** Escaped Defect Rate 18% karena 18 tiket produksi muncul dalam jendela rilis 100 hari.
  - _Rationale EN_: Escaped defect rate uses total defects as denominator, not calendar day count.
  - _Rationale ID_: Penyebut Escaped Defect Rate adalah total cacat terdeteksi, bukan jumlah hari kalender.
- [KEY] `opt_1`: **EN:** 30% Escaped Defect Rate (18 / 60), signaling gaps in pre-release automated regression and DoD checks. | **ID:** Escaped Defect Rate 30% (18 / 60), menandakan celah pada uji regresi otomatis dan DoD pra-rilis.
  - _Rationale EN_: Correct: 18 escaped divided by 60 total defects equals 30%, highlighting overly porous pre-release verification.
  - _Rationale ID_: Benar: 18 cacat lolos dibagi 60 total cacat menghasilkan 30%, menandakan lemahnya gerbang uji pra-rilis.
- [   ] `opt_2`: **EN:** 42.9% Escaped Defect Rate (18 / 42), comparing live defects only against pre-release fixes. | **ID:** Escaped Defect Rate 42,9% (18 / 42), membandingkan cacat produksi hanya terhadap temuan pra-rilis.
  - _Rationale EN_: Dividing by pre-release defects (42) instead of total defects (60) distorts the proportion.
  - _Rationale ID_: Membagi dengan cacat pra-rilis (42) alih-alih total seluruh cacat (60) menghasilkan rasio keliru.
- [   ] `opt_3`: **EN:** 70% Escaped Defect Rate (42 / 60), measuring pre-release defect capture efficiency. | **ID:** Escaped Defect Rate 70% (42 / 60), mengukur persentase cacat yang berhasil ditahan sebelum rilis.
  - _Rationale EN_: 42 / 60 = 70% is Defect Containment (Detection Efficiency), the inverse of Escaped Defect Rate.
  - _Rationale ID_: Angka 42 / 60 = 70% adalah efisiensi deteksi pra-rilis, kebalikan dari Escaped Defect Rate.

- **Explanation (EN)**: Escaped Defect Rate = Production Defects / Total Defects = 18 / (42 + 18) = 30%. A 30% escape rate prompts the team to inspect test gaps in the Retrospective and strengthen automated acceptance/regression gates.
- **Explanation (ID)**: Escaped Defect Rate = 18 / (42 + 18) = 30%. Angka 30% menunjukkan perlunya memperkuat uji regresi otomatis dan kriteria Definition of Done.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0044 — Delivery | L3 (Analyze / situational_judgment)

- **EN Stem**: An airport border-control kiosk project includes an unproven third-party passport-scanner SDK alongside routine admin login screens. The tech lead suggests leaving the risky SDK integration for Sprint 7 after easy screens finish. Using risk-adjusted delivery principles, what should the team do instead?
- **ID Stem**: Proyek kios imigrasi bandara mencakup SDK pemindai paspor pihak ketiga yang belum teruji bersama layar login admin rutin. Pemimpin teknis menyarankan menunda integrasi SDK berisiko ke Sprint 7 setelah layar mudah selesai. Berdasarkan prinsip pengiriman berbasis risiko, apa yang harus dilakukan tim?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — Risk-Adjusted Backlog & Risk Burndown | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Pull the risky scanner integration forward into early sprints to burn down technical risk fast. | **ID:** Tarik integrasi pemindai berisiko ke sprint-sprint awal untuk memangkas eksposur risiko teknis lebih cepat.
  - _Rationale EN_: Correct: Risk-adjusted backlogs tackle uncertainty early when pivot options and budget remain intact.
  - _Rationale ID_: Benar: Backlog berbasis risiko menangani ketidakpastian di awal selagi ruang adaptasi dan anggaran masih luas.
- [   ] `opt_1`: **EN:** Keep easy admin screens in Sprints 1–6 to show fast velocity growth to sponsors early. | **ID:** Kerjakan layar admin mudah di Sprint 1–6 demi menampilkan pertumbuhan velocity cepat kepada sponsor.
  - _Rationale EN_: Chasing easy early points hides existential integration risk until the worst possible moment.
  - _Rationale ID_: Mengejar poin mudah di awal menyembunyikan risiko integrasi fatal hingga menjelang tenggat akhir.
- [   ] `opt_2`: **EN:** Place the SDK risk in an annual risk register spreadsheet without running prototype code. | **ID:** Catat risiko SDK di daftar risiko tahunan tanpa membuat kode purwarupa pengujian.
  - _Rationale EN_: Passive documentation does not retire technical feasibility risk.
  - _Rationale ID_: Sekadar mencatat risiko secara administratif tidak menurunkan risiko ketidakpastian teknis.
- [   ] `opt_3`: **EN:** Extend total release length by six sprints upfront before testing the scanner hardware. | **ID:** Perpanjang total jadwal rilis enam sprint di awal sebelum menguji perangkat keras pemindai.
  - _Rationale EN_: Adding blind schedule padding avoids empirically verifying whether the SDK actually works.
  - _Rationale ID_: Menambah cadangan waktu tanpa uji coba awal menunda pembuktian kelayakan SDK.

- **Explanation (EN)**: Agile risk management prioritizes high-risk/high-value stories and spikes in early iterations, creating a downward-sloping risk burndown rather than deferring showstopper risk to the end.
- **Explanation (ID)**: Manajemen risiko agile mendahulukan cerita berisiko dan bernilai tinggi di iterasi awal agar kurva risiko cepat turun alih-alih menumpuk di akhir rilis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0045 — Delivery | L1 (Understand / conceptual)

- **EN Stem**: Every quarter, an online travel agency spends an entire weekend deploying 200 bundled commits, suffering four-hour rollback outages because nobody can pinpoint which change broke booking search. Switching to automated small-batch CI/CD releases daily achieves which primary benefit?
- **ID Stem**: Setiap kuartal, biro perjalanan daring menghabiskan akhir pekan penuh untuk merilis 200 perubahan sekaligus, kerap mengalami gangguan rollback empat jam karena sulit melacak perubahan mana yang merusak pencarian tiket. Beralih ke rilis CI/CD harian ber-batch kecil memberi manfaat utama apa?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — Continuous Integration & Small Batch Flow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Eliminates the need for automated unit or integration tests before deployment. | **ID:** Menghilangkan kebutuhan pengujian unit maupun integrasi otomatis sebelum peluncuran.
  - _Rationale EN_: Small-batch CI/CD relies heavily on strong automated testing pipelines—it never skips tests.
  - _Rationale ID_: CI/CD ber-batch kecil justru bertumpu pada kelengkapan uji otomatis, bukan meniadakannya.
- [   ] `opt_1`: **EN:** Doubles the number of manual quarterly freeze windows required by operations. | **ID:** Menggandakan jumlah jendela pembekuan rilis kuartalan manual yang dibutuhkan tim operasi.
  - _Rationale EN_: Continuous delivery replaces painful quarterly freezes with routine low-stress deployments.
  - _Rationale ID_: Pengiriman berkelanjutan menggantikan pembekuan rilis kuartalan dengan peluncuran rutin berisiko rendah.
- [   ] `opt_2`: **EN:** Forces product owners to write production deployment scripts alongside coding. | **ID:** Memaksa Product Owner menulis skrip peluncuran produksi berdampingan dengan pengkodean.
  - _Rationale EN_: Engineering automates CI/CD pipelines while PO focuses on value prioritization.
  - _Rationale ID_: Tim rekayasa mengotomasi pipeline CI/CD sementara Product Owner fokus pada prioritas nilai.
- [KEY] `opt_3`: **EN:** Smaller blast radius, faster root-cause isolation, and rapid continuous feedback. | **ID:** Radius dampak lebih kecil, pelacakan akar masalah lebih cepat, dan umpan balik berkelanjutan.
  - _Rationale EN_: Correct: Deploying small verified batches reduces merge entropy and makes isolating any regression trivial.
  - _Rationale ID_: Benar: Merilis batch kecil terverifikasi memperkecil dampak kesalahan dan mempermudah isolasi penyebab regresi.

- **Explanation (EN)**: Reducing batch size is a core Lean-Agile principle: smaller frequent releases cut merge overhead, isolate defects rapidly, and accelerate business feedback loops.
- **Explanation (ID)**: Memperkecil ukuran batch adalah prinsip inti Lean-Agile: rilis kecil yang sering mengurangi konflik kode, mempercepat isolasi bug, dan mempercepat umpan balik bisnis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0046 — Delivery | L3 (Analyze / analytical)

- **EN Stem**: An agile banking team’s automated regression suite consists of 90% slow browser UI click-tests and only 10% unit tests. Builds take four hours and fail randomly from minor CSS shifts, delaying daily merges. How should the team rebalance its automation strategy?
- **ID Stem**: Rangkaian uji regresi otomatis tim perbankan agile terdiri dari 90% uji klik UI peramban yang lambat dan hanya 10% uji unit. Proses build memakan empat jam dan sering gagal acak akibat perubahan kecil CSS sehingga menghambat penggabungan harian. Bagaimana tim harus menyeimbangkan ulang strategi otomasinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 — Test Pyramid & Automated Feedback Loops | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disable automated builds on feature branches and run the four-hour UI suite monthly instead. | **ID:** Matikan build otomatis pada cabang fitur dan jalankan rangkaian uji UI empat jam sekali sebulan saja.
  - _Rationale EN_: Monthly test runs abandon continuous integration and allow bugs to accumulate unnoticed.
  - _Rationale ID_: Menjalankan uji sebulan sekali mematikan integrasi berkelanjutan dan menumpuk cacat.
- [   ] `opt_1`: **EN:** Delete all automated browser UI tests permanently and rely solely on developer unit mocks. | **ID:** Hapus seluruh uji UI peramban otomatis secara permanen dan andalkan uji unit tiruan semata.
  - _Rationale EN_: Removing all end-to-end UI journeys forfeits verification of critical real browser workflows.
  - _Rationale ID_: Menghapus uji ujung-ke-ujung sepenuhnya menghilangkan verifikasi alur nyata pengguna di peramban.
- [KEY] `opt_2`: **EN:** Use a Test Pyramid: broad unit, mid API, lean UI checks. | **ID:** Terapkan Piramida Uji: unit luas, API kokoh, UI ramping.
  - _Rationale EN_: Correct: Shifting logic checks down to fast unit and API layers gives sub-minute feedback and eliminates brittle UI flakiness.
  - _Rationale ID_: Benar: Menggeser verifikasi logika ke uji unit dan API memberi umpan balik cepat tanpa kerapuhan antarmuka.
- [   ] `opt_3`: **EN:** Buy twice as many cloud browser runners to keep executing 90% UI click-tests in parallel. | **ID:** Beli dua kali lebih banyak pelari peramban cloud agar tetap menjalankan 90% uji klik UI secara paralel.
  - _Rationale EN_: Throwing hardware at brittle UI tests fails to fix false positives from minor layout changes.
  - _Rationale ID_: Menambah server tidak menghilangkan kegagalan palsu akibat perubahan kecil antarmuka.

- **Explanation (EN)**: The Agile Test Pyramid (broad unit test base, mid-tier integration/API tests, targeted end-to-end UI tests) maximizes defect coverage speed and stability while avoiding the brittle "ice-cream cone" anti-pattern.
- **Explanation (ID)**: Piramida Uji Agile menempatkan basis uji unit yang cepat dan luas, uji API di tengah, serta uji UI terbatas pada alur kritis untuk menjaga kecepatan dan stabilitas CI.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0047 — Delivery | L2 (Apply / situational_judgment)

- **EN Stem**: Whenever a payments squad implements complex anti-money-laundering (AML) sanction rules, pull requests sit in review for four days with dozens of rework comments because only one engineer grasps the edge cases at a time. Which engineering collaboration practice cuts rework and review delay?
- **ID Stem**: Setiap kali skuad pembayaran mengimplementasikan aturan sanksi antipencucian uang (AML) yang rumit, pull request tertahan empat hari di tinjauan dengan puluhan komentar revisi karena hanya satu insinyur yang memahami kasus tepi pada satu waktu. Praktik kolaborasi rekayasa mana yang memangkas revisi dan antrean tinjauan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-PMI-AGILE-PG-2017` — Agile Practice Guide (Section: Ch. 5 & Annex A — XP Pairing & Continuous Quality | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Auto-approve AML pull requests after 24 hours without reading if reviewers are busy. | **ID:** Setujui otomatis pull request AML setelah 24 jam tanpa dibaca jika peninjau sedang sibuk.
  - _Rationale EN_: Auto-merging unreviewed regulatory code risks severe compliance breaches.
  - _Rationale ID_: Menggabungkan kode kepatuhan tanpa tinjauan menimbulkan risiko pelanggaran regulasi serius.
- [KEY] `opt_1`: **EN:** Use pair or mob programming on intricate AML stories to review design and edge cases live. | **ID:** Terapkan pair atau mob programming pada cerita AML rumit agar desain dan kasus tepi ditinjau langsung.
  - _Rationale EN_: Correct: Real-time pairing/mobbing replaces slow async review ping-pong with shared immediate quality.
  - _Rationale ID_: Benar: Kolaborasi langsung saat menulis kode menggantikan antrean tinjauan lambat sekaligus menyebarkan pemahaman.
- [   ] `opt_2`: **EN:** Require three separate sequential review sign-offs to catch more edge cases asynchronously. | **ID:** Wajibkan tiga persetujuan tinjauan berurutan agar lebih banyak kasus tepi tertangkap secara asinkron.
  - _Rationale EN_: Adding extra serial review gates amplifies queue delay rather than resolving shared design understanding.
  - _Rationale ID_: Menambah gerbang tinjauan berurutan memperpanjang waktu tunggu tanpa menyamakan pemahaman awal.
- [   ] `opt_3`: **EN:** Ban junior engineers from touching AML modules permanently so reviews stay fast. | **ID:** Larang insinyur junior menyentuh modul AML secara permanen agar proses tinjauan tetap cepat.
  - _Rationale EN_: Isolating work to one person deepens single-point knowledge vulnerability.
  - _Rationale ID_: Membatasi pekerjaan hanya pada satu orang memperparah ketergantungan keahlian tunggal.

- **Explanation (EN)**: Pair and mob programming integrate continuous design review directly into coding, dramatically reducing handoff wait time, rework loops, and single-person knowledge silos on complex stories.
- **Explanation (ID)**: Pair dan mob programming menyatukan tinjauan desain langsung ke dalam penulisan kode sehingga memangkas waktu antre, revisi berulang, dan sekat pengetahuan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0048 — Delivery | L4 (Evaluate / situational_judgment)

- **EN Stem**: At the close of Sprint 9, an e-commerce checkout feature passes functional checks, yet the mandatory load-stress verification inside the Definition of Done failed to execute before Sprint Review. A business stakeholder asks to ship it to production tonight and run stress tests next week. What is the correct agile decision?
- **ID Stem**: Di akhir Sprint 9, fitur checkout e-niaga lolos uji fungsional, namun verifikasi uji beban wajib dalam Definition of Done belum dijalankan sebelum Sprint Review. Seorang pemangku kepentingan bisnis meminta fitur dirilis ke produksi malam ini dan uji beban dijalankan minggu depan. Keputusan agile mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Commitment: Definition of Done | Clause: Commitment: Definition of Done)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Return the incomplete item to the Product Backlog. | **ID:** Kembalikan item belum selesai ke Product Backlog.
  - _Rationale EN_: Correct: Preserving DoD transparency prevents fragile production outages and hidden technical debt.
  - _Rationale ID_: Benar: Menjaga keteguhan DoD mencegah gangguan produksi serta menyembunyikan utang teknis.
- [   ] `opt_1`: **EN:** Remove load-stress verification from the Definition of Done retroactively for Sprint 9. | **ID:** Hapus verifikasi uji beban dari Definition of Done secara retroaktif khusus untuk Sprint 9.
  - _Rationale EN_: Weakening DoD under deadline pressure destroys increment reliability and stakeholder trust.
  - _Rationale ID_: Melonggarkan DoD di bawah tekanan jadwal merusak keandalan rilis dan kepercayaan pemangku kepentingan.
- [   ] `opt_2`: **EN:** Extend Sprint 9 by four extra days quietly until load tests complete. | **ID:** Perpanjang Sprint 9 empat hari tambahan secara diam-diam sampai uji beban selesai.
  - _Rationale EN_: Sprints are fixed-length timeboxes that never stretch to absorb unfinished work.
  - _Rationale ID_: Sprint memiliki kotak waktu tetap dan tidak boleh diperpanjang demi menuntaskan sisa pekerjaan.
- [   ] `opt_3`: **EN:** Ship behind a public launch banner while logging stress testing as an optional Phase 2 idea. | **ID:** Rilis langsung dengan spanduk peluncuran publik sambil mencatat uji beban sebagai ide opsional Fase 2.
  - _Rationale EN_: Deploying untested checkout load limits risks crashing live sales traffic.
  - _Rationale ID_: Merilis layanan pembayaran tanpa uji beban berisiko menjatuhkan transaksi nyata pelanggan.

- **Explanation (EN)**: Per The Scrum Guide, if a Product Backlog item does not meet the Definition of Done, it cannot be released or even presented at Sprint Review as an Increment; transparency requires returning it to the Product Backlog.
- **Explanation (ID)**: Menurut Scrum Guide, item yang belum memenuhi Definition of Done tidak boleh dirilis atau diklaim sebagai Inkremen pada Sprint Review dan harus kembali ke Product Backlog.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0049 — Delivery | L3 (Analyze / analytical)

- **EN Stem**: A retail loyalty squad exhibits wide sprint-to-sprint delivery swings (from 3 to 11 stories completed per week) due to occasional third-party vendor delays. Multiplying a simple mean velocity consistently causes missed commercial dates. Which forecasting technique models this variability accurately?
- **ID Stem**: Skuad loyalitas ritel mengalami ayunan penyelesaian mingguan yang lebar (dari 3 hingga 11 cerita per minggu) akibat sesekali penundaan vendor eksternal. Mengalikan rata-rata velocity sederhana selalu berujung melesetnya tanggal rilis komersial. Teknik peramalan mana yang memodelkan variabilitas ini secara akurat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Throughput & Probabilistic Forecasting | Clause: Throughput & Probabilistic Forecasting)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Using the squad’s highest-ever single sprint velocity as the deterministic baseline multiplier. | **ID:** Menggunakan capaian velocity tertinggi yang pernah diraih sebagai pengali baseline deterministik.
  - _Rationale EN_: Best-case velocity ignores normal variability and guarantees chronic late delivery.
  - _Rationale ID_: Memakai capaian terbaik mengabaikan variasi nyata dan hampir pasti menimbulkan keterlambatan.
- [   ] `opt_1`: **EN:** Converting all remaining stories into hourly waterfall task estimates averaged across junior staff. | **ID:** Mengonversi seluruh sisa cerita ke estimasi jam tugas waterfall yang dirata-ratakan pada staf junior.
  - _Rationale EN_: Detailed micro-hour estimates still ignore external vendor delay variability.
  - _Rationale ID_: Estimasi jam kerja rinci tetap gagal menangkap variasi penundaan pihak ketiga.
- [   ] `opt_2`: **EN:** Eliminating external vendor dependencies from forecast calculations to keep numbers neat. | **ID:** Menghapus faktor ketergantungan vendor eksternal dari perhitungan ramalan agar angka terlihat rapi.
  - _Rationale EN_: Ignoring real variance sources yields artificially optimistic dates.
  - _Rationale ID_: Menghilangkan sumber varians nyata menghasilkan tanggal perkiraan yang optimistis semu.
- [KEY] `opt_3`: **EN:** Monte Carlo simulation using historical weekly Throughput to express 85% confidence date ranges. | **ID:** Simulasi Monte Carlo berbasis Throughput mingguan historis untuk menyatakan rentang tanggal keyakinan 85%.
  - _Rationale EN_: Correct: Probabilistic Monte Carlo sampling incorporates historical variance instead of relying on fragile single averages.
  - _Rationale ID_: Benar: Simulasi Monte Carlo menyerap variasi historis nyata alih-alih bergantung pada rata-rata tunggal yang rapuh.

- **Explanation (EN)**: Because simple averages fall into the "flaw of averages," Kanban and agile flow practices apply Monte Carlo forecasting over historical Throughput samples to state explicit risk-adjusted probabilities (such as 85% confidence).
- **Explanation (ID)**: Rata-rata tunggal sering menyesatkan; peramalan probabilistik Monte Carlo memakai sampel historis Throughput untuk memberikan tingkat keyakinan tanggal rilis yang realistis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PMI-ACP-0050 — Delivery | L5 (Evaluate / complex_case)

- **EN Stem**: On Day 4 of a 10-day Sprint, Developers realize that delivering the core Sprint Goal ("Enable single-click CSV payroll export") requires fixing an unexpected encoding bug eating three extra days. The Sprint Backlog also contains two nice-to-have filter icons unrelated to CSV export. What should the Developers and Product Owner do?
- **ID Stem**: Pada Hari ke-4 dari Sprint 10 hari, Developers menyadari bahwa pencapaian Sprint Goal utama ("Aktifkan ekspor penggajian CSV satu klik") menuntut perbaikan bug pengkodean tak terduga selama tiga hari tambahan. Sprint Backlog juga memuat dua ikon filter pelengkap yang tidak terkait ekspor CSV. Apa yang sebaiknya dilakukan Developers dan Product Owner?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Artifacts — Sprint Backlog & Sprint Goal Commitment | Clause: Artifacts — Sprint Backlog & Sprint Goal Commitment)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Freeze Sprint Backlog items and defer the bug fix. | **ID:** Bekukan seluruh item Sprint Backlog secara kaku dan tunda perbaikan bug pengkodean hingga Sprint depan.
  - _Rationale EN_: Shipping broken CSV encoding leaves the Sprint Goal unachieved merely to build minor filter icons.
  - _Rationale ID_: Membiarkan bug pengkodean mengorbankan pencapaian Sprint Goal demi menyelesaikan ikon pelengkap.
- [   ] `opt_1`: **EN:** Add three days onto the current Sprint calendar so all icons and encoding fixes finish together. | **ID:** Tambahkan tiga hari ke kalender Sprint saat ini agar seluruh ikon dan perbaikan pengkodean selesai bersama.
  - _Rationale EN_: Extending Sprint timeboxes violates fixed-cadence empiricism.
  - _Rationale ID_: Memperpanjang kotak waktu Sprint melanggar prinsip irama tetap Scrum.
- [KEY] `opt_2`: **EN:** Drop the two non-essential filter icons to safeguard the Sprint Goal. | **ID:** Kembalikan dua ikon filter pelengkap demi menjaga Sprint Goal.
  - _Rationale EN_: Correct: Sprint Backlog scope is negotiable with the PO during the Sprint to safeguard the overarching Sprint Goal.
  - _Rationale ID_: Benar: Cakupan Sprint Backlog dapat dinegosiasikan ulang bersama PO demi menjaga tercapainya Sprint Goal.
- [   ] `opt_3`: **EN:** Cancel the entire Sprint immediately because original Sprint Backlog commitments changed on Day 4. | **ID:** Batalkan seluruh Sprint seketika karena komitmen awal Sprint Backlog berubah pada Hari ke-4.
  - _Rationale EN_: Sprints are canceled only if the Sprint Goal becomes obsolete, not when scope adjusts to protect the Goal.
  - _Rationale ID_: Sprint hanya dibatalkan jika Sprint Goal menjadi usang, bukan saat cakupan disesuaikan demi menuntaskan Goal.

- **Explanation (EN)**: Per The Scrum Guide, the Sprint Goal creates coherence and focus; while the Sprint Goal does not change mid-Sprint, scope within the Sprint Backlog may be clarified and renegotiated with the Product Owner as more is learned.
- **Explanation (ID)**: Sesuai Scrum Guide, Sprint Goal menjaga fokus tim; meski Sprint Goal tetap, rincian cakupan di Sprint Backlog dapat dinegosiasikan ulang bersama Product Owner seiring pembelajaran baru.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

