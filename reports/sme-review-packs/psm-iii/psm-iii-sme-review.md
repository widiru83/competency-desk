# SME Offline Review Sheet — PSM-III (v1.3.0)

- **Generated**: `2026-12-24T06:45:22.354Z`
- **Package Version**: `v1.3.0`
- **Package SHA-256**: `ae0da43db7ba1a597f66932fd0706f72ba619d29ad565d280ec290e302821636`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## PSM-III-0001 — empiricism | L5 (Synthesize / short_case)

- **EN Stem**: A telecommunications enterprise signs a fixed-budget, 12-month vendor agreement whose annex locks 140 detailed features up front, causing the vendor to hide defects to avoid change penalties. As Scrum Master advising both sides, how do you restore empiricism?
- **ID Stem**: Sebuah perusahaan telekomunikasi menandatangani kontrak vendor 12 bulan dengan anggaran tetap yang mengunci 140 fitur rinci di lampiran, membuat vendor menyembunyikan cacat demi menghindari denda perubahan. Sebagai Scrum Master yang membimbing kedua pihak, bagaimana Anda memulihkan empirisme?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Theory — Empiricism | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Exempt the vendor from delivering Done Increments until Month 11 so integration happens once. | **ID:** Bebaskan vendor dari kewajiban mengirim Increment yang Done hingga Bulan ke-11 agar integrasi dilakukan sekali saja.
  - _Rationale EN_: Deferring integration to Month 11 eliminates empirical inspection and multiplies catastrophic late risk.
  - _Rationale ID_: Menunda integrasi hingga Bulan ke-11 menghapus inspeksi empiris dan memperbesar risiko kegagalan akhir.
- [KEY] `opt_1`: **EN:** Use fixed-cost Sprint checkpoints with adaptable scope driven by Sprint Review evidence. | **ID:** Gunakan titik periksa Sprint berbiaya tetap dengan cakupan adaptif berbasis Sprint Review.
  - _Rationale EN_: Correct: Fixing time and budget while allowing scope adaptation via Sprint Reviews preserves cost certainty and empirical value.
  - _Rationale ID_: Benar: Mengunci waktu dan biaya sembari membuka adaptasi cakupan lewat Sprint Review menjaga kepastian anggaran sekaligus nilai.
- [   ] `opt_2`: **EN:** Insist the vendor rewrite the contract into unlimited time-and-materials billing before holding another Sprint. | **ID:** Desak vendor menulis ulang kontrak menjadi tagihan waktu-dan-material tanpa batas sebelum menggelar Sprint berikutnya.
  - _Rationale EN_: Demanding open-ended budgets is commercially unrealistic when empirical scope flexibility solves the impasse.
  - _Rationale ID_: Menuntut anggaran tanpa batas tidak realistis secara komersial padahal fleksibilitas cakupan sudah memadai.
- [   ] `opt_3`: **EN:** Keep the 140 locked features untouched and use Sprint Retrospectives solely to document vendor blame. | **ID:** Biarkan 140 fitur terkunci tetap utuh dan gunakan Sprint Retrospective semata-mata untuk mencatat kesalahan vendor.
  - _Rationale EN_: Blame logs destroy transparency and never fix rigid contract incentives.
  - _Rationale ID_: Catatan saling menyalahkan merusak transparansi dan tidak memperbaiki insentif kontrak yang kaku.

- **Explanation (EN)**: Scrum thrives inside fixed-price/fixed-date engagements when scope remains negotiable: clients trade lower-value items out as higher-value insights emerge at each Sprint Review.
- **Explanation (ID)**: Scrum dapat berjalan dalam kontrak berbiaya dan bertanggal tetap apabila cakupan dibiarkan adaptif: klien menukar item bernilai rendah dengan temuan bernilai tinggi di tiap Sprint Review.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0002 — empiricism | L4 (Evaluate / situational_judgment)

- **EN Stem**: Six Scrum Teams building a unified hospital EHR platform maintain six different Definitions of Done; two teams skip end-to-end security scans while others run them, breaking the Integrated Increment every Sprint. How does Nexus resolve this?
- **ID Stem**: Enam Tim Scrum yang membangun satu platform rekam medis rumah sakit menerapkan enam Definition of Done berbeda; dua tim melewati pemindaian keamanan ujung-ke-ujung sementara yang lain menjalankannya, membuat Integrated Increment rusak tiap Sprint. Bagaimana Nexus mengatasi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-NEXUS-2021` — The Nexus Guide: The Definitive Guide to Scaling Scrum with Nexus (Section: Nexus Artifacts — Integrated Increment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Let the two fastest teams keep skipping security scans so their local velocity metrics stay high. | **ID:** Biarkan dua tim tercepat tetap melewati pemindaian keamanan agar metrik kecepatan lokal mereka tetap tinggi.
  - _Rationale EN_: Local speed at the expense of Integrated Increment integrity violates Scrum and Nexus.
  - _Rationale ID_: Kecepatan lokal yang merusak keutuhan Integrated Increment melanggar Scrum dan Nexus.
- [   ] `opt_1`: **EN:** Merge code across the six teams only once every quarter during a dedicated hardening month. | **ID:** Gabungkan kode keenam tim hanya sekali tiap kuartal selama satu bulan hardening khusus.
  - _Rationale EN_: Quarterly integration destroys Sprint-level transparency and empirical feedback.
  - _Rationale ID_: Integrasi kuartalan menghancurkan transparansi tingkat Sprint dan umpan balik empiris.
- [KEY] `opt_2`: **EN:** Share one DoD for the Integrated Increment across all teams, permitting stricter local rules. | **ID:** Terapkan satu DoD bersama untuk Integrated Increment, dengan izin pengetatan lokal tiap tim.
  - _Rationale EN_: Correct: The Nexus Guide requires one shared DoD for the Integrated Increment so every team produces compatible, releasable work.
  - _Rationale ID_: Benar: The Nexus Guide mewajibkan satu DoD bersama untuk Integrated Increment agar seluruh karya tim terintegrasi utuh.
- [   ] `opt_3`: **EN:** Create a seventh "Integration & Security Team" outside Nexus to fix broken merges after each Sprint. | **ID:** Bentuk tim ketujuh "Tim Integrasi & Keamanan" di luar Nexus untuk memperbaiki penggabungan rusak setelah tiap Sprint.
  - _Rationale EN_: Adding a downstream cleanup team hides quality defects and creates a permanent bottleneck.
  - _Rationale ID_: Menambah tim pembersih di hilir menyembunyikan cacat kualitas dan menciptakan antrean permanen.

- **Explanation (EN)**: Per The Nexus Guide, the Nexus Integration Team ensures a single Definition of Done exists for the Integrated Increment. Individual teams may apply more stringent criteria, never weaker ones.
- **Explanation (ID)**: Menurut The Nexus Guide, Nexus Integration Team memastikan satu Definition of Done berlaku bagi Integrated Increment; tim individu boleh memperketatnya, bukan melonggarkannya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0003 — empiricism | L3 (Analyze / analytical)

- **EN Stem**: A Scrum Team using Kanban practices misses its Sprint Goal repeatedly because items sit unnoticed in "Code Review" until Day 8 of a 10-day Sprint. Which flow inspection practice in the Daily Scrum directly addresses this pattern?
- **ID Stem**: Sebuah Tim Scrum yang menerapkan praktik Kanban berulang kali gagal mencapai Sprint Goal karena item mengendap tak terpantau di "Code Review" hingga Hari ke-8 dari Sprint 10 hari. Praktik inspeksi aliran mana di Daily Scrum yang langsung mengatasi pola ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Scrum Events Using Kanban — Daily Scrum | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Have each Developer recite yesterday’s completed hours while leaving aging review tickets untouched. | **ID:** Minta tiap Developers membacakan jam kerja kemarin sambil membiarkan tiket ulasan yang menua tetap mengantre.
  - _Rationale EN_: Status recitals ignore active flow bottlenecks and aging WIP.
  - _Rationale ID_: Laporan status individu mengabaikan sumbatan aliran dan WIP yang menua.
- [   ] `opt_1`: **EN:** Remove Code Review from the Definition of Workflow so cards move directly from Coding to Done. | **ID:** Hapus kolom Code Review dari Definition of Workflow agar kartu langsung berpindah dari Coding ke Done.
  - _Rationale EN_: Eliminating quality checks weakens the Definition of Done instead of fixing review flow.
  - _Rationale ID_: Menghapus pemeriksaan kualitas melemahkan Definition of Done alih-alih memperbaiki aliran ulasan.
- [   ] `opt_2`: **EN:** Double the WIP limit on "In Development" so Developers stay busy while reviews wait. | **ID:** Gandakan batas WIP pada "In Development" agar Developers tetap sibuk selagi ulasan menunggu.
  - _Rationale EN_: Increasing upstream WIP floods Code Review further and worsens Cycle Time.
  - _Rationale ID_: Menaikkan WIP hulu semakin membanjiri Code Review dan memperburuk Cycle Time.
- [KEY] `opt_3`: **EN:** Walk the board right-to-left comparing Work Item Age against SLE and swarm on aging cards. | **ID:** Telusuri papan kanan-ke-kiri membandingkan Work Item Age dengan SLE lalu keroyok kartu menua.
  - _Rationale EN_: Correct: Inspecting right-to-left and acting on Work Item Age clears downstream bottlenecks before Sprint end.
  - _Rationale ID_: Benar: Menelusuri papan kanan-ke-kiri dan menindaklanjuti Work Item Age mengurai sumbatan hilir sebelum akhir Sprint.

- **Explanation (EN)**: Per The Kanban Guide for Scrum Teams, inspecting Work Item Age and active flow right-to-left in the Daily Scrum shifts focus from individual busyness to finishing items collaboratively.
- **Explanation (ID)**: Menurut The Kanban Guide for Scrum Teams, menginspeksi Work Item Age dari kanan ke kiri saat Daily Scrum mengalihkan fokus dari kesibukan individu ke penuntasan item bersama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0004 — empiricism | L2 (Apply / quantitative)

- **EN Stem**: A Scrum Team claims its active WIP never exceeds 6 items on Jira, yet 10 weeks of flow data show an Average Throughput of 4.0 items/week and an Average Cycle Time of 3.5 weeks. Under Little’s Law, what is the team’s true Average WIP?
- **ID Stem**: Sebuah Tim Scrum mengklaim WIP aktifnya tidak pernah lebih dari 6 item di Jira, namun data 10 minggu menunjukkan rata-rata Throughput 4,0 item/minggu dan rata-rata Cycle Time 3,5 minggu. Menurut Hukum Little, berapakah rata-rata WIP sebenarnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Flow-Based Perspective — Little’s Law | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 14.0 items | **ID:** 14,0 item
  - _Rationale EN_: Correct: Avg WIP = 4.0 items/week × 3.5 weeks = 14.0 items, revealing untracked shadow WIP.
  - _Rationale ID_: Benar: Rata-rata WIP = 4,0 item/minggu × 3,5 minggu = 14,0 item, menyingkap WIP bayangan yang tak tercatat.
- [   ] `opt_1`: **EN:** 1.14 items | **ID:** 1,14 item
  - _Rationale EN_: 1.14 divides Throughput by Cycle Time (4.0 / 3.5), inverting Little’s Law.
  - _Rationale ID_: 1,14 membagi Throughput dengan Cycle Time (4,0 / 3,5), membalikkan Hukum Little.
- [   ] `opt_2`: **EN:** 7.5 items | **ID:** 7,5 item
  - _Rationale EN_: 7.5 adds Throughput and Cycle Time (4.0 + 3.5), mixing incompatible units.
  - _Rationale ID_: 7,5 menjumlahkan Throughput dan Cycle Time (4,0 + 3,5) yang berbeda satuan.
- [   ] `opt_3`: **EN:** 0.88 items | **ID:** 0,88 item
  - _Rationale EN_: 0.88 divides Cycle Time by Throughput (3.5 / 4.0), which does not yield WIP.
  - _Rationale ID_: 0,88 membagi Cycle Time dengan Throughput (3,5 / 4,0), bukan rumus WIP.

- **Explanation (EN)**: By Little’s Law (Avg WIP = 4.0 × 3.5 = 14 items), the team actually carries 14 concurrent items—meaning 8 untracked items (expedites, hidden bugs, or side requests) are inflating Cycle Time.
- **Explanation (ID)**: Berdasarkan Hukum Little (4,0 × 3,5 = 14 item), tim sesungguhnya menanggung 14 pekerjaan bersamaan—menyingkap 8 item bayangan yang memperlambat Cycle Time.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0005 — empiricism | L4 (Evaluate / short_case)

- **EN Stem**: After an engineering VP ties quarterly bonuses to achieving at least 50 story points per Sprint, teams begin inflating 2-point stories to 8 points and hiding production bugs off-board. How should you coach leadership to restore empiricism?
- **ID Stem**: Setelah seorang VP rekayasa mengaitkan bonus kuartalan dengan pencapaian minimal 50 story point per Sprint, tim mulai menggelembungkan cerita 2 poin menjadi 8 poin dan menyembunyikan bug produksi di luar papan. Bagaimana Anda melatih pimpinan untuk memulihkan empirisme?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Measuring Value — Key Value Areas | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Stop tracking all metrics across the organization until teams trust executives again. | **ID:** Hentikan pencatatan seluruh metrik di organisasi hingga tim kembali mempercayai jajaran eksekutif.
  - _Rationale EN_: Eliminating all empirical measurement blinds organizational adaptation.
  - _Rationale ID_: Menghapus seluruh pengukuran empiris membutakan adaptasi organisasi.
- [KEY] `opt_1`: **EN:** Decouple bonuses from velocity and shift leadership focus to EBM value and flow health. | **ID:** Lepaskan bonus dari kecepatan dan alihkan fokus pimpinan ke nilai EBM serta kesehatan aliran.
  - _Rationale EN_: Correct: Removing punitive output targets eliminates gaming incentives and restores honest artifact transparency.
  - _Rationale ID_: Benar: Menghapus target keluaran berpenalti menghilangkan insentif manipulasi dan memulihkan transparansi artefak.
- [   ] `opt_2`: **EN:** Audit every Developer’s story-point estimates weekly and penalize teams caught inflating points. | **ID:** Audit estimasi story point tiap Developers setiap minggu dan beri sanksi tim yang kedapatan menggelembungkan poin.
  - _Rationale EN_: Policing estimates deepens fear and drives even more covert metric distortion.
  - _Rationale ID_: Mengaudit estimasi dengan hukuman memperdalam ketakutan dan memicu manipulasi yang lebih terselubung.
- [   ] `opt_3`: **EN:** Standardize a company-wide conversion table equating one story point strictly to four coding hours. | **ID:** Standarkan tabel konversi perusahaan yang menyamakan satu story point persis dengan empat jam pengodean.
  - _Rationale EN_: Converting points into hours preserves the same gaming pressure under a different label.
  - _Rationale ID_: Mengonversi poin menjadi jam tetap mempertahankan tekanan manipulasi yang sama.

- **Explanation (EN)**: Goodhart’s Law warns that when a measure becomes a target, it ceases to be a good measure. Coaching leaders toward EBM outcomes (CV, UV, T2M, A2I) restores psychological safety and transparency.
- **Explanation (ID)**: Ketika metrik keluaran dijadikan target bonus, transparansi runtuh. Membimbing pimpinan menuju metrik hasil EBM memulihkan keamanan psikologis dan kejujuran data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0006 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: Five Scrum Teams in a Nexus repeatedly discover mid-Sprint that Team B cannot finish its checkout slice because Team A changed an authentication schema unannounced. What Nexus practice prevents this recurring surprise?
- **ID Stem**: Lima Tim Scrum dalam sebuah Nexus berulang kali mendapati di tengah Sprint bahwa Tim B gagal menyelesaikan irisan checkout karena Tim A mengubah skema otentikasi tanpa kabar. Praktik Nexus apa yang mencegah kejutan berulang ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-NEXUS-2021` — The Nexus Guide: The Definitive Guide to Scaling Scrum with Nexus (Section: Nexus Events — Nexus Sprint Planning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run five staggered Sprints starting on different Mondays so Team A finishes before Team B plans. | **ID:** Jalankan lima Sprint bergiliran mulai Senin berbeda agar Tim A selesai sebelum Tim B merencanakan.
  - _Rationale EN_: Staggered Sprint cadences break Nexus’s shared Sprint boundary and Integrated Increment inspection.
  - _Rationale ID_: Jadwal Sprint berbeda memecah batas Sprint bersama dan inspeksi Integrated Increment di Nexus.
- [   ] `opt_1`: **EN:** Let each team maintain its own isolated Product Backlog so schema changes stay local. | **ID:** Biarkan setiap tim memelihara Product Backlog terpisah agar perubahan skema tetap bersifat lokal.
  - _Rationale EN_: Separate backlogs worsen misalignment on a shared product.
  - _Rationale ID_: Backlog terpisah memperparah ketidakselarasan pada satu produk bersama.
- [KEY] `opt_2`: **EN:** Refine cross-team dependencies early and align plans during Nexus Sprint Planning. | **ID:** Rinci ketergantungan lintas tim sejak dini dan selaraskan rencana saat Nexus Sprint Planning.
  - _Rationale EN_: Correct: Cross-Team Refinement and Nexus Sprint Planning expose and sequence dependencies before work starts.
  - _Rationale ID_: Benar: Cross-Team Refinement dan Nexus Sprint Planning menyingkap serta mengurutkan ketergantungan sebelum kerja dimulai.
- [   ] `opt_3`: **EN:** Assign a central project manager to freeze all API schemas six months ahead of every Sprint. | **ID:** Tunjuk manajer proyek pusat untuk membekukan seluruh skema API enam bulan sebelum tiap Sprint.
  - _Rationale EN_: Six-month schema freezes destroy empirical adaptability.
  - _Rationale ID_: Pembekuan skema enam bulan menghancurkan adaptabilitas empiris.

- **Explanation (EN)**: Per The Nexus Guide, Cross-Team Refinement and Nexus Sprint Planning align all Scrum Teams around a single Product Backlog, visualizing and minimizing cross-team dependencies.
- **Explanation (ID)**: Menurut The Nexus Guide, Cross-Team Refinement dan Nexus Sprint Planning menyelaraskan seluruh Tim Scrum pada satu Product Backlog untuk memetakan dan menekan ketergantungan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0007 — empiricism | L4 (Evaluate / situational_judgment)

- **EN Stem**: For six consecutive Sprints, a veteran Scrum Team writes "communicate better with QA" on its Retrospective board, yet release defects keep climbing and nothing changes. How should you intervene as Scrum Master?
- **ID Stem**: Selama enam Sprint berturut-turut, Tim Scrum senior menulis "tingkatkan komunikasi dengan QA" di papan Retrospektif mereka, namun cacat rilis terus naik dan tak ada yang berubah. Bagaimana Anda bertindak sebagai Scrum Master?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Retrospective | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rotate fun icebreaker games every Sprint so team morale rises even if defects stay high. | **ID:** Ganti permainan pemecah kebekuan tiap Sprint agar moral tim naik meski cacat rilis tetap tinggi.
  - _Rationale EN_: Superficial icebreakers mask systemic quality issues without solving them.
  - _Rationale ID_: Permainan ringan semata menutupi masalah kualitas sistemik tanpa menyelesaikannya.
- [   ] `opt_1`: **EN:** Cancel Sprint Retrospectives for three months until Developers propose better action items on their own. | **ID:** Batalkan Sprint Retrospective selama tiga bulan sampai Developers mengajukan item perbaikan yang lebih baik sendiri.
  - _Rationale EN_: Canceling Retrospectives removes the formal event for empirical process improvement.
  - _Rationale ID_: Membatalkan Retrospektif menghapus acara resmi perbaikan proses empiris.
- [   ] `opt_2`: **EN:** Write a mandatory 10-point improvement checklist yourself and grade the team on compliance. | **ID:** Tulis sendiri daftar periksa perbaikan 10 poin yang wajib dipatuhi lalu nilai kepatuhan tim.
  - _Rationale EN_: Top-down checklists undermine team ownership of continuous improvement.
  - _Rationale ID_: Daftar instruksi dari atas merusak kepemilikan tim atas perbaikan berkelanjutan.
- [KEY] `opt_3`: **EN:** Trace workflow bottlenecks and pull one testable improvement into the next Sprint Backlog. | **ID:** Telusuri sumbatan alur dan masukkan satu eksperimen perbaikan teruji ke Sprint Backlog.
  - _Rationale EN_: Correct: Concrete, verifiable experiments pulled into the Sprint Backlog turn talk into empirical adaptation.
  - _Rationale ID_: Benar: Eksperimen konkret yang masuk ke Sprint Backlog mengubah keluhan menjadi adaptasi empiris.

- **Explanation (EN)**: Per The Scrum Guide, the most impactful Retrospective improvements may even be added to the Sprint Backlog for the next Sprint—turning vague wishes into concrete, inspected experiments.
- **Explanation (ID)**: Menurut The Scrum Guide, perbaikan paling berdampak dari Retrospektif dapat dimasukkan ke Sprint Backlog berikutnya agar menjadi eksperimen nyata yang terinspeksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0008 — empiricism | L2 (Apply / quantitative)

- **EN Stem**: Over the past 8 weeks, a Scrum Team’s weekly Throughput ranged from 3 to 6 items/week, with 85% of weeks delivering at least 4 items/week. If 24 similarly sized items remain for a regulatory milestone, how many weeks does the 85%-confidence Throughput rate imply?
- **ID Stem**: Selama 8 minggu terakhir, Throughput mingguan sebuah Tim Scrum berkisar 3 hingga 6 item/minggu, dengan 85% minggu mengirim minimal 4 item/minggu. Jika tersisa 24 item berukuran serupa untuk tonggak regulasi, berapa minggu yang disiratkan laju Throughput keyakinan 85%?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Flow Metrics — Throughput & SLE | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 6.0 weeks | **ID:** 6,0 minggu
  - _Rationale EN_: Correct: 24 remaining items / 4 items per week (85% confidence floor) = 6.0 weeks.
  - _Rationale ID_: Benar: 24 item tersisa / 4 item per minggu (batas keyakinan 85%) = 6,0 minggu.
- [   ] `opt_1`: **EN:** 4.0 weeks | **ID:** 4,0 minggu
  - _Rationale EN_: 4.0 weeks assumes the optimistic best-case 6 items/week every single week.
  - _Rationale ID_: 4,0 minggu mengasumsikan laju optimistis terbaik 6 item/minggu terjadi terus-menerus.
- [   ] `opt_2`: **EN:** 8.0 weeks | **ID:** 8,0 minggu
  - _Rationale EN_: 8.0 weeks uses the absolute worst single week (3 items/week) rather than the 85% rate.
  - _Rationale ID_: 8,0 minggu memakai minggu terburuk mutlak (3 item/minggu), bukan laju keyakinan 85%.
- [   ] `opt_3`: **EN:** 3.0 weeks | **ID:** 3,0 minggu
  - _Rationale EN_: 3.0 weeks would require delivering 8 items/week, exceeding the team’s entire historical range.
  - _Rationale ID_: 3,0 minggu menuntut 8 item/minggu, melampaui seluruh riwayat historis tim.

- **Explanation (EN)**: Using the 85%-confidence Throughput floor (24 / 4 = 6.0 weeks) gives realistic probabilistic expectations instead of promising best-case 4-week fantasies.
- **Explanation (ID)**: Menggunakan batas Throughput keyakinan 85% (24 / 4 = 6,0 minggu) memberi ekspektasi probabilistik realistis alih-alih janji optimistis 4 minggu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0009 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: An organization scaling one product across eight Scrum Teams insists on holding eight separate team Sprint Reviews because "one combined review feels too crowded." Why does The Nexus Guide require a single Nexus Sprint Review instead?
- **ID Stem**: Sebuah organisasi yang menskalakan satu produk lintas delapan Tim Scrum bersikeras menggelar delapan Sprint Review terpisah karena "satu tinjauan gabungan terasa terlalu ramai." Mengapa The Nexus Guide justru mewajibkan satu Nexus Sprint Review?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-NEXUS-2021` — The Nexus Guide: The Definitive Guide to Scaling Scrum with Nexus (Section: Nexus Events — Nexus Sprint Review | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Because separate team reviews violate the four-hour Sprint Planning timebox. | **ID:** Karena tinjauan terpisah per tim melanggar batas waktu empat jam Sprint Planning.
  - _Rationale EN_: The issue is holistic Integrated Increment transparency, not Sprint Planning timeboxes.
  - _Rationale ID_: Persoalannya adalah transparansi Integrated Increment menyeluruh, bukan batas waktu Sprint Planning.
- [KEY] `opt_1`: **EN:** Value and integration risks can only be inspected across one combined Integrated Increment. | **ID:** Nilai produk dan risiko integrasi hanya dapat diinspeksi pada satu Integrated Increment gabungan.
  - _Rationale EN_: Correct: Individual team demos hide integration gaps and prevent holistic inspection of the whole product.
  - _Rationale ID_: Benar: Demo per tim menyembunyikan celah integrasi dan menghalangi inspeksi menyeluruh atas produk utuh.
- [   ] `opt_2`: **EN:** Because Nexus forbids individual teams from holding their own Daily Scrums or Retrospectives. | **ID:** Karena Nexus melarang tiap tim menggelar Daily Scrum atau Sprint Retrospective masing-masing.
  - _Rationale EN_: Individual Scrum Teams still hold their own Daily Scrums and Retrospectives; only Sprint Review is unified.
  - _Rationale ID_: Tiap Tim Scrum tetap menggelar Daily Scrum dan Retrospektif masing-masing; hanya Sprint Review yang disatukan.
- [   ] `opt_3`: **EN:** Because only the Nexus Integration Team is permitted to speak during any Nexus Sprint Review. | **ID:** Karena hanya Nexus Integration Team yang diizinkan berbicara selama Nexus Sprint Review berlangsung.
  - _Rationale EN_: All teams and collaborators inspect the Integrated Increment collaboratively.
  - _Rationale ID_: Seluruh tim dan pihak terkait menginspeksi Integrated Increment secara kolaboratif.

- **Explanation (EN)**: Per The Nexus Guide, the Nexus Sprint Review replaces individual team Sprint Reviews so everyone inspects the single Integrated Increment and adapts the single Product Backlog together.
- **Explanation (ID)**: Menurut The Nexus Guide, Nexus Sprint Review menggantikan Sprint Review per tim agar semua pihak menginspeksi satu Integrated Increment dan mengadaptasi satu Product Backlog bersama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0010 — empiricism | L3 (Analyze / situational_judgment)

- **EN Stem**: On Day 7 of a Sprint, Developers realize a database migration script fails under production-scale data, yet they keep reporting "on track" at Daily Scrums out of fear that leadership will blame them. Which Scrum pillar breaks down first, and how do you coach the team?
- **ID Stem**: Pada Hari ke-7 Sprint, Developers menyadari skrip migrasi basis data gagal pada volume data produksi, namun tetap melapor "sesuai rencana" di Daily Scrum karena takut disalahkan pimpinan. Pilar Scrum mana yang runtuh lebih dulu, dan bagaimana Anda melatih tim?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Values | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Commitment collapses first; replace the Daily Scrum with written individual risk affidavits. | **ID:** Komitmen runtuh lebih dulu; ganti Daily Scrum dengan surat pernyataan risiko tertulis per individu.
  - _Rationale EN_: Formal affidavits deepen distrust instead of fostering psychological safety.
  - _Rationale ID_: Surat pernyataan formal memperdalam ketidakpercayaan alih-alih membangun keamanan psikologis.
- [   ] `opt_1`: **EN:** Focus collapses first; forbid Developers from mentioning technical failures until Sprint Retrospective. | **ID:** Fokus runtuh lebih dulu; larang Developers menyebut kegagalan teknis sebelum Sprint Retrospective.
  - _Rationale EN_: Waiting until Retrospective allows a solvable Day-7 risk to ruin the Sprint.
  - _Rationale ID_: Menunggu hingga Retrospektif membiarkan risiko Hari ke-7 menggagalkan seluruh Sprint.
- [KEY] `opt_2`: **EN:** Transparency breaks first; model Openness and Courage to surface risk and adapt early. | **ID:** Transparansi runtuh duluan; teladankan Keterbukaan dan Keberanian untuk adaptasi dini.
  - _Rationale EN_: Correct: Concealing impediments destroys Transparency, making Inspection and Adaptation impossible.
  - _Rationale ID_: Benar: Menyembunyikan hambatan menghancurkan Transparansi sehingga Inspeksi dan Adaptasi menjadi buta.
- [   ] `opt_3`: **EN:** Velocity collapses first; instruct Developers to work silently overnight until the script passes. | **ID:** Kecepatan runtuh lebih dulu; instruksikan Developers bekerja diam-diam semalaman sampai skrip berhasil.
  - _Rationale EN_: Encouraging silent heroics reinforces fear and hides systemic risks.
  - _Rationale ID_: Mendorong kepahlawanan diam-diam memperkuat rasa takut dan menyembunyikan risiko.

- **Explanation (EN)**: The Scrum Values—especially Openness and Courage—give life to Transparency, Inspection, and Adaptation. Without psychological safety to surface bad news early, empiricism fails.
- **Explanation (ID)**: Nilai-nilai Scrum—terutama Keterbukaan dan Keberanian—menghidupkan Transparansi, Inspeksi, dan Adaptasi. Tanpa keamanan psikologis untuk mengungkap kendala lebih awal, empirisme gagal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0011 — empiricism | L4 (Evaluate / situational_judgment)

- **EN Stem**: An early-stage AI startup runs four-week Sprints, repeatedly discovering at Sprint Review that user workflows pivoted two weeks earlier—wasting half a month of engineering work. What empirical adjustment should you recommend?
- **ID Stem**: Sebuah startup AI tahap awal menjalankan Sprint empat minggu, dan berulang kali mendapati saat Sprint Review bahwa alur pengguna sudah bergeser dua minggu sebelumnya—membuang separuh bulan kerja rekayasa. Penyesuaian empiris apa yang Anda sarankan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — The Sprint | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Lengthen Sprints to six weeks so market shifts average out before each Sprint Review. | **ID:** Perpanjang Sprint menjadi enam minggu agar pergeseran pasar merata sendiri sebelum tiap Sprint Review.
  - _Rationale EN_: Scrum caps Sprints at one month or less; longer cycles magnify sunk-cost risk.
  - _Rationale ID_: Scrum membatasi Sprint maksimal satu bulan; siklus lebih panjang memperbesar risiko biaya hangus.
- [   ] `opt_1`: **EN:** Freeze customer interviews during the four-week Sprint so requirements stay stable. | **ID:** Bekukan wawancara pelanggan selama Sprint empat minggu agar kebutuhan tetap stabil.
  - _Rationale EN_: Ignoring market shifts for artificial stability produces obsolete software.
  - _Rationale ID_: Mengabaikan pergeseran pasar demi stabilitas semu menghasilkan perangkat lunak usang.
- [   ] `opt_2`: **EN:** Abolish Sprints entirely and deploy unreviewed prototypes straight from developer laptops. | **ID:** Hapus Sprint sepenuhnya dan rilis prototipe tanpa tinjauan langsung dari laptop pengembang.
  - _Rationale EN_: Abandoning Scrum events removes structured inspection and quality transparency.
  - _Rationale ID_: Menghapus Sprint menghilangkan struktur inspeksi dan transparansi kualitas.
- [KEY] `opt_3`: **EN:** Shorten Sprints to one or two weeks to cap risk exposure and speed market feedback. | **ID:** Persingkat Sprint menjadi satu atau dua minggu guna membatasi risiko dan mempercepat umpan balik.
  - _Rationale EN_: Correct: The Scrum Guide notes shorter Sprints generate more learning cycles and limit risk of cost and effort.
  - _Rationale ID_: Benar: The Scrum Guide menyebut Sprint lebih pendek menghasilkan lebih banyak siklus belajar dan membatasi risiko biaya.

- **Explanation (EN)**: Per The Scrum Guide, shorter Sprints can be employed to generate more learning cycles and limit risk of cost and effort to a smaller time frame.
- **Explanation (ID)**: Menurut The Scrum Guide, Sprint yang lebih pendek dapat digunakan untuk menciptakan lebih banyak siklus pembelajaran dan membatasi risiko biaya serta upaya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0012 — empiricism | L5 (Synthesize / analytical)

- **EN Stem**: A CTO’s executive scorecard tracks 12 Scrum Teams solely on deployments per week, story points closed, and developer utilization. Despite green dashboards, market share is slipping. How should you reframe the measurement system?
- **ID Stem**: Kartu skor eksekutif seorang CTO memantau 12 Tim Scrum hanya lewat rilis per minggu, story point tuntas, dan utilisasi pengembang. Meski dasbor serba hijau, pangsa pasar terus turun. Bagaimana Anda membingkai ulang sistem pengukuran tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Introduction to Evidence-Based Management | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Pair delivery speed (T2M) and capability health (A2I) with Current and Unrealized Value. | **ID:** Padukan kecepatan (T2M) dan kesehatan kapabilitas (A2I) dengan Current serta Unrealized Value.
  - _Rationale EN_: Correct: EBM pairs internal capability/responsiveness metrics with external market value outcomes.
  - _Rationale ID_: Benar: EBM memadukan metrik kapabilitas dan responsivitas internal dengan hasil nilai pasar eksternal.
- [   ] `opt_1`: **EN:** Add individual bug-count leaderboards per Developer to push utilization even higher. | **ID:** Tambahkan papan peringkat jumlah bug per individu Developers untuk mendorong utilisasi lebih tinggi lagi.
  - _Rationale EN_: Individual blame leaderboards destroy collaboration and transparency.
  - _Rationale ID_: Papan peringkat kesalahan individu merusak kolaborasi dan transparansi.
- [   ] `opt_2`: **EN:** Double weekly deployment frequency targets without checking whether customers use any new features. | **ID:** Gandakan target frekuensi rilis mingguan tanpa memeriksa apakah pelanggan memakai fitur baru tersebut.
  - _Rationale EN_: Shipping faster into an unwanted direction accelerates waste.
  - _Rationale ID_: Merilis lebih cepat ke arah yang keliru hanya mempercepat pemborosan.
- [   ] `opt_3`: **EN:** Replace all dashboards with narrative monthly essays written by Scrum Masters. | **ID:** Ganti seluruh dasbor dengan esai naratif bulanan yang ditulis oleh para Scrum Master.
  - _Rationale EN_: Replacing empirical metrics with subjective essays weakens evidence-based decision-making.
  - _Rationale ID_: Mengganti metrik empiris dengan esai subjektif melemahkan keputusan berbasis bukti.

- **Explanation (EN)**: EBM’s four Key Value Areas—Current Value, Unrealized Value, Time-to-Market, and Ability-to-Innovate—prevent green internal dashboards from masking market decline.
- **Explanation (ID)**: Empat Area Nilai Kunci EBM—Current Value, Unrealized Value, Time-to-Market, dan Ability-to-Innovate—mencegah dasbor internal hijau menutupi penurunan pasar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0013 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: At the daily Nexus Daily Scrum across five teams, representatives spend the entire time reciting what their own team coded yesterday while ignoring shared build failures and cross-team API conflicts. How should you coach them?
- **ID Stem**: Pada Nexus Daily Scrum harian lintas lima tim, perwakilan menghabiskan seluruh waktu membacakan apa yang dikodekan tim masing-masing kemarin sambil mengabaikan kegagalan build bersama dan konflik API lintas tim. Bagaimana Anda melatih mereka?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-NEXUS-2021` — The Nexus Guide: The Definitive Guide to Scaling Scrum with Nexus (Section: Nexus Events — Nexus Daily Scrum | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Have the Nexus Integration Team resolve every code conflict alone without notifying the Scrum Teams. | **ID:** Minta Nexus Integration Team menyelesaikan sendiri seluruh konflik kode tanpa memberi tahu Tim Scrum.
  - _Rationale EN_: NIT coaches and facilitates integration; it does not become a siloed merge-fixing team.
  - _Rationale ID_: NIT membimbing dan memfasilitasi integrasi, bukan menjadi tim penambal konflik kode terpisah.
- [KEY] `opt_1`: **EN:** Inspect cross-team integration issues first, then feed adjustments into each Daily Scrum. | **ID:** Fokus pada isu integrasi lintas tim, lalu bawa penyesuaian ke Daily Scrum tiap tim.
  - _Rationale EN_: Correct: The Nexus Daily Scrum surfaces integration issues early so individual teams adapt their daily plans.
  - _Rationale ID_: Benar: Nexus Daily Scrum menyingkap isu integrasi lebih awal agar tiap tim menyesuaikan rencana hariannya.
- [   ] `opt_2`: **EN:** Merge all 45 developers into one 90-minute combined Daily Scrum every morning. | **ID:** Gabungkan seluruh 45 pengembang ke dalam satu Daily Scrum gabungan berdurasi 90 menit setiap pagi.
  - _Rationale EN_: A 90-minute 45-person standup violates the 15-minute timebox and stalls work.
  - _Rationale ID_: Standup 45 orang selama 90 menit melanggar batas waktu 15 menit dan menghambat kerja.
- [   ] `opt_3`: **EN:** Cancel the Nexus Daily Scrum and let teams discover merge conflicts during Sprint Review. | **ID:** Batalkan Nexus Daily Scrum dan biarkan tim menemukan konflik penggabungan saat Sprint Review.
  - _Rationale EN_: Waiting until Sprint Review leaves broken integrations unresolved for two weeks.
  - _Rationale ID_: Menunggu hingga Sprint Review membiarkan integrasi rusak tak tertangani selama dua minggu.

- **Explanation (EN)**: Per The Nexus Guide, appropriate representatives inspect the current state of the Integrated Increment in the Nexus Daily Scrum to identify integration issues and feed them back to each team’s Daily Scrum.
- **Explanation (ID)**: Menurut The Nexus Guide, perwakilan tim menginspeksi kondisi Integrated Increment di Nexus Daily Scrum untuk menemukan isu integrasi dan membawanya ke Daily Scrum masing-masing tim.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0014 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: Two senior engineers on a Scrum Team have debated Kafka versus NATS in architectural documents for three weeks, stalling a critical telemetry Product Backlog item. Neither side will budge without proof. What should you suggest?
- **ID Stem**: Dua insinyur senior di sebuah Tim Scrum sudah tiga minggu berdebat soal Kafka versus NATS di dokumen arsitektur, membuat item Product Backlog telemetri kritis macet. Tak satu pun mau mengalah tanpa bukti. Apa yang sebaiknya Anda sarankan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Theory — Empiricism | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pause the entire Scrum Team for another month until both engineers reach unanimous theoretical consensus. | **ID:** Hentikan seluruh Tim Scrum selama sebulan lagi sampai kedua insinyur mencapai konsensus teoretis bulat.
  - _Rationale EN_: Waiting indefinitely for theoretical consensus wastes capacity in a complex environment.
  - _Rationale ID_: Menunggu konsensus teoretis tanpa batas waktu membuang kapasitas di lingkungan kompleks.
- [   ] `opt_1`: **EN:** Build the entire product twice in parallel using both brokers permanently. | **ID:** Bangun seluruh produk dua kali secara paralel menggunakan kedua broker secara permanen.
  - _Rationale EN_: Maintaining duplicate production architectures doubles complexity and technical debt.
  - _Rationale ID_: Memelihara dua arsitektur produksi ganda melipatgandakan kompleksitas dan utang teknis.
- [KEY] `opt_2`: **EN:** Timebox a short empirical prototype against throughput criteria and inspect the results. | **ID:** Batasi waktu prototipe empiris singkat terhadap kriteria throughput lalu inspeksi datanya.
  - _Rationale EN_: Correct: Replacing speculation with a bounded empirical test restores forward flow and objective evidence.
  - _Rationale ID_: Benar: Mengganti spekulasi dengan uji empiris berbatas waktu memulihkan aliran kerja dan bukti objektif.
- [   ] `opt_3`: **EN:** Escalate the architecture debate to the CEO to pick a winner by executive decree. | **ID:** Bawa perdebatan arsitektur ke CEO agar ia memilih pemenang melalui keputusan eksekutif.
  - _Rationale EN_: Executive decrees on technical architecture undermine Developer self-management and empirical proof.
  - _Rationale ID_: Keputusan eksekutif atas arsitektur teknis merusak pengelolaan mandiri Developers.

- **Explanation (EN)**: Complex technical unknowns are resolved through empiricism—time-boxed experimentation and inspection of real results—rather than endless upfront analysis.
- **Explanation (ID)**: Ketidakpastian teknis yang kompleks diselesaikan melalui empirisme—eksperimen berbatas waktu dan inspeksi hasil nyata—bukan perdebatan teoretis tanpa akhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0015 — empiricism | L3 (Analyze / analytical)

- **EN Stem**: After automating regression suites, a Scrum Team sees Coding Cycle Time drop by 50%, yet overall Cycle Time barely moves because 11 items now queue behind an external Security Review column. How should the team adapt its workflow empirically?
- **ID Stem**: Setelah mengotomatiskan rangkaian uji regresi, Tim Scrum melihat Cycle Time pengodean turun 50%, namun Cycle Time total nyaris tak bergerak karena 11 item menumpuk di belakang kolom Security Review eksternal. Bagaimana tim mengadaptasi alurnya secara empiris?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Kanban Practices — Improving the Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remove Security Review from the Kanban board so the team’s internal Cycle Time metric looks 50% faster. | **ID:** Hapus Security Review dari papan Kanban agar metrik Cycle Time internal tim tampak 50% lebih cepat.
  - _Rationale EN_: Hiding the bottleneck behind the board boundary destroys transparency without speeding real delivery.
  - _Rationale ID_: Menyembunyikan sumbatan di luar papan merusak transparansi tanpa mempercepat pengiriman nyata.
- [   ] `opt_1`: **EN:** Push even more items out of Coding into Security Review to maintain high developer utilization. | **ID:** Dorong lebih banyak item lagi dari Coding ke Security Review demi menjaga utilisasi pengembang tetap tinggi.
  - _Rationale EN_: Flooding a downstream bottleneck lengthens queues and Work Item Age.
  - _Rationale ID_: Membanjiri sumbatan hilir hanya memperpanjang antrean dan Work Item Age.
- [   ] `opt_2`: **EN:** Disable automated regression tests so Coding slows down to match Security Review’s pace. | **ID:** Nonaktifkan uji regresi otomatis agar pengodean melambat menyamai kecepatan Security Review.
  - _Rationale EN_: Deliberately degrading quality automation to match a bottleneck wastes engineering progress.
  - _Rationale ID_: Mematikan otomatisasi kualitas demi menyamai sumbatan membuang kemajuan rekayasa.
- [KEY] `opt_3`: **EN:** Cap upstream WIP, expose Security Review wait-age, and shift checks earlier into coding. | **ID:** Batasi WIP hulu, tampakkan usia tunggu Security Review, dan geser pemeriksaan lebih awal.
  - _Rationale EN_: Correct: Local optimization at coding merely moved the queue; capping WIP and shifting left improves end-to-end flow.
  - _Rationale ID_: Benar: Optimalisasi lokal di pengodean hanya memindahkan antrean; membatasi WIP dan menggeser pemeriksaan lebih awal melancarkan aliran.

- **Explanation (EN)**: Per The Kanban Guide for Scrum Teams, optimizing flow requires addressing the system-wide constraint rather than celebrating local sub-optimization.
- **Explanation (ID)**: Menurut The Kanban Guide for Scrum Teams, optimalisasi aliran menuntut penanganan kendala di seluruh sistem, bukan merayakan optimalisasi lokal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0016 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: Six Scrum Teams in a Nexus each hold private Retrospectives complaining about the same flaky shared CI/CD environment, yet nothing gets fixed across Sprints because no single team owns the whole issue. How does the Nexus Sprint Retrospective solve this?
- **ID Stem**: Enam Tim Scrum dalam Nexus masing-masing menggelar Retrospektif privat dan mengeluhkan lingkungan CI/CD bersama yang rapuh, namun tak ada perbaikan lintas Sprint karena tak satu tim pun merasa memilikinya. Bagaimana Nexus Sprint Retrospective mengatasi ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-NEXUS-2021` — The Nexus Guide: The Definitive Guide to Scaling Scrum with Nexus (Section: Nexus Events — Nexus Sprint Retrospective | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Meet before and after team Retrospectives to surface shared issues and track Nexus actions. | **ID:** Bertemu sebelum dan sesudah Retrospektif tim untuk mengangkat isu bersama dan melacak aksi.
  - _Rationale EN_: Correct: The three-part Nexus Sprint Retrospective turns shared multi-team pain into coordinated systemic improvements.
  - _Rationale ID_: Benar: Nexus Sprint Retrospective tiga bagian mengubah masalah bersama lintas tim menjadi perbaikan sistemik terkoordinasi.
- [   ] `opt_1`: **EN:** It abolishes individual team Retrospectives permanently so only managers discuss process improvements. | **ID:** Ia menghapus Retrospektif tiap tim secara permanen sehingga hanya manajer yang membahas perbaikan proses.
  - _Rationale EN_: Individual team Retrospectives still occur in between the shared Nexus sessions.
  - _Rationale ID_: Retrospektif tiap tim tetap berlangsung di antara sesi bersama Nexus.
- [   ] `opt_2`: **EN:** It transfers all CI/CD complaints to an external IT ticket queue with a 90-day SLA. | **ID:** Ia memindahkan seluruh keluhan CI/CD ke antrean tiket TI eksternal dengan SLA 90 hari.
  - _Rationale EN_: Offloading shared impediments to a slow ticket queue delays empirical improvement.
  - _Rationale ID_: Melempar hambatan bersama ke antrean tiket lambat memperlambat perbaikan empiris.
- [   ] `opt_3`: **EN:** It requires all 60 people to vote on a single team’s local coding style during one session. | **ID:** Ia mewajibkan seluruh 60 orang memungut suara atas gaya pengodean lokal satu tim dalam satu sesi.
  - _Rationale EN_: Nexus Retrospectives address shared cross-team systemic issues, not local team preferences.
  - _Rationale ID_: Retrospektif Nexus menangani isu sistemik lintas tim, bukan preferensi lokal satu tim.

- **Explanation (EN)**: Per The Nexus Guide, the Nexus Sprint Retrospective combines cross-team alignment before and after individual team Retrospectives so systemic multi-team impediments are owned and resolved.
- **Explanation (ID)**: Menurut The Nexus Guide, Nexus Sprint Retrospective memadukan penyelarasan lintas tim sebelum dan sesudah Retrospektif tiap tim agar hambatan sistemik bersama tuntas diselesaikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0017 — empiricism | L4 (Evaluate / analytical)

- **EN Stem**: A payments Scrum Team celebrates 100% Sprint completion for six Sprints in a row, yet production launch is blocked because performance load-testing and penetration testing were excluded from the Definition of Done. What is the Scrum Master’s priority?
- **ID Stem**: Sebuah Tim Scrum pembayaran merayakan 100% penyelesaian Sprint enam kali berturut-turut, namun peluncuran produksi terblokir karena uji beban performa dan uji penetrasi dikeluarkan dari Definition of Done. Apa prioritas Scrum Master?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Artifact: Increment — Commitment: Definition of Done | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move load-testing and security testing permanently to an external vendor after project sign-off. | **ID:** Pindahkan uji beban dan keamanan secara permanen ke vendor eksternal setelah proyek disetujui.
  - _Rationale EN_: Outsourcing quality gates after the fact creates slow feedback loops and late rework.
  - _Rationale ID_: Mengalihdayakan gerbang kualitas di akhir menciptakan umpan balik lambat dan pekerjaan ulang.
- [KEY] `opt_1`: **EN:** Expose hidden undone risk and coach the team to expand the Definition of Done each Sprint. | **ID:** Tampakkan risiko pekerjaan tertunda dan bimbing tim memperluas Definition of Done tiap Sprint.
  - _Rationale EN_: Correct: Exposing undone work and strengthening the DoD restores true Increment transparency.
  - _Rationale ID_: Benar: Menyingkap pekerjaan tertunda dan memperkuat DoD memulihkan transparansi Increment yang sejati.
- [   ] `opt_2`: **EN:** Protect team morale by keeping load-testing excluded from the Definition of Done until after launch. | **ID:** Lindungi moral tim dengan tetap mengeluarkan uji beban dari Definition of Done hingga setelah peluncuran.
  - _Rationale EN_: Shipping untested payments software threatens catastrophic outages.
  - _Rationale ID_: Merilis perangkat lunak pembayaran tanpa uji beban mengancam gangguan fatal.
- [   ] `opt_3`: **EN:** Ask the Product Owner to rename the unverified code a "Beta Increment" at Sprint Review. | **ID:** Minta Product Owner menamai kode yang belum teruji itu sebagai "Increment Beta" saat Sprint Review.
  - _Rationale EN_: Relabeling unfinished work does not make it usable or releasable.
  - _Rationale ID_: Mengganti label pekerjaan belum tuntas tidak membuatnya siap pakai atau siap rilis.

- **Explanation (EN)**: When critical quality checks sit outside the Definition of Done, velocity becomes an illusion. Expanding the DoD and surfacing undone work restores honest empirical forecasting.
- **Explanation (ID)**: Ketika pemeriksaan kualitas kritis berada di luar Definition of Done, kecepatan menjadi ilusi. Memperluas DoD dan menyingkap pekerjaan tertunda memulihkan peramalan empiris.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0018 — accountabilities | L4 (Evaluate / short_case)

- **EN Stem**: A senior VP regularly joins Daily Scrums uninvited, interrupts Developers to demand faster coding, and reassigns Sprint Backlog tasks on the spot—leaving the team silent and demoralized. As Scrum Master, how do you address this sustainably?
- **ID Stem**: Seorang VP senior rutin masuk ke Daily Scrum tanpa diundang, memotong pembicaraan Developers untuk menuntut kode lebih cepat, dan membagi ulang tugas Sprint Backlog seketika—membuat tim terdiam dan kehilangan semangat. Sebagai Scrum Master, bagaimana Anda menanganinya secara berkelanjutan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Scrum Master | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Take over Sprint Backlog task assignment yourself so the VP sees a manager is already in charge. | **ID:** Ambil alih pembagian tugas Sprint Backlog sendiri agar VP melihat sudah ada manajer yang mengendalikan.
  - _Rationale EN_: Replacing the VP’s micromanagement with Scrum Master micromanagement still violates Developer self-management.
  - _Rationale ID_: Mengganti mikromanajemen VP dengan mikromanajemen Scrum Master tetap melanggar pengelolaan mandiri tim.
- [   ] `opt_1`: **EN:** Move the Daily Scrum to 6:00 AM secretly so the VP sleeps through it. | **ID:** Pindahkan Daily Scrum secara diam-diam ke pukul 06.00 pagi agar VP tidak bangun menghadirinya.
  - _Rationale EN_: Hiding ceremonies avoids the real organizational coaching duty of the Scrum Master.
  - _Rationale ID_: Menyembunyikan acara menghindari tugas pelatihan organisasi sejati seorang Scrum Master.
- [KEY] `opt_2`: **EN:** Coach the VP privately on ownership damage and redirect requests to Sprint Review and PO. | **ID:** Latih VP secara pribadi soal dampak intervensi dan arahkan masukan ke Sprint Review serta PO.
  - _Rationale EN_: Correct: Coaching the leader directly while preserving team self-management and directing requests through Scrum channels resolves the root cause.
  - _Rationale ID_: Benar: Melatih pimpinan secara langsung sambil menjaga pengelolaan mandiri tim menyelesaikan akar masalah.
- [   ] `opt_3`: **EN:** Lock the Daily Scrum calendar invite and tell Developers to ignore all VP messages completely. | **ID:** Kunci undangan kalender Daily Scrum dan minta Developers mengabaikan seluruh pesan VP sepenuhnya.
  - _Rationale EN_: Creating adversarial walls without coaching the VP escalates political conflict.
  - _Rationale ID_: Membangun tembok permusuhan tanpa melatih VP memperuncing konflik politis.

- **Explanation (EN)**: A Scrum Master serves the organization by coaching leaders on how Scrum’s empirical boundaries—self-managing Developers, Product Owner ordering, and Sprint Review inspection—yield better outcomes than command-and-control.
- **Explanation (ID)**: Scrum Master melayani organisasi dengan melatih pimpinan bahwa batas empiris Scrum menghasilkan kinerja jauh lebih baik daripada kendali komando.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0019 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: An enterprise launches a seven-team Nexus and staffs the Nexus Integration Team (NIT) with five full-time release engineers who manually fix broken builds while the seven Scrum Teams stop caring about integration. What did the organization misunderstand about the NIT?
- **ID Stem**: Sebuah perusahaan meluncurkan Nexus tujuh tim dan mengisi Nexus Integration Team (NIT) dengan lima insinyur rilis penuh waktu yang memperbaiki build rusak secara manual sementara tujuh Tim Scrum berhenti peduli pada integrasi. Apa yang keliru dipahami organisasi tentang NIT?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-NEXUS-2021` — The Nexus Guide: The Definitive Guide to Scaling Scrum with Nexus (Section: Nexus Roles — Nexus Integration Team | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The NIT must exclude both the Product Owner and Scrum Master so engineers decide release scope. | **ID:** NIT harus mengecualikan Product Owner dan Scrum Master agar para insinyur menentukan cakupan rilis.
  - _Rationale EN_: The NIT explicitly includes the Product Owner, a Scrum Master, and appropriate members from the Scrum Teams.
  - _Rationale ID_: NIT secara eksplisit mencakup Product Owner, Scrum Master, dan anggota yang tepat dari Tim Scrum.
- [   ] `opt_1`: **EN:** The NIT exists solely to write quarterly status reports for the enterprise PMO. | **ID:** NIT ada semata-mata untuk menyusun laporan status kuartalan bagi PMO perusahaan.
  - _Rationale EN_: The NIT’s purpose is enabling a Done Integrated Increment every Sprint, not PMO reporting.
  - _Rationale ID_: Tujuan NIT adalah memastikan Integrated Increment Done tiap Sprint, bukan pelaporan PMO.
- [   ] `opt_2`: **EN:** The NIT should permanently merge into an eighth feature team with its own separate Product Backlog. | **ID:** NIT harus digabungkan permanen menjadi tim fitur kedelapan dengan Product Backlog terpisah sendiri.
  - _Rationale EN_: A Nexus shares one single Product Backlog; adding a separate backlog breaks alignment.
  - _Rationale ID_: Satu Nexus berbagi satu Product Backlog tunggal; backlog terpisah memecah keselarasan.
- [KEY] `opt_3`: **EN:** The NIT coaches and ensures a Done Integrated Increment rather than doing team integration. | **ID:** NIT membimbing dan memastikan Integrated Increment Done, bukan menggantikan integrasi tim.
  - _Rationale EN_: Correct: Individual Scrum Teams still integrate their own work; the NIT coaches, highlights dependencies, and removes systemic barriers.
  - _Rationale ID_: Benar: Tiap Tim Scrum tetap mengintegrasikan karyanya sendiri; NIT membimbing dan menyingkirkan hambatan sistemik.

- **Explanation (EN)**: Per The Nexus Guide, the Nexus Integration Team is accountable for ensuring that a "Done" Integrated Increment is produced at least once a Sprint—by coaching and highlighting cross-team issues, not by becoming a separate integration silo.
- **Explanation (ID)**: Menurut The Nexus Guide, Nexus Integration Team bertanggung jawab memastikan Integrated Increment yang Done terwujud tiap Sprint melalui pembimbingan dan penghapusan hambatan, bukan menjadi silo integrasi terpisah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0020 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: An annual HR bell-curve appraisal ranks individual Developers against teammates on solo ticket count, causing senior engineers to hoard complex tasks and refuse pairing or reviewing peers’ code. How should you advise HR and engineering leadership?
- **ID Stem**: Penilaian kurva lonceng HR tahunan memeringkat individu Developers melawan rekan setimnya berdasarkan jumlah tiket pribadi, membuat insinyur senior menimbun tugas rumit dan menolak pairing atau meninjau kode rekan. Bagaimana Anda menasihati HR dan pimpinan rekayasa?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Shift recognition to team outcomes, peer feedback, and growth instead of solo ticket counts. | **ID:** Alihkan pengakuan ke hasil tim, umpan balik rekan, dan pertumbuhan alih-alih jumlah tiket.
  - _Rationale EN_: Correct: Rewarding shared outcomes and peer collaboration removes incentives to hoard work.
  - _Rationale ID_: Benar: Menghargai hasil bersama dan kolaborasi rekan menghapus insentif menimbun pekerjaan.
- [   ] `opt_1`: **EN:** Keep the bell-curve ticket ranking but ask Scrum Masters to assign harder tickets to junior staff. | **ID:** Pertahankan peringkat tiket kurva lonceng namun minta Scrum Master membagi tiket sulit ke staf junior.
  - _Rationale EN_: Scrum Masters do not assign work, and keeping competitive solo rankings preserves hoarding behavior.
  - _Rationale ID_: Scrum Master tidak membagi tugas, dan mempertahankan peringkat kompetitif tetap memicu penimbunan.
- [   ] `opt_2`: **EN:** Require every ticket to be split into four tiny micro-tickets so everyone’s personal count rises. | **ID:** Wajibkan tiap tiket dipecah menjadi empat tiket mikro agar hitungan pribadi semua orang naik.
  - _Rationale EN_: Splitting tickets artificially games the metric without fixing destructive competition.
  - _Rationale ID_: Memecah tiket secara buatan hanya mengakali metrik tanpa memperbaiki kompetisi yang merusak.
- [   ] `opt_3`: **EN:** Separate senior and junior engineers into different Scrum Teams so seniors never lose ranking points. | **ID:** Pisahkan insinyur senior dan junior ke Tim Scrum berbeda agar senior tidak pernah kehilangan poin peringkat.
  - _Rationale EN_: Segregating seniority destroys cross-functional learning and shared ownership.
  - _Rationale ID_: Memisahkan senioritas menghancurkan pembelajaran lintas fungsi dan kepemilikan bersama.

- **Explanation (EN)**: Systemic incentives drive behavior. Dismantling individual competitive ticket quotas in favor of shared Product Goal outcomes and peer-supported growth restores true Scrum teamwork.
- **Explanation (ID)**: Insentif sistemik membentuk perilaku. Mengganti kuota tiket kompetitif individu dengan penghargaan berbasis hasil tim dan kolaborasi memulihkan kerja sama Scrum sejati.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0021 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: Developers on a Scrum Team split into two camps over whether UI end-to-end tests should block pull requests, stalling merges for two days. Both sides demand that you, the Scrum Master, cast the deciding vote. What is your best response?
- **ID Stem**: Para Developers di Tim Scrum terbelah menjadi dua kubu soal apakah uji UI ujung-ke-ujung harus memblokir pull request, membuat penggabungan kode macet dua hari. Kedua kubu menuntut Anda sebagai Scrum Master memberi suara penentu. Apa respons terbaik Anda?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Developers & Scrum Master | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask the Product Owner to fire whichever Developer refuses to compromise by end of day. | **ID:** Minta Product Owner memecat Developers mana pun yang menolak berkompromi sebelum akhir hari.
  - _Rationale EN_: Punitive threats destroy psychological safety and misrepresent Product Owner accountability.
  - _Rationale ID_: Ancaman pemecatan menghancurkan keamanan psikologis dan keliru menempatkan peran Product Owner.
- [KEY] `opt_1`: **EN:** Facilitate a trade-off session on the DoD so Developers decide and test their own policy. | **ID:** Fasilitasi sesi pertukaran terkait DoD agar Developers memutuskan dan menguji kebijakannya.
  - _Rationale EN_: Correct: Coaching Developers to own their engineering standards strengthens self-management and Definition of Done commitment.
  - _Rationale ID_: Benar: Membimbing Developers memiliki standar rekayasa mereka sendiri memperkuat pengelolaan mandiri dan komitmen DoD.
- [   ] `opt_2`: **EN:** Cast the deciding vote immediately to ban UI tests from pull requests so merges resume today. | **ID:** Berikan suara penentu seketika untuk melarang uji UI di pull request agar penggabungan kode berlanjut hari ini.
  - _Rationale EN_: Making technical quality decisions for Developers weakens their ownership and risks quality.
  - _Rationale ID_: Mengambil keputusan kualitas teknis menggantikan Developers melemahkan kepemilikan mereka.
- [   ] `opt_3`: **EN:** Leave the team completely alone until next month’s Sprint Retrospective even if merges stay blocked. | **ID:** Biarkan tim sepenuhnya sendiri hingga Sprint Retrospective bulan depan meski penggabungan kode tetap macet.
  - _Rationale EN_: Refusing to facilitate an active flow blocker harms Sprint Goal delivery.
  - _Rationale ID_: Menolak memfasilitasi hambatan aliran aktif merugikan pencapaian Sprint Goal.

- **Explanation (EN)**: A master Scrum Master facilitates decision-making and anchors discussion in Scrum commitments (Definition of Done) without usurping Developer self-management.
- **Explanation (ID)**: Scrum Master tingkat lanjut memfasilitasi pengambilan keputusan dan menambatkannya pada komitmen Scrum (Definition of Done) tanpa merampas pengelolaan mandiri Developers.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0022 — accountabilities | L3 (Analyze / analytical)

- **EN Stem**: To cut overhead, a VP assigns a single Scrum Master to six newly formed Scrum Teams across three time zones. Within two Sprints, the Scrum Master spends every hour booking Zoom links and taking notes while systemic impediments go untouched. What should you surface to leadership?
- **ID Stem**: Demi memangkas biaya, seorang VP menugaskan satu Scrum Master untuk enam Tim Scrum baru lintas tiga zona waktu. Dalam dua Sprint, Scrum Master habis waktunya hanya mengurus tautan Zoom dan mencatat rapat sementara hambatan sistemik terbengkalai. Apa yang perlu Anda tunjukkan ke pimpinan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Scrum Master | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Drop Sprint Retrospectives on four of the six teams to free up calendar space. | **ID:** Hapus Sprint Retrospective pada empat dari enam tim untuk melonggarkan jadwal kalender.
  - _Rationale EN_: Eliminating Retrospectives removes continuous improvement precisely when new teams need it most.
  - _Rationale ID_: Menghapus Retrospektif menghilangkan perbaikan berkelanjutan saat tim baru paling membutuhkannya.
- [   ] `opt_1`: **EN:** Transfer all Scrum Master duties to the Product Owner on the other five teams. | **ID:** Alihkan seluruh tugas Scrum Master kepada Product Owner di lima tim lainnya.
  - _Rationale EN_: Combining PO and SM on overloaded teams creates severe role conflict and burnout.
  - _Rationale ID_: Menggabungkan peran PO dan SM pada tim padat memicu konflik peran dan kelelahan.
- [KEY] `opt_2`: **EN:** Show stalled impediments and quality risks, recommending dedicated coaching for new teams. | **ID:** Tunjukkan hambatan mandek serta risiko kualitas, lalu rekomendasikan pembimbingan fokus.
  - _Rationale EN_: Correct: Making the hidden cost of coaching dilution visible helps leadership right-size Scrum Master support.
  - _Rationale ID_: Benar: Memperlihatkan biaya tersembunyi dari pengenceran pembimbingan membantu pimpinan menyesuaikan dukungan Scrum Master.
- [   ] `opt_3`: **EN:** Automate Daily Scrums with a Slack bot so one Scrum Master can easily cover twelve teams. | **ID:** Otomatiskan Daily Scrum dengan bot Slack agar satu Scrum Master dapat menangani dua belas tim dengan mudah.
  - _Rationale EN_: Treating Scrum Mastery as automated meeting reminders misses the entire coaching and impediment-removal accountability.
  - _Rationale ID_: Menganggap Scrum Master sekadar pengingat rapat otomatis mengabaikan inti tugas pembimbingan.

- **Explanation (EN)**: Effective Scrum Mastery—especially for new teams and organizational change—requires deep observation and coaching. Stretching one person across six immature teams reduces the role to administrative scheduling.
- **Explanation (ID)**: Scrum Mastery yang efektif—terutama bagi tim baru—membutuhkan pengamatan dan pembimbingan mendalam. Membebani satu orang dengan enam tim baru mereduksi peran menjadi admin jadwal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0023 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: Even minor Product Backlog reorderings require written sign-off from four department directors, stalling your Product Owner for two weeks every time market feedback arrives. As Scrum Master, how do you coach the organization?
- **ID Stem**: Bahkan pengurutan ulang kecil pada Product Backlog memerlukan persetujuan tertulis empat direktur departemen, membuat Product Owner Anda tertahan dua minggu setiap kali umpan balik pasar datang. Sebagai Scrum Master, bagaimana Anda melatih organisasi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Advise the Product Owner to secretly change priorities in Jira without telling the four directors. | **ID:** Sarankan Product Owner mengubah prioritas secara diam-diam di Jira tanpa memberi tahu keempat direktur.
  - _Rationale EN_: Covert workarounds destroy executive trust and transparency.
  - _Rationale ID_: Trik diam-diam menghancurkan kepercayaan eksekutif dan transparansi.
- [   ] `opt_1`: **EN:** Invite all four directors to join every Daily Scrum to speed up their signature turnaround. | **ID:** Undang keempat direktur menghadiri setiap Daily Scrum untuk mempercepat putaran tanda tangan mereka.
  - _Rationale EN_: Daily Scrum is for Developers inspecting Sprint progress, not executive sign-off processing.
  - _Rationale ID_: Daily Scrum adalah acara Developers menginspeksi kemajuan Sprint, bukan loket tanda tangan.
- [   ] `opt_2`: **EN:** Replace the Product Owner with a rotating weekly committee made up of the four directors. | **ID:** Ganti Product Owner dengan komite bergilir mingguan yang terdiri dari keempat direktur tersebut.
  - _Rationale EN_: A committee Product Owner violates The Scrum Guide and fragments accountability.
  - _Rationale ID_: Product Owner berbentuk komite melanggar The Scrum Guide dan memecah akuntabilitas.
- [KEY] `opt_3`: **EN:** Show the two-week delay cost and shift directors from sign-off gates to Sprint Review input. | **ID:** Tunjukkan biaya jeda dua minggu dan alihkan direktur dari gerbang izin ke Sprint Review.
  - _Rationale EN_: Correct: Replacing slow sign-off gates with Sprint Review input respects Product Owner decision authority and accelerates T2M.
  - _Rationale ID_: Benar: Mengganti gerbang tanda tangan lambat dengan masukan di Sprint Review menghormati otoritas PO dan mempercepat T2M.

- **Explanation (EN)**: Per The Scrum Guide, for Product Owners to succeed, the entire organization must respect their decisions. Coaching leaders to align at Sprint Reviews removes slow sign-off bureaucracy.
- **Explanation (ID)**: Menurut The Scrum Guide, agar Product Owner berhasil, seluruh organisasi harus menghormati keputusannya. Mengarahkan masukan pimpinan ke Sprint Review menghapus birokrasi izin lambat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0024 — accountabilities | L3 (Analyze / situational_judgment)

- **EN Stem**: Three Scrum Teams complete feature code in four days, then wait nine business days for a separate central DBA department to review and run database migrations. How should you address this organizational bottleneck?
- **ID Stem**: Tiga Tim Scrum menuntaskan kode fitur dalam empat hari, lalu menunggu sembilan hari kerja bagi departemen DBA pusat terpisah untuk meninjau dan menjalankan migrasi basis data. Bagaimana Anda menangani sumbatan organisasi ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Embed database skills inside Scrum Teams with DBAs and automate safe migration checks. | **ID:** Tanamkan keahlian basis data ke Tim Scrum bersama DBA dan otomatiskan uji migrasi aman.
  - _Rationale EN_: Correct: Cross-functional capability and automated guardrails eliminate the nine-day external handoff queue.
  - _Rationale ID_: Benar: Kapabilitas lintas fungsi dan pagar pengaman otomatis menghapus antrean serah terima sembilan hari.
- [   ] `opt_1`: **EN:** Accept the nine-day wait permanently and start every database ticket one Sprint ahead of coding. | **ID:** Terima waktu tunggu sembilan hari secara permanen dan mulai setiap tiket basis data satu Sprint sebelum pengodean.
  - _Rationale EN_: Pre-batching tickets across Sprints institutionalizes mini-waterfall handoffs and inflates WIP.
  - _Rationale ID_: Memulai tiket lintas Sprint melembagakan serah terima mini-waterfall dan memperbesar WIP.
- [   ] `opt_2`: **EN:** Remove database migrations from the Definition of Done so Scrum Teams mark features Done without schemas. | **ID:** Keluarkan migrasi basis data dari Definition of Done agar Tim Scrum menandai fitur Done tanpa skema.
  - _Rationale EN_: Code without its required database schema is not a usable Increment.
  - _Rationale ID_: Kode tanpa skema basis data yang dibutuhkan bukanlah Increment yang siap pakai.
- [   ] `opt_3`: **EN:** Instruct Developers to bypass DBA production safeguards using shared admin credentials. | **ID:** Instruksikan Developers melewati pengaman produksi DBA memakai kredensial admin bersama.
  - _Rationale EN_: Bypassing security and data-integrity controls introduces severe operational risk.
  - _Rationale ID_: Melewati kontrol keamanan dan integritas data menimbulkan risiko operasional serius.

- **Explanation (EN)**: Scrum Teams are cross-functional, meaning members have all skills necessary to create value each Sprint. Pairing with central specialists and automating guardrails eliminates handoff delays.
- **Explanation (ID)**: Tim Scrum bersifat lintas fungsi dengan seluruh keahlian yang dibutuhkan untuk menciptakan nilai tiap Sprint. Kolaborasi dengan spesialis dan otomatisasi menghapus penundaan serah terima.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0025 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: A well-liked Scrum Master updates every Jira ticket, books conference rooms, and brings snacks to Sprint Reviews, yet stays silent when management skips Sprint Reviews and Developers drop unit tests. Which aspect of the Scrum Master accountability is missing?
- **ID Stem**: Seorang Scrum Master yang disukai tim rajin memperbarui seluruh tiket Jira, memesan ruang rapat, dan membawa camilan ke Sprint Review, namun diam saja saat manajemen melewatkan Sprint Review dan Developers mengabaikan uji unit. Aspek akuntabilitas Scrum Master mana yang hilang?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Scrum Master | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Manually coding missing unit tests for Developers at the end of every Sprint. | **ID:** Menulis sendiri uji unit yang kurang bagi Developers secara manual di akhir tiap Sprint.
  - _Rationale EN_: Developers are accountable for creating a Done Increment; the Scrum Master coaches quality practices.
  - _Rationale ID_: Developers bertanggung jawab atas Increment yang Done; Scrum Master melatih praktik kualitasnya.
- [KEY] `opt_1`: **EN:** Being a true leader who challenges anti-patterns, upholds quality, and coaches empiricism. | **ID:** Menjadi pemimpin sejati yang menantang anti-pola, menjaga kualitas, serta melatih empirisme.
  - _Rationale EN_: Correct: The Scrum Guide describes Scrum Masters as true leaders who serve by enabling Scrum effectiveness, not administrative clerks.
  - _Rationale ID_: Benar: The Scrum Guide menyebut Scrum Master sebagai pemimpin sejati yang melayani efektivitas Scrum, bukan sekadar sekretaris.
- [   ] `opt_2`: **EN:** Writing detailed functional specifications for the Product Owner before Sprint Planning. | **ID:** Menulis spesifikasi fungsional rinci bagi Product Owner sebelum Sprint Planning berlangsung.
  - _Rationale EN_: Drafting functional specs is not a Scrum Master accountability.
  - _Rationale ID_: Menulis spesifikasi fungsional bukanlah akuntabilitas Scrum Master.
- [   ] `opt_3`: **EN:** Approving Developer timesheets and enforcing strict 9-to-5 attendance logs. | **ID:** Menyetujui lembar waktu Developers dan menegakkan catatan kehadiran ketat pukul 9-ke-5.
  - _Rationale EN_: Attendance policing is administrative control, not Scrum Mastery.
  - _Rationale ID_: Mengawasi absensi adalah kendali administratif, bukan kepemimpinan Scrum.

- **Explanation (EN)**: The 2020 Scrum Guide intentionally calls Scrum Masters "true leaders who serve the Scrum Team and the larger organization"—requiring courage to challenge anti-patterns, not mere administrative errands.
- **Explanation (ID)**: Scrum Guide 2020 secara sadar menyebut Scrum Master sebagai "pemimpin sejati yang melayani Tim Scrum dan organisasi"—yang menuntut keberanian menantang anti-pola.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0026 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: Four teams adopting Nexus propose appointing four equal Product Owners—one per team—so each squad has immediate local backlog sign-off. Why does The Nexus Guide preserve a single Product Owner?
- **ID Stem**: Empat tim yang mengadopsi Nexus mengusulkan penunjukan empat Product Owner setara—satu per tim—agar tiap skuad mendapat persetujuan backlog lokal lebih cepat. Mengapa The Nexus Guide mempertahankan satu Product Owner tunggal?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-NEXUS-2021` — The Nexus Guide: The Definitive Guide to Scaling Scrum with Nexus (Section: Nexus Roles — Product Owner | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Only one person in the entire organization is allowed to attend Sprint Reviews in Nexus. | **ID:** Hanya satu orang di seluruh organisasi yang diizinkan menghadiri Sprint Review di dalam Nexus.
  - _Rationale EN_: Nexus Sprint Reviews welcome broad collaboration and user feedback.
  - _Rationale ID_: Nexus Sprint Review terbuka bagi kolaborasi luas dan umpan balik pengguna.
- [   ] `opt_1`: **EN:** Each team in Nexus builds an unrelated standalone product with separate budgets. | **ID:** Setiap tim dalam Nexus membangun produk mandiri yang tidak saling terkait dengan anggaran terpisah.
  - _Rationale EN_: Nexus specifically exists for multiple teams building one single product together.
  - _Rationale ID_: Nexus khusus dirancang untuk beberapa tim yang bersama-sama membangun satu produk tunggal.
- [KEY] `opt_2`: **EN:** One Product Owner keeps unified value ordering across the single Product Backlog. | **ID:** Satu Product Owner menjaga urutan nilai terpadu pada satu Product Backlog tunggal.
  - _Rationale EN_: Correct: Multiple equal POs fracture product direction; one PO may delegate refinement tasks while keeping unified accountability.
  - _Rationale ID_: Benar: Banyak PO setara memecah arah produk; satu PO dapat mendelegasikan tugas sambil menjaga akuntabilitas terpadu.
- [   ] `opt_3`: **EN:** Nexus prohibits Developers from speaking with any business analyst during refinement. | **ID:** Nexus melarang Developers berbicara dengan analis bisnis mana pun selama sesi refinement.
  - _Rationale EN_: The single PO may collaborate with analysts and delegates, while retaining single-person accountability.
  - _Rationale ID_: PO tunggal boleh berkolaborasi dengan analis dan delegasi sambil tetap memegang akuntabilitas akhir.

- **Explanation (EN)**: Per The Nexus Guide, one Product Owner is accountable for the single Product Backlog. To scale capacity, the PO may delegate refinement work to team members while retaining final ordering accountability.
- **Explanation (ID)**: Menurut The Nexus Guide, satu Product Owner bertanggung jawab atas satu Product Backlog tunggal. Ia dapat mendelegasikan pekerjaan refinement tanpa melepas akuntabilitas akhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0027 — accountabilities | L3 (Analyze / situational_judgment)

- **EN Stem**: Inside a nine-person Scrum Team, six "coders" finish writing features on Day 9 and immediately start pulling next Sprint’s items while two "testers" drown in a 14-ticket QA backlog. When asked to help test, coders reply "testing isn’t our job." How do you coach the team?
- **ID Stem**: Di dalam Tim Scrum sembilan orang, enam "pembuat kode" selesai menulis fitur pada Hari ke-9 dan langsung menarik item Sprint berikutnya sementara dua "penguji" kewalahan dengan 14 tiket antrean QA. Saat diminta membantu menguji, mereka menjawab "menguji bukan tugas kami." Bagaimana Anda melatih tim?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Split the Scrum Team into two separate teams: a Coding Scrum Team and a Testing Scrum Team. | **ID:** Pecah Tim Scrum menjadi dua tim terpisah: Tim Scrum Pengodean dan Tim Scrum Pengujian.
  - _Rationale EN_: Splitting by specialty creates slower cross-team handoffs and non-releasable Increments.
  - _Rationale ID_: Memecah berdasarkan spesialisasi menciptakan serah terima lintas tim yang lebih lambat.
- [   ] `opt_1`: **EN:** Let coders pull next Sprint’s items early so their individual utilization stays at 100%. | **ID:** Biarkan pembuat kode menarik item Sprint berikutnya lebih awal agar utilisasi individu tetap 100%.
  - _Rationale EN_: Pulling future Sprint work while current Sprint items remain unfinished destroys Sprint Goal focus.
  - _Rationale ID_: Menarik pekerjaan Sprint depan saat Sprint berjalan belum tuntas merusak fokus Sprint Goal.
- [   ] `opt_2`: **EN:** Create separate Sprint Goals for coders and testers inside the same Sprint. | **ID:** Buat Sprint Goal terpisah bagi pembuat kode dan penguji di dalam satu Sprint yang sama.
  - _Rationale EN_: A Scrum Team commits to one shared Sprint Goal, not sub-team goals.
  - _Rationale ID_: Tim Scrum berkomitmen pada satu Sprint Goal bersama, bukan sasaran sub-tim.
- [KEY] `opt_3`: **EN:** Reinforce shared accountability for Done Increments, cap QA WIP, and pair on testing early. | **ID:** Perkuat akuntabilitas bersama atas Increment Done, batasi WIP QA, dan uji lebih awal.
  - _Rationale EN_: Correct: All Developers share accountability for quality; WIP limits and pairing break internal handoff silos.
  - _Rationale ID_: Benar: Seluruh Developers berbagi akuntabilitas kualitas; batas WIP dan kolaborasi memecah silo internal.

- **Explanation (EN)**: Per The Scrum Guide, within a Scrum Team there are no sub-teams or hierarchies. Everyone on the team is collectively accountable for turning Sprint Backlog items into a Done Increment.
- **Explanation (ID)**: Menurut The Scrum Guide, di dalam Tim Scrum tidak ada sub-tim atau hierarki. Seluruh anggota bertanggung jawab bersama menuntaskan item menjadi Increment yang Done.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0028 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: Tensions boil over in a fintech Scrum Team: the Product Owner accuses Developers of slowing down intentionally, while Developers accuse the PO of stuffing 40% more scope into every Sprint Planning. What is your most effective facilitation move?
- **ID Stem**: Ketegangan memuncak di Tim Scrum fintech: Product Owner menuduh Developers sengaja melambat, sementara Developers menuduh PO menjejalkan 40% cakupan lebih banyak di tiap Sprint Planning. Langkah fasilitasi mana yang paling efektif?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Flow Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Anchor a joint talk in historical Throughput and debt drag to rebuild realistic sizing. | **ID:** Tambatkan dialog pada Throughput historis dan beban cacat untuk ukuran Sprint realistis.
  - _Rationale EN_: Correct: Objective flow evidence depersonalizes conflict and aligns PO and Developers on sustainable capacity.
  - _Rationale ID_: Benar: Bukti aliran objektif meredakan konflik personal dan menyelaraskan PO serta Developers pada kapasitas berkelanjutan.
- [   ] `opt_1`: **EN:** Side with Developers publicly and bar the Product Owner from attending Sprint Planning. | **ID:** Berpihak pada Developers secara terbuka dan larang Product Owner menghadiri Sprint Planning.
  - _Rationale EN_: Excluding the Product Owner from Sprint Planning breaks Scrum collaboration.
  - _Rationale ID_: Mengecualikan Product Owner dari Sprint Planning merusak kolaborasi Scrum.
- [   ] `opt_2`: **EN:** Tell Developers to accept the 40% extra scope quietly and work weekends to prove good faith. | **ID:** Minta Developers menerima tambahan cakupan 40% diam-diam dan lembur akhir pekan demi menunjukkan itikad baik.
  - _Rationale EN_: Coerced overwork accelerates burnout and degrades quality.
  - _Rationale ID_: Kerja paksa lembur mempercepat kelelahan dan menurunkan kualitas.
- [   ] `opt_3`: **EN:** Ask HR to mediate the Sprint Planning meeting while you step back from the team. | **ID:** Minta HR menengahi rapat Sprint Planning sementara Anda menarik diri dari tim.
  - _Rationale EN_: Facilitating healthy Scrum Team dynamics is a core Scrum Master duty.
  - _Rationale ID_: Memfasilitasi dinamika Tim Scrum yang sehat adalah tugas inti Scrum Master.

- **Explanation (EN)**: A skilled Scrum Master uses empirical evidence—Throughput, Work Item Age, and technical debt drag—to shift blaming conversations into joint problem-solving.
- **Explanation (ID)**: Scrum Master yang cakap memakai bukti empiris—Throughput, Work Item Age, dan beban utang teknis—untuk mengubah saling menyalahkan menjadi pemecahan masalah bersama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0029 — accountabilities | L5 (Synthesize / situational_judgment)

- **EN Stem**: Internal audit threatens to halt biweekly releases unless teams resume producing 200-page Waterfall sign-off binders for every change. How can you coach auditors without burying the Scrum Teams in duplicate paperwork?
- **ID Stem**: Audit internal mengancam menghentikan rilis dua mingguan kecuali tim kembali membuat bundel persetujuan Waterfall 200 halaman untuk tiap perubahan. Bagaimana Anda melatih auditor tanpa menimbun Tim Scrum dengan dokumen ganda?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Batch releases into one annual deployment so the 200-page binder is only written once a year. | **ID:** Tumpuk rilis menjadi satu peluncuran tahunan agar bundel 200 halaman hanya ditulis setahun sekali.
  - _Rationale EN_: Annual batching destroys Time-to-Market and magnifies deployment risk.
  - _Rationale ID_: Penumpukan rilis tahunan menghancurkan Time-to-Market dan memperbesar risiko kegagalan.
- [KEY] `opt_1`: **EN:** Show how versioned backlogs, automated DoD checks, and Sprint logs satisfy audit trails. | **ID:** Tunjukkan riwayat backlog, pemeriksaan DoD otomatis, dan catatan Sprint memenuhi jejak audit.
  - _Rationale EN_: Correct: Translating automated empirical artifacts into audit-control evidence satisfies governance at near-zero overhead.
  - _Rationale ID_: Benar: Menerjemahkan artefak empiris otomatis menjadi bukti kendali audit memenuhi tata kelola tanpa birokrasi berlebih.
- [   ] `opt_2`: **EN:** Instruct Developers to spend two days every Sprint copy-pasting Jira tickets into Word binders. | **ID:** Instruksikan Developers menghabiskan dua hari tiap Sprint menyalin tiket Jira ke dokumen Word.
  - _Rationale EN_: Manual document duplication wastes 20% of Sprint capacity on non-value theater.
  - _Rationale ID_: Duplikasi dokumen manual membuang 20% kapasitas Sprint pada formalitas tanpa nilai.
- [   ] `opt_3`: **EN:** Refuse all audit requests and tell auditors Scrum teams are exempt from corporate compliance. | **ID:** Tolak seluruh permintaan audit dan beri tahu auditor bahwa tim Scrum bebas dari kepatuhan perusahaan.
  - _Rationale EN_: Scrum operates within organizational and regulatory compliance, not above it.
  - _Rationale ID_: Scrum beroperasi di dalam kepatuhan organisasi dan regulasi, bukan di luarnya.

- **Explanation (EN)**: Enterprise Scrum Masters bridge agility and governance by showing how digital Scrum artifacts, CI/CD logs, and Definition of Done evidence provide stronger traceability than manual binders.
- **Explanation (ID)**: Scrum Master tingkat enterprise menjembatani ketangkasan dan tata kelola dengan membuktikan bahwa artefak digital Scrum dan log CI/CD memberi ketertelusuran lebih kuat daripada bundel manual.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0030 — accountabilities | L3 (Analyze / analytical)

- **EN Stem**: A resource manager reassigns Developers among four product squads every two weeks depending on whichever project looks loudest, arguing that "engineers are interchangeable resources." What empirical consequence will you highlight?
- **ID Stem**: Seorang manajer sumber daya memindahkan Developers antar empat skuad produk setiap dua minggu tergantung proyek mana yang paling mendesak, dengan alasan "insinyur adalah sumber daya yang dapat dipertukarkan." Konsekuensi empiris apa yang akan Anda soroti?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Flow-Based Perspective | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Moving people across squads automatically doubles Throughput across all four products. | **ID:** Memindahkan orang lintas skuad otomatis menggandakan Throughput di keempat produk.
  - _Rationale EN_: Context-switching and onboarding friction sharply reduce Throughput.
  - _Rationale ID_: Perpindahan konteks dan adaptasi ulang justru menurunkan Throughput secara tajam.
- [   ] `opt_1`: **EN:** It only creates problems when Scrum Masters are moved; moving Developers has zero flow impact. | **ID:** Hal itu hanya bermasalah jika Scrum Master dipindahkan; memindahkan Developers tidak berdampak pada aliran.
  - _Rationale EN_: Moving Developers directly disrupts pairing, code ownership, and flow stability.
  - _Rationale ID_: Memindahkan Developers langsung mengganggu kolaborasi, kepemilikan kode, dan stabilitas aliran.
- [KEY] `opt_2`: **EN:** Constant reshuffling erodes domain memory, safety, and Cycle Time predictability. | **ID:** Perombakan konstan menggerus memori domain, keamanan, serta prediktabilitas Cycle Time.
  - _Rationale EN_: Correct: Stable teams compound flow efficiency and domain knowledge; moving people resets Tuckman stages and forecasts.
  - _Rationale ID_: Benar: Tim stabil mengakumulasi efisiensi aliran dan pengetahuan domain; memindahkan orang merusak peramalan.
- [   ] `opt_3`: **EN:** Reshuffling every two weeks is required by Scrum to prevent Developers from getting bored. | **ID:** Perombakan setiap dua minggu diwajibkan Scrum agar Developers tidak merasa bosan.
  - _Rationale EN_: Scrum favors stable, long-lived teams aligned to products, not biweekly churn.
  - _Rationale ID_: Scrum mendorong tim stabil jangka panjang yang selaras dengan produk, bukan perombakan dua mingguan.

- **Explanation (EN)**: Empirical flow metrics (Cycle Time, SLE, Throughput) rely on stable system capability. Bringing work to stable teams outperforms moving people between shifting projects.
- **Explanation (ID)**: Metrik aliran empiris bergantung pada kapabilitas sistem yang stabil. Mendatangkan pekerjaan ke tim yang stabil jauh lebih efektif daripada memindahkan orang antar proyek.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0031 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: During Sprint Planning, a Scrum Team skips crafting a Sprint Goal, saying "our goal is simply to finish all 12 tickets in Jira." By Day 6, teammates work in isolated silos and refuse to help each other when one ticket blocks. How do you coach them?
- **ID Stem**: Saat Sprint Planning, Tim Scrum melewati penyusunan Sprint Goal dengan berkata "tujuan kami cukup menyelesaikan 12 tiket di Jira." Pada Hari ke-6, anggota bekerja di silo masing-masing dan enggan saling membantu saat satu tiket terhambat. Bagaimana Anda melatih mereka?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Artifact: Sprint Backlog — Commitment: Sprint Goal | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Agree that "finish 12 tickets" is a valid Sprint Goal because it is numerically measurable. | **ID:** Setujui bahwa "selesaikan 12 tiket" adalah Sprint Goal sah karena terukur secara numerik.
  - _Rationale EN_: A ticket count is an output list, not a coherent business or product objective.
  - _Rationale ID_: Jumlah tiket hanyalah daftar keluaran, bukan sasaran produk yang koheren.
- [   ] `opt_1`: **EN:** Assign each Developer three personal tickets so they never need to collaborate during the Sprint. | **ID:** Tetapkan tiga tiket pribadi untuk tiap Developers agar mereka tidak perlu berkolaborasi selama Sprint.
  - _Rationale EN_: Individual ticket silos destroy the collaborative strength of a Scrum Team.
  - _Rationale ID_: Silo tiket pribadi menghancurkan kekuatan kolaborasi Tim Scrum.
- [   ] `opt_2`: **EN:** Let the Scrum Master write the Sprint Goal alone after Sprint Planning ends. | **ID:** Biarkan Scrum Master menulis Sprint Goal sendirian setelah Sprint Planning selesai.
  - _Rationale EN_: The whole Scrum Team creates the Sprint Goal collaboratively during Sprint Planning.
  - _Rationale ID_: Seluruh Tim Scrum merumuskan Sprint Goal bersama saat Sprint Planning.
- [KEY] `opt_3`: **EN:** Co-craft one coherent Sprint Goal in Topic One to guide daily collaborative trade-offs. | **ID:** Susun satu Sprint Goal koheren di Topik Satu untuk memandu keputusan kolaboratif harian.
  - _Rationale EN_: Correct: A real Sprint Goal unites the team around an outcome and creates flexibility on how to achieve it.
  - _Rationale ID_: Benar: Sprint Goal nyata menyatukan tim pada satu hasil dan memberi fleksibilitas cara mencapainya.

- **Explanation (EN)**: Per The Scrum Guide, the Sprint Goal is the single objective for the Sprint, creating coherence and encouraging the Scrum Team to work together rather than on separate initiatives.
- **Explanation (ID)**: Menurut The Scrum Guide, Sprint Goal adalah sasaran tunggal Sprint yang menciptakan koherensi dan mendorong Tim Scrum bekerja bersama alih-alih pada inisiatif terpisah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0032 — accountabilities | L4 (Evaluate / analytical)

- **EN Stem**: A 14-person engineering organization building two unrelated products asks you to roll out a full six-team Nexus structure "so we look enterprise-ready for Series B." What is the wisest Scrum Master counsel?
- **ID Stem**: Organisasi rekayasa beranggotakan 14 orang yang membangun dua produk tak terkait meminta Anda menerapkan struktur Nexus enam tim penuh "agar tampak siap korporat untuk pendanaan Seri B." Apa nasihat Scrum Master paling bijak?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-NEXUS-2021` — The Nexus Guide: The Definitive Guide to Scaling Scrum with Nexus (Section: Introduction to Nexus | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Keep two small product teams and adopt Nexus only if multiple teams share one backlog. | **ID:** Pertahankan dua tim kecil dan pakai Nexus hanya jika banyak tim berbagi satu backlog.
  - _Rationale EN_: Correct: Scaling frameworks solve multi-team integration on one product; premature scaling for two small products adds pure overhead.
  - _Rationale ID_: Benar: Kerangka skala menyelesaikan integrasi multi-tim pada satu produk; penskalaan prematur hanya menambah beban.
- [   ] `opt_1`: **EN:** Split the 14 engineers into six micro-teams of two people each to practice Nexus ceremonies immediately. | **ID:** Pecah 14 insinyur menjadi enam tim mikro beranggotakan dua orang agar langsung berlatih acara Nexus.
  - _Rationale EN_: Two-person micro-teams lack cross-functional capacity and drown in coordination overhead.
  - _Rationale ID_: Tim mikro dua orang kekurangan kapasitas lintas fungsi dan tenggelam dalam beban koordinasi.
- [   ] `opt_2`: **EN:** Merge the two unrelated products into one giant Product Backlog solely to justify a Nexus Integration Team. | **ID:** Gabungkan kedua produk yang tidak terkait ke satu Product Backlog raksasa semata demi membenarkan Nexus Integration Team.
  - _Rationale EN_: Forcing unrelated products into one backlog creates artificial coupling.
  - _Rationale ID_: Memaksa produk tak terkait ke satu backlog menciptakan ketergantungan buatan.
- [   ] `opt_3`: **EN:** Hire three layers of release train managers before adding any new Developers. | **ID:** Rekrut tiga lapis manajer kereta rilis sebelum menambah satu pun Developers baru.
  - _Rationale EN_: Adding management layers to 14 engineers destroys agility and burns capital.
  - _Rationale ID_: Menambah lapisan manajer pada 14 insinyur menghancurkan ketangkasan dan membakar modal.

- **Explanation (EN)**: Nexus is designed for 3 to 9 Scrum Teams working on a single product from one Product Backlog. Descaling and keeping teams simple always beats premature scaling theater.
- **Explanation (ID)**: Nexus dirancang untuk 3 hingga 9 Tim Scrum yang mengerjakan satu produk dari satu Product Backlog. Menjaga tim tetap sederhana selalu lebih unggul daripada penskalaan prematur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0033 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Every two-week Sprint, Developers spend the final four days running manual spreadsheet regression tests, leaving zero time for refactoring. As Scrum Master, you lack coding authority over their stack. How should you help?
- **ID Stem**: Setiap Sprint dua minggu, Developers menghabiskan empat hari terakhir menjalankan uji regresi manual lewat lembar kerja, menyisakan nol waktu untuk refactoring. Sebagai Scrum Master tanpa otoritas kode, bagaimana Anda membantu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Ability-to-Innovate (A2I) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Extend every Sprint to three weeks so four days of manual testing feels smaller. | **ID:** Perpanjang setiap Sprint menjadi tiga minggu agar empat hari uji manual terasa lebih kecil.
  - _Rationale EN_: Stretching Sprints accommodates waste instead of eliminating it.
  - _Rationale ID_: Memperpanjang Sprint hanya mengakomodasi pemborosan alih-alih menghilangkannya.
- [KEY] `opt_1`: **EN:** Visualize regression drag in Flow Metrics and align the team and PO on test automation. | **ID:** Visualisasikan beban regresi di metrik aliran lalu selaraskan tim dan PO pada otomatisasi.
  - _Rationale EN_: Correct: Making systemic waste visible empowers Developers to choose automation and aligns the PO on long-term T2M.
  - _Rationale ID_: Benar: Memperlihatkan pemborosan sistemik memberdayakan Developers memilih otomatisasi dan menyelaraskan PO.
- [   ] `opt_2`: **EN:** Mandate that Developers adopt a specific commercial test tool by Friday regardless of their architecture. | **ID:** Wajibkan Developers mengadopsi alat uji komersial tertentu sebelum Jumat tanpa melihat arsitektur mereka.
  - _Rationale EN_: Mandating specific technical tools violates Developer self-management.
  - _Rationale ID_: Mewajibkan alat teknis tertentu melanggar pengelolaan mandiri Developers.
- [   ] `opt_3`: **EN:** Stay silent about the four-day manual test drag because technical practices are none of the Scrum Master’s business. | **ID:** Tetap diam soal beban uji manual empat hari karena praktik teknis bukan urusan Scrum Master.
  - _Rationale EN_: Ignoring obvious impediments to Done Increments abdicates Scrum Master accountability.
  - _Rationale ID_: Mengabaikan hambatan nyata menuju Increment yang Done mengabaikan akuntabilitas Scrum Master.

- **Explanation (EN)**: A Scrum Master enables technical excellence by surfacing the empirical cost of manual toil, facilitating Retrospective action, and aligning the Product Owner on sustainable Ability-to-Innovate.
- **Explanation (ID)**: Scrum Master mendorong keunggulan teknis dengan menyingkap biaya empiris kerja manual, memfasilitasi aksi Retrospektif, dan menyelaraskan PO pada keberlanjutan A2I.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0034 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Sales account managers routinely Slack individual Developers asking for "tiny 30-minute client tweaks" directly, bypassing the Product Owner. Soon, untracked hotfixes cause production regressions and missed Sprint Goals. How should you intervene?
- **ID Stem**: Manajer akun penjualan rutin mengirim pesan Slack langsung ke individu Developers meminta "penyesuaian kecil 30 menit" tanpa melewati Product Owner. Segera saja perbaikan kilat tak tercatat memicu regresi produksi dan kegagalan Sprint Goal. Bagaimana Anda bertindak?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Artifact: Product Backlog | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Disconnect the company Slack workspace during Sprints so Sales cannot contact engineering. | **ID:** Putus akses Slack perusahaan selama Sprint agar tim Penjualan tidak dapat menghubungi tim rekayasa.
  - _Rationale EN_: Cutting communication channels breeds hostility instead of teaching healthy intake boundaries.
  - _Rationale ID_: Memutus saluran komunikasi memicu permusuhan alih-alih membangun batas alur kerja sehat.
- [   ] `opt_1`: **EN:** Accept that 30-minute tweaks are too small for Scrum and never count toward Sprint capacity. | **ID:** Terima bahwa penyesuaian 30 menit terlalu kecil untuk Scrum dan tidak pernah memakan kapasitas Sprint.
  - _Rationale EN_: Small unplanned interrupts trigger context switching and regression risk.
  - _Rationale ID_: Interupsi kecil tak terencana memicu perpindahan konteks dan risiko regresi.
- [KEY] `opt_2`: **EN:** Expose hidden work, route intake through the Product Owner, and align Sales policies. | **ID:** Tampakkan kerja tersembunyi, arahkan lewat Product Owner, dan selaraskan alur Penjualan.
  - _Rationale EN_: Correct: Routing all demand through the Product Backlog restores transparency, quality checks, and Sprint Goal focus.
  - _Rationale ID_: Benar: Mengarahkan seluruh permintaan lewat Product Backlog memulihkan transparansi, kontrol kualitas, dan fokus Sprint Goal.
- [   ] `opt_3`: **EN:** Create a secret "Dark Work" column on Jira so Developers can log sales favors without telling the PO. | **ID:** Buat kolom rahasia "Dark Work" di Jira agar Developers dapat mencatat bantuan penjualan tanpa memberi tahu PO.
  - _Rationale EN_: Institutionalizing backdoor work still bypasses Product Owner value ordering.
  - _Rationale ID_: Melembagakan kerja pintu belakang tetap mengabaikan pengurutan nilai Product Owner.

- **Explanation (EN)**: Per The Scrum Guide, the Product Backlog is the single source of work undertaken by the Scrum Team. Routing all requests through the Product Owner protects flow, quality, and value.
- **Explanation (ID)**: Menurut The Scrum Guide, Product Backlog adalah satu-satunya sumber pekerjaan bagi Tim Scrum. Mengarahkan semua permintaan lewat Product Owner menjaga aliran, kualitas, dan nilai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0035 — value_delivery | L2 (Apply / quantitative)

- **EN Stem**: An enterprise insurance team logs an average Cycle Time of 15 business days (120 business hours) per feature, yet value-stream mapping shows only 18 hours of active hands-on work while 102 hours are spent waiting in handoff queues. What is the team’s Flow Efficiency?
- **ID Stem**: Tim asuransi korporat mencatat rata-rata Cycle Time 15 hari kerja (120 jam kerja) per fitur, namun pemetaan aliran nilai menunjukkan hanya 18 jam kerja aktif sementara 102 jam habis menunggu di antrean serah terima. Berapakah Flow Efficiency tim tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Flow Metrics — Cycle Time | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 85.0% wait ratio | **ID:** 85,0% rasio tunggu
  - _Rationale EN_: 85.0% (102 / 120) is the Wait Ratio, not Flow Efficiency.
  - _Rationale ID_: 85,0% (102 / 120) adalah rasio waktu tunggu, bukan Flow Efficiency.
- [   ] `opt_1`: **EN:** 17.6% active/wait | **ID:** 17,6% aktif/tunggu
  - _Rationale EN_: 17.6% divides active hours by wait hours (18 / 102) instead of total Cycle Time (120).
  - _Rationale ID_: 17,6% membagi jam aktif dengan jam tunggu (18 / 102), bukan total Cycle Time (120).
- [   ] `opt_2`: **EN:** 12.0% | **ID:** 12,0%
  - _Rationale EN_: 12.0% miscalculates the ratio of 18 over 120.
  - _Rationale ID_: 12,0% keliru menghitung rasio 18 dibagi 120.
- [KEY] `opt_3`: **EN:** 15.0% | **ID:** 15,0%
  - _Rationale EN_: Correct: (18 active hours / 120 total hours) × 100% = 15.0%.
  - _Rationale ID_: Benar: (18 jam kerja aktif / 120 jam total) × 100% = 15,0%.

- **Explanation (EN)**: Flow Efficiency of 15.0% demonstrates that 85% of customer wait comes from queues and handoffs. Coaching the organization to cut WIP and handoffs yields far bigger Time-to-Market gains than pushing Developers to type faster.
- **Explanation (ID)**: Flow Efficiency 15,0% membuktikan 85% waktu tunggu berasal dari antrean dan serah terima. Memangkas WIP dan serah terima jauh lebih berdampak daripada memaksa pengembang mengetik lebih cepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0036 — value_delivery | L2 (Apply / quantitative)

- **EN Stem**: A logistics platform squad sustains an Average Throughput of 4.0 items/week while carrying an Average WIP of 24 active items. By enforcing strict pull limits, the squad halves Average WIP to 12 active items without losing Throughput. What is the new Average Cycle Time?
- **ID Stem**: Skuad platform logistik mempertahankan rata-rata Throughput 4,0 item/minggu sambil menanggung rata-rata WIP 24 item aktif. Dengan menerapkan batas tarik ketat, skuad memangkas rata-rata WIP separuhnya menjadi 12 item tanpa menurunkan Throughput. Berapakah rata-rata Cycle Time barunya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Kanban Practices — Controlling WIP | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 3.0 weeks | **ID:** 3,0 minggu
  - _Rationale EN_: Correct: New Avg Cycle Time = 12 items / 4.0 items/week = 3.0 weeks, down from 6.0 weeks.
  - _Rationale ID_: Benar: Rata-rata Cycle Time baru = 12 item / 4,0 item/minggu = 3,0 minggu, turun dari 6,0 minggu.
- [   ] `opt_1`: **EN:** 6.0 weeks | **ID:** 6,0 minggu
  - _Rationale EN_: 6.0 weeks was the old Cycle Time before halving WIP (24 / 4).
  - _Rationale ID_: 6,0 minggu adalah Cycle Time lama sebelum WIP dipangkas separuh (24 / 4).
- [   ] `opt_2`: **EN:** 12.0 weeks | **ID:** 12,0 minggu
  - _Rationale EN_: 12.0 weeks confuses the new WIP count (12 items) with Cycle Time duration.
  - _Rationale ID_: 12,0 minggu mencampuradukkan angka WIP baru (12 item) dengan durasi Cycle Time.
- [   ] `opt_3`: **EN:** 0.33 weeks | **ID:** 0,33 minggu
  - _Rationale EN_: 0.33 weeks divides Throughput by WIP (4 / 12), inverting Little’s Law.
  - _Rationale ID_: 0,33 minggu membagi Throughput dengan WIP (4 / 12), membalikkan Hukum Little.

- **Explanation (EN)**: Halving WIP from 24 to 12 items cuts Average Cycle Time from 6.0 weeks to 3.0 weeks—delivering value twice as fast without adding headcount.
- **Explanation (ID)**: Memangkas WIP dari 24 menjadi 12 item mempercepat rata-rata Cycle Time dari 6,0 minggu menjadi 3,0 minggu—mengirim nilai dua kali lebih cepat tanpa menambah staf.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0037 — value_delivery | L2 (Apply / quantitative)

- **EN Stem**: A manual release-advisory queue delays 10 major product releases per year by 3.0 weeks each, and each release averages $25,000/week in Cost of Delay. Automating compliance checks shrinks that wait to 0.2 weeks per release. How much annual Cost of Delay is saved?
- **ID Stem**: Antrean dewan penasihat rilis manual menunda 10 rilis produk besar per tahun masing-masing 3,0 minggu, dengan rata-rata Cost of Delay $25.000/minggu per rilis. Otomatisasi pemeriksaan kepatuhan memangkas jeda itu menjadi 0,2 minggu per rilis. Berapa total Cost of Delay tahunan yang dihemat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Time-to-Market (T2M) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $50,000 per year | **ID:** $50.000 per tahun
  - _Rationale EN_: $50,000 is the remaining annual delay cost (10 × 0.2 × $25,000), not the savings.
  - _Rationale ID_: $50.000 adalah sisa biaya penundaan tahunan, bukan nilai penghematannya.
- [KEY] `opt_1`: **EN:** $700,000 per year | **ID:** $700.000 per tahun
  - _Rationale EN_: Correct: 10 releases × 2.8 weeks saved × $25,000/week = $700,000/year.
  - _Rationale ID_: Benar: 10 rilis × 2,8 minggu dihemat × $25.000/minggu = $700.000/tahun.
- [   ] `opt_2`: **EN:** $750,000 per year | **ID:** $750.000 per tahun
  - _Rationale EN_: $750,000 is the old total annual delay cost (10 × 3.0 × $25,000) before subtracting the remaining 0.2-week wait.
  - _Rationale ID_: $750.000 adalah total biaya penundaan lama sebelum dikurangi sisa jeda 0,2 minggu.
- [   ] `opt_3`: **EN:** $70,000 per year | **ID:** $70.000 per tahun
  - _Rationale EN_: $70,000 reflects the savings of only one release (2.8 × $25,000), omitting the 10-release multiplier.
  - _Rationale ID_: $70.000 hanya menghitung penghematan satu rilis, melupakan pengali 10 rilis per tahun.

- **Explanation (EN)**: Translating a 2.8-week Time-to-Market improvement into $700,000/year of recovered economic value equips Scrum Masters to win executive sponsorship for CI/CD and compliance automation.
- **Explanation (ID)**: Menerjemahkan percepatan Time-to-Market 2,8 minggu menjadi $700.000/tahun nilai ekonomi membantu Scrum Master meraih dukungan eksekutif untuk otomatisasi CI/CD.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0038 — value_delivery | L4 (Evaluate / short_case)

- **EN Stem**: Five Scrum Teams ship 80 features a year on schedule, yet customer Net Promoter Score fell 18 points and support call volume jumped 35%. Executives still celebrate "hitting 98% of roadmap dates." How do you coach the organization out of this feature-factory trap?
- **ID Stem**: Lima Tim Scrum mengirim 80 fitur per tahun tepat jadwal, namun Net Promoter Score pelanggan turun 18 poin dan volume panggilan bantuan melonjak 35%. Eksekutif tetap merayakan "ketercapaian 98% tanggal peta jalan." Bagaimana Anda membimbing organisasi keluar dari jebakan pabrik fitur ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Current Value (CV) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Stop publishing NPS scores internally so Developers stay motivated to hit roadmap dates. | **ID:** Hentikan publikasi skor NPS di internal agar Developers tetap termotivasi mengejar tanggal peta jalan.
  - _Rationale EN_: Hiding negative customer outcomes destroys empiricism.
  - _Rationale ID_: Menyembunyikan hasil pelanggan yang negatif menghancurkan empirisme.
- [   ] `opt_1`: **EN:** Outsource customer support offshore so rising call volume stays off the engineering budget. | **ID:** Alihdayakan dukungan pelanggan ke luar negeri agar lonjakan panggilan tidak membebani anggaran rekayasa.
  - _Rationale EN_: Shifting support costs hides product usability defects without fixing Current Value.
  - _Rationale ID_: Memindahkan biaya dukungan menyembunyikan cacat produk tanpa memperbaiki Current Value.
- [KEY] `opt_2`: **EN:** Shift success KPIs from roadmap dates to EBM satisfaction and support-drop outcomes. | **ID:** Ganti KPI tanggal peta jalan dengan target kepuasan EBM serta penurunan tiket keluhan.
  - _Rationale EN_: Correct: Reframing success around Current Value outcomes redirects teams from shipping bloat to solving customer pain.
  - _Rationale ID_: Benar: Mengubah definisi sukses ke hasil Current Value mengarahkan tim dari sekadar merilis fitur ke penyelesaian masalah pengguna.
- [   ] `opt_3`: **EN:** Push teams to ship 120 features next year so positive releases outnumber customer complaints. | **ID:** Dorong tim mengirim 120 fitur tahun depan agar rilis baru mengalahkan jumlah keluhan pelanggan.
  - _Rationale EN_: Shipping more unvalidated features worsens UX clutter and support burden.
  - _Rationale ID_: Merilis lebih banyak fitur tanpa validasi memperparah kerumitan UX dan beban dukungan.

- **Explanation (EN)**: Escaping a feature factory requires changing what leadership inspects: moving from output date-adherence to EBM Current Value and Unrealized Value outcomes.
- **Explanation (ID)**: Keluar dari jebakan pabrik fitur menuntut perubahan metrik inspeksi pimpinan: beralih dari ketepatan tanggal keluaran ke hasil Current Value dan Unrealized Value EBM.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0039 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: Key business users stopped attending your team’s Sprint Reviews because the Product Owner only reads bulleted slides for 45 minutes with zero hands-on product inspection. As Scrum Master, how do you help revitalize this event?
- **ID Stem**: Pengguna bisnis utama berhenti menghadiri Sprint Review tim Anda karena Product Owner hanya membacakan salindia poin selama 45 menit tanpa inspeksi produk langsung. Sebagai Scrum Master, bagaimana Anda membantu menghidupkan kembali acara ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Review | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Send a mandatory HR attendance policy forcing business users to watch the 45-minute slide deck. | **ID:** Kirim kebijakan kehadiran wajib dari HR yang memaksa pengguna bisnis menonton presentasi salindia 45 menit.
  - _Rationale EN_: Forcing attendance at a boring status meeting deepens resentment without improving feedback.
  - _Rationale ID_: Memaksa kehadiran pada rapat status yang membosankan menambah kejenuhan tanpa memperbaiki umpan balik.
- [   ] `opt_1`: **EN:** Shorten Sprint Review to a five-minute email summary with no live conversation. | **ID:** Ringkas Sprint Review menjadi ringkasan surel lima menit tanpa percakapan langsung.
  - _Rationale EN_: Replacing the Sprint Review event with email eliminates collaborative adaptation.
  - _Rationale ID_: Mengganti Sprint Review dengan surel menghapus adaptasi kolaboratif.
- [   ] `opt_2`: **EN:** Have Developers present raw source-code diffs so the meeting feels more technical. | **ID:** Minta Developers mempresentasikan baris perubahan kode mentah agar rapat terasa lebih teknis.
  - _Rationale EN_: Raw code diffs alienate business users rather than illuminating product value.
  - _Rationale ID_: Menampilkan baris kode mentah menjauhkan pengguna bisnis alih-alih memperjelas nilai produk.
- [KEY] `opt_3`: **EN:** Let attendees test the live Increment hands-on, inspect EBM data, and co-shape priorities. | **ID:** Beri peserta uji langsung Increment, tinjau data EBM, dan ikut bentuk prioritas baru.
  - _Rationale EN_: Correct: Interactive Increment inspection and live outcome discussion make Sprint Review indispensable for collaborators.
  - _Rationale ID_: Benar: Inspeksi Increment interaktif dan diskusi hasil langsung menjadikan Sprint Review bernilai bagi para peserta.

- **Explanation (EN)**: Per The Scrum Guide, Sprint Review is a working session—not a presentation. Hands-on Increment exploration plus empirical market data sparks meaningful Product Backlog adaptation.
- **Explanation (ID)**: Menurut The Scrum Guide, Sprint Review adalah sesi kerja, bukan presentasi satu arah. Eksplorasi Increment langsung disertai data pasar memicu adaptasi Product Backlog yang bermakna.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0040 — value_delivery | L5 (Synthesize / short_case)

- **EN Stem**: Four Scrum Teams are organized by technical layer—Mobile UI, API Gateway, Core Ledger, and Data Warehouse—so delivering one customer feature requires coordinating all four backlogs across three Sprints. What structural shift unlocks faster value delivery?
- **ID Stem**: Empat Tim Scrum disusun berdasarkan lapisan teknis—UI Seluler, API Gateway, Buku Besar Inti, dan Gudang Data—sehingga mengirim satu fitur pelanggan butuh koordinasi keempat backlog lintas tiga Sprint. Perubahan struktural apa yang membuka pengiriman nilai lebih cepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-NEXUS-2021` — The Nexus Guide: The Definitive Guide to Scaling Scrum with Nexus (Section: Introduction to Nexus — Nexus and Scrum | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Reorganize into cross-functional feature teams sharing one backlog to ship full slices. | **ID:** Susun ulang menjadi tim fitur lintas fungsi pada satu backlog guna mengirim irisan utuh.
  - _Rationale EN_: Correct: Cross-functional feature teams cut handoff dependencies and enable releasable Integrated Increments every Sprint.
  - _Rationale ID_: Benar: Tim fitur lintas fungsi memangkas ketergantungan serah terima dan memungkinkan Increment siap rilis tiap Sprint.
- [   ] `opt_1`: **EN:** Hire four dependency coordinators to manage Gantt charts linking the four technical layer teams. | **ID:** Rekrut empat koordinator ketergantungan untuk mengelola bagan Gantt yang menghubungkan keempat tim lapisan teknis.
  - _Rationale EN_: Adding coordinators treats the symptom while preserving slow architectural handoffs.
  - _Rationale ID_: Menambah koordinator hanya mengobati gejala sambil membiarkan serah terima arsitektur yang lambat.
- [   ] `opt_2`: **EN:** Keep the four layer teams identical and lengthen every Sprint to eight weeks. | **ID:** Pertahankan keempat tim lapisan tetap sama dan perpanjang setiap Sprint menjadi delapan minggu.
  - _Rationale EN_: Eight-week Sprints violate Scrum’s one-month maximum and delay feedback.
  - _Rationale ID_: Sprint delapan minggu melanggar batas maksimal satu bulan Scrum dan memperlambat umpan balik.
- [   ] `opt_3`: **EN:** Ban Core Ledger changes completely so Mobile UI teams only build static mockups. | **ID:** Larang perubahan Buku Besar Inti sepenuhnya agar tim UI Seluler hanya membangun tampilan statis.
  - _Rationale EN_: Static mockups deliver zero customer value.
  - _Rationale ID_: Tampilan statis tidak mengirimkan nilai nyata bagi pelanggan.

- **Explanation (EN)**: Component teams maximize local specialization at the expense of end-to-end Time-to-Market. Cross-functional teams aligned to one Product Backlog deliver customer value independently and rapidly.
- **Explanation (ID)**: Tim berbasis komponen mengorbankan Time-to-Market ujung-ke-ujung demi spesialisasi lokal. Tim lintas fungsi pada satu Product Backlog mengirim nilai pelanggan jauh lebih cepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0041 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: A Scrum Team routinely starts all 10 Sprint Backlog items on Day 1, leaving 9 items "90% done" in testing on Day 10 with zero Increment releasable. How does introducing Kanban WIP limits cure this?
- **ID Stem**: Sebuah Tim Scrum rutin memulai seluruh 10 item Sprint Backlog pada Hari ke-1, menyisakan 9 item "90% selesai" di pengujian pada Hari ke-10 tanpa satu pun Increment siap rilis. Bagaimana penerapan batas WIP Kanban menyembuhkan pola ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Kanban Practices — Controlling Work in Progress | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** WIP limits remove the need for a Sprint Goal or Definition of Done. | **ID:** Batas WIP menghapus kebutuhan akan Sprint Goal maupun Definition of Done.
  - _Rationale EN_: Kanban practices complement Scrum commitments rather than replacing them.
  - _Rationale ID_: Praktik Kanban melengkapi komitmen Scrum, bukan menggantikannya.
- [KEY] `opt_1`: **EN:** Capping active WIP forces finishing started slices together before pulling new items. | **ID:** Membatasi WIP aktif memaksa penuntasan irisan berjalan bersama sebelum menarik item baru.
  - _Rationale EN_: Correct: "Stop starting, start finishing" produces Done Increments steadily throughout the Sprint.
  - _Rationale ID_: Benar: "Berhenti memulai, mulai menuntaskan" menghasilkan Increment Done secara stabil sepanjang Sprint.
- [   ] `opt_2`: **EN:** WIP limits automatically increase team velocity by 50% without changing how Developers collaborate. | **ID:** Batas WIP otomatis menaikkan kecepatan tim 50% tanpa mengubah cara Developers berkolaborasi.
  - _Rationale EN_: WIP limits work precisely because they change collaboration behavior—prompting swarming and pairing.
  - _Rationale ID_: Batas WIP bekerja justru karena mengubah perilaku kolaborasi tim menuju penyelesaian bersama.
- [   ] `opt_3`: **EN:** WIP limits allow the team to carry unfinished items silently across Sprints without Sprint Review notice. | **ID:** Batas WIP mengizinkan tim membawa item tak selesai lintas Sprint diam-diam tanpa dibahas di Sprint Review.
  - _Rationale EN_: Incomplete work must remain transparent and return to the Product Backlog for PO re-ordering.
  - _Rationale ID_: Pekerjaan tak tuntas harus tetap transparan dan kembali ke Product Backlog untuk diurutkan PO.

- **Explanation (EN)**: Per The Kanban Guide for Scrum Teams, controlling WIP exposes bottlenecks and prompts Developers to finish active items first, ensuring usable Done Increments every Sprint.
- **Explanation (ID)**: Menurut The Kanban Guide for Scrum Teams, pengendalian WIP menyingkap sumbatan dan mendorong tim menuntaskan item aktif lebih dulu sehingga Increment Done selalu tercapai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0042 — value_delivery | L2 (Apply / analytical)

- **EN Stem**: A Scrum Team with a two-week (10-business-day) Sprint regularly pulls oversized features whose historical Cycle Time exceeds 22 business days, resulting in perpetual Sprint carryover. What right-sizing guideline should you introduce during refinement?
- **ID Stem**: Tim Scrum dengan Sprint dua minggu (10 hari kerja) rutin menarik fitur raksasa ber-Cycle Time historis lebih dari 22 hari kerja, memicu pelimpahan pekerjaan terus-menerus. Pedoman ukuran tepat apa yang sebaiknya Anda perkenalkan saat refinement?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Kanban Practices — Active Management of Items | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Allow oversized features to span three Sprints as a standard "rolling Sprint Backlog item." | **ID:** Izinkan fitur raksasa membentang tiga Sprint sebagai "item Sprint Backlog bergulir" standar.
  - _Rationale EN_: Rolling multi-Sprint items destroy Sprint-level Increment inspectability.
  - _Rationale ID_: Item bergulir lintas Sprint merusak keterinspeksian Increment tiap Sprint.
- [   ] `opt_1`: **EN:** Split items horizontally into "Frontend Sprint" and "Backend Sprint" so each half takes 11 days. | **ID:** Pecah item secara horizontal menjadi "Sprint Frontend" dan "Sprint Backend" agar tiap paruh memakan 11 hari.
  - _Rationale EN_: Horizontal splits still exceed the 10-day Sprint and produce no usable value in Sprint 1.
  - _Rationale ID_: Pemecahan horizontal tetap melewati Sprint 10 hari dan tidak menghasilkan nilai siap pakai.
- [KEY] `opt_2`: **EN:** Slice items to fit inside the team’s SLE and reach Done within a single Sprint. | **ID:** Pecah item agar muat di dalam SLE tim serta mencapai Done dalam satu Sprint.
  - _Rationale EN_: Correct: Right-sizing to an SLE shorter than the Sprint keeps flow smooth and enables frequent Done Increments.
  - _Rationale ID_: Benar: Mengatur ukuran item di bawah SLE dan durasi Sprint menjaga kelancaran aliran serta Increment Done.
- [   ] `opt_3`: **EN:** Re-estimate the 22-day features as 3 story points so they appear smaller on the Sprint Backlog. | **ID:** Estimasi ulang fitur 22 hari itu sebagai 3 story point agar tampak lebih kecil di Sprint Backlog.
  - _Rationale EN_: Changing point labels does not shrink actual work duration or risk.
  - _Rationale ID_: Mengubah angka poin tidak memperkecil durasi kerja maupun risikonya.

- **Explanation (EN)**: Right-sizing asks whether a backlog item can reasonably flow to Done within the team’s Service Level Expectation (and well within one Sprint), turning oversized epics into thin vertical slices.
- **Explanation (ID)**: Pengaturan ukuran tepat memastikan item dapat mengalir hingga Done di dalam Service Level Expectation tim dan satu Sprint, mengubah epik besar menjadi irisan vertikal tipis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0043 — value_delivery | L4 (Evaluate / analytical)

- **EN Stem**: For 18 months, executives banned all architectural refactoring and dependency upgrades to maximize short-term feature output. Now, simple text changes take three weeks due to brittle coupling and build failures. Which EBM argument best persuades leadership?
- **ID Stem**: Selama 18 bulan, eksekutif melarang seluruh refactoring arsitektur dan pembaruan dependensi demi memaksimalkan keluaran fitur jangka pendek. Kini, perubahan teks sederhana butuh tiga minggu akibat keterikatan rapuh dan kegagalan build. Argumen EBM mana yang paling meyakinkan pimpinan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Ability-to-Innovate (A2I) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Request a six-month total feature freeze where the team delivers zero customer value. | **ID:** Minta pembekuan fitur total enam bulan di mana tim tidak mengirim nilai pelanggan sama sekali.
  - _Rationale EN_: Demanding a six-month feature blackout alienates business leaders; incremental Boy Scout refactoring works better.
  - _Rationale ID_: Menuntut penghentian fitur enam bulan menjauhkan pimpinan bisnis; perbaikan bertahap lebih efektif.
- [   ] `opt_1`: **EN:** Tell executives that Scrum forbids measuring feature delivery speed altogether. | **ID:** Beri tahu eksekutif bahwa Scrum melarang pengukuran kecepatan pengiriman fitur sama sekali.
  - _Rationale EN_: EBM explicitly measures Time-to-Market; the issue is sustainable responsiveness.
  - _Rationale ID_: EBM justru mengukur Time-to-Market; persoalannya adalah responsivitas berkelanjutan.
- [   ] `opt_2`: **EN:** Replace all senior engineers with lower-cost contractors to offset slower build times. | **ID:** Ganti seluruh insinyur senior dengan kontraktor berbiaya rendah untuk menutup lambatnya waktu build.
  - _Rationale EN_: Replacing knowledgeable engineers worsens architectural decay.
  - _Rationale ID_: Mengganti insinyur yang paham sistem justru memperburuk kerusakan arsitektur.
- [KEY] `opt_3`: **EN:** Show how falling Ability-to-Innovate stretches Time-to-Market and risks Current Value. | **ID:** Tunjukkan turunnya Ability-to-Innovate memperpanjang Time-to-Market dan mengancam Current Value.
  - _Rationale EN_: Correct: Linking technical drag to Time-to-Market and business responsiveness frames refactoring as an economic necessity.
  - _Rationale ID_: Benar: Mengaitkan beban teknis dengan Time-to-Market dan responsivitas bisnis membingkai refactoring sebagai kebutuhan ekonomi.

- **Explanation (EN)**: Connecting technical debt to EBM’s Ability-to-Innovate and Time-to-Market turns "clean code" from an engineering preference into a clear business-risk conversation.
- **Explanation (ID)**: Menghubungkan utang teknis dengan Ability-to-Innovate dan Time-to-Market mengubah isu "kode bersih" menjadi diskusi risiko bisnis yang jelas bagi pimpinan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0044 — value_delivery | L2 (Apply / quantitative)

- **EN Stem**: Out of 400 total engineering hours in a Sprint, a Scrum Team spends 140 hours fixing production defects and 100 hours patching legacy dependencies, leaving the rest for new product capabilities. Under EBM’s Ability-to-Innovate, what is the team’s Innovation Rate?
- **ID Stem**: Dari total 400 jam rekayasa dalam satu Sprint, Tim Scrum menghabiskan 140 jam memperbaiki cacat produksi dan 100 jam menambal dependensi lama, sedangkan sisanya untuk kapabilitas produk baru. Menurut Ability-to-Innovate EBM, berapakah Innovation Rate tim tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Ability-to-Innovate (A2I) — Innovation Rate | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 40.0% | **ID:** 40,0%
  - _Rationale EN_: Correct: (400 − 240) / 400 = 160 / 400 = 40.0%.
  - _Rationale ID_: Benar: (400 − 240) / 400 = 160 / 400 = 40,0%.
- [   ] `opt_1`: **EN:** 60.0% | **ID:** 60,0%
  - _Rationale EN_: 60.0% (240 / 400) is the maintenance/defect drag percentage, the inverse of Innovation Rate.
  - _Rationale ID_: 60,0% (240 / 400) adalah persentase beban pemeliharaan dan cacat, kebalikan dari Innovation Rate.
- [   ] `opt_2`: **EN:** 65.0% | **ID:** 65,0%
  - _Rationale EN_: 65.0% omits the 100 hours of legacy patching ((400 − 140) / 400).
  - _Rationale ID_: 65,0% melupakan 100 jam penambalan dependensi lama ((400 − 140) / 400).
- [   ] `opt_3`: **EN:** 35.0% | **ID:** 35,0%
  - _Rationale EN_: 35.0% (140 / 400) is the production defect share alone.
  - _Rationale ID_: 35,0% (140 / 400) hanyalah porsi perbaikan cacat produksi semata.

- **Explanation (EN)**: Tracking Innovation Rate (40.0% vs 60.0% maintenance drag) makes technical sustainability visible to executives and justifies investing in quality automation.
- **Explanation (ID)**: Melacak Innovation Rate (40,0% berbanding 60,0% beban pemeliharaan) menyingkap urgensi keberlanjutan teknis kepada eksekutif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0045 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: Five teams in a Nexus each draft impressive-sounding local Sprint Goals, yet at Nexus Sprint Review their pieces fail to connect into any end-to-end user capability. What Nexus planning step was neglected?
- **ID Stem**: Lima tim dalam sebuah Nexus masing-masing menyusun Sprint Goal lokal yang terdengar hebat, namun saat Nexus Sprint Review bagian-bagian mereka gagal terhubung menjadi kapabilitas pengguna ujung-ke-ujung. Langkah perencanaan Nexus apa yang terlewat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-NEXUS-2021` — The Nexus Guide: The Definitive Guide to Scaling Scrum with Nexus (Section: Nexus Artifacts — Nexus Sprint Backlog | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Holding Nexus Sprint Review only once per quarter so teams have time to connect pieces later. | **ID:** Menggelar Nexus Sprint Review hanya sekali per kuartal agar tim punya waktu menyambungkan bagian nanti.
  - _Rationale EN_: Quarterly reviews delay integration discovery and violate Scrum’s Sprint cadence.
  - _Rationale ID_: Tinjauan kuartalan menunda temuan integrasi dan melanggar ritme Sprint Scrum.
- [KEY] `opt_1`: **EN:** Define one shared Nexus Sprint Goal so every team’s goal supports an integrated outcome. | **ID:** Tetapkan satu Nexus Sprint Goal bersama agar sasaran tiap tim mendukung hasil terpadu.
  - _Rationale EN_: Correct: The Nexus Sprint Goal aligns all teams’ Sprint Goals toward a coherent Integrated Increment.
  - _Rationale ID_: Benar: Nexus Sprint Goal menyelaraskan Sprint Goal seluruh tim menuju Integrated Increment yang koheren.
- [   ] `opt_2`: **EN:** Letting each team pick items from five separate Product Goals every Sprint. | **ID:** Membiarkan tiap tim memilih item dari lima Product Goal terpisah setiap Sprint.
  - _Rationale EN_: A Nexus shares one Product Goal and one Product Backlog.
  - _Rationale ID_: Satu Nexus berbagi satu Product Goal dan satu Product Backlog.
- [   ] `opt_3`: **EN:** Assigning a central PMO director to write every team’s daily task list. | **ID:** Menugaskan direktur PMO pusat untuk menulis daftar tugas harian setiap tim.
  - _Rationale EN_: Centralized task assignment violates team self-management.
  - _Rationale ID_: Penugasan tugas terpusat melanggar pengelolaan mandiri tim.

- **Explanation (EN)**: Per The Nexus Guide, the Nexus Sprint Goal is the sum of all work and Sprint Goals of the Scrum Teams within the Nexus, ensuring an Integrated Increment delivers real end-to-end value.
- **Explanation (ID)**: Menurut The Nexus Guide, Nexus Sprint Goal memadukan seluruh sasaran Tim Scrum dalam Nexus agar Integrated Increment menghasilkan nilai ujung-ke-ujung.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0046 — value_delivery | L3 (Analyze / situational_judgment)

- **EN Stem**: Stakeholders discovered that tagging any Jira ticket "Expedite" lets it bypass your Scrum Team’s WIP limits, so 60% of incoming work now carries Expedite tags and Standard Sprint work never finishes. How should you coach the team and PO to fix this?
- **ID Stem**: Para pemohon menemukan bahwa menandai tiket Jira sebagai "Expedite" membuatnya melewati batas WIP Tim Scrum Anda, sehingga 60% pekerjaan masuk kini berlabel Expedite dan pekerjaan Sprint Standar tak pernah tuntas. Bagaimana Anda melatih tim dan PO membenahinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-KANBAN-2021` — The Kanban Guide for Scrum Teams (Section: Kanban Practices — Defining and Visualizing Workflow | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Create a new "Super-Expedite" lane above Expedite for truly urgent executive tickets. | **ID:** Buat jalur baru "Super-Expedite" di atas Expedite untuk tiket eksekutif yang benar-benar mendesak.
  - _Rationale EN_: Adding higher priority tiers repeats the exact same inflation cycle.
  - _Rationale ID_: Menambah tingkat prioritas lebih tinggi hanya mengulang siklus inflasi label yang sama.
- [   ] `opt_1`: **EN:** Stop tracking Expedite tickets in Cycle Time metrics so Standard metrics look predictable. | **ID:** Berhenti mencatat tiket Expedite dalam metrik Cycle Time agar metrik jalur Standar tampak stabil.
  - _Rationale EN_: Hiding Expedite disruption corrupts empirical transparency.
  - _Rationale ID_: Menyembunyikan gangguan Expedite merusak transparansi empiris.
- [KEY] `opt_2`: **EN:** Define strict Expedite criteria, cap Expedite WIP at one, and surface the delay cost. | **ID:** Tetapkan kriteria ketat Expedite, batasi WIP Expedite satu, dan tampilkan biaya tundanya.
  - _Rationale EN_: Correct: Explicit Definition of Workflow policies and strict Expedite caps stop queue-jumping abuse.
  - _Rationale ID_: Benar: Kebijakan Definition of Workflow eksplisit dan batas ketat Expedite menghentikan penyalahgunaan antrean.
- [   ] `opt_3`: **EN:** Remove all WIP limits from the Standard lane too so Standard tickets compete equally with Expedites. | **ID:** Hapus seluruh batas WIP pada jalur Standar juga agar tiket Standar bersaing setara dengan Expedite.
  - _Rationale EN_: Removing WIP limits altogether collapses the pull system into chaos.
  - _Rationale ID_: Menghapus semua batas WIP meruntuhkan sistem tarik menjadi kekacauan.

- **Explanation (EN)**: Effective Kanban-in-Scrum governance requires explicit Definition of Workflow policies for urgency classes—capping Expedite WIP tightly so emergencies remain rare exceptions.
- **Explanation (ID)**: Tata kelola Kanban dalam Scrum yang efektif menuntut kebijakan Definition of Workflow eksplisit—membatasi ketat WIP Expedite agar jalur darurat tetap menjadi pengecualian langka.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0047 — value_delivery | L5 (Synthesize / short_case)

- **EN Stem**: Your Scrum Team delivers Done Increments every two weeks, yet customers wait over six months for new capabilities because ideas sit four months in pre-Sprint business-case approvals and two months in post-Sprint marketing readiness. Where should you focus organizational coaching?
- **ID Stem**: Tim Scrum Anda mengirim Increment Done tiap dua minggu, namun pelanggan menunggu lebih dari enam bulan karena ide mengendap empat bulan di persetujuan kasus bisnis pra-Sprint dan dua bulan di kesiapan pemasaran pasca-Sprint. Di mana Anda memfokuskan pembimbingan organisasi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Time-to-Market (T2M) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Push Developers to cut Sprint length from two weeks to three days while leaving six-month queues untouched. | **ID:** Dorong Developers memangkas panjang Sprint dari dua minggu menjadi tiga hari sambil membiarkan antrean enam bulan tetap ada.
  - _Rationale EN_: Shrinking a two-week coding step inside a 26-week queue barely improves customer Time-to-Market.
  - _Rationale ID_: Memperkecil tahap pengodean dua minggu di dalam antrean 26 minggu nyaris tidak berdampak pada pelanggan.
- [   ] `opt_1`: **EN:** Declare that pre-Sprint approvals and post-Sprint launches lie outside Scrum’s concern. | **ID:** Nyatakan bahwa persetujuan pra-Sprint dan peluncuran pasca-Sprint berada di luar urusan Scrum.
  - _Rationale EN_: The Scrum Master serves the whole organization in improving effectiveness and value delivery.
  - _Rationale ID_: Scrum Master melayani seluruh organisasi dalam meningkatkan efektivitas dan pengiriman nilai.
- [   ] `opt_2`: **EN:** Have Developers build unapproved features secretly in advance while waiting for business-case sign-off. | **ID:** Minta Developers membangun fitur tanpa persetujuan diam-diam sambil menunggu tanda tangan kasus bisnis.
  - _Rationale EN_: Building unvalidated speculative work wastes capacity if approvals change direction.
  - _Rationale ID_: Membangun pekerjaan spekulatif tanpa validasi membuang kapasitas jika arah berubah.
- [KEY] `opt_3`: **EN:** Map full concept-to-customer Time-to-Market and engage legal and marketing to cut queues. | **ID:** Petakan Time-to-Market konsep-ke-pelanggan dan libatkan hukum serta pemasaran memangkas antrean.
  - _Rationale EN_: Correct: True agility requires optimizing end-to-end Time-to-Market, not just the engineering Sprint slice.
  - _Rationale ID_: Benar: Ketangkasan sejati menuntut optimalisasi Time-to-Market menyeluruh, bukan hanya irisan Sprint rekayasa.

- **Explanation (EN)**: In EBM, Time-to-Market spans from idea to realized customer value. Master Scrum Masters coach upstream governance and downstream launch partners to eliminate multi-month queues.
- **Explanation (ID)**: Dalam EBM, Time-to-Market membentang dari ide hingga nilai yang dirasakan pelanggan. Scrum Master tingkat lanjut membimbing fungsi hulu dan hilir memangkas antrean berbulan-bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0048 — value_delivery | L4 (Evaluate / analytical)

- **EN Stem**: An enterprise treats every digital initiative as a temporary six-month "project," disbanding the Scrum Team at launch and tossing the code to a skeleton maintenance desk. Defect rates spike and enhancements stall. How do you explain the value loss?
- **ID Stem**: Sebuah perusahaan memperlakukan tiap inisiatif digital sebagai "proyek" sementara enam bulan, membubarkan Tim Scrum saat rilis lalu melempar kode ke meja pemeliharaan terbatas. Tingkat cacat melonjak dan pengembangan mandek. Bagaimana Anda menjelaskan kerugian nilainya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Artifact: Product Backlog — Commitment: Product Goal | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Disbanding teams severs ownership; persistent product teams compound value over time. | **ID:** Pembubaran tim memutus kepemilikan; tim produk jangka panjang melipatgandakan nilai.
  - _Rationale EN_: Correct: Persistent product teams continuously inspect market outcomes, retire debt, and evolve the Product Goal.
  - _Rationale ID_: Benar: Tim produk jangka panjang terus menginspeksi hasil pasar, melunasi utang teknis, dan mengembangkan Product Goal.
- [   ] `opt_1`: **EN:** The problem is simply that six-month projects should be shortened to three-month temporary projects. | **ID:** Masalahnya hanyalah proyek enam bulan perlu dipersingkat menjadi proyek sementara tiga bulan.
  - _Rationale EN_: Shorter temporary projects still disband ownership at launch and leave orphaned products.
  - _Rationale ID_: Proyek sementara yang lebih singkat tetap membubarkan kepemilikan saat rilis.
- [   ] `opt_2`: **EN:** Maintenance desks only fail because they do not use Kanban story-point burndowns. | **ID:** Meja pemeliharaan hanya gagal karena tidak memakai grafik burndown story point Kanban.
  - _Rationale EN_: Loss of context and ownership—not chart choice—drives post-handoff decay.
  - _Rationale ID_: Hilangnya konteks dan kepemilikan—bukan pilihan grafik—yang memicu kerusakan pasca-serah terima.
- [   ] `opt_3`: **EN:** Scrum Teams are designed strictly for temporary projects and must disband once a Product Goal finishes. | **ID:** Tim Scrum memang dirancang khusus untuk proyek sementara dan wajib bubar setelah satu Product Goal selesai.
  - _Rationale EN_: Products evolve across successive Product Goals; Scrum Teams are built for ongoing product stewardship.
  - _Rationale ID_: Produk terus berkembang melampaui beberapa Product Goal; Tim Scrum dibangun untuk pengelolaan produk berkelanjutan.

- **Explanation (EN)**: Moving from project-to-product aligns funding and team persistence with the entire product lifecycle, protecting Current Value and Ability-to-Innovate long after initial launch.
- **Explanation (ID)**: Beralih dari proyek ke produk menyelaraskan pendanaan dan ketahanan tim dengan seluruh siklus hidup produk, menjaga Current Value dan Ability-to-Innovate.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0049 — value_delivery | L4 (Evaluate / situational_judgment)

- **EN Stem**: After spending $1.0M of a $1.5M budget on a B2B portal, pilot data shows 3% user adoption and competing platforms already own the niche. The sponsor insists on spending the final $500k "so the million isn’t wasted." How do you coach the sponsor and Product Owner?
- **ID Stem**: Setelah menghabiskan $1,0 juta dari anggaran $1,5 juta pada portal B2B, data uji coba menunjukkan adopsi pengguna 3% dan pesaing sudah menguasai ceruk tersebut. Sponsor bersikeras menghabiskan $500 ribu terakhir "agar satu juta tadi tidak terbuang." Bagaimana Anda melatih sponsor dan Product Owner?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Experimenting to Improve | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Double the marketing budget on top of the $500k before running any customer discovery interviews. | **ID:** Gandakan anggaran pemasaran di atas $500 ribu sebelum menjalankan wawancara penemuan pelanggan.
  - _Rationale EN_: Pouring marketing spend onto an unvalidated 3%-adoption product compounds losses.
  - _Rationale ID_: Menambah anggaran pemasaran pada produk adopsi 3% tanpa validasi memperbesar kerugian.
- [KEY] `opt_1`: **EN:** Frame the remaining $500k as a fresh bet judged on Unrealized Value, not sunk spend. | **ID:** Bingkai sisa $500 ribu sebagai investasi baru berbasis Unrealized Value, bukan biaya hangus.
  - _Rationale EN_: Correct: Saving $500k and redirecting the team to higher-value Product Goals is an empirical triumph, not a failure.
  - _Rationale ID_: Benar: Menyelamatkan $500 ribu dan mengalihkan tim ke Product Goal bernilai lebih tinggi adalah keberhasilan empiris.
- [   ] `opt_2`: **EN:** Finish spending the $500k quietly so nobody has to report a cancelled initiative to the board. | **ID:** Habiskan sisa $500 ribu secara diam-diam agar tidak ada yang perlu melapor pembatalan inisiatif ke dewan.
  - _Rationale EN_: Spending good money after bad to avoid embarrassment destroys organizational value.
  - _Rationale ID_: Membuang dana tambahan demi menghindari rasa malu merusak nilai organisasi.
- [   ] `opt_3`: **EN:** Force internal employees to register on the B2B portal to lift adoption metrics above 50%. | **ID:** Paksa karyawan internal mendaftar di portal B2B agar metrik adopsi naik melampaui 50%.
  - _Rationale EN_: Fabricating internal usage masks market rejection.
  - _Rationale ID_: Memanipulasi pemakaian internal menutupi penolakan pasar.

- **Explanation (EN)**: One of Scrum’s greatest financial benefits is the ability to stop losing investments early. Coaching leaders past sunk-cost bias redirects scarce capacity toward real Unrealized Value.
- **Explanation (ID)**: Salah satu manfaat finansial terbesar Scrum adalah menghentikan investasi merugi lebih dini. Membimbing pimpinan melewati bias sunk-cost mengalihkan kapasitas ke Unrealized Value nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-III-0050 — value_delivery | L2 (Evaluate / conceptual)

- **EN Stem**: An engineering VP asks you how to evaluate whether Scrum Masters across the division are truly succeeding, noting that "everyone holds their Daily Scrums on time." Which set of indicators best reflects Scrum Master effectiveness?
- **ID Stem**: Seorang VP rekayasa bertanya bagaimana menilai apakah para Scrum Master di divisinya benar-benar berhasil, mencatat bahwa "semua tim menggelar Daily Scrum tepat waktu." Rangkaian indikator mana yang paling mencerminkan efektivitas Scrum Master?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Scrum Master | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Total number of story points each Scrum Team commits to during Sprint Planning. | **ID:** Total jumlah story point yang dikomitmenkan tiap Tim Scrum selama Sprint Planning.
  - _Rationale EN_: Story-point commitment volume encourages inflation and says nothing about value or flow.
  - _Rationale ID_: Volume komitmen story point memicu inflasi dan tidak mencerminkan nilai maupun aliran.
- [   ] `opt_1`: **EN:** Number of status slide decks the Scrum Master prepares for weekly executive committees. | **ID:** Jumlah salindia laporan status yang disusun Scrum Master untuk komite eksekutif mingguan.
  - _Rationale EN_: Slide production measures administrative output, not Scrum effectiveness.
  - _Rationale ID_: Pembuatan salindia mengukur keluaran administratif, bukan efektivitas Scrum.
- [KEY] `opt_2`: **EN:** Stronger empiricism, healthier flow (Cycle Time/WIP), self-management, and value outcomes. | **ID:** Empirisme lebih kuat, aliran sehat (Cycle Time/WIP), pengelolaan mandiri, dan hasil nilai.
  - _Rationale EN_: Correct: Scrum Master effectiveness shows up in team health, systemic impediment removal, flow, and EBM value progress.
  - _Rationale ID_: Benar: Efektivitas Scrum Master terlihat pada kesehatan tim, hilangnya hambatan sistemik, kelancaran aliran, dan kemajuan nilai EBM.
- [   ] `opt_3`: **EN:** Strictness of Jira field compliance and exact 15-minute stopwatch adherence during every ceremony. | **ID:** Ketatnya kepatuhan kolom Jira dan ketepatan stopwatch 15 menit pada setiap acara Scrum.
  - _Rationale EN_: Mechanical ritual compliance can coexist with zero value delivery.
  - _Rationale ID_: Kepatuhan ritual mekanis dapat berjalan beriringan dengan pengiriman nilai nol.

- **Explanation (EN)**: Per The Scrum Guide, the Scrum Master is accountable for the Scrum Team’s effectiveness. That effectiveness is visible in empirical adaptation, removed organizational barriers, healthy flow, and sustained value delivery.
- **Explanation (ID)**: Menurut The Scrum Guide, Scrum Master bertanggung jawab atas efektivitas Tim Scrum—yang tampak pada adaptasi empiris, teratasinya hambatan organisasi, aliran sehat, dan pengiriman nilai berkelanjutan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

