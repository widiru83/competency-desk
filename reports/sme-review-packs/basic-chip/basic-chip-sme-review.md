# SME Offline Review Sheet — BASIC-CHIP (v1.2.0)

- **Generated**: `2026-12-24T06:16:57.068Z`
- **Package Version**: `v1.2.0`
- **Package SHA-256**: `4b2514a16cffed35a47adec51dc6ce1ed720f685b64aee9368d6cf89b5c3d740`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## BASIC-CHIP-0001 — semiconductor_cmos | L1 (Understand / conceptual)

- **EN Stem**: An analog verification engineer tests a silicon p-n diode with the p-type anode tied to ground and the n-type cathode driven to +3.3 V. How does this reverse bias alter the junction depletion region?
- **ID Stem**: Seorang insinyur verifikasi analog menguji dioda p-n silikon dengan anoda tipe-p dihubungkan ke ground dan katoda tipe-n diberi tegangan +3,3 V. Bagaimana bias terbalik ini memengaruhi daerah deplesi sambungan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Digital Logic & Transistor Switching Fundamentals — P-N Junctions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Dopant atoms migrate across the boundary until both sides neutralize. | **ID:** Atom dopan berpindah melintasi batas hingga kedua sisi menjadi netral.
  - _Rationale EN_: Substitutional dopant ions remain fixed in the crystal lattice at normal operating voltages.
  - _Rationale ID_: Ion dopan substitusi tetap terikat di kisi kristal pada tegangan operasi normal.
- [KEY] `opt_1`: **EN:** Majority carriers pull away from the p-n junction, widening the insulating depletion barrier. | **ID:** Pembawa mayoritas tertarik menjauh dari sambungan p-n sehingga daerah deplesi isolator melebar.
  - _Rationale EN_: Correct: Reverse voltage increases the built-in potential barrier, leaving wider uncovered immobile dopant ions.
  - _Rationale ID_: Benar: Tegangan bias balik memperbesar penghalang potensial sehingga zona ion dopan tak bergerak semakin lebar.
- [   ] `opt_2`: **EN:** Majority electrons flood across the p-side boundary, collapsing the barrier to near zero ohms. | **ID:** Elektron mayoritas membanjiri sisi tipe-p sehingga penghalang potensial runtuh mendekati nol ohm.
  - _Rationale EN_: Barrier collapse and heavy majority injection occur under forward bias, not reverse polarity.
  - _Rationale ID_: Runtuhnya penghalang dan injeksi mayoritas besar terjadi saat bias maju, bukan bias balik.
- [   ] `opt_3`: **EN:** Thermal generation stops entirely inside the lattice, eliminating reverse saturation leakage. | **ID:** Pembangkitan termal berhenti total di dalam kisi kristal sehingga arus bocor jenuh menghilang.
  - _Rationale EN_: Minority-carrier reverse saturation current persists and rises with temperature even under reverse bias.
  - _Rationale ID_: Arus bocor jenuh pembawa minoritas tetap ada dan meningkat seiring suhu meski dalam bias balik.

- **Explanation (EN)**: Under reverse bias, the positive cathode attracts electrons away from the junction while ground draws holes from the p-side, widening the space-charge depletion region and blocking majority conduction.
- **Explanation (ID)**: Pada bias balik, katoda positif menarik elektron menjauhi sambungan dan sisi p terhubung ground menarik lubang, memperlebar lapisan deplesi sehingga arus mayoritas tertahan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0002 — semiconductor_cmos | L2 (Apply / analytical)

- **EN Stem**: Standard-cell library designers want equal rising and falling transition times on a planar CMOS inverter where electron mobility is roughly 2.5x hole mobility. Which transistor sizing adjustment achieves symmetric drive strength?
- **ID Stem**: Perancang pustaka sel standar menginginkan waktu naik dan turun yang seimbang pada inverter CMOS planar ketika mobilitas elektron sekitar 2,5 kali mobilitas lubang. Penyesuaian ukuran transistor mana yang menghasilkan daya dorong simetris?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: CMOS Transistor Networks & Drive Strength Symmetry | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Tie the pMOS substrate body directly to ground to raise hole mobility above electron speed. | **ID:** Hubungkan substrat bodi pMOS ke ground agar mobilitas lubang melampaui kecepatan elektron.
  - _Rationale EN_: Connecting an n-well pMOS body to ground forward-biases the source-body diode and causes latch-up.
  - _Rationale ID_: Menghubungkan bodi pMOS (n-well) ke ground memicu bias maju dioda sumber-bodi dan risiko latch-up.
- [   ] `opt_1`: **EN:** Insert a series poly resistor on the output node to cap both transitions equally. | **ID:** Sisipkan resistor polisilikon seri pada simpul keluaran untuk menyamakan kedua transisi.
  - _Rationale EN_: Adding output series resistance degrades both rise and fall RC delays and wastes dynamic energy.
  - _Rationale ID_: Menambah resistansi seri di keluaran memperlambat tunda RC naik maupun turun serta memboroskan daya.
- [KEY] `opt_2`: **EN:** Increase the pMOS pull-up channel width to roughly 2.5 times the nMOS pull-down width. | **ID:** Perlebar kanal pMOS pull-up menjadi sekitar 2,5 kali lebar kanal nMOS pull-down.
  - _Rationale EN_: Correct: Scaling W/L of the pMOS device compensates for lower hole mobility to equalize pull-up and pull-down resistance.
  - _Rationale ID_: Benar: Memperbesar rasio W/L pada pMOS mengompensasi mobilitas lubang yang lebih rendah agar resistansi setara.
- [   ] `opt_3`: **EN:** Widen the nMOS pull-down transistor 2.5 times while shrinking the pMOS to minimum length. | **ID:** Perlebar transistor nMOS pull-down 2,5 kali sambil memperkecil pMOS ke panjang minimum.
  - _Rationale EN_: Widening the already faster nMOS worsens rise/fall asymmetry and slows the low-to-high transition relatively.
  - _Rationale ID_: Memperlebar nMOS yang sudah lebih cepat justru memperparah ketimpangan waktu naik dan turun.

- **Explanation (EN)**: In silicon CMOS, holes experience greater lattice scattering and roughly 2–3x lower mobility than electrons. Widening the pMOS channel W/L matches pull-up and pull-down drive current.
- **Explanation (ID)**: Pada CMOS silikon, lubang memiliki mobilitas 2–3 kali lebih rendah daripada elektron. Memperlebar kanal pMOS menyamakan arus pull-up dan pull-down.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0003 — semiconductor_cmos | L1 (Understand / conceptual)

- **EN Stem**: Legacy NMOS logic gates with passive pull-up resistors dissipated constant DC heat whenever output was low. Why does a static CMOS inverter draw near-zero DC power when its input is held steady at 0 V or VDD?
- **ID Stem**: Gerbang logika NMOS lama dengan resistor pull-up pasif membuang panas DC konstan saat keluaran bernilai rendah. Mengapa inverter CMOS statis menarik daya DC mendekati nol ketika masukan ditahan tetap pada 0 V atau VDD?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: CMOS Static Power & Complementary Switching Networks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both pMOS and nMOS enter saturation together to cancel currents. | **ID:** Baik pMOS maupun nMOS masuk ke mode saturasi untuk meniadakan arus.
  - _Rationale EN_: Simultaneous conduction creates short-circuit crowbar current during transitions, not steady-state isolation.
  - _Rationale ID_: Konduksi bersamaan justru menimbulkan arus hubung singkat saat transisi, bukan isolasi keadaan tunak.
- [   ] `opt_1`: **EN:** The silicon gate oxide conducts charge back into the power rail during idle hold cycles. | **ID:** Oksida gerbang silikon mengalirkan muatan kembali ke rel daya selama siklus tahan diam.
  - _Rationale EN_: Gate oxide acts as an insulator blocking DC gate current aside from tiny quantum tunneling leakage.
  - _Rationale ID_: Oksida gerbang berfungsi sebagai isolator yang menahan arus DC kecuali bocoran tunneling kuantum kecil.
- [   ] `opt_2`: **EN:** Load capacitance discharges into the substrate well so neither supply rail delivers charge. | **ID:** Kapasitansi beban mengosongkan muatan ke sumur substrat sehingga rel daya tidak menyuplai arus.
  - _Rationale EN_: Load capacitance holds charge at the output node; discharging into the well would destroy logic levels.
  - _Rationale ID_: Kapasitansi beban menyimpan muatan pada simpul keluaran; pelepasan ke sumur akan merusak level logika.
- [KEY] `opt_3`: **EN:** One transistor network cuts off while its partner conducts, blocking any DC rail path. | **ID:** Salah satu jaringan transistor mati saat pasangannya menghantar sehingga jalur DC terputus.
  - _Rationale EN_: Correct: At rail inputs, either the pMOS or nMOS transistor is in cutoff, isolating VDD from GND.
  - _Rationale ID_: Benar: Pada tegangan rel, salah satu transistor (pMOS atau nMOS) berada dalam kondisi cutoff sehingga VDD terisolasi dari GND.

- **Explanation (EN)**: Complementary symmetry ensures that for valid steady logic-0 or logic-1 inputs, either the pull-up pMOS or pull-down nMOS is OFF, preventing continuous rail-to-rail DC conduction.
- **Explanation (ID)**: Simetri komplementer memastikan pada masukan logika 0 atau 1 yang stabil, salah satu transistor pull-up atau pull-down mati (cutoff) sehingga tidak ada arus DC terus-menerus dari VDD ke GND.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0004 — semiconductor_cmos | L2 (Apply / quantitative)

- **EN Stem**: A mobile DSP block with effective switched capacitance C_eff = 2.0 nF (alpha * C) runs at VDD = 1.0 V and f = 1.0 GHz, consuming 2.0 W of dynamic power. If DVFS lowers VDD to 0.8 V and frequency to 0.75 GHz at unchanged activity, what is the new dynamic power?
- **ID Stem**: Sebuah blok DSP seluler dengan kapasitansi sakelar efektif C_eff = 2,0 nF (alpha * C) berjalan pada VDD = 1,0 V dan f = 1,0 GHz dengan daya dinamis 2,0 W. Jika DVFS menurunkan VDD ke 0,8 V dan frekuensi ke 0,75 GHz pada aktivitas tetap, berapa daya dinamis barunya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: CMOS Dynamic Power Scaling & DVFS Principles | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 0.96 W | **ID:** 0,96 W
  - _Rationale EN_: Correct: P_dyn = 2.0e-9 * (0.8)^2 * 0.75e9 = 2.0 * 0.64 * 0.75 = 0.96 W (a 52% reduction).
  - _Rationale ID_: Benar: P_dyn = 2,0e-9 * (0,8)^2 * 0,75e9 = 2,0 * 0,64 * 0,75 = 0,96 W (turun 52%).
- [   ] `opt_1`: **EN:** 1.20 W | **ID:** 1,20 W
  - _Rationale EN_: 1.20 W scales voltage linearly (2.0 * 0.8 * 0.75) instead of quadratically (V^2).
  - _Rationale ID_: 1,20 W menskalakan tegangan secara linear (2,0 * 0,8 * 0,75), bukan kuadratik (V^2).
- [   ] `opt_2`: **EN:** 1.28 W | **ID:** 1,28 W
  - _Rationale EN_: 1.28 W applies V^2 scaling (2.0 * 0.64) while forgetting the 0.75 frequency reduction factor.
  - _Rationale ID_: 1,28 W menerapkan kuadrat tegangan (2,0 * 0,64) tetapi melupakan faktor penurunan frekuensi 0,75.
- [   ] `opt_3`: **EN:** 1.50 W | **ID:** 1,50 W
  - _Rationale EN_: 1.50 W reflects only the frequency reduction (2.0 * 0.75) and omits voltage scaling.
  - _Rationale ID_: 1,50 W hanya menghitung penurunan frekuensi (2,0 * 0,75) tanpa menyertakan penurunan tegangan.

- **Explanation (EN)**: Because dynamic switching energy per cycle is proportional to C * V^2, reducing VDD from 1.0 V to 0.8 V cuts energy per transition by 36%, and scaling frequency to 0.75 GHz yields 2.0 * 0.64 * 0.75 = 0.96 W.
- **Explanation (ID)**: Karena energi sakelar dinamis per siklus sebanding dengan C * V^2, penurunan VDD dari 1,0 V ke 0,8 V memangkas energi per transisi sebesar 36%, dan penskalaan frekuensi ke 0,75 GHz menghasilkan 2,0 * 0,64 * 0,75 = 0,96 W.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0005 — semiconductor_cmos | L3 (Analyze / situational_judgment)

- **EN Stem**: While reviewing post-layout power maps, a physical design lead spots abnormal power spikes inside receiver buffers driven by a heavily loaded 2 mm interconnect with slow 450 ps input edge rates. What physical mechanism explains this excess dissipation?
- **ID Stem**: Saat meninjau peta daya pasca-tata letak, pimpinan desain fisik melihat lonjakan daya abnormal pada buffer penerima yang didorong oleh interkoneksi 2 mm berbeban berat dengan waktu transisi masukan lambat 450 ps. Mekanisme fisik apa yang menjelaskan disipasi berlebih ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: CMOS Switching Transients & Short-Circuit Dissipation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Electromigration voids in the metal trace force dynamic capacitance to store negative charge energy. | **ID:** Kekosongan elektromigrasi pada jalur logam memaksa kapasitansi dinamis menyimpan energi muatan negatif.
  - _Rationale EN_: Electromigration is a long-term wearout reliability failure, not the instantaneous cause of slow-slew receiver power.
  - _Rationale ID_: Elektromigrasi adalah degradasi keandalan jangka panjang, bukan penyebab langsung lonjakan daya akibat transisi lambat.
- [KEY] `opt_1`: **EN:** Both pull-up pMOS and pull-down nMOS FETs conduct simultaneously during slow input transitions. | **ID:** Kedua FET pull-up pMOS dan pull-down nMOS menghantar bersamaan selama transisi masukan lambat.
  - _Rationale EN_: Correct: While V_in sits between V_tn and VDD - |V_tp|, both devices are ON and conduct crowbar current directly from VDD to GND.
  - _Rationale ID_: Benar: Ketika V_in berada di antara V_tn dan VDD - |V_tp|, kedua transistor aktif dan mengalirkan arus crowbar langsung dari VDD ke GND.
- [   ] `opt_2`: **EN:** Long metal routing increases gate-oxide capacitance, reversing the threshold polarity of nMOS devices. | **ID:** Jalur logam panjang menaikkan kapasitansi oksida gerbang sehingga membalik polaritas tegangan ambang nMOS.
  - _Rationale EN_: Interconnect RC load slows input slew rate; it does not invert the dopant-defined threshold polarity.
  - _Rationale ID_: Beban RC interkoneksi memperlambat laju transisi, bukan membalik polaritas ambang dopan transistor.
- [   ] `opt_3`: **EN:** Clock skew forces the receiver buffer output to oscillate at double the core clock frequency. | **ID:** Clock skew memaksa keluaran buffer penerima berosilasi pada dua kali frekuensi clock inti.
  - _Rationale EN_: Slow single-edge slew widens the simultaneous conduction window once per transition rather than doubling clock oscillation.
  - _Rationale ID_: Transisi tepi yang lambat memperlebar jendela konduksi sesaat per peralihan, bukan menggandakan osilasi clock.

- **Explanation (EN)**: When an input waveform transitions slowly through the mid-rail region (V_tn < V_in < VDD - |V_tp|), both pMOS and nMOS conduct simultaneously, creating short-circuit (crowbar) power loss mitigated by inserting repeater buffers.
- **Explanation (ID)**: Ketika sinyal masukan bergerak lambat melewati daerah tengah rel, pMOS dan nMOS menghantar bersamaan sehingga timbul arus hubung singkat (crowbar) yang biasanya diatasi dengan menyisipkan repeater buffer.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0006 — semiconductor_cmos | L3 (Analyze / analytical)

- **EN Stem**: To preserve speed when lowering VDD to 0.65 V on an IoT microcontroller, designers swap standard cells to ultra-low-threshold (ULVT) transistors, only to find standby sleep current jumps 15x at 85 C. Why does this leakage surge occur?
- **ID Stem**: Untuk menjaga kecepatan saat menurunkan VDD ke 0,65 V pada mikrokontroler IoT, perancang mengganti sel standar menjadi transistor ultra-low-threshold (ULVT), namun arus tidur siaga melonjak 15 kali lipat pada suhu 85 C. Mengapa lonjakan bocoran ini terjadi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Deep-Submicron Leakage & Multi-Threshold Design | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** At 85 C, copper interconnects turn resistive enough to discharge the decoupling capacitors every cycle. | **ID:** Pada suhu 85 C, interkoneksi tembaga menjadi cukup resistif untuk mengosongkan kapasitor decoupling tiap siklus.
  - _Rationale EN_: On-die decoupling capacitors hold DC rail voltage; interconnect resistance does not create standby leakage paths.
  - _Rationale ID_: Kapasitor decoupling menahan tegangan rel DC; resistansi interkoneksi tidak membentuk jalur bocoran statis.
- [   ] `opt_1`: **EN:** ULVT doping converts n-channel MOSFETs into depletion-mode resistors whenever the clock is gated. | **ID:** Doping ULVT mengubah MOSFET kanal-n menjadi resistor mode deplesi setiap kali clock dihentikan.
  - _Rationale EN_: ULVT devices remain enhancement-mode MOSFETs with a nonzero positive V_th; leakage comes from Boltzmann carrier tail energy.
  - _Rationale ID_: Perangkat ULVT tetap MOSFET mode pengayaan dengan V_th positif; kebocoran berasal dari ekor distribusi termal pembawa muatan.
- [KEY] `opt_2`: **EN:** Subthreshold leakage grows exponentially as threshold voltage drops and rises sharply with junction temperature. | **ID:** Arus bocor sub-ambang tumbuh eksponensial saat tegangan ambang turun dan meningkat tajam bersama suhu sambungan.
  - _Rationale EN_: Correct: I_sub is proportional to exp((-V_th) / (n * kT/q)), making ULVT devices highly leaky at high temperatures.
  - _Rationale ID_: Benar: I_sub sebanding dengan exp((-V_th) / (n * kT/q)), membuat transistor ULVT sangat bocor pada suhu tinggi.
- [   ] `opt_3`: **EN:** Reducing threshold voltage doubles gate-to-drain overlap capacitance and triggers dynamic switching during sleep. | **ID:** Penurunan tegangan ambang menggandakan kapasitansi tumpang tindih gate-drain dan memicu sakelar dinamis saat tidur.
  - _Rationale EN_: Static standby leakage occurs with idle clocks; overlap capacitance affects dynamic switching energy, not DC sleep draw.
  - _Rationale ID_: Arus bocor statis terjadi saat clock diam; kapasitansi tumpang tindih memengaruhi daya dinamis, bukan kebocoran DC.

- **Explanation (EN)**: Lowering V_th reduces the potential barrier holding off subthreshold diffusion current, which increases exponentially with both lower V_th and higher thermal voltage kT/q.
- **Explanation (ID)**: Menurunkan V_th memperkecil penghalang potensial penahan arus difusi sub-ambang, yang meningkat secara eksponensial akibat penurunan V_th maupun kenaikan suhu kT/q.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0007 — semiconductor_cmos | L2 (Analyze / conceptual)

- **EN Stem**: When scaling gate lengths below 20 nm, planar bulk MOSFETs suffered severe Drain-Induced Barrier Lowering (DIBL) and high off-state leakage. How does a 3D FinFET structure restore electrostatic control over the channel?
- **ID Stem**: Saat panjang gerbang menyusut di bawah 20 nm, MOSFET planar massal mengalami Drain-Induced Barrier Lowering (DIBL) parah dan arus bocor mati tinggi. Bagaimana struktur FinFET 3D memulihkan kendali elektrostatik atas kanal?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Short-Channel Effects & 3D FinFET Scaling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replacing silicon channels with copper fins removes carrier barriers. | **ID:** Mengganti kanal silikon dengan sirip tembaga menghapus penghalang pembawa.
  - _Rationale EN_: Copper is metallic and cannot act as a gated semiconductor switch.
  - _Rationale ID_: Tembaga bersifat konduktor logam dan tidak dapat berfungsi sebagai sakelar semikonduktor bergerbang.
- [   ] `opt_1`: **EN:** Extending source-to-drain physical distance inside each fin eliminates the need for gate oxide. | **ID:** Memperpanjang jarak fisik sumber ke drain di dalam tiap sirip meniadakan kebutuhan oksida gerbang.
  - _Rationale EN_: A FinFET retains ultra-short gate lengths and requires a high-k gate dielectric insulating the wrap-around gate.
  - _Rationale ID_: FinFET tetap mempertahankan panjang gerbang ultra-pendek dan membutuhkan dielektrik gerbang high-k.
- [   ] `opt_2`: **EN:** Biasing the fin bottom with 5 V permanently locks the transistor into saturation mode. | **ID:** Memberi bias 5 V pada dasar sirip mengunci transistor secara permanen dalam mode saturasi.
  - _Rationale EN_: Locking a transistor permanently ON prevents CMOS switching and destroys logic functionality.
  - _Rationale ID_: Mengunci transistor tetap menyala permanen mencegah sakelar CMOS dan merusak fungsi logika.
- [KEY] `opt_3`: **EN:** A tri-gate wrapping three fin sides shields the channel from drain electric fields. | **ID:** Gerbang tiga sisi yang membungkus tiga sisi sirip menahan medan listrik dari drain.
  - _Rationale EN_: Correct: Tri-gate electrostatic coupling suppresses subsurface punch-through and steepens subthreshold swing.
  - _Rationale ID_: Benar: Kopling elektrostatik tiga sisi menekan punch-through bawah permukaan dan menajamkan kemiringan sub-ambang.

- **Explanation (EN)**: In planar transistors, the bottom of the channel sits far from the top gate, letting drain voltage lower the source barrier (DIBL). A narrow 3D FinFET fin wrapped on three sides gives the gate dominant electrostatic control.
- **Explanation (ID)**: Pada transistor planar, bagian bawah kanal jauh dari gerbang atas sehingga tegangan drain melemahkan penghalang sumber (DIBL). Sirip tipis FinFET 3D yang dibungkus tiga sisi memulihkan kendali elektrostatik gerbang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0008 — semiconductor_cmos | L4 (Evaluate / analytical)

- **EN Stem**: At sub-3nm nodes, foundry teams replace FinFETs with stacked horizontal Gate-All-Around (GAAFET) nanosheets. Beyond four-sided electrostatic wrapping, what circuit-design advantage do nanosheets offer over discrete FinFET fins?
- **ID Stem**: Pada simpul teknologi di bawah 3 nm, tim pengecoran semikonduktor mengganti FinFET dengan lembaran nano Gate-All-Around (GAAFET) bertumpuk horizontal. Selain pembungkusan elektrostatik empat sisi, keunggulan desain sirkuit apa yang diberikan nanosheet dibanding sirip FinFET diskrit?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Emerging CMOS Technologies — FinFET to GAA Nanosheets | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Nanosheet channel widths can be tuned continuously rather than in discrete fin multiples. | **ID:** Lebar kanal nanosheet dapat disetel secara kontinu, bukan dalam kelipatan sirip diskret.
  - _Rationale EN_: Correct: FinFET effective width is quantized in integer fin counts, whereas GAAFET sheet width can be tailored continuously.
  - _Rationale ID_: Benar: Lebar efektif FinFET terkuantisasi dalam jumlah sirip bulat, sedangkan lebar lembaran GAAFET dapat diatur fleksibel.
- [   ] `opt_1`: **EN:** Nanosheets remove gate capacitance so clocks need no repeaters. | **ID:** Nanosheet meniadakan kapasitansi gerbang sehingga clock tanpa repeater.
  - _Rationale EN_: Four-sided gate wrapping and inner spacers still exhibit significant gate and fringe capacitance.
  - _Rationale ID_: Pembungkusan gerbang empat sisi tetap memiliki kapasitansi gerbang dan tepi yang nyata.
- [   ] `opt_2`: **EN:** Horizontal sheets operate without photolithography masks by self-assembling straight from molten silicon. | **ID:** Lembaran horizontal beroperasi tanpa masker fotolitografi karena merakit sendiri langsung dari silikon cair.
  - _Rationale EN_: GAAFET fabrication requires epitaxial Si/SiGe superlattice growth, EUV patterning, and selective cavity etching.
  - _Rationale ID_: Fabrikasi GAAFET membutuhkan pertumbuhan superlatis Si/SiGe epitaksial, litografi EUV, dan etsa selektif presisi.
- [   ] `opt_3`: **EN:** GAAFET channels eliminate quantum tunneling so supply voltage can rise safely back to 5.0 V. | **ID:** Kanal GAAFET menghilangkan tunneling kuantum sehingga tegangan suplai dapat dinaikkan kembali ke 5,0 V.
  - _Rationale EN_: Thin gate dielectrics at 2nm nodes operate near 0.65–0.75 V and would break down catastrophically at 5 V.
  - _Rationale ID_: Dielektrik gerbang tipis pada simpul 2 nm beroperasi sekitar 0,65–0,75 V dan akan jebol pada 5 V.

- **Explanation (EN)**: Unlike FinFETs whose effective channel width steps in discrete fin integers, GAAFET horizontal nanosheets let cell libraries tune sheet widths smoothly while wrapping the gate on all four sides.
- **Explanation (ID)**: Berbeda dengan FinFET yang lebar kanalnya meloncat per jumlah sirip diskrit, GAAFET memungkinkan penyetelan lebar lembaran lebih luwes sembari membungkus kanal dari keempat sisi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0009 — semiconductor_cmos | L3 (Analyze / analytical)

- **EN Stem**: A wafer fab migrating a 7 nm metal pitch from 193 nm ArF immersion DUV (which needed quadruple patterning) to 13.5 nm EUV single-exposure observes fewer overlay shorts and higher die yield. According to the Rayleigh criterion (CD = k1 * lambda / NA), why does EUV simplify patterning?
- **ID Stem**: Sebuah pabrik wafer yang memigrasikan jarak logam 7 nm dari DUV imersi ArF 193 nm (yang butuh pola empat kali) ke paparan tunggal EUV 13,5 nm mencatat penurunan hubung singkat overlay dan kenaikan yield chip. Menurut kriteria Rayleigh (CD = k1 * lambda / NA), mengapa EUV menyederhanakan pembuatan pola?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Silicon Wafer Fabrication & Photolithography Scaling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Single-exposure EUV removes photoresist by vaporizing silicon directly. | **ID:** Paparan tunggal EUV menghapus fotoresis dengan menguapkan silikon.
  - _Rationale EN_: EUV still exposes chemically amplified or metal-oxide photoresists before plasma etching.
  - _Rationale ID_: EUV tetap memapari lapisan fotoresis khusus sebelum proses etsa plasma dilakukan.
- [KEY] `opt_1`: **EN:** A 14x shorter 13.5 nm wavelength prints tight pitches in a single lithography mask pass. | **ID:** Panjang gelombang 13,5 nm yang 14x lebih pendek mencetak pola rapat dalam satu paparan masker.
  - _Rationale EN_: Correct: Decreasing lambda from 193 nm to 13.5 nm directly lowers printable CD so one EUV exposure replaces multi-mask decomposition.
  - _Rationale ID_: Benar: Penurunan lambda dari 193 nm ke 13,5 nm langsung memperkecil CD sehingga paparan tunggal menggantikan dekomposisi banyak masker.
- [   ] `opt_2`: **EN:** EUV light travels faster in vacuum, increasing k1 above 1.0 to eliminate diffraction at reticle edges. | **ID:** Cahaya EUV bergerak lebih cepat di ruang hampa sehingga menaikkan k1 di atas 1,0 dan menghilangkan difraksi tepi.
  - _Rationale EN_: Diffraction remains governed by wavelength and NA; smaller k1 (closer to 0.25) represents harder, not easier, resolution.
  - _Rationale ID_: Difraksi tetap mengikuti panjang gelombang dan NA; nilai k1 kecil mendekati 0,25 justru batas resolusi ekstrem.
- [   ] `opt_3`: **EN:** EUV photons pass cleanly through opaque glass lenses, raising numerical aperture NA above 2.0. | **ID:** Foton EUV menembus lensa kaca biasa dengan mulus sehingga menaikkan bukaan numerik NA di atas 2,0.
  - _Rationale EN_: 13.5 nm EUV is absorbed by glass and air, requiring reflective Bragg multilayer mirrors in vacuum with NA 0.33–0.55.
  - _Rationale ID_: EUV 13,5 nm diserap oleh kaca dan udara sehingga wajib memakai cermin pantul Bragg di ruang hampa dengan NA 0,33–0,55.

- **Explanation (EN)**: By the Rayleigh resolution limit CD = k1 * lambda / NA, shrinking lambda from 193 nm to 13.5 nm allows dense pitches to print in a single exposure, eliminating multi-patterning mask alignment errors.
- **Explanation (ID)**: Berdasarkan batas Rayleigh CD = k1 * lambda / NA, penyusutan lambda dari 193 nm ke 13,5 nm memungkinkan pola rapat dicetak dalam satu paparan tanpa kesalahan pergeseran antarmasker.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0010 — semiconductor_cmos | L1 (Remember / conceptual)

- **EN Stem**: Immediately after boron ion implantation into silicon source/drain regions, sheet resistance measures anomalously high until the wafer undergoes rapid thermal annealing (RTA). What does the RTA step accomplish?
- **ID Stem**: Sesaat setelah implantasi ion boron ke area source/drain silikon, resistansi lembaran terukur sangat tinggi hingga wafer menjalani rapid thermal annealing (RTA). Apa yang dicapai oleh tahap RTA tersebut?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Semiconductor Manufacturing — Doping & Activation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It strips away residual photoresist polymer using high-frequency ultrasonic acid baths. | **ID:** Mengelupas sisa polimer fotoresis memakai bak asam ultrasonik berfrekuensi tinggi.
  - _Rationale EN_: Photoresist stripping occurs prior to high-temperature annealing to avoid baking organic contamination into silicon.
  - _Rationale ID_: Pengelupasan fotoresis dilakukan sebelum pemanasan suhu tinggi agar kontaminasi organik tidak ikut terpanggang.
- [   ] `opt_1`: **EN:** It deposits alternating layers of tungsten and cobalt to form vertical via interconnects. | **ID:** Mendeposisikan lapisan bergantian tungsten dan kobalt guna membentuk interkoneksi via vertikal.
  - _Rationale EN_: Metallization occurs later in the Back-End-of-Line (BEOL), whereas dopant activation belongs to Front-End-of-Line (FEOL).
  - _Rationale ID_: Metalisasi terjadi belakangan pada tahap Back-End-of-Line (BEOL), sedangkan aktivasi dopan ada di FEOL.
- [KEY] `opt_2`: **EN:** Thermal annealing heals crystal lattice damage and activates dopants on substitutional sites. | **ID:** Annealing termal memulihkan kerusakan kisi kristal serta mengaktifkan dopan di situs substitusi.
  - _Rationale EN_: Correct: Annealing recrystallizes amorphized silicon and electrically activates dopants with minimal unwanted diffusion.
  - _Rationale ID_: Benar: Annealing merekristalisasi silikon yang rusak dan mengaktifkan dopan secara listrik dengan difusi minimal.
- [   ] `opt_3`: **EN:** It oxidizes the entire top wafer surface into silicon dioxide to isolate adjacent logic gates. | **ID:** Mengoksidasi seluruh permukaan atas wafer menjadi silikon dioksida guna mengisolasi gerbang logika bersebelahan.
  - _Rationale EN_: Field isolation uses shallow trench isolation (STI), whereas RTA happens in an inert nitrogen/argon ambient.
  - _Rationale ID_: Isolasi antar-transistor menggunakan shallow trench isolation (STI), sedangkan RTA dilakukan di atmosfer gas inert.

- **Explanation (EN)**: Ion implantation injects dopants with kinetic energy that displaces silicon atoms. Rapid thermal annealing briefly heats the wafer to restore crystal periodicity and place dopants into substitutional lattice sites.
- **Explanation (ID)**: Implantasi ion menembakkan dopan berenergi tinggi yang menggeser atom silikon. Rapid thermal annealing memanaskan wafer sesaat untuk memulihkan keteraturan kristal dan mengaktifkan dopan di situs substitusi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0011 — semiconductor_cmos | L4 (Evaluate / situational_judgment)

- **EN Stem**: Reliability signoff flags an accelerated electromigration violation on a narrow lower-layer copper VDD strap feeding a high-current AI tensor array. Which physical layout remediation directly extends mean time to failure without altering logic functionality?
- **ID Stem**: Verifikasi keandalan menandai pelanggaran elektromigrasi terakselerasi pada jalur suplai VDD tembaga lapisan bawah yang sempit untuk memasok array tensor AI berarus tinggi. Perbaikan tata letak fisik mana yang langsung memperpanjang umur pakai tanpa mengubah fungsi logika?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Interconnect Physics — IR Drop & Electromigration | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Raise the array core supply voltage by 20% so signal edges cross thresholds faster. | **ID:** Naikkan tegangan suplai inti array sebesar 20% agar tepi sinyal melintasi ambang lebih cepat.
  - _Rationale EN_: Higher voltage increases current draw and die temperature, exponentially accelerating electromigration void growth.
  - _Rationale ID_: Tegangan lebih tinggi menaikkan arus dan suhu chip sehingga pertumbuhan kekosongan elektromigrasi makin cepat.
- [   ] `opt_1`: **EN:** Remove upper-metal power mesh straps so all current concentrates through a single short M1 path. | **ID:** Hapus jalur jaring daya logam atas agar seluruh arus terkonsentrasi melalui satu jalur M1 yang pendek.
  - _Rationale EN_: Concentrating total array current onto a single thin M1 path drastically increases current density and triggers rapid burn-out.
  - _Rationale ID_: Memusatkan seluruh arus ke satu jalur M1 tipis justru melipatgandakan rapat arus dan mempercepat putusnya jalur.
- [   ] `opt_2`: **EN:** Replace decoupling capacitors near the array with higher-Vt transistors to increase DC resistance. | **ID:** Ganti kapasitor decoupling di dekat array dengan transistor ber-Vt tinggi untuk menaikkan resistansi DC.
  - _Rationale EN_: Removing decoupling capacitors worsens IR-drop spikes and does not reduce average DC current density in the power strap.
  - _Rationale ID_: Menghapus kapasitor decoupling memperparah lonjakan IR-drop dan tidak menurunkan rapat arus rata-rata pada jalur daya.
- [KEY] `opt_3`: **EN:** Widen the copper power strap and add parallel vias to reduce local current density. | **ID:** Perlebar jalur daya tembaga dan tambahkan via paralel guna menekan rapat arus lokal.
  - _Rationale EN_: Correct: Electromigration MTTF scales inversely with current density squared (J^-n); wider metal and multi-via arrays cut J.
  - _Rationale ID_: Benar: Umur elektromigrasi berbanding terbalik dengan kuadrat rapat arus (J^-n); jalur lebih lebar dan via ganda menekan nilai J.

- **Explanation (EN)**: Per Black’s equation, electromigration lifetime degrades rapidly with higher current density J and temperature. Widening power rails and using redundant via arrays lowers J across bottleneck segments.
- **Explanation (ID)**: Menurut persamaan Black, umur keandalan elektromigrasi turun drastis seiring kenaikan rapat arus J dan suhu. Melebarkan jalur daya serta menambah via paralel menurunkan rapat arus di titik kritis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0012 — semiconductor_cmos | L2 (Analyze / conceptual)

- **EN Stem**: When planar silicon dioxide (SiO2) gate insulators thinned toward 1.2 nm, direct quantum-mechanical tunneling drove unacceptable gate leakage. How did transitioning to hafnium-based High-k Metal Gate (HKMG) stacks solve this constraint?
- **ID Stem**: Ketika isolator gerbang silikon dioksida (SiO2) menipis mendekati 1,2 nm, tunneling kuantum langsung menimbulkan kebocoran gerbang yang tidak dapat diterima. Bagaimana peralihan ke tumpukan High-k Metal Gate (HKMG) berbasis hafnium mengatasi kendala ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: MOSFET Gate Stack — High-k Dielectrics & Metal Gates | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** High-k dielectric films permit a thicker physical barrier while keeping gate capacitance high. | **ID:** Lapisan dielektrik high-k memberi penghalang fisik lebih tebal dengan kapasitansi tetap tinggi.
  - _Rationale EN_: Correct: Since C_ox = k * eps_0 / t, raising k allows a larger physical thickness t for the same low EOT capacitance.
  - _Rationale ID_: Benar: Karena C_ox = k * eps_0 / t, peningkatan konstanta k memungkinkan ketebalan fisik lebih besar untuk kapasitansi setara.
- [   ] `opt_1`: **EN:** Hafnium oxide becomes a room-temperature superconductor at the gate. | **ID:** Hafnium oksida menjadi superkonduktor suhu ruang pada bagian gerbang.
  - _Rationale EN_: Gate dielectrics must remain electrical insulators, not superconductors, to modulate channel inversion capacitively.
  - _Rationale ID_: Dielektrik gerbang harus tetap menjadi isolator listrik untuk memodulasi inversi kanal secara kapasitif.
- [   ] `opt_2`: **EN:** Metal gates allow physical contact with the silicon channel, bypassing capacitive field coupling altogether. | **ID:** Gerbang logam memungkinkan kontak langsung ke kanal silikon sehingga melewati kopling medan kapasitif sepenuhnya.
  - _Rationale EN_: Direct metal-to-channel contact forms a Schottky diode rather than an insulated-gate field-effect transistor.
  - _Rationale ID_: Kontak langsung logam ke kanal membentuk dioda Schottky, bukan transistor efek medan gerbang terisolasi.
- [   ] `opt_3`: **EN:** High-k films lower gate capacitance to near zero so voltage swings never charge the gate plate. | **ID:** Lapisan high-k menurunkan kapasitansi gerbang mendekati nol agar ayunan tegangan tidak pernah mengisi pelat gerbang.
  - _Rationale EN_: Strong channel inversion control requires high, not near-zero, gate capacitance per unit area.
  - _Rationale ID_: Kendali inversi kanal yang kuat justru membutuhkan kapasitansi gerbang per satuan luas yang tinggi.

- **Explanation (EN)**: Replacing SiO2 (k ≈ 3.9) with hafnium dioxide (k ≈ 20) lets engineers preserve high gate-to-channel capacitance with a physically thicker dielectric layer, suppressing exponential quantum tunneling current.
- **Explanation (ID)**: Mengganti SiO2 (k ≈ 3,9) dengan hafnium dioksida (k ≈ 20) mempertahankan kapasitansi gerbang tinggi dengan lapisan fisik lebih tebal sehingga arus tunneling kuantum turun drastis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0013 — semiconductor_cmos | L4 (Evaluate / short_case)

- **EN Stem**: An always-on wearable SoC puts its neural audio accelerator to sleep for 95% of each second. Clock gating already dropped dynamic power to 0.05 mW, yet the block still burns 4.2 mW of static leakage from VDD. Which architectural change cuts that remaining 4.2 mW during sleep?
- **ID Stem**: Sebuah SoC perangkat sandang always-on menidurkan akselerator audio neuralnya selama 95% tiap detik. Clock gating sudah menekan daya dinamis ke 0,05 mW, tetapi blok itu masih membakar 4,2 mW daya bocor statis dari VDD. Perubahan arsitektur mana yang memangkas sisa 4,2 mW saat tidur?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Power Management — Clock Gating vs MTCMOS Power Gating | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add extra clock-tree buffers inside the idle domain to absorb stray rail capacitance. | **ID:** Tambahkan buffer pohon clock ekstra di dalam domain diam untuk menyerap kapasitansi rel liar.
  - _Rationale EN_: Extra buffers add silicon area and increase static gate leakage rather than disconnecting supply rails.
  - _Rationale ID_: Penambahan buffer memperluas area gerbang yang bocor dan tidak memutus aliran arus dari rel suplai.
- [KEY] `opt_1`: **EN:** Insert high-Vt MTCMOS sleep switches to power-gate VDD rails while retaining critical state. | **ID:** Sisipkan sakelar tidur MTCMOS ber-Vt tinggi pemutus rel VDD sembari mempertahankan status kunci.
  - _Rationale EN_: Correct: Power gating disconnects virtual VDD/GND through low-leakage header/footer switches, slashing subthreshold static draw.
  - _Rationale ID_: Benar: Power gating memutus VDD/GND virtual melalui sakelar header/footer ber-Vt tinggi untuk menekan kebocoran sub-ambang.
- [   ] `opt_2`: **EN:** Halve the global PLL clock frequency further while keeping all accelerator flip-flops powered at 0.9 V. | **ID:** Kurangi lagi frekuensi clock PLL global menjadi setengah sambil membiarkan semua flip-flop akselerator tersuplai 0,9 V.
  - _Rationale EN_: Clock frequency scaling affects dynamic switching power, whereas static leakage persists whenever VDD remains connected.
  - _Rationale ID_: Penskalaan frekuensi clock hanya memengaruhi daya dinamis; kebocoran statis tetap mengalir selama VDD terhubung.
- [   ] `opt_3`: **EN:** Switch the accelerator cells from SVT to LVT transistors so wakeup latency drops by 100 ps. | **ID:** Ubah sel akselerator dari transistor SVT ke LVT agar latensi bangun turun 100 ps.
  - _Rationale EN_: Lower threshold voltage increases subthreshold leakage exponentially, worsening standby power draw.
  - _Rationale ID_: Tegangan ambang yang lebih rendah justru melipatgandakan arus bocor sub-ambang dan memperburuk daya siaga.

- **Explanation (EN)**: Clock gating only suppresses dynamic switching; static subthreshold and gate leakage continue as long as the power rail stays energized. High-Vt MTCMOS header/footer switches disconnect the virtual rail during long idle windows.
- **Explanation (ID)**: Clock gating hanya menghentikan sakelar dinamis; kebocoran statis tetap berlangsung selama rel daya terhubung. Sakelar power-gating MTCMOS ber-Vt tinggi memutus rel virtual saat waktu diam panjang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0014 — digital_logic | L2 (Apply / analytical)

- **EN Stem**: An FPGA ASIC prototype restricts a safety interlock block to 2-input NAND gates to match cell layout pitch. Applying De Morgan’s theorem to Y = (A · B) + (C · D), which 3-gate NAND network produces the exact Boolean function Y?
- **ID Stem**: Sebuah purwarupa ASIC membatasi blok pengaman ke gerbang NAND 2-masukan agar sesuai dengan lebar tata letak sel. Dengan menerapkan teorema De Morgan pada Y = (A · B) + (C · D), jaringan 3-gerbang NAND mana yang menghasilkan fungsi Boolean Y yang tepat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Boolean Algebra, De Morgan’s Laws & Universal Gates | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Chain NAND(A, C) with NAND(B, D) into an inverted-output 2-input NAND gate. | **ID:** Rangkai NAND(A, C) dengan NAND(B, D) ke gerbang NAND 2-masukan berkeluaran terbalik.
  - _Rationale EN_: Pairing (A,C) and (B,D) alters the product terms to (A·C)+(B·D) and adds an extra inversion.
  - _Rationale ID_: Memasangkan (A,C) dan (B,D) mengubah suku produk menjadi (A·C)+(B·D) serta membalik hasil akhirnya.
- [   ] `opt_1`: **EN:** Connect NAND(A, B) and NAND(C, D) into an AND gate to cancel the internal inversions. | **ID:** Hubungkan NAND(A, B) dan NAND(C, D) ke gerbang AND guna meniadakan inversi internal.
  - _Rationale EN_: ANDing NAND outputs gives NOT(A·B) · NOT(C·D), which equals NOT(A·B + C·D) rather than Y.
  - _Rationale ID_: Meng-AND-kan keluaran NAND menghasilkan NOT(A·B + C·D) alih-alih fungsi Y yang diinginkan.
- [KEY] `opt_2`: **EN:** Feed NAND(A, B) and NAND(C, D) directly into a third 2-input NAND gate stage. | **ID:** Hubungkan keluaran NAND(A, B) dan NAND(C, D) langsung ke tahap gerbang NAND ketiga.
  - _Rationale EN_: Correct: NAND(NAND(A,B), NAND(C,D)) = NOT(NOT(A·B) · NOT(C·D)) = (A·B) + (C·D) by De Morgan’s law.
  - _Rationale ID_: Benar: NAND(NAND(A,B), NAND(C,D)) = NOT(NOT(A·B) · NOT(C·D)) = (A·B) + (C·D) menurut hukum De Morgan.
- [   ] `opt_3`: **EN:** Feed NAND(A, B) and NAND(C, D) into a 2-input NOR gate with both inputs inverted. | **ID:** Hubungkan keluaran NAND(A, B) dan NAND(C, D) ke gerbang NOR 2-masukan dengan kedua masukan dibalik.
  - _Rationale EN_: Inverting NAND outputs yields (A·B) and (C·D), and NORing them gives NOT((A·B)+(C·D)), which is the complement of Y.
  - _Rationale ID_: Membalik keluaran NAND lalu memasukkannya ke NOR menghasilkan komplemen dari Y, bukan Y.

- **Explanation (EN)**: By double negation and De Morgan’s theorem, (A·B) + (C·D) = NOT(NOT(A·B) · NOT(C·D)). Thus a two-level NAND-NAND structure directly implements any two-level Sum-of-Products expression.
- **Explanation (ID)**: Melalui negasi ganda dan teorema De Morgan, (A·B) + (C·D) = NOT(NOT(A·B) · NOT(C·D)), sehingga struktur dua tingkat NAND-NAND langsung mewujudkan ekspresi Sum-of-Products.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0015 — digital_logic | L3 (Analyze / analytical)

- **EN Stem**: An asynchronous bus decoder implements F(A, B, C) = A·B + A’·C, which glitches momentarily to 0 when B = C = 1 and input A transitions from 1 to 0. How should the designer modify the K-map cover to eliminate this static-1 hazard?
- **ID Stem**: Sebuah dekoder bus asinkron mengimplementasikan F(A, B, C) = A·B + A’·C, yang mengalami glitch sesaat ke 0 saat B = C = 1 dan masukan A beralih dari 1 ke 0. Bagaimana perancang harus memodifikasi cakupan peta Karnaugh untuk menghilangkan static-1 hazard ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Karnaugh Map Minimization & Combinational Hazards | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Replace A’·C with (A’ + C) to balance inverter propagation delay. | **ID:** Ganti suku A’·C dengan (A’ + C) guna menyeimbangkan tunda inverter.
  - _Rationale EN_: Substituting (A’ + C) alters the Boolean truth table of F whenever A = 0 and C = 0.
  - _Rationale ID_: Mengganti A’·C dengan (A’ + C) mengubah tabel kebenaran fungsi F saat A = 0 dan C = 0.
- [   ] `opt_1`: **EN:** Insert a slower inverter before A’·C so both OR inputs arrive simultaneously on falling edges. | **ID:** Sisipkan inverter lebih lambat sebelum A’·C agar kedua masukan OR tiba serentak saat tepi turun.
  - _Rationale EN_: Matching delay on falling A transitions creates a glitch on rising A transitions under PVT variations.
  - _Rationale ID_: Menyamakan tunda hanya pada tepi turun justru menimbulkan glitch saat tepi naik atau perubahan variasi PVT.
- [   ] `opt_2`: **EN:** Drop the A·B term completely and rely on dynamic charge retention at the OR gate output. | **ID:** Hapus suku A·B sepenuhnya dan andalkan penyimpanan muatan dinamis pada keluaran gerbang OR.
  - _Rationale EN_: Dropping A·B breaks functional correctness when A = 1, B = 1, and C = 0.
  - _Rationale ID_: Menghapus A·B merusak kebenaran logika fungsi ketika A = 1, B = 1, dan C = 0.
- [KEY] `opt_3`: **EN:** Add the redundant consensus product term B·C so one loop stays 1 while A switches. | **ID:** Tambahkan suku produk konsensus B·C agar satu lingkar tetap bernilai 1 saat A beralih.
  - _Rationale EN_: Correct: The consensus term B·C overlaps both adjacent K-map 1-cells (A·B·C and A’·B·C), holding output high while A switches.
  - _Rationale ID_: Benar: Suku konsensus B·C menjembatani dua sel bernilai 1 yang bertetangga di K-map sehingga keluaran tetap tinggi saat A berubah.

- **Explanation (EN)**: A static-1 hazard occurs when an input change switches between two disjoint K-map prime implicant loops. Adding the consensus term (B·C) overlaps both cells and keeps the OR gate asserted throughout the transition.
- **Explanation (ID)**: Static-1 hazard terjadi ketika perubahan satu masukan berpindah antar dua lingkar implikant prima yang terpisah di K-map. Menambahkan suku konsensus (B·C) menjembatani keduanya sehingga keluaran tetap stabil bernilai 1.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0016 — digital_logic | L4 (Evaluate / analytical)

- **EN Stem**: Scaling an integer ALU from 16 bits to 64 bits causes a Ripple-Carry Adder (RCA) to miss the 1.2 ns Execute-stage target because carry delay quadruples. Why does switching to a hierarchical Carry-Lookahead Adder (CLA) resolve this bottleneck?
- **ID Stem**: Penskalaan ALU bilangan bulat dari 16 bit ke 64 bit membuat Ripple-Carry Adder (RCA) gagal memenuhi target tahap Execute 1,2 ns karena tunda carry naik empat kali lipat. Mengapa beralih ke Carry-Lookahead Adder (CLA) hierarkis mengatasi hambatan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Computer Arithmetic — Ripple-Carry vs Carry-Lookahead Adders | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** CLA computes group Generate/Propagate carries in parallel, cutting delay to O(log n). | **ID:** CLA menghitung sinyal carry Generate/Propagate paralel sehingga tunda turun menjadi O(log n).
  - _Rationale EN_: Correct: Hierarchical G/P lookahead trees derive upper-bit carries without waiting sequentially through every lower full adder.
  - _Rationale ID_: Benar: Pohon lookahead G/P hierarkis menurunkan carry bit atas tanpa menunggu berurutan lewat tiap full adder bawah.
- [   ] `opt_1`: **EN:** CLA drops upper 32-bit carries, trading rounding noise for O(1) speed. | **ID:** CLA membuang carry 32 bit atas dan menukarnya dengan galat demi O(1).
  - _Rationale EN_: Integer ALUs require exact arithmetic; CLA computes exact carries using parallel prefix/lookahead logic.
  - _Rationale ID_: ALU bilangan bulat wajib menghasilkan aritmetika persis; CLA menghitung carry secara tepat lewat logika lookahead.
- [   ] `opt_2`: **EN:** CLA executes one byte per clock edge using a 4-stage pipeline, masking gate delay behind four cycles. | **ID:** CLA mengeksekusi satu byte per tepi clock memakai pipeline 4 tahap untuk menyembunyikan tunda gerbang.
  - _Rationale EN_: A single-cycle CLA finishes in one Execute cycle; multi-cycle byte serialization increases CPI latency.
  - _Rationale ID_: CLA satu siklus tuntas dalam satu siklus Execute; serialisasi multi-siklus justru menaikkan latensi CPI.
- [   ] `opt_3`: **EN:** CLA replaces all XOR sum gates with passive wire junctions so bits sum without gate propagation delay. | **ID:** CLA mengganti seluruh gerbang XOR penjumlah dengan sambungan kabel pasif tanpa tunda rambat gerbang.
  - _Rationale EN_: CLA still requires XOR gates for sum formation; passive wires cannot perform binary addition.
  - _Rationale ID_: CLA tetap memakai gerbang XOR untuk membentuk bit penjumlahan; kabel pasif tidak dapat menjumlahkan biner.

- **Explanation (EN)**: In an n-bit Ripple-Carry Adder, the carry must ripple sequentially through all n stages (O(n)). A hierarchical Carry-Lookahead or parallel-prefix adder precomputes Generate (G_i = A_i·B_i) and Propagate (P_i = A_i⊕B_i) in O(log n) logic levels.
- **Explanation (ID)**: Pada Ripple-Carry Adder n-bit, carry merambat berurutan melewati n tahap (O(n)). Carry-Lookahead hierarkis menghitung sinyal Generate dan Propagate secara paralel sehingga kedalaman logika turun menjadi O(log n).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0017 — digital_logic | L2 (Apply / conceptual)

- **EN Stem**: An embedded FPGA soft-logic block implements F(A, B, C) using a single 4:1 multiplexer with select lines S1 = A and S0 = B. How are the four data inputs D0 through D3 configured to realize any 3-variable Boolean function?
- **ID Stem**: Sebuah blok logika FPGA mengimplementasikan F(A, B, C) memakai satu multiplexer 4:1 dengan jalur pemilih S1 = A dan S0 = B. Bagaimana keempat masukan data D0 hingga D3 dikonfigurasi agar mampu mewujudkan sembarang fungsi Boolean 3-variabel?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Combinational Modules — Multiplexers & Shannon Expansion | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Connect C to S1 and S0 while rotating A and B on the four data pins. | **ID:** Hubungkan C ke S1 dan S0 sembari memutar A dan B di empat pin data.
  - _Rationale EN_: Driving both select lines with C collapses the 4:1 MUX into a 2:1 selector between D0 and D3 only.
  - _Rationale ID_: Menghubungkan kedua jalur pemilih ke C menyusutkan MUX 4:1 menjadi pemilih 2:1 antara D0 dan D3 saja.
- [KEY] `opt_1`: **EN:** Drive data inputs D0–D3 with 0, 1, C, or C’ matching F’s cofactor per (A, B) row. | **ID:** Sambungkan masukan D0–D3 ke 0, 1, C, atau C’ sesuai nilai kofaktor F tiap baris (A, B).
  - _Rationale EN_: Correct: By Shannon expansion, fixing (A, B) reduces F to a 1-variable function of C (0, 1, C, or C’).
  - _Rationale ID_: Benar: Berdasarkan ekspansi Shannon, mengunci (A, B) mereduksi F menjadi fungsi 1-variabel dari C (0, 1, C, atau C’).
- [   ] `opt_2`: **EN:** Tie all four data inputs to VDD and feed variable C into an asynchronous clear pin on the MUX. | **ID:** Hubungkan keempat masukan data ke VDD dan masukkan variabel C ke pin clear asinkron pada MUX.
  - _Rationale EN_: Standard combinational multiplexers do not have an asynchronous clear pin, and tying all inputs high ignores C.
  - _Rationale ID_: Multiplexer kombinasional standar tidak memiliki pin clear asinkron, dan menyambung semua ke VDD mengabaikan C.
- [   ] `opt_3`: **EN:** Drive D0 and D1 with A’ and B’, leaving D2 and D3 floating in high-impedance tri-state. | **ID:** Dorong D0 dan D1 dengan A’ dan B’, sementara D2 dan D3 dibiarkan mengambang dalam kondisi tri-state.
  - _Rationale EN_: Leaving MUX data inputs floating causes undefined noise levels and ignores variable C completely.
  - _Rationale ID_: Membiarkan masukan data mengambang memicu derau tak menentu dan sama sekali mengabaikan variabel C.

- **Explanation (EN)**: Shannon expansion decomposes F(A, B, C) around (A, B) into four cofactors, each depending solely on C—which takes only values {0, 1, C, C’} on the four data inputs of a 4:1 MUX.
- **Explanation (ID)**: Ekspansi Shannon menguraikan F(A, B, C) berdasarkan pemilih (A, B) menjadi empat kofaktor yang hanya bergantung pada C, yakni salah satu dari {0, 1, C, C’} pada pin D0–D3 MUX 4:1.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0018 — digital_logic | L1 (Understand / conceptual)

- **EN Stem**: A junior RTL designer accidentally infers a level-sensitive D latch instead of a positive-edge-triggered D flip-flop inside a counter loop. Why can a level-sensitive latch corrupt the counter during a single high clock pulse?
- **ID Stem**: Seorang perancang RTL pemula tidak sengaja menyintesis D latch peka-level alih-alih D flip-flop pemicu-tepi naik di dalam loop pencacah. Mengapa latch peka-level dapat merusak nilai pencacah selama satu pulsa clock tinggi?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Sequential Logic — Latches vs Edge-Triggered Flip-Flops | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Level-sensitive latches invert D internally whenever clock drops under 100 MHz. | **ID:** Latch peka-level membalik masukan D internal saat clock di bawah 100 MHz.
  - _Rationale EN_: D latches do not invert data based on clock frequency; the failure stems from continuous transparency.
  - _Rationale ID_: D latch tidak membalik data berdasarkan frekuensi clock; kegagalan berasal dari sifat transparansinya.
- [   ] `opt_1`: **EN:** Latches disconnect Q into high-Z whenever the clock is low, wiping stored state between cycles. | **ID:** Latch memutus keluaran Q menjadi high-Z saat clock rendah sehingga menghapus status tersimpan antar siklus.
  - _Rationale EN_: When clock is low, a D latch holds its previously captured state rather than entering high-Z.
  - _Rationale ID_: Saat clock rendah, D latch menahan status terakhir yang tertangkap alih-alih masuk kondisi high-Z.
- [KEY] `opt_2`: **EN:** High clock keeps the level-sensitive latch transparent, letting outputs race around the loop. | **ID:** Clock tinggi menjaga latch peka-level tetap transparan sehingga keluaran berputar ulang di loop.
  - _Rationale EN_: Correct: Level-sensitive transparency lets feedback circulate through the adder multiple times within one high clock phase.
  - _Rationale ID_: Benar: Transparansi peka-level membuat umpan balik berputar melewati penjumlah berkali-kali dalam satu fase clock tinggi.
- [   ] `opt_3`: **EN:** A D latch only updates on falling clock edges, doubling the counter period relative to the clock. | **ID:** D latch hanya memperbarui keluaran pada tepi turun clock sehingga menggandakan periode pencacah.
  - _Rationale EN_: Latches are level-sensitive rather than falling-edge triggered; updating once per falling edge would not race.
  - _Rationale ID_: Latch peka terhadap level, bukan pemicu tepi turun; pembaruan sekali per tepi turun justru tidak menyebabkan race.

- **Explanation (EN)**: A master-slave edge-triggered flip-flop isolates input from output except at the clock edge. A level-sensitive latch stays transparent for the entire active clock level, allowing feedback signals to race repeatedly.
- **Explanation (ID)**: Flip-flop pemicu-tepi master-slave mengisolasi masukan dari keluaran kecuali pada tepi clock. Latch peka-level tetap transparan sepanjang level aktif clock sehingga sinyal umpan balik dapat berlomba berulang kali.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0019 — digital_logic | L2 (Apply / quantitative)

- **EN Stem**: A critical pipeline path has launch flip-flop clock-to-Q delay T_cq = 0.25 ns, combinational logic delay T_comb = 1.65 ns, capture setup time T_setup = 0.20 ns, and beneficial positive clock skew T_skew = +0.10 ns (capture arrives 0.10 ns after launch). What is the minimum valid clock period and maximum frequency?
- **ID Stem**: Sebuah jalur kritis pipeline memiliki tunda clock-to-Q peluncur T_cq = 0,25 ns, tunda logika kombinasional T_comb = 1,65 ns, waktu setup penangkap T_setup = 0,20 ns, serta clock skew positif menguntungkan T_skew = +0,10 ns (penangkap tiba 0,10 ns lebih lambat). Berapa periode clock minimum yang sah dan frekuensi maksimumnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Static Timing Analysis — Setup Constraints & Clock Skew | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** T_clk = 2.20 ns (F_max = 454.5 MHz) | **ID:** T_clk = 2,20 ns (F_max = 454,5 MHz)
  - _Rationale EN_: 2.20 ns adds +0.10 ns skew instead of subtracting beneficial positive skew from required cycle time.
  - _Rationale ID_: 2,20 ns menambahkan skew +0,10 ns alih-alih menguranginya saat clock penangkap tiba lebih lambat.
- [   ] `opt_1`: **EN:** T_clk = 1.80 ns (F_max = 555.6 MHz) | **ID:** T_clk = 1,80 ns (F_max = 555,6 MHz)
  - _Rationale EN_: 1.80 ns omits the 0.20 ns setup margin required before the capture clock edge.
  - _Rationale ID_: 1,80 ns melupakan margin setup 0,20 ns sebelum tepi clock penangkap.
- [   ] `opt_2`: **EN:** T_clk = 1.60 ns (F_max = 625 MHz) | **ID:** T_clk = 1,60 ns (F_max = 625 MHz)
  - _Rationale EN_: 1.60 ns omits both T_cq and T_setup, violating the capture register setup window.
  - _Rationale ID_: 1,60 ns mengabaikan T_cq dan T_setup sehingga melanggar jendela setup register penangkap.
- [KEY] `opt_3`: **EN:** T_clk = 2.00 ns (F_max = 500 MHz) | **ID:** T_clk = 2,00 ns (F_max = 500 MHz)
  - _Rationale EN_: Correct: T_clk >= 0.25 + 1.65 + 0.20 - 0.10 = 2.00 ns, so F_max = 1 / 2.00 ns = 500 MHz.
  - _Rationale ID_: Benar: T_clk >= 0,25 + 1,65 + 0,20 - 0,10 = 2,00 ns sehingga F_max = 1 / 2,00 ns = 500 MHz.

- **Explanation (EN)**: Because the capture clock arrives 0.10 ns later than the launch clock, the data path gains 0.10 ns of extra propagation time: T_clk >= 0.25 + 1.65 + 0.20 - 0.10 = 2.00 ns, yielding F_max = 500 MHz.
- **Explanation (ID)**: Karena clock penangkap tiba 0,10 ns lebih lambat daripada peluncur, jalur data memperoleh tambahan waktu 0,10 ns: T_clk >= 0,25 + 1,65 + 0,20 - 0,10 = 2,00 ns, menghasilkan F_max = 500 MHz.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0020 — digital_logic | L3 (Analyze / situational_judgment)

- **EN Stem**: During post-silicon bring-up, a 64-bit shift register fails intermittently with corrupted adjacent bits; engineers drop the clock from 1.2 GHz down to 10 MHz, yet the exact same failure persists. What timing defect explains this and how is it fixed in the next metal spin?
- **ID Stem**: Saat uji bawa-naik pasca-silikon, register geser 64-bit gagal berkala dengan bit bersebelahan rusak; insinyur menurunkan clock dari 1,2 GHz ke 10 MHz, tetapi kegagalan sama persis tetap terjadi. Cacat pewaktuan apa yang menjelaskannya dan bagaimana perbaikannya pada putaran masker berikutnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Static Timing Analysis — Hold Constraints & Delay Padding | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** A same-edge hold violation; insert delay buffers along the fast D combinational path. | **ID:** Pelanggaran hold pada tepi clock yang sama; sisipkan buffer tunda di jalur D cepat.
  - _Rationale EN_: Correct: Hold violations depend on T_cq + T_comb_min >= T_hold + T_skew, not T_clk, so slowing frequency never helps.
  - _Rationale ID_: Benar: Pelanggaran hold bergantung pada T_cq + T_comb_min >= T_hold + T_skew, bukan T_clk, sehingga menurunkan frekuensi tidak menolong.
- [   ] `opt_1`: **EN:** A setup violation on the slowest path; fix by raising core VDD 100 mV. | **ID:** Pelanggaran setup di jalur lambat; perbaiki dengan menaikkan VDD 100 mV.
  - _Rationale EN_: Setup violations disappear when the clock period is lengthened from 0.83 ns to 100 ns (10 MHz).
  - _Rationale ID_: Pelanggaran setup akan langsung hilang saat periode clock diperpanjang dari 0,83 ns ke 100 ns (10 MHz).
- [   ] `opt_2`: **EN:** Excessive dynamic IR drop from high frequency; fix it by widening clock-tree routing capacitance. | **ID:** IR drop dinamis berlebih akibat frekuensi tinggi; perbaiki dengan memperbesar kapasitansi jalur pohon clock.
  - _Rationale EN_: Dropping frequency 120x to 10 MHz eliminates dynamic IR drop; persistent failure points to a hold race.
  - _Rationale ID_: Penurunan frekuensi 120 kali ke 10 MHz menghilangkan IR drop dinamis; gagal persisten menandakan balapan hold.
- [   ] `opt_3`: **EN:** Insufficient DRAM refresh rate; fix it by doubling the memory controller tREFI timer. | **ID:** Laju penyegaran DRAM tidak cukup; perbaiki dengan menggandakan pewaktu tREFI pengendali memori.
  - _Rationale EN_: Shift registers use static SRAM-style edge-triggered flip-flops, not dynamic 1T1C DRAM cells.
  - _Rationale ID_: Register geser memakai flip-flop pemicu-tepi statis, bukan sel DRAM 1T1C yang butuh penyegaran.

- **Explanation (EN)**: Hold timing ensures new data launched at edge N does not overwrite the capture flip-flop before T_hold after that same edge N. Because both launch and capture reference the same edge, T_clk cancels out and only adding min-path delay or cutting skew fixes it.
- **Explanation (ID)**: Pewaktuan hold memastikan data baru dari tepi N tidak menimpa flip-flop penangkap sebelum T_hold usai pada tepi N yang sama. Karena memakai tepi yang sama, periode T_clk tidak berpengaruh dan wajib diatasi dengan buffer tunda jalur cepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0021 — digital_logic | L4 (Evaluate / short_case)

- **EN Stem**: An audio codec running at 48 MHz passes a 6-bit binary write pointer directly into a 133 MHz DMA engine through parallel 2-FF synchronizers, occasionally jumping to garbage addresses. Why do parallel 2-FF synchronizers fail on a raw binary pointer?
- **ID Stem**: Sebuah codec audio berkecepatan 48 MHz mengirim pointer tulis biner 6-bit langsung ke mesin DMA 133 MHz melalui sinkroniser 2-FF paralel, yang sesekali melompat ke alamat acak. Mengapa sinkroniser 2-FF paralel gagal pada pointer biner mentah?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Clock Domain Crossing, Metastability & Gray-Coded FIFOs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Six parallel synchronizers share a reset pin clearing the FIFO on matches. | **ID:** Enam sinkroniser paralel berbagi pin reset yang mengosongkan FIFO.
  - _Rationale EN_: Shared reset lines do not trigger self-clearing on matching bit values.
  - _Rationale ID_: Jalur reset bersama tidak otomatis menghapus isi FIFO saat dua bit bernilai sama.
- [KEY] `opt_1`: **EN:** Clock skew samples multi-bit binary rollovers unevenly; Gray pointers flip one bit per step. | **ID:** Skew clock menyampel rollover biner tak merata; pointer kode Gray hanya mengubah satu bit.
  - _Rationale EN_: Correct: When 011111 transitions to 100000, skew across synchronizers samples mixed bits; Gray-code pointers change 1 bit per step.
  - _Rationale ID_: Benar: Saat 011111 berubah ke 100000, skew antar sinkroniser menyampel bit campuran; kode Gray hanya mengubah 1 bit per langkah.
- [   ] `opt_2`: **EN:** A 2-FF synchronizer inverts odd bits every alternate clock cycle unless an odd-parity gate is appended. | **ID:** Sinkroniser 2-FF membalik bit ganjil tiap siklus selang-seling kecuali ditambahkan gerbang paritas ganjil.
  - _Rationale EN_: Flip-flops sample and hold D without selective bit inversion; the issue is multi-bit coherence across skew.
  - _Rationale ID_: Flip-flop menyampel nilai D tanpa membalik bit tertentu; masalahnya adalah koherensi antar bit saat melintasi domain.
- [   ] `opt_3`: **EN:** The 133 MHz domain runs too fast for 48 MHz signals, causing hold violations on every single bit. | **ID:** Domain 133 MHz berjalan terlalu cepat bagi sinyal 48 MHz sehingga memicu pelanggaran hold pada setiap bit.
  - _Rationale EN_: Asynchronous clocks always violate setup/hold occasionally; 2-FF synchronizers handle single-bit metastability resolution.
  - _Rationale ID_: Clock asinkron memang sesekali melanggar setup/hold; sinkroniser 2-FF meredam metastabilitas per satu bit.

- **Explanation (EN)**: When a binary counter rolls over (e.g., 011111 to 100000), small wire skew or metastability resolution differences cause some bits to settle to the old value and others to the new value. Converting pointers to Gray code limits each increment to a single bit change.
- **Explanation (ID)**: Saat pencacah biner bergulir (misal 011111 ke 100000), perbedaan tunda atau metastabilitas membuat sebagian bit menangkap nilai lama dan sebagian nilai baru. Mengubah pointer ke kode Gray membatasi perubahan hanya satu bit per langkah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0022 — digital_logic | L1 (Understand / conceptual)

- **EN Stem**: An I2C controller designer compares a Moore FSM against a Mealy FSM for driving an external SDA acknowledgment line. What trade-off distinguishes the Moore FSM from the Mealy alternative?
- **ID Stem**: Seorang perancang pengendali I2C membandingkan FSM Moore dengan FSM Mealy untuk menggerakkan jalur pengakuan SDA eksternal. Pertukaran sifat apa yang membedakan FSM Moore dari alternatif Mealy?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Finite State Machines — Mealy vs Moore Models | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Mealy outputs update strictly after the next rising clock edge, making Mealy slower than Moore. | **ID:** Keluaran Mealy baru diperbarui setelah tepi naik clock berikutnya sehingga Mealy lebih lambat dari Moore.
  - _Rationale EN_: Mealy outputs respond combinationally within the same cycle as an input change, making Mealy faster rather than slower.
  - _Rationale ID_: Keluaran Mealy merespons secara kombinasional dalam siklus yang sama dengan masukan sehingga lebih cepat daripada Moore.
- [   ] `opt_1`: **EN:** Moore machines eliminate state flip-flops entirely by storing transitions inside combinational XOR gates. | **ID:** Mesin Moore meniadakan flip-flop status sepenuhnya dengan menyimpan transisi di dalam gerbang XOR kombinasional.
  - _Rationale EN_: Both Mealy and Moore FSMs require state flip-flops to remember prior history.
  - _Rationale ID_: Baik FSM Mealy maupun Moore tetap membutuhkan flip-flop status untuk menyimpan riwayat keadaan.
- [KEY] `opt_2`: **EN:** Moore outputs depend solely on state registers, trading 1-cycle latency for immunity. | **ID:** Keluaran Moore bergantung murni pada register status sehingga kebal glitch.
  - _Rationale EN_: Correct: Registered Moore outputs change strictly on clock edges, whereas Mealy combinational paths react immediately to input changes.
  - _Rationale ID_: Benar: Keluaran Moore berubah tepat pada tepi clock, sedangkan jalur kombinasional Mealy bereaksi langsung terhadap perubahan masukan.
- [   ] `opt_3`: **EN:** Moore FSMs cannot encode more than two states without using asynchronous SR latches. | **ID:** FSM Moore tidak dapat menyandikan lebih dari dua status tanpa memakai latch SR asinkron.
  - _Rationale EN_: Moore FSMs scale to arbitrarily large state counts using standard edge-triggered D flip-flops.
  - _Rationale ID_: FSM Moore dapat menyandikan jumlah status tak terbatas memakai flip-flop D pemicu-tepi standar.

- **Explanation (EN)**: A Moore FSM computes outputs purely from its state flip-flops, preventing raw input noise from propagating asynchronously to outputs, though reacting one clock cycle later than a combinational Mealy output.
- **Explanation (ID)**: FSM Moore menghitung keluaran semata-mata dari flip-flop status sehingga kebal terhadap glitch masukan asinkron, meski merespons satu siklus clock lebih lambat daripada keluaran Mealy.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0023 — digital_logic | L4 (Evaluate / analytical)

- **EN Stem**: An FPGA engineer targets a 16-state link-training controller inside an architecture where each logic slice pairs ample flip-flops with 4-input LUTs. Why does one-hot encoding often achieve higher clock frequency than compact 4-bit binary encoding?
- **ID Stem**: Seorang insinyur FPGA merancang pengendali pelatihan tautan 16-status pada arsitektur yang memasangkan banyak flip-flop dengan LUT 4-masukan. Mengapa penyandian one-hot sering mencapai frekuensi clock lebih tinggi dibanding biner 4-bit yang ringkas?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: FSM Synthesis — Binary, Gray & One-Hot State Assignment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** One-hot encoding reduces total flip-flop count to 4 while eliminating illegal unused states. | **ID:** Penyandian one-hot menurunkan jumlah total flip-flop menjadi 4 sekaligus meniadakan status tak terpakai.
  - _Rationale EN_: One-hot uses N flip-flops for N states (16 instead of 4) and actually leaves 2^16 - 16 invalid patterns.
  - _Rationale ID_: One-hot memakai N flip-flop untuk N status (16 alih-alih 4) dan justru menyisakan banyak pola bit tak terpakai.
- [   ] `opt_1`: **EN:** Binary encoding triggers hold violations whenever two state bits flip from 0111 to 1000 simultaneously. | **ID:** Penyandian biner memicu pelanggaran hold setiap kali dua bit status berubah dari 0111 ke 1000 bersamaan.
  - _Rationale EN_: Synchronous state registers update cleanly on clock edges without causing hold races inside a single clock domain.
  - _Rationale ID_: Register status sinkron diperbarui serentak pada tepi clock tanpa memicu pelanggaran hold dalam satu domain clock.
- [   ] `opt_2`: **EN:** One-hot state machines run asynchronously without a clock tree, eliminating setup constraints. | **ID:** Mesin status one-hot berjalan asinkron tanpa pohon clock sehingga menghapus batasan waktu setup.
  - _Rationale EN_: One-hot FSMs remain fully synchronous and still obey setup and hold checks across state transitions.
  - _Rationale ID_: FSM one-hot tetap bersifat sinkron penuh dan tetap tunduk pada pemeriksaan setup serta hold.
- [KEY] `opt_3`: **EN:** Each state check tests a single flip-flop bit, slashing next-state combinational decode depth. | **ID:** Setiap pemeriksaan status cukup menguji satu bit flip-flop sehingga memangkas kedalaman logika dekode status berikutnya.
  - _Rationale EN_: Correct: One-hot trades extra flip-flops (16 vs 4) for minimal combinational logic per state transition and output.
  - _Rationale ID_: Benar: One-hot menukar jumlah flip-flop lebih banyak (16 vs 4) demi kedalaman gerbang dekode yang jauh lebih pendek.

- **Explanation (EN)**: In register-rich FPGA fabrics, one-hot encoding assigns one flip-flop per state so output and next-state equations read single state bits rather than wide multi-bit decoders, shortening critical paths.
- **Explanation (ID)**: Pada FPGA yang kaya register, penyandian one-hot memberi satu flip-flop per status sehingga logika keluaran dan transisi cukup membaca satu bit tanpa dekoder lebar, memperpendek jalur kritis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0024 — digital_logic | L3 (Analyze / situational_judgment)

- **EN Stem**: During RTL linting of an internal SoC peripheral bus, the signoff tool rejects multiple internal tri-state buffers sharing one data line and flags them for multiplexer replacement. Why do modern ASIC flows prohibit internal on-die tri-state buses?
- **ID Stem**: Saat pemeriksaan lint RTL pada bus periferal internal SoC, alat signoff menolak beberapa buffer tri-state internal yang berbagi satu jalur data dan menandainya agar diganti multiplexer. Mengapa alur ASIC modern melarang bus tri-state internal di dalam chip?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Digital Interconnects — Multiplexed Buses vs Tri-State Drivers | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Enable skew causes rail-to-rail contention, and floating Z buses leak current downstream. | **ID:** Skew sinyal enable memicu tabrakan rel daya, dan bus Z mengambang membocorkan arus hilir.
  - _Rationale EN_: Correct: Overlapping tri-state enables short VDD to GND, and undriven Z nodes float to mid-rail voltages causing crowbar current.
  - _Rationale ID_: Benar: Sinyal enable yang tumpang tindih menghubungsingkatkan VDD-GND, dan jalur mengambang Z menarik arus bocor pada gerbang hilir.
- [   ] `opt_1`: **EN:** Tri-state buffers operate twice as slowly as 16-input ripple adders at sub-28nm nodes. | **ID:** Buffer tri-state bekerja dua kali lebih lambat daripada penjumlah ripple 16-masukan pada simpul di bawah 28 nm.
  - _Rationale EN_: The objection is electrical contention, testability (DFT/scan), and floating-input leakage rather than adder speed.
  - _Rationale ID_: Alasan pelarangan adalah risiko hubung singkat, uji pindai DFT, dan kebocoran simpul mengambang, bukan kecepatan penjumlah.
- [   ] `opt_2`: **EN:** Standard CMOS processes cannot fabricate pMOS transistors inside tri-state output stages. | **ID:** Proses CMOS standar tidak mampu memfabrikasi transistor pMOS di dalam tahap keluaran tri-state.
  - _Rationale EN_: External I/O pads routinely implement bidirectional tri-state CMOS drivers; only internal core buses avoid them.
  - _Rationale ID_: Pin I/O eksternal tetap memakai penggerak tri-state CMOS dua arah; larangan hanya berlaku untuk bus internal inti.
- [   ] `opt_3`: **EN:** Multiplexers eliminate all interconnect metal resistance across long SoC floorplans. | **ID:** Multiplexer meniadakan seluruh resistansi logam interkoneksi pada tata letak SoC yang panjang.
  - _Rationale EN_: Multiplexers still traverse resistive metal wires and require repeater buffers over long distances.
  - _Rationale ID_: Multiplexer tetap melewati jalur logam resistif dan memerlukan repeater untuk jarak jauh.

- **Explanation (EN)**: On-die tri-state buses complicate static timing, DFT scan testing, and power integrity: overlapping enables short rails together, while all-off Z states float receiver inputs to mid-rail.
- **Explanation (ID)**: Bus tri-state internal menyulitkan analisis pewaktuan, uji DFT, serta integritas daya: sinyal enable yang tumpang tindih memicu arus singkat, sedangkan kondisi mengambang membiarkan gerbang penerima di tegangan tengah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0025 — digital_logic | L3 (Analyze / quantitative)

- **EN Stem**: Unlike a 6T SRAM cell that holds bits via cross-coupled inverters, a 1T1C DRAM cell leaks capacitor charge and must be refreshed. A DRAM rank containing 8,192 rows refreshes all rows every 64 ms (tREFW), with each row refresh blocking access for 260 ns (tRFC). What percentage of total time is spent refreshing?
- **ID Stem**: Berbeda dengan sel SRAM 6T yang menahan bit lewat inverter silang, sel DRAM 1T1C membocorkan muatan kapasitor sehingga wajib disegarkan. Sebuah rank DRAM berisi 8.192 baris menyegarkan seluruh baris tiap 64 ms (tREFW), dengan tiap penyegaran baris memblokir akses selama 260 ns (tRFC). Berapa persentase waktu total yang terpakai untuk penyegaran?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Memory Cell Design — 6T SRAM vs 1T1C DRAM Refresh Trade-offs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 12.80% | **ID:** 12,80%
  - _Rationale EN_: 12.80% applies a 1,000 ns tRFC instead of the stated 260 ns.
  - _Rationale ID_: 12,80% memakai tRFC 1.000 ns alih-alih 260 ns yang tertera pada skenario.
- [KEY] `opt_1`: **EN:** 3.33% | **ID:** 3,33%
  - _Rationale EN_: Correct: Total refresh time = 8,192 * 260 ns = 2,129,920 ns = 2.12992 ms; 2.12992 / 64 ms = 3.328% ≈ 3.33%.
  - _Rationale ID_: Benar: Total waktu penyegaran = 8.192 * 260 ns = 2,12992 ms; 2,12992 / 64 ms = 3,328% ≈ 3,33%.
- [   ] `opt_2`: **EN:** 0.41% | **ID:** 0,41%
  - _Rationale EN_: 0.41% divides by 1,024 rows instead of 8,192 rows (an 8x underestimate).
  - _Rationale ID_: 0,41% membagi dengan 1.024 baris alih-alih 8.192 baris (kekurangan faktor 8).
- [   ] `opt_3`: **EN:** 6.66% | **ID:** 6,66%
  - _Rationale EN_: 6.66% doubles the refresh duty cycle (e.g., assuming a 32 ms high-temperature retention window).
  - _Rationale ID_: 6,66% menggandakan siklus penyegaran (seperti jendela retensi suhu tinggi 32 ms).

- **Explanation (EN)**: Each 64 ms retention interval requires 8,192 row-refresh cycles of 260 ns each, consuming 2.13 ms out of 64 ms (3.33%)—the density-for-availability trade-off of 1T1C DRAM versus 6T SRAM.
- **Explanation (ID)**: Setiap interval retensi 64 ms memerlukan 8.192 siklus penyegaran baris masing-masing 260 ns, menghabiskan 2,13 ms dari 64 ms (3,33%) sebagai konsekuensi kepadatan DRAM 1T1C dibanding SRAM 6T.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0026 — digital_logic | L5 (Synthesize / short_case)

- **EN Stem**: At a 1.0 ns target clock period, Stage 1 has a -0.15 ns setup violation (T_cq + T_comb1 + T_setup = 1.15 ns, min delay = 0.45 ns), while Stage 2 has +0.35 ns of extra setup slack (total = 0.65 ns). Assume T_hold = 0.10 ns. What intentional clock skew adjustment closes timing cleanly across both stages?
- **ID Stem**: Pada target periode clock 1,0 ns, Tahap 1 mengalami pelanggaran setup -0,15 ns (T_cq + T_comb1 + T_setup = 1,15 ns, tunda min = 0,45 ns), sedangkan Tahap 2 memiliki kelebihan slack setup +0,35 ns (total = 0,65 ns). Asumsikan T_hold = 0,10 ns. Penyesuaian clock skew disengaja mana yang menutup pewaktuan kedua tahap dengan bersih?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Useful Clock Skew & Multi-Stage Timing Closure | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delay the middle clock +0.40 ns for Stage 1 slack without checking Stage 2. | **ID:** Tunda clock tengah +0,40 ns untuk slack Tahap 1 tanpa cek Tahap 2.
  - _Rationale EN_: A +0.40 ns delay exceeds Stage 2’s +0.35 ns slack (leaving 0.60 ns < 0.65 ns) and breaks Stage 1 hold (0.45 < 0.10 + 0.40).
  - _Rationale ID_: Penundaan +0,40 ns melampaui slack Tahap 2 (+0,35 ns) serta melanggar hold Tahap 1 (0,45 < 0,50).
- [   ] `opt_1`: **EN:** Swap the middle flip-flop for an asynchronous transparent latch triggered on the falling edge. | **ID:** Tukar flip-flop tengah dengan latch transparan asinkron yang dipicu pada tepi turun.
  - _Rationale EN_: Replacing a register with a falling-phase latch changes cycle-accurate pipeline semantics and breaks synthesis equivalence.
  - _Rationale ID_: Mengganti register dengan latch fase turun mengubah semantik siklus pipeline dan merusak kesetaraan sintesis.
- [KEY] `opt_2`: **EN:** Delay the middle flip-flop clock by +0.20 ns to pass Stage 1 setup and preserve hold. | **ID:** Tunda clock flip-flop tengah sebesar +0,20 ns guna memenuhi setup Tahap 1 dan menjaga hold.
  - _Rationale EN_: Correct: +0.20 ns skew gives Stage 1 1.20 ns (+0.05 ns setup slack), leaves Stage 2 0.80 ns (+0.15 ns setup slack), and min 0.45 >= 0.10 + 0.20.
  - _Rationale ID_: Benar: Skew +0,20 ns memberi Tahap 1 waktu 1,20 ns (slack +0,05 ns), Tahap 2 sisa 0,80 ns (slack +0,15 ns), serta hold min 0,45 >= 0,30.
- [   ] `opt_3`: **EN:** Advance the middle flip-flop clock by -0.20 ns so Stage 1 receives an earlier capture trigger. | **ID:** Majukan clock flip-flop tengah sebesar -0,20 ns agar Tahap 1 menerima pemicu tangkap lebih awal.
  - _Rationale EN_: Advancing the capture clock shrinks Stage 1 available time to 0.80 ns, worsening the setup violation to -0.35 ns.
  - _Rationale ID_: Memajukan clock penangkap mempersempit waktu Tahap 1 ke 0,80 ns dan memperparah pelanggaran setup menjadi -0,35 ns.

- **Explanation (EN)**: Useful skew borrows slack from an under-utilized downstream stage by delaying the shared boundary clock. A +0.20 ns delay satisfies Stage 1 setup (1.15 <= 1.20), Stage 1 hold (0.45 >= 0.30), and Stage 2 setup (0.65 <= 0.80).
- **Explanation (ID)**: Useful skew meminjam kelonggaran dari tahap hilir dengan menunda clock batas tengah. Penundaan +0,20 ns memenuhi setup Tahap 1 (1,15 <= 1,20), hold Tahap 1 (0,45 >= 0,30), dan setup Tahap 2 (0,65 <= 0,80).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0027 — cpu_pipeline | L1 (Understand / conceptual)

- **EN Stem**: An embedded processor architect evaluates a 4-wide superscalar RISC-V front-end against a legacy variable-length CISC ISA (1 to 15 bytes per instruction). Why do fixed 32-bit load-store instructions simplify wide parallel decode?
- **ID Stem**: Seorang arsitek prosesor tertanam membandingkan front-end RISC-V superskalar selebar 4 instruksi melawan ISA CISC lama berpanjang variabel (1 hingga 15 byte per instruksi). Mengapa instruksi load-store 32-bit tetap menyederhanakan dekode paralel lebar?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Instruction Set Architecture — RISC Load-Store vs CISC | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** RISC-V runs arithmetic on DRAM directly, removing load buffers entirely. | **ID:** RISC-V mengeksekusi aritmetika langsung ke DRAM tanpa buffer load.
  - _Rationale EN_: Load-store architectures restrict memory access strictly to explicit load and store instructions; ALU ops use registers.
  - _Rationale ID_: Arsitektur load-store justru membatasi akses memori pada instruksi load/store eksplisit; ALU hanya memakai register.
- [   ] `opt_1`: **EN:** Fixed 32-bit opcodes remove the need for instruction caches by fitting the entire program inside the ALU. | **ID:** Opcode 32-bit tetap menghapus kebutuhan cache instruksi karena seluruh program muat di dalam ALU.
  - _Rationale EN_: Programs still reside in memory and rely on L1 instruction caches; the ALU performs operations, not instruction storage.
  - _Rationale ID_: Program tetap berada di memori dan mengandalkan cache instruksi L1; ALU bukan tempat penyimpanan program.
- [   ] `opt_2`: **EN:** Every RISC-V instruction runs in a single micro-op without branch prediction or pipeline registers. | **ID:** Setiap instruksi RISC-V berjalan dalam satu mikro-operasi tanpa prediksi cabang maupun register pipeline.
  - _Rationale EN_: Wide pipelined RISC-V processors still rely heavily on pipeline registers and branch predictors.
  - _Rationale ID_: Prosesor RISC-V ber-pipeline lebar tetap membutuhkan register pipeline serta prediktor cabang.
- [KEY] `opt_3`: **EN:** Fixed 4-byte instruction boundaries let four decoders run in parallel without length scanning. | **ID:** Batas instruksi tetap 4-byte memungkinkan empat dekoder paralel tanpa pindai panjang.
  - _Rationale EN_: Correct: Fixed length eliminates sequential instruction-length detection, and load-store keeps ALU operations decoupled from memory access.
  - _Rationale ID_: Benar: Panjang instruksi tetap meniadakan deteksi panjang berurutan, dan pola load-store memisahkan ALU dari akses memori.

- **Explanation (EN)**: Fixed-width 32-bit encodings mean instruction N+1 always begins at PC+4, enabling parallel decoding without complex length-predecode steering, while load-store semantics keep pipeline stages uniform.
- **Explanation (ID)**: Pengkodean tetap 32-bit memastikan instruksi N+1 selalu dimulai pada PC+4 sehingga dekode paralel berlangsung serentak tanpa pra-dekode panjang yang rumit, sementara semantik load-store menjaga keseragaman pipeline.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0028 — cpu_pipeline | L2 (Apply / situational_judgment)

- **EN Stem**: Profiling a 5-stage in-order CPU (IF-ID-EX-MEM-WB) reveals a 1-cycle stall every time a Load or Store instruction reaches the MEM stage while IF tries to fetch the next instruction from a single unified 1-port L1 cache. Which microarchitectural change eliminates this structural hazard?
- **ID Stem**: Pemrofilan CPU in-order 5-tahap (IF-ID-EX-MEM-WB) mengungkap hentian 1 siklus setiap kali instruksi Load atau Store mencapai tahap MEM saat tahap IF mengambil instruksi berikutnya dari satu cache L1 1-port terpadu. Perubahan mikroarsitektur mana yang menghapus hazard struktural ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Pipelining — Structural Hazards & Harvard L1 Split | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Split L1 into separate L1I instruction and L1D data caches while keeping L2 unified. | **ID:** Pisahkan L1 menjadi cache instruksi L1I dan cache data L1D terpisah dengan L2 terpadu.
  - _Rationale EN_: Correct: A modified Harvard L1 split gives IF and MEM independent cache ports simultaneously while L2 shares capacity cleanly.
  - _Rationale ID_: Benar: Pemisahan Harvard termodifikasi pada L1 memberi port terpisah bagi IF dan MEM sementara L2 berbagi kapasitas.
- [   ] `opt_1`: **EN:** Add a second ALU in the EX stage so arithmetic instructions bypass the Writeback register port. | **ID:** Tambahkan ALU kedua di tahap EX agar instruksi aritmetika melewati port register Writeback.
  - _Rationale EN_: An extra ALU does not provide simultaneous L1 instruction fetch and data memory access ports.
  - _Rationale ID_: ALU tambahan tidak menyediakan port akses paralel bagi pengambilan instruksi dan akses memori data L1.
- [   ] `opt_2`: **EN:** Forward the loaded memory word from MEM directly back to the IF program counter adder. | **ID:** Teruskan kata memori yang dimuat dari MEM langsung kembali ke penjumlah program counter IF.
  - _Rationale EN_: Forwarding resolves RAW data dependencies between instructions, not memory port contention during simultaneous IF/MEM access.
  - _Rationale ID_: Forwarding mengatasi ketergantungan data RAW, bukan bentrokan port memori fisik saat IF dan MEM aktif bersamaan.
- [   ] `opt_3`: **EN:** Disable branch prediction so IF pauses automatically whenever a Load enters ID. | **ID:** Matikan prediksi cabang agar tahap IF berhenti otomatis setiap kali instruksi Load masuk ke ID.
  - _Rationale EN_: Pausing IF intentionally still forces the same 1-cycle structural stall rather than eliminating it.
  - _Rationale ID_: Menghentikan IF secara paksa tetap menimbulkan hentian 1 siklus alih-alih menghilangkan hazard.

- **Explanation (EN)**: A unified single-port memory cannot serve an Instruction Fetch (IF) and a Data Memory access (MEM) in the same cycle. Splitting L1 into independent L1I and L1D caches eliminates the structural port conflict.
- **Explanation (ID)**: Memori satu port terpadu tidak dapat melayani pengambilan instruksi (IF) dan akses data (MEM) di siklus yang sama. Memisahkan L1 menjadi L1I dan L1D menghapus konflik port struktural tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0029 — cpu_pipeline | L3 (Analyze / analytical)

- **EN Stem**: On a classic 5-stage pipeline (IF-ID-EX-MEM-WB) equipped with full EX/MEM-to-EX forwarding, an `ADD x3, x1, x2` immediately followed by `SUB x4, x3, x5` runs with zero stalls, whereas `LW x3, 0(x1)` followed immediately by `SUB x4, x3, x5` still incurs a 1-cycle stall. Why?
- **ID Stem**: Pada pipeline 5-tahap klasik (IF-ID-EX-MEM-WB) yang dilengkapi jalur forwarding penuh, `ADD x3, x1, x2` diikuti langsung oleh `SUB x4, x3, x5` berjalan tanpa hentian, tetapi `LW x3, 0(x1)` diikuti langsung oleh `SUB x4, x3, x5` tetap terkena hentian 1 siklus. Mengapa?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Data Hazards — Forwarding Paths & Load-Use Stalls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Forwarding multiplexers cannot route data from cache outputs to ALU inputs. | **ID:** Multiplexer forwarding tidak dapat menyalurkan data cache ke masukan ALU.
  - _Rationale EN_: MEM-to-EX forwarding does route loaded data to the ALU; it simply arrives one cycle too late without a 1-cycle stall.
  - _Rationale ID_: Forwarding MEM-ke-EX memang menyalurkan data load ke ALU; ia hanya butuh 1 siklus tunda agar tahap MEM dan EX sejajar.
- [KEY] `opt_1`: **EN:** Loaded data exits MEM too late for SUB’s EX stage without inserting one stall bubble. | **ID:** Data load keluar dari tahap MEM terlambat bagi EX milik SUB tanpa menyisipkan satu gelembung.
  - _Rationale EN_: Correct: The hazard detection unit inserts 1 stall bubble so MEM-to-EX forwarding can supply x3 when SUB enters EX.
  - _Rationale ID_: Benar: Unit deteksi hazard menyisipkan 1 gelembung agar forwarding MEM-ke-EX dapat memasok x3 saat SUB memasuki EX.
- [   ] `opt_2`: **EN:** The register file cannot write x3 and read x3 inside the same clock cycle during WB and ID. | **ID:** Berkas register tidak dapat menulis x3 dan membaca x3 pada siklus yang sama selama tahap WB dan ID.
  - _Rationale EN_: Write-first/split-cycle register files handle WB-ID overlap cleanly; the bottleneck here is MEM latency vs EX timing.
  - _Rationale ID_: Berkas register mendukung tulis-paruh-pertama dan baca-paruh-kedua; hambatannya di sini adalah waktu keluar data dari MEM.
- [   ] `opt_3`: **EN:** SUB triggers a WAW hazard on x3 because both LW and SUB read the ALU condition flags. | **ID:** SUB memicu hazard WAW pada x3 karena baik LW maupun SUB membaca flag kondisi ALU.
  - _Rationale EN_: LW writes x3 and SUB reads x3 (a true RAW dependency), not a WAW write conflict.
  - _Rationale ID_: LW menulis x3 dan SUB membaca x3 (ketergantungan RAW sejati), bukan konflik penulisan ganda WAW.

- **Explanation (EN)**: ADD produces x3 at the end of EX, ready immediately for the next instruction’s EX via EX-to-EX forwarding. LW does not retrieve x3 from D-cache until the end of MEM, forcing a 1-cycle load-use interlock before MEM-to-EX forwarding applies.
- **Explanation (ID)**: ADD menghasilkan x3 di akhir tahap EX sehingga siap diteruskan langsung ke EX instruksi berikutnya. LW baru memperoleh x3 di akhir tahap MEM sehingga memaksa 1 siklus hentian sebelum forwarding MEM-ke-EX berlaku.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0030 — cpu_pipeline | L2 (Analyze / conceptual)

- **EN Stem**: An out-of-order superscalar CPU encounters a slow `FDIV f1, f2, f3` followed by an independent `FMUL f1, f4, f5` and `FADD f6, f1, f7`. How does hardware register renaming eliminate the WAW hazard on `f1` safely?
- **ID Stem**: Sebuah CPU superskalar out-of-order menjumpai `FDIV f1, f2, f3` yang lambat diikuti oleh `FMUL f1, f4, f5` dan `FADD f6, f1, f7` yang independen. Bagaimana penamaan ulang register (register renaming) perangkat keras menghilangkan hazard WAW pada `f1` dengan aman?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Instruction-Level Parallelism — Register Renaming & False Hazards | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It stalls FMUL and FADD inside Fetch until FDIV commits, preserving strict single-issue in-order completion. | **ID:** Menahan FMUL dan FADD di tahap Fetch sampai FDIV selesai guna menjaga penyelesaian berurutan satu per satu.
  - _Rationale EN_: Stalling eliminates out-of-order execution gains; register renaming exists precisely to unlock parallel execution.
  - _Rationale ID_: Menahan eksekusi menghilangkan keunggulan out-of-order; register renaming dibuat justru untuk membuka paralelisme tersebut.
- [   ] `opt_1`: **EN:** It routes FMUL’s result straight into L1 data cache instead of the physical register file. | **ID:** Menyalurkan hasil FMUL langsung ke cache data L1 alih-alih ke berkas register fisik.
  - _Rationale EN_: Floating-point register operations reside in the physical register file and reorder buffer, not L1 data cache.
  - _Rationale ID_: Operasi register floating-point bekerja di berkas register fisik dan reorder buffer, bukan di cache data L1.
- [KEY] `opt_2`: **EN:** Each writer gets a fresh physical register while the RAT maps the latest architectural tag. | **ID:** Tiap penulis diberi register fisik unik sembari RAT memetakan tag arsitektural terbaru.
  - _Rationale EN_: Correct: Mapping FDIV’s f1 to p32 and FMUL’s f1 to p33 lets both execute out of order without clobbering architectural state.
  - _Rationale ID_: Benar: Memetakan f1 milik FDIV ke p32 dan f1 milik FMUL ke p33 memungkinkan keduanya berjalan tanpa saling menimpa.
- [   ] `opt_3`: **EN:** It discards FDIV’s result completely because FMUL overwrites architectural register f1 later in program order. | **ID:** Membuang hasil FDIV sepenuhnya karena FMUL akan menimpa register arsitektural f1 belakangan dalam urutan program.
  - _Rationale EN_: Discarding FDIV breaks precise exceptions if an instruction between FDIV and FMUL reads f1 or if FDIV traps on divide-by-zero.
  - _Rationale ID_: Membuang FDIV merusak eksepsi presisi bila FDIV memicu trap atau instruksi di antaranya membaca nilai f1.

- **Explanation (EN)**: WAW and WAR hazards are false dependencies created by reusing limited architectural register names. Hardware register renaming maps each dynamic write onto a unique physical register in a larger pool, tracked by the Register Alias Table (RAT).
- **Explanation (ID)**: Hazard WAW dan WAR adalah ketergantungan semu akibat penggunaan ulang nama register arsitektural yang terbatas. Register renaming memetakan setiap penulisan ke register fisik unik melalui Register Alias Table (RAT).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0031 — cpu_pipeline | L2 (Apply / quantitative)

- **EN Stem**: A deep in-order core has an ideal base CPI of 1.0 (assuming no other stalls). Conditional branches represent 20% of dynamic instructions, the branch predictor achieves 90% accuracy (10% misprediction rate), and each misprediction flushes 12 pipeline cycles. What is the resulting effective CPI?
- **ID Stem**: Sebuah inti in-order ber-pipeline dalam memiliki CPI dasar ideal 1,0 (asumsi tanpa hentian lain). Percabangan kondisional menyumbang 20% instruksi dinamis, prediktor cabang mencapai akurasi 90% (tingkat meleset 10%), dan tiap salah prediksi membilas 12 siklus pipeline. Berapa CPI efektif yang dihasilkan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Control Hazards & Branch Misprediction CPI Impact | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 3.40 CPI | **ID:** 3,40 CPI
  - _Rationale EN_: 3.40 multiplies 0.20 * 12 = 2.40, treating every branch as mispredicted instead of applying the 10% misprediction rate.
  - _Rationale ID_: 3,40 mengalikan 0,20 * 12 = 2,40 seolah-olah semua cabang salah prediksi tanpa faktor 10%.
- [   ] `opt_1`: **EN:** 2.20 CPI | **ID:** 2,20 CPI
  - _Rationale EN_: 2.20 uses the 90% accuracy rate (0.20 * 0.90 * 12 = 2.16 ≈ 2.2) instead of the 10% misprediction rate.
  - _Rationale ID_: 2,20 memakai angka akurasi 90% alih-alih tingkat salah prediksi 10%.
- [   ] `opt_2`: **EN:** 1.12 CPI | **ID:** 1,12 CPI
  - _Rationale EN_: 1.12 applies a 10% branch fraction or 5% misprediction rate instead of 20% * 10% * 12.
  - _Rationale ID_: 1,12 menggunakan fraksi cabang 10% atau tingkat meleset 5%, bukan 20% * 10% * 12.
- [KEY] `opt_3`: **EN:** 1.24 CPI | **ID:** 1,24 CPI
  - _Rationale EN_: Correct: Branch stall per instruction = 0.20 * 0.10 * 12 = 0.24 cycles, so CPI_eff = 1.0 + 0.24 = 1.24.
  - _Rationale ID_: Benar: Penalti cabang per instruksi = 0,20 * 0,10 * 12 = 0,24 siklus, sehingga CPI_efektif = 1,0 + 0,24 = 1,24.

- **Explanation (EN)**: Only mispredicted branches incur the 12-cycle flush penalty: 0.20 (branches) * 0.10 (mispredicted) = 0.02 mispredictions per instruction. Multiplying by 12 cycles adds 0.24 to base CPI 1.0, giving 1.24 CPI.
- **Explanation (ID)**: Hanya cabang yang salah diprediksi yang terkena penalti bilas 12 siklus: 0,20 * 0,10 = 0,02 salah prediksi per instruksi. Dikali 12 siklus memberi tambahan 0,24 pada CPI dasar 1,0 menjadi 1,24 CPI.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0032 — cpu_pipeline | L4 (Evaluate / analytical)

- **EN Stem**: Inside a tight image-convolution kernel, an inner loop branches Taken 9 times and Not-Taken on exit, repeating immediately for the next row. Why does a 2-bit saturating counter cut branch mispredictions in half compared to a 1-bit predictor?
- **ID Stem**: Di dalam kernel konvolusi citra yang rapat, sebuah loop dalam bercabang Taken 9 kali dan Not-Taken saat keluar, lalu berulang langsung untuk baris berikutnya. Mengapa pencacah jenuh 2-bit memangkas salah prediksi cabang hingga setengahnya dibanding prediktor 1-bit?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Branch Prediction — 1-Bit vs 2-Bit Saturating Counters | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Two consecutive misses are needed to flip direction, keeping loop re-entry predicted Taken. | **ID:** Butuh dua meleset beruntun untuk membalik arah sehingga masuk ulang tetap terprediksi Taken.
  - _Rationale EN_: Correct: Exiting transitions Strongly Taken (11) to Weakly Taken (10), predicting Taken correctly on the next loop entry.
  - _Rationale ID_: Benar: Saat keluar loop, status turun dari Strongly Taken (11) ke Weakly Taken (10) sehingga masuk loop berikutnya tetap terprediksi benar.
- [   ] `opt_1`: **EN:** A 2-bit predictor decodes Taken and Not-Taken paths together without flushes. | **ID:** Prediktor 2-bit mendekode jalur Taken dan Not-Taken tanpa pernah membilas.
  - _Rationale EN_: Executing both paths eagerly is multi-path execution, not what a 2-bit saturating state machine performs.
  - _Rationale ID_: Menjalankan kedua jalur sekaligus adalah multi-path execution, bukan cara kerja pencacah jenuh 2-bit.
- [   ] `opt_2`: **EN:** Two-bit counters cache the target instruction inside the Branch Target Buffer for zero-cycle fetches. | **ID:** Pencacah 2-bit menyimpan instruksi target di dalam Branch Target Buffer untuk pengambilan nol-siklus.
  - _Rationale EN_: The BTB supplies the target PC address, whereas the 2-bit counter stores directional Taken/Not-Taken hysteresis.
  - _Rationale ID_: BTB menyimpan alamat PC tujuan, sedangkan pencacah 2-bit menyimpan histeresis arah Taken atau Not-Taken.
- [   ] `opt_3`: **EN:** It hashes global branch history with the current loop counter to predict exact exit iteration 10. | **ID:** Pencacah menggabungkan riwayat cabang global dengan pencacah loop guna menebak tepat iterasi keluar ke-10.
  - _Rationale EN_: Loop-count predictors exist in advanced TAGE/loop-predictor units, not in a basic 2-bit saturating counter.
  - _Rationale ID_: Prediktor jumlah iterasi ada pada unit khusus TAGE/loop-predictor, bukan pada pencacah jenuh 2-bit dasar.

- **Explanation (EN)**: A 1-bit predictor mispredicts twice per loop execution (once on exit, and again on the next loop entry). A 2-bit saturating counter transitions from Strongly Taken (11) to Weakly Taken (10) on exit, avoiding the re-entry miss.
- **Explanation (ID)**: Prediktor 1-bit meleset dua kali per eksekusi loop (saat keluar dan saat masuk kembali). Pencacah jenuh 2-bit turun dari Strongly Taken ke Weakly Taken saat keluar sehingga tebakan masuk berikutnya tetap tepat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0033 — cpu_pipeline | L4 (Evaluate / short_case)

- **EN Stem**: An out-of-order core finishes an independent `ADD` in cycle 5 while an older `LW` ahead of it triggers a virtual-memory page fault detected in cycle 8. How does the microarchitecture ensure OS exception handlers observe clean, precise architectural state?
- **ID Stem**: Sebuah inti out-of-order menyelesaikan `ADD` independen pada siklus 5 sementara `LW` yang lebih tua memicu page fault memori virtual yang baru terdeteksi pada siklus 8. Bagaimana mikroarsitektur memastikan penangan eksepsi OS melihat status arsitektural yang bersih dan presisi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Out-of-Order Execution — Reorder Buffer & Precise Exceptions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** LW copies all 32 registers to L2 cache before every read as a checkpoint. | **ID:** LW menyalin 32 register ke cache L2 sebelum tiap baca sebagai cadangan.
  - _Rationale EN_: Copying 32 registers to L2 per load would destroy memory bandwidth and latency; the ROB buffers speculative writes.
  - _Rationale ID_: Menyalin 32 register ke L2 per load melumpuhkan bandwidth memori; ROB menampung penulisan spekulatif di dalam inti.
- [KEY] `opt_1`: **EN:** Speculative results wait in the ROB so a faulting LW flushes younger entries before commit. | **ID:** Hasil spekulatif ditahan di ROB agar LW yang gagal membilas entri muda sebelum komit.
  - _Rationale EN_: Correct: In-order retirement from the ROB head ensures ADD never commits its result once older LW raises an exception.
  - _Rationale ID_: Benar: Pensiun berurutan dari kepala ROB memastikan hasil ADD tidak pernah dikomit saat LW yang lebih tua mengalami eksepsi.
- [   ] `opt_2`: **EN:** ADD writes straight to the architectural register file at cycle 5 and relies on the OS to undo it. | **ID:** ADD menulis langsung ke berkas register arsitektural pada siklus 5 dan mengandalkan OS untuk membatalkannya.
  - _Rationale EN_: The OS cannot reconstruct overwritten register values once an out-of-order instruction destroys old contents.
  - _Rationale ID_: OS tidak dapat memulihkan isi register lama yang sudah tertimpa instruksi out-of-order.
- [   ] `opt_3`: **EN:** The hardware freezes page-fault interrupts globally whenever any instruction executes out of order. | **ID:** Perangkat keras membekukan interupsi page-fault secara global setiap kali ada instruksi berjalan out-of-order.
  - _Rationale EN_: Suppressing page faults breaks demand-paged virtual memory and causes silent invalid memory reads.
  - _Rationale ID_: Menekan page fault merusak memori virtual dan menyebabkan pembacaan memori tak sah secara diam-diam.

- **Explanation (EN)**: Speculative out-of-order cores separate execution completion from architectural commit. Results reside in the Reorder Buffer (ROB) and update architectural state strictly in program order, allowing instant flush on exceptions or mispredicts.
- **Explanation (ID)**: Inti out-of-order spekulatif memisahkan penyelesaian eksekusi dari komit arsitektural. Hasil ditahan di Reorder Buffer (ROB) dan baru diperbarui secara berurutan sehingga pembilasan saat eksepsi tetap presisi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0034 — cpu_pipeline | L2 (Apply / quantitative)

- **EN Stem**: A 32-bit byte-addressed processor integrates a 64 KiB, 4-way set-associative L1 data cache with 64-byte cache lines. How are the 32 physical address bits partitioned into Tag, Set Index, and Byte Offset?
- **ID Stem**: Sebuah prosesor beralamat byte 32-bit mengintegrasikan cache data L1 berukuran 64 KiB, 4-way set-associative dengan ukuran baris 64 byte. Bagaimana ke-32 bit alamat fisik dibagi menjadi Tag, Indeks Set, dan Offset Byte?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Cache Organization — Set Associativity & Address Bit Fields | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 20-bit Tag, 6-bit Set Index, 6-bit Byte Offset | **ID:** 20-bit Tag, 6-bit Indeks Set, 6-bit Offset Byte
  - _Rationale EN_: 6 index bits address only 64 sets (a 16 KiB 4-way cache, not 64 KiB).
  - _Rationale ID_: 6 bit indeks hanya mengalamati 64 set (kapasitas 16 KiB 4-way, bukan 64 KiB).
- [   ] `opt_1`: **EN:** 18-bit Tag, 6-bit Set Index, 8-bit Byte Offset | **ID:** 18-bit Tag, 6-bit Indeks Set, 8-bit Offset Byte
  - _Rationale EN_: An 8-bit offset corresponds to 256-byte blocks rather than 64-byte blocks.
  - _Rationale ID_: 8 bit offset berarti ukuran blok 256 byte, bukan 64 byte.
- [KEY] `opt_2`: **EN:** 18-bit Tag, 8-bit Set Index, 6-bit Byte Offset | **ID:** 18-bit Tag, 8-bit Indeks Set, 6-bit Offset Byte
  - _Rationale EN_: Correct: 64 B line -> 6 offset bits; 64 KiB / (64 B * 4) = 256 sets -> 8 index bits; 32 - 8 - 6 = 18 tag bits.
  - _Rationale ID_: Benar: Baris 64 B -> 6 bit offset; 64 KiB / (64 B * 4) = 256 set -> 8 bit indeks; 32 - 8 - 6 = 18 bit tag.
- [   ] `opt_3`: **EN:** 16-bit Tag, 10-bit Set Index, 6-bit Byte Offset | **ID:** 16-bit Tag, 10-bit Indeks Set, 6-bit Offset Byte
  - _Rationale EN_: 10 index bits correspond to 1,024 sets (direct-mapped 64 KiB), ignoring the 4-way associativity divisor.
  - _Rationale ID_: 10 bit indeks merujuk pada 1.024 set (direct-mapped 64 KiB) dengan melupakan pembagi 4-way associativity.

- **Explanation (EN)**: With 64-byte blocks, Byte Offset requires log2(64) = 6 bits. Number of sets = 65,536 / (64 * 4) = 256 sets, requiring log2(256) = 8 Index bits. Remaining Tag bits = 32 - 8 - 6 = 18 bits.
- **Explanation (ID)**: Dengan blok 64 byte, Offset Byte memakai log2(64) = 6 bit. Jumlah set = 65.536 / (64 * 4) = 256 set sehingga Indeks Set = log2(256) = 8 bit. Sisa Tag = 32 - 8 - 6 = 18 bit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0035 — cpu_pipeline | L2 (Apply / quantitative)

- **EN Stem**: A CPU has an L1 cache with 1-cycle hit time and 6% miss rate. On an L1 miss, it queries a unified L2 cache with 10-cycle hit time and a 25% local miss rate (fraction of L1 misses that also miss L2), and L2 misses pay a 160-cycle DRAM penalty. What is the Average Memory Access Time (AMAT)?
- **ID Stem**: Sebuah CPU memiliki cache L1 dengan waktu hit 1 siklus dan tingkat meleset 6%. Saat meleset di L1, ia mengakses cache L2 dengan waktu hit 10 siklus dan tingkat meleset lokal 25% (fraksi miss L1 yang meleset di L2), dan miss L2 membayar penalti DRAM 160 siklus. Berapa Average Memory Access Time (AMAT) sistem ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Memory Hierarchy Performance — Multi-Level AMAT | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 10.60 cycles | **ID:** 10,60 siklus
  - _Rationale EN_: 10.60 incorrectly computes 1 + 0.06 * 160 (skipping L2 shielding) or misplaces decimal percentages.
  - _Rationale ID_: 10,60 keliru menghitung 1 + 0,06 * 160 seolah L2 tidak menahan 75% miss L1.
- [   ] `opt_1`: **EN:** 2.56 cycles | **ID:** 2,56 siklus
  - _Rationale EN_: 2.56 omits the 10-cycle L2 hit latency when L1 misses (1 + 0.06 * 0.25 * 160 = 3.40) or uses wrong miss rates.
  - _Rationale ID_: 2,56 mengabaikan latensi hit L2 sebesar 10 siklus atau salah menempatkan persentase meleset.
- [   ] `opt_2`: **EN:** 3.40 cycles | **ID:** 3,40 siklus
  - _Rationale EN_: 3.40 computes 1 + (0.06 * 0.25 * 160) = 3.40, omitting the 10-cycle L2 lookup penalty on all 6% L1 misses.
  - _Rationale ID_: 3,40 menghitung 1 + (0,06 * 0,25 * 160) = 3,40 tanpa memasukkan biaya pencarian L2 10 siklus pada 6% miss L1.
- [KEY] `opt_3`: **EN:** 4.00 cycles | **ID:** 4,00 siklus
  - _Rationale EN_: Correct: L2 AMAT = 10 + (0.25 * 160) = 50 cycles; total AMAT = 1 + 0.06 * 50 = 4.00 cycles.
  - _Rationale ID_: Benar: AMAT L2 = 10 + (0,25 * 160) = 50 siklus; AMAT total = 1 + 0,06 * 50 = 4,00 siklus.

- **Explanation (EN)**: Each L1 miss (6% of accesses) incurs L2 lookup (10 cycles) plus a 25% chance of paying the 160-cycle DRAM miss penalty: 1 + 0.06 * (10 + 0.25 * 160) = 1 + 0.06 * 50 = 4.00 cycles.
- **Explanation (ID)**: Setiap miss L1 (6% akses) menanggung pencarian L2 (10 siklus) ditambah peluang 25% terkena penalti DRAM 160 siklus: 1 + 0,06 * (10 + 0,25 * 160) = 1 + 0,06 * 50 = 4,00 siklus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0036 — cpu_pipeline | L3 (Analyze / situational_judgment)

- **EN Stem**: An inner loop increments every element of a 32 KiB accumulator array 500 times before reading results out. Compared to a write-through + no-write-allocate L1 policy, why does write-back + write-allocate dramatically reduce external bus traffic?
- **ID Stem**: Sebuah loop dalam menambah tiap elemen array akumulator 32 KiB sebanyak 500 kali sebelum hasilnya dibaca. Dibandingkan kebijakan write-through + no-write-allocate pada L1, mengapa write-back + write-allocate memangkas lalu lintas bus eksternal secara drastis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Cache Write Policies — Write-Back vs Write-Through | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** All 500 stores coalesce in cache, writing the modified dirty line to lower memory only upon eviction. | **ID:** Seluruh 500 penyimpanan menyatu di dalam cache dan menulis baris kotor ke memori bawah hanya saat pengusiran.
  - _Rationale EN_: Correct: Write-back absorbs temporal write locality in SRAM, turning 500 writes per word into a single dirty writeback.
  - _Rationale ID_: Benar: Write-back menyerap lokalitas tulis temporal di SRAM sehingga ratusan penulisan cukup dibalas satu tulis balik saat eviction.
- [   ] `opt_1`: **EN:** Write-back automatically bypasses L1 SRAM and compresses array updates inside DRAM refresh buffers. | **ID:** Write-back otomatis melewati SRAM L1 dan memampatkan pembaruan array di dalam buffer penyegaran DRAM.
  - _Rationale EN_: Write-back relies specifically on keeping modified lines inside L1/L2 SRAM rather than bypassing cache.
  - _Rationale ID_: Write-back justru mengandalkan penyimpanan baris termodifikasi di SRAM L1/L2 alih-alih melewatinya.
- [   ] `opt_2`: **EN:** Write-allocate drops modified bytes silently after 64 cycles so DRAM never receives accumulator stores. | **ID:** Write-allocate menghapus byte termodifikasi secara diam-diam setelah 64 siklus agar DRAM tidak menerima penulisan.
  - _Rationale EN_: Dropping modified data silently would corrupt program correctness; dirty lines are written back faithfully on eviction.
  - _Rationale ID_: Menghapus data termodifikasi secara diam-diam merusak kebenaran program; baris kotor wajib ditulis balik saat digusur.
- [   ] `opt_3`: **EN:** Write-through duplicates dirty bits in the TLB so stores never reach L1 cache tags. | **ID:** Write-through menggandakan bit kotor di dalam TLB sehingga penulisan tidak pernah menyentuh tag cache L1.
  - _Rationale EN_: Write-through pushes every store immediately down to lower memory levels and does not use TLB dirty bits to hide stores.
  - _Rationale ID_: Write-through justru langsung meneruskan setiap penulisan ke memori tingkat bawah tanpa menyembunyikannya di TLB.

- **Explanation (EN)**: Write-allocate brings the line into cache on a write miss, and write-back marks it dirty so all 500 subsequent updates remain local in SRAM until the line is evicted.
- **Explanation (ID)**: Write-allocate membawa baris ke cache saat write miss, lalu write-back menandainya kotor agar 500 pembaruan berikutnya tetap berlangsung cepat di SRAM hingga baris digusur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0037 — cpu_pipeline | L5 (Synthesize / short_case)

- **EN Stem**: Two threads pinned to Core 0 and Core 1 tightly increment adjacent `uint64_t` elements `counters[0]` and `counters[1]` inside a 64-byte-line MESI system, yet dual-core throughput drops below 1-core speed. What coherence pathology causes this slowdown and what alignment fixes it?
- **ID Stem**: Dua utas yang terikat pada Inti 0 dan Inti 1 menaikkan elemen `uint64_t` bertetangga `counters[0]` dan `counters[1]` di sistem MESI berbaris 64-byte, tetapi throughput dua-inti justru melambat di bawah 1 inti. Patologi koherensi apa yang memicu perlambatan ini dan perataan apa yang memperbaikinya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Multiprocessor Coherence — MESI Protocol & False Sharing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** TLB shootdowns fire on every increment; pack both counters into 64 bits. | **ID:** TLB shootdown terjadi tiap penambahan; gabungkan kedua pencacah 64-bit.
  - _Rationale EN_: Packing both variables closer keeps them inside the same cache line and forces atomic locks, worsening contention.
  - _Rationale ID_: Merapatkan kedua variabel mempertahankannya di baris cache yang sama serta memicu kunci atomik yang lebih berat.
- [KEY] `opt_1`: **EN:** False sharing pings cache lines across cores; pad counters onto separate 64-byte lines. | **ID:** False sharing memicu ping-pong baris cache antar-inti; beri jarak tiap pencacah 64-byte.
  - _Rationale EN_: Correct: Because MESI tracks 64-byte lines, both cores invalidate each other constantly; alignas(64) isolates each counter.
  - _Rationale ID_: Benar: Karena MESI melacak per baris 64-byte, kedua inti saling membatalkan baris; alignas(64) memisahkan keduanya.
- [   ] `opt_2`: **EN:** True data race on Exclusive states forces L1I cache flushes; place both counters in read-only ROM. | **ID:** Balapan data sejati pada status Exclusive memaksa bilas L1I; letakkan kedua pencacah di ROM hanya-baca.
  - _Rationale EN_: Counters must be writable and reside in data cache, not read-only instruction memory or ROM.
  - _Rationale ID_: Pencacah harus dapat ditulis di cache data, bukan diletakkan di memori ROM hanya-baca.
- [   ] `opt_3`: **EN:** Shared MESI states allow silent parallel writes without snooping; disable L1D caching globally for all arrays. | **ID:** Status Shared MESI mengizinkan penulisan paralel tanpa snooping; nonaktifkan cache L1D secara global untuk semua array.
  - _Rationale EN_: Shared lines require invalidation before a core transitions to Modified; disabling L1D globally crushes all performance.
  - _Rationale ID_: Baris Shared wajib diinvalidasi sebelum beralih ke Modified; mematikan L1D secara global melumpuhkan seluruh kinerja.

- **Explanation (EN)**: Even though Core 0 and Core 1 modify disjoint 8-byte offsets, MESI coherence tracks ownership per 64-byte cache line. Every write invalidates the other core’s line (false sharing), solved by padding/aligning hot per-core variables to 64-byte boundaries.
- **Explanation (ID)**: Meski Inti 0 dan Inti 1 mengubah alamat 8-byte berbeda, koherensi MESI melacak kepemilikan per baris 64-byte. Setiap tulis membatalkan baris inti lain (false sharing), yang diatasi dengan perataan 64-byte.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0038 — cpu_pipeline | L1 (Understand / conceptual)

- **EN Stem**: During a database hash-table scan across 2 GiB of resident RAM, a CPU experiences frequent L1 Data TLB misses without triggering OS disk I/O. What happens on a TLB miss when the target page table entry (PTE) is already valid in physical memory?
- **ID Stem**: Saat pemindaian tabel hash basis data melintasi 2 GiB RAM aktif, CPU mengalami seringnya TLB miss data L1 tanpa memicu I/O disk OS. Apa yang terjadi saat TLB miss ketika entri tabel halaman (PTE) sasaran sudah valid di memori fisik?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Virtual Memory — TLB Refills vs OS Page Faults | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The CPU switches automatically into unpaged physical-address mode for the remainder of the database process. | **ID:** CPU beralih otomatis ke mode alamat fisik tanpa halaman selama sisa eksekusi proses basis data.
  - _Rationale EN_: Disabling virtual memory paging breaks process isolation and address-space protection.
  - _Rationale ID_: Mematikan pemetaan memori virtual akan merusak isolasi proses dan proteksi ruang alamat.
- [   ] `opt_1`: **EN:** The L1 instruction cache invalidates all active cache lines until the user process manually flushes the TLB. | **ID:** Cache instruksi L1 membatalkan seluruh baris cache aktif hingga proses pengguna membilas TLB secara manual.
  - _Rationale EN_: TLB refills operate seamlessly via the page-table walker and do not require flushing instruction caches.
  - _Rationale ID_: Pengisian ulang TLB berjalan otomatis lewat page-table walker tanpa mengosongkan cache instruksi.
- [KEY] `opt_2`: **EN:** The hardware MMU walks the multi-level page table in memory and refills the TLB without an OS page fault. | **ID:** MMU perangkat keras menelusuri tabel halaman bertingkat di memori dan mengisi ulang TLB tanpa page fault OS.
  - _Rationale EN_: Correct: A TLB miss on a resident valid PTE is resolved transparently in hardware (or fast trap) in tens of cycles.
  - _Rationale ID_: Benar: TLB miss atas PTE valid di RAM diselesaikan oleh pencari tabel MMU perangkat keras dalam puluhan siklus tanpa disk I/O.
- [   ] `opt_3`: **EN:** The OS kernel immediately suspends the thread and swaps the entire 2 GiB working set out to NVMe storage. | **ID:** Kernel OS langsung menangguhkan utas dan menukar seluruh 2 GiB memori kerja keluar ke penyimpanan NVMe.
  - _Rationale EN_: Disk swapping occurs on page faults under memory pressure, not on routine TLB misses for resident pages.
  - _Rationale ID_: Penukaran ke disk terjadi saat page fault di bawah tekanan RAM, bukan pada TLB miss biasa untuk halaman aktif.

- **Explanation (EN)**: The TLB caches recent virtual-to-physical translations. When a valid resident mapping misses the TLB, the MMU page-table walker traverses the page tables (often cached in L1/L2/L3) to refill the TLB; an OS page fault happens only when the PTE is invalid or lacks permission.
- **Explanation (ID)**: TLB menyimpan terjemahan alamat virtual-ke-fisik terbaru. Bila pemetaan yang sudah ada di RAM luput dari TLB, page-table walker MMU menelusuri tabel halaman untuk mengisi TLB; page fault OS hanya terjadi jika PTE tidak valid.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0039 — soc_tpm | L4 (Evaluate / quantitative)

- **EN Stem**: An edge-vision pipeline spends 75% of total frame time in matrix convolutions and 25% in non-offloadable CPU post-processing. Adding an NPU accelerator speeds up the convolution portion by 15x while CPU post-processing stays unchanged. What is the overall frame speedup?
- **ID Stem**: Sebuah pipeline visi tepi menghabiskan 75% waktu total bingkai pada konvolusi matriks dan 25% pada pascapemrosesan CPU yang tidak dapat dialihkan. Penambahan akselerator NPU mempercepat bagian konvolusi 15 kali sementara pascapemrosesan CPU tetap. Berapa percepatan total bingkai?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Performance Evaluation — Amdahl’s Law & Heterogeneous SoCs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 11.50x overall speedup | **ID:** Percepatan total 11,50x
  - _Rationale EN_: 11.50x computes a weighted average (0.75 * 15 + 0.25 * 1) instead of summing execution times in the denominator.
  - _Rationale ID_: 11,50x menghitung rata-rata tertimbang (0,75 * 15 + 0,25 * 1) alih-alih menjumlahkan waktu eksekusi pada penyebut.
- [   ] `opt_1`: **EN:** 4.00x overall speedup | **ID:** Percepatan total 4,00x
  - _Rationale EN_: 4.00x assumes infinite (1 / 0.25) acceleration of the 75% portion, ignoring the 0.05 residual NPU execution time.
  - _Rationale ID_: 4,00x mengasumsikan percepatan tak terhingga (1 / 0,25) dan mengabaikan sisa waktu eksekusi NPU 0,05.
- [   ] `opt_2`: **EN:** 2.86x overall speedup | **ID:** Percepatan total 2,86x
  - _Rationale EN_: 2.86x corresponds to accelerating only 70% of the workload by 14x or misapplying the serial fraction.
  - _Rationale ID_: 2,86x sesuai dengan percepatan porsi 70% atau kekeliruan memasukkan fraksi serial.
- [KEY] `opt_3`: **EN:** 3.33x overall speedup | **ID:** Percepatan total 3,33x
  - _Rationale EN_: Correct: Speedup = 1 / (0.25 + (0.75 / 15)) = 1 / (0.25 + 0.05) = 1 / 0.30 = 3.33x.
  - _Rationale ID_: Benar: Percepatan = 1 / (0,25 + (0,75 / 15)) = 1 / (0,25 + 0,05) = 1 / 0,30 = 3,33x.

- **Explanation (EN)**: By Amdahl’s Law, S_total = 1 / ((1 - f) + f / S_part) = 1 / (0.25 + 0.75 / 15) = 1 / 0.30 = 3.33x. Even an infinitely fast NPU cannot exceed 1 / 0.25 = 4x without optimizing the CPU fraction.
- **Explanation (ID)**: Menurut Hukum Amdahl, S_total = 1 / ((1 - f) + f / S_bagian) = 1 / (0,25 + 0,75 / 15) = 1 / 0,30 = 3,33x. Tanpa memangkas bagian serial 25%, percepatan tidak pernah melampaui 4x.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0040 — soc_tpm | L2 (Analyze / conceptual)

- **EN Stem**: Upgrading an SoC interconnect from a shared single-channel AHB bus to AMBA AXI4 raises aggregate memory bandwidth across a GPU, display engine, and CPU cluster. Which architectural feature of AXI4 removes slow-slave head-of-line blocking?
- **ID Stem**: Peningkatan interkoneksi SoC dari bus AHB saluran tunggal bersama ke AMBA AXI4 menaikkan bandwidth memori agregat melintasi GPU, mesin layar, dan kluster CPU. Fitur arsitektur AXI4 mana yang menghilangkan pemblokiran head-of-line akibat budak lambat?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: System-on-Chip Interconnects — AMBA AXI4 Protocol | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Independent decoupled read/write channels with transaction IDs allow multiple outstanding out-of-order responses. | **ID:** Saluran baca/tulis terpisah dengan ID transaksi memungkinkan banyak permintaan tertunda kembali di luar urutan.
  - _Rationale EN_: Correct: Fast SRAM slaves return data immediately using distinct AXI IDs while slow DDR reads stay pending in flight.
  - _Rationale ID_: Benar: Budak SRAM cepat langsung membalas dengan ID AXI tersendiri selagi pembacaan DDR lambat masih diproses.
- [   ] `opt_1`: **EN:** AXI4 disables hardware bus arbitration so every master transmits onto the same wires simultaneously. | **ID:** AXI4 menonaktifkan arbitrasi bus perangkat keras sehingga semua master mengirim ke kabel yang sama serentak.
  - _Rationale EN_: Simultaneous unarbitrated driving causes wire collisions; AXI crossbars arbitrate decoupled point-to-point channels.
  - _Rationale ID_: Pengiriman bersamaan tanpa arbitrasi menyebabkan tabrakan sinyal; crossbar AXI tetap melakukan arbitrasi tiap saluran.
- [   ] `opt_2`: **EN:** AXI4 restricts every burst transfer to a single 32-bit word so long bursts cannot tie up arbitration. | **ID:** AXI4 membatasi setiap transfer burst menjadi satu kata 32-bit agar burst panjang tidak menyita arbitrasi.
  - _Rationale EN_: AXI4 supports long burst transactions (up to 256 beats) from a single address phase to maximize DDR efficiency.
  - _Rationale ID_: AXI4 justru mendukung transfer burst panjang hingga 256 ketukan dari satu fase alamat demi efisiensi DDR.
- [   ] `opt_3`: **EN:** AXI4 routes peripheral transactions over asynchronous UART serial links instead of parallel clock-synchronous buses. | **ID:** AXI4 menyalurkan transaksi periferal lewat tautan serial UART asinkron alih-alih bus paralel sinkron.
  - _Rationale EN_: AXI4 is a high-speed synchronous parallel on-chip bus governed by ACLK and VALID/READY handshakes.
  - _Rationale ID_: AXI4 adalah bus on-chip paralel sinkron berkecepatan tinggi yang diatur oleh ACLK dan jabat tangan VALID/READY.

- **Explanation (EN)**: Unlike AHB’s coupled address/data phase, AXI4 separates five independent VALID/READY channels (AR, R, AW, W, B) and tags transfers with IDs so fast targets respond without waiting behind slow DRAM accesses.
- **Explanation (ID)**: Berbeda dengan fase alamat/data terikat pada AHB, AXI4 memisahkan lima saluran VALID/READY independen (AR, R, AW, W, B) bertag ID agar target cepat dapat membalas tanpa tertahan akses DRAM lambat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0041 — soc_tpm | L3 (Analyze / situational_judgment)

- **EN Stem**: On an embedded SoC whose Ethernet DMA master lacks hardware I/O cache coherency (no ACE/ACP snooping), drivers see the NIC transmitting old zeros right after the CPU wrote packet headers into a cached TX buffer. Which driver fix resolves this coherency bug?
- **ID Stem**: Pada SoC tertanam yang master DMA Ethernet-nya tidak memiliki koherensi cache I/O perangkat keras, driver melihat NIC mengirim angka nol lama tepat setelah CPU menulis header paket ke buffer TX ter-cache. Perbaikan driver mana yang menuntaskan bug koherensi ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: DMA Transfers & I/O Cache Coherency Maintenance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increase the Ethernet ring buffer count from 64 to 512 descriptors without touching cache maintenance. | **ID:** Tambah jumlah deskriptor ring Ethernet dari 64 ke 512 tanpa menyentuh pemeliharaan cache.
  - _Rationale EN_: Enlarging the ring leaves dirty packet headers trapped inside CPU cache lines invisible to DMA.
  - _Rationale ID_: Memperbesar ring tetap membiarkan header kotor tertahan di cache CPU dan tak terlihat oleh DMA.
- [KEY] `opt_1`: **EN:** Clean dirty TX cache lines to DRAM with a barrier before ringing DMA. | **ID:** Clean baris cache kotor buffer TX ke DRAM disertai barrier sebelum bel DMA.
  - _Rationale EN_: Correct: Cleaning writes dirty L1/L2 data out to main memory so the non-coherent DMA engine reads fresh packet headers.
  - _Rationale ID_: Benar: Operasi clean mendorong data kotor L1/L2 ke memori utama agar mesin DMA non-koheren membaca header terbaru.
- [   ] `opt_2`: **EN:** Invalidate the TX buffer cache lines without writing them back, forcing DRAM to reload the old buffer. | **ID:** Invalidasi baris cache buffer TX tanpa menulis balik sehingga DRAM dipaksa memuat ulang isi buffer lama.
  - _Rationale EN_: Invalidating without cleaning discards the CPU’s newly written packet headers in L1/L2.
  - _Rationale ID_: Menginvalidasi tanpa clean membuang header paket baru yang masih berada di cache kotor L1/L2.
- [   ] `opt_3`: **EN:** Switch the CPU from write-back to write-allocate mode while keeping DMA buffers unaligned. | **ID:** Ubah CPU dari mode write-back ke write-allocate sembari membiarkan buffer DMA tidak rata baris cache.
  - _Rationale EN_: Write-allocate does not push dirty writes to DRAM; unaligned buffers risk false-sharing corruption during invalidation.
  - _Rationale ID_: Write-allocate tidak mendorong penulisan kotor ke DRAM; buffer tak rata justru berisiko merusak data tetangga saat invalidasi.

- **Explanation (EN)**: When a DMA engine bypasses CPU caches without hardware snooping, CPU writes sit dirty in L1/L2. Performing a cache clean (flush) + memory barrier ensures DRAM holds the latest bytes prior to DMA descriptor submission.
- **Explanation (ID)**: Saat mesin DMA melewati cache CPU tanpa snooping perangkat keras, tulisan CPU tertahan di cache L1/L2. Operasi cache clean beserta memory barrier memastikan DRAM memuat byte terbaru sebelum DMA dijalankan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0042 — soc_tpm | L4 (Evaluate / short_case)

- **EN Stem**: A 100 mm² laptop SoC packs 12 CPU cores, an integrated GPU, and a 45 TOPS NPU, yet thermal telemetry forces peak CPU turbo clocks to throttle whenever both GPU and NPU run concurrently inside the 28 W TDP chassis. What underlying semiconductor limitation explains this behavior?
- **ID Stem**: Sebuah SoC laptop 100 mm² memuat 12 inti CPU, GPU terintegrasi, dan NPU 45 TOPS, namun telemetri termal memaksa clock turbo CPU turun setiap kali GPU dan NPU aktif bersamaan dalam sasis TDP 28 W. Keterbatasan semikonduktor mendasar apa yang menjelaskan perilaku ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Power Wall, TDP Budgeting & Dark Silicon | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** SRAM caches lose stored bits above 28 W unless the memory controller throttles CPU clock multipliers. | **ID:** Cache SRAM kehilangan bit tersimpan di atas 28 W kecuali pengendali memori menurunkan pengali clock CPU.
  - _Rationale EN_: TDP throttling protects silicon junction temperatures and battery/chassis limits, not SRAM volatility at 28 W.
  - _Rationale ID_: Pembatasan TDP menjaga suhu sambungan silikon dan batas termal sasis, bukan karena hilangnya bit SRAM pada 28 W.
- [   ] `opt_1`: **EN:** TPM 2.0 cryptographic attestation intentionally halves CPU frequency whenever NPU tensor cores activate. | **ID:** Atestasi kriptografis TPM 2.0 sengaja memangkas frekuensi CPU separuh setiap kali inti tensor NPU menyala.
  - _Rationale EN_: Hardware security modules perform cryptographic integrity duties and do not throttle compute clocks on NPU load.
  - _Rationale ID_: Modul TPM bertugas menjaga integritas kriptografis dan tidak mencekik frekuensi komputasi saat NPU bekerja.
- [KEY] `opt_2`: **EN:** Post-Dennard dark silicon limits active power within fixed 28 W TDP cooling. | **ID:** Kendala dark silicon pasca-Dennard membatasi daya aktif dalam batas TDP 28 W.
  - _Rationale EN_: Correct: Because supply voltage no longer scales linearly with transistor density, total dynamic+static power exceeds chassis cooling.
  - _Rationale ID_: Benar: Karena tegangan tidak lagi menyusut sebanding kepadatan transistor, daya total melampaui kapasitas buang panas TDP.
- [   ] `opt_3`: **EN:** AXI4 buses cannot carry data to CPU, GPU, and NPU concurrently without dividing clock frequency by three. | **ID:** Bus AXI4 tidak mampu mengirim data ke CPU, GPU, dan NPU serentak tanpa membagi frekuensi clock dengan tiga.
  - _Rationale EN_: AXI4 crossbars support concurrent multi-master transfers; the bottleneck described is the 28 W thermal dissipation envelope.
  - _Rationale ID_: Crossbar AXI4 mendukung transfer multi-master serentak; kendala utama pada kasus ini adalah batas panas 28 W TDP.

- **Explanation (EN)**: Since the breakdown of Dennard scaling, transistor density increases faster than threshold and supply voltages can drop. Consequently, a fixed thermal envelope (TDP) requires dynamic DVFS budgeting and keeping idle blocks power-gated ("dark silicon").
- **Explanation (ID)**: Sejak berakhirnya penskalaan Dennard, kepadatan transistor tumbuh lebih cepat daripada penurunan tegangan suplai. Akibatnya, batas termal TDP memaksa pembagian anggaran DVFS serta mematikan blok menganggur (dark silicon).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0043 — soc_tpm | L2 (Apply / conceptual)

- **EN Stem**: A bare-metal firmware engineer configures an MMU translation entry for a UART status and transmit register block (MMIO) as normal write-back cacheable memory, causing TX bytes to vanish and polling loops to hang. Why must MMIO regions use uncached, strictly ordered Device memory attributes?
- **ID Stem**: Seorang insinyur firmware bare-metal mengonfigurasi entri MMU untuk blok register status dan kirim UART (MMIO) sebagai memori normal cacheable write-back, menyebabkan byte TX lenyap dan loop polling macet. Mengapa wilayah MMIO wajib memakai atribut memori Device yang tidak di-cache dan terurut ketat?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: I/O Interfacing — Memory-Mapped I/O & Memory Ordering Attributes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Normal write-back cacheable attributes encrypt MMIO addresses with the CPU TLB key before reaching UART. | **ID:** Atribut write-back cacheable normal mengenkripsi alamat MMIO memakai kunci TLB CPU sebelum mencapai UART.
  - _Rationale EN_: MMU cacheability attributes control caching and speculative reordering, not bus encryption.
  - _Rationale ID_: Atribut cacheability MMU mengatur caching dan pengurutan ulang spekulatif, bukan enkripsi bus.
- [   ] `opt_1`: **EN:** Uncached Device mapping boosts UART baud rates by routing serial bits through the L1D cache controller. | **ID:** Pemetaan Device tanpa cache meningkatkan laju baud UART dengan menyalurkan bit serial lewat pengendali L1D.
  - _Rationale EN_: Uncached Device access explicitly bypasses L1D and does not alter physical UART baud timing.
  - _Rationale ID_: Akses Device tanpa cache justru melewati L1D dan tidak mengubah laju baud fisik UART.
- [   ] `opt_2`: **EN:** Write-back caching automatically triggers DMA interrupts on every UART byte until the L2 cache fills. | **ID:** Caching write-back otomatis memicu interupsi DMA pada setiap byte UART sampai cache L2 penuh.
  - _Rationale EN_: Write-back absorbs writes in L1/L2 without triggering peripheral hardware registers until random eviction.
  - _Rationale ID_: Write-back menahan tulisan di L1/L2 sehingga perangkat keras UART tidak pernah menerima sinyal sampai pengusiran acak.
- [KEY] `opt_3`: **EN:** Device mapping bypasses cache and enforces exact program-order MMIO reads/writes. | **ID:** Atribut Device melewati cache dan menjaga urutan baca/tulis MMIO sesuai program.
  - _Rationale EN_: Correct: Uncached ordered MMIO preserves read/write side effects (like clearing status flags or triggering TX FIFOs) in sequence.
  - _Rationale ID_: Benar: MMIO terurut tanpa cache menjaga efek samping baca/tulis register perangkat keras secara berurutan.

- **Explanation (EN)**: MMIO reads and writes trigger hardware side effects (popping FIFOs, clearing interrupts, observing changing status bits). Marking MMIO pages as uncached Device memory prevents caching stale status and blocks speculative reordering.
- **Explanation (ID)**: Operasi baca/tulis MMIO memicu efek samping perangkat keras (mengosongkan FIFO, membaca bit status berubah). Atribut memori Device tanpa cache mencegah data basi di L1/L2 serta melarang pengurutan ulang spekulatif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0044 — soc_tpm | L4 (Evaluate / analytical)

- **EN Stem**: Under a 10-million-packet-per-second flood, a server SoC spends 100% of CPU cycles saving and restoring registers in ISR handlers while user-space packet throughput drops to zero (receive livelock). Which hardware/driver mechanism restores throughput?
- **ID Stem**: Di bawah banjir 10 juta paket per detik, sebuah SoC server menghabiskan 100% siklus CPU untuk menyimpan dan memulihkan register pada penangan ISR sementara throughput ruang pengguna turun ke nol (receive livelock). Mekanisme perangkat keras/driver mana yang memulihkan throughput?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: I/O Control — Interrupts, Coalescing & Hybrid Polling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Enable NIC interrupt coalescing and switch to batched polling during heavy traffic bursts. | **ID:** Aktifkan penggabungan interupsi (interrupt coalescing) NIC dan beralih ke polling per batch saat beban lalu lintas padat.
  - _Rationale EN_: Correct: Coalescing (count/timer thresholds) plus NAPI-style polling amortizes one interrupt across hundreds of packets.
  - _Rationale ID_: Benar: Coalescing serta polling ber-batch mengamortisasi satu interupsi untuk memproses ratusan paket sekaligus.
- [   ] `opt_1`: **EN:** Raise NIC interrupt priority to Non-Maskable Interrupt (NMI) level so handlers preempt OS timers faster. | **ID:** Naikkan prioritas interupsi NIC ke tingkat Non-Maskable Interrupt (NMI) agar penangan mendahului timer OS lebih cepat.
  - _Rationale EN_: Making interrupts higher priority worsens livelock by starving user threads and scheduler ticks completely.
  - _Rationale ID_: Menaikkan prioritas interupsi justru memperparah livelock dengan membuat utas pengguna benar-benar kelaparan siklus.
- [   ] `opt_2`: **EN:** Disable DMA ring descriptors and transfer every Ethernet frame via programmed byte-by-byte MMIO reads. | **ID:** Matikan deskriptor ring DMA dan transfer tiap bingkai Ethernet via pembacaan MMIO byte demi byte terprogram.
  - _Rationale EN_: Programmed I/O burns far more CPU cycles per packet than DMA ring transfers.
  - _Rationale ID_: I/O terprogram memakan jauh lebih banyak siklus CPU per paket dibanding transfer ring DMA.
- [   ] `opt_3`: **EN:** Pin all hardware interrupts onto Core 0 while disabling its L1 instruction cache to keep latency deterministic. | **ID:** Ikat semua interupsi perangkat keras ke Inti 0 sembari mematikan cache instruksi L1 agar latensi deterministik.
  - _Rationale EN_: Disabling L1I slows ISR execution dramatically, causing Core 0 to saturate at a fraction of the packet rate.
  - _Rationale ID_: Mematikan cache L1I memperlambat eksekusi ISR drastis sehingga Inti 0 jenuh pada laju paket yang jauh lebih kecil.

- **Explanation (EN)**: Per-packet interrupts fail at multi-million pps rates because ISR entry/exit consumes all CPU cycles before packets reach applications. Interrupt coalescing and adaptive polling process batches per interrupt.
- **Explanation (ID)**: Interupsi per paket gagal pada jutaan paket per detik karena pergantian konteks ISR menyita seluruh CPU. Interrupt coalescing dan polling adaptif memproses satu batch paket per interupsi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0045 — soc_tpm | L2 (Apply / conceptual)

- **EN Stem**: To establish a Hardware Root of Trust for Secure Boot without consuming excessive silicon fuse area, how does a modern SoC bind its immutable mask Boot ROM to the vendor’s 2048-bit RSA or ECDSA root public key?
- **ID Stem**: Untuk membangun Hardware Root of Trust bagi Secure Boot tanpa memakan area fuse silikon yang besar, bagaimana SoC modern mengikat Boot ROM masker yang tak terubah dengan kunci publik akar RSA 2048-bit atau ECDSA milik vendor?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Hardware Root of Trust — Immutable Boot ROM & OTP Key Anchors | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep the verification code inside writable EEPROM so field technicians can patch the root anchor over USB. | **ID:** Simpan kode verifikasi di dalam EEPROM yang dapat ditulis agar teknisi lapangan dapat menambal jangkar akar lewat USB.
  - _Rationale EN_: A mutable verification anchor allows attackers with physical or DMA access to bypass Secure Boot permanently.
  - _Rationale ID_: Jangkar verifikasi yang dapat diubah memungkinkan penyerang melewati Secure Boot secara permanen.
- [KEY] `opt_1`: **EN:** Burn the root public key’s SHA-256 hash in OTP eFuses checked by Boot ROM. | **ID:** Bakar hash SHA-256 kunci publik akar ke eFuse OTP untuk diverifikasi Boot ROM.
  - _Rationale EN_: Correct: Storing a 256-bit hash in OTP eFuses keeps fuse area tiny while letting Boot ROM authenticate the full key inside flash.
  - _Rationale ID_: Benar: Menyimpan hash 256-bit di eFuse OTP menghemat area fuse sekaligus memampukan Boot ROM memvalidasi kunci penuh di flash.
- [   ] `opt_2`: **EN:** Store the vendor’s private signing key inside an external SPI NOR flash partition marked read-only by OS drivers. | **ID:** Simpan kunci penandatangan privat vendor di dalam partisi SPI NOR flash eksternal yang ditandai hanya-baca oleh driver OS.
  - _Rationale EN_: Private signing keys never reside on user devices, and external SPI flash can be physically reprogrammed with a clip.
  - _Rationale ID_: Kunci privat penandatangan tidak boleh ada di perangkat pengguna, dan flash eksternal mudah diprogram ulang secara fisik.
- [   ] `opt_3`: **EN:** Allow the Boot ROM to trust whichever bootloader image resides at flash offset 0x0000 after CRC-32 check. | **ID:** Izinkan Boot ROM memercayai citra bootloader mana pun di offset flash 0x0000 setelah lolos pemeriksaan CRC-32.
  - _Rationale EN_: CRC-32 detects accidental bit flips, not malicious firmware tampering by an attacker.
  - _Rationale ID_: CRC-32 hanya mendeteksi kerusakan acak, bukan pemalsuan firmware oleh penyerang.

- **Explanation (EN)**: Immutable mask Boot ROM serves as the Root of Trust for Verification, hashing the vendor public key loaded from flash and comparing it against the irreversible digest programmed into on-die OTP eFuses.
- **Explanation (ID)**: Boot ROM masker yang tak terubah bertindak sebagai jangkar verifikasi: ia menghitung hash kunci publik dari flash dan mencocokkannya dengan ringkasan permanen yang terbakar di eFuse OTP on-die.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0046 — soc_tpm | L3 (Analyze / analytical)

- **EN Stem**: During a Measured Boot sequence, UEFI firmware measures the OS bootloader and calls `TPM2_PCR_Extend` on PCR[4]. Why can a rootkit executing later inside the OS kernel not overwrite PCR[4] back to the expected clean digest?
- **ID Stem**: Selama urutan Measured Boot, firmware UEFI mengukur bootloader OS dan memanggil `TPM2_PCR_Extend` pada PCR[4]. Mengapa rootkit yang dieksekusi belakangan di kernel OS tidak dapat menimpa kembali PCR[4] menjadi nilai bersih yang diharapkan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Trusted Platform Module (TPM 2.0) — PCR Extend & Measured Boot | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The TPM deletes PCR[4] permanently after the first measurement so subsequent boot stages skip logging. | **ID:** TPM menghapus PCR[4] secara permanen setelah pengukuran pertama sehingga tahap boot berikutnya melewati pencatatan.
  - _Rationale EN_: PCRs accumulate multiple sequential stage measurements throughout boot rather than deleting after the first stage.
  - _Rationale ID_: PCR mengakumulasikan pengukuran bertahap sepanjang proses boot alih-alih menghapusnya setelah tahap pertama.
- [   ] `opt_1`: **EN:** Extending a PCR signs the bootloader with the TPM Endorsement Key so the OS kernel gains read-write access. | **ID:** Perluasan PCR menandatangani bootloader dengan Endorsement Key TPM sehingga kernel OS mendapat hak baca-tulis.
  - _Rationale EN_: PCR_Extend computes a hash chain without signing; TPM2_Quote signs PCR values for remote attestation.
  - _Rationale ID_: PCR_Extend hanya memperbarui rantai hash; penandatanganan untuk atestasi jarak jauh dilakukan oleh TPM2_Quote.
- [KEY] `opt_2`: **EN:** PCRs accept only one-way H(old || new) extends until hardware platform reset. | **ID:** PCR hanya menerima perluasan satu arah H(lama || baru) hingga reset platform.
  - _Rationale EN_: Correct: Preimage resistance of SHA-256 prevents reversing or forging the cumulative hash chain once a malicious binary is measured.
  - _Rationale ID_: Benar: Sifat satu arah SHA-256 mencegah pembalikan atau pemalsuan rantai hash kumulatif setelah biner jahat terukur.
- [   ] `opt_3`: **EN:** PCR registers reside inside external DRAM protected solely by OS page-table read-only permissions. | **ID:** Register PCR berada di dalam DRAM eksternal yang dilindungi semata-mata oleh izin hanya-baca tabel halaman OS.
  - _Rationale EN_: PCRs are isolated non-volatile/reset-bound registers inside the discrete or firmware TPM security boundary, not OS DRAM.
  - _Rationale ID_: PCR berada di dalam batas keamanan perangkat keras TPM yang terisolasi, bukan pada DRAM milik sistem operasi.

- **Explanation (EN)**: A TPM PCR can only be updated via `Extend(digest) -> Hash(PCR_current || digest)` between hardware resets. Because cryptographic hashes are one-way, no post-boot malware can reset or forge an earlier clean PCR value.
- **Explanation (ID)**: Register PCR pada TPM hanya dapat diperbarui lewat `Extend(digest) -> Hash(PCR_kini || digest)` di antara siklus reset. Sifat satu arah fungsi hash mencegah malware pasca-boot memalsukan nilai bersih awal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0047 — soc_tpm | L4 (Evaluate / situational_judgment)

- **EN Stem**: An enterprise endpoint security architect must protect full-disk encryption keys on field laptops against an attacker who removes the NVMe SSD or tampers with the EFI bootloader in an offline "evil-maid" attack. Which TPM 2.0 mechanism enforces hardware-bound unsealing?
- **ID Stem**: Seorang arsitek keamanan endpoint perusahaan harus melindungi kunci enkripsi disk penuh pada laptop lapangan dari penyerang yang melepas SSD NVMe atau memodifikasi bootloader EFI secara luring ("evil-maid"). Mekanisme TPM 2.0 mana yang menegakkan pembukaan segel terikat perangkat keras?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: TPM 2.0 Key Hierarchies — Sealing & PCR Authorization Policies | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Store the AES-256 disk key inside a hidden EFI System Partition file protected with NTFS ACL permissions. | **ID:** Simpan kunci disk AES-256 dalam berkas tersembunyi di EFI System Partition yang dilindungi izin ACL NTFS.
  - _Rationale EN_: Offline attackers booting a live USB or reading the raw SSD bypass filesystem ACLs effortlessly.
  - _Rationale ID_: Penyerang luring yang melakukan boot dari USB atau membaca SSD langsung melewati izin ACL sistem berkas dengan mudah.
- [   ] `opt_1`: **EN:** Export the TPM Endorsement Private Key into OS RAM so the kernel can decrypt NVMe blocks in software. | **ID:** Ekspor Kunci Privat Endorsement TPM ke dalam RAM OS agar kernel dapat mendekripsi blok NVMe secara perangkat lunak.
  - _Rationale EN_: The TPM Endorsement Key never leaves the silicon boundary and is used for platform identity/attestation, not bulk AES disk traffic.
  - _Rationale ID_: Endorsement Key TPM tidak pernah keluar dari silikon dan bukan dipakai untuk dekripsi disk massal.
- [   ] `opt_2`: **EN:** Disable PCR measurements completely so UEFI firmware updates never prompt for a recovery passphrase. | **ID:** Matikan pengukuran PCR sepenuhnya agar pembaruan firmware UEFI tidak pernah memicu permintaan frasa sandi pemulihan.
  - _Rationale EN_: Disabling PCR checks removes integrity binding, allowing tampered bootloaders to unlock the disk freely.
  - _Rationale ID_: Menonaktifkan pemeriksaan PCR menghapus ikatan integritas sehingga bootloader yang dimodifikasi bebas membuka disk.
- [KEY] `opt_3`: **EN:** Seal the disk key under TPM Storage Root Key bound to boot PCR policies. | **ID:** Segel kunci disk di bawah Storage Root Key TPM berikat kebijakan PCR boot.
  - _Rationale EN_: Correct: If the SSD moves to another machine or the EFI binary is altered, PCRs mismatch and the TPM refuses to unseal the key.
  - _Rationale ID_: Benar: Jika SSD dipindahkan atau biner EFI diubah, nilai PCR tidak cocok sehingga TPM menolak membuka segel kunci.

- **Explanation (EN)**: TPM 2.0 key sealing wraps sensitive secrets under its internal Storage Hierarchy and attaches an authorization policy requiring specific PCR digests (e.g., PCR 0, 2, 4, 7) to match before unsealing.
- **Explanation (ID)**: Penyegelan kunci TPM 2.0 membungkus rahasia di bawah hierarki penyimpanan internalnya dengan kebijakan otorisasi berbasis PCR tertentu agar kunci hanya terbuka saat rantai boot terbukti utuh.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0048 — soc_tpm | L1 (Understand / conceptual)

- **EN Stem**: An IoT secure element derives its unique 256-bit device key at power-on using an SRAM Physical Unclonable Function (PUF) rather than storing the secret in non-volatile eFuses. What physical property makes the SRAM PUF output both unique per chip and invisible when powered off?
- **ID Stem**: Sebuah elemen aman IoT menurunkan kunci unik 256-bit perangkat saat menyala memakai Physical Unclonable Function (PUF) SRAM alih-alih menyimpan rahasia di eFuse non-volatil. Sifat fisik apa yang membuat keluaran PUF SRAM unik per chip sekaligus tak terlihat saat daya dimatikan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Silicon Key Generation — Physical Unclonable Functions (PUF) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Random dopant mismatch biases powered SRAM cells into a volatile die fingerprint. | **ID:** Variasi acak dopan membiaskan sel SRAM aktif menjadi sidik jari chip volatil.
  - _Rationale EN_: Correct: Microscopic threshold mismatch creates a volatile chip fingerprint reconstructed cleanly via fuzzy-extractor helper data.
  - _Rationale ID_: Benar: Ketidakseimbangan ambang mikroskopis membentuk sidik jari chip volatil yang direkonstruksi bersih lewat helper data koreksi galat.
- [   ] `opt_1`: **EN:** A laser programmer burns the serial number into SRAM bitlines while the chip cools after packaging. | **ID:** Pemrogram laser membakar nomor seri ke jalur bit SRAM selagi chip mendingin setelah pengemasan.
  - _Rationale EN_: Laser-burned fuses are static physical structures visible under electron microscopy, whereas SRAM PUF is intrinsic silicon variation.
  - _Rationale ID_: Fuse yang dibakar laser terlihat secara fisik di mikroskop elektron, sedangkan PUF SRAM berasal dari variasi intrinsik acak.
- [   ] `opt_2`: **EN:** The SRAM array retains charge inside magnetic tunnel junctions indefinitely without external power. | **ID:** Array SRAM menahan muatan di dalam sambungan terowongan magnetik selamanya tanpa daya eksternal.
  - _Rationale EN_: Magnetic tunnel junctions describe MRAM, whereas 6T CMOS SRAM is volatile and loses state immediately on power loss.
  - _Rationale ID_: Sambungan terowongan magnetik merujuk pada MRAM, bukan SRAM CMOS 6T yang bersifat volatil saat daya padam.
- [   ] `opt_3`: **EN:** External DRAM transmits a random seed into SRAM before Boot ROM executes the first instruction. | **ID:** DRAM eksternal mengirim benih acak ke SRAM sebelum Boot ROM mengeksekusi instruksi pertama.
  - _Rationale EN_: A random external seed would change every boot instead of reconstructing the same reproducible root key.
  - _Rationale ID_: Benih acak baru tiap boot tidak akan merekonstruksi kunci akar yang sama dan konsisten.

- **Explanation (EN)**: Due to unavoidable random atomic dopant fluctuations during fabrication, the cross-coupled inverters in uninitialized SRAM cells prefer either 0 or 1 on power-up. Combined with public ECC helper data, this produces a consistent root key that vanishes when powered down.
- **Explanation (ID)**: Akibat fluktuasi acak atom dopan selama fabrikasi, inverter silang pada sel SRAM memiliki kecenderungan 0 atau 1 yang unik saat menyala. Dipadukan dengan helper data koreksi galat, kunci akar terbentuk konsisten namun lenyap saat mati.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0049 — soc_tpm | L5 (Synthesize / short_case)

- **EN Stem**: A hardware security lab recovers the secret AES-128 key from an unprotected smartcard chip within 5,000 encryptions by statistically correlating SubBytes power-rail spikes against Hamming-weight hypotheses (Differential Power Analysis). Which hardware countermeasure directly breaks this correlation?
- **ID Stem**: Sebuah lab keamanan perangkat keras memulihkan kunci rahasia AES-128 dari chip kartu pintar tak terlindungi dalam 5.000 enkripsi dengan mengorelasikan lonjakan daya rel terhadap hipotesis bobot Hamming keluaran SubBytes (DPA). Penanggulangan perangkat keras mana yang langsung mematahkan korelasi ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Side-Channel Resistance — DPA Masking & Constant-Power Logic | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Enable write-through mode on the smartcard instruction cache to equalize all S-box lookup latencies. | **ID:** Aktifkan mode write-through pada cache instruksi kartu pintar untuk menyamakan semua latensi pencarian S-box.
  - _Rationale EN_: Instruction cache write policies neither mask Hamming-weight switching power nor remove lookup power variations.
  - _Rationale ID_: Kebijakan tulis cache instruksi tidak menutupi variasi daya sakelar Hamming-weight pada komputasi S-box.
- [KEY] `opt_1`: **EN:** Apply fresh per-run Boolean S-box masking paired with dual-rail constant logic. | **ID:** Terapkan masking Boolean acak per eksekusi pada S-box dengan logika dual-rail.
  - _Rationale EN_: Correct: Randomizing intermediate shares decouples dynamic CMOS switching from key-dependent plaintext bytes, while dual-rail equalizes bit flips.
  - _Rationale ID_: Benar: Pengacakan bagian antara memutus hubungan daya sakelar CMOS dari byte kunci, sementara dual-rail menyamakan transisi bit.
- [   ] `opt_2`: **EN:** Replace SRAM key registers with DRAM cells so refresh cycles obscure the core clock waveform. | **ID:** Ganti register kunci SRAM dengan sel DRAM agar siklus penyegaran mengaburkan bentuk gelombang clock inti.
  - _Rationale EN_: Refresh cycles are periodic and easily filtered out in frequency-domain or aligned trace averaging.
  - _Rationale ID_: Siklus penyegaran bersifat periodik dan mudah disaring lewat perataan jejak atau analisis frekuensi.
- [   ] `opt_3`: **EN:** Increase core clock frequency from 50 MHz to 400 MHz so SubBytes completes without CMOS switching. | **ID:** Naikkan frekuensi clock inti dari 50 MHz ke 400 MHz agar SubBytes selesai tanpa sakelar CMOS.
  - _Rationale EN_: Higher clock frequency still switches CMOS capacitances and merely requires faster oscilloscope sampling.
  - _Rationale ID_: Frekuensi lebih tinggi tetap melakukan sakelar kapasitansi CMOS dan hanya menuntut osiloskop berkecepatan sampel lebih tinggi.

- **Explanation (EN)**: DPA exploits the fact that CMOS dynamic power depends on the number of 0->1 bit transitions (Hamming weight/distance) of key-dependent intermediates. Boolean masking splits sensitive values with fresh random masks every run, and dual-rail precharge logic keeps switching activity uniform.
- **Explanation (ID)**: DPA memanfaatkan fakta bahwa daya dinamis CMOS bergantung pada jumlah transisi bit dari nilai antara yang terikat kunci. Masking Boolean mengacak nilai antara setiap eksekusi, sedangkan logika dual-rail menjaga aktivitas sakelar seragam.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BASIC-CHIP-0050 — soc_tpm | L5 (Synthesize / short_case)

- **EN Stem**: An out-of-order processor correctly flushes misspeculated bounds-check bypass instructions from its Reorder Buffer, yet an unprivileged attacker still recovers kernel secrets by timing L1D cache hits on a probe array (Spectre-v1). Why does the leak survive ROB rollback, and which mitigation closes it?
- **ID Stem**: Sebuah prosesor out-of-order membilas instruksi pintas batas yang salah spekulasi dari Reorder Buffer dengan benar, namun penyerang tanpa hak istimewa tetap mencuri rahasia kernel lewat waktu hit cache L1D pada array uji (Spectre-v1). Mengapa kebocoran bertahan pasca-rollback ROB, dan mitigasi mana yang menutupnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IEEE-SEMICONDUCTOR-CHIP` — ACM/IEEE CS2023 Architecture & Organization — Semiconductor Logic, CPU Pipelines & Hardware Root of Trust (Section: Microarchitectural Security — Speculative Execution & Cache Timing Channels | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Virtual TLBs expose physical kernel addresses during page walks; disable virtual memory for user processes. | **ID:** TLB virtual menyingkap alamat fisik kernel saat penelusuran halaman; nonaktifkan memori virtual bagi proses pengguna.
  - _Rationale EN_: Disabling virtual memory destroys user/kernel address isolation completely.
  - _Rationale ID_: Menonaktifkan memori virtual justru menghancurkan isolasi ruang alamat pengguna dan kernel sepenuhnya.
- [   ] `opt_1`: **EN:** 2-bit branch predictors execute instructions inside kernel mode; replace all predictors with static Not-Taken hints. | **ID:** Prediktor cabang 2-bit mengeksekusi instruksi di mode kernel; ganti semua prediktor dengan petunjuk statis Not-Taken.
  - _Rationale EN_: Static prediction still speculates when a branch predicts wrong, or crushes performance without addressing transient cache allocation.
  - _Rationale ID_: Prediksi statis tetap bisa keliru spekulasi atau merusak kinerja tanpa menutup efek samping alokasi cache transien.
- [KEY] `opt_2`: **EN:** Transient cache fills survive ROB flush; block via `LFENCE` or index masking. | **ID:** Isi cache spekulatif bertahan pasca-bilas ROB; cegah via `LFENCE` atau masking.
  - _Rationale EN_: Correct: ROB rollback restores architectural registers, not L1D microarchitectural cache state; LFENCE or index masking stops secret-dependent transient loads.
  - _Rationale ID_: Benar: Rollback ROB memulihkan register arsitektural, bukan status cache L1D; LFENCE atau masking indeks mencegah load spekulatif berbasis rahasia.
- [   ] `opt_3`: **EN:** The ROB commits misspeculated stores straight to DRAM; switch L1D from write-back to write-through. | **ID:** ROB mengomit penulisan salah spekulasi langsung ke DRAM; ubah L1D dari write-back ke write-through.
  - _Rationale EN_: ROB never commits misspeculated stores; the leak comes from transient read allocations altering L1D cache lines.
  - _Rationale ID_: ROB tidak pernah mengomit penulisan salah spekulasi; kebocoran berasal dari alokasi baca sementara ke baris cache L1D.

- **Explanation (EN)**: ROB rollbacks restore architectural registers and memory state, but microarchitectural side effects in L1D cache lines remain measurable via cache-timing probes (Flush+Reload). Inserting speculation fences (`LFENCE`) or branchless bitwise index masking blocks transient secret-indexed loads.
- **Explanation (ID)**: Rollback ROB memulihkan register arsitektural, tetapi jejak mikroarsitektural di baris cache L1D tetap dapat diukur lewat serangan waktu (Flush+Reload). Menyisipkan `LFENCE` atau masking indeks tanpa cabang mencegah load spekulatif berbasis rahasia.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

