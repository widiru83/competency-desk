# SME Offline Review Sheet — PSM-II (v1.0.10)

- **Generated**: `2026-12-23T12:31:43.277Z`
- **Package Version**: `v1.0.10`
- **Package SHA-256**: `464a0c4348e6a1bb76381214f0039535ac58978d0261eef1aa0d5e7efe668a2b`
- **Items Count**: `62`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## PSM2-0001 — empiricism | L3 (Analyze / situational_judgment)

- **EN Stem**: At the end of Sprint 6, Developers have completed coding for a new checkout feature, but automated integration tests and accessibility checks in the Definition of Done (DoD) failed to finish before the Sprint Review. The VP of Marketing insists the Increment be demonstrated as "Done" and shipped tomorrow. What should the Scrum Master do?
- **ID Stem**: Di akhir Sprint 6, Developers menyelesaikan pengkodean fitur checkout baru, namun pengujian integrasi otomatis dan pemeriksaan aksesibilitas dalam Definition of Done (DoD) belum selesai sebelum Sprint Review. VP Pemasaran mendesak agar Inkremen didemokan sebagai "Done" dan dirilis besok. Apa yang sebaiknya dilakukan Scrum Master?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Commitment: Definition of Done | Clause: Commitment: Definition of Done)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Extend Sprint 6 by three extra days so Developers can finish the remaining tests before holding the Sprint Review. | **ID:** Memperpanjang Sprint 6 selama tiga hari tambahan agar Developers dapat menuntaskan sisa pengujian sebelum Sprint Review.
  - _Rationale EN_: Sprints are fixed-length timeboxes and cannot be extended to complete unfinished work.
  - _Rationale ID_: Sprint memiliki batas waktu tetap dan tidak boleh diperpanjang demi menyelesaikan pekerjaan.
- [   ] `opt_1`: **EN:** Accept the feature as Done in Sprint 6 and create a silent follow-up chore outside the Product Backlog for next week. | **ID:** Menerima fitur sebagai Done di Sprint 6 dan membuat tugas perbaikan diam-diam di luar Product Backlog untuk minggu depan.
  - _Rationale EN_: Hidden work outside the Product Backlog violates empirical transparency.
  - _Rationale ID_: Pekerjaan tersembunyi di luar Product Backlog melanggar prinsip transparansi empiris.
- [KEY] `opt_2`: **EN:** Coach the team and VP that undone items cannot be released as an Increment, and review Backlog scope options with the Product Owner. | **ID:** Bimbing tim dan VP bahwa pekerjaan yang belum memenuhi DoD bukan Inkremen siap rilis, lalu tinjau opsi bersama PO.
  - _Rationale EN_: Correct: The DoD defines transparency of the Increment; undone work returns to the Product Backlog.
  - _Rationale ID_: Benar: DoD menjaga transparansi kualitas Inkremen; pekerjaan yang belum selesai kembali ke Product Backlog.
- [   ] `opt_3`: **EN:** Temporarily waive accessibility and integration checks from the DoD for Sprint 6 only so the marketing launch proceeds. | **ID:** Menghapus sementara pemeriksaan aksesibilitas dan integrasi dari DoD khusus Sprint 6 agar peluncuran pemasaran berjalan.
  - _Rationale EN_: Weakening the DoD mid-sprint destroys transparency and embeds hidden technical debt.
  - _Rationale ID_: Melonggarkan DoD di tengah sprint merusak transparansi dan menumpuk utang teknis tersembunyi.

- **Explanation (EN)**: Per Scrum Guide 2020, if a Product Backlog item does not meet the Definition of Done, it cannot be released or even presented at the Sprint Review as an Increment; it returns to the Product Backlog.
- **Explanation (ID)**: Sesuai Scrum Guide 2020, item yang belum memenuhi Definition of Done tidak dapat dirilis atau disajikan sebagai Inkremen dan harus kembali ke Product Backlog.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0002 — empiricism | L4 (Evaluate / situational_judgment)

- **EN Stem**: Over the last four Sprints, stakeholders stopped attending Sprint Reviews because the meetings turned into 45-minute PowerPoint slide presentations followed by formal sign-off requests. How should the Scrum Master coach the Scrum Team to fix this?
- **ID Stem**: Selama empat Sprint terakhir, pemangku kepentingan berhenti menghadiri Sprint Review karena rapat berubah menjadi presentasi PowerPoint 45 menit diikuti permintaan persetujuan formal. Bagaimana Scrum Master melatih Tim Scrum memperbaiki ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Review | Clause: Scrum Events — Sprint Review)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask the Scrum Master to present all completed Jira tickets alone while Developers stay at their desks coding. | **ID:** Meminta Scrum Master mempresentasikan semua tiket Jira sendirian sementara Developers tetap bekerja di meja masing-masing.
  - _Rationale EN_: Removes whole-team accountability and live product demonstration.
  - _Rationale ID_: Menghilangkan keterlibatan seluruh Tim Scrum dan demonstrasi produk nyata.
- [KEY] `opt_1`: **EN:** Refocus Sprint Reviews on live working software exploration, market context updates, and collaborative Product Backlog adaptation. | **ID:** Fokuskan Sprint Review pada uji coba perangkat lunak nyata, pembaruan konteks pasar, dan adaptasi Product Backlog bersama.
  - _Rationale EN_: Correct: Sprint Review is a working collaborative event, not a status slide presentation.
  - _Rationale ID_: Benar: Sprint Review adalah sesi kerja kolaboratif untuk menginspeksi Inkremen nyata, bukan rapat status slide.
- [   ] `opt_2`: **EN:** Make Sprint Review attendance mandatory by escalating absent stakeholders to their department directors. | **ID:** Mewajibkan kehadiran Sprint Review dengan melaporkan pemangku kepentingan yang absen kepada direktur departemennya.
  - _Rationale EN_: Forcing attendance without fixing the event’s value wastes everyone’s time.
  - _Rationale ID_: Memaksa kehadiran tanpa memperbaiki nilai acara tidak menyelesaikan akar masalah.
- [   ] `opt_3`: **EN:** Replace Sprint Review with an automated PDF release summary emailed every two weeks. | **ID:** Mengganti Sprint Review dengan ringkasan rilis PDF otomatis yang dikirim via email setiap dua minggu.
  - _Rationale EN_: Eliminates live inspection and two-way adaptation.
  - _Rationale ID_: Menghilangkan inspeksi langsung dan adaptasi interaktif.

- **Explanation (EN)**: Sprint Review exists to inspect the outcome of the Sprint and determine future adaptations. Collaborating around working software keeps stakeholders engaged and feedback actionable.
- **Explanation (ID)**: Sprint Review bertujuan menginspeksi hasil Sprint dan menentukan adaptasi ke depan melalui kolaborasi aktif bersama pemangku kepentingan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0003 — empiricism | L3 (Analyze / analytical)

- **EN Stem**: A Scrum Team using Kanban practices observes an average Work in Progress (WIP) of 16 Product Backlog items and an average throughput of 4 items per week. Under steady-state conditions (Little’s Law), if the team reduces its WIP limit from 16 to 8 items while maintaining throughput of 4 items/week, what happens to average Cycle Time?
- **ID Stem**: Sebuah Tim Scrum yang menerapkan praktik Kanban mengamati rata-rata Work in Progress (WIP) sebanyak 16 item dan throughput rata-rata 4 item per minggu. Dalam kondisi stabil (Hukum Little), jika tim menurunkan batas WIP dari 16 menjadi 8 item dengan throughput tetap 4 item/minggu, apa yang terjadi pada rata-rata Cycle Time?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Flow Metrics & Little’s Law | Clause: Flow Metrics & Little’s Law)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Average Cycle Time drops cleanly by half from 4 weeks down to 2 weeks. | **ID:** Rata-rata Cycle Time turun dari 4 minggu menjadi 2 minggu.
  - _Rationale EN_: Correct: Cycle Time = WIP / Throughput; 16/4 = 4 weeks -> 8/4 = 2 weeks.
  - _Rationale ID_: Benar: Cycle Time = WIP / Throughput; 16/4 = 4 minggu -> 8/4 = 2 minggu.
- [   ] `opt_1`: **EN:** Average Cycle Time doubles from 4 weeks to 8 weeks. | **ID:** Rata-rata Cycle Time berlipat ganda dari 4 minggu menjadi 8 minggu.
  - _Rationale EN_: Confuses lower WIP with slower flow.
  - _Rationale ID_: Keliru menyamakan pengurangan WIP dengan melambatnya alur.
- [   ] `opt_2`: **EN:** Average Cycle Time stays unchanged at 4 weeks because throughput did not change. | **ID:** Rata-rata Cycle Time tetap 4 minggu karena throughput tidak berubah.
  - _Rationale EN_: Ignores the direct numerator effect of WIP in Little’s Law.
  - _Rationale ID_: Mengabaikan pengaruh langsung pembilang WIP dalam Hukum Little.
- [   ] `opt_3`: **EN:** Throughput automatically drops by 50% to 2 items per week. | **ID:** Throughput otomatis turun 50% menjadi 2 item per minggu.
  - _Rationale EN_: Lowering excessive WIP typically preserves or improves throughput by reducing context switching.
  - _Rationale ID_: Menurunkan WIP berlebih justru menjaga atau meningkatkan throughput karena perpindahan konteks berkurang.

- **Explanation (EN)**: By Little’s Law (Average Cycle Time = Average WIP / Average Throughput), reducing WIP from 16 to 8 at 4 items/week cuts average Cycle Time in half from 4 weeks to 2 weeks.
- **Explanation (ID)**: Berdasarkan Hukum Little (Cycle Time = WIP / Throughput), menurunkan WIP dari 16 menjadi 8 pada throughput 4 item/minggu memangkas rata-rata Cycle Time dari 4 minggu menjadi 2 minggu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0004 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: Halfway through a two-week Sprint, the company acquires a competitor whose platform already satisfies the entire regulatory reporting feature that forms the current Sprint Goal. Who has the authority to cancel the Sprint?
- **ID Stem**: Di tengah Sprint dua mingguan, perusahaan mengakuisisi kompetitor yang platformnya sudah memenuhi seluruh fitur pelaporan regulasi yang menjadi Sprint Goal saat ini. Siapa yang berwenang membatalkan Sprint tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — The Sprint | Clause: Scrum Events — The Sprint)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Scrum Master, after confirming consensus in the Daily Scrum. | **ID:** Scrum Master, setelah memastikan konsensus pada Daily Scrum.
  - _Rationale EN_: The Scrum Master advises but has no authority to cancel a Sprint.
  - _Rationale ID_: Scrum Master berperan memberi saran, bukan membatalkan Sprint.
- [   ] `opt_1`: **EN:** The Developers, whenever external dependencies block more than half of the Sprint Backlog. | **ID:** Developers, kapan pun ketergantungan eksternal memblokir lebih dari separuh Sprint Backlog.
  - _Rationale EN_: Developers negotiate Sprint Backlog scope with the PO, but cannot unilaterally cancel the Sprint.
  - _Rationale ID_: Developers berunding dengan PO soal lingkup, namun tidak berwenang membatalkan Sprint.
- [   ] `opt_2`: **EN:** The Engineering VP, because corporate M&A events override Product Owner authority. | **ID:** VP Engineering, karena peristiwa akuisisi perusahaan melampaui kewenangan Product Owner.
  - _Rationale EN_: Management can influence the PO, but in Scrum only the Product Owner executes cancellation.
  - _Rationale ID_: Manajemen dapat memberi masukan, tetapi dalam Scrum hanya Product Owner yang memutuskan pembatalan.
- [KEY] `opt_3`: **EN:** Only the Product Owner, because the Sprint Goal has become obsolete. | **ID:** Hanya Product Owner, karena Sprint Goal telah menjadi usang (obsolete).
  - _Rationale EN_: Correct: Scrum Guide explicitly grants Sprint cancellation authority solely to the Product Owner.
  - _Rationale ID_: Benar: Scrum Guide secara eksplisit menetapkan hanya Product Owner yang berwenang membatalkan Sprint.

- **Explanation (EN)**: Per Scrum Guide 2020, a Sprint could be cancelled if the Sprint Goal becomes obsolete, and ONLY the Product Owner has the authority to cancel the Sprint.
- **Explanation (ID)**: Menurut Scrum Guide 2020, Sprint hanya dapat dibatalkan jika Sprint Goal menjadi usang, dan hanya Product Owner yang berwenang membatalkannya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0005 — empiricism | L3 (Analyze / situational_judgment)

- **EN Stem**: On Day 6 of a 10-day Sprint, Developers discover a legacy database index issue that doubles effort on one Sprint Backlog item. The Sprint Goal can still be achieved if two lower-priority items are deferred. What should happen?
- **ID Stem**: Pada Hari ke-6 dari Sprint 10 hari, Developers menemukan masalah indeks basis data lama yang menggandakan usaha satu item Sprint Backlog. Sprint Goal tetap dapat tercapai jika dua item prioritas rendah ditunda. Apa yang sebaiknya terjadi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint & Sprint Backlog | Clause: Scrum Events — Sprint & Sprint Backlog)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Scrum Master cancels the Sprint immediately because the initial Sprint Backlog forecast changed. | **ID:** Scrum Master segera membatalkan Sprint karena prakiraan Sprint Backlog awal berubah.
  - _Rationale EN_: Forecast changes do not invalidate the Sprint Goal, nor can the Scrum Master cancel Sprints.
  - _Rationale ID_: Perubahan prakiraan tidak membatalkan Sprint Goal dan Scrum Master tidak berwenang membatalkan Sprint.
- [   ] `opt_1`: **EN:** Developers skip unit tests on the database module so every original Sprint Backlog item fits inside 10 days. | **ID:** Developers melewatkan unit test pada modul basis data agar seluruh item awal tetap muat dalam 10 hari.
  - _Rationale EN_: Quality must not be reduced to preserve initial scope estimates.
  - _Rationale ID_: Kualitas tidak boleh dikorbankan demi mengejar estimasi lingkup awal.
- [KEY] `opt_2`: **EN:** Developers collaborate with the Product Owner to negotiate Sprint Backlog scope while keeping the Sprint Goal intact. | **ID:** Developers berkolaborasi dengan Product Owner menegosiasikan cakupan Sprint Backlog sambil menjaga keutuhan Sprint Goal.
  - _Rationale EN_: Correct: Scope may be renegotiated with the PO as more is learned, without endangering the Sprint Goal.
  - _Rationale ID_: Benar: Lingkup Sprint Backlog dapat dinegosiasikan dengan PO saat pemahaman bertambah tanpa mengorbankan Sprint Goal.
- [   ] `opt_3`: **EN:** Developers silently drop the two lower-priority items at Sprint Review without telling the Product Owner earlier. | **ID:** Developers diam-diam menghapus dua item prioritas rendah saat Sprint Review tanpa memberi tahu Product Owner sebelumnya.
  - _Rationale EN_: Withholding scope trade-offs destroys transparency and PO collaboration.
  - _Rationale ID_: Menyembunyikan penyesuaian lingkup hingga akhir Sprint merusak transparansi dan kolaborasi.

- **Explanation (EN)**: The Sprint Goal is the single objective and commitment for the Sprint, whereas the Sprint Backlog is an emergent plan whose scope can be clarified and renegotiated with the Product Owner.
- **Explanation (ID)**: Sprint Goal adalah komitmen tujuan tunggal Sprint, sedangkan Sprint Backlog adalah rencana adaptif yang lingkupnya dapat dinegosiasikan bersama Product Owner.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0006 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: An Engineering Manager attends the Daily Scrum and assigns specific Jira tickets to individual Developers based on last month’s performance metrics. Developers wait passively each morning for assignments. How should the Scrum Master respond?
- **ID Stem**: Seorang Manajer Engineering menghadiri Daily Scrum dan membagikan tiket Jira spesifik ke masing-masing Developer berdasarkan metrik bulan lalu. Para Developer menunggu pasif tiap pagi. Bagaimana Scrum Master harus merespons?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Developers Accountability | Clause: Scrum Team — Developers Accountability)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Accept the manager’s ticket assignments because line managers hold formal HR authority over Developers. | **ID:** Menerima pembagian tiket manajer tersebut karena manajer lini memegang wewenang HR formal atas Developers.
  - _Rationale EN_: In Scrum, line managers support capability growth rather than micromanaging Sprint Backlog execution.
  - _Rationale ID_: Dalam Scrum, manajer lini mendukung pengembangan kapabilitas, bukan mengatur tugas harian Sprint.
- [KEY] `opt_1`: **EN:** Explain Scrum self-management to the Engineering Manager and coach Developers to plan and pull their own daily tasks. | **ID:** Jelaskan pengelolaan mandiri Scrum kepada Manajer Engineering dan latih Developers merencanakan serta mengambil tugas harian.
  - _Rationale EN_: Correct: Addresses organizational interference at the source while empowering Developers.
  - _Rationale ID_: Benar: Menangani campur tangan struktural langsung ke manajer sekaligus memberdayakan Developers.
- [   ] `opt_2`: **EN:** Ask the Engineering Manager to send assignments to the Scrum Master instead, who will redistribute them at Daily Scrum. | **ID:** Meminta Manajer Engineering mengirim daftar pembagian ke Scrum Master untuk dibagikan ulang saat Daily Scrum.
  - _Rationale EN_: Simply shifts command-and-control from the manager to the Scrum Master.
  - _Rationale ID_: Hanya memindahkan pola komando dari manajer ke Scrum Master tanpa membangun swakelola.
- [   ] `opt_3`: **EN:** Ban the Engineering Manager from attending Sprint Reviews and product demos across the department. | **ID:** Melarang Manajer Engineering menghadiri Sprint Review dan demo produk di seluruh departemen.
  - _Rationale EN_: Daily Scrum is for Developers, whereas Sprint Review welcomes stakeholders including managers.
  - _Rationale ID_: Daily Scrum khusus untuk Developers, namun Sprint Review justru terbuka bagi pemangku kepentingan.

- **Explanation (EN)**: Scrum Teams are self-managing—Developers internally decide who does what, when, and how. The Scrum Master coaches the organization to respect those accountability boundaries.
- **Explanation (ID)**: Tim Scrum bersifat self-managing; Developers menentukan sendiri pembagian dan cara kerja, sementara Scrum Master melatih organisasi menghormati batas peran tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0007 — accountabilities | L3 (Analyze / situational_judgment)

- **EN Stem**: Three regional directors each maintain separate priority spreadsheets and directly reorder items in the shared Product Backlog before every Sprint Planning, leaving the Product Owner acting merely as a scribe. What should the Scrum Master do?
- **ID Stem**: Tiga direktur regional masing-masing menyimpan spreadsheet prioritas berbeda dan langsung mengubah urutan item di Product Backlog bersama sebelum Sprint Planning, membuat Product Owner sekadar menjadi pencatat. Apa yang harus dilakukan Scrum Master?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: Scrum Team — Product Owner)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Reinforce single Product Owner backlog ordering informed by director reviews. | **ID:** Tegaskan satu Product Owner pengurut backlog dengan masukan direktur saat tinjauan.
  - _Rationale EN_: Correct: Restores clear single-person Product Owner accountability while preserving stakeholder input.
  - _Rationale ID_: Benar: Memulihkan akuntabilitas tunggal Product Owner tanpa menutup saluran masukan direktur.
- [   ] `opt_1`: **EN:** Create three separate Product Backlogs for the single product—one per regional director—so none overlap. | **ID:** Membuat tiga Product Backlog terpisah untuk satu produk yang sama—satu per direktur—agar tidak saling menimpa.
  - _Rationale EN_: One product must have exactly one Product Backlog to avoid conflicting priorities.
  - _Rationale ID_: Satu produk wajib memiliki tepat satu Product Backlog agar prioritas terpadu.
- [   ] `opt_2`: **EN:** Have the Scrum Master take over final Product Backlog ordering so directors stop arguing. | **ID:** Mengambil alih pengurutan akhir Product Backlog oleh Scrum Master agar para direktur berhenti berselisih.
  - _Rationale EN_: The Scrum Master never owns Product Backlog ordering.
  - _Rationale ID_: Scrum Master tidak pernah memegang kepemilikan urutan Product Backlog.
- [   ] `opt_3`: **EN:** Rotate Sprint commitments equally (one-third per director) regardless of product value. | **ID:** Membagi komitmen Sprint sama rata sepertiga untuk tiap direktur tanpa mempertimbangkan nilai produk.
  - _Rationale EN_: Political quota splitting destroys value maximization.
  - _Rationale ID_: Pembagian kuota politis merusak optimalisasi nilai produk.

- **Explanation (EN)**: Per Scrum Guide 2020, the Product Owner is one person, not a committee. Others must influence the Product Owner rather than directly editing backlog priorities.
- **Explanation (ID)**: Sesuai Scrum Guide 2020, Product Owner adalah satu individu akuntabel, bukan komite; pemangku kepentingan menyalurkan masukan melalui Product Owner.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0008 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Two Scrum Teams working on the same product blame each other every week when shared integration tests fail. Both teams ask the Scrum Master to decide whose code is at fault. Which response best fits the Scrum Master accountability?
- **ID Stem**: Dua Tim Scrum pada produk yang sama saling menyalahkan setiap minggu saat tes integrasi bersama gagal. Kedua tim meminta Scrum Master memutuskan kode siapa yang salah. Respons mana yang paling sesuai dengan akuntabilitas Scrum Master?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Multi-Team Scrum & Shared Definition of Done | Clause: Multi-Team Scrum & Shared Definition of Done)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Audit git commits personally and announce which team caused each broken build. | **ID:** Mengaudit commit git secara pribadi dan mengumumkan tim mana yang merusak build setiap minggu.
  - _Rationale EN_: Acting as technical blame arbiter undermines team ownership.
  - _Rationale ID_: Bertindak sebagai penentu kesalahan teknis merusak rasa memiliki tim.
- [   ] `opt_1`: **EN:** Allow each team to maintain separate integration branches merged only once per quarter. | **ID:** Membiarkan tiap tim memakai cabang integrasi terpisah yang hanya digabung sekali tiap kuartal.
  - _Rationale EN_: Delayed integration magnifies merge conflicts and hides defects.
  - _Rationale ID_: Menunda integrasi memperbesar konflik penggabungan kode dan menyembunyikan cacat.
- [   ] `opt_2`: **EN:** Request management to split the product into two unrelated products with independent releases. | **ID:** Meminta manajemen memecah produk menjadi dua produk terpisah dengan rilis independen.
  - _Rationale EN_: Artificial product splitting introduces organizational friction without fixing integration.
  - _Rationale ID_: Pemecahan produk secara artifisial menambah gesekan organisasi tanpa memperbaiki integrasi.
- [KEY] `opt_3`: **EN:** Facilitate a joint technical session for both teams to inspect integration failures and strengthen their shared Definition of Done. | **ID:** Fasilitasi sesi teknis bersama agar kedua tim menginspeksi kegagalan integrasi dan memperkuat Definition of Done bersama.
  - _Rationale EN_: Correct: Empowers both teams to own cross-team quality rather than acting as a judge.
  - _Rationale ID_: Benar: Memberdayakan kedua tim memiliki kualitas integrasi bersama daripada menjadi hakim.

- **Explanation (EN)**: In multi-team Scrum (including Nexus), teams sharing a product must share a unified Definition of Done and collaborate directly to integrate cleanly every Sprint.
- **Explanation (ID)**: Dalam Scrum multi-tim, tim-tim pada satu produk wajib berbagi Definition of Done terpadu dan berkolaborasi langsung menjaga integrasi setiap Sprint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0009 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: A Product Owner asks Developers to write detailed acceptance test scenarios and technical breakdown notes directly on Product Backlog items during refinement, while the Product Owner retains final priority and Product Goal alignment. Is this acceptable in Scrum?
- **ID Stem**: Seorang Product Owner meminta Developers menulis langsung skenario uji penerimaan rinci dan catatan teknis pada item Product Backlog saat refinement, sementara Product Owner tetap memegang urutan prioritas dan keselarasan Product Goal. Apakah ini diperbolehkan dalam Scrum?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: Scrum Team — Product Owner)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Only if the Scrum Master co-signs every backlog item written by Developers. | **ID:** Hanya jika Scrum Master menandatangani bersama setiap item backlog yang ditulis Developers.
  - _Rationale EN_: The Scrum Master does not sign off on Product Backlog items.
  - _Rationale ID_: Scrum Master tidak melakukan persetujuan atas isi Product Backlog.
- [   ] `opt_1`: **EN:** No—delegating item drafting automatically transfers Product Owner accountability to the Developers. | **ID:** Tidak—mendelegasikan penulisan item otomatis memindahkan akuntabilitas Product Owner ke Developers.
  - _Rationale EN_: Accountability cannot be delegated away even when tasks are shared.
  - _Rationale ID_: Akuntabilitas tidak pernah berpindah meskipun pengerjaan teknis dibantu pihak lain.
- [KEY] `opt_2`: **EN:** Yes—the PO may delegate backlog writing while retaining accountability. | **ID:** Ya—PO boleh mendelegasikan penulisan backlog dengan akuntabilitas tetap pada PO.
  - _Rationale EN_: Correct: Scrum Guide explicitly permits delegation of Product Backlog tasks while retaining accountability.
  - _Rationale ID_: Benar: Scrum Guide secara eksplisit mengizinkan pendelegasian tugas dengan akuntabilitas tetap pada PO.
- [   ] `opt_3`: **EN:** No—Scrum prohibits Developers from editing any text inside Product Backlog items. | **ID:** Tidak—Scrum melarang Developers menyunting teks apa pun di dalam item Product Backlog.
  - _Rationale EN_: Developers routinely collaborate on sizing, slicing, and clarifying backlog items.
  - _Rationale ID_: Developers memang berkolaborasi dalam memecah, mengestimasi, dan memperjelas backlog.

- **Explanation (EN)**: Per Scrum Guide 2020: "The Product Owner may do the above work or may delegate the responsibility to others. Regardless, the Product Owner remains accountable."
- **Explanation (ID)**: Scrum Guide 2020 menyatakan bahwa Product Owner dapat mengerjakan sendiri atau mendelegasikan tugasnya, namun tetap memegang akuntabilitas penuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0010 — accountabilities | L3 (Analyze / situational_judgment)

- **EN Stem**: Finance refuses to fund a Scrum Team beyond Q1 unless the team commits upfront to an exact 18-month feature list and fixed delivery dates for every module. How can the Scrum Master best serve the organization?
- **ID Stem**: Divisi Keuangan menolak mendanai Tim Scrum melampaui Q1 kecuali tim berkomitmen di awal pada daftar fitur 18 bulan yang kaku beserta tanggal rilis tetap untuk tiap modul. Bagaimana Scrum Master paling tepat melayani organisasi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Master Service to the Organization | Clause: Scrum Master Service to the Organization)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch the Scrum Team back to traditional waterfall phases permanently. | **ID:** Mengembalikan Tim Scrum ke fase waterfall tradisional secara permanen.
  - _Rationale EN_: Abandons empirical adaptability needed in complex product work.
  - _Rationale ID_: Mengorbankan kemampuan adaptif empiris yang dibutuhkan pada pekerjaan kompleks.
- [KEY] `opt_1`: **EN:** Co-design empirical quarterly outcome checkpoints with Finance using EBM. | **ID:** Rancang titik kendali pendanaan empiris per kuartal bersama Keuangan memakai EBM.
  - _Rationale EN_: Correct: Helps remove organizational friction against empiricism while respecting financial governance.
  - _Rationale ID_: Benar: Menyelaraskan tata kelola keuangan dengan empirisme melalui evaluasi nilai berkala.
- [   ] `opt_2`: **EN:** Have the Product Owner submit an 18-month deterministic scope schedule to clear Finance capex gates, revising dates later. | **ID:** Meminta Product Owner menyusun jadwal fitur deterministik 18 bulan agar lolos gerbang capex Keuangan lalu menyesuaikan kemudian.
  - _Rationale EN_: Treating a speculative backlog as a deterministic commitment undermines empirical transparency with Finance.
  - _Rationale ID_: Menjadikan backlog spekulatif sebagai komitmen jadwal pasti merusak transparansi empiris dengan pihak Keuangan.
- [   ] `opt_3`: **EN:** Tell Finance that Scrum teams operate without budgets or financial accountability. | **ID:** Menyampaikan kepada Keuangan bahwa tim Scrum bekerja tanpa anggaran maupun akuntabilitas finansial.
  - _Rationale EN_: Scrum welcomes financial discipline through empirical value delivery, not budget anarchy.
  - _Rationale ID_: Scrum tetap menghargai akuntabilitas finansial melalui pencapaian nilai terukur.

- **Explanation (EN)**: The Scrum Master serves the organization by helping stakeholders understand empirical approaches for complex work—replacing rigid predictive output locks with frequent value-based funding checkpoints.
- **Explanation (ID)**: Scrum Master membantu organisasi memahami pendekatan empiris dengan mengganti penguncian fitur jangka panjang menjadi evaluasi pendanaan berbasis nilai berkala.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0011 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: A Scrum Team delivers new releases quickly, yet Developers spend 55% of every Sprint patching brittle legacy code and resolving merge conflicts across six stalled initiatives. Which EBM Key Value Area (KVA) directly highlights this constraint?
- **ID Stem**: Sebuah Tim Scrum merilis pembaruan dengan cepat, tetapi Developers menghabiskan 55% waktu tiap Sprint menambal kode warisan yang rapuh dan mengurai konflik penggabungan di enam inisiatif tertunda. Key Value Area (KVA) EBM mana yang secara langsung menyoroti kendala ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Key Value Areas — Ability to Innovate | Clause: Key Value Areas — Ability to Innovate)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Ability to Innovate (A2I), which highlights how technical debt and impediments restrict value creation. | **ID:** Ability to Innovate (A2I), yang menyoroti bagaimana utang teknis dan hambatan membatasi penciptaan nilai.
  - _Rationale EN_: Correct: Technical debt, defect ratio, and context switching directly impair Ability to Innovate.
  - _Rationale ID_: Benar: Utang teknis, rasio perbaikan cacat, dan perpindahan konteks langsung menekan Ability to Innovate.
- [   ] `opt_1`: **EN:** Unrealized Value (UV)—measuring potential future market satisfaction gaps. | **ID:** Unrealized Value (UV)—mengukur potensi kesenjangan kepuasan pasar di masa depan.
  - _Rationale EN_: UV captures untapped customer opportunity, not internal engineering drag.
  - _Rationale ID_: UV mengukur peluang pasar yang belum tergarap, bukan hambatan teknis internal.
- [   ] `opt_2`: **EN:** Current Value (CV)—measuring revenue per employee and customer net promoter score. | **ID:** Current Value (CV)—mengukur nilai yang saat ini diterima pelanggan dan bisnis.
  - _Rationale EN_: CV reflects value delivered today, not maintenance overhead eroding future innovation.
  - _Rationale ID_: CV mengukur nilai saat ini, bukan beban pemeliharaan yang menghambat inovasi.
- [   ] `opt_3`: **EN:** Velocity Capacity Index—measuring raw story points estimated per developer. | **ID:** Indeks Kapasitas Velocity—mengukur jumlah story point mentah per pengembang.
  - _Rationale EN_: Not an EBM Key Value Area.
  - _Rationale ID_: Bukan merupakan Key Value Area dalam kerangka EBM.

- **Explanation (EN)**: In Scrum.org’s Evidence-Based Management (EBM), Ability to Innovate (A2I) tracks impediments—such as technical debt, defect trends, and context switching—that limit a team’s capacity to create value.
- **Explanation (ID)**: Dalam Evidence-Based Management (EBM), Ability to Innovate (A2I) menyoroti hambatan internal seperti utang teknis dan perpindahan konteks yang membatasi penciptaan nilai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0012 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: A Scrum Team completes 95% of planned Sprint items each cycle, yet customer adoption stalls because every Sprint mixes unrelated minor fixes requested by different departments. What structural Scrum element is most likely missing?
- **ID Stem**: Sebuah Tim Scrum menuntaskan 95% item Sprint setiap siklus, namun adopsi pelanggan mandek karena setiap Sprint mencampur perbaikan kecil tak berkaitan dari berbagai departemen. Elemen struktural Scrum apa yang kemungkinan besar hilang?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Artifact Commitments — Product Goal | Clause: Artifact Commitments — Product Goal)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A stricter individual time-tracking sheet during Daily Scrums. | **ID:** Lembar pelacakan jam kerja individu yang lebih ketat saat Daily Scrum.
  - _Rationale EN_: Micro-tracking hours does not address strategic product incoherence.
  - _Rationale ID_: Pelacakan jam kerja tidak menyelesaikan ketiadaan arah produk.
- [   ] `opt_1`: **EN:** Increasing Sprint duration from two weeks to eight weeks to fit more departmental tickets. | **ID:** Memperpanjang durasi Sprint dari dua minggu menjadi delapan minggu agar lebih banyak tiket departemen masuk.
  - _Rationale EN_: Longer Sprints reduce feedback frequency and exceed the one-month Scrum limit.
  - _Rationale ID_: Sprint lebih dari satu bulan melanggar batas Scrum Guide dan memperlambat umpan balik.
- [   ] `opt_2`: **EN:** Adding a dedicated Release Manager inside the Developers accountability. | **ID:** Menambahkan Manajer Rilis khusus di dalam akuntabilitas Developers.
  - _Rationale EN_: Scrum does not define a separate Release Manager role inside Developers.
  - _Rationale ID_: Scrum tidak memiliki peran Release Manager terpisah di dalam Developers.
- [KEY] `opt_3`: **EN:** A clear, measurable Product Goal anchoring Product Backlog ordering and cohesive Sprint Goals. | **ID:** Product Goal yang jelas dan terukur untuk mengarahkan urutan Product Backlog serta kesatuan Sprint Goal.
  - _Rationale EN_: Correct: The Product Goal provides long-term directional focus and coherence across Sprints.
  - _Rationale ID_: Benar: Product Goal memberi arah jangka menengah yang menyatukan backlog dan Sprint Goal.

- **Explanation (EN)**: Scrum Guide 2020 introduced the Product Goal as the formal commitment for the Product Backlog—enabling the team to focus on one cohesive objective at a time rather than fragmented feature factories.
- **Explanation (ID)**: Scrum Guide 2020 menetapkan Product Goal sebagai komitmen bagi Product Backlog agar tim berfokus pada pencapaian nilai terpadu, bukan sekadar mengerjakan tiket acak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0013 — value_delivery | L3 (Analyze / situational_judgment)

- **EN Stem**: After six fast-paced feature Sprints, Developers propose pausing all new functionality for a two-week "Hardening and Bug-Fix Sprint" before production launch. How should the Scrum Master coach the team?
- **ID Stem**: Setelah enam Sprint fitur berkecepatan tinggi, Developers mengusulkan menghentikan seluruh fitur baru selama dua minggu untuk "Sprint Hardening dan Perbaikan Bug" sebelum rilis produksi. Bagaimana Scrum Master sebaiknya melatih tim?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Definition of Done & Delivering Value | Clause: Definition of Done & Delivering Value)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Forbid Developers from discussing technical refactoring during Sprint Planning or Sprint Retrospectives. | **ID:** Melarang Developers membahas refactoring teknis saat Sprint Planning maupun Sprint Retrospective.
  - _Rationale EN_: Suppressing technical quality discussion accelerates architectural decay.
  - _Rationale ID_: Membungkam diskusi kualitas teknis mempercepat kerusakan arsitektur.
- [   ] `opt_1`: **EN:** Remove the Product Owner from Sprint Planning during the hardening period so Developers decide product priorities. | **ID:** Mengeluarkan Product Owner dari Sprint Planning selama masa hardening agar Developers menentukan prioritas produk.
  - _Rationale EN_: Product Backlog priorities always involve the Product Owner.
  - _Rationale ID_: Prioritas Product Backlog selalu melibatkan kolaborasi dengan Product Owner.
- [KEY] `opt_2`: **EN:** Strengthen the Definition of Done and address debt visibly in the backlog. | **ID:** Perkuat Definition of Done dan kelola utang teknis secara transparan di backlog.
  - _Rationale EN_: Correct: Addresses the systemic DoD gap instead of normalizing recurring hardening sprints.
  - _Rationale ID_: Benar: Memperbaiki celah DoD secara sistemik ketimbang menormalkan sprint pembersihan berulang.
- [   ] `opt_3`: **EN:** Endorse permanent alternating Feature Sprints and Hardening Sprints as an official Scrum scaling pattern. | **ID:** Menyetujui pola bergantian antara Sprint Fitur dan Sprint Hardening secara permanen sebagai pola resmi Scrum.
  - _Rationale EN_: Hardening sprints indicate an incomplete Definition of Done and defer releasability.
  - _Rationale ID_: Hardening sprint menandakan Definition of Done belum memadai untuk menghasilkan Inkremen siap rilis.

- **Explanation (EN)**: Every Sprint should produce a potentially releasable, Done Increment. Needing hardening sprints signals a weak Definition of Done; the Scrum Master helps strengthen DoD and address technical debt transparently.
- **Explanation (ID)**: Setiap Sprint idealnya menghasilkan Inkremen yang memenuhi DoD dan siap rilis. Kebutuhan hardening sprint menandakan DoD perlu diperkuat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0014 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: Five Scrum Teams work from a single Product Backlog using the Nexus framework and repeatedly encounter cross-team integration defects. What is the primary accountability of the Nexus Integration Team (NIT)?
- **ID Stem**: Lima Tim Scrum bekerja pada satu Product Backlog menggunakan kerangka Nexus dan berulang kali mengalami cacat integrasi lintas tim. Apa akuntabilitas utama dari Nexus Integration Team (NIT)?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Nexus Integration Team | Clause: Nexus Integration Team)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Assigning daily technical tasks to individual Developers across all five Scrum Teams. | **ID:** Membagikan tugas teknis harian kepada masing-masing Developer di kelima Tim Scrum.
  - _Rationale EN_: Violates self-management of the underlying Scrum Teams.
  - _Rationale ID_: Melanggar pengelolaan mandiri masing-masing Tim Scrum.
- [KEY] `opt_1`: **EN:** Coaching and guiding the Nexus Scrum Teams to acquire tools and practices that resolve cross-team integration issues. | **ID:** Membimbing dan mengarahkan Tim Scrum dalam Nexus untuk mengadopsi praktik dan alat guna menuntaskan masalah integrasi lintas tim.
  - _Rationale EN_: Correct: NIT ensures integration happens smoothly via coaching and tooling, while individual Scrum Teams remain accountable for building Done Increments.
  - _Rationale ID_: Benar: NIT memastikan integrasi berjalan baik lewat pembimbingan dan praktik bersama, bukan mengambil alih pengerjaan fitur.
- [   ] `opt_2`: **EN:** Collecting raw code from all five teams on the final day of the Sprint and manually merging and testing everything itself. | **ID:** Mengumpulkan kode mentah dari kelima tim di hari terakhir Sprint lalu menggabungkan dan mengujinya sendiri secara manual.
  - _Rationale EN_: Making NIT a bottleneck manual-merge squad is a classic Nexus antipattern.
  - _Rationale ID_: Menjadikan NIT sebagai tim penggabung manual di akhir Sprint adalah antipola utama Nexus.
- [   ] `opt_3`: **EN:** Replacing the Product Owner and ordering five independent team backlogs separately. | **ID:** Menggantikan Product Owner dan mengurutkan lima backlog tim yang terpisah secara independen.
  - _Rationale EN_: Nexus preserves one single Product Owner and one Product Backlog.
  - _Rationale ID_: Nexus tetap mempertahankan satu Product Owner dan satu Product Backlog tunggal.

- **Explanation (EN)**: Per the Nexus Guide, the Nexus Integration Team is accountable for ensuring that a Done Integrated Increment is produced every Sprint by coaching, highlighting dependencies, and facilitating integration practices.
- **Explanation (ID)**: Menurut Nexus Guide, NIT bertanggung jawab memastikan terciptanya Integrated Increment yang Done setiap Sprint melalui pembimbingan dan fasilitasi integrasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0015 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: At every Daily Scrum, Developers take turns facing the Scrum Master and reciting "yesterday I worked on ticket X, today I will work on ticket Y" without discussing dependencies or whether their Sprint Goal is at risk. What should the Scrum Master do?
- **ID Stem**: Pada setiap Daily Scrum, Developers bergantian menghadap Scrum Master dan melaporkan "kemarin saya mengerjakan tiket X, hari ini tiket Y" tanpa membahas ketergantungan atau risiko terhadap Sprint Goal. Apa yang sebaiknya dilakukan Scrum Master?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Daily Scrum | Clause: Scrum Events — Daily Scrum)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Coach Developers to use the 15-minute Daily Scrum to adapt toward the Sprint Goal. | **ID:** Latih Developers memakai Daily Scrum 15 menit untuk menyesuaikan rencana menuju Sprint Goal.
  - _Rationale EN_: Correct: Shifts Daily Scrum from status theater to purposeful Sprint Goal adaptation.
  - _Rationale ID_: Benar: Mengubah Daily Scrum dari sekadar laporan status menjadi adaptasi rencana menuju Sprint Goal.
- [   ] `opt_1`: **EN:** Require Developers to fill out a written three-question form in Slack before the call and skip talking altogether. | **ID:** Mewajibkan Developers mengisi formulir tiga pertanyaan di Slack sebelum rapat dan meniadakan diskusi lisan.
  - _Rationale EN_: Replacing live inspection with asynchronous forms removes real-time collaborative replanning.
  - _Rationale ID_: Mengganti inspeksi langsung dengan formulir teks menghilangkan koordinasi langsung tim.
- [   ] `opt_2`: **EN:** Take detailed attendance notes and grade each Developer’s daily progress report. | **ID:** Mencatat absensi rinci dan memberi nilai pada laporan kemajuan harian tiap Developer.
  - _Rationale EN_: Grading reinforces reporting-to-boss behavior.
  - _Rationale ID_: Memberi nilai justru memperkuat pola melapor kepada atasan.
- [   ] `opt_3`: **EN:** Invite external stakeholders daily so Developers feel pressured to give sharper status updates. | **ID:** Mengundang pemangku kepentingan eksternal setiap hari agar Developers lebih bersemangat melaporkan status.
  - _Rationale EN_: External observers during Daily Scrum inhibit candid Developer problem-solving.
  - _Rationale ID_: Kehadiran pihak luar justru menghambat keterbukaan diskusi teknis Developers.

- **Explanation (EN)**: Scrum Guide 2020 removed the prescriptive "three questions" so Developers select whatever structure best inspects progress toward the Sprint Goal and produces an actionable daily plan.
- **Explanation (ID)**: Scrum Guide 2020 menghapus format kaku "tiga pertanyaan" agar Developers bebas memilih cara terbaik mengevaluasi Sprint Goal dan menyusun rencana harian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0016 — empiricism | L3 (Analyze / situational_judgment)

- **EN Stem**: A Scrum Team complains about flaky end-to-end test environments in five consecutive Retrospectives, yet nothing changes between Sprints. How can the Scrum Master help make Retrospectives impactful?
- **ID Stem**: Sebuah Tim Scrum mengeluhkan lingkungan uji end-to-end yang tidak stabil selama lima Retrospektif berturut-turut, namun tidak ada perubahan di antara Sprint. Bagaimana Scrum Master dapat membuat Retrospektif lebih berdampak?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Retrospective | Clause: Scrum Events — Sprint Retrospective)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Skip the next three Retrospectives until the team thinks of completely new complaint topics. | **ID:** Melewatkan tiga Retrospektif berikutnya sampai tim menemukan topik keluhan baru.
  - _Rationale EN_: Skipping inspection leaves chronic impediments unresolved.
  - _Rationale ID_: Melewatkan retrospektif membiarkan hambatan kronis berlarut-larut.
- [   ] `opt_1`: **EN:** Lengthen the Retrospective to four hours and ask members to list twenty separate improvement goals. | **ID:** Memperpanjang Retrospektif menjadi empat jam dan meminta anggota membuat dua puluh target perbaikan sekaligus.
  - _Rationale EN_: Overloading twenty goals reduces focus and follow-through.
  - _Rationale ID_: Membuat terlalu banyak target sekaligus memecah fokus dan eksekusi.
- [   ] `opt_2`: **EN:** Remove the flaky test suite completely so the team stops feeling frustrated. | **ID:** Menghapus seluruh rangkaian tes yang tidak stabil agar tim berhenti merasa frustrasi.
  - _Rationale EN_: Deleting tests degrades product quality rather than stabilizing environments.
  - _Rationale ID_: Menghapus pengujian menurunkan mutu produk alih-alih memperbaiki lingkungan uji.
- [KEY] `opt_3`: **EN:** Pick one high-impact experiment with clear ownership in the next Sprint Backlog. | **ID:** Pilih satu eksperimen berdampak tinggi dengan pemilik jelas di Sprint Backlog berikut.
  - _Rationale EN_: Correct: Concrete action items added to the Sprint Backlog turn talk into empirical change.
  - _Rationale ID_: Benar: Memasukkan eksperimen perbaikan ke Sprint Backlog mengubah keluhan menjadi tindakan nyata.

- **Explanation (EN)**: Per Scrum Guide 2020, the most impactful improvements identified in the Sprint Retrospective are addressed as soon as possible and may even be added to the Sprint Backlog for the next Sprint.
- **Explanation (ID)**: Menurut Scrum Guide 2020, perbaikan paling berdampak dari Retrospektif ditangani secepat mungkin dan dapat dimasukkan ke Sprint Backlog berikutnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0017 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: An executive asks the Product Owner to guarantee the exact calendar date—nine months from now—when 45 complex, unrefined AI features will be finished. What is the most empirically honest response?
- **ID Stem**: Seorang eksekutif meminta Product Owner menjamin tanggal kalender persis—sembilan bulan dari sekarang—kapan 45 fitur AI kompleks yang belum dirinci akan selesai. Respons mana yang paling jujur secara empiris?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Empiricism & Probabilistic Forecasting | Clause: Empiricism & Probabilistic Forecasting)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Refuse to offer any timeline estimate at all because agile teams never forecast. | **ID:** Menolak memberikan perkiraan waktu sama sekali karena tim agile tidak pernah membuat prakiraan.
  - _Rationale EN_: Agile teams do forecast—using empirical evidence rather than rigid promises.
  - _Rationale ID_: Tim agile tetap membuat prakiraan berbasis data empiris, bukan menolak sepenuhnya.
- [   ] `opt_1`: **EN:** Commit to the executive’s date silently while planning to drop half the features in month eight. | **ID:** Menyetujui tanggal eksekutif secara diam-diam sambil berencana memangkas separuh fitur di bulan kedelapan.
  - _Rationale EN_: Concealing trade-offs undermines trust and transparency.
  - _Rationale ID_: Menyembunyikan rencana pemangkasan fitur merusak kepercayaan.
- [KEY] `opt_2`: **EN:** Share a probabilistic range from empirical data and update it each Sprint. | **ID:** Berikan rentang prakiraan probabilistik berbasis data empiris dan perbarui tiap Sprint.
  - _Rationale EN_: Correct: Complex work cannot be predicted with deterministic certainty; empirical ranges respect reality.
  - _Rationale ID_: Benar: Pekerjaan kompleks tidak bisa diprediksi secara deterministik; rentang probabilistik mencerminkan empirisme.
- [   ] `opt_3`: **EN:** Multiply total items by 10 hours each and promise a fixed date nine months ahead. | **ID:** Mengalikan jumlah item dengan 10 jam per item dan menjanjikan tanggal tetap sembilan bulan ke depan.
  - _Rationale EN_: False precision on unrefined complex items misleads stakeholders.
  - _Rationale ID_: Presisi semu pada fitur yang belum dirinci menyesatkan pemangku kepentingan.

- **Explanation (EN)**: Empiricism asserts that knowledge comes from experience and decisions are based on what is observed. Probabilistic forecasts updated every Sprint give leadership honest visibility.
- **Explanation (ID)**: Empirisme mendasarkan keputusan pada pengamatan nyata. Prakiraan probabilistik yang diperbarui tiap Sprint menjaga transparansi tanpa janji palsu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0018 — empiricism | L3 (Analyze / situational_judgment)

- **EN Stem**: A Developer realizes on Day 7 of a Sprint that a chosen third-party library fails compliance encryption, yet delays mentioning it until the Sprint Review out of fear of looking incompetent. Which Scrum Values need strengthening here?
- **ID Stem**: Seorang Developer menyadari pada Hari ke-7 Sprint bahwa pustaka pihak ketiga yang dipilih gagal memenuhi enkripsi kepatuhan, namun menunda menyampaikannya hingga Sprint Review karena takut dianggap tidak kompeten. Nilai Scrum mana yang perlu diperkuat di sini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Values | Clause: Scrum Values)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deference to Seniority—waiting for the Scrum Master to inspect code before mentioning issues. | **ID:** Kepatuhan Hierarki—menunggu Scrum Master memeriksa kode sebelum menyebut masalah.
  - _Rationale EN_: Scrum Teams share responsibility openly regardless of seniority.
  - _Rationale ID_: Tim Scrum berbagi tanggung jawab secara terbuka tanpa sekat hierarki.
- [KEY] `opt_1`: **EN:** Openness and Courage, fostered by a safe team climate where surfacing problems early is welcomed. | **ID:** Openness dan Courage, yang dibangun melalui iklim tim aman saat mengungkap masalah sejak dini.
  - _Rationale EN_: Correct: Without Openness and Courage, Transparency collapses and Inspection/Adaptation fail.
  - _Rationale ID_: Benar: Tanpa Keterbukaan dan Keberanian, Transparansi runtuh dan tim terlambat beradaptasi.
- [   ] `opt_2`: **EN:** Individual Commitment—requiring Developers to solve all hidden library bugs alone after hours. | **ID:** Komitmen Individu—mewajibkan Developer menyelesaikan sendiri semua kendala pustaka di luar jam kerja.
  - _Rationale EN_: Individual heroics deepen secrecy rather than team transparency.
  - _Rationale ID_: Heroisme individu memperkuat ketertutupan alih-alih transparansi tim.
- [   ] `opt_3`: **EN:** Strict Focus—prohibiting Developers from raising unexpected blockers until Sprint Review. | **ID:** Fokus Ketat—melarang Developers mengangkat hambatan tak terduga sebelum Sprint Review.
  - _Rationale EN_: Hiding blockers defeats daily inspection.
  - _Rationale ID_: Menunda pengungkapan hambatan menggagalkan inspeksi harian.

- **Explanation (EN)**: The five Scrum Values (Commitment, Focus, Openness, Respect, Courage) bring the empirical pillars to life. Openness and Courage enable early transparency.
- **Explanation (ID)**: Lima Nilai Scrum menghidupkan pilar empirisme; Openness dan Courage memastikan hambatan segera terlihat agar tim dapat beradaptasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0019 — empiricism | L1 (Remember / multiple_response)

- **EN Stem**: According to the 2020 Scrum Guide, which TWO statements accurately pair a Scrum Artifact with its formal Commitment? (Select two)
- **ID Stem**: Menurut Scrum Guide 2020, DUA pernyataan mana yang memasangkan Artefak Scrum dengan Komitmen resminya secara tepat? (Pilih dua)
- **Correct Key(s)**: `opt_0, opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts | Clause: Scrum Artifacts)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** The Product Backlog has the Product Goal as its commitment. | **ID:** Product Backlog memiliki Product Goal sebagai komitmennya.
  - _Rationale EN_: Correct: Product Goal is the commitment for the Product Backlog.
  - _Rationale ID_: Benar: Product Goal adalah komitmen resmi bagi Product Backlog.
- [KEY] `opt_1`: **EN:** The Increment has the Definition of Done as its commitment. | **ID:** Inkremen memiliki Definition of Done sebagai komitmennya.
  - _Rationale EN_: Correct: Definition of Done is the commitment for the Increment.
  - _Rationale ID_: Benar: Definition of Done adalah komitmen resmi bagi Inkremen.
- [   ] `opt_2`: **EN:** The Sprint Backlog has the Release Burnup Chart as its commitment. | **ID:** Sprint Backlog memiliki Release Burnup Chart sebagai komitmennya.
  - _Rationale EN_: Incorrect: The commitment for Sprint Backlog is the Sprint Goal, not a burnup chart.
  - _Rationale ID_: Salah: Komitmen Sprint Backlog adalah Sprint Goal, bukan grafik burnup.
- [   ] `opt_3`: **EN:** The Daily Scrum has the Velocity Forecast as its commitment. | **ID:** Daily Scrum memiliki Prakiraan Velocity sebagai komitmennya.
  - _Rationale EN_: Incorrect: Daily Scrum is an event, not an artifact with a commitment.
  - _Rationale ID_: Salah: Daily Scrum adalah acara (event), bukan artefak.

- **Explanation (EN)**: Scrum Guide 2020 defines three Artifacts and their Commitments: Product Backlog -> Product Goal; Sprint Backlog -> Sprint Goal; Increment -> Definition of Done.
- **Explanation (ID)**: Scrum Guide 2020 menetapkan tiga pasangan Artefak & Komitmen: Product Backlog -> Product Goal, Sprint Backlog -> Sprint Goal, dan Increment -> Definition of Done.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0020 — empiricism | L3 (Analyze / situational_judgment)

- **EN Stem**: A Scrum Team running 4-week Sprints frequently discovers halfway through a Sprint that shifting regulatory rules invalidate large portions of planned features, creating substantial waste. What adjustment best addresses this?
- **ID Stem**: Sebuah Tim Scrum yang menjalankan Sprint 4 minggu sering mendapati di tengah Sprint bahwa perubahan aturan regulasi membuat sebagian besar fitur yang direncanakan menjadi usang. Penyesuaian apa yang paling tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — The Sprint | Clause: Scrum Events — The Sprint)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Extend the Sprint length to 6 weeks so regulatory analysis completes upfront. | **ID:** Memperpanjang durasi Sprint menjadi 6 minggu agar analisis regulasi tuntas di awal.
  - _Rationale EN_: Exceeds the one-month maximum and slows adaptation.
  - _Rationale ID_: Melampaui batas maksimum satu bulan dan memperlambat adaptasi.
- [   ] `opt_1`: **EN:** Keep 4-week Sprints and forbid the Product Owner from adapting the Product Backlog during the quarter. | **ID:** Mempertahankan Sprint 4 minggu dan melarang Product Owner menyesuaikan Product Backlog sepanjang kuartal.
  - _Rationale EN_: Freezing the backlog blinds the product to real external changes.
  - _Rationale ID_: Membekukan backlog membuat produk gagal menyesuaikan diri terhadap perubahan nyata.
- [   ] `opt_2`: **EN:** Cancel every Sprint whenever a minor policy update is announced. | **ID:** Membatalkan setiap Sprint kapan pun ada pembaruan kebijakan kecil.
  - _Rationale EN_: Frequent cancellations are disruptive; shorter Sprints solve the cadence structurally.
  - _Rationale ID_: Pembatalan berulang sangat mengganggu; mempersingkat Sprint adalah solusi struktural.
- [KEY] `opt_3`: **EN:** Shorten Sprints to one or two weeks to raise inspection frequency and limit exposure to wasted work. | **ID:** Persingkat Sprint menjadi satu atau dua minggu guna meningkatkan frekuensi inspeksi dan membatasi risiko pemborosan.
  - _Rationale EN_: Correct: Shorter Sprints cap the horizon of risk and accelerate empirical feedback.
  - _Rationale ID_: Benar: Sprint lebih singkat membatasi risiko dan mempercepat umpan balik empiris.

- **Explanation (EN)**: When a Sprint’s horizon is too long, the Sprint Goal may become invalid and risk increases. Shorter Sprints generate more learning cycles and limit cost/effort risk.
- **Explanation (ID)**: Jika durasi Sprint terlalu panjang untuk lingkungan dinamis, Sprint yang lebih singkat memperbanyak siklus pembelajaran dan membatasi risiko pemborosan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0021 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: Developers have 11 items sitting in "Code Review" while starting 4 brand-new stories in "In Progress" because they don’t want to appear idle. What Kanban-for-Scrum coaching point applies most directly?
- **ID Stem**: Developers membiarkan 11 item menumpuk di kolom "Code Review" sambil memulai 4 story baru di "In Progress" karena tidak ingin tampak menganggur. Prinsip Kanban untuk Scrum mana yang paling tepat diterapkan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Limiting Work in Progress (WIP) | Clause: Limiting Work in Progress (WIP))

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Skip peer code reviews during the second half of every Sprint. | **ID:** Melewatkan tinjauan kode rekan pada paruh kedua setiap Sprint.
  - _Rationale EN_: Undermines quality and Definition of Done.
  - _Rationale ID_: Menurunkan kualitas dan melanggar Definition of Done.
- [   ] `opt_1`: **EN:** Assign two additional stories per Developer at Sprint Planning to fill idle wait gaps. | **ID:** Menambah dua story ekstra per Developer saat Sprint Planning untuk mengisi jeda tunggu.
  - _Rationale EN_: Increases multitasking and slows every item further.
  - _Rationale ID_: Menambah multitasking justru memperlambat seluruh item.
- [KEY] `opt_2`: **EN:** Enforce explicit WIP limits and encourage finishing active code reviews before pulling new items. | **ID:** Terapkan batas WIP eksplisit dan dorong penyelesaian tinjauan kode aktif sebelum mengambil item baru.
  - _Rationale EN_: Correct: Limits WIP and improves Sprint flow toward Done Increments.
  - _Rationale ID_: Benar: Membatasi WIP mempercepat penyelesaian item hingga Done.
- [   ] `opt_3`: **EN:** Add a "Waiting for Review" sub-column with unlimited WIP so "In Progress" looks cleaner. | **ID:** Menambahkan sub-kolom "Menunggu Tinjauan" dengan WIP tak terbatas agar kolom "In Progress" tampak lebih bersih.
  - _Rationale EN_: Renaming queues without limiting WIP hides bottlenecks.
  - _Rationale ID_: Mengubah nama kolom tanpa membatasi WIP hanya menyembunyikan antrean.

- **Explanation (EN)**: Kanban practices inside Scrum emphasize limiting Work in Progress so teams collaborate to finish items cleanly ("stop starting, start finishing") rather than maximizing individual busyness.
- **Explanation (ID)**: Praktik Kanban dalam Scrum membatasi WIP agar tim berkolaborasi menuntaskan item hingga selesai ("stop starting, start finishing"), bukan sekadar terlihat sibuk.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0022 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: A Scrum Team completes and verifies a critical high-value Product Backlog item meeting the full Definition of Done on Day 4 of a two-week Sprint. Must the Product Owner wait until Day 10’s Sprint Review to release it to customers?
- **ID Stem**: Sebuah Tim Scrum menyelesaikan dan memverifikasi item Product Backlog bernilai tinggi yang telah memenuhi Definition of Done penuh pada Hari ke-4 Sprint dua mingguan. Haruskah Product Owner menunggu hingga Sprint Review di Hari ke-10 untuk merilisnya ke pelanggan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Increment | Clause: Scrum Artifacts — Increment)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Yes—unless the team holds an emergency Retrospective immediately after the Day 4 deployment. | **ID:** Ya—kecuali tim mengadakan Retrospektif darurat segera setelah peluncuran Hari ke-4.
  - _Rationale EN_: No extra Retrospective is required to release a Done Increment.
  - _Rationale ID_: Tidak diperlukan Retrospektif tambahan untuk merilis Inkremen yang sudah Done.
- [KEY] `opt_1`: **EN:** No—multiple Increments may be created within a Sprint and delivered to stakeholders prior to Sprint Review. | **ID:** Tidak—beberapa Inkremen dapat dibuat dalam satu Sprint dan dirilis kepada pemangku kepentingan sebelum Sprint Review.
  - _Rationale EN_: Correct: Sprint Review is not a release gate; Done Increments can ship anytime.
  - _Rationale ID_: Benar: Sprint Review bukan gerbang rilis; Inkremen yang Done dapat dirilis kapan saja.
- [   ] `opt_2`: **EN:** Yes—Scrum prohibits deploying any software before the formal Sprint Review inspection. | **ID:** Ya—Scrum melarang peluncuran perangkat lunak apa pun sebelum inspeksi resmi di Sprint Review.
  - _Rationale EN_: Scrum explicitly states Sprint Review should never be considered a gate to releasing value.
  - _Rationale ID_: Scrum secara eksplisit menyatakan Sprint Review bukan gerbang yang menahan pelepasan nilai.
- [   ] `opt_3`: **EN:** Only if the Scrum Master shortens the Sprint to 4 days immediately upon release. | **ID:** Hanya jika Scrum Master memperpendek Sprint menjadi 4 hari segera setelah rilis.
  - _Rationale EN_: Sprints stay at their fixed cadence even when multiple Increments release mid-Sprint.
  - _Rationale ID_: Durasi Sprint tetap berjalan sesuai jadwal meskipun beberapa Inkremen dirilis di tengah Sprint.

- **Explanation (EN)**: Per Scrum Guide 2020: "Multiple Increments may be created within a Sprint. An Increment may be delivered to stakeholders prior to the end of the Sprint. The Sprint Review should never be considered a gate to releasing value."
- **Explanation (ID)**: Scrum Guide 2020 menegaskan bahwa beberapa Inkremen dapat dibuat dan dirilis dalam satu Sprint sebelum Sprint Review berakhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0023 — empiricism | L3 (Analyze / situational_judgment)

- **EN Stem**: Developers keep a private spreadsheet of 34 known user-interface defects from previous Sprints so the Product Backlog appears clean to executives. Which empirical pillar is primarily compromised?
- **ID Stem**: Developers menyimpan spreadsheet pribadi berisi 34 cacat antarmuka dari Sprint sebelumnya agar Product Backlog terlihat bersih di mata eksekutif. Pilar empirisme mana yang terutama terganggu?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Theory — Empiricism | Clause: Scrum Theory — Empiricism)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Transparency, because hiding emergent defects prevents stakeholders and the PO from making valid decisions. | **ID:** Transparansi, karena menyembunyikan cacat menghalangi pemangku kepentingan dan PO mengambil keputusan yang sah.
  - _Rationale EN_: Correct: Inspection without transparency is misleading and wasteful.
  - _Rationale ID_: Benar: Tanpa transparansi, inspeksi dan adaptasi menjadi keliru dan sia-sia.
- [   ] `opt_1`: **EN:** Velocity Standardization—because spreadsheets lack story-point burndown plugins. | **ID:** Standardisasi Velocity—karena spreadsheet tidak memiliki plugin grafik burndown story point.
  - _Rationale EN_: Velocity standardization is not an empirical pillar.
  - _Rationale ID_: Standardisasi velocity bukanlah pilar empirisme.
- [   ] `opt_2`: **EN:** Timeboxing—because spreadsheets increase Daily Scrum duration. | **ID:** Timeboxing—karena spreadsheet memperpanjang durasi Daily Scrum.
  - _Rationale EN_: The core failure is hidden product quality state, not meeting length.
  - _Rationale ID_: Masalah intinya adalah penyembunyian kondisi kualitas produk, bukan durasi rapat.
- [   ] `opt_3`: **EN:** Self-Management—because Developers must be allowed private bug trackers. | **ID:** Pengelolaan Mandiri—karena Developers berhak memiliki pelacak bug pribadi.
  - _Rationale EN_: Self-management never justifies hiding product defects from transparency.
  - _Rationale ID_: Swakelola tidak membenarkan penyembunyian cacat produk dari transparansi.

- **Explanation (EN)**: Scrum rests on three pillars: Transparency, Inspection, and Adaptation. Hiding known defects outside the Product Backlog breaks transparency and corrupts release decisions.
- **Explanation (ID)**: Scrum berdiri di atas tiga pilar: Transparansi, Inspeksi, dan Adaptasi. Menyembunyikan cacat di luar Product Backlog merusak transparansi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0024 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: During Sprint Planning, a team immediately opens old Jira tickets and estimates developer hours without ever discussing the Sprint Goal. Which fundamental topic of Sprint Planning was skipped?
- **ID Stem**: Saat Sprint Planning, sebuah tim langsung membuka tiket Jira lama dan mengestimasi jam kerja pengembang tanpa pernah membahas Sprint Goal. Topik mendasar Sprint Planning mana yang terlewat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Planning | Clause: Scrum Events — Sprint Planning)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Topic Zero: Assigning individual KPI bonuses for the upcoming Sprint. | **ID:** Topik Nol: Menetapkan bonus KPI individu untuk Sprint mendatang.
  - _Rationale EN_: Individual bonus assignment is not part of Sprint Planning.
  - _Rationale ID_: Penetapan bonus individu bukan bagian dari Sprint Planning.
- [   ] `opt_1`: **EN:** Topic Four: Auditing executive travel expenses from the prior quarter. | **ID:** Topik Keempat: Mengaudit biaya perjalanan eksekutif dari kuartal sebelumnya.
  - _Rationale EN_: Irrelevant to Sprint Planning.
  - _Rationale ID_: Tidak relevan dengan Sprint Planning.
- [   ] `opt_2`: **EN:** Topic Three: Decomposing Product Backlog items into technical work. | **ID:** Topik Ketiga: Memecah item Product Backlog menjadi rencana kerja teknis.
  - _Rationale EN_: Topic Three ("How") is what the team jumped to prematurely; Topic One ("Why") was skipped.
  - _Rationale ID_: Tim justru langsung melompat ke Topik Ketiga ("Bagaimana") dan melewatkan Topik Pertama ("Mengapa").
- [KEY] `opt_3`: **EN:** Topic One: Why is this Sprint valuable, establishing a cohesive Sprint Goal together. | **ID:** Topik Pertama: Mengapa Sprint ini berharga dan perumusan Sprint Goal bersama.
  - _Rationale EN_: Correct: Scrum Guide 2020 defines Topic 1 (Why/Sprint Goal), Topic 2 (What/PBIs), and Topic 3 (How/Plan).
  - _Rationale ID_: Benar: Scrum Guide 2020 menetapkan Topik 1 (Mengapa/Sprint Goal), Topik 2 (Apa), dan Topik 3 (Bagaimana).

- **Explanation (EN)**: Sprint Planning addresses three topics: 1) Why is this Sprint valuable? (Sprint Goal); 2) What can be Done this Sprint? (Selecting PBIs); 3) How will the chosen work get done? (Plan).
- **Explanation (ID)**: Sprint Planning menjawab tiga topik: Mengapa Sprint ini berharga (Sprint Goal), Apa yang dapat diselesaikan, dan Bagaimana pekerjaan akan dilakukan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0025 — empiricism | L3 (Analyze / situational_judgment)

- **EN Stem**: Developers refuse to pull high-priority items into Sprint Planning unless every item carries a signed 10-page functional specification under a strict "Definition of Ready" rule, leaving Sprints half-empty while analysts write docs. How should the Scrum Master coach the team?
- **ID Stem**: Developers menolak mengambil item prioritas tinggi ke Sprint Planning kecuali tiap item memiliki spesifikasi fungsional 10 halaman bertanda tangan di bawah aturan ketat "Definition of Ready", sehingga Sprint setengah kosong menunggu analis. Bagaimana Scrum Master melatih tim?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Product Backlog Refinement | Clause: Product Backlog Refinement)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Abolish Product Backlog refinement altogether so Developers interpret raw one-line titles during coding. | **ID:** Menghapus refinement Product Backlog sepenuhnya agar Developers menafsirkan judul satu baris saat mengkode.
  - _Rationale EN_: Removing refinement destroys shared clarity; collaborative sizing and slicing remain essential.
  - _Rationale ID_: Menghapus refinement menghilangkan kejelasan bersama.
- [   ] `opt_1`: **EN:** Double Sprint Planning duration to 16 hours so Developers write the 10-page specs inside the meeting. | **ID:** Menggandakan durasi Sprint Planning menjadi 16 jam agar Developers menulis spesifikasi 10 halaman di dalam rapat.
  - _Rationale EN_: Violates the 8-hour Sprint Planning timebox for a one-month Sprint.
  - _Rationale ID_: Melanggar batas waktu maksimal Sprint Planning.
- [KEY] `opt_2`: **EN:** Refine collaboratively to shared clarity rather than enforcing a rigid gate. | **ID:** Lakukan refinement kolaboratif secukupnya tanpa gerbang kontrak yang kaku.
  - _Rationale EN_: Correct: Scrum avoids rigid DoR phase gates while encouraging continuous collaborative refinement.
  - _Rationale ID_: Benar: Scrum menghindari gerbang fase kaku dan mendorong refinement kolaboratif berkelanjutan.
- [   ] `opt_3`: **EN:** Make the 10-page signed specification an official Scrum Guide commitment alongside the Definition of Done. | **ID:** Menjadikan spesifikasi 10 halaman bertanda tangan sebagai komitmen resmi Scrum Guide bersama Definition of Done.
  - _Rationale EN_: Definition of Ready is not an official Scrum Guide commitment and must not block agility.
  - _Rationale ID_: Definition of Ready bukan komitmen resmi Scrum Guide dan tidak boleh menghambat kelincahan.

- **Explanation (EN)**: While a lightweight checklist can aid refinement, treating "Definition of Ready" as a rigid contract gate reintroduces mini-waterfall handoffs.
- **Explanation (ID)**: Meskipun daftar periksa ringan membantu refinement, menjadikan Definition of Ready sebagai gerbang kontrak kaku mengembalikan pola waterfall.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0026 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: At the Sprint Review, pilot customers test the newly built onboarding flow and immediately point out that the three-step verification confuses mobile users, threatening conversion rates. The Product Owner looks discouraged. How should the Scrum Master respond?
- **ID Stem**: Pada Sprint Review, pelanggan uji coba mencoba alur onboarding baru dan langsung menilai verifikasi tiga langkah membingungkan pengguna seluler serta mengancam konversi. Product Owner tampak kecewa. Bagaimana Scrum Master harus merespons?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Sprint Review & Empiricism | Clause: Sprint Review & Empiricism)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Declare the Sprint a failure and withhold Sprint completion credit from the Developers. | **ID:** Menyatakan Sprint gagal dan membatalkan kredit penyelesaian Sprint bagi Developers.
  - _Rationale EN_: Learning from an empirical Increment is success, not Developer failure.
  - _Rationale ID_: Pembelajaran dari Inkremen yang diinspeksi adalah keberhasilan empiris, bukan kegagalan Developers.
- [KEY] `opt_1`: **EN:** Treat early negative feedback as empirical savings and adapt the Product Backlog. | **ID:** Perlakukan umpan balik negatif dini sebagai penghematan empiris dan adaptasi backlog.
  - _Rationale EN_: Correct: Discovering invalid assumptions in a 2-week Increment is the exact purpose of Sprint Review.
  - _Rationale ID_: Benar: Menemukan asumsi keliru dalam Inkremen singkat adalah tujuan utama inspeksi empiris Sprint Review.
- [   ] `opt_2`: **EN:** Defend the team’s effort by explaining how many story points the Developers worked hard to deliver. | **ID:** Membela usaha tim dengan memaparkan betapa banyaknya story point yang dikerjakan keras oleh Developers.
  - _Rationale EN_: Output effort does not make an unusable UX valuable.
  - _Rationale ID_: Besarnya usaha tidak mengubah pengalaman pengguna yang membingungkan.
- [   ] `opt_3`: **EN:** Remove those pilot customers from future Sprint Reviews so reviews stay positive. | **ID:** Menghapus pelanggan uji coba tersebut dari Sprint Review mendatang agar suasana tinjauan tetap positif.
  - _Rationale EN_: Filtering out critical user feedback blinds the product to market reality.
  - _Rationale ID_: Menyingkirkan umpan balik kritis membutakan produk dari kenyataan pasar.

- **Explanation (EN)**: Uncovering a usability flaw during Sprint Review before broad launch is empirical Scrum working as intended—saving months of wasted investment.
- **Explanation (ID)**: Menemukan kelemahan kegunaan saat Sprint Review sebelum peluncuran luas membuktikan mekanisme inspeksi empiris bekerja efektif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0027 — accountabilities | L3 (Analyze / situational_judgment)

- **EN Stem**: Every Sprint, coding finishes by Day 7, leaving the team’s sole QA specialist overwhelmed with manual testing on Days 8–10 while four backend Developers start next-Sprint spikes. How should the Scrum Master coach the team?
- **ID Stem**: Setiap Sprint, pengkodean selesai pada Hari ke-7, meninggalkan satu-satunya spesialis QA kewalahan menguji secara manual pada Hari ke-8–10 sementara empat Developer backend mulai mengerjakan spike Sprint berikutnya. Bagaimana Scrum Master harus melatih tim?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Cross-Functionality | Clause: Scrum Team — Cross-Functionality)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Build shared quality ownership by pairing Developers with QA on test automation. | **ID:** Bangun kepemilikan mutu bersama lewat pasangan Developers-QA pada otomasi uji.
  - _Rationale EN_: Correct: Builds true cross-functionality and eliminates end-of-sprint mini-waterfall queues.
  - _Rationale ID_: Benar: Membangun lintas-fungsionalitas sejati dan menghapus antrean mini-waterfall di akhir Sprint.
- [   ] `opt_1`: **EN:** Split the QA specialist out into a separate "Testing Team" that receives code one Sprint later. | **ID:** Memisahkan spesialis QA ke dalam "Tim Pengujian" terpisah yang menerima kode satu Sprint kemudian.
  - _Rationale EN_: Separate QA teams create handoff delays and violate cross-functional Done Increments.
  - _Rationale ID_: Tim QA terpisah menciptakan penundaan serah terima dan melanggar prinsip tim lintas fungsi.
- [   ] `opt_2`: **EN:** Keep backend Developers coding future Sprint work so individual utilization stays maximized. | **ID:** Membiarkan Developer backend terus mengkode pekerjaan Sprint mendatang agar utilisasi individu tetap maksimal.
  - _Rationale EN_: Maximizing individual utilization over Sprint Goal completion leaves Increments undone.
  - _Rationale ID_: Mengutamakan kesibukan individu dibanding penyelesaian Sprint Goal membuat Inkremen gagal Done.
- [   ] `opt_3`: **EN:** Extend the Sprint from 10 days to 13 days exclusively for QA execution. | **ID:** Memperpanjang Sprint dari 10 hari menjadi 13 hari khusus untuk eksekusi QA.
  - _Rationale EN_: Sprints are fixed timeboxes; adding a testing tail breaks cadence.
  - _Rationale ID_: Sprint memiliki timebox tetap dan tidak boleh diberi ekor pengujian terpisah.

- **Explanation (EN)**: Scrum Teams are cross-functional—all members share accountability for producing a Done Increment, avoiding "mini-waterfall" dev-then-QA handoffs.
- **Explanation (ID)**: Tim Scrum bersifat lintas fungsi; seluruh anggota berbagi tanggung jawab menghasilkan Inkremen Done tanpa pola mini-waterfall.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0028 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: An executive proposes assigning a single Scrum Master to six separate Scrum Teams because "your job is just booking Sprint meetings and updating Jira boards." What is the best response?
- **ID Stem**: Seorang eksekutif mengusulkan menugaskan satu Scrum Master untuk enam Tim Scrum sekaligus karena "tugas Anda hanya menjadwalkan rapat Sprint dan memperbarui papan Jira." Respons mana yang paling tepat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Master Accountability | Clause: Scrum Master Accountability)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Accept all six teams immediately and automate meeting invites while skipping Retrospectives to save time. | **ID:** Menerima keenam tim sekaligus dan mengotomatisasi undangan rapat sambil melewatkan Retrospektif demi menghemat waktu.
  - _Rationale EN_: Skipping Retrospectives and spreading thin degrades all six teams.
  - _Rationale ID_: Melewatkan Retrospektif dan membagi perhatian terlalu tipis merusak keenam tim.
- [   ] `opt_1`: **EN:** Refuse flatly to work with more than one team under any circumstance regardless of team maturity. | **ID:** Menolak mentah-mentah menangani lebih dari satu tim dalam kondisi apa pun tanpa mempertimbangkan kematangan tim.
  - _Rationale EN_: Mature teams can sometimes share an experienced SM (e.g., 2 teams), though 6 is unsustainable.
  - _Rationale ID_: Tim yang sangat matang kadang dapat berbagi satu SM (misal 2 tim), meski 6 tim tidak realistis.
- [   ] `opt_2`: **EN:** Delegate the Scrum Master accountability of four teams to the Product Owners. | **ID:** Mendelegasikan akuntabilitas Scrum Master untuk empat tim kepada para Product Owner.
  - _Rationale EN_: Combining SM and PO across multiple teams blurs value maximization vs process coaching.
  - _Rationale ID_: Menggabungkan peran SM dan PO memicu konflik kepentingan fokus.
- [KEY] `opt_3`: **EN:** Clarify the Scrum Master coaching scope and recommend sustainable capacity. | **ID:** Jelaskan cakupan pembimbingan Scrum Master dan usulkan kapasitas tim yang realistis.
  - _Rationale EN_: Correct: Refuses reduction to administrative secretary while offering constructive capacity guidance.
  - _Rationale ID_: Benar: Meluruskan kesalahpahaman peran menjadi sekadar admin sambil memberi usulan kapasitas yang sehat.

- **Explanation (EN)**: A Scrum Master is a true leader serving the team and organization through coaching, impediment removal, and empiricism—not a meeting secretary. Overloading one SM across six teams destroys effectiveness.
- **Explanation (ID)**: Scrum Master adalah pemimpin pelayan yang membina tim dan organisasi, bukan sekadar koordinator jadwal rapat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0029 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Developers are split 3-to-3 between two state-management libraries and ask the Scrum Master to cast the deciding vote so coding can resume. How should the Scrum Master respond?
- **ID Stem**: Para Developer terpecah 3 lawan 3 memilih dua pustaka manajemen state dan meminta Scrum Master memberi suara penentu agar pengkodean berlanjut. Bagaimana Scrum Master sebaiknya merespons?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Developers & Scrum Master | Clause: Scrum Team — Developers & Scrum Master)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask the Product Owner to pick the library because it impacts long-term product features. | **ID:** Meminta Product Owner memilih pustaka karena berdampak pada fitur produk jangka panjang.
  - _Rationale EN_: Technical implementation choices belong to Developers.
  - _Rationale ID_: Pemilihan implementasi teknis merupakan ranah Developers, bukan Product Owner.
- [   ] `opt_1`: **EN:** Let half the Developers build with Library A and the other half with Library B in the same app. | **ID:** Membiarkan separuh Developer memakai Pustaka A dan separuh lainnya memakai Pustaka B di aplikasi yang sama.
  - _Rationale EN_: Dual conflicting state libraries create severe technical debt.
  - _Rationale ID_: Memakai dua pustaka bertentangan menciptakan utang teknis berat.
- [KEY] `opt_2`: **EN:** Facilitate a timeboxed comparison or PoC so Developers decide together. | **ID:** Fasilitasi perbandingan berbatas waktu atau PoC agar Developers memutuskan bersama.
  - _Rationale EN_: Correct: Preserves Developer technical ownership using empirical comparison.
  - _Rationale ID_: Benar: Menjaga kepemilikan teknis Developers melalui perbandingan empiris.
- [   ] `opt_3`: **EN:** Cast the tie-breaking vote yourself based on whichever library has more GitHub stars. | **ID:** Memberikan suara penentu sendiri berdasarkan pustaka yang memiliki lebih banyak bintang GitHub.
  - _Rationale EN_: The Scrum Master does not dictate Developer technical architecture.
  - _Rationale ID_: Scrum Master tidak memutuskan pilihan arsitektur teknis Developers.

- **Explanation (EN)**: When Developers deadlock on a technical decision, the Scrum Master facilitates decision frameworks or empirical spikes rather than making technical choices for them.
- **Explanation (ID)**: Ketika Developers menemui jalan buntu teknis, Scrum Master memfasilitasi evaluasi kriteria atau eksperimen singkat agar tim memutuskan secara mandiri.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0030 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: A Sales Director regularly drops by Developers’ desks asking for "quick 2-hour custom export scripts" for prospective clients, causing the team to miss its Sprint Goal twice in a row. What should the Scrum Master do?
- **ID Stem**: Seorang Direktur Penjualan rutin menghampiri meja Developers meminta "skrip ekspor cepat 2 jam" untuk calon klien sehingga tim dua kali beruntun gagal mencapai Sprint Goal. Apa yang sebaiknya dilakukan Scrum Master?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: Scrum Team — Product Owner)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Instruct the Product Owner to put every ad-hoc sales script straight into the active Sprint immediately. | **ID:** Memerintahkan Product Owner langsung memasukkan setiap skrip penjualan mendadak ke Sprint yang sedang berjalan.
  - _Rationale EN_: Automatic mid-sprint insertion destroys Sprint Goal coherence.
  - _Rationale ID_: Memasukkan tugas mendadak otomatis merusak fokus Sprint Goal.
- [KEY] `opt_1`: **EN:** Route sales asks through the PO while coaching Developers on Sprint focus. | **ID:** Salurkan permintaan penjualan lewat PO sambil menjaga fokus Sprint Developers.
  - _Rationale EN_: Correct: Protects Sprint Goal focus while giving Sales a legitimate transparent intake path via the PO.
  - _Rationale ID_: Benar: Melindungi fokus Sprint Goal sekaligus memberi jalur masuk transparan lewat Product Owner.
- [   ] `opt_2`: **EN:** Build a hidden 30% buffer of untracked work each Sprint so Developers can fulfill Sales favors secretly. | **ID:** Menyisipkan cadangan kerja tersembunyi 30% tiap Sprint agar Developers dapat memenuhi permintaan Penjualan diam-diam.
  - _Rationale EN_: Hiding unprioritized work breaks Product Backlog transparency.
  - _Rationale ID_: Menyembunyikan kerja di luar backlog merusak transparansi Product Backlog.
- [   ] `opt_3`: **EN:** Tell the Sales Director that software teams cannot support commercial sales needs. | **ID:** Menyampaikan kepada Direktur Penjualan bahwa tim perangkat lunak tidak dapat mendukung kebutuhan penjualan komersial.
  - _Rationale EN_: Sales needs are valid stakeholder inputs—they simply belong in the Product Owner’s ordering process.
  - _Rationale ID_: Kebutuhan penjualan adalah masukan sah yang harus diprioritaskan oleh Product Owner.

- **Explanation (EN)**: Nobody outside the Product Owner may tell Developers to work from a different set of requirements. Routing requests through the PO balances sales agility with Sprint commitment.
- **Explanation (ID)**: Hanya Product Owner yang mengatur prioritas Product Backlog; mengarahkan permintaan ke PO menjaga fokus Sprint Goal tanpa mengabaikan kebutuhan bisnis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0031 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: An 18-person Scrum Team struggles with 35-minute Daily Scrums, sprawling Sprint Plannings, and endless merge conflicts. According to the 2020 Scrum Guide, what should the Scrum Master recommend?
- **ID Stem**: Sebuah Tim Scrum beranggotakan 18 orang kewalahan dengan Daily Scrum 35 menit, Sprint Planning yang berlarut, dan konflik kode terus-menerus. Menurut Scrum Guide 2020, apa yang sebaiknya direkomendasikan Scrum Master?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team | Clause: Scrum Team)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Split into smaller cohesive Scrum Teams sharing one Product Backlog and PO. | **ID:** Bagi menjadi Tim Scrum kecil yang kohesif dengan satu Product Backlog dan satu PO.
  - _Rationale EN_: Correct: Follows Scrum Guide 2020 guidance on splitting oversized teams while preserving one product focus.
  - _Rationale ID_: Benar: Mengikuti panduan Scrum Guide 2020 untuk memecah tim terlalu besar tanpa memecah produk.
- [   ] `opt_1`: **EN:** Extend Daily Scrum to 45 minutes so all 18 members have enough speaking time. | **ID:** Memperpanjang Daily Scrum menjadi 45 menit agar ke-18 anggota cukup waktu berbicara.
  - _Rationale EN_: Daily Scrum is strictly timeboxed to 15 minutes.
  - _Rationale ID_: Daily Scrum memiliki batas waktu ketat 15 menit.
- [   ] `opt_2`: **EN:** Split the 18 people into a Frontend Team, Backend Team, and Testing Team each with its own Product Owner. | **ID:** Memecah 18 orang menjadi Tim Frontend, Tim Backend, dan Tim Pengujian dengan masing-masing Product Owner sendiri.
  - _Rationale EN_: Component silos plus multiple Product Owners harm end-to-end value delivery.
  - _Rationale ID_: Pemecahan berdasarkan komponen dan banyak PO memecah kepemilikan nilai produk.
- [   ] `opt_3`: **EN:** Have only team leads attend Daily Scrum and Sprint Planning on behalf of the 18 members. | **ID:** Hanya mengizinkan ketua sub-tim menghadiri Daily Scrum dan Sprint Planning mewakili ke-18 anggota.
  - _Rationale EN_: Proxy attendance breaks direct Developer collaboration.
  - _Rationale ID_: Perwakilan rapat menghilangkan kolaborasi langsung seluruh Developers.

- **Explanation (EN)**: Scrum Guide 2020 states a Scrum Team is typically 10 or fewer people; if teams become too large, they should reorganize into multiple cohesive Scrum Teams focused on the same product, sharing the same Product Goal, Product Backlog, and Product Owner.
- **Explanation (ID)**: Scrum Guide 2020 menyarankan Tim Scrum berjumlah 10 orang atau kurang; tim yang terlalu besar sebaiknya dibagi menjadi beberapa Tim Scrum kohesif pada satu Product Backlog dan Product Owner yang sama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0032 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: A small startup asks a single senior lead to act as both Product Owner and Scrum Master for a Scrum Team. What primary risk should you highlight as an experienced Scrum Master?
- **ID Stem**: Sebuah startup kecil meminta satu pemimpin senior merangkap peran sebagai Product Owner sekaligus Scrum Master bagi satu Tim Scrum. Risiko utama apa yang perlu Anda soroti?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Accountabilities & Healthy Tension | Clause: Scrum Accountabilities & Healthy Tension)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Scrum Guide strictly invalidates any Sprint held by a team without three separate full-time salaries. | **ID:** Scrum Guide membatalkan keabsahan Sprint jika tidak ada tiga gaji penuh waktu yang terpisah.
  - _Rationale EN_: Scrum defines accountabilities, not HR job titles—though combining PO+SM is discouraged due to tension.
  - _Rationale ID_: Scrum mendefinisikan akuntabilitas, bukan jabatan HR, meski perangkapan PO+SM tidak disarankan.
- [   ] `opt_1`: **EN:** Developers would be legally barred from writing unit tests when PO and SM share one person. | **ID:** Developers dilarang menulis unit test apabila peran PO dan SM dipegang satu orang.
  - _Rationale EN_: Unit testing is unaffected directly by who fills PO/SM.
  - _Rationale ID_: Penulisan unit test tidak bergantung pada hal tersebut.
- [   ] `opt_2`: **EN:** There is zero risk because Product Owner and Scrum Master have identical responsibilities. | **ID:** Tidak ada risiko sama sekali karena Product Owner dan Scrum Master memiliki tanggung jawab yang identik.
  - _Rationale EN_: PO (maximizing product value) and SM (establishing Scrum effectiveness) are distinct accountabilities.
  - _Rationale ID_: PO dan SM adalah dua akuntabilitas berbeda yang saling menyeimbangkan.
- [KEY] `opt_3`: **EN:** Scope pressure may override the Scrum Master duty to protect quality and coaching. | **ID:** Tekanan lingkup dapat mengalahkan kewajiban Scrum Master menjaga mutu dan pembinaan.
  - _Rationale EN_: Correct: Accurately explains the healthy tension between PO value push and SM process/sustainability stewardship.
  - _Rationale ID_: Benar: Menjelaskan ketegangan sehat antara dorongan nilai PO dan penjagaan proses empiris SM.

- **Explanation (EN)**: Scrum balances value urgency (Product Owner) with sustainable empiricism and coaching (Scrum Master). Combining both in one person risks sacrificing Definition of Done or psychological safety under delivery pressure.
- **Explanation (ID)**: Scrum menyeimbangkan dorongan nilai (PO) dan keberlanjutan proses empiris (SM). Perangkapan keduanya berisiko mengorbankan kualitas saat tenggat mendesak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0033 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: Halfway through a Sprint, Developers discover they must refactor an internal caching class and add three new technical tasks to achieve the Sprint Goal. Who has authority to update the Sprint Backlog plan?
- **ID Stem**: Di tengah Sprint, Developers menyadari perlu melakukan refactoring kelas cache internal dan menambah tiga tugas teknis baru demi mencapai Sprint Goal. Siapa yang berwenang memperbarui rencana Sprint Backlog?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Sprint Backlog | Clause: Scrum Artifacts — Sprint Backlog)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Only the Scrum Master after checking burndown variance. | **ID:** Hanya Scrum Master setelah memeriksa selisih grafik burndown.
  - _Rationale EN_: The Scrum Master does not manage Sprint Backlog tasks.
  - _Rationale ID_: Scrum Master tidak mengendalikan tugas teknis Sprint Backlog.
- [   ] `opt_1`: **EN:** Nobody—the Sprint Backlog is frozen at the end of Sprint Planning. | **ID:** Tidak seorang pun—Sprint Backlog dibekukan total setelah Sprint Planning berakhir.
  - _Rationale EN_: The Sprint Backlog is a living emergent plan, not frozen.
  - _Rationale ID_: Sprint Backlog adalah rencana dinamis yang berkembang sepanjang Sprint, bukan dokumen beku.
- [KEY] `opt_2`: **EN:** The Developers, who continuously adapt their Sprint Backlog plan. | **ID:** Para Developers, yang terus menyesuaikan rencana Sprint Backlog.
  - _Rationale EN_: Correct: Developers own the Sprint Backlog ("How") and adapt it daily.
  - _Rationale ID_: Benar: Developers memiliki Sprint Backlog dan menyesuaikannya sepanjang Sprint.
- [   ] `opt_3`: **EN:** Only the Change Control Board after formal budget approval. | **ID:** Hanya Change Control Board setelah persetujuan anggaran resmi.
  - _Rationale EN_: CCB does not micromanage Sprint Backlog tasks.
  - _Rationale ID_: CCB tidak mengatur tugas teknis harian di dalam Sprint Backlog.

- **Explanation (EN)**: Per Scrum Guide 2020: "The Sprint Backlog is a plan by and for the Developers... updated throughout the Sprint as more is learned."
- **Explanation (ID)**: Scrum Guide 2020 menyatakan bahwa Sprint Backlog disusun oleh dan untuk Developers serta diperbarui sepanjang Sprint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0034 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: HR proposes tying annual developer bonuses to the individual number of story points each Developer moves to "Done" per Sprint. What impact should the Scrum Master warn HR about?
- **ID Stem**: Divisi HR mengusulkan mengaitkan bonus tahunan pengembang dengan jumlah story point individu yang diselesaikan tiap Developer per Sprint. Dampak apa yang perlu diperingatkan Scrum Master kepada HR?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Team Accountability & Organizational Incentives | Clause: Team Accountability & Organizational Incentives)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It increases psychological safety by making individual efficiency metrics transparent. | **ID:** Hal itu meningkatkan keamanan psikologis karena metrik efisiensi individu menjadi transparan.
  - _Rationale EN_: Individual leaderboard incentives reduce safety and collaboration.
  - _Rationale ID_: Kompetisi metrik individu justru menurunkan rasa aman dan kolaborasi.
- [KEY] `opt_1`: **EN:** It drives point inflation and discourages cross-team helping and code review. | **ID:** Hal itu memicu inflasi poin dan melemahkan saling bantu serta tinjauan kode.
  - _Rationale EN_: Correct: Goodhart’s Law—individual story-point incentives destroy team collaboration.
  - _Rationale ID_: Benar: Insentif poin individu merusak kolaborasi tim dan memicu manipulasi estimasi.
- [   ] `opt_2`: **EN:** It eliminates the need for a Product Owner because Developers will prioritize big stories automatically. | **ID:** Hal itu meniadakan kebutuhan akan Product Owner karena Developers otomatis memilih story besar.
  - _Rationale EN_: Does not replace PO; rather, it corrupts backlog value.
  - _Rationale ID_: Tidak menggantikan PO, justru merusak fokus nilai produk.
- [   ] `opt_3`: **EN:** It aligns strictly with Scrum Guide 2020 provided story points are calibrated via Fibonacci numbers. | **ID:** Hal itu sepenuhnya selaras dengan Scrum Guide 2020 asalkan story point memakai deret Fibonacci.
  - _Rationale EN_: Scrum Guide does not even prescribe story points, and individual quotas harm teamwork.
  - _Rationale ID_: Scrum Guide tidak mewajibkan story point, dan kuota individu merusak kerja tim.

- **Explanation (EN)**: When metrics become individual compensation targets, Developers inflate estimates and avoid pairing/mentoring/testing—harming product quality and team cohesion.
- **Explanation (ID)**: Ketika metrik estimasi dijadikan target bonus individu, pengembang cenderung menggembungkan poin dan enggan membantu rekan tim.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0035 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: On Day 5 of a Sprint, the CEO emails Developers directly requesting a custom investor report by tomorrow morning. The Developers ask the Scrum Master what to do. What is the right guidance?
- **ID Stem**: Pada Hari ke-5 Sprint, CEO mengirim email langsung ke Developers meminta laporan investor khusus untuk besok pagi. Para Developers bertanya kepada Scrum Master apa yang harus dilakukan. Arahan mana yang tepat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: Scrum Team — Product Owner)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Align priority with the Product Owner and assess Sprint Goal trade-offs. | **ID:** Selaraskan prioritas bersama Product Owner dan nilai dampaknya pada Sprint Goal.
  - _Rationale EN_: Correct: Honors Product Owner accountability and Sprint Goal transparency without ignoring executive urgency.
  - _Rationale ID_: Benar: Menghormati kewenangan PO dan transparansi Sprint Goal tanpa mengabaikan urgensi eksekutif.
- [   ] `opt_1`: **EN:** Shield the Sprint Backlog from stakeholder requests until Sprint Review so current capacity commitments stay intact. | **ID:** Membekukan Sprint Backlog dari permintaan pemangku kepentingan hingga Sprint Review agar kapasitas awal terjaga.
  - _Rationale EN_: Refusing executive dialogue without engaging the Product Owner creates organizational friction instead of shared prioritization.
  - _Rationale ID_: Menutup dialog tanpa melibatkan Product Owner memicu ketegangan organisasi alih-alih penyelarasan nilai.
- [   ] `opt_2`: **EN:** Instruct Developers to execute the CEO’s request immediately without notifying the Product Owner. | **ID:** Memerintahkan Developers langsung mengerjakan permintaan CEO tanpa memberi tahu Product Owner.
  - _Rationale EN_: Bypasses Product Owner accountability.
  - _Rationale ID_: Melangkahi akuntabilitas Product Owner.
- [   ] `opt_3`: **EN:** Cancel the Sprint unilaterally as Scrum Master so the CEO can use the team. | **ID:** Membatalkan Sprint secara sepihak sebagai Scrum Master agar CEO dapat memakai tim.
  - _Rationale EN_: Scrum Master cannot cancel Sprints.
  - _Rationale ID_: Scrum Master tidak berwenang membatalkan Sprint.

- **Explanation (EN)**: All new requirements flow through the Product Owner, who evaluates business urgency with the CEO and collaborates with Developers on Sprint Goal impact or potential scope trade-offs.
- **Explanation (ID)**: Seluruh permintaan baru disalurkan lewat Product Owner untuk dinilai urgensinya bersama CEO dan dibahas dampaknya terhadap Sprint Goal bersama Developers.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0036 — accountabilities | L3 (Analyze / situational_judgment)

- **EN Stem**: Developers bring two issues to the Scrum Master: (1) a broken local unit-test script in the repository, and (2) a 3-week IT procurement wait for test environment credentials. How should the Scrum Master respond?
- **ID Stem**: Developers membawa dua masalah kepada Scrum Master: (1) skrip unit test lokal di repositori rusak, dan (2) antrean persetujuan pengadaan TI selama 3 minggu untuk kredensial lingkungan uji. Bagaimana Scrum Master harus merespons?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Master Accountability | Clause: Scrum Master Accountability)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Fix the local repository test script personally and ask Developers to negotiate with IT procurement. | **ID:** Memperbaiki sendiri skrip tes di repositori dan meminta Developers bernegosiasi dengan divisi pengadaan TI.
  - _Rationale EN_: Reverses roles: SM acts as coder while leaving organizational bottlenecks on Developers.
  - _Rationale ID_: Terbalik peran: SM mengerjakan tugas teknis sementara hambatan organisasi dibebankan ke Developers.
- [   ] `opt_1`: **EN:** Resolve neither issue so the Scrum Team practices total self-reliance. | **ID:** Tidak membantu kedua masalah tersebut agar Tim Scrum berlatih kemandirian penuh.
  - _Rationale EN_: Abdicates the Scrum Master’s core duty to cause the removal of impediments.
  - _Rationale ID_: Mengabaikan kewajiban inti Scrum Master dalam membantu penghapusan hambatan.
- [   ] `opt_2`: **EN:** Take over both issues permanently so Developers focus solely on writing feature code. | **ID:** Mengambil alih kedua masalah secara permanen agar Developers hanya menulis kode fitur.
  - _Rationale EN_: Developers own engineering tooling and build health.
  - _Rationale ID_: Developers bertanggung jawab atas kesehatan alat dan kode teknik mereka sendiri.
- [KEY] `opt_3`: **EN:** Let Developers fix the local script while SM tackles the 3-week IT queue. | **ID:** Developers memperbaiki skrip lokal sementara SM mengatasi antrean TI 3 minggu.
  - _Rationale EN_: Correct: Separates internal Developer engineering ownership from systemic organizational impediments.
  - _Rationale ID_: Benar: Membedakan tanggung jawab teknis internal Developers dari hambatan organisasi lintas unit.

- **Explanation (EN)**: The Scrum Master causes the removal of organizational impediments beyond the team’s immediate control while coaching Developers to own their internal technical practices.
- **Explanation (ID)**: Scrum Master berperan mendorong penghapusan hambatan sistemik/organisasi di luar kendali tim sambil membina Developers memiliki praktik teknisnya sendiri.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0037 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: After a Sprint yields zero usable value because requirements were vague and integration testing was rushed, stakeholders ask who is accountable. What is the accurate Scrum answer?
- **ID Stem**: Setelah sebuah Sprint menghasilkan nol nilai yang dapat digunakan karena kebutuhan kabur dan uji integrasi tergesa-gesa, pemangku kepentingan bertanya siapa yang bertanggung jawab. Apa jawaban Scrum yang akurat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team | Clause: Scrum Team)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Only the Developers, since coding and testing happen inside engineering. | **ID:** Hanya Developers, karena pengkodean dan pengujian terjadi di bagian teknik.
  - _Rationale EN_: Ignores Product Owner clarity and whole-team collaboration.
  - _Rationale ID_: Mengabaikan peran kejelasan Product Owner dan kolaborasi satu tim.
- [   ] `opt_1`: **EN:** External stakeholders, because they did not provide an upfront signed specification. | **ID:** Pemangku kepentingan eksternal, karena tidak menyerahkan spesifikasi bertanda tangan di awal.
  - _Rationale EN_: The Scrum Team owns collaborating with stakeholders to clarify needs empirically.
  - _Rationale ID_: Tim Scrum bertanggung jawab berkolaborasi dengan pemangku kepentingan untuk memperjelas kebutuhan.
- [KEY] `opt_2`: **EN:** The entire Scrum Team collectively owns creating a valuable, useful Increment every Sprint. | **ID:** Seluruh Tim Scrum secara kolektif bertanggung jawab menciptakan Inkremen yang bernilai setiap Sprint.
  - _Rationale EN_: Correct: Scrum Guide 2020 establishes collective Scrum Team accountability for value.
  - _Rationale ID_: Benar: Scrum Guide 2020 menetapkan akuntabilitas kolektif seluruh Tim Scrum atas nilai Inkremen.
- [   ] `opt_3`: **EN:** Only the Scrum Master, because the Scrum Master guarantees every Sprint hits 100% completion. | **ID:** Hanya Scrum Master, karena Scrum Master menjamin setiap Sprint mencapai 100% penyelesaian.
  - _Rationale EN_: Scrum Masters enable effectiveness, not guarantee delivery alone.
  - _Rationale ID_: Scrum Master memfasilitasi efektivitas, bukan penanggung tunggal penyelesaian fitur.

- **Explanation (EN)**: Per Scrum Guide 2020: "The entire Scrum Team is accountable for creating a valuable, useful Increment every Sprint."
- **Explanation (ID)**: Scrum Guide 2020 menegaskan bahwa seluruh Tim Scrum bersama-sama bertanggung jawab menciptakan Inkremen yang bernilai setiap Sprint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0038 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: A Product Owner orders the top of the Product Backlog exclusively with easy cosmetic UI tweaks so early Sprints look productive, leaving high-uncertainty core payment capabilities at the bottom. How should the Scrum Master coach the Product Owner?
- **ID Stem**: Seorang Product Owner mengurutkan bagian atas Product Backlog hanya dengan perbaikan kosmetik UI yang mudah agar Sprint awal tampak produktif, sementara fitur pembayaran inti yang penuh ketidakpastian ditaruh di bawah. Bagaimana Scrum Master melatih Product Owner?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Maximizing Value & Product Backlog Management | Clause: Maximizing Value & Product Backlog Management)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask Developers to refuse estimating cosmetic UI items during Sprint Planning. | **ID:** Meminta Developers menolak mengestimasi item kosmetik UI saat Sprint Planning.
  - _Rationale EN_: Artificial boycotts create friction instead of coaching value discovery.
  - _Rationale ID_: Boikot sepihak memicu gesekan alih-alih membina pemahaman nilai.
- [KEY] `opt_1`: **EN:** Coach the PO to prioritize value and validate risky assumptions early. | **ID:** Latih PO memprioritaskan nilai dan menguji asumsi berisiko sejak dini.
  - _Rationale EN_: Correct: Ordering by ease delays real value and risk discovery.
  - _Rationale ID_: Benar: Mengurutkan berdasarkan kemudahan menunda nilai nyata dan penemuan risiko utama.
- [   ] `opt_2`: **EN:** Reorder the Product Backlog yourself overnight so the payment features sit at the top. | **ID:** Mengurutkan ulang sendiri Product Backlog pada malam hari agar fitur pembayaran berada di atas.
  - _Rationale EN_: Scrum Master coaches; only the PO orders the Product Backlog.
  - _Rationale ID_: Scrum Master membimbing; hanya PO yang berwenang mengurutkan Product Backlog.
- [   ] `opt_3`: **EN:** Agree with the strategy because high story-completion percentages build executive morale. | **ID:** Menyetujui strategi tersebut karena persentase penyelesaian story yang tinggi membangun moral eksekutif.
  - _Rationale EN_: Vanity completion metrics mask high-risk product failure.
  - _Rationale ID_: Metrik semu menyembunyikan risiko kegagalan produk inti.

- **Explanation (EN)**: Effective Product Owners maximize value by ordering the Product Backlog around customer outcomes, Unrealized Value experiments, and early risk retirement—not easy output counts.
- **Explanation (ID)**: Product Owner yang efektif memaksimalkan nilai dengan memprioritaskan hasil bagi pelanggan dan validasi asumsi risiko sejak awal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0039 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: An executive requests a 6-month build of an AI chatbot assumed to cut support tickets by 40%. Using Evidence-Based Management (EBM), what should the Scrum Team propose first?
- **ID Stem**: Seorang eksekutif meminta pembangunan chatbot AI selama 6 bulan yang diasumsikan mampu memangkas tiket dukungan hingga 40%. Menggunakan Evidence-Based Management (EBM), apa yang sebaiknya diusulkan Tim Scrum lebih dulu?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Experiment Loop | Clause: Experiment Loop)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Formulate a measurable value hypothesis and test ticket deflection on 5% traffic via a short EBM experiment. | **ID:** Rumuskan hipotesis nilai terukur dan uji penurunan tiket pada 5% trafik melalui eksperimen EBM singkat.
  - _Rationale EN_: Correct: EBM uses small hypothesis-measure-adapt loops to validate Unrealized Value before large investment.
  - _Rationale ID_: Benar: EBM menggunakan eksperimen kecil berbasis hipotesis untuk memvalidasi nilai sebelum investasi besar.
- [   ] `opt_1`: **EN:** Commit to the full 6-month chatbot build immediately so all edge cases are covered at launch. | **ID:** Langsung berkomitmen membangun chatbot penuh selama 6 bulan agar seluruh kasus khusus tercakup saat peluncuran.
  - _Rationale EN_: Risks six months of wasted effort if users bypass the chatbot.
  - _Rationale ID_: Berisiko membuang enam bulan kerja jika pengguna ternyata tidak memakai chatbot.
- [   ] `opt_2`: **EN:** Measure success purely by the number of intents trained inside the chatbot model. | **ID:** Mengukur keberhasilan semata dari jumlah intent yang dilatih di dalam model chatbot.
  - _Rationale EN_: Intent count is an activity output, not customer/business outcome.
  - _Rationale ID_: Jumlah intent hanyalah output teknis, bukan outcome penurunan beban dukungan.
- [   ] `opt_3`: **EN:** Ask the Scrum Master to approve a fixed 40% ticket-reduction SLA guarantee upfront. | **ID:** Meminta Scrum Master menyetujui jaminan SLA tetap penurunan tiket 40% sejak awal.
  - _Rationale EN_: Outcomes in complex domains are validated empirically, never guaranteed blindly upfront.
  - _Rationale ID_: Hasil pada domain kompleks divalidasi secara empiris, bukan dijamin secara kaku di muka.

- **Explanation (EN)**: EBM replaces speculative long-term plans with Experiment Loops: Form a hypothesis -> Run a small experiment -> Inspect measures -> Adapt goals or approach.
- **Explanation (ID)**: EBM mengganti rencana spekulatif jangka panjang dengan siklus eksperimen hipotesis-ukur-adaptasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0040 — value_delivery | L3 (Analyze / situational_judgment)

- **EN Stem**: A Scrum Team completes Done Increments every two weeks, but features sit idle in staging for five weeks awaiting a monthly manual Change Advisory Board (CAB) review. Which EBM area is impaired and what helps most?
- **ID Stem**: Sebuah Tim Scrum menyelesaikan Inkremen Done tiap dua minggu, tetapi fitur menganggur di staging lima minggu menunggu tinjauan manual Change Advisory Board (CAB) bulanan. Area EBM mana yang terhambat dan apa solusinya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Key Value Areas — Time-to-Market | Clause: Key Value Areas — Time-to-Market)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch to 6-week Sprints so Sprint Reviews match the monthly CAB cadence. | **ID:** Mengubah Sprint menjadi 6 minggu agar Sprint Review cocok dengan jadwal CAB bulanan.
  - _Rationale EN_: Exceeds max Sprint duration and slows feedback instead of removing the release bottleneck.
  - _Rationale ID_: Melampaui batas waktu Sprint dan tidak memperbaiki kemacetan rilis.
- [   ] `opt_1`: **EN:** Deploy releases silently without informing compliance or change governance. | **ID:** Melakukan deployment diam-diam tanpa memberi tahu pihak kepatuhan maupun tata kelola perubahan.
  - _Rationale EN_: Bypassing governance secretly creates audit violations.
  - _Rationale ID_: Melewati tata kelola secara sembunyi-sembunyi melanggar aturan audit.
- [   ] `opt_2`: **EN:** Stop creating Done Increments until the CAB meets. | **ID:** Berhenti membuat Inkremen Done sampai rapat CAB tiba.
  - _Rationale EN_: Halting integration increases batch size and defect risk.
  - _Rationale ID_: Menahan integrasi justru memperbesar ukuran batch dan risiko cacat.
- [KEY] `opt_3`: **EN:** Time-to-Market (T2M)—automate release checks to reduce CAB batch delay. | **ID:** Time-to-Market (T2M)—otomatisasi pemeriksaan rilis untuk memangkas antrean CAB.
  - _Rationale EN_: Correct: Release batching and CAB delay directly inflate T2M; automated guardrails unlock fast safe learning.
  - _Rationale ID_: Benar: Antrean CAB bulanan memperpanjang T2M; otomatisasi kontrol membuka rilis cepat yang aman.

- **Explanation (EN)**: Time-to-Market measures how quickly an organization can learn from experiments and deliver value to users. Monthly manual CAB gates bottleneck T2M; automated compliance pipelines preserve safety at high frequency.
- **Explanation (ID)**: Time-to-Market mengukur kecepatan organisasi menyampaikan nilai dan belajar dari pengguna. Mengotomatisasi kontrol kepatuhan memangkas waktu tunggu CAB tanpa mengorbankan keamanan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0041 — value_delivery | L2 (Evaluate / conceptual)

- **EN Stem**: Over six months, a Scrum Team’s velocity rose from 20 to 42 story points per Sprint, yet active customer retention dropped by 15% and support complaints doubled. What should the team conclude?
- **ID Stem**: Selama enam bulan, velocity Tim Scrum meningkat dari 20 menjadi 42 story point per Sprint, namun retensi pelanggan aktif turun 15% dan keluhan dukungan naik dua kali lipat. Apa kesimpulan yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Output vs Outcome & Current Value | Clause: Output vs Outcome & Current Value)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The team should aim for 60 story points per Sprint to reverse the retention drop. | **ID:** Tim harus menargetkan 60 story point per Sprint untuk membalikkan penurunan retensi.
  - _Rationale EN_: Building even more unwanted features faster worsens product bloat.
  - _Rationale ID_: Membangun lebih banyak fitur yang kurang tepat sasaran memperparah masalah.
- [   ] `opt_1`: **EN:** Story point estimation formulas must be replaced with hours immediately. | **ID:** Rumus estimasi story point harus segera diganti dengan satuan jam.
  - _Rationale EN_: Changing estimation units does not address product-market misalignment.
  - _Rationale ID_: Mengganti satuan estimasi tidak menyelesaikan ketidaksesuaian nilai produk.
- [KEY] `opt_2`: **EN:** Higher output velocity never guarantees customer value; inspect Current Value and user outcomes. | **ID:** Peningkatan velocity output tidak menjamin nilai pelanggan; tinjau Current Value dan outcome pengguna.
  - _Rationale EN_: Correct: Outputs (story points) can accelerate even while delivering the wrong features or poor UX.
  - _Rationale ID_: Benar: Output dapat meningkat meskipun fitur yang dirilis tidak menjawab kebutuhan pelanggan.
- [   ] `opt_3`: **EN:** The Scrum Team is performing brilliantly because velocity more than doubled. | **ID:** Tim Scrum berkinerja sangat baik karena velocity meningkat lebih dari dua kali lipat.
  - _Rationale EN_: Confuses internal estimation output with external customer value.
  - _Rationale ID_: Menyamakan output estimasi internal dengan nilai nyata bagi pelanggan.

- **Explanation (EN)**: EBM and PSM II stress that velocity is an internal planning measure—not a value metric. Outcomes (customer retention, satisfaction, usage) determine true success.
- **Explanation (ID)**: EBM dan PSM II menegaskan bahwa velocity bukan ukuran nilai; keberhasilan diukur melalui outcome nyata pada pengguna dan bisnis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0042 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: Team A and Team B both contribute Increments to the same fintech web application. Team A’s Definition of Done includes automated security scanning and load testing, whereas Team B skips both to finish more stories. What does the Scrum Guide require?
- **ID Stem**: Tim A dan Tim B sama-sama menyumbang Inkremen untuk aplikasi web fintech yang sama. Definition of Done Tim A mencakup pemindaian keamanan otomatis dan uji beban, sedangkan Tim B melewatkan keduanya demi menuntaskan lebih banyak story. Apa yang disyaratkan Scrum Guide?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Commitment: Definition of Done | Clause: Commitment: Definition of Done)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Product Owner writes separate Definitions of Done secretly for each team. | **ID:** Product Owner menulis Definition of Done terpisah secara tertutup untuk tiap tim.
  - _Rationale EN_: DoD is created transparently by the Developers (or aligned across teams/org standards), not secretly by PO.
  - _Rationale ID_: DoD disepakati secara transparan lintas tim bersama standar organisasi, bukan secara tertutup oleh PO.
- [KEY] `opt_1`: **EN:** Both teams must mutually define and follow a shared baseline Definition of Done. | **ID:** Kedua tim wajib menyepakati dan mematuhi satu Definition of Done dasar bersama.
  - _Rationale EN_: Correct: Multiple Scrum Teams working on one product must mutually define and follow one shared DoD.
  - _Rationale ID_: Benar: Beberapa Tim Scrum pada satu produk wajib menyepakati dan mematuhi satu DoD bersama.
- [   ] `opt_2`: **EN:** Team A must lower its DoD to match Team B so Sprint velocity comparisons stay uniform. | **ID:** Tim A harus menurunkan DoD-nya agar menyamai Tim B supaya perbandingan velocity tetap seragam.
  - _Rationale EN_: Lowering quality exposes the shared product to security defects.
  - _Rationale ID_: Menurunkan standar kualitas membahayakan keamanan produk bersama.
- [   ] `opt_3`: **EN:** Each team keeps completely independent Definitions of Done as long as code compiles. | **ID:** Setiap tim mempertahankan Definition of Done masing-masing selama kode dapat dikompilasi.
  - _Rationale EN_: Inconsistent DoDs break combined Increment integrity.
  - _Rationale ID_: DoD yang tidak seragam merusak integritas Inkremen gabungan.

- **Explanation (EN)**: Per Scrum Guide 2020: "If there are multiple Scrum Teams working together on a product, they must mutually define and comply with the same Definition of Done."
- **Explanation (ID)**: Scrum Guide 2020 menyatakan bahwa jika beberapa Tim Scrum bekerja pada satu produk yang sama, mereka wajib bersama-sama menetapkan dan mematuhi Definition of Done yang sama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0043 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: Developers propose organizing the next three Sprints by architectural layer: Sprint 1 builds only database tables, Sprint 2 builds backend APIs, and Sprint 3 builds the user interface. What flaw should the Scrum Master highlight?
- **ID Stem**: Developers mengusulkan pembagian tiga Sprint berikutnya berdasarkan lapisan arsitektur: Sprint 1 hanya membuat tabel basis data, Sprint 2 hanya API backend, dan Sprint 3 baru antarmuka pengguna. Kelemahan apa yang perlu disoroti Scrum Master?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Delivering Done Increments & Slicing | Clause: Delivering Done Increments & Slicing)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Horizontal layers deliver no inspectable product value until Sprint 3; slice vertically end-to-end every Sprint. | **ID:** Lapisan horizontal tidak menghasilkan nilai produk terinspeksi hingga Sprint 3; potong secara vertikal tiap Sprint.
  - _Rationale EN_: Correct: Vertical slicing enables stakeholder inspection and early risk discovery every Sprint.
  - _Rationale ID_: Benar: Irisan vertikal memungkinkan inspeksi pengguna dan penemuan risiko sejak Sprint pertama.
- [   ] `opt_1`: **EN:** Database tables cannot be designed in a two-week timebox under Scrum rules. | **ID:** Tabel basis data dilarang dirancang dalam batas waktu dua minggu menurut aturan Scrum.
  - _Rationale EN_: Database work happens inside Sprints—just paired vertically with API and UI slices.
  - _Rationale ID_: Pekerjaan basis data tetap dikerjakan di Sprint, namun dipadukan secara vertikal dengan API dan UI.
- [   ] `opt_2`: **EN:** Horizontal layers violate Kanban WIP limits unless there are four separate Sprint Backlogs. | **ID:** Lapisan horizontal melanggar batas WIP Kanban kecuali ada empat Sprint Backlog terpisah.
  - _Rationale EN_: The core issue is lack of potentially releasable user value, not number of backlogs.
  - _Rationale ID_: Isu utamanya adalah tidak adanya Inkremen bernilai pengguna di tiap Sprint.
- [   ] `opt_3`: **EN:** There is no flaw—horizontal architecture Sprints are recommended before any UI work begins. | **ID:** Tidak ada kelemahan—Sprint lapisan arsitektur horizontal memang dianjurkan sebelum pekerjaan UI dimulai.
  - _Rationale EN_: Deferring user-facing validation until Sprint 3 recreates waterfall.
  - _Rationale ID_: Menunda validasi pengguna hingga Sprint 3 mengembalikan pola waterfall.

- **Explanation (EN)**: Vertical slicing delivers thin end-to-end user capabilities each Sprint so stakeholders can inspect real working software at every Sprint Review.
- **Explanation (ID)**: Irisan vertikal (vertical slicing) menghasilkan kapabilitas ujung-ke-ujung yang dapat diuji dan dinilai pemangku kepentingan di setiap Sprint Review.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0044 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: A Scrum Team applying Kanban calculates from historical Cycle Time scatterplots that 85% of Product Backlog items move from "In Progress" to "Done" within 7 days or less. Which statement accurately describes this metric?
- **ID Stem**: Sebuah Tim Scrum yang menerapkan Kanban menghitung dari diagram sebar Cycle Time historis bahwa 85% item Product Backlog berpindah dari "In Progress" ke "Done" dalam 7 hari atau kurang. Pernyataan mana yang paling tepat menggambarkan metrik ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Service Level Expectation (SLE) | Clause: Service Level Expectation (SLE))

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It is a mandatory contractual penalty clause that fines Developers if any single item hits 8 days. | **ID:** Metrik ini adalah klausul penalti kontrak wajib yang mendenda Developers jika satu item mencapai 8 hari.
  - _Rationale EN_: SLE is a probabilistic forecast and flow-aging trigger, not a punitive SLA penalty.
  - _Rationale ID_: SLE adalah prakiraan probabilistik untuk pengelolaan alur, bukan denda SLA.
- [   ] `opt_1`: **EN:** It measures Sprint velocity in story points completed per Developer. | **ID:** Metrik ini mengukur velocity Sprint dalam satuan story point yang diselesaikan per Developer.
  - _Rationale EN_: SLE uses elapsed Cycle Time days, not story points.
  - _Rationale ID_: SLE memakai hari kalender Cycle Time, bukan story point.
- [   ] `opt_2`: **EN:** It guarantees that 100% of future items will finish in exactly 7 days. | **ID:** Metrik ini menjamin 100% item di masa depan selesai tepat dalam 7 hari.
  - _Rationale EN_: 85% probability explicitly recognizes 15% tail variance.
  - _Rationale ID_: Probabilitas 85% secara sadar mengakui adanya 15% item yang dapat melampaui 7 hari.
- [KEY] `opt_3`: **EN:** Service Level Expectation (SLE) forecasting 85% completion probability within 7 days. | **ID:** Service Level Expectation (SLE) yang memprakirakan 85% item selesai dalam 7 hari.
  - _Rationale EN_: Correct: SLE pairs an elapsed duration with a percentile probability based on empirical Cycle Time.
  - _Rationale ID_: Benar: SLE memadukan durasi waktu dan persentil probabilitas berbasis data Cycle Time empiris.

- **Explanation (EN)**: In the Kanban Guide for Scrum Teams, a Service Level Expectation (SLE) forecasts how long an item should take to flow from Started to Done (e.g., 85% within 7 days) and helps flag aging items early.
- **Explanation (ID)**: Dalam Kanban Guide for Scrum Teams, Service Level Expectation (SLE) memprakirakan durasi penyelesaian item dengan tingkat persentil probabilitas untuk mendeteksi item menua (aging) lebih dini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0045 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: While reviewing the board at Daily Scrum, Developers see Item #42 has aged 9 days against their 6-day Service Level Expectation (SLE), while three newer items started yesterday are moving faster. What is the best action?
- **ID Stem**: Saat meninjau papan kerja di Daily Scrum, Developers melihat Item #42 telah menua 9 hari melampaui Service Level Expectation (SLE) 6 hari, sementara tiga item baru yang dimulai kemarin melaju lebih cepat. Tindakan terbaik adalah?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Work Item Age & Flow Management | Clause: Work Item Age & Flow Management)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Reset Item #42’s start date on the board to today so it no longer violates the 6-day SLE. | **ID:** Mengatur ulang tanggal mulai Item #42 di papan menjadi hari ini agar tidak lagi melanggar SLE 6 hari.
  - _Rationale EN_: Falsifying board timestamps destroys transparency.
  - _Rationale ID_: Memanipulasi tanggal mulai merusak transparansi data alur.
- [   ] `opt_1`: **EN:** Pull two additional fresh backlog items so total throughput stays high. | **ID:** Mengambil dua item backlog baru tambahan agar total throughput tetap tinggi.
  - _Rationale EN_: Adding more WIP starves the blocked aging item further.
  - _Rationale ID_: Menambah WIP baru makin menelantarkan item yang tersendat.
- [KEY] `opt_2`: **EN:** Swarm on Item #42 in Daily Scrum to unblock, pair, or split it with the PO. | **ID:** Fokuskan tim pada Item #42 di Daily Scrum untuk membuka hambatan atau memecahnya.
  - _Rationale EN_: Correct: Work Item Age is a leading indicator enabling intervention before Sprint failure.
  - _Rationale ID_: Benar: Work Item Age adalah indikator dini untuk segera membuka hambatan sebelum Sprint berakhir.
- [   ] `opt_3`: **EN:** Defer root-cause inspection of Item #42 until the Sprint Retrospective while completing newer items first. | **ID:** Menunda peninjauan akar masalah Item #42 hingga Sprint Retrospective sambil menuntaskan item baru lebih dulu.
  - _Rationale EN_: Waiting until Sprint Retrospective forfeits timely adaptation while WIP age continues accumulating risk.
  - _Rationale ID_: Menunggu hingga Retrospektif membiarkan keterlambatan berlanjut tanpa adaptasi tepat waktu.

- **Explanation (EN)**: Work Item Age is an active, real-time flow metric (unlike completed Cycle Time). Inspecting aging items in Daily Scrum triggers timely swarming before items miss the Sprint.
- **Explanation (ID)**: Work Item Age adalah metrik aktif real-time yang memicu tindakan kolaboratif cepat di Daily Scrum sebelum item gagal diselesaikan dalam Sprint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0046 — value_delivery | L3 (Analyze / situational_judgment)

- **EN Stem**: Two Product Backlog items require equal effort (1 Sprint): Feature A is an internal UI polish saving 5 minutes/week for admins, while Feature B avoids a $50,000/month statutory regulatory fine starting in 6 weeks. How should the Product Owner order them?
- **ID Stem**: Dua item Product Backlog memerlukan usaha setara (1 Sprint): Fitur A adalah pemolesan UI internal yang menghemat 5 menit/minggu bagi admin, sedangkan Fitur B menghindari denda regulasi wajib $50.000/bulan yang berlaku 6 minggu lagi. Bagaimana Product Owner sebaiknya mengurutkannya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Ordering the Product Backlog | Clause: Ordering the Product Backlog)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Let Developers pick whichever feature uses newer frontend frameworks. | **ID:** Membiarkan Developers memilih fitur mana pun yang memakai kerangka kerja frontend lebih baru.
  - _Rationale EN_: Technology preference does not override regulatory Cost of Delay.
  - _Rationale ID_: Preferensi teknologi tidak mengalahkan urgensi regulasi.
- [KEY] `opt_1`: **EN:** Place Feature B first in the Product Backlog due to its high regulatory Cost of Delay and deadline. | **ID:** Tempatkan Fitur B di urutan teratas Product Backlog karena tingginya Cost of Delay dan tenggat regulasi.
  - _Rationale EN_: Correct: Ordering incorporates value, risk, and urgency (Cost of Delay).
  - _Rationale ID_: Benar: Pengurutan backlog mempertimbangkan nilai, risiko, dan urgensi waktu (Cost of Delay).
- [   ] `opt_2`: **EN:** Build Feature A first because internal admins are ready for UAT today. | **ID:** Membangun Fitur A lebih dulu karena admin internal siap melakukan UAT hari ini.
  - _Rationale EN_: Convenience of testing ignores $50,000/month financial exposure.
  - _Rationale ID_: Kemudahan UAT mengabaikan eksposur denda $50.000/bulan.
- [   ] `opt_3`: **EN:** Split both features 50/50 inside the same Sprint so neither completes until Week 4. | **ID:** Membagi keduanya 50/50 di dalam Sprint yang sama sehingga keduanya baru selesai di Minggu ke-4.
  - _Rationale EN_: Splitting focus risks missing the statutory compliance testing window.
  - _Rationale ID_: Membagi fokus berisiko mengganggu waktu pengujian kepatuhan wajib.

- **Explanation (EN)**: Value-based ordering weighs economic impact, risk reduction, and time criticality (Cost of Delay) to protect organizational outcomes.
- **Explanation (ID)**: Pengurutan berbasis nilai menimbang dampak ekonomi, pengurangan risiko, dan urgensi waktu (Cost of Delay).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0047 — value_delivery | L2 (Evaluate / conceptual)

- **EN Stem**: Which metric provides genuine evidence of Current Value (CV) in Evidence-Based Management rather than an internal activity or vanity metric?
- **ID Stem**: Metrik mana yang memberikan bukti nyata Current Value (CV) dalam Evidence-Based Management, bukan sekadar metrik aktivitas internal atau metrik semu?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Key Value Areas — Current Value | Clause: Key Value Areas — Current Value)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Customer task-completion rate, repeat retention, and net revenue impact. | **ID:** Tingkat penyelesaian tugas pelanggan, retensi berulang, dan dampak pendapatan.
  - _Rationale EN_: Correct: Measures actual value realized by customers and the business today.
  - _Rationale ID_: Benar: Mengukur nilai nyata yang dirasakan pelanggan dan organisasi saat ini.
- [   ] `opt_1`: **EN:** Total lines of automated code committed across all repositories per month. | **ID:** Total baris kode otomatis yang dikirimkan di seluruh repositori per bulan.
  - _Rationale EN_: Lines of code measure raw output volume, not user value.
  - _Rationale ID_: Jumlah baris kode mengukur volume output, bukan nilai pengguna.
- [   ] `opt_2`: **EN:** Number of Jira tickets moved across board columns during a Sprint. | **ID:** Jumlah tiket Jira yang dipindahkan melintasi kolom papan selama satu Sprint.
  - _Rationale EN_: Ticket movement measures internal activity, not product value.
  - _Rationale ID_: Pergerakan tiket mengukur aktivitas internal, bukan nilai produk.
- [   ] `opt_3`: **EN:** Percentage of Sprint Planning hours spent estimating story points. | **ID:** Persentase jam Sprint Planning yang dihabiskan untuk mengestimasi story point.
  - _Rationale EN_: Measures meeting time allocation, not customer outcomes.
  - _Rationale ID_: Mengukur alokasi waktu rapat, bukan hasil pelanggan.

- **Explanation (EN)**: Current Value (CV) evaluates the value the product delivers right now—such as customer satisfaction, employee satisfaction, retention, and financial outcomes.
- **Explanation (ID)**: Current Value (CV) menilai manfaat nyata yang saat ini diberikan produk kepada pelanggan dan organisasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0048 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: Four Scrum Teams sharing one Product Backlog repeatedly discover mid-Sprint that two teams modified incompatible database schemas simultaneously. Which Nexus practice specifically prevents this before Sprint execution?
- **ID Stem**: Empat Tim Scrum yang berbagi satu Product Backlog berulang kali menemukan di tengah Sprint bahwa dua tim mengubah skema basis data yang saling bertabrakan secara bersamaan. Praktik Nexus mana yang secara khusus mencegah hal ini sebelum eksekusi Sprint?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Cross-Team Refinement | Clause: Cross-Team Refinement)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replacing Daily Scrums with a single weekly status call among team leads. | **ID:** Mengganti Daily Scrum dengan satu rapat status mingguan di antara para ketua tim.
  - _Rationale EN_: Drops daily team inspection and does not solve Sprint Planning dependencies.
  - _Rationale ID_: Menghilangkan inspeksi harian dan tidak menyelesaikan ketergantungan sejak perencanaan.
- [   ] `opt_1`: **EN:** Prohibiting database schema updates except during December maintenance windows. | **ID:** Melarang pembaruan skema basis data kecuali pada jendela pemeliharaan bulan Desember.
  - _Rationale EN_: Freezing schemas blocks iterative delivery.
  - _Rationale ID_: Membekukan skema melumpuhkan penyampaian inkremental.
- [   ] `opt_2`: **EN:** Letting each team clone its own independent production database indefinitely. | **ID:** Membiarkan setiap tim menggandakan basis data produksinya masing-masing secara terpisah.
  - _Rationale EN_: Breaks single-product data integrity.
  - _Rationale ID_: Merusak integritas data satu produk.
- [KEY] `opt_3`: **EN:** Cross-Team Refinement before Sprint Planning to expose and reduce dependencies. | **ID:** Cross-Team Refinement sebelum Sprint Planning untuk memetakan ketergantungan.
  - _Rationale EN_: Correct: Nexus uses Cross-Team Refinement to identify and minimize dependencies upfront.
  - _Rationale ID_: Benar: Nexus menggunakan Cross-Team Refinement untuk mengidentifikasi dan menekan ketergantungan sebelum Sprint.

- **Explanation (EN)**: In Nexus, Cross-Team Refinement serves to refine the Product Backlog at scale so teams expose, sequence, and minimize dependencies before Sprint Planning begins.
- **Explanation (ID)**: Dalam Nexus, Cross-Team Refinement memetakan dan meminimalkan ketergantungan antar tim sebelum memasuki Sprint Planning.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0049 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: Developers merge half-built payment logic behind a production feature flag without automated tests or security checks, claiming "it is hidden from users so it satisfies our Definition of Done." How should the Scrum Master respond?
- **ID Stem**: Developers menggabungkan logika pembayaran setengah jadi di balik feature flag produksi tanpa tes otomatis atau pemeriksaan keamanan, dengan alasan "fiturnya tersembunyi dari pengguna sehingga sudah memenuhi Definition of Done." Bagaimana Scrum Master merespons?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Definition of Done & Increment | Clause: Definition of Done & Increment)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ban feature flags across all repositories permanently. | **ID:** Melarang penggunaan feature flag di seluruh repositori secara permanen.
  - _Rationale EN_: Feature flags are a great trunk-based delivery technique when paired with full DoD rigor.
  - _Rationale ID_: Feature flag sangat bermanfaat jika tetap tunduk pada standar mutu DoD penuh.
- [   ] `opt_1`: **EN:** Count the half-built story points as 50% Done at Sprint Review. | **ID:** Menghitung story point setengah jadi tersebut sebagai 50% Done saat Sprint Review.
  - _Rationale EN_: Scrum does not recognize partial Done credit.
  - _Rationale ID_: Scrum tidak mengenal status setengah Done.
- [KEY] `opt_2`: **EN:** Flagged code merged into an Increment must still satisfy the full Definition of Done. | **ID:** Kode di balik feature flag dalam Inkremen tetap wajib memenuhi Definition of Done penuh.
  - _Rationale EN_: Correct: Unverified code behind flags introduces latent production risk and violates DoD transparency.
  - _Rationale ID_: Benar: Kode tak teruji di balik feature flag tetap berisiko di produksi dan melanggar DoD.
- [   ] `opt_3`: **EN:** Agree that hidden feature flags automatically exempt code from the Definition of Done. | **ID:** Menyetujui bahwa feature flag tersembunyi otomatis membebaskan kode dari Definition of Done.
  - _Rationale EN_: Flagged code running in production binaries can still trigger crashes or security exposures.
  - _Rationale ID_: Kode di balik flag dalam sistem produksi tetap dapat memicu crash atau celah keamanan.

- **Explanation (EN)**: Feature toggles decouple deployment from release, but code merged into the main product must still satisfy the team’s Definition of Done—including automated tests, security checks, and clean integration.
- **Explanation (ID)**: Feature flag memisahkan deployment dari rilis fitur, namun kode yang masuk tetap wajib memenuhi Definition of Done secara penuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0050 — value_delivery | L3 (Analyze / situational_judgment)

- **EN Stem**: Halfway through a 12-week initiative, a stakeholder asks why your status dashboard reports "90% of coding hours spent" yet zero end-to-end features can be tested in Sprint Review. What improvement should the Scrum Master recommend?
- **ID Stem**: Di tengah inisiatif 12 minggu, seorang pemangku kepentingan mempertanyakan mengapa dasbor status melaporkan "90% jam pengkodean terpakai" padahal belum ada satu pun fitur end-to-end yang dapat diuji pada Sprint Review. Perbaikan apa yang sebaiknya disarankan Scrum Master?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Working Software & Increment Transparency | Clause: Working Software & Increment Transparency)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Relax the Definition of Done so partially coded screens count as 90% complete features. | **ID:** Melonggarkan Definition of Done agar layar yang baru dikode sebagian dihitung sebagai fitur 90% selesai.
  - _Rationale EN_: Destroys transparency of real releasable progress.
  - _Rationale ID_: Merusak transparansi progres nyata yang siap rilis.
- [KEY] `opt_1`: **EN:** Measure progress via Done vertical Increments rather than coding hours spent. | **ID:** Ukur kemajuan dengan Inkremen vertikal yang Done daripada jam kerja pengkodean.
  - _Rationale EN_: Correct: Measuring % hours spent hides the "90% done, 90% left to integrate" illusion.
  - _Rationale ID_: Benar: Mengukur persentase jam kerja menyembunyikan ilusi kemajuan tanpa hasil yang benar-benar selesai.
- [   ] `opt_2`: **EN:** Break task hours into 15-minute increments so the percentage metric looks more accurate. | **ID:** Memecah jam tugas menjadi satuan 15 menit agar metrik persentase terlihat lebih akurat.
  - _Rationale EN_: Finer hour tracking still fails to reflect integrated Done software.
  - _Rationale ID_: Pelacakan jam lebih rinci tetap tidak mencerminkan perangkat lunak terintegrasi yang Done.
- [   ] `opt_3`: **EN:** Hide coding hour burn reports and show only Sprint Retrospective attendance. | **ID:** Menyembunyikan laporan jam kerja dan hanya menampilkan daftar hadir Retrospektif.
  - _Rationale EN_: Hiding progress without showing Done Increments erodes stakeholder trust.
  - _Rationale ID_: Menyembunyikan metrik tanpa menyajikan Inkremen yang Done menurunkan kepercayaan.

- **Explanation (EN)**: Working, Done Increments are the primary measure of progress in Scrum. Tracking "% hours spent" creates the classic illusion of progress before integration and testing happen.
- **Explanation (ID)**: Inkremen yang Done dan berjalan adalah ukuran kemajuan utama dalam Scrum—bukan persentase jam pengkodean yang dihabiskan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0051 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: During a kickoff governance check, an auditor asks the Product Owner to sign a "final, frozen Product Backlog" prohibiting additions or reordering for the next 12 months. How does Scrum view the Product Backlog?
- **ID Stem**: Saat pemeriksaan tata kelola kickoff, seorang auditor meminta Product Owner menandatangani "Product Backlog final dan beku" yang melarang penambahan atau pengurutan ulang selama 12 bulan ke depan. Bagaimana Scrum memandang Product Backlog?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Product Backlog | Clause: Scrum Artifacts — Product Backlog)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** An emergent, living ordered list evolving continuously with product learning. | **ID:** Daftar terurut dinamis yang terus berevolusi mengikuti pembelajaran produk.
  - _Rationale EN_: Correct: As long as a product exists, its Product Backlog exists and adapts.
  - _Rationale ID_: Benar: Selama produk ada, Product Backlog terus hidup dan beradaptasi terhadap pembelajaran baru.
- [   ] `opt_1`: **EN:** The Product Backlog should indeed be frozen at Sprint 1, permitting changes only after 12 months. | **ID:** Product Backlog memang harus dibekukan di Sprint 1 dan perubahan hanya diizinkan setelah 12 bulan.
  - _Rationale EN_: Freezing the Product Backlog prevents empirical adaptation.
  - _Rationale ID_: Membekukan Product Backlog melumpuhkan kemampuan adaptasi empiris.
- [   ] `opt_2`: **EN:** Only the Scrum Master is permitted to add items to the Product Backlog after kickoff. | **ID:** Hanya Scrum Master yang boleh menambahkan item ke Product Backlog setelah kickoff.
  - _Rationale EN_: The Product Owner is accountable for Product Backlog management.
  - _Rationale ID_: Product Owner yang bertanggung jawab atas pengelolaan Product Backlog.
- [   ] `opt_3`: **EN:** A Product Backlog is deleted automatically as soon as the first Sprint Goal is defined. | **ID:** Product Backlog otomatis dihapus segera setelah Sprint Goal pertama ditetapkan.
  - _Rationale EN_: The Product Backlog persists throughout the life of the product.
  - _Rationale ID_: Product Backlog tetap ada sepanjang siklus hidup produk.

- **Explanation (EN)**: Per Scrum Guide 2020: "The Product Backlog is an emergent, ordered list of what is needed to improve the product. It is the single source of work undertaken by the Scrum Team."
- **Explanation (ID)**: Scrum Guide 2020 menegaskan bahwa Product Backlog adalah daftar terurut yang terus berkembang (emergent) selama produk masih dikembangkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0052 — empiricism | L1 (Remember / conceptual)

- **EN Stem**: A Scrum Team runs 2-week Sprints. During a process check, their Sprint Planning routinely takes 6 hours, Sprint Review takes 4 hours, and Sprint Retrospective takes 3 hours. While technically within 1-month ceilings, what guidance does the Scrum Guide offer?
- **ID Stem**: Sebuah Tim Scrum menjalankan Sprint 2 minggu. Saat evaluasi proses, Sprint Planning rutin memakan 6 jam, Sprint Review 4 jam, dan Retrospektif 3 jam. Meski masih di bawah batas maksimal Sprint 1 bulan, panduan apa yang diberikan Scrum Guide?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events | Clause: Scrum Events)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Every Scrum Team regardless of Sprint length must consume the full 8h, 4h, and 3h allocations. | **ID:** Setiap Tim Scrum terlepas dari panjang Sprint wajib menghabiskan penuh alokasi 8 jam, 4 jam, dan 3 jam.
  - _Rationale EN_: Timeboxes are upper limits, not minimum durations.
  - _Rationale ID_: Timebox adalah batas atas maksimal, bukan durasi wajib minimum.
- [   ] `opt_1`: **EN:** Daily Scrum also scales up to 30 minutes for 2-week Sprints if needed. | **ID:** Daily Scrum juga dapat diperpanjang menjadi 30 menit pada Sprint 2 minggu jika diperlukan.
  - _Rationale EN_: Daily Scrum is always capped at 15 minutes regardless of Sprint length.
  - _Rationale ID_: Daily Scrum selalu dibatasi maksimal 15 menit tanpa memandang panjang Sprint.
- [   ] `opt_2`: **EN:** Sprint Retrospective should be merged into Sprint Planning to save calendar hours. | **ID:** Sprint Retrospective sebaiknya digabung ke dalam Sprint Planning untuk menghemat jam kalender.
  - _Rationale EN_: Each Scrum event has a distinct empirical purpose and cannot be merged away.
  - _Rationale ID_: Setiap acara Scrum memiliki tujuan empiris berbeda dan tidak dapat dilebur.
- [KEY] `opt_3`: **EN:** Shorter Sprints normally use shorter events than one-month maximums unless backlogs are unclear. | **ID:** Sprint lebih singkat lazimnya memakai acara lebih pendek dari batas 1 bulan kecuali backlog kabur.
  - _Rationale EN_: Correct: Timeboxes are maximums; shorter Sprints normally scale events down proportionally.
  - _Rationale ID_: Benar: Batas waktu adalah durasi maksimal; Sprint lebih singkat umumnya memakai waktu lebih ringkas.

- **Explanation (EN)**: Scrum Guide 2020 sets maximums for a one-month Sprint (8h Planning, 4h Review, 3h Retrospective) and notes events are usually shorter for shorter Sprints. Only Daily Scrum stays fixed at 15 minutes.
- **Explanation (ID)**: Scrum Guide 2020 menetapkan batas maksimal untuk Sprint 1 bulan (8j Planning, 4j Review, 3j Retro) dan menyatakan acara biasanya lebih singkat pada Sprint yang lebih pendek.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0053 — empiricism | L3 (Analyze / situational_judgment)

- **EN Stem**: Stakeholders attend Sprint Reviews and give thoughtful feedback requesting changes to customer workflows, yet the Product Owner refuses to modify the Product Backlog because "our annual roadmap slide deck was already approved in January." What is broken?
- **ID Stem**: Pemangku kepentingan menghadiri Sprint Review dan memberi umpan balik bernilai untuk mengubah alur pengguna, namun Product Owner menolak mengubah Product Backlog karena "slide peta jalan tahunan sudah disetujui sejak Januari." Apa yang rusak?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Theory — Adaptation | Clause: Scrum Theory — Adaptation)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Daily Scrum Format—because workflow changes should be approved in Daily Scrum. | **ID:** Format Daily Scrum—karena perubahan alur kerja seharusnya disetujui di Daily Scrum.
  - _Rationale EN_: Product Backlog adaptation happens with the PO, not by bypassing PO in Daily Scrum.
  - _Rationale ID_: Adaptasi Product Backlog dilakukan bersama PO, bukan di Daily Scrum.
- [   ] `opt_1`: **EN:** Nothing is broken—annual roadmaps should override Sprint Review feedback. | **ID:** Tidak ada yang rusak—peta jalan tahunan memang harus mengalahkan umpan balik Sprint Review.
  - _Rationale EN_: Empirical Scrum expects roadmaps to evolve as value is learned.
  - _Rationale ID_: Scrum empiris menuntut peta jalan berevolusi seiring pembelajaran nyata.
- [KEY] `opt_2`: **EN:** Adaptation—inspection fails when the Product Backlog cannot evolve. | **ID:** Adaptasi—inspeksi sia-sia bila Product Backlog dilarang menyesuaikan diri.
  - _Rationale EN_: Correct: Inspection without Adaptation turns Scrum into empty ceremony.
  - _Rationale ID_: Benar: Inspeksi tanpa Adaptasi menjadikan Scrum sekadar seremoni kosong.
- [   ] `opt_3`: **EN:** Velocity Calibration—because annual slides do not display story points. | **ID:** Kalibrasi Velocity—karena slide tahunan tidak menampilkan story point.
  - _Rationale EN_: The flaw is refusal to adapt priorities, not missing story points on slides.
  - _Rationale ID_: Masalahnya adalah penolakan beradaptasi terhadap umpan balik, bukan format slide.

- **Explanation (EN)**: Per Scrum Guide 2020, Transparency enables Inspection, and Inspection enables Adaptation. Freezing an annual roadmap against real feedback breaks the empirical feedback loop.
- **Explanation (ID)**: Transparansi memungkinkan Inspeksi, dan Inspeksi harus berujung pada Adaptasi agar siklus empiris bermakna.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0054 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Developers spend the last three days of every two-week Sprint clicking through manual regression checklists, frequently leaving bugs discovered too late. As Scrum Master, what is the best coaching move?
- **ID Stem**: Developers menghabiskan tiga hari terakhir setiap Sprint dua mingguan mengeklik daftar periksa regresi manual sehingga bug sering terlambat ditemukan. Sebagai Scrum Master, langkah pembinaan mana yang terbaik?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Master as Coach & Impediment Remover | Clause: Scrum Master as Coach & Impediment Remover)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Accept 3 days of manual regression as normal and advise the PO to plan only 7 days of coding. | **ID:** Menerima 3 hari regresi manual sebagai hal wajar dan menyarankan PO hanya merencanakan 7 hari pengkodean.
  - _Rationale EN_: Resigns to shrinking Ability to Innovate instead of coaching continuous improvement.
  - _Rationale ID_: Menyerah pada penurunan kapasitas inovasi alih-alih mendorong perbaikan proses.
- [KEY] `opt_1`: **EN:** Surface regression delay in Retrospective and support Developers adopting CI testing. | **ID:** Angkat dampak keterlambatan regresi di Retrospektif dan dukung adopsi otomasi CI.
  - _Rationale EN_: Correct: Sparks team-owned technical improvement without dictating specific frameworks.
  - _Rationale ID_: Benar: Mendorong perbaikan praktik teknis yang dimiliki tim tanpa memaksakan alat tertentu.
- [   ] `opt_2`: **EN:** Mandate that Developers adopt a specific automated testing library you used five years ago. | **ID:** Mewajibkan Developers memakai pustaka pengujian otomatis tertentu yang pernah Anda gunakan lima tahun lalu.
  - _Rationale EN_: Dictating specific implementation libraries violates Developer self-management.
  - _Rationale ID_: Memaksakan alat teknis tertentu melanggar swakelola Developers.
- [   ] `opt_3`: **EN:** Hire an external manual QA team to work overnight on Days 9 and 10. | **ID:** Merekrut tim QA manual eksternal untuk bekerja semalaman pada Hari ke-9 dan ke-10.
  - _Rationale EN_: Perpetuates manual testing bottleneck and organizational handoffs.
  - _Rationale ID_: Memperpanjang ketergantungan pada pengujian manual di akhir siklus.

- **Explanation (EN)**: A Scrum Master helps the team inspect the drag of manual regression and connects them with coaching or training while letting Developers choose the exact technical solution.
- **Explanation (ID)**: Scrum Master membantu tim melihat dampak perlambatan uji manual dan memfasilitasi peningkatan kapabilitas otomasi tanpa mendikte alat teknis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0055 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: During Sprint Planning, the Product Owner insists the Developers commit to 60 story points—nearly double their stable 35-point velocity—arguing "stretch goals motivate teams." Several Developers stay silent under pressure. What should the Scrum Master do?
- **ID Stem**: Saat Sprint Planning, Product Owner mendesak Developers berkomitmen pada 60 story point—hampir dua kali lipat velocity stabil 35 poin—dengan alasan "target menantang memotivasi tim." Beberapa Developer terdiam karena tertekan. Apa yang sebaiknya dilakukan Scrum Master?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Sprint Planning — Topic Two | Clause: Sprint Planning — Topic Two)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Developers alone judge Sprint capacity and craft an honest empirical forecast. | **ID:** Hanya Developers yang menilai kapasitas Sprint untuk menyusun prakiraan jujur.
  - _Rationale EN_: Correct: Protects sustainable pace, psychological safety, and empirical forecasting.
  - _Rationale ID_: Benar: Melindungi ritme kerja berkelanjutan, keamanan psikologis, dan prakiraan empiris.
- [   ] `opt_1`: **EN:** Support the 60-point stretch commitment so Developers learn to work faster under urgency. | **ID:** Mendukung komitmen target 60 poin agar Developers belajar bekerja lebih cepat di bawah tekanan.
  - _Rationale EN_: Overcommitment produces half-done work, burnout, and broken Sprint Goals.
  - _Rationale ID_: Komitmen berlebih menghasilkan pekerjaan setengah matang, kelelahan, dan gagalnya Sprint Goal.
- [   ] `opt_2`: **EN:** Allow the Product Owner to override Developer estimates and recalculate the points down to 35. | **ID:** Mengizinkan Product Owner mengubah angka estimasi Developers agar turun menjadi 35.
  - _Rationale EN_: Product Owners never alter Developer sizing estimates.
  - _Rationale ID_: Product Owner tidak boleh memanipulasi estimasi usaha Developers.
- [   ] `opt_3`: **EN:** Ask the Scrum Master to select 35 points secretly after Sprint Planning ends. | **ID:** Meminta Scrum Master memilih 35 poin secara diam-diam setelah Sprint Planning selesai.
  - _Rationale EN_: Secret scope cuts violate transparency and Developer ownership.
  - _Rationale ID_: Pemotongan diam-diam merusak transparansi dan kepemilikan tim.

- **Explanation (EN)**: Per Scrum Guide 2020, selecting how much can be completed within a Sprint is solely up to the Developers, who know best what they are capable of.
- **Explanation (ID)**: Scrum Guide 2020 menetapkan bahwa hanya Developers yang dapat menilai seberapa banyak pekerjaan yang sanggup mereka selesaikan dalam satu Sprint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0056 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: A senior backend specialist refuses to assist with critical integration verification on Day 9 of a Sprint, stating "testing is below a Principal Architect’s job grade." Which Scrum principle directly addresses this?
- **ID Stem**: Seorang spesialis backend senior menolak membantu verifikasi integrasi kritis pada Hari ke-9 Sprint dengan alasan "pengujian berada di bawah level jabatan Principal Architect." Prinsip Scrum mana yang secara langsung menjawab situasi ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team | Clause: Scrum Team)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Scrum mandates a formal Principal Architect accountability separate from Developers. | **ID:** Scrum mewajibkan akuntabilitas formal Principal Architect yang terpisah dari Developers.
  - _Rationale EN_: There is no Architect accountability in Scrum.
  - _Rationale ID_: Scrum tidak mengenal peran terpisah Principal Architect.
- [   ] `opt_1`: **EN:** Senior members are exempt from Definition of Done duties once code compiles. | **ID:** Anggota senior dibebaskan dari tugas Definition of Done begitu kode selesai dikompilasi.
  - _Rationale EN_: All Developers share quality ownership.
  - _Rationale ID_: Seluruh Developers berbagi tanggung jawab mutu.
- [   ] `opt_2`: **EN:** The Product Owner should hire a junior tester to work exclusively under the Principal Architect. | **ID:** Product Owner harus merekrut penguji junior khusus bekerja di bawah Principal Architect.
  - _Rationale EN_: Reinforces siloed hierarchy inside the Scrum Team.
  - _Rationale ID_: Memperkuat sekat hierarki dan silo di dalam Tim Scrum.
- [KEY] `opt_3`: **EN:** Scrum Teams contain no internal hierarchies or sub-teams; all Developers share Increment quality. | **ID:** Tim Scrum tanpa hierarki atau sub-tim; seluruh Developers berbagi tanggung jawab mutu.
  - _Rationale EN_: Correct: Scrum recognizes only PO, SM, and Developers with no internal sub-ranks.
  - _Rationale ID_: Benar: Scrum hanya mengenal PO, SM, dan Developers tanpa sekat hierarki internal.

- **Explanation (EN)**: Per Scrum Guide 2020: "Within a Scrum Team, there are no sub-teams or hierarchies. It is a cohesive unit of professionals focused on one objective at a time, the Product Goal."
- **Explanation (ID)**: Scrum Guide 2020 menegaskan bahwa dalam Tim Scrum tidak ada sub-tim maupun hierarki; semua profesional berkolaborasi setara menuju tujuan bersama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0057 — accountabilities | L1 (Remember / conceptual)

- **EN Stem**: A Vice President asks to observe your team’s Sprint Retrospective to "identify which Developers need stronger discipline." How should the Scrum Master respond?
- **ID Stem**: Seorang Wakil Presiden meminta izin mengamati Sprint Retrospective tim Anda untuk "mengidentifikasi Developer mana yang butuh disiplin lebih kuat." Bagaimana Scrum Master sebaiknya merespons?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Retrospective | Clause: Scrum Events — Sprint Retrospective)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hold two Retrospectives: one sanitized version with the VP and a secret one afterward. | **ID:** Mengadakan dua Retrospektif: satu versi aman bersama VP dan satu versi rahasia setelahnya.
  - _Rationale EN_: Theater meetings waste time and foster distrust.
  - _Rationale ID_: Rapat sandiwara membuang waktu dan menumbuhkan ketidakpercayaan.
- [   ] `opt_1`: **EN:** Cancel the Sprint Retrospective until the VP transfers to another department. | **ID:** Membatalkan Sprint Retrospective sampai VP tersebut pindah ke departemen lain.
  - _Rationale EN_: Canceling Retrospectives stops continuous improvement.
  - _Rationale ID_: Membatalkan Retrospektif menghentikan perbaikan berkelanjutan.
- [KEY] `opt_2`: **EN:** Keep Retrospective internal for safety while inviting the VP to Sprint Review. | **ID:** Jaga Retrospektif tetap internal demi keamanan psikologis dan undang VP ke Sprint Review.
  - _Rationale EN_: Correct: Protects psychological safety in Retrospective while keeping leadership constructively engaged.
  - _Rationale ID_: Benar: Menjaga keamanan psikologis Retrospektif sambil tetap melibatkan pimpinan di forum yang tepat.
- [   ] `opt_3`: **EN:** Allow the VP to attend silently and take HR notes in the corner. | **ID:** Mengizinkan VP hadir diam-diam dan mencatat catatan HR di sudut ruangan.
  - _Rationale EN_: Managerial surveillance destroys honest team reflection.
  - _Rationale ID_: Pengawasan manajerial menghancurkan refleksi jujur tim.

- **Explanation (EN)**: Sprint Retrospective is an internal Scrum Team event (Developers, PO, SM) focused on inspecting and adapting team effectiveness in a safe, candid setting.
- **Explanation (ID)**: Sprint Retrospective adalah acara internal Tim Scrum untuk refleksi dan perbaikan secara jujur dan aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0058 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Developers complain privately to the Scrum Master that the Product Owner’s stories lack clear examples, yet nobody speaks up during Refinement. What is the best Scrum Master response?
- **ID Stem**: Developers mengeluh secara pribadi kepada Scrum Master bahwa story milik Product Owner kurang contoh yang jelas, namun tidak ada yang bersuara saat Refinement. Respons Scrum Master mana yang terbaik?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Master Coaching Stance | Clause: Scrum Master Coaching Stance)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Advise Developers to guess the requirements and fix misunderstandings in subsequent Sprints. | **ID:** Menyarankan Developers menebak kebutuhan dan memperbaiki kesalahpahaman di Sprint berikutnya.
  - _Rationale EN_: Encourages avoidable rework and waste.
  - _Rationale ID_: Mendorong pengerjaan ulang dan pemborosan.
- [KEY] `opt_1`: **EN:** Facilitate direct PO-Developer refinement dialogues like Example Mapping. | **ID:** Fasilitasi dialog refinement langsung antara PO dan Developers seperti Example Mapping.
  - _Rationale EN_: Correct: Builds direct team-PO communication and shared understanding rather than playing go-between.
  - _Rationale ID_: Benar: Membangun komunikasi langsung antara tim dan PO daripada menjadikan Scrum Master perantara permanen.
- [   ] `opt_2`: **EN:** Rewrite all Product Backlog stories yourself before every Sprint Planning. | **ID:** Menulis ulang seluruh story Product Backlog sendiri sebelum setiap Sprint Planning.
  - _Rationale EN_: Rescuing creates dependency on the Scrum Master as a secretary.
  - _Rationale ID_: Mengambil alih penulisan menciptakan ketergantungan pada Scrum Master.
- [   ] `opt_3`: **EN:** Report the Product Owner to senior leadership for poor story writing. | **ID:** Melaporkan Product Owner ke pimpinan senior atas penulisan story yang buruk.
  - _Rationale EN_: Escalating behind the PO’s back breaks trust within the Scrum Team.
  - _Rationale ID_: Mengadukan di belakang PO merusak kepercayaan internal Tim Scrum.

- **Explanation (EN)**: Effective Scrum Masters avoid becoming a communication proxy; instead, they coach Developers and the Product Owner to collaborate directly using structured discovery practices.
- **Explanation (ID)**: Scrum Master yang efektif tidak menjadi perantara pasif, melainkan melatih Developers dan PO berkolaborasi langsung.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0059 — value_delivery | L3 (Analyze / situational_judgment)

- **EN Stem**: Even though a Scrum Team produces tested code every two weeks, customer value sits unrealized because deployments require a 6-hour weekend manual script run once a month. Which improvement unlocks the highest EBM value?
- **ID Stem**: Meski Tim Scrum menghasilkan kode teruji setiap dua minggu, nilai bagi pelanggan tertunda karena deployment membutuhkan eksekusi skrip manual 6 jam di akhir pekan sekali sebulan. Perbaikan mana yang membuka nilai EBM tertinggi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Time-to-Market & Releasability | Clause: Time-to-Market & Releasability)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Invest incrementally in automated CI/CD deployment in the DoD to cut Time-to-Market. | **ID:** Berinvestasi bertahap pada otomasi deployment CI/CD di dalam DoD guna memangkas Time-to-Market.
  - _Rationale EN_: Correct: Automated deployment turns latent code into live customer value quickly and safely.
  - _Rationale ID_: Benar: Otomasi deployment mengubah kode menjadi nilai pelanggan secara cepat dan aman.
- [   ] `opt_1`: **EN:** Ask Developers to run the 6-hour manual weekend scripts every Friday night without changing tooling. | **ID:** Meminta Developers menjalankan skrip manual 6 jam setiap Jumat malam tanpa memperbaiki sistem.
  - _Rationale EN_: Manual weekend heroics cause burnout and human deployment errors.
  - _Rationale ID_: Kerja manual akhir pekan memicu kelelahan dan kesalahan manusia.
- [   ] `opt_2`: **EN:** Declare features "Done and Released" once merged to staging regardless of production deployment. | **ID:** Menyatakan fitur "Done dan Dirilis" begitu masuk ke staging tanpa memedulikan deployment produksi.
  - _Rationale EN_: Staging code delivers zero Current Value to customers.
  - _Rationale ID_: Kode di lingkungan staging belum memberi nilai nyata kepada pelanggan.
- [   ] `opt_3`: **EN:** Reduce Sprint Reviews to once a quarter to match manual deployment schedules. | **ID:** Mengurangi Sprint Review menjadi sekali per kuartal agar selaras dengan jadwal deployment manual.
  - _Rationale EN_: Reduces empirical inspection cadence.
  - _Rationale ID_: Mengurangi frekuensi inspeksi empiris.

- **Explanation (EN)**: Continuous automated delivery reduces Time-to-Market (T2M) and Ability to Innovate drag, enabling rapid empirical feedback from live users.
- **Explanation (ID)**: Otomasi deployment memperpendek Time-to-Market dan memungkinkan umpan balik cepat dari pengguna nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0060 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: A Product Backlog has accumulated 1,200 items over four years, most of which no longer reflect current strategy, causing refinement sessions to stall. What should the Scrum Master recommend to the Product Owner?
- **ID Stem**: Sebuah Product Backlog menumpuk hingga 1.200 item selama empat tahun yang sebagian besar tidak lagi relevan dengan strategi saat ini sehingga sesi refinement melambat. Apa yang sebaiknya disarankan Scrum Master kepada Product Owner?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Product Backlog Management | Clause: Product Backlog Management)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Schedule 20 hours of refinement next week to estimate all 1,200 items before the next Sprint. | **ID:** Menjadwalkan 20 jam refinement minggu depan untuk mengestimasi seluruh 1.200 item sebelum Sprint berikutnya.
  - _Rationale EN_: Estimating 1,200 stale items wastes huge capacity on items that will never be built.
  - _Rationale ID_: Mengestimasi ribuan item usang memboroskan kapasitas tim.
- [   ] `opt_1`: **EN:** Delete the Product Backlog completely and manage work exclusively via sticky notes in Daily Scrum. | **ID:** Menghapus Product Backlog sepenuhnya dan mengelola kerja hanya melalui catatan tempel di Daily Scrum.
  - _Rationale EN_: Product Backlog is a mandatory Scrum artifact.
  - _Rationale ID_: Product Backlog adalah artefak wajib dalam Scrum.
- [   ] `opt_2`: **EN:** Lock all 1,200 items into a five-year fixed release schedule. | **ID:** Mengunci ke-1.200 item ke dalam jadwal rilis tetap lima tahun.
  - _Rationale EN_: Violates emergent backlog empiricism.
  - _Rationale ID_: Bertentangan dengan sifat backlog yang dinamis dan adaptif.
- [KEY] `opt_3`: **EN:** Archive stale items outside the Product Goal and refine near-term priorities. | **ID:** Arsipkan item usang di luar Product Goal dan rinci prioritas jangka dekat.
  - _Rationale EN_: Correct: Lean backlogs focus attention on current value and emergent discovery.
  - _Rationale ID_: Benar: Backlog yang ramping memusatkan perhatian pada nilai saat ini.

- **Explanation (EN)**: Healthy Product Backlogs are progressively refined: detailed near the top, coarse-grained further down, and regularly pruned of obsolete wishlists.
- **Explanation (ID)**: Product Backlog yang sehat dirinci di bagian atas untuk jangka dekat dan secara berkala dibersihkan dari item usang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0061 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: A Scrum Team normally completes ~30 story points per Sprint, but next Sprint two of five Developers are on planned leave and a mandatory company security training takes another half-day. How should Sprint Planning handle this?
- **ID Stem**: Sebuah Tim Scrum biasanya menyelesaikan ~30 story point per Sprint, tetapi di Sprint berikutnya dua dari lima Developer cuti terencana dan ada pelatihan keamanan wajib setengah hari. Bagaimana Sprint Planning menangani hal ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Sprint Planning | Clause: Sprint Planning)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Cancel the Sprint because fewer than five Developers are present. | **ID:** Membatalkan Sprint karena jumlah Developer yang hadir kurang dari lima orang.
  - _Rationale EN_: Planned partial leave does not make the Sprint Goal obsolete.
  - _Rationale ID_: Cuti sebagian tim tidak membuat Sprint Goal usang.
- [   ] `opt_1`: **EN:** Inflate story point sizes by 40% on remaining items so velocity charts still read 30. | **ID:** Membesarkan nilai story point item tersisa sebesar 40% agar grafik velocity tetap terbaca 30.
  - _Rationale EN_: Gaming points destroys forecasting integrity.
  - _Rationale ID_: Memanipulasi ukuran poin merusak akurasi peramalan.
- [KEY] `opt_2`: **EN:** Developers adjust their Sprint forecast to reflect actual reduced capacity. | **ID:** Developers menyesuaikan prakiraan Sprint agar mencerminkan kapasitas berkurang.
  - _Rationale EN_: Correct: Empirical forecasting respects real available capacity rather than blindly repeating 30 points.
  - _Rationale ID_: Benar: Prakiraan empiris menyesuaikan komitmen dengan kapasitas nyata yang tersedia.
- [   ] `opt_3`: **EN:** Commit to 30 points anyway and ask the remaining three Developers to work overtime. | **ID:** Tetap berkomitmen pada 30 poin dan meminta tiga Developer yang tersisa bekerja lembur.
  - _Rationale EN_: Unsustainable overtime degrades code quality and morale.
  - _Rationale ID_: Lembur paksa menurunkan mutu kode dan moral tim.

- **Explanation (EN)**: Developers use historical performance alongside upcoming team capacity to craft an honest, achievable Sprint Goal and Sprint Backlog forecast.
- **Explanation (ID)**: Developers menggabungkan data historis dengan kapasitas aktual mendatang untuk menyusun prakiraan Sprint yang realistis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM2-0062 — value_delivery | L4 (Evaluate / situational_judgment)

- **EN Stem**: An enterprise reporting module already satisfies 92% of user needs, and the last four feature releases produced zero measurable lift in Current Value or customer satisfaction. Using EBM, what should the Product Owner consider?
- **ID Stem**: Sebuah modul pelaporan perusahaan sudah memenuhi 92% kebutuhan pengguna, dan empat rilis fitur terakhir tidak menghasilkan peningkatan terukur pada Current Value maupun kepuasan pelanggan. Menggunakan EBM, apa yang sebaiknya dipertimbangkan Product Owner?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Key Value Areas — Unrealized Value | Clause: Key Value Areas — Unrealized Value)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Double Sprint length to hide slow feature adoption. | **ID:** Menggandakan durasi Sprint untuk menyembunyikan lambatnya adopsi fitur.
  - _Rationale EN_: Sprint length does not alter Unrealized Value.
  - _Rationale ID_: Panjang Sprint tidak mengubah nilai peluang pasar yang tersisa.
- [KEY] `opt_1`: **EN:** Evaluate Unrealized Value and redirect capacity toward higher-impact problems. | **ID:** Evaluasi Unrealized Value dan alihkan kapasitas ke masalah bernilai lebih tinggi.
  - _Rationale EN_: Correct: EBM balances Current Value with Unrealized Value to avoid gold-plating saturated features.
  - _Rationale ID_: Benar: EBM menyeimbangkan Current Value dan Unrealized Value untuk menghindari pemborosan pada fitur jenuh.
- [   ] `opt_2`: **EN:** Continue adding low-impact customizations to the reporting module indefinitely to keep team velocity steady. | **ID:** Terus menambahkan kustomisasi berdampak kecil pada modul pelaporan tanpa henti demi menjaga velocity tim.
  - _Rationale EN_: Building features in a saturated space wastes capacity.
  - _Rationale ID_: Menambah fitur di area yang sudah jenuh memboroskan kapasitas.
- [   ] `opt_3`: **EN:** Disable customer satisfaction surveys so flat metrics stop appearing in governance reviews. | **ID:** Menonaktifkan survei kepuasan pelanggan agar metrik mendatar tidak tampil di tinjauan tata kelola.
  - _Rationale EN_: Hiding metrics defeats empirical product management.
  - _Rationale ID_: Menyembunyikan metrik bertentangan dengan pengelolaan produk empiris.

- **Explanation (EN)**: Unrealized Value (UV) represents the gap between current customer satisfaction and desired market opportunity. When UV shrinks near zero, smart Product Owners pivot investment rather than over-engineering.
- **Explanation (ID)**: Unrealized Value mengukur peluang nilai yang belum tercapai; ketika peluang tersebut mendekati nol, Product Owner mengarahkan investasi ke area yang lebih berdampak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

