# SME Offline Review Sheet — PSM-I (v1.1.0)

- **Generated**: `2026-12-23T23:56:30.500Z`
- **Package Version**: `v1.1.0`
- **Package SHA-256**: `70d524a61ab79da873de86d211b96bd69484d610214a1a288453f4e120ffc8c4`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## PSM-I-0001 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: At a FinTech lending company, Developers keep known integration bugs in a private chat instead of surfacing them on the Sprint Backlog because they want the board to look clean for stakeholders. Per The Scrum Guide, why does hiding these artifacts weaken empiricism?
- **ID Stem**: Di perusahaan pinjaman FinTech, Developers menyimpan bug integrasi di obrolan pribadi alih-alih menampilkannya pada Sprint Backlog agar papan tampak rapi bagi pemangku kepentingan. Menurut The Scrum Guide, mengapa menyembunyikan informasi artefak ini melemahkan empirisme?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Theory — Empiricism | Clause: Scrum Theory — Empiricism)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Stakeholders must inspect raw bug tickets directly inside Developer code repositories daily. | **ID:** Pemangku kepentingan wajib menginspeksi tiket bug mentah langsung di repositori kode setiap hari.
  - _Rationale EN_: Transparency is achieved through Scrum Artifacts and shared Definition of Done, not raw daily code audits.
  - _Rationale ID_: Transparansi dicapai melalui Artefak Scrum dan DoD bersama, bukan audit repositori harian.
- [   ] `opt_1`: **EN:** Hiding bugs pauses the Sprint timebox until Developers resolve all integration defects. | **ID:** Menyembunyikan bug menjeda batas waktu Sprint hingga Developers membereskan semua cacat integrasi.
  - _Rationale EN_: Sprints are fixed-length timeboxes that never pause; hidden defects corrupt empirical inspection.
  - _Rationale ID_: Sprint adalah kotak waktu tetap yang tak pernah dijeda; cacat tersembunyi merusak inspeksi.
- [KEY] `opt_2`: **EN:** Inspection without transparency is misleading and produces flawed adaptation decisions. | **ID:** Inspeksi tanpa transparansi bersifat menyesatkan dan menghasilkan keputusan adaptasi yang keliru.
  - _Rationale EN_: Correct: The Scrum Guide states that emergent artifacts must be transparent so inspection accurately informs adaptation.
  - _Rationale ID_: Benar: The Scrum Guide menegaskan artefak yang muncul harus transparan agar inspeksi menghasilkan adaptasi yang tepat.
- [   ] `opt_3`: **EN:** Private chats prevent the Scrum Master from calculating daily individual velocity scores. | **ID:** Obrolan pribadi menghalangi Scrum Master menghitung skor velocity individu harian.
  - _Rationale EN_: Scrum does not measure individual velocity; the failure is breaking artifact transparency.
  - _Rationale ID_: Scrum tidak mengukur velocity individu; pelanggarannya adalah merusak transparansi artefak.

- **Explanation (EN)**: The Scrum Guide teaches that Transparency enables Inspection, and Inspection enables Adaptation. Artifacts lacking transparency lead to bad decisions, diminished value, and heightened risk.
- **Explanation (ID)**: The Scrum Guide menjelaskan bahwa Transparansi memungkinkan Inspeksi, dan Inspeksi memicu Adaptasi. Artefak yang tidak transparan menjerumuskan keputusan dan memperbesar risiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0002 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: Two days before Sprint Review on a hospital patient portal, Developers uncover a critical encryption flaw in the new medical-record export. One member suggests demonstrating mocked screens to avoid an uncomfortable meeting. Which Scrum Values should guide the team’s response?
- **ID Stem**: Dua hari sebelum Sprint Review pada portal pasien rumah sakit, Developers menemukan celah enkripsi kritis pada fitur ekspor rekam medis baru. Seorang anggota mengusulkan demo layar tiruan agar rapat berjalan nyaman. Nilai Scrum mana yang seharusnya memandu respons tim?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Values | Clause: Scrum Values)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Respect and Commitment to shield the Product Owner from technical alarms until next Sprint. | **ID:** Rasa Hormat dan Komitmen untuk melindungi Product Owner dari kabar buruk teknis hingga Sprint depan.
  - _Rationale EN_: Withholding critical defects violates transparency and distorts Respect and Commitment.
  - _Rationale ID_: Menyembunyikan cacat kritis melanggar transparansi dan menyalahartikan Rasa Hormat serta Komitmen.
- [   ] `opt_1`: **EN:** Focus on completing the mocked demo slides while fixing encryption silently post-Review. | **ID:** Fokus menuntaskan slide demo tiruan sembari menambal enkripsi diam-diam pasca-Review.
  - _Rationale EN_: Mocked demos violate Increment transparency and hide undone security criteria.
  - _Rationale ID_: Demo tiruan merusak transparansi Inkremen dan menyembunyikan kriteria keamanan yang belum selesai.
- [   ] `opt_2`: **EN:** Courage to extend the Sprint by four days without consulting stakeholders. | **ID:** Keberanian memperpanjang durasi Sprint empat hari tanpa berkonsultasi dengan pemangku kepentingan.
  - _Rationale EN_: Sprints have fixed timeboxes and cannot be extended for defects.
  - _Rationale ID_: Sprint memiliki kotak waktu tetap dan tidak boleh diperpanjang untuk memperbaiki cacat.
- [KEY] `opt_3`: **EN:** Openness and Courage to surface the flaw transparently and adapt with the PO. | **ID:** Keterbukaan dan Keberanian mengungkap cacat secara transparan bersama PO.
  - _Rationale EN_: Correct: Openness and Courage build trust by confronting tough realities early rather than faking progress.
  - _Rationale ID_: Benar: Keterbukaan dan Keberanian membangun kepercayaan dengan menghadapi kenyataan pahit sejak dini.

- **Explanation (EN)**: Successful Scrum relies on five values: Commitment, Focus, Openness, Respect, and Courage. Being open about challenges and having the courage to do the right thing strengthens empirical trust.
- **Explanation (ID)**: Keberhasilan Scrum bertumpu pada lima nilai: Komitmen, Fokus, Keterbukaan, Rasa Hormat, dan Keberanian. Mengungkap kendala secara jujur memampukan adaptasi yang sehat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0003 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: Midway through a Sprint focused on upgrading e-commerce checkout reliability, a marketing manager asks Developers directly to spend three days building an unrelated holiday countdown banner. How do the Scrum Values guide the team?
- **ID Stem**: Di tengah Sprint yang berfokus meningkatkan keandalan checkout e-commerce, seorang manajer pemasaran meminta Developers secara langsung untuk menghabiskan tiga hari membuat spanduk hitung mundur liburan yang tidak terkait. Bagaimana Nilai Scrum memandu tim?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Values | Clause: Scrum Values)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Uphold Focus and Commitment toward the Sprint Goal, routing the new request to the Product Owner. | **ID:** Jaga Fokus dan Komitmen pada Sprint Goal, lalu arahkan permintaan baru tersebut kepada Product Owner.
  - _Rationale EN_: Correct: Routing new work through the Product Owner protects Sprint Focus and respects PO backlog accountability.
  - _Rationale ID_: Benar: Menyalurkan permintaan lewat Product Owner melindungi Fokus Sprint serta menghormati akuntabilitas backlog PO.
- [   ] `opt_1`: **EN:** Demonstrate Respect by immediately adding the banner task into the Sprint Backlog without telling the PO. | **ID:** Tunjukkan Rasa Hormat dengan langsung memasukkan tugas spanduk ke Sprint Backlog tanpa memberi tahu PO.
  - _Rationale EN_: Unilateral side work undermines the Sprint Goal and bypasses Product Owner prioritization.
  - _Rationale ID_: Pekerjaan sampingan sepihak merusak Sprint Goal dan melangkahi prioritas Product Owner.
- [   ] `opt_2`: **EN:** Split the Developers evenly so half build the banner while half pursue the checkout goal. | **ID:** Bagi Developers secara merata sehingga separuh membangun spanduk dan separuh mengejar tujuan checkout.
  - _Rationale EN_: Fragmenting the team mid-Sprint erodes Focus on the shared Sprint Goal.
  - _Rationale ID_: Memecah fokus tim di tengah Sprint melemahkan pencapaian Sprint Goal bersama.
- [   ] `opt_3`: **EN:** Cancel the current Sprint automatically whenever marketing changes promotional priorities. | **ID:** Batalkan Sprint berjalan secara otomatis setiap kali pemasaran mengubah prioritas promosi.
  - _Rationale EN_: Only the Product Owner may cancel a Sprint, and only if the Sprint Goal becomes obsolete.
  - _Rationale ID_: Hanya Product Owner yang berwenang membatalkan Sprint, itu pun bila Sprint Goal menjadi usang.

- **Explanation (EN)**: Scrum Teams commit to achieving their goals and focus on the work of the Sprint. New requests enter through the Product Backlog so the Product Owner orders value without derailing current Sprint Focus.
- **Explanation (ID)**: Tim Scrum berkomitmen pada tujuannya dan berfokus pada pekerjaan Sprint. Permintaan baru masuk ke Product Backlog agar Product Owner menata nilai tanpa merusak Fokus Sprint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0004 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: A logistics tech VP proposes adding a two-day "buffer gap" between every two-week Sprint so Developers have unscheduled breathing room before Sprint Planning begins. What does The Scrum Guide specify about Sprint transitions?
- **ID Stem**: Seorang VP teknologi logistik mengusulkan penambahan "jeda penyangga" dua hari di antara setiap Sprint dua mingguan agar Developers punya ruang kosong sebelum Sprint Planning dimulai. Apa ketentuan The Scrum Guide tentang transisi antar-Sprint?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — The Sprint | Clause: Scrum Events — The Sprint)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Sprint Retrospective occurs during the gap day after the Sprint formally closes. | **ID:** Sprint Retrospective dilaksanakan pada hari jeda setelah Sprint ditutup secara resmi.
  - _Rationale EN_: Sprint Retrospective is the concluding event inside the Sprint itself, before the next Sprint starts.
  - _Rationale ID_: Sprint Retrospective adalah acara penutup di dalam Sprint itu sendiri, tepat sebelum Sprint berikutnya dimulai.
- [KEY] `opt_1`: **EN:** A new Sprint starts immediately after the conclusion of the previous Sprint, with zero gaps. | **ID:** Sprint baru dimulai segera setelah Sprint sebelumnya berakhir, tanpa jeda di antaranya.
  - _Rationale EN_: Correct: The Scrum Guide states that Sprints have consistent durations and a new Sprint begins immediately upon the prior Sprint’s conclusion.
  - _Rationale ID_: Benar: The Scrum Guide menyatakan Sprint berdurasi konsisten dan Sprint baru langsung dimulai begitu Sprint sebelumnya berakhir.
- [   ] `opt_2`: **EN:** Teams may insert up to three buffer days between Sprints provided the Product Owner approves. | **ID:** Tim boleh menyisipkan hingga tiga hari jeda antar-Sprint asalkan disetujui Product Owner.
  - _Rationale EN_: No gap Sprints or inter-Sprint cooldown buffers exist in Scrum.
  - _Rationale ID_: Tidak ada jeda kosong antar-Sprint dalam kerangka Scrum.
- [   ] `opt_3`: **EN:** Sprints must run exactly two weeks globally unless an organization obtains a formal Scrum exception. | **ID:** Sprint wajib berdurasi tepat dua minggu secara global kecuali organisasi memperoleh pengecualian resmi.
  - _Rationale EN_: Sprints can be any fixed length of one month or less—one, two, three, or four weeks.
  - _Rationale ID_: Durasi Sprint dapat ditetapkan satu bulan atau kurang (misalnya 1–4 minggu) sesuai konteks.

- **Explanation (EN)**: Per The Scrum Guide, Sprints are the heartbeat of Scrum, lasting one month or less to create consistency. A new Sprint starts immediately after the conclusion of the previous Sprint, and all five events occur within the Sprint.
- **Explanation (ID)**: Menurut The Scrum Guide, Sprint berdurasi satu bulan atau kurang untuk menjaga konsistensi, dan Sprint baru dimulai langsung setelah Sprint sebelumnya berakhir.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0005 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: On Day 6 of a two-week Sprint building a third-party cookie tracker for a compliance app, regulators issue an immediate ban outlawing that tracking mechanism, making the Sprint Goal obsolete. Who holds authority to cancel the Sprint?
- **ID Stem**: Pada Hari ke-6 Sprint dua mingguan yang membangun pelacak cookie pihak ketiga untuk aplikasi kepatuhan, regulator menerbitkan larangan mendadak atas mekanisme tersebut sehingga Sprint Goal menjadi usang. Siapa yang memiliki kewenangan membatalkan Sprint?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — The Sprint | Clause: Scrum Events — The Sprint)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Developers vote by simple majority at the Daily Scrum to terminate the Sprint. | **ID:** Developers melakukan pemungutan suara mayoritas sederhana saat Daily Scrum untuk menghentikan Sprint.
  - _Rationale EN_: Developers manage how work gets done, while Product Value and Sprint cancellation sit with the PO.
  - _Rationale ID_: Developers mengatur cara kerja teknis, sedangkan kewenangan pembatalan Sprint berada di tangan PO.
- [   ] `opt_1`: **EN:** An active Sprint can never be cancelled early under any circumstance once started. | **ID:** Sprint yang sedang berjalan tidak pernah boleh dibatalkan lebih awal dalam kondisi apa pun setelah dimulai.
  - _Rationale EN_: While rare due to short Sprint horizons, The Scrum Guide explicitly allows cancellation if the Sprint Goal becomes obsolete.
  - _Rationale ID_: Meski jarang terjadi karena horizon pendek, The Scrum Guide membolehkan pembatalan jika Sprint Goal menjadi usang.
- [KEY] `opt_2`: **EN:** Only the Product Owner holds authority to cancel the Sprint. | **ID:** Hanya Product Owner yang memiliki kewenangan membatalkan Sprint.
  - _Rationale EN_: Correct: The Scrum Guide explicitly states that only the Product Owner has the authority to cancel the Sprint when the Sprint Goal becomes obsolete.
  - _Rationale ID_: Benar: The Scrum Guide menegaskan bahwa hanya Product Owner yang berwenang membatalkan Sprint bila Sprint Goal usang.
- [   ] `opt_3`: **EN:** The Scrum Master cancels the Sprint whenever regulatory risks exceed team tolerance. | **ID:** Scrum Master membatalkan Sprint kapan pun risiko regulasi melampaui toleransi tim.
  - _Rationale EN_: The Scrum Master coaches and advises, but cannot cancel a Sprint unilaterally.
  - _Rationale ID_: Scrum Master membimbing tim, namun tidak memiliki kewenangan membatalkan Sprint.

- **Explanation (EN)**: A Sprint could be cancelled if the Sprint Goal becomes obsolete. Only the Product Owner has the authority to cancel the Sprint.
- **Explanation (ID)**: Sprint dapat dibatalkan apabila Sprint Goal menjadi usang, dan hanya Product Owner yang memiliki wewenang membatalkan Sprint tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0006 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: A SaaS analytics Scrum Team runs one-month Sprints and spends Sprint Planning strictly reading pre-estimated tickets without agreeing on a Sprint Goal or execution plan. Per The Scrum Guide, what is the maximum timebox and the three topics Sprint Planning must address?
- **ID Stem**: Tim Scrum analitik SaaS menjalankan Sprint satu bulanan dan menghabiskan Sprint Planning hanya membaca daftar tiket berestimasi tanpa menyepakati Sprint Goal maupun rencana eksekusi. Menurut The Scrum Guide, berapa batas waktu maksimal dan tiga topik yang harus dibahas dalam Sprint Planning?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Planning | Clause: Scrum Events — Sprint Planning)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Max 4 hours; addressing Story Point velocity, task hours, and QA sign-off. | **ID:** Maks 4 jam; membahas velocity Story Point, jam tugas, dan tanggal QA.
  - _Rationale EN_: 4 hours is the timebox for Sprint Review (for a 1-month Sprint), not Sprint Planning.
  - _Rationale ID_: 4 jam adalah batas waktu Sprint Review (untuk Sprint sebulan), bukan Sprint Planning.
- [   ] `opt_1`: **EN:** Max 12 hours over two days; addressing Product Goal, UX wireframes, and marketing. | **ID:** Maks 12 jam dalam dua hari; membahas Product Goal, wireframe UX, dan pemasaran.
  - _Rationale EN_: No 12-hour timebox exists, and the Product Goal lives in the Product Backlog prior to Sprint Planning.
  - _Rationale ID_: Tidak ada batas 12 jam; Product Goal telah ada di Product Backlog sebelum Sprint Planning.
- [   ] `opt_2`: **EN:** No timebox applies; Developers stay until all PBIs split into subtasks. | **ID:** Tanpa batas waktu; Developers rapat sampai seluruh item dipecah subtugas.
  - _Rationale EN_: Every Scrum event is strictly timeboxed, and only selected Sprint Backlog items are planned for the Sprint.
  - _Rationale ID_: Seluruh acara Scrum memiliki batas waktu tegas dan hanya merencanakan pekerjaan Sprint berjalan.
- [KEY] `opt_3`: **EN:** Max 8 hours for a one-month Sprint; covering Why it is valuable, What can be Done, and How work gets done. | **ID:** Maksimal 8 jam untuk Sprint satu bulan; membahas Mengapa bernilai, Apa yang bisa Selesai, dan Bagaimana mengerjakannya.
  - _Rationale EN_: Correct: Sprint Planning has an 8-hour ceiling for 1-month Sprints (shorter for shorter Sprints) covering Topic One (Why), Topic Two (What), and Topic Three (How).
  - _Rationale ID_: Benar: Sprint Planning berbatas maksimal 8 jam untuk Sprint sebulan serta membahas Mengapa, Apa, dan Bagaimana.

- **Explanation (EN)**: Sprint Planning initiates the Sprint by laying out the work to be performed. It is timeboxed to a maximum of eight hours for a one-month Sprint and covers Why (Sprint Goal), What (selected PBIs), and How (actionable plan).
- **Explanation (ID)**: Sprint Planning berbatas maksimal delapan jam untuk Sprint satu bulan (lebih singkat untuk Sprint lebih pendek) dan membahas Mengapa (Sprint Goal), Apa (item terpilih), dan Bagaimana (rencana kerja).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0007 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: At a mobile banking squad, the Daily Scrum drags to 35 minutes because Developers mechanically answer "What did I do yesterday, what will I do today, any blockers?" while looking at the Scrum Master for approval, without adjusting their Sprint Backlog. How should the Scrum Master coach them?
- **ID Stem**: Di skuad perbankan seluler, Daily Scrum molor hingga 35 menit karena Developers menjawab kaku "Apa yang dilakukan kemarin, hari ini, dan hambatan?" sambil menatap Scrum Master mencari persetujuan tanpa menyesuaikan Sprint Backlog. Bagaimana Scrum Master sebaiknya melatih mereka?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Daily Scrum | Clause: Scrum Events — Daily Scrum)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Developers select any format within 15 minutes to inspect Sprint Goal progress and adapt. | **ID:** Developers memilih format apa pun dalam 15 menit guna meninjau Sprint Goal dan rencana.
  - _Rationale EN_: Correct: Scrum Guide 2020 removed the mandatory three questions; Developers select whatever technique best helps them inspect and adapt within 15 minutes.
  - _Rationale ID_: Benar: Scrum Guide 2020 tidak mewajibkan tiga pertanyaan baku; Developers bebas memilih format efektif dalam batas 15 menit.
- [   ] `opt_1`: **EN:** Have the Scrum Master call each Developer and log three answers in Jira. | **ID:** Minta Scrum Master memanggil tiap Developer dan mencatat tiga jawaban di Jira.
  - _Rationale EN_: Having the Scrum Master run the meeting turns Daily Scrum into a status report instead of Developer self-management.
  - _Rationale ID_: Menjadikan Scrum Master pemimpin rapat mengubah Daily Scrum menjadi laporan status, bukan pengelolaan mandiri.
- [   ] `opt_2`: **EN:** Extend Daily Scrum to 30 minutes so everyone speaks comfortably. | **ID:** Perpanjang Daily Scrum menjadi 30 menit agar semua orang berbicara nyaman.
  - _Rationale EN_: The Daily Scrum is strictly capped at 15 minutes regardless of Sprint length.
  - _Rationale ID_: Daily Scrum dibatasi tegas maksimal 15 menit tanpa memandang panjang Sprint.
- [   ] `opt_3`: **EN:** Replace Daily Scrum with individual 15-minute status chats sent to the PO. | **ID:** Ganti Daily Scrum dengan obrolan status individu 15 menit kepada PO.
  - _Rationale EN_: Individual chats eliminate peer-to-peer Developer collaboration and cross-functional replanning.
  - _Rationale ID_: Obrolan individual menghilangkan kolaborasi antar-Developers dan penyesuaian rencana harian bersama.

- **Explanation (EN)**: The purpose of the Daily Scrum is to inspect progress toward the Sprint Goal and adapt the Sprint Backlog as necessary. Developers can select whatever structure and techniques they want within the 15-minute timebox.
- **Explanation (ID)**: Tujuan Daily Scrum adalah menginspeksi kemajuan menuju Sprint Goal dan menyesuaikan Sprint Backlog. Developers bebas memilih struktur dalam batas waktu 15 menit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0008 — empiricism | L3 (Analyze / analytical)

- **EN Stem**: In a cloud data Scrum Team, the Product Owner is an experienced SQL analyst who picks up and builds a data-mapping task inside the current Sprint Backlog. Should the Product Owner participate in the Daily Scrum, and in what capacity?
- **ID Stem**: Di Tim Scrum data cloud, Product Owner merupakan analis SQL berpengalaman yang turut mengambil dan mengerjakan tugas pemetaan data dalam Sprint Backlog berjalan. Bolehkah Product Owner berpartisipasi dalam Daily Scrum, dan dalam kapasitas apa?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Daily Scrum | Clause: Scrum Events — Daily Scrum)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Only during the final three days of the Sprint to approve completed Increment acceptance criteria. | **ID:** Hanya pada tiga hari terakhir Sprint untuk menyetujui kriteria penerimaan Inkremen yang tuntas.
  - _Rationale EN_: Daily Scrum is not an approval gate; it is daily peer planning by those doing Sprint Backlog work.
  - _Rationale ID_: Daily Scrum bukan gerbang persetujuan, melainkan perencanaan harian para pelaksana Sprint Backlog.
- [KEY] `opt_1`: **EN:** Yes, participating as a Developer for that active Sprint Backlog item. | **ID:** Ya, ikut sebagai Developer khusus item Sprint Backlog yang dikerjakannya.
  - _Rationale EN_: Correct: Per Scrum Guide 2020, if the PO or SM are actively working on items in the Sprint Backlog, they participate as Developers.
  - _Rationale ID_: Benar: Sesuai Scrum Guide 2020, jika PO atau SM aktif mengerjakan item Sprint Backlog, mereka ikut sebagai Developers.
- [   ] `opt_2`: **EN:** No; the PO is barred from entering the Daily Scrum room. | **ID:** Tidak; PO dilarang memasuki ruang Daily Scrum.
  - _Rationale EN_: While Daily Scrum is an event for Developers, Scrum Guide 2020 explicitly allows PO/SM participation if they work on Sprint Backlog items.
  - _Rationale ID_: Meski acara ini milik Developers, Scrum Guide 2020 memperbolehkan PO/SM ikut jika mereka mengerjakan item Sprint Backlog.
- [   ] `opt_3`: **EN:** Yes, attending as the meeting chair to reprioritize the Sprint Backlog whenever blockers appear. | **ID:** Ya, hadir sebagai pimpinan rapat untuk mengurutkan ulang Sprint Backlog kapan pun hambatan muncul.
  - _Rationale EN_: Developers own the Daily Scrum and Sprint Backlog plan; the PO does not chair the event.
  - _Rationale ID_: Developers memiliki Daily Scrum dan rencana Sprint Backlog; PO tidak memimpin jalannya rapat.

- **Explanation (EN)**: The Scrum Guide 2020 specifies: "The Daily Scrum is a 15-minute event for the Developers of the Scrum Team... If the Product Owner or Scrum Master are actively working on items in the Sprint Backlog, they participate as Developers."
- **Explanation (ID)**: The Scrum Guide 2020 menegaskan bahwa Daily Scrum adalah acara 15 menit bagi Developers; apabila Product Owner atau Scrum Master aktif mengerjakan item Sprint Backlog, mereka berpartisipasi sebagai Developers.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0009 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: An EdTech Scrum Team running one-month Sprints invites zero customers or external stakeholders to Sprint Review, limiting the session to an internal PM checklist sign-off. Under The Scrum Guide, what is the true purpose and maximum timebox of Sprint Review?
- **ID Stem**: Tim Scrum EdTech dengan Sprint satu bulanan tidak mengundang pelanggan atau pemangku kepentingan eksternal ke Sprint Review dan membatasinya hanya sebagai daftar periksa persetujuan internal PM. Menurut The Scrum Guide, apa tujuan sejati dan batas waktu maksimal Sprint Review?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Review | Clause: Scrum Events — Sprint Review)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Evaluate individual Developer productivity and adjust team Definition of Done; max 3 hours. | **ID:** Mengevaluasi produktivitas individu Developer dan menyesuaikan Definition of Done tim; maksimal 3 jam.
  - _Rationale EN_: 3 hours is the Sprint Retrospective timebox, which focuses on team quality and effectiveness.
  - _Rationale ID_: 3 jam adalah batas waktu Sprint Retrospective yang berfokus pada kualitas dan efektivitas proses tim.
- [   ] `opt_1`: **EN:** Deliver a mandatory slide deck to executives for permission to release software to production. | **ID:** Menyajikan presentasi slide wajib kepada eksekutif demi memperoleh izin rilis perangkat lunak ke produksi.
  - _Rationale EN_: Sprint Review is neither a slide-deck gate nor a release approval meeting; Increments can ship anytime.
  - _Rationale ID_: Sprint Review bukan rapat izin rilis; Inkremen siap pakai dapat dirilis kapan saja selama Sprint.
- [KEY] `opt_2`: **EN:** Inspect Sprint outcome with stakeholders and adapt; max 4 hours for 1-month Sprint. | **ID:** Inspeksi hasil Sprint bersama pemangku kepentingan dan adaptasi; maks 4 jam.
  - _Rationale EN_: Correct: Sprint Review brings Scrum Team and stakeholders together to inspect outcomes, review market context, and adapt the Product Backlog (4-hour cap for 1-month Sprint).
  - _Rationale ID_: Benar: Sprint Review mempertemukan Tim Scrum dan pemangku kepentingan untuk menginspeksi hasil serta mengadaptasi Product Backlog (maksimal 4 jam untuk Sprint sebulan).
- [   ] `opt_3`: **EN:** Freeze next Sprint Backlog with executive sign-off; max 8 hours. | **ID:** Kunci Backlog Sprint depan dengan tanda tangan eksekutif; maks 8 jam.
  - _Rationale EN_: 8 hours is Sprint Planning’s cap, and Sprint Review is an adaptive working session, not a sign-off gate.
  - _Rationale ID_: 8 jam adalah batas Sprint Planning, dan Sprint Review adalah sesi kerja adaptif, bukan gerbang tanda tangan.

- **Explanation (EN)**: Sprint Review is timeboxed to a maximum of four hours for a one-month Sprint (usually shorter for shorter Sprints). The Scrum Team presents work results to key stakeholders and collaborates on what to do next.
- **Explanation (ID)**: Sprint Review berbatas maksimal empat jam untuk Sprint satu bulan (lebih singkat jika Sprint lebih pendek) guna menginspeksi hasil Sprint bersama pemangku kepentingan dan mengadaptasi langkah selanjutnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0010 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: During a Sprint Retrospective at a telecom billing team, members spend 20 minutes solely complaining about Jira ticket templates and wrap up without addressing repeated merge conflicts or outdated testing criteria. Which areas should Sprint Retrospective inspect?
- **ID Stem**: Saat Sprint Retrospective di tim penagihan telekomunikasi, anggota menghabiskan 20 menit hanya mengeluhkan templat tiket Jira lalu selesai tanpa membahas konflik merge berulang maupun kriteria pengujian yang usang. Aspek apa yang semestinya diinspeksi dalam Sprint Retrospective?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Retrospective | Clause: Scrum Events — Sprint Retrospective)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Product Backlog reordering and revenue forecasts. | **ID:** Pengurutan Product Backlog dan proyeksi pendapatan.
  - _Rationale EN_: Market and Product Backlog adaptation belong in the Sprint Review, whereas Retrospective focuses on team effectiveness and quality.
  - _Rationale ID_: Adaptasi Product Backlog dan konteks pasar dibahas di Sprint Review, bukan Retrospektif.
- [   ] `opt_1`: **EN:** Only external vendor SLA penalties while avoiding interpersonal team dynamics. | **ID:** Hanya penalti SLA vendor eksternal sambil menghindari pembahasan dinamika antarpribadi tim.
  - _Rationale EN_: Interactions among Scrum Team members are central to Retrospective improvement.
  - _Rationale ID_: Interaksi antar-anggota Tim Scrum justru menjadi bagian penting perbaikan di Retrospektif.
- [   ] `opt_2`: **EN:** Individual performance rankings prepared by the Scrum Master to determine annual bonuses. | **ID:** Pemeringkatan kinerja individu yang disiapkan Scrum Master untuk menentukan bonus tahunan.
  - _Rationale EN_: Scrum Retrospective fosters psychological safety and collective improvement, never individual bonus grading.
  - _Rationale ID_: Retrospektif membangun perbaikan kolektif tanpa penilaian bonus individu.
- [KEY] `opt_3`: **EN:** Individuals, interactions, processes, tools, and the Definition of Done. | **ID:** Individu, interaksi, proses, alat, serta Definition of Done.
  - _Rationale EN_: Correct: The Scrum Guide lists individuals, interactions, processes, tools, and Definition of Done as core Retrospective inspection areas (max 3 hours for 1-month Sprint).
  - _Rationale ID_: Benar: The Scrum Guide mencakup individu, interaksi, proses, alat, dan Definition of Done dalam inspeksi Retrospektif.

- **Explanation (EN)**: The Sprint Retrospective concludes the Sprint (max 3 hours for a one-month Sprint). The Scrum Team inspects individuals, interactions, processes, tools, and Definition of Done, identifying the most helpful improvements to enact as soon as possible.
- **Explanation (ID)**: Sprint Retrospective menutup Sprint (maksimal 3 jam untuk Sprint satu bulan) dengan menginspeksi individu, interaksi, proses, alat, serta Definition of Done untuk merencanakan perbaikan kualitas dan efektivitas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0011 — empiricism | L3 (Analyze / analytical)

- **EN Stem**: An insurance core policy team running two-week Sprints realizes on Thursday afternoon that its primary user story needs two more days of testing. The Product Owner asks to extend this Sprint through next Tuesday so the Sprint finishes "100% successful." Why does Scrum reject extending the Sprint?
- **ID Stem**: Tim inti polis asuransi yang menjalankan Sprint dua mingguan menyadari pada Kamis sore bahwa user story utamanya butuh dua hari pengujian tambahan. Product Owner meminta Sprint diperpanjang hingga Selasa depan agar Sprint selesai "100% berhasil". Mengapa Scrum menolak perpanjangan Sprint?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — The Sprint | Clause: Scrum Events — The Sprint)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Fixed timeboxes preserve empirical cadence; unfinished items return to the Product Backlog. | **ID:** Kotak waktu tetap menjaga ritme empiris; item tersisa kembali ke Product Backlog.
  - _Rationale EN_: Correct: Fixed Sprint length ensures predictable inspection intervals and forces honest visibility of undone work.
  - _Rationale ID_: Benar: Durasi Sprint yang tetap menjaga keteraturan inspeksi empiris dan menampilkan pekerjaan tertunda secara jujur.
- [   ] `opt_1`: **EN:** Extending Sprints breaks payroll cycles and Jira closing. | **ID:** Memperpanjang Sprint mengganggu siklus gaji dan penutupan Jira.
  - _Rationale EN_: The reason is empirical cadence and transparency, not payroll software or Jira mechanics.
  - _Rationale ID_: Alasannya adalah kestabilan ritme empiris dan transparansi, bukan urusan penggajian atau fitur alat.
- [   ] `opt_2`: **EN:** Teams may extend Sprints twice per quarter if velocity holds. | **ID:** Tim boleh memperpanjang Sprint dua kali per kuartal jika velocity tetap.
  - _Rationale EN_: Sprints are fixed-length containers and are never extended to absorb undone items.
  - _Rationale ID_: Sprint memiliki kotak waktu tetap dan tidak pernah diperpanjang demi menuntaskan item tersisa.
- [   ] `opt_3`: **EN:** Unfinished items lock automatically into next Sprint without PO review. | **ID:** Item belum selesai terkunci otomatis ke Sprint depan tanpa tinjauan PO.
  - _Rationale EN_: Undone PBIs return to the Product Backlog so the PO decides whether they remain highest priority.
  - _Rationale ID_: Item yang belum memenuhi DoD kembali ke Product Backlog agar Product Owner memutuskan prioritasnya kembali.

- **Explanation (EN)**: Consistent Sprint length creates reliability and limits risk horizon. If a Product Backlog item does not meet the Definition of Done when the Sprint ends, it returns to the Product Backlog for Product Owner consideration.
- **Explanation (ID)**: Durasi Sprint yang konsisten menjaga keteraturan belajar dan membatasi horizon risiko. Item yang belum memenuhi DoD saat Sprint berakhir dikembalikan ke Product Backlog untuk dipertimbangkan kembali oleh Product Owner.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0012 — empiricism | L4 (Evaluate / situational_judgment)

- **EN Stem**: Every two weeks, an HR payroll Scrum Team fills a digital board with 14 Retrospective complaints and votes on them, yet nothing changes because all action items sit forgotten in Confluence. How should the team make Retrospective adaptation real?
- **ID Stem**: Setiap dua minggu, Tim Scrum penggajian SDM mengisi papan digital dengan 14 keluhan Retrospektif dan memvotingnya, namun tidak ada yang berubah karena semua rencana aksi terlupakan di Confluence. Bagaimana tim sebaiknya mewujudkan adaptasi Retrospektif secara nyata?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Retrospective | Clause: Scrum Events — Sprint Retrospective)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Convert all 14 complaints into mandatory Product Backlog stories prioritized by HR executives. | **ID:** Ubah ke-14 keluhan menjadi item wajib Product Backlog yang diurutkan oleh eksekutif SDM.
  - _Rationale EN_: Team process improvements belong to the Scrum Team’s working agreements/Sprint Backlog rather than waiting behind executive features.
  - _Rationale ID_: Perbaikan cara kerja tim menjadi kewenangan Tim Scrum untuk segera dijalankan tanpa menunggu antrean fitur eksekutif.
- [KEY] `opt_1`: **EN:** Select the top improvements and place them straight into the next Sprint Backlog. | **ID:** Pilih perbaikan utama lalu masukkan langsung ke Sprint Backlog berikutnya.
  - _Rationale EN_: Correct: The Scrum Guide notes that the most impactful improvements are addressed as soon as possible and may even be added to the Sprint Backlog.
  - _Rationale ID_: Benar: The Scrum Guide menyatakan perbaikan paling berdampak ditangani sesegera mungkin dan dapat masuk ke Sprint Backlog.
- [   ] `opt_2`: **EN:** Assign all 14 items to the Scrum Master alone. | **ID:** Serahkan seluruh 14 keluhan hanya kepada Scrum Master.
  - _Rationale EN_: The whole Scrum Team owns continuous improvement; dumping 14 items on the SM fails.
  - _Rationale ID_: Perbaikan proses merupakan tanggung jawab seluruh Tim Scrum, bukan tugas tunggal Scrum Master.
- [   ] `opt_3`: **EN:** Hold Sprint Retrospectives quarterly instead of every Sprint so complaints have time to mature. | **ID:** Selenggarakan Sprint Retrospective setiap kuartal saja alih-alih tiap Sprint agar keluhan matang.
  - _Rationale EN_: Skipping Sprint Retrospectives violates Scrum’s inspect-and-adapt loop.
  - _Rationale ID_: Menghilangkan Retrospektif per Sprint melanggar siklus inspeksi dan adaptasi Scrum.

- **Explanation (EN)**: Inspection without adaptation is futile. Picking one or two high-leverage improvements and placing them visibly into the upcoming Sprint Backlog makes adaptation concrete.
- **Explanation (ID)**: Inspeksi tanpa adaptasi adalah sia-sia. Memilih satu atau dua perbaikan paling berdampak lalu memasukkannya ke Sprint Backlog berikutnya memastikan perubahan benar-benar terlaksana.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0013 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: An AI fraud detection team is building adaptive machine-learning rules against rapidly shifting scammer tactics, yet an executive asks why they cannot lock all specifications in a 12-month waterfall schedule. Why does Scrum fit complex work?
- **ID Stem**: Tim deteksi penipuan AI membangun aturan machine learning adaptif menghadapi taktik penipu yang berubah cepat, namun eksekutif menanyakan mengapa spesifikasi tidak dikunci dalam jadwal waterfall 12 bulan. Mengapa Scrum tepat untuk pekerjaan kompleks?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Theory | Clause: Scrum Theory)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Gantt charts work only for hardware manufacturing and fail automatically in every software project. | **ID:** Bagan Gantt hanya cocok untuk manufaktur perangkat keras dan pasti gagal di semua proyek perangkat lunak.
  - _Rationale EN_: Simple, repetitive software configuration may need less discovery; complexity—not file type—drives empirical fit.
  - _Rationale ID_: Tingkat kompleksitas dan ketidakpastian masalahlah yang menentukan kecocokan empirisme, bukan sekadar jenis industri.
- [   ] `opt_1`: **EN:** Scrum eliminates uncertainty completely once the team finishes three consecutive Sprints. | **ID:** Scrum menghapus ketidakpastian sepenuhnya begitu tim menuntaskan tiga Sprint berturut-turut.
  - _Rationale EN_: Complex environments remain dynamic; Scrum manages ongoing uncertainty rather than erasing it.
  - _Rationale ID_: Lingkungan kompleks selalu dinamis; Scrum mengelola ketidakpastian tersebut, bukan menghilangkannya.
- [KEY] `opt_2`: **EN:** Iterative delivery optimizes predictability and controls risk amid high unknowns. | **ID:** Pengiriman iteratif mengoptimalkan prediktabilitas dan risiko saat banyak hal tak pasti.
  - _Rationale EN_: Correct: The Scrum Guide grounds empiricism in learning from actual experience and making decisions based on what is observed.
  - _Rationale ID_: Benar: The Scrum Guide mendasarkan empirisme pada pembelajaran dari pengalaman nyata untuk mengendalikan risiko di lingkungan kompleks.
- [   ] `opt_3`: **EN:** Scrum bans architecture plans and product roadmaps. | **ID:** Scrum melarang rencana arsitektur dan peta jalan produk.
  - _Rationale EN_: Scrum supports forecasting and architecture—just iteratively adapted to evidence rather than rigidly frozen.
  - _Rationale ID_: Scrum tetap mendukung arsitektur dan peta jalan yang beradaptasi secara empiris, bukan dibekukan kaku.

- **Explanation (EN)**: Empiricism asserts that knowledge comes from experience and making decisions based on what is observed. Short Sprints inspect real Increments frequently, limiting risk and maximizing adaptability.
- **Explanation (ID)**: Empirisme meyakini pengetahuan lahir dari pengalaman dan keputusan berbasis data teramati; iterasi pendek membatasi risiko dan menjaga ketangkasan dalam kompleksitas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0014 — empiricism | L3 (Analyze / situational_judgment)

- **EN Stem**: On Day 4 of a two-week Sprint, a critical tax-rounding defect hits production in a retail POS system. Fixing it immediately will require three days of Developer effort and threatens lower-priority Sprint Backlog items. What should the Scrum Team do?
- **ID Stem**: Pada Hari ke-4 Sprint dua mingguan, cacat pembulatan pajak kritis muncul di produksi sistem POS ritel. Memperbaikinya segera butuh tiga hari upaya Developers dan mengancam item Sprint Backlog berprioritas lebih rendah. Apa yang sebaiknya dilakukan Tim Scrum?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — The Sprint | Clause: Scrum Events — The Sprint)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Defer the bug until next Sprint since Sprint Backlogs stay frozen. | **ID:** Tunda bug hingga Sprint depan karena Sprint Backlog terkunci.
  - _Rationale EN_: Sprint Backlog is emergent, not an inflexible contract that ignores urgent production impacts.
  - _Rationale ID_: Sprint Backlog bersifat adaptif; tim tidak kaku menolak gangguan produksi kritis.
- [   ] `opt_1`: **EN:** Developers absorb the three-day bug fix by working unlogged overtime and skipping regression tests. | **ID:** Developers menanggung perbaikan tiga hari lewat lembur tak tercatat dan melewatkan uji regresi.
  - _Rationale EN_: Skipping tests degrades the Definition of Done and embeds worse production risks.
  - _Rationale ID_: Melewatkan uji regresi melanggar Definition of Done dan memicu risiko produksi lebih besar.
- [   ] `opt_2`: **EN:** The Scrum Master unilaterally moves two feature stories out of the Sprint without telling the Product Owner. | **ID:** Scrum Master memindahkan dua story fitur keluar Sprint secara sepihak tanpa memberi tahu Product Owner.
  - _Rationale EN_: Scope trade-offs belong to the Product Owner and Developers collaboratively, not unilateral Scrum Master action.
  - _Rationale ID_: Pertukaran cakupan diputuskan kolaboratif oleh Product Owner dan Developers, bukan sepihak oleh Scrum Master.
- [KEY] `opt_3`: **EN:** Renegotiate Sprint scope with the PO while keeping quality and Sprint Goal intact. | **ID:** Negosiasi ulang cakupan Sprint bersama PO dengan menjaga mutu dan Sprint Goal.
  - _Rationale EN_: Correct: The Scrum Guide explicitly permits renegotiating Sprint Backlog scope with the PO as new urgent insights emerge.
  - _Rationale ID_: Benar: The Scrum Guide membolehkan negosiasi ulang cakupan Sprint bersama PO saat kebutuhan mendesak muncul.

- **Explanation (EN)**: During the Sprint, no changes are made that would endanger the Sprint Goal and quality does not decrease, while scope may be clarified and renegotiated with the Product Owner as more is learned.
- **Explanation (ID)**: Selama Sprint berlangsung, kualitas tidak boleh turun dan Sprint Goal tetap dijaga, sementara cakupan item dapat dinegosiasikan ulang dengan Product Owner saat muncul temuan mendesak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0015 — empiricism | L3 (Analyze / analytical)

- **EN Stem**: A travel booking VP complains that Scrum is broken because a release burn-up chart projected completion on June 10, yet unexpected airline API changes pushed remaining work to June 24. How does The Scrum Guide view forecasting tools like burn-ups?
- **ID Stem**: Seorang VP pemesanan perjalanan mengeluhkan Scrum rusak karena grafik burn-up rilis memproyeksikan selesai 10 Juni, namun perubahan API maskapai menggeser sisa pekerjaan ke 24 Juni. Bagaimana The Scrum Guide memandang alat peramalan seperti burn-up?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — The Sprint | Clause: Scrum Events — The Sprint)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** They serve as helpful forecasting aids, yet cannot replace empiricism amid complex unknowns. | **ID:** Alat proyeksi tersebut membantu, namun tak menggantikan empirisme di tengah kompleksitas.
  - _Rationale EN_: Correct: The Scrum Guide explicitly notes burn-downs, burn-ups, and CFDs do not replace empiricism; only what has already happened may be used for forward-looking decisions.
  - _Rationale ID_: Benar: The Scrum Guide menegaskan grafik proyeksi hanyalah alat bantu yang tak menggantikan empirisme menghadapi kompleksitas.
- [   ] `opt_1`: **EN:** Burn-up charts are mandatory artifacts bound to initial baselines. | **ID:** Grafik burn-up adalah artefak wajib yang terikat baseline awal.
  - _Rationale EN_: Scrum defines three artifacts (Product Backlog, Sprint Backlog, Increment); burn-ups are optional complementary practices.
  - _Rationale ID_: Artefak resmi Scrum hanya tiga; grafik burn-up bersifat opsional dan bukan kontrak baseline.
- [   ] `opt_2`: **EN:** The PO failed because Scrum Masters lock partner APIs upfront. | **ID:** PO gagal karena Scrum Master wajib mengunci API mitra sejak awal.
  - _Rationale EN_: External partner shifts exemplify real-world complexity that empirical adaptation responds to.
  - _Rationale ID_: Perubahan mitra eksternal adalah realitas kompleks yang justru direspons melalui adaptasi empiris.
- [   ] `opt_3`: **EN:** Exclude API uncertainty so executive burn-ups stay smooth. | **ID:** Keluarkan ketidakpastian API agar grafik eksekutif tetap mulus.
  - _Rationale EN_: Hiding emerging work violates artifact transparency.
  - _Rationale ID_: Menyembunyikan pekerjaan baru yang muncul melanggar prinsip transparansi.

- **Explanation (EN)**: Various practices exist to forecast progress (burn-downs, burn-ups, CFDs). While proven useful, they do not replace the importance of empiricism: in complex environments, what will happen is unknown until observed.
- **Explanation (ID)**: Beragam teknik seperti burn-down atau burn-up berguna memproyeksikan progres, namun tidak menggantikan empirisme karena keputusan ke depan harus berdasar fakta yang telah teramati.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0016 — empiricism | L4 (Evaluate / analytical)

- **EN Stem**: Using Evidence-Based Management (EBM), a consumer marketplace team observes strong revenue and high daily active users on its legacy desktop portal, yet customer satisfaction surveys show severe drop-off on mobile checkout compared with competitor offerings. Which pair of Key Value Areas frames this strategic gap?
- **ID Stem**: Dengan Evidence-Based Management (EBM), tim lokapasar konsumen melihat pendapatan kuat dan pengguna aktif harian tinggi di portal desktop lama, namun survei kepuasan menunjukkan banyak pelanggan batal di checkout seluler dibanding pesaing. Pasangan Key Value Area mana yang membingkai celah strategis ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Key Value Areas — Current Value & Unrealized Value | Clause: Key Value Areas — Current Value & Unrealized Value)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Low Current Value paired with maximized Time-to-Market responsiveness. | **ID:** Current Value rendah berpasangan dengan responsivitas Time-to-Market yang sudah maksimal.
  - _Rationale EN_: Desktop revenue and active users indicate solid Current Value; the missing piece is captured mobile Unrealized Value.
  - _Rationale ID_: Pendapatan desktop yang kuat menunjukkan Current Value tinggi; peluang terbesarnya adalah Unrealized Value.
- [KEY] `opt_1`: **EN:** Strong Current Value today alongside major Unrealized Value in mobile. | **ID:** Current Value tinggi saat ini disertai Unrealized Value besar di seluler.
  - _Rationale EN_: Correct: Current Value reflects present customer value delivered, while Unrealized Value captures market opportunity and satisfaction gaps.
  - _Rationale ID_: Benar: Current Value mengukur nilai yang dinikmati saat ini, sedangkan Unrealized Value menyoroti potensi pasar dan celah kepuasan.
- [   ] `opt_2`: **EN:** High Ability-to-Innovate paired with low mobile Velocity. | **ID:** Ability-to-Innovate tinggi berpasangan dengan Velocity seluler rendah.
  - _Rationale EN_: Velocity is not an EBM Key Value Area, and Ability-to-Innovate measures technical ease of delivering change rather than market gap.
  - _Rationale ID_: Velocity bukan Key Value Area EBM, sedangkan Ability-to-Innovate mengukur kapabilitas inovasi, bukan peluang pasar.
- [   ] `opt_3`: **EN:** High Time-to-Market paired with zero Unrealized Value because desktop revenue covers costs. | **ID:** Time-to-Market tinggi dengan Unrealized Value nol karena pendapatan desktop sudah menutup biaya.
  - _Rationale EN_: Ignoring mobile drop-off leaves huge Unrealized Value unaddressed despite healthy legacy desktop revenue.
  - _Rationale ID_: Mengabaikan kegagalan checkout seluler justru membiarkan Unrealized Value besar terlewat.

- **Explanation (EN)**: Evidence-Based Management defines four Key Value Areas: Current Value (value delivered right now), Unrealized Value (potential future value from unmet customer needs), Ability-to-Innovate, and Time-to-Market.
- **Explanation (ID)**: Evidence-Based Management memetakan empat Key Value Area: Current Value (nilai saat ini), Unrealized Value (potensi nilai dari kebutuhan belum terpenuhi), Ability-to-Innovate, dan Time-to-Market.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0017 — empiricism | L5 (Evaluate / complex_case)

- **EN Stem**: An enterprise ERP Scrum Team discovers it takes 9 weeks to release a minor pricing-rule experiment because engineers spend 65% of each Sprint patching legacy crashes and waiting on manual change-advisory reviews. Under Evidence-Based Management, which Key Value Areas are visibly impaired, and what should leadership inspect first?
- **ID Stem**: Tim Scrum ERP korporat mendapati butuh 9 minggu untuk merilis eksperimen aturan harga kecil karena insinyur menghabiskan 65% tiap Sprint menambal kerusakan sistem lama dan menunggu tinjauan dewan perubahan manual. Menurut EBM, Key Value Area mana yang terganggu dan apa yang perlu diinspeksi pertama kali?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Key Value Areas — Ability-to-Innovate & Time-to-Market | Clause: Key Value Areas — Ability-to-Innovate & Time-to-Market)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Current Value alone is impaired; enforce longer 8-week Sprints so manual reviews fit inside each Sprint. | **ID:** Hanya Current Value yang terganggu; terapkan Sprint 8 minggu agar tinjauan manual muat dalam satu Sprint.
  - _Rationale EN_: The Scrum Guide caps Sprint length at one month max, and longer batches worsen Time-to-Market.
  - _Rationale ID_: Scrum membatasi Sprint maksimal satu bulan, dan memperpanjang Sprint justru memperburuk Time-to-Market.
- [   ] `opt_1`: **EN:** Increase Story Point commitments per Sprint to pressure engineers into closing pricing experiments faster. | **ID:** Naikkan target komitmen Story Point per Sprint untuk menekan insinyur menuntaskan eksperimen harga lebih cepat.
  - _Rationale EN_: Pressuring higher point output without removing debt and manual gates worsens defects and delays.
  - _Rationale ID_: Menekan angka Story Point tanpa membenahi utang teknis dan gerbang rilis hanya memperbanyak cacat.
- [KEY] `opt_2`: **EN:** Ability-to-Innovate and Time-to-Market; trim technical debt and manual approval gates. | **ID:** Ability-to-Innovate dan Time-to-Market; pangkas utang teknis dan gerbang persetujuan manual.
  - _Rationale EN_: Correct: Defect maintenance eats Ability-to-Innovate while manual change gates inflate Time-to-Market, blocking empirical learning.
  - _Rationale ID_: Benar: Waktu habis untuk menambal cacat menurunkan Ability-to-Innovate, sementara gerbang manual memperlambat Time-to-Market.
- [   ] `opt_3`: **EN:** Only Unrealized Value suffers; run larger market surveys first. | **ID:** Hanya Unrealized Value yang terganggu; jalankan survei pasar lebih besar dahulu.
  - _Rationale EN_: Market surveys cannot shorten a 9-week release cycle or eliminate 65% legacy patching.
  - _Rationale ID_: Survei pemasaran tidak memangkas siklus rilis 9 minggu maupun mengatasi beban pemeliharaan 65%.

- **Explanation (EN)**: Ability-to-Innovate tracks the degree to which technical debt, unplanned support, and bottlenecks block new capabilities, while Time-to-Market tracks how fast value reaches users. Both must improve for rapid empiricism.
- **Explanation (ID)**: Ability-to-Innovate mengukur sejauh mana utang teknis dan kerja tambal-sulam menghambat inovasi, sedangkan Time-to-Market mengukur kecepatan pembelajaran sampai ke pengguna.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0018 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: A digital wallet engineering director forms a 9-person Scrum Team and proposes dividing it internally into a "Senior Backend Sub-Team" and a "QA Sub-Team" with a team lead reporting weekly status. How does The Scrum Guide define the Scrum Team structure?
- **ID Stem**: Seorang direktur rekayasa dompet digital membentuk Tim Scrum berisi 9 orang dan mengusulkan membaginya secara internal menjadi "Sub-Tim Backend Senior" dan "Sub-Tim QA" dengan ketua tim pelapor status mingguan. Bagaimana The Scrum Guide mendefinisikan struktur Tim Scrum?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team | Clause: Scrum Team)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Functional Dev and QA sub-teams led by a Lead Developer. | **ID:** Sub-tim fungsional Dev dan QA dipimpin seorang Lead Developer.
  - _Rationale EN_: Sub-teams and formal hierarchies inside the Scrum Team directly contradict The Scrum Guide.
  - _Rationale ID_: Sub-tim dan hierarki internal bertentangan langsung dengan The Scrum Guide.
- [   ] `opt_1`: **EN:** A cross-functional group up to 25 people managed by a Scrum Master who assigns tasks daily. | **ID:** Kelompok lintas fungsi hingga 25 orang yang dikelola Scrum Master melalui pembagian tugas harian.
  - _Rationale EN_: Teams exceeding ~10 struggle with communication overhead, and Scrum Teams are self-managing rather than SM-assigned.
  - _Rationale ID_: Tim di atas ~10 orang sulit berkomunikasi efektif, dan Tim Scrum mengelola diri sendiri bukan ditugaskan SM.
- [   ] `opt_2`: **EN:** Two separate units: Developers who own technical delivery and an external Business Owner who sits outside the Scrum Team. | **ID:** Dua unit terpisah: Developers pemilik pengiriman teknis dan Business Owner eksternal di luar Tim Scrum.
  - _Rationale EN_: The Product Owner, Scrum Master, and Developers together form one unified Scrum Team.
  - _Rationale ID_: Product Owner, Scrum Master, dan Developers menyatu sebagai satu Tim Scrum yang utuh.
- [KEY] `opt_3`: **EN:** One cohesive, cross-functional unit (~10 or fewer) with zero sub-teams or hierarchies. | **ID:** Satu unit utuh lintas fungsi (~10 orang atau kurang) tanpa sub-tim maupun hierarki.
  - _Rationale EN_: Correct: The Scrum Guide explicitly forbids sub-teams or hierarchies inside a Scrum Team and emphasizes whole-team accountability.
  - _Rationale ID_: Benar: The Scrum Guide menegaskan tidak ada sub-tim maupun hierarki di dalam Tim Scrum dan seluruh anggota berbagi akuntabilitas nilai.

- **Explanation (EN)**: Per The Scrum Guide, the fundamental unit of Scrum is a small team of people (typically 10 or fewer), consisting of one Scrum Master, one Product Owner, and Developers, with no sub-teams or hierarchies.
- **Explanation (ID)**: Menurut The Scrum Guide, Tim Scrum adalah unit kecil (umumnya 10 orang atau kurang) terdiri atas satu Scrum Master, satu Product Owner, dan Developers tanpa sub-tim atau hierarki.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0019 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: Three regional directors at an energy utility app cannot agree on feature order, so they appoint themselves as a joint "Product Owner Committee" where majority votes decide backlog priority. Why does The Scrum Guide prohibit a Product Owner committee?
- **ID Stem**: Tiga direktur regional di aplikasi utilitas energi tidak sepakat soal urutan fitur, sehingga mereka menunjuk diri sebagai "Komite Product Owner" gabungan yang menentukan prioritas backlog lewat voting mayoritas. Mengapa The Scrum Guide melarang komite Product Owner?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: Scrum Team — Product Owner)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** One person accountable for maximizing product value while representing wider needs. | **ID:** Satu orang akuntabel memaksimalkan nilai produk sambil mewakili ragam kebutuhan.
  - _Rationale EN_: Correct: Single-person PO accountability prevents contradictory priorities and ensures clear value decisions.
  - _Rationale ID_: Benar: Akuntabilitas tunggal pada satu orang Product Owner mencegah prioritas ganda yang saling bertentangan.
- [   ] `opt_1`: **EN:** Committees slow Daily Scrums by forcing three directors to attend. | **ID:** Komite memperlambat Daily Scrum karena memaksa tiga direktur hadir.
  - _Rationale EN_: POs do not even have to attend Daily Scrum unless working on Sprint Backlog items; the core issue is fragmented value accountability.
  - _Rationale ID_: PO tidak wajib hadir di Daily Scrum; masalah intinya adalah terpecahnya akuntabilitas nilai produk.
- [   ] `opt_2`: **EN:** Committees are allowed only above 200 Product Backlog items. | **ID:** Komite boleh dibentuk hanya jika Product Backlog melampaui 200 item.
  - _Rationale EN_: No backlog size permits a committee; one person remains the Product Owner.
  - _Rationale ID_: Ukuran backlog berapa pun tetap menuntut satu orang Product Owner tunggal.
- [   ] `opt_3`: **EN:** The Scrum Master casts the tie-breaking vote if a PO committee deadlocks. | **ID:** Scrum Master memberi suara penentu saat komite PO mengalami kebuntuan.
  - _Rationale EN_: The Scrum Master does not own Product Backlog ordering and no PO committee should exist.
  - _Rationale ID_: Scrum Master tidak memiliki kewenangan menentukan urutan Product Backlog.

- **Explanation (EN)**: The Scrum Guide states unequivocally: "The Product Owner is one person, not a committee. The Product Owner may represent the needs of many stakeholders in the Product Backlog."
- **Explanation (ID)**: The Scrum Guide menyatakan tegas bahwa Product Owner adalah satu orang, bukan komite, yang mewakili kebutuhan berbagai pemangku kepentingan dalam Product Backlog.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0020 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: An overloaded Product Owner for a healthcare EHR platform asks a Developer and a domain nurse analyst to draft acceptance criteria and split Product Backlog items before Sprint Planning, while reviewing the final ordering herself. Is this permitted by The Scrum Guide?
- **ID Stem**: Seorang Product Owner platform rekam medis elektronik (EHR) yang sibuk meminta Developer dan analis perawat menyusun kriteria penerimaan serta memecah item Product Backlog sebelum Sprint Planning, sementara ia meninjau urutan akhirnya sendiri. Apakah hal ini diperbolehkan menurut The Scrum Guide?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: Scrum Team — Product Owner)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** No, unless the Scrum Master approves each delegated item during Sprint Review. | **ID:** Tidak, kecuali Scrum Master menyetujui setiap item yang didelegasikan saat Sprint Review.
  - _Rationale EN_: The Scrum Master does not approve Product Backlog items.
  - _Rationale ID_: Scrum Master tidak memiliki peran menyetujui item Product Backlog.
- [KEY] `opt_1`: **EN:** Yes; the PO may delegate backlog work while keeping full accountability. | **ID:** Ya; PO boleh mendelegasikan tugas backlog sambil tetap memegang akuntabilitas.
  - _Rationale EN_: Correct: The Scrum Guide explicitly notes the PO may do the work or have others do it, while the PO remains accountable.
  - _Rationale ID_: Benar: The Scrum Guide membolehkan PO mendelegasikan pengerjaan teknis backlog namun akuntabilitas tetap pada PO.
- [   ] `opt_2`: **EN:** No; only the Product Owner may type into the Product Backlog. | **ID:** Tidak; hanya Product Owner yang boleh menyunting isi Product Backlog.
  - _Rationale EN_: Developers and analysts frequently help refine and write details; the PO owns final accountability and ordering.
  - _Rationale ID_: Developers dan analis sering membantu penyempurnaan isi backlog; PO tetap bertanggung jawab penuh atas keputusan nilai.
- [   ] `opt_3`: **EN:** Only if the domain nurse analyst formally takes the Product Owner title during Sprint Planning. | **ID:** Hanya boleh jika analis perawat mengambil alih jabatan Product Owner secara resmi saat Sprint Planning.
  - _Rationale EN_: Delegating drafting work does not transfer the Product Owner accountability.
  - _Rationale ID_: Mendelegasikan penulisan rincian tidak memindahkan akuntabilitas Product Owner.

- **Explanation (EN)**: Per The Scrum Guide, the Product Owner may perform Product Backlog management work personally or delegate the responsibility to others. Regardless, the Product Owner remains accountable for maximizing value.
- **Explanation (ID)**: Sesuai The Scrum Guide, Product Owner dapat mengerjakan sendiri atau mendelegasikan tugas pengelolaan Product Backlog, namun akuntabilitas akhir tetap berada pada Product Owner.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0021 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: At a B2B procurement SaaS company, a VP of Sales logs into the backlog tool and drags her client’s custom report to Rank #1 above regulatory tax patches without speaking to the Product Owner. How should the Scrum Master address this organizational issue?
- **ID Stem**: Di perusahaan SaaS pengadaan B2B, VP Penjualan masuk ke alat backlog dan menyeret laporan kustom kliennya ke Peringkat #1 di atas tambalan pajak regulasi tanpa berbicara dengan Product Owner. Bagaimana Scrum Master semestinya menangani masalah organisasi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: Scrum Team — Product Owner)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Create a shadow "VIP Executive Backlog" controlled by Sales alongside the Product Owner’s backlog. | **ID:** Buat "Backlog Eksekutif VIP" bayangan yang dikelola Penjualan di samping backlog milik Product Owner.
  - _Rationale EN_: Multiple backlogs fragment capacity and violate Scrum’s single Product Backlog for one product.
  - _Rationale ID_: Banyak backlog memecah kapasitas dan melanggar prinsip satu Product Backlog per produk.
- [   ] `opt_1`: **EN:** Accept the VP’s drag-and-drop rank automatically since Sales sits higher on the corporate org chart. | **ID:** Terima urutan seret-lepas VP secara otomatis karena posisi Penjualan lebih tinggi pada struktur organisasi.
  - _Rationale EN_: Corporate hierarchy cannot override Product Owner backlog accountability in Scrum.
  - _Rationale ID_: Hierarki struktural tidak boleh mengabaikan akuntabilitas Product Owner terhadap urutan nilai.
- [KEY] `opt_2`: **EN:** Coach the VP that organizational Scrum requires respecting PO decisions and convincing the PO of value. | **ID:** Bimbing VP bahwa Scrum organisasi menuntut penghormatan atas keputusan PO serta meyakinkan PO soal nilai bisnis.
  - _Rationale EN_: Correct: The Scrum Guide states the entire organization must respect the PO’s decisions; stakeholders persuade the PO rather than overriding the backlog.
  - _Rationale ID_: Benar: The Scrum Guide menegaskan seluruh organisasi wajib menghormati keputusan PO; pemangku kepentingan meyakinkan PO, bukan menyerobot backlog.
- [   ] `opt_3`: **EN:** Encourage the VP to negotiate directly with senior Developers so the change enters the current Sprint quietly. | **ID:** Sarankan VP bernegosiasi langsung dengan Developers senior agar perubahan masuk Sprint berjalan secara diam-diam.
  - _Rationale EN_: Bypassing the PO undermines backlog transparency and disrupts Sprint focus.
  - _Rationale ID_: Melangkahi PO merusak transparansi Product Backlog dan mengganggu fokus Sprint.

- **Explanation (EN)**: The Scrum Guide emphasizes that for Product Owners to succeed, the entire organization must respect their decisions, visible in the content and ordering of the Product Backlog. Those wanting changes must convince the Product Owner.
- **Explanation (ID)**: The Scrum Guide menegaskan seluruh organisasi harus menghormati keputusan Product Owner atas isi dan urutan Product Backlog; siapa pun yang menginginkan perubahan harus meyakinkan Product Owner.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0022 — accountabilities | L3 (Analyze / analytical)

- **EN Stem**: An InsurTech Product Owner currently places items at the top of the Product Backlog solely in chronological order of when executives emailed them, causing high-risk API assumptions to surface months too late. Which ordering approach better reflects Product Owner accountability?
- **ID Stem**: Seorang Product Owner InsurTech saat ini menempatkan item di puncak Product Backlog semata-mata berdasarkan urutan waktu email eksekutif masuk, membuat asumsi API berisiko tinggi baru terungkap berbulan-bulan kemudian. Pendekatan pengurutan mana yang lebih mencerminkan akuntabilitas Product Owner?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: Scrum Team — Product Owner)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Sort alphabetically so departments get equal monthly turns. | **ID:** Urutkan alfabetis agar tiap departemen mendapat giliran bulanan.
  - _Rationale EN_: Alphabetical or round-robin turns ignore business value and risk exposure.
  - _Rationale ID_: Urutan alfabetis atau giliran merata mengabaikan nilai bisnis dan risiko produk.
- [   ] `opt_1`: **EN:** Delegate final Product Backlog ranking to Developers based strictly on fewest coding hours. | **ID:** Serahkan pemeringkatan akhir Product Backlog kepada Developers semata-mata berdasar jam pengkodean terkecil.
  - _Rationale EN_: Easy/short tasks are not automatically highest value, and PO remains accountable for ordering.
  - _Rationale ID_: Tugas termudah belum tentu bernilai tertinggi, dan akuntabilitas urutan tetap pada Product Owner.
- [   ] `opt_2`: **EN:** Freeze Product Backlog ordering for two quarters after annual budgeting completes. | **ID:** Bekukan urutan Product Backlog selama dua kuartal setelah penyusunan anggaran tahunan rampung.
  - _Rationale EN_: Product Backlogs are emergent and continuously reordered as empirical feedback arrives.
  - _Rationale ID_: Product Backlog bersifat dinamis dan terus diurutkan ulang seiring masuknya umpan balik empiris.
- [KEY] `opt_3`: **EN:** Order dynamically by value, risk reduction, dependencies, and learning speed. | **ID:** Urutkan dinamis menurut nilai, pengurangan risiko, ketergantungan, dan pembelajaran.
  - _Rationale EN_: Correct: Maximizing product value requires balancing business impact, risk discovery, and dependencies rather than first-in-first-out inbox order.
  - _Rationale ID_: Benar: Memaksimalkan nilai produk menuntut keseimbangan dampak bisnis, mitigasi risiko dini, dan ketergantungan.

- **Explanation (EN)**: Maximizing the value of the product requires active Product Backlog ordering—balancing high-value customer outcomes, technical risk validation, and dependencies continuously.
- **Explanation (ID)**: Memaksimalkan nilai produk menuntut pengurutan Product Backlog secara aktif dengan menimbang nilai pelanggan, validasi risiko dini, dan ketergantungan teknis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0023 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: At a streaming media company transitioning to Scrum, a UI designer and a QA specialist ask whether they count as "Developers" and what Developers are collectively accountable for. According to The Scrum Guide, what defines Developer accountability?
- **ID Stem**: Di perusahaan media streaming yang bertransisi ke Scrum, seorang desainer UI dan spesialis QA bertanya apakah mereka termasuk "Developers" dan apa akuntabilitas kolektif Developers. Menurut The Scrum Guide, apa yang mendefinisikan akuntabilitas Developers?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Developers | Clause: Scrum Team — Developers)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Anyone creating a usable Increment; owning Sprint plan, DoD quality, daily adaptation, and peer accountability. | **ID:** Siapa pun pencipta Inkremen siap pakai; pemilik rencana Sprint, mutu DoD, adaptasi harian, dan akuntabilitas rekan.
  - _Rationale EN_: Correct: "Developers" encompasses all creation skills needed for a usable Increment and holds those four core accountabilities.
  - _Rationale ID_: Benar: Istilah Developers mencakup seluruh keahlian pencipta Inkremen dengan empat akuntabilitas inti tersebut.
- [   ] `opt_1`: **EN:** Programmers only, while external QA owns DoD quality checks. | **ID:** Hanya pemrogram kode, sementara QA eksternal menanggung uji DoD.
  - _Rationale EN_: Scrum includes design, testing, operations, and coding skills within Developers, who jointly own DoD quality.
  - _Rationale ID_: Scrum menyatukan desain, pengujian, dan pengkodean dalam Developers yang bersama-sama bertanggung jawab atas DoD.
- [   ] `opt_2`: **EN:** Technical staff accountable for estimating Product Backlog items while the Scrum Master creates the Sprint Backlog. | **ID:** Staf teknis yang mengestimasi Product Backlog sementara Scrum Master menyusun rencana Sprint Backlog.
  - _Rationale EN_: Developers—not the Scrum Master—create and adapt the Sprint Backlog plan.
  - _Rationale ID_: Developers sendirilah yang menyusun dan mengadaptasi Sprint Backlog, bukan Scrum Master.
- [   ] `opt_3`: **EN:** Coding specialists who report task progress individually to the Product Owner for daily reassignment. | **ID:** Spesialis kode yang melaporkan progres tugas perorangan kepada Product Owner untuk pembagian ulang harian.
  - _Rationale EN_: Developers self-manage and hold each other accountable as peers rather than receiving daily PO tasking.
  - _Rationale ID_: Developers mengelola diri sendiri dan saling menjaga akuntabilitas sebagai rekan tim.

- **Explanation (EN)**: Developers are the people in the Scrum Team committed to creating any aspect of a usable Increment each Sprint—spanning design, engineering, testing, and docs—owning the Sprint Backlog plan, DoD quality, daily adaptation, and peer accountability.
- **Explanation (ID)**: Developers adalah anggota Tim Scrum yang menciptakan aspek apa pun dari Inkremen siap pakai, mencakup akuntabilitas atas rencana Sprint Backlog, kepatuhan DoD, adaptasi harian, dan saling menjaga akuntabilitas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0024 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: During Sprint Planning at an AgriTech platform, the Product Owner tells Developers that a satellite imagery integration is "simple" and loads 10 items into the Sprint Backlog despite Developers warning that 6 items already fill their sustainable capacity. Who determines how much work enters the Sprint?
- **ID Stem**: Saat Sprint Planning di platform AgriTech, Product Owner mengatakan integrasi citra satelit itu "sederhana" lalu memasukkan 10 item ke Sprint Backlog meski Developers mengingatkan bahwa 6 item sudah memenuhi kapasitas wajar mereka. Siapa yang menentukan berapa banyak pekerjaan yang masuk ke Sprint?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Planning | Clause: Scrum Events — Sprint Planning)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** An external architecture committee estimates Story Points in advance so Sprint Planning stays neutral. | **ID:** Komite arsitektur eksternal mengestimasi Story Point di muka agar Sprint Planning tetap netral.
  - _Rationale EN_: The people doing the work size the work; external committees do not live inside the team’s context.
  - _Rationale ID_: Pihak yang mengerjakan langsunglah yang mengukur upaya kerja, bukan komite luar.
- [KEY] `opt_1`: **EN:** Only Developers assess effort and choose how much work enters the Sprint. | **ID:** Hanya Developers yang menilai upaya dan menentukan kapasitas masuk ke Sprint.
  - _Rationale EN_: Correct: The Scrum Guide states that selecting how much can be completed within a Sprint may be challenging, and only Developers determine what they can accomplish.
  - _Rationale ID_: Benar: The Scrum Guide menegaskan bahwa penentuan kapasitas serta ukuran upaya pekerjaan Sprint berada sepenuhnya di tangan Developers.
- [   ] `opt_2`: **EN:** The Product Owner sets capacity whenever launch dates demand speed. | **ID:** Product Owner menetapkan kapasitas saat tanggal rilis menuntut kecepatan.
  - _Rationale EN_: Wishful deadlines cannot dictate engineering capacity; forcing overcommitment undermines quality.
  - _Rationale ID_: Tenggat pasar tidak bisa memaksakan kapasitas teknis dan justru memicu penurunan kualitas.
- [   ] `opt_3`: **EN:** The Scrum Master averages last year’s Story Points and compels Developers to accept 8 items. | **ID:** Scrum Master merata-ratakan Story Point tahun lalu lalu mewajibkan Developers menerima 8 item.
  - _Rationale EN_: Historical data informs Developers’ forecast, but the Scrum Master never forces scope commitments.
  - _Rationale ID_: Data historis sekadar menjadi masukan bagi Developers; Scrum Master tidak pernah memaksakan beban kerja.

- **Explanation (EN)**: Only the Developers doing the work know their craft, codebase, and sustainable pace. The Product Owner may influence them by helping understand trade-offs, but Developers decide how much work they select for the Sprint.
- **Explanation (ID)**: Hanya Developers pelaksana pekerjaan yang berhak menilai kompleksitas dan memilih seberapa banyak item Product Backlog yang realistis diselesaikan dalam Sprint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0025 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: Every Sprint, a GovTech tax portal Scrum Team builds features rapidly yet fails to reach a Done Increment because schema migrations must wait two weeks in a central DBA department’s ticket queue. What organizational step aligns best with Scrum’s cross-functionality?
- **ID Stem**: Setiap Sprint, Tim Scrum portal pajak GovTech membangun fitur dengan cepat namun gagal menghasilkan Inkremen Done karena migrasi skema harus menunggu dua minggu di antrean tiket departemen DBA pusat. Langkah organisasi mana yang paling selaras dengan lintas-fungsi Scrum?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team | Clause: Scrum Team)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Run two-week "Code Sprints" followed by a dedicated external "Database Hardening Sprint" every month. | **ID:** Jalankan "Sprint Kode" dua minggu diikuti "Sprint Penguatan Basis Data" eksternal khusus setiap bulan.
  - _Rationale EN_: Hardening sprints delay value validation and contradict delivering usable Increments every Sprint.
  - _Rationale ID_: Sprint penguatan menunda validasi nilai dan melanggar prinsip menghasilkan Inkremen siap pakai tiap Sprint.
- [   ] `opt_1`: **EN:** Ask the Scrum Master to escalate DBA tickets to the CIO every Friday morning. | **ID:** Minta Scrum Master mengeskalasi tiket DBA ke CIO setiap Jumat pagi.
  - _Rationale EN_: Repeated executive escalations treat symptoms rather than removing the structural cross-functional gap.
  - _Rationale ID_: Eskalasi rutin ke eksekutif hanya mengobati gejala tanpa membenahi ketergantungan struktural.
- [KEY] `opt_2`: **EN:** Embed database migration capability inside the Scrum Team to reach Done independently. | **ID:** Sertakan keahlian migrasi basis data di dalam Tim Scrum agar mandiri mencapai Done.
  - _Rationale EN_: Correct: Cross-functional teams hold all skills required to deliver usable Increments each Sprint without external queues.
  - _Rationale ID_: Benar: Tim lintas fungsi memiliki seluruh kapabilitas yang dibutuhkan untuk menuntaskan Inkremen Done tiap Sprint tanpa antrean luar.
- [   ] `opt_3`: **EN:** Exclude database schema migration from the Definition of Done so features count as Done before DBA review. | **ID:** Keluarkan migrasi skema basis data dari Definition of Done agar fitur dianggap Done sebelum tinjauan DBA.
  - _Rationale EN_: Weakening DoD creates unshippable, non-usable Increments and hides integration risk.
  - _Rationale ID_: Melonggarkan DoD menghasilkan Inkremen yang belum siap pakai dan menyembunyikan risiko.

- **Explanation (EN)**: Cross-functional Scrum Teams possess all skills necessary to create value each Sprint. Embedding or building DBA capability within the team eliminates systemic external wait queues.
- **Explanation (ID)**: Tim Scrum lintas fungsi memiliki seluruh keahlian untuk menciptakan nilai setiap Sprint. Membangun atau menyertakan kapabilitas DBA di dalam tim memutus antrean ketergantungan eksternal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0026 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: A manufacturing IoT manager evaluates a Scrum Master poorly because she does not write Jira tickets or assign daily tasks to engineers, instead coaching Developers to swarm on CI pipeline bottlenecks. Per The Scrum Guide, how does the Scrum Master serve the Scrum Team?
- **ID Stem**: Seorang manajer IoT manufaktur menilai buruk kinerja Scrum Master karena tidak menuliskan tiket Jira maupun membagi tugas harian ke insinyur, melainkan melatih Developers berkolaborasi mengatasi sumbatan pipeline CI. Menurut The Scrum Guide, bagaimana Scrum Master melayani Tim Scrum?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Scrum Master | Clause: Scrum Team — Scrum Master)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** By acting as the team’s project scheduler, updating Gantt charts, and enforcing hourly timesheets. | **ID:** Dengan bertindak sebagai penjadwal proyek tim, memperbarui bagan Gantt, dan menegakkan lembar kerja jam per jam.
  - _Rationale EN_: Command-and-control scheduling contradicts self-management and Scrum Master servant leadership.
  - _Rationale ID_: Penjadwalan perintah-kendali bertentangan dengan pengelolaan mandiri dan kepemimpinan melayani.
- [   ] `opt_1`: **EN:** By writing acceptance criteria on behalf of the Product Owner and approving Sprint Backlog scope. | **ID:** Dengan menuliskan kriteria penerimaan mewakili Product Owner serta menyetujui cakupan Sprint Backlog.
  - _Rationale EN_: Acceptance and ordering belong to the Product Owner, and Sprint Backlog belongs to Developers.
  - _Rationale ID_: Kriteria nilai berada di Product Owner dan Sprint Backlog berada di tangan Developers.
- [   ] `opt_2`: **EN:** By shielding Developers from all stakeholder feedback during Sprint Reviews. | **ID:** Dengan melindungi Developers dari seluruh umpan balik pemangku kepentingan selama Sprint Review.
  - _Rationale EN_: Sprint Review fosters direct collaboration between the Scrum Team and stakeholders.
  - _Rationale ID_: Sprint Review justru mendorong kolaborasi langsung antara Tim Scrum dan pemangku kepentingan.
- [KEY] `opt_3`: **EN:** Coaching self-management, high-value Increments, impediment removal, and events. | **ID:** Melatih kemandirian, fokus Inkremen bernilai, menyingkirkan hambatan, dan acara efektif.
  - _Rationale EN_: Correct: The Scrum Guide enumerates these exact services to the Scrum Team rather than administrative task assignment.
  - _Rationale ID_: Benar: The Scrum Guide mencantumkan keempat layanan tersebut bagi Tim Scrum, bukan tugas pembagian kerja administratif.

- **Explanation (EN)**: The Scrum Master serves the Scrum Team in multiple ways: coaching team members in self-management and cross-functionality, helping focus on high-value Increments meeting DoD, causing removal of impediments, and ensuring all Scrum events take place positively and productively within timeboxes.
- **Explanation (ID)**: Scrum Master melayani Tim Scrum dengan melatih pengelolaan mandiri dan lintas-fungsi, menjaga fokus pada Inkremen bernilai sesuai DoD, mendorong hilangnya hambatan, dan menjaga efektivitas acara Scrum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0027 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: A newly promoted fleet management Product Owner struggles with a disorganized 400-item backlog and complains that stakeholders fight over every Sprint. How can the Scrum Master best serve the Product Owner?
- **ID Stem**: Seorang Product Owner manajemen armada yang baru dipromosikan kewalahan menghadapi backlog acak berisi 400 item dan mengeluhkan pemangku kepentingan memperebutkan tiap Sprint. Bagaimana Scrum Master paling tepat melayani Product Owner tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Scrum Master | Clause: Scrum Team — Scrum Master)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Coach Product Goal framing, backlog techniques, empirical planning, and stakeholder collaboration. | **ID:** Latih perumusan Product Goal, teknik backlog, perencanaan empiris, dan kolaborasi pemangku kepentingan.
  - _Rationale EN_: Correct: The Scrum Guide explicitly lists helping find techniques for Product Goal definition, PB management, empirical planning, and facilitating stakeholder collaboration.
  - _Rationale ID_: Benar: The Scrum Guide mencantumkan pendampingan teknik Product Goal, pengelolaan backlog, perencanaan empiris, dan fasilitasi pemangku kepentingan.
- [   ] `opt_1`: **EN:** Take over backlog ordering until the PO finishes training. | **ID:** Ambil alih urutan backlog hingga PO menuntaskan pelatihan.
  - _Rationale EN_: Taking over PO accountability undermines ownership rather than building PO capability.
  - _Rationale ID_: Mengambil alih akuntabilitas PO melemahkan kepemilikan nilai alih-alih memberdayakan PO.
- [   ] `opt_2`: **EN:** Delete 350 backlog items unilaterally so the board looks tidy. | **ID:** Hapus 350 item backlog sepihak agar papan tampak rapi.
  - _Rationale EN_: Unilateral deletion by the Scrum Master breaks trust and bypasses PO value judgment.
  - _Rationale ID_: Penghapusan sepihak oleh Scrum Master merusak kepercayaan dan melangkahi peran PO.
- [   ] `opt_3`: **EN:** Tell Developers to ignore the backlog and refactor only. | **ID:** Minta Developers mengabaikan backlog dan melakukan refaktor saja.
  - _Rationale EN_: Ignoring the Product Backlog disconnects delivery from customer outcomes.
  - _Rationale ID_: Mengabaikan Product Backlog memutus pengiriman dari nilai bisnis dan pengguna.

- **Explanation (EN)**: The Scrum Master serves the Product Owner by helping find effective Product Goal and Product Backlog techniques, helping the Scrum Team understand concise PBIs, supporting empirical product planning, and facilitating stakeholder collaboration.
- **Explanation (ID)**: Scrum Master melayani Product Owner dengan mengenalkan teknik penetapan Product Goal dan pengelolaan backlog, mendorong perencanaan empiris, serta memfasilitasi kolaborasi pemangku kepentingan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0028 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: At a retail bank, rigid organizational silos forbid Scrum Team members from speaking with branch tellers, forcing all usability feedback through a 6-week intermediary ticket queue. How does the Scrum Master serve the organization here?
- **ID Stem**: Di sebuah bank ritel, sekat organisasi kaku melarang anggota Tim Scrum berbicara dengan teller cabang, memaksa seluruh umpan balik kegunaan melewati antrean tiket perantara 6 minggu. Bagaimana peran Scrum Master melayani organisasi di sini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Scrum Master | Clause: Scrum Team — Scrum Master)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Restrict Sprint Review attendance solely to software architects to keep feedback purely technical. | **ID:** Batasi peserta Sprint Review hanya pada arsitek perangkat lunak agar umpan balik tetap teknis semata.
  - _Rationale EN_: Excluding end-user representatives worsens the feedback barrier.
  - _Rationale ID_: Mengecualikan perwakilan pengguna justru memperparah jarak umpan balik.
- [KEY] `opt_1`: **EN:** Remove barriers between end users and Scrum Teams and coach empiricism. | **ID:** Hapus sekat antara pengguna dan Tim Scrum serta latih kolaborasi empiris.
  - _Rationale EN_: Correct: Removing organizational barriers between stakeholders and Scrum Teams is an explicit Scrum Master service.
  - _Rationale ID_: Benar: Menghilangkan hambatan antara pemangku kepentingan dan Tim Scrum merupakan layanan eksplisit Scrum Master bagi organisasi.
- [   ] `opt_2`: **EN:** Accept the 6-week ticket queue and lengthen Sprints accordingly. | **ID:** Terima antrean tiket 6 minggu dan perpanjang durasi Sprint.
  - _Rationale EN_: Sprints cannot exceed one month, and passively accepting silos violates organizational Scrum coaching.
  - _Rationale ID_: Sprint tidak boleh melebihi satu bulan dan menerima sekat pasif menghambat misi Scrum Master.
- [   ] `opt_3`: **EN:** Advise Developers to interview branch tellers secretly outside compliance rules. | **ID:** Sarankan Developers mewawancarai teller cabang secara diam-diam di luar aturan kepatuhan.
  - _Rationale EN_: Bypassing governance creates compliance exposure instead of sustainably transforming organizational policy.
  - _Rationale ID_: Melanggar tata kelola memicu risiko kepatuhan alih-alih membenahi kebijakan organisasi.

- **Explanation (EN)**: The Scrum Master serves the organization by leading, training, and coaching Scrum adoption, planning implementations, helping stakeholders understand empirical product development, and removing barriers between stakeholders and Scrum Teams.
- **Explanation (ID)**: Scrum Master melayani organisasi dengan membimbing adopsi Scrum, menumbuhkan pemahaman pendekatan empiris bagi pemangku kepentingan, dan meruntuhkan hambatan komunikasi antara pemangku kepentingan dan Tim Scrum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0029 — accountabilities | L3 (Analyze / analytical)

- **EN Stem**: A telecom infrastructure PMO insists that every new Scrum Team must retain a traditional Project Manager inside the team to approve task assignments, manage scope changes, and run status meetings. Why does The Scrum Guide omit a Project Manager accountability?
- **ID Stem**: PMO infrastruktur telekomunikasi bersikeras bahwa tiap Tim Scrum baru harus memiliki Manajer Proyek tradisional di dalam tim untuk menyetujui pembagian tugas, mengelola perubahan cakupan, dan memimpin rapat status. Mengapa The Scrum Guide tidak menyertakan peran Manajer Proyek?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team | Clause: Scrum Team)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Scrum Master is simply the Project Manager renamed with identical task-assignment authority. | **ID:** Scrum Master hanyalah nama baru Manajer Proyek dengan kewenangan pembagian tugas yang persis sama.
  - _Rationale EN_: The Scrum Master does not assign tasks or command Developers; they serve and coach.
  - _Rationale ID_: Scrum Master tidak memberi perintah tugas kepada Developers, melainkan melayani dan melatih tim.
- [   ] `opt_1`: **EN:** Only the Product Owner may attend corporate budget reviews while Developers work without cost constraints. | **ID:** Hanya Product Owner yang boleh menghadiri tinjauan anggaran korporat sementara Developers bekerja tanpa batasan biaya.
  - _Rationale EN_: Scrum Teams collaborate empirically around value and feasibility constraints together.
  - _Rationale ID_: Tim Scrum berkolaborasi secara transparan mempertimbangkan nilai dan batasan sumber daya.
- [KEY] `opt_2`: **EN:** Duties split across PO (value), Developers (self-managed plan), and SM (process). | **ID:** Tugas terbagi ke PO (nilai), Developers (rencana mandiri), dan SM (proses).
  - _Rationale EN_: Correct: Distributing value, execution, and process accountabilities eliminates single-bottleneck command-and-control.
  - _Rationale ID_: Benar: Distribusi akuntabilitas nilai, eksekusi mandiri, dan fasilitasi proses meniadakan komando tunggal yang menghambat kelincahan.
- [   ] `opt_3`: **EN:** Scrum teams lack budgets or schedules to manage in delivery. | **ID:** Tim Scrum tidak memiliki anggaran atau jadwal yang perlu dikelola.
  - _Rationale EN_: Scrum actively manages value, risk, and empirical forecasts via the Product Owner and Developers.
  - _Rationale ID_: Scrum tetap mengelola nilai, risiko, dan peramalan empiris melalui kolaborasi Product Owner dan Developers.

- **Explanation (EN)**: Scrum defines three complementary accountabilities: Product Owner (maximizing value), Developers (creating usable Increments and self-managing execution), and Scrum Master (establishing Scrum and removing impediments). Adding a command-and-control PM breaks self-management.
- **Explanation (ID)**: Scrum hanya menetapkan tiga akuntabilitas: Product Owner (nilai produk), Developers (eksekusi mandiri dan Inkremen), serta Scrum Master (efektivitas Scrum), sehingga peran Manajer Proyek komando tidak diperlukan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0030 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: At a cybersecurity SaaS firm, a Scrum Master spends 35 hours per week updating Jira ticket statuses on behalf of Developers, taking verbatim notes, and booking lunch rooms, while team conflicts and slow release pipelines remain untouched. What change moves this Scrum Master toward The Scrum Guide standard?
- **ID Stem**: Di perusahaan SaaS keamanan siber, seorang Scrum Master menghabiskan 35 jam seminggu memperbarui status tiket Jira mewakili Developers, mencatat notulen kata demi kata, dan memesan ruang makan, sementara konflik tim dan pipeline rilis lambat dibiarkan. Perubahan apa yang mengembalikan perannya ke standar The Scrum Guide?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Scrum Master | Clause: Scrum Team — Scrum Master)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Update Jira statuses personally so Developers code uninterrupted. | **ID:** Perbarui status Jira sendiri agar Developers fokus mengkode.
  - _Rationale EN_: Babysitting the board erodes Developer ownership of the Sprint Backlog.
  - _Rationale ID_: Mengurus papan atas nama tim melemahkan rasa kepemilikan Developers atas Sprint Backlog.
- [   ] `opt_1`: **EN:** Automate verbatim minutes with an AI bot and spend remaining time testing Developer pull requests. | **ID:** Otomatiskan notulen kata demi kata memakai bot AI lalu habiskan sisa waktu menguji pull request Developers.
  - _Rationale EN_: Replacing clerical duties with tactical QA still neglects organizational coaching and systemic impediments.
  - _Rationale ID_: Mengganti tugas sekretaris dengan peran QA taktis tetap mengabaikan pembinaan organisasi dan hambatan struktural.
- [   ] `opt_2`: **EN:** Mandate that the Product Owner update Developer task statuses every morning before Daily Scrum. | **ID:** Wajibkan Product Owner memperbarui status tugas Developers setiap pagi sebelum Daily Scrum.
  - _Rationale EN_: The Sprint Backlog belongs strictly to the Developers, not the Product Owner.
  - _Rationale ID_: Sprint Backlog dimiliki dan dikelola oleh Developers, bukan Product Owner.
- [KEY] `opt_3`: **EN:** Let Developers own their board while the Scrum Master leads coaching and systemic impediment removal. | **ID:** Serahkan papan kepada Developers sementara Scrum Master memimpin pembinaan dan solusi hambatan sistemik.
  - _Rationale EN_: Correct: Scrum Masters are true leaders who serve by enabling team ownership and removing organizational impediments.
  - _Rationale ID_: Benar: Scrum Master adalah pemimpin yang melayani dengan menumbuhkan kemandirian tim serta menyingkirkan hambatan sistemik.

- **Explanation (EN)**: The Scrum Guide describes Scrum Masters as "true leaders who serve the Scrum Team and the larger organization." Acting as a team secretary creates learned helplessness and leaves systemic barriers unsolved.
- **Explanation (ID)**: The Scrum Guide menyebut Scrum Master sebagai pemimpin sejati yang melayani Tim Scrum dan organisasi; sekadar menjadi sekretaris tim melemahkan pengelolaan mandiri dan membiarkan hambatan struktural.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0031 — accountabilities | L3 (Analyze / analytical)

- **EN Stem**: An e-learning platform Scrum Team expands to 16 people. Daily Scrums regularly overrun, and Developers feel disconnected. How does The Scrum Guide recommend restructuring when a Scrum Team grows too large?
- **ID Stem**: Tim Scrum platform e-learning membesar menjadi 16 orang. Daily Scrum rutin melampaui batas waktu dan Developers merasa terputus satu sama lain. Bagaimana The Scrum Guide menyarankan penataan ulang ketika Tim Scrum terlalu besar?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team | Clause: Scrum Team)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Split into multiple cohesive Scrum Teams sharing one Product Goal, Product Backlog, and Product Owner. | **ID:** Pecah menjadi beberapa Tim Scrum kohesif berbagi satu Product Goal, Product Backlog, dan Product Owner.
  - _Rationale EN_: Correct: The Scrum Guide explicitly specifies splitting into multiple small Scrum Teams sharing the same Product Goal, Product Backlog, and Product Owner.
  - _Rationale ID_: Benar: The Scrum Guide mengarahkan pemecahan menjadi beberapa Tim Scrum kecil yang berbagi satu Product Goal, Product Backlog, dan Product Owner.
- [   ] `opt_1`: **EN:** Keep 16 members in one team under three formal sub-team leads. | **ID:** Pertahankan 16 anggota dalam satu tim dengan tiga ketua sub-tim.
  - _Rationale EN_: Scrum Teams have no sub-teams or hierarchies, and 16 exceeds effective small-team size.
  - _Rationale ID_: Tim Scrum tidak mengenal sub-tim atau hierarki dan 16 orang melampaui ukuran efektif tim kecil.
- [   ] `opt_2`: **EN:** Create two independent Product Backlogs and hire a second Product Owner so each squad has its own Product Goal. | **ID:** Buat dua Product Backlog terpisah dan rekrut Product Owner kedua agar tiap skuad punya Product Goal sendiri.
  - _Rationale EN_: One product must have one Product Backlog, one Product Goal, and one Product Owner to prevent diverging visions.
  - _Rationale ID_: Satu produk tetap memakai satu Product Backlog, satu Product Goal, dan satu Product Owner agar arah tidak terpecah.
- [   ] `opt_3`: **EN:** Double the Daily Scrum timebox to 30 minutes and keep the 16-person structure unchanged. | **ID:** Gandakan batas waktu Daily Scrum menjadi 30 menit dan pertahankan struktur 16 orang tanpa perubahan.
  - _Rationale EN_: Daily Scrum is always capped at 15 minutes; oversized teams degrade agility.
  - _Rationale ID_: Daily Scrum tetap berbatas 15 menit dan tim terlalu besar menurunkan ketangkasan.

- **Explanation (EN)**: Per The Scrum Guide, if Scrum Teams become too large (typically above 10), they should reorganize into multiple cohesive Scrum Teams focused on the same product, sharing the same Product Goal, Product Backlog, and Product Owner.
- **Explanation (ID)**: Menurut The Scrum Guide, jika Tim Scrum terlalu besar, sebaiknya ditata menjadi beberapa Tim Scrum kecil pada produk yang sama dengan satu Product Goal, satu Product Backlog, dan satu Product Owner.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0032 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Halfway through a Sprint at a fintech payments team, Developers discover new bank gateway encryption rules double the complexity of two of five selected Sprint Backlog items. Completing all five at Definition of Done quality is impossible. What should Developers do immediately?
- **ID Stem**: Di pertengahan Sprint pada tim pembayaran fintech, Developers menemukan aturan enkripsi gerbang bank baru menggandakan kompleksitas dua dari lima item Sprint Backlog terpilih. Menuntaskan kelimanya sesuai mutu Definition of Done mustahil dilakukan. Apa yang harus segera dilakukan Developers?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Artifact — Sprint Backlog | Clause: Artifact — Sprint Backlog)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask the Scrum Master to cancel the Sprint automatically because two items doubled in complexity. | **ID:** Minta Scrum Master membatalkan Sprint secara otomatis karena dua item berlipat ganda kompleksitasnya.
  - _Rationale EN_: Only the PO can cancel a Sprint, and only if the Sprint Goal itself becomes obsolete—not merely due to capacity adjustment.
  - _Rationale ID_: Hanya PO yang berwenang membatalkan Sprint bila Sprint Goal usang, bukan sekadar penyesuaian cakupan.
- [KEY] `opt_1`: **EN:** Renegotiate Sprint Backlog scope early with the PO, protecting Sprint Goal and DoD. | **ID:** Negosiasi ulang cakupan Sprint Backlog dini bersama PO sambil menjaga Sprint Goal dan DoD.
  - _Rationale EN_: Correct: Prompt collaboration lets the PO adjust lower-value scope early while protecting quality and the Sprint Goal.
  - _Rationale ID_: Benar: Kolaborasi cepat memungkinkan PO menyesuaikan cakupan bernilai lebih rendah tanpa mengorbankan kualitas maupun Sprint Goal.
- [   ] `opt_2`: **EN:** Wait silently until Sprint Review to explain that three items missed completion. | **ID:** Diam menunggu hingga Sprint Review untuk menjelaskan bahwa tiga item gagal diselesaikan.
  - _Rationale EN_: Delaying bad news until Sprint Review destroys mid-Sprint adaptation opportunities.
  - _Rationale ID_: Menunda keterbukaan hingga Sprint Review menyia-nyiakan peluang adaptasi di tengah Sprint.
- [   ] `opt_3`: **EN:** Skip integration tests in the Definition of Done so all five items still demo as completed. | **ID:** Lewati uji integrasi dalam Definition of Done agar kelima item tetap bisa didemokan sebagai selesai.
  - _Rationale EN_: Quality must never decrease during a Sprint.
  - _Rationale ID_: Kualitas sesuai Definition of Done tidak boleh dikurangi selama Sprint.

- **Explanation (EN)**: Scrum promotes early transparency and continuous adaptation: Developers collaborate with the Product Owner to adjust Sprint Backlog scope as learning occurs, while preserving quality and the Sprint Goal.
- **Explanation (ID)**: Scrum mendorong transparansi dini dan adaptasi berkelanjutan: Developers berkolaborasi dengan Product Owner menyesuaikan cakupan Sprint Backlog tanpa menurunkan mutu atau meninggalkan Sprint Goal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0033 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: During Sprint Planning at an aviation operations team, a functional engineering manager enters the room and assigns specific Sprint Backlog tickets to individual Developers by name, claiming junior staff need tighter direction. How should the Scrum Master respond?
- **ID Stem**: Saat Sprint Planning di tim operasional penerbangan, seorang manajer rekayasa fungsional masuk ke ruangan dan membagi tiket Sprint Backlog secara spesifik kepada tiap Developer berdasarkan nama dengan alasan staf junior perlu arahan ketat. Bagaimana Scrum Master sebaiknya merespons?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team | Clause: Scrum Team)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Allow the manager to assign tasks only to junior Developers while senior Developers self-select. | **ID:** Izinkan manajer menugaskan pekerjaan khusus kepada Developers junior sementara senior memilih sendiri.
  - _Rationale EN_: Split authority fractures the cohesive, peer-accountable Developer group.
  - _Rationale ID_: Kewenangan terbelah memecah kesatuan dan akuntabilitas kolektif Developers.
- [   ] `opt_1`: **EN:** Have the Product Owner override the functional manager and reassign every ticket personally. | **ID:** Minta Product Owner mengambil alih peran manajer fungsional dan membagi ulang semua tiket secara pribadi.
  - _Rationale EN_: Neither the PO nor the functional manager assigns individual tasks; Developers do.
  - _Rationale ID_: Baik PO maupun manajer fungsional tidak membagi tugas individu; Developers yang mengaturnya sendiri.
- [KEY] `opt_2`: **EN:** Coach that Developers self-manage who does what, when, and how inside the team. | **ID:** Bimbing bahwa Developers mengatur sendiri siapa mengerjakan apa, kapan, dan bagaimana.
  - _Rationale EN_: Correct: Self-management gives Developers internal autonomy over execution while functional managers focus on career growth and organizational support.
  - _Rationale ID_: Benar: Pengelolaan mandiri memberi Developers otonomi internal atas eksekusi, sementara manajer fungsional mendukung pengembangan kapabilitas.
- [   ] `opt_3`: **EN:** Thank the manager and delegate all future Sprint Backlog task distribution to functional supervisors. | **ID:** Berterima kasih kepada manajer dan serahkan seluruh pembagian tugas Sprint Backlog mendatang ke supervisor fungsional.
  - _Rationale EN_: Handing task assignment to functional managers destroys Scrum self-management and peer accountability.
  - _Rationale ID_: Menyerahkan pembagian tugas kepada manajer fungsional merusak kemandirian dan akuntabilitas tim.

- **Explanation (EN)**: Scrum Teams are self-managing, meaning they internally decide who does what, when, and how. External managers undermine ownership when they dictate task-level assignments.
- **Explanation (ID)**: Tim Scrum mengelola diri sendiri dengan memutuskan secara internal siapa melakukan apa, kapan, dan bagaimana; campur tangan penugasan individu dari luar melemahkan akuntabilitas bersama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0034 — accountabilities | L5 (Evaluate / complex_case)

- **EN Stem**: Prior to Sprint Planning at a logistics marketplace, a well-intentioned Scrum Master moves three infrastructure refactoring stories above urgent merchant-onboarding items in the Product Backlog without consulting the Product Owner, arguing technical health comes first. Why does this breach Scrum accountabilities, and what is the proper remedy?
- **ID Stem**: Menjelang Sprint Planning di lokapasar logistik, seorang Scrum Master berniat baik menggeser tiga story refaktor infrastruktur di atas item onboarding pedagang yang mendesak pada Product Backlog tanpa berkonsultasi dengan Product Owner, dengan alasan kesehatan teknis utama. Mengapa hal ini melanggar akuntabilitas Scrum dan apa perbaikannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner & Scrum Master | Clause: Scrum Team — Product Owner & Scrum Master)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The SM acted properly since architecture beats commercial features. | **ID:** SM bertindak tepat karena arsitektur selalu lebih utama dari fitur.
  - _Rationale EN_: Scrum Masters coach empiricism and help surface impediments, but do not own architecture or Product Backlog ordering.
  - _Rationale ID_: Scrum Master membimbing empirisme, bukan pemilik arsitektur maupun pengurut Product Backlog.
- [   ] `opt_1`: **EN:** Hold a Developer-SM majority vote to lock refactoring items. | **ID:** Adakan voting mayoritas Developer-SM guna mengunci refaktor.
  - _Rationale EN_: Bypassing the PO via voting violates single Product Owner accountability.
  - _Rationale ID_: Melangkahi PO lewat pemungutan suara melanggar akuntabilitas tunggal Product Owner.
- [   ] `opt_2`: **EN:** Split the Product Backlog into a Business Backlog for the PO and a Technical Backlog controlled by the SM. | **ID:** Pisahkan Product Backlog menjadi Backlog Bisnis untuk PO dan Backlog Teknis yang dikendalikan oleh SM.
  - _Rationale EN_: One Product Backlog holds all work—features, fixes, and technical improvements—ordered by the PO.
  - _Rationale ID_: Seluruh pekerjaan produk—fitur, perbaikan, maupun peningkatan teknis—berada dalam satu Product Backlog yang diurutkan PO.
- [KEY] `opt_3`: **EN:** Restore PO ordering authority and surface technical risks transparently together. | **ID:** Kembalikan otoritas urutan kepada PO lalu bahas risiko teknis secara transparan.
  - _Rationale EN_: Correct: The Product Owner is solely accountable for Product Backlog ordering; Developers and SM inform trade-offs transparently rather than altering the backlog unilaterally.
  - _Rationale ID_: Benar: Product Owner memegang akuntabilitas urutan Product Backlog; risiko teknis disampaikan transparan untuk diputuskan bersama tanpa mengubah backlog sepihak.

- **Explanation (EN)**: Each Scrum accountability has clear boundaries: the Product Owner is accountable for ordering the single Product Backlog. Technical health risks should be made transparent to the PO rather than enforced via unilateral SM edits.
- **Explanation (ID)**: Setiap akuntabilitas Scrum memiliki batas jelas: Product Owner bertanggung jawab atas urutan satu Product Backlog, sementara kebutuhan teknis dikomunikasikan secara transparan agar PO menimbang dampaknya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0035 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: A supply chain SaaS team keeps 300 disconnected user requests in Jira, leaving stakeholders confused about where the product is headed over the next two quarters. In Scrum, which Artifact and matching Commitment provide this long-term strategic target?
- **ID Stem**: Tim SaaS rantai pasok menyimpan 300 permintaan pengguna yang terpisah-pisah di Jira sehingga pemangku kepentingan bingung ke mana arah produk dua kuartal ke depan. Dalam Scrum, Artefak dan Komitmen pasangannya mana yang menyediakan target strategis jangka panjang tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Product Backlog & Commitment: Product Goal | Clause: Scrum Artifacts — Product Backlog & Commitment: Product Goal)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** The Product Backlog, committed to the Product Goal. | **ID:** Product Backlog, yang berkomitmen pada Product Goal.
  - _Rationale EN_: Correct: The Product Goal is the commitment for the Product Backlog, describing a future state of the product as a target to plan against.
  - _Rationale ID_: Benar: Product Goal merupakan komitmen bagi Product Backlog yang menggambarkan kondisi masa depan produk sebagai target perencanaan.
- [   ] `opt_1`: **EN:** The Sprint Backlog, committed to the Release Roadmap. | **ID:** Sprint Backlog, yang berkomitmen pada Release Roadmap.
  - _Rationale EN_: The Sprint Backlog’s commitment is the Sprint Goal, not a Release Roadmap.
  - _Rationale ID_: Komitmen Sprint Backlog adalah Sprint Goal, bukan Release Roadmap.
- [   ] `opt_2`: **EN:** The Increment, committed to the Product Vision Statement. | **ID:** Inkremen, yang berkomitmen pada Product Vision Statement.
  - _Rationale EN_: The Increment’s commitment is the Definition of Done.
  - _Rationale ID_: Komitmen untuk Inkremen adalah Definition of Done.
- [   ] `opt_3`: **EN:** The Product Backlog, committed to the Definition of Ready. | **ID:** Product Backlog, yang berkomitmen pada Definition of Ready.
  - _Rationale EN_: Definition of Ready is not a Scrum Artifact commitment; Product Goal is.
  - _Rationale ID_: Definition of Ready bukan komitmen resmi Artefak Scrum; komitmen Product Backlog adalah Product Goal.

- **Explanation (EN)**: The Scrum Guide pairs each of the three Artifacts with an explicit Commitment: Product Backlog → Product Goal, Sprint Backlog → Sprint Goal, and Increment → Definition of Done.
- **Explanation (ID)**: The Scrum Guide memasangkan setiap Artefak dengan Komitmennya: Product Backlog → Product Goal, Sprint Backlog → Sprint Goal, dan Increment → Definition of Done.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0036 — value_delivery | L3 (Analyze / analytical)

- **EN Stem**: To appease three division heads, a consumer superapp Product Owner publishes three active Product Goals simultaneously for the same product: "Expand Groceries," "Launch Peer Lending," and "Cut Cloud Costs 40%." Why does this violate Scrum’s Product Goal rule?
- **ID Stem**: Demi memuaskan tiga kepala divisi, Product Owner superapp konsumen menerbitkan tiga Product Goal aktif sekaligus untuk produk yang sama: "Ekspansi Belanja," "Luncurkan Pinjaman Sebaya," dan "Pangkas Biaya Cloud 40%." Mengapa hal ini melanggar aturan Product Goal dalam Scrum?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Commitment: Product Goal | Clause: Commitment: Product Goal)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Product Goals belong strictly inside Sprint Retrospectives. | **ID:** Product Goal hanya ditempatkan di dalam Sprint Retrospective.
  - _Rationale EN_: The Product Goal resides in the Product Backlog as its overarching commitment.
  - _Rationale ID_: Product Goal berada di dalam Product Backlog sebagai komitmen jangka panjangnya.
- [KEY] `opt_1`: **EN:** The Scrum Team must fulfill or abandon one Product Goal before taking on the next. | **ID:** Tim Scrum harus menuntaskan atau meninggalkan satu Product Goal terlebih dahulu sebelum mengambil tujuan berikutnya.
  - _Rationale EN_: Correct: The Scrum Guide mandates completing or abandoning one Product Goal before pursuing another so focus stays sharp.
  - _Rationale ID_: Benar: The Scrum Guide mewajibkan menuntaskan atau menghentikan satu Product Goal sebelum beralih ke Product Goal berikutnya.
- [   ] `opt_2`: **EN:** Three goals work if the team splits into three sub-teams. | **ID:** Tiga tujuan sah apabila tim terbagi menjadi tiga sub-tim.
  - _Rationale EN_: Scrum Teams have no sub-teams, and multiple teams on one product still share one Product Goal.
  - _Rationale ID_: Tim Scrum tidak mengenal sub-tim, dan banyak tim pada satu produk tetap berbagi satu Product Goal.
- [   ] `opt_3`: **EN:** Product Goals are created once a year by the CFO alone. | **ID:** Product Goal dibuat setahun sekali oleh CFO seorang diri.
  - _Rationale EN_: The Product Owner creates and communicates the Product Goal iteratively whenever one is completed or abandoned.
  - _Rationale ID_: Product Owner merumuskan dan memperbarui Product Goal secara iteratif sesuai kebutuhan nilai.

- **Explanation (EN)**: Having one active Product Goal gives the Scrum Team a single coherent target to plan against. The team finishes or explicitly abandons that Product Goal before committing to the next.
- **Explanation (ID)**: Memiliki satu Product Goal aktif memberi arah perencanaan yang padu; Tim Scrum menuntaskan atau secara sadar menghentikan satu tujuan sebelum memulai tujuan berikutnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0037 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: A LegalTech Scrum Master tells her team that Scrum prescribes a mandatory sixth Scrum Event called "Backlog Refinement" capped at exactly 10% of Developer capacity every Wednesday. How does The Scrum Guide actually describe Product Backlog refinement?
- **ID Stem**: Seorang Scrum Master LegalTech memberi tahu timnya bahwa Scrum menetapkan acara keenam wajib bernama "Backlog Refinement" dengan batas tepat 10% kapasitas Developers tiap hari Rabu. Bagaimana The Scrum Guide sebenarnya menjelaskan Product Backlog refinement?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Product Backlog | Clause: Scrum Artifacts — Product Backlog)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** An optional annual workshop run before Sprint 1 so no items ever change mid-project. | **ID:** Lokakarya tahunan opsional sebelum Sprint 1 agar tidak ada item berubah di tengah proyek.
  - _Rationale EN_: Refinement happens continuously throughout Sprints as items approach the top of the emergent backlog.
  - _Rationale ID_: Refinement berjalan terus-menerus seiring item mendekati puncak Product Backlog.
- [   ] `opt_1`: **EN:** A formal Scrum Event timeboxed to two hours that only Scrum Masters and Business Analysts attend. | **ID:** Acara Scrum formal berbatas dua jam yang hanya dihadiri Scrum Master dan Business Analyst.
  - _Rationale EN_: Refinement is not one of the five Scrum Events and relies heavily on Developers and Product Owner.
  - _Rationale ID_: Refinement bukan bagian dari lima Acara Scrum dan membutuhkan keterlibatan Developers serta PO.
- [KEY] `opt_2`: **EN:** An ongoing activity—not a formal event—refining items into smaller precise pieces. | **ID:** Kegiatan berkelanjutan—bukan acara resmi—untuk memecah item lebih kecil dan jelas.
  - _Rationale EN_: Correct: Refinement is an ongoing activity with no mandatory Scrum Event status or fixed 10% rule in Scrum Guide 2020.
  - _Rationale ID_: Benar: Refinement adalah aktivitas berkelanjutan tanpa status acara resmi maupun aturan persentase baku 10% di Scrum Guide 2020.
- [   ] `opt_3`: **EN:** A mandatory four-hour Wednesday event led solely by the Product Owner without Developer input. | **ID:** Acara wajib empat jam tiap Rabu yang dipimpin sendiri oleh Product Owner tanpa keterlibatan Developers.
  - _Rationale EN_: Developers participate actively in refinement (and sizing), and no fixed Wednesday event exists.
  - _Rationale ID_: Developers turut berpartisipasi aktif dalam refinement serta tidak ada kewajiban jadwal Rabu 4 jam.

- **Explanation (EN)**: Scrum Guide 2020 defines Product Backlog refinement as an ongoing activity of adding detail, ordering, and sizing items so they can be Done within one Sprint. It is not a formal Scrum Event and carries no fixed percentage cap.
- **Explanation (ID)**: Scrum Guide 2020 mendefinisikan refinement sebagai kegiatan berkelanjutan untuk memerinci, mengurutkan, dan memperkecil item agar dapat diselesaikan dalam satu Sprint—bukan acara formal dengan porsi persentase kaku.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0038 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: At a hospitality booking startup, Developers export a flat list of 11 Jira ticket titles and call it their complete Sprint Backlog, omitting any shared objective or technical execution steps. According to The Scrum Guide, what three elements compose the Sprint Backlog?
- **ID Stem**: Di perusahaan rintisan pemesanan perhotelan, Developers mengekspor daftar datar 11 judul tiket Jira dan menyebutnya Sprint Backlog lengkap tanpa tujuan bersama maupun langkah eksekusi teknis. Menurut The Scrum Guide, tiga elemen apa yang menyusun Sprint Backlog?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Sprint Backlog | Clause: Scrum Artifacts — Sprint Backlog)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Product Goal (why), Story Point estimates (how much), and individual developer assignments (who). | **ID:** Product Goal (mengapa), estimasi Story Point (seberapa besar), dan pembagian tugas individu (siapa).
  - _Rationale EN_: Product Goal belongs to the Product Backlog, and Story Points/individual quotas are not Sprint Backlog components.
  - _Rationale ID_: Product Goal milik Product Backlog, sementara Story Point dan penugasan kaku bukan komponen wajibnya.
- [   ] `opt_1`: **EN:** A Gantt dependency chart, a risk mitigation register, and a Scrum Master approval signature. | **ID:** Bagan ketergantungan Gantt, daftar mitigasi risiko, dan tanda tangan persetujuan Scrum Master.
  - _Rationale EN_: None of those are prescribed Sprint Backlog artifacts in Scrum.
  - _Rationale ID_: Ketiganya bukan elemen Sprint Backlog yang ditetapkan dalam Scrum.
- [   ] `opt_2`: **EN:** Only the selected Product Backlog items, because execution plans stay strictly verbal in Daily Scrums. | **ID:** Hanya item Product Backlog terpilih, karena rencana eksekusi cukup dibahas lisan dalam Daily Scrum.
  - _Rationale EN_: The Sprint Backlog is a visible, real-time picture of the work Developers plan to accomplish, including the actionable plan.
  - _Rationale ID_: Sprint Backlog wajib menampilkan gambaran nyata rencana kerja Developers untuk mencapai Sprint Goal.
- [KEY] `opt_3`: **EN:** Sprint Goal (why), selected PBIs (what), and an actionable delivery plan (how). | **ID:** Sprint Goal (mengapa), PBI terpilih (apa), serta rencana pengiriman nyata (bagaimana).
  - _Rationale EN_: Correct: The Scrum Guide explicitly defines the Sprint Backlog via Why (Sprint Goal), What (selected PBIs), and How (actionable plan).
  - _Rationale ID_: Benar: The Scrum Guide menyusun Sprint Backlog dari Mengapa (Sprint Goal), Apa (item terpilih), dan Bagaimana (rencana kerja).

- **Explanation (EN)**: The Sprint Backlog is a plan by and for the Developers, consisting of the Sprint Goal (why), the set of Product Backlog items selected for the Sprint (what), plus an actionable plan for delivering the Increment (how).
- **Explanation (ID)**: Sprint Backlog adalah rencana dari dan untuk Developers yang memuat Sprint Goal (mengapa), item Product Backlog terpilih (apa), dan rencana langkah nyata (bagaimana) menghasilkan Inkremen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0039 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: A healthcare diagnostics team’s Sprint Goal is "Enable clinicians to search lab panels by patient ID." On Day 5, Developers realize reusing an existing indexing service meets the Sprint Goal in half the time, removing the need for a custom filter ticket they had placed in the Sprint Backlog. How should they proceed?
- **ID Stem**: Sprint Goal tim diagnostik kesehatan adalah "Memampukan klinisi mencari panel lab berdasarkan ID pasien." Pada Hari ke-5, Developers menemukan bahwa memakai layanan pengindeksan yang sudah ada memenuhi Sprint Goal dalam separuh waktu sehingga tiket filter kustom di Sprint Backlog tak lagi dibutuhkan. Bagaimana mereka sebaiknya bertindak?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Commitment: Sprint Goal | Clause: Commitment: Sprint Goal)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Drop the redundant filter with the PO while keeping the Sprint Goal intact. | **ID:** Lepas filter tak perlu bersama PO sembari menjaga keutuhan Sprint Goal.
  - _Rationale EN_: Correct: The Sprint Goal creates coherence while allowing flexibility in the specific Sprint Backlog work needed to achieve it.
  - _Rationale ID_: Benar: Sprint Goal memberi kesatuan tujuan sekaligus fleksibilitas dalam menyesuaikan rincian pekerjaan di Sprint Backlog.
- [   ] `opt_1`: **EN:** Build the redundant custom filter anyway because Sprint Backlog tickets cannot change once Sprint Planning ends. | **ID:** Tetap bangun filter kustom yang tak perlu itu karena tiket Sprint Backlog haram diubah setelah Sprint Planning.
  - _Rationale EN_: Building useless code wastes capacity; Sprint Backlog adapts throughout the Sprint as Developers learn more.
  - _Rationale ID_: Membangun kode yang tak diperlukan membuang kapasitas; Sprint Backlog berevolusi seiring pembelajaran tim.
- [   ] `opt_2`: **EN:** Change the Sprint Goal mid-Sprint to match whatever leftover tasks remain on the board. | **ID:** Ubah Sprint Goal di tengah Sprint agar cocok dengan sisa tugas apa pun yang tertinggal di papan.
  - _Rationale EN_: The Sprint Goal is a fixed commitment for the Sprint; scope adapts around the goal, not the reverse.
  - _Rationale ID_: Sprint Goal bersifat tetap selama Sprint; cakupan teknisnyalah yang beradaptasi untuk mewujudkannya.
- [   ] `opt_3`: **EN:** End the Sprint early on Day 5 without holding Sprint Review or Sprint Retrospective. | **ID:** Akhiri Sprint lebih awal pada Hari ke-5 tanpa menggelar Sprint Review maupun Sprint Retrospective.
  - _Rationale EN_: Sprints keep their fixed timebox; freed capacity pulls high-value Product Backlog items with the PO.
  - _Rationale ID_: Sprint tetap mengikuti durasi tetapnya; kapasitas tersisa diisi bersama Product Owner dari puncak Product Backlog.

- **Explanation (EN)**: Per The Scrum Guide, the Sprint Goal creates coherence and focus, encouraging the Scrum Team to work together rather than on separate initiatives, while giving flexibility in how the work is accomplished.
- **Explanation (ID)**: Menurut The Scrum Guide, Sprint Goal menjaga fokus tim untuk bekerja sama sementara rincian pekerjaan di Sprint Backlog tetap fleksibel disesuaikan bersama Product Owner.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0040 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: An enterprise CRM team finishes coding three features each Sprint, yet sales reps keep asking whether security scans, documentation, and regression tests actually ran. Which Scrum Commitment establishes the shared quality standard defining when an Increment is born?
- **ID Stem**: Tim CRM korporat merampungkan pengkodean tiga fitur tiap Sprint, namun staf penjualan terus menanyakan apakah pemindaian keamanan, dokumentasi, dan uji regresi benar-benar sudah dijalankan. Komitmen Scrum mana yang menetapkan standar mutu bersama ketika sebuah Inkremen lahir?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Commitment: Definition of Done | Clause: Commitment: Definition of Done)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Product Goal, outlining the future product state across multiple Sprints. | **ID:** Product Goal, yang memaparkan kondisi produk masa depan melintasi beberapa Sprint.
  - _Rationale EN_: Product Goal is the strategic target for the Product Backlog, not the Increment quality bar.
  - _Rationale ID_: Product Goal adalah target strategis Product Backlog, bukan standar mutu Inkremen.
- [KEY] `opt_1`: **EN:** The Definition of Done, formally describing quality measures required for the Increment. | **ID:** Definition of Done, yang secara formal mendeskripsikan ukuran mutu yang disyaratkan bagi Inkremen.
  - _Rationale EN_: Correct: The moment a Product Backlog item meets the Definition of Done, an Increment is born, providing shared quality transparency.
  - _Rationale ID_: Benar: Saat item Product Backlog memenuhi Definition of Done, lahirlah Inkremen yang transparan mutunya.
- [   ] `opt_2`: **EN:** The Definition of Ready, ensuring every ticket starts with complete UI mockups. | **ID:** Definition of Ready, yang memastikan tiap tiket dimulai dengan rancangan UI lengkap.
  - _Rationale EN_: Definition of Ready governs input readiness, not finished Increment quality.
  - _Rationale ID_: Definition of Ready menyangkut kesiapan masukan awal, bukan standar mutu Inkremen selesai.
- [   ] `opt_3`: **EN:** The Sprint Goal, summarizing customer outcomes targeted during Sprint Planning. | **ID:** Sprint Goal, yang merangkum hasil pelanggan yang ditargetkan saat Sprint Planning.
  - _Rationale EN_: Sprint Goal defines the Sprint objective rather than technical quality verification criteria.
  - _Rationale ID_: Sprint Goal menentukan tujuan bisnis Sprint, bukan ukuran verifikasi kualitas teknis.

- **Explanation (EN)**: The Definition of Done is a formal description of the state of the Increment when it meets the quality measures required for the product. The moment a PBI meets the DoD, an Increment is born.
- **Explanation (ID)**: Definition of Done adalah deskripsi formal kondisi Inkremen ketika memenuhi standar mutu produk; begitu sebuah item memenuhi DoD, Inkremen pun terbentuk.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0041 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: On Day 4 of a two-week Sprint at a SaaS collaboration tool, Developers complete a single sign-on usability fix that meets every check in the Definition of Done. Customers are waiting for it urgently. Must the team hold the Increment until the Day 14 Sprint Review?
- **ID Stem**: Pada Hari ke-4 Sprint dua mingguan di platform kolaborasi SaaS, Developers menuntaskan perbaikan kegunaan single sign-on yang memenuhi seluruh syarat Definition of Done. Pelanggan sangat menantikannya. Haruskah tim menahan Inkremen tersebut hingga Sprint Review Hari ke-14?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Increment | Clause: Scrum Artifacts — Increment)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Yes, because only one single combined Increment is permitted to exist per Sprint. | **ID:** Ya, karena hanya satu Inkremen gabungan tunggal yang diizinkan ada dalam tiap Sprint.
  - _Rationale EN_: The Scrum Guide explicitly allows multiple Increments within a single Sprint.
  - _Rationale ID_: The Scrum Guide secara eksplisit membolehkan terciptanya beberapa Inkremen dalam satu Sprint.
- [   ] `opt_1`: **EN:** Only if the Scrum Master shortens the Sprint to 4 days and closes the Sprint early. | **ID:** Hanya jika Scrum Master memperpendek Sprint menjadi 4 hari dan menutup Sprint lebih cepat.
  - _Rationale EN_: Delivering an Increment mid-Sprint happens normally inside the fixed Sprint timebox without closing the Sprint early.
  - _Rationale ID_: Pengiriman Inkremen di tengah Sprint berlangsung normal di dalam Sprint tanpa memotong durasi Sprint.
- [KEY] `opt_2`: **EN:** No; multiple usable Increments may ship to customers prior to Sprint end. | **ID:** Tidak; beberapa Inkremen siap pakai boleh dirilis ke pelanggan sebelum Sprint selesai.
  - _Rationale EN_: Correct: The Scrum Guide explicitly clarifies that an Increment may be delivered to stakeholders prior to the end of the Sprint; Sprint Review is not a gate.
  - _Rationale ID_: Benar: The Scrum Guide menegaskan bahwa Inkremen dapat diserahkan kepada pengguna sebelum Sprint selesai; Sprint Review bukan gerbang rilis.
- [   ] `opt_3`: **EN:** Yes; Scrum prohibits production releases until the Product Owner signs off at the Sprint Review. | **ID:** Ya; Scrum melarang rilis produksi sebelum Product Owner menandatangani persetujuan di Sprint Review.
  - _Rationale EN_: Sprint Review is for inspecting the Sprint outcome and adapting, never a release-blocking gate.
  - _Rationale ID_: Sprint Review bertujuan menginspeksi dan beradaptasi, bukan menjadi gerbang penahan rilis.

- **Explanation (EN)**: Multiple Increments may be created within a Sprint, and the sum of the Increments is presented at the Sprint Review. However, an Increment may be delivered to stakeholders at any point prior to Sprint end.
- **Explanation (ID)**: Beberapa Inkremen dapat lahir di dalam satu Sprint dan boleh langsung dirilis kepada pengguna kapan pun memenuhi Definition of Done tanpa harus menunggu Sprint Review.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0042 — value_delivery | L3 (Analyze / analytical)

- **EN Stem**: A banking group enforces an enterprise-wide Definition of Done requiring automated audit logging and OWASP dependency checks on every software Increment. A newly formed mobile banking Scrum Team proposes dropping audit logging from its DoD for faster MVP demos. What does The Scrum Guide mandate?
- **ID Stem**: Sebuah grup perbankan memberlakukan Definition of Done tingkat perusahaan yang mewajibkan pencatatan audit otomatis dan pemeriksaan dependensi OWASP pada tiap Inkremen. Tim Scrum mobile banking baru mengusulkan penghapusan pencatatan audit dari DoD mereka demi demo MVP lebih cepat. Apa ketentuan The Scrum Guide?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Commitment: Definition of Done | Clause: Commitment: Definition of Done)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Self-managing Scrum Teams may waive any organizational standard whenever Sprint velocity is constrained. | **ID:** Tim Scrum yang mengelola diri sendiri boleh mengabaikan standar organisasi mana pun saat kapasitas Sprint terbatas.
  - _Rationale EN_: Self-management governs how work gets done, never bypassing mandatory organizational DoD floors.
  - _Rationale ID_: Pengelolaan mandiri mengatur cara kerja internal, bukan melanggar standar mutu minimum organisasi.
- [   ] `opt_1`: **EN:** Only the Product Owner holds authority to waive audit logging temporarily during MVP Sprints. | **ID:** Hanya Product Owner yang berwenang menangguhkan pencatatan audit sementara selama Sprint MVP.
  - _Rationale EN_: Even the Product Owner cannot lower organizational DoD standards.
  - _Rationale ID_: Bahkan Product Owner tidak dapat menurunkan standar minimum Definition of Done organisasi.
- [   ] `opt_2`: **EN:** The Scrum Master must negotiate separate organizational DoD rules for mobile versus web teams. | **ID:** Scrum Master wajib menegosiasikan aturan DoD organisasi terpisah untuk tim mobile dibanding tim web.
  - _Rationale EN_: Where multiple teams work on the same product or under org standards, DoD establishes unified minimum quality.
  - _Rationale ID_: Standar minimum organisasi mengikat seluruh tim agar mutu dan transparansi produk tetap seragam.
- [KEY] `opt_3`: **EN:** Teams must follow the organizational DoD as a minimum and may add stricter rules. | **ID:** Tim wajib mengikuti DoD organisasi sebagai batas minimum dan boleh memperketatnya.
  - _Rationale EN_: Correct: Organizational DoD acts as a non-negotiable floor; if none existed, the team would create its own appropriate DoD.
  - _Rationale ID_: Benar: DoD organisasi berlaku sebagai standar minimum wajib; bila belum ada standar organisasi, barulah tim membuatnya sendiri.

- **Explanation (EN)**: Per The Scrum Guide, if the Definition of Done for an Increment is part of the standards of the organization, all Scrum Teams must follow it as a minimum. If it is not an organizational standard, the Scrum Team must create a DoD appropriate for the product.
- **Explanation (ID)**: Menurut The Scrum Guide, apabila Definition of Done merupakan standar organisasi, seluruh Tim Scrum wajib mengikutinya sebagai batas minimum (dan boleh memperketatnya sesuai kebutuhan produk).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0043 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: At the end of Sprint 4 on an insurance claims portal, Item #42 has completed coding and unit tests, yet fails to finish end-to-end regression testing required by the Definition of Done. How must the Scrum Team handle Item #42?
- **ID Stem**: Di akhir Sprint 4 portal klaim asuransi, Item #42 selesai dikode dan lulus uji unit, namun belum menuntaskan uji regresi ujung-ke-ujung yang diwajibkan oleh Definition of Done. Bagaimana Tim Scrum harus memperlakukan Item #42?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Commitment: Definition of Done | Clause: Commitment: Definition of Done)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Withhold from release and Review; return it to the Product Backlog for PO review. | **ID:** Jangan rilis atau tampilkan di Review; kembalikan ke Product Backlog bagi PO.
  - _Rationale EN_: Correct: The Scrum Guide states undone PBIs cannot be released or presented at Sprint Review and return to the Product Backlog.
  - _Rationale ID_: Benar: The Scrum Guide menegaskan item yang belum memenuhi DoD tidak boleh dirilis atau disajikan sebagai Inkremen dan kembali ke Product Backlog.
- [   ] `opt_1`: **EN:** Credit 80% of its Story Points to current Sprint velocity and carry the remaining 20% quietly into Sprint 5. | **ID:** Catat 80% Story Point-nya ke velocity Sprint ini lalu bawa sisa 20% secara otomatis ke Sprint 5.
  - _Rationale EN_: Partial credit destroys Done transparency and hides incomplete work.
  - _Rationale ID_: Pemberian kredit parsial merusak transparansi Done dan menyembunyikan pekerjaan yang belum siap.
- [   ] `opt_2`: **EN:** Present Item #42 at Sprint Review with a disclaimer slide asking stakeholders to ignore missing regression tests. | **ID:** Presentasikan Item #42 di Sprint Review disertai slide catatan yang meminta pemangku kepentingan mengabaikan kurangnya uji regresi.
  - _Rationale EN_: Undone items must not be presented at the Sprint Review as an Increment.
  - _Rationale ID_: Item yang belum memenuhi DoD tidak boleh disajikan sebagai Inkremen di Sprint Review.
- [   ] `opt_3`: **EN:** Mark Item #42 Done now and create a separate technical debt chore outside the Product Backlog. | **ID:** Tandai Item #42 Done sekarang lalu buat tugas perbaikan terpisah di luar Product Backlog.
  - _Rationale EN_: Invisible off-backlog work breaks empirical transparency and DoD integrity.
  - _Rationale ID_: Pekerjaan tersembunyi di luar Product Backlog merusak transparansi dan integritas DoD.

- **Explanation (EN)**: If a Product Backlog item does not meet the Definition of Done, it cannot be released or even presented at the Sprint Review. Instead, it returns to the Product Backlog for future consideration.
- **Explanation (ID)**: Jika item Product Backlog belum memenuhi Definition of Done, item tersebut tidak boleh dirilis ataupun disajikan di Sprint Review dan harus kembali ke Product Backlog.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0044 — value_delivery | L4 (Evaluate / situational_judgment)

- **EN Stem**: Four Scrum Teams collaborate on one unified telecom cloud platform sharing one Product Backlog. Team A skips load testing in its DoD while Team C enforces strict load and failover verification, causing recurring integration failures before release. How should they align their Definitions of Done?
- **ID Stem**: Empat Tim Scrum berkolaborasi pada satu platform cloud telekomunikasi terpadu dengan satu Product Backlog bersama. Tim A melewatkan uji beban dalam DoD-nya sementara Tim C mewajibkan uji beban dan failover ketat, memicu kegagalan integrasi berulang sebelum rilis. Bagaimana mereka harus menyelaraskan Definition of Done?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Commitment: Definition of Done | Clause: Commitment: Definition of Done)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Let the Product Owner write four separate Product Goals matching each team’s local quality rules. | **ID:** Minta Product Owner membuat empat Product Goal terpisah mengikuti aturan mutu lokal tiap tim.
  - _Rationale EN_: One product has one Product Goal and one integrated Increment standard.
  - _Rationale ID_: Satu produk tetap memiliki satu Product Goal dan satu standar mutu Inkremen terpadu.
- [KEY] `opt_1`: **EN:** All four teams must mutually define and obey one shared Definition of Done. | **ID:** Keempat tim wajib menyepakati bersama dan menaati satu Definition of Done.
  - _Rationale EN_: Correct: The Scrum Guide mandates that multiple Scrum Teams working on the same product mutually define and adhere to the same DoD.
  - _Rationale ID_: Benar: The Scrum Guide mewajibkan beberapa Tim Scrum pada produk yang sama menyepakati dan menaati satu Definition of Done bersama.
- [   ] `opt_2`: **EN:** Allow each team to keep independent DoDs while an external integration squad fixes mismatches monthly. | **ID:** Biarkan tiap tim mempertahankan DoD terpisah sementara skuad integrasi eksternal membereskan ketidakcocokan tiap bulan.
  - _Rationale EN_: Separate DoDs create hidden quality debt and unintegrated monthly surprises.
  - _Rationale ID_: DoD terpisah menimbulkan utang mutu tersembunyi dan keterlambatan integrasi bulanan.
- [   ] `opt_3`: **EN:** Adopt Team A’s lighter DoD across all teams so Sprint throughput appears balanced. | **ID:** Terapkan DoD ringan milik Tim A ke seluruh tim agar laju penyelesaian Sprint tampak seragam.
  - _Rationale EN_: Weakening quality standards compromises production stability and violates empirical transparency.
  - _Rationale ID_: Menurunkan standar mutu merusak stabilitas produksi dan transparansi Inkremen.

- **Explanation (EN)**: Per The Scrum Guide, if there are multiple Scrum Teams working together on a product, they must mutually define and comply with the same Definition of Done so their combined work integrates cleanly.
- **Explanation (ID)**: Menurut The Scrum Guide, beberapa Tim Scrum yang bekerja pada satu produk yang sama wajib menyepakati dan mematuhi satu Definition of Done bersama agar hasil kerja terintegrasi mulus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0045 — value_delivery | L3 (Analyze / analytical)

- **EN Stem**: An e-commerce marketplace team deploys automated, DoD-verified Increments to shoppers twice per week via CI/CD. A newly hired Release Manager demands disabling mid-Sprint releases so stakeholders can formally vote "Release Approved" during the biweekly Sprint Review. What should the Scrum Master clarify?
- **ID Stem**: Tim lokapasar e-commerce merilis Inkremen otomatis terverifikasi DoD kepada pembeli dua kali seminggu lewat CI/CD. Manajer Rilis baru menuntut penghentian rilis tengah-Sprint agar pemangku kepentingan memberi suara formal "Setuju Rilis" saat Sprint Review dua mingguan. Apa yang harus diklarifikasi Scrum Master?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Review & Increment | Clause: Scrum Events — Sprint Review & Increment)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** CI/CD pipelines are compatible with Kanban only and must be paused during Scrum Sprints. | **ID:** Pipeline CI/CD hanya cocok untuk Kanban dan wajib dijeda selama Sprint Scrum berlangsung.
  - _Rationale EN_: Continuous deployment directly strengthens Scrum’s rapid empirical feedback loop.
  - _Rationale ID_: Pengiriman berkelanjutan justru memperkuat siklus umpan balik empiris Scrum.
- [   ] `opt_1`: **EN:** Developers should run two Sprint Reviews per week—one before every automated CI/CD push. | **ID:** Developers harus menggelar dua kali Sprint Review per minggu tepat sebelum setiap dorongan otomatis CI/CD.
  - _Rationale EN_: Sprint Review occurs once at the conclusion of each Sprint, whereas deployments may happen continuously.
  - _Rationale ID_: Sprint Review berlangsung sekali di akhir tiap Sprint sementara deployment teknis dapat berjalan terus-menerus.
- [KEY] `opt_2`: **EN:** Sprint Review inspects outcomes and adapts backlog; it is not a release gate. | **ID:** Sprint Review menginspeksi hasil dan mengadaptasi backlog, bukan gerbang rilis.
  - _Rationale EN_: Correct: Waiting for Sprint Review delays customer value and turns an empirical collaboration event into a waterfall phase gate.
  - _Rationale ID_: Benar: Menahan rilis hingga Sprint Review menunda nilai pelanggan dan mengubah acara kolaboratif menjadi gerbang fase kaku.
- [   ] `opt_3`: **EN:** The Release Manager is right because stakeholders must approve all UI changes before shoppers see them. | **ID:** Manajer Rilis benar karena pemangku kepentingan wajib menyetujui seluruh perubahan UI sebelum dilihat pembeli.
  - _Rationale EN_: The Product Owner decides release value continuously, and live usage provides superior empirical feedback at Sprint Review.
  - _Rationale ID_: Product Owner dan Tim Scrum mampu merilis nilai berkelanjutan sehingga Sprint Review membahas dampak nyata di pengguna.

- **Explanation (EN)**: Sprint Review focuses on inspecting the outcome of the Sprint and determining future adaptations. Because Increments already satisfy the Definition of Done, teams can ship value continuously without waiting for Sprint Review.
- **Explanation (ID)**: Sprint Review berfokus menginspeksi hasil Sprint dan menentukan adaptasi ke depan. Selama Inkremen memenuhi DoD, pengiriman nilai ke pengguna tidak perlu ditahan menunggu Sprint Review.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0046 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: A PropTech team’s active Product Goal is "Cut tenant lease-signing time from 5 days to under 30 minutes." Yet during Sprint Planning, the team keeps picking unrelated landlord dashboard color tweaks and admin exports. How should the Scrum Team anchor Sprint Planning?
- **ID Stem**: Product Goal aktif tim PropTech adalah "Memangkas waktu tanda tangan sewa penyewa dari 5 hari menjadi di bawah 30 menit." Namun saat Sprint Planning, tim terus memilih ubahan warna dasbor pemilik properti dan ekspor admin yang tak relevan. Bagaimana Tim Scrum semestinya menambatkan Sprint Planning?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Planning & Commitment: Product Goal | Clause: Scrum Events — Sprint Planning & Commitment: Product Goal)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Let Developers pick whichever small tickets finish fastest regardless of Product Goal relevance. | **ID:** Biarkan Developers memilih tiket kecil mana pun yang tercepat selesai tanpa memandang keterkaitan dengan Product Goal.
  - _Rationale EN_: Output without Product Goal alignment creates busywork rather than strategic product value.
  - _Rationale ID_: Keluaran tanpa keselarasan Product Goal menghasilkan kesibukan yang tidak menggerakkan nilai produk.
- [   ] `opt_1`: **EN:** Rewrite the Product Goal every two weeks so cosmetic dashboard tweaks always look aligned. | **ID:** Tulis ulang Product Goal tiap dua minggu agar ubahan kosmetik dasbor selalu tampak selaras.
  - _Rationale EN_: Moving goalposts retroactively destroys strategic continuity.
  - _Rationale ID_: Mengubah target ke belakang merusak kesinambungan strategis produk.
- [   ] `opt_2`: **EN:** Abandon the lease-signing Product Goal automatically whenever dashboard requests appear. | **ID:** Tinggalkan Product Goal tanda tangan sewa secara otomatis setiap kali permintaan dasbor muncul.
  - _Rationale EN_: Distractions should be deferred behind the active Product Goal unless the PO consciously pivots strategy.
  - _Rationale ID_: Permintaan sampingan ditahan di belakang Product Goal aktif kecuali PO memang memutuskan perubahan arah strategis.
- [KEY] `opt_3`: **EN:** Formulate a Sprint Goal and select Product Backlog items that visibly advance the active Product Goal. | **ID:** Rumuskan Sprint Goal dan pilih item Product Backlog yang secara nyata memajukan Product Goal aktif.
  - _Rationale EN_: Correct: Topic One of Sprint Planning asks how the product can increase its value and utility toward the Product Goal.
  - _Rationale ID_: Benar: Topik Pertama Sprint Planning memastikan Sprint Goal dan item terpilih menggerakkan produk menuju Product Goal.

- **Explanation (EN)**: During Sprint Planning, the Product Owner proposes how the product could increase its value and utility in the current Sprint. Every Sprint Goal should advance the Product Goal, step by empirical step.
- **Explanation (ID)**: Dalam Sprint Planning, Product Owner bersama tim merumuskan Sprint Goal dan memilih item Product Backlog yang secara nyata mendekatkan produk kepada Product Goal aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0047 — value_delivery | L4 (Evaluate / situational_judgment)

- **EN Stem**: To hit a quarterly milestone at a FinTech core team, a product manager proposes skipping automated security regression tests for five Sprints and scheduling Sprint 6 as a dedicated "Hardening & Bug-Fix Sprint." Why does Scrum reject this strategy?
- **ID Stem**: Demi mengejar tonggak kuartalan di tim inti FinTech, manajer produk mengusulkan melewatkan uji regresi keamanan otomatis selama lima Sprint lalu menjadwalkan Sprint 6 sebagai "Sprint Penguatan & Perbaikan Bug". Mengapa Scrum menolak strategi ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Increment & Definition of Done | Clause: Scrum Artifacts — Increment & Definition of Done)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Every Sprint must yield a DoD-compliant Increment; deferring tests adds rework. | **ID:** Setiap Sprint wajib menghasilkan Inkremen sesuai DoD; menunda uji memicu ulang kerja.
  - _Rationale EN_: Correct: Skipping DoD checks produces fake velocity and leaves unshippable code until a chaotic hardening Sprint.
  - _Rationale ID_: Benar: Melewatkan syarat DoD menciptakan kecepatan semu dan menyisakan kode tak siap rilis hingga akhir kuartal.
- [   ] `opt_1`: **EN:** Hardening Sprints are banned solely because Scrum requires new customer UI features in every single Sprint. | **ID:** Sprint penguatan dilarang semata-mata karena Scrum mewajibkan fitur UI pelanggan baru di tiap Sprint.
  - _Rationale EN_: Teams can prioritize technical debt refactoring in the Product Backlog anytime; the flaw is sacrificing DoD for five Sprints.
  - _Rationale ID_: Tim boleh memprioritaskan perbaikan utang teknis di Product Backlog; kesalahannya adalah melanggar DoD lima Sprint berturut-turut.
- [   ] `opt_2`: **EN:** The Scrum Guide allows Hardening Sprints once per quarter if the Scrum Master tracks unpaid debt in Excel. | **ID:** The Scrum Guide mengizinkan Sprint penguatan sekali per kuartal jika Scrum Master mencatat utang di Excel.
  - _Rationale EN_: No "Hardening Sprint" exception exists in The Scrum Guide.
  - _Rationale ID_: Tidak ada pengecualian "Sprint Penguatan" dalam The Scrum Guide.
- [   ] `opt_3`: **EN:** Regression testing should move outside the Scrum Team to an external QA team during Sprint 6. | **ID:** Uji regresi sebaiknya dipindahkan ke luar Tim Scrum ke tim QA eksternal selama Sprint 6.
  - _Rationale EN_: Outsourcing quality breaks cross-functionality and introduces delayed feedback.
  - _Rationale ID_: Mengalihdayakan mutu merusak sifat lintas fungsi dan memperlambat umpan balik.

- **Explanation (EN)**: Lowering quality today in hopes of a future Hardening Sprint undermines empirical progress inspection, hides real cost, and often prevents any usable Increment from shipping on time.
- **Explanation (ID)**: Menurunkan standar mutu demi mengejar target sementara dan berharap pada "Sprint Penguatan" merusak transparansi empiris serta sering gagal merilis Inkremen layak pakai tepat waktu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0048 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: Halfway through a Sprint at an EdTech app team, the Product Owner notices a technical task "Refactor legacy auth middleware" inside the Sprint Backlog and deletes it without asking Developers, claiming it lacks customer visibility. Who owns the Sprint Backlog?
- **ID Stem**: Di tengah Sprint tim aplikasi EdTech, Product Owner melihat tugas teknis "Refaktor middleware autentikasi lama" di dalam Sprint Backlog lalu menghapusnya tanpa berdiskusi dengan Developers karena dianggap tak terlihat pelanggan. Siapa pemilik Sprint Backlog?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Sprint Backlog | Clause: Scrum Artifacts — Sprint Backlog)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Stakeholders co-own the Sprint Backlog after attending Sprint Planning. | **ID:** Pemangku kepentingan ikut memiliki Sprint Backlog setelah menghadiri Sprint Planning.
  - _Rationale EN_: Stakeholders inspect outcomes at Sprint Review and collaborate via the PO, never owning the Sprint Backlog.
  - _Rationale ID_: Pemangku kepentingan menginspeksi hasil di Sprint Review, bukan mengelola Sprint Backlog.
- [KEY] `opt_1`: **EN:** The Developers alone own the Sprint Backlog as their real-time plan to achieve the Sprint Goal. | **ID:** Developers sendirilah yang memiliki Sprint Backlog sebagai rencana waktu-nyata mereka mencapai Sprint Goal.
  - _Rationale EN_: Correct: The Scrum Guide states the Sprint Backlog is a plan by and for the Developers, updated by them throughout the Sprint.
  - _Rationale ID_: Benar: The Scrum Guide menegaskan Sprint Backlog adalah rencana oleh dan untuk Developers yang terus diperbarui mereka sepanjang Sprint.
- [   ] `opt_2`: **EN:** The Product Owner owns both the Product Backlog and the Sprint Backlog during the Sprint. | **ID:** Product Owner memiliki Product Backlog sekaligus Sprint Backlog selama Sprint berjalan.
  - _Rationale EN_: The Product Owner owns the Product Backlog; Developers own the Sprint Backlog.
  - _Rationale ID_: Product Owner bertanggung jawab atas Product Backlog, sedangkan Sprint Backlog dimiliki oleh Developers.
- [   ] `opt_3`: **EN:** The Scrum Master owns the Sprint Backlog to mediate daily task disputes between PO and Developers. | **ID:** Scrum Master memiliki Sprint Backlog untuk menengahi sengketa tugas harian antara PO dan Developers.
  - _Rationale EN_: The Scrum Master owns no Sprint Backlog tasks and coaches respect for ownership boundaries.
  - _Rationale ID_: Scrum Master tidak memiliki Sprint Backlog dan justru menjaga batas akuntabilitas antarperan.

- **Explanation (EN)**: The Sprint Backlog is a highly visible, real-time picture of the work that the Developers plan to accomplish during the Sprint in order to achieve the Sprint Goal—a plan by and for the Developers.
- **Explanation (ID)**: Sprint Backlog adalah rencana nyata oleh dan untuk Developers guna mencapai Sprint Goal, sehingga hanya Developers yang mengelola perinciannya selama Sprint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0049 — value_delivery | L3 (Analyze / situational_judgment)

- **EN Stem**: On Day 3 of a Sprint whose Sprint Goal is "Display real-time hotel tax breakdowns at checkout," a travel aggregator team learns the partner API deprecated its v1 endpoint. Switching to v2 requires rewriting two parser tasks not originally listed in the Sprint Backlog, though the Sprint Goal remains achievable. How should Developers respond?
- **ID Stem**: Pada Hari ke-3 Sprint dengan Sprint Goal "Menampilkan rincian pajak hotel waktu-nyata saat checkout," tim agregator perjalanan mengetahui API mitra menghentikan endpoint v1. Beralih ke v2 menuntut penulisan ulang dua tugas parser yang tak tertulis di awal Sprint Backlog, namun Sprint Goal tetap bisa tercapai. Bagaimana Developers sebaiknya merespons?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Sprint Backlog | Clause: Scrum Artifacts — Sprint Backlog)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wait for next Sprint’s Sprint Planning before adding any v2 parser tasks to the board. | **ID:** Tunggu Sprint Planning berikutnya sebelum menambahkan tugas parser v2 apa pun ke papan.
  - _Rationale EN_: Waiting wastes the remaining Sprint while leaving checkout broken against v1.
  - _Rationale ID_: Menunggu hingga Sprint depan menyia-nyiakan sisa Sprint tanpa mencapai Sprint Goal.
- [   ] `opt_1`: **EN:** Keep the v1 tasks marked Done and log v2 parser work secretly outside the Sprint Backlog. | **ID:** Pertahankan tugas v1 bertanda Done lalu kerjakan parser v2 diam-diam di luar Sprint Backlog.
  - _Rationale EN_: Hidden work violates Sprint Backlog transparency.
  - _Rationale ID_: Pekerjaan tersembunyi di luar papan merusak transparansi Sprint Backlog.
- [KEY] `opt_2`: **EN:** Update the Sprint Backlog with v2 parser tasks while tracking the Sprint Goal. | **ID:** Perbarui Sprint Backlog dengan tugas parser v2 sambil mengawal Sprint Goal.
  - _Rationale EN_: Correct: The Sprint Backlog is updated throughout the Sprint as more is learned; since the Sprint Goal holds, Developers adapt their technical plan freely.
  - _Rationale ID_: Benar: Sprint Backlog diperbarui sepanjang Sprint seiring pembelajaran baru selama Sprint Goal tetap terjaga.
- [   ] `opt_3`: **EN:** Freeze the Sprint Backlog and ask the Product Owner to cancel the Sprint immediately. | **ID:** Bekukan Sprint Backlog dan minta Product Owner segera membatalkan Sprint.
  - _Rationale EN_: The Sprint Goal is still achievable, so cancelling the Sprint is unnecessary and wasteful.
  - _Rationale ID_: Sprint Goal masih dapat diraih sehingga pembatalan Sprint tidak diperlukan.

- **Explanation (EN)**: Because the Sprint Backlog is updated throughout the Sprint as more is learned, Developers add or revise technical tasks whenever new implementation truths surface, keeping focus squarely on the Sprint Goal.
- **Explanation (ID)**: Karena Sprint Backlog terus diperbarui sepanjang Sprint saat tim belajar hal baru, Developers langsung menyesuaikan tugas teknisnya agar Sprint Goal tercapai secara transparan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSM-I-0050 — value_delivery | L5 (Evaluate / complex_case)

- **EN Stem**: Over six Sprints, a digital healthcare Scrum Team raises its Sprint completion count by 40%, shipping every planned appointment-reminder screen cleanly to production. Yet Evidence-Based Management telemetry reveals patient appointment attendance stagnated at 28%, unchanged from baseline. What should the Product Owner and Scrum Team prioritize next?
- **ID Stem**: Selama enam Sprint, Tim Scrum kesehatan digital menaikkan jumlah penyelesaian Sprint 40% dan merilis semua layar pengingat janji temu dengan rapi ke produksi. Namun telemetri EBM menunjukkan kehadiran janji temu pasien stagnan di 28%, tidak berubah dari awal. Apa yang sebaiknya diprioritaskan Product Owner dan Tim Scrum selanjutnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Measuring Value — Outcomes vs Outputs | Clause: Measuring Value — Outcomes vs Outputs)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Celebrate the 40% output jump at Sprint Review and double down on building the remaining UI roadmap. | **ID:** Rayakan lonjakan keluaran 40% di Sprint Review dan gandakan upaya membangun sisa peta jalan UI.
  - _Rationale EN_: Accelerating low-impact output wastes capacity on features that do not improve patient behavior.
  - _Rationale ID_: Mempercepat fitur yang tidak berdampak nyata hanya membuang kapasitas tim.
- [   ] `opt_1`: **EN:** Stop tracking patient attendance telemetry because Scrum Teams are accountable strictly for software outputs, not outcomes. | **ID:** Hentikan pelacakan telemetri kehadiran pasien karena Tim Scrum hanya akuntabel atas keluaran perangkat lunak, bukan hasil bisnis.
  - _Rationale EN_: Product Owner accountability explicitly focuses on maximizing product value—measured by real customer outcomes.
  - _Rationale ID_: Akuntabilitas Product Owner justru memaksimalkan nilai produk yang tercermin pada hasil pelanggan.
- [   ] `opt_2`: **EN:** Tighten the Definition of Done to require extra UI animation polish without altering reminder functionality. | **ID:** Perketat Definition of Done agar mewajibkan polesan animasi UI tambahan tanpa mengubah fungsi pengingat.
  - _Rationale EN_: Polishing UI animations misses the behavioral root cause keeping attendance at 28%.
  - _Rationale ID_: Menambah animasi UI mengabaikan akar masalah perilaku yang menahan kehadiran pasien di angka 28%.
- [KEY] `opt_3`: **EN:** Inspect Current Value outcomes and test hypothesis-driven backlog experiments. | **ID:** Inspeksi dampak Current Value lalu uji eksperimen berbasis hipotesis di backlog.
  - _Rationale EN_: Correct: Shipping outputs does not guarantee value; EBM pairs empirical outcome inspection with Product Backlog adaptation.
  - _Rationale ID_: Benar: Mengirim keluaran fitur tidak otomatis menciptakan nilai; EBM mengarahkan adaptasi Product Backlog berdasarkan dampak nyata.

- **Explanation (EN)**: Evidence-Based Management reminds Scrum Teams that delivering Increments (output) is only the start; inspecting Current Value customer outcomes and pivoting Product Backlog hypotheses ensures effort creates real value.
- **Explanation (ID)**: Evidence-Based Management menegaskan bahwa merilis Inkremen hanyalah sarana; mengevaluasi dampak Current Value di lapangan dan menyesuaikan hipotesis Product Backlog memastikan kerja tim menghasilkan nilai sejati.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

