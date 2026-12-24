# SME Offline Review Sheet — PSPO-I (v1.2.0)

- **Generated**: `2026-12-24T06:16:57.039Z`
- **Package Version**: `v1.2.0`
- **Package SHA-256**: `11f6c83ac95334e2d73fc91556bf5078219e3f37fa0929954e6b7867fc389ddd`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## PSPO-I-0001 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: Executives at a regional logistics platform ask the Product Owner to replace live Increment demonstrations during Sprint Review with a 20-slide progress deck to save time. Why should the Product Owner preserve live Increment inspection?
- **ID Stem**: Para eksekutif di platform logistik regional meminta Product Owner mengganti demo Increment langsung saat Sprint Review dengan paparan 20 slide progres demi menghemat waktu. Mengapa Product Owner harus mempertahankan inspeksi Increment langsung?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Review | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replacing demos keeps Developers from presenting individual timesheets. | **ID:** Mengganti demo mencegah Developer memaparkan lembar waktu pribadi.
  - _Rationale EN_: Sprint Review focuses on product outcomes and backlog adaptation, never individual timesheet reporting.
  - _Rationale ID_: Sprint Review berfokus pada hasil produk dan adaptasi backlog, bukan pelaporan jam kerja individu.
- [KEY] `opt_1`: **EN:** Live Increment inspection exposes usability issues and guides Product Backlog adaptation. | **ID:** Inspeksi Increment langsung mengungkap kegunaan nyata dan memandu adaptasi backlog.
  - _Rationale EN_: Correct: Scrum relies on inspecting the actual Increment in Sprint Review so stakeholders and the Scrum Team can adapt the Product Backlog.
  - _Rationale ID_: Benar: Scrum bertumpu pada inspeksi Increment nyata saat Sprint Review agar pemangku kepentingan dan Tim Scrum mengadaptasi Product Backlog.
- [   ] `opt_2`: **EN:** Slide decks are prohibited by the Scrum Guide during any formal event involving external users. | **ID:** Paparan slide dilarang oleh Scrum Guide pada seluruh acara resmi yang melibatkan pengguna eksternal.
  - _Rationale EN_: The Scrum Guide does not ban slides; it emphasizes inspecting the Increment outcome and collaborating on what to do next.
  - _Rationale ID_: Scrum Guide tidak melarang slide secara mutlak, melainkan menekankan inspeksi hasil Increment dan kolaborasi langkah berikutnya.
- [   ] `opt_3`: **EN:** Demonstrating completed stories guarantees executives will approve the remaining quarterly budget. | **ID:** Mendemonstrasikan cerita selesai menjamin eksekutif langsung menyetujui sisa anggaran kuartalan.
  - _Rationale EN_: Sprint Review is a working collaboration session, not a funding approval ceremony.
  - _Rationale ID_: Sprint Review merupakan sesi kerja kolaboratif, bukan seremoni pengesahan anggaran kuartalan.

- **Explanation (EN)**: Per The Scrum Guide (2020), Sprint Review is an empirical working session to inspect the Increment and adapt the Product Backlog—not a one-way status presentation.
- **Explanation (ID)**: Menurut The Scrum Guide (2020), Sprint Review adalah sesi kerja empiris untuk menginspeksi Increment dan mengadaptasi Product Backlog, bukan presentasi status satu arah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0002 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: Two days before a major retail campaign, a sales director urges the Product Owner to release a promo-code feature that passed coding but skipped automated regression and accessibility checks required by the Definition of Done. What should the Product Owner do?
- **ID Stem**: Dua hari sebelum kampanye ritel besar, direktur penjualan mendesak Product Owner merilis fitur kode promo yang sudah selesai dikodekan tetapi melewatkan uji regresi otomatis dan aksesibilitas dalam Definition of Done. Apa tindakan Product Owner?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Commitment: Definition of Done | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Present the feature at Sprint Review as 90% complete so commercial teams can track partial progress. | **ID:** Memaparkan fitur di Sprint Review sebagai 90% selesai agar tim komersial dapat mencatat progres parsial.
  - _Rationale EN_: The Scrum Guide explicitly states incomplete items cannot be released or even presented at Sprint Review.
  - _Rationale ID_: Scrum Guide menegaskan item yang belum memenuhi Definition of Done tidak boleh dipresentasikan di Sprint Review.
- [   ] `opt_1`: **EN:** Ask the Scrum Master to create a separate hardening Sprint exclusively for skipped accessibility tests. | **ID:** Meminta Scrum Master membuat Sprint pengerasan terpisah khusus untuk menyelesaikan uji aksesibilitas yang terlewat.
  - _Rationale EN_: Scrum has no hardening Sprints; every Sprint produces a Done, usable Increment.
  - _Rationale ID_: Scrum tidak mengenal Sprint pengerasan; setiap Sprint wajib menghasilkan Increment yang tuntas dan layak pakai.
- [KEY] `opt_2`: **EN:** Withhold the feature from release and return incomplete work to the Product Backlog for re-estimation. | **ID:** Menahan rilis fitur dan mengembalikan pekerjaan yang belum tuntas ke Product Backlog untuk dipertimbangkan ulang.
  - _Rationale EN_: Correct: If a Product Backlog item does not meet the Definition of Done, it is not an Increment and cannot be released or presented.
  - _Rationale ID_: Benar: Item Product Backlog yang belum memenuhi Definition of Done belum menjadi Increment dan tidak boleh dirilis.
- [   ] `opt_3`: **EN:** Release the feature under a temporary waiver and schedule regression testing for the following Sprint. | **ID:** Merilis fitur dengan pengecualian sementara lalu menjadwalkan uji regresi pada Sprint berikutnya.
  - _Rationale EN_: Waiving the Definition of Done destroys transparency and ships unverified defects into production.
  - _Rationale ID_: Melonggarkan Definition of Done merusak transparansi mutu dan mengirim cacat tersembunyi ke produksi.

- **Explanation (EN)**: The Definition of Done creates shared transparency over Increment quality. Unfinished items return to the Product Backlog rather than shipping with hidden technical risk.
- **Explanation (ID)**: Definition of Done menciptakan transparansi bersama atas mutu Increment. Pekerjaan yang belum memenuhi kriteria dikembalikan ke Product Backlog alih-alih dirilis setengah matang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0003 — empiricism | L3 (Analyze / analytical)

- **EN Stem**: An enterprise payroll SaaS generates $18M in annual recurring revenue with 94% renewal, yet user surveys show manual tax reconciliation costs customers 6 hours weekly that a competitor automates. How does Evidence-Based Management classify these two signals?
- **ID Stem**: Sebuah SaaS penggajian korporat menghasilkan $18 juta pendapatan tahunan berulang dengan retensi 94%, namun survei pengguna menunjukkan rekonsiliasi pajak manual memakan 6 jam per minggu yang sudah diotomatisasi pesaing. Bagaimana Evidence-Based Management mengelompokkan kedua sinyal ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Key Value Areas — Current Value & Unrealized Value | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Renewal rate reflects A2I, while rival automation tracks Time to Market. | **ID:** Tingkat retensi mencerminkan A2I, sedangkan otomatisasi pesaing mengukur T2M.
  - _Rationale EN_: Ability to Innovate measures internal delivery capability, and Time to Market measures release speed—neither measures market satisfaction gaps directly.
  - _Rationale ID_: Ability to Innovate menilai kapabilitas internal dan Time to Market menilai kecepatan rilis, bukan celah kepuasan pasar.
- [   ] `opt_1`: **EN:** Both metrics belong inside Current Value because existing subscribers already pay for the payroll tier. | **ID:** Kedua metrik masuk ke Current Value karena pelanggan lama sudah membayar paket penggajian aktif.
  - _Rationale EN_: Unmet customer needs that drive satisfaction gaps or churn risk represent Unrealized Value, not realized Current Value.
  - _Rationale ID_: Kebutuhan pelanggan yang belum terpenuhi merupakan peluang Unrealized Value, bukan Current Value yang sudah terealisasi.
- [   ] `opt_2`: **EN:** Annual recurring revenue represents Time to Market, while manual hours measure Organizational Velocity. | **ID:** Pendapatan berulang tahunan mewakili Time to Market, sedangkan jam kerja manual mengukur kecepatan organisasi.
  - _Rationale EN_: ARR is a Current Value indicator; velocity is an internal planning measure absent from EBM Key Value Areas.
  - _Rationale ID_: ARR adalah indikator Current Value, sedangkan velocity bukan bagian dari Key Value Areas dalam EBM.
- [KEY] `opt_3`: **EN:** Revenue reflects Current Value, whereas the unmet tax gap reflects Unrealized Value. | **ID:** Pendapatan mencerminkan Current Value, sedangkan celah pajak mencerminkan Unrealized Value.
  - _Rationale EN_: Correct: CV measures value delivered today (revenue/satisfaction), and UV measures the potential value from closing unmet customer gaps.
  - _Rationale ID_: Benar: Current Value mengukur nilai yang dinikmati saat ini, sementara Unrealized Value mengukur potensi dari kesenjangan kepuasan pelanggan.

- **Explanation (EN)**: EBM pairs market-facing KVAs: Current Value (CV) tracks today’s delivered value and Unrealized Value (UV) reveals the opportunity gap worth pursuing next.
- **Explanation (ID)**: EBM memadukan KVA sisi pasar: Current Value (CV) memantau nilai saat ini dan Unrealized Value (UV) mengungkap peluang kesenjangan yang layak dikejar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0004 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: After analyzing customer churn, a Product Owner notices engineering finishes features in 8 days, yet compliance sign-off and quarterly release windows keep new capabilities off production for 7 weeks. Which EBM Key Value Area is primarily degraded?
- **ID Stem**: Setelah meninjau churn pelanggan, Product Owner melihat tim teknik menuntaskan fitur dalam 8 hari, tetapi persetujuan kepatuhan dan jendela rilis kuartalan menahan kapabilitas baru hingga 7 minggu sebelum tayang. Key Value Area EBM mana yang paling terganggu?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Key Value Areas — Time to Market (T2M) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Time to Market, because delayed release windows slow down how rapidly the team learns from users. | **ID:** Time to Market, karena jeda rilis yang panjang memperlambat kecepatan tim memperoleh umpan balik pengguna.
  - _Rationale EN_: Correct: Time to Market tracks build, release, and learning speed—quarterly release freezes stretch T2M regardless of fast coding.
  - _Rationale ID_: Benar: Time to Market mengukur kecepatan membangun, merilis, dan belajar dari pengguna; penundaan rilis memperburuk T2M.
- [   ] `opt_1`: **EN:** Unrealized Value, because customers refuse to submit feature ideas during quarterly release freezes. | **ID:** Unrealized Value, karena pelanggan enggan mengirim usulan fitur selama periode pembekuan rilis kuartalan.
  - _Rationale EN_: UV captures market opportunity and satisfaction gaps, not the internal elapsed time required to ship updates.
  - _Rationale ID_: Unrealized Value mengukur peluang pasar dan kepuasan, bukan durasi internal menuju produksi.
- [   ] `opt_2`: **EN:** Current Value, because 8-day coding cycles automatically imply declining monthly active usage. | **ID:** Current Value, karena siklus pengkodean 8 hari otomatis menandakan penurunan jumlah pengguna aktif bulanan.
  - _Rationale EN_: Fast coding does not imply falling usage; the bottleneck described is release latency delaying feedback.
  - _Rationale ID_: Kecepatan kode tidak menurunkan pemakaian aktif; hambatan utamanya adalah latensi rilis yang menunda validasi.
- [   ] `opt_3`: **EN:** Sprint Velocity, because quarterly batches prevent Developers from sizing items in story points. | **ID:** Sprint Velocity, karena rilis kuartalan mencegah Developer mengukur ukuran item dalam satuan story point.
  - _Rationale EN_: Sprint Velocity is not an EBM Key Value Area and does not measure production release latency.
  - _Rationale ID_: Sprint Velocity bukan Key Value Area EBM dan tidak mengukur latensi pengiriman nilai ke produksi.

- **Explanation (EN)**: In EBM (2024), Time to Market reflects the organization’s ability to rapidly deliver new features or experiments and gather empirical customer feedback.
- **Explanation (ID)**: Dalam EBM (2024), Time to Market mencerminkan kemampuan organisasi merilis fitur atau eksperimen dengan cepat guna meraih umpan balik pelanggan secara empiris.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0005 — empiricism | L3 (Analyze / analytical)

- **EN Stem**: Over six months, a healthcare scheduling product sees defect-fix effort climb from 15% to 48% of Sprint capacity, while automated test coverage stalls and deployment rollbacks double. What does EBM highlight as the primary consequence of this pattern?
- **ID Stem**: Selama enam bulan, porsi perbaikan cacat pada produk penjadwalan medis melonjak dari 15% menjadi 48% kapasitas Sprint, sementara cakupan uji otomatis mandek dan rollback rilis berlipat ganda. Konsekuensi utama apa yang disorot EBM atas pola ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Key Value Areas — Ability to Innovate (A2I) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Fixing urgent bugs removes any need for ongoing backlog refinement. | **ID:** Penanganan bug mendesak meniadakan kebutuhan refinement backlog.
  - _Rationale EN_: Firefighting obscures strategic Product Goal progress and makes backlog planning less predictable.
  - _Rationale ID_: Pemadaman bug mendadak justru mengaburkan kemajuan menuju Product Goal dan mengganggu keteraturan backlog.
- [KEY] `opt_1`: **EN:** Rising defects and brittle code erode Ability to Innovate by displacing new value. | **ID:** Lonjakan cacat dan kode rapuh menggerus Ability to Innovate karena menyita kapasitas.
  - _Rationale EN_: Correct: EBM Ability to Innovate explicitly tracks defect trends, technical debt, and installed-version complexity that prevent delivering new value.
  - _Rationale ID_: Benar: EBM Ability to Innovate secara eksplisit melacak tren cacat dan utang teknis yang menggerogoti kapasitas inovasi baru.
- [   ] `opt_2`: **EN:** Expanding Unrealized Value because frequent hotfixes automatically create new commercial market segments. | **ID:** Unrealized Value meluas karena perbaikan darurat yang sering otomatis membuka segmen pasar komersial baru.
  - _Rationale EN_: Production defects do not create market opportunity; they degrade reliability and consume engineering capacity.
  - _Rationale ID_: Cacat produksi tidak menciptakan peluang pasar baru, melainkan menurunkan keandalan dan menyedot kapasitas tim.
- [   ] `opt_3`: **EN:** Improving Time to Market because emergency hotfixes bypass standard Sprint Planning ceremonies. | **ID:** Time to Market membaik karena hotfix darurat melewati acara perencanaan Sprint standar.
  - _Rationale EN_: Emergency hotfixes and rollbacks reflect instability and rework, worsening effective T2M for valuable features.
  - _Rationale ID_: Hotfix darurat dan rollback mencerminkan ketidakstabilan serta kerja ulang, bukan peningkatan kecepatan nilai.

- **Explanation (EN)**: EBM defines Ability to Innovate (A2I) as the effectiveness of an organization in delivering new capabilities that create value—directly hampered by technical debt, defects, and low innovation rate.
- **Explanation (ID)**: EBM mendefinisikan Ability to Innovate (A2I) sebagai efektivitas organisasi menghadirkan kapabilitas baru bernilai, yang langsung terhambat oleh utang teknis dan lonjakan cacat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0006 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: At a Sprint Review, pilot clinic nurses demonstrate they barely open a complex desktop analytics widget planned for the next three Sprints, asking instead for offline patient check-in sync. How should the Product Owner respond?
- **ID Stem**: Saat Sprint Review, perawat klinik perintis menunjukkan mereka hampir tidak membuka widget analitik desktop yang direncanakan untuk tiga Sprint mendatang, melainkan membutuhkan sinkronisasi check-in pasien luring. Bagaimana respons Product Owner?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Theory — Empiricism & Sprint Review | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mandate desktop widget training before considering any offline request. | **ID:** Mewajibkan pelatihan widget desktop sebelum meninjau fitur luring.
  - _Rationale EN_: Forcing adoption of an unhelpful feature ignores empirical evidence about real workflow needs.
  - _Rationale ID_: Memaksakan adopsi fitur yang kurang relevan mengabaikan bukti empiris atas kebutuhan kerja nyata pengguna.
- [   ] `opt_1`: **EN:** Hold a formal Change Control Board vote next quarter before adjusting Product Backlog order. | **ID:** Menggelar pemungutan suara Dewan Pengendali Perubahan kuartal depan sebelum mengubah urutan Product Backlog.
  - _Rationale EN_: The Product Owner owns Product Backlog ordering continuously and adapts it right after Sprint Review insights.
  - _Rationale ID_: Product Owner memegang wewenang penuh atas urutan Product Backlog dan dapat menyesuaikannya segera tanpa birokrasi kuartalan.
- [KEY] `opt_2`: **EN:** Re-order the Product Backlog promptly to prioritize offline sync over the widget. | **ID:** Menata ulang Product Backlog segera untuk memprioritaskan sinkronisasi luring.
  - _Rationale EN_: Correct: Sprint Review exists to inspect outcomes and adapt the Product Backlog immediately when user evidence invalidates earlier assumptions.
  - _Rationale ID_: Benar: Sprint Review bertujuan menginspeksi hasil dan segera mengadaptasi Product Backlog ketika bukti pengguna mengoreksi asumsi awal.
- [   ] `opt_3`: **EN:** Finish all three planned analytics Sprints first so original roadmap commitments remain intact. | **ID:** Menuntaskan ketiga Sprint analitik yang sudah direncanakan terlebih dahulu agar komitmen peta jalan tetap utuh.
  - _Rationale EN_: Executing an invalidated plan wastes capacity on low-value output instead of adapting empirically.
  - _Rationale ID_: Memaksakan rencana yang sudah terbantahkan memboroskan kapasitas pada keluaran bernilai rendah.

- **Explanation (EN)**: Scrum treats plans as hypotheses. When Sprint Review exposes stronger user value elsewhere, the Product Owner adapts the Product Backlog immediately.
- **Explanation (ID)**: Scrum memandang rencana sebagai hipotesis. Saat Sprint Review mengungkap nilai pengguna yang lebih kuat, Product Owner segera mengadaptasi Product Backlog.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0007 — empiricism | L2 (Evaluate / conceptual)

- **EN Stem**: Velocity on a consumer banking Scrum Team rises from 28 to 52 points per Sprint over four Sprints, yet new-account conversion drops from 34% to 21%. What conclusion should the Product Owner draw from these combined figures?
- **ID Stem**: Kecepatan (velocity) Tim Scrum perbankan konsumer naik dari 28 menjadi 52 poin per Sprint selama empat Sprint, tetapi konversi pembukaan akun turun dari 34% menjadi 21%. Kesimpulan apa yang tepat ditarik Product Owner?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Measuring Value — Activity vs Outcome Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Point inflation proves Developers pad estimates to shrink Sprint targets. | **ID:** Inflasi poin membuktikan Developer membesarkan estimasi demi target mudah.
  - _Rationale EN_: Even if estimates were completely honest, building more unvalidated features still fails to improve business outcomes.
  - _Rationale ID_: Sekalipun estimasi jujur, membangun lebih banyak fitur tanpa validasi hasil tetap tidak menghasilkan dampak bisnis.
- [   ] `opt_1`: **EN:** Velocity increases guarantee higher Return on Investment once marketing campaigns resume next month. | **ID:** Kenaikan velocity menjamin imbal hasil investasi lebih tinggi begitu kampanye pemasaran berjalan bulan depan.
  - _Rationale EN_: Delivering features that hurt conversion cannot guarantee ROI through marketing alone.
  - _Rationale ID_: Merilis fitur yang justru menurunkan konversi tidak menjamin ROI melalui promosi semata.
- [   ] `opt_2`: **EN:** Scrum Teams should set a mandatory quarterly velocity KPI to stabilize account conversion rates. | **ID:** Tim Scrum perlu menetapkan KPI velocity kuartalan wajib guna menstabilkan tingkat konversi akun.
  - _Rationale EN_: Making velocity a management target incentivizes point gaming without improving customer outcomes.
  - _Rationale ID_: Menjadikan velocity target manajerial mendorong manipulasi poin tanpa memperbaiki hasil pelanggan.
- [KEY] `opt_3`: **EN:** Output velocity never proves customer value; Product Backlog priorities need validation. | **ID:** Velocity tinggi belum membuktikan nilai pelanggan; prioritas backlog perlu divalidasi.
  - _Rationale EN_: Correct: Velocity tracks relative output estimates, whereas conversion reflects actual outcome and Current Value.
  - _Rationale ID_: Benar: Velocity hanya mencerminkan estimasi keluaran internal, sedangkan konversi menunjukkan hasil nyata bagi pelanggan.

- **Explanation (EN)**: In Scrum and EBM, velocity is an internal capacity planning aid for Developers—never a proxy for customer value or product success.
- **Explanation (ID)**: Dalam Scrum dan EBM, velocity adalah alat bantu perencanaan kapasitas internal Developer—bukan tolok ukur nilai pelanggan maupun keberhasilan produk.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0008 — empiricism | L2 (Apply / quantitative)

- **EN Stem**: Before pipeline automation, an e-commerce Product Owner observed average feature delivery took 4 days in refinement wait, 6 days in active Sprint build, and 10 days waiting in manual QA/CAB release queues. After automating checks and continuous deployment, wait queues fell to 2 days (refinement) and 1 day (release) while build remained 5 days. By what percentage did total Time to Market improve?
- **ID Stem**: Sebelum otomatisasi pipeline, Product Owner e-commerce mencatat rata-rata pengiriman fitur butuh 4 hari tunggu refinement, 6 hari pembangunan Sprint aktif, dan 10 hari antrean QA/CAB manual. Setelah otomatisasi uji dan deployment berkelanjutan, antrean turun menjadi 2 hari (refinement) dan 1 hari (rilis) sementara pembangunan 5 hari. Berapa persen perbaikan total Time to Market?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Key Value Areas — Time to Market Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 60% improvement, reducing total end-to-end Time to Market from 20 days down to 8 days. | **ID:** Perbaikan 60%, memangkas total Time to Market ujung-ke-ujung dari 20 hari menjadi 8 hari.
  - _Rationale EN_: Correct: (20 - 8) / 20 = 60% reduction across the full concept-to-production flow.
  - _Rationale ID_: Benar: (20 - 8) / 20 = 60% penurunan pada keseluruhan aliran konsep hingga produksi.
- [   ] `opt_1`: **EN:** 16.7% improvement, measuring only the active Sprint build drop from 6 days to 5 days. | **ID:** Perbaikan 16,7%, hanya menghitung penurunan waktu bangun Sprint aktif dari 6 hari ke 5 hari.
  - _Rationale EN_: Measuring only active coding ignores the largest T2M bottlenecks (refinement and release waiting queues).
  - _Rationale ID_: Mengukur pembangunan aktif saja mengabaikan antrean tunggu yang menjadi hambatan terbesar T2M.
- [   ] `opt_2`: **EN:** 40% improvement, comparing the 8-day final cycle directly against the 20-day baseline. | **ID:** Perbaikan 40%, membandingkan langsung siklus akhir 8 hari terhadap patokan awal 20 hari.
  - _Rationale EN_: 8 / 20 = 40% is the remaining duration ratio, whereas the improvement (reduction) is 100% - 40% = 60%.
  - _Rationale ID_: 8 / 20 = 40% adalah rasio durasi tersisa, sedangkan persentase perbaikannya adalah 60%.
- [   ] `opt_3`: **EN:** 90% improvement, measuring only the manual QA/CAB release queue drop from 10 days to 1 day. | **ID:** Perbaikan 90%, hanya menghitung penurunan antrean QA/CAB manual dari 10 hari menjadi 1 hari.
  - _Rationale EN_: T2M evaluates the entire value-delivery loop, not a single isolated handoff queue.
  - _Rationale ID_: T2M mengevaluasi keseluruhan siklus pengiriman nilai, bukan satu antrean terpisah saja.

- **Explanation (EN)**: EBM Time to Market spans the full path from idea to customer feedback. Cutting total lead time from 20 days to 8 days yields a 60% T2M improvement.
- **Explanation (ID)**: Time to Market EBM mencakup jalur utuh dari ide hingga umpan balik pelanggan. Memangkas total waktu tunggu dari 20 hari ke 8 hari menghasilkan perbaikan 60%.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0009 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: Stakeholders demand a 6-month machine-learning engine to personalize insurance quotes, assuming personalization will lift policy completion by 12%. How should the Product Owner apply EBM experimentation before committing full engineering investment?
- **ID Stem**: Pemangku kepentingan meminta mesin machine-learning 6 bulan untuk mempersonalisasi penawaran asuransi dengan asumsi konversi polis naik 12%. Bagaimana Product Owner menerapkan eksperimen EBM sebelum mengunci investasi penuh?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Empiricism & The Experiment Loop | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Build the full ML pipeline first and track conversion only after launch. | **ID:** Membangun pipeline ML penuh dulu dan memantau konversi setelah rilis.
  - _Rationale EN_: Delaying feedback until full build maximizes Unrealized Value risk and wastes investment if the hypothesis fails.
  - _Rationale ID_: Menunda umpan balik hingga akhir memperbesar risiko pemborosan jika asumsi awal meleset.
- [KEY] `opt_1`: **EN:** Test a lightweight concierge or rule-based slice first to measure real lift. | **ID:** Menguji irisan ringan berbasis aturan terlebih dahulu guna mengukur dampak nyata.
  - _Rationale EN_: Correct: EBM closes the loop via Hypothesis -> Experiment -> Inspect -> Adapt using minimal cost before scaling.
  - _Rationale ID_: Benar: EBM menerapkan siklus Hipotesis -> Eksperimen -> Inspeksi -> Adaptasi berbiaya minimal sebelum ekspansi.
- [   ] `opt_2`: **EN:** Lock all six months of ML model features into the Sprint Backlog so infrastructure tuning runs undisturbed. | **ID:** Mengunci seluruh fitur model ML enam bulan ke Sprint Backlog agar penyetelan infrastruktur berjalan tanpa gangguan.
  - _Rationale EN_: Sprint Backlog only covers one Sprint and locking 6 months upfront prevents empirical learning.
  - _Rationale ID_: Sprint Backlog hanya berlaku satu Sprint dan mengunci rencana enam bulan menutup ruang belajar empiris.
- [   ] `opt_3`: **EN:** Ask stakeholders to sign a benefit realization guarantee shifting conversion risk away from the Scrum Team. | **ID:** Meminta pemangku kepentingan menandatangani jaminan realisasi manfaat guna mengalihkan risiko konversi dari Tim Scrum.
  - _Rationale EN_: Written guarantees cannot validate customer behavior; empirical product experiments do.
  - _Rationale ID_: Jaminan tertulis tidak memvalidasi perilaku pelanggan; hanya eksperimen produk empiris yang dapat mengujinya.

- **Explanation (EN)**: EBM replaces speculative multi-month commitments with rapid hypothesis testing—building the smallest usable Increment that confirms or refutes expected value.
- **Explanation (ID)**: EBM menggantikan komitmen spekulatif berbulan-bulan dengan pengujian hipotesis cepat—membangun Increment terkecil yang memvalidasi nilai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0010 — empiricism | L2 (Apply / situational_judgment)

- **EN Stem**: A steering committee insists on an exact calendar date for delivering 140 unrefined Product Backlog items eight months from now. How should the Product Owner communicate a Scrum-aligned forecast?
- **ID Stem**: Komite pengarah menuntut tanggal kalender pasti untuk menyelesaikan 140 item Product Backlog yang belum dirinci delapan bulan mendatang. Bagaimana Product Owner menyampaikan prakiraan yang selaras dengan Scrum?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Product Backlog & Transparency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Have Developers size all 140 future items in hours before Sprint 1. | **ID:** Meminta Developer mengestimasi semua 140 item dalam jam sebelum Sprint 1.
  - _Rationale EN_: Upfront hourly decomposition of distant unrefined backlog items violates incremental emergence and wastes effort.
  - _Rationale ID_: Perincian jam kerja untuk item backlog jauh ke depan memboroskan tenaga dan bertentangan dengan sifat adaptif Scrum.
- [   ] `opt_1`: **EN:** Freeze the Product Backlog for eight months so historical delivery pace stays mathematically constant. | **ID:** Membekukan Product Backlog selama delapan bulan agar laju penyelesaian historis tetap konstan secara matematis.
  - _Rationale EN_: Freezing the Product Backlog prevents adapting to new insights and defeats empirical product ownership.
  - _Rationale ID_: Membekukan Product Backlog menghalangi adaptasi terhadap temuan baru dan melemahkan kepemilikan produk empiris.
- [KEY] `opt_2`: **EN:** Share a probabilistic date range from historical throughput, updated each Sprint. | **ID:** Memberi rentang tanggal probabilistik dari laju historis yang diperbarui tiap Sprint.
  - _Rationale EN_: Correct: Empirical forecasting relies on observed historical throughput/velocity and continuous Sprint-by-Sprint adaptation.
  - _Rationale ID_: Benar: Prakiraan empiris bertumpu pada laju pengiriman historis serta pembaruan berkala tiap Sprint.
- [   ] `opt_3`: **EN:** Divide 140 items by current headcount and commit to that exact Friday as a binding delivery baseline. | **ID:** Membagi 140 item dengan jumlah personel saat ini lalu menetapkan hari Jumat tersebut sebagai patokan mengikat.
  - _Rationale EN_: Dividing unrefined items by headcount creates false precision and ignores complexity and emerging discovery.
  - _Rationale ID_: Membagi item mentah dengan jumlah personel menciptakan ilusi kepastian dan mengabaikan ketidakpastian produk.

- **Explanation (EN)**: In Scrum, long-horizon forecasts are empirical probabilities updated every Sprint as actual Increments are completed and Product Backlog priorities evolve.
- **Explanation (ID)**: Dalam Scrum, prakiraan jangka panjang berupa probabilitas empiris yang diperbarui setiap Sprint seiring selesainya Increment nyata dan evolusi Product Backlog.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0011 — empiricism | L3 (Analyze / analytical)

- **EN Stem**: Telemetry in a B2B treasury portal reveals 65% of existing screens receive under 3% monthly active usage, yet maintaining those legacy screens consumes 35% of Developer bug-fix hours. Which action aligns best with EBM principles?
- **ID Stem**: Telemetri pada portal perbendaharaan B2B mengungkap 65% layar yang ada diakses kurang dari 3% pengguna aktif bulanan, namun perawatannya menyedot 35% jam perbaikan bug Developer. Langkah mana yang paling selaras dengan prinsip EBM?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Key Value Areas — Usage Index & Technical Debt | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Force popup onboarding tours until unused screen adoption hits 25%. | **ID:** Memasang panduan popup hingga adopsi layar sepi mencapai minimal 25%.
  - _Rationale EN_: Adding UI clutter around unwanted features compounds complexity instead of addressing root product value.
  - _Rationale ID_: Menambah panduan pada fitur yang tidak dibutuhkan hanya menambah kerumitan tanpa menyelesaikan masalah nilai.
- [   ] `opt_1`: **EN:** Exclude low-usage screens from automated test suites so Developers spend zero time on legacy bugs. | **ID:** Mengeluarkan layar berpemakaian rendah dari rangkaian uji otomatis agar Developer tidak menghabiskan waktu pada bug lama.
  - _Rationale EN_: Skipping tests on live production features undermines the Definition of Done and risks silent regressions.
  - _Rationale ID_: Melewatkan pengujian pada fitur yang masih aktif di produksi melanggar Definition of Done dan memicu risiko regresi.
- [   ] `opt_2`: **EN:** Assign two junior Developers permanently to legacy bug fixes so feature squads report higher Current Value. | **ID:** Menempatkan dua Developer junior secara permanen pada perbaikan bug lama agar skuad fitur mencatat Current Value lebih tinggi.
  - _Rationale EN_: Splitting maintenance away does not recover organizational Ability to Innovate or eliminate product bloat.
  - _Rationale ID_: Memisahkan tim perawatan tidak menghilangkan beban kompleksitas produk maupun memulihkan kapasitas inovasi keseluruhan.
- [KEY] `opt_3`: **EN:** Assess whether low-usage screens merit retirement to lift Ability to Innovate. | **ID:** Menilai penghentian layar sepi peminat guna memulihkan kapasitas Ability to Innovate.
  - _Rationale EN_: Correct: Retiring unused features frees A2I capacity from maintenance overhead and sharpens focus on high-CV capabilities.
  - _Rationale ID_: Benar: Memensiunkan fitur usang membebaskan kapasitas A2I dari beban perawatan serta menajamkan fokus pada fitur bernilai tinggi.

- **Explanation (EN)**: EBM emphasizes Usage Index to detect unused features. Removing low-value bloat reduces complexity and directly strengthens Ability to Innovate.
- **Explanation (ID)**: EBM menekankan Usage Index untuk mendeteksi fitur yang tak terpakai. Menghapus fitur bernilai rendah menekan kompleksitas dan memperkuat Ability to Innovate.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0012 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: Prior to launching a new digital lending product, a PMO manager asks the Product Owner to finalize and freeze every Product Backlog item for the next 12 months before Sprint 1 begins. Why does Scrum reject freezing the Product Backlog?
- **ID Stem**: Sebelum meluncurkan produk pinjaman digital baru, manajer PMO meminta Product Owner merampungkan dan membekukan seluruh item Product Backlog untuk 12 bulan ke depan sebelum Sprint 1 dimulai. Mengapa Scrum menolak pembekuan Product Backlog?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Product Backlog | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Product Backlogs evolve continuously as market insights and learning emerge. | **ID:** Product Backlog terus berevolusi mengikuti kondisi pasar dan temuan empiris.
  - _Rationale EN_: Correct: The Scrum Guide describes the Product Backlog as an emergent, ordered list that never stops evolving while the product exists.
  - _Rationale ID_: Benar: Scrum Guide menggambarkan Product Backlog sebagai daftar terurut yang bersifat emergen dan terus berkembang selama produk ada.
- [   ] `opt_1`: **EN:** Developers cannot size items past two Sprints without PMO templates. | **ID:** Developer tak bisa mengukur item melampaui dua Sprint tanpa templat PMO.
  - _Rationale EN_: Items further down remain coarse-grained intentionally, not due to missing PMO accounting templates.
  - _Rationale ID_: Item di urutan bawah memang sengaja dibuat garis besar, bukan karena ketiadaan templat akuntansi PMO.
- [   ] `opt_2`: **EN:** Scrum Masters are required to delete and recreate the Product Backlog at the start of every quarter. | **ID:** Scrum Master wajib menghapus lalu membuat ulang Product Backlog setiap awal kuartal.
  - _Rationale EN_: The Product Backlog is persistent and maintained by the Product Owner, never wiped quarterly.
  - _Rationale ID_: Product Backlog bersifat berkelanjutan dan dikelola Product Owner, tidak dihapus setiap kuartal.
- [   ] `opt_3`: **EN:** Freezing the backlog prevents the Product Owner from inviting external customers to Daily Scrums. | **ID:** Membekukan backlog menghalangi Product Owner mengundang pelanggan eksternal menghadiri Daily Scrum.
  - _Rationale EN_: Daily Scrum is exclusively for Developers; freezing the backlog is rejected because it blocks empirical adaptation.
  - _Rationale ID_: Daily Scrum khusus bagi Developer; penolakan pembekuan backlog disebabkan perlunya ruang adaptasi empiris.

- **Explanation (EN)**: Per The Scrum Guide (2020), as long as a product exists, its Product Backlog also exists as an emergent, living artifact shaped by ongoing learning.
- **Explanation (ID)**: Menurut The Scrum Guide (2020), selama produk masih ada, Product Backlog terus hidup dan berkembang mengikuti pengetahuan baru.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0013 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: A regional VP asks to join the Scrum Team’s Sprint Retrospective so he can push two urgent reporting features ahead of next Sprint’s planning. How should the Product Owner clarify the boundary between Scrum events?
- **ID Stem**: Seorang VP regional meminta ikut serta dalam Sprint Retrospective Tim Scrum agar dapat mendorong dua fitur pelaporan mendesak sebelum perencanaan Sprint berikutnya. Bagaimana Product Owner menjelaskan batas antaracara Scrum ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Review & Sprint Retrospective | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Have the VP email urgent items to Developers during Retrospective. | **ID:** Meminta VP mengirim surel tugas mendesak ke Developer saat Retrospective.
  - _Rationale EN_: Product Backlog requests go through the Product Owner, not directly to Developers during Retrospective.
  - _Rationale ID_: Permintaan Product Backlog harus melalui Product Owner, bukan langsung ke Developer saat Retrospective.
- [KEY] `opt_1`: **EN:** Handle feature priorities in Sprint Review while keeping Retrospective internal. | **ID:** Membahas prioritas di Sprint Review dan menjaga Retrospective tetap internal tim.
  - _Rationale EN_: Correct: Sprint Retrospective is for the Scrum Team to inspect how the last Sprint went regarding people, interactions, processes, tools, and DoD.
  - _Rationale ID_: Benar: Sprint Retrospective khusus bagi Tim Scrum untuk mengevaluasi efektivitas kerja internal, sedangkan prioritas produk dibahas di Sprint Review atau backlog.
- [   ] `opt_2`: **EN:** Invite the VP to the first half of Sprint Retrospective so feature ordering gets finalized alongside process actions. | **ID:** Mengundang VP pada paruh pertama Sprint Retrospective agar urutan fitur ditetapkan bersama rencana perbaikan proses.
  - _Rationale EN_: Mixing external stakeholders into Sprint Retrospective compromises psychological safety and blurs event purpose.
  - _Rationale ID_: Memasukkan pemangku kepentingan eksternal ke Sprint Retrospective merusak fokus dan keterbukaan tim.
- [   ] `opt_3`: **EN:** Convert Sprint Retrospective into a joint prioritization workshop whenever commercial deadlines shift. | **ID:** Mengubah Sprint Retrospective menjadi lokakarya prioritas bersama setiap kali tenggat komersial bergeser.
  - _Rationale EN_: Each Scrum event has a distinct purpose; replacing the Retrospective removes vital process and quality adaptation.
  - _Rationale ID_: Setiap acara Scrum memiliki tujuan spesifik; meniadakan Retrospective menghapus ruang adaptasi mutu dan proses tim.

- **Explanation (EN)**: Sprint Review aligns stakeholders and the Scrum Team around the Increment and Product Backlog; Sprint Retrospective belongs strictly to the Scrum Team to improve quality and effectiveness.
- **Explanation (ID)**: Sprint Review menyelaraskan pemangku kepentingan dan Tim Scrum atas Increment serta Product Backlog; Sprint Retrospective khusus milik Tim Scrum untuk memperbaiki mutu dan efektivitas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0014 — empiricism | L3 (Analyze / quantitative)

- **EN Stem**: In Q1, a fintech Scrum Team spent 1,200 engineering hours across all Sprints: 840 hours building new product capabilities, 240 hours fixing escaped defects, and 120 hours on manual release support. By Q2, total capacity stayed 1,200 hours, but escaped defects rose to 420 hours and manual support grew to 180 hours. How many percentage points did Innovation Rate drop from Q1 to Q2?
- **ID Stem**: Pada Q1, Tim Scrum fintech menggunakan 1.200 jam rekayasa: 840 jam membangun kapabilitas produk baru, 240 jam memperbaiki cacat produksi, dan 120 jam dukungan rilis manual. Pada Q2, total kapasitas tetap 1.200 jam, namun perbaikan cacat naik menjadi 420 jam dan dukungan manual menjadi 180 jam. Berapa poin persentase penurunan Innovation Rate dari Q1 ke Q2?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Key Value Areas — Ability to Innovate: Innovation Rate | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 28.6 percentage points, dividing the 240-hour drop by Q1 new-feature hours. | **ID:** 28,6 poin persentase, membagi turunnya 240 jam dengan jam fitur Q1.
  - _Rationale EN_: 28.6% is the relative percentage decrease of Q1 hours, whereas Innovation Rate drop is measured in percentage points of total capacity (70% - 50%).
  - _Rationale ID_: 28,6% adalah penurunan relatif terhadap jam Q1, bukan selisih poin persentase Innovation Rate atas total kapasitas.
- [   ] `opt_1`: **EN:** 5 percentage points, comparing Q2 support growth directly against Q1 defect baseline. | **ID:** 5 poin persentase, membandingkan kenaikan dukungan Q2 langsung terhadap basis cacat Q1.
  - _Rationale EN_: Innovation Rate compares new-value effort against total capacity, not support delta against prior defect hours.
  - _Rationale ID_: Innovation Rate membandingkan upaya nilai baru terhadap total kapasitas, bukan selisih dukungan terhadap cacat lama.
- [KEY] `opt_2`: **EN:** 20 percentage points, falling from a 70% Innovation Rate in Q1 down to 50% in Q2. | **ID:** 20 poin persentase, turun dari Innovation Rate 70% pada Q1 menjadi 50% pada Q2.
  - _Rationale EN_: Correct: Q1 is 840/1,200 = 70% and Q2 is (1,200-600)/1,200 = 50%, a 20-percentage-point decline in Ability to Innovate.
  - _Rationale ID_: Benar: Q1 sebesar 70% dan Q2 sebesar 50%, menunjukkan penurunan 20 poin persentase pada Ability to Innovate.
- [   ] `opt_3`: **EN:** 15 percentage points, counting only the 180-hour rise in escaped defects across 1,200 hours. | **ID:** 15 poin persentase, hanya menghitung kenaikan 180 jam cacat produksi terhadap 1.200 jam.
  - _Rationale EN_: Ignoring the 60-hour growth in manual release support understates the total drain on Innovation Rate.
  - _Rationale ID_: Mengabaikan kenaikan 60 jam dukungan rilis manual membuat penyusutan Innovation Rate terhitung terlalu rendah.

- **Explanation (EN)**: EBM’s Innovation Rate metric tracks the fraction of effort spent creating new value versus keeping the lights on. Rising defects and manual support cut Innovation Rate from 70% to 50% (-20 pp).
- **Explanation (ID)**: Metrik Innovation Rate EBM melacak porsi upaya penciptaan nilai baru dibanding beban operasional. Lonjakan cacat dan kerja manual menurunkan Innovation Rate dari 70% menjadi 50% (-20 poin).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0015 — empiricism | L4 (Evaluate / short_case)

- **EN Stem**: Halfway toward a Product Goal of launching instant peer-to-peer cross-border remittances across three corridors, a central bank regulation bans unverified retail transfers in two of those corridors. What should the Product Owner do with the Product Goal?
- **ID Stem**: Di tengah perjalanan menuju Product Goal peluncuran remitansi lintas negara instan di tiga koridor, regulasi bank sentral melarang transfer ritel tanpa verifikasi di dua koridor utama. Apa yang harus dilakukan Product Owner terhadap Product Goal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Commitment: Product Goal | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Finish all three corridors first and address compliance rules post-launch. | **ID:** Menyelesaikan ketiga koridor dulu lalu memenuhi regulasi pascarilis.
  - _Rationale EN_: Shipping illegal or unlaunchable capabilities wastes Sprint capacity and produces zero usable value.
  - _Rationale ID_: Membangun kapabilitas yang melanggar regulasi memboroskan kapasitas Sprint dan menghasilkan nol nilai guna.
- [   ] `opt_1`: **EN:** Maintain two active Product Goals simultaneously so Developers can switch corridors without re-ordering the backlog. | **ID:** Mempertahankan dua Product Goal aktif sekaligus agar Developer bebas berpindah koridor tanpa penataan ulang backlog.
  - _Rationale EN_: Scrum Teams must focus on one Product Goal at a time before taking on the next.
  - _Rationale ID_: Tim Scrum harus berfokus pada satu Product Goal dalam satu waktu sebelum beralih ke sasaran berikutnya.
- [   ] `opt_2`: **EN:** Delegate Product Goal revision to legal counsel while Developers choose replacement payment features autonomously. | **ID:** Menyerahkan revisi Product Goal kepada tim hukum sementara Developer memilih fitur pembayaran pengganti secara otonom.
  - _Rationale EN_: Developing and communicating the Product Goal is an explicit Product Owner accountability.
  - _Rationale ID_: Merumuskan dan mengomunikasikan Product Goal adalah akuntabilitas utama Product Owner.
- [KEY] `opt_3`: **EN:** Pivot or replace the Product Goal toward compliant corridors and adapt the backlog. | **ID:** Mengganti atau merevisi Product Goal ke koridor patuh lalu menata ulang backlog.
  - _Rationale EN_: Correct: The Product Owner ensures the Product Goal stays valuable and feasible, replacing or pivoting it when empirical constraints invalidate it.
  - _Rationale ID_: Benar: Product Owner menjaga agar Product Goal tetap bernilai dan layak, serta merevisinya ketika kendala empiris menggugurkan asumsi lama.

- **Explanation (EN)**: A Scrum Team pursues one Product Goal at a time, but empiricism demands adapting or replacing that Product Goal immediately when external reality invalidates its value.
- **Explanation (ID)**: Tim Scrum mengejar satu Product Goal pada satu waktu, namun empirisme menuntut adaptasi atau penggantian Product Goal segera ketika realitas eksternal mengubah nilainya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0016 — empiricism | L1 (Understand / conceptual)

- **EN Stem**: An online ticket platform completes a critical mobile QR check-in fix on Day 4 of a two-week Sprint, and the fix satisfies every criterion in the Definition of Done. Must the Product Owner wait until Sprint Review on Day 10 to release it?
- **ID Stem**: Sebuah platform tiket daring menuntaskan perbaikan kritis check-in QR seluler pada Hari ke-4 dari Sprint dua minggu, dan perbaikan tersebut memenuhi seluruh kriteria Definition of Done. Haruskah Product Owner menunggu hingga Sprint Review pada Hari ke-10 untuk merilisnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Increment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** No; multiple Done Increments can be delivered within a Sprint whenever ready. | **ID:** Tidak; beberapa Increment Done boleh dirilis di dalam satu Sprint saat siap.
  - _Rationale EN_: Correct: The Scrum Guide explicitly notes an Increment may be delivered to stakeholders prior to the end of the Sprint.
  - _Rationale ID_: Benar: Scrum Guide menegaskan bahwa Increment dapat dikirimkan kepada pemangku kepentingan atau pengguna sebelum Sprint berakhir.
- [   ] `opt_1`: **EN:** Yes; releasing early skips Sprint Review inspection and voids the Sprint. | **ID:** Ya; rilis lebih awal melewati inspeksi Sprint Review dan membatalkan Sprint.
  - _Rationale EN_: Sprint Review inspects the sum of Increments and progress; it is never a gate blocking earlier value delivery.
  - _Rationale ID_: Sprint Review meninjau keseluruhan kemajuan produk, bukan gerbang penghalang yang melarang rilis lebih awal.
- [   ] `opt_2`: **EN:** Yes; only hotfixes logged by the Scrum Master can bypass the end-of-Sprint release boundary. | **ID:** Ya; hanya perbaikan darurat yang dicatat Scrum Master yang boleh melewati batas rilis akhir Sprint.
  - _Rationale EN_: Any Done Product Backlog item is an Increment eligible for release whenever the Product Owner sees value.
  - _Rationale ID_: Setiap item yang memenuhi Definition of Done merupakan Increment sah yang siap dirilis kapan pun bernilai.
- [   ] `opt_3`: **EN:** No, provided the Scrum Team immediately ends the current Sprint early and holds an unscheduled Retrospective. | **ID:** Tidak, asalkan Tim Scrum segera mengakhiri Sprint berjalan lebih cepat dan menggelar Retrospective mendadak.
  - _Rationale EN_: Releasing an Increment mid-Sprint does not shorten or terminate the Sprint timebox.
  - _Rationale ID_: Merilis Increment di tengah Sprint tidak mengakhiri atau mengubah batas waktu Sprint.

- **Explanation (EN)**: Per The Scrum Guide (2020), an Increment is created whenever a PBI meets the Definition of Done, and multiple Increments may be delivered to users within a single Sprint.
- **Explanation (ID)**: Menurut The Scrum Guide (2020), Increment tercipta setiap kali item memenuhi Definition of Done, dan beberapa Increment dapat dirilis dalam satu Sprint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0017 — empiricism | L3 (Analyze / analytical)

- **EN Stem**: Internal executives praise a travel booking app’s redesigned luxury hotel filters during Sprint Review, yet post-booking customer satisfaction scores fall from 4.4 to 3.6 over two releases due to hidden fee surprises at checkout. Which signal should guide Product Backlog ordering?
- **ID Stem**: Eksekutif internal memuji desain ulang filter hotel mewah pada aplikasi pemesanan wisata saat Sprint Review, namun skor kepuasan pelanggan pascapemesanan turun dari 4,4 menjadi 3,6 selama dua rilis akibat biaya tersembunyi saat checkout. Sinyal mana yang harus memandu urutan Product Backlog?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Key Value Areas — Current Value: Customer Satisfaction | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Route checkout fee complaints to support SLAs outside the Product Backlog. | **ID:** Mengalihkan keluhan biaya ke SLA dukungan tanpa masuk Product Backlog.
  - _Rationale EN_: Product friction driving dissatisfaction belongs in the Product Backlog as a value-improvement opportunity.
  - _Rationale ID_: Hambatan produk yang menurunkan kepuasan pelanggan harus ditangani melalui Product Backlog.
- [KEY] `opt_1`: **EN:** Order the backlog around customer satisfaction telemetry and transparent fee fixes. | **ID:** Mengurutkan backlog berdasarkan telemetri kepuasan pelanggan dan kejelasan biaya.
  - _Rationale EN_: Correct: EBM measures Current Value through actual customer satisfaction and behavioral experience, not internal stakeholder opinion.
  - _Rationale ID_: Benar: EBM menilai Current Value melalui kepuasan dan pengalaman pelanggan nyata, bukan opini pemangku kepentingan internal.
- [   ] `opt_2`: **EN:** Expand luxury hotel filter tiers first because executive sponsorship drives internal budget approvals. | **ID:** Memperluas tingkat filter hotel mewah terlebih dahulu karena dukungan eksekutif menentukan persetujuan anggaran internal.
  - _Rationale EN_: Optimizing for internal vanity praise while customer satisfaction declines destroys real product value.
  - _Rationale ID_: Mengejar pujian internal sementara kepuasan pelanggan merosot akan merusak nilai produk jangka panjang.
- [   ] `opt_3`: **EN:** Pause post-booking satisfaction surveys for two Sprints until luxury filter adoption reaches steady state. | **ID:** Menghentikan sementara survei kepuasan pascapemesanan selama dua Sprint hingga adopsi filter mewah stabil.
  - _Rationale EN_: Suppressing telemetry hides empirical truth and impairs transparency.
  - _Rationale ID_: Menghilangkan pengukuran kepuasan menutupi fakta empiris dan merusak transparansi produk.

- **Explanation (EN)**: EBM Current Value anchors decisions on real customer outcomes—like post-purchase satisfaction and experience—rather than internal applause.
- **Explanation (ID)**: Current Value dalam EBM menambatkan keputusan pada hasil pelanggan nyata—seperti kepuasan dan pengalaman pascapembelian—bukan sekadar pujian internal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0018 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: Three regional business directors ask to share the Product Owner role as a voting committee so every region gets equal backlog priority on a shared ERP product. Why does The Scrum Guide specify one Product Owner instead of a committee?
- **ID Stem**: Tiga direktur bisnis regional meminta berbagi peran Product Owner sebagai komite pemungutan suara agar setiap wilayah mendapat prioritas backlog setara pada satu produk ERP bersama. Mengapa The Scrum Guide menetapkan satu Product Owner alih-alih sebuah komite?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Scrum software tools only allow assigning backlog permissions to a single licensed user account. | **ID:** Perangkat lunak Scrum hanya mengizinkan pemberian hak akses backlog kepada satu akun pengguna berlisensi.
  - _Rationale EN_: Tool licensing has nothing to do with Scrum’s accountability design.
  - _Rationale ID_: Batasan lisensi alat bantu bukan alasan konseptual desain akuntabilitas Scrum.
- [   ] `opt_1`: **EN:** Having one Product Owner eliminates the need to invite regional directors to Sprint Reviews. | **ID:** Memiliki satu Product Owner meniadakan kewajiban mengundang direktur regional ke dalam Sprint Review.
  - _Rationale EN_: Regional directors remain key stakeholders whose feedback is inspected at Sprint Review.
  - _Rationale ID_: Para direktur regional tetap menjadi pemangku kepentingan kunci yang masukannya ditinjau saat Sprint Review.
- [KEY] `opt_2`: **EN:** One accountable individual maintains unified product vision, clear ordering decisions, and rapid alignment. | **ID:** Satu individu yang akuntabel menjaga visi produk yang utuh, kejelasan urutan prioritas, dan keselarasan cepat.
  - _Rationale EN_: Correct: The Scrum Guide states the Product Owner is one person, not a committee, who may represent many stakeholders’ needs in the Product Backlog.
  - _Rationale ID_: Benar: Scrum Guide menegaskan Product Owner adalah satu orang, bukan komite, yang mewakili kebutuhan berbagai pihak ke dalam satu Product Backlog.
- [   ] `opt_3`: **EN:** Committees violate Scrum rules because Product Owners must personally write every user story acceptance test. | **ID:** Komite melanggar aturan Scrum karena Product Owner wajib menulis sendiri seluruh uji penerimaan cerita pengguna.
  - _Rationale EN_: The PO may delegate writing tasks to others; the single-person rule exists for clear, unified accountability.
  - _Rationale ID_: PO boleh mendelegasikan penulisan item; aturan satu orang bertujuan menjaga kejelasan akuntabilitas dan keputusan produk.

- **Explanation (EN)**: Per The Scrum Guide (2020), the Product Owner is one person—not a committee—ensuring unambiguous accountability for maximizing product value.
- **Explanation (ID)**: Menurut The Scrum Guide (2020), Product Owner adalah satu orang—bukan komite—guna menjamin akuntabilitas tunggal yang jelas dalam memaksimalkan nilai produk.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0019 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Managing a high-volume payments product, the Product Owner delegates drafting acceptance details and splitting backlog items to two senior business analysts and a tech lead. If poorly ordered items cause a missed market window, who holds ultimate accountability?
- **ID Stem**: Saat mengelola produk pembayaran bervolume tinggi, Product Owner mendelegasikan penyusunan rincian penerimaan dan pemecahan item backlog kepada dua analis bisnis senior serta seorang tech lead. Jika urutan item yang keliru membuat peluang pasar terlewat, siapa pemegang akuntabilitas akhir?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner Accountability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The senior business analysts hold primary accountability because they authored the written backlog items. | **ID:** Analis bisnis senior memegang akuntabilitas utama karena merekalah yang menulis rincian item backlog.
  - _Rationale EN_: Drafting items is a delegated task; accountability for maximizing value stays with the Product Owner.
  - _Rationale ID_: Menulis rincian item adalah tugas yang didelegasikan; akuntabilitas nilai tetap melekat pada Product Owner.
- [   ] `opt_1`: **EN:** Accountability splits equally among the Product Owner, Scrum Master, and business analysts. | **ID:** Akuntabilitas terbagi rata antara Product Owner, Scrum Master, dan para analis bisnis.
  - _Rationale EN_: Scrum avoids diffused accountability; Product Backlog effectiveness rests squarely with the Product Owner.
  - _Rationale ID_: Scrum menghindari akuntabilitas yang kabur; efektivitas Product Backlog tetap menjadi tanggung jawab Product Owner.
- [   ] `opt_2`: **EN:** The tech lead becomes accountable once technical dependency ordering is delegated during refinement. | **ID:** Tech lead menjadi pemegang akuntabilitas begitu pengurutan ketergantungan teknis didelegasikan saat refinement.
  - _Rationale EN_: Technical input informs ordering, while ultimate accountability for Product Backlog value stays with the Product Owner.
  - _Rationale ID_: Masukan teknis membantu pengurutan, tetapi akuntabilitas akhir atas nilai Product Backlog tetap pada Product Owner.
- [KEY] `opt_3`: **EN:** The Product Owner remains wholly accountable even when delegating backlog management work to others. | **ID:** Product Owner tetap memegang akuntabilitas penuh meskipun tugas pengelolaan backlog didelegasikan kepada pihak lain.
  - _Rationale EN_: Correct: The Scrum Guide explicitly specifies that regardless of delegation, the Product Owner remains accountable.
  - _Rationale ID_: Benar: Scrum Guide menegaskan bahwa terlepas dari pendelegasian tugas, Product Owner tetap memegang akuntabilitas penuh.

- **Explanation (EN)**: The Scrum Guide allows the Product Owner to delegate backlog tasks—such as writing or splitting items—to Developers or analysts, while retaining full accountability.
- **Explanation (ID)**: Scrum Guide memperbolehkan Product Owner mendelegasikan tugas operasional backlog kepada Developer atau analis, namun akuntabilitas penuh tidak dapat dialihkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0020 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: Developers complain that every Sprint jumps between unrelated customer requests with no coherent direction. How does introducing a clear Product Goal solve this issue according to The Scrum Guide?
- **ID Stem**: Para Developer mengeluhkan setiap Sprint melompat di antara permintaan pelanggan yang tidak saling terkait tanpa arah yang jelas. Bagaimana penerapan Product Goal yang jelas menyelesaikan masalah ini menurut The Scrum Guide?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Product Backlog & Product Goal | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Define one long-term target state guiding every Product Backlog item. | **ID:** Menetapkan satu sasaran jangka panjang pemandu seluruh item Product Backlog.
  - _Rationale EN_: Correct: The Product Goal is the commitment for the Product Backlog, describing a future product state to plan against.
  - _Rationale ID_: Benar: Product Goal adalah komitmen Product Backlog yang menggambarkan kondisi masa depan produk sebagai target perencanaan tim.
- [   ] `opt_1`: **EN:** It freezes a fixed three-year feature scope without permitting changes. | **ID:** Ia mengunci daftar fitur tetap tiga tahun tanpa mengizinkan perubahan.
  - _Rationale EN_: A Product Goal defines an outcome/future state, not a rigid multi-year feature specification.
  - _Rationale ID_: Product Goal menetapkan sasaran kondisi produk, bukan daftar fitur kaku berjangka multi-tahun.
- [   ] `opt_2`: **EN:** It replaces individual Sprint Goals whenever a product roadmap spans more than four Sprints. | **ID:** Ia menggantikan peran Sprint Goal setiap kali peta jalan produk berlangsung lebih dari empat Sprint.
  - _Rationale EN_: Sprint Goals remain mandatory commitments for every Sprint, stepping toward the larger Product Goal.
  - _Rationale ID_: Sprint Goal tetap menjadi komitmen wajib tiap Sprint yang mengarah bertahap menuju Product Goal.
- [   ] `opt_3`: **EN:** It assigns quarterly HR performance bonuses based on individual Developer story-point output. | **ID:** Ia mengaitkan bonus kinerja SDM kuartalan berdasarkan keluaran story point masing-masing Developer.
  - _Rationale EN_: Product Goal aligns the whole Scrum Team on product outcomes, never individual HR KPI bonuses.
  - _Rationale ID_: Product Goal menyatukan fokus Tim Scrum pada hasil produk, bukan perhitungan bonus SDM individu.

- **Explanation (EN)**: The Product Goal is the commitment attached to the Product Backlog. A Scrum Team focuses on one Product Goal at a time—fulfilling or abandoning it before starting the next.
- **Explanation (ID)**: Product Goal adalah komitmen bagi Product Backlog. Tim Scrum berfokus pada satu Product Goal pada satu waktu—menuntaskan atau meninggalkannya sebelum beralih ke target baru.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0021 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: On Day 6 of a two-week Sprint, the company acquires a rival vendor whose API immediately replaces the payment gateway integration the team is currently building, rendering the Sprint Goal obsolete. Who holds authority to cancel the Sprint?
- **ID Stem**: Pada Hari ke-6 dari Sprint dua minggu, perusahaan mengakuisisi vendor pesaing yang API-nya langsung menggantikan integrasi gerbang pembayaran yang sedang dibangun tim, sehingga Sprint Goal menjadi usang. Siapa yang berwenang membatalkan Sprint?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — The Sprint (Cancellation) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** No one can cancel an active Sprint once Sprint Planning ends; obsolete work must finish first. | **ID:** Tidak seorang pun dapat membatalkan Sprint aktif setelah Sprint Planning usai; pekerjaan usang wajib diselesaikan.
  - _Rationale EN_: Forcing completion of an obsolete Sprint Goal wastes scarce capacity; PO cancellation exists for this exact scenario.
  - _Rationale ID_: Memaksakan penyelesaian Sprint Goal yang sudah usang memboroskan kapasitas; pembatalan oleh PO memang dirancang untuk kondisi ini.
- [KEY] `opt_1`: **EN:** Only the Product Owner holds authority to cancel the Sprint when the Sprint Goal becomes obsolete. | **ID:** Hanya Product Owner yang berwenang membatalkan Sprint ketika Sprint Goal menjadi usang.
  - _Rationale EN_: Correct: The Scrum Guide grants Sprint cancellation authority solely to the Product Owner.
  - _Rationale ID_: Benar: Scrum Guide memberikan wewenang pembatalan Sprint secara eksklusif kepada Product Owner.
- [   ] `opt_2`: **EN:** The Scrum Master must cancel the Sprint immediately upon noticing external strategic changes. | **ID:** Scrum Master wajib segera membatalkan Sprint begitu melihat perubahan strategi eksternal perusahaan.
  - _Rationale EN_: A Scrum Master may advise, but lacks authority to cancel a Sprint.
  - _Rationale ID_: Scrum Master dapat memberi masukan, tetapi tidak berwenang membatalkan Sprint.
- [   ] `opt_3`: **EN:** Developers and the CTO must hold a majority vote before terminating any in-progress Sprint. | **ID:** Developer dan CTO harus melakukan pemungutan suara mayoritas sebelum menghentikan Sprint berjalan.
  - _Rationale EN_: Sprint cancellation is not a majority vote; it is a single-point Product Owner decision.
  - _Rationale ID_: Pembatalan Sprint bukan keputusan suara mayoritas, melainkan kewenangan tunggal Product Owner.

- **Explanation (EN)**: Per The Scrum Guide (2020), a Sprint could be cancelled if the Sprint Goal becomes obsolete—and only the Product Owner has the authority to cancel the Sprint.
- **Explanation (ID)**: Menurut The Scrum Guide (2020), Sprint dapat dibatalkan apabila Sprint Goal menjadi usang—dan hanya Product Owner yang berwenang membatalkannya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0022 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Midway through a Sprint, a key account director messages a Developer directly asking for an urgent custom export for a prospect demo tomorrow. How should the Product Owner and Scrum Team handle this demand?
- **ID Stem**: Di pertengahan Sprint, seorang direktur akun utama mengirim pesan langsung kepada Developer meminta ekspor data kustom mendesak untuk demo calon klien besok. Bagaimana Product Owner dan Tim Scrum menangani permintaan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner & The Sprint | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add the export directly to Sprint Backlog and extend the Sprint two days. | **ID:** Memasukkan ekspor ke Sprint Backlog dan menambah durasi Sprint dua hari.
  - _Rationale EN_: Sprints are fixed-length timeboxes and cannot be extended mid-flight for ad-hoc requests.
  - _Rationale ID_: Sprint memiliki batas waktu tetap dan tidak boleh diperpanjang demi permintaan mendadak.
- [   ] `opt_1`: **EN:** Instruct the Scrum Master to block all direct communication between account directors and Developers permanently. | **ID:** Meminta Scrum Master memblokir seluruh komunikasi langsung antara direktur akun dan Developer secara permanen.
  - _Rationale EN_: Collaboration is healthy, whereas bypassing Product Backlog ordering is the boundary that must be protected.
  - _Rationale ID_: Kolaborasi tetap penting; yang dijaga adalah tata cara perubahan cakupan melalui Product Owner, bukan isolasi komunikasi.
- [KEY] `opt_2`: **EN:** Route the request through the Product Owner to weigh against the Sprint Goal. | **ID:** Menyalurkan permintaan lewat Product Owner untuk ditimbang terhadap Sprint Goal.
  - _Rationale EN_: Correct: Stakeholders must respect the Product Owner’s decisions; changes that endanger the Sprint Goal are not injected mid-Sprint unilaterally.
  - _Rationale ID_: Benar: Pemangku kepentingan harus menghormati keputusan Product Owner; permintaan baru ditimbang lewat PO tanpa menyisipkan tugas sepihak.
- [   ] `opt_3`: **EN:** Allow the Developer to spend four quiet hours building the export off-board so metrics stay uninterrupted. | **ID:** Mengizinkan Developer menghabiskan empat jam diam-diam membangun ekspor di luar papan agar metrik tetap rapi.
  - _Rationale EN_: Shadow work destroys Sprint Backlog transparency and undermines team focus on the Sprint Goal.
  - _Rationale ID_: Pekerjaan tersembunyi merusak transparansi Sprint Backlog dan menggerogoti fokus pada Sprint Goal.

- **Explanation (EN)**: For Product Owners to succeed, the entire organization must respect their decisions. Direct task injection disrupts Sprint focus and bypasses transparent value trade-offs.
- **Explanation (ID)**: Keberhasilan Product Owner mensyaratkan organisasi menghormati keputusannya. Penyisipan tugas langsung mengganggu fokus Sprint dan mengabaikan pertimbangan nilai yang transparan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0023 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: Before Sprint Planning starts, a newly hired Product Owner creates a spreadsheet assigning specific Product Backlog items and individual implementation tasks to each Developer to hit 45 story points. Which boundary did the Product Owner violate?
- **ID Stem**: Sebelum Sprint Planning dimulai, seorang Product Owner baru menyusun lembar kerja yang menetapkan item Product Backlog dan tugas implementasi spesifik untuk tiap Developer agar mencapai 45 story point. Batas akuntabilitas mana yang dilanggar Product Owner tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Sprint Planning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Scrum Master must pre-assign Developer implementation tasks before Sprint Planning begins. | **ID:** Scrum Master yang seharusnya menetapkan pembagian tugas implementasi Developer sebelum Sprint Planning dimulai.
  - _Rationale EN_: Developers are self-managing; neither the PO nor the Scrum Master assigns engineering tasks.
  - _Rationale ID_: Developer bersifat swakelola; baik PO maupun Scrum Master tidak membagi tugas teknis per individu.
- [   ] `opt_1`: **EN:** Product Owners are barred from attending Sprint Planning after sharing the prioritized Product Backlog. | **ID:** Product Owner dilarang menghadiri Sprint Planning setelah membagikan daftar Product Backlog terurut.
  - _Rationale EN_: The Product Owner actively participates in Sprint Planning to clarify value, trade-offs, and the Sprint Goal.
  - _Rationale ID_: Product Owner wajib hadir aktif di Sprint Planning untuk menjelaskan nilai, opsi cakupan, dan merumuskan Sprint Goal.
- [   ] `opt_2`: **EN:** Story-point quotas must be ratified by finance directors rather than calculated by the Product Owner. | **ID:** Kuota story point wajib disahkan direktur keuangan, bukan dihitung oleh Product Owner.
  - _Rationale EN_: Finance does not ratify story-point quotas; Developers forecast capacity based on past performance and Definition of Done.
  - _Rationale ID_: Bagian keuangan tidak mengesahkan story point; Developer memperkirakan kapasitas berdasar kinerja historis mereka.
- [KEY] `opt_3`: **EN:** Developers alone decide Sprint capacity and how to build the Increment. | **ID:** Developer sendiri menentukan kapasitas Sprint serta cara membangun Increment.
  - _Rationale EN_: Correct: In Sprint Planning, the PO brings value priorities and collaborates on the Sprint Goal, while Developers select items and design the Sprint Backlog.
  - _Rationale ID_: Benar: Saat Sprint Planning, PO membawa prioritas nilai dan menyusun Sprint Goal bersama tim, sedangkan Developer memilih item dan merancang rencana eksekusi.

- **Explanation (EN)**: Sprint Planning relies on complementary accountabilities: the PO guides Why the Sprint is valuable (Topic 1), while Developers decide What can be Done (Topic 2) and How (Topic 3).
- **Explanation (ID)**: Sprint Planning bertumpu pada akuntabilitas saling melengkapi: PO memandu Mengapa Sprint bernilai (Topik 1), sementara Developer memutuskan Apa yang sanggup diselesaikan (Topik 2) dan Bagaimana caranya (Topik 3).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0024 — accountabilities | L1 (Remember / conceptual)

- **EN Stem**: During onboarding, a Product Owner asks which core activities constitute Product Backlog management in The Scrum Guide. Which statement accurately summarizes those accountabilities?
- **ID Stem**: Saat masa orientasi, seorang Product Owner menanyakan aktivitas inti apa saja yang membentuk pengelolaan Product Backlog menurut The Scrum Guide. Pernyataan mana yang merangkum akuntabilitas tersebut secara akurat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Set the Product Goal, create and order items, and ensure backlog transparency. | **ID:** Menetapkan Product Goal, menyusun serta mengurutkan item, dan menjaga transparansi.
  - _Rationale EN_: Correct: These match the exact four dimensions of Product Backlog management defined in The Scrum Guide.
  - _Rationale ID_: Benar: Keempat unsur tersebut sesuai dengan rincian pengelolaan Product Backlog dalam The Scrum Guide.
- [   ] `opt_1`: **EN:** Writing detailed technical designs, assigning daily engineering tickets, and approving Developer overtime. | **ID:** Menulis desain teknis rinci, membagi tiket rekayasa harian, serta menyetujui lembur Developer.
  - _Rationale EN_: Technical design and daily task management belong to Developers, while HR overtime is outside Scrum PO duties.
  - _Rationale ID_: Desain teknis dan pembagian tugas harian adalah ranah Developer, bukan akuntabilitas Product Owner.
- [   ] `opt_2`: **EN:** Facilitating Daily Scrums, tracking individual bug counts, and enforcing timebox discipline on retrospectives. | **ID:** Memfasilitasi Daily Scrum, melacak jumlah bug individu, dan menegakkan batas waktu retrospektif.
  - _Rationale EN_: Coaching event discipline is Scrum Master territory; Daily Scrum belongs to Developers.
  - _Rationale ID_: Pembinaan kedisiplinan acara merupakan peran Scrum Master, sedangkan Daily Scrum milik Developer.
- [   ] `opt_3`: **EN:** Obtaining sign-off from external auditors before reordering any Product Backlog item above position ten. | **ID:** Memperoleh persetujuan auditor eksternal sebelum mengubah urutan item Product Backlog di atas peringkat sepuluh.
  - _Rationale EN_: The Product Owner needs no external auditor sign-off to reorder the Product Backlog dynamically.
  - _Rationale ID_: Product Owner tidak memerlukan izin auditor eksternal untuk menyesuaikan urutan Product Backlog.

- **Explanation (EN)**: Effective Product Backlog management requires establishing a clear Product Goal, creating/communicating clear PBIs, ordering them for value, and ensuring full transparency.
- **Explanation (ID)**: Pengelolaan Product Backlog menuntut kejelasan Product Goal, perumusan serta komunikasi item backlog, pengurutan nilai, dan pemastian transparansi bagi seluruh tim.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0025 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Five Scrum Teams collaborate on a single unified mobile banking product, and regional managers suggest giving each team its own independent Product Owner and separate Product Backlog to accelerate local releases. What does The Scrum Guide require?
- **ID Stem**: Lima Tim Scrum berkolaborasi membangun satu produk perbankan seluler terpadu, lalu manajer regional mengusulkan agar setiap tim diberi Product Owner dan Product Backlog terpisah guna mempercepat rilis lokal. Apa ketentuan The Scrum Guide?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Scaling on One Product | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Split the mobile banking app into five distinct billing products so each team can maintain separate Goals. | **ID:** Memecah aplikasi perbankan seluler menjadi lima produk tagihan berbeda agar tiap tim memiliki Goal terpisah.
  - _Rationale EN_: Artificially splitting one cohesive customer product into five backlogs breaks end-to-end value coherence.
  - _Rationale ID_: Memecah satu produk terpadu secara artifisial menjadi lima backlog merusak keutuhan nilai bagi pengguna.
- [KEY] `opt_1`: **EN:** Keep one Product Owner, one Product Backlog, and one shared Product Goal across all five Scrum Teams. | **ID:** Mempertahankan satu Product Owner, satu Product Backlog, dan satu Product Goal bersama bagi kelima Tim Scrum.
  - _Rationale EN_: Correct: The Scrum Guide mandates that multiple Scrum Teams working on the same product share one Product Goal, one Product Backlog, and one Product Owner.
  - _Rationale ID_: Benar: Scrum Guide menegaskan bahwa beberapa Tim Scrum pada produk yang sama berbagi satu Product Goal, satu Product Backlog, dan satu Product Owner.
- [   ] `opt_2`: **EN:** Appoint five Product Owners who synchronize their separate backlogs once per month during an executive steering call. | **ID:** Menunjuk lima Product Owner yang menyelaraskan backlog terpisah mereka sebulan sekali dalam rapat pengarah eksekutif.
  - _Rationale EN_: Five separate backlogs and POs create competing priorities, integration silos, and fragmented product vision.
  - _Rationale ID_: Lima backlog dan PO terpisah memicu konflik prioritas, silo integrasi, serta visi produk yang terpecah.
- [   ] `opt_3`: **EN:** Designate one Chief Scrum Master to merge five independent team Increments into a release branch quarterly. | **ID:** Menunjuk satu Chief Scrum Master untuk menggabungkan lima Increment tim independen ke cabang rilis setiap kuartal.
  - _Rationale EN_: Scrum Masters do not integrate code or replace unified Product Ownership; teams integrate continuously.
  - _Rationale ID_: Scrum Master tidak menggantikan kepemilikan produk tunggal maupun menggabungkan kode secara kuartalan.

- **Explanation (EN)**: When multiple Scrum Teams deliver one product, one Product Owner and one Product Backlog prevent duplicated effort, conflicting trade-offs, and fragmented user experiences.
- **Explanation (ID)**: Ketika beberapa Tim Scrum mengerjakan satu produk, satu Product Owner dan satu Product Backlog mencegah tumpang tindih, konflik prioritas, dan pengalaman pengguna yang terpecah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0026 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: Overwhelmed by stakeholder disputes, a Product Owner asks the Scrum Master to take over backlog prioritization for the next two Sprints. How should the Scrum Master appropriately support the Product Owner?
- **ID Stem**: Kewalahan menghadapi silang pendapat pemangku kepentingan, seorang Product Owner meminta Scrum Master mengambil alih penentuan prioritas backlog selama dua Sprint ke depan. Bagaimana Scrum Master semestinya mendukung Product Owner?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Scrum Master Service to Product Owner | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Create an automated intake form that auto-ranks stakeholder tickets by submission timestamp without PO review. | **ID:** Membuat formulir otomatis yang mengurutkan tiket pemangku kepentingan berdasarkan waktu kirim tanpa tinjauan PO.
  - _Rationale EN_: First-in-first-out timestamp ranking abandons value-driven Product Backlog ordering.
  - _Rationale ID_: Pengurutan berdasar waktu kedatangan mengabaikan penilaian nilai bisnis dan risiko produk.
- [   ] `opt_1`: **EN:** Ask Developers to vote on backlog priorities during Daily Scrum so the Product Owner saves meeting hours. | **ID:** Meminta Developer melakukan pemungutan suara prioritas backlog saat Daily Scrum agar Product Owner hemat waktu rapat.
  - _Rationale EN_: Developers do not own Product Backlog ordering, and Daily Scrum is strictly for inspecting Sprint Goal progress.
  - _Rationale ID_: Developer tidak memegang wewenang pengurutan Product Backlog, dan Daily Scrum khusus untuk memantau progres Sprint Goal.
- [KEY] `opt_2`: **EN:** Coach the PO on empirical planning, backlog techniques, and alignment. | **ID:** Melatih PO dalam perencanaan empiris, teknik backlog, serta penyelarasan pihak.
  - _Rationale EN_: Correct: The Scrum Guide outlines how the Scrum Master serves the PO via coaching on Product Goal definition, backlog techniques, and stakeholder collaboration.
  - _Rationale ID_: Benar: Scrum Guide merinci dukungan Scrum Master kepada PO melalui pembinaan teknik backlog, perencanaan empiris, dan fasilitasi pemangku kepentingan.
- [   ] `opt_3`: **EN:** Assume interim Product Backlog ordering duties while the Product Owner resolves executive escalations. | **ID:** Mengambil alih sementara pengurutan Product Backlog selama Product Owner menangani eskalasi eksekutif.
  - _Rationale EN_: Taking over prioritization blurs accountabilities and strips the PO of decision ownership.
  - _Rationale ID_: Mengambil alih prioritas mengaburkan akuntabilitas dan melemahkan otoritas Product Owner.

- **Explanation (EN)**: The Scrum Master serves the Product Owner as a coach and facilitator—strengthening empirical planning and stakeholder alignment rather than acting as a proxy decision-maker.
- **Explanation (ID)**: Scrum Master mendampingi Product Owner sebagai pelatih dan fasilitator—memperkuat perencanaan empiris serta keselarasan pemangku kepentingan tanpa mengambil alih keputusan produk.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0027 — accountabilities | L1 (Understand / situational_judgment)

- **EN Stem**: At an insurance carrier, claims managers repeatedly override Product Backlog priorities by negotiating private side-agreements directly with engineering leads between Sprint Reviews. What organizational gap does this behavior expose?
- **ID Stem**: Di sebuah perusahaan asuransi, para manajer klaim berulang kali memintas prioritas Product Backlog dengan menyepakati pekerjaan sampingan secara privat bersama pimpinan teknik di sela-sela Sprint Review. Celah organisasi apa yang tampak dari perilaku ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Developers lack a dedicated project manager to enforce formal contract change orders. | **ID:** Developer kekurangan manajer proyek khusus untuk menegakkan perintah perubahan kontrak resmi.
  - _Rationale EN_: Scrum replaces side-deals with single-owner Product Backlog transparency, not extra project managers.
  - _Rationale ID_: Scrum mengatasi kesepakatan sampingan lewat transparansi Product Backlog tunggal, bukan menambah manajer proyek.
- [   ] `opt_1`: **EN:** Sprint Reviews are held too infrequently, forcing claims managers to write specifications directly. | **ID:** Sprint Review digelar terlalu jarang sehingga manajer klaim terpaksa menulis spesifikasi secara langsung.
  - _Rationale EN_: Even frequent Sprint Reviews fail if stakeholders bypass the single backlog prioritization authority.
  - _Rationale ID_: Frekuensi Sprint Review tidak menyelesaikan masalah jika pemangku kepentingan memintas otoritas prioritas tunggal.
- [   ] `opt_2`: **EN:** The Scrum Master failed to lock Jira editing permissions for engineering leads. | **ID:** Scrum Master gagal mengunci izin penyuntingan Jira bagi para pimpinan teknik.
  - _Rationale EN_: Tool permissions cannot fix an organizational culture that ignores Product Owner accountability.
  - _Rationale ID_: Penguncian hak akses aplikasi tidak memperbaiki budaya organisasi yang mengabaikan akuntabilitas Product Owner.
- [KEY] `opt_3`: **EN:** Management is failing to respect Product Owner authority over backlog order. | **ID:** Organisasi gagal menghormati wewenang Product Owner atas urutan Product Backlog.
  - _Rationale EN_: Correct: The Scrum Guide states that for Product Owners to succeed, the entire organization must respect their decisions, visible in Product Backlog ordering.
  - _Rationale ID_: Benar: Scrum Guide menegaskan agar Product Owner berhasil, seluruh organisasi wajib menghormati keputusannya yang tercermin pada isi dan urutan Product Backlog.

- **Explanation (EN)**: Without organizational respect for the Product Owner’s backlog decisions, competing side-channels fracture focus and erode value maximization.
- **Explanation (ID)**: Tanpa penghormatan organisasi atas keputusan Product Owner di Product Backlog, jalur pintas yang bersaing akan memecah fokus dan menurunkan nilai produk.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0028 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Noticing a Developer sub-task titled "Refactor legacy auth middleware" inside the active Sprint Backlog, the Product Owner deletes it mid-Sprint to speed up UI delivery without consulting the team. Why is this action inappropriate?
- **ID Stem**: Melihat subtugas Developer berjudul "Refactor middleware otentikasi lama" di dalam Sprint Backlog aktif, Product Owner langsung menghapusnya di tengah Sprint demi mempercepat tampilan UI tanpa berdiskusi. Mengapa tindakan ini keliru?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Sprint Backlog | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** The Sprint Backlog belongs to the Developers, who determine the plan needed to achieve the Sprint Goal. | **ID:** Sprint Backlog adalah milik Developer yang menentukan rencana teknis guna mencapai Sprint Goal.
  - _Rationale EN_: Correct: Only Developers own and update the Sprint Backlog plan; the PO collaborates on Product Backlog scope trade-offs instead.
  - _Rationale ID_: Benar: Sprint Backlog dimiliki dan dikelola oleh Developer; Product Owner berkolaborasi pada cakupan nilai tanpa menghapus tugas teknis sepihak.
- [   ] `opt_1`: **EN:** Refactoring tasks must remain hidden in a personal Developer branch rather than on any Scrum board. | **ID:** Tugas refactoring harus disembunyikan pada cabang kode pribadi Developer agar tidak tampil di papan Scrum.
  - _Rationale EN_: Transparency requires technical work needed for the Sprint Goal and DoD to remain visible on the Sprint Backlog.
  - _Rationale ID_: Transparansi menuntut seluruh pekerjaan menuju Sprint Goal dan DoD terlihat jelas di Sprint Backlog.
- [   ] `opt_2`: **EN:** Only the Scrum Master has permission to delete technical sub-tasks after Sprint Planning concludes. | **ID:** Hanya Scrum Master yang memiliki izin menghapus subtugas teknis setelah Sprint Planning ditutup.
  - _Rationale EN_: Developers—not the Scrum Master—manage the Sprint Backlog throughout the Sprint.
  - _Rationale ID_: Pengelolaan Sprint Backlog sepanjang Sprint berada di tangan Developer, bukan Scrum Master.
- [   ] `opt_3`: **EN:** Deleting refactoring work violates Product Goal transparency because auth middleware is a stakeholder artifact. | **ID:** Menghapus refactoring melanggar transparansi Product Goal karena middleware otentikasi adalah artefak pemangku kepentingan.
  - _Rationale EN_: Middleware is technical architecture, not a Scrum artifact; the violation is interfering with Developer ownership of the Sprint Backlog.
  - _Rationale ID_: Middleware adalah komponen arsitektur, bukan artefak Scrum; pelanggarannya adalah mencampuri kepemilikan Sprint Backlog Developer.

- **Explanation (EN)**: Per The Scrum Guide (2020), the Sprint Backlog is a real-time plan by and for the Developers. If the PO sees unnecessary work, they negotiate scope collaboratively with Developers.
- **Explanation (ID)**: Menurut The Scrum Guide (2020), Sprint Backlog merupakan rencana oleh dan untuk Developer. Jika PO merasa ada cakupan berlebih, ia berdiskusi bersama Developer alih-alih menghapus tugas sepihak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0029 — accountabilities | L1 (Understand / conceptual)

- **EN Stem**: Every morning at 9:00 AM, a Product Owner uses the 15-minute Daily Scrum to grill each Developer on percentage completion and introduce newly requested UX tweaks. What rule from The Scrum Guide does this break?
- **ID Stem**: Setiap pagi pukul 09.00, seorang Product Owner memakai Daily Scrum 15 menit untuk menanyai persentase penyelesaian tiap Developer sekaligus menyisipkan penyesuaian UX baru. Aturan The Scrum Guide mana yang dilanggar?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — Daily Scrum | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** UX tweaks may only be raised by Developers during Sprint Retrospective after QA sign-off. | **ID:** Penyesuaian UX hanya boleh diajukan Developer saat Sprint Retrospective setelah mendapat persetujuan QA.
  - _Rationale EN_: Product scope clarifications can happen anytime between PO and Developers outside Daily Scrum.
  - _Rationale ID_: Klarifikasi cakupan produk dapat dilakukan di luar Daily Scrum melalui kolaborasi PO dan Developer.
- [KEY] `opt_1`: **EN:** Daily Scrum belongs strictly to Developers for inspecting Sprint Goal progress. | **ID:** Daily Scrum khusus milik Developer guna memantau progres menuju Sprint Goal.
  - _Rationale EN_: Correct: PO and SM only participate as Developers if actively working on Sprint Backlog items; Daily Scrum is not a PO status check.
  - _Rationale ID_: Benar: Daily Scrum adalah acara milik Developer; PO tidak memakainya sebagai sesi laporan status atau penyisipan cakupan baru.
- [   ] `opt_2`: **EN:** Daily Scrum must run for 30 minutes whenever a Product Owner introduces UX scope revisions. | **ID:** Daily Scrum wajib berlangsung 30 menit setiap kali Product Owner memperkenalkan revisi cakupan UX.
  - _Rationale EN_: Daily Scrum is strictly timeboxed to 15 minutes and is never a scope-change meeting.
  - _Rationale ID_: Daily Scrum dibatasi ketat 15 menit dan tidak pernah berfungsi sebagai forum perubahan cakupan.
- [   ] `opt_3`: **EN:** Only the Scrum Master may ask percentage-completion questions during the Daily Scrum. | **ID:** Hanya Scrum Master yang boleh menanyakan persentase penyelesaian pekerjaan saat Daily Scrum berlangsung.
  - _Rationale EN_: Daily Scrum is not a status interrogation by the Scrum Master either; Developers inspect and adapt collaboratively.
  - _Rationale ID_: Daily Scrum bukan sesi interogasi status oleh Scrum Master; Developer saling berkoordinasi secara swakelola.

- **Explanation (EN)**: Per The Scrum Guide (2020), the Daily Scrum is for the Developers of the Scrum Team. The PO participates as a Developer only when actively executing Sprint Backlog items.
- **Explanation (ID)**: Menurut The Scrum Guide (2020), Daily Scrum ditujukan bagi Developer dalam Tim Scrum. PO hanya berperan serta jika turut mengerjakan item Sprint Backlog.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0030 — accountabilities | L1 (Understand / analytical)

- **EN Stem**: Before a fintech trade show, the Product Owner instructs the Scrum Team to drop mandatory OWASP security scanning from their Definition of Done—even though corporate infosec policy mandates it for all payment releases. Can the Product Owner waive this requirement?
- **ID Stem**: Menjelang pameran dagang fintech, Product Owner memerintahkan Tim Scrum menghapus pemindaian keamanan OWASP wajib dari Definition of Done—padahal kebijakan keamanan informasi korporat mewajibkannya untuk seluruh rilis pembayaran. Bolehkah Product Owner menghapus syarat tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Commitment: Definition of Done | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Yes, provided the Scrum Master logs a risk acceptance memo in the Sprint Retrospective notes. | **ID:** Ya, asalkan Scrum Master mencatat memo penerimaan risiko di dalam notulen Sprint Retrospective.
  - _Rationale EN_: A retrospective note does not authorize violating mandatory organizational Definition of Done standards.
  - _Rationale ID_: Catatan retrospektif tidak melegalkan pelanggaran terhadap standar wajib Definition of Done organisasi.
- [   ] `opt_1`: **EN:** No, unless Developers vote unanimously to classify OWASP scanning as post-launch technical debt. | **ID:** Tidak, kecuali Developer sepakat bulat menggolongkan pemindaian OWASP sebagai utang teknis pascarilis.
  - _Rationale EN_: Even unanimous team votes cannot drop an organizational minimum standard.
  - _Rationale ID_: Kesepakatan tim sekalipun tidak boleh menurunkan batas minimum yang ditetapkan organisasi.
- [KEY] `opt_2`: **EN:** No; organizational Definition of Done standards act as an unbreakable floor. | **ID:** Tidak; standar Definition of Done organisasi merupakan batas minimum wajib.
  - _Rationale EN_: Correct: The Scrum Guide states that if the DoD is an organizational standard, all Scrum Teams must follow it as a minimum.
  - _Rationale ID_: Benar: Scrum Guide menetapkan bahwa bila DoD menjadi standar organisasi, seluruh Tim Scrum wajib mematuhinya sebagai batas minimal.
- [   ] `opt_3`: **EN:** Yes, because the Product Owner holds final authority over release quality criteria for commercial demos. | **ID:** Ya, karena Product Owner memegang wewenang akhir atas kriteria mutu rilis untuk kebutuhan demo komersial.
  - _Rationale EN_: The Product Owner cannot override organizational DoD standards or unilaterally lower Increment quality.
  - _Rationale ID_: Product Owner tidak berwenang melanggar standar mutu organisasi ataupun menurunkan kualitas Increment secara sepihak.

- **Explanation (EN)**: When the Definition of Done is an organizational standard, all Scrum Teams follow it as a floor (and may add stricter rules). Neither the PO nor the team can dilute it.
- **Explanation (ID)**: Bila Definition of Done merupakan standar organisasi, seluruh Tim Scrum wajib menaatinya sebagai batas minimal. Baik PO maupun tim tidak boleh menguranginya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0031 — accountabilities | L4 (Evaluate / short_case)

- **EN Stem**: A designated Product Owner at an enterprise telecom must wait 10 business days for a VP committee to approve any Product Backlog reordering or scope trade-off above two days of effort. What core Scrum dysfunction does this setup create?
- **ID Stem**: Seorang Product Owner di perusahaan telekomunikasi besar harus menunggu 10 hari kerja demi persetujuan komite VP untuk setiap perubahan urutan Product Backlog atau penyesuaian cakupan di atas dua hari kerja. Disfungsi inti Scrum apa yang muncul dari pola ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Team — Product Owner | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The Scrum Master must escalate directly to the telecom board to replace the Developers with faster vendors. | **ID:** Scrum Master harus langsung melapor ke direksi telekomunikasi untuk mengganti Developer dengan vendor lebih cepat.
  - _Rationale EN_: The bottleneck is governance decision authority around the PO, not Developer coding speed.
  - _Rationale ID_: Hambatannya berada pada ketiadaan wewenang keputusan Product Owner, bukan kecepatan kerja Developer.
- [   ] `opt_1`: **EN:** Adding a second proxy Product Owner inside each regional office will halve the 10-day approval queue. | **ID:** Menambah Product Owner perantara kedua di setiap kantor cabang akan memangkas separuh antrean persetujuan 10 hari.
  - _Rationale EN_: Adding more proxy POs fragments product ownership further and worsens alignment delays.
  - _Rationale ID_: Menambah perantara justru memecah kepemilikan produk dan memperpanjang antrean koordinasi.
- [   ] `opt_2`: **EN:** Developers should lock four-week Sprints so 10-day VP committee waits fit cleanly inside Sprint Review. | **ID:** Developer sebaiknya memakai Sprint empat minggu agar waktu tunggu komite VP 10 hari muat di sela Sprint Review.
  - _Rationale EN_: Lengthening Sprints hides slow governance instead of empowering the Product Owner to make timely value decisions.
  - _Rationale ID_: Memperpanjang Sprint hanya menyembunyikan lambatnya tata kelola tanpa memberdayakan wewenang keputusan Product Owner.
- [KEY] `opt_3`: **EN:** A powerless proxy Product Owner causes severe decision latency and prevents empirical value optimization. | **ID:** Product Owner perantara tanpa wewenang memicu keterlambatan keputusan berat dan menghambat optimalisasi nilai empiris.
  - _Rationale EN_: Correct: Effective POs have empowered decision authority; proxy setups stall T2M and undermine accountability.
  - _Rationale ID_: Benar: Product Owner efektif membutuhkan wewenang nyata; peran perantara memperlambat T2M dan melemahkan akuntabilitas.

- **Explanation (EN)**: Scrum requires an empowered Product Owner whose ordering and value decisions are respected immediately—not a messenger waiting weeks for committee sign-off.
- **Explanation (ID)**: Scrum menuntut Product Owner yang berdaya dan dihormati keputusannya secara langsung—bukan sekadar perantara yang menunggu persetujuan komite berminggu-minggu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0032 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: Developers warn that tightly coupled billing modules are slowing every release and propose maintaining a separate hidden technical backlog where they pull refactoring work quietly every Sprint. How should the Product Owner address this proposal?
- **ID Stem**: Para Developer memperingatkan bahwa modul penagihan yang saling terikat memperlambat tiap rilis lalu mengusulkan backlog teknis terpisah yang tidak terlihat agar mereka dapat menarik tugas refactoring diam-diam setiap Sprint. Bagaimana Product Owner menyikapi usulan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Product Backlog & Transparency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Keep technical debt visible inside one Product Backlog ordered by value and risk. | **ID:** Menjaga utang teknis terlihat di satu Product Backlog berdasar nilai dan risiko.
  - _Rationale EN_: Correct: One transparent Product Backlog ensures trade-offs between new features and long-term sustainability (T2M/A2I) are explicit.
  - _Rationale ID_: Benar: Satu Product Backlog yang transparan membuat pertimbangan antara fitur baru dan kesehatan sistem menjadi terbuka.
- [   ] `opt_1`: **EN:** Approve the hidden technical backlog provided total refactoring remains under 10% of Sprint capacity. | **ID:** Menyetujui backlog teknis terpisah asalkan total refactoring tetap di bawah 10% kapasitas Sprint.
  - _Rationale EN_: Hidden work breaks artifact transparency and creates competing queues outside Product Backlog ordering.
  - _Rationale ID_: Pekerjaan tersembunyi merusak transparansi artefak dan menciptakan antrean ganda di luar kendali Product Backlog.
- [   ] `opt_2`: **EN:** Reject all refactoring items until revenue features under the current Product Goal finish completely. | **ID:** Menolak seluruh item refactoring hingga fitur pendapatan di bawah Product Goal saat ini tuntas seluruhnya.
  - _Rationale EN_: Ignoring architectural decay accelerates defect growth and crushes Ability to Innovate.
  - _Rationale ID_: Mengabaikan kerusakan arsitektur mempercepat lonjakan cacat dan melumpuhkan Ability to Innovate.
- [   ] `opt_3`: **EN:** Delegate billing refactoring decisions to an enterprise architecture board running outside the Scrum Team. | **ID:** Mendelegasikan keputusan refactoring penagihan kepada dewan arsitektur perusahaan yang bekerja di luar Tim Scrum.
  - _Rationale EN_: Scrum Teams are cross-functional and self-managing; external boards slow feedback and dilute ownership.
  - _Rationale ID_: Tim Scrum bersifat lintas fungsi dan swakelola; dewan eksternal memperlambat umpan balik dan memecah tanggung jawab.

- **Explanation (EN)**: One Product Backlog is the single source of truth for everything needed to improve the product. Making technical debt visible allows the PO and Developers to balance short-term features against A2I.
- **Explanation (ID)**: Satu Product Backlog merupakan sumber tunggal seluruh pekerjaan produk. Memvisualkan utang teknis memungkinkan PO dan Developer menyeimbangkan fitur jangka pendek dan A2I.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0033 — accountabilities | L2 (Apply / situational_judgment)

- **EN Stem**: On Day 5 of a Sprint, a critical tax-rounding defect hits production. Fixing it requires two days of Developer effort, threatening lower-priority items in the Sprint Backlog. How should the Product Owner respond?
- **ID Stem**: Pada Hari ke-5 Sprint, cacat pembulatan pajak kritis terjadi di produksi. Perbaikannya menyita dua hari kerja Developer sehingga mengancam item berprioritas lebih rendah di Sprint Backlog. Bagaimana Product Owner merespons?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Events — The Sprint (Scope Renegotiation) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Defer the critical production tax defect to the next Sprint because the current Sprint Backlog is locked. | **ID:** Menunda perbaikan cacat pajak kritis ke Sprint berikutnya karena Sprint Backlog berjalan tidak boleh berubah.
  - _Rationale EN_: Leaving a critical production tax defect unfixed destroys Current Value and compliance; scope can be renegotiated.
  - _Rationale ID_: Membiarkan cacat pajak kritis di produksi merusak Current Value dan kepatuhan; cakupan Sprint dapat dinegosiasikan ulang.
- [KEY] `opt_1`: **EN:** Renegotiate Sprint scope with Developers to absorb the fix while keeping the Sprint Goal. | **ID:** Menegosiasikan ulang cakupan Sprint bersama Developer tanpa merusak Sprint Goal.
  - _Rationale EN_: Correct: The Scrum Guide states Sprint Backlog scope may be clarified and renegotiated with the PO as new needs emerge, while quality does not decrease.
  - _Rationale ID_: Benar: Scrum Guide membolehkan negosiasi ulang cakupan antara PO dan Developer saat muncul kebutuhan baru, tanpa mengorbankan mutu maupun Sprint Goal.
- [   ] `opt_2`: **EN:** Mandate overtime for the entire Scrum Team so both the production fix and every planned Sprint item finish. | **ID:** Mewajibkan lembur bagi seluruh Tim Scrum agar perbaikan produksi maupun seluruh item Sprint tetap selesai tepat waktu.
  - _Rationale EN_: Forced overtime is unsustainable and ignores empirical scope renegotiation.
  - _Rationale ID_: Lembur paksa tidak berkelanjutan dan mengabaikan mekanisme negosiasi cakupan yang sehat.
- [   ] `opt_3`: **EN:** Cancel the Sprint immediately even though the active Sprint Goal remains valuable and achievable. | **ID:** Segera membatalkan Sprint meskipun Sprint Goal yang sedang berjalan masih bernilai dan tetap dapat dicapai.
  - _Rationale EN_: Sprints are cancelled only when the Sprint Goal itself becomes obsolete—not for normal capacity trade-offs.
  - _Rationale ID_: Pembatalan Sprint hanya dilakukan jika Sprint Goal menjadi usang, bukan karena penyesuaian kapasitas harian.

- **Explanation (EN)**: During the Sprint, scope may be clarified and renegotiated with the Product Owner as more is learned, preserving the Sprint Goal and never lowering quality.
- **Explanation (ID)**: Selama Sprint berlangsung, cakupan dapat diklarifikasi dan dinegosiasikan ulang bersama Product Owner seiring munculnya informasi baru, tanpa menurunkan kualitas.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0034 — accountabilities | L4 (Evaluate / situational_judgment)

- **EN Stem**: Mid-Sprint, two Developers fall ill and remaining capacity drops by 25%. The team realizes it can still fulfill the Sprint Goal of enabling self-service password resets, provided two peripheral admin-log stories are deferred. What should the Product Owner advise?
- **ID Stem**: Di tengah Sprint, dua Developer sakit sehingga kapasitas tersisa turun 25%. Tim menyadari Sprint Goal mengaktifkan reset sandi mandiri tetap tercapai asalkan dua cerita log admin pendukung ditunda. Apa arahan tepat dari Product Owner?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Commitment: Sprint Goal | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Rewrite the Sprint Goal mid-Sprint to reflect only whichever log stories happen to be easiest to code. | **ID:** Menulis ulang Sprint Goal di tengah Sprint agar hanya mencerminkan cerita log yang paling mudah dikodekan.
  - _Rationale EN_: The Sprint Goal is a fixed commitment guiding the Sprint; peripheral items flex around it, not the reverse.
  - _Rationale ID_: Sprint Goal adalah komitmen pemandu Sprint; cakupan item yang disesuaikan, bukan mengganti arah Sprint Goal.
- [   ] `opt_1`: **EN:** Extend the Sprint duration by three working days until the two ill Developers recover and finish everything. | **ID:** Memperpanjang durasi Sprint tiga hari kerja hingga kedua Developer pulih dan menyelesaikan seluruh item.
  - _Rationale EN_: Sprints are fixed-length events; extending a Sprint violates Scrum cadence and predictability.
  - _Rationale ID_: Sprint berdurasi tetap dan tidak boleh diperpanjang ketika terjadi kendala kapasitas.
- [KEY] `opt_2`: **EN:** Return the two peripheral log stories so the core Sprint Goal succeeds cleanly. | **ID:** Mengembalikan dua cerita log pendukung agar Sprint Goal inti tercapai tuntas.
  - _Rationale EN_: Correct: Protecting the Sprint Goal by flexing non-essential Sprint Backlog items preserves focus and Increment quality.
  - _Rationale ID_: Benar: Menjaga Sprint Goal dengan melenturkan item non-inti di Sprint Backlog mempertahankan fokus dan mutu Increment.
- [   ] `opt_3`: **EN:** Keep all items in scope and skip automated integration tests so velocity matches the original Sprint forecast. | **ID:** Mempertahankan seluruh item dan melewatkan uji integrasi otomatis agar velocity menyamai perkiraan awal Sprint.
  - _Rationale EN_: Quality does not decrease; sacrificing the Definition of Done leaves zero Done Increments.
  - _Rationale ID_: Kualitas tidak boleh dikorbankan; mengabaikan Definition of Done membuat hasil kerja tidak layak pakai.

- **Explanation (EN)**: The Sprint Goal gives the Scrum Team flexibility regarding the exact functionality implemented during the Sprint. Renegotiating peripheral items keeps the Increment Done and valuable.
- **Explanation (ID)**: Sprint Goal memberi fleksibilitas cakupan fungsional bagi Tim Scrum. Menunda item pendukung menjaga Increment tetap selesai sempurna dan bernilai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0035 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: Four high-priority items sit near the top of a SaaS Product Backlog: a minor logo tweak requested first, an architectural single-sign-on enabler blocking enterprise deals, a compliance audit export due next month, and a low-impact admin filter. How should the Product Owner order the backlog?
- **ID Stem**: Empat item berada di dekat puncak Product Backlog sebuah SaaS: penyesuaian logo kecil yang diminta paling awal, enabler single-sign-on yang menahan kesepakatan korporat, ekspor audit kepatuhan jatuh tempo bulan depan, dan filter admin berdampak kecil. Bagaimana Product Owner mengurutkan backlog?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Product Backlog | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep the minor logo tweak first because strict first-in-first-out order feels fairest to requestors. | **ID:** Mempertahankan penyesuaian logo di urutan pertama karena urutan masuk paling awal terasa paling adil bagi pemohon.
  - _Rationale EN_: FIFO ordering ignores economic value, compliance risk, and commercial urgency.
  - _Rationale ID_: Urutan berdasar waktu permintaan mengabaikan nilai ekonomi, risiko kepatuhan, dan urgensi pasar.
- [   ] `opt_1`: **EN:** Order the low-impact admin filter first so the team banks quick story points before tackling SSO. | **ID:** Mendahulukan filter admin berisiko rendah agar tim mengumpulkan story point cepat sebelum menyentuh SSO.
  - _Rationale EN_: Chasing easy points delays high-value enterprise revenue and compliance readiness.
  - _Rationale ID_: Mengejar poin mudah menunda pendapatan korporat bernilai tinggi serta kesiapan kepatuhan.
- [   ] `opt_2`: **EN:** Bundle all four items into one large epic and delay ordering until Developers size every sub-task. | **ID:** Menggabungkan keempat item menjadi satu epik besar dan menunda pengurutan hingga Developer mengukur tiap subtugas.
  - _Rationale EN_: Bundling unrelated items hides priority differences and violates Product Backlog refinement.
  - _Rationale ID_: Menyatukan item berbeda nilai ke satu paket besar mengaburkan prioritas dan menghambat refinement.
- [KEY] `opt_3`: **EN:** Place the SSO enabler and compliance export at the top based on unlocked value, risk, and deadline impact. | **ID:** Menempatkan enabler SSO dan ekspor kepatuhan di puncak berdasarkan nilai bisnis, mitigasi risiko, dan tenggat waktu.
  - _Rationale EN_: Correct: Ordering balances value unlocked, risk/compliance urgency, and dependency impact rather than arrival timestamp.
  - _Rationale ID_: Benar: Pengurutan mempertimbangkan besarnya nilai, urgensi risiko/kepatuhan, serta dampak ketergantungan—bukan urutan kedatangan.

- **Explanation (EN)**: Product Backlog ordering is a value-maximization judgment combining customer/business value, risk reduction, dependencies, and time criticality.
- **Explanation (ID)**: Pengurutan Product Backlog merupakan pertimbangan optimalisasi nilai yang memadukan dampak bisnis, mitigasi risiko, ketergantungan, dan urgensi waktu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0036 — value_delivery | L3 (Analyze / quantitative)

- **EN Stem**: A Product Owner can sequence three independent Product Backlog items sequentially on a single Scrum Team: Item Alpha has a weekly Cost of Delay (CoD) of $18,000 and takes 2 weeks; Item Beta has a weekly CoD of $24,000 and takes 4 weeks; Item Gamma has a weekly CoD of $15,000 and takes 1 week. Which item yields the highest CoD-per-week-of-effort ratio and should be built first?
- **ID Stem**: Seorang Product Owner dapat mengurutkan tiga item Product Backlog independen secara berurutan pada satu Tim Scrum: Item Alpha memiliki Cost of Delay (CoD) $18.000/minggu dengan durasi 2 minggu; Item Beta memiliki CoD $24.000/minggu dengan durasi 4 minggu; Item Gamma memiliki CoD $15.000/minggu dengan durasi 1 minggu. Item mana yang menghasilkan rasio CoD per minggu kerja tertinggi dan harus didahulukan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Optimizing Value — Value-Based Prioritization & Cost of Delay | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Item Gamma first (CD3 = 15,000), followed by Alpha (9,000) and then Beta (6,000). | **ID:** Item Gamma terlebih dahulu (CD3 = 15.000), diikuti Alpha (9.000), lalu Beta (6.000).
  - _Rationale EN_: Correct: Prioritizing by CoD/Duration (CD3) places Gamma ($15k/1 = 15k) first, minimizing total economic delay.
  - _Rationale ID_: Benar: Prioritas berbasis rasio CoD/Durasi menempatkan Gamma (15.000) di puncak guna meminimalkan kerugian keterlambatan total.
- [   ] `opt_1`: **EN:** Item Beta first because its absolute $24,000 weekly Cost of Delay is highest. | **ID:** Item Beta terlebih dahulu karena nilai absolut Cost of Delay mingguannya paling tinggi sebesar $24.000.
  - _Rationale EN_: Scheduling the 4-week Beta first forces Gamma and Alpha to wait four extra weeks, increasing total Cost of Delay to $333,000.
  - _Rationale ID_: Mendahulukan Beta berdurasi 4 minggu membuat Gamma dan Alpha menunggu lama sehingga total biaya penundaan melonjak menjadi $333.000.
- [   ] `opt_2`: **EN:** Item Alpha first as a balanced compromise between Beta’s high CoD and Gamma’s short duration. | **ID:** Item Alpha terlebih dahulu sebagai jalan tengah antara tingginya CoD Beta dan singkatnya durasi Gamma.
  - _Rationale EN_: Starting with Alpha rather than Gamma still incurs unnecessary extra delay cost on Gamma’s fast value.
  - _Rationale ID_: Mendahulukan Alpha tetap menimbulkan tambahan biaya penundaan pada nilai cepat milik Gamma.
- [   ] `opt_3`: **EN:** Run all three items simultaneously in parallel so every item finishes together after seven weeks. | **ID:** Menjalankan ketiga item secara paralel bersamaan agar seluruhnya tuntas serentak setelah tujuh minggu.
  - _Rationale EN_: Parallelizing three items delays every single release until week 7, maximizing Cost of Delay across all three.
  - _Rationale ID_: Mengerjakan ketiganya paralel menahan semua rilis hingga minggu ke-7 dan memaksimalkan kerugian keterlambatan.

- **Explanation (EN)**: When capacity is constrained, sequencing by Cost of Delay Divided by Duration (CD3) minimizes total lost economic value—delivering short, high-impact value early.
- **Explanation (ID)**: Saat kapasitas terbatas, pengurutan memakai Cost of Delay dibagi Durasi (CD3) meminimalkan kerugian ekonomi total—menghadirkan nilai cepat dan berdampak tinggi lebih dulu.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0037 — value_delivery | L3 (Analyze / quantitative)

- **EN Stem**: Evaluating two mutually exclusive product initiatives at a 10% annual discount rate, both require an initial $100,000 build investment: Initiative X returns $88,000 in Year 1 and $54,450 in Year 2; Initiative Y returns $11,000 in Year 1 and $133,100 in Year 2. Which initiative yields higher Net Present Value (NPV)?
- **ID Stem**: Saat mengevaluasi dua inisiatif produk yang saling meniadakan dengan tingkat diskonto 10% per tahun, keduanya butuh investasi awal $100.000: Inisiatif X menghasilkan $88.000 pada Tahun 1 dan $54.450 pada Tahun 2; Inisiatif Y menghasilkan $11.000 pada Tahun 1 dan $133.100 pada Tahun 2. Inisiatif mana yang memberi Net Present Value (NPV) lebih tinggi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Optimizing Value — Financial Return & Time Value of Money | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Initiative Y (+$30,000 NPV), applying a single flat 10% discount across both Year 1 and Year 2. | **ID:** Inisiatif Y (NPV +$30.000), jika menerapkan potongan diskonto datar 10% untuk Tahun 1 maupun Tahun 2.
  - _Rationale EN_: Year 2 cash flows must be discounted by (1 + r)² = 1.21, not 1.10.
  - _Rationale ID_: Arus kas Tahun 2 harus didiskontokan dengan (1 + r)² = 1,21, bukan 1,10.
- [KEY] `opt_1`: **EN:** Initiative X (+$25,000 NPV), beating Initiative Y (+$20,000 NPV) due to stronger Year 1 cash realization. | **ID:** Inisiatif X (NPV +$25.000), mengungguli Inisiatif Y (NPV +$20.000) berkat arus kas Tahun 1 yang lebih awal.
  - _Rationale EN_: Correct: Discounting at 10% values early cash inflows higher ($80k+$45k-$100k = +$25k vs $10k+$110k-$100k = +$20k).
  - _Rationale ID_: Benar: Diskonto 10% menilai arus kas lebih awal lebih tinggi (+$25.000 dibanding +$20.000 meskipun nominal mentah Y lebih besar).
- [   ] `opt_2`: **EN:** Initiative Y (+$44,100 NPV), because its undiscounted cumulative inflows exceed Initiative X by $1,650. | **ID:** Inisiatif Y (NPV +$44.100), karena arus kas kumulatif sebelum diskonto melampaui Inisiatif X sebesar $1.650.
  - _Rationale EN_: Subtracting investment from nominal inflows ($144,100 - $100,000) ignores the 10% time-value discount rate.
  - _Rationale ID_: Mengurangi investasi dari arus kas nominal mengabaikan faktor diskonto nilai waktu uang sebesar 10%.
- [   ] `opt_3`: **EN:** Both initiatives generate identical +$22,500 NPV once two-year cash flows are averaged equally. | **ID:** Kedua inisiatif menghasilkan NPV identik +$22.500 setelah arus kas dua tahun dirata-ratakan secara setara.
  - _Rationale EN_: Averaging inflows ignores compounding in Year 2 (1.21 divisor) versus Year 1 (1.10 divisor).
  - _Rationale ID_: Merata-ratakan arus kas mengabaikan pembagian diskonto majemuk pada Tahun 2 (1,21) dibanding Tahun 1 (1,10).

- **Explanation (EN)**: Early incremental value realization beats back-loaded promises under Net Present Value: discounting Year 1 and Year 2 cash flows at 10% gives Initiative X +$25,000 vs Initiative Y +$20,000.
- **Explanation (ID)**: Realisasi nilai lebih awal mengungguli janji arus kas di belakang pada perhitungan NPV: pendiskontoan 10% menghasilkan +$25.000 untuk X berbanding +$20.000 untuk Y.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0038 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: Three consecutive Sprints on a healthcare claims portal produce isolated API endpoints that cannot run end-to-end until an integration phase in Sprint 6. Why does Scrum consider those three Sprints devoid of valid Increments?
- **ID Stem**: Tiga Sprint berurutan pada portal klaim kesehatan hanya menghasilkan endpoint API terpisah yang belum bisa berjalan ujung-ke-ujung hingga fase integrasi di Sprint 6. Mengapa Scrum menilai ketiga Sprint tersebut belum menghasilkan Increment yang sah?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Increment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Integration phases are banned only when two or more Scrum Teams share a single Product Backlog. | **ID:** Fase integrasi hanya dilarang apabila dua atau lebih Tim Scrum berbagi satu Product Backlog yang sama.
  - _Rationale EN_: Single-team and multi-team Scrum alike require Done, integrated Increments every Sprint.
  - _Rationale ID_: Baik satu maupun beberapa Tim Scrum wajib menghasilkan Increment terintegrasi dan Done pada setiap Sprint.
- [   ] `opt_1`: **EN:** Claim portals require quarterly waterfall testing gates before any Sprint Review can take place. | **ID:** Portal klaim mensyaratkan gerbang uji air terjun kuartalan sebelum Sprint Review dapat diselenggarakan.
  - _Rationale EN_: Sprint Review occurs at the end of every Sprint to inspect a working, integrated Increment.
  - _Rationale ID_: Sprint Review dilaksanakan di setiap akhir Sprint untuk menginspeksi Increment yang berfungsi.
- [KEY] `opt_2`: **EN:** Every Increment must integrate with prior Increments and stand in a usable, verified state meeting Definition of Done. | **ID:** Setiap Increment harus terintegrasi dengan Increment sebelumnya dan berada dalam kondisi teruji yang siap digunakan sesuai Definition of Done.
  - _Rationale EN_: Correct: The Scrum Guide defines each Increment as additive, verified, and usable—deferring integration creates illusionary progress.
  - _Rationale ID_: Benar: Scrum Guide menegaskan tiap Increment bersifat aditif, terverifikasi, dan layak pakai; menunda integrasi menciptakan progres semu.
- [   ] `opt_3`: **EN:** API endpoints never count as Product Backlog deliverables unless bundled with front-end graphics. | **ID:** Endpoint API tidak pernah dihitung sebagai hasil Product Backlog kecuali digabung bersama aset grafis antarmuka.
  - _Rationale EN_: Backend APIs can form valid Increments if they are integrated, verified, and usable by consumers.
  - _Rationale ID_: API dapat menjadi Increment sah asalkan terintegrasi, terverifikasi, dan dapat digunakan pemangku kepentingan.

- **Explanation (EN)**: Per The Scrum Guide (2020), an Increment is a concrete stepping stone toward the Product Goal—additive to all prior Increments and verified to work together.
- **Explanation (ID)**: Menurut The Scrum Guide (2020), Increment adalah batu loncatan nyata menuju Product Goal—bersifat aditif terhadap Increment sebelumnya dan teruji bekerja bersama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0039 — value_delivery | L2 (Apply / quantitative)

- **EN Stem**: Launching an automated invoice portal in one big-bang release at the end of Month 6 yields $0 during Months 1–6 and $40,000/month starting Month 7. Alternatively, releasing three incremental capabilities at the ends of Months 2, 4, and 6 captures $12,000/month in Months 3–4, $26,000/month in Months 5–6, and $40,000/month from Month 7 onward. How much extra cumulative value does incremental delivery capture by the end of Month 6?
- **ID Stem**: Meluncurkan portal faktur otomatis sekaligus di akhir Bulan 6 menghasilkan $0 selama Bulan 1–6 dan $40.000/bulan mulai Bulan 7. Sebaliknya, merilis tiga kapabilitas bertahap pada akhir Bulan 2, 4, dan 6 menangkap $12.000/bulan pada Bulan 3–4, $26.000/bulan pada Bulan 5–6, dan $40.000/bulan sejak Bulan 7. Berapa tambahan nilai kumulatif yang diraih rilis bertahap hingga akhir Bulan 6?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Time to Market & Frequent Value Delivery | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $38,000 in early cumulative value by counting single-month snapshots at Month 4 and Month 6. | **ID:** $38.000 tambahan nilai awal dengan menghitung nilai satu bulan saja pada Bulan 4 dan Bulan 6.
  - _Rationale EN_: Each release tier earns revenue across two full months (Months 3–4 and Months 5–6), not just one month each.
  - _Rationale ID_: Setiap gelombang rilis menghasilkan pendapatan selama dua bulan penuh, bukan hanya satu bulan per gelombang.
- [   ] `opt_1`: **EN:** $116,000 by also adding the first steady-state $40,000 inflow from Month 7 into the Month 6 subtotal. | **ID:** $116.000 dengan turut memasukkan arus kas Bulan 7 sebesar $40.000 ke dalam subtotal akhir Bulan 6.
  - _Rationale EN_: Both approaches earn $40,000/month from Month 7 onward, so Month 7 creates zero difference between them.
  - _Rationale ID_: Kedua opsi sama-sama memperoleh $40.000/bulan sejak Bulan 7 sehingga tidak ada selisih mulai Bulan 7.
- [   ] `opt_2`: **EN:** $0 net difference because both strategies settle at $40,000 per month from Month 7 onward. | **ID:** $0 selisih bersih karena kedua strategi bermuara pada $40.000 per bulan mulai Bulan 7.
  - _Rationale EN_: Cash captured in Months 3–6 funds operations earlier, reduces risk, and is permanently lost under big-bang waiting.
  - _Rationale ID_: Pendapatan Bulan 3–6 membiayai operasi lebih cepat, menekan risiko, dan hilang permanen jika menunggu rilis sekaligus.
- [KEY] `opt_3`: **EN:** $76,000 in early cumulative value realized during Months 3 through 6. | **ID:** $76.000 tambahan nilai kumulatif yang terealisasi lebih awal sepanjang Bulan 3 hingga 6.
  - _Rationale EN_: Correct: (2 × $12,000) + (2 × $26,000) = $24,000 + $52,000 = $76,000 captured before the big-bang launch even goes live.
  - _Rationale ID_: Benar: (2 × $12.000) + (2 × $26.000) = $24.000 + $52.000 = $76.000 sudah diraih sebelum rilis sekaligus tayang.

- **Explanation (EN)**: Frequent incremental releases unlock economic value months earlier ($76,000 ahead by Month 6) while accelerating real customer feedback and lowering investment risk.
- **Explanation (ID)**: Rilis bertahap yang sering membuka nilai ekonomi berbulan-bulan lebih awal ($76.000 lebih unggul di akhir Bulan 6) sekaligus mempercepat umpan balik nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0040 — value_delivery | L3 (Analyze / quantitative)

- **EN Stem**: An accounting SaaS currently serves 2,000 enterprise clients at $1,200/year net margin and sees two options: Option A lifts enterprise retention margin by 5% ($60/client/year across 2,000 clients); Option B closes a mobile receipt-OCR satisfaction gap, capturing 15% of 8,000 underserved SMB prospects at $450/year net margin. Which option taps greater annual Unrealized Value and by how much?
- **ID Stem**: Sebuah SaaS akuntansi melayani 2.000 klien korporat dengan margin bersih $1.200/tahun dan menimbang dua opsi: Opsi A menaikkan margin retensi korporat 5% ($60/klien/tahun pada 2.000 klien); Opsi B menutup celah fitur OCR struk seluler guna meraih 15% dari 8.000 prospek UKM dengan margin bersih $450/tahun. Opsi mana menangkap Unrealized Value tahunan lebih besar dan berapa selisihnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Key Value Areas — Unrealized Value (UV) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Option B unlocks $540,000/year—exceeding Option A ($120,000/year) by $420,000 annually. | **ID:** Opsi B membuka $540.000/tahun—melampaui Opsi A ($120.000/tahun) sebesar $420.000 per tahun.
  - _Rationale EN_: Correct: 1,200 new SMB accounts × $450 = $540,000/year vs $120,000/year from Option A, a $420,000 annual edge.
  - _Rationale ID_: Benar: 1.200 akun UKM baru × $450 = $540.000/tahun dibanding $120.000/tahun pada Opsi A, unggul $420.000.
- [   ] `opt_1`: **EN:** Option A unlocks $240,000/year—exceeding Option B ($180,000/year) due to higher enterprise unit margins. | **ID:** Opsi A membuka $240.000/tahun—melampaui Opsi B ($180.000/tahun) berkat margin satuan korporat yang lebih besar.
  - _Rationale EN_: Option A yields 2,000 × $60 = $120,000, while Option B reaches 1,200 accounts × $450 = $540,000.
  - _Rationale ID_: Opsi A hanya menghasilkan $120.000, sedangkan volume 1.200 akun UKM pada Opsi B mencapai $540.000.
- [   ] `opt_2`: **EN:** Option B unlocks $3,600,000/year—assuming all 8,000 prospects adopt immediately without conversion friction. | **ID:** Opsi B membuka $3.600.000/tahun—mengasumsikan seluruh 8.000 prospek langsung berlangganan tanpa hambatan konversi.
  - _Rationale EN_: Only 15% (1,200 accounts) of the 8,000-prospect pool is projected to convert.
  - _Rationale ID_: Hanya 15% (1.200 akun) dari 8.000 prospek yang diproyeksikan terkonversi.
- [   ] `opt_3`: **EN:** Both options produce roughly $120,000/year once lower SMB unit pricing offsets segment size. | **ID:** Kedua opsi menghasilkan sekitar $120.000/tahun setelah harga satuan UKM yang lebih rendah mengimbangi ukuran segmen.
  - _Rationale EN_: 1,200 accounts at $450 produces 4.5× the annual margin of Option A ($540,000 vs $120,000).
  - _Rationale ID_: 1.200 akun dikali $450 menghasilkan 4,5 kali lipat margin tahunan dibanding Opsi A.

- **Explanation (EN)**: Evaluating Unrealized Value quantitatively compares addressable satisfaction gaps: even at lower per-seat margins, capturing 1,200 underserved SMBs ($540k/yr) beats incremental enterprise margin ($120k/yr) by $420k/yr.
- **Explanation (ID)**: Mengukur Unrealized Value secara kuantitatif membandingkan kesenjangan pasar: walau margin per akun lebih kecil, menjangkau 1.200 UKM ($540 rb/thn) mengungguli kenaikan margin korporat ($120 rb/thn) sebesar $420 rb/thn.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0041 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: Building a digital wallet, a Scrum Team has completed sleek onboarding mockups and wants to spend Sprints 1–3 polishing UI animations while leaving an unproven third-party bank settlement integration for Sprint 8. Why should the Product Owner move a thin settlement slice to Sprint 1?
- **ID Stem**: Saat membangun dompet digital, Tim Scrum ingin menghabiskan Sprint 1–3 mempercantik animasi antarmuka dan menunda integrasi setelmen bank pihak ketiga yang belum teruji hingga Sprint 8. Mengapa Product Owner harus memajukan irisan tipis setelmen bank ke Sprint 1?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Product Backlog Ordering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Developers earn higher velocity scores when tackling complex backend integrations during initial Sprints. | **ID:** Developer memperoleh skor velocity lebih tinggi saat menangani integrasi backend rumit pada Sprint-Sprint awal.
  - _Rationale EN_: Velocity is not a reward metric; risk-first ordering protects product viability and ROI.
  - _Rationale ID_: Velocity bukan metrik penghargaan; pengurutan berbasis risiko melindungi kelayakan produk dan ROI.
- [KEY] `opt_1`: **EN:** Validating high technical and regulatory integration risks early avoids sunk costs if assumptions fail. | **ID:** Memvalidasi risiko integrasi teknis dan regulasi yang tinggi sejak awal mencegah pemborosan biaya jika asumsi meleset.
  - _Rationale EN_: Correct: Ordering risk-heavy unknowns early buys down uncertainty and tests viability before heavy UI investment.
  - _Rationale ID_: Benar: Mendahulukan ketidakpastian teknis/regulasi tinggi menurunkan risiko kegagalan fatal sebelum modal habis pada UI.
- [   ] `opt_2`: **EN:** Third-party bank APIs automatically impose financial penalties if integration occurs after Sprint 4. | **ID:** API bank pihak ketiga otomatis mengenakan denda finansial apabila integrasi dilakukan setelah Sprint 4.
  - _Rationale EN_: The reason is empirical risk mitigation and viability learning, not API Sprint-number penalties.
  - _Rationale ID_: Alasannya adalah mitigasi risiko empiris dan uji kelayakan awal, bukan denda nomor Sprint dari API.
- [   ] `opt_3`: **EN:** UI animations violate the Scrum Definition of Done unless settlement APIs run in production first. | **ID:** Animasi antarmuka melanggar Definition of Done Scrum kecuali API setelmen sudah berjalan di produksi terlebih dahulu.
  - _Rationale EN_: Definition of Done enforces quality standards; backlog ordering dictates risk-first sequencing.
  - _Rationale ID_: Definition of Done mengatur standar mutu; penentuan urutan lebih awal merupakan keputusan manajemen risiko backlog.

- **Explanation (EN)**: Product Backlog ordering balances value and risk. Tackling critical feasibility unknowns early protects the organization from building attractive UI on top of an unviable core.
- **Explanation (ID)**: Pengurutan Product Backlog menyeimbangkan nilai dan risiko. Menguji ketidakpastian paling kritis lebih awal melindungi investasi dari membangun tampilan di atas fondasi yang gagal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0042 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: Refining a large customer-refund epic, Developers propose splitting it into Sprint 1: build refund database tables, Sprint 2: code refund APIs, and Sprint 3: build refund UI screens. How should the Product Owner guide the refinement split instead?
- **ID Stem**: Saat menyempurnakan epik pengembalian dana pelanggan, Developer mengusulkan pemecahan Sprint 1: bangun tabel basis data, Sprint 2: kodekan API, dan Sprint 3: bangun layar UI. Bagaimana Product Owner mengarahkan pemecahan item yang lebih tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Product Backlog Refinement & Increment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep the epic unsplit inside Sprint 1 and extend the Sprint to six weeks so all layers finish together. | **ID:** Membiarkan epik utuh di Sprint 1 lalu memperpanjang durasi Sprint menjadi enam minggu agar semua lapisan selesai bersama.
  - _Rationale EN_: Extending Sprint length breaks empirical cadence and slows feedback loops.
  - _Rationale ID_: Memperpanjang Sprint merusak ritme empiris dan memperlambat siklus umpan balik.
- [   ] `opt_1`: **EN:** Assign database, API, and UI layers to three separate Scrum Teams with independent Product Owners. | **ID:** Membagi lapisan basis data, API, dan UI kepada tiga Tim Scrum terpisah dengan masing-masing Product Owner.
  - _Rationale EN_: Component teams with separate POs increase handoff friction and delay end-to-end Increments.
  - _Rationale ID_: Tim komponen ber-PO terpisah menambah gesekan serah terima dan menunda lahirnya Increment utuh.
- [KEY] `opt_2`: **EN:** Slice the epic vertically by end-to-end user scenarios—starting with full-stack single-currency partial refunds. | **ID:** Memecah epik secara vertikal menurut skenario pengguna ujung-ke-ujung—mulai dari pengembalian satu mata uang penuh.
  - _Rationale EN_: Correct: Vertical slices deliver usable, testable value across DB, API, and UI every Sprint, enabling Sprint Review feedback.
  - _Rationale ID_: Benar: Irisan vertikal menghadirkan nilai fungsional yang utuh dan dapat diuji di tiap Sprint sehingga umpan balik langsung didapat.
- [   ] `opt_3`: **EN:** Accept the horizontal three-Sprint split so backend engineers finish schemas cleanly before UI work starts. | **ID:** Menerima pemecahan horizontal tiga Sprint agar insinyur backend merampungkan skema secara rapi sebelum UI dimulai.
  - _Rationale EN_: Horizontal layers produce zero usable customer value in Sprints 1 and 2 and hide integration problems until Sprint 3.
  - _Rationale ID_: Pemecahan horizontal tidak menghasilkan nilai guna di Sprint 1 dan 2 serta menunda temuan masalah integrasi hingga akhir.

- **Explanation (EN)**: Vertical slicing turns oversized epics into small, valuable Product Backlog items that traverse every technical layer and deliver inspectable user functionality each Sprint.
- **Explanation (ID)**: Pemecahan vertikal mengubah epik besar menjadi item Product Backlog kecil yang menembus seluruh lapisan teknis dan menghasilkan fungsi nyata di setiap Sprint.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0043 — value_delivery | L4 (Evaluate / short_case)

- **EN Stem**: Every recent release on an online grocery app increases checkout page load time by 400 ms and requires three extra days of manual regression patches because database queries remain unindexed. How should the Product Owner weigh query remediation against new promo features?
- **ID Stem**: Setiap rilis terbaru pada aplikasi belanja daring menambah waktu muat halaman checkout 400 ms dan butuh tiga hari tambahan tambalan regresi manual karena kueri basis data belum terindeks. Bagaimana Product Owner menimbang perbaikan kueri terhadap fitur promo baru?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Key Value Areas — Technical Debt & Sustainable Delivery | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Defer all database indexing until annual infrastructure renewal next year so promo campaigns capture maximum clicks. | **ID:** Menunda seluruh pengindeksan hingga pembaruan infrastruktur tahunan tahun depan agar kampanye promo meraih klik maksimal.
  - _Rationale EN_: Slow checkout drives cart abandonment, erasing promo campaign returns while compounding engineering drag.
  - _Rationale ID_: Halaman checkout yang lambat meningkatkan pembatalan keranjang sehingga hasil promosi justru terbuang.
- [   ] `opt_1`: **EN:** Ask Developers to index queries silently on weekends without recording the work in the Product Backlog. | **ID:** Meminta Developer mengindeks kueri diam-diam di akhir pekan tanpa mencatat pekerjaannya pada Product Backlog.
  - _Rationale EN_: Unrecorded weekend work destroys transparency and sustainability.
  - _Rationale ID_: Pekerjaan lembur tersembunyi merusak transparansi backlog dan keberlanjutan tim.
- [   ] `opt_2`: **EN:** Remove checkout performance monitoring from the Definition of Done until next quarter’s architectural Sprint. | **ID:** Menghapus pemantauan performa checkout dari Definition of Done hingga Sprint arsitektural kuartal depan.
  - _Rationale EN_: Weakening the Definition of Done hides customer-facing degradation instead of resolving it.
  - _Rationale ID_: Melemahkan Definition of Done hanya menutupi penurunan kualitas di mata pelanggan.
- [KEY] `opt_3`: **EN:** Prioritize query indexing alongside top features now to restore checkout Current Value and protect future release speed. | **ID:** Memprioritaskan pengindeksan kueri bersama fitur utama sekarang untuk memulihkan Current Value checkout dan kecepatan rilis mendatang.
  - _Rationale EN_: Correct: Rising latency hurts CV immediately while manual regression drag slows T2M and A2I for every subsequent Sprint.
  - _Rationale ID_: Benar: Latensi yang memburuk menurunkan CV saat ini sementara beban regresi memperlambat T2M dan A2I di seluruh Sprint berikutnya.

- **Explanation (EN)**: Smart Product Owners treat maintainability and performance remediation as value-enabling backlog items—protecting both Current Value and long-term Ability to Innovate.
- **Explanation (ID)**: Product Owner yang cermat memperlakukan perbaikan performa dan utang teknis sebagai item backlog penggerak nilai—menjaga Current Value sekaligus Ability to Innovate jangka panjang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0044 — value_delivery | L4 (Evaluate / analytical)

- **EN Stem**: Out of 40,000 active B2B subscribers, only 12 still use a legacy SOAP-XML export module whose quarterly security patching and maintenance cost $18,000—more than the $9,000 annual subscription revenue from those 12 accounts. What value decision should the Product Owner evaluate?
- **ID Stem**: Dari 40.000 pelanggan B2B aktif, hanya 12 yang masih memakai modul ekspor SOAP-XML lama dengan biaya perawatan dan tambalan keamanan $18.000 per kuartal—melampaui pendapatan langganan tahunan $9.000 dari ke-12 akun tersebut. Keputusan nilai apa yang layak dievaluasi Product Owner?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Key Value Areas — Installed Version & Product Cost | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Plan a graceful deprecation and migration path to modern APIs to stop negative net value and free engineering capacity. | **ID:** Merencanakan penghentian bertahap dan jalur migrasi ke API modern untuk menghentikan rugi bersih serta membebaskan kapasitas tim.
  - _Rationale EN_: Correct: Spending $72k/year to retain $9k/year revenue erodes net product value and drains Ability to Innovate.
  - _Rationale ID_: Benar: Biaya $72 rb/tahun demi mempertahankan pendapatan $9 rb/tahun menghasilkan nilai bersih negatif dan menyedot kapasitas A2I.
- [   ] `opt_1`: **EN:** Keep maintaining the SOAP-XML module indefinitely because removing any live feature automatically violates Scrum. | **ID:** Terus merawat modul SOAP-XML tanpa batas waktu karena menghapus fitur aktif otomatis melanggar aturan Scrum.
  - _Rationale EN_: Scrum does not require keeping obsolete features; maximizing value includes sunsetting negative-value scope.
  - _Rationale ID_: Scrum tidak mewajibkan mempertahankan fitur usang; optimalisasi nilai mencakup penghentian fitur bernilai negatif.
- [   ] `opt_2`: **EN:** Double subscription prices across all 40,000 customers to cross-subsidize the legacy SOAP-XML maintenance bill. | **ID:** Menaikkan tarif langganan dua kali lipat bagi seluruh 40.000 pelanggan untuk menyubsidi biaya modul SOAP-XML lama.
  - _Rationale EN_: Penalizing 39,988 modern users for 12 legacy accounts destroys competitive Current Value.
  - _Rationale ID_: Membebani 39.988 pengguna modern demi 12 akun lama merusak daya saing dan Current Value.
- [   ] `opt_3`: **EN:** Stop applying security patches to the SOAP-XML endpoint while leaving it live in production for those 12 users. | **ID:** Menghentikan tambalan keamanan pada endpoint SOAP-XML sembari tetap membiarkannya aktif di produksi bagi 12 akun tersebut.
  - _Rationale EN_: Leaving unpatched code in production exposes the entire platform to severe breach liability.
  - _Rationale ID_: Membiarkan modul tanpa tambalan keamanan di produksi membuka celah peretasan bagi seluruh sistem.

- **Explanation (EN)**: Maximizing product value is not only about adding features—sunsetting obsolete, high-cost modules improves net economic return, security posture, and Ability to Innovate.
- **Explanation (ID)**: Memaksimalkan nilai produk bukan hanya menambah fitur—menghentikan modul usang berbiaya tinggi memperbaiki imbal hasil ekonomi bersih, keamanan, serta Ability to Innovate.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0045 — value_delivery | L1 (Understand / conceptual)

- **EN Stem**: A regulated medical-device companion app builds verified, Done Increments at the end of every two-week Sprint, yet hospital buyers prefer receiving consolidated feature releases once a month with updated user training notes. Does Scrum permit releasing monthly while running two-week Sprints?
- **ID Stem**: Aplikasi pendamping alat medis teregulasi menghasilkan Increment terverifikasi dan Done setiap akhir Sprint dua minggu, namun pihak rumah sakit memilih menerima rilis fitur terpadu sebulan sekali beserta catatan pelatihan pengguna. Apakah Scrum mengizinkan rilis bulanan di atas Sprint dua minggu?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Increment & Release Timing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Yes, provided Developers skip full regression testing during the intermediate Sprints that do not deploy. | **ID:** Ya, asalkan Developer melewatkan uji regresi penuh pada Sprint antara yang tidak langsung diterapkan ke produksi.
  - _Rationale EN_: Every Sprint must still satisfy the full Definition of Done so the Increment stays genuinely releasable.
  - _Rationale ID_: Setiap Sprint tetap wajib memenuhi seluruh Definition of Done agar Increment benar-benar siap rilis kapan saja.
- [KEY] `opt_1`: **EN:** Yes; every Sprint produces a potentially releasable Increment, and the Product Owner decides when releasing maximizes value. | **ID:** Ya; setiap Sprint menghasilkan Increment layak rilis, dan Product Owner menentukan waktu rilis yang paling bernilai.
  - _Rationale EN_: Correct: Release cadence is a business/value decision by the PO, decoupled from Sprint cadence—provided every Sprint meets DoD.
  - _Rationale ID_: Benar: Ritme rilis merupakan keputusan bisnis Product Owner yang terpisah dari ritme Sprint, asalkan tiap Sprint memenuhi DoD.
- [   ] `opt_2`: **EN:** No; The Scrum Guide requires deploying every Increment to production immediately at the end of Sprint Review. | **ID:** Tidak; The Scrum Guide mewajibkan penerapan setiap Increment ke produksi segera setelah Sprint Review selesai.
  - _Rationale EN_: The Scrum Guide requires Increments to be usable and Done every Sprint, not necessarily deployed immediately if users prefer monthly cadence.
  - _Rationale ID_: Scrum Guide mensyaratkan Increment siap pakai tiap Sprint, tanpa memaksa rilis langsung bila pengguna menginginkan jadwal bulanan.
- [   ] `opt_3`: **EN:** No; the team must lengthen Sprints to four weeks so Sprint boundaries align exactly with hospital release dates. | **ID:** Tidak; tim wajib memperpanjang Sprint menjadi empat minggu agar batas Sprint bertepatan dengan tanggal rilis rumah sakit.
  - _Rationale EN_: Keeping two-week Sprints preserves faster internal inspection and risk detection even when releasing monthly.
  - _Rationale ID_: Mempertahankan Sprint dua minggu menjaga kecepatan inspeksi internal meskipun rilis ke pengguna dilakukan sebulan sekali.

- **Explanation (EN)**: Sprint cadence governs empirical inspection and adaptation; release cadence governs value delivery to customers. The Product Owner aligns releases with customer readiness without sacrificing Done Increments.
- **Explanation (ID)**: Ritme Sprint mengatur inspeksi dan adaptasi empiris, sedangkan ritme rilis mengatur penyampaian nilai ke pelanggan. Product Owner menyelaraskan jadwal rilis dengan kesiapan pengguna tanpa melonggarkan Definition of Done.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0046 — value_delivery | L2 (Apply / situational_judgment)

- **EN Stem**: A top-ranked Product Backlog item depends on an external identity-verification vendor that needs four weeks to issue production API keys. Leaving it at rank #1 will stall Developers in Sprint Planning tomorrow. What should the Product Owner do?
- **ID Stem**: Sebuah item puncak Product Backlog bergantung pada vendor verifikasi identitas eksternal yang butuh empat minggu untuk menerbitkan kunci API produksi. Membiarkannya di peringkat #1 akan membuat Developer macet saat Sprint Planning besok. Apa langkah Product Owner?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Artifacts — Product Backlog Ordering & Refinement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pause all Scrum Sprints for four weeks until the external vendor finishes issuing production API credentials. | **ID:** Menghentikan seluruh Sprint Scrum selama empat minggu sampai vendor eksternal selesai menerbitkan kredensial API produksi.
  - _Rationale EN_: Halting value delivery across the entire team wastes capacity when other valuable items await.
  - _Rationale ID_: Menghentikan seluruh tim memboroskan kapasitas di saat item bernilai lain dapat dikerjakan.
- [   ] `opt_1`: **EN:** Drop identity verification permanently from the product roadmap without consulting compliance stakeholders. | **ID:** Menghapus verifikasi identitas secara permanen dari peta jalan produk tanpa berkonsultasi dengan pemangku kepentingan kepatuhan.
  - _Rationale EN_: Removing mandatory verification skips compliance needs rather than sequencing around the lead time.
  - _Rationale ID_: Menghapus verifikasi wajib mengabaikan kepatuhan alih-alih menyusun urutan pengiriman yang tepat.
- [KEY] `opt_2`: **EN:** Trigger vendor provisioning now, refine a decoupled mock-contract slice if useful, and elevate independent high-value items. | **ID:** Memicu pengajuan vendor sekarang, merinci irisan terpisah berbasis kontrak tiruan bila relevan, dan menaikkan item bernilai yang independen.
  - _Rationale EN_: Correct: Ordering ahead of dependencies prevents idle Sprints while progressing vendor readiness in parallel.
  - _Rationale ID_: Benar: Mengelola ketergantungan lebih awal menjaga tim tetap menghasilkan nilai sambil menunggu kesiapan vendor eksternal.
- [   ] `opt_3`: **EN:** Lock the blocked item into the upcoming Sprint Backlog anyway so Developers record vendor wait time as Sprint effort. | **ID:** Tetap memasukkan item yang terblokir ke Sprint Backlog mendatang agar Developer mencatat waktu tunggu vendor sebagai beban Sprint.
  - _Rationale EN_: Pulling blocked items into a Sprint creates wasted WIP and threatens Sprint Goal delivery.
  - _Rationale ID_: Memasukkan item terblokir ke dalam Sprint menciptakan WIP macet dan mengancam pencapaian Sprint Goal.

- **Explanation (EN)**: Proactive Product Backlog refinement surfaces external lead times early so the PO can sequence independent value delivery and decouple interfaces cleanly.
- **Explanation (ID)**: Refinement Product Backlog yang proaktif mengungkap waktu tunggu eksternal lebih dini agar PO dapat mengurutkan pengiriman nilai independen sambil menyiapkan integrasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0047 — value_delivery | L2 (Evaluate / conceptual)

- **EN Stem**: Over two quarters, a fintech team delivers all 18 planned onboarding features on schedule, yet customer signup abandonment stays stubbornly at 62%. How should an outcome-focused Product Owner frame this situation to leadership?
- **ID Stem**: Selama dua kuartal, tim fintech menuntaskan seluruh 18 fitur orientasi sesuai jadwal, namun tingkat pembatalan pendaftaran pelanggan tetap bertahan di angka 62%. Bagaimana Product Owner yang berorientasi hasil membingkai situasi ini kepada pimpinan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Goals, Outcomes, and Outputs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Declare the initiative fully successful because 100% of original scope shipped within budget and schedule. | **ID:** Menyatakan inisiatif sukses penuh karena 100% cakupan awal telah dirilis tepat anggaran dan jadwal.
  - _Rationale EN_: On-time delivery of ineffective features represents a feature-factory output trap with zero outcome gain.
  - _Rationale ID_: Ketepatan jadwal tanpa dampak pengguna merupakan jebakan pabrik fitur tanpa penciptaan nilai nyata.
- [   ] `opt_1`: **EN:** Increase Sprint velocity targets by 20% so the team can add six more onboarding screens next quarter. | **ID:** Menaikkan target velocity Sprint 20% agar tim dapat menambah enam layar pendaftaran lagi kuartal depan.
  - _Rationale EN_: Adding more screens without understanding why users abandon worsens friction and waste.
  - _Rationale ID_: Menambah layar tanpa memahami penyebab pengguna berhenti justru memperparah gesekan pengalaman.
- [   ] `opt_2`: **EN:** Shift accountability for the 62% drop-off rate exclusively onto the Scrum Master’s facilitation metrics. | **ID:** Mengalihkan tanggung jawab angka pembatalan 62% sepenuhnya kepada metrik fasilitasi Scrum Master.
  - _Rationale EN_: Product value maximization is the Product Owner’s core accountability, not the Scrum Master’s.
  - _Rationale ID_: Optimalisasi nilai produk merupakan akuntabilitas utama Product Owner, bukan Scrum Master.
- [KEY] `opt_3`: **EN:** Shipping 18 outputs has not produced the desired customer outcome; refocus upcoming Sprints on diagnosing drop-off drivers. | **ID:** Merilis 18 keluaran belum menghasilkan perubahan perilaku pelanggan yang diharapkan; arahkan Sprint berikutnya pada penggalian akar pembatalan.
  - _Rationale EN_: Correct: Value is measured by customer outcomes (lowering 62% abandonment), not checking off output lists.
  - _Rationale ID_: Benar: Nilai diukur dari hasil nyata pelanggan (menurunkan angka batal 62%), bukan sekadar mencentang daftar fitur.

- **Explanation (EN)**: Evidence-Based Management shifts product leadership from output volume ("did we ship all 18 items?") to outcome impact ("did customer abandonment drop?").
- **Explanation (ID)**: Evidence-Based Management menggeser fokus kepemimpinan produk dari volume keluaran ("apakah 18 fitur rilis?") ke dampak hasil ("apakah pembatalan pelanggan turun?").

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0048 — value_delivery | L3 (Analyze / quantitative)

- **EN Stem**: Evaluating site-search options over a 3-year horizon, custom-building in-house costs $60,000 upfront plus $45,000/year in ongoing engineering maintenance and cloud hosting. Subscribing to a managed search API costs $15,000 integration upfront plus $50,000/year subscription with zero maintenance overhead. Over 3 years, which option yields lower Total Cost of Ownership (TCO) and by how much?
- **ID Stem**: Saat mengevaluasi opsi pencarian situs berhorizon 3 tahun, membangun sendiri butuh biaya awal $60.000 ditambah $45.000/tahun pemeliharaan rekayasa dan hosting cloud. Berlangganan API pencarian terkelola butuh biaya integrasi awal $15.000 ditambah langganan $50.000/tahun tanpa beban pemeliharaan. Selama 3 tahun, opsi mana memberi Total Cost of Ownership (TCO) lebih rendah dan berapa selisihnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Optimizing Value — Total Cost of Ownership & A2I | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Managed API ($165,000 TCO), saving $30,000 over custom build ($195,000 TCO) across 3 years. | **ID:** API Terkelola (TCO $165.000), menghemat $30.000 dibanding membangun sendiri (TCO $195.000) selama 3 tahun.
  - _Rationale EN_: Correct: $15k + $150k = $165k vs $60k + $135k = $195k, saving $30k while preserving Developer A2I for core differentiators.
  - _Rationale ID_: Benar: $165.000 berbanding $195.000 memberi penghematan $30.000 sekaligus menjaga kapasitas Developer pada fitur pembeda inti.
- [   ] `opt_1`: **EN:** Custom build ($105,000 TCO), beating the managed API because Year 1 maintenance equals $45,000. | **ID:** Bangun sendiri (TCO $105.000), mengungguli API terkelola karena pemeliharaan Tahun 1 hanya $45.000.
  - _Rationale EN_: $105,000 counts only Year 1 and omits Years 2 and 3 ($90,000 additional operating cost).
  - _Rationale ID_: $105.000 hanya menghitung Tahun 1 dan melupakan biaya operasi Tahun 2 serta Tahun 3.
- [   ] `opt_2`: **EN:** Custom build ($180,000 TCO), saving $15,000 once initial integration fees are excluded. | **ID:** Bangun sendiri (TCO $180.000), menghemat $15.000 apabila biaya integrasi awal tidak dihitung.
  - _Rationale EN_: TCO must include all upfront build/integration costs plus full multi-year operating expenses.
  - _Rationale ID_: TCO wajib mencakup biaya awal bangun/integrasi maupun keseluruhan beban operasi multi-tahun.
- [   ] `opt_3`: **EN:** Both options equal $165,000 TCO once annual operating expenses are compared without build costs. | **ID:** Kedua opsi setara pada $165.000 TCO apabila biaya operasi tahunan dibandingkan tanpa biaya bangun awal.
  - _Rationale EN_: Omitting the $60,000 upfront build cost distorts TCO and still leaves $135k vs $150k unequal.
  - _Rationale ID_: Menghilangkan biaya awal $60.000 mendistorsi perhitungan TCO yang sebenarnya.

- **Explanation (EN)**: Product Owners evaluate Total Cost of Ownership—including multi-year maintenance and lost innovation capacity—not just Sprint 1 build estimates.
- **Explanation (ID)**: Product Owner menilai Total Cost of Ownership—mencakup pemeliharaan multi-tahun dan kapasitas inovasi yang tersita—bukan sekadar estimasi awal pembangunan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0049 — value_delivery | L4 (Evaluate / short_case)

- **EN Stem**: An enterprise client insists on capping budget at $300,000 and launch date at six months, while also trying to lock all 95 detailed requirements in the contract appendix. How should the Product Owner structure scope collaboration to preserve Scrum value delivery?
- **ID Stem**: Seorang klien korporat bersikeras membatasi anggaran pada $300.000 dan tanggal peluncuran enam bulan, sembari berupaya mengunci seluruh 95 rincian kebutuhan di lampiran kontrak. Bagaimana Product Owner merancang kolaborasi cakupan agar pengiriman nilai Scrum tetap terjaga?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-SCRUM-GUIDE-2020` — The Scrum Guide: The Definitive Guide to Scrum — The Rules of the Game (Section: Scrum Theory — Empiricism & Product Backlog Adaptation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Eliminate the Definition of Done during Month 6 so all 95 requirements ship regardless of defect levels. | **ID:** Menghapus Definition of Done pada Bulan 6 agar seluruh 95 kebutuhan tetap dikirim tanpa memandang tingkat cacat.
  - _Rationale EN_: Shipping broken code destroys client value and violates core Scrum quality commitments.
  - _Rationale ID_: Mengirimkan perangkat lunak penuh cacat merusak nilai klien dan melanggar komitmen mutu Scrum.
- [KEY] `opt_1`: **EN:** Keep budget and launch date fixed while permitting Product Backlog reprioritization and scope swaps after Sprint Reviews. | **ID:** Menjaga batas anggaran dan tanggal rilis tetap pasti sembari membolehkan penataan ulang dan pertukaran cakupan Product Backlog seusai Sprint Review.
  - _Rationale EN_: Correct: Fixing cost and schedule while flexing Product Backlog scope empowers client and PO to maximize value inside the $300k envelope.
  - _Rationale ID_: Benar: Mengunci biaya dan waktu sembari memberi kelenturan cakupan Product Backlog memampukan klien dan PO memaksimalkan nilai dalam batas $300 ribu.
- [   ] `opt_2`: **EN:** Lock all 95 requirements permanently and disallow any Sprint Review adjustments unless legal signs paid addenda. | **ID:** Mengunci seluruh 95 kebutuhan secara permanen dan melarang penyesuaian Sprint Review kecuali bagian hukum meneken adendum berbayar.
  - _Rationale EN_: Locking all 95 requirements forces building obsolete features instead of swapping in higher-value discoveries.
  - _Rationale ID_: Mengunci 95 rincian memaksa pembangunan fitur kurang relevan alih-alih menukarnya dengan temuan yang lebih bernilai.
- [   ] `opt_3`: **EN:** Replace Sprint Planning with a 4-week upfront specification sign-off before Developers write any production code. | **ID:** Mengganti Sprint Planning dengan pengesahan spesifikasi awal selama 4 minggu sebelum Developer menulis kode produksi.
  - _Rationale EN_: Front-loaded waterfall specs remove empirical feedback and burn budget before testing real usability.
  - _Rationale ID_: Spesifikasi air terjun di awal menghilangkan umpan balik empiris dan menguras anggaran sebelum menguji kegunaan nyata.

- **Explanation (EN)**: Agile commercial contracts thrive when time and budget stay bounded while the Product Backlog remains adaptable—allowing the client to swap lower-value items out as higher-value insights emerge.
- **Explanation (ID)**: Kontrak komersial Agile berjalan efektif ketika waktu dan biaya terjaga batasnya sementara Product Backlog tetap adaptif—memungkinkan klien menukar item bernilai rendah dengan temuan baru yang lebih bernilai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## PSPO-I-0050 — value_delivery | L5 (Synthesize / situational_judgment)

- **EN Stem**: Before Sprint Planning, Marketing demands a referral-bonus widget to boost signups, while Fraud Operations demands automated ID-verification rules because chargeback losses just hit $45,000 monthly. Both claim top priority. How should the Product Owner decide and align both groups?
- **ID Stem**: Menjelang Sprint Planning, tim Pemasaran menuntut widget bonus rujukan untuk mendongkrak pendaftar baru, sementara Operasi Penipuan menuntut aturan verifikasi KTP otomatis karena kerugian chargeback baru saja menyentuh $45.000 per bulan. Keduanya mengklaim prioritas utama. Bagaimana Product Owner memutuskan dan menyelaraskan kedua pihak?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-SCRUM-EBM-2024` — Evidence-Based Management (EBM) Guide (Section: Strategic Goals & Value Trade-Offs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ask the Scrum Master to cast a tie-breaking vote during Sprint Planning so the Product Owner remains neutral. | **ID:** Meminta Scrum Master memberi suara penentu saat Sprint Planning agar Product Owner tetap berada di posisi netral.
  - _Rationale EN_: Making tough value calls is the Product Owner’s core accountability, never outsourced to the Scrum Master.
  - _Rationale ID_: Mengambil keputusan prioritas nilai adalah akuntabilitas inti Product Owner, bukan tugas Scrum Master.
- [   ] `opt_1`: **EN:** Prioritize Marketing’s referral widget first because top-line user acquisition metrics look stronger in board slides. | **ID:** Mendahulukan widget rujukan Pemasaran karena metrik pertumbuhan pengguna tampak lebih menarik di paparan direksi.
  - _Rationale EN_: Vanity acquisition growth while losing $45k/month to fraud destroys net Current Value.
  - _Rationale ID_: Pertumbuhan angka semu sambil kehilangan $45 rb/bulan akibat penipuan merusak Current Value bersih.
- [KEY] `opt_2`: **EN:** Evaluate net value and risk against the Product Goal—stopping $45k/mo fraud leakage before scaling referral acquisition. | **ID:** Menimbang nilai bersih dan risiko terhadap Product Goal—menghentikan kebocoran penipuan $45 rb/bulan sebelum memacu akuisisi rujukan.
  - _Rationale EN_: Correct: Scaling signups into an unguarded fraud leak compounds losses; anchoring on quantified net value and risk makes the trade-off transparent.
  - _Rationale ID_: Benar: Memperbesar pendaftar saat celah penipuan terbuka justru memperparah kerugian; keputusan berbasis nilai bersih dan risiko menciptakan keselarasan transparan.
- [   ] `opt_3`: **EN:** Split Sprint capacity 50/50 evenly between both departments every Sprint to avoid political escalation. | **ID:** Membagi kapasitas Sprint 50/50 secara merata di antara kedua departemen tiap Sprint demi menghindari ketegangan politik.
  - _Rationale EN_: 50/50 appeasement dilutes the Sprint Goal and slows both fraud protection and referral delivery.
  - _Rationale ID_: Pembagian rata 50/50 mengaburkan Sprint Goal dan memperlambat penyelesaian kedua kebutuhan penting tersebut.

- **Explanation (EN)**: Effective Product Owners say "not yet" with empirical clarity—quantifying how stopping $45,000/month fraud leakage protects unit economics so referral growth becomes genuinely profitable next.
- **Explanation (ID)**: Product Owner yang efektif berkata "belum dulu" dengan dasar empiris yang jernih—menunjukkan bagaimana menutup kebocoran $45.000/bulan melindungi ekonomi unit sebelum memacu pertumbuhan rujukan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

